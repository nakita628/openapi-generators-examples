import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AssetKindSchema = z.enum([
  's3object',
  'resource',
  'ducklake',
  'datatable',
  'volume',
  'dbt',
])

export type AssetKind = z.infer<typeof AssetKindSchema>

export const DbtAssetProvenanceSchema = z
  .object({
    unique_id: z
      .string()
      .meta({ description: "dbt's own node id, e.g. `model.jaffle_shop.customers`." }),
    resource_type: z.enum(['model', 'snapshot', 'seed', 'source']),
    materialized: z
      .string()
      .meta({ description: "dbt's own word (`table`, `view`, `incremental`, `snapshot`)." })
      .exactOptional(),
    materialize_strategy: z
      .string()
      .meta({
        description:
          'The Windmill write strategy it maps to, absent for `view` and `ephemeral`, which have none.',
      })
      .exactOptional(),
    tags: z.array(z.string()).exactOptional(),
    description: z.string().exactOptional(),
    data_tests: z
      .array(
        z.object({
          kind: z
            .string()
            .meta({
              description:
                "One of the four generic tests, or a package test's namespaced name (`dbt_utils.accepted_range`).",
            }),
          column: z.string().exactOptional(),
          args: z.any().exactOptional(),
          severity: z
            .string()
            .meta({
              description: "Lowercased. dbt's severity decides whether a failure fails the run.",
            })
            .exactOptional(),
        }),
      )
      .exactOptional(),
    columns: z
      .any()
      .meta({
        description:
          'Declared column metadata (name -> description) — what `manifest.json` carries, which is only the columns an author wrote down. Omitted when the caller cannot read the script.',
      })
      .exactOptional(),
    column_schema: z
      .array(
        z.object({
          name: z.string(),
          type: z
            .string()
            .meta({
              description:
                'The declared type where `schema.yml` gives one, else the inferred one. Omitted when neither is known.',
            })
            .exactOptional(),
        }),
      )
      .meta({
        description:
          "Every column of the relation, typed and in the order the model produces them, from the engine's static analysis. Present only for a project that opted into it, and gated like `columns` and the model's SQL: a full column list is the shape of what the author wrote.",
      })
      .exactOptional(),
    freshness: z
      .any()
      .meta({ description: "A source's declared freshness policy, for the staleness chip." })
      .exactOptional(),
    raw_code: z
      .string()
      .meta({
        description:
          "The model's SQL as written, at the deploy this graph belongs to. Omitted when the caller cannot read the script.",
      })
      .exactOptional(),
    original_file_path: z
      .string()
      .meta({
        description: 'Its path inside the dbt project, e.g. `models/staging/stg_orders.sql`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'What dbt says about the model, snapshot, seed or source that produces (or, for a source, is read at) this relation. A dbt project is one runnable node with many model assets, so per-model metadata belongs here rather than on the script.',
  })

export type DbtAssetProvenance = z.infer<typeof DbtAssetProvenanceSchema>

export const AssetUsageKindSchema = z.enum(['script', 'flow', 'job'])

export type AssetUsageKind = z.infer<typeof AssetUsageKindSchema>

export const AssetUsageAccessTypeSchema = z.enum(['r', 'w', 'rw']).nullable()

export type AssetUsageAccessType = z.infer<typeof AssetUsageAccessTypeSchema>

export const AssetGraphSchema = z.object({
  assets: z.array(
    z.object({
      kind: AssetKindSchema,
      path: z.string(),
      fork_materialization: z
        .enum(['fork', 'deferred'])
        .meta({
          description:
            "Fork workspaces only — 'fork' when this ducklake asset was materialized in the fork itself, 'deferred' when reads fall back to the parent workspace's current table via a defer view. Omitted otherwise.",
        })
        .exactOptional(),
      dbt: DbtAssetProvenanceSchema.exactOptional(),
    }),
  ),
  runnables: z.array(
    z.object({
      path: z.string(),
      usage_kind: AssetUsageKindSchema,
      in_pipeline: z
        .boolean()
        .meta({
          description:
            'True iff the script is a pipeline member (deployed with `// pipeline`). Omitted when false.',
        })
        .exactOptional(),
      macros: z
        .array(
          z.object({
            name: z.string(),
            params: z.string().meta({ description: 'verbatim parameter list' }),
            is_table: z.boolean(),
          }),
        )
        .meta({
          description:
            'Macros this script provides to the workspace registry (deployed `// macros` library). Omitted when empty.',
        })
        .exactOptional(),
      dbt: z
        .object({ model_count: z.int() })
        .meta({
          description:
            'Set on a `dbt` script, which owns a whole project rather than a single output. Omitted otherwise.',
        })
        .exactOptional(),
    }),
  ),
  edges: z.array(
    z.object({
      runnable_path: z.string(),
      runnable_kind: AssetUsageKindSchema,
      asset_kind: AssetKindSchema,
      asset_path: z.string(),
      access_type: AssetUsageAccessTypeSchema.exactOptional(),
    }),
  ),
  triggers: z.array(
    z.xor([
      z
        .object({
          trigger_kind: z.literal('asset'),
          asset_kind: AssetKindSchema,
          asset_path: z.string(),
          runnable_kind: AssetUsageKindSchema,
          runnable_path: z.string(),
        })
        .meta({ description: 'Asset trigger edge (`// on <asset>`)' }),
      z
        .object({
          trigger_kind: z.enum([
            'schedule',
            'email',
            'kafka',
            'mqtt',
            'nats',
            'postgres',
            'sqs',
            'gcp',
          ]),
          path: z.string(),
          runnable_kind: AssetUsageKindSchema,
          runnable_path: z.string(),
        })
        .meta({
          description:
            "Native trigger edge (schedule, email, kafka, ...). `path` is the trigger row's path.",
        }),
    ]),
  ),
  macro_edges: z
    .array(
      z.object({
        lib_path: z.string(),
        consumer_path: z.string(),
        macro_names: z.array(z.string()),
        via_use: z.boolean(),
      }),
    )
    .meta({
      description:
        'Macro-library → consumer edges (deploy-recorded call detection plus `// use`). Omitted when empty.',
    })
    .exactOptional(),
  test_edges: z
    .array(
      z.object({
        producer_kind: AssetUsageKindSchema,
        producer_path: z.string(),
        runnable_kind: AssetUsageKindSchema,
        runnable_path: z.string(),
        asset_kind: AssetKindSchema,
        asset_path: z.string(),
      }),
    )
    .meta({
      description:
        'Ordering-only "must-run-after" edges — a `// data_test relationships` (or custom test reading a pipeline asset) requires the referenced asset\'s producer to run before the tested script. Not a data-consumption edge; fed into the cascade topo-sort so cold runs order correctly. Omitted when empty.',
    })
    .exactOptional(),
  dbt_edges: z
    .array(z.object({ from_asset_path: z.string(), to_asset_path: z.string() }))
    .meta({
      description:
        "`ref()` lineage BETWEEN two dbt models, in the terms the canvas draws — the relations, not dbt's node ids. Without it every model hangs off the one dbt runnable and the project reads as a flat fan-out. Omitted when empty.",
    })
    .exactOptional(),
  dbt_snapshot_job: z
    .uuid()
    .meta({
      description:
        "The job whose own snapshot the dbt half was resolved from, when one was asked for and found. A run page polls the graph while its job runs, because a dynamic descriptor's snapshot is written mid-run, and this is what tells it to stop. Omitted when the answer came from the version's deployed graph.",
    })
    .exactOptional(),
  dbt_graph_ingested_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'When the dbt half on screen was parsed, for a graph pinned to a job. What the dbt editor labels its provenance with — "parsed from the editor at 14:32" against "as of last deploy" — since the two are drawn identically and the ambiguity would otherwise just move into the editor. Omitted for the unpinned workspace graph, which spans every project and so has no one time.',
    })
    .exactOptional(),
})

export type AssetGraph = z.infer<typeof AssetGraphSchema>

export const DbtColumnLineageSchema = z
  .object({
    edges: z.array(
      z.object({
        from_asset_path: z.string(),
        from_column: z.string(),
        to_asset_path: z.string(),
        to_column: z.string(),
        kind: z
          .string()
          .meta({
            description:
              "dbt's own word for how the value travelled — `copy` (passthrough) or `mod` (transformed). Not an enum: the engine treats the set as open.",
          }),
      }),
    ),
    truncated: z
      .boolean()
      .meta({
        description:
          'The component reaches further than `edges`, which holds the part nearest the asked-for relations. A trace that stops short is otherwise indistinguishable from one that ends.',
      }),
  })
  .meta({
    description:
      "The direct column-to-column lineage the asked-for relations' columns sit in — the connected component around them — in the terms the canvas draws: relations and columns, never dbt's node ids.",
  })

export type DbtColumnLineage = z.infer<typeof DbtColumnLineageSchema>

export const UserDraftOverlaySchema = z
  .object({
    is_draft: z.boolean(),
    draft_saved_at: z.iso.datetime({ offset: true }).exactOptional(),
    draft_base: z
      .string()
      .meta({
        description:
          'The deployed version the draft forked from, as text whatever the\nkind (script hash, flow version id, app version id). Compare to the\ndeployed head to tell a draft that is behind. Absent when there is\nno draft or it was never forked from a deploy.\n',
      })
      .exactOptional(),
    no_deployed: z.boolean().exactOptional(),
    draft: z.any().exactOptional(),
    other_drafts_users: z
      .array(
        z.object({
          username: z
            .string()
            .nullable()
            .meta({
              description:
                'Workspace username of the draft owner. `null` represents\nthe legacy workspace-level (NULL-email) row. Emails never\nleave the server.\n',
            })
            .exactOptional(),
          draft_saved_at: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'When this user\'s draft was last saved (`draft.created_at`),\nsurfaced in the fork modal as "Last updated".\n',
            }),
        }),
      )
      .meta({
        description:
          'Other workspace users (and the legacy NULL-email row, if any)\nwith a saved draft at the same path. Populated only on the\nauthed user\'s "get by path" responses for kinds the editor\nsurfaces a fork banner for (script, flow, app, raw_app).\nEmpty / omitted for kinds without that UI.\n',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Overlay fields added to every "get by path" response that accepts\nthe `get_draft` query parameter. The deployed payload is sent\nuntouched in the response body; the authed user\'s saved draft\nfor this path — whatever shape the editor wrote — is attached\nas the sibling `draft` field when `get_draft=true` and a draft\nexists. The frontend pairs the two to present diff / reset /\ndiscard UI; the server never merges them.\n\nWhen `no_deployed=true` there is no deployed row at this path —\nthe response body is a best-effort stand-in synthesized from\nthe draft, and only `draft` is canonical. Callers should disable\n"diff vs deployed" UI in that case.\n',
  })

export type UserDraftOverlay = z.infer<typeof UserDraftOverlaySchema>

export const UserDraftItemKindSchema = z
  .enum([
    'script',
    'flow',
    'app',
    'raw_app',
    'resource',
    'variable',
    'trigger_schedule',
    'trigger_webhook',
    'trigger_default_email',
    'trigger_email',
    'trigger_http',
    'trigger_websocket',
    'trigger_postgres',
    'trigger_kafka',
    'trigger_nats',
    'trigger_mqtt',
    'trigger_amqp',
    'trigger_sqs',
    'trigger_gcp',
    'trigger_azure',
    'trigger_poll',
    'trigger_cli',
    'trigger_nextcloud',
    'trigger_google',
    'trigger_github',
    'data_pipeline',
  ])
  .meta({
    description:
      'Closed set of item kinds a user can autosave as a draft. Mirrors the\nPostgres `DRAFT_KIND` enum and the backend `UserDraftItemKind`.\n',
  })

export type UserDraftItemKind = z.infer<typeof UserDraftItemKindSchema>

export const DraftItemRefSchema = z.object({ kind: UserDraftItemKindSchema, path: z.string() })

export type DraftItemRef = z.infer<typeof DraftItemRefSchema>

export const StaticTransformSchema = z
  .object({
    value: z
      .any()
      .meta({ description: "The static value. For resources, use format '$res:path/to/resource'" })
      .exactOptional(),
    type: z.literal('static'),
  })
  .meta({
    description:
      "Static value passed directly to the step. Use for hardcoded values or resource references like '$res:path/to/resource'",
  })

export type StaticTransform = z.infer<typeof StaticTransformSchema>

export const JavascriptTransformSchema = z
  .object({
    expr: z
      .string()
      .meta({
        description:
          'JavaScript expression returning the value. Available variables - results (object with all previous step results), flow_input (flow inputs), flow_input.iter (in loops)',
      }),
    type: z.literal('javascript'),
  })
  .meta({
    description:
      "JavaScript expression evaluated at runtime. Can reference previous step results via 'results.step_id' or flow inputs via 'flow_input.property'. Inside for loops, use 'flow_input.iter.value' for the current iteration value (in while loops it equals 'flow_input.iter.index')",
  })

export type JavascriptTransform = z.infer<typeof JavascriptTransformSchema>

export const AiTransformSchema = z
  .object({ type: z.literal('ai') })
  .meta({
    description:
      'Value resolved by the AI runtime for this input. The AI engine decides how to satisfy the parameter.',
  })

export type AiTransform = z.infer<typeof AiTransformSchema>

export const InputTransformSchema = z
  .xor([
    z.intersection(StaticTransformSchema, z.object({ type: z.literal('static') })),
    z.intersection(JavascriptTransformSchema, z.object({ type: z.literal('javascript') })),
    z.intersection(AiTransformSchema, z.object({ type: z.literal('ai') })),
  ])
  .meta({
    description:
      'Maps input parameters for a step. Can be a static value or a JavaScript expression that references previous results or flow inputs',
  })

export type InputTransform = z.infer<typeof InputTransformSchema>

export const RawScriptSchema = z
  .object({
    input_transforms: z
      .record(z.string(), InputTransformSchema)
      .meta({
        description:
          "Map of parameter names to their values (static or JavaScript expressions). These become the script's input arguments",
      }),
    content: z
      .string()
      .meta({ description: "The script source code. Should export a 'main' function" }),
    language: z
      .enum([
        'deno',
        'bun',
        'bunnative',
        'python3',
        'go',
        'bash',
        'powershell',
        'postgresql',
        'mysql',
        'bigquery',
        'snowflake',
        'mssql',
        'oracledb',
        'graphql',
        'nativets',
        'php',
        'rust',
        'ansible',
        'csharp',
        'nu',
        'java',
        'ruby',
        'rlang',
        'duckdb',
      ])
      .meta({ description: 'Programming language for this script' }),
    path: z.string().meta({ description: 'Optional path for saving this script' }).exactOptional(),
    lock: z.string().meta({ description: 'Lock file content for dependencies' }).exactOptional(),
    type: z.literal('rawscript'),
    tag: z.string().meta({ description: 'Worker group tag for execution routing' }).exactOptional(),
    concurrent_limit: z
      .number()
      .meta({ description: 'Maximum concurrent executions of this script' })
      .exactOptional(),
    concurrency_time_window_s: z
      .number()
      .meta({ description: 'Time window for concurrent_limit' })
      .exactOptional(),
    on_concurrency_limit: z
      .enum(['queue', 'fail'])
      .meta({
        description:
          'What a run of this step does when its concurrency limit is reached. `queue` (default) re-queues it to a later slot, `fail` ends it immediately as failed.',
      })
      .exactOptional(),
    custom_concurrency_key: z
      .string()
      .meta({ description: 'Custom key for grouping concurrent executions' })
      .exactOptional(),
    is_trigger: z
      .boolean()
      .meta({ description: 'If true, this script is a trigger that can start the flow' })
      .exactOptional(),
    assets: z
      .array(
        z.object({
          path: z.string().meta({ description: 'Path to the asset' }),
          kind: z
            .enum(['s3object', 'resource', 'ducklake', 'datatable', 'volume', 'dbt'])
            .meta({ description: 'Type of asset' }),
          access_type: z
            .enum(['r', 'w', 'rw'])
            .nullable()
            .meta({ description: 'Access level for this asset' })
            .exactOptional(),
          alt_access_type: z
            .enum(['r', 'w', 'rw'])
            .nullable()
            .meta({ description: 'Alternative access level' })
            .exactOptional(),
        }),
      )
      .meta({
        description: 'External resources this script accesses (S3 objects, resources, etc.)',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Inline script with code defined directly in the flow. Use 'bun' as default language if unspecified. The script receives arguments from input_transforms",
  })

export type RawScript = z.infer<typeof RawScriptSchema>

export const PathScriptSchema = z
  .object({
    input_transforms: z
      .record(z.string(), InputTransformSchema)
      .meta({
        description:
          "Map of parameter names to their values (static or JavaScript expressions). These become the script's input arguments",
      }),
    path: z
      .string()
      .meta({ description: "Path to the script in the workspace (e.g., 'f/scripts/send_email')" }),
    hash: z
      .string()
      .meta({ description: 'Optional specific version hash of the script to use' })
      .exactOptional(),
    type: z.literal('script'),
    tag_override: z
      .string()
      .meta({ description: "Override the script's default worker group tag" })
      .exactOptional(),
    is_trigger: z
      .boolean()
      .meta({ description: 'If true, this script is a trigger that can start the flow' })
      .exactOptional(),
  })
  .meta({
    description:
      'Reference to an existing script by path. Use this when calling a previously saved script instead of writing inline code',
  })

export type PathScript = z.infer<typeof PathScriptSchema>

export const PathFlowSchema = z
  .object({
    input_transforms: z
      .record(z.string(), InputTransformSchema)
      .meta({
        description:
          "Map of parameter names to their values (static or JavaScript expressions). These become the subflow's input arguments",
      }),
    path: z
      .string()
      .meta({ description: "Path to the flow in the workspace (e.g., 'f/flows/process_user')" }),
    tag_override: z
      .string()
      .meta({
        description:
          "Override the subflow's worker group tag. Its steps run on this tag unless the subflow sets preserve_step_tags",
      })
      .exactOptional(),
    type: z.literal('flow'),
  })
  .meta({
    description:
      'Reference to an existing flow by path. Use this to call another flow as a subflow',
  })

export type PathFlow = z.infer<typeof PathFlowSchema>

export const IdentitySchema = z
  .object({
    type: z.literal('identity'),
    flow: z
      .boolean()
      .meta({ description: 'If true, marks this as a flow identity (special handling)' })
      .exactOptional(),
  })
  .meta({
    description:
      'Pass-through module that returns its input unchanged. Useful for flow structure or as a placeholder',
  })

export type Identity = z.infer<typeof IdentitySchema>

export const ProviderConfigSchema = z
  .object({
    kind: z
      .enum([
        'openai',
        'azure_openai',
        'azure_foundry',
        'anthropic',
        'mistral',
        'deepseek',
        'googleai',
        'groq',
        'openrouter',
        'togetherai',
        'customai',
        'aws_bedrock',
        'typesafe',
        'cloudflare',
      ])
      .meta({ description: 'Supported AI provider types' }),
    resource: z
      .string()
      .meta({
        description:
          "Resource reference in format '$res:{resource_path}' pointing to provider credentials",
      }),
    model: z
      .string()
      .meta({
        description: "Model identifier (e.g., 'gpt-4', 'claude-3-opus-20240229', 'gemini-pro')",
      }),
    reasoning_effort: z
      .string()
      .meta({
        description:
          "Provider-native reasoning effort token (e.g. 'low', 'high', 'none') for models that support extended thinking. Optional; unset leaves the provider default.",
      })
      .exactOptional(),
  })
  .meta({
    description: 'Complete AI provider configuration with resource reference and model selection',
  })

export type ProviderConfig = z.infer<typeof ProviderConfigSchema>

export const ProviderTransformSchema = z
  .xor([
    z
      .object({ value: ProviderConfigSchema, type: z.literal('static') })
      .meta({ description: 'Static provider configuration passed directly to the AI agent' }),
    z.intersection(JavascriptTransformSchema, z.object({ type: z.literal('javascript') })),
    z.intersection(AiTransformSchema, z.object({ type: z.literal('ai') })),
  ])
  .meta({
    description:
      'Provider configuration - can be static (ProviderConfig), JavaScript expression, or AI-determined',
  })

export type ProviderTransform = z.infer<typeof ProviderTransformSchema>

export const MemoryConfigSchema = z
  .discriminatedUnion('kind', [
    z.object({ kind: z.literal('off') }).meta({ description: 'No conversation memory/context' }),
    z
      .object({
        kind: z.literal('window'),
        context_length: z
          .int()
          .meta({
            description: 'Number of most recent messages to load and store. 0 turns memory off.',
          }),
      })
      .meta({
        description:
          "Keeps the most recent messages of the memory named by the run's memory id (or the step's\n`memory_id`). Without a memory id the agent runs without memory.\n",
      }),
    z
      .object({
        kind: z.literal('compaction'),
        context_window: z
          .int()
          .meta({
            description:
              'Overrides the context window looked up from the model, in tokens. Only a model\nWindmill does not know needs one; those fall back to 128000.\n',
          })
          .exactOptional(),
      })
      .meta({
        description:
          "Keeps the whole memory named by the run's memory id (or the step's `memory_id`), replacing\nits older part with a summary as the conversation approaches the model's context window.\nWithout a memory id the agent runs without memory, and compaction bounds the run's own loop.\n",
      }),
    z
      .object({
        kind: z.literal('auto'),
        context_length: z
          .int()
          .meta({ description: 'Maximum number of messages to retain in context' })
          .exactOptional(),
        memory_id: z
          .string()
          .meta({ description: 'Identifier for persistent memory across agent invocations' })
          .exactOptional(),
      })
      .meta({
        description:
          "Deprecated, still read as it was written: the run's memory id, else the `memory_id` here.\nThe step's own `memory_id` is not read while this kind is set; switch the kind to `window`\nto use it. Without a `context_length`, or with 0, it is `off` and reads `previous_messages`.\n",
        deprecated: true,
      }),
    z
      .object({
        kind: z.literal('manual'),
        messages: z.array(
          z
            .object({ role: z.enum(['user', 'assistant', 'system']), content: z.string() })
            .meta({ description: 'A single message in conversation history' }),
        ),
      })
      .meta({
        description:
          'Deprecated, still read as it was written. Move the step to `off` with `previous_messages` instead.',
        deprecated: true,
      }),
  ])
  .meta({
    description:
      'Managed memory, stored by Windmill and replayed with each request. The memory is named by a memory id, see `memory_id`. While it is off, a step can supply its history in `previous_messages`.',
  })

export type MemoryConfig = z.infer<typeof MemoryConfigSchema>

export const AiDecisionSchema = z
  .object({
    input_transforms: z
      .object({
        provider: ProviderTransformSchema,
        state: InputTransformSchema.meta({
          description:
            'What the questions are asked about: a string, an object or an array of strings.\nAn object with descriptive keys holding only what the questions need works best.\nExample: { message: flow_input.message, plan: results.a.plan }\n',
        }),
        questions: InputTransformSchema.meta({
          description:
            "Object mapping each question name to { type, instructions, criteria }, where type is:\n- 'choice': criteria maps each option to its description (up to 255); the answer\n  has choice, probabilities and confidence\n- 'score': criteria is an ordered array of 2 to 10 level descriptions; the answer\n  has score, legend, probabilities and confidence\n- 'noul': yes/no, criteria optionally { true, false } descriptions; the answer has\n  noul, the probability of yes (0 to 1)\nExample: { intent: { type: 'choice', instructions: 'What does the customer want?',\ncriteria: { refund: 'Money back', bug: 'Something is broken' } } }\n",
        }),
      })
      .meta({ description: 'Input parameters for the decision mapped to their values' }),
    type: z.literal('aidecision'),
    tag: z
      .string()
      .meta({
        description:
          "Worker group tag for execution routing. If not set, the step runs on the flow's tag (default `flow`)",
      })
      .exactOptional(),
  })
  .meta({
    description:
      "AI decision step: one call to a decision model (TypeSafe's Jev, Cloudflare's\nJev-compatible Clef, or OpenAI's or Gemini's Decisions API) that answers typed questions about a\nstate with calibrated probabilities, instead of generating text.\nPrefer it over an AI agent to classify, route, score or check something: it is fast,\ncheap and its answers are structured. Its result is { output: { <question name>: answer },\nmodel, usage }, so a later step reads e.g. results.<id>.output.intent.choice. To route on\nthe answers, follow it with a branchone whose branch exprs read\nresults.<id>.output.<question>.choice. Usable as an AI agent tool, where the calling agent\nsupplies the state.\n",
  })

export type AiDecision = z.infer<typeof AiDecisionSchema>

export const StopAfterIfSchema = z
  .object({
    skip_if_stopped: z
      .boolean()
      .meta({ description: 'If true, following steps are skipped when this condition triggers' })
      .exactOptional(),
    expr: z
      .string()
      .meta({
        description:
          "JavaScript expression evaluated after the module runs. Can use 'result' (step's result) or 'flow_input'. Return true to stop",
      }),
    error_message: z
      .string()
      .nullable()
      .meta({
        description:
          'Custom error message when stopping with an error. Mutually exclusive with skip_if_stopped. If set to a non-empty string, the flow stops with this error. If empty string, a default error message is used. If null or omitted, no error is raised.',
      })
      .exactOptional(),
    error_include_result: z
      .boolean()
      .meta({
        description:
          "When stopping with an error (error_message set), embed the stopping step's own result inside the raised error object (as error.result) instead of discarding it. The top-level result stays { error }. Defaults to false.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Early termination condition for a module' })

export type StopAfterIf = z.infer<typeof StopAfterIfSchema>

export const RetrySchema = z
  .object({
    constant: z
      .object({
        attempts: z.int().meta({ description: 'Number of retry attempts' }).exactOptional(),
        seconds: z.int().meta({ description: 'Seconds to wait between retries' }).exactOptional(),
      })
      .meta({ description: 'Retry with constant delay between attempts' })
      .exactOptional(),
    exponential: z
      .object({
        attempts: z.int().meta({ description: 'Number of retry attempts' }).exactOptional(),
        multiplier: z
          .int()
          .meta({ description: 'Multiplier for exponential backoff' })
          .exactOptional(),
        seconds: z
          .int()
          .min(1)
          .meta({
            description:
              'Base of the exponential (seconds); the n-th retry waits multiplier × seconds^n, where n counts constant retries too',
          })
          .exactOptional(),
        random_factor: z
          .int()
          .min(0)
          .max(100)
          .meta({ description: 'Random jitter percentage (0-100) to avoid thundering herd' })
          .exactOptional(),
      })
      .meta({
        description: 'Retry with exponential backoff: the n-th retry waits multiplier × seconds^n',
      })
      .exactOptional(),
    retry_if: z
      .object({
        expr: z
          .string()
          .meta({
            description:
              "JavaScript expression that returns true to retry. Has access to 'result' and 'error' variables",
          }),
      })
      .meta({ description: 'Conditional retry based on error or result' })
      .exactOptional(),
  })
  .meta({ description: 'Retry configuration for failed module executions' })

export type Retry = z.infer<typeof RetrySchema>

type FlowModuleType = {
  id: string
  value: z.infer<typeof FlowModuleValueSchema>
  stop_after_if?: z.infer<typeof StopAfterIfSchema>
  stop_after_all_iters_if?: z.infer<typeof StopAfterIfSchema>
  skip_if?: { expr: string }
  sleep?: z.infer<typeof InputTransformSchema>
  cache_ttl?: number
  cache_ignore_s3_path?: boolean
  timeout?: z.infer<typeof InputTransformSchema>
  delete_after_secs?: number
  summary?: string
  mock?: { enabled?: boolean; return_value?: { [key: string]: unknown }; preview_only?: boolean }
  suspend?: {
    required_events?: number
    timeout?: number
    resume_form?: { schema?: { [key: string]: unknown } }
    user_auth_required?: boolean
    user_groups_required?: z.infer<typeof InputTransformSchema>
    self_approval_disabled?: boolean
    hide_cancel?: boolean
    continue_on_disapprove_timeout?: boolean
    skin?: 'detailed' | 'minimal'
    show_on_home?: boolean
  }
  priority?: number
  continue_on_error?: boolean
  job_token_scopes?: string[] | null
  retry?: z.infer<typeof RetrySchema>
  debouncing?: {
    debounce_delay_s?: number
    debounce_key?: string
    debounce_args_to_accumulate?: string[]
    max_total_debouncing_time?: number
    max_total_debounces_amount?: number
  }
}

export const FlowModuleSchema: z.ZodType<FlowModuleType> = z
  .object({
    id: z
      .string()
      .meta({
        description:
          "Unique identifier for this step. Used to reference results via 'results.step_id'. Must be a valid identifier (alphanumeric, underscore, hyphen)",
      }),
    value: z.lazy(() => FlowModuleValueSchema),
    stop_after_if: StopAfterIfSchema.meta({
      description: 'Early termination condition evaluated after this step completes',
    }).exactOptional(),
    stop_after_all_iters_if: StopAfterIfSchema.meta({
      description:
        'For loops only - early termination condition evaluated after all iterations complete',
    }).exactOptional(),
    skip_if: z
      .object({
        expr: z
          .string()
          .meta({
            description:
              "JavaScript expression that returns true to skip. Can use 'flow_input' or 'results.<step_id>'",
          }),
      })
      .meta({
        description: 'Conditionally skip this step based on previous results or flow inputs',
      })
      .exactOptional(),
    sleep: InputTransformSchema.meta({
      description:
        'Delay after this step completes, before the next step starts (in seconds or as expression)',
    }).exactOptional(),
    cache_ttl: z
      .number()
      .meta({ description: "Cache duration in seconds for this step's results" })
      .exactOptional(),
    cache_ignore_s3_path: z.boolean().exactOptional(),
    timeout: InputTransformSchema.meta({
      description: 'Maximum execution time in seconds (static value or expression)',
    }).exactOptional(),
    delete_after_secs: z
      .int()
      .meta({
        description:
          "If set, delete the step's args, result and logs after this many seconds following job completion",
      })
      .exactOptional(),
    summary: z
      .string()
      .meta({ description: 'Short description of what this step does' })
      .exactOptional(),
    mock: z
      .object({
        enabled: z
          .boolean()
          .meta({ description: 'If true, return mock value instead of executing' })
          .exactOptional(),
        return_value: z.any().meta({ description: 'Value to return when mocked' }).exactOptional(),
        preview_only: z
          .boolean()
          .meta({
            description:
              'If true, the mock applies only to runs started as a flow preview (from the editor, and every job under it, subflows included). Absent or false, it applies to every run.',
          })
          .exactOptional(),
      })
      .meta({ description: 'Mock configuration for testing without executing the actual step' })
      .exactOptional(),
    suspend: z
      .object({
        required_events: z
          .int()
          .meta({ description: 'Number of approvals required before continuing' })
          .exactOptional(),
        timeout: z
          .int()
          .meta({ description: 'Timeout in seconds before auto-continuing or canceling' })
          .exactOptional(),
        resume_form: z
          .object({
            schema: z
              .object({})
              .meta({ description: 'JSON Schema for the resume form' })
              .exactOptional(),
          })
          .meta({ description: 'Form schema for collecting input when resuming' })
          .exactOptional(),
        user_auth_required: z
          .boolean()
          .meta({ description: 'If true, only authenticated users can approve' })
          .exactOptional(),
        user_groups_required: InputTransformSchema.meta({
          description: 'Expression or list of groups that can approve',
        }).exactOptional(),
        self_approval_disabled: z
          .boolean()
          .meta({ description: 'If true, the user who started the flow cannot approve' })
          .exactOptional(),
        hide_cancel: z
          .boolean()
          .meta({ description: 'If true, hide the cancel button on the approval form' })
          .exactOptional(),
        continue_on_disapprove_timeout: z
          .boolean()
          .meta({ description: 'If true, continue flow on timeout instead of canceling' })
          .exactOptional(),
        skin: z
          .enum(['detailed', 'minimal'])
          .meta({
            description:
              "How the approval request is presented, on the approval page and in Slack/Teams approval messages. 'detailed' (used when unset) shows the flow details (arguments, graph, approvers); 'minimal' shows only the request: the step description, form and approve/reject actions",
          })
          .exactOptional(),
        show_on_home: z
          .boolean()
          .meta({
            description:
              'If true, a run waiting on this step is listed on the Home page of each user who can approve it. Leave unset when the approval request is sent through another channel (Slack, Discord, email), so it does not sit there unanswered',
          })
          .exactOptional(),
      })
      .meta({ description: 'Configuration for approval/resume steps that wait for user input' })
      .exactOptional(),
    priority: z
      .number()
      .meta({ description: 'Execution priority for this step (higher numbers run first)' })
      .exactOptional(),
    continue_on_error: z
      .boolean()
      .meta({ description: 'If true, flow continues even if this step fails' })
      .exactOptional(),
    job_token_scopes: z
      .array(z.string())
      .nullable()
      .meta({
        description:
          "Scopes the token of this step's jobs is restricted to (domain:action[:resource], e.g. oidc:write), on top of the flow's own restriction: a step can only narrow it. Applies to everything the step runs (loop and branch bodies, AI agent tools).",
      })
      .exactOptional(),
    retry: RetrySchema.meta({
      description: 'Retry configuration if this step fails',
    }).exactOptional(),
    debouncing: z
      .object({
        debounce_delay_s: z
          .int()
          .meta({
            description: "Delay in seconds to debounce this step's executions across flow runs",
          })
          .exactOptional(),
        debounce_key: z
          .string()
          .meta({
            description:
              'Expression to group debounced executions. Supports $workspace and $args[name]. Default: $workspace/flow/<flow_path>-<step_id>',
          })
          .exactOptional(),
        debounce_args_to_accumulate: z
          .array(z.string())
          .meta({ description: 'Array-type arguments to accumulate across debounced executions' })
          .exactOptional(),
        max_total_debouncing_time: z
          .int()
          .meta({ description: 'Maximum total time in seconds before forced execution' })
          .exactOptional(),
        max_total_debounces_amount: z
          .int()
          .meta({ description: 'Maximum number of debounces before forced execution' })
          .exactOptional(),
      })
      .meta({ description: 'Debounce configuration for this step (EE only)' })
      .exactOptional(),
  })
  .meta({ description: 'A single step in a flow. Can be a script, subflow, loop, or branch' })

export type FlowModule = z.infer<typeof FlowModuleSchema>

type FlowModuleValueType =
  | z.infer<typeof RawScriptSchema>
  | z.infer<typeof PathScriptSchema>
  | z.infer<typeof PathFlowSchema>
  | z.infer<typeof ForloopFlowSchema>
  | z.infer<typeof WhileloopFlowSchema>
  | z.infer<typeof BranchOneSchema>
  | z.infer<typeof BranchAllSchema>
  | z.infer<typeof IdentitySchema>
  | z.infer<typeof AiAgentSchema>
  | z.infer<typeof AiDecisionSchema>

export const FlowModuleValueSchema: z.ZodType<FlowModuleValueType> = z
  .xor([
    z.intersection(RawScriptSchema, z.object({ type: z.literal('rawscript') })),
    z.intersection(PathScriptSchema, z.object({ type: z.literal('script') })),
    z.intersection(PathFlowSchema, z.object({ type: z.literal('flow') })),
    z.intersection(
      z.lazy(() => ForloopFlowSchema),
      z.object({ type: z.literal('forloopflow') }),
    ),
    z.intersection(
      z.lazy(() => WhileloopFlowSchema),
      z.object({ type: z.literal('whileloopflow') }),
    ),
    z.intersection(
      z.lazy(() => BranchOneSchema),
      z.object({ type: z.literal('branchone') }),
    ),
    z.intersection(
      z.lazy(() => BranchAllSchema),
      z.object({ type: z.literal('branchall') }),
    ),
    z.intersection(IdentitySchema, z.object({ type: z.literal('identity') })),
    z.intersection(
      z.lazy(() => AiAgentSchema),
      z.object({ type: z.literal('aiagent') }),
    ),
    z.intersection(AiDecisionSchema, z.object({ type: z.literal('aidecision') })),
  ])
  .meta({
    description:
      'The actual implementation of a flow step. Can be a script (inline or referenced), subflow, loop, branch, or special module type',
  })

export type FlowModuleValue = z.infer<typeof FlowModuleValueSchema>

type ForloopFlowType = {
  modules: z.infer<typeof FlowModuleSchema>[]
  iterator: z.infer<typeof InputTransformSchema>
  skip_failures: boolean
  failure_threshold?: z.infer<typeof InputTransformSchema>
  type: 'forloopflow'
  parallel?: boolean
  parallelism?: z.infer<typeof InputTransformSchema>
  squash?: boolean
  iteration_label?: z.infer<typeof InputTransformSchema>
}

export const ForloopFlowSchema: z.ZodType<ForloopFlowType> = z
  .object({
    modules: z
      .array(z.lazy(() => FlowModuleSchema))
      .meta({
        description:
          "Steps to execute for each iteration. These can reference the iteration value via 'flow_input.iter.value'",
      }),
    iterator: InputTransformSchema.meta({
      description:
        "JavaScript expression that returns an array to iterate over. Can reference 'results.step_id' or 'flow_input'",
    }),
    skip_failures: z
      .boolean()
      .meta({
        description:
          "If true, iteration failures don't stop the loop. Failed iterations return null",
      }),
    failure_threshold: InputTransformSchema.meta({
      description:
        "With skip_failures, the loop fails with an error named 'FailureThresholdReached' as soon as this many iterations have failed. Static number or expression (e.g. 'Math.ceil(flow_input.targets.length * 0.1)' for a percentage), evaluated once when the loop starts. A sequential loop stops at the iteration that reaches it. A parallel loop cancels the iterations no worker has picked up yet, including those held back by parallelism, while iterations already picked up finish; set parallelism to bound how many are in flight when the threshold is reached",
    }).exactOptional(),
    type: z.literal('forloopflow'),
    parallel: z
      .boolean()
      .meta({
        description:
          'If true, iterations run concurrently (faster for I/O-bound operations). Use with parallelism to control concurrency',
      })
      .exactOptional(),
    parallelism: InputTransformSchema.meta({
      description:
        'Maximum number of concurrent iterations when parallel=true. Limits resource usage. Can be static number or expression',
    }).exactOptional(),
    squash: z.boolean().exactOptional(),
    iteration_label: InputTransformSchema.meta({
      description:
        "Optional expression evaluated once per iteration into the label the run viewers show for it, e.g. 'flow_input.iter.value.name'. It can reference 'flow_input.iter' and 'results'. Purely informational, a failing expression leaves the iteration unlabelled and never fails it. Labels are capped at 100 characters",
    }).exactOptional(),
  })
  .meta({
    description:
      "Executes nested modules in a loop over an iterator. Inside the loop, use 'flow_input.iter.value' to access the current iteration value, and 'flow_input.iter.index' for the index. Supports parallel execution for better performance on I/O-bound operations",
  })

export type ForloopFlow = z.infer<typeof ForloopFlowSchema>

type WhileloopFlowType = {
  modules: z.infer<typeof FlowModuleSchema>[]
  skip_failures: boolean
  type: 'whileloopflow'
  parallel?: boolean
  parallelism?: z.infer<typeof InputTransformSchema>
  squash?: boolean
  max_iterations?: number
  max_duration_secs?: number
  failure_threshold?: z.infer<typeof InputTransformSchema>
}

export const WhileloopFlowSchema: z.ZodType<WhileloopFlowType> = z
  .object({
    modules: z
      .array(z.lazy(() => FlowModuleSchema))
      .meta({ description: 'Steps to execute in each iteration' }),
    skip_failures: z
      .boolean()
      .meta({
        description:
          "If true, iteration failures don't stop the loop. Failed iterations return null",
      }),
    type: z.literal('whileloopflow'),
    parallel: z
      .boolean()
      .meta({
        description: 'If true, iterations run concurrently (use with caution in while loops)',
      })
      .exactOptional(),
    parallelism: InputTransformSchema.meta({
      description: 'Maximum number of concurrent iterations when parallel=true',
    }).exactOptional(),
    squash: z.boolean().exactOptional(),
    max_iterations: z
      .int()
      .min(1)
      .meta({
        description:
          "Maximum number of iterations. Checked after each iteration; when reached and stop_after_if did not stop the loop, the loop fails with an error named 'LoopExhausted'",
      })
      .exactOptional(),
    max_duration_secs: z
      .int()
      .min(1)
      .meta({
        description:
          "Maximum wall-clock seconds since the first iteration started, checked after each iteration. A running iteration is not interrupted, so the loop can exceed the limit by up to one iteration; the timeout of the body's steps caps an iteration. When reached and stop_after_if did not stop the loop, the loop fails with an error named 'LoopExhausted'",
      })
      .exactOptional(),
    failure_threshold: InputTransformSchema.meta({
      description:
        "With skip_failures, the loop fails with an error named 'FailureThresholdReached' at the iteration that brings the failed iterations to this count. Static number or expression, evaluated once when the loop starts",
    }).exactOptional(),
  })
  .meta({
    description:
      "Executes nested modules repeatedly until stopped. The implicit iterator is the iteration counter, so 'flow_input.iter.value' equals 'flow_input.iter.index' (0, 1, 2, ...) and never carries state. To carry state across iterations, a step reads its own previous-iteration result via 'results.<its_own_id>' with a first-iteration fallback - the loop's stop_after_if must then be on that inner step (a plain single-step body with stop_after_if on the loop module does not resolve 'results' across iterations and never terminates); plain counters can instead be derived from 'flow_input.iter.index', which works in every configuration. stop_after_if is evaluated after each iteration - on the loop module 'result' is the last iteration's result",
  })

export type WhileloopFlow = z.infer<typeof WhileloopFlowSchema>

type BranchOneType = {
  branches: { summary?: string; expr: string; modules: z.infer<typeof FlowModuleSchema>[] }[]
  default: z.infer<typeof FlowModuleSchema>[]
  type: 'branchone'
}

export const BranchOneSchema: z.ZodType<BranchOneType> = z
  .object({
    branches: z
      .array(
        z.object({
          summary: z
            .string()
            .meta({ description: 'Short description of this branch condition' })
            .exactOptional(),
          expr: z
            .string()
            .meta({
              description:
                "JavaScript expression that returns boolean. Can use 'results.step_id' or 'flow_input'. First true expr wins",
            }),
          modules: z
            .array(z.lazy(() => FlowModuleSchema))
            .meta({ description: "Steps to execute if this branch's expr is true" }),
        }),
      )
      .meta({
        description:
          'Array of branches to evaluate in order. The first branch with expr evaluating to true executes',
      }),
    default: z
      .array(z.lazy(() => FlowModuleSchema))
      .meta({ description: 'Steps to execute if no branch expressions match' }),
    type: z.literal('branchone'),
  })
  .meta({
    description:
      'Conditional branching where only the first matching branch executes. Branches are evaluated in order, and the first one with a true expression runs. If no branches match, the default branch executes',
  })

export type BranchOne = z.infer<typeof BranchOneSchema>

type BranchAllType = {
  branches: {
    summary?: string
    skip_failure?: boolean
    modules: z.infer<typeof FlowModuleSchema>[]
  }[]
  type: 'branchall'
  parallel?: boolean
  parallelism?: z.infer<typeof InputTransformSchema>
}

export const BranchAllSchema: z.ZodType<BranchAllType> = z
  .object({
    branches: z
      .array(
        z.object({
          summary: z
            .string()
            .meta({ description: "Short description of this branch's purpose" })
            .exactOptional(),
          skip_failure: z
            .boolean()
            .meta({ description: "If true, failure in this branch doesn't fail the entire flow" })
            .exactOptional(),
          modules: z
            .array(z.lazy(() => FlowModuleSchema))
            .meta({ description: 'Steps to execute in this branch' }),
        }),
      )
      .meta({
        description: 'Array of branches that all execute (either in parallel or sequentially)',
      }),
    type: z.literal('branchall'),
    parallel: z
      .boolean()
      .meta({
        description:
          'If true, all branches execute concurrently. If false, they execute sequentially',
      })
      .exactOptional(),
    parallelism: InputTransformSchema.meta({
      description:
        'Maximum number of branches running at once when parallel=true. Can be static number or expression',
    }).exactOptional(),
  })
  .meta({
    description:
      'Parallel branching where all branches execute simultaneously. Unlike BranchOne, all branches run regardless of conditions. Useful for executing independent tasks concurrently',
  })

export type BranchAll = z.infer<typeof BranchAllSchema>

type AiAgentType = {
  input_transforms: {
    provider?: z.infer<typeof ProviderTransformSchema>
    output_type?: z.infer<typeof InputTransformSchema>
    user_message?: z.infer<typeof InputTransformSchema>
    system_prompt?: z.infer<typeof InputTransformSchema>
    streaming?: z.infer<typeof InputTransformSchema>
    memory?:
      | { value: z.infer<typeof MemoryConfigSchema>; type: 'static' }
      | z.infer<typeof JavascriptTransformSchema>
      | z.infer<typeof AiTransformSchema>
    memory_id?: z.infer<typeof InputTransformSchema>
    previous_messages?: z.infer<typeof InputTransformSchema>
    output_schema?: z.infer<typeof InputTransformSchema>
    user_attachments?: z.infer<typeof InputTransformSchema>
    enabled_tools?: z.infer<typeof InputTransformSchema>
    max_completion_tokens?: z.infer<typeof InputTransformSchema>
    temperature?: z.infer<typeof InputTransformSchema>
    max_iterations?: z.infer<typeof InputTransformSchema>
    model?: z.infer<typeof InputTransformSchema>
    reasoning_effort?: z.infer<typeof InputTransformSchema>
  }
  tools?: {
    id: string
    summary?: string
    description?: string
    job_token_scopes?: string[] | null
    requires_approval?: boolean
    background?: boolean
    background_after_secs?: number
    value:
      | ({ tool_type: 'flowmodule' } & z.infer<typeof FlowModuleValueSchema>)
      | {
          tool_type: 'mcp'
          resource_path: string
          include_tools?: string[]
          exclude_tools?: string[]
        }
      | { tool_type: 'websearch' }
      | { tool_type: 'question'; timeout?: number }
  }[]
  type: 'aiagent'
  tag?: string
  omit_output_from_conversation?: boolean
  agent?: string
  tool_inputs?: { [key: string]: { [key: string]: z.infer<typeof InputTransformSchema> } }
  parallel?: boolean
}

export const AiAgentSchema: z.ZodType<AiAgentType> = z
  .object({
    input_transforms: z
      .object({
        provider: ProviderTransformSchema.exactOptional(),
        output_type: InputTransformSchema.meta({
          description:
            "Output format type.\nValid values: 'text' (default) - plain text response, 'image' - image generation\n",
        }).exactOptional(),
        user_message: InputTransformSchema.meta({
          description:
            "The user's prompt/message to the AI agent. Supports variable interpolation with\nflow.input syntax. Required unless memory is off and `previous_messages` supplies\nthe prompt; image output always needs it.\n",
        }).exactOptional(),
        system_prompt: InputTransformSchema.meta({
          description:
            "System instructions that guide the AI's behavior, persona, and response style. Optional.",
        }).exactOptional(),
        streaming: InputTransformSchema.meta({
          description:
            'Boolean. If true, stream the AI response incrementally.\nStreaming events include: token_delta, reasoning_token_delta, tool_call, tool_call_arguments, tool_execution, tool_result\n',
        }).exactOptional(),
        memory: z
          .xor([
            z
              .object({ value: MemoryConfigSchema, type: z.literal('static') })
              .meta({ description: 'Static memory configuration passed directly to the AI agent' }),
            z.intersection(JavascriptTransformSchema, z.object({ type: z.literal('javascript') })),
            z.intersection(AiTransformSchema, z.object({ type: z.literal('ai') })),
          ])
          .meta({
            description:
              'Memory configuration - can be static (MemoryConfig), JavaScript expression, or AI-determined',
          })
          .exactOptional(),
        memory_id: InputTransformSchema.meta({
          description:
            "String. Names the memory this step reads and writes, overriding the memory id the run\nwas started with (the chat conversation, an app chat session or the `memory_id` run\nparameter). Leave unset to use the run's memory id. A fixed value shares one memory\nacross every run; an expression such as `flow_input.customer_id` keeps one memory per\nkey. When it evaluates to an empty value the agent runs without memory. Read only\nwhile `memory` is `window` or `compaction`: it is ignored when memory is off, and an\nolder `auto` or `manual` memory reads neither history input.\n",
        }).exactOptional(),
        previous_messages: InputTransformSchema.meta({
          description:
            'Array of MemoryMessage. History supplied by the flow, sent between the system prompt\nand the user message. Read only while `memory` is off or absent: managed memory\nignores it, and an older `auto` or `manual` memory reads neither history input.\n',
        }).exactOptional(),
        output_schema: InputTransformSchema.meta({
          description:
            "JSON Schema object defining structured output format. Used when you need the AI to return data in a specific shape.\nSupports standard JSON Schema properties: type, properties, required, items, enum, pattern, minLength, maxLength, minimum, maximum, etc.\nExample: { type: 'object', properties: { name: { type: 'string' }, age: { type: 'integer' } }, required: ['name'] }\n",
        }).exactOptional(),
        user_attachments: InputTransformSchema.meta({
          description:
            "Array of file references (images or PDFs) for the AI agent.\nFormat: Array<{ bucket: string, key: string }> - S3 object references\nExample: [{ bucket: 'my-bucket', key: 'documents/report.pdf' }]\n",
        }).exactOptional(),
        enabled_tools: InputTransformSchema.meta({
          description:
            "Array of strings naming which of the tools configured in `tools` the agent may call\nthis run. Leaving it unset carries every one of them; an empty array carries none.\nA tool is named as the model is shown it. An entry the model is shown nothing of is\nnamed by what identifies it instead: an MCP server by its resource path, carrying\nevery tool it exposes (which of them stays that entry's include_tools/exclude_tools),\nand a websearch entry by the reserved name '__wm_web_search', whatever summary it carries\n(no tool may take that name).\nExample: ['get_user', 'u/admin/github_mcp', '__wm_web_search']\n",
        }).exactOptional(),
        max_completion_tokens: InputTransformSchema.meta({
          description:
            'Integer. Maximum number of tokens the AI will generate in its response.\nRange: 1 to 4,294,967,295. Typical values: 256-4096 for most use cases.\n',
        }).exactOptional(),
        temperature: InputTransformSchema.meta({
          description:
            'Float. Controls randomness/creativity of responses.\nRange: 0.0 to 2.0 (provider-dependent)\n- 0.0 = deterministic, focused responses\n- 0.7 = balanced (common default)\n- 1.0+ = more creative/random\n',
        }).exactOptional(),
        max_iterations: InputTransformSchema.meta({
          description:
            'Number. Limits how many times the agent can loop through reasoning and tool use.\nRange: 1-1000.\n',
        }).exactOptional(),
        model: InputTransformSchema.meta({
          description:
            "String. Only on a step linked to a saved agent (see `agent`): replaces the model\nsaved on the agent for this step's runs, on the agent's own provider resource. An\nempty value keeps the saved model. Set it to an expression such as\n`flow_input.model` to choose the model per run.\n",
        }).exactOptional(),
        reasoning_effort: InputTransformSchema.meta({
          description:
            "String. Only on a step linked to a saved agent (see `agent`): replaces the reasoning\neffort saved on the agent for this step's runs, as a provider-native token (e.g.\n'low', 'high', 'none'). An empty value sends no effort, so the model runs at its\ndefault. Leave the input out to keep the saved effort, which holds only while the\nstep runs the saved model. A step that is not linked sets both inside `provider`.\n",
        }).exactOptional(),
      })
      .meta({ description: 'Input parameters for the AI agent mapped to their values' }),
    tools: z
      .array(
        z
          .object({
            id: z
              .string()
              .meta({
                description:
                  "Unique identifier for this tool. Cannot contain spaces - use underscores instead (e.g., 'get_user_data' not 'get user data')",
              }),
            summary: z
              .string()
              .meta({
                description:
                  "The name the AI agent calls this tool by, not a human label. On a flowmodule tool it must match ^[a-zA-Z0-9_]+$ - letters, numbers and underscores only (e.g. 'search_documentation', not 'Search documentation') - and always be set; on an mcp, websearch or question tool it is a plain label. Put the human-readable explanation in 'description'.",
              })
              .exactOptional(),
            description: z
              .string()
              .meta({
                description:
                  'Free-text description of the tool given to the AI to decide when and how to call it. Overrides the description auto-derived from the underlying script.',
              })
              .exactOptional(),
            job_token_scopes: z
              .array(z.string())
              .nullable()
              .meta({
                description:
                  "Scopes the token of this tool's jobs is restricted to, on top of the agent step's own restriction: a tool can only narrow it.",
              })
              .exactOptional(),
            requires_approval: z
              .boolean()
              .meta({
                description:
                  "Flowmodule and mcp tools only. Each call waits for a person to approve or reject it from the flow's run page or chat, without the agent holding a worker. Calls in the same turn that do not require approval run right away. A rejected call, or one nobody answers within 30 minutes, is reported to the AI as not run.",
              })
              .exactOptional(),
            background: z
              .boolean()
              .meta({
                description:
                  "Flowmodule tools only. The agent is answered as soon as the tool's job starts and keeps working; the job's result reaches it in a later message. If the agent finishes its answer first, it stops without holding a worker until the job is done, then continues with the result.",
              })
              .exactOptional(),
            background_after_secs: z
              .int()
              .min(1)
              .meta({
                description:
                  "Flowmodule tools only, with background unset. The agent waits up to this many seconds for the tool's job and gets its result as usual; a job still running then continues as a background one, its result reaching the agent in a later message.",
              })
              .exactOptional(),
            value: z
              .xor([
                z
                  .intersection(
                    z.object({ tool_type: z.literal('flowmodule') }),
                    z.lazy(() => FlowModuleValueSchema),
                  )
                  .meta({
                    description:
                      'A tool implemented as a flow module (script, flow, etc.). The AI can call this like any other flow module',
                  }),
                z
                  .object({
                    tool_type: z.literal('mcp'),
                    resource_path: z
                      .string()
                      .meta({ description: 'Path to the MCP resource/server configuration' }),
                    include_tools: z
                      .array(z.string())
                      .meta({
                        description: 'Whitelist of specific tools to include from this MCP server',
                      })
                      .exactOptional(),
                    exclude_tools: z
                      .array(z.string())
                      .meta({ description: 'Blacklist of tools to exclude from this MCP server' })
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      'Reference to an external MCP (Model Context Protocol) tool. The AI can call tools from MCP servers',
                  }),
                z
                  .object({ tool_type: z.literal('websearch') })
                  .meta({
                    description:
                      'A tool implemented as a websearch tool. The AI can call this like any other websearch tool',
                  }),
                z
                  .object({
                    tool_type: z.literal('question'),
                    timeout: z
                      .int()
                      .meta({
                        description:
                          'Seconds to wait for an answer before the question is reported to the AI as timed out. Defaults to 1800.',
                      })
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      "Built-in tool the AI calls as ask_question: the agent stops, releasing its worker, until someone answers from the flow's run page or chat or the question times out, then resumes with the answer as the tool result.",
                  }),
              ])
              .meta({
                description:
                  'The implementation of a tool. Can be a flow module (script/flow) or an MCP tool reference',
              }),
          })
          .meta({
            description:
              'A tool available to an AI agent. Can be a flow module or an external MCP (Model Context Protocol) tool',
          }),
      )
      .meta({
        description:
          'Array of tools the agent can use. The agent decides which tools to call based on the task',
      })
      .exactOptional(),
    type: z.literal('aiagent'),
    tag: z
      .string()
      .meta({
        description:
          "Worker group tag for execution routing. If not set, the AI agent step runs on the flow's tag (default `flow`)",
      })
      .exactOptional(),
    omit_output_from_conversation: z
      .boolean()
      .default(false)
      .meta({
        description:
          'If true, this AI agent step does not persist its assistant or tool messages to the flow conversation when chat mode is enabled.',
      })
      .exactOptional(),
    agent: z
      .string()
      .meta({
        description:
          "Path of a reusable `ai_agent` resource (hybrid linking). When set, the agent brain\nconfig (provider/model/system prompt/etc.) and tool set are resolved at runtime from\nthat resource; the module's input_transforms then only carry the flow-local inputs\n(user_message, user_attachments, enabled_tools and the history inputs memory_id and previous_messages)\nand, optionally, the `model` and `reasoning_effort` overrides of what the agent saved.\n",
      })
      .exactOptional(),
    tool_inputs: z
      .record(z.string(), z.record(z.string(), InputTransformSchema))
      .meta({
        description:
          "Host-local wiring for an agent's tool inputs, keyed by tool id then input key. Binds the\nreferenced agent's tools to this flow's context (flow_input/results) without mutating the\nshared resource; overlaid onto the tools' input_transforms at runtime — including when\n`agent` is unset, since a step forked for editing keeps these overrides until it is saved\nback or unlinked.\n",
      })
      .exactOptional(),
    parallel: z
      .boolean()
      .meta({ description: 'If true, the agent can execute multiple tool calls in parallel' })
      .exactOptional(),
  })
  .meta({
    description:
      'AI agent step that can use tools to accomplish tasks. The agent receives inputs and can call any of its configured tools to complete the task',
  })

export type AiAgent = z.infer<typeof AiAgentSchema>

export const FlowNoteSchema = z
  .object({
    id: z.string().meta({ description: 'Unique identifier for the note' }),
    text: z.string().meta({ description: 'Content of the note' }),
    position: z
      .object({
        x: z.number().meta({ description: 'X coordinate' }),
        y: z.number().meta({ description: 'Y coordinate' }),
      })
      .meta({ description: 'Position of the note in the flow editor' })
      .exactOptional(),
    size: z
      .object({
        width: z.number().meta({ description: 'Width in pixels' }),
        height: z.number().meta({ description: 'Height in pixels' }),
      })
      .meta({ description: 'Size of the note in the flow editor' })
      .exactOptional(),
    color: z
      .string()
      .meta({
        description:
          'Color of the note, one of: yellow, blue, green, purple, pink, orange, red, cyan, lime, gray. Any other value renders unstyled.',
      }),
    type: z
      .enum(['free', 'group'])
      .meta({
        description:
          "Type of note - 'free' for standalone notes. 'group' notes are deprecated; segment a flow with FlowValue.groups instead.",
      }),
    locked: z
      .boolean()
      .default(false)
      .meta({ description: 'Whether the note is locked and cannot be edited or moved' })
      .exactOptional(),
    contained_node_ids: z
      .array(z.string())
      .meta({ description: 'For group notes, the IDs of nodes contained within this group' })
      .exactOptional(),
  })
  .meta({ description: 'A sticky note attached to a flow for documentation and annotation' })

export type FlowNote = z.infer<typeof FlowNoteSchema>

export const FlowValueSchema = z
  .object({
    modules: z
      .array(FlowModuleSchema)
      .meta({
        description:
          'Array of steps that execute in sequence. Each step can be a script, subflow, loop, or branch',
      }),
    failure_module: FlowModuleSchema.meta({
      description:
        "Special module that executes when the flow fails. Receives error object with message, name, stack, and step_id. Must have id 'failure'. Only supports script/rawscript types",
    }).exactOptional(),
    preprocessor_module: FlowModuleSchema.meta({
      description:
        "Special module that runs before the first step on external triggers. Must have id 'preprocessor'. Only supports script/rawscript types. Cannot reference other step results",
    }).exactOptional(),
    same_worker: z
      .boolean()
      .meta({ description: 'If true, all steps run on the same worker for better performance' })
      .exactOptional(),
    preserve_step_tags: z
      .boolean()
      .meta({
        description:
          'If true and the flow runs on a custom worker tag, steps that declare their own non-empty tag run on it instead of inheriting the flow tag. Steps without their own tag still inherit the flow tag.',
      })
      .exactOptional(),
    concurrent_limit: z
      .number()
      .meta({ description: 'Maximum number of concurrent executions of this flow' })
      .exactOptional(),
    concurrency_key: z
      .string()
      .meta({ description: 'Expression to group concurrent executions (e.g., by user ID)' })
      .exactOptional(),
    concurrency_time_window_s: z
      .number()
      .meta({ description: 'Time window in seconds for concurrent_limit' })
      .exactOptional(),
    on_concurrency_limit: z
      .enum(['queue', 'fail'])
      .meta({
        description:
          'What a run of this flow does when its concurrency limit is reached. `queue` (default) re-queues it to a later slot, `fail` ends it immediately as failed, like any failed step.',
      })
      .exactOptional(),
    debounce_delay_s: z
      .int()
      .meta({ description: 'Delay in seconds to debounce flow executions' })
      .exactOptional(),
    debounce_key: z
      .string()
      .meta({ description: 'Expression to group debounced executions' })
      .exactOptional(),
    debounce_args_to_accumulate: z
      .array(z.string())
      .meta({ description: 'Arguments to accumulate across debounced executions' })
      .exactOptional(),
    max_total_debouncing_time: z
      .int()
      .meta({ description: 'Maximum total time in seconds that a job can be debounced' })
      .exactOptional(),
    max_total_debounces_amount: z
      .int()
      .meta({ description: 'Maximum number of times a job can be debounced' })
      .exactOptional(),
    skip_expr: z
      .string()
      .meta({ description: 'JavaScript expression to conditionally skip the entire flow' })
      .exactOptional(),
    cache_ttl: z
      .number()
      .meta({ description: 'Cache duration in seconds for flow results' })
      .exactOptional(),
    cache_ignore_s3_path: z.boolean().exactOptional(),
    delete_after_secs: z
      .int()
      .meta({
        description:
          "If set, delete the flow job's args, result and logs after this many seconds following job completion",
      })
      .exactOptional(),
    timeout: z
      .int()
      .meta({
        description:
          'Wall-clock limit in seconds for the whole flow run, counted from its start and including time spent sleeping or suspended at an approval. It also applies when the flow is called as a subflow step, unless that step sets its own timeout, which replaces it. It is checked periodically, so a run can go a few seconds past it. When it expires, the running steps are cancelled, the failure module runs if there is one, and the flow ends cancelled with a timeout error. A calling flow sees the subflow step fail with that error.',
      })
      .exactOptional(),
    flow_env: z
      .record(z.string(), z.any())
      .meta({
        description:
          "Environment variables available to all steps. Values can be strings, JSON values, or special references: '$var:path' (workspace variable) or '$res:path' (resource).",
      })
      .exactOptional(),
    priority: z
      .number()
      .meta({ description: 'Execution priority (higher numbers run first)' })
      .exactOptional(),
    early_return: z
      .string()
      .meta({
        description:
          "Id of the step whose result a sync webhook returns as soon as that step completes, while the rest of the flow keeps running. When the step does not run, or fails while the flow has a failure module, the flow's final result is returned instead.",
      })
      .exactOptional(),
    chat_input_enabled: z
      .boolean()
      .meta({ description: 'Whether this flow accepts chat-style input' })
      .exactOptional(),
    notes: z
      .array(FlowNoteSchema)
      .meta({ description: 'Sticky notes attached to the flow' })
      .exactOptional(),
    groups: z
      .array(
        z
          .object({
            summary: z
              .string()
              .meta({ description: 'Display name for this group' })
              .exactOptional(),
            note: z
              .string()
              .meta({ description: 'Markdown note shown below the group header' })
              .exactOptional(),
            autocollapse: z
              .boolean()
              .default(false)
              .meta({
                description:
                  'If true, this group is collapsed by default in the flow editor. UI hint only.',
              })
              .exactOptional(),
            start_id: z
              .string()
              .meta({
                description: 'ID of the first flow module in this group (topological entry point)',
              }),
            end_id: z
              .string()
              .meta({
                description: 'ID of the last flow module in this group (topological exit point)',
              }),
            color: z
              .string()
              .meta({
                description:
                  'Color for the group in the flow editor, one of: yellow, blue, green, purple, pink, orange, red, cyan, lime, gray. Omit it to let the editor pick one.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'A semantic group of flow modules for organizational purposes. Does not affect execution — modules remain in their original position in the flow. Groups provide naming and collapsibility in the editor. Members are computed dynamically from all nodes on paths between start_id and end_id.',
          }),
      )
      .meta({ description: 'Semantic groups of modules for organizational purposes' })
      .exactOptional(),
  })
  .meta({
    description: 'The flow structure containing modules and optional preprocessor/failure handlers',
  })

export type FlowValue = z.infer<typeof FlowValueSchema>

export const OpenFlowSchema = z
  .object({
    summary: z.string().meta({ description: 'Short description of what this flow does' }),
    description: z
      .string()
      .meta({ description: 'Detailed documentation for this flow' })
      .exactOptional(),
    value: FlowValueSchema,
    schema: z
      .object({})
      .meta({
        description:
          "JSON Schema for flow inputs. Use this to define input parameters, their types, defaults, and validation. For resource inputs, set type to 'object' and format to 'resource-<type>' (e.g., 'resource-stripe')",
      })
      .exactOptional(),
    on_behalf_of_email: z
      .string()
      .meta({
        description:
          'Address of the account the flow runs on behalf of. Derived from on_behalf_of on read; accepted on write, where it is resolved to the account it names.',
      })
      .exactOptional(),
    on_behalf_of: z
      .string()
      .meta({
        description:
          'The flow runs with the permissions of this identity: u/{username}, g/{group}, or a bare email when the username is itself email-shaped. The only stored half of the identity; on_behalf_of_email is derived from it. Omit it when writing and it is resolved from that address instead.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Top-level flow definition containing metadata, configuration, and the flow structure',
  })

export type OpenFlow = z.infer<typeof OpenFlowSchema>

export const FlowStatusModuleSchema = z.object({
  type: z.enum([
    'WaitingForPriorSteps',
    'WaitingForEvents',
    'WaitingForExecutor',
    'InProgress',
    'Success',
    'Failure',
  ]),
  id: z.string().exactOptional(),
  job: z.uuid().exactOptional(),
  count: z.int().exactOptional(),
  progress: z.int().exactOptional(),
  iterator: z
    .object({
      index: z.int().exactOptional(),
      itered: z.array(z.any()).exactOptional(),
      itered_len: z.int().exactOptional(),
      args: z.any().exactOptional(),
    })
    .exactOptional(),
  flow_jobs: z.array(z.string()).exactOptional(),
  flow_jobs_success: z.array(z.boolean()).exactOptional(),
  flow_jobs_labels: z
    .array(z.string().nullable())
    .meta({
      description:
        "For a for-loop step whose iteration_label is set, each iteration's label, aligned with flow_jobs. An entry is null when its label evaluated to nothing",
    })
    .exactOptional(),
  flow_jobs_duration: z
    .object({
      started_at: z.array(z.string()).exactOptional(),
      duration_ms: z.array(z.int()).exactOptional(),
    })
    .exactOptional(),
  branch_chosen: z
    .object({ type: z.enum(['branch', 'default']), branch: z.int().exactOptional() })
    .exactOptional(),
  branchall: z.object({ branch: z.int(), len: z.int() }).exactOptional(),
  approvers: z
    .array(
      z.object({
        resume_id: z.int(),
        approver: z.string(),
        approved_at: z.iso
          .datetime({ offset: true })
          .meta({ description: 'absent for approvals recorded before it was kept' })
          .exactOptional(),
        approved: z
          .boolean()
          .meta({
            description:
              'false for a rejection the flow continued past; absent for approvals recorded before it was kept\n',
          })
          .exactOptional(),
      }),
    )
    .exactOptional(),
  failed_retries: z.array(z.uuid()).exactOptional(),
  skipped: z.boolean().exactOptional(),
  agent_actions: z
    .array(
      z.xor([
        z.object({
          job_id: z.uuid(),
          function_name: z.string(),
          type: z.literal('tool_call'),
          module_id: z.string(),
        }),
        z.object({
          call_id: z.uuid(),
          function_name: z.string(),
          resource_path: z.string(),
          type: z.literal('mcp_tool_call'),
          arguments: z.object({}).exactOptional(),
        }),
        z.object({ type: z.literal('web_search') }),
        z.object({
          type: z.literal('approval'),
          call_id: z.string(),
          calls: z.array(z.object({ function_name: z.string(), arguments: z.any() })),
          expires_at: z.iso.datetime({ offset: true }),
        }),
        z.object({
          type: z.literal('question'),
          call_id: z.string(),
          question: z.string(),
          choices: z
            .array(z.string())
            .meta({
              description: 'answers the model proposes; a free-text answer is always possible',
            })
            .exactOptional(),
          multi_select: z
            .boolean()
            .meta({ description: 'whether several choices can be picked together' })
            .exactOptional(),
          expires_at: z.iso.datetime({ offset: true }),
        }),
        z
          .looseObject({ type: z.literal('message') })
          .refine((val) => ['content'].every((key) => key in val)),
      ]),
    )
    .exactOptional(),
  agent_actions_success: z
    .array(z.boolean().nullable())
    .meta({
      description:
        'The outcome of each agent action, by position. null while a background tool call is still running.',
    })
    .exactOptional(),
})

export type FlowStatusModule = z.infer<typeof FlowStatusModuleSchema>

export const FlowStatusSchema = z.object({
  step: z.int(),
  modules: z.array(FlowStatusModuleSchema),
  user_states: z.any().exactOptional(),
  preprocessor_module: FlowStatusModuleSchema.exactOptional(),
  failure_module: z.intersection(
    FlowStatusModuleSchema,
    z.object({ parent_module: z.string().exactOptional() }),
  ),
  retry: z
    .object({ fail_count: z.int().exactOptional(), failed_jobs: z.array(z.uuid()).exactOptional() })
    .exactOptional(),
  continued_on_error: z
    .array(z.object({ id: z.string(), job: z.uuid() }))
    .meta({
      description:
        'On a root flow, the steps at any depth that failed and that the flow went past because of continue_on_error (at most 100).',
    })
    .exactOptional(),
  test_subflows: z
    .record(z.string(), z.object({}))
    .meta({
      description:
        "In a flow test run, deployed subflow path -> the flow value with the test's step overrides applied, run in place of the deployed subflow.",
    })
    .exactOptional(),
})

export type FlowStatus = z.infer<typeof FlowStatusSchema>

export const CiTestResultSchema = z.object({
  test_script_path: z.string(),
  job_id: z.uuid().nullable().exactOptional(),
  status: z.string().nullable().exactOptional(),
  started_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
})

export type CiTestResult = z.infer<typeof CiTestResultSchema>

export const HealthStatusResponseSchema = z
  .object({
    status: z
      .enum(['healthy', 'degraded', 'unhealthy'])
      .meta({ description: 'Overall health status' }),
    checked_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Timestamp when the health check was actually performed (not cache return time)',
      }),
    database_healthy: z.boolean().meta({ description: 'Whether the database is reachable' }),
    workers_alive: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of workers that pinged within last 5 minutes' }),
  })
  .meta({ description: 'Health status response (cached with 5s TTL)' })

export type HealthStatusResponse = z.infer<typeof HealthStatusResponseSchema>

export const PoolStatsSchema = z
  .object({
    size: z.int().meta({ description: 'Current number of connections in the pool' }),
    idle: z.int().meta({ description: 'Number of idle connections' }),
    max_connections: z.int().meta({ description: 'Maximum number of connections allowed' }),
  })
  .meta({ description: 'Database connection pool statistics' })

export type PoolStats = z.infer<typeof PoolStatsSchema>

export const DatabaseHealthSchema = z
  .object({
    healthy: z.boolean().meta({ description: 'Whether the database is reachable' }),
    latency_ms: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Database query latency in milliseconds' }),
    pool: PoolStatsSchema,
  })
  .meta({ description: 'Database health status' })

export type DatabaseHealth = z.infer<typeof DatabaseHealthSchema>

export const WorkersHealthSchema = z
  .object({
    healthy: z.boolean().meta({ description: 'Whether any workers are active' }),
    active_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of active workers (pinged in last 5 minutes)' }),
    worker_groups: z.array(z.string()).meta({ description: 'List of active worker groups' }),
    min_version: z.string().meta({ description: 'Minimum required worker version' }),
    versions: z.array(z.string()).meta({ description: 'List of active worker versions' }),
  })
  .meta({ description: 'Workers health status' })

export type WorkersHealth = z.infer<typeof WorkersHealthSchema>

export const QueueHealthSchema = z
  .object({
    pending_jobs: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of pending jobs in the queue' }),
    running_jobs: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of currently running jobs' }),
  })
  .meta({ description: 'Job queue status' })

export type QueueHealth = z.infer<typeof QueueHealthSchema>

export const ReadinessHealthSchema = z
  .object({
    healthy: z.boolean().meta({ description: 'Whether the server is ready to accept requests' }),
  })
  .meta({ description: 'Server readiness status' })

export type ReadinessHealth = z.infer<typeof ReadinessHealthSchema>

export const HealthChecksSchema = z
  .object({
    database: DatabaseHealthSchema,
    workers: WorkersHealthSchema.nullable()
      .meta({ description: 'Worker status (null if database is unreachable)' })
      .exactOptional(),
    queue: QueueHealthSchema.nullable()
      .meta({ description: 'Queue status (null if database is unreachable)' })
      .exactOptional(),
    readiness: ReadinessHealthSchema,
  })
  .meta({ description: 'Detailed health checks' })

export type HealthChecks = z.infer<typeof HealthChecksSchema>

export const DetailedHealthResponseSchema = z
  .object({
    status: z
      .enum(['healthy', 'degraded', 'unhealthy'])
      .meta({ description: 'Overall health status' }),
    checked_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp when the health check was performed' }),
    version: z.string().meta({ description: 'Server version (e.g., "EE 1.615.3")' }),
    checks: HealthChecksSchema,
  })
  .meta({ description: 'Detailed health status response (always fresh, no caching)' })

export type DetailedHealthResponse = z.infer<typeof DetailedHealthResponseSchema>

export const AutoInviteConfigSchema = z
  .object({
    enabled: z.boolean().default(false).exactOptional(),
    domain: z.string().exactOptional(),
    operator: z
      .boolean()
      .default(false)
      .meta({
        description:
          'If true, auto-invited users are added as operators. If false, they are added as developers.',
      })
      .exactOptional(),
    mode: z.enum(['invite', 'add']).default('invite').exactOptional(),
    instance_groups: z.array(z.string()).exactOptional(),
    instance_groups_roles: z.record(z.string(), z.string()).exactOptional(),
  })
  .meta({ description: 'Configuration for auto-inviting users to the workspace' })

export type AutoInviteConfig = z.infer<typeof AutoInviteConfigSchema>

export const ScriptArgsSchema = z
  .any()
  .meta({ description: 'The arguments to pass to the script or flow' })

export type ScriptArgs = z.infer<typeof ScriptArgsSchema>

export const ErrorHandlerConfigSchema = z
  .object({
    path: z
      .string()
      .meta({ description: 'Path to the error handler script or flow' })
      .exactOptional(),
    extra_args: ScriptArgsSchema.exactOptional(),
    muted_on_cancel: z.boolean().default(false).exactOptional(),
    muted_on_user_path: z.boolean().default(false).exactOptional(),
    muted_on_ui_runs: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Skip jobs started from the UI, whose trigger kind is `ui`. Stored only when true.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Configuration for the workspace error handler' })

export type ErrorHandlerConfig = z.infer<typeof ErrorHandlerConfigSchema>

export const SuccessHandlerConfigSchema = z
  .object({
    path: z
      .string()
      .meta({ description: 'Path to the success handler script or flow' })
      .exactOptional(),
    extra_args: ScriptArgsSchema.exactOptional(),
  })
  .meta({ description: 'Configuration for the workspace success handler' })

export type SuccessHandlerConfig = z.infer<typeof SuccessHandlerConfigSchema>

export const EditErrorHandlerNewSchema = z
  .object({
    path: z
      .string()
      .meta({ description: 'Path to the error handler script or flow' })
      .exactOptional(),
    extra_args: ScriptArgsSchema.exactOptional(),
    muted_on_cancel: z.boolean().default(false).exactOptional(),
    muted_on_user_path: z.boolean().default(false).exactOptional(),
    muted_on_ui_runs: z
      .boolean()
      .meta({
        description:
          'Skip jobs started from the UI, whose trigger kind is `ui`. Omit to leave the stored value untouched.',
      })
      .exactOptional(),
    fallback_to_instance_alerts: z
      .boolean()
      .meta({
        description:
          'Report failed jobs to the instance critical alert channels when no workspace error handler is set. Omit to leave the stored value untouched.',
      })
      .exactOptional(),
  })
  .meta({ description: 'New grouped format for editing error handler' })

export type EditErrorHandlerNew = z.infer<typeof EditErrorHandlerNewSchema>

export const EditErrorHandlerLegacySchema = z
  .object({
    error_handler: z
      .string()
      .meta({ description: 'Path to the error handler script or flow' })
      .exactOptional(),
    error_handler_extra_args: ScriptArgsSchema.exactOptional(),
    error_handler_muted_on_cancel: z.boolean().default(false).exactOptional(),
  })
  .meta({
    description: 'Legacy flat format for editing error handler (deprecated, use new format)',
  })

export type EditErrorHandlerLegacy = z.infer<typeof EditErrorHandlerLegacySchema>

export const EditErrorHandlerSchema = z
  .xor([EditErrorHandlerNewSchema, EditErrorHandlerLegacySchema])
  .meta({
    description:
      'Request body for editing the workspace error handler. Accepts both new grouped format and legacy flat format for backward compatibility.',
  })

export type EditErrorHandler = z.infer<typeof EditErrorHandlerSchema>

export const EditVariableExpirationHandlerSchema = z
  .object({
    path: z
      .string()
      .nullable()
      .meta({ description: 'Path to the variable expiration handler script or flow' })
      .exactOptional(),
    extra_args: ScriptArgsSchema.exactOptional(),
    muted_on_user_path: z
      .boolean()
      .meta({ description: 'Do not run the handler for variables on a personal (u/) path' })
      .exactOptional(),
    notify_before_secs: z
      .int()
      .min(0)
      .meta({
        description:
          "How long before a variable's value expires the handler runs. 1 day when omitted.",
      })
      .exactOptional(),
    remind_every_secs: z
      .int()
      .min(0)
      .meta({
        description:
          'Run the handler again at this interval until the value expires. No reminders when omitted or 0.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Request body for editing the workspace variable expiration handler. Omit `path` (or send null) to unset the handler.\n',
  })

export type EditVariableExpirationHandler = z.infer<typeof EditVariableExpirationHandlerSchema>

export const VariableExpirationHandlerConfigSchema = z
  .object({
    path: z.string().exactOptional(),
    extra_args: ScriptArgsSchema.exactOptional(),
    muted_on_user_path: z.boolean().exactOptional(),
    notify_before_secs: z.int().exactOptional(),
    remind_every_secs: z.int().exactOptional(),
  })
  .meta({ description: 'Workspace variable expiration handler configuration' })

export type VariableExpirationHandlerConfig = z.infer<typeof VariableExpirationHandlerConfigSchema>

export const EditSuccessHandlerNewSchema = z
  .object({
    path: z
      .string()
      .meta({ description: 'Path to the success handler script or flow' })
      .exactOptional(),
    extra_args: ScriptArgsSchema.exactOptional(),
  })
  .meta({ description: 'New grouped format for editing success handler' })

export type EditSuccessHandlerNew = z.infer<typeof EditSuccessHandlerNewSchema>

export const EditSuccessHandlerLegacySchema = z
  .object({
    success_handler: z
      .string()
      .meta({ description: 'Path to the success handler script or flow' })
      .exactOptional(),
    success_handler_extra_args: ScriptArgsSchema.exactOptional(),
  })
  .meta({
    description: 'Legacy flat format for editing success handler (deprecated, use new format)',
  })

export type EditSuccessHandlerLegacy = z.infer<typeof EditSuccessHandlerLegacySchema>

export const EditSuccessHandlerSchema = z
  .xor([EditSuccessHandlerNewSchema, EditSuccessHandlerLegacySchema])
  .meta({
    description:
      'Request body for editing the workspace success handler. Accepts both new grouped format and legacy flat format for backward compatibility.',
  })

export type EditSuccessHandler = z.infer<typeof EditSuccessHandlerSchema>

export const VaultSettingsSchema = z.object({
  address: z
    .string()
    .meta({ description: 'HashiCorp Vault server address (e.g., https://vault.company.com:8200)' }),
  mount_path: z
    .string()
    .meta({
      description:
        "KV v2 secrets engine mount path (e.g., windmill). Empty to test the connection used for `$external:vault://` references, which checks only that Vault accepts Windmill's token.",
    })
    .exactOptional(),
  kv_secret_path_prefix: z
    .string()
    .meta({
      description:
        'Optional path prefix inserted between the KV data/metadata segment and the workspace id (e.g., "apps/windmill"). When set, secrets are stored at `<mount>/data/<prefix>/<workspace>/<secret>`, allowing a Vault policy scoped to exactly `<mount>/data/<prefix>/*`.',
    })
    .exactOptional(),
  jwt_role: z
    .string()
    .meta({
      description:
        'Vault JWT auth role name for Windmill (optional, if not provided token auth is used)',
    })
    .exactOptional(),
  jwt_mount_path: z
    .string()
    .meta({
      description:
        'Mount path for the JWT auth method in Vault (optional, defaults to "jwt"). Set this when the JWT auth method is mounted at a non-default path, e.g. via `vault auth enable -path=<mount> jwt`.',
    })
    .exactOptional(),
  approle_role_id: z
    .string()
    .meta({
      description:
        'AppRole role_id (optional). When set and no static token is given, Windmill logs in with AppRole.',
    })
    .exactOptional(),
  approle_secret_id: z
    .string()
    .meta({
      description:
        'AppRole secret_id (optional). When empty, the `VAULT_APPROLE_SECRET_ID` environment variable of servers and workers is used; when that is unset too, no secret_id is sent (a role with `bind_secret_id=false`).',
    })
    .exactOptional(),
  approle_mount_path: z
    .string()
    .meta({
      description: 'Mount path of the AppRole auth method (optional, defaults to "approle").',
    })
    .exactOptional(),
  namespace: z
    .string()
    .meta({ description: 'Vault Enterprise namespace (optional)' })
    .exactOptional(),
  token: z
    .string()
    .meta({
      description:
        'Static Vault token for testing/development (optional, if provided this is used instead of JWT authentication)',
    })
    .exactOptional(),
  skip_ssl_verify: z
    .boolean()
    .meta({
      description:
        'Skip TLS certificate verification when connecting to Vault. Only use for self-signed certificates in development environments.',
    })
    .exactOptional(),
})

export type VaultSettings = z.infer<typeof VaultSettingsSchema>

export const AzureKeyVaultSettingsSchema = z.object({
  vault_url: z
    .string()
    .meta({ description: 'Azure Key Vault URL (e.g., https://myvault.vault.azure.net)' }),
  tenant_id: z.string().meta({ description: 'Azure AD tenant ID' }),
  client_id: z.string().meta({ description: 'Azure AD application (client) ID' }),
  client_secret: z
    .string()
    .meta({
      description:
        'Azure AD client secret. Optional — when omitted, the integration falls back to Azure Workload Identity Federation, exchanging the Kubernetes-projected service-account JWT at AZURE_FEDERATED_TOKEN_FILE for an access token (no long-lived secret stored).',
    })
    .exactOptional(),
  token: z
    .string()
    .meta({
      description:
        'Static Bearer token for testing/development (optional, if provided this is used instead of OAuth2 authentication)',
    })
    .exactOptional(),
})

export type AzureKeyVaultSettings = z.infer<typeof AzureKeyVaultSettingsSchema>

export const AwsSecretsManagerSettingsSchema = z.object({
  region: z.string().meta({ description: 'AWS region (e.g., us-east-1)' }),
  access_key_id: z
    .string()
    .meta({
      description: 'AWS Access Key ID (optional, uses default credential chain if not provided)',
    })
    .exactOptional(),
  secret_access_key: z
    .string()
    .meta({ description: 'AWS Secret Access Key (optional)' })
    .exactOptional(),
  endpoint_url: z
    .string()
    .meta({ description: 'Custom endpoint URL for testing (e.g., LocalStack)' })
    .exactOptional(),
  prefix: z
    .string()
    .meta({ description: 'Prefix for secret names (e.g., windmill/)' })
    .exactOptional(),
})

export type AwsSecretsManagerSettings = z.infer<typeof AwsSecretsManagerSettingsSchema>

export const HttpStoreAuthSchema = z.object({
  type: z.enum(['None', 'StaticHeader', 'BearerTokenFile', 'ClientCertificate']),
  header_name: z
    .string()
    .meta({ description: 'StaticHeader and BearerTokenFile (default Authorization)' })
    .exactOptional(),
  header_value: z.string().meta({ description: 'StaticHeader' }).exactOptional(),
  token_path: z.string().meta({ description: 'BearerTokenFile' }).exactOptional(),
  prefix: z.string().meta({ description: 'BearerTokenFile (default "Bearer ")' }).exactOptional(),
  cert_path: z
    .string()
    .meta({ description: 'ClientCertificate, PEM certificate optionally followed by its chain' })
    .exactOptional(),
  key_path: z.string().meta({ description: 'ClientCertificate, PEM private key' }).exactOptional(),
  reload_interval_secs: z
    .int()
    .meta({ description: 'BearerTokenFile (default 60) and ClientCertificate (default 300)' })
    .exactOptional(),
})

export type HttpStoreAuth = z.infer<typeof HttpStoreAuthSchema>

export const HttpStoreSettingsSchema = z
  .object({
    base_url: z
      .string()
      .meta({ description: 'Scheme, host and optional path prefix of the store' }),
    read: z.object({
      path: z
        .string()
        .meta({
          description:
            'Path template appended to base_url. {workspace} and {path} must each appear here or in a query value.',
        }),
      query: z
        .record(z.string(), z.string())
        .meta({ description: 'Query parameters; values may use {workspace} and {path}' })
        .exactOptional(),
      value_pointer: z
        .string()
        .meta({
          description: 'JSON pointer to the value in the response; empty means the whole body',
        })
        .exactOptional(),
      value_encoding: z.enum(['plain', 'base64']).exactOptional(),
    }),
    path_encoding: z
      .enum(['url', 'double_dash', 'raw'])
      .meta({ description: 'How a variable path becomes a store key (default url)' })
      .exactOptional(),
    extra_headers: z.record(z.string(), z.string()).exactOptional(),
    auth: HttpStoreAuthSchema,
    ca_bundle_path: z
      .string()
      .meta({ description: 'PEM bundle of additional CA certificates trusted for the store' })
      .exactOptional(),
    timeout_secs: z.int().exactOptional(),
    skip_ssl_verify: z.boolean().exactOptional(),
  })
  .meta({
    description:
      'Read-only secret backend for any secret store with an HTTP API. A secret variable saved with an empty value references the store key derived from its workspace and path.',
  })

export type HttpStoreSettings = z.infer<typeof HttpStoreSettingsSchema>

export const SecretMigrationFailureSchema = z.object({
  workspace_id: z.string().meta({ description: 'Workspace ID where the secret is located' }),
  path: z.string().meta({ description: 'Path of the secret that failed to migrate' }),
  error: z.string().meta({ description: 'Error message' }),
})

export type SecretMigrationFailure = z.infer<typeof SecretMigrationFailureSchema>

export const SecretMigrationReportSchema = z.object({
  total_secrets: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Total number of secrets found' }),
  migrated_count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Number of secrets successfully migrated' }),
  failed_count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Number of secrets that failed to migrate' }),
  failures: z
    .array(SecretMigrationFailureSchema)
    .meta({ description: 'Details of any failures encountered during migration' }),
})

export type SecretMigrationReport = z.infer<typeof SecretMigrationReportSchema>

export const JwksResponseSchema = z.object({
  keys: z.array(z.any()).meta({ description: 'Array of JSON Web Keys for JWT verification' }),
})

export type JwksResponse = z.infer<typeof JwksResponseSchema>

export const AgentDraftSchema = z
  .object({
    input_transforms: z
      .any()
      .meta({
        description:
          "The agent's input transforms: provider, system prompt, output type and the rest. The message and attachments come from the case and override anything named here.\n",
      })
      .exactOptional(),
    tools: z.array(z.any()).exactOptional(),
  })
  .meta({
    description:
      "The brain and tools of an agent, as the flow editor holds them. Carried by the request and present exactly when the subject kind is `agent_draft` — the edits exist only in the editor — where it is the whole definition of what ran: the run goes through the same unlinked branch of the agent executor the editor's own test uses.\n",
  })

export type AgentDraft = z.infer<typeof AgentDraftSchema>

export const EvalSubjectSchema = z
  .object({
    kind: z
      .enum(['agent', 'agent_draft', 'agent_version'])
      .meta({
        description:
          "`agent` runs the ai_agent resource as it is deployed when the run opens, `agent_draft` the caller's unsaved edits of it as the editor holds them (carried in `draft`), and `agent_version` one past version named by `version`. The first and last are read server-side; all three are inlined into the run, so every case of a run executes one configuration: a deploy part-way through changes what the next run measures, never this one.\n",
      }),
    path: z.string().meta({ description: 'Path of the ai_agent resource.' }),
    version: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({
        description:
          "The agent's per-path version number when the run opened: how many times the resource had been saved, not a resource_version row id. For `agent` and `agent_draft` it names the configuration the run read and every case executed. For `agent_version` it is the request's own, says which version to inline, and is required.\n",
      })
      .exactOptional(),
    draft: AgentDraftSchema.exactOptional(),
    draft_hash: z
      .string()
      .meta({
        description:
          "Hash of the configuration a draft run executed, stamped server-side. A draft moves without the version moving, so this is what dates a run of one. It is also what recognises a draft run whose configuration was later deployed: when it matches the agent as deployed, the run's kind and version are rewritten to that version, once, and the hash is kept as what the resolution rests on.\n",
      })
      .exactOptional(),
  })
  .meta({ description: 'What an eval run is executed against.' })

export type EvalSubject = z.infer<typeof EvalSubjectSchema>

export const ScorerSchema = z
  .object({
    id: z.string().exactOptional(),
    name: z
      .string()
      .meta({ description: 'Column header. Defaults to the last segment of the path.' })
      .exactOptional(),
    pass_if: z
      .number()
      .meta({
        description:
          'A score at or above this counts as a pass, and the column reports a pass rate beside its mean. Applied when results are read rather than when they are produced, so moving the line re-reads every score already recorded instead of invalidating them.\n',
      })
      .exactOptional(),
    kind: z.enum(['script', 'agent']),
    path: z.string().meta({ description: 'The script, or the ai_agent resource used as a judge.' }),
  })
  .meta({
    description:
      'A scorer is a column of the results table, and it is always a runnable: an ai_agent resource sent the run to grade, or a script handed the run as an argument. `id` is assigned when the scorer is added to a dataset and never reused: it is what makes a column the same column across experiments when the scorer is renamed, and a delta is only ever computed between two scores carrying the same id. A scorer sent without an id is given one.\n',
  })

export type Scorer = z.infer<typeof ScorerSchema>

export const EvalDatasetSchema = z.object({
  path: z.string().max(255),
  summary: z.string().max(1000).exactOptional(),
  scorers: z
    .array(ScorerSchema)
    .meta({ description: 'The columns of the results table, in display order.' })
    .exactOptional(),
  created_at: z.iso.datetime({ offset: true }),
  created_by: z.string(),
  edited_at: z.iso.datetime({ offset: true }),
  edited_by: z.string(),
})

export type EvalDataset = z.infer<typeof EvalDatasetSchema>

export const EvalCaseInputSchema = z
  .object({
    user_message: z.string().exactOptional(),
    user_attachments: z.array(z.object({})).exactOptional(),
  })
  .meta({ description: 'The inputs a standalone run feeds the agent.' })

export type EvalCaseInput = z.infer<typeof EvalCaseInputSchema>

export const NewEvalCaseSchema = z.object({
  input: EvalCaseInputSchema.exactOptional(),
  expected: z
    .any()
    .meta({ description: 'Reference output a scorer compares a rerun against.' })
    .exactOptional(),
})

export type NewEvalCase = z.infer<typeof NewEvalCaseSchema>

export const SaveEvalCaseSchema = z.intersection(
  z.object({
    id: z
      .uuid()
      .meta({ description: 'Absent for a case the dataset does not hold yet.' })
      .exactOptional(),
  }),
  NewEvalCaseSchema,
)

export type SaveEvalCase = z.infer<typeof SaveEvalCaseSchema>

export const EvalCaseSchema = z.intersection(
  z.object({ id: z.uuid(), created_at: z.iso.datetime({ offset: true }), created_by: z.string() }),
  NewEvalCaseSchema,
)

export type EvalCase = z.infer<typeof EvalCaseSchema>

export const ExperimentScoreSchema = z
  .object({
    scorer_id: z.string(),
    name: z
      .string()
      .meta({
        description:
          "What the column is called in the dataset that ran it, resolved server-side because a list of runs spanning datasets cannot hold every dataset's scorers to look it up.\n",
      }),
    kind: z.enum(['agent', 'script']),
    mean: z.number().exactOptional(),
    pass_rate: z
      .number()
      .meta({
        description:
          "The share of scored cells at or above the column's threshold, for a column that has one. Absent where the column has no threshold and the mean is the whole headline.\n",
      })
      .exactOptional(),
    scored: z.int(),
    failed: z
      .int()
      .meta({
        description:
          "How many of the run's cells the column failed on. A column that failed on all of them has no number to report and is still one of the columns that ran.\n",
      }),
  })
  .meta({
    description:
      "One scorer's headline for one run: the two numbers a column reports, over that run's cells.",
  })

export type ExperimentScore = z.infer<typeof ExperimentScoreSchema>

export const EvalExperimentSchema = z
  .object({
    id: z.uuid(),
    dataset: z.string(),
    subject: EvalSubjectSchema,
    run_number: z
      .int()
      .meta({
        description:
          "This agent's nth run of this dataset, allocated once and never reused. What a run is called. Numbered per agent rather than per subject kind: runs of what is deployed and runs of its draft are the same agent's history.\n",
      }),
    run_job_id: z
      .uuid()
      .meta({
        description: 'The flow executing the run: one job holding every case and its scores.\n',
      }),
    case_count: z.int(),
    scores: z
      .array(ExperimentScoreSchema)
      .meta({
        description:
          'What the run scored, one entry per scorer that produced a number. Carried on the run itself so a list of runs can say what each one scored without reading every cell of every one of them. Empty on a run whose scores have not been read yet.\n',
      })
      .exactOptional(),
    running: z
      .boolean()
      .meta({
        description:
          'Whether the flow executing this run is still going. What makes a list of runs worth watching rather than worth reloading.\n',
      })
      .exactOptional(),
    created_at: z.iso.datetime({ offset: true }),
    created_by: z.string(),
  })
  .meta({
    description:
      'One run of a dataset: written once when the dataset is run, and only ever read afterwards. The case set it executed is returned by the results endpoint, not here: a listing would otherwise send the whole dataset back once per experiment.',
  })

export type EvalExperiment = z.infer<typeof EvalExperimentSchema>

export const CellScoreSchema = z
  .object({
    scorer_id: z.string(),
    score: z.number().exactOptional(),
    reason: z.string().exactOptional(),
    checks: z.any().exactOptional(),
    error: z.string().exactOptional(),
    not_applicable: z
      .boolean()
      .meta({
        description:
          "The scorer read this case and had nothing to measure on it. Left out of the column's mean and pass rate rather than counted as a zero.\n",
      })
      .exactOptional(),
    pending: z.boolean().meta({ description: 'A scoring job is still running for this cell.' }),
    passed: z
      .boolean()
      .meta({
        description:
          "Which side of the scorer's `pass_if` threshold the score fell on. Absent when the column has no threshold, or has no score yet.\n",
      })
      .exactOptional(),
    baseline: z
      .number()
      .meta({ description: "The same scorer's number on the baseline experiment." })
      .exactOptional(),
    definition_changed: z
      .boolean()
      .meta({
        description:
          "The baseline's score came from a different definition of this scorer, so the delta is a change of scorer as much as a change of agent.\n",
      }),
  })
  .meta({ description: "One scorer's verdict on one run, and how it compares with the baseline." })

export type CellScore = z.infer<typeof CellScoreSchema>

export const ExperimentRowSchema = z.object({
  case_id: z.uuid(),
  input: EvalCaseInputSchema,
  expected: z.any().exactOptional(),
  job_id: z
    .uuid()
    .meta({
      description:
        'The iteration that ran this case. Absent between a run being recorded and its flow reaching this case, which reads as a case still to run.\n',
    })
    .exactOptional(),
  status: z
    .enum(['running', 'success', 'failure', 'canceled', 'skipped', 'unavailable'])
    .meta({
      description:
        "The case's status; `running` until its iteration completes, and `unavailable` for a case whose job was retained away before anything read what it produced.\n",
    }),
  output: z
    .string()
    .meta({
      description: "The agent's answer. The full trajectory stays reachable through job_id.",
    })
    .exactOptional(),
  subject_version: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The agent version this cell ran against. Cells of one experiment can differ, which the table says rather than averaging two versions silently.\n',
    })
    .exactOptional(),
  subject_draft_hash: z
    .string()
    .meta({
      description:
        'For a run of unsaved edits, the hash of the configuration this cell ran. Edits move without a version changing, so this is what identifies what ran, and what recognises a run whose edits were later saved as a run of that version.\n',
    })
    .exactOptional(),
  scores: z
    .array(CellScoreSchema)
    .meta({ description: 'One entry per scorer of the dataset, in column order.' }),
})

export type ExperimentRow = z.infer<typeof ExperimentRowSchema>

export const ScorerMeanSchema = z
  .object({
    scorer_id: z.string(),
    mean: z.number().exactOptional(),
    baseline_mean: z.number().exactOptional(),
    pass_rate: z
      .number()
      .meta({
        description:
          "The share of scored cells that passed, for a column with a threshold. Reported beside the mean rather than instead of it: a pass rate says how many cases are good enough, a mean says by how much, and neither answers the other's question.\n",
      })
      .exactOptional(),
    baseline_pass_rate: z.number().exactOptional(),
    scored: z.int(),
    missing_in_baseline: z
      .int()
      .meta({
        description:
          'Cells the baseline has no score for, so a column the baseline never ran shows as unscored rather than as a spurious difference.',
      }),
    definition_changed: z.boolean(),
  })
  .meta({
    description:
      "A column's summary. There is no single number for a dataset: averaging a judge with an exact match would invent one.\n",
  })

export type ScorerMean = z.infer<typeof ScorerMeanSchema>

export const SlackAgentChannelSchema = z.object({
  channel_id: z.string(),
  channel_name: z.string(),
  agent_path: z.string(),
  is_default: z
    .boolean()
    .meta({
      description: 'whether the agent answers bot mentions in the channel that name no agent',
    }),
})

export type SlackAgentChannel = z.infer<typeof SlackAgentChannelSchema>

export const FlowConversationSchema = z.object({
  id: z.uuid().meta({ description: 'Unique identifier for the conversation' }),
  workspace_id: z.string().meta({ description: 'The workspace ID where the conversation belongs' }),
  flow_path: z.string().meta({ description: 'Path of the flow this conversation is for' }),
  title: z
    .string()
    .nullable()
    .meta({ description: 'Optional title for the conversation' })
    .exactOptional(),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'When the conversation was created' }),
  updated_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'When the conversation was last updated' }),
  created_by: z.string().meta({ description: 'Username who created the conversation' }),
  is_test: z
    .boolean()
    .meta({ description: "Started from the flow editor's test panel rather than a deployed run" }),
  running_turn: z
    .object({
      job_id: z.uuid().meta({ description: 'The flow run of the turn' }),
      user_seq: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'created_seq of the user message that started the turn' }),
    })
    .nullable()
    .meta({
      description:
        'The turn the conversation is still answering, set by the list endpoint: its newest user message, while the flow run it started is queued or running. A run into this conversation is refused with 409 until the turn ends.',
    })
    .exactOptional(),
})

export type FlowConversation = z.infer<typeof FlowConversationSchema>

export const FlowConversationMessageSchema = z.object({
  id: z.uuid().meta({ description: 'Unique identifier for the message' }),
  conversation_id: z.uuid().meta({ description: 'The conversation this message belongs to' }),
  message_type: z
    .enum(['user', 'assistant', 'system', 'tool'])
    .meta({ description: 'Type of the message' }),
  content: z.string().meta({ description: 'The message content' }),
  job_id: z
    .uuid()
    .nullable()
    .meta({ description: 'Associated job ID if this message came from a flow run' })
    .exactOptional(),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'When the message was created' }),
  created_seq: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Monotonic cursor assigned when the message is inserted' }),
  step_name: z
    .string()
    .meta({ description: 'The step name that produced that message' })
    .exactOptional(),
  success: z.boolean().meta({ description: 'Whether the message is a success' }).exactOptional(),
  tool_arguments: z
    .string()
    .nullable()
    .meta({
      description:
        "On a tool row, the arguments the model wrote for the call. For a script, flow or AI agent tool these exclude the inputs its step wires in, which only the tool's job holds. Null for a provider-native web search, whose query the provider does not return.",
    })
    .exactOptional(),
  tool_result: z
    .string()
    .nullable()
    .meta({
      description:
        "On a tool row, the text the model got back from the call, or what the call failed with — the row's own text names the tool rather than the reason. For a provider-native web search, its citations.",
    })
    .exactOptional(),
  reasoning: z
    .string()
    .nullable()
    .meta({
      description:
        "On an answer, the thinking that produced it; on a tool row, the thinking that led to the call. Each round's thinking is on one row. The agent job's result keeps the turn's thinking as a single string.",
    })
    .exactOptional(),
  attachments: z
    .array(
      z.object({
        input: z.string().meta({ description: 'The flow input that held the file' }),
        s3: z.string().meta({ description: "The file's key in object storage" }),
        storage: z
          .string()
          .meta({
            description: 'The secondary storage holding the file, absent for the primary one',
          })
          .exactOptional(),
        filename: z.string().exactOptional(),
      }),
    )
    .nullable()
    .meta({
      description:
        'The files a user message carried, as object-storage references: every flow input other than user_message that held one or a list of them, at most 20. Never file bytes or a presigned URL.',
    })
    .exactOptional(),
})

export type FlowConversationMessage = z.infer<typeof FlowConversationMessageSchema>

export const EndpointToolSchema = z.object({
  name: z.string().meta({ description: 'The tool name/operation ID' }),
  description: z.string().meta({ description: 'Short description of the tool' }),
  instructions: z.string().meta({ description: 'Detailed instructions for using the tool' }),
  path: z.string().meta({ description: 'API endpoint path' }),
  method: z.string().meta({ description: 'HTTP method (GET, POST, etc.)' }),
  path_params_schema: z
    .object({})
    .nullable()
    .meta({ description: 'JSON schema for path parameters' })
    .exactOptional(),
  query_params_schema: z
    .object({})
    .nullable()
    .meta({ description: 'JSON schema for query parameters' })
    .exactOptional(),
  body_schema: z
    .object({})
    .nullable()
    .meta({ description: 'JSON schema for request body' })
    .exactOptional(),
})

export type EndpointTool = z.infer<typeof EndpointToolSchema>

export const AIProviderSchema = z.enum([
  'openai',
  'azure_openai',
  'azure_foundry',
  'anthropic',
  'mistral',
  'deepseek',
  'googleai',
  'groq',
  'openrouter',
  'togetherai',
  'aws_bedrock',
  'customai',
  'typesafe',
  'cloudflare',
])

export type AIProvider = z.infer<typeof AIProviderSchema>

export const GitSyncObjectTypeSchema = z.enum([
  'script',
  'flow',
  'app',
  'folder',
  'resource',
  'variable',
  'secret',
  'resourcetype',
  'schedule',
  'user',
  'group',
  'trigger',
  'settings',
  'key',
  'workspacedependencies',
  'datatablemigration',
])

export type GitSyncObjectType = z.infer<typeof GitSyncObjectTypeSchema>

export const AIProviderModelSchema = z.object({ model: z.string(), provider: AIProviderSchema })

export type AIProviderModel = z.infer<typeof AIProviderModelSchema>

export const AIProviderConfigSchema = z.object({
  resource_path: z.string(),
  models: z.array(z.string()),
  web_search_enabled: z.boolean().exactOptional(),
})

export type AIProviderConfig = z.infer<typeof AIProviderConfigSchema>

export const FreeTierInfoSchema = z
  .object({
    exhausted: z
      .boolean()
      .meta({
        description:
          'The one-time grant is spent; no provider is served and the user must add their own API key.',
      }),
    used_ratio: z.number().meta({ description: 'Fraction of the grant consumed, 0 to 1.' }),
  })
  .meta({
    description:
      "Read-only. Present when the workspace has no AI provider of its own and is running on Windmill's free tier. Ignored on write.",
  })

export type FreeTierInfo = z.infer<typeof FreeTierInfoSchema>

export const ModelPriceOverrideSchema = z
  .object({
    input: z.number().min(0).max(1000),
    output: z.number().min(0).max(1000),
    cache_read: z.number().min(0).max(1000).exactOptional(),
    cache_write: z.number().min(0).max(1000).exactOptional(),
  })
  .meta({ description: 'negotiated rates in USD per million tokens, keyed `provider:model`' })

export type ModelPriceOverride = z.infer<typeof ModelPriceOverrideSchema>

export const AIWebSearchConfigSchema = z
  .object({ provider: z.enum(['exa', 'tavily', 'linkup', 'deepseek']), resource_path: z.string() })
  .meta({
    description:
      "The search API the AI chat searches the web and reads pages through when the model's provider has no built-in web search. Read from the workspace's own settings like `copilot_disabled`.",
  })

export type AIWebSearchConfig = z.infer<typeof AIWebSearchConfigSchema>

export const AIConfigSchema = z.object({
  providers: z.record(z.string(), AIProviderConfigSchema).exactOptional(),
  default_model: AIProviderModelSchema.exactOptional(),
  metadata_model: AIProviderModelSchema.exactOptional(),
  code_completion_model: AIProviderModelSchema.exactOptional(),
  custom_prompts: z.record(z.string(), z.string()).exactOptional(),
  max_tokens_per_model: z.record(z.string(), z.int().min(1).max(2000000)).exactOptional(),
  free_tier: FreeTierInfoSchema.exactOptional(),
  model_pricing: z.record(z.string(), ModelPriceOverrideSchema).exactOptional(),
  context_window_per_model: z
    .record(z.string(), z.int().min(1024).max(10000000))
    .meta({
      description:
        'Context window in tokens per `provider:model`, overriding the built-in table the AI chat uses to decide when to compact its history.',
    })
    .exactOptional(),
  copilot_disabled: z
    .boolean()
    .meta({
      description:
        "Hides the Windmill AI assistant (chat, sessions, code generation, completion, fixes) from the workspace UI. Read from the workspace's own settings even when the providers served fall back to the instance config. AI agent steps and the AI sandbox in flows are unaffected.",
    })
    .exactOptional(),
  sessions_storage_disabled: z
    .boolean()
    .meta({
      description:
        "Stops browsers from backing their AI sessions up to the workspace's object storage. Read from the workspace's own settings like `copilot_disabled`.",
    })
    .exactOptional(),
  sessions_retention_days: z
    .int()
    .min(1)
    .max(3650)
    .meta({
      description:
        "The server deletes the backup of a session no push has reached for this many days. Unset keeps backups until the user deletes the session. Read from the workspace's own settings like `copilot_disabled`.",
    })
    .exactOptional(),
  web_search: AIWebSearchConfigSchema.exactOptional(),
})

export type AIConfig = z.infer<typeof AIConfigSchema>

export const AISessionBackupListingSchema = z.object({
  id: z.string(),
  updated_at: z.iso.datetime({ offset: true }),
  epoch: z
    .int()
    .meta({
      description:
        "the session's move count when this copy was pushed; of a session two workspaces list, the copy with the higher one is the later",
    }),
})

export type AISessionBackupListing = z.infer<typeof AISessionBackupListingSchema>

export const AISessionBackupImageSchema = z.object({
  chat_id: z.string(),
  id: z.string(),
  data_url: z.string(),
})

export type AISessionBackupImage = z.infer<typeof AISessionBackupImageSchema>

export const AISessionBackupChatSchema = z.object({ id: z.string(), record: z.any() })

export type AISessionBackupChat = z.infer<typeof AISessionBackupChatSchema>

export const AISessionBackupCursorSchema = z
  .object({ id: z.string(), images: z.boolean(), after: z.string() })
  .meta({
    description:
      'where a pull of a session that did not fit one answer whole picks up; the rest of the session follows a pull naming that session alone with this as `resume`',
  })

export type AISessionBackupCursor = z.infer<typeof AISessionBackupCursorSchema>

export const AISessionBackupSchema = z.object({
  id: z.string(),
  head: z.any(),
  chats: z.array(AISessionBackupChatSchema),
  images: z.array(AISessionBackupImageSchema),
  artifacts: z.any().exactOptional(),
  next: AISessionBackupCursorSchema.exactOptional(),
  listing: z
    .string()
    .meta({
      description:
        "a fingerprint of the session's listing; pages of one session whose fingerprints differ do not belong together",
    }),
  moved: z
    .boolean()
    .meta({
      description:
        'the backup kept changing while this page was read, so it may mix two versions; the browser starts the session over',
    })
    .exactOptional(),
})

export type AISessionBackup = z.infer<typeof AISessionBackupSchema>

export const AISessionBackupPushSchema = z.object({
  id: z.string(),
  head: z.any().exactOptional(),
  chats: z.array(AISessionBackupChatSchema).exactOptional(),
  images: z.array(AISessionBackupImageSchema).exactOptional(),
  artifacts: z.any().exactOptional(),
  delete_chats: z.array(z.string()).exactOptional(),
  delete_images: z.array(z.object({ chat_id: z.string(), id: z.string() })).exactOptional(),
  partial: z
    .boolean()
    .meta({
      description:
        'more parts of this session follow, in this push or a later one; the session is not listed on this one. Such a part names its push (`push`), or it is refused',
    })
    .exactOptional(),
  whole: z
    .boolean()
    .meta({
      description:
        'a part of a push of the session whole; the head is on the part that opens it, which replaces whatever the storage holds of the session, and every piece the browser has is on one of them. An incremental part instead rides on a session the storage lists and is refused with needs_whole when it lists none',
    })
    .exactOptional(),
  push: z
    .string()
    .meta({
      description:
        'a push split over several parts names itself on each with a token the browser draws; the part that opens it unlists the session and the last part lists it again, and a later part is written only while that token is the one there (refused with needs_whole otherwise)',
    })
    .exactOptional(),
  opens: z
    .boolean()
    .meta({ description: 'this part opens the push named by `push`' })
    .exactOptional(),
  epoch: z
    .int()
    .meta({
      description:
        "the session's move count (its record's `moves`), kept with the marker that lists the session; an incremental part rides on the marker of the same count",
    })
    .exactOptional(),
})

export type AISessionBackupPush = z.infer<typeof AISessionBackupPushSchema>

export const AITokenUsageEventSchema = z.object({
  provider: AIProviderSchema,
  model: z.string(),
  session_id: z.string().exactOptional(),
  input_tokens: z.int().exactOptional(),
  cache_read_tokens: z.int().exactOptional(),
  cache_write_tokens: z.int().exactOptional(),
  output_tokens: z.int().exactOptional(),
  reported_cost_nano_usd: z
    .int()
    .meta({ description: 'only set by providers that bill back an exact figure' })
    .exactOptional(),
  requests: z.int().exactOptional(),
})

export type AITokenUsageEvent = z.infer<typeof AITokenUsageEventSchema>

export const AITokenUsageBucketSchema = z.object({
  key: z
    .string()
    .meta({ description: "the grouped dimension's value; empty when grouping by model" }),
  provider: z.string(),
  model: z.string(),
  input_tokens: z.int(),
  cache_read_tokens: z.int(),
  cache_write_tokens: z.int(),
  output_tokens: z.int(),
  reported_cost_nano_usd: z.int().exactOptional(),
  requests: z.int(),
})

export type AITokenUsageBucket = z.infer<typeof AITokenUsageBucketSchema>

export const SharedAiArtifactInfoSchema = z.object({
  id: z.uuid(),
  name: z.string(),
  kind: z.enum(['md', 'html']),
  version: z.int(),
  created_by: z.string(),
  shared_at: z.iso.datetime({ offset: true }),
  expires_at: z.iso.datetime({ offset: true }),
})

export type SharedAiArtifactInfo = z.infer<typeof SharedAiArtifactInfoSchema>

export const SharedAiSessionInfoSchema = z.object({
  id: z.uuid(),
  name: z.string(),
  is_public: z.boolean(),
  message_count: z.int(),
  created_by: z.string(),
  shared_at: z.iso.datetime({ offset: true }),
})

export type SharedAiSessionInfo = z.infer<typeof SharedAiSessionInfoSchema>

export const InstanceAIProviderSummarySchema = z.object({
  provider: AIProviderSchema,
  models: z.array(z.string()),
})

export type InstanceAIProviderSummary = z.infer<typeof InstanceAIProviderSummarySchema>

export const InstanceAISummarySchema = z.object({
  providers: z.array(InstanceAIProviderSummarySchema),
  default_model: AIProviderModelSchema.exactOptional(),
  metadata_model: AIProviderModelSchema.exactOptional(),
  code_completion_model: AIProviderModelSchema.exactOptional(),
})

export type InstanceAISummary = z.infer<typeof InstanceAISummarySchema>

export const AlertSchema = z.object({
  name: z.string(),
  tags_to_monitor: z.array(z.string()),
  jobs_num_threshold: z.int(),
  alert_cooldown_seconds: z.int(),
  alert_time_threshold_seconds: z.int(),
})

export type Alert = z.infer<typeof AlertSchema>

export const ConfigsSchema = z.object({ alerts: z.array(AlertSchema).exactOptional() }).nullable()

export type Configs = z.infer<typeof ConfigsSchema>

export const ScriptLangSchema = z.enum([
  'python3',
  'deno',
  'go',
  'bash',
  'powershell',
  'postgresql',
  'mysql',
  'bigquery',
  'snowflake',
  'mssql',
  'oracledb',
  'graphql',
  'nativets',
  'bun',
  'php',
  'rust',
  'ansible',
  'csharp',
  'nu',
  'java',
  'ruby',
  'rlang',
  'duckdb',
  'bunnative',
  'dbt',
])

export type ScriptLang = z.infer<typeof ScriptLangSchema>

export const WorkspaceDependenciesSchema = z.object({
  id: z.int(),
  archived: z.boolean(),
  name: z.string().exactOptional(),
  description: z.string().exactOptional(),
  content: z.string(),
  language: ScriptLangSchema,
  workspace_id: z.string(),
  created_at: z.iso.datetime({ offset: true }),
})

export type WorkspaceDependencies = z.infer<typeof WorkspaceDependenciesSchema>

export const NewWorkspaceDependenciesSchema = z.object({
  workspace_id: z.string().meta({ description: 'must equal the workspace in the request path' }),
  language: ScriptLangSchema,
  name: z.string().exactOptional(),
  description: z.string().exactOptional(),
  content: z.string(),
})

export type NewWorkspaceDependencies = z.infer<typeof NewWorkspaceDependenciesSchema>

export const RunnableItemSchema = z
  .object({
    type: z.enum(['script', 'flow', 'app', 'agent']),
    path: z.string(),
    summary: z.string().exactOptional(),
    workspace_id: z.string().exactOptional(),
    extra_perms: z.record(z.string(), z.boolean()).exactOptional(),
    starred: z.boolean().exactOptional(),
    archived: z.boolean().exactOptional(),
    is_draft: z.boolean().exactOptional(),
    draft_only: z.boolean().nullable().exactOptional(),
    draft_path: z.string().exactOptional(),
    draft_users: z.array(z.object({})).exactOptional(),
    labels: z.array(z.string()).exactOptional(),
    inherited_labels: z.array(z.string()).exactOptional(),
    ws_error_handler_muted: z.boolean().exactOptional(),
    edited_at: z.iso.datetime({ offset: true }).exactOptional(),
    hash: z
      .string()
      .meta({ description: 'script version hash as a 16-char hex string' })
      .exactOptional(),
    language: z.string().exactOptional(),
    kind: z.string().exactOptional(),
    auto_kind: z.string().exactOptional(),
    use_codebase: z.boolean().exactOptional(),
    has_deploy_errors: z.boolean().exactOptional(),
    chat_input_enabled: z
      .boolean()
      .meta({
        description:
          "flow-only. `chat_input_enabled` of the flow's value, projected so the list can mark flows that open as a chat. Omitted when the value has no such field.",
      })
      .exactOptional(),
    raw_app: z.boolean().exactOptional(),
    execution_mode: z.string().exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    version: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    agent_memory: z
      .any()
      .meta({ description: "agent-only. The agent's `memory` setting." })
      .exactOptional(),
    ws_specific: z
      .boolean()
      .meta({
        description:
          'agent-only. Whether the agent is workspace-specific, which keeps it out of deploys to other workspaces.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "A row in the merged runnables listing. `type` is the discriminator;\nkind-specific fields (hash/language/kind for scripts, execution_mode/\nversion for apps, agent_memory/ws_specific for agents) are present only\nfor that kind. An agent is an `ai_agent` resource whose description is\nreported as `summary`. `edited_at` is the unified last-updated time (a\nscript's created_at, a flow/app/agent's edit time).\n",
  })

export type RunnableItem = z.infer<typeof RunnableItemSchema>

export const ListableScriptSchema = z
  .object({
    hash: z.string(),
    path: z.string(),
    summary: z.string(),
    description: z.string().exactOptional(),
    created_at: z.iso.datetime({ offset: true }),
    archived: z.boolean(),
    extra_perms: z.record(z.string(), z.boolean()),
    language: ScriptLangSchema,
    kind: z.enum(['script', 'failure', 'trigger', 'approval', 'preprocessor']),
    starred: z.boolean(),
    tag: z.string().nullable(),
    draft_only: z
      .boolean()
      .meta({
        description:
          'True on rows built from a draft that was never deployed. Omitted\non deployed rows.\n',
      })
      .exactOptional(),
    has_deploy_errors: z.boolean(),
    ws_error_handler_muted: z.boolean().nullable(),
    auto_kind: z.string().exactOptional(),
    use_codebase: z.boolean().meta({ description: 'Omitted when false.' }).exactOptional(),
    deployment_msg: z
      .string()
      .meta({ description: 'Only returned with `with_deployment_msg=true`.' })
      .exactOptional(),
    labels: z.array(z.string()).exactOptional(),
    inherited_labels: z.array(z.string()).exactOptional(),
    is_draft: z
      .boolean()
      .meta({
        description:
          'True when the authed user has a draft for this\nscript — either no deployed row exists at this\npath (draft-only) or the user saved a per-user\ndraft on top of the deployed row. Omitted when false.\n',
      })
      .exactOptional(),
    draft_path: z
      .string()
      .meta({
        description:
          'User-typed path the editor has staged but not\nyet deployed. Surfaced for draft-only rows so\nthe home list can render the meaningful name\ninstead of the autogenerated\n`u/{user}/draft_{uuid}` URL path. Omitted\nwhen unchanged.\n',
      })
      .exactOptional(),
    draft_users: z
      .array(z.object({ username: z.string().nullable().exactOptional() }))
      .meta({
        description:
          "Workspace users (including the authed user, and\nthe legacy NULL-email row if any) who have a\nper-user draft at this path. Drives the home\npage's user-avatar circles inside the Draft\nbadge. Omitted when no drafts exist.\n",
      })
      .exactOptional(),
  })
  .meta({
    description:
      "A script as returned by the list endpoint: the deployed row's summary\nfields, without its content, lock or schema.\n",
  })

export type ListableScript = z.infer<typeof ListableScriptSchema>

export const ScriptModuleSchema = z
  .object({
    content: z.string().meta({ description: 'The source code content of this module' }),
    language: ScriptLangSchema,
    lock: z
      .string()
      .nullable()
      .meta({ description: "Lock file content for this module's dependencies" })
      .exactOptional(),
  })
  .meta({ description: 'An additional module file associated with a script' })

export type ScriptModule = z.infer<typeof ScriptModuleSchema>

export const ScriptSchema = z.object({
  workspace_id: z.string().exactOptional(),
  hash: z.string(),
  path: z.string(),
  parent_hashes: z
    .array(z.string())
    .meta({
      description:
        'The first element is the direct parent of the script, the second is the parent of the first, etc\n',
    })
    .exactOptional(),
  summary: z.string(),
  description: z.string(),
  content: z.string(),
  created_by: z.string(),
  created_at: z.iso.datetime({ offset: true }),
  archived: z.boolean(),
  schema: z.object({}).exactOptional(),
  deleted: z.boolean(),
  is_template: z.boolean(),
  extra_perms: z.record(z.string(), z.boolean()),
  lock: z.string().exactOptional(),
  lock_error_logs: z.string().exactOptional(),
  language: ScriptLangSchema,
  kind: z.enum(['script', 'failure', 'trigger', 'command', 'approval', 'preprocessor']),
  starred: z.boolean(),
  tag: z.string().exactOptional(),
  draft_only: z.boolean().exactOptional(),
  envs: z.array(z.string()).exactOptional(),
  concurrent_limit: z.int().exactOptional(),
  concurrency_time_window_s: z.int().exactOptional(),
  on_concurrency_limit: z
    .enum(['queue', 'fail'])
    .meta({
      description:
        'What a run does when its concurrency limit is reached when a worker picks it up. `queue` (default) re-queues it to a later slot, `fail` ends it immediately as failed.',
    })
    .exactOptional(),
  concurrency_key: z.string().exactOptional(),
  debounce_key: z.string().exactOptional(),
  debounce_delay_s: z.int().exactOptional(),
  debounce_args_to_accumulate: z.array(z.string()).exactOptional(),
  max_total_debouncing_time: z.int().exactOptional(),
  max_total_debounces_amount: z.int().exactOptional(),
  cache_ttl: z.number().exactOptional(),
  cache_ignore_s3_path: z.boolean().exactOptional(),
  dedicated_worker: z.boolean().exactOptional(),
  ws_error_handler_muted: z.boolean().exactOptional(),
  priority: z.int().exactOptional(),
  restart_unless_cancelled: z.boolean().exactOptional(),
  timeout: z.int().exactOptional(),
  delete_after_secs: z
    .int()
    .meta({
      description:
        "If set, delete the job's args, result and logs after this many seconds following job completion",
    })
    .exactOptional(),
  visible_to_runner_only: z.boolean().exactOptional(),
  auto_kind: z.string().exactOptional(),
  codebase: z.string().exactOptional(),
  has_preprocessor: z.boolean(),
  on_behalf_of_email: z.string().exactOptional(),
  on_behalf_of: z
    .string()
    .meta({
      description:
        'Authorization identity the runnable runs as: u/{username}, g/{group}, or a bare email when the username is itself email-shaped. The only stored half of the identity; on_behalf_of_email is derived from it.',
    })
    .exactOptional(),
  modules: z
    .record(z.string(), ScriptModuleSchema)
    .nullable()
    .meta({ description: 'Additional script modules keyed by relative file path' })
    .exactOptional(),
  labels: z.array(z.string()).default([]).exactOptional(),
  job_token_scopes: z
    .array(z.string())
    .nullable()
    .meta({
      description:
        'Scopes the token of every job of this runnable is restricted to (domain:action[:resource], e.g. oidc:write). Jobs it starts, flow steps and AI agent tools inherit the restriction. Unset, the job token carries the full permissions of the identity the job runs as; an empty list leaves it no API access beyond its own job.',
    })
    .exactOptional(),
  inherited_labels: z
    .array(z.string())
    .meta({
      description:
        'Labels inherited from the parent folder, computed at read time. Read-only — edit them on the folder.\n',
    })
    .exactOptional(),
})

export type Script = z.infer<typeof ScriptSchema>

export const NewScriptSchema = z.object({
  path: z.string(),
  parent_hash: z
    .string()
    .meta({
      description:
        "The hash of the version this one supersedes: deploying with it archives that version and chains the new one onto its history, and a `path` differing from the superseded version's moves the script there.",
    })
    .exactOptional(),
  auto_parent: z
    .boolean()
    .meta({
      description:
        'When true, the backend resolves the parent to the current deployed head for this path within the transaction (ignoring parent_hash), instead of failing with a "lineage must be linear" error when the supplied parent_hash is stale.',
    })
    .exactOptional(),
  summary: z.string(),
  description: z.string().exactOptional(),
  content: z.string(),
  schema: z
    .object({})
    .meta({
      description:
        "JSON Schema of the arguments of `main`, which is what a run form and an MCP tool offer. Omitted (or `{}`), it is inferred from `content` for TypeScript, Python, Go, Bash, PowerShell, SQL, GraphQL and Ansible scripts. For other languages, or code that does not parse, a new script gets none. A new version of an existing script also keeps what the previous version's schema says about each argument, or that whole schema when nothing can be inferred. A dbt script always takes its schema from its descriptor, whatever is sent.",
    })
    .exactOptional(),
  is_template: z.boolean().exactOptional(),
  lock: z.string().exactOptional(),
  language: ScriptLangSchema,
  kind: z
    .enum(['script', 'failure', 'trigger', 'command', 'approval', 'preprocessor'])
    .exactOptional(),
  tag: z.string().exactOptional(),
  envs: z.array(z.string()).exactOptional(),
  concurrent_limit: z.int().exactOptional(),
  concurrency_time_window_s: z.int().exactOptional(),
  on_concurrency_limit: z
    .enum(['queue', 'fail'])
    .meta({
      description:
        'What a run does when its concurrency limit is reached when a worker picks it up. `queue` (default) re-queues it to a later slot, `fail` ends it immediately as failed.',
    })
    .exactOptional(),
  cache_ttl: z.number().exactOptional(),
  cache_ignore_s3_path: z.boolean().exactOptional(),
  dedicated_worker: z.boolean().exactOptional(),
  ws_error_handler_muted: z.boolean().exactOptional(),
  priority: z.int().exactOptional(),
  restart_unless_cancelled: z.boolean().exactOptional(),
  timeout: z.int().exactOptional(),
  delete_after_secs: z
    .int()
    .meta({
      description:
        "If set, delete the job's args, result and logs after this many seconds following job completion",
    })
    .exactOptional(),
  deployment_message: z.string().exactOptional(),
  concurrency_key: z.string().exactOptional(),
  debounce_key: z.string().exactOptional(),
  debounce_delay_s: z.int().exactOptional(),
  debounce_args_to_accumulate: z.array(z.string()).exactOptional(),
  max_total_debouncing_time: z.int().exactOptional(),
  max_total_debounces_amount: z.int().exactOptional(),
  visible_to_runner_only: z.boolean().exactOptional(),
  auto_kind: z.string().exactOptional(),
  codebase: z.string().exactOptional(),
  has_preprocessor: z.boolean().exactOptional(),
  on_behalf_of_email: z.string().exactOptional(),
  on_behalf_of: z
    .string()
    .meta({
      description:
        'Authorization identity to run as: u/{username}, g/{group}, or a bare email when the username is itself email-shaped. Supply this or on_behalf_of_email; when only the address is given it is resolved to the account it names, and an address naming nobody is rejected. A pair that disagrees is rejected.',
    })
    .exactOptional(),
  preserve_on_behalf_of: z
    .boolean()
    .meta({
      description:
        "When true and the caller is a member of the 'wm_deployers' group, preserves the original on_behalf_of_email / on_behalf_of pair instead of overwriting it with the caller's own identity.",
    })
    .exactOptional(),
  assets: z
    .array(
      z.object({
        path: z.string(),
        kind: AssetKindSchema,
        access_type: z.enum(['r', 'w', 'rw']).exactOptional(),
        alt_access_type: z.enum(['r', 'w', 'rw']).exactOptional(),
      }),
    )
    .exactOptional(),
  modules: z
    .record(z.string(), ScriptModuleSchema)
    .nullable()
    .meta({ description: 'Additional script modules keyed by relative file path' })
    .exactOptional(),
  labels: z.array(z.string()).exactOptional(),
  job_token_scopes: z
    .array(z.string())
    .nullable()
    .meta({
      description:
        'Scopes the token of every job of this runnable is restricted to (domain:action[:resource], e.g. oidc:write). Jobs it starts, flow steps and AI agent tools inherit the restriction. Unset, the job token carries the full permissions of the identity the job runs as; an empty list leaves it no API access beyond its own job. Omitting the field keeps the deployed value; null clears it.',
    })
    .exactOptional(),
  skip_draft_deletion: z
    .boolean()
    .meta({
      description:
        'When true (set by the CLI / git sync), deploying this script does not delete an existing user draft at the same path.',
    })
    .exactOptional(),
})

export type NewScript = z.infer<typeof NewScriptSchema>

export const ScriptHistorySchema = z.object({
  script_hash: z.string(),
  deployment_msg: z.string().exactOptional(),
  created_at: z.iso.datetime({ offset: true }).exactOptional(),
  created_by: z.string().exactOptional(),
})

export type ScriptHistory = z.infer<typeof ScriptHistorySchema>

export const InputSchema = z
  .looseObject({
    id: z.string(),
    name: z.string(),
    created_by: z.string(),
    created_at: z.iso.datetime({ offset: true }),
    is_public: z.boolean(),
    success: z.boolean().exactOptional(),
  })
  .refine((val) => ['args'].every((key) => key in val))

export type Input = z.infer<typeof InputSchema>

export const CreateInputSchema = z
  .looseObject({ name: z.string(), args: z.object({}) })
  .refine((val) => ['created_by'].every((key) => key in val))

export type CreateInput = z.infer<typeof CreateInputSchema>

export const UpdateInputSchema = z.object({
  id: z.string(),
  name: z.string(),
  is_public: z.boolean(),
})

export type UpdateInput = z.infer<typeof UpdateInputSchema>

export const RunnableTypeSchema = z.enum(['ScriptHash', 'ScriptPath', 'FlowPath'])

export type RunnableType = z.infer<typeof RunnableTypeSchema>

export const WorkflowStatusSchema = z.object({
  scheduled_for: z.iso.datetime({ offset: true }).exactOptional(),
  started_at: z.iso.datetime({ offset: true }).exactOptional(),
  duration_ms: z.number().exactOptional(),
  name: z.string().exactOptional(),
})

export type WorkflowStatus = z.infer<typeof WorkflowStatusSchema>

export const JobTriggerKindSchema = z
  .enum([
    'webhook',
    'default_email',
    'email',
    'schedule',
    'http',
    'websocket',
    'postgres',
    'kafka',
    'nats',
    'mqtt',
    'amqp',
    'sqs',
    'gcp',
    'azure',
    'google',
    'github',
    'asset',
    'freshness',
    'app',
    'ui',
  ])
  .meta({ description: 'job trigger kind (schedule, http, websocket...)' })

export type JobTriggerKind = z.infer<typeof JobTriggerKindSchema>

export const QueuedJobSchema = z.object({
  workspace_id: z.string().exactOptional(),
  id: z.uuid(),
  parent_job: z.uuid().exactOptional(),
  created_by: z.string().exactOptional(),
  created_at: z.iso.datetime({ offset: true }).exactOptional(),
  started_at: z.iso.datetime({ offset: true }).exactOptional(),
  scheduled_for: z.iso.datetime({ offset: true }).exactOptional(),
  running: z.boolean(),
  script_path: z.string().exactOptional(),
  script_hash: z.string().exactOptional(),
  args: ScriptArgsSchema.exactOptional(),
  logs: z.string().exactOptional(),
  raw_code: z.string().exactOptional(),
  canceled: z.boolean(),
  canceled_by: z.string().exactOptional(),
  canceled_reason: z.string().exactOptional(),
  last_ping: z.iso.datetime({ offset: true }).exactOptional(),
  job_kind: z.enum([
    'script',
    'preview',
    'dependencies',
    'flowdependencies',
    'appdependencies',
    'flow',
    'flowpreview',
    'script_hub',
    'identity',
    'deploymentcallback',
    'singlestepflow',
    'flowscript',
    'flownode',
    'appscript',
    'aiagent',
    'unassigned_script',
    'unassigned_flow',
    'unassigned_singlestepflow',
  ]),
  schedule_path: z.string().exactOptional(),
  permissioned_as: z
    .string()
    .meta({
      description:
        'The user (u/userfoo) or group (g/groupfoo) whom\nthe execution of this script will be permissioned_as and by extension its DT_TOKEN.\n',
    }),
  flow_status: FlowStatusSchema.exactOptional(),
  workflow_as_code_status: WorkflowStatusSchema.exactOptional(),
  raw_flow: FlowValueSchema.exactOptional(),
  is_flow_step: z.boolean(),
  language: ScriptLangSchema.exactOptional(),
  email: z.string(),
  visible_to_owner: z.boolean(),
  mem_peak: z.int().exactOptional(),
  tag: z.string(),
  priority: z.int().exactOptional(),
  self_wait_time_ms: z.number().exactOptional(),
  aggregate_wait_time_ms: z.number().exactOptional(),
  suspend: z.number().exactOptional(),
  preprocessed: z.boolean().exactOptional(),
  is_retry: z.boolean().exactOptional(),
  trigger_kind: JobTriggerKindSchema.exactOptional(),
  trigger_path: z
    .string()
    .meta({ description: 'Path of the trigger, schedule or app that started the job, if any' })
    .exactOptional(),
  worker: z.string().exactOptional(),
})

export type QueuedJob = z.infer<typeof QueuedJobSchema>

export const CompletedJobSchema = z.object({
  workspace_id: z.string().exactOptional(),
  id: z.uuid(),
  parent_job: z.uuid().exactOptional(),
  created_by: z.string(),
  created_at: z.iso.datetime({ offset: true }),
  started_at: z.iso.datetime({ offset: true }),
  completed_at: z.iso.datetime({ offset: true }).exactOptional(),
  duration_ms: z.int(),
  success: z.boolean(),
  script_path: z.string().exactOptional(),
  script_hash: z.string().exactOptional(),
  args: ScriptArgsSchema.exactOptional(),
  result: z
    .any()
    .meta({
      description:
        "For large results, this may be the placeholder string 'WINDMILL_TOO_BIG'.\nUse the completed job result endpoint to retrieve the full result.\n",
    })
    .exactOptional(),
  logs: z.string().exactOptional(),
  deleted: z.boolean().exactOptional(),
  raw_code: z.string().exactOptional(),
  canceled: z.boolean(),
  canceled_by: z.string().exactOptional(),
  canceled_reason: z.string().exactOptional(),
  job_kind: z.enum([
    'script',
    'preview',
    'dependencies',
    'flow',
    'flowdependencies',
    'appdependencies',
    'flowpreview',
    'script_hub',
    'identity',
    'deploymentcallback',
    'singlestepflow',
    'flowscript',
    'flownode',
    'appscript',
    'aiagent',
    'unassigned_script',
    'unassigned_flow',
    'unassigned_singlestepflow',
  ]),
  schedule_path: z.string().exactOptional(),
  permissioned_as: z
    .string()
    .meta({
      description:
        'The user (u/userfoo) or group (g/groupfoo) whom\nthe execution of this script will be permissioned_as and by extension its DT_TOKEN.\n',
    }),
  flow_status: FlowStatusSchema.exactOptional(),
  workflow_as_code_status: WorkflowStatusSchema.exactOptional(),
  raw_flow: FlowValueSchema.exactOptional(),
  is_flow_step: z.boolean(),
  language: ScriptLangSchema.exactOptional(),
  is_skipped: z.boolean(),
  email: z.string(),
  visible_to_owner: z.boolean(),
  mem_peak: z.int().exactOptional(),
  tag: z.string(),
  priority: z.int().exactOptional(),
  labels: z.array(z.string()).exactOptional(),
  self_wait_time_ms: z.number().exactOptional(),
  aggregate_wait_time_ms: z.number().exactOptional(),
  preprocessed: z.boolean().exactOptional(),
  is_retry: z.boolean().exactOptional(),
  resolved: z
    .boolean()
    .meta({ description: 'whether this failed or canceled run has been marked as handled' })
    .exactOptional(),
  resolved_by: z
    .string()
    .meta({
      description:
        'who resolved the failure. Enterprise-only, so also absent for a manual resolution outside enterprise; use resolved_automatically to tell the two apart',
    })
    .exactOptional(),
  resolved_at: z.iso.datetime({ offset: true }).exactOptional(),
  resolution_note: z.string().exactOptional(),
  resolved_automatically: z
    .boolean()
    .meta({
      description:
        'true when a succeeding retry resolved this rather than a person. Explicit rather than inferred from an absent resolved_by, which is also absent for a manual resolution outside enterprise',
    })
    .exactOptional(),
  trigger_kind: JobTriggerKindSchema.exactOptional(),
  trigger_path: z
    .string()
    .meta({ description: 'Path of the trigger, schedule or app that started the job, if any' })
    .exactOptional(),
  worker: z.string().exactOptional(),
})

export type CompletedJob = z.infer<typeof CompletedJobSchema>

export const ExportableCompletedJobSchema = z
  .object({
    id: z.uuid(),
    parent_job: z.uuid().exactOptional(),
    created_by: z.string(),
    created_at: z.iso.datetime({ offset: true }),
    started_at: z.iso.datetime({ offset: true }).exactOptional(),
    completed_at: z.iso.datetime({ offset: true }).exactOptional(),
    duration_ms: z.int().exactOptional(),
    script_path: z.string().exactOptional(),
    script_hash: z.string().exactOptional(),
    args: z
      .object({})
      .meta({ description: 'Full job arguments without size restrictions' })
      .exactOptional(),
    result: z
      .object({})
      .meta({ description: 'Full job result without size restrictions' })
      .exactOptional(),
    logs: z.string().meta({ description: 'Complete job logs from v2_job table' }).exactOptional(),
    raw_code: z.string().exactOptional(),
    raw_lock: z.string().exactOptional(),
    canceled_by: z.string().exactOptional(),
    canceled_reason: z.string().exactOptional(),
    job_kind: z.enum([
      'script',
      'preview',
      'dependencies',
      'flow',
      'flowdependencies',
      'appdependencies',
      'flowpreview',
      'script_hub',
      'identity',
      'deploymentcallback',
      'singlestepflow',
      'flowscript',
      'flownode',
      'appscript',
      'aiagent',
      'unassigned_script',
      'unassigned_flow',
      'unassigned_singlestepflow',
    ]),
    trigger: z
      .string()
      .meta({ description: 'Trigger path for the job (replaces schedule_path)' })
      .exactOptional(),
    trigger_kind: z
      .enum([
        'webhook',
        'http',
        'websocket',
        'kafka',
        'email',
        'nats',
        'schedule',
        'app',
        'ui',
        'postgres',
        'sqs',
        'gcp',
      ])
      .exactOptional(),
    permissioned_as: z.string(),
    permissioned_as_email: z.string().exactOptional(),
    flow_status: z
      .object({})
      .meta({ description: 'Flow status from v2_job_status table' })
      .exactOptional(),
    workflow_as_code_status: z.object({}).exactOptional(),
    raw_flow: z.object({}).exactOptional(),
    is_flow_step: z.boolean().exactOptional(),
    language: ScriptLangSchema.exactOptional(),
    is_skipped: z.boolean().exactOptional(),
    email: z.string(),
    visible_to_owner: z.boolean(),
    mem_peak: z.int().exactOptional(),
    tag: z.string().exactOptional(),
    priority: z.int().exactOptional(),
    labels: z.array(z.string()).exactOptional(),
    same_worker: z.boolean().exactOptional(),
    flow_step_id: z.string().exactOptional(),
    flow_innermost_root_job: z.uuid().exactOptional(),
    concurrent_limit: z.int().exactOptional(),
    concurrency_time_window_s: z.int().exactOptional(),
    timeout: z.int().exactOptional(),
    cache_ttl: z.int().exactOptional(),
    self_wait_time_ms: z.int().exactOptional(),
    aggregate_wait_time_ms: z.int().exactOptional(),
    preprocessed: z.boolean().exactOptional(),
    worker: z.string().exactOptional(),
    status: z.string().meta({ description: 'Actual job status from database' }).exactOptional(),
  })
  .meta({ description: 'Completed job with full data for export/import operations' })

export type ExportableCompletedJob = z.infer<typeof ExportableCompletedJobSchema>

export const ExportableQueuedJobSchema = z
  .object({
    id: z.uuid(),
    parent_job: z.uuid().exactOptional(),
    created_by: z.string(),
    created_at: z.iso.datetime({ offset: true }),
    started_at: z.iso.datetime({ offset: true }).exactOptional(),
    scheduled_for: z.iso.datetime({ offset: true }).exactOptional(),
    script_path: z.string().exactOptional(),
    script_hash: z.string().exactOptional(),
    args: z
      .object({})
      .meta({ description: 'Full job arguments without size restrictions' })
      .exactOptional(),
    logs: z.string().meta({ description: 'Complete job logs from v2_job table' }).exactOptional(),
    raw_code: z.string().exactOptional(),
    raw_lock: z.string().exactOptional(),
    canceled_by: z.string().exactOptional(),
    canceled_reason: z.string().exactOptional(),
    job_kind: z.enum([
      'script',
      'preview',
      'dependencies',
      'flowdependencies',
      'appdependencies',
      'flow',
      'flowpreview',
      'script_hub',
      'identity',
      'deploymentcallback',
      'singlestepflow',
      'flowscript',
      'flownode',
      'appscript',
      'aiagent',
      'unassigned_script',
      'unassigned_flow',
      'unassigned_singlestepflow',
    ]),
    trigger: z
      .string()
      .meta({ description: 'Trigger path for the job (replaces schedule_path)' })
      .exactOptional(),
    trigger_kind: z
      .enum([
        'webhook',
        'http',
        'websocket',
        'kafka',
        'email',
        'nats',
        'schedule',
        'app',
        'ui',
        'postgres',
        'sqs',
        'gcp',
      ])
      .exactOptional(),
    permissioned_as: z.string(),
    permissioned_as_email: z.string().exactOptional(),
    flow_status: z
      .object({})
      .meta({ description: 'Flow status from v2_job_status table' })
      .exactOptional(),
    workflow_as_code_status: z.object({}).exactOptional(),
    raw_flow: z.object({}).exactOptional(),
    is_flow_step: z.boolean().exactOptional(),
    language: ScriptLangSchema.exactOptional(),
    email: z.string(),
    visible_to_owner: z.boolean(),
    mem_peak: z.int().exactOptional(),
    tag: z.string().exactOptional(),
    priority: z.int().exactOptional(),
    labels: z.array(z.string()).exactOptional(),
    same_worker: z.boolean().exactOptional(),
    flow_step_id: z.string().exactOptional(),
    flow_innermost_root_job: z.uuid().exactOptional(),
    concurrent_limit: z.int().exactOptional(),
    concurrency_time_window_s: z.int().exactOptional(),
    timeout: z.int().exactOptional(),
    cache_ttl: z.int().exactOptional(),
    self_wait_time_ms: z.int().exactOptional(),
    aggregate_wait_time_ms: z.int().exactOptional(),
    preprocessed: z.boolean().exactOptional(),
    suspend: z.int().exactOptional(),
    suspend_until: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ description: 'Queued job with full data for export/import operations' })

export type ExportableQueuedJob = z.infer<typeof ExportableQueuedJobSchema>

export const ObscuredJobSchema = z.object({
  typ: z.string().exactOptional(),
  started_at: z.iso.datetime({ offset: true }).exactOptional(),
  duration_ms: z.number().exactOptional(),
})

export type ObscuredJob = z.infer<typeof ObscuredJobSchema>

export const JobSchema = z.xor([
  z.intersection(CompletedJobSchema, z.object({ type: z.literal('CompletedJob').exactOptional() })),
  z.intersection(QueuedJobSchema, z.object({ type: z.literal('QueuedJob').exactOptional() })),
])

export type Job = z.infer<typeof JobSchema>

export const UserSourceSchema = z.object({
  source: z
    .enum(['domain', 'instance_group', 'manual'])
    .meta({ description: 'How the user was added to the workspace' }),
  domain: z
    .string()
    .meta({ description: "The domain used for auto-invite (when source is 'domain')" })
    .exactOptional(),
  group: z
    .string()
    .meta({ description: "The instance group name (when source is 'instance_group')" })
    .exactOptional(),
})

export type UserSource = z.infer<typeof UserSourceSchema>

export const UserSchema = z.object({
  email: z.string(),
  username: z.string(),
  is_admin: z.boolean(),
  name: z.string().exactOptional(),
  is_super_admin: z.boolean(),
  created_at: z.iso.datetime({ offset: true }),
  operator: z.boolean(),
  role: z
    .string()
    .meta({
      description:
        "The member's workspace role by name (`developer`, `operator` or a custom role). Admin is the separate `is_admin` flag.",
    })
    .exactOptional(),
  disabled: z.boolean(),
  groups: z.array(z.string()).exactOptional(),
  folders: z.array(z.string()),
  folders_read: z.array(z.string()),
  folders_owners: z.array(z.string()),
  added_via: UserSourceSchema.nullable().exactOptional(),
  is_service_account: z.boolean().exactOptional(),
  non_member: z
    .boolean()
    .meta({
      description:
        'True when this is a superadmin viewing a workspace they are not a member of (is_admin/role reflect the superadmin fallback, not an actual membership).',
    })
    .exactOptional(),
})

export type User = z.infer<typeof UserSchema>

export const UserUsageSchema = z.object({
  email: z.string().exactOptional(),
  executions: z.number().exactOptional(),
})

export type UserUsage = z.infer<typeof UserUsageSchema>

export const LoginSchema = z.object({
  email: z.string(),
  password: z.string(),
  totp_code: z
    .string()
    .meta({
      description:
        'Current code of the account\'s authenticator app, or one of its recovery codes. Required once the account has two-factor authentication enabled; the login answers "Two-factor code required" when it is missing and the password is correct.\n',
    })
    .exactOptional(),
})

export type Login = z.infer<typeof LoginSchema>

export const PasswordResetResponseSchema = z.object({ message: z.string() })

export type PasswordResetResponse = z.infer<typeof PasswordResetResponseSchema>

export const EditWorkspaceUserSchema = z.object({
  is_admin: z.boolean().exactOptional(),
  operator: z
    .boolean()
    .meta({
      description: 'Legacy role selector, true for the `operator` role and false for `developer`.',
    })
    .exactOptional(),
  role: z
    .string()
    .meta({
      description:
        "The member's workspace role, one of the workspace's roles. Wins over `operator`.",
    })
    .exactOptional(),
  disabled: z.boolean().exactOptional(),
})

export type EditWorkspaceUser = z.infer<typeof EditWorkspaceUserSchema>

export const OffboardAffectedPathsSchema = z.object({
  scripts: z.array(z.string()).exactOptional(),
  flows: z.array(z.string()).exactOptional(),
  apps: z.array(z.string()).exactOptional(),
  resources: z.array(z.string()).exactOptional(),
  variables: z.array(z.string()).exactOptional(),
  schedules: z.array(z.string()).exactOptional(),
  triggers: z.record(z.string(), z.array(z.string())).exactOptional(),
})

export type OffboardAffectedPaths = z.infer<typeof OffboardAffectedPathsSchema>

export const OffboardTokenInfoSchema = z.object({
  label: z.string(),
  scopes: z.array(z.string()),
  expiration: z.string().exactOptional(),
})

export type OffboardTokenInfo = z.infer<typeof OffboardTokenInfoSchema>

export const OffboardPreviewSchema = z.object({
  owned: OffboardAffectedPathsSchema.meta({
    description: 'Objects under u/{username}/ that will be reassigned',
  }),
  executing_on_behalf: OffboardAffectedPathsSchema.meta({
    description:
      "Objects not under the user's path but that execute on behalf of this user (permissioned_as/on_behalf_of will be updated)",
  }),
  referencing: OffboardAffectedPathsSchema.meta({
    description:
      "Scripts/flows/apps/resources whose content or value references this user's paths (may break after reassignment)",
  }),
  tokens: z
    .array(OffboardTokenInfoSchema)
    .meta({ description: 'Tokens owned by this user (will be deleted)' }),
  http_triggers: z
    .int()
    .meta({ description: "HTTP triggers under the user's path (webhook URLs will change)" }),
  email_triggers: z
    .int()
    .meta({ description: "Email triggers under the user's path (email addresses will change)" }),
})

export type OffboardPreview = z.infer<typeof OffboardPreviewSchema>

export const OffboardRequestSchema = z.object({
  reassign_to: z
    .string()
    .meta({ description: "Target for reassignment: 'u/{username}' or 'f/{folder}'" }),
  new_on_behalf_of_user: z
    .string()
    .meta({
      description:
        'Required when reassign_to is a folder. The username whose identity will be used as permissioned_as for schedules and triggers.',
    })
    .exactOptional(),
  delete_user: z
    .boolean()
    .default(true)
    .meta({ description: 'Whether to also remove the user from the workspace' })
    .exactOptional(),
})

export type OffboardRequest = z.infer<typeof OffboardRequestSchema>

export const OffboardPathConflictSchema = z.object({
  workspace_id: z.string(),
  kind: z
    .string()
    .meta({
      description:
        'Item kind, as its table name (script, flow, app, resource, variable, schedule, eval_dataset, http_trigger, ...)',
    }),
  source_path: z.string().meta({ description: "The offboarded user's item, under u/{username}/" }),
  target_path: z.string().meta({ description: 'The existing item at the reassignment target' }),
})

export type OffboardPathConflict = z.infer<typeof OffboardPathConflictSchema>

export const OffboardSummarySchema = z.object({
  scripts_reassigned: z.int(),
  flows_reassigned: z.int(),
  apps_reassigned: z.int(),
  resources_reassigned: z.int(),
  variables_reassigned: z.int(),
  schedules_reassigned: z.int(),
  triggers_reassigned: z.int(),
  drafts_deleted: z.int(),
})

export type OffboardSummary = z.infer<typeof OffboardSummarySchema>

export const OffboardResponseSchema = z.object({
  conflicts: z
    .array(z.string())
    .meta({ description: 'List of path conflicts that block the offboarding. Empty on success.' })
    .exactOptional(),
  conflict_items: z
    .array(OffboardPathConflictSchema)
    .meta({ description: 'The same conflicts as `conflicts`, structured. Empty on success.' })
    .exactOptional(),
  summary: OffboardSummarySchema.exactOptional(),
})

export type OffboardResponse = z.infer<typeof OffboardResponseSchema>

export const WorkspaceOffboardPreviewSchema = z.object({
  workspace_id: z.string(),
  username: z.string(),
  preview: OffboardPreviewSchema,
})

export type WorkspaceOffboardPreview = z.infer<typeof WorkspaceOffboardPreviewSchema>

export const GlobalOffboardPreviewSchema = z.object({
  workspaces: z.array(WorkspaceOffboardPreviewSchema),
})

export type GlobalOffboardPreview = z.infer<typeof GlobalOffboardPreviewSchema>

export const WorkspaceReassignmentSchema = z.object({
  reassign_to: z.string().meta({ description: "Target: 'u/{username}' or 'f/{folder}'" }),
  new_on_behalf_of_user: z
    .string()
    .meta({
      description: 'Required when reassign_to is a folder. Username to use as permissioned_as.',
    })
    .exactOptional(),
})

export type WorkspaceReassignment = z.infer<typeof WorkspaceReassignmentSchema>

export const GlobalOffboardRequestSchema = z.object({
  reassignments: z
    .record(z.string(), WorkspaceReassignmentSchema)
    .meta({ description: 'Map of workspace_id to reassignment config' })
    .exactOptional(),
  delete_user: z
    .boolean()
    .default(true)
    .meta({ description: 'Whether to also remove the user from the instance' })
    .exactOptional(),
})

export type GlobalOffboardRequest = z.infer<typeof GlobalOffboardRequestSchema>

export const TokenRiskSchema = z
  .enum(['superadmin', 'admin', 'all_workspaces', 'never_expires', 'unused'])
  .meta({
    description:
      'superadmin / admin: minted with those rights (and the owner still an admin where the token reaches), not narrowed by scopes or read-only mode. all_workspaces: not bound to a workspace. never_expires: no expiration. unused: not used in over 90 days.\n',
  })

export type TokenRisk = z.infer<typeof TokenRiskSchema>

export const TruncatedTokenSchema = z.object({
  label: z.string().exactOptional(),
  expiration: z.iso.datetime({ offset: true }).exactOptional(),
  token_prefix: z.string(),
  created_at: z.iso.datetime({ offset: true }),
  last_used_at: z.iso.datetime({ offset: true }),
  scopes: z.array(z.string()).exactOptional(),
  email: z.string().exactOptional(),
  workspace_id: z.string().exactOptional(),
  read_only: z.boolean(),
  allowed_ips: z
    .array(z.string())
    .meta({
      description:
        'IPs or CIDRs the token may be used from; absent when it may be used from anywhere.',
    })
    .exactOptional(),
  admin: z
    .boolean()
    .meta({
      description:
        'The token carries workspace admin rights: it was minted with them and its owner is an\nadmin of the workspace it is bound to (any workspace when unbound). Set by /users/tokens/list.\n',
    })
    .exactOptional(),
  super_admin: z
    .boolean()
    .meta({
      description:
        'The token carries superadmin rights: it was minted with them (a session always is) and\nits owner is a superadmin. Set by /users/tokens/list.\n',
    })
    .exactOptional(),
  risks: z
    .array(TokenRiskSchema)
    .meta({
      description:
        'what a token review flags on this token; empty for a token the server manages on its own',
    }),
})

export type TruncatedToken = z.infer<typeof TruncatedTokenSchema>

export const TokenRiskCountsSchema = z.object({
  superadmin: z.int(),
  admin: z.int(),
  all_workspaces: z.int(),
  never_expires: z.int(),
  unused: z.int(),
})

export type TokenRiskCounts = z.infer<typeof TokenRiskCountsSchema>

export const TokenForReviewSchema = z.object({
  email: z.string().exactOptional(),
  label: z.string().exactOptional(),
  expiration: z.iso.datetime({ offset: true }).exactOptional(),
  token_prefix: z.string(),
  created_at: z.iso.datetime({ offset: true }),
  last_used_at: z.iso.datetime({ offset: true }),
  scopes: z.array(z.string()).exactOptional(),
  workspace_id: z.string().exactOptional(),
  read_only: z.boolean(),
  risks: z.array(TokenRiskSchema),
})

export type TokenForReview = z.infer<typeof TokenForReviewSchema>

export const ExternalJwtTokenSchema = z.object({
  jwt_hash: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  email: z.string(),
  username: z.string(),
  is_admin: z.boolean(),
  is_operator: z.boolean(),
  workspace_id: z.string().exactOptional(),
  label: z.string().exactOptional(),
  scopes: z.array(z.string()).exactOptional(),
  last_used_at: z.iso.datetime({ offset: true }),
})

export type ExternalJwtToken = z.infer<typeof ExternalJwtTokenSchema>

export const GuestUsageSchema = z
  .object({
    available: z.boolean(),
    guest_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    window_days: z.int(),
    free_allowance: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    metered: z.boolean(),
    billable_guests: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    guest_seats: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
  })
  .meta({
    description:
      'Guests are free up to `free_allowance` distinct emails over the trailing `window_days`. Past that an Enterprise plan meters them (`metered`, four guests to one seat: `billable_guests`, `guest_seats`); every other plan and build admits no new email until the count drops. `available` is whether this deployment can have guests at all: false on the shared cloud, where guest access requires a self-hosted or dedicated deployment, and every other field is then moot.',
  })

export type GuestUsage = z.infer<typeof GuestUsageSchema>

export const GuestActivitySchema = z.object({
  email: z.string(),
  workspaces: z.array(z.string()),
  first_seen: z.iso.date(),
  last_seen: z.iso.date(),
})

export type GuestActivity = z.infer<typeof GuestActivitySchema>

export const GuestListSchema = z.object({
  usage: GuestUsageSchema,
  guests: z.array(GuestActivitySchema),
})

export type GuestList = z.infer<typeof GuestListSchema>

export const NewTokenSchema = z.object({
  label: z.string().exactOptional(),
  expiration: z.iso.datetime({ offset: true }).exactOptional(),
  scopes: z.array(z.string()).exactOptional(),
  workspace_id: z
    .string()
    .meta({
      description:
        'Bind the token to this workspace: it is then refused on every other workspace and\non instance-level endpoints. Omit for a token that reaches every workspace.\n',
    })
    .exactOptional(),
  read_only: z
    .boolean()
    .meta({
      description:
        'If true, the token is restricted to read-only HTTP methods\n(GET/HEAD/OPTIONS). Mutating endpoints and job-run actions are\nrejected with 403, regardless of the scopes attached.\n',
    })
    .exactOptional(),
  super_admin: z
    .boolean()
    .meta({
      description:
        "Carry the owner's superadmin rights: admin in every workspace, including ones\nthey are not a member of, and the superadmin endpoints. Defaults to false, and\nis ignored when the owner or the calling token does not hold them.\n",
    })
    .exactOptional(),
  admin: z
    .boolean()
    .meta({
      description:
        "Carry the owner's workspace admin rights in the workspaces the token reaches.\nDefaults to false: the token then acts as a regular member. Ignored when the\ncalling token does not hold them.\n",
    })
    .exactOptional(),
  allowed_ips: z
    .array(z.string())
    .meta({
      description:
        'IPs or CIDRs (IPv4 or IPv6) the token may be used from; omit to allow any.\nA request from elsewhere is refused as unauthenticated. A token that is itself\nrestricted can only create tokens within its own networks, and creates one\nrestricted to them when this is omitted.\n',
    })
    .exactOptional(),
})

export type NewToken = z.infer<typeof NewTokenSchema>

export const NewTokenImpersonateSchema = z.object({
  label: z.string().exactOptional(),
  expiration: z.iso.datetime({ offset: true }).exactOptional(),
  impersonate_email: z.string(),
  workspace_id: z
    .string()
    .meta({
      description:
        'Bind the token to this workspace; omit for a token that reaches every workspace.',
    })
    .exactOptional(),
  super_admin: z
    .boolean()
    .meta({ description: "Carry the impersonated account's superadmin rights. Defaults to false." })
    .exactOptional(),
  admin: z
    .boolean()
    .meta({
      description: "Carry the impersonated account's workspace admin rights. Defaults to false.",
    })
    .exactOptional(),
  allowed_ips: z
    .array(z.string())
    .meta({ description: 'IPs or CIDRs the token may be used from; omit to allow any.' })
    .exactOptional(),
})

export type NewTokenImpersonate = z.infer<typeof NewTokenImpersonateSchema>

export const ListableVariableSchema = z.object({
  workspace_id: z.string(),
  path: z.string(),
  value: z.string().exactOptional(),
  is_secret: z.boolean(),
  description: z.string().exactOptional(),
  account: z.int().exactOptional(),
  is_oauth: z.boolean().exactOptional(),
  extra_perms: z.record(z.string(), z.boolean()),
  is_expired: z.boolean().exactOptional(),
  refresh_error: z.string().exactOptional(),
  is_linked: z.boolean().exactOptional(),
  is_refreshed: z.boolean().exactOptional(),
  expires_at: z.iso.datetime({ offset: true }).exactOptional(),
  value_valid_until: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  labels: z.array(z.string()).exactOptional(),
  inherited_labels: z
    .array(z.string())
    .meta({
      description:
        'Labels inherited from the parent folder, computed at read time. Read-only — edit them on the folder.\n',
    })
    .exactOptional(),
  ws_specific: z.boolean().exactOptional(),
  edited_at: z.iso.datetime({ offset: true }).exactOptional(),
  edited_by: z.string().exactOptional(),
  draft_only: z
    .boolean()
    .meta({
      description:
        'True when this row is a per-user draft with no deployed\nvariable at the same path. Frontend renders a "Draft" badge.\n',
    })
    .exactOptional(),
  is_draft: z
    .boolean()
    .meta({
      description:
        'True when the authed user has a per-user draft at this path\n(over a deployed row or a synthesized draft-only row).\nFrontend appends a `*` to the displayed name.\n',
    })
    .exactOptional(),
})

export type ListableVariable = z.infer<typeof ListableVariableSchema>

export const ContextualVariableSchema = z.object({
  name: z.string(),
  value: z.string(),
  description: z.string(),
  is_custom: z.boolean(),
})

export type ContextualVariable = z.infer<typeof ContextualVariableSchema>

export const CreateVariableSchema = z.object({
  path: z.string().meta({ description: 'The path to the variable' }),
  value: z
    .string()
    .meta({
      description:
        "The value of the variable. For a secret, `$external:vault://<path>#<key>` stores a reference to an existing secret in the instance's external HashiCorp Vault (path as `vault kv get` takes it) instead of a value; without `#<key>` it reads the whole secret as a JSON object of its fields. It is resolved on each read, only under the path prefixes a superadmin allowed for the workspace, and is returned as-is when the secret is not decrypted.\n",
    }),
  is_secret: z.boolean().meta({ description: 'Whether the variable is a secret' }),
  description: z.string().meta({ description: 'The description of the variable' }),
  account: z
    .int()
    .meta({
      description:
        'Ignored. A variable is linked to an OAuth account only when `createAccount` creates both.',
      deprecated: true,
    })
    .exactOptional(),
  is_oauth: z
    .boolean()
    .meta({ description: 'Whether the variable is an OAuth variable' })
    .exactOptional(),
  expires_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        "When to garbage-collect the variable. Used for ephemeral secrets; the variable is deleted once this is reached. Not the value's expiry — see value_valid_until.\n",
    })
    .exactOptional(),
  value_valid_until: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        "When the value stored in this variable stops working. Triggers the workspace's variable expiration handler ahead of it, by the handler's `notify_before_secs` (1 day by default); never causes the variable to be deleted.\n",
    })
    .exactOptional(),
  labels: z.array(z.string()).exactOptional(),
  ws_specific: z.boolean().exactOptional(),
})

export type CreateVariable = z.infer<typeof CreateVariableSchema>

export const EditVariableSchema = z.object({
  path: z.string().meta({ description: 'The path to the variable' }).exactOptional(),
  value: z
    .string()
    .meta({
      description:
        'The new value of the variable. Accepts an `$external:vault://<path>[#<key>]` reference for a secret, as in CreateVariable.',
    })
    .exactOptional(),
  is_secret: z.boolean().meta({ description: 'Whether the variable is a secret' }).exactOptional(),
  description: z
    .string()
    .meta({ description: 'The new description of the variable' })
    .exactOptional(),
  value_valid_until: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        "When the value stored in this variable stops working. Omit to leave it unchanged; send null to clear it. Changing it re-arms the workspace's variable expiration handler.\n",
    })
    .exactOptional(),
  unlink_account: z
    .boolean()
    .meta({
      description:
        'Detach the OAuth account the variable refreshes through, deleting it when no other variable uses it.',
    })
    .exactOptional(),
  labels: z.array(z.string()).exactOptional(),
  ws_specific: z.boolean().exactOptional(),
})

export type EditVariable = z.infer<typeof EditVariableSchema>

export const ClientIpTrustViewSchema = z.object({
  networks: z.array(z.string()),
  hosts: z.array(z.object({ name: z.string(), addresses: z.array(z.string()) })),
  cloudflare: z.boolean(),
})

export type ClientIpTrustView = z.infer<typeof ClientIpTrustViewSchema>

export const ClientIpDiagnosticsSchema = z.object({
  peer: z.string().nullable().exactOptional(),
  forwarding_header: z.string().nullable().exactOptional(),
  client_ip: z
    .string()
    .nullable()
    .meta({ description: 'as audit entries and the login rate limit record it' })
    .exactOptional(),
  enforced_client_ip: z
    .string()
    .nullable()
    .meta({ description: 'as token IP allowlists see it' })
    .exactOptional(),
  trusted_proxies_set: z.boolean(),
  private_ranges_trusted: z
    .boolean()
    .meta({
      description:
        'a whole private range is trusted, so any host on the private network can name its own client address',
    }),
  client_ip_header: z.string().nullable().exactOptional(),
  enforced: ClientIpTrustViewSchema,
  attributed: ClientIpTrustViewSchema.nullable()
    .meta({
      description: 'absent when it is the enforced view, which it differs from only by Cloudflare',
    })
    .exactOptional(),
  configuration: z
    .object({
      trusted_proxies: z.object({
        value: z.string().nullable().exactOptional(),
        from_env: z.boolean(),
      }),
      trust_cloudflare: z.object({ value: z.boolean(), from_env: z.boolean() }),
      client_ip_header: z.object({
        value: z.string().nullable().exactOptional(),
        from_env: z.boolean(),
      }),
    })
    .meta({
      description:
        'what the trust is built from; a value whose environment variable is set cannot be changed from the settings',
    }),
  forwarders: z.array(
    z.object({
      peer: z.string(),
      attributed_only: z
        .boolean()
        .meta({
          description:
            'a Cloudflare edge, believed by audit entries and the login rate limit, never by token IP allowlists',
        }),
      last_seen: z.iso.datetime({ offset: true }),
      requests: z.int(),
    }),
  ),
})

export type ClientIpDiagnostics = z.infer<typeof ClientIpDiagnosticsSchema>

export const AuditLogSchema = z.object({
  workspace_id: z.string(),
  id: z.int(),
  timestamp: z.iso.datetime({ offset: true }),
  username: z.string(),
  operation: z.enum([
    'jobs.run',
    'jobs.run.script',
    'jobs.run.preview',
    'jobs.run.flow',
    'jobs.run.flow_preview',
    'jobs.run.script_hub',
    'jobs.run.dependencies',
    'jobs.run.identity',
    'jobs.run.noop',
    'jobs.flow_dependencies',
    'jobs',
    'jobs.cancel',
    'jobs.force_cancel',
    'jobs.run_now',
    'jobs.disapproval',
    'jobs.delete',
    'account.delete',
    'ai.request',
    'resources.create',
    'resources.update',
    'resources.delete',
    'resource_types.create',
    'resource_types.update',
    'resource_types.delete',
    'resource_types.sync',
    'schedule.create',
    'schedule.setenabled',
    'schedule.edit',
    'schedule.delete',
    'scripts.create',
    'scripts.update',
    'scripts.archive',
    'scripts.delete',
    'users.create',
    'users.delete',
    'users.update',
    'users.login',
    'users.login_failure',
    'users.logout',
    'users.accept_invite',
    'users.decline_invite',
    'users.token.create',
    'users.token.delete',
    'users.add_to_workspace',
    'users.add_global',
    'users.setpassword',
    'users.impersonate',
    'users.leave_workspace',
    'oauth.login',
    'oauth.login_failure',
    'oauth.signup',
    'variables.create',
    'variables.delete',
    'variables.update',
    'flows.create',
    'flows.update',
    'flows.delete',
    'flows.archive',
    'apps.create',
    'apps.update',
    'apps.delete',
    'folder.create',
    'folder.update',
    'folder.delete',
    'folder.add_owner',
    'folder.remove_owner',
    'group.create',
    'group.delete',
    'group.edit',
    'group.adduser',
    'group.removeuser',
    'igroup.create',
    'igroup.delete',
    'igroup.adduser',
    'igroup.removeuser',
    'instance_groups.jit_adduser',
    'instance_groups.jit_removeuser',
    'variables.decrypt_secret',
    'workspaces.read_encryption_key',
    'workspaces.edit_command_script',
    'workspaces.edit_deploy_to',
    'workspaces.edit_auto_invite_domain',
    'workspaces.edit_webhook',
    'workspaces.edit_copilot_config',
    'workspaces.edit_error_handler',
    'workspaces.edit_variable_expiration_handler',
    'workspaces.create',
    'workspaces.update',
    'workspaces.archive',
    'workspaces.unarchive',
    'workspaces.delete',
  ]),
  action_kind: z.enum(['Created', 'Updated', 'Delete', 'Execute']),
  resource: z.string().exactOptional(),
  parameters: z.object({}).exactOptional(),
  span: z.string().exactOptional(),
  client_ip: z
    .string()
    .meta({
      description:
        'Address of the client that made the request. Forwarding headers are believed only from the proxies listed in the TRUSTED_PROXIES environment variable, or, when it is unset, from loopback and the private ranges, where a reverse proxy usually sits. Any host that reaches the server directly from a private address can then name any address here; peer_ip and forwarded_for tell such an entry apart. Absent on entries no request stands behind.',
    })
    .exactOptional(),
  user_agent: z.string().meta({ description: 'User-Agent header of the request.' }).exactOptional(),
  peer_ip: z
    .string()
    .meta({
      description:
        'Address the connection itself came from, when it is not client_ip (the proxy that forwarded the request).',
    })
    .exactOptional(),
  forwarded_for: z
    .string()
    .meta({
      description:
        'The forwarding header as the request carried it (CLIENT_IP_HEADER when set, else X-Forwarded-For), whether or not its sender was trusted.',
    })
    .exactOptional(),
})

export type AuditLog = z.infer<typeof AuditLogSchema>

export const TrashItemSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  workspace_id: z.string(),
  item_kind: z
    .string()
    .meta({
      description:
        'script, flow, app, schedule, variable, resource, or a trigger kind such as http_trigger',
    }),
  item_path: z.string(),
  deleted_by: z.string(),
  deleted_at: z.iso.datetime({ offset: true }),
  expires_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'when the item is permanently deleted unless restored first' }),
})

export type TrashItem = z.infer<typeof TrashItemSchema>

export const TrashItemWithDataSchema = z.intersection(
  TrashItemSchema,
  z.object({
    item_data: z
      .any()
      .meta({
        description:
          "the deleted rows as they were stored; the shape depends on the kind, and a secret variable's value stays encrypted\n",
      }),
  }),
)

export type TrashItemWithData = z.infer<typeof TrashItemWithDataSchema>

export const MainArgSignatureSchema = z
  .looseObject({
    type: z.enum(['Valid', 'Invalid']),
    error: z.string(),
    star_args: z.boolean(),
    star_kwargs: z.boolean().exactOptional(),
    args: z.array(
      z.object({
        name: z.string(),
        typ: z.xor([
          z.enum(['float', 'int', 'bool', 'email', 'unknown', 'bytes', 'dict', 'datetime', 'sql']),
          z.object({ resource: z.string().nullable() }),
          z.object({ str: z.array(z.string()).nullable() }),
          z.object({
            object: z.object({
              name: z.string().exactOptional(),
              props: z
                .array(
                  z.object({
                    key: z.string(),
                    typ: z.xor([
                      z.enum([
                        'float',
                        'int',
                        'bool',
                        'email',
                        'unknown',
                        'bytes',
                        'dict',
                        'datetime',
                        'sql',
                      ]),
                      z.object({ str: z.any() }),
                    ]),
                  }),
                )
                .exactOptional(),
            }),
          }),
          z.object({
            list: z
              .xor([
                z.enum([
                  'float',
                  'int',
                  'bool',
                  'email',
                  'unknown',
                  'bytes',
                  'dict',
                  'datetime',
                  'sql',
                ]),
                z.object({ str: z.any() }),
              ])
              .nullable(),
          }),
        ]),
        has_default: z.boolean().exactOptional(),
        default: z.any().exactOptional(),
      }),
    ),
    auto_kind: z.string().nullable(),
    has_preprocessor: z.boolean().nullable(),
  })
  .refine((val) => ['start_kwargs'].every((key) => key in val))

export type MainArgSignature = z.infer<typeof MainArgSignatureSchema>

export const RecentRunStatusSchema = z
  .enum(['success', 'failure', 'resolved', 'canceled', 'running', 'suspended'])
  .meta({
    description:
      'a failure someone or something marked as handled is `resolved`, not `failure`; a run waiting for an approval is `suspended`, not `running`\n',
  })

export type RecentRunStatus = z.infer<typeof RecentRunStatusSchema>

export const RecentRunHiddenItemSchema = z.object({
  kind: z.enum(['script', 'flow', 'agent']),
  path: z.string(),
  summary: z.string().exactOptional(),
})

export type RecentRunHiddenItem = z.infer<typeof RecentRunHiddenItemSchema>

export const RecentRunItemRefsSchema = z.object({
  items: z.array(z.object({ kind: z.enum(['script', 'flow', 'agent']), path: z.string() })),
})

export type RecentRunItemRefs = z.infer<typeof RecentRunItemRefsSchema>

export const PreviewSchema = z.object({
  content: z.string().meta({ description: 'The code to run' }).exactOptional(),
  path: z.string().meta({ description: 'The path to the script' }).exactOptional(),
  script_hash: z.string().meta({ description: 'The hash of the script' }).exactOptional(),
  args: ScriptArgsSchema,
  language: ScriptLangSchema.exactOptional(),
  tag: z.string().exactOptional(),
  kind: z.enum(['code', 'identity', 'http']).exactOptional(),
  dedicated_worker: z.boolean().exactOptional(),
  lock: z.string().exactOptional(),
  flow_path: z.string().exactOptional(),
  modules: z
    .record(z.string(), ScriptModuleSchema)
    .nullable()
    .meta({ description: 'Additional script modules keyed by relative file path' })
    .exactOptional(),
  temp_script_refs: z
    .record(z.string(), z.string())
    .nullable()
    .meta({
      description:
        'Map of relative-import script path -> temp storage hash so the preview job resolves those imports from not-yet-deployed local content instead of the deployed script',
    })
    .exactOptional(),
  on_behalf_of: z
    .string()
    .nullable()
    .meta({
      description:
        'Run the preview as this identity (an email, `u/<username>` or `g/<group>`) instead of the caller. Naming anyone other than yourself requires being an admin or a member of wm_deployers.',
    })
    .exactOptional(),
  viewer_data_access: z
    .boolean()
    .nullable()
    .meta({
      description:
        "Data table and object storage access as the caller rather than as the job's identity, as a full-code app's inline runnable flagged viewer_data_access does for its viewer.",
    })
    .exactOptional(),
})

export type Preview = z.infer<typeof PreviewSchema>

export const PreviewInlineSchema = z.object({
  content: z.string().meta({ description: 'The code to run' }),
  args: ScriptArgsSchema,
  language: ScriptLangSchema,
})

export type PreviewInline = z.infer<typeof PreviewInlineSchema>

export const InlineScriptArgsSchema = z.object({ args: ScriptArgsSchema.exactOptional() })

export type InlineScriptArgs = z.infer<typeof InlineScriptArgsSchema>

export const WorkflowTaskSchema = z.object({ args: ScriptArgsSchema })

export type WorkflowTask = z.infer<typeof WorkflowTaskSchema>

export const WorkflowStatusRecordSchema = z.record(z.string(), WorkflowStatusSchema)

export type WorkflowStatusRecord = z.infer<typeof WorkflowStatusRecordSchema>

export const CreateResourceSchema = z.object({
  path: z.string().meta({ description: 'The path to the resource' }),
  value: z.any(),
  description: z.string().meta({ description: 'The description of the resource' }).exactOptional(),
  resource_type: z.string().meta({ description: 'The resource_type associated with the resource' }),
  labels: z.array(z.string()).exactOptional(),
  ws_specific: z.boolean().exactOptional(),
  preserve_on_behalf_of: z
    .boolean()
    .meta({
      description:
        "ai_agent only. Keep the identity `value.on_behalf_of` names (`u/<username>`, `g/<group>`) rather than the caller's own. Honoured for admins and members of wm_deployers; otherwise every write of an agent sets it to the caller.",
    })
    .exactOptional(),
})

export type CreateResource = z.infer<typeof CreateResourceSchema>

export const EditResourceSchema = z.object({
  path: z.string().meta({ description: 'The path to the resource' }).exactOptional(),
  description: z
    .string()
    .meta({ description: 'The new description of the resource' })
    .exactOptional(),
  value: z.any().exactOptional(),
  resource_type: z
    .string()
    .meta({ description: 'The new resource_type to be associated with the resource' })
    .exactOptional(),
  labels: z.array(z.string()).exactOptional(),
  ws_specific: z.boolean().exactOptional(),
  preserve_on_behalf_of: z
    .boolean()
    .meta({
      description:
        "ai_agent only. Keep the identity `value.on_behalf_of` names (`u/<username>`, `g/<group>`) rather than the caller's own. Honoured for admins and members of wm_deployers; otherwise every write of an agent sets it to the caller.",
    })
    .exactOptional(),
})

export type EditResource = z.infer<typeof EditResourceSchema>

export const ResourceSchema = z.object({
  workspace_id: z.string().exactOptional(),
  path: z.string(),
  description: z.string().exactOptional(),
  resource_type: z.string(),
  value: z.any().exactOptional(),
  is_oauth: z.boolean(),
  extra_perms: z.record(z.string(), z.boolean()).exactOptional(),
  created_by: z.string().exactOptional(),
  edited_at: z.iso.datetime({ offset: true }).exactOptional(),
  labels: z.array(z.string()).exactOptional(),
  inherited_labels: z
    .array(z.string())
    .meta({
      description:
        'Labels inherited from the parent folder, computed at read time. Read-only — edit them on the folder.\n',
    })
    .exactOptional(),
  ws_specific: z.boolean().exactOptional(),
})

export type Resource = z.infer<typeof ResourceSchema>

export const ResourceVersionSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'How this version is addressed. Unique across every resource, so it says nothing about how many times this one has been saved.',
    }),
  version: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'Which version of this resource it is, counted from its first. What a version is called.',
    }),
  created_at: z.iso.datetime({ offset: true }),
  created_by: z.string().exactOptional(),
})

export type ResourceVersion = z.infer<typeof ResourceVersionSchema>

export const ListableResourceSchema = z.object({
  workspace_id: z.string().exactOptional(),
  path: z.string(),
  description: z.string().exactOptional(),
  resource_type: z.string(),
  value: z.any().exactOptional(),
  is_oauth: z.boolean(),
  extra_perms: z.record(z.string(), z.boolean()).exactOptional(),
  is_expired: z.boolean().exactOptional(),
  refresh_error: z.string().exactOptional(),
  is_linked: z.boolean(),
  is_refreshed: z.boolean(),
  account: z.number().exactOptional(),
  scopes: z
    .array(z.string())
    .meta({ description: 'OAuth scopes the linked account was connected with' })
    .exactOptional(),
  client: z
    .string()
    .meta({ description: 'OAuth client the linked account refreshes through' })
    .exactOptional(),
  is_workspace_integration: z
    .boolean()
    .meta({ description: "The linked account was connected through the workspace's own OAuth app" })
    .exactOptional(),
  created_by: z.string().exactOptional(),
  edited_at: z.iso.datetime({ offset: true }).exactOptional(),
  labels: z.array(z.string()).exactOptional(),
  inherited_labels: z
    .array(z.string())
    .meta({
      description:
        'Labels inherited from the parent folder, computed at read time. Read-only — edit them on the folder.\n',
    })
    .exactOptional(),
  ws_specific: z.boolean().exactOptional(),
  draft_only: z
    .boolean()
    .meta({
      description:
        'True when this row is a per-user draft with no deployed\nresource at the same path. Frontend renders a "Draft" badge.\n',
    })
    .exactOptional(),
  is_draft: z
    .boolean()
    .meta({
      description:
        'True when the authed user has a per-user draft at this path\n(over a deployed row or a synthesized draft-only row).\nFrontend appends a `*` to the displayed name.\n',
    })
    .exactOptional(),
  agent_memory: z
    .any()
    .meta({
      description:
        'For an `ai_agent` resource only, its `memory` setting: the one part\nof the value a listing returns, since it decides whether the agent\nkeeps a conversation.\n',
    })
    .exactOptional(),
  draft_path: z
    .string()
    .meta({
      description:
        'On a draft-only row, the path its editor has staged when it\ndiffers from the storage path (e.g. a never-deployed item parked at\n`u/{user}/draft_{uuid}`).\n',
    })
    .exactOptional(),
  grant_type: z
    .string()
    .meta({
      description:
        'The grant of the linked OAuth account: `client_credentials`\nconnects as the app, `authorization_code` as the user who\nconnected it.\n',
    })
    .exactOptional(),
})

export type ListableResource = z.infer<typeof ListableResourceSchema>

export const ResourceTypeSchema = z.object({
  workspace_id: z.string().exactOptional(),
  name: z.string(),
  schema: z.any().exactOptional(),
  description: z.string().exactOptional(),
  created_by: z.string().exactOptional(),
  edited_at: z.iso.datetime({ offset: true }).exactOptional(),
  format_extension: z.string().exactOptional(),
  is_fileset: z.boolean().exactOptional(),
  display_name: z
    .string()
    .meta({
      description:
        'The name the product goes by, e.g. "Google Sheets" for gsheets. Absent where nobody named the type.',
    })
    .exactOptional(),
})

export type ResourceType = z.infer<typeof ResourceTypeSchema>

export const EditResourceTypeSchema = z.object({
  schema: z.any().exactOptional(),
  description: z.string().exactOptional(),
  is_fileset: z.boolean().exactOptional(),
  format_extension: z
    .string()
    .nullable()
    .meta({
      description:
        'File extension for a type whose value is one file rather than a set of fields. Omit to leave it unchanged; send null to clear it.',
    })
    .exactOptional(),
  display_name: z
    .string()
    .nullable()
    .meta({
      description:
        'The name the product goes by. Omit to leave it unchanged; send null to clear it.',
    })
    .exactOptional(),
})

export type EditResourceType = z.infer<typeof EditResourceTypeSchema>

export const TriggerHistoryEntrySchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  trigger_kind: z.string().meta({ description: "'schedule' or a trigger type (http, kafka, ...)" }),
  path: z.string(),
  operation: z.enum(['create', 'update', 'delete', 'enable', 'disable', 'suspend']),
  source: z
    .enum(['ui', 'cli', 'api', 'worker'])
    .meta({
      description:
        'The kind of client the change came from. `worker` means the server disabled the trigger on its own after a failure.',
    }),
  username: z
    .string()
    .nullable()
    .meta({ description: 'Unset when the server acted on its own.' })
    .exactOptional(),
  created_at: z.iso.datetime({ offset: true }),
  changes: z
    .any()
    .nullable()
    .meta({
      description: '{field: {old, new}} for the fields that actually changed. Unset for a delete.',
    })
    .exactOptional(),
})

export type TriggerHistoryEntry = z.infer<typeof TriggerHistoryEntrySchema>

export const ScheduleSchema = z.object({
  path: z
    .string()
    .meta({
      description:
        'The unique Windmill path for this schedule. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`.',
    }),
  edited_by: z
    .string()
    .meta({ description: 'Username of the last person who edited this schedule' }),
  edited_at: z.iso.datetime({ offset: true }).meta({ description: 'Timestamp of the last edit' }),
  schedule: z
    .string()
    .meta({
      description:
        "Cron expression with 6 fields (seconds, minutes, hours, day of month, month, day of week). Example '0 0 12 * * *' for daily at noon",
    }),
  timezone: z
    .string()
    .meta({
      description:
        "IANA timezone for the schedule (e.g., 'UTC', 'Europe/Paris', 'America/New_York')",
    }),
  enabled: z
    .boolean()
    .meta({ description: 'Whether the schedule is currently active and will trigger jobs' }),
  script_path: z
    .string()
    .meta({ description: 'Path to the script or flow to execute when triggered' }),
  is_flow: z
    .boolean()
    .meta({ description: 'True if script_path points to a flow, false if it points to a script' }),
  args: ScriptArgsSchema.nullable().exactOptional(),
  extra_perms: z
    .record(z.string(), z.boolean())
    .meta({ description: 'Additional permissions for this schedule' }),
  email: z
    .string()
    .meta({ description: 'Email of the user who owns this schedule, used for permissioned_as' }),
  permissioned_as: z
    .string()
    .meta({
      description: "The user or group this schedule runs as (e.g., 'u/admin' or 'g/mygroup')",
    }),
  error: z
    .string()
    .nullable()
    .meta({ description: 'Last error message if the schedule failed to trigger' })
    .exactOptional(),
  on_failure: z
    .string()
    .nullable()
    .meta({ description: 'Path to a script or flow to run when the scheduled job fails' })
    .exactOptional(),
  on_failure_times: z
    .number()
    .nullable()
    .meta({
      description:
        'Number of consecutive failures before the on_failure handler is triggered (default 1)',
    })
    .exactOptional(),
  on_failure_exact: z
    .boolean()
    .nullable()
    .meta({
      description:
        'If true, trigger on_failure handler only on exactly N failures, not on every failure after N',
    })
    .exactOptional(),
  on_failure_extra_args: ScriptArgsSchema.nullable().exactOptional(),
  on_recovery: z
    .string()
    .nullable()
    .meta({
      description: 'Path to a script or flow to run when the schedule recovers after failures',
    })
    .exactOptional(),
  on_recovery_times: z
    .number()
    .nullable()
    .meta({
      description:
        'Number of consecutive successes before the on_recovery handler is triggered (default 1)',
    })
    .exactOptional(),
  on_recovery_extra_args: ScriptArgsSchema.nullable().exactOptional(),
  on_success: z
    .string()
    .nullable()
    .meta({ description: 'Path to a script or flow to run after each successful execution' })
    .exactOptional(),
  on_success_extra_args: ScriptArgsSchema.nullable().exactOptional(),
  ws_error_handler_muted: z
    .boolean()
    .meta({
      description:
        "If true, the workspace-level error handler will not be triggered for this schedule's failures",
    })
    .exactOptional(),
  retry: RetrySchema.nullable().exactOptional(),
  summary: z
    .string()
    .nullable()
    .meta({ description: 'Short summary describing the purpose of this schedule' })
    .exactOptional(),
  description: z
    .string()
    .nullable()
    .meta({ description: 'Detailed description of what this schedule does' })
    .exactOptional(),
  no_flow_overlap: z
    .boolean()
    .meta({
      description:
        "If true, skip this schedule's execution if the previous run is still in progress (prevents concurrent runs)",
    })
    .exactOptional(),
  tag: z
    .string()
    .nullable()
    .meta({ description: 'Worker tag to route jobs to specific worker groups' })
    .exactOptional(),
  paused_until: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'ISO 8601 datetime until which the schedule is paused. Schedule resumes automatically after this time',
    })
    .exactOptional(),
  cron_version: z
    .string()
    .nullable()
    .meta({
      description: "Cron parser version. Use 'v2' for extended syntax with additional features",
    })
    .exactOptional(),
  dynamic_skip: z
    .string()
    .nullable()
    .meta({
      description:
        'Path to a script that validates scheduled datetimes. Receives scheduled_for datetime and returns boolean to skip (true) or run (false)',
    })
    .exactOptional(),
  labels: z.array(z.string()).default([]).exactOptional(),
  draft_only: z
    .boolean()
    .meta({
      description:
        'True when this row is a per-user draft with no deployed\nschedule at the same path. Frontend renders a "Draft" badge.\n',
    })
    .exactOptional(),
  is_draft: z
    .boolean()
    .meta({
      description:
        'True when the authed user has a per-user draft at this path\n(over a deployed row or a synthesized draft-only row).\nFrontend appends a `*` to the displayed name.\n',
    })
    .exactOptional(),
  inherited_labels: z
    .array(z.string())
    .meta({
      description:
        'Labels inherited from the parent folder, computed at read time. Read-only — edit them on the folder.\n',
    })
    .exactOptional(),
})

export type Schedule = z.infer<typeof ScheduleSchema>

export const ScheduleWJobsSchema = z.intersection(
  ScheduleSchema,
  z.object({
    jobs: z
      .array(z.object({ id: z.string(), success: z.boolean(), duration_ms: z.number() }))
      .exactOptional(),
    late_run_streak: z
      .int()
      .meta({
        description:
          'runs in a row, up to the latest, that started or finished after the next occurrence was due, so that occurrence was missed',
      })
      .exactOptional(),
    missed_occurrences: z
      .int()
      .meta({
        description:
          'occurrences missed by the latest streak of late runs, kept after it ends; a lower bound once a single late run misses 1000',
      })
      .exactOptional(),
    last_missed_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'latest missed occurrence, kept after the schedule runs on time again; past 1000 misses in one late run, when the miss was detected, at most one period later',
      })
      .exactOptional(),
  }),
)

export type ScheduleWJobs = z.infer<typeof ScheduleWJobsSchema>

export const ErrorHandlerSchema = z.enum(['custom', 'slack', 'teams', 'email', 'instance_alerts'])

export type ErrorHandler = z.infer<typeof ErrorHandlerSchema>

export const NewScheduleSchema = z.object({
  path: z
    .string()
    .meta({
      description:
        'The unique Windmill path for this schedule. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`.',
    }),
  schedule: z
    .string()
    .meta({
      description:
        "Cron expression with 6 fields (seconds, minutes, hours, day of month, month, day of week). Example '0 0 12 * * *' for daily at noon",
    }),
  timezone: z
    .string()
    .meta({
      description:
        "IANA timezone for the schedule (e.g., 'UTC', 'Europe/Paris', 'America/New_York')",
    }),
  script_path: z
    .string()
    .meta({ description: 'Path to the script or flow to execute when triggered' }),
  is_flow: z
    .boolean()
    .meta({ description: 'True if script_path points to a flow, false if it points to a script' }),
  args: ScriptArgsSchema.nullable(),
  enabled: z
    .boolean()
    .meta({ description: 'Whether the schedule is currently active and will trigger jobs' })
    .exactOptional(),
  on_failure: z
    .string()
    .nullable()
    .meta({ description: 'Path to a script or flow to run when the scheduled job fails' })
    .exactOptional(),
  on_failure_times: z
    .number()
    .nullable()
    .meta({
      description:
        'Number of consecutive failures before the on_failure handler is triggered (default 1)',
    })
    .exactOptional(),
  on_failure_exact: z
    .boolean()
    .nullable()
    .meta({
      description:
        'If true, trigger on_failure handler only on exactly N failures, not on every failure after N',
    })
    .exactOptional(),
  on_failure_extra_args: ScriptArgsSchema.nullable().exactOptional(),
  on_recovery: z
    .string()
    .nullable()
    .meta({
      description: 'Path to a script or flow to run when the schedule recovers after failures',
    })
    .exactOptional(),
  on_recovery_times: z
    .number()
    .nullable()
    .meta({
      description:
        'Number of consecutive successes before the on_recovery handler is triggered (default 1)',
    })
    .exactOptional(),
  on_recovery_extra_args: ScriptArgsSchema.nullable().exactOptional(),
  on_success: z
    .string()
    .nullable()
    .meta({ description: 'Path to a script or flow to run after each successful execution' })
    .exactOptional(),
  on_success_extra_args: ScriptArgsSchema.nullable().exactOptional(),
  ws_error_handler_muted: z
    .boolean()
    .meta({
      description:
        "If true, the workspace-level error handler will not be triggered for this schedule's failures",
    })
    .exactOptional(),
  retry: RetrySchema.nullable().exactOptional(),
  no_flow_overlap: z
    .boolean()
    .meta({
      description:
        "If true, skip this schedule's execution if the previous run is still in progress (prevents concurrent runs)",
    })
    .exactOptional(),
  summary: z
    .string()
    .nullable()
    .meta({ description: 'Short summary describing the purpose of this schedule' })
    .exactOptional(),
  description: z
    .string()
    .nullable()
    .meta({ description: 'Detailed description of what this schedule does' })
    .exactOptional(),
  tag: z
    .string()
    .nullable()
    .meta({ description: 'Worker tag to route jobs to specific worker groups' })
    .exactOptional(),
  paused_until: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'ISO 8601 datetime until which the schedule is paused. Schedule resumes automatically after this time',
    })
    .exactOptional(),
  cron_version: z
    .string()
    .nullable()
    .meta({
      description: "Cron parser version. Use 'v2' for extended syntax with additional features",
    })
    .exactOptional(),
  dynamic_skip: z
    .string()
    .nullable()
    .meta({
      description:
        'Path to a script that validates scheduled datetimes. Receives scheduled_for datetime and returns boolean to skip (true) or run (false)',
    })
    .exactOptional(),
  permissioned_as: z
    .string()
    .meta({
      description:
        'The user or group this schedule runs as. Used during deployment to preserve the original schedule owner.',
    })
    .exactOptional(),
  preserve_permissioned_as: z
    .boolean()
    .meta({
      description:
        "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
    })
    .exactOptional(),
  labels: z.array(z.string()).exactOptional(),
})

export type NewSchedule = z.infer<typeof NewScheduleSchema>

export const EditScheduleSchema = z.object({
  schedule: z
    .string()
    .meta({
      description:
        "Cron expression with 6 fields (seconds, minutes, hours, day of month, month, day of week). Example '0 0 12 * * *' for daily at noon",
    }),
  timezone: z
    .string()
    .meta({
      description:
        "IANA timezone for the schedule (e.g., 'UTC', 'Europe/Paris', 'America/New_York')",
    }),
  args: ScriptArgsSchema.nullable(),
  on_failure: z
    .string()
    .nullable()
    .meta({ description: 'Path to a script or flow to run when the scheduled job fails' })
    .exactOptional(),
  on_failure_times: z
    .number()
    .nullable()
    .meta({
      description:
        'Number of consecutive failures before the on_failure handler is triggered (default 1)',
    })
    .exactOptional(),
  on_failure_exact: z
    .boolean()
    .nullable()
    .meta({
      description:
        'If true, trigger on_failure handler only on exactly N failures, not on every failure after N',
    })
    .exactOptional(),
  on_failure_extra_args: ScriptArgsSchema.nullable().exactOptional(),
  on_recovery: z
    .string()
    .nullable()
    .meta({
      description: 'Path to a script or flow to run when the schedule recovers after failures',
    })
    .exactOptional(),
  on_recovery_times: z
    .number()
    .nullable()
    .meta({
      description:
        'Number of consecutive successes before the on_recovery handler is triggered (default 1)',
    })
    .exactOptional(),
  on_recovery_extra_args: ScriptArgsSchema.nullable().exactOptional(),
  on_success: z
    .string()
    .nullable()
    .meta({ description: 'Path to a script or flow to run after each successful execution' })
    .exactOptional(),
  on_success_extra_args: ScriptArgsSchema.nullable().exactOptional(),
  ws_error_handler_muted: z
    .boolean()
    .meta({
      description:
        "If true, the workspace-level error handler will not be triggered for this schedule's failures",
    })
    .exactOptional(),
  retry: RetrySchema.nullable().exactOptional(),
  no_flow_overlap: z
    .boolean()
    .meta({
      description:
        "If true, skip this schedule's execution if the previous run is still in progress (prevents concurrent runs)",
    })
    .exactOptional(),
  summary: z
    .string()
    .nullable()
    .meta({ description: 'Short summary describing the purpose of this schedule' })
    .exactOptional(),
  description: z
    .string()
    .nullable()
    .meta({ description: 'Detailed description of what this schedule does' })
    .exactOptional(),
  tag: z
    .string()
    .nullable()
    .meta({ description: 'Worker tag to route jobs to specific worker groups' })
    .exactOptional(),
  paused_until: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'ISO 8601 datetime until which the schedule is paused. Schedule resumes automatically after this time',
    })
    .exactOptional(),
  cron_version: z
    .string()
    .nullable()
    .meta({
      description: "Cron parser version. Use 'v2' for extended syntax with additional features",
    })
    .exactOptional(),
  dynamic_skip: z
    .string()
    .nullable()
    .meta({
      description:
        'Path to a script that validates scheduled datetimes. Receives scheduled_for datetime and returns boolean to skip (true) or run (false)',
    })
    .exactOptional(),
  permissioned_as: z
    .string()
    .nullable()
    .meta({
      description:
        "The user or group this schedule runs as (e.g., 'u/admin' or 'g/mygroup'). Only admins and wm_deployers can set this via preserve_permissioned_as.",
    })
    .exactOptional(),
  preserve_permissioned_as: z
    .boolean()
    .nullable()
    .meta({
      description:
        "If true and user is admin/wm_deployers, preserve the provided permissioned_as instead of using the deploying user's identity",
    })
    .exactOptional(),
  labels: z.array(z.string()).exactOptional(),
})

export type EditSchedule = z.infer<typeof EditScheduleSchema>

export const TriggerModeSchema = z
  .enum(['enabled', 'disabled', 'suspended'])
  .meta({ description: 'job trigger mode' })

export type TriggerMode = z.infer<typeof TriggerModeSchema>

export const TriggerExtraPropertySchema = z.object({
  path: z
    .string()
    .meta({
      description:
        'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
    }),
  script_path: z
    .string()
    .meta({ description: 'Path to the script or flow to execute when triggered' }),
  permissioned_as: z
    .string()
    .meta({ description: 'The user or group this trigger runs as (permissioned_as)' }),
  extra_perms: z
    .record(z.string(), z.boolean())
    .meta({ description: 'Additional permissions for this trigger' }),
  workspace_id: z.string().meta({ description: 'The workspace this trigger belongs to' }),
  edited_by: z
    .string()
    .meta({ description: 'Username of the last person who edited this trigger' }),
  edited_at: z.iso.datetime({ offset: true }).meta({ description: 'Timestamp of the last edit' }),
  is_flow: z
    .boolean()
    .meta({ description: 'True if script_path points to a flow, false if it points to a script' }),
  mode: TriggerModeSchema.meta({ description: 'Trigger mode (enabled/disabled)' }),
  labels: z.array(z.string()).default([]).exactOptional(),
  draft_only: z
    .boolean()
    .meta({
      description:
        'True when this row is a per-user draft with no deployed\ntrigger at the same path. Set by list endpoints when\n`include_draft_only=true` synthesizes the row from the\ndraft. Frontend renders a "Draft" badge.\n',
    })
    .exactOptional(),
  is_draft: z
    .boolean()
    .meta({
      description:
        'True when the authed user has a per-user draft at this path\n(over a deployed row or a synthesized draft-only row).\nFrontend appends a `*` to the displayed name.\n',
    })
    .exactOptional(),
})

export type TriggerExtraProperty = z.infer<typeof TriggerExtraPropertySchema>

export const AuthenticationMethodSchema = z.enum([
  'none',
  'windmill',
  'api_key',
  'basic_http',
  'custom_script',
  'signature',
])

export type AuthenticationMethod = z.infer<typeof AuthenticationMethodSchema>

export const RunnableKindSchema = z.enum(['script', 'flow'])

export type RunnableKind = z.infer<typeof RunnableKindSchema>

export const OpenapiSpecFormatSchema = z.enum(['yaml', 'json'])

export type OpenapiSpecFormat = z.infer<typeof OpenapiSpecFormatSchema>

export const OpenapiHttpRouteFiltersSchema = z.object({
  folder_regex: z.string(),
  path_regex: z.string(),
  route_path_regex: z.string(),
})

export type OpenapiHttpRouteFilters = z.infer<typeof OpenapiHttpRouteFiltersSchema>

export const WebhookFiltersSchema = z.object({
  user_or_folder_regex: z.enum(['*', 'u', 'f']),
  user_or_folder_regex_value: z.string(),
  path: z.string(),
  runnable_kind: RunnableKindSchema,
})

export type WebhookFilters = z.infer<typeof WebhookFiltersSchema>

export const OpenapiV3InfoSchema = z.object({
  title: z.string(),
  version: z.string(),
  description: z.string().exactOptional(),
  terms_of_service: z.string().exactOptional(),
  contact: z
    .object({
      name: z.string().exactOptional(),
      url: z.string().exactOptional(),
      email: z.string().exactOptional(),
    })
    .exactOptional(),
  license: z
    .object({
      name: z.string(),
      identifier: z.string().exactOptional(),
      url: z.string().exactOptional(),
    })
    .exactOptional(),
})

export type OpenapiV3Info = z.infer<typeof OpenapiV3InfoSchema>

export const GenerateOpenapiSpecSchema = z.object({
  info: OpenapiV3InfoSchema.exactOptional(),
  url: z.string().exactOptional(),
  openapi_spec_format: OpenapiSpecFormatSchema.exactOptional(),
  http_route_filters: z.array(OpenapiHttpRouteFiltersSchema).exactOptional(),
  webhook_filters: z.array(WebhookFiltersSchema).exactOptional(),
})

export type GenerateOpenapiSpec = z.infer<typeof GenerateOpenapiSpecSchema>

export const HttpMethodSchema = z.enum(['get', 'post', 'put', 'delete', 'patch'])

export type HttpMethod = z.infer<typeof HttpMethodSchema>

export const HttpRequestTypeSchema = z.enum(['sync', 'async', 'sync_sse'])

export type HttpRequestType = z.infer<typeof HttpRequestTypeSchema>

export const HttpTriggerSchema = TriggerExtraPropertySchema

export type HttpTrigger = z.infer<typeof HttpTriggerSchema>

export const NewHttpTriggerSchema = z.object({
  path: z
    .string()
    .meta({
      description:
        'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
    }),
  script_path: z
    .string()
    .meta({ description: 'Path to the script or flow to execute when triggered' }),
  route_path: z
    .string()
    .meta({
      description:
        "The URL route path that will trigger this endpoint (e.g., 'api/myendpoint'). Must NOT start with a /.",
    }),
  workspaced_route: z
    .boolean()
    .meta({ description: 'If true, the route includes the workspace ID in the path' })
    .exactOptional(),
  summary: z
    .string()
    .nullable()
    .meta({ description: 'Short summary describing the purpose of this trigger' })
    .exactOptional(),
  description: z
    .string()
    .nullable()
    .meta({ description: 'Detailed description of what this trigger does' })
    .exactOptional(),
  static_asset_config: z
    .object({
      s3: z.string().meta({ description: 'S3 bucket path for static assets' }),
      storage: z.string().meta({ description: 'Storage path for static assets' }).exactOptional(),
      filename: z.string().meta({ description: 'Filename for the static asset' }).exactOptional(),
    })
    .nullable()
    .meta({
      description: 'Configuration for serving static assets (s3 bucket, storage path, filename)',
    })
    .exactOptional(),
  is_flow: z
    .boolean()
    .meta({ description: 'True if script_path points to a flow, false if it points to a script' }),
  http_method: HttpMethodSchema.meta({
    description: 'HTTP method (get, post, put, delete, patch) that triggers this endpoint',
  }),
  authentication_resource_path: z
    .string()
    .nullable()
    .meta({
      description:
        'Path to the resource containing authentication configuration (for api_key, basic_http, custom_script, signature methods)',
    })
    .exactOptional(),
  is_async: z
    .boolean()
    .meta({ description: 'Deprecated, use request_type instead' })
    .exactOptional(),
  request_type: HttpRequestTypeSchema.meta({
    description:
      "How the request is handled - 'sync' waits for result, 'async' returns job ID immediately, 'sync_sse' streams results via Server-Sent Events",
  }).exactOptional(),
  authentication_method: AuthenticationMethodSchema.meta({
    description:
      "How requests are authenticated - 'none' (public), 'windmill' (Windmill token), 'api_key', 'basic_http', 'custom_script', 'signature'",
  }),
  is_static_website: z
    .boolean()
    .meta({
      description: 'If true, serves static files from S3/storage instead of running a script',
    }),
  wrap_body: z
    .boolean()
    .meta({ description: "If true, wraps the request body in a 'body' parameter" })
    .exactOptional(),
  mode: TriggerModeSchema.exactOptional(),
  raw_string: z
    .boolean()
    .meta({
      description: 'If true, passes the request body as a raw string instead of parsing as JSON',
    })
    .exactOptional(),
  allowed_origins: z
    .array(z.string().max(256))
    .max(100)
    .nullable()
    .meta({
      description:
        "Origins allowed to call this route cross-origin, matched against the request's Origin header (ignoring case) and echoed back on a match. When set, the list governs both the preflight and the response, overriding any Access-Control-Allow-Origin the runnable returns via wm_headers. Use ['*'] to opt out of any restriction, including the http_route_default_allowed_origins instance setting. An empty list is not a configuration and resolves exactly as null does. When null, the instance setting applies, or Access-Control-Allow-Origin: * if it is unset. Ignored on a static website, which has no authentication of its own and so hands out public files: restricting which browsers may read them protects nothing while breaking cross-origin webfonts and fetches. A single-file static asset is not exempt, since it can carry an authentication_method.",
    })
    .exactOptional(),
  error_handler_path: z
    .string()
    .meta({
      description:
        'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
    })
    .exactOptional(),
  error_handler_args: ScriptArgsSchema.meta({
    description: 'Arguments to pass to the error handler',
  }).exactOptional(),
  retry: RetrySchema.meta({
    description: 'Retry configuration for failed executions',
  }).exactOptional(),
  permissioned_as: z
    .string()
    .meta({
      description:
        'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
    })
    .exactOptional(),
  preserve_permissioned_as: z
    .boolean()
    .meta({
      description:
        "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
    })
    .exactOptional(),
  labels: z.array(z.string()).exactOptional(),
})

export type NewHttpTrigger = z.infer<typeof NewHttpTriggerSchema>

export const EditHttpTriggerSchema = z
  .looseObject({
    path: z
      .string()
      .meta({
        description:
          'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
      }),
    script_path: z
      .string()
      .meta({ description: 'Path to the script or flow to execute when triggered' }),
    route_path: z
      .string()
      .meta({
        description:
          "The URL route path that will trigger this endpoint (e.g., 'api/myendpoint'). Must NOT start with a /.",
      })
      .exactOptional(),
    summary: z
      .string()
      .nullable()
      .meta({ description: 'Short summary describing the purpose of this trigger' })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({ description: 'Detailed description of what this trigger does' })
      .exactOptional(),
    workspaced_route: z
      .boolean()
      .meta({ description: 'If true, the route includes the workspace ID in the path' })
      .exactOptional(),
    static_asset_config: z
      .object({
        s3: z.string().meta({ description: 'S3 bucket path for static assets' }),
        storage: z.string().meta({ description: 'Storage path for static assets' }).exactOptional(),
        filename: z.string().meta({ description: 'Filename for the static asset' }).exactOptional(),
      })
      .nullable()
      .meta({
        description: 'Configuration for serving static assets (s3 bucket, storage path, filename)',
      })
      .exactOptional(),
    authentication_resource_path: z
      .string()
      .nullable()
      .meta({
        description:
          'Path to the resource containing authentication configuration (for api_key, basic_http, custom_script, signature methods)',
      })
      .exactOptional(),
    is_flow: z
      .boolean()
      .meta({
        description: 'True if script_path points to a flow, false if it points to a script',
      }),
    http_method: HttpMethodSchema.meta({
      description: 'HTTP method (get, post, put, delete, patch) that triggers this endpoint',
    }),
    is_async: z
      .boolean()
      .meta({ description: 'Deprecated, use request_type instead' })
      .exactOptional(),
    request_type: HttpRequestTypeSchema.meta({
      description:
        "How the request is handled - 'sync' waits for result, 'async' returns job ID immediately, 'sync_sse' streams results via Server-Sent Events",
    }).exactOptional(),
    authentication_method: AuthenticationMethodSchema.meta({
      description:
        "How requests are authenticated - 'none' (public), 'windmill' (Windmill token), 'api_key', 'basic_http', 'custom_script', 'signature'",
    }),
    is_static_website: z
      .boolean()
      .meta({
        description: 'If true, serves static files from S3/storage instead of running a script',
      }),
    wrap_body: z
      .boolean()
      .meta({ description: "If true, wraps the request body in a 'body' parameter" })
      .exactOptional(),
    raw_string: z
      .boolean()
      .meta({
        description: 'If true, passes the request body as a raw string instead of parsing as JSON',
      })
      .exactOptional(),
    allowed_origins: z
      .array(z.string().max(256))
      .max(100)
      .nullable()
      .meta({
        description:
          "Origins allowed to call this route cross-origin, matched against the request's Origin header (ignoring case) and echoed back on a match. When set, the list governs both the preflight and the response, overriding any Access-Control-Allow-Origin the runnable returns via wm_headers. Use ['*'] to opt out of any restriction, including the http_route_default_allowed_origins instance setting. An empty list is not a configuration and resolves exactly as null does. When null, the instance setting applies, or Access-Control-Allow-Origin: * if it is unset. Ignored on a static website, which has no authentication of its own and so hands out public files: restricting which browsers may read them protects nothing while breaking cross-origin webfonts and fetches. A single-file static asset is not exempt, since it can carry an authentication_method.",
      })
      .exactOptional(),
    error_handler_path: z
      .string()
      .meta({
        description:
          'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
      })
      .exactOptional(),
    error_handler_args: ScriptArgsSchema.meta({
      description: 'Arguments to pass to the error handler',
    }).exactOptional(),
    retry: RetrySchema.meta({
      description: 'Retry configuration for failed executions',
    }).exactOptional(),
    permissioned_as: z
      .string()
      .meta({
        description:
          'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
      })
      .exactOptional(),
    preserve_permissioned_as: z
      .boolean()
      .meta({
        description:
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
      })
      .exactOptional(),
    labels: z.array(z.string()).exactOptional(),
  })
  .refine((val) => ['kind'].every((key) => key in val))

export type EditHttpTrigger = z.infer<typeof EditHttpTriggerSchema>

export const TriggersCountSchema = z.object({
  primary_schedule: z.object({ schedule: z.string().exactOptional() }).exactOptional(),
  schedule_count: z.number().exactOptional(),
  http_routes_count: z.number().exactOptional(),
  webhook_count: z.number().exactOptional(),
  email_count: z.number().exactOptional(),
  default_email_count: z.number().exactOptional(),
  websocket_count: z.number().exactOptional(),
  postgres_count: z.number().exactOptional(),
  kafka_count: z.number().exactOptional(),
  nats_count: z.number().exactOptional(),
  mqtt_count: z.number().exactOptional(),
  amqp_count: z.number().exactOptional(),
  gcp_count: z.number().exactOptional(),
  azure_count: z.number().exactOptional(),
  sqs_count: z.number().exactOptional(),
  nextcloud_count: z.number().exactOptional(),
  google_count: z.number().exactOptional(),
  github_count: z.number().exactOptional(),
})

export type TriggersCount = z.infer<typeof TriggersCountSchema>

export const WebsocketHeartbeatSchema = z.object({
  interval_secs: z
    .int()
    .min(1)
    .meta({ description: 'Interval in seconds between heartbeat messages' }),
  message: z
    .string()
    .meta({
      description:
        'Message to send as heartbeat. Use {{state}} as a placeholder for a value extracted from incoming messages (see state_field).',
    }),
  state_field: z
    .string()
    .meta({
      description:
        'Optional. Top-level JSON field to extract from incoming messages. The extracted value replaces {{state}} in the heartbeat message.',
    })
    .exactOptional(),
})

export type WebsocketHeartbeat = z.infer<typeof WebsocketHeartbeatSchema>

type TriggerFilterType =
  | { key: string; value: { [key: string]: unknown } }
  | { path: string; value: { [key: string]: unknown } }
  | { any_of: TriggerFilterType[] }
  | { all_of: TriggerFilterType[] }
  | { none_of: TriggerFilterType[] }

export const TriggerFilterSchema: z.ZodType<TriggerFilterType> = z
  .xor([
    z.object({ key: z.string(), value: z.any() }),
    z.object({
      path: z
        .string()
        .meta({
          description: 'Dotted path into nested objects, e.g. `a.b.c`. Does not traverse arrays.',
        }),
      value: z.any(),
    }),
    z.object({ any_of: z.array(z.lazy(() => TriggerFilterSchema)) }),
    z.object({ all_of: z.array(z.lazy(() => TriggerFilterSchema)) }),
    z.object({ none_of: z.array(z.lazy(() => TriggerFilterSchema)) }),
  ])
  .meta({
    description:
      'Either a leaf filter, matching a field of the message (parsed as JSON) against a value by equality (or superset, when the value is an object or array) — addressed by `key` for a top-level field or `path` for a dotted path into nested objects — or a group nesting sub-filters under a boolean operator (`none_of` matches when none of its sub-filters do).\n',
  })

export type TriggerFilter = z.infer<typeof TriggerFilterSchema>

export const WebsocketTriggerInitialMessageSchema = z.union([
  z.object({ raw_message: z.string() }),
  z.object({
    runnable_result: z.object({ path: z.string(), args: ScriptArgsSchema, is_flow: z.boolean() }),
  }),
])

export type WebsocketTriggerInitialMessage = z.infer<typeof WebsocketTriggerInitialMessageSchema>

export const WebsocketTriggerSchema = TriggerExtraPropertySchema

export type WebsocketTrigger = z.infer<typeof WebsocketTriggerSchema>

export const NewWebsocketTriggerSchema = z.object({
  path: z
    .string()
    .meta({
      description:
        'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
    }),
  script_path: z
    .string()
    .meta({ description: 'Path to the script or flow to execute when a message is received' }),
  is_flow: z
    .boolean()
    .meta({ description: 'True if script_path points to a flow, false if it points to a script' }),
  url: z
    .string()
    .meta({
      description:
        'The WebSocket URL to connect to (can be a static URL or computed by a runnable)',
    }),
  mode: TriggerModeSchema.exactOptional(),
  filters: z
    .array(TriggerFilterSchema)
    .meta({
      description:
        'Filters to match incoming messages (only matching messages trigger the script). Each entry is either a leaf `{key, value}` (top-level field) or `{path, value}` (dotted path into nested objects), or a group `{any_of: [...]}` / `{all_of: [...]}` / `{none_of: [...]}` nesting more entries. Entries at the top level are combined with `filter_logic`.',
    }),
  filter_logic: z
    .enum(['and', 'or'])
    .default('and')
    .meta({
      description:
        "Logic to apply when evaluating the top-level filters. 'and' requires all of them to match, 'or' requires any of them to match. Nested `any_of`/`all_of`/`none_of` groups carry their own logic.",
    })
    .exactOptional(),
  run_on_filter_error: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Whether a message the filters cannot read (not UTF-8, or not JSON) still runs the target, as if the trigger had no filters. A preprocessor then finds the reason in `event.filter_error`. When false, such a message is skipped.',
    })
    .exactOptional(),
  initial_messages: z
    .array(WebsocketTriggerInitialMessageSchema)
    .nullable()
    .meta({
      description:
        'Messages to send immediately after connecting (can be raw strings or computed by runnables)',
    })
    .exactOptional(),
  url_runnable_args: ScriptArgsSchema.nullable()
    .meta({ description: 'Arguments to pass to the script/flow that computes the WebSocket URL' })
    .exactOptional(),
  can_return_message: z
    .boolean()
    .meta({
      description: 'If true, the script can return a message to send back through the WebSocket',
    }),
  can_return_error_result: z
    .boolean()
    .meta({ description: 'If true, error results are sent back through the WebSocket' }),
  heartbeat: WebsocketHeartbeatSchema.nullable()
    .meta({ description: 'Optional periodic heartbeat message configuration' })
    .exactOptional(),
  error_handler_path: z
    .string()
    .meta({
      description:
        'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
    })
    .exactOptional(),
  error_handler_args: ScriptArgsSchema.meta({
    description: 'Arguments to pass to the error handler',
  }).exactOptional(),
  retry: RetrySchema.meta({
    description: 'Retry configuration for failed executions',
  }).exactOptional(),
  permissioned_as: z
    .string()
    .meta({
      description:
        'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
    })
    .exactOptional(),
  preserve_permissioned_as: z
    .boolean()
    .meta({
      description:
        "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
    })
    .exactOptional(),
  labels: z.array(z.string()).exactOptional(),
})

export type NewWebsocketTrigger = z.infer<typeof NewWebsocketTriggerSchema>

export const EditWebsocketTriggerSchema = z.object({
  url: z
    .string()
    .meta({
      description:
        'The WebSocket URL to connect to (can be a static URL or computed by a runnable)',
    }),
  path: z
    .string()
    .meta({
      description:
        'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
    }),
  script_path: z
    .string()
    .meta({ description: 'Path to the script or flow to execute when a message is received' }),
  is_flow: z
    .boolean()
    .meta({ description: 'True if script_path points to a flow, false if it points to a script' }),
  filters: z
    .array(TriggerFilterSchema)
    .meta({
      description:
        'Filters to match incoming messages (only matching messages trigger the script). Each entry is either a leaf `{key, value}` (top-level field) or `{path, value}` (dotted path into nested objects), or a group `{any_of: [...]}` / `{all_of: [...]}` / `{none_of: [...]}` nesting more entries. Entries at the top level are combined with `filter_logic`.',
    }),
  filter_logic: z
    .enum(['and', 'or'])
    .default('and')
    .meta({
      description:
        "Logic to apply when evaluating the top-level filters. 'and' requires all of them to match, 'or' requires any of them to match. Nested `any_of`/`all_of`/`none_of` groups carry their own logic.",
    })
    .exactOptional(),
  run_on_filter_error: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Whether a message the filters cannot read (not UTF-8, or not JSON) still runs the target, as if the trigger had no filters. A preprocessor then finds the reason in `event.filter_error`. When false, such a message is skipped.',
    })
    .exactOptional(),
  initial_messages: z
    .array(WebsocketTriggerInitialMessageSchema)
    .nullable()
    .meta({
      description:
        'Messages to send immediately after connecting (can be raw strings or computed by runnables)',
    })
    .exactOptional(),
  url_runnable_args: ScriptArgsSchema.nullable()
    .meta({ description: 'Arguments to pass to the script/flow that computes the WebSocket URL' })
    .exactOptional(),
  can_return_message: z
    .boolean()
    .meta({
      description: 'If true, the script can return a message to send back through the WebSocket',
    }),
  can_return_error_result: z
    .boolean()
    .meta({ description: 'If true, error results are sent back through the WebSocket' }),
  heartbeat: WebsocketHeartbeatSchema.nullable()
    .meta({ description: 'Optional periodic heartbeat message configuration' })
    .exactOptional(),
  error_handler_path: z
    .string()
    .meta({
      description:
        'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
    })
    .exactOptional(),
  error_handler_args: ScriptArgsSchema.meta({
    description: 'Arguments to pass to the error handler',
  }).exactOptional(),
  retry: RetrySchema.meta({
    description: 'Retry configuration for failed executions',
  }).exactOptional(),
  permissioned_as: z
    .string()
    .meta({
      description:
        'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
    })
    .exactOptional(),
  preserve_permissioned_as: z
    .boolean()
    .meta({
      description:
        "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
    })
    .exactOptional(),
  labels: z.array(z.string()).exactOptional(),
})

export type EditWebsocketTrigger = z.infer<typeof EditWebsocketTriggerSchema>

export const MqttQoSSchema = z.enum(['qos0', 'qos1', 'qos2'])

export type MqttQoS = z.infer<typeof MqttQoSSchema>

export const MqttV3ConfigSchema = z.object({ clean_session: z.boolean().exactOptional() })

export type MqttV3Config = z.infer<typeof MqttV3ConfigSchema>

export const MqttV5ConfigSchema = z.object({
  clean_start: z.boolean().exactOptional(),
  topic_alias_maximum: z.number().exactOptional(),
  session_expiry_interval: z.number().exactOptional(),
})

export type MqttV5Config = z.infer<typeof MqttV5ConfigSchema>

export const MqttSubscribeTopicSchema = z.object({ qos: MqttQoSSchema, topic: z.string() })

export type MqttSubscribeTopic = z.infer<typeof MqttSubscribeTopicSchema>

export const MqttClientVersionSchema = z.enum(['v3', 'v5'])

export type MqttClientVersion = z.infer<typeof MqttClientVersionSchema>

export const MqttTriggerSchema = TriggerExtraPropertySchema

export type MqttTrigger = z.infer<typeof MqttTriggerSchema>

export const NewMqttTriggerSchema = z.object({
  mqtt_resource_path: z
    .string()
    .meta({ description: 'Path to the MQTT resource containing broker connection configuration' }),
  subscribe_topics: z
    .array(MqttSubscribeTopicSchema)
    .meta({
      description: 'Array of MQTT topics to subscribe to, each with topic name and QoS level',
    }),
  client_id: z
    .string()
    .nullable()
    .meta({ description: 'MQTT client ID for this connection' })
    .exactOptional(),
  v3_config: MqttV3ConfigSchema.nullable()
    .meta({ description: 'MQTT v3 specific configuration (clean_session)' })
    .exactOptional(),
  v5_config: MqttV5ConfigSchema.nullable()
    .meta({
      description:
        'MQTT v5 specific configuration (clean_start, topic_alias_maximum, session_expiry_interval)',
    })
    .exactOptional(),
  client_version: MqttClientVersionSchema.nullable()
    .meta({ description: "MQTT protocol version ('v3' or 'v5')" })
    .exactOptional(),
  path: z
    .string()
    .meta({
      description:
        'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
    }),
  script_path: z
    .string()
    .meta({ description: 'Path to the script or flow to execute when a message is received' }),
  is_flow: z
    .boolean()
    .meta({ description: 'True if script_path points to a flow, false if it points to a script' }),
  mode: TriggerModeSchema.exactOptional(),
  error_handler_path: z
    .string()
    .meta({
      description:
        'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
    })
    .exactOptional(),
  error_handler_args: ScriptArgsSchema.meta({
    description: 'Arguments to pass to the error handler',
  }).exactOptional(),
  retry: RetrySchema.meta({
    description: 'Retry configuration for failed executions',
  }).exactOptional(),
  permissioned_as: z
    .string()
    .meta({
      description:
        'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
    })
    .exactOptional(),
  preserve_permissioned_as: z
    .boolean()
    .meta({
      description:
        "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
    })
    .exactOptional(),
  labels: z.array(z.string()).exactOptional(),
})

export type NewMqttTrigger = z.infer<typeof NewMqttTriggerSchema>

export const EditMqttTriggerSchema = z
  .looseObject({
    mqtt_resource_path: z
      .string()
      .meta({
        description: 'Path to the MQTT resource containing broker connection configuration',
      }),
    subscribe_topics: z
      .array(MqttSubscribeTopicSchema)
      .meta({
        description: 'Array of MQTT topics to subscribe to, each with topic name and QoS level',
      }),
    client_id: z
      .string()
      .nullable()
      .meta({ description: 'MQTT client ID for this connection' })
      .exactOptional(),
    v3_config: MqttV3ConfigSchema.nullable()
      .meta({ description: 'MQTT v3 specific configuration (clean_session)' })
      .exactOptional(),
    v5_config: MqttV5ConfigSchema.nullable()
      .meta({
        description:
          'MQTT v5 specific configuration (clean_start, topic_alias_maximum, session_expiry_interval)',
      })
      .exactOptional(),
    client_version: MqttClientVersionSchema.nullable()
      .meta({ description: "MQTT protocol version ('v3' or 'v5')" })
      .exactOptional(),
    path: z
      .string()
      .meta({
        description:
          'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
      }),
    script_path: z
      .string()
      .meta({ description: 'Path to the script or flow to execute when a message is received' }),
    is_flow: z
      .boolean()
      .meta({
        description: 'True if script_path points to a flow, false if it points to a script',
      }),
    mode: TriggerModeSchema.exactOptional(),
    error_handler_path: z
      .string()
      .meta({
        description:
          'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
      })
      .exactOptional(),
    error_handler_args: ScriptArgsSchema.meta({
      description: 'Arguments to pass to the error handler',
    }).exactOptional(),
    retry: RetrySchema.meta({
      description: 'Retry configuration for failed executions',
    }).exactOptional(),
    permissioned_as: z
      .string()
      .meta({
        description:
          'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
      })
      .exactOptional(),
    preserve_permissioned_as: z
      .boolean()
      .meta({
        description:
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
      })
      .exactOptional(),
    labels: z.array(z.string()).exactOptional(),
  })
  .refine((val) => ['enabled'].every((key) => key in val))

export type EditMqttTrigger = z.infer<typeof EditMqttTriggerSchema>

export const AmqpExchangeSchema = z.object({
  exchange_name: z
    .string()
    .meta({ description: 'Name of the exchange to bind the consumed queue to' }),
  routing_keys: z
    .array(z.string())
    .meta({ description: 'Routing keys used to bind the queue to the exchange' })
    .exactOptional(),
})

export type AmqpExchange = z.infer<typeof AmqpExchangeSchema>

export const AmqpOptionsSchema = z.object({
  declare_queue: z
    .boolean()
    .meta({
      description:
        'Declare the queue (durable) before consuming; when false the queue is declared passively and must already exist',
    })
    .exactOptional(),
  prefetch_count: z
    .int32()
    .min(1)
    .max(65535)
    .meta({
      description:
        'Maximum number of unacknowledged messages the broker delivers at once (1-65535)',
    })
    .exactOptional(),
})

export type AmqpOptions = z.infer<typeof AmqpOptionsSchema>

export const AmqpTriggerSchema = TriggerExtraPropertySchema

export type AmqpTrigger = z.infer<typeof AmqpTriggerSchema>

export const NewAmqpTriggerSchema = z.object({
  amqp_resource_path: z
    .string()
    .meta({ description: 'Path to the AMQP resource containing broker connection configuration' }),
  queue_name: z.string().meta({ description: 'Name of the queue to consume messages from' }),
  exchange: AmqpExchangeSchema.nullable()
    .meta({ description: 'Optional exchange binding for the consumed queue' })
    .exactOptional(),
  options: AmqpOptionsSchema.nullable()
    .meta({ description: 'Optional consumer options (queue declaration, prefetch)' })
    .exactOptional(),
  path: z
    .string()
    .meta({
      description:
        'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`.',
    }),
  script_path: z
    .string()
    .meta({ description: 'Path to the script or flow to execute when a message is received' }),
  is_flow: z
    .boolean()
    .meta({ description: 'True if script_path points to a flow, false if it points to a script' }),
  mode: TriggerModeSchema.exactOptional(),
  error_handler_path: z
    .string()
    .meta({
      description:
        'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
    })
    .exactOptional(),
  error_handler_args: ScriptArgsSchema.meta({
    description: 'Arguments to pass to the error handler',
  }).exactOptional(),
  retry: RetrySchema.meta({
    description: 'Retry configuration for failed executions',
  }).exactOptional(),
  permissioned_as: z
    .string()
    .meta({
      description:
        'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
    })
    .exactOptional(),
  preserve_permissioned_as: z
    .boolean()
    .meta({
      description:
        "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
    })
    .exactOptional(),
  labels: z.array(z.string()).exactOptional(),
})

export type NewAmqpTrigger = z.infer<typeof NewAmqpTriggerSchema>

export const EditAmqpTriggerSchema = z.object({
  amqp_resource_path: z
    .string()
    .meta({ description: 'Path to the AMQP resource containing broker connection configuration' }),
  queue_name: z.string().meta({ description: 'Name of the queue to consume messages from' }),
  exchange: AmqpExchangeSchema.nullable()
    .meta({ description: 'Optional exchange binding for the consumed queue' })
    .exactOptional(),
  options: AmqpOptionsSchema.nullable()
    .meta({ description: 'Optional consumer options (queue declaration, prefetch)' })
    .exactOptional(),
  path: z
    .string()
    .meta({
      description:
        'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`.',
    }),
  script_path: z
    .string()
    .meta({ description: 'Path to the script or flow to execute when a message is received' }),
  is_flow: z
    .boolean()
    .meta({ description: 'True if script_path points to a flow, false if it points to a script' }),
  mode: TriggerModeSchema.exactOptional(),
  error_handler_path: z
    .string()
    .meta({
      description:
        'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
    })
    .exactOptional(),
  error_handler_args: ScriptArgsSchema.meta({
    description: 'Arguments to pass to the error handler',
  }).exactOptional(),
  retry: RetrySchema.meta({
    description: 'Retry configuration for failed executions',
  }).exactOptional(),
  permissioned_as: z
    .string()
    .meta({
      description:
        'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
    })
    .exactOptional(),
  preserve_permissioned_as: z
    .boolean()
    .meta({
      description:
        "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
    })
    .exactOptional(),
  labels: z.array(z.string()).exactOptional(),
})

export type EditAmqpTrigger = z.infer<typeof EditAmqpTriggerSchema>

export const DeliveryTypeSchema = z
  .enum(['push', 'pull'])
  .meta({
    description:
      "Delivery mode for messages. 'push' for HTTP push delivery where messages are sent to a webhook endpoint, 'pull' for polling where the trigger actively fetches messages.",
  })

export type DeliveryType = z.infer<typeof DeliveryTypeSchema>

export const PushConfigSchema = z
  .looseObject({
    audience: z
      .string()
      .meta({ description: 'The audience claim for OIDC tokens used in push authentication.' })
      .exactOptional(),
    authenticate: z
      .boolean()
      .meta({ description: 'If true, push messages will include OIDC authentication tokens.' }),
  })
  .refine((val) => ['base_endpoint'].every((key) => key in val))
  .meta({ description: 'Configuration for push delivery mode.' })

export type PushConfig = z.infer<typeof PushConfigSchema>

export const SubscriptionModeSchema = z
  .enum(['existing', 'create_update'])
  .meta({
    description:
      "The mode of subscription. 'existing' means using an existing GCP subscription, while 'create_update' involves creating or updating a new subscription.",
  })

export type SubscriptionMode = z.infer<typeof SubscriptionModeSchema>

export const GcpTriggerSchema = TriggerExtraPropertySchema.meta({
  description:
    'A Google Cloud Pub/Sub trigger that executes a script or flow when messages are received.',
})

export type GcpTrigger = z.infer<typeof GcpTriggerSchema>

export const GcpTriggerDataSchema = z
  .object({
    gcp_resource_path: z
      .string()
      .meta({
        description:
          "Path to the GCP resource containing service account credentials for authentication. Omit to authenticate with the instance's application default credentials, which only workspace admins may select.",
      })
      .exactOptional(),
    project_id: z
      .string()
      .meta({
        description:
          'GCP project the client operates in. Defaults to the project of the credentials. Topics and subscriptions given as fully qualified names are reached whatever it is.',
      })
      .exactOptional(),
    subscription_mode: SubscriptionModeSchema,
    topic_id: z
      .string()
      .meta({
        description:
          'Google Cloud Pub/Sub topic ID to subscribe to. Accepts a bare ID or a fully qualified name (projects/<project>/topics/<id>).',
      }),
    subscription_id: z
      .string()
      .meta({
        description:
          'Google Cloud Pub/Sub subscription ID. Accepts a bare ID or a fully qualified name (projects/<project>/subscriptions/<id>).',
      })
      .exactOptional(),
    base_endpoint: z
      .string()
      .meta({ description: 'Base URL for push delivery endpoint.' })
      .exactOptional(),
    delivery_type: DeliveryTypeSchema.exactOptional(),
    delivery_config: PushConfigSchema.nullable().exactOptional(),
    path: z
      .string()
      .meta({
        description:
          'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
      }),
    script_path: z
      .string()
      .meta({ description: 'Path to the script or flow to execute when a message is received.' }),
    is_flow: z
      .boolean()
      .meta({
        description: 'True if script_path points to a flow, false if it points to a script.',
      }),
    mode: TriggerModeSchema.exactOptional(),
    auto_acknowledge_msg: z
      .boolean()
      .meta({ description: 'If true, automatically acknowledge messages after processing.' })
      .exactOptional(),
    ack_deadline: z
      .int32()
      .min(10)
      .max(600)
      .meta({
        description:
          "Time in seconds within which the message must be acknowledged. If not provided, defaults to the subscription's acknowledgment deadline (600 seconds).",
      })
      .exactOptional(),
    error_handler_path: z
      .string()
      .meta({ description: 'Path to a script or flow to run when the triggered job fails.' })
      .exactOptional(),
    error_handler_args: ScriptArgsSchema.meta({
      description: 'Arguments to pass to the error handler.',
    }).exactOptional(),
    retry: RetrySchema.meta({
      description: 'Retry configuration for failed executions.',
    }).exactOptional(),
    permissioned_as: z
      .string()
      .meta({
        description:
          'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
      })
      .exactOptional(),
    preserve_permissioned_as: z
      .boolean()
      .meta({
        description:
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
      })
      .exactOptional(),
    labels: z.array(z.string()).exactOptional(),
  })
  .meta({ description: 'Data for creating or updating a Google Cloud Pub/Sub trigger.' })

export type GcpTriggerData = z.infer<typeof GcpTriggerDataSchema>

export const GetAllTopicSubscriptionSchema = z.object({
  topic_id: z.string(),
  project_id: z.string().exactOptional(),
})

export type GetAllTopicSubscription = z.infer<typeof GetAllTopicSubscriptionSchema>

export const DeleteGcpSubscriptionSchema = z.object({
  subscription_id: z.string(),
  project_id: z.string().exactOptional(),
})

export type DeleteGcpSubscription = z.infer<typeof DeleteGcpSubscriptionSchema>

export const AzureModeSchema = z
  .enum(['basic_push', 'namespace_push', 'namespace_pull'])
  .meta({ description: 'Azure Event Grid trigger mode.' })

export type AzureMode = z.infer<typeof AzureModeSchema>

export const AzureArmResourceSchema = z
  .object({
    id: z.string(),
    name: z.string(),
    location: z.string().exactOptional(),
    type: z.string(),
  })
  .meta({ description: 'An ARM resource the service principal can see.' })

export type AzureArmResource = z.infer<typeof AzureArmResourceSchema>

export const AzureDeleteSubscriptionSchema = z.object({
  azure_mode: AzureModeSchema,
  scope_resource_id: z.string(),
  topic_name: z.string().nullable().exactOptional(),
  subscription_name: z.string(),
})

export type AzureDeleteSubscription = z.infer<typeof AzureDeleteSubscriptionSchema>

export const AzureTriggerSchema = TriggerExtraPropertySchema.meta({
  description: 'An Azure Event Grid trigger that executes a script or flow when events arrive.',
})

export type AzureTrigger = z.infer<typeof AzureTriggerSchema>

export const AzureTriggerDataSchema = z
  .object({
    azure_resource_path: z.string(),
    azure_mode: AzureModeSchema,
    scope_resource_id: z.string(),
    topic_name: z.string().nullable().exactOptional(),
    subscription_name: z.string(),
    base_endpoint: z
      .string()
      .meta({ description: 'Base URL for push delivery endpoints (push modes only).' })
      .exactOptional(),
    event_type_filters: z.array(z.string()).exactOptional(),
    path: z
      .string()
      .meta({
        description:
          'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
      }),
    script_path: z.string(),
    is_flow: z.boolean(),
    mode: TriggerModeSchema.exactOptional(),
    error_handler_path: z.string().exactOptional(),
    error_handler_args: ScriptArgsSchema.exactOptional(),
    retry: RetrySchema.exactOptional(),
    permissioned_as: z.string().exactOptional(),
    preserve_permissioned_as: z.boolean().exactOptional(),
    labels: z.array(z.string()).exactOptional(),
  })
  .meta({ description: 'Data for creating or updating an Azure Event Grid trigger.' })

export type AzureTriggerData = z.infer<typeof AzureTriggerDataSchema>

export const TestAzureConnectionSchema = z.object({ azure_resource_path: z.string() })

export type TestAzureConnection = z.infer<typeof TestAzureConnectionSchema>

export const AzureListTopicsSchema = z.object({ scope_resource_id: z.string() })

export type AzureListTopics = z.infer<typeof AzureListTopicsSchema>

export const AzureListSubscriptionsSchema = z.object({
  scope_resource_id: z.string(),
  topic_name: z.string(),
})

export type AzureListSubscriptions = z.infer<typeof AzureListSubscriptionsSchema>

export const AwsAuthResourceTypeSchema = z.enum(['oidc', 'credentials'])

export type AwsAuthResourceType = z.infer<typeof AwsAuthResourceTypeSchema>

export const SqsTriggerSchema = TriggerExtraPropertySchema

export type SqsTrigger = z.infer<typeof SqsTriggerSchema>

export const LoggedWizardStatusSchema = z.enum(['OK', 'SKIP', 'FAIL'])

export type LoggedWizardStatus = z.infer<typeof LoggedWizardStatusSchema>

export const CustomInstanceDbLogsSchema = z.object({
  super_admin: LoggedWizardStatusSchema.exactOptional(),
  database_credentials: LoggedWizardStatusSchema.exactOptional(),
  valid_dbname: LoggedWizardStatusSchema.exactOptional(),
  created_database: LoggedWizardStatusSchema.exactOptional(),
  db_connect: LoggedWizardStatusSchema.exactOptional(),
  grant_permissions: LoggedWizardStatusSchema.exactOptional(),
  replication_user: LoggedWizardStatusSchema.exactOptional(),
  replication_user_error: z.string().exactOptional(),
  user_connect: LoggedWizardStatusSchema.exactOptional(),
})

export type CustomInstanceDbLogs = z.infer<typeof CustomInstanceDbLogsSchema>

export const CustomInstanceDbTagSchema = z.enum(['ducklake', 'datatable'])

export type CustomInstanceDbTag = z.infer<typeof CustomInstanceDbTagSchema>

export const ExternalInstancePgSetupStepSchema = z.object({
  name: z.string(),
  status: z.enum(['ok', 'warning', 'error']),
  message: z.string(),
})

export type ExternalInstancePgSetupStep = z.infer<typeof ExternalInstancePgSetupStepSchema>

export const ExternalInstancePgSetupReportSchema = z.object({
  success: z.boolean().meta({ description: 'no step failed; warnings leave it true' }),
  finished_at: z.iso.datetime({ offset: true }),
  steps: z.array(ExternalInstancePgSetupStepSchema),
})

export type ExternalInstancePgSetupReport = z.infer<typeof ExternalInstancePgSetupReportSchema>

export const ExternalInstancePgStatusSchema = z.object({
  configured: z.boolean(),
  database_count: z.int(),
  last_setup: ExternalInstancePgSetupReportSchema.exactOptional(),
})

export type ExternalInstancePgStatus = z.infer<typeof ExternalInstancePgStatusSchema>

export const DatatableRoleClusterSchema = z
  .enum(['instance', 'external_instance'])
  .meta({
    description:
      "The Windmill-managed Postgres cluster a data table role is a login on: Windmill's own (behind `instance` data tables) or the external instance cluster (behind `external_instance` ones). Defaults to `instance`.",
  })

export type DatatableRoleCluster = z.infer<typeof DatatableRoleClusterSchema>

export const InstanceDatatableRoleSchema = z.object({
  id: z.string(),
  name: z.string(),
  enabled: z.boolean(),
  cluster: DatatableRoleClusterSchema,
  in_use: z
    .boolean()
    .meta({
      description:
        "Whether any data table, in any workspace, lets someone connect as this role. Only set in a data table's available_roles.",
    })
    .exactOptional(),
})

export type InstanceDatatableRole = z.infer<typeof InstanceDatatableRoleSchema>

export const DatatableRoleTenantsSchema = z.object({
  id: z.string(),
  name: z.string().exactOptional(),
  tenants: z.array(z.string()),
})

export type DatatableRoleTenants = z.infer<typeof DatatableRoleTenantsSchema>

export const DatatablePermissionsSchema = z.object({
  supported: z
    .boolean()
    .meta({
      description:
        "Whether this data table can be put under roles at all. Only one on a database Windmill manages can: a role is a login on that database's cluster.",
    }),
  cluster: DatatableRoleClusterSchema.exactOptional(),
  permissioned: z.boolean(),
  default_role: z
    .string()
    .meta({
      description: 'A role id, `admin`, or `$none` when the data table has no default role.',
    }),
  roles: z.array(DatatableRoleTenantsSchema),
  governing_workspace_id: z.string().exactOptional(),
  clone_of: z
    .object({ workspace_id: z.string(), datatable: z.string() })
    .meta({ description: 'for a clone, the data table whose roles it takes' })
    .exactOptional(),
  editable: z.boolean(),
  available_roles: z.array(InstanceDatatableRoleSchema),
  ungoverned_reachers: z
    .array(z.object({ workspace_id: z.string(), datatable: z.string() }))
    .exactOptional(),
})

export type DatatablePermissions = z.infer<typeof DatatablePermissionsSchema>

export const AclTargetDatabaseSchema = z.object({ kind: z.literal('database') })

export type AclTargetDatabase = z.infer<typeof AclTargetDatabaseSchema>

export const AclTargetSchemaSchema = z.object({ kind: z.literal('schema'), schema: z.string() })

export type AclTargetSchema = z.infer<typeof AclTargetSchemaSchema>

export const AclTargetTableSchema = z.object({
  kind: z.literal('table'),
  schema: z.string(),
  table: z.string(),
})

export type AclTargetTable = z.infer<typeof AclTargetTableSchema>

export const AclTargetSchema = z
  .xor([
    z.intersection(AclTargetDatabaseSchema, z.object({ kind: z.literal('database') })),
    z.intersection(AclTargetSchemaSchema, z.object({ kind: z.literal('schema') })),
    z.intersection(AclTargetTableSchema, z.object({ kind: z.literal('table') })),
  ])
  .meta({ description: 'what access is read or changed on' })

export type AclTarget = z.infer<typeof AclTargetSchema>

export const AclChangeSetOwnerSchema = z
  .object({
    type: z.literal('set_owner'),
    role: z.string().meta({ description: 'a data table role of the instance, or admin' }),
  })
  .meta({
    description:
      "hands the target to role — for a schema, with everything already in it but an extension's members, which stay with the extension",
  })

export type AclChangeSetOwner = z.infer<typeof AclChangeSetOwnerSchema>

export const AclGrantScopeSchema = z.enum([
  'target',
  'all_tables',
  'all_sequences',
  'all_functions',
  'future_tables',
  'future_sequences',
  'future_functions',
])

export type AclGrantScope = z.infer<typeof AclGrantScopeSchema>

export const AclChangeGrantSchema = z.object({
  type: z.literal('grant'),
  role: z.string().meta({ description: 'a data table role of the instance, or admin' }),
  privileges: z.array(z.string()),
  scope: AclGrantScopeSchema,
})

export type AclChangeGrant = z.infer<typeof AclChangeGrantSchema>

export const AclObjectSchema = z.object({
  name: z.string(),
  kind: z
    .string()
    .meta({
      description:
        "TABLE, SEQUENCE, FUNCTION, PROCEDURE or TYPE — what the object is. A revoke turns it into the keyword it takes, ROUTINE for both routine kinds; a type's grants are read only.",
    }),
  args: z
    .string()
    .meta({
      description:
        'identity arguments of a routine, which is what tells two of the same name apart',
    })
    .exactOptional(),
})

export type AclObject = z.infer<typeof AclObjectSchema>

export const AclChangeRevokeSchema = z.object({
  type: z.literal('revoke'),
  role: z.string().meta({ description: 'a data table role of the instance, other than admin' }),
  privileges: z.array(z.string()),
  scope: AclGrantScopeSchema,
  objects: z
    .array(AclObjectSchema)
    .meta({
      description:
        'objects inside the target the revoke covers, empty for the target itself. Only with the target scope; a revoke on all objects of a kind is refused, since it cannot say which grants it takes back.',
    })
    .exactOptional(),
})

export type AclChangeRevoke = z.infer<typeof AclChangeRevokeSchema>

export const AclChangeSchema = z
  .xor([
    z.intersection(AclChangeSetOwnerSchema, z.object({ type: z.literal('set_owner') })),
    z.intersection(AclChangeGrantSchema, z.object({ type: z.literal('grant') })),
    z.intersection(AclChangeRevokeSchema, z.object({ type: z.literal('revoke') })),
  ])
  .meta({ description: 'one change to plan or apply' })

export type AclChange = z.infer<typeof AclChangeSchema>

export const AclChangeRequestSchema = z.object({
  target: AclTargetSchema,
  change: AclChangeSchema,
  statements: z
    .array(z.string())
    .meta({
      description:
        'The statements the plan showed. Required to apply, which plans again and refuses if the result differs.',
    })
    .exactOptional(),
})

export type AclChangeRequest = z.infer<typeof AclChangeRequestSchema>

export const AclPlanSchema = z.object({
  statements: z.array(z.string()),
  warnings: z.array(z.string()),
})

export type AclPlan = z.infer<typeof AclPlanSchema>

export const AclSourceSchema = z.object({
  role: z.string(),
  privileges: z
    .array(z.string())
    .meta({
      description:
        "what role gave of the grant's privileges. A revoke is held back only by a source out of reach that gave some of what it takes back.",
    }),
  reachable: z
    .boolean()
    .meta({
      description:
        "whether the data table's connection can take back what role gave. On an object that is the owner, when the connection acts for the owner, and otherwise the connection itself; for a default privilege, a creating role the connection acts for. What a source out of reach gave is not revocable from here; privileges only other sources gave still are.",
    }),
})

export type AclSource = z.infer<typeof AclSourceSchema>

export const AclGrantSchema = z.object({
  grantee: z.string(),
  privileges: z.array(z.string()),
  object: AclObjectSchema.exactOptional(),
  future: z
    .string()
    .meta({
      description:
        "set for a default privilege, naming the kind of object it covers (TABLES, SEQUENCES, FUNCTIONS, TYPES, or SCHEMAS). On a schema, the defaults set in that schema; on the database, the ones set database-wide, which apply in every schema and which no schema's own defaults take back.",
    })
    .exactOptional(),
  sources: z
    .array(AclSourceSchema)
    .meta({
      description:
        "the roles the grant comes from, each once — who granted it, or for a default privilege the role whose future objects it covers. A revoke of some of the grant's privileges takes them back from every source that gave them.",
    }),
})

export type AclGrant = z.infer<typeof AclGrantSchema>

export const DatatableAclInfoSchema = z.object({
  owner: z.string(),
  roles: z
    .array(z.string())
    .meta({
      description: 'the roles a change may name; empty unless the caller may change anything',
    }),
  editable: z.boolean().meta({ description: 'whether the caller may plan and apply changes' }),
  clone: z
    .boolean()
    .meta({ description: 'whether this is a clone, whose grants stay as they were copied' }),
  supports_maintain: z
    .boolean()
    .meta({
      description: 'whether the server is Postgres 17+, which added the MAINTAIN table privilege',
    }),
  dbname: z.string().meta({ description: 'the database the target lives in' }),
  grants: z.array(AclGrantSchema),
  children: z.array(z.string()).meta({ description: "a database's schemas, or a schema's tables" }),
})

export type DatatableAclInfo = z.infer<typeof DatatableAclInfoSchema>

export const CustomInstanceDbSchema = z.object({
  logs: CustomInstanceDbLogsSchema,
  success: z
    .boolean()
    .meta({ description: 'Whether the operation completed successfully', examples: [true] }),
  error: z
    .string()
    .nullable()
    .meta({
      description: 'Error message if the operation failed',
      examples: ['Connection timeout'],
    })
    .exactOptional(),
  tag: CustomInstanceDbTagSchema.exactOptional(),
  used_by_workspaces: z
    .array(z.string())
    .meta({
      description:
        "Workspaces that reference this database through a ducklake catalog or a datatable database of the kind being listed — 'instance' for the instance databases endpoint, 'external_instance' for the external cluster one. Computed at request time, not persisted, and only returned to superadmins.",
    })
    .exactOptional(),
  workspace_id: z
    .string()
    .meta({
      description:
        'The workspace a member created this database for as a fork copy. Only that workspace can import into it or point a fork at it.',
    })
    .exactOptional(),
})

export type CustomInstanceDb = z.infer<typeof CustomInstanceDbSchema>

export const NewSqsTriggerSchema = z.object({
  queue_url: z
    .string()
    .meta({ description: 'The full URL of the AWS SQS queue to poll for messages' }),
  aws_auth_resource_type: AwsAuthResourceTypeSchema.meta({
    description:
      "Authentication type - 'credentials' for access key/secret, 'oidc' for OpenID Connect",
  }),
  aws_resource_path: z
    .string()
    .meta({ description: 'Path to the AWS resource containing credentials or OIDC configuration' }),
  message_attributes: z
    .array(z.string())
    .nullable()
    .meta({ description: 'Array of SQS message attribute names to include with each message' })
    .exactOptional(),
  path: z
    .string()
    .meta({
      description:
        'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
    }),
  script_path: z
    .string()
    .meta({ description: 'Path to the script or flow to execute when a message is received' }),
  is_flow: z
    .boolean()
    .meta({ description: 'True if script_path points to a flow, false if it points to a script' }),
  mode: TriggerModeSchema.exactOptional(),
  error_handler_path: z
    .string()
    .meta({
      description:
        'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
    })
    .exactOptional(),
  error_handler_args: ScriptArgsSchema.meta({
    description: 'Arguments to pass to the error handler',
  }).exactOptional(),
  retry: RetrySchema.meta({
    description: 'Retry configuration for failed executions',
  }).exactOptional(),
  permissioned_as: z
    .string()
    .meta({
      description:
        'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
    })
    .exactOptional(),
  preserve_permissioned_as: z
    .boolean()
    .meta({
      description:
        "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
    })
    .exactOptional(),
  labels: z.array(z.string()).exactOptional(),
})

export type NewSqsTrigger = z.infer<typeof NewSqsTriggerSchema>

export const EditSqsTriggerSchema = z
  .looseObject({
    queue_url: z
      .string()
      .meta({ description: 'The full URL of the AWS SQS queue to poll for messages' }),
    aws_auth_resource_type: AwsAuthResourceTypeSchema.meta({
      description:
        "Authentication type - 'credentials' for access key/secret, 'oidc' for OpenID Connect",
    }),
    aws_resource_path: z
      .string()
      .meta({
        description: 'Path to the AWS resource containing credentials or OIDC configuration',
      }),
    message_attributes: z
      .array(z.string())
      .nullable()
      .meta({ description: 'Array of SQS message attribute names to include with each message' })
      .exactOptional(),
    path: z
      .string()
      .meta({
        description:
          'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
      }),
    script_path: z
      .string()
      .meta({ description: 'Path to the script or flow to execute when a message is received' }),
    is_flow: z
      .boolean()
      .meta({
        description: 'True if script_path points to a flow, false if it points to a script',
      }),
    mode: TriggerModeSchema.exactOptional(),
    error_handler_path: z
      .string()
      .meta({
        description:
          'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
      })
      .exactOptional(),
    error_handler_args: ScriptArgsSchema.meta({
      description: 'Arguments to pass to the error handler',
    }).exactOptional(),
    retry: RetrySchema.meta({
      description: 'Retry configuration for failed executions',
    }).exactOptional(),
    permissioned_as: z
      .string()
      .meta({
        description:
          'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
      })
      .exactOptional(),
    preserve_permissioned_as: z
      .boolean()
      .meta({
        description:
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
      })
      .exactOptional(),
    labels: z.array(z.string()).exactOptional(),
  })
  .refine((val) => ['enabled'].every((key) => key in val))

export type EditSqsTrigger = z.infer<typeof EditSqsTriggerSchema>

export const SlotSchema = z.object({ name: z.string().exactOptional() })

export type Slot = z.infer<typeof SlotSchema>

export const SlotListSchema = z.object({
  slot_name: z.string().exactOptional(),
  active: z.boolean().exactOptional(),
})

export type SlotList = z.infer<typeof SlotListSchema>

export const TableToTrackSchema = z.array(
  z.object({
    table_name: z.string(),
    columns_name: z.array(z.string()).exactOptional(),
    where_clause: z.string().exactOptional(),
  }),
)

export type TableToTrack = z.infer<typeof TableToTrackSchema>

export const RelationsSchema = z.object({
  schema_name: z.string(),
  table_to_track: TableToTrackSchema,
})

export type Relations = z.infer<typeof RelationsSchema>

export const PublicationDataSchema = z.object({
  table_to_track: z.array(RelationsSchema).exactOptional(),
  transaction_to_track: z.array(z.string()),
})

export type PublicationData = z.infer<typeof PublicationDataSchema>

export const LanguageSchema = z.literal('Typescript')

export type Language = z.infer<typeof LanguageSchema>

export const TemplateScriptSchema = z.object({
  postgres_resource_path: z.string(),
  relations: z.array(RelationsSchema),
  language: LanguageSchema,
})

export type TemplateScript = z.infer<typeof TemplateScriptSchema>

export const PostgresTriggerSchema = TriggerExtraPropertySchema

export type PostgresTrigger = z.infer<typeof PostgresTriggerSchema>

export const NewPostgresTriggerSchema = z
  .looseObject({
    replication_slot_name: z
      .string()
      .meta({ description: 'Name of the PostgreSQL logical replication slot to use' })
      .exactOptional(),
    publication_name: z
      .string()
      .meta({
        description: 'Name of the PostgreSQL publication to subscribe to for change data capture',
      })
      .exactOptional(),
    path: z
      .string()
      .meta({
        description:
          'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
      }),
    script_path: z
      .string()
      .meta({
        description: 'Path to the script or flow to execute when database changes are detected',
      }),
    is_flow: z
      .boolean()
      .meta({
        description: 'True if script_path points to a flow, false if it points to a script',
      }),
    mode: TriggerModeSchema.exactOptional(),
    postgres_resource_path: z
      .string()
      .meta({ description: 'Path to the PostgreSQL resource containing connection configuration' }),
    publication: PublicationDataSchema.meta({
      description: 'Configuration for creating/managing the publication (tables, operations)',
    }).exactOptional(),
    error_handler_path: z
      .string()
      .meta({
        description:
          'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
      })
      .exactOptional(),
    error_handler_args: ScriptArgsSchema.meta({
      description: 'Arguments to pass to the error handler',
    }).exactOptional(),
    retry: RetrySchema.meta({
      description: 'Retry configuration for failed executions',
    }).exactOptional(),
    permissioned_as: z
      .string()
      .meta({
        description:
          'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
      })
      .exactOptional(),
    preserve_permissioned_as: z
      .boolean()
      .meta({
        description:
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
      })
      .exactOptional(),
    labels: z.array(z.string()).exactOptional(),
  })
  .refine((val) => ['enabled'].every((key) => key in val))

export type NewPostgresTrigger = z.infer<typeof NewPostgresTriggerSchema>

export const EditPostgresTriggerSchema = z
  .looseObject({
    replication_slot_name: z
      .string()
      .meta({ description: 'Name of the PostgreSQL logical replication slot to use' }),
    publication_name: z
      .string()
      .meta({
        description: 'Name of the PostgreSQL publication to subscribe to for change data capture',
      }),
    path: z
      .string()
      .meta({
        description:
          'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
      }),
    script_path: z
      .string()
      .meta({
        description: 'Path to the script or flow to execute when database changes are detected',
      }),
    is_flow: z
      .boolean()
      .meta({
        description: 'True if script_path points to a flow, false if it points to a script',
      }),
    mode: TriggerModeSchema.exactOptional(),
    postgres_resource_path: z
      .string()
      .meta({ description: 'Path to the PostgreSQL resource containing connection configuration' }),
    publication: PublicationDataSchema.meta({
      description: 'Configuration for creating/managing the publication (tables, operations)',
    }).exactOptional(),
    error_handler_path: z
      .string()
      .meta({
        description:
          'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
      })
      .exactOptional(),
    error_handler_args: ScriptArgsSchema.meta({
      description: 'Arguments to pass to the error handler',
    }).exactOptional(),
    retry: RetrySchema.meta({
      description: 'Retry configuration for failed executions',
    }).exactOptional(),
    permissioned_as: z
      .string()
      .meta({
        description:
          'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
      })
      .exactOptional(),
    preserve_permissioned_as: z
      .boolean()
      .meta({
        description:
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
      })
      .exactOptional(),
    labels: z.array(z.string()).exactOptional(),
  })
  .refine((val) => ['enabled'].every((key) => key in val))

export type EditPostgresTrigger = z.infer<typeof EditPostgresTriggerSchema>

export const KafkaTriggerSchema = TriggerExtraPropertySchema

export type KafkaTrigger = z.infer<typeof KafkaTriggerSchema>

export const NewKafkaTriggerSchema = z.object({
  path: z
    .string()
    .meta({
      description:
        'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
    }),
  script_path: z
    .string()
    .meta({ description: 'Path to the script or flow to execute when a message is received' }),
  is_flow: z
    .boolean()
    .meta({ description: 'True if script_path points to a flow, false if it points to a script' }),
  kafka_resource_path: z
    .string()
    .meta({ description: 'Path to the Kafka resource containing connection configuration' }),
  group_id: z.string().meta({ description: 'Kafka consumer group ID for this trigger' }),
  topics: z.array(z.string()).meta({ description: 'Array of Kafka topic names to subscribe to' }),
  filters: z
    .array(TriggerFilterSchema)
    .meta({
      description:
        'Filters to match incoming messages (only matching messages trigger the script). Each entry is either a leaf `{key, value}` (top-level field) or `{path, value}` (dotted path into nested objects), or a group `{any_of: [...]}` / `{all_of: [...]}` / `{none_of: [...]}` nesting more entries. Entries at the top level are combined with `filter_logic`.',
    }),
  filter_logic: z
    .enum(['and', 'or'])
    .default('and')
    .meta({
      description:
        "Logic to apply when evaluating the top-level filters. 'and' requires all of them to match, 'or' requires any of them to match. Nested `any_of`/`all_of`/`none_of` groups carry their own logic.",
    })
    .exactOptional(),
  run_on_filter_error: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Whether a message the filters cannot read (not UTF-8, or not JSON) still runs the target, as if the trigger had no filters. A preprocessor then finds the reason in `event.filter_error`. When false, such a message is skipped.',
    })
    .exactOptional(),
  auto_offset_reset: z
    .enum(['latest', 'earliest'])
    .default('latest')
    .meta({ description: 'Initial offset behavior when consumer group has no committed offset.' })
    .exactOptional(),
  auto_commit: z
    .boolean()
    .default(true)
    .meta({
      description:
        'When true (default), offsets are committed automatically after receiving each message. When false, you must manually commit offsets using the commit_offsets endpoint.',
    })
    .exactOptional(),
  mode: TriggerModeSchema.exactOptional(),
  error_handler_path: z
    .string()
    .meta({
      description:
        'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
    })
    .exactOptional(),
  error_handler_args: ScriptArgsSchema.meta({
    description: 'Arguments to pass to the error handler',
  }).exactOptional(),
  retry: RetrySchema.meta({
    description: 'Retry configuration for failed executions',
  }).exactOptional(),
  permissioned_as: z
    .string()
    .meta({
      description:
        'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
    })
    .exactOptional(),
  preserve_permissioned_as: z
    .boolean()
    .meta({
      description:
        "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
    })
    .exactOptional(),
  labels: z.array(z.string()).exactOptional(),
})

export type NewKafkaTrigger = z.infer<typeof NewKafkaTriggerSchema>

export const EditKafkaTriggerSchema = z.object({
  kafka_resource_path: z
    .string()
    .meta({ description: 'Path to the Kafka resource containing connection configuration' }),
  group_id: z.string().meta({ description: 'Kafka consumer group ID for this trigger' }),
  topics: z.array(z.string()).meta({ description: 'Array of Kafka topic names to subscribe to' }),
  filters: z
    .array(TriggerFilterSchema)
    .meta({
      description:
        'Filters to match incoming messages (only matching messages trigger the script). Each entry is either a leaf `{key, value}` (top-level field) or `{path, value}` (dotted path into nested objects), or a group `{any_of: [...]}` / `{all_of: [...]}` / `{none_of: [...]}` nesting more entries. Entries at the top level are combined with `filter_logic`.',
    }),
  filter_logic: z
    .enum(['and', 'or'])
    .default('and')
    .meta({
      description:
        "Logic to apply when evaluating the top-level filters. 'and' requires all of them to match, 'or' requires any of them to match. Nested `any_of`/`all_of`/`none_of` groups carry their own logic.",
    })
    .exactOptional(),
  run_on_filter_error: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Whether a message the filters cannot read (not UTF-8, or not JSON) still runs the target, as if the trigger had no filters. A preprocessor then finds the reason in `event.filter_error`. When false, such a message is skipped.',
    })
    .exactOptional(),
  auto_offset_reset: z
    .enum(['latest', 'earliest'])
    .default('latest')
    .meta({ description: 'Initial offset behavior when consumer group has no committed offset.' })
    .exactOptional(),
  auto_commit: z
    .boolean()
    .default(true)
    .meta({
      description:
        'When true (default), offsets are committed automatically after receiving each message. When false, you must manually commit offsets using the commit_offsets endpoint.',
    })
    .exactOptional(),
  path: z
    .string()
    .meta({
      description:
        'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
    }),
  script_path: z
    .string()
    .meta({ description: 'Path to the script or flow to execute when a message is received' }),
  is_flow: z
    .boolean()
    .meta({ description: 'True if script_path points to a flow, false if it points to a script' }),
  error_handler_path: z
    .string()
    .meta({
      description:
        'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
    })
    .exactOptional(),
  error_handler_args: ScriptArgsSchema.meta({
    description: 'Arguments to pass to the error handler',
  }).exactOptional(),
  retry: RetrySchema.meta({
    description: 'Retry configuration for failed executions',
  }).exactOptional(),
  permissioned_as: z
    .string()
    .meta({
      description:
        'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
    })
    .exactOptional(),
  preserve_permissioned_as: z
    .boolean()
    .meta({
      description:
        "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
    })
    .exactOptional(),
  labels: z.array(z.string()).exactOptional(),
})

export type EditKafkaTrigger = z.infer<typeof EditKafkaTriggerSchema>

export const NatsTriggerSchema = TriggerExtraPropertySchema

export type NatsTrigger = z.infer<typeof NatsTriggerSchema>

export const NewNatsTriggerSchema = z.object({
  path: z
    .string()
    .meta({
      description:
        'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
    }),
  script_path: z
    .string()
    .meta({ description: 'Path to the script or flow to execute when a message is received' }),
  is_flow: z
    .boolean()
    .meta({ description: 'True if script_path points to a flow, false if it points to a script' }),
  nats_resource_path: z
    .string()
    .meta({ description: 'Path to the NATS resource containing connection configuration' }),
  use_jetstream: z
    .boolean()
    .meta({ description: 'If true, uses NATS JetStream for durable message delivery' }),
  stream_name: z
    .string()
    .nullable()
    .meta({ description: 'JetStream stream name (required when use_jetstream is true)' })
    .exactOptional(),
  consumer_name: z
    .string()
    .nullable()
    .meta({ description: 'JetStream consumer name (required when use_jetstream is true)' })
    .exactOptional(),
  subjects: z.array(z.string()).meta({ description: 'Array of NATS subjects to subscribe to' }),
  mode: TriggerModeSchema.exactOptional(),
  error_handler_path: z
    .string()
    .meta({
      description:
        'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
    })
    .exactOptional(),
  error_handler_args: ScriptArgsSchema.meta({
    description: 'Arguments to pass to the error handler',
  }).exactOptional(),
  retry: RetrySchema.meta({
    description: 'Retry configuration for failed executions',
  }).exactOptional(),
  permissioned_as: z
    .string()
    .meta({
      description:
        'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
    })
    .exactOptional(),
  preserve_permissioned_as: z
    .boolean()
    .meta({
      description:
        "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
    })
    .exactOptional(),
  labels: z.array(z.string()).exactOptional(),
})

export type NewNatsTrigger = z.infer<typeof NewNatsTriggerSchema>

export const EditNatsTriggerSchema = z.object({
  nats_resource_path: z
    .string()
    .meta({ description: 'Path to the NATS resource containing connection configuration' }),
  use_jetstream: z
    .boolean()
    .meta({ description: 'If true, uses NATS JetStream for durable message delivery' }),
  stream_name: z
    .string()
    .nullable()
    .meta({ description: 'JetStream stream name (required when use_jetstream is true)' })
    .exactOptional(),
  consumer_name: z
    .string()
    .nullable()
    .meta({ description: 'JetStream consumer name (required when use_jetstream is true)' })
    .exactOptional(),
  subjects: z.array(z.string()).meta({ description: 'Array of NATS subjects to subscribe to' }),
  path: z
    .string()
    .meta({
      description:
        'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
    }),
  script_path: z
    .string()
    .meta({ description: 'Path to the script or flow to execute when a message is received' }),
  is_flow: z
    .boolean()
    .meta({ description: 'True if script_path points to a flow, false if it points to a script' }),
  error_handler_path: z
    .string()
    .meta({
      description:
        'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
    })
    .exactOptional(),
  error_handler_args: ScriptArgsSchema.meta({
    description: 'Arguments to pass to the error handler',
  }).exactOptional(),
  retry: RetrySchema.meta({
    description: 'Retry configuration for failed executions',
  }).exactOptional(),
  permissioned_as: z
    .string()
    .meta({
      description:
        'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
    })
    .exactOptional(),
  preserve_permissioned_as: z
    .boolean()
    .meta({
      description:
        "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
    })
    .exactOptional(),
  labels: z.array(z.string()).exactOptional(),
})

export type EditNatsTrigger = z.infer<typeof EditNatsTriggerSchema>

export const EmailTriggerSchema = TriggerExtraPropertySchema

export type EmailTrigger = z.infer<typeof EmailTriggerSchema>

export const NewEmailTriggerSchema = z.object({
  path: z.string(),
  script_path: z.string(),
  local_part: z.string(),
  workspaced_local_part: z.boolean().exactOptional(),
  is_flow: z.boolean(),
  error_handler_path: z.string().exactOptional(),
  error_handler_args: ScriptArgsSchema.exactOptional(),
  retry: RetrySchema.exactOptional(),
  mode: TriggerModeSchema.exactOptional(),
  permissioned_as: z
    .string()
    .meta({
      description:
        'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
    })
    .exactOptional(),
  preserve_permissioned_as: z
    .boolean()
    .meta({
      description:
        "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
    })
    .exactOptional(),
  labels: z.array(z.string()).exactOptional(),
})

export type NewEmailTrigger = z.infer<typeof NewEmailTriggerSchema>

export const EditEmailTriggerSchema = z.object({
  path: z.string(),
  script_path: z.string(),
  local_part: z.string().exactOptional(),
  workspaced_local_part: z.boolean().exactOptional(),
  is_flow: z.boolean(),
  error_handler_path: z.string().exactOptional(),
  error_handler_args: ScriptArgsSchema.exactOptional(),
  retry: RetrySchema.exactOptional(),
  permissioned_as: z
    .string()
    .meta({
      description:
        'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
    })
    .exactOptional(),
  preserve_permissioned_as: z
    .boolean()
    .meta({
      description:
        "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
    })
    .exactOptional(),
  labels: z.array(z.string()).exactOptional(),
})

export type EditEmailTrigger = z.infer<typeof EditEmailTriggerSchema>

export const AccessReasonSchema = z.object({
  type: z.enum(['own', 'group_path', 'user', 'group', 'folder']),
  group: z.string().exactOptional(),
  folder: z.string().exactOptional(),
  write: z.boolean().exactOptional(),
})

export type AccessReason = z.infer<typeof AccessReasonSchema>

export const PrincipalAccessSchema = z.object({
  principal: z.string(),
  is_admin: z.boolean(),
  groups: z.array(z.string()),
  folders: z.array(
    z.object({
      name: z.string(),
      write: z.boolean(),
      owner: z.boolean(),
      via: z
        .array(z.string())
        .meta({
          description:
            'the `u/<user>` or `g/<group>` grants on the folder that reach the principal',
        }),
    }),
  ),
  items: z.array(
    z.object({
      kind: z.string(),
      path: z.string(),
      write: z.boolean(),
      reasons: z.array(AccessReasonSchema),
    }),
  ),
})

export type PrincipalAccess = z.infer<typeof PrincipalAccessSchema>

export const GroupSchema = z.object({
  name: z.string(),
  summary: z.string().exactOptional(),
  members: z.array(z.string()).exactOptional(),
  extra_perms: z.record(z.string(), z.boolean()).exactOptional(),
})

export type Group = z.infer<typeof GroupSchema>

export const InstanceGroupSchema = z.object({
  name: z.string(),
  summary: z.string().exactOptional(),
  emails: z.array(z.string()).exactOptional(),
  instance_role: z.enum(['superadmin', 'devops']).nullable().exactOptional(),
  external_id: z
    .string()
    .nullable()
    .meta({
      description:
        'IdP group this group is linked to; its membership then follows the SSO groups claim',
    })
    .exactOptional(),
  scim_managed: z
    .boolean()
    .meta({ description: 'Provisioned by SCIM, which then owns external_id' })
    .exactOptional(),
})

export type InstanceGroup = z.infer<typeof InstanceGroupSchema>

export const WorkspaceInfoSchema = z
  .looseObject({
    workspace_id: z.string().exactOptional(),
    workspace_name: z.string().exactOptional(),
    role: z.string().exactOptional(),
  })
  .refine((val) => ['name'].every((key) => key in val))

export type WorkspaceInfo = z.infer<typeof WorkspaceInfoSchema>

export const InstanceGroupWithWorkspacesSchema = z.object({
  name: z.string(),
  summary: z.string().exactOptional(),
  emails: z.array(z.string()).exactOptional(),
  instance_role: z.enum(['superadmin', 'devops']).nullable().exactOptional(),
  external_id: z
    .string()
    .nullable()
    .meta({
      description:
        'IdP group this group is linked to; its membership then follows the SSO groups claim',
    })
    .exactOptional(),
  scim_managed: z
    .boolean()
    .meta({ description: 'Provisioned by SCIM, which then owns external_id' })
    .exactOptional(),
  workspaces: z.array(WorkspaceInfoSchema).exactOptional(),
})

export type InstanceGroupWithWorkspaces = z.infer<typeof InstanceGroupWithWorkspacesSchema>

export const FolderDefaultPermissionedAsSchema = z
  .array(
    z.object({
      path_glob: z
        .string()
        .meta({
          description:
            'Glob pattern evaluated against the item path *relative* to the folder root (e.g. "jobs/**" matches every item whose full path is `f/<folder>/jobs/...`). Supports `*`, `**`, `?`, `[abc]`, `{a,b}`.\n',
        }),
      permissioned_as: z
        .string()
        .meta({
          description:
            'Target identity the matched item should be permissioned as. Must be `u/<username>`, `g/<groupname>`, or an email that exists in this workspace.\n',
        }),
    }),
  )
  .meta({
    description:
      'Ordered list of rules applied at create-time when admins or `wm_deployers` members deploy items in this folder. The first rule whose `path_glob` matches the item path (relative to the folder root) wins, and its `permissioned_as` is used as the default.\n',
  })

export type FolderDefaultPermissionedAs = z.infer<typeof FolderDefaultPermissionedAsSchema>

export const FolderSchema = z.object({
  name: z.string(),
  display_name: z.string().exactOptional(),
  owners: z.array(z.string()),
  extra_perms: z.record(z.string(), z.boolean()),
  summary: z.string().exactOptional(),
  created_by: z.string().exactOptional(),
  edited_at: z.iso.datetime({ offset: true }).exactOptional(),
  default_permissioned_as: FolderDefaultPermissionedAsSchema.exactOptional(),
  labels: z
    .array(z.string())
    .meta({
      description:
        'Labels set on the folder. Items inside the folder inherit them, exposed as `inherited_labels` on scripts and flows and stamped into job labels at run time.\n',
    })
    .exactOptional(),
})

export type Folder = z.infer<typeof FolderSchema>

export const RunnableStatsSchema = z
  .object({
    workspace_id: z.string(),
    runnable_path: z
      .string()
      .meta({
        description:
          'path of the script or flow step; `<adhoc>` gathers previews and other runs without a stable path',
      }),
    worker_group: z.string(),
    job_count: z.int(),
    total_duration_ms: z.int(),
    max_memory_peak: z.int().meta({ description: 'highest peak memory of a job, in kB' }),
    sum_memory_peak: z
      .int()
      .meta({ description: 'sum of the peak memory of the jobs that have one, in kB' }),
    memory_sample_count: z
      .int()
      .meta({ description: 'number of jobs that have a peak memory reading' }),
    total_cpu_ms: z.int(),
  })
  .meta({
    description:
      "Resource usage of the jobs of one runnable on one worker group. Memory and CPU are only known for jobs run as a subprocess; memory is the peak of the job's main process.\n",
  })

export type RunnableStats = z.infer<typeof RunnableStatsSchema>

export const WorkerJobCountsSchema = z.object({ executed: z.int(), failed: z.int() })

export type WorkerJobCounts = z.infer<typeof WorkerJobCountsSchema>

export const WorkerPingSchema = z
  .looseObject({
    worker: z.string(),
    worker_instance: z.string(),
    last_ping: z.number().exactOptional(),
    started_at: z.iso.datetime({ offset: true }),
    ip: z.string(),
    jobs_executed: z.int(),
    custom_tags: z.array(z.string()).exactOptional(),
    worker_group: z.string(),
    wm_version: z.string(),
    last_job_id: z.string().exactOptional(),
    last_job_workspace_id: z.string().exactOptional(),
    occupancy_rate: z.number().exactOptional(),
    occupancy_rate_15s: z.number().exactOptional(),
    occupancy_rate_5m: z.number().exactOptional(),
    occupancy_rate_30m: z.number().exactOptional(),
    memory: z.number().exactOptional(),
    vcpus: z.number().exactOptional(),
    memory_usage: z.number().exactOptional(),
    wm_memory_usage: z.number().exactOptional(),
    job_isolation: z.string().exactOptional(),
    native_mode: z.boolean().exactOptional(),
    draining: z
      .boolean()
      .meta({
        description:
          'the worker received its shutdown signal and exits once its current job is done',
      })
      .exactOptional(),
    job_stats: z
      .object({
        total: WorkerJobCountsSchema,
        last_24h: WorkerJobCountsSchema,
        last_100: WorkerJobCountsSchema,
      })
      .meta({
        description:
          "script and flow-step jobs this worker ran and how many of them failed, over its whole life, the last 24 hours and its last 100 jobs. A flow's own outcome is not counted, since its failure is that of a step already counted on the worker that ran it. Canceled jobs count as executed, not failed.",
      })
      .exactOptional(),
  })
  .refine((val) => ['ping_at'].every((key) => key in val))

export type WorkerPing = z.infer<typeof WorkerPingSchema>

export const OperatorSettingsSchema = z
  .object({
    runs: z.boolean().meta({ description: 'Whether operators can view runs' }),
    schedules: z.boolean().meta({ description: 'Whether operators can view schedules' }),
    resources: z.boolean().meta({ description: 'Whether operators can view resources' }),
    variables: z.boolean().meta({ description: 'Whether operators can view variables' }),
    assets: z.boolean().meta({ description: 'Whether operators can view assets' }),
    audit_logs: z.boolean().meta({ description: 'Whether operators can view audit logs' }),
    triggers: z.boolean().meta({ description: 'Whether operators can view triggers' }),
    groups: z.boolean().meta({ description: 'Whether operators can view groups page' }),
    folders: z.boolean().meta({ description: 'Whether operators can view folders page' }),
    workers: z.boolean().meta({ description: 'Whether operators can view workers page' }),
    builder_flows: z
      .boolean()
      .meta({
        description:
          'Whether operators can compose flows out of existing runnables (consumes a full seat). Omitting the field leaves the stored value unchanged.',
      })
      .exactOptional(),
    builder_apps: z
      .boolean()
      .meta({
        description:
          'Whether operators can compose full-code apps out of existing runnables (consumes a full seat). Omitting the field leaves the stored value unchanged.',
      })
      .exactOptional(),
    manage_schedules: z
      .boolean()
      .meta({
        description:
          'Whether operators can create, edit and delete schedules. Granted unless withdrawn; omitting the field leaves the stored value unchanged.',
      })
      .exactOptional(),
    manage_triggers: z
      .boolean()
      .meta({
        description:
          'Whether operators can create, edit and delete triggers. Granted unless withdrawn; omitting the field leaves the stored value unchanged.',
      })
      .exactOptional(),
  })
  .nullable()

export type OperatorSettings = z.infer<typeof OperatorSettingsSchema>

export const AuthorLevelSchema = z
  .enum(['none', 'compose', 'full'])
  .meta({
    description:
      "How much of a kind of runnable a role may author. `compose` assembles already-deployed runnables with no code of one's own.",
  })

export type AuthorLevel = z.infer<typeof AuthorLevelSchema>

export const RoleVisibilitySchema = z
  .object({
    runs: z.boolean(),
    schedules: z.boolean(),
    resources: z.boolean(),
    variables: z.boolean(),
    assets: z.boolean(),
    triggers: z.boolean(),
    audit_logs: z.boolean(),
    groups: z.boolean(),
    folders: z.boolean(),
    workers: z.boolean(),
  })
  .meta({ description: 'Pages a role sees. Not enforced.' })

export type RoleVisibility = z.infer<typeof RoleVisibilitySchema>

export const RoleCapabilitiesSchema = z.object({
  code: z
    .boolean()
    .meta({
      description:
        "Author scripts and run code of one's own (previews, dependency jobs, dynamic selects, resolving jobs, data table migrations). Required by `full` flows or apps. Previews also need `run`.",
    }),
  flows: AuthorLevelSchema,
  apps: AuthorLevelSchema,
  manage_schedules: z.boolean(),
  manage_triggers: z.boolean(),
  run: z
    .boolean()
    .meta({
      description:
        'Start runs of scripts, flows and AI agents (by path, hash or version, restarts, previews, MCP run tools). Without it a role is view-only. Schedules and triggers keep their own rights; resuming a suspended step is not a run.',
    }),
  fork: z.boolean().meta({ description: 'Fork the workspace.' }),
  visibility: RoleVisibilitySchema,
})

export type RoleCapabilities = z.infer<typeof RoleCapabilitiesSchema>

export const UserWorkspaceListSchema = z.object({
  email: z.string(),
  workspaces: z.array(
    z.object({
      id: z.string(),
      name: z.string(),
      username: z.string(),
      color: z.string(),
      operator_settings: OperatorSettingsSchema.exactOptional(),
      parent_workspace_id: z.string().nullable().exactOptional(),
      is_dev_workspace: z.boolean(),
      dev_workspace_label: z
        .string()
        .nullable()
        .meta({
          description:
            "Environment label of the dev workspace, e.g. 'dev' or 'staging'; null defaults to 'dev'",
        })
        .exactOptional(),
      created_by: z.string().nullable().exactOptional(),
      disabled: z.boolean(),
      is_service_account: z
        .boolean()
        .meta({ description: 'Whether this membership is a service account.' })
        .exactOptional(),
      role: z.string().meta({ description: "The member's workspace role." }),
      capabilities: RoleCapabilitiesSchema,
    }),
  ),
})

export type UserWorkspaceList = z.infer<typeof UserWorkspaceListSchema>

export const WorkspaceWebhookEventTypeSchema = z
  .enum([
    'CreateApp',
    'DeleteApp',
    'UpdateApp',
    'CreateFlow',
    'UpdateFlow',
    'ArchiveFlow',
    'DeleteFlow',
    'CreateFolder',
    'UpdateFolder',
    'DeleteFolder',
    'DeleteResource',
    'CreateResource',
    'UpdateResource',
    'CreateResourceType',
    'DeleteResourceType',
    'UpdateResourceType',
    'CreateScript',
    'UpdateScript',
    'DeleteScript',
    'DeleteScriptPath',
    'CreateVariable',
    'UpdateVariable',
    'DeleteVariable',
    'TokenExpiringSoon',
    'TokenExpired',
  ])
  .meta({ description: 'the `type` of a workspace webhook message' })

export type WorkspaceWebhookEventType = z.infer<typeof WorkspaceWebhookEventTypeSchema>

export const CreateWorkspaceSchema = z.object({
  id: z.string(),
  name: z.string(),
  username: z.string().exactOptional(),
  color: z.string().exactOptional(),
  error_handler_fallback_to_instance_alerts: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Report failed jobs to the instance critical alert channels when no workspace error handler is set. Not available on cloud or on fork workspaces.',
    })
    .exactOptional(),
})

export type CreateWorkspace = z.infer<typeof CreateWorkspaceSchema>

export const CreateWorkspaceForkSchema = z
  .looseObject({
    id: z.string(),
    name: z.string(),
    color: z.string().exactOptional(),
    forked_datatables: z
      .array(
        z.object({
          name: z.string().meta({ description: 'Datatable name' }),
          new_dbname: z.string().meta({ description: 'New database name for the fork' }),
          fork_behavior: z
            .enum(['schema_only', 'schema_and_data'])
            .meta({
              description:
                'What the fork request copies into `new_dbname`, which it creates — with the owners and grants of a data table under roles. This server refuses an entry without it; servers predating it expect `new_dbname` created and filled beforehand.',
            })
            .exactOptional(),
        }),
      )
      .exactOptional(),
    shared_ducklakes: z
      .array(z.string())
      .meta({
        description:
          "Lake names the fork SHARES with the parent (reads and writes the parent's lake directly). Every lake not listed gets the default isolated fork namespace with read-defer to the parent.",
      })
      .exactOptional(),
    shared_storages: z
      .array(z.string())
      .meta({
        description:
          "Workspace storages the fork SHARES with the parent (`_default_` for the primary one): it reads and writes the parent's objects directly. Every storage not listed is isolated: the fork writes under its own prefix and reads through to the parent's objects.",
      })
      .exactOptional(),
    is_dev_workspace: z
      .boolean()
      .meta({
        description:
          'Create the fork as a persistent dev workspace (id not required to carry the wm-fork- prefix; at most one per parent)',
      })
      .exactOptional(),
    lock_prod_deploy: z
      .boolean()
      .meta({
        description:
          'When creating a dev workspace, lock the parent (prod) against direct deployment',
      })
      .exactOptional(),
    lock_prod_forking: z
      .boolean()
      .meta({ description: 'When creating a dev workspace, prevent forking the parent (prod)' })
      .exactOptional(),
    copy_members: z
      .boolean()
      .meta({
        description:
          "Copy the parent's members (users + group memberships) into the fork so the team can work in it",
      })
      .exactOptional(),
    dev_workspace_label: z
      .enum(['dev', 'qa', 'test', 'uat', 'staging', 'demo', 'sandbox', 'preprod'])
      .meta({
        description:
          "Environment label for the dev workspace: its badge text and the branch it deploys to. Ignored for non-dev forks. Omitted defaults to 'dev'",
      })
      .exactOptional(),
  })
  .refine((val) => ['parent_workspace_id'].every((key) => key in val))

export type CreateWorkspaceFork = z.infer<typeof CreateWorkspaceForkSchema>

export const WorkspaceSchema = z
  .looseObject({
    id: z.string(),
    name: z.string(),
    owner: z.string(),
    domain: z.string().exactOptional(),
    color: z.string().exactOptional(),
    parent_workspace_id: z.string().nullable().exactOptional(),
    deleted: z.boolean().meta({ description: 'Archived (soft-deleted) workspace' }).exactOptional(),
    is_dev_workspace: z.boolean().exactOptional(),
    dev_workspace_label: z
      .string()
      .nullable()
      .meta({
        description:
          "Environment label of the dev workspace, e.g. 'dev' or 'staging'; null defaults to 'dev'",
      })
      .exactOptional(),
  })
  .refine((val) => ['created_at'].every((key) => key in val))

export type Workspace = z.infer<typeof WorkspaceSchema>

export const DependencyMapSchema = z.object({
  workspace_id: z.string().nullable().exactOptional(),
  importer_path: z.string().nullable().exactOptional(),
  importer_kind: z.string().nullable().exactOptional(),
  imported_path: z.string().nullable().exactOptional(),
  importer_node_id: z.string().nullable().exactOptional(),
})

export type DependencyMap = z.infer<typeof DependencyMapSchema>

export const DependencyDependentSchema = z.object({
  importer_path: z.string(),
  importer_kind: z.enum(['script', 'flow', 'app']),
  importer_node_ids: z.array(z.string()).nullable().exactOptional(),
})

export type DependencyDependent = z.infer<typeof DependencyDependentSchema>

export const DependentsAmountSchema = z.object({
  imported_path: z.string(),
  count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
})

export type DependentsAmount = z.infer<typeof DependentsAmountSchema>

export const WorkspaceInviteSchema = z.object({
  workspace_id: z.string(),
  email: z.string(),
  is_admin: z.boolean(),
  operator: z.boolean(),
  role: z.string().meta({ description: 'The workspace role the invite grants.' }),
  parent_workspace_id: z.string().nullable().exactOptional(),
})

export type WorkspaceInvite = z.infer<typeof WorkspaceInviteSchema>

export const GlobalUserInfoSchema = z.object({
  email: z.string(),
  login_type: z.enum(['password', 'github', 'service_account', 'pending_oauth']),
  super_admin: z.boolean(),
  devops: z.boolean().exactOptional(),
  verified: z.boolean(),
  name: z.string().exactOptional(),
  company: z.string().exactOptional(),
  username: z.string().exactOptional(),
  operator_only: z.boolean().exactOptional(),
  is_workspace_admin: z
    .boolean()
    .meta({
      description:
        'Populated only for service accounts. True if the service account has workspace admin in its (single) workspace.',
    })
    .exactOptional(),
  first_time_user: z.boolean(),
  role_source: z.enum(['manual', 'instance_group', 'service_account']),
  disabled: z.boolean(),
  workspace_id: z.string().exactOptional(),
})

export type GlobalUserInfo = z.infer<typeof GlobalUserInfoSchema>

export const ExtraPermsSchema = z.record(z.string(), z.boolean())

export type ExtraPerms = z.infer<typeof ExtraPermsSchema>

export const FlowMetadataSchema = z.object({
  workspace_id: z.string().exactOptional(),
  path: z.string(),
  edited_by: z.string(),
  edited_at: z.iso.datetime({ offset: true }),
  archived: z.boolean(),
  extra_perms: ExtraPermsSchema,
  starred: z.boolean().exactOptional(),
  draft_only: z.boolean().exactOptional(),
  tag: z.string().exactOptional(),
  ws_error_handler_muted: z.boolean().exactOptional(),
  priority: z.int().exactOptional(),
  dedicated_worker: z.boolean().exactOptional(),
  timeout: z.number().exactOptional(),
  visible_to_runner_only: z.boolean().exactOptional(),
  on_behalf_of_email: z.string().exactOptional(),
  on_behalf_of: z
    .string()
    .meta({
      description:
        'Authorization identity the runnable runs as: u/{username}, g/{group}, or a bare email when the username is itself email-shaped. The only stored half of the identity; on_behalf_of_email is derived from it.',
    })
    .exactOptional(),
  labels: z.array(z.string()).default([]).exactOptional(),
  job_token_scopes: z
    .array(z.string())
    .nullable()
    .meta({
      description:
        'Scopes the token of every job of this runnable is restricted to (domain:action[:resource], e.g. oidc:write). Jobs it starts, flow steps and AI agent tools inherit the restriction. Unset, the job token carries the full permissions of the identity the job runs as; an empty list leaves it no API access beyond its own job.',
    })
    .exactOptional(),
  inherited_labels: z
    .array(z.string())
    .meta({
      description:
        'Labels inherited from the parent folder, computed at read time. Read-only — edit them on the folder.\n',
    })
    .exactOptional(),
})

export type FlowMetadata = z.infer<typeof FlowMetadataSchema>

export const FlowSchema = z.intersection(
  z.intersection(OpenFlowSchema, FlowMetadataSchema),
  z.object({ lock_error_logs: z.string().exactOptional(), version_id: z.number().exactOptional() }),
)

export type Flow = z.infer<typeof FlowSchema>

export const OpenFlowWPathSchema = z.intersection(
  OpenFlowSchema,
  z.object({
    path: z.string(),
    tag: z.string().exactOptional(),
    ws_error_handler_muted: z.boolean().exactOptional(),
    priority: z.int().exactOptional(),
    dedicated_worker: z.boolean().exactOptional(),
    timeout: z.number().exactOptional(),
    visible_to_runner_only: z.boolean().exactOptional(),
    on_behalf_of_email: z.string().exactOptional(),
    on_behalf_of: z
      .string()
      .meta({
        description:
          'Authorization identity to run as: u/{username}, g/{group}, or a bare email when the username is itself email-shaped. Supply this or on_behalf_of_email; when only the address is given it is resolved to the account it names, and an address naming nobody is rejected. A pair that disagrees is rejected.',
      })
      .exactOptional(),
    preserve_on_behalf_of: z
      .boolean()
      .meta({
        description:
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original on_behalf_of_email / on_behalf_of pair instead of overwriting it with the caller's own identity.",
      })
      .exactOptional(),
    labels: z.array(z.string()).exactOptional(),
    job_token_scopes: z
      .array(z.string())
      .nullable()
      .meta({
        description:
          'Scopes the token of every job of this runnable is restricted to (domain:action[:resource], e.g. oidc:write). Jobs it starts, flow steps and AI agent tools inherit the restriction. Unset, the job token carries the full permissions of the identity the job runs as; an empty list leaves it no API access beyond its own job. Omitting the field keeps the deployed value; null clears it.',
      })
      .exactOptional(),
  }),
)

export type OpenFlowWPath = z.infer<typeof OpenFlowWPathSchema>

export const EditFlowSchema = z.intersection(
  OpenFlowSchema,
  z.object({
    path: z.string().exactOptional(),
    tag: z.string().exactOptional(),
    ws_error_handler_muted: z.boolean().exactOptional(),
    priority: z.int().exactOptional(),
    dedicated_worker: z.boolean().exactOptional(),
    timeout: z.number().exactOptional(),
    visible_to_runner_only: z.boolean().exactOptional(),
    on_behalf_of_email: z.string().exactOptional(),
    on_behalf_of: z
      .string()
      .meta({
        description:
          'Authorization identity to run as: u/{username}, g/{group}, or a bare email when the username is itself email-shaped. Supply this or on_behalf_of_email; when only the address is given it is resolved to the account it names, and an address naming nobody is rejected. A pair that disagrees is rejected.',
      })
      .exactOptional(),
    preserve_on_behalf_of: z
      .boolean()
      .meta({
        description:
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original on_behalf_of_email / on_behalf_of pair instead of overwriting it with the caller's own identity.",
      })
      .exactOptional(),
    labels: z.array(z.string()).exactOptional(),
    job_token_scopes: z
      .array(z.string())
      .nullable()
      .meta({
        description:
          'Scopes the token of every job of this runnable is restricted to (domain:action[:resource], e.g. oidc:write). Jobs it starts, flow steps and AI agent tools inherit the restriction. Unset, the job token carries the full permissions of the identity the job runs as; an empty list leaves it no API access beyond its own job. Omitting the field keeps the deployed value; null clears it.',
      })
      .exactOptional(),
  }),
)

export type EditFlow = z.infer<typeof EditFlowSchema>

type RestartedFromType = {
  flow_job_id?: string
  step_id?: string
  branch_or_iteration_n?: number
  flow_version?: number
  branch_chosen?: { type?: 'default' | 'branch'; branch?: number }
  nested?: RestartedFromType
  failed_only?: boolean
  from_failed_step?: boolean
}

export const RestartedFromSchema: z.ZodType<RestartedFromType> = z.object({
  flow_job_id: z.uuid().exactOptional(),
  step_id: z.string().exactOptional(),
  branch_or_iteration_n: z
    .int()
    .meta({
      description:
        '0-based iteration index for ForLoop / branch index for BranchAll. Iterations 0..n-1 are preserved; iteration n is restarted.',
    })
    .exactOptional(),
  flow_version: z.int().exactOptional(),
  branch_chosen: z
    .object({
      type: z.enum(['default', 'branch']).exactOptional(),
      branch: z.int().exactOptional(),
    })
    .meta({
      description:
        'For BranchOne nested restart — the branch that was originally chosen, used to lock branch evaluation.',
    })
    .exactOptional(),
  nested: z
    .lazy(() => RestartedFromSchema)
    .meta({
      description:
        'When set, the worker spawns the child for `step_id` as a `RestartedFlow` against `nested.flow_job_id` instead of fresh-launching it.',
    })
    .exactOptional(),
  failed_only: z
    .boolean()
    .meta({
      description:
        'For a parallel for-loop or branch-all at `step_id`, keep the iterations (branches) that succeeded and rerun only the others.',
    })
    .exactOptional(),
  from_failed_step: z
    .boolean()
    .meta({
      description:
        'With `failed_only`, resume each failed iteration (branch) at the step where it failed rather than rerunning it from its first step.',
    })
    .exactOptional(),
})

export type RestartedFrom = z.infer<typeof RestartedFromSchema>

export const FlowPreviewSchema = z
  .looseObject({
    value: FlowValueSchema,
    path: z.string().exactOptional(),
    args: ScriptArgsSchema,
    tag: z.string().exactOptional(),
    restarted_from: RestartedFromSchema.exactOptional(),
    temp_script_refs: z
      .record(z.string(), z.string())
      .nullable()
      .meta({
        description:
          'Map of relative-import script path -> temp storage hash, propagated to each flow step so inline-script relative imports resolve from not-yet-deployed local content instead of the deployed script',
      })
      .exactOptional(),
    on_behalf_of: z
      .string()
      .nullable()
      .meta({
        description:
          'Run the preview as this identity (an email, `u/<username>` or `g/<group>`) instead of the caller. Naming anyone other than yourself requires being an admin or a member of wm_deployers.',
      })
      .exactOptional(),
  })
  .refine((val) => ['content'].every((key) => key in val))

export type FlowPreview = z.infer<typeof FlowPreviewSchema>

export const PolicySchema = z.object({
  triggerables: z.record(z.string(), z.object({})).exactOptional(),
  triggerables_v2: z.record(z.string(), z.object({})).exactOptional(),
  s3_inputs: z.array(z.object({})).exactOptional(),
  allowed_s3_keys: z
    .array(z.object({ s3_path: z.string().exactOptional(), resource: z.string().exactOptional() }))
    .exactOptional(),
  execution_mode: z
    .enum(['viewer', 'publisher', 'guest', 'anonymous'])
    .meta({
      description:
        "Who may open the app, and who its runnables execute as. Optional, and what omitting it means depends on the operation: creating an app defaults it to `publisher` (runs on behalf of the app's publisher and requires an authenticated viewer), while updating one keeps the mode the app is already deployed under. Neither `anonymous`, which makes the app publicly executable, nor `guest`, which opens it to anyone the identity provider authenticates, is ever assumed. Widening an app to `guest` is gated by the `RestrictGuestAppDeployment` protection rule",
    })
    .exactOptional(),
  on_behalf_of: z
    .string()
    .meta({
      description:
        "The user or group the app runs as in anonymous or publisher mode (e.g. 'u/admin' or 'g/mygroup'). The authority for the app's identity.",
    })
    .exactOptional(),
  on_behalf_of_email: z
    .string()
    .meta({
      description:
        'Address of `on_behalf_of`, written through from it on every save and returned as stored. Optional; when absent it is derived from `on_behalf_of`. Sending it is optional too; it must name the same account as `on_behalf_of`, and a pair that disagrees is rejected.',
    })
    .exactOptional(),
  sandbox: z
    .boolean()
    .meta({
      description:
        "Publisher opt-in to app sandbox isolation (alpha). When true the app is isolated from each viewer's Windmill session. When false/absent the app runs same-origin with the session of viewers who are members of the app's workspace; anonymous viewers and everyone else always get the isolated render.\n",
    })
    .exactOptional(),
  frontend_sdk_scopes: z
    .array(z.string())
    .meta({
      description:
        "Raw apps: author-declared scopes for the frontend SDK token. Takes effect only when `sandbox` is also true — an unsandboxed bundle runs with the viewer's own session, so no token is advertised or minted for it and this list stays inert. On a sandboxed app a non-empty list lets viewers mint (after consenting) a short-lived token carrying their own identity restricted to these scopes, handed to the app bundle so `windmill-client` calls run as the viewer. Must be a subset of the server's curated allowlist (jobs:run, jobs:read, users:read, resources:read, variables:read, flow_conversations:read, flow_conversations:write). Every such token can call whoami without consent, whether `users:read` is declared or not.\n",
    })
    .exactOptional(),
})

export type Policy = z.infer<typeof PolicySchema>

export const ListableAppSchema = z.object({
  id: z.int(),
  workspace_id: z.string(),
  path: z.string(),
  summary: z.string(),
  version: z.int(),
  extra_perms: z.record(z.string(), z.boolean()),
  starred: z.boolean().exactOptional(),
  edited_at: z.iso.datetime({ offset: true }),
  execution_mode: z.enum(['viewer', 'publisher', 'guest', 'anonymous']),
  raw_app: z.boolean().exactOptional(),
  labels: z.array(z.string()).default([]).exactOptional(),
  is_draft: z
    .boolean()
    .meta({
      description:
        'True when the authed user has a draft for this app — either no\ndeployed row exists at this path (draft-only) or the user has\nsaved a per-user draft on top of the deployed row.\n',
    })
    .exactOptional(),
  draft_only: z
    .boolean()
    .meta({
      description: 'No deployed counterpart exists at this path — the draft is the whole item.',
    })
    .exactOptional(),
  draft_path: z
    .string()
    .meta({
      description:
        "User-typed path the editor has staged but not yet deployed.\nSourced from the draft JSON's `draft_path` field (the editor\nonly writes it when the typed path differs from the deployed\none). Lets the home list render the meaningful name instead of\nthe autogenerated `u/{user}/draft_{uuid}` URL path. Omitted\nwhen unchanged.\n",
    })
    .exactOptional(),
  draft_users: z
    .array(z.object({ username: z.string().nullable().exactOptional() }))
    .meta({
      description:
        "Workspace users (including the authed user, and the legacy\nNULL-email row if any) who have a per-user draft at this\npath. Drives the home page's user-avatar circles inside the\nDraft badge. Omitted when no drafts exist.\n",
    })
    .exactOptional(),
  inherited_labels: z
    .array(z.string())
    .meta({
      description:
        'Labels inherited from the parent folder, computed at read time. Read-only — edit them on the folder.\n',
    })
    .exactOptional(),
})

export type ListableApp = z.infer<typeof ListableAppSchema>

export const ScopeDefinitionSchema = z.object({
  value: z.string(),
  label: z.string(),
  description: z.string().nullable().exactOptional(),
  requires_resource_path: z.boolean(),
})

export type ScopeDefinition = z.infer<typeof ScopeDefinitionSchema>

export const TokenAdminRelianceSchema = z.object({
  workspace_id: z.string(),
  username: z.string().meta({ description: "the caller's username in the workspace" }),
  folders: z
    .array(z.string())
    .meta({
      description:
        'folders within the scopes the caller cannot read, or write to when `folders_write` (first 50)',
    }),
  folders_total: z.int(),
  folders_write: z
    .boolean()
    .meta({
      description:
        'the folders are ones the caller cannot write to (the token can change items),\nrather than ones they cannot read\n',
    }),
  other_users_items: z
    .int()
    .meta({ description: "items under other users' paths not shared with the caller" }),
  assets: z
    .array(
      z.object({
        runnable_kind: z.string(),
        runnable_path: z.string(),
        kind: z.string(),
        path: z.string(),
      }),
    )
    .meta({ description: 'resources the runnables named by the scopes reference' }),
  admin_only: z.array(z.string()).meta({ description: 'admin-only actions the scopes allow' }),
})

export type TokenAdminReliance = z.infer<typeof TokenAdminRelianceSchema>

export const TokenWorkspaceAccessSchema = z.object({
  workspace_id: z.string(),
  usable: z
    .boolean()
    .meta({ description: 'whether the token is accepted in this workspace at all' }),
  is_admin: z.boolean().exactOptional(),
  is_operator: z.boolean().exactOptional(),
  groups: z.array(z.string()).exactOptional(),
  folders: z
    .array(z.object({ name: z.string(), write: z.boolean(), owner: z.boolean() }))
    .exactOptional(),
})

export type TokenWorkspaceAccess = z.infer<typeof TokenWorkspaceAccessSchema>

export const TokenRouteCheckSchema = z.object({
  method: z.string(),
  path: z.string(),
  allowed: z.boolean(),
  reason: z
    .string()
    .meta({ description: 'why the route layer refuses the token, when it does' })
    .exactOptional(),
})

export type TokenRouteCheck = z.infer<typeof TokenRouteCheckSchema>

export const TokenIntrospectionSchema = z.object({
  kind: z.enum(['session', 'api_token', 'jwt', 'external', 'superadmin_secret']),
  email: z.string(),
  username: z.string(),
  label: z.string().exactOptional(),
  token_prefix: z.string().exactOptional(),
  created_at: z.iso.datetime({ offset: true }).exactOptional(),
  expiration: z.iso.datetime({ offset: true }).exactOptional(),
  workspace_id: z
    .string()
    .meta({ description: 'the one workspace the token is bound to; absent when it is not bound' })
    .exactOptional(),
  workspace_ids: z
    .array(z.string())
    .meta({ description: 'the workspaces a signed token is bound to, when it names several' })
    .exactOptional(),
  scopes: z
    .array(z.string())
    .meta({ description: 'absent when the token is unrestricted' })
    .exactOptional(),
  read_only: z.boolean(),
  admin_withheld: z
    .boolean()
    .meta({
      description:
        "the token does not carry its owner's workspace admin rights; the rights it does hold\nin a workspace are in `workspace`\n",
    }),
  super_admin: z
    .boolean()
    .meta({
      description:
        'whether the token reaches superadmin routes: its owner is a superadmin, and it is\nneither a job token nor one that withholds those rights\n',
    }),
  allowed_ips: z.array(z.string()).exactOptional(),
  job_id: z.uuid().exactOptional(),
  workspace: TokenWorkspaceAccessSchema.exactOptional(),
  route: TokenRouteCheckSchema.exactOptional(),
})

export type TokenIntrospection = z.infer<typeof TokenIntrospectionSchema>

export const ScopeDomainSchema = z.object({
  name: z.string(),
  description: z.string().nullable().exactOptional(),
  scopes: z.array(ScopeDefinitionSchema),
})

export type ScopeDomain = z.infer<typeof ScopeDomainSchema>

export const ListableRawAppSchema = z.object({
  workspace_id: z.string(),
  path: z.string(),
  summary: z.string(),
  extra_perms: z.record(z.string(), z.boolean()),
  starred: z.boolean().exactOptional(),
  version: z.number(),
  edited_at: z.iso.datetime({ offset: true }),
  labels: z.array(z.string()).default([]).exactOptional(),
  inherited_labels: z
    .array(z.string())
    .meta({
      description:
        'Labels inherited from the parent folder, computed at read time. Read-only — edit them on the folder.\n',
    })
    .exactOptional(),
})

export type ListableRawApp = z.infer<typeof ListableRawAppSchema>

export const AppWithLastVersionSchema = z.object({
  id: z.int(),
  workspace_id: z.string(),
  path: z.string(),
  summary: z.string(),
  versions: z.array(z.int()),
  created_by: z.string(),
  created_at: z.iso.datetime({ offset: true }),
  value: z.any(),
  policy: PolicySchema,
  execution_mode: z.enum(['viewer', 'publisher', 'anonymous']),
  extra_perms: z.record(z.string(), z.boolean()),
  custom_path: z.string().exactOptional(),
  raw_app: z.boolean(),
  bundle_secret: z.string().exactOptional(),
  labels: z.array(z.string()).default([]).exactOptional(),
})

export type AppWithLastVersion = z.infer<typeof AppWithLastVersionSchema>

export const AppDeployedSchema = z
  .object({
    path: z
      .string()
      .meta({
        description: 'Where the app now lives, which differs from the request path on a rename.',
      }),
    version: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
  })
  .meta({
    description:
      'What a deploy of an existing app answers with. `version` is the one this call wrote, which is what an editor pins as the fork base of the draft it starts next: reading the head back afterwards cannot tell it from a deploy that landed beside it. A metadata-only update writes none and reports the head it kept.',
  })

export type AppDeployed = z.infer<typeof AppDeployedSchema>

export const AppHistorySchema = z.object({
  version: z.int(),
  deployment_msg: z.string().exactOptional(),
  created_at: z.iso.datetime({ offset: true }).exactOptional(),
  created_by: z.string().exactOptional(),
})

export type AppHistory = z.infer<typeof AppHistorySchema>

export const EmbedTokenResponseSchema = z.object({
  token: z
    .string()
    .nullable()
    .meta({
      description:
        'Scoped token for the app. For sandboxed low-code apps this is the embed token handed to the opaque iframe. For a raw app it is the viewer-scoped frontend SDK token, returned only when the app is sandboxed, its policy declares frontend_sdk_scopes, and the request carries sdk_consent=true. Absent for anonymous viewers and whenever no token is needed.\n',
    })
    .exactOptional(),
  expiration: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ description: 'Expiration of the embed token.' })
    .exactOptional(),
  raw_app: z
    .boolean()
    .meta({
      description:
        'Raw apps render single-iframe and skip the opaque-viewer indirection and the embed token entirely. A sandboxed one may still carry a token here: the viewer-scoped frontend SDK token, which is a different credential from the low-code embed token.\n',
    }),
  sandbox: z
    .boolean()
    .meta({
      description:
        "Whether the viewer must render the app isolated, because the publisher opted in or because the viewer is not a member of the app's workspace. When false the viewer runs the app same-origin with its full session.",
    }),
  app_path: z
    .string()
    .nullable()
    .meta({
      description:
        "The resolved app path; the embedder uses it to scope the app's backing localStorage per app.",
    })
    .exactOptional(),
  workspace_id: z
    .string()
    .nullable()
    .meta({
      description:
        "The resolved workspace; pairs with app_path so apps at the same path in different workspaces don't share a localStorage store.",
    })
    .exactOptional(),
  sdk_scopes: z
    .array(z.string())
    .nullable()
    .meta({
      description:
        'Sandboxed raw apps: scopes the app policy declares for the frontend SDK token. Null when the app is unsandboxed, however the policy reads. The viewer renders these in the permission prompt; token stays absent until the endpoint is re-called with sdk_consent=true.\n',
    })
    .exactOptional(),
  viewer_email: z
    .string()
    .nullable()
    .meta({
      description:
        'The caller\'s own email, returned alongside sdk_scopes so the viewer can key its stored "do not ask again" per person.\n',
    })
    .exactOptional(),
})

export type EmbedTokenResponse = z.infer<typeof EmbedTokenResponseSchema>

export const FlowVersionSchema = z.object({
  id: z.int(),
  created_at: z.iso.datetime({ offset: true }),
  deployment_msg: z.string().exactOptional(),
  created_by: z.string().exactOptional(),
})

export type FlowVersion = z.infer<typeof FlowVersionSchema>

export const SlackTokenSchema = z.object({
  access_token: z.string(),
  team: z.object({ id: z.string(), name: z.string() }).exactOptional(),
})

export type SlackToken = z.infer<typeof SlackTokenSchema>

export const TokenResponseSchema = z.object({
  access_token: z.string(),
  expires_in: z.int().exactOptional(),
  refresh_token: z.string().exactOptional(),
  scope: z.array(z.string()).exactOptional(),
  grant_type: z.string().exactOptional(),
  resource_fields: z
    .record(z.string(), z.any())
    .meta({
      description:
        "Resource fields the provider's `connect_fields` picked on connect (Salesforce's instance_url, Docusign's account_id and base_uri, QuickBooks' realmId), for the connect dialog to prefill.\n",
    })
    .exactOptional(),
})

export type TokenResponse = z.infer<typeof TokenResponseSchema>

export const HubScriptKindSchema = z.enum(['script', 'failure', 'trigger', 'approval'])

export type HubScriptKind = z.infer<typeof HubScriptKindSchema>

export const PolarsClientKwargsSchema = z.object({ region_name: z.string() })

export type PolarsClientKwargs = z.infer<typeof PolarsClientKwargsSchema>

export const DbtWarehousesSchema = z
  .record(z.string(), z.object({ resource_path: z.string(), target: z.string().exactOptional() }))
  .meta({
    description:
      'Warehouses a dbt project may run against, by name. `main` is the one a project gets when its descriptor names none. Each entry points at a resource; it never holds credentials.',
  })

export type DbtWarehouses = z.infer<typeof DbtWarehousesSchema>

export const DbtWarehouseConnectionSchema = z.object({
  value: z.any().meta({ description: 'the resolved resource, rendered into profiles.yml' }),
  target: z.string().exactOptional(),
  resource_type: z
    .string()
    .meta({
      description:
        'decides whether the value is translated into a profiles.yml target or already is one',
    })
    .exactOptional(),
})

export type DbtWarehouseConnection = z.infer<typeof DbtWarehouseConnectionSchema>

export const S3PermissionRuleSchema = z.object({ pattern: z.string(), allow: z.string() })

export type S3PermissionRule = z.infer<typeof S3PermissionRuleSchema>

export const LargeFileStorageSchema = z.object({
  type: z
    .enum([
      'S3Storage',
      'AzureBlobStorage',
      'AzureWorkloadIdentity',
      'S3AwsOidc',
      'GoogleCloudStorage',
    ])
    .exactOptional(),
  s3_resource_path: z.string().exactOptional(),
  azure_blob_resource_path: z.string().exactOptional(),
  gcs_resource_path: z.string().exactOptional(),
  public_resource: z.boolean().exactOptional(),
  advanced_permissions: z.array(S3PermissionRuleSchema).exactOptional(),
  secondary_storage: z
    .record(
      z.string(),
      z.object({
        type: z
          .enum([
            'S3Storage',
            'AzureBlobStorage',
            'AzureWorkloadIdentity',
            'S3AwsOidc',
            'GoogleCloudStorage',
          ])
          .exactOptional(),
        s3_resource_path: z.string().exactOptional(),
        azure_blob_resource_path: z.string().exactOptional(),
        gcs_resource_path: z.string().exactOptional(),
        public_resource: z.boolean().exactOptional(),
      }),
    )
    .exactOptional(),
})

export type LargeFileStorage = z.infer<typeof LargeFileStorageSchema>

export const DucklakeSettingsSchema = z.object({
  ducklakes: z.record(
    z.string(),
    z.object({
      catalog: z.object({
        resource_type: z.enum(['postgresql', 'mysql', 'instance', 'external_instance']),
        resource_path: z.string().exactOptional(),
      }),
      storage: z.object({ storage: z.string().exactOptional(), path: z.string() }),
      extra_args: z.string().exactOptional(),
      fork_behavior: z
        .enum(['isolated', 'shared'])
        .meta({
          description:
            'Fork workspaces only - how this lake behaves in the fork, stamped at fork creation. Absent = isolated (fork-scoped namespace + read-defer to parent).',
        })
        .exactOptional(),
      maintenance: z
        .object({
          enabled: z.boolean(),
          schedule: z
            .string()
            .meta({
              description:
                'cron cadence (v2, UTC); defaults to daily at 03h with a per-lake minute offset',
            })
            .exactOptional(),
          retention_days: z
            .int()
            .meta({
              description:
                'snapshot retention window in days (default 7); time-travel older than this stops working',
            })
            .exactOptional(),
          compaction: z
            .boolean()
            .meta({ description: 'merge adjacent small parquet files (default true)' })
            .exactOptional(),
          orphan_cleanup: z
            .boolean()
            .meta({
              description: 'delete orphaned files older than max(retention, 1 day) (default true)',
            })
            .exactOptional(),
        })
        .meta({
          description:
            'Scheduled maintenance (enterprise) - snapshot expiry, adjacent-file compaction and orphaned-file cleanup, run as a managed per-lake schedule',
        })
        .exactOptional(),
    }),
  ),
})

export type DucklakeSettings = z.infer<typeof DucklakeSettingsSchema>

export const DataTableSettingsSchema = z.object({
  datatables: z.record(
    z.string(),
    z.object({
      database: z
        .object({
          resource_type: z.enum(['postgresql', 'instance', 'external_instance']),
          resource_path: z.string().exactOptional(),
        })
        .meta({
          description:
            "Set on an entry that owns its database. Absent on a fork's entry, which points at another workspace's data table instead.",
        })
        .exactOptional(),
      reference: z
        .object({ workspace_id: z.string(), datatable: z.string() })
        .meta({
          description:
            'The workspace and data table that govern this one. Server-owned: written by fork creation, and carried across a settings save whatever the request says.',
        })
        .exactOptional(),
      governed_by: z
        .object({ workspace_id: z.string(), datatable: z.string() })
        .meta({
          description:
            'On a clone, the data table it was copied from, whose roles it takes. Server-owned like `reference`.',
        })
        .exactOptional(),
      migrations_enabled: z
        .boolean()
        .meta({ description: 'Whether the SQL migrations feature is opted in for this data table' })
        .exactOptional(),
      forked_from: z
        .object({
          schema: z.any().meta({ description: 'Schema snapshot at fork time' }).exactOptional(),
        })
        .meta({ description: 'Fork origin info with schema snapshot' })
        .exactOptional(),
    }),
  ),
})

export type DataTableSettings = z.infer<typeof DataTableSettingsSchema>

export const DatatableMigrationSchema = z.object({
  datatable: z.string(),
  timestamp: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  name: z.string(),
  code_up: z.string(),
  code_down: z.string().exactOptional(),
})

export type DatatableMigration = z.infer<typeof DatatableMigrationSchema>

export const DatatableMigrationWithStatusSchema = z.object({
  timestamp: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  name: z.string(),
  code_up: z.string(),
  code_down: z.string().exactOptional(),
  status: z.enum(['ran', 'not_run', 'unknown']),
  schemas: z
    .array(z.string())
    .meta({
      description:
        'the schemas its `-- schemas` annotation declares; absent when it applies to the whole database',
    })
    .exactOptional(),
  blocked_by: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'when not run, the earliest pending migration that must be applied first; when run, the latest applied migration that must be rolled back first',
    })
    .exactOptional(),
})

export type DatatableMigrationWithStatus = z.infer<typeof DatatableMigrationWithStatusSchema>

export const DataTableSchemaSchema = z.object({
  datatable_name: z.string(),
  schemas: z
    .record(
      z.string(),
      z
        .record(
          z.string(),
          z
            .record(
              z.string(),
              z
                .string()
                .meta({ description: "Compact type: 'type[?][=default]' where ? means nullable" }),
            )
            .meta({ description: 'Columns in this table' }),
        )
        .meta({ description: 'Tables in this schema' }),
    )
    .meta({
      description:
        "Hierarchical schema: schema_name -> table_name -> column_name -> compact_type (e.g. 'int4', 'text?', 'int4?=0')",
    }),
  error: z.string().exactOptional(),
})

export type DataTableSchema = z.infer<typeof DataTableSchemaSchema>

export const DataTableTablesSchema = z.object({
  datatable_name: z.string(),
  schemas: z
    .record(z.string(), z.array(z.string()))
    .meta({ description: 'Hierarchical metadata: schema_name -> table_names' }),
  error: z.string().exactOptional(),
  instance: z
    .boolean()
    .meta({
      description:
        'on the instance database, the only kind that can be under roles or have its access edited',
    }),
  permissioned: z.boolean(),
  usable_roles: z
    .array(z.string())
    .meta({
      description: 'the roles the caller may connect as, by name; empty when not under roles',
    }),
  default_role: z.string(),
  can_create_schema: z
    .boolean()
    .meta({ description: 'whether the role the listing connected as may create schemas' }),
  creatable_schemas: z
    .array(z.string())
    .meta({ description: 'the schemas the role the listing connected as may create in' }),
  migrations_enabled: z
    .boolean()
    .meta({
      description:
        'whether its schema is kept as versioned migrations, which a change made with plain SQL would bypass',
    }),
})

export type DataTableTables = z.infer<typeof DataTableTablesSchema>

export const DataTableTableSchemaSchema = z.object({
  datatable_name: z.string(),
  schema_name: z.string(),
  table_name: z.string(),
  columns: z
    .record(
      z.string(),
      z.string().meta({ description: "Compact type: 'type[?][=default]' where ? means nullable" }),
    )
    .meta({ description: 'Columns in this table: column_name -> compact_type' }),
})

export type DataTableTableSchema = z.infer<typeof DataTableTableSchemaSchema>

export const DynamicInputDataSchema = z.object({
  entrypoint_function: z
    .string()
    .meta({ description: 'Name of the function to execute for dynamic select' }),
  args: z.object({}).meta({ description: 'Arguments to pass to the function' }).exactOptional(),
  runnable_ref: z.xor([
    z.object({
      source: z.literal('deployed'),
      path: z.string().meta({ description: 'Path to the deployed script or flow' }),
      runnable_kind: RunnableKindSchema,
    }),
    z.object({
      source: z.literal('inline'),
      code: z.string().meta({ description: 'Code content for inline execution' }),
      language: ScriptLangSchema.exactOptional(),
    }),
  ]),
})

export type DynamicInputData = z.infer<typeof DynamicInputDataSchema>

export const WindmillLargeFileSchema = z.object({ s3: z.string() })

export type WindmillLargeFile = z.infer<typeof WindmillLargeFileSchema>

export const StorageFolderSchema = z.object({
  prefix: z.string().meta({ description: "Full key prefix of the folder, ending with '/'" }),
  name: z.string().meta({ description: "Last path segment, without the trailing '/'" }),
})

export type StorageFolder = z.infer<typeof StorageFolderSchema>

export const StorageFileSchema = z.object({
  key: z.string(),
  name: z.string(),
  size: z.int().exactOptional(),
  last_modified: z.string().exactOptional(),
})

export type StorageFile = z.infer<typeof StorageFileSchema>

export const WindmillFileMetadataSchema = z.object({
  mime_type: z.string().exactOptional(),
  size_in_bytes: z.int().exactOptional(),
  last_modified: z.iso.datetime({ offset: true }).exactOptional(),
  expires: z.iso.datetime({ offset: true }).exactOptional(),
  version_id: z.string().exactOptional(),
})

export type WindmillFileMetadata = z.infer<typeof WindmillFileMetadataSchema>

export const WindmillFilePreviewSchema = z.object({
  msg: z.string().exactOptional(),
  content: z.string().exactOptional(),
  content_type: z.enum(['RawText', 'Csv', 'Parquet', 'Unknown']),
})

export type WindmillFilePreview = z.infer<typeof WindmillFilePreviewSchema>

export const S3ResourceSchema = z.object({
  bucket: z.string(),
  region: z.string(),
  endPoint: z.string(),
  useSSL: z.boolean(),
  accessKey: z.string().exactOptional(),
  secretKey: z.string().exactOptional(),
  pathStyle: z.boolean(),
})

export type S3Resource = z.infer<typeof S3ResourceSchema>

export const AutoPullModeSchema = z.enum(['auto', 'webhook', 'polling'])

export type AutoPullMode = z.infer<typeof AutoPullModeSchema>

export const AutoPullStatusSchema = z.object({
  synced_sha: z.string().exactOptional(),
  at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  job_id: z.uuid().exactOptional(),
  success: z.boolean(),
  error: z.string().exactOptional(),
})

export type AutoPullStatus = z.infer<typeof AutoPullStatusSchema>

export const AutoPullSettingsSchema = z.object({
  enabled: z.boolean(),
  mode: AutoPullModeSchema.exactOptional(),
  poll_interval_s: z.int().exactOptional(),
  sync_forks: z.boolean().exactOptional(),
  webhook_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  webhook_secret: z.string().exactOptional(),
  webhook_url: z.string().exactOptional(),
  webhook_error: z.string().exactOptional(),
  webhook_verified_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The webhook_id a delivery from the host last arrived for. Polling relaxes to about every 10 minutes only while it matches webhook_id. Set by the server.',
    })
    .exactOptional(),
  last_synced_sha: z.record(z.string(), z.string()).exactOptional(),
  last_pull_status: AutoPullStatusSchema.exactOptional(),
  enabled_by: z
    .string()
    .meta({
      description:
        'Email of the admin automatic pulls apply changes as. Set by the server when the settings are saved.',
    })
    .exactOptional(),
})

export type AutoPullSettings = z.infer<typeof AutoPullSettingsSchema>

export const GitCredentialStatusSchema = z
  .object({
    provider: z.literal('gitlab'),
    token_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    expires_at: z.iso
      .date()
      .meta({ description: 'absent for a non-expiring token' })
      .exactOptional(),
    scopes: z.array(z.string()).exactOptional(),
    rotatable: z
      .boolean()
      .meta({ description: 'whether this workspace renews the credential itself' }),
    checked_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    error: z.string().exactOptional(),
  })
  .meta({ description: "server-owned, what the repo's own credential reports about itself" })

export type GitCredentialStatus = z.infer<typeof GitCredentialStatusSchema>

export const GitRepositorySettingsSchema = z.object({
  script_path: z.string().exactOptional(),
  git_repo_resource_path: z.string(),
  use_individual_branch: z.boolean().exactOptional(),
  group_by_folder: z.boolean().exactOptional(),
  collapsed: z.boolean().exactOptional(),
  settings: z
    .object({
      include_path: z.array(z.string()).exactOptional(),
      include_type: z.array(GitSyncObjectTypeSchema).exactOptional(),
      exclude_path: z.array(z.string()).exactOptional(),
      extra_include_path: z.array(z.string()).exactOptional(),
    })
    .exactOptional(),
  exclude_types_override: z.array(GitSyncObjectTypeSchema).exactOptional(),
  auto_pull: AutoPullSettingsSchema.exactOptional(),
  promotion_open_prs: z.boolean().exactOptional(),
  fork_open_prs: z.boolean().exactOptional(),
  ai_review_prs: z
    .boolean()
    .meta({
      description: "review every pull request against the tracked branch with the workspace's AI",
    })
    .exactOptional(),
  open_pr_error: z
    .string()
    .meta({
      description: 'server-owned, last failure opening a PR for a deploy branch of this repo',
    })
    .exactOptional(),
  credential: GitCredentialStatusSchema.exactOptional(),
})

export type GitRepositorySettings = z.infer<typeof GitRepositorySettingsSchema>

export const WorkspaceGitSyncSettingsSchema = z.object({
  repositories: z.array(GitRepositorySettingsSchema).exactOptional(),
})

export type WorkspaceGitSyncSettings = z.infer<typeof WorkspaceGitSyncSettingsSchema>

export const WorkspaceDeployUISettingsSchema = z.object({
  include_path: z.array(z.string()).exactOptional(),
  include_type: z.array(GitSyncObjectTypeSchema).exactOptional(),
})

export type WorkspaceDeployUISettings = z.infer<typeof WorkspaceDeployUISettingsSchema>

export const RemoteDeployTargetSchema = z.object({
  base_url: z
    .string()
    .meta({ description: 'root URL of the remote Windmill instance, without /api' }),
  workspace_id: z
    .string()
    .meta({ description: 'workspace on the remote instance that deploys land in' }),
})

export type RemoteDeployTarget = z.infer<typeof RemoteDeployTargetSchema>

export const RemoteDeployConnectionSchema = z.object({
  remote_email: z
    .string()
    .meta({ description: 'identity the stored token has on the remote instance' }),
  proxy_key: z
    .string()
    .meta({
      description:
        'goes in every proxy URL, `/w/{workspace}/remote_deploy/proxy/{proxy_key}/{route}`',
    }),
  connected_at: z.iso.datetime({ offset: true }),
})

export type RemoteDeployConnection = z.infer<typeof RemoteDeployConnectionSchema>

export const RemoteDeployStatusSchema = z.object({
  target: RemoteDeployTargetSchema.exactOptional(),
  connection: RemoteDeployConnectionSchema.exactOptional(),
})

export type RemoteDeployStatus = z.infer<typeof RemoteDeployStatusSchema>

export const WorkspaceDefaultScriptsSchema = z.object({
  order: z.array(z.string()).exactOptional(),
  hidden: z.array(z.string()).exactOptional(),
  default_script_content: z.record(z.string(), z.string()).exactOptional(),
})

export type WorkspaceDefaultScripts = z.infer<typeof WorkspaceDefaultScriptsSchema>

export const GitlabProjectSchema = z
  .object({
    path_with_namespace: z
      .string()
      .meta({
        description: "nested group path plus project name, which is also GitLab's project id",
      }),
    http_url_to_repo: z.string(),
    default_branch: z.string().exactOptional(),
  })
  .meta({ description: 'a GitLab project a token can sync, as the resource form needs it' })

export type GitlabProject = z.infer<typeof GitlabProjectSchema>

export const MetricMetadataSchema = z.object({ id: z.string(), name: z.string().exactOptional() })

export type MetricMetadata = z.infer<typeof MetricMetadataSchema>

export const ScalarMetricSchema = z
  .looseObject({ metric_id: z.string().exactOptional(), value: z.number() })
  .refine((val) => ['id'].every((key) => key in val))

export type ScalarMetric = z.infer<typeof ScalarMetricSchema>

export const MetricDataPointSchema = z.object({
  timestamp: z.iso.datetime({ offset: true }),
  value: z.number(),
})

export type MetricDataPoint = z.infer<typeof MetricDataPointSchema>

export const TimeseriesMetricSchema = z
  .looseObject({ metric_id: z.string().exactOptional(), values: z.array(MetricDataPointSchema) })
  .refine((val) => ['id'].every((key) => key in val))

export type TimeseriesMetric = z.infer<typeof TimeseriesMetricSchema>

export const RawScriptForDependenciesSchema = z.object({
  raw_code: z.string(),
  path: z.string(),
  language: ScriptLangSchema,
})

export type RawScriptForDependencies = z.infer<typeof RawScriptForDependenciesSchema>

export const ConcurrencyGroupSchema = z.object({
  concurrency_key: z.string(),
  total_running: z.number(),
})

export type ConcurrencyGroup = z.infer<typeof ConcurrencyGroupSchema>

export const ExtendedJobsSchema = z.object({
  jobs: z.array(JobSchema),
  obscured_jobs: z.array(ObscuredJobSchema),
  omitted_obscured_jobs: z
    .boolean()
    .meta({ description: 'Obscured jobs omitted for security because of too specific filtering' })
    .exactOptional(),
})

export type ExtendedJobs = z.infer<typeof ExtendedJobsSchema>

export const ExportedUserSchema = z.object({
  email: z.string(),
  password_hash: z.string().exactOptional(),
  super_admin: z.boolean(),
  verified: z.boolean(),
  name: z.string().exactOptional(),
  company: z.string().exactOptional(),
  first_time_user: z.boolean(),
  username: z.string().exactOptional(),
})

export type ExportedUser = z.infer<typeof ExportedUserSchema>

export const GlobalSettingSchema = z.object({ name: z.string(), value: z.any() })

export type GlobalSetting = z.infer<typeof GlobalSettingSchema>

export const InstanceConfigSchema = z
  .object({
    global_settings: z
      .any()
      .meta({
        description:
          'Global settings keyed by setting name. Known fields include base_url, license_key, retention_period_secs, smtp_settings, otel, etc. Unknown fields are preserved as-is.\n',
      })
      .exactOptional(),
    worker_configs: z
      .record(z.string(), z.any())
      .meta({
        description:
          'Worker group configurations keyed by group name (e.g. "default", "gpu"). Each value contains worker_tags, init_bash, autoscaling, etc.\n',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Unified instance configuration combining global settings and worker group configs',
  })

export type InstanceConfig = z.infer<typeof InstanceConfigSchema>

export const ConfigSchema = z.object({ name: z.string(), config: z.object({}).exactOptional() })

export type Config = z.infer<typeof ConfigSchema>

export const ExportedInstanceGroupSchema = z.object({
  name: z.string(),
  summary: z.string().exactOptional(),
  emails: z.array(z.string()).exactOptional(),
  id: z.string().exactOptional(),
  scim_display_name: z.string().exactOptional(),
  external_id: z.string().exactOptional(),
  instance_role: z.enum(['superadmin', 'devops']).nullable().exactOptional(),
})

export type ExportedInstanceGroup = z.infer<typeof ExportedInstanceGroupSchema>

export const JobSearchHitSchema = z.object({ dancer: z.string().exactOptional() })

export type JobSearchHit = z.infer<typeof JobSearchHitSchema>

export const LogSearchHitSchema = z.object({
  ts: z.iso
    .datetime({ offset: true })
    .meta({ description: 'timestamp of the log line itself, not of the file containing it' }),
  host: z.string(),
  level: z.enum(['TRACE', 'DEBUG', 'INFO', 'WARN', 'ERROR']),
  target: z
    .string()
    .nullable()
    .meta({ description: 'the tracing target that emitted the line' })
    .exactOptional(),
  message: z.string(),
  file_path: z.string().meta({ description: 'the log file the line came from' }),
  line_no: z.int().meta({ description: 'offset of the line within its file' }),
})

export type LogSearchHit = z.infer<typeof LogSearchHitSchema>

export const AutoscalingEventSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  worker_group: z.string().exactOptional(),
  event_type: z.string().exactOptional(),
  desired_workers: z.int().exactOptional(),
  reason: z.string().exactOptional(),
  applied_at: z.iso.datetime({ offset: true }).exactOptional(),
})

export type AutoscalingEvent = z.infer<typeof AutoscalingEventSchema>

export const AutoscalingDecisionSchema = z.object({
  recorded_at: z.iso.datetime({ offset: true }),
  worker_count: z.int(),
  occupancy_rate_15s: z.number().nullable().exactOptional(),
  occupancy_rate_5m: z.number().nullable().exactOptional(),
  occupancy_rate_30m: z.number().nullable().exactOptional(),
  jobs_waiting: z.record(z.string(), z.int()),
  decision: z.string(),
})

export type AutoscalingDecision = z.infer<typeof AutoscalingDecisionSchema>

export const AutoscalingDiagnosticsSchema = z.object({
  recording_until: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  recording_started_by: z.string().nullable().exactOptional(),
  decision_count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  decisions: z.array(AutoscalingDecisionSchema),
})

export type AutoscalingDiagnostics = z.infer<typeof AutoscalingDiagnosticsSchema>

export const CriticalAlertSchema = z.object({
  id: z.int().meta({ description: 'Unique identifier for the alert' }).exactOptional(),
  alert_type: z
    .string()
    .meta({ description: 'Type of alert (e.g., critical_error)' })
    .exactOptional(),
  message: z.string().meta({ description: 'The message content of the alert' }).exactOptional(),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Time when the alert was created' })
    .exactOptional(),
  acknowledged: z
    .boolean()
    .nullable()
    .meta({
      description: 'Acknowledgment status of the alert, can be true, false, or null if not set',
    })
    .exactOptional(),
  workspace_id: z
    .string()
    .nullable()
    .meta({ description: 'Workspace id if the alert is in the scope of a workspace' })
    .exactOptional(),
})

export type CriticalAlert = z.infer<typeof CriticalAlertSchema>

export const CaptureTriggerKindSchema = z.enum([
  'webhook',
  'http',
  'websocket',
  'kafka',
  'default_email',
  'nats',
  'postgres',
  'sqs',
  'mqtt',
  'amqp',
  'gcp',
  'azure',
  'email',
])

export type CaptureTriggerKind = z.infer<typeof CaptureTriggerKindSchema>

export const CaptureSchema = z.object({
  trigger_kind: CaptureTriggerKindSchema,
  main_args: z.any(),
  preprocessor_args: z.any(),
  id: z.int(),
  created_at: z.iso.datetime({ offset: true }),
})

export type Capture = z.infer<typeof CaptureSchema>

export const CaptureConfigSchema = z.object({
  trigger_config: z.any().exactOptional(),
  trigger_kind: CaptureTriggerKindSchema,
  error: z.string().exactOptional(),
  last_server_ping: z.iso.datetime({ offset: true }).exactOptional(),
})

export type CaptureConfig = z.infer<typeof CaptureConfigSchema>

export const RoleCapabilitiesPatchSchema = z
  .object({
    code: z.boolean().exactOptional(),
    flows: AuthorLevelSchema.exactOptional(),
    apps: AuthorLevelSchema.exactOptional(),
    manage_schedules: z.boolean().exactOptional(),
    manage_triggers: z.boolean().exactOptional(),
    run: z.boolean().exactOptional(),
    fork: z.boolean().exactOptional(),
    visibility: z.record(z.string(), z.boolean()).exactOptional(),
  })
  .meta({
    description: 'A partial RoleCapabilities; an unset key falls through to the layer below.',
  })

export type RoleCapabilitiesPatch = z.infer<typeof RoleCapabilitiesPatchSchema>

export const RoleDefinitionSchema = z
  .object({
    name: z.string(),
    label: z.string().exactOptional(),
    capabilities: RoleCapabilitiesPatchSchema.exactOptional(),
  })
  .meta({ description: 'One entry of the `workspace_roles` instance setting.' })

export type RoleDefinition = z.infer<typeof RoleDefinitionSchema>

export const RoleOverrideSchema = z.object({
  label: z.string().exactOptional(),
  capabilities: RoleCapabilitiesPatchSchema.exactOptional(),
})

export type RoleOverride = z.infer<typeof RoleOverrideSchema>

export const RoleOverridesSchema = z
  .record(z.string(), RoleOverrideSchema)
  .meta({
    description:
      "A workspace's overrides keyed by role name; a name the instance does not define adds a workspace-only role (EE).",
  })

export type RoleOverrides = z.infer<typeof RoleOverridesSchema>

export const EffectiveRoleSchema = z.object({
  name: z.string(),
  label: z.string(),
  capabilities: RoleCapabilitiesSchema,
  source: z.enum(['instance', 'workspace']),
  overridden: z.boolean(),
})

export type EffectiveRole = z.infer<typeof EffectiveRoleSchema>

export const WorkspaceRolesSchema = z.object({
  roles: z.array(EffectiveRoleSchema),
  overrides: RoleOverridesSchema,
  custom_roles_enabled: z
    .boolean()
    .meta({ description: 'Whether this workspace may add roles of its own.' }),
  my_role: z.string().nullable().exactOptional(),
  my_capabilities: RoleCapabilitiesSchema,
})

export type WorkspaceRoles = z.infer<typeof WorkspaceRolesSchema>

export const DeployEventKindSchema = z
  .enum(['write', 'delete', 'rename_from'])
  .meta({
    description:
      'What a deploy event did to the path it is recorded against: `write` (the path holds an item\nafter the event), `delete` (it does not), or `rename_from` (the path was vacated by a rename\nto another path). Create and update are not distinguished. Omitted when no such event has\nbeen recorded for that side, which counts as no evidence.\n',
  })

export type DeployEventKind = z.infer<typeof DeployEventKindSchema>

export const DeployEventOriginSchema = z
  .enum(['authored', 'sync'])
  .meta({
    description:
      'Who caused a deploy event: `authored` (written in that workspace by the requester) or `sync`\n(applied there by a git-sync pull or a workspace-to-workspace deploy). Only an authored\nremoval is evidence that the workspace dropped the item on purpose. Omitted when no such\nevent has been recorded for that side.\n',
  })

export type DeployEventOrigin = z.infer<typeof DeployEventOriginSchema>

export const WorkspaceItemDiffSchema = z.object({
  kind: z
    .enum([
      'script',
      'flow',
      'app',
      'raw_app',
      'resource',
      'variable',
      'resource_type',
      'folder',
      'schedule',
      'http_trigger',
      'websocket_trigger',
      'kafka_trigger',
      'nats_trigger',
      'postgres_trigger',
      'mqtt_trigger',
      'amqp_trigger',
      'sqs_trigger',
      'gcp_trigger',
      'azure_trigger',
      'email_trigger',
    ])
    .meta({ description: 'Type of the item' }),
  path: z.string().meta({ description: 'Path of the item in the workspace' }),
  ahead: z.int().meta({ description: 'Number of versions source is ahead of target' }),
  behind: z.int().meta({ description: 'Number of versions source is behind target' }),
  has_changes: z.boolean().meta({ description: 'Whether the item has any differences' }),
  exists_in_source: z.boolean().meta({ description: 'If the item exists in the source workspace' }),
  exists_in_fork: z.boolean().meta({ description: 'If the item exists in the fork workspace' }),
  fork_last_event_kind: DeployEventKindSchema.exactOptional(),
  fork_last_event_origin: DeployEventOriginSchema.exactOptional(),
  source_last_event_kind: DeployEventKindSchema.exactOptional(),
  source_last_event_origin: DeployEventOriginSchema.exactOptional(),
})

export type WorkspaceItemDiff = z.infer<typeof WorkspaceItemDiffSchema>

export const CompareSummarySchema = z.object({
  total_diffs: z.int().meta({ description: 'Total number of items with differences' }),
  total_ahead: z.int().meta({ description: 'Total number of ahead changes' }),
  total_behind: z.int().meta({ description: 'Total number of behind changes' }),
  scripts_changed: z.int().meta({ description: 'Number of scripts with differences' }),
  flows_changed: z.int().meta({ description: 'Number of flows with differences' }),
  apps_changed: z.int().meta({ description: 'Number of apps with differences' }),
  resources_changed: z.int().meta({ description: 'Number of resources with differences' }),
  variables_changed: z.int().meta({ description: 'Number of variables with differences' }),
  resource_types_changed: z
    .int()
    .meta({ description: 'Number of resource types with differences' }),
  folders_changed: z.int().meta({ description: 'Number of folders with differences' }),
  schedules_changed: z.int().meta({ description: 'Number of schedules with differences' }),
  triggers_changed: z
    .int()
    .meta({ description: 'Number of triggers with differences (sum across all trigger kinds)' }),
  datatable_migrations_changed: z
    .int()
    .meta({ description: 'Number of data table migrations with differences' }),
  conflicts: z
    .int()
    .meta({ description: 'Number of items that are both ahead and behind (conflicts)' }),
})

export type CompareSummary = z.infer<typeof CompareSummarySchema>

export const HiddenItemSchema = z.object({
  kind: z.string().meta({ description: 'Type of the hidden item' }),
  path: z.string().meta({ description: 'Path of the hidden item' }),
})

export type HiddenItem = z.infer<typeof HiddenItemSchema>

export const HiddenItemsSummarySchema = z.object({
  total: z.int().meta({ description: 'Total number of hidden items on this side' }),
  by_kind: z
    .record(z.string(), z.int())
    .meta({ description: 'Count of hidden items keyed by item kind (always populated)' }),
  items: z
    .array(HiddenItemSchema)
    .meta({
      description:
        'Kind and path of each hidden item; only populated when the caller is an admin of the relevant side (empty otherwise)',
    }),
})

export type HiddenItemsSummary = z.infer<typeof HiddenItemsSummarySchema>

export const WorkspaceComparisonSchema = z.object({
  all_ahead_items_visible: z
    .boolean()
    .meta({ description: 'All items with changes ahead are visible by the user of the request.' }),
  all_behind_items_visible: z
    .boolean()
    .meta({ description: 'All items with changes behind are visible by the user of the request.' }),
  skipped_comparison: z
    .boolean()
    .meta({
      description:
        'Whether the comparison was skipped. This happens with old forks that where not being kept track of',
    }),
  diffs: z
    .array(WorkspaceItemDiffSchema)
    .meta({ description: 'List of differences found between workspaces' }),
  summary: CompareSummarySchema.meta({ description: 'Summary statistics of the comparison' }),
  hidden_ahead: HiddenItemsSummarySchema.meta({
    description: 'Ahead items excluded from `diffs` because they are not visible to the caller',
  }),
  hidden_behind: HiddenItemsSummarySchema.meta({
    description: 'Behind items excluded from `diffs` because they are not visible to the caller',
  }),
  full_scan_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'For a pair outside the fork lineage, when its candidate set was last seeded by an explicit full scan. Absent when the pair has never been scanned (an empty `diffs` then says nothing about whether the workspaces agree) or when the pair is a lineage pair, which the tally keeps current.',
    })
    .exactOptional(),
})

export type WorkspaceComparison = z.infer<typeof WorkspaceComparisonSchema>

export const ChannelInfoSchema = z.object({
  channel_id: z
    .string()
    .meta({
      description: 'The unique identifier of the channel',
      examples: ['19:channel123@thread.tacv2'],
    }),
  channel_name: z
    .string()
    .meta({ description: 'The display name of the channel', examples: ['General'] }),
  tenant_id: z
    .string()
    .meta({
      description: 'The Microsoft Teams tenant identifier',
      examples: ['12345678-1234-1234-1234-123456789012'],
    }),
  service_url: z
    .string()
    .meta({
      description: 'The service URL for the channel',
      examples: ['https://smba.trafficmanager.net/amer/12345678-1234-1234-1234-123456789012/'],
    }),
})

export type ChannelInfo = z.infer<typeof ChannelInfoSchema>

export const TeamInfoSchema = z.object({
  team_id: z
    .string()
    .meta({
      description: 'The unique identifier of the Microsoft Teams team',
      examples: ['19:abc123def456@thread.tacv2'],
    }),
  team_name: z
    .string()
    .meta({
      description: 'The display name of the Microsoft Teams team',
      examples: ['Engineering Team'],
    }),
  channels: z.array(ChannelInfoSchema).meta({ description: 'List of channels within the team' }),
})

export type TeamInfo = z.infer<typeof TeamInfoSchema>

export const GithubInstallationsSchema = z.array(
  z.object({
    workspace_id: z.string().exactOptional(),
    installation_id: z.number(),
    account_id: z.string(),
    repositories: z.array(z.object({ name: z.string(), url: z.string() })),
    total_count: z
      .number()
      .meta({ description: 'Total number of repositories available for this installation' }),
    per_page: z.number().meta({ description: 'Number of repositories loaded per page' }),
    error: z
      .string()
      .meta({ description: 'Error message if token retrieval failed' })
      .exactOptional(),
    github_base_url: z
      .string()
      .nullable()
      .meta({
        description: 'Set for self-managed (GHES) installs. Cloud installs omit this field.',
      })
      .exactOptional(),
    provisioned_by_admin: z
      .boolean()
      .meta({
        description:
          'True when the installation was assigned by the instance super-admin from instance settings. Workspace admins cannot remove these.',
      })
      .exactOptional(),
  }),
)

export type GithubInstallations = z.infer<typeof GithubInstallationsSchema>

export const WorkspaceGithubInstallationSchema = z.object({
  account_id: z.string(),
  installation_id: z.number(),
})

export type WorkspaceGithubInstallation = z.infer<typeof WorkspaceGithubInstallationSchema>

export const S3ObjectSchema = z.object({
  s3: z.string(),
  filename: z.string().exactOptional(),
  storage: z.string().exactOptional(),
  presigned: z.string().exactOptional(),
})

export type S3Object = z.infer<typeof S3ObjectSchema>

export const TeamsChannelSchema = z.object({
  team_id: z.string().min(1).meta({ description: 'Microsoft Teams team ID' }),
  team_name: z.string().min(1).meta({ description: 'Microsoft Teams team name' }),
  channel_id: z.string().min(1).meta({ description: 'Microsoft Teams channel ID' }),
  channel_name: z.string().min(1).meta({ description: 'Microsoft Teams channel name' }),
})

export type TeamsChannel = z.infer<typeof TeamsChannelSchema>

export const AssetProgressSchema = z.object({
  asset_kind: AssetKindSchema,
  asset_path: z.string(),
  status: z.enum(['running', 'materialized', 'failed']),
  row_count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .exactOptional(),
  error: z.string().nullable().exactOptional(),
})

export type AssetProgress = z.infer<typeof AssetProgressSchema>

export const MaterializedPartitionSchema = z.object({
  asset_kind: AssetKindSchema,
  asset_path: z.string(),
  partition: z.string(),
  status: z.enum(['running', 'materialized', 'failed']),
  snapshot_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .exactOptional(),
  row_count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .exactOptional(),
  job_id: z.uuid().nullable().exactOptional(),
  materialized_at: z.iso.datetime({ offset: true }),
  error: z.string().nullable().exactOptional(),
})

export type MaterializedPartition = z.infer<typeof MaterializedPartitionSchema>

export const PartitionsInRangeSchema = z.object({
  producer_path: z
    .string()
    .meta({
      description:
        'the pipeline script that materializes the asset (managed `// materialize` target, or a partitioned writer using the SDK helpers) — the runnable a backfill launches',
    }),
  partition_kind: z.enum(['daily', 'hourly', 'weekly', 'monthly', 'dynamic']),
  partitions: z.array(
    z.object({
      partition: z.string(),
      status: z.enum(['missing', 'running', 'materialized', 'failed']),
    }),
  ),
})

export type PartitionsInRange = z.infer<typeof PartitionsInRangeSchema>

export const AssetSchemaVersionSchema = z.object({
  version: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  columns: z.array(z.object({ name: z.string(), type: z.string() })),
  snapshot_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .exactOptional(),
  job_id: z.uuid().nullable().exactOptional(),
  captured_at: z.iso.datetime({ offset: true }),
})

export type AssetSchemaVersion = z.infer<typeof AssetSchemaVersionSchema>

export const AssetSchema = z.object({ path: z.string(), kind: AssetKindSchema })

export type Asset = z.infer<typeof AssetSchema>

export const DataMetricSchema = z
  .object({
    script_path: z
      .string()
      .meta({ description: 'The declaring script, and the path reads are authorized against' }),
    table_path: z
      .string()
      .meta({
        description:
          'Canonical scheme-less DuckLake path, `<lake>/<schema>.<table>` (schema defaults to `main`)',
      }),
    kind: z.enum(['measure', 'dimension']),
    name: z.string(),
    expr: z.string(),
    filter: z
      .string()
      .meta({ description: "Row predicate from a measure's trailing `where`" })
      .exactOptional(),
  })
  .meta({
    description:
      "One `// measure` or `// dimension` declaration, as catalogued from the\nscript that materializes the table. `expr` and `filter` are the author's\nown SQL: a reader renders a measure as `expr` plus, when `filter` is set,\na trailing `FILTER (WHERE filter)`.\n",
  })

export type DataMetric = z.infer<typeof DataMetricSchema>

export const ContractWarningSchema = z
  .object({
    kind: z.enum([
      'missing_column',
      'missing_lineage_source',
      'missing_relationship_column',
      'relationship_type_mismatch',
      'missing_measure_column',
      'missing_dimension_column',
      'non_aggregate_measure',
      'suppressed',
    ]),
    asset_path: z.string(),
    column: z.string().exactOptional(),
    expected_type: z.string().exactOptional(),
    found_type: z.string().exactOptional(),
    schema_version: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    captured_at: z.iso.datetime({ offset: true }).exactOptional(),
    message: z.string(),
  })
  .meta({
    description:
      "One save-time schema-contract warning: a consumer reference that does\nnot match the referenced asset's latest captured schema.\n`schema_version`/`captured_at` identify the capture the check ran\nagainst (as-of the producer's last run, not its latest save).\n",
  })

export type ContractWarning = z.infer<typeof ContractWarningSchema>

export const VolumeSchema = z.object({
  name: z.string(),
  size_bytes: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  file_count: z.int(),
  created_at: z.iso.datetime({ offset: true }),
  created_by: z.string(),
  updated_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  last_used_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  extra_perms: z.any().exactOptional(),
})

export type Volume = z.infer<typeof VolumeSchema>

export const ProtectionRuleKindSchema = z.enum([
  'DisableDirectDeployment',
  'DisableWorkspaceForking',
  'RestrictDeployToDeployers',
  'RestrictAnonymousAppDeployment',
  'RestrictPublicRunSharing',
  'RestrictGuestAppDeployment',
  'RequireIsolatedForks',
  'RequireSso',
])

export type ProtectionRuleKind = z.infer<typeof ProtectionRuleKindSchema>

export const ProtectionRulesSchema = z
  .array(ProtectionRuleKindSchema)
  .meta({ description: 'Configuration of protection restrictions' })

export type ProtectionRules = z.infer<typeof ProtectionRulesSchema>

export const RuleBypasserGroupsSchema = z
  .array(z.string())
  .meta({ description: 'Groups that can bypass this ruleset' })

export type RuleBypasserGroups = z.infer<typeof RuleBypasserGroupsSchema>

export const RuleBypasserUsersSchema = z
  .array(z.string())
  .meta({ description: 'Users that can bypass this ruleset' })

export type RuleBypasserUsers = z.infer<typeof RuleBypasserUsersSchema>

export const ForkRoleMappingSchema = z
  .record(z.string(), z.string())
  .meta({
    description:
      'Role a member of this workspace gets in a fork of it, keyed by the role it holds here. Unmapped roles carry over unchanged; where two rulesets map the same role, the first by name wins. On update, omitting it leaves the stored mapping unchanged.',
  })

export type ForkRoleMapping = z.infer<typeof ForkRoleMappingSchema>

export const ProtectionRulesetSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Unique name for the protection rule',
        examples: ['Production Protection'],
      }),
    workspace_id: z.string().exactOptional(),
    rules: ProtectionRulesSchema,
    bypass_groups: RuleBypasserGroupsSchema,
    bypass_users: RuleBypasserUsersSchema,
    fork_role_mapping: ForkRoleMappingSchema.exactOptional(),
  })
  .meta({ description: 'A workspace protection rule defining restrictions and bypass permissions' })

export type ProtectionRuleset = z.infer<typeof ProtectionRulesetSchema>

export const GuestEntrySchema = z
  .object({ workspace_id: z.string(), app_path: z.string() })
  .meta({ description: 'What a signed-out visitor needs to start a guest sign-in.' })

export type GuestEntry = z.infer<typeof GuestEntrySchema>

export const DeploymentRequestEligibleDeployerSchema = z.object({
  username: z.string(),
  email: z.string(),
  is_admin: z.boolean(),
})

export type DeploymentRequestEligibleDeployer = z.infer<
  typeof DeploymentRequestEligibleDeployerSchema
>

export const DeploymentRequestAssigneeSchema = z.object({ username: z.string(), email: z.string() })

export type DeploymentRequestAssignee = z.infer<typeof DeploymentRequestAssigneeSchema>

export const DeploymentRequestCommentSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  parent_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .exactOptional(),
  author: z.string(),
  author_email: z.string(),
  body: z.string(),
  anchor_kind: z.string().nullable().exactOptional(),
  anchor_path: z.string().nullable().exactOptional(),
  obsolete: z.boolean(),
  created_at: z.iso.datetime({ offset: true }),
})

export type DeploymentRequestComment = z.infer<typeof DeploymentRequestCommentSchema>

export const DeploymentRequestSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  source_workspace_id: z.string(),
  fork_workspace_id: z.string(),
  requested_by: z.string(),
  requested_by_email: z.string(),
  requested_at: z.iso.datetime({ offset: true }),
  assignees: z.array(DeploymentRequestAssigneeSchema),
  comments: z.array(DeploymentRequestCommentSchema),
})

export type DeploymentRequest = z.infer<typeof DeploymentRequestSchema>

export const QuotaInfoSchema = z.object({ used: z.int(), limit: z.int(), prunable: z.int() })

export type QuotaInfo = z.infer<typeof QuotaInfoSchema>

export const NativeServiceNameSchema = z.enum(['nextcloud', 'google', 'github'])

export type NativeServiceName = z.infer<typeof NativeServiceNameSchema>

export const NativeTriggerSchema = z
  .object({
    external_id: z
      .string()
      .meta({ description: 'The unique identifier from the external service' }),
    workspace_id: z.string().meta({ description: 'The workspace this trigger belongs to' }),
    service_name: NativeServiceNameSchema,
    script_path: z
      .string()
      .meta({ description: 'The path to the script or flow that will be triggered' }),
    is_flow: z
      .boolean()
      .meta({ description: 'Whether the trigger targets a flow (true) or a script (false)' }),
    service_config: z
      .any()
      .meta({
        description: 'Configuration for the trigger including event_type and service_config',
      }),
    error: z
      .string()
      .nullable()
      .meta({ description: 'Error message if the trigger is in an error state' })
      .exactOptional(),
    summary: z
      .string()
      .nullable()
      .meta({ description: 'Short summary to be displayed when listed' })
      .exactOptional(),
    enabled: z.boolean().meta({ description: 'Whether the trigger starts a job when it fires' }),
    connection_path: z
      .string()
      .nullable()
      .meta({
        description: 'Path of the connection the trigger acts through on the external service',
      })
      .exactOptional(),
  })
  .meta({ description: 'A native trigger stored in Windmill' })

export type NativeTrigger = z.infer<typeof NativeTriggerSchema>

export const NativeTriggerWithExternalSchema = z
  .object({
    external_id: z
      .string()
      .meta({ description: 'The unique identifier from the external service' }),
    workspace_id: z.string().meta({ description: 'The workspace this trigger belongs to' }),
    service_name: NativeServiceNameSchema,
    script_path: z
      .string()
      .meta({ description: 'The path to the script or flow that will be triggered' }),
    is_flow: z
      .boolean()
      .meta({ description: 'Whether the trigger targets a flow (true) or a script (false)' }),
    service_config: z
      .any()
      .meta({
        description: 'Configuration for the trigger including event_type and service_config',
      }),
    error: z
      .string()
      .nullable()
      .meta({ description: 'Error message if the trigger is in an error state' })
      .exactOptional(),
    summary: z
      .string()
      .nullable()
      .meta({ description: 'Short summary to be displayed when listed' })
      .exactOptional(),
    enabled: z.boolean().meta({ description: 'Whether the trigger starts a job when it fires' }),
    connection_path: z
      .string()
      .nullable()
      .meta({
        description: 'Path of the connection the trigger acts through on the external service',
      })
      .exactOptional(),
    external_data: z
      .any()
      .nullable()
      .meta({
        description:
          'Configuration data from the external service. Null when the service has no such API, or when it could not be read — see external_error.',
      }),
    external_error: z
      .string()
      .nullable()
      .meta({
        description:
          'Why the external service configuration could not be read. When set, external_data is null and the configuration Windmill stored is returned instead.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Full trigger response containing both Windmill data and external service data',
  })

export type NativeTriggerWithExternal = z.infer<typeof NativeTriggerWithExternalSchema>

export const WorkspaceOAuthConfigSchema = z.object({
  client_id: z.string().meta({ description: 'The OAuth client ID for the workspace' }),
  client_secret: z.string().meta({ description: 'The OAuth client secret for the workspace' }),
  base_url: z.url().meta({ description: 'The base URL of the workspace' }),
  redirect_uri: z
    .url()
    .meta({
      description:
        'The redirect URI registered on the OAuth app. Absent for an app saved before it was stored, which uses the workspace settings page.',
    })
    .exactOptional(),
})

export type WorkspaceOAuthConfig = z.infer<typeof WorkspaceOAuthConfigSchema>

export const WorkspaceIntegrationsSchema = z.object({
  service_name: NativeServiceNameSchema,
  oauth_data: WorkspaceOAuthConfigSchema.nullable().exactOptional(),
})

export type WorkspaceIntegrations = z.infer<typeof WorkspaceIntegrationsSchema>

export const WebhookRequestTypeSchema = z
  .enum(['async', 'sync'])
  .meta({ description: 'The type of webhook request (define possible values here)' })

export type WebhookRequestType = z.infer<typeof WebhookRequestTypeSchema>

export const WebhookEventSchema = z.object({
  type: z.literal('webhook'),
  request_type: WebhookRequestTypeSchema,
})

export type WebhookEvent = z.infer<typeof WebhookEventSchema>

export const NativeTriggerDataSchema = z
  .object({
    script_path: z
      .string()
      .meta({ description: 'The path to the script or flow that will be triggered' }),
    is_flow: z
      .boolean()
      .meta({ description: 'Whether the trigger targets a flow (true) or a script (false)' }),
    service_config: z
      .any()
      .meta({ description: 'Service-specific configuration (e.g., event types, filters)' }),
    summary: z
      .string()
      .nullable()
      .meta({ description: 'Short summary to be displayed when listed' })
      .exactOptional(),
    enabled: z
      .boolean()
      .meta({
        description:
          "Whether the trigger starts a job when it fires. Honoured on create only, so a trigger can be registered already paused; an update ignores it and setenabled is the only way to change an existing trigger's state. Defaults to true.",
      })
      .exactOptional(),
    connection_path: z
      .string()
      .nullable()
      .meta({
        description:
          "Path of the connection the trigger acts through. Honoured on create only; an update keeps the trigger's connection. When omitted on create, the caller's only usable connection for the service is used.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Data for creating or updating a native trigger' })

export type NativeTriggerData = z.infer<typeof NativeTriggerDataSchema>

export const NativeTriggerConnectionSchema = z
  .object({
    path: z
      .string()
      .meta({ description: 'Path of the resource and variable holding the connection' }),
    owner: z
      .string()
      .nullable()
      .meta({
        description:
          'Username of whoever connected the account, when the caller can read its resource',
      })
      .exactOptional(),
    workspace: z
      .boolean()
      .meta({
        description: 'Whether this is the workspace connection, which every member may use',
      }),
    scopes: z
      .array(z.string())
      .nullable()
      .meta({ description: 'Scopes the account was connected with; absent when unknown' })
      .exactOptional(),
    missing_scopes: z
      .array(z.string())
      .nullable()
      .meta({
        description:
          "Scopes the service's triggers need that the account lacks; absent when unknown",
      })
      .exactOptional(),
  })
  .meta({ description: 'An account connected for native triggers, stored as an OAuth resource' })

export type NativeTriggerConnection = z.infer<typeof NativeTriggerConnectionSchema>

export const CreateTriggerResponseSchema = z
  .object({
    external_id: z
      .string()
      .meta({ description: 'The external ID of the created trigger from the external service' }),
  })
  .meta({ description: 'Response returned when a native trigger is created' })

export type CreateTriggerResponse = z.infer<typeof CreateTriggerResponseSchema>

export const SyncResultSchema = z.object({
  already_in_sync: z.boolean(),
  added_count: z.int(),
  added_triggers: z.array(z.string()),
  total_external: z.int(),
  total_windmill: z.int(),
})

export type SyncResult = z.infer<typeof SyncResultSchema>

export const NextCloudEventTypeSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string().exactOptional(),
  category: z.string().exactOptional(),
  path: z.string(),
})

export type NextCloudEventType = z.infer<typeof NextCloudEventTypeSchema>

export const GoogleCalendarEntrySchema = z.object({
  id: z.string(),
  summary: z.string(),
  primary: z.boolean().default(false).exactOptional(),
})

export type GoogleCalendarEntry = z.infer<typeof GoogleCalendarEntrySchema>

export const GoogleDriveFileSchema = z.object({
  id: z.string(),
  name: z.string(),
  mime_type: z.string(),
  is_folder: z.boolean().default(false).exactOptional(),
})

export type GoogleDriveFile = z.infer<typeof GoogleDriveFileSchema>

export const GoogleDriveFilesResponseSchema = z.object({
  files: z.array(GoogleDriveFileSchema),
  next_page_token: z.string().exactOptional(),
})

export type GoogleDriveFilesResponse = z.infer<typeof GoogleDriveFilesResponseSchema>

export const SharedDriveEntrySchema = z.object({ id: z.string(), name: z.string() })

export type SharedDriveEntry = z.infer<typeof SharedDriveEntrySchema>

export const GithubRepoEntrySchema = z.object({
  full_name: z.string(),
  name: z.string(),
  owner: z.string(),
  private: z.boolean(),
})

export type GithubRepoEntry = z.infer<typeof GithubRepoEntrySchema>

export const HubProjectSlugSchema = z
  .string()
  .regex(/^[a-z0-9][a-z0-9-]*[a-z0-9]$/)
  .min(3)
  .max(50)
  .meta({
    description:
      'hub project slug (3-50 chars, lowercase alphanumeric and hyphens, no leading/trailing hyphen)',
  })

export type HubProjectSlug = z.infer<typeof HubProjectSlugSchema>

export const PublishDraftBodySchema = z.object({
  slug: HubProjectSlugSchema,
  name: z.string(),
  summary: z.string(),
  readme: z.string().exactOptional(),
})

export type PublishDraftBody = z.infer<typeof PublishDraftBodySchema>

export const PublishScriptBodySchema = z.object({
  summary: z.string(),
  app: z.string(),
  description: z.string().exactOptional(),
  kind: z.string().exactOptional(),
  content: z.string(),
  language: z.string(),
  schema: z.object({}).exactOptional(),
  lockfile: z.string().exactOptional(),
  path: z.string().exactOptional(),
  source_path: z.string().exactOptional(),
  project_slug: HubProjectSlugSchema,
})

export type PublishScriptBody = z.infer<typeof PublishScriptBodySchema>

export const PublishFlowInnerSchema = z.object({
  summary: z.string(),
  description: z.string().exactOptional(),
  value: z.object({}),
  schema: z.object({}).exactOptional(),
})

export type PublishFlowInner = z.infer<typeof PublishFlowInnerSchema>

export const PublishFlowBodySchema = z.object({
  flow: PublishFlowInnerSchema,
  apps: z.array(z.string()),
  path: z.string().exactOptional(),
  source_path: z.string().exactOptional(),
  project_slug: HubProjectSlugSchema,
})

export type PublishFlowBody = z.infer<typeof PublishFlowBodySchema>

export const PublishAppBodySchema = z.object({
  app: z.object({}),
  apps: z.array(z.string()),
  description: z.string().exactOptional(),
  summary: z.string(),
  path: z.string().exactOptional(),
  source_path: z.string().exactOptional(),
  project_slug: HubProjectSlugSchema,
})

export type PublishAppBody = z.infer<typeof PublishAppBodySchema>

export const PublishRawAppBodySchema = z.object({
  raw: z.string(),
  apps: z.array(z.string()),
  description: z.string().exactOptional(),
  summary: z.string(),
  path: z.string().exactOptional(),
  source_path: z.string().exactOptional(),
  project_slug: HubProjectSlugSchema,
})

export type PublishRawAppBody = z.infer<typeof PublishRawAppBodySchema>

export const RecordingBodySchema = z.object({
  recording: z.object({}).exactOptional(),
  project_slug: HubProjectSlugSchema,
})

export type RecordingBody = z.infer<typeof RecordingBodySchema>

export const PipelineRecordingBodySchema = z.object({ recording: z.object({}).exactOptional() })

export type PipelineRecordingBody = z.infer<typeof PipelineRecordingBodySchema>

export const ProjectLogoBodySchema = z.object({
  logo: z
    .object({
      b64: z.string().meta({ description: 'base64-encoded image bytes (decoded size max 512KB)' }),
      mime: z.enum(['image/png', 'image/svg+xml']),
    })
    .nullable()
    .meta({ description: "the logo to set, or null to clear the project's current logo" }),
})

export type ProjectLogoBody = z.infer<typeof ProjectLogoBodySchema>

export const PublishResourceTypeBodySchema = z.object({
  name: z.string(),
  schema: z.object({}).exactOptional(),
  description: z.string().exactOptional(),
  project_slug: HubProjectSlugSchema,
})

export type PublishResourceTypeBody = z.infer<typeof PublishResourceTypeBodySchema>

export const PublishResourceBodySchema = z.object({ path: z.string(), resource_type: z.string() })

export type PublishResourceBody = z.infer<typeof PublishResourceBodySchema>

export const PublishResourcesBodySchema = z.object({
  resources: z.array(PublishResourceBodySchema),
  project_slug: HubProjectSlugSchema,
})

export type PublishResourcesBody = z.infer<typeof PublishResourcesBodySchema>

export const PublishTriggerBodySchema = z.object({
  path: z.string(),
  kind: z.string(),
  summary: z.string().nullable().exactOptional(),
  description: z.string().nullable().exactOptional(),
  config: z.object({}),
  script_ask_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .exactOptional(),
  flow_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .exactOptional(),
})

export type PublishTriggerBody = z.infer<typeof PublishTriggerBodySchema>

export const PublishTriggersBodySchema = z.object({
  triggers: z.array(PublishTriggerBodySchema),
  project_slug: HubProjectSlugSchema,
})

export type PublishTriggersBody = z.infer<typeof PublishTriggersBodySchema>

export const PublishMigrationBodySchema = z
  .object({
    datatable_name: z.string(),
    sql: z.string(),
    sql_down: z
      .string()
      .meta({ description: 'defaults to an empty string when omitted' })
      .exactOptional(),
    enabled: z.boolean(),
  })
  .meta({
    description: 'one best-effort data table migration attached to a project (per data table)',
  })

export type PublishMigrationBody = z.infer<typeof PublishMigrationBodySchema>

export const PublishMigrationsBodySchema = z.object({
  migrations: z.array(PublishMigrationBodySchema),
  project_slug: HubProjectSlugSchema,
})

export type PublishMigrationsBody = z.infer<typeof PublishMigrationsBodySchema>

export const GetDraftParamsSchema = z.stringbool()
export const IncludeDraftOnlyParamsSchema = z.stringbool()
export const IdParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const DangerouslyRevealSecretsParamsSchema = z.stringbool()
export const WorkspaceIdParamsSchema = z.string()
export const SkipCiTestsParamsSchema = z.stringbool()
export const TablePreviewS3ResourcePathParamsSchema = z.string()
export const TablePreviewCsvHasHeaderParamsSchema = z.stringbool()
export const TablePreviewFiltersParamsSchema = z.string()
export const HubPublishFolderParamsSchema = z.string()
export const PublicationNameParamsSchema = z.string()
export const VersionIdParamsSchema = z.preprocess(
  (val) =>
    typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
      ? Number(val)
      : val,
  z.number(),
)
export const TokenParamsSchema = z.string()
export const AccountIdParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const ClientNameParamsSchema = z.string()
export const ScriptPathParamsSchema = z.string()
export const ScriptHashParamsSchema = z.string()
export const JobIdParamsSchema = z.uuid()
export const PathParamsSchema = z.string()
export const GcpProjectIdParamsSchema = z.string()
export const S3SigParamsSchema = z.string()
export const S3ExpParamsSchema = z.string()
export const CustomPathParamsSchema = z.string()
export const SdkConsentParamsSchema = z.stringbool()
export const PathIdParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const PathVersionParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const NameParamsSchema = z.string()
export const PageParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const PerPageParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const JobTriggerKindParamsSchema = z.string()
export const OrderDescParamsSchema = z.stringbool()
export const CreatedByParamsSchema = z.string()
export const LabelParamsSchema = z.string()
export const WorkerParamsSchema = z.string()
export const ParentJobParamsSchema = z.uuid()
export const WorkerTagParamsSchema = z.string()
export const CacheTtlParamsSchema = z.string()
export const RunRetryParamsSchema = z.string()
export const NewJobIdParamsSchema = z.uuid()
export const IncludeHeaderParamsSchema = z.string()
export const QueueLimitParamsSchema = z.string()
export const SkipPreprocessorParamsSchema = z.stringbool()
export const PayloadParamsSchema = z.string()
export const ScriptStartPathParamsSchema = z.string()
export const SchedulePathParamsSchema = z.string()
export const TriggerPathParamsSchema = z.string()
export const ScriptExactPathParamsSchema = z.string()
export const ScriptExactHashParamsSchema = z.string()
export const CreatedBeforeParamsSchema = z.iso.datetime({ offset: true })
export const CreatedAfterParamsSchema = z.iso.datetime({ offset: true })
export const StartedBeforeParamsSchema = z.iso.datetime({ offset: true })
export const StartedAfterParamsSchema = z.iso.datetime({ offset: true })
export const BeforeParamsSchema = z.iso.datetime({ offset: true })
export const CompletedBeforeParamsSchema = z.iso.datetime({ offset: true })
export const CompletedAfterParamsSchema = z.iso.datetime({ offset: true })
export const CreatedAfterQueueParamsSchema = z.iso.datetime({ offset: true })
export const CreatedBeforeQueueParamsSchema = z.iso.datetime({ offset: true })
export const SuccessParamsSchema = z.stringbool()
export const ScheduledForBeforeNowParamsSchema = z.stringbool()
export const SuspendedParamsSchema = z.stringbool()
export const RunningParamsSchema = z.stringbool()
export const AllowWildcardsParamsSchema = z.stringbool()
export const ArgsFilterParamsSchema = z.string()
export const TagParamsSchema = z.string()
export const ResultFilterParamsSchema = z.string()
export const AfterParamsSchema = z.iso.datetime({ offset: true })
export const UsernameParamsSchema = z.string()
export const OperationParamsSchema = z.string()
export const ResourceNameParamsSchema = z.string()
export const ActionKindParamsSchema = z.enum(['Create', 'Update', 'Delete', 'Execute'])
export const JobKindsParamsSchema = z.string()
export const RunnableIdParamsSchema = z.string()
export const RunnableTypeQueryParamsSchema = RunnableTypeSchema
export const InputIdParamsSchema = z.string()
export const GetStartedParamsSchema = z.stringbool()
export const ConcurrencyIdParamsSchema = z.string()
export const RunnableKindParamsSchema = z.enum(['script', 'flow'])

export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
export const CookieAuthSecurityScheme = { type: 'apiKey', in: 'cookie', name: 'token' }

export const getVersionHandler = defineHandler({})

export const getClientIpHandler = defineHandler({})

export const getHealthStatusHandler = defineHandler({
  query: z.object({ force: z.stringbool().default(false).exactOptional() }),
  response: HealthStatusResponseSchema,
})

export const getHealthDetailedHandler = defineHandler({ response: DetailedHealthResponseSchema })

export const getUptodateHandler = defineHandler({})

export const getEeLicenseHandler = defineHandler({})

export const getDocsSearchHandler = defineHandler({
  query: z.object({ query: z.string() }),
  response: z.object({
    text: z.string().meta({ description: 'Model-ready rendering of the results' }),
    results: z.array(
      z.object({
        url: z.string(),
        title: z.string(),
        score: z.int(),
        snippets: z.array(z.string()),
      }),
    ),
  }),
})

export const getDocsPageHandler = defineHandler({
  query: z.object({ url: z.string(), section: z.string().exactOptional() }),
  response: z.object({ text: z.string(), source_url: z.string() }),
})

export const getOpenapiYamlHandler = defineHandler({})

export const getWWorkspaceAuditGetIdHandler = defineHandler({
  param: z.object({
    workspace: z.string(),
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: AuditLogSchema,
})

export const getWWorkspaceAuditListHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    before: z.iso.datetime({ offset: true }).exactOptional(),
    after: z.iso.datetime({ offset: true }).exactOptional(),
    username: z.string().exactOptional(),
    operation: z.string().exactOptional(),
    operations: z.string().exactOptional(),
    exclude_operations: z.string().exactOptional(),
    resource: z.string().exactOptional(),
    action_kind: z.enum(['Create', 'Update', 'Delete', 'Execute']).exactOptional(),
    before_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    before_id_timestamp: z.iso.datetime({ offset: true }).exactOptional(),
    all_workspaces: z.stringbool().exactOptional(),
    job_id: z.uuid().exactOptional(),
  }),
  response: z.array(AuditLogSchema),
})

export const getWWorkspaceTrashListHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({
    item_kind: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(TrashItemSchema),
})

export const getWWorkspaceTrashGetIdHandler = defineHandler({
  param: z.object({
    workspace: z.string(),
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: TrashItemWithDataSchema,
})

export const postWWorkspaceTrashRestoreIdHandler = defineHandler({
  param: z.object({
    workspace: z.string(),
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const deleteWWorkspaceTrashDeleteIdHandler = defineHandler({
  param: z.object({
    workspace: z.string(),
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const postWWorkspaceTrashEmptyHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
})

export const getWWorkspaceUsersGetUsernameHandler = defineHandler({
  param: z.object({ workspace: z.string(), username: z.string() }),
  response: UserSchema,
})

export const postWWorkspaceUsersUpdateUsernameHandler = defineHandler({
  param: z.object({ workspace: z.string(), username: z.string() }),
  json: EditWorkspaceUserSchema,
})

export const getWWorkspaceUsersIsOwnerPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  response: z.boolean(),
})

export const deleteWWorkspaceUsersDeleteUsernameHandler = defineHandler({
  param: z.object({ workspace: z.string(), username: z.string() }),
})

export const getWWorkspaceUsersOffboardPreviewUsernameHandler = defineHandler({
  param: z.object({ workspace: z.string(), username: z.string() }),
  response: OffboardPreviewSchema,
})

export const postWWorkspaceUsersOffboardUsernameHandler = defineHandler({
  param: z.object({ workspace: z.string(), username: z.string() }),
  json: OffboardRequestSchema,
  response: OffboardResponseSchema,
})

export const postWWorkspaceUsersConvertToGroupUsernameHandler = defineHandler({
  param: z.object({ workspace: z.string(), username: z.string() }),
})

export const getWWorkspaceWorkspacesGetAsSuperadminHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  response: WorkspaceSchema,
})

export const postWWorkspaceWorkspacesCreateWorkspaceForkBranchHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: CreateWorkspaceForkSchema,
  response: z.array(z.uuid()),
})

export const postWWorkspaceWorkspacesCreateForkHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({ background: z.stringbool().exactOptional() }),
  json: CreateWorkspaceForkSchema,
})

export const getWWorkspaceWorkspacesForkCreationStatusCreationIdHandler = defineHandler({
  param: z.object({ workspace: z.string(), creation_id: z.uuid() }),
  response: z.object({
    status: z.enum(['running', 'completed', 'failed']),
    step: z
      .string()
      .meta({ description: 'the part of the copy a running fork is in' })
      .exactOptional(),
    error: z.string().exactOptional(),
  }),
})

export const postWWorkspaceWorkspacesAttachDevWorkspaceHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({
    dev_workspace_id: z.string(),
    lock_prod_deploy: z.boolean().exactOptional(),
    lock_prod_forking: z.boolean().exactOptional(),
    dev_workspace_label: z
      .enum(['dev', 'qa', 'test', 'uat', 'staging', 'demo', 'sandbox', 'preprod'])
      .meta({
        description:
          "Environment label; also names the branch the dev workspace deploys to. Omitted defaults to 'dev'",
      })
      .exactOptional(),
  }),
})

export const postWWorkspaceWorkspacesDetachDevWorkspaceHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({ dev_workspace_id: z.string() }),
})

export const getWWorkspaceWorkspacesGetDevWorkspaceHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  response: z
    .object({
      id: z.string(),
      name: z.string(),
      dev_workspace_label: z
        .string()
        .nullable()
        .meta({ description: "Environment label, e.g. 'dev' or 'staging'; null defaults to 'dev'" })
        .exactOptional(),
    })
    .nullable(),
})

export const getWWorkspaceUsersWhoamiHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  response: UserSchema,
})

export const postWWorkspaceGithubAppTokenHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({ job_token: z.string() }),
  response: z.object({ token: z.string() }),
})

export const getWWorkspaceGithubAppRepoArchivePathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  query: z.object({ ref: z.string().exactOptional() }),
})

export const postWWorkspaceGithubAppInstallFromWorkspaceHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({
    source_workspace_id: z
      .string()
      .meta({ description: 'The ID of the workspace containing the installation to copy' }),
    installation_id: z.number().meta({ description: 'The ID of the GitHub installation to copy' }),
  }),
})

export const deleteWWorkspaceGithubAppInstallationInstallationIdHandler = defineHandler({
  param: z.object({ workspace: z.string(), installation_id: z.coerce.bigint().pipe(z.int64()) }),
})

export const getWWorkspaceGithubAppExportInstallationIdHandler = defineHandler({
  param: z.object({
    workspace: z.string(),
    installationId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({ jwt_token: z.string().exactOptional() }),
})

export const postWWorkspaceGithubAppImportHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({ jwt_token: z.string() }),
})

export const postWWorkspaceGitSyncGitlabProjectsHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({
    base_url: z.string().meta({ description: 'The GitLab instance, e.g. https://gitlab.com' }),
    token: z
      .string()
      .meta({
        description:
          'A project access token with the api scope, or a group token that reaches the project',
      }),
    search: z
      .string()
      .meta({ description: 'Narrow the list to projects matching this text' })
      .exactOptional(),
  }),
  response: z.array(GitlabProjectSchema),
})

export const getWWorkspaceGitSyncCredentialOriginHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({ path: z.string() }),
  response: z.object({
    origin: z.enum(['held', 'borrowed']).exactOptional(),
    provider: z.literal('gitlab').exactOptional(),
  }),
})

export const postWWorkspaceGitSyncCredentialHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({
    repo_url: z
      .string()
      .meta({
        description:
          'The repository the credential is for, and the key it is stored under. It is served for this repository and no other, so repointing a resource elsewhere cannot carry the token along.',
      }),
    token: z.string().meta({ description: 'The access token, as pasted' }),
  }),
})

export const postWWorkspaceGithubAppGhesInstallationCallbackHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({
    installation_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The GitHub App installation ID from GHES' }),
  }),
})

export const postWWorkspaceWorkspacesInviteUserHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({
    email: z.string(),
    is_admin: z.boolean(),
    operator: z
      .boolean()
      .meta({ description: 'Legacy role selector, true for the `operator` role.' })
      .exactOptional(),
    role: z
      .string()
      .meta({
        description:
          "The workspace role to give, one of the workspace's roles. Wins over `operator`.",
      })
      .exactOptional(),
    parent_workspace_id: z.string().nullable().exactOptional(),
  }),
})

export const postWWorkspaceWorkspacesAddUserHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({
    email: z.string(),
    is_admin: z.boolean(),
    username: z.string().exactOptional(),
    operator: z
      .boolean()
      .meta({ description: 'Legacy role selector, true for the `operator` role.' })
      .exactOptional(),
    role: z
      .string()
      .meta({
        description:
          "The workspace role to give, one of the workspace's roles. Wins over `operator`.",
      })
      .exactOptional(),
  }),
})

export const postWWorkspaceWorkspacesCreateServiceAccountHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({
    username: z.string(),
    is_admin: z
      .boolean()
      .meta({
        description:
          'Grant the service account workspace admin. Defaults to false. Cannot be combined with operator=true.',
      })
      .exactOptional(),
    operator: z
      .boolean()
      .meta({
        description:
          'Make the service account an operator. Defaults to true for backward compatibility. Set to false to count as a developer (1 seat) instead of 0.5 seat.',
      })
      .exactOptional(),
    add_to_deployers: z
      .boolean()
      .meta({
        description:
          'Add the service account to the workspace `wm_deployers` group on creation. Recommended when the account will be used as a CLI sync / CI deploy identity so it can deploy on behalf of other users.',
      })
      .exactOptional(),
  }),
})

export const postWWorkspaceUsersImpersonateServiceAccountHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({ username: z.string() }),
})

export const postWWorkspaceUsersExitImpersonationHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({ token: z.string() }),
})

export const postWWorkspaceWorkspacesDeleteInviteHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({ email: z.string(), is_admin: z.boolean(), operator: z.boolean() }),
})

export const postWWorkspaceWorkspacesArchiveHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
})

export const postWWorkspaceWorkspacesLeaveHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
})

export const getWWorkspaceWorkspacesGetWorkspaceNameHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
})

export const postWWorkspaceWorkspacesChangeWorkspaceNameHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z
    .looseObject({ new_name: z.string().exactOptional() })
    .refine((val) => ['username'].every((key) => key in val)),
})

export const postWWorkspaceWorkspacesChangeWorkspaceIdHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z
    .looseObject({ new_id: z.string().exactOptional(), new_name: z.string().exactOptional() })
    .refine((val) => ['username'].every((key) => key in val)),
})

export const postWWorkspaceWorkspacesChangeWorkspaceColorHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({ color: z.string().exactOptional() }),
})

export const getWWorkspaceUsersWhoisUsernameHandler = defineHandler({
  param: z.object({ workspace: z.string(), username: z.string() }),
  response: UserSchema,
})

export const postWWorkspaceWorkspacesOperatorSettingsHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: OperatorSettingsSchema,
})

export const getWWorkspaceWorkspacesRolesHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  response: WorkspaceRolesSchema,
})

export const postWWorkspaceWorkspacesRoleOverridesHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: RoleOverridesSchema,
})

export const getWWorkspaceWorkspacesCompareTargetWorkspaceIdHandler = defineHandler({
  param: z.object({ workspace: z.string(), target_workspace_id: z.string() }),
  response: WorkspaceComparisonSchema,
})

export const postWWorkspaceWorkspacesSeedFullDiffTargetWorkspaceIdHandler = defineHandler({
  param: z.object({ workspace: z.string(), target_workspace_id: z.string() }),
  response: z.object({
    candidates: z
      .int()
      .meta({ description: 'Number of candidate items the comparison will evaluate' }),
    scanned_at: z.iso.datetime({ offset: true }),
  }),
})

export const postWWorkspaceWorkspacesResetDiffTallyForkWorkspaceIdHandler = defineHandler({
  param: z.object({ workspace: z.string(), fork_workspace_id: z.string() }),
  response: z.any(),
})

export const getWWorkspaceWorkspacesListPendingInvitesHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  response: z.array(WorkspaceInviteSchema),
})

export const getWWorkspaceWorkspacesGetPublicSettingsHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  response: z.object({
    workspace_id: z.string(),
    slack_name: z.string().exactOptional(),
    slack_team_id: z.string().exactOptional(),
    teams_team_id: z.string().exactOptional(),
    teams_team_name: z.string().exactOptional(),
    teams_team_guid: z.string().exactOptional(),
    large_file_storage: LargeFileStorageSchema.exactOptional(),
    datatable: DataTableSettingsSchema.exactOptional(),
    deploy_ui: WorkspaceDeployUISettingsSchema.exactOptional(),
    mute_critical_alerts: z.boolean().exactOptional(),
    add_admins_and_developers_to_forks: z
      .boolean()
      .meta({
        description:
          'Whether every new fork of this workspace starts with its admins and developers as members, keeping their role.',
      }),
  }),
})

export const getWWorkspaceWorkspacesGetSettingsHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  response: z.object({
    workspace_id: z.string().exactOptional(),
    slack_name: z.string().exactOptional(),
    slack_team_id: z.string().exactOptional(),
    slack_command_script: z.string().exactOptional(),
    slack_oauth_client_id: z.string().exactOptional(),
    slack_oauth_client_secret: z.string().exactOptional(),
    teams_team_id: z.string().exactOptional(),
    teams_command_script: z.string().exactOptional(),
    teams_team_name: z.string().exactOptional(),
    teams_team_guid: z.string().exactOptional(),
    auto_invite: AutoInviteConfigSchema.exactOptional(),
    plan: z.string().exactOptional(),
    customer_id: z.string().exactOptional(),
    webhook: z.string().exactOptional(),
    webhook_events: z
      .array(WorkspaceWebhookEventTypeSchema)
      .meta({ description: 'event types the webhook is sent; absent sends every event' })
      .exactOptional(),
    ai_config: AIConfigSchema.exactOptional(),
    error_handler: ErrorHandlerConfigSchema.exactOptional(),
    success_handler: SuccessHandlerConfigSchema.exactOptional(),
    variable_expiration_handler: VariableExpirationHandlerConfigSchema.exactOptional(),
    large_file_storage: LargeFileStorageSchema.exactOptional(),
    ducklake: DucklakeSettingsSchema.exactOptional(),
    dbt_warehouses: DbtWarehousesSchema.exactOptional(),
    datatable: DataTableSettingsSchema.exactOptional(),
    git_sync: WorkspaceGitSyncSettingsSchema.exactOptional(),
    deploy_ui: WorkspaceDeployUISettingsSchema.exactOptional(),
    default_app: z.string().exactOptional(),
    default_scripts: WorkspaceDefaultScriptsSchema.exactOptional(),
    mute_critical_alerts: z.boolean().exactOptional(),
    color: z.string().exactOptional(),
    operator_settings: OperatorSettingsSchema.exactOptional(),
    public_app_execution_limit_per_minute: z
      .int()
      .meta({
        description:
          'Rate limit for public app executions per minute per server. NULL or 0 means disabled.',
      })
      .exactOptional(),
    error_handler_fallback_to_instance_alerts: z
      .boolean()
      .meta({
        description:
          'Report failed jobs to the instance critical alert channels when no workspace error handler is set.',
      })
      .exactOptional(),
    guest_jwt_public_key: z
      .string()
      .meta({
        description:
          'PEM public key a guest JWT (`jwt_guest_`) is verified against for this workspace. Mutually exclusive with `guest_jwt_jwks_url`.',
      })
      .exactOptional(),
    guest_jwt_jwks_url: z
      .string()
      .meta({
        description:
          'JWKS URL a guest JWT (`jwt_guest_`) is verified against for this workspace. Mutually exclusive with `guest_jwt_public_key`.',
      })
      .exactOptional(),
    add_admins_and_developers_to_forks: z
      .boolean()
      .meta({
        description:
          'Whether every new fork of this workspace starts with its admins and developers as members, keeping their role.',
      })
      .exactOptional(),
  }),
})

export const getWWorkspaceWorkspacesGetDeployToHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  response: z.object({ deploy_to: z.string().exactOptional() }),
})

export const getWWorkspaceRemoteDeployTargetHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  response: RemoteDeployStatusSchema,
})

export const postWWorkspaceRemoteDeployTargetHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({ target: RemoteDeployTargetSchema.exactOptional() }),
})

export const postWWorkspaceRemoteDeployConnectHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({ token: z.string(), target: RemoteDeployTargetSchema }),
  response: RemoteDeployConnectionSchema,
})

export const postWWorkspaceRemoteDeployDisconnectHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
})

export const getWWorkspaceWorkspacesIsPremiumHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  response: z.boolean(),
})

export const getWWorkspaceWorkspacesBillableSeatsHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  response: z.object({
    developers: z
      .int()
      .meta({
        description:
          "Omitted when the seats counted are another workspace's, as they are for a fork resolving to its billing root.",
      })
      .exactOptional(),
    operators: z
      .int()
      .meta({
        description:
          "Omitted when the seats counted are another workspace's, as they are for a fork resolving to its billing root.",
      })
      .exactOptional(),
    service_accounts: z
      .int()
      .meta({
        description:
          "Enabled service accounts, half a seat each like operators. Omitted when the seats counted are another workspace's, as they are for a fork resolving to its billing root.",
      })
      .exactOptional(),
    seats: z.int(),
  }),
})

export const getWWorkspaceWorkspacesPremiumInfoHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({ skip_subscription_fetch: z.stringbool().exactOptional() }),
  response: z.object({
    premium: z.boolean(),
    usage: z.number().exactOptional(),
    owner: z.string(),
    status: z.string().exactOptional(),
    is_past_due: z.boolean(),
    is_canceled: z
      .boolean()
      .meta({
        description:
          'the team plan was canceled this month; it stays premium until the month ends, capped at max_tolerated_executions',
      })
      .exactOptional(),
    max_tolerated_executions: z.number().exactOptional(),
  }),
})

export const getWWorkspaceWorkspacesThresholdAlertHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  response: z.object({
    threshold_alert_amount: z.number().exactOptional(),
    last_alert_sent: z.iso.datetime({ offset: true }).exactOptional(),
  }),
})

export const postWWorkspaceWorkspacesThresholdAlertHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({ threshold_alert_amount: z.number().exactOptional() }),
})

export const postWWorkspaceWorkspacesRebuildDependencyMapHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
})

export const getWWorkspaceWorkspacesGetDependentsImportedPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), imported_path: z.string() }),
  response: z.array(DependencyDependentSchema),
})

export const getWWorkspaceWorkspacesGetImportsImporterPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), importer_path: z.string() }),
  response: z.array(z.string()),
})

export const postWWorkspaceWorkspacesGetDependentsAmountsHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.array(z.string()),
  response: z.array(DependentsAmountSchema),
})

export const getWWorkspaceWorkspacesGetDependencyMapHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  response: z.array(DependencyMapSchema),
})

export const postWWorkspaceWorkspacesEditSlackCommandHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({ slack_command_script: z.string().exactOptional() }),
})

export const getWWorkspaceWorkspacesSlackOauthConfigHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  response: z.object({
    slack_oauth_client_id: z.string().nullable().exactOptional(),
    slack_oauth_client_secret: z
      .string()
      .nullable()
      .meta({ description: 'Masked with *** if set' })
      .exactOptional(),
    slack_signing_secret: z
      .string()
      .nullable()
      .meta({ description: 'Masked with *** if set' })
      .exactOptional(),
  }),
})

export const postWWorkspaceWorkspacesSlackOauthConfigHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({ slack_oauth_client_id: z.string(), slack_oauth_client_secret: z.string() }),
})

export const deleteWWorkspaceWorkspacesSlackOauthConfigHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
})

export const postWWorkspaceWorkspacesSlackSigningSecretHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({ slack_signing_secret: z.string().nullable().exactOptional() }),
})

export const postWWorkspaceWorkspacesEditTeamsCommandHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({ slack_command_script: z.string().exactOptional() }),
})

export const getWWorkspaceWorkspacesAvailableTeamsIdsHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({ search: z.string().exactOptional(), next_link: z.string().exactOptional() }),
  response: z.object({
    teams: z
      .array(
        z.object({ team_name: z.string().exactOptional(), team_id: z.string().exactOptional() }),
      )
      .exactOptional(),
    total_count: z
      .int()
      .meta({ description: 'Total number of teams across all pages' })
      .exactOptional(),
    per_page: z
      .int()
      .meta({ description: 'Number of teams per page (configurable via TEAMS_PER_PAGE env var)' })
      .exactOptional(),
    next_link: z
      .string()
      .nullable()
      .meta({ description: 'URL to fetch next page of results. Null if no more pages.' })
      .exactOptional(),
  }),
})

export const getWWorkspaceWorkspacesAvailableTeamsChannelsHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({ team_id: z.string() }),
  response: z.object({
    channels: z
      .array(
        z.object({
          channel_name: z.string().exactOptional(),
          channel_id: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    total_count: z.int().exactOptional(),
  }),
})

export const postWWorkspaceWorkspacesConnectTeamsHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({ team_id: z.string().exactOptional(), team_name: z.string().exactOptional() }),
})

export const postWWorkspaceWorkspacesConnectSlackHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({
    bot_token: z
      .string()
      .meta({ description: 'xoxb-... bot token obtained at api.slack.com/apps' }),
    team_id: z.string(),
    team_name: z.string(),
  }),
})

export const postWWorkspaceWorkspacesRunSlackMessageTestJobHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({
    hub_script_path: z.string().exactOptional(),
    channel: z.string().exactOptional(),
    test_msg: z.string().exactOptional(),
  }),
})

export const postWWorkspaceWorkspacesRunTeamsMessageTestJobHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({
    hub_script_path: z.string().exactOptional(),
    channel: z.string().exactOptional(),
    test_msg: z.string().exactOptional(),
  }),
})

export const postWWorkspaceWorkspacesEditAutoInviteHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({
    operator: z.boolean().exactOptional(),
    role: z
      .string()
      .meta({
        description:
          "The workspace role to give, one of the workspace's roles. Wins over `operator`.",
      })
      .exactOptional(),
    invite_all: z.boolean().exactOptional(),
    auto_add: z.boolean().exactOptional(),
  }),
})

export const postWWorkspaceWorkspacesEditInstanceGroupsHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({
    groups: z.array(z.string()).exactOptional(),
    roles: z.record(z.string(), z.string()).exactOptional(),
  }),
})

export const postWWorkspaceWorkspacesEditWebhookHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({
    webhook: z
      .string()
      .meta({ description: 'the URL to POST events to. Omitted or empty removes the webhook.' })
      .exactOptional(),
    events: z
      .array(WorkspaceWebhookEventTypeSchema)
      .nullable()
      .meta({
        description:
          'event types to send, at least one. Omitted keeps the stored filter, null sends every event.\n',
      })
      .exactOptional(),
  }),
})

export const postWWorkspaceWorkspacesEditCopilotConfigHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: AIConfigSchema,
  response: z.object({
    effective_ai_config: AIConfigSchema,
    has_instance_ai_config: z.boolean(),
    uses_instance_ai_config: z.boolean(),
    instance_ai_summary: InstanceAISummarySchema.exactOptional(),
  }),
})

export const getWWorkspaceWorkspacesSettingsDocumentHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({ secrets: z.enum(['redacted', 'encrypted']).exactOptional() }),
  response: z.any(),
})

export const postWWorkspaceWorkspacesSettingsDocumentHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({
    document: z
      .any()
      .meta({
        description:
          'The settings to apply, in the layout of the document. A secret given as `__SENSITIVE_AND_UNCHANGED__` keeps its stored value; one prefixed with `$encrypted:` is decrypted with the workspace key.',
      }),
    replace: z
      .boolean()
      .meta({
        description:
          'Clear the settings `wmill sync push` clears when settings.yaml omits them. Otherwise a setting the document omits is left as it is.',
      })
      .exactOptional(),
    dry_run: z
      .boolean()
      .meta({ description: 'Only compute the changes, without applying them.' })
      .exactOptional(),
  }),
  response: z.object({
    changes: z.array(z.object({ key: z.string(), before: z.any(), after: z.any() })),
    applied: z.boolean(),
    warnings: z.array(z.string()).exactOptional(),
  }),
})

export const getWWorkspaceWorkspacesGetCopilotSettingsStateHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  response: z.object({
    has_instance_ai_config: z.boolean(),
    uses_instance_ai_config: z.boolean(),
    instance_ai_summary: InstanceAISummarySchema.exactOptional(),
  }),
})

export const getWWorkspaceWorkspacesGetCopilotInfoHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  response: AIConfigSchema,
})

export const postWWorkspaceWorkspacesEditErrorHandlerHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: EditErrorHandlerSchema,
})

export const postWWorkspaceWorkspacesEditVariableExpirationHandlerHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: EditVariableExpirationHandlerSchema,
})

export const postWWorkspaceWorkspacesEditSuccessHandlerHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: EditSuccessHandlerSchema,
})

export const postWWorkspaceWorkspacesEditLargeFileStorageConfigHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({ large_file_storage: LargeFileStorageSchema.exactOptional() }),
  response: z.any(),
})

export const postWWorkspaceWorkspacesEditDbtWarehousesHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({ dbt_warehouses: DbtWarehousesSchema.exactOptional() }),
  response: z.any(),
})

export const postWWorkspaceDbtRunProgressHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.array(
    z.object({
      asset_path: z.string(),
      status: z.string(),
      row_count: z.int().exactOptional(),
      error: z.string().exactOptional(),
    }),
  ),
})

export const getWWorkspaceDbtWarehouseNameHandler = defineHandler({
  param: z.object({ workspace: z.string(), name: z.string() }),
  response: DbtWarehouseConnectionSchema,
})

export const getWWorkspaceDbtWarehouseExistsNameHandler = defineHandler({
  param: z.object({ workspace: z.string(), name: z.string() }),
})

export const getWWorkspaceWorkspacesListDucklakesHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  response: z.array(z.string()),
})

export const getWWorkspaceDataMetricsListHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({
    table: z.string().exactOptional(),
    path_prefix: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    cursor_table: z.string().exactOptional(),
    cursor_kind: z.string().exactOptional(),
    cursor_name: z.string().exactOptional(),
    cursor_script: z.string().exactOptional(),
  }),
  response: z.object({
    metrics: z.array(DataMetricSchema),
    next_cursor: z
      .object({
        table_path: z.string(),
        kind: z.string(),
        name: z.string(),
        script_path: z.string(),
      })
      .meta({
        description:
          'Present when more rows may follow: pass its fields back as the `cursor_*` params. Absent means the catalog is exhausted.\n',
      })
      .exactOptional(),
  }),
})

export const getWWorkspaceWorkspacesListDatatablesHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  response: z.array(
    z.object({
      name: z.string(),
      resource_type: z.enum(['postgres', 'instance', 'external_instance']),
      resource_path: z.string(),
      governing_workspace_id: z.string().exactOptional(),
      database_workspace_id: z
        .string()
        .meta({
          description:
            'The workspace owning the database this entry points at, when it is not this workspace.',
        })
        .exactOptional(),
      permissioned: z.boolean(),
    }),
  ),
})

export const getWWorkspaceWorkspacesDatatablePermissionsDatatableNameHandler = defineHandler({
  param: z.object({ workspace: z.string(), datatable_name: z.string() }),
  response: DatatablePermissionsSchema,
})

export const postWWorkspaceWorkspacesDatatablePermissionsDatatableNameHandler = defineHandler({
  param: z.object({ workspace: z.string(), datatable_name: z.string() }),
  json: z.object({
    permissioned: z.boolean(),
    default_role: z
      .string()
      .meta({
        description:
          "The id of one of `roles`, `admin` (the default), or `$none` for no default role: a connection that names no role then holds its viewer's roles only.",
      })
      .exactOptional(),
    roles: z.array(DatatableRoleTenantsSchema).exactOptional(),
  }),
})

export const getWWorkspaceWorkspacesDatatableAclDatatableNameHandler = defineHandler({
  param: z.object({ workspace: z.string(), datatable_name: z.string() }),
  query: z.object({
    kind: z.enum(['database', 'schema', 'table']),
    schema: z.string().exactOptional(),
    table: z.string().exactOptional(),
  }),
  response: DatatableAclInfoSchema,
})

export const postWWorkspaceWorkspacesDatatableAclDatatableNamePlanHandler = defineHandler({
  param: z.object({ workspace: z.string(), datatable_name: z.string() }),
  json: AclChangeRequestSchema,
  response: AclPlanSchema,
})

export const postWWorkspaceWorkspacesDatatableAclDatatableNameApplyHandler = defineHandler({
  param: z.object({ workspace: z.string(), datatable_name: z.string() }),
  json: AclChangeRequestSchema,
})

export const getWWorkspaceWorkspacesDatatableUsableRolesDatatableNameHandler = defineHandler({
  param: z.object({ workspace: z.string(), datatable_name: z.string() }),
  response: z.object({
    permissioned: z.boolean(),
    roles: z.array(z.string()),
    default_role: z.string(),
  }),
})

export const getWWorkspaceWorkspacesListDatatableSchemasHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  response: z.array(DataTableSchemaSchema),
})

export const getWWorkspaceWorkspacesTestDatatableConnectionDatatableNameHandler = defineHandler({
  param: z.object({ workspace: z.string(), datatable_name: z.string() }),
  response: z.object({
    user: z.string(),
    schema: z.string().nullable(),
    can_create_table: z.boolean(),
    can_create_schema: z.boolean(),
    migrations_table_exists: z.boolean(),
    suggested_grants: z.array(z.string()),
    suggested_search_path: z.string().exactOptional(),
  }),
})

export const getWWorkspaceWorkspacesListDatatableTablesHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({
    datatable_name: z.string().exactOptional(),
    role_for: z.string().exactOptional(),
    role: z.string().exactOptional(),
  }),
  response: z.array(DataTableTablesSchema),
})

export const getWWorkspaceWorkspacesGetDatatableTableSchemaHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({
    datatable_name: z.string(),
    schema_name: z.string(),
    table_name: z.string(),
    role: z.string().exactOptional(),
  }),
  response: DataTableTableSchemaSchema,
})

export const postWWorkspaceWorkspacesEditDucklakeConfigHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({ settings: DucklakeSettingsSchema }),
  response: z.any(),
})

export const postWWorkspaceWorkspacesEditDatatableConfigHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({
    settings: DataTableSettingsSchema,
    renames: z
      .array(z.object({ from: z.string(), to: z.string() }))
      .meta({ description: 'data tables renamed in this save, so their migrations cascade' })
      .exactOptional(),
    deleted_datatables: z
      .array(z.string())
      .meta({ description: 'data tables removed in this save, so their migrations are deleted' })
      .exactOptional(),
  }),
  response: z.object({
    stranded_references: z
      .array(z.object({ workspace_id: z.string(), datatable: z.string() }))
      .meta({
        description:
          'Data tables in other workspaces that were governed by one this save deleted and no longer resolve.',
      })
      .exactOptional(),
  }),
})

export const postWWorkspaceWorkspacesRunDatatableMigrationsDatatableNameHandler = defineHandler({
  param: z.object({ workspace: z.string(), datatable_name: z.string() }),
  query: z.object({
    up_to: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    only: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    schema: z.string().exactOptional(),
  }),
  response: z.object({
    applied: z.array(
      z.object({
        version: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        name: z.string(),
      }),
    ),
  }),
})

export const postWWorkspaceWorkspacesRollbackDatatableMigrationsDatatableNameHandler =
  defineHandler({
    param: z.object({ workspace: z.string(), datatable_name: z.string() }),
    query: z.object({ only: z.coerce.bigint().pipe(z.int64()).exactOptional() }),
    response: z.object({
      rolled_back: z.array(
        z.object({
          version: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
          name: z.string(),
        }),
      ),
    }),
  })

export const getWWorkspaceWorkspacesListDatatableMigrationsHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  response: z.array(DatatableMigrationSchema),
})

export const getWWorkspaceWorkspacesDatatableMigrationsStatusDatatableNameHandler = defineHandler({
  param: z.object({ workspace: z.string(), datatable_name: z.string() }),
  response: z.object({
    enabled: z.boolean(),
    migrations: z.array(DatatableMigrationWithStatusSchema),
    error: z.string().exactOptional(),
  }),
})

export const postWWorkspaceWorkspacesEnableDatatableMigrationsDatatableNameHandler = defineHandler({
  param: z.object({ workspace: z.string(), datatable_name: z.string() }),
})

export const postWWorkspaceWorkspacesDisableDatatableMigrationsDatatableNameHandler = defineHandler(
  { param: z.object({ workspace: z.string(), datatable_name: z.string() }) },
)

export const postWWorkspaceWorkspacesCreateDatatableMigrationDatatableNameHandler = defineHandler({
  param: z.object({ workspace: z.string(), datatable_name: z.string() }),
  json: z.object({ name: z.string(), code_up: z.string(), code_down: z.string().exactOptional() }),
  response: DatatableMigrationSchema,
})

export const deleteWWorkspaceWorkspacesDeleteDatatableMigrationDatatableNameTimestampHandler =
  defineHandler({
    param: z.object({
      workspace: z.string(),
      datatable_name: z.string(),
      timestamp: z.coerce.bigint().pipe(z.int64()),
    }),
  })

export const postWWorkspaceWorkspacesUpsertDatatableMigrationDatatableNameHandler = defineHandler({
  param: z.object({ workspace: z.string(), datatable_name: z.string() }),
  json: z.object({
    timestamp: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    name: z.string(),
    code_up: z.string(),
    code_down: z.string().exactOptional(),
  }),
})

export const postWWorkspaceWorkspacesGenerateInitialDatatableMigrationDatatableNameHandler =
  defineHandler({
    param: z.object({ workspace: z.string(), datatable_name: z.string() }),
    response: DatatableMigrationSchema,
  })

export const postWWorkspaceWorkspacesCreatePgDatabaseHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({
    source: z
      .string()
      .meta({
        description:
          "Datatable source to determine connection info: 'datatable://name' or '$res:path'",
      }),
    target_dbname: z.string().meta({ description: 'Name for the new database' }),
  }),
})

export const postWWorkspaceWorkspacesDropForkedDatatableDatabasesHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({ datatable_names: z.array(z.string()) }),
  response: z.array(z.string()),
})

export const postWWorkspaceWorkspacesDropForkedDucklakeNamespacesHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  response: z.array(z.string()),
})

export const postWWorkspaceWorkspacesImportPgDatabaseHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({
    source: z.string().meta({ description: "Source database: 'datatable://name' or '$res:path'" }),
    target: z.string().meta({ description: "Target database: 'datatable://name' or '$res:path'" }),
    target_dbname_override: z
      .string()
      .meta({ description: 'Override the target database name' })
      .exactOptional(),
    fork_behavior: z.enum(['schema_only', 'schema_and_data', 'keep_original']),
  }),
})

export const postWWorkspaceWorkspacesExportPgSchemaHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({
    source: z.string().meta({ description: "Source database: 'datatable://name' or '$res:path'" }),
  }),
})

export const postWWorkspaceWorkspacesGetDatatableFullSchemaHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({
    source: z.string().meta({ description: "Source datatable, e.g. 'datatable://main'" }),
  }),
  response: z.record(
    z.string(),
    z.record(
      z.string(),
      z.object({
        name: z.string(),
        columns: z.array(
          z.object({
            name: z.string(),
            datatype: z.string(),
            primary_key: z.boolean().exactOptional(),
            default_value: z.string().exactOptional(),
            nullable: z.boolean().exactOptional(),
          }),
        ),
        foreign_keys: z.array(
          z.object({
            target_table: z.string().exactOptional(),
            columns: z.array(
              z.object({
                source_column: z.string().exactOptional(),
                target_column: z.string().exactOptional(),
              }),
            ),
            on_delete: z.string(),
            on_update: z.string(),
            fk_constraint_name: z.string().exactOptional(),
          }),
        ),
        pk_constraint_name: z.string().exactOptional(),
      }),
    ),
  ),
})

export const getWWorkspaceWorkspacesGitSyncEnabledHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  response: z.object({
    enabled: z.boolean().exactOptional(),
    reason: z.string().nullable().exactOptional(),
    max_repos: z.int().nullable().exactOptional(),
    user_count: z.int().nullable().exactOptional(),
    max_users: z.int().nullable().exactOptional(),
  }),
})

export const getWWorkspaceWorkspacesGitSyncDeployModeHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({ branch: z.string().exactOptional() }),
  response: z.object({
    configured: z
      .boolean()
      .meta({ description: 'At least one git-sync repository is configured.' }),
    deploy_on_push: z
      .boolean()
      .meta({
        description:
          'True means a `git push` is confirmed to deploy via auto-pull: exactly one licensed, deliverable repository tracks the branch. False is *not confirmed* rather than a definite no — it also covers unlicensed, ambiguous (several repos track it), and conservative false-negatives; determine the deploy path another way (CI `git push`, or `wmill sync push`).',
      }),
  }),
})

export const postWWorkspaceWorkspacesEditGitSyncConfigHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({ git_sync_settings: WorkspaceGitSyncSettingsSchema.exactOptional() }),
  response: z.any(),
})

export const postWWorkspaceWorkspacesEditGitSyncRepositoryHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({
    git_repo_resource_path: z
      .string()
      .meta({ description: 'The resource path of the git repository to update' }),
    repository: GitRepositorySettingsSchema,
  }),
  response: z.any(),
})

export const deleteWWorkspaceWorkspacesDeleteGitSyncRepositoryHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({
    git_repo_resource_path: z
      .string()
      .meta({ description: 'The resource path of the git repository to delete' }),
  }),
  response: z.any(),
})

export const postWWorkspaceWorkspacesEditDeployUiConfigHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({ deploy_ui_settings: WorkspaceDeployUISettingsSchema.exactOptional() }),
  response: z.any(),
})

export const postWWorkspaceWorkspacesEditDefaultAppHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({ default_app_path: z.string().exactOptional() }),
})

export const postWWorkspaceWorkspacesEditAddAdminsAndDevelopersToForksHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({ add_admins_and_developers_to_forks: z.boolean() }),
})

export const postWWorkspaceWorkspacesEditGuestJwtKeyHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({
    public_key: z
      .string()
      .meta({ description: 'A PEM public key (RS or ES family).' })
      .exactOptional(),
    jwks_url: z
      .string()
      .meta({ description: 'A JWKS URL whose keys are fetched and refreshed.' })
      .exactOptional(),
  }),
})

export const getWWorkspaceWorkspacesGuestUsageHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  response: GuestUsageSchema,
})

export const getWWorkspaceWorkspacesDefaultScriptsHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  response: WorkspaceDefaultScriptsSchema,
})

export const postWWorkspaceWorkspacesDefaultScriptsHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: WorkspaceDefaultScriptsSchema,
})

export const postWWorkspaceWorkspacesSetEnvironmentVariableHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({
    name: z
      .string()
      .meta({
        description:
          'Environment variable name. New names must be a plain JS identifier (matching ^[A-Za-z_$][A-Za-z0-9_$]*$) since the name is spliced into the NativeTS/Bun worker prologue; otherwise the request is rejected with 400. Existing names can still be updated regardless of shape.',
      }),
    value: z.string().exactOptional(),
  }),
})

export const getWWorkspaceWorkspacesEncryptionKeyHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  response: z.object({ key: z.string() }),
})

export const postWWorkspaceWorkspacesEncryptionKeyHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({ new_key: z.string(), skip_reencrypt: z.boolean().exactOptional() }),
})

export const getWWorkspaceWorkspacesDefaultAppHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  response: z.object({
    default_app_path: z.string().exactOptional(),
    default_app_raw: z.boolean().exactOptional(),
  }),
})

export const getWWorkspaceWorkspacesUsageHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
})

export const getWWorkspaceWorkspacesUsedTriggersHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  response: z.object({
    http_routes_used: z.boolean(),
    websocket_used: z.boolean(),
    kafka_used: z.boolean(),
    nats_used: z.boolean(),
    postgres_used: z.boolean(),
    mqtt_used: z.boolean(),
    amqp_used: z.boolean(),
    gcp_used: z.boolean(),
    azure_used: z.boolean(),
    sqs_used: z.boolean(),
    email_used: z.boolean(),
    nextcloud_used: z.boolean(),
    google_used: z.boolean(),
    github_used: z.boolean(),
  }),
})

export const getWWorkspaceUsersListHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  response: z.array(UserSchema),
})

export const getWWorkspaceUsersListAddableHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({
    search: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(z.object({ email: z.string(), username: z.string().exactOptional() })),
})

export const getWWorkspaceUsersListUsageHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  response: z.array(UserUsageSchema),
})

export const getWWorkspaceUsersListUsernamesHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  response: z.array(z.string()),
})

export const getWWorkspaceUsersUsernameToEmailUsernameHandler = defineHandler({
  param: z.object({ workspace: z.string(), username: z.string() }),
})

export const postWWorkspaceOidcTokenAudienceHandler = defineHandler({
  param: z.object({ workspace: z.string(), audience: z.string() }),
  query: z.object({
    expires_in: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
  }),
})

export const postWWorkspaceVariablesCreateHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({ already_encrypted: z.stringbool().exactOptional() }),
  json: CreateVariableSchema,
})

export const postWWorkspaceVariablesEncryptHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.string(),
})

export const getWWorkspaceVariablesExternalSecretPrefixesHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  response: z.array(z.string()),
})

export const deleteWWorkspaceVariablesDeletePathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
})

export const deleteWWorkspaceVariablesDeleteBulkHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({ paths: z.array(z.string()) }),
  response: z.array(z.string()),
})

export const postWWorkspaceVariablesUpdatePathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  query: z.object({ already_encrypted: z.stringbool().exactOptional() }),
  json: EditVariableSchema,
})

export const getWWorkspaceVariablesGetPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  query: z.object({
    decrypt_secret: z.stringbool().exactOptional(),
    include_encrypted: z.stringbool().exactOptional(),
    get_draft: z.stringbool().exactOptional(),
  }),
  response: z.intersection(ListableVariableSchema, UserDraftOverlaySchema),
})

export const getWWorkspaceVariablesGetValuePathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  query: z.object({ allow_cache: z.stringbool().exactOptional() }),
  response: z.string(),
})

export const getWWorkspaceVariablesExistsPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  response: z.boolean(),
})

export const getWWorkspaceVariablesListHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({
    path_start: z.string().exactOptional(),
    path: z.string().exactOptional(),
    description: z.string().exactOptional(),
    value: z.string().exactOptional(),
    broad_filter: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    label: z.string().exactOptional(),
    include_draft_only: z.stringbool().exactOptional(),
  }),
  response: z.array(ListableVariableSchema),
})

export const getWWorkspaceVariablesListContextualHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  response: z.array(ContextualVariableSchema),
})

export const getWWorkspaceWorkspacesGetSecondaryStorageNamesHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({ include_default: z.stringbool().default(false).exactOptional() }),
  response: z.array(z.string()),
})

export const getWWorkspaceWorkspacesCriticalAlertsHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1)
      .meta({ description: 'The page number to retrieve (minimum value is 1)' })
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(100),
      )
      .default(10)
      .meta({ description: 'Number of alerts per page (maximum is 100)' })
      .exactOptional(),
    acknowledged: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Filter by acknowledgment status; true for acknowledged, false for unacknowledged, and omit for all alerts',
          }),
      )
      .exactOptional(),
  }),
  response: z.object({
    alerts: z.array(CriticalAlertSchema).exactOptional(),
    total_rows: z
      .int()
      .meta({ description: 'Total number of rows matching the query.', examples: [100] })
      .exactOptional(),
    total_pages: z
      .int()
      .meta({ description: 'Total number of pages based on the page size.', examples: [10] })
      .exactOptional(),
  }),
})

export const postWWorkspaceWorkspacesCriticalAlertsIdAcknowledgeHandler = defineHandler({
  param: z.object({
    workspace: z.string(),
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.string().meta({ examples: ['Critical alert acknowledged'] }),
})

export const postWWorkspaceWorkspacesCriticalAlertsAcknowledgeAllHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  response: z.string().meta({ examples: ['All unacknowledged critical alerts acknowledged'] }),
})

export const postWWorkspaceWorkspacesCriticalAlertsMuteHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({
    mute_critical_alerts: z
      .boolean()
      .meta({ description: 'Whether critical alerts should be muted.', examples: [true] })
      .exactOptional(),
  }),
  response: z
    .string()
    .meta({ examples: ['Updated mute critical alert UI settings for workspace: workspace_id'] }),
})

export const getWWorkspaceWorkspacesProtectionRulesHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  response: z.array(ProtectionRulesetSchema),
})

export const postWWorkspaceWorkspacesProtectionRulesHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({
    name: z
      .string()
      .meta({
        description: 'Unique name for the protection rule',
        examples: ['Production Protection'],
      }),
    rules: ProtectionRulesSchema,
    bypass_groups: RuleBypasserGroupsSchema,
    bypass_users: RuleBypasserUsersSchema,
    fork_role_mapping: ForkRoleMappingSchema.exactOptional(),
  }),
})

export const getWWorkspaceWorkspacesPasswordLoginMembersHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  response: z.array(
    z.object({ username: z.string(), email: z.string(), groups: z.array(z.string()) }),
  ),
})

export const postWWorkspaceWorkspacesProtectionRulesRuleNameHandler = defineHandler({
  param: z.object({ workspace: z.string(), rule_name: z.string() }),
  json: z.object({
    name: z
      .string()
      .meta({
        description:
          'New name for the rule. Omit, or pass the current name, to leave it unchanged. The reserved `dev_workspace_lock` rule cannot be renamed, nor can another rule be renamed onto it.',
      })
      .exactOptional(),
    rules: ProtectionRulesSchema,
    bypass_groups: RuleBypasserGroupsSchema,
    bypass_users: RuleBypasserUsersSchema,
    fork_role_mapping: ForkRoleMappingSchema.exactOptional(),
  }),
})

export const deleteWWorkspaceWorkspacesProtectionRulesRuleNameHandler = defineHandler({
  param: z.object({ workspace: z.string(), rule_name: z.string() }),
})

export const getWWorkspaceDeploymentRequestEligibleDeployersHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  response: z.array(DeploymentRequestEligibleDeployerSchema),
})

export const getWWorkspaceDeploymentRequestOpenHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  response: DeploymentRequestSchema.nullable(),
})

export const postWWorkspaceDeploymentRequestHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({
    assignees: z
      .array(z.string())
      .meta({ description: 'Usernames in the parent workspace. Must be admin or wm_deployers.' }),
  }),
  response: DeploymentRequestSchema,
})

export const postWWorkspaceDeploymentRequestIdCancelHandler = defineHandler({
  param: z.object({ workspace: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
})

export const postWWorkspaceDeploymentRequestIdCloseMergedHandler = defineHandler({
  param: z.object({ workspace: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
})

export const postWWorkspaceDeploymentRequestIdCommentHandler = defineHandler({
  param: z.object({ workspace: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
  json: z.object({
    body: z.string(),
    parent_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .exactOptional(),
    anchor_kind: z.string().nullable().exactOptional(),
    anchor_path: z.string().nullable().exactOptional(),
  }),
  response: DeploymentRequestCommentSchema,
})

export const postWWorkspaceWorkspacesLogFeatureUsageHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({
    events: z.array(
      z.object({
        feature: z.string(),
        kind: z.string(),
        key: z.string().exactOptional(),
        entity_id: z.string().exactOptional(),
        value: z.int().exactOptional(),
      }),
    ),
  }),
})

export const getWWorkspaceWorkspacesCloudQuotasHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  response: z.object({
    scripts: QuotaInfoSchema,
    flows: QuotaInfoSchema,
    apps: QuotaInfoSchema,
    variables: QuotaInfoSchema,
    resources: QuotaInfoSchema,
    forks: QuotaInfoSchema,
  }),
})

export const postWWorkspaceWorkspacesPruneVersionsHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({ resource_type: z.enum(['scripts', 'flows', 'apps', 'resources']) }),
  response: z.object({ pruned: z.int() }),
})

export const getWWorkspaceWorkspacesListWsSpecificHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  response: z.array(z.object({ item_kind: z.string(), path: z.string() })),
})

export const getWWorkspaceWorkspacesListWsSpecificVersionsHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({ kind: z.enum(['resource', 'variable']), path: z.string() }),
  response: z.array(z.string()),
})

export const postWWorkspaceWorkspacesSetWsSpecificHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({
    item_kind: z.enum(['resource', 'variable']),
    path: z.string(),
    value: z.boolean(),
  }),
})

export const postWWorkspaceWorkspacesPublicAppRateLimitHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({
    public_app_execution_limit_per_minute: z
      .int()
      .meta({
        description:
          'Rate limit for public app executions per minute per server. NULL or 0 to disable.',
        examples: [100],
      })
      .exactOptional(),
  }),
  response: z
    .string()
    .meta({ examples: ['Updated public app rate limit for workspace: workspace_id'] }),
})

export const postWWorkspaceOauthConnectSlackCallbackHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({ code: z.string(), state: z.string() }),
})

export const postWWorkspaceOauthCreateAccountHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({
    refresh_token: z
      .string()
      .meta({
        description:
          'OAuth refresh token. For authorization_code flow, this contains the actual refresh token. For client_credentials flow, this must be set to an empty string.',
      }),
    expires_in: z.int(),
    client: z.string(),
    grant_type: z.string().default('authorization_code').exactOptional(),
    cc_client_id: z
      .string()
      .meta({
        description:
          'OAuth client ID for resource-level credentials (client_credentials flow only)',
      })
      .exactOptional(),
    cc_client_secret: z
      .string()
      .meta({
        description:
          'OAuth client secret for resource-level credentials (client_credentials flow only)',
      })
      .exactOptional(),
    cc_instance: z
      .string()
      .meta({
        description:
          'Instance name for built-in providers whose client-credentials token URL is instance-templated; substituted into the fixed-host registry template server-side (client_credentials flow only). The token URL is never caller-supplied.',
      })
      .exactOptional(),
    cc_token_url: z
      .string()
      .meta({
        description:
          'Bring-your-own token endpoint override (client_credentials flow only). Only honored together with cc_client_id/cc_client_secret and mutually exclusive with cc_instance; ignored/rejected on the shared-instance path.',
      })
      .exactOptional(),
    mcp_server_url: z
      .string()
      .meta({ description: 'MCP server URL for MCP OAuth token refresh' })
      .exactOptional(),
    scopes: z
      .array(z.string())
      .meta({
        description: 'OAuth scopes to use for token refresh. Overrides instance-level scopes.',
      })
      .exactOptional(),
    variable: CreateVariableSchema.meta({
      description:
        "The variable holding this account's access token. It is created with the account, in one transaction and with the same checks as createVariable, and linked to it so it refreshes through it.",
    }).exactOptional(),
    is_workspace_integration: z
      .boolean()
      .meta({
        description:
          "Issued by the workspace's own OAuth app, with `client` naming its service (google, github, nextcloud).",
      })
      .exactOptional(),
    replace: z
      .boolean()
      .meta({
        description:
          'Reconnect: swap the token and account of the existing variable at variable.path in place, keeping its sharing and description.',
      })
      .exactOptional(),
  }),
})

export const postWWorkspaceOauthConnectClientCredentialsClientHandler = defineHandler({
  param: z.object({ workspace: z.string(), client: z.string() }),
  json: z.object({
    scopes: z.array(z.string()).exactOptional(),
    cc_client_id: z
      .string()
      .meta({
        description:
          "OAuth client ID. Omit to use the credentials configured on the provider's instance OAuth entry.",
      })
      .exactOptional(),
    cc_client_secret: z
      .string()
      .meta({
        description:
          "OAuth client secret. Omit to use the credentials configured on the provider's instance OAuth entry.",
      })
      .exactOptional(),
    cc_instance: z
      .string()
      .meta({
        description:
          'Instance name for built-in providers whose client-credentials token URL is instance-templated; substituted into the fixed-host registry template server-side. The token URL is never caller-supplied.',
      })
      .exactOptional(),
    cc_token_url: z
      .string()
      .meta({
        description:
          'Bring-your-own token endpoint override. Only honored together with cc_client_id/cc_client_secret and mutually exclusive with cc_instance; rejected on the shared-instance path.',
      })
      .exactOptional(),
  }),
  response: TokenResponseSchema,
})

export const postWWorkspaceOauthRefreshTokenIdHandler = defineHandler({
  param: z.object({
    workspace: z.string(),
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: z.object({ path: z.string() }),
})

export const postWWorkspaceOauthDisconnectIdHandler = defineHandler({
  param: z.object({
    workspace: z.string(),
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const postWWorkspaceOauthDisconnectSlackHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
})

export const postWWorkspaceOauthDisconnectTeamsHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
})

export const postWWorkspaceResourcesCreateHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({
    update_if_exists: z.stringbool().exactOptional(),
    skip_ci_tests: z.stringbool().exactOptional(),
  }),
  json: CreateResourceSchema,
})

export const deleteWWorkspaceResourcesDeletePathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
})

export const deleteWWorkspaceResourcesDeleteBulkHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({ paths: z.array(z.string()) }),
  response: z.array(z.string()),
})

export const postWWorkspaceResourcesUpdatePathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  query: z.object({ skip_ci_tests: z.stringbool().exactOptional() }),
  json: EditResourceSchema,
})

export const postWWorkspaceResourcesUpdateValuePathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  json: z.object({ value: z.any().exactOptional() }),
})

export const getWWorkspaceResourcesHistoryPPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  response: z.object({ versions: z.array(ResourceVersionSchema), versioned: z.boolean() }),
})

export const deleteWWorkspaceResourcesHistoryPPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
})

export const getWWorkspaceResourcesHistoryVIdHandler = defineHandler({
  param: z.object({ workspace: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
  response: z.intersection(
    ResourceVersionSchema,
    z.object({ value: z.any().exactOptional(), missing_references: z.array(z.string()) }),
  ),
})

export const postWWorkspaceResourcesHistoryRestoreVIdHandler = defineHandler({
  param: z.object({ workspace: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
})

export const getWWorkspaceResourcesGetPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  query: z.object({ get_draft: z.stringbool().exactOptional() }),
  response: z.intersection(ListableResourceSchema, UserDraftOverlaySchema),
})

export const getWWorkspaceResourcesGetValueInterpolatedPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  query: z.object({
    job_id: z.uuid().exactOptional(),
    allow_cache: z.stringbool().exactOptional(),
  }),
  response: z.any(),
})

export const getWWorkspaceResourcesGetValuePathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  response: z.any(),
})

export const getWWorkspaceResourcesGitCommitHashPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  query: z.object({ git_ssh_identity: z.string().exactOptional() }),
  response: z.object({
    commit_hash: z.string().meta({ description: 'Latest commit hash from git ls-remote' }),
  }),
})

export const getWWorkspaceResourcesExistsPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  response: z.boolean(),
})

export const getWWorkspaceResourcesListHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    resource_type: z.string().exactOptional(),
    resource_type_exclude: z.string().exactOptional(),
    path_start: z.string().exactOptional(),
    path: z.string().exactOptional(),
    description: z.string().exactOptional(),
    value: z.string().exactOptional(),
    broad_filter: z.string().exactOptional(),
    label: z.string().exactOptional(),
    include_draft_only: z.stringbool().exactOptional(),
    starred_only: z.stringbool().exactOptional(),
  }),
  response: z.array(ListableResourceSchema),
})

export const getWWorkspaceResourcesListSearchHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  response: z.array(
    z.object({
      path: z.string(),
      value: z
        .string()
        .meta({
          description:
            'pretty-printed JSON rendering of the resource value, capped at 4000 characters — a search preview, not the value itself (use get_value for that)',
        }),
      truncated: z.boolean().meta({ description: 'whether value was cut short by that cap' }),
    }),
  ),
})

export const postWWorkspaceResourcesMcpToolsPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  response: z.array(
    z.object({
      name: z.string(),
      description: z.string().exactOptional(),
      inputSchema: z.object({}),
      annotations: z
        .object({
          title: z.string().exactOptional(),
          readOnlyHint: z.boolean().exactOptional(),
          destructiveHint: z.boolean().exactOptional(),
          idempotentHint: z.boolean().exactOptional(),
          openWorldHint: z.boolean().exactOptional(),
        })
        .exactOptional(),
    }),
  ),
})

export const postWWorkspaceResourcesMcpCallToolPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  json: z.object({
    tool: z.string(),
    arguments: z.object({}).exactOptional(),
    read_only: z
      .boolean()
      .meta({
        description:
          "set when the caller ran the tool without asking the user to\nconfirm it; the call is refused unless the server's live\nlisting marks the tool read-only\n",
      })
      .exactOptional(),
  }),
  response: z.object({
    content: z.array(z.object({})).exactOptional(),
    structuredContent: z.object({}).exactOptional(),
    isError: z.boolean().exactOptional(),
  }),
})

export const getWWorkspaceResourcesListNamesNameHandler = defineHandler({
  param: z.object({ workspace: z.string(), name: z.string() }),
  response: z.array(z.object({ name: z.string(), path: z.string() })),
})

export const postWWorkspaceResourcesTypeCreateHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: ResourceTypeSchema,
})

export const getWWorkspaceResourcesFileResourceTypeToFileExtMapHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  response: z.record(
    z.string(),
    z.object({
      format_extension: z.string().nullable().exactOptional(),
      is_fileset: z.boolean().exactOptional(),
    }),
  ),
})

export const deleteWWorkspaceResourcesTypeDeletePathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
})

export const postWWorkspaceResourcesTypeUpdatePathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  json: EditResourceTypeSchema,
})

export const getWWorkspaceResourcesTypeGetPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  response: ResourceTypeSchema,
})

export const getWWorkspaceResourcesTypeExistsPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  response: z.boolean(),
})

export const getWWorkspaceResourcesTypeListHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  response: z.array(ResourceTypeSchema),
})

export const getWWorkspaceResourcesTypeListnamesHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  response: z.array(z.string()),
})

export const getWWorkspaceResourcesTypeResourceCountsHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  response: z.array(z.object({ resource_type: z.string(), count: z.int() })),
})

export const getWWorkspaceResourcesTypeHubInfoHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  response: z.array(
    z.object({
      name: z.string(),
      app: z
        .string()
        .meta({
          description:
            'the integration the resource type belongs to, which is not always its own name',
        }),
      picks: z.int(),
    }),
  ),
})

export const postWWorkspaceResourcesTypeHubPickNameHandler = defineHandler({
  param: z.object({ workspace: z.string(), name: z.string() }),
  response: z.object({ success: z.boolean() }),
})

export const getWWorkspaceNpmProxyConfigHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  response: z.object({ registry_configured: z.boolean() }),
})

export const getWWorkspaceNpmProxyMetadataPackageHandler = defineHandler({
  param: z.object({ workspace: z.string(), package: z.string() }),
  response: z.object({
    tags: z.record(z.string(), z.string()).exactOptional(),
    versions: z.array(z.string()).exactOptional(),
  }),
})

export const getWWorkspaceNpmProxyResolvePackageHandler = defineHandler({
  param: z.object({ workspace: z.string(), package: z.string() }),
  query: z.object({ tag: z.string().exactOptional() }),
  response: z.object({ version: z.string().nullable().exactOptional() }),
})

export const getWWorkspaceNpmProxyFiletreePackageVersionHandler = defineHandler({
  param: z.object({ workspace: z.string(), package: z.string(), version: z.string() }),
  response: z.object({
    default: z.string().exactOptional(),
    files: z.array(z.object({ name: z.string().exactOptional() })).exactOptional(),
  }),
})

export const getWWorkspaceNpmProxyFilePackageVersionFilepathHandler = defineHandler({
  param: z.object({
    workspace: z.string(),
    package: z.string(),
    version: z.string(),
    filepath: z.string(),
  }),
})

export const getWWorkspaceNpmProxyTarballPackageVersionHandler = defineHandler({
  param: z.object({ workspace: z.string(), package: z.string(), version: z.string() }),
})

export const getWWorkspaceEmbeddingsQueryResourceTypesHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({
    text: z.string(),
    limit: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
  }),
  response: z.array(
    z.object({ name: z.string(), score: z.number(), schema: z.any().exactOptional() }),
  ),
})

export const getWWorkspaceScriptsListSearchHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  response: z.array(z.object({ path: z.string(), content: z.string() })),
})

export const getWWorkspaceScriptsListHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    order_desc: z.stringbool().exactOptional(),
    created_by: z.string().exactOptional(),
    path_start: z.string().exactOptional(),
    path_exact: z.string().exactOptional(),
    first_parent_hash: z.string().exactOptional(),
    last_parent_hash: z.string().exactOptional(),
    parent_hash: z.string().exactOptional(),
    show_archived: z.stringbool().exactOptional(),
    include_without_main: z.stringbool().exactOptional(),
    include_draft_only: z.stringbool().exactOptional(),
    is_template: z.stringbool().exactOptional(),
    kinds: z.string().exactOptional(),
    starred_only: z.stringbool().exactOptional(),
    with_deployment_msg: z.stringbool().exactOptional(),
    languages: z.string().exactOptional(),
    without_description: z.stringbool().exactOptional(),
    dedicated_worker: z.stringbool().exactOptional(),
    label: z.string().exactOptional(),
  }),
  response: z.array(ListableScriptSchema),
})

export const getWWorkspaceScriptsListPathsHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
})

export const getWWorkspaceDraftsListHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({
    all_users: z.stringbool().exactOptional(),
    compare_to_workspace: z.string().exactOptional(),
  }),
  response: z.array(
    z.object({
      kind: UserDraftItemKindSchema,
      path: z.string(),
      summary: z
        .string()
        .meta({
          description:
            "Best-effort, read from the draft JSON's `summary` field when the editor shape carries one, or its `description` for an agent's draft.",
        })
        .exactOptional(),
      draft_path: z
        .string()
        .meta({
          description:
            "User-typed friendly path from the draft JSON's `draft_path`, when set and different from the storage path (e.g. a never-deployed item parked at `u/{user}/draft_{uuid}`).",
        })
        .exactOptional(),
      resource_type: z
        .string()
        .meta({
          description:
            "A `resource` draft's type, the deployed row's when there is one, else the one the draft names. `ai_agent` marks an agent's draft.",
        })
        .exactOptional(),
      draft_only: z
        .boolean()
        .meta({
          description: 'No deployed counterpart exists at this path — the draft is the whole item.',
        }),
      legacy_draft: z
        .boolean()
        .meta({
          description:
            'The listed draft is a legacy workspace-level row (email NULL) predating the per-user drafts migration. Only true when no per-user draft exists at this path.',
        }),
      created_at: z.iso.datetime({ offset: true }),
      can_write: z
        .boolean()
        .meta({
          description:
            'Whether the current user may deploy/discard this draft (same check the deploy/discard endpoints enforce).',
        }),
      mine: z
        .boolean()
        .meta({
          description:
            "The row belongs to the current user (own draft or the legacy no-owner row) and is therefore actionable. Always true in the default listing; with `all_users=true`, other users' rows are false (view-only).",
        }),
      unchanged_from_parent: z
        .boolean()
        .meta({
          description:
            "Only present when `compare_to_workspace` was passed. True when this draft is identical to the parent's draft at the same path/kind/owner (cloned in on fork and never edited here).",
        })
        .exactOptional(),
      draft_users: z
        .array(z.object({ username: z.string().nullable().exactOptional() }))
        .meta({
          description:
            "Draft authors at this (path, kind) — the legacy NULL-email row surfaced as a null username.\nPopulated only for the shared full-page-editor kinds (script/flow/app/raw_app); omitted for\ndrawer kinds, which keep their drafts private. Feeds the Draft badge's owner-avatar circles.\n",
        })
        .exactOptional(),
    }),
  ),
})

export const getWWorkspaceDraftsGetKindPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), kind: UserDraftItemKindSchema, path: z.string() }),
  query: z.object({ username: z.string().exactOptional() }),
  response: z.object({ value: z.any(), created_at: z.iso.datetime({ offset: true }) }),
})

export const getWWorkspaceDraftsGetOwnKindPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), kind: UserDraftItemKindSchema, path: z.string() }),
  response: z.object({ value: z.any(), created_at: z.iso.datetime({ offset: true }) }).nullable(),
})

export const postWWorkspaceDraftsUpdateKindPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), kind: UserDraftItemKindSchema, path: z.string() }),
  json: z.object({
    value: z
      .any()
      .nullable()
      .meta({
        description:
          'Draft content to save. `null` (or omitted) signals a delete — the row is removed under the same conflict rules.',
      })
      .exactOptional(),
    last_sync: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          "Server timestamp of the client's last known sync for this draft. Omit on first save.",
      })
      .exactOptional(),
    force: z
      .boolean()
      .meta({ description: 'Skip the conflict check and overwrite the server copy.' })
      .exactOptional(),
    legacy: z
      .boolean()
      .meta({
        description:
          "Delete-only. Target the legacy workspace-level row (email NULL) instead of the current user's row. Used to discard a legacy draft from the review page.",
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          "Upsert-only override for the stored creation timestamp. Normal saves omit it (stamped server-side); the localStorage→DB migration passes the draft's original write time so migrated drafts keep their age.",
      })
      .exactOptional(),
  }),
  response: z.object({
    status: z.enum(['saved', 'conflict']),
    current_timestamp: z.iso.datetime({ offset: true }),
    path: z
      .string()
      .meta({
        description:
          '`saved` only, upsert or delete: where the write landed. Differs from the URL path when the item had moved away from it; the editor follows it there. Absent when a delete found nothing to remove and the caller cannot read the path it moved to.',
      })
      .exactOptional(),
  }),
})

export const postWWorkspaceDraftsDeleteForUserKindPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), kind: UserDraftItemKindSchema, path: z.string() }),
  query: z.object({ username: z.string().exactOptional() }),
})

export const postWWorkspaceDraftsMoveKindPathHandler = defineHandler({
  param: z.object({
    workspace: z.string(),
    kind: z.enum(['script', 'flow', 'app', 'raw_app']),
    path: z.string(),
  }),
  json: z.object({
    new_path: z.string(),
    summary: z.string().meta({ description: "Also restate the draft's summary." }).exactOptional(),
  }),
})

export const postWWorkspaceDraftsTransferHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({
    target_workspace: z.string().exactOptional(),
    items: z.array(DraftItemRefSchema),
    remove_from_source: z.boolean().exactOptional(),
    replace_existing: z
      .boolean()
      .meta({
        description:
          "Overwrite the user's own drafts of `items` already in the target instead of returning them as conflicts.",
      })
      .exactOptional(),
  }),
  response: z.object({
    copied: z.array(DraftItemRefSchema),
    removed: z.array(DraftItemRefSchema),
    conflicts: z.array(DraftItemRefSchema),
  }),
})

export const postWWorkspaceDraftsMigrateLegacyKindPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), kind: UserDraftItemKindSchema, path: z.string() }),
  json: z.object({
    action: z
      .enum(['delete', 'assign_to_self'])
      .meta({ description: 'delete the legacy draft, or take ownership of it.' }),
  }),
})

export const postWWorkspaceScriptsCreateHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({ skip_ci_tests: z.stringbool().exactOptional() }),
  json: NewScriptSchema,
})

export const postWWorkspaceScriptsUpdatePathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  query: z.object({ skip_ci_tests: z.stringbool().exactOptional() }),
  json: NewScriptSchema,
})

export const postWWorkspaceScriptsToggleWorkspaceErrorHandlerPPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  json: z.object({ muted: z.boolean().exactOptional() }),
})

export const getWWorkspaceWorkersCustomTagsHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  response: z.array(z.string()),
})

export const postWWorkspaceWorkspaceDependenciesCreateHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: NewWorkspaceDependenciesSchema,
})

export const postWWorkspaceWorkspaceDependenciesArchiveLanguageHandler = defineHandler({
  param: z.object({ workspace: z.string(), language: ScriptLangSchema }),
  query: z.object({ name: z.string().exactOptional() }),
  response: z.any(),
})

export const postWWorkspaceWorkspaceDependenciesDeleteLanguageHandler = defineHandler({
  param: z.object({ workspace: z.string(), language: ScriptLangSchema }),
  query: z.object({ name: z.string().exactOptional() }),
  response: z.any(),
})

export const getWWorkspaceWorkspaceDependenciesListHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  response: z.array(WorkspaceDependenciesSchema),
})

export const getWWorkspaceWorkspaceDependenciesGetLatestLanguageHandler = defineHandler({
  param: z.object({ workspace: z.string(), language: ScriptLangSchema }),
  query: z.object({ name: z.string().exactOptional() }),
  response: WorkspaceDependenciesSchema,
})

export const postWWorkspaceScriptsArchivePPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
})

export const postWWorkspaceScriptsArchiveHHashHandler = defineHandler({
  param: z.object({ workspace: z.string(), hash: z.string() }),
  response: ScriptSchema,
})

export const postWWorkspaceScriptsDeleteHHashHandler = defineHandler({
  param: z.object({ workspace: z.string(), hash: z.string() }),
  response: ScriptSchema,
})

export const postWWorkspaceScriptsDeletePPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  query: z.object({ keep_captures: z.stringbool().exactOptional() }),
  response: z.string(),
})

export const deleteWWorkspaceScriptsDeleteBulkHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({ paths: z.array(z.string()) }),
  response: z.array(z.string()),
})

export const getWWorkspaceScriptsGetPPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  query: z.object({
    with_starred_info: z.stringbool().exactOptional(),
    get_draft: z.stringbool().exactOptional(),
  }),
  response: z.intersection(ScriptSchema, UserDraftOverlaySchema),
})

export const getWWorkspaceScriptsGetTriggersCountPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  response: TriggersCountSchema,
})

export const getWWorkspaceScriptsListTokensPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  response: z.array(TruncatedTokenSchema),
})

export const getWWorkspaceScriptsHistoryPPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(ScriptHistorySchema),
})

export const getWWorkspaceScriptsListPathsFromWorkspaceRunnablePathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  response: z.array(z.string()),
})

export const getWWorkspaceScriptsGetLatestVersionPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  response: ScriptHistorySchema,
})

export const postWWorkspaceScriptsHistoryUpdateHHashPPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), hash: z.string(), path: z.string() }),
  json: z.object({ deployment_msg: z.string().exactOptional() }),
})

export const getWWorkspaceScriptsListDedicatedWithDepsHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  response: z.array(
    z.object({
      path: z.string(),
      language: z.enum([
        'python3',
        'deno',
        'go',
        'bash',
        'powershell',
        'postgresql',
        'mysql',
        'bigquery',
        'snowflake',
        'mssql',
        'graphql',
        'nativets',
        'bun',
        'bunnative',
        'php',
        'rust',
        'ansible',
        'csharp',
        'oracledb',
        'duckdb',
        'java',
        'ruby',
      ]),
      workspace_dep_names: z.array(z.string()),
    }),
  ),
})

export const getWWorkspaceScriptsRawPPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
})

export const getWWorkspaceScriptsExistsPPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  response: z.boolean(),
})

export const getWWorkspaceScriptsGetHHashHandler = defineHandler({
  param: z.object({ workspace: z.string(), hash: z.string() }),
  query: z.object({
    with_starred_info: z.stringbool().exactOptional(),
    authed: z.stringbool().exactOptional(),
  }),
  response: ScriptSchema,
})

export const getWWorkspaceScriptsRawHPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
})

export const getWWorkspaceScriptsDeploymentStatusHHashHandler = defineHandler({
  param: z.object({ workspace: z.string(), hash: z.string() }),
  response: z.object({
    lock: z.string().exactOptional(),
    lock_error_logs: z.string().exactOptional(),
    job_id: z.uuid().exactOptional(),
  }),
})

export const getWWorkspaceScriptsCiTestResultsKindPathHandler = defineHandler({
  param: z.object({
    workspace: z.string(),
    kind: z.enum(['script', 'flow', 'resource']),
    path: z.string(),
  }),
  response: z.array(CiTestResultSchema),
})

export const postWWorkspaceScriptsCiTestResultsBatchHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({
    items: z.array(z.object({ path: z.string(), kind: z.enum(['script', 'flow', 'resource']) })),
  }),
  response: z.record(z.string(), z.array(CiTestResultSchema)),
})

export const postWWorkspaceScriptsTriggerCiTestsBatchHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({
    items: z.array(z.object({ path: z.string(), kind: z.enum(['script', 'flow', 'resource']) })),
    ignore_pending: z.boolean().exactOptional(),
  }),
  response: z.object({ pending: z.array(z.string()), job_ids: z.array(z.uuid()) }),
})

export const postWWorkspaceScriptsCheckSchemaContractsHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({
    language: ScriptLangSchema,
    content: z.string(),
    path: z
      .string()
      .meta({
        description:
          "The script's path. A `// materialize` that names no table writes the\ntable named after the script, so without it such a target is not checked.\n",
      })
      .exactOptional(),
  }),
  response: z.object({ warnings: z.array(ContractWarningSchema) }),
})

export const postWWorkspaceScriptsRawTempStoreHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.string(),
  response: z.string(),
})

export const postWWorkspaceScriptsRawTempDiffHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({
    scripts: z
      .record(z.string(), z.string())
      .meta({ description: 'map of script path to SHA256 content hash' }),
    workspace_deps: z
      .array(
        z.object({
          path: z.string().meta({ description: 'CLI path (e.g. dependencies/package.json)' }),
          language: ScriptLangSchema,
          name: z
            .string()
            .meta({ description: 'named workspace dependency (null for default)' })
            .exactOptional(),
          hash: z.string().meta({ description: 'SHA256 content hash' }),
        }),
      )
      .meta({ description: 'workspace dependencies to diff' })
      .exactOptional(),
  }),
  response: z.array(z.string()),
})

export const postWWorkspaceJobsListSelectedJobGroupsHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.array(z.uuid()),
})

export const postWWorkspaceJobsRunPPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  query: z.object({
    scheduled_for: z.iso.datetime({ offset: true }).exactOptional(),
    scheduled_in_secs: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip_preprocessor: z.stringbool().exactOptional(),
    parent_job: z.uuid().exactOptional(),
    tag: z.string().exactOptional(),
    cache_ttl: z.string().exactOptional(),
    job_id: z.uuid().exactOptional(),
    retry: z.string().exactOptional(),
    invisible_to_owner: z.stringbool().exactOptional(),
  }),
  json: ScriptArgsSchema,
})

export const getWWorkspaceJobsRunWaitResultPPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  query: z.object({
    parent_job: z.uuid().exactOptional(),
    tag: z.string().exactOptional(),
    cache_ttl: z.string().exactOptional(),
    job_id: z.uuid().exactOptional(),
    include_header: z.string().exactOptional(),
    queue_limit: z.string().exactOptional(),
    payload: z.string().exactOptional(),
    skip_preprocessor: z.stringbool().exactOptional(),
  }),
  response: z.any(),
})

export const postWWorkspaceJobsRunWaitResultPPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  query: z.object({
    parent_job: z.uuid().exactOptional(),
    tag: z.string().exactOptional(),
    cache_ttl: z.string().exactOptional(),
    job_id: z.uuid().exactOptional(),
    include_header: z.string().exactOptional(),
    queue_limit: z.string().exactOptional(),
    skip_preprocessor: z.stringbool().exactOptional(),
  }),
  json: ScriptArgsSchema,
  response: z.any(),
})

export const postWWorkspaceJobsRunWaitResultFPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  query: z.object({
    include_header: z.string().exactOptional(),
    queue_limit: z.string().exactOptional(),
    job_id: z.uuid().exactOptional(),
    skip_preprocessor: z.stringbool().exactOptional(),
    memory_id: z.string().exactOptional(),
    take_over: z.stringbool().exactOptional(),
  }),
  json: ScriptArgsSchema,
  response: z.any(),
})

export const getWWorkspaceJobsRunWaitResultFvVersionHandler = defineHandler({
  param: z.object({ workspace: z.string(), version: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    include_header: z.string().exactOptional(),
    queue_limit: z.string().exactOptional(),
    payload: z.string().exactOptional(),
    job_id: z.uuid().exactOptional(),
    skip_preprocessor: z.stringbool().exactOptional(),
    memory_id: z.string().exactOptional(),
    take_over: z.stringbool().exactOptional(),
  }),
  response: z.any(),
})

export const postWWorkspaceJobsRunWaitResultFvVersionHandler = defineHandler({
  param: z.object({ workspace: z.string(), version: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    include_header: z.string().exactOptional(),
    queue_limit: z.string().exactOptional(),
    job_id: z.uuid().exactOptional(),
    skip_preprocessor: z.stringbool().exactOptional(),
    memory_id: z.string().exactOptional(),
    take_over: z.stringbool().exactOptional(),
  }),
  json: ScriptArgsSchema,
  response: z.any(),
})

export const getWWorkspaceJobsRunAndStreamFPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  query: z.object({
    include_header: z.string().exactOptional(),
    queue_limit: z.string().exactOptional(),
    payload: z.string().exactOptional(),
    job_id: z.uuid().exactOptional(),
    skip_preprocessor: z.stringbool().exactOptional(),
    memory_id: z.string().exactOptional(),
    take_over: z.stringbool().exactOptional(),
    poll_delay_ms: z.coerce.bigint().pipe(z.int64()).exactOptional(),
  }),
})

export const postWWorkspaceJobsRunAndStreamFPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  query: z.object({
    include_header: z.string().exactOptional(),
    queue_limit: z.string().exactOptional(),
    job_id: z.uuid().exactOptional(),
    skip_preprocessor: z.stringbool().exactOptional(),
    memory_id: z.string().exactOptional(),
    take_over: z.stringbool().exactOptional(),
    poll_delay_ms: z.coerce.bigint().pipe(z.int64()).exactOptional(),
  }),
  json: ScriptArgsSchema,
})

export const getWWorkspaceJobsRunAndStreamFvVersionHandler = defineHandler({
  param: z.object({ workspace: z.string(), version: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    include_header: z.string().exactOptional(),
    queue_limit: z.string().exactOptional(),
    payload: z.string().exactOptional(),
    job_id: z.uuid().exactOptional(),
    skip_preprocessor: z.stringbool().exactOptional(),
    memory_id: z.string().exactOptional(),
    take_over: z.stringbool().exactOptional(),
    poll_delay_ms: z.coerce.bigint().pipe(z.int64()).exactOptional(),
  }),
})

export const postWWorkspaceJobsRunAndStreamFvVersionHandler = defineHandler({
  param: z.object({ workspace: z.string(), version: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    include_header: z.string().exactOptional(),
    queue_limit: z.string().exactOptional(),
    job_id: z.uuid().exactOptional(),
    skip_preprocessor: z.stringbool().exactOptional(),
    memory_id: z.string().exactOptional(),
    take_over: z.stringbool().exactOptional(),
    poll_delay_ms: z.coerce.bigint().pipe(z.int64()).exactOptional(),
  }),
  json: ScriptArgsSchema,
})

export const getWWorkspaceJobsRunAndStreamPPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  query: z.object({
    parent_job: z.uuid().exactOptional(),
    tag: z.string().exactOptional(),
    cache_ttl: z.string().exactOptional(),
    job_id: z.uuid().exactOptional(),
    include_header: z.string().exactOptional(),
    queue_limit: z.string().exactOptional(),
    payload: z.string().exactOptional(),
    skip_preprocessor: z.stringbool().exactOptional(),
    poll_delay_ms: z.coerce.bigint().pipe(z.int64()).exactOptional(),
  }),
})

export const postWWorkspaceJobsRunAndStreamPPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  query: z.object({
    parent_job: z.uuid().exactOptional(),
    tag: z.string().exactOptional(),
    cache_ttl: z.string().exactOptional(),
    job_id: z.uuid().exactOptional(),
    include_header: z.string().exactOptional(),
    queue_limit: z.string().exactOptional(),
    skip_preprocessor: z.stringbool().exactOptional(),
    poll_delay_ms: z.coerce.bigint().pipe(z.int64()).exactOptional(),
  }),
  json: ScriptArgsSchema,
})

export const getWWorkspaceJobsRunAndStreamHHashHandler = defineHandler({
  param: z.object({ workspace: z.string(), hash: z.string() }),
  query: z.object({
    parent_job: z.uuid().exactOptional(),
    tag: z.string().exactOptional(),
    cache_ttl: z.string().exactOptional(),
    job_id: z.uuid().exactOptional(),
    include_header: z.string().exactOptional(),
    queue_limit: z.string().exactOptional(),
    payload: z.string().exactOptional(),
    skip_preprocessor: z.stringbool().exactOptional(),
    poll_delay_ms: z.coerce.bigint().pipe(z.int64()).exactOptional(),
  }),
})

export const postWWorkspaceJobsRunAndStreamHHashHandler = defineHandler({
  param: z.object({ workspace: z.string(), hash: z.string() }),
  query: z.object({
    parent_job: z.uuid().exactOptional(),
    tag: z.string().exactOptional(),
    cache_ttl: z.string().exactOptional(),
    job_id: z.uuid().exactOptional(),
    include_header: z.string().exactOptional(),
    queue_limit: z.string().exactOptional(),
    skip_preprocessor: z.stringbool().exactOptional(),
    poll_delay_ms: z.coerce.bigint().pipe(z.int64()).exactOptional(),
  }),
  json: ScriptArgsSchema,
})

export const getWWorkspaceJobsResultByIdFlowJobIdNodeIdHandler = defineHandler({
  param: z.object({ workspace: z.string(), flow_job_id: z.string(), node_id: z.string() }),
  response: z.any(),
})

export const getWWorkspaceJobsFlowNestedApprovalsJobIdHandler = defineHandler({
  param: z.object({ workspace: z.string(), job_id: z.uuid() }),
  response: z.object({
    approvals: z.array(
      z.object({
        job_id: z.uuid().meta({ description: 'the nested run the step belongs to' }),
        subflows: z
          .array(z.string())
          .meta({
            description:
              "ids of the subflow steps leading to the nested run, outermost first. Step ids are unique across a flow, loop and branch steps included, so the first one (or the step itself) is a step of the flow run's own graph\n",
          }),
        step_id: z.string(),
        step_summary: z.string().exactOptional(),
        required_events: z
          .int()
          .meta({
            description:
              'approvals the step required; fewer approvers means it timed out and the flow continued\n',
          }),
        approvers: z.array(
          z.object({
            resume_id: z.int(),
            approver: z.string(),
            approved_at: z.iso.datetime({ offset: true }).exactOptional(),
            approved: z.boolean().exactOptional(),
          }),
        ),
      }),
    ),
    more: z
      .boolean()
      .meta({
        description:
          "more nested runs than are read, typically a loop with an approval in every iteration: their approvals are on those runs' own pages\n",
      }),
  }),
})

export const getWWorkspaceJobsFlowApprovalStepDetailJobIdStepIdHandler = defineHandler({
  param: z.object({ workspace: z.string(), job_id: z.uuid(), step_id: z.string() }),
  response: z.object({
    flow_id: z.uuid(),
    step_id: z.string(),
    status: z
      .enum(['not_reached', 'skipped', 'failed', 'waiting', 'resumed', 'not_resumed'])
      .meta({
        description:
          "not_reached: the step's own script has not finished yet. failed: the step failed before asking for approval. waiting: the run is suspended on this step. resumed: the run moved past this step. not_resumed: the run ended while waiting (denied, timed out or cancelled).\n",
      }),
    step_job: z
      .uuid()
      .meta({ description: 'the job of the approval step, once it ran' })
      .exactOptional(),
    step_summary: z.string().exactOptional(),
    required_events: z.int().meta({ description: 'number of approvals required to resume' }),
    timeout: z.int().meta({ description: 'seconds the run waits for approvals' }).exactOptional(),
    suspended_until: z.iso
      .datetime({ offset: true })
      .meta({ description: 'when the wait times out, while waiting' })
      .exactOptional(),
    form_schema: z.any().meta({ description: 'form schema for the approval step' }).exactOptional(),
    hide_cancel: z.boolean(),
    continue_on_disapprove_timeout: z.boolean(),
    skin: z.enum(['detailed', 'minimal']),
    approval_conditions: z
      .object({
        user_auth_required: z.boolean(),
        user_groups_required: z.array(z.string()),
        self_approval_disabled: z.boolean(),
      })
      .exactOptional(),
    can_approve: z
      .boolean()
      .meta({ description: 'whether the caller can approve, set only while waiting' })
      .exactOptional(),
    description: z
      .any()
      .meta({ description: "description returned by the approval step's script" })
      .exactOptional(),
    default_args: z
      .any()
      .meta({ description: "default form values returned by the approval step's script" })
      .exactOptional(),
    enums: z
      .any()
      .meta({ description: "form enums returned by the approval step's script" })
      .exactOptional(),
    approvals: z
      .array(
        z.object({
          resume_id: z.int(),
          approver: z.string(),
          approved: z.boolean().exactOptional(),
          value: z.any().exactOptional(),
          created_at: z.iso.datetime({ offset: true }).exactOptional(),
        }),
      )
      .meta({
        description:
          'approvals received. approved and value are known only while the run is live; a finished run keeps approver names and, for approvals recorded since it was kept, created_at.\n',
      }),
    error: z
      .any()
      .meta({ description: "the run's error, when status is not_resumed" })
      .exactOptional(),
  }),
})

export const getWWorkspaceJobsApprovalsWaitingHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  response: z.object({
    approvals: z
      .array(
        z.object({
          job_id: z
            .uuid()
            .meta({
              description:
                'the suspended flow run, the one its approval page takes: the root run, or the branch, loop or subflow run holding the approval step\n',
            }),
          flow_path: z.string().exactOptional(),
          flow_summary: z.string().exactOptional(),
          step_summary: z.string().exactOptional(),
          started_by: z.string(),
          created_at: z.iso.datetime({ offset: true }),
          approvals: z.int().meta({ description: 'approvals received so far' }),
          required_approvals: z.int(),
        }),
      )
      .meta({ description: 'the most recent of the listed runs, at most 100' }),
    total: z.int().meta({ description: 'how many runs are listed in all' }),
  }),
})

export const getWWorkspaceJobsJobViewTokenIdHandler = defineHandler({
  param: z.object({ workspace: z.string(), id: z.uuid() }),
})

export const getWWorkspaceJobsJobPublicViewTokenIdHandler = defineHandler({
  param: z.object({ workspace: z.string(), id: z.uuid() }),
})

export const getWWorkspaceFlowsListPathsHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
})

export const getWWorkspaceFlowsListSearchHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  response: z.array(z.object({ path: z.string(), value: z.any() })),
})

export const getWWorkspaceRunnablesListHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({
    order_by: z.enum(['updated', 'name']).exactOptional(),
    order_desc: z.stringbool().exactOptional(),
    kinds: z.string().exactOptional(),
    show_archived: z.stringbool().exactOptional(),
    include_without_main: z.stringbool().exactOptional(),
    path_start: z.string().exactOptional(),
    paths: z.string().exactOptional(),
    label: z.string().exactOptional(),
    search: z.string().exactOptional(),
    search_any_order: z.stringbool().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    cursor: z.string().exactOptional(),
    include_draft_only: z.stringbool().exactOptional(),
  }),
  response: z.object({
    items: z.array(RunnableItemSchema),
    next_cursor: z.string().exactOptional(),
  }),
})

export const getWWorkspaceRunnablesCountsHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({
    kinds: z.string().exactOptional(),
    include_without_main: z.stringbool().exactOptional(),
    include_draft_only: z.stringbool().exactOptional(),
  }),
  response: z.object({
    counts: z
      .record(z.string(), z.int())
      .meta({ description: 'owner prefix (f/<folder> or u/<user>) to count' }),
  }),
})

export const getWWorkspaceFlowsListHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    order_desc: z.stringbool().exactOptional(),
    created_by: z.string().exactOptional(),
    path_start: z.string().exactOptional(),
    path_exact: z.string().exactOptional(),
    show_archived: z.stringbool().exactOptional(),
    starred_only: z.stringbool().exactOptional(),
    include_draft_only: z.stringbool().exactOptional(),
    with_deployment_msg: z.stringbool().exactOptional(),
    without_description: z.stringbool().exactOptional(),
    dedicated_worker: z.stringbool().exactOptional(),
    label: z.string().exactOptional(),
  }),
  response: z.array(
    z.intersection(
      FlowSchema,
      z.object({
        draft_only: z.boolean().exactOptional(),
        chat_input_enabled: z
          .boolean()
          .meta({
            description:
              "`chat_input_enabled` of the flow's value,\nprojected so the list can mark flows that open\nas a chat. Omitted when the value has no such\nfield.\n",
          })
          .exactOptional(),
        is_draft: z
          .boolean()
          .meta({
            description:
              'True when the authed user has a draft for this\nflow — either no deployed row exists at this\npath (draft-only) or the user saved a per-user\ndraft on top of the deployed row.\n',
          })
          .exactOptional(),
        draft_path: z
          .string()
          .meta({
            description:
              "User-typed path the editor has staged but not\nyet deployed. Sourced from the draft JSON's\n`draft_path` field (the editor only writes it\nwhen the typed path differs from the deployed\none). Lets the home list render the meaningful\nname instead of the autogenerated\n`u/{user}/draft_{uuid}` URL path. Omitted when\nunchanged.\n",
          })
          .exactOptional(),
        draft_users: z
          .array(z.object({ username: z.string().nullable().exactOptional() }))
          .meta({
            description:
              "Workspace users (including the authed user, and\nthe legacy NULL-email row if any) who have a\nper-user draft at this path. Drives the home\npage's user-avatar circles inside the Draft\nbadge. Omitted when no drafts exist.\n",
          })
          .exactOptional(),
      }),
    ),
  ),
})

export const getWWorkspaceFlowsHistoryPPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(FlowVersionSchema),
})

export const getWWorkspaceFlowsGetLatestVersionPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  response: FlowVersionSchema,
})

export const getWWorkspaceFlowsListPathsFromWorkspaceRunnableRunnableKindPathHandler =
  defineHandler({
    param: z.object({
      workspace: z.string(),
      runnable_kind: z.enum(['script', 'flow']),
      path: z.string(),
    }),
    query: z.object({ match_path_start: z.stringbool().exactOptional() }),
    response: z.array(z.string()),
  })

export const getWWorkspaceFlowsListPathsLinkingAgentPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  response: z.array(z.string()),
})

export const getWWorkspaceFlowsGetVVersionHandler = defineHandler({
  param: z.object({
    workspace: z.string(),
    version: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  response: FlowSchema,
})

export const postWWorkspaceFlowsHistoryUpdateVVersionHandler = defineHandler({
  param: z.object({
    workspace: z.string(),
    version: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  json: z.object({ deployment_msg: z.string() }),
})

export const getWWorkspaceFlowsGetPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  query: z.object({
    with_starred_info: z.stringbool().exactOptional(),
    get_draft: z.stringbool().exactOptional(),
  }),
  response: z.intersection(FlowSchema, UserDraftOverlaySchema),
})

export const getWWorkspaceFlowsDeploymentStatusPPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  response: z.object({
    lock_error_logs: z.string().exactOptional(),
    job_id: z.uuid().exactOptional(),
  }),
})

export const getWWorkspaceFlowsGetTriggersCountPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  response: TriggersCountSchema,
})

export const getWWorkspaceFlowsListTokensPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  response: z.array(TruncatedTokenSchema),
})

export const postWWorkspaceFlowsToggleWorkspaceErrorHandlerPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  json: z.object({ muted: z.boolean().exactOptional() }),
})

export const getWWorkspaceFlowsExistsPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  response: z.boolean(),
})

export const postWWorkspaceFlowsCreateHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({ skip_ci_tests: z.stringbool().exactOptional() }),
  json: z.intersection(
    OpenFlowWPathSchema,
    z.object({
      deployment_message: z.string().exactOptional(),
      skip_draft_deletion: z
        .boolean()
        .meta({
          description:
            'When true (set by the CLI / git sync), deploying this flow does not delete an existing user draft at the same path.',
        })
        .exactOptional(),
    }),
  ),
})

export const postWWorkspaceFlowsUpdatePathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  query: z.object({ skip_ci_tests: z.stringbool().exactOptional() }),
  json: z.intersection(
    EditFlowSchema,
    z.object({
      deployment_message: z.string().exactOptional(),
      skip_draft_deletion: z
        .boolean()
        .meta({
          description:
            'When true (set by the CLI / git sync), deploying this flow does not delete an existing user draft at the same path.',
        })
        .exactOptional(),
    }),
  ),
})

export const postWWorkspaceFlowsArchivePathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  json: z.object({ archived: z.boolean().exactOptional() }),
})

export const deleteWWorkspaceFlowsDeletePathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  query: z.object({ keep_captures: z.stringbool().exactOptional() }),
})

export const getWWorkspaceFlowConversationsListHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    flow_path: z.string().exactOptional(),
    kind: z.enum(['test', 'deployed', 'all']).exactOptional(),
    mine: z.stringbool().exactOptional(),
  }),
  response: z.array(FlowConversationSchema),
})

export const getWWorkspaceSlackAgentsChannelsHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  response: z.array(SlackAgentChannelSchema),
})

export const getWWorkspaceSlackAgentsAvailableChannelsHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({ cursor: z.string().exactOptional() }),
  response: z.object({
    channels: z.array(z.object({ id: z.string(), name: z.string() })),
    next_cursor: z.string().exactOptional(),
  }),
})

export const getWWorkspaceSlackAgentsStatusHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  response: z.object({
    signing_secret_set: z
      .boolean()
      .meta({
        description:
          "agents answer in Slack only when the server has the Slack app's signing secret (SLACK_SIGNING_SECRET)",
      }),
  }),
})

export const getWWorkspaceSlackAgentsAgentChannelsPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  response: z.object({
    slack_team_name: z
      .string()
      .meta({ description: 'the connected Slack workspace; absent when Slack is not connected' })
      .exactOptional(),
    signing_secret_set: z
      .boolean()
      .meta({
        description:
          "agents answer in Slack only when the server has the Slack app's signing secret (SLACK_SIGNING_SECRET)",
      }),
    bot_name: z
      .string()
      .meta({ description: "the bot's Slack handle; absent when Slack can't be reached" })
      .exactOptional(),
    missing_scopes: z
      .array(z.string())
      .meta({
        description:
          "agent scopes the workspace's Slack connection lacks, so it must be reconnected with AI agents enabled",
      }),
    runs_as: z
      .string()
      .meta({
        description:
          'who the agent runs as (its on_behalf_of); absent unless it runs on behalf of someone',
      })
      .exactOptional(),
    anyone: z
      .boolean()
      .meta({
        description:
          'whether anyone in its channels can ask it (its slack_anyone, kept only while it runs on behalf of someone), rather than workspace members only',
      }),
    can_share: z
      .boolean()
      .meta({
        description:
          "whether the caller can change the agent's channels, as anyone who can edit it can",
      }),
    channels: z.array(SlackAgentChannelSchema),
  }),
})

export const postWWorkspaceSlackAgentsAgentChannelsPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  json: z.object({
    channel_id: z.string(),
    channel_name: z.string(),
    is_default: z
      .boolean()
      .meta({
        description: 'whether the agent answers bot mentions in the channel that name no agent',
      })
      .exactOptional(),
  }),
})

export const deleteWWorkspaceSlackAgentsAgentChannelsPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  query: z.object({ channel_id: z.string() }),
})

export const postWWorkspaceFlowConversationsUpdateConversationIdHandler = defineHandler({
  param: z.object({ workspace: z.string(), conversation_id: z.uuid() }),
  json: z.object({ title: z.string().meta({ description: "the chat's name" }) }),
})

export const deleteWWorkspaceFlowConversationsDeleteConversationIdHandler = defineHandler({
  param: z.object({ workspace: z.string(), conversation_id: z.uuid() }),
})

export const getWWorkspaceFlowConversationsConversationIdMessagesHandler = defineHandler({
  param: z.object({ workspace: z.string(), conversation_id: z.uuid() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    after_seq: z.coerce.bigint().pipe(z.int64()).exactOptional(),
  }),
  response: z.array(FlowConversationMessageSchema),
})

export const postWWorkspaceAiCompleteHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({
    system: z.string(),
    user: z.string(),
    model: AIProviderModelSchema.meta({
      description:
        "defaults to the AI config's default model. Must be enabled in the AI settings, or be the default, metadata or code-completion model.\n",
    }).exactOptional(),
    max_tokens: z.int().exactOptional(),
  }),
  response: z.object({ text: z.string(), model: AIProviderModelSchema }),
})

export const postWWorkspaceAiWebSearchHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({ query: z.string(), max_results: z.int().min(1).max(10).exactOptional() }),
  response: z.object({
    results: z.array(
      z.object({
        title: z.string(),
        url: z.string(),
        published_date: z.string().exactOptional(),
        content: z.string(),
      }),
    ),
  }),
})

export const postWWorkspaceAiWebFetchHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({ url: z.string() }),
  response: z.object({
    url: z.string(),
    title: z.string().exactOptional(),
    content: z.string(),
    truncated: z.boolean(),
  }),
})

export const getWWorkspaceAiEvalsDatasetsListHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  response: z.array(EvalDatasetSchema),
})

export const postWWorkspaceAiEvalsDatasetsCreateHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({
    path: z.string().max(255),
    summary: z.string().max(1000).exactOptional(),
    scorers: z.array(ScorerSchema).max(20).exactOptional(),
    cases: z
      .array(NewEvalCaseSchema)
      .max(1000)
      .meta({
        description:
          'The cases to create the dataset holding, so one can be assembled in a single act rather than created empty and filled in afterwards.',
      })
      .exactOptional(),
  }),
})

export const getWWorkspaceAiEvalsDatasetsGetPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  response: EvalDatasetSchema,
})

export const postWWorkspaceAiEvalsDatasetsUpdatePathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  json: z.object({
    path: z
      .string()
      .max(255)
      .meta({
        description:
          'Renames the dataset. Its cases and experiments follow through the foreign keys, so a rename keeps the history it already has.\n',
      })
      .exactOptional(),
    summary: z
      .string()
      .max(1000)
      .meta({ description: 'Left out to keep the stored summary; sent as "" to clear it.' })
      .exactOptional(),
    scorers: z
      .array(ScorerSchema)
      .max(20)
      .meta({
        description:
          "Left out to keep the dataset's columns as they are; sent to replace them wholesale.\n",
      })
      .exactOptional(),
    cases: z
      .array(SaveEvalCaseSchema)
      .max(1000)
      .meta({
        description:
          'The cases as they should stand afterwards: all of them, each carrying its id if the dataset already has it. Sent with the rest of an edit so that a rename the dataset refuses refuses the case edits with it.\n',
      })
      .exactOptional(),
  }),
})

export const postWWorkspaceAiEvalsDatasetsDeletePathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
})

export const getWWorkspaceAiEvalsCasesListPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({ cases: z.array(EvalCaseSchema) }),
})

export const getWWorkspaceAiEvalsSubjectStateHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({ path: z.string() }),
  response: z.object({
    version: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  }),
})

export const getWWorkspaceAiEvalsRunPayloadHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({ job_id: z.uuid() }),
  response: z.object({
    run: z
      .object({})
      .meta({ description: 'The case, the answer, and every tool call the agent made.' }),
    rendered: z.string().meta({ description: 'The same run as a judge agent is shown it.' }),
  }),
})

export const getWWorkspaceAiEvalsScorerDefaultsHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  response: z.object({
    judge_prompt: z
      .string()
      .meta({ description: 'The system prompt a judge agent is created with.' }),
    script_template: z.string(),
  }),
})

export const getWWorkspaceAiEvalsScorersRecentHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({ kind: z.enum(['script', 'agent']).exactOptional() }),
  response: z.array(
    z.intersection(
      ScorerSchema,
      z.object({ dataset: z.string().meta({ description: 'The dataset it is a column of.' }) }),
    ),
  ),
})

export const postWWorkspaceAiEvalsExperimentsRunHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({ dataset: z.string(), subject: EvalSubjectSchema }),
})

export const postWWorkspaceAiEvalsExperimentsCollectHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({ id: z.uuid() }),
  response: z.int(),
})

export const getWWorkspaceAiEvalsExperimentsListAllHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({ subject_path: z.string().exactOptional() }),
  response: z.array(EvalExperimentSchema),
})

export const getWWorkspaceAiEvalsExperimentsResultsPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  query: z.object({ id: z.uuid(), baseline: z.uuid().exactOptional() }),
  response: z.object({
    experiment: EvalExperimentSchema,
    baseline: EvalExperimentSchema.exactOptional(),
    scorers: z
      .array(ScorerSchema)
      .meta({
        description: 'The columns, which belong to the dataset rather than the experiment.',
      }),
    rows: z.array(ExperimentRowSchema),
    means: z.array(ScorerMeanSchema),
    regressed: z
      .int()
      .meta({ description: 'Cells scoring lower than the baseline, across every column.' }),
    subject_current_version: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The version the subject is on now. A row that ran against an earlier one describes an agent that no longer exists.\n',
      })
      .exactOptional(),
    subject_deployed_hash: z
      .string()
      .meta({
        description:
          'What the agent hashes to as deployed. A run of unsaved edits carrying this hash ran exactly what is deployed now — the edits were saved — so it is a run of that version rather than of edits.\n',
      })
      .exactOptional(),
  }),
})

export const getWWorkspacePathAutocompleteListPathsHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({ force: z.stringbool().exactOptional() }),
  response: z.object({ paths: z.array(z.string()) }),
})

export const getWWorkspaceRawAppsListHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    order_desc: z.stringbool().exactOptional(),
    created_by: z.string().exactOptional(),
    path_start: z.string().exactOptional(),
    path_exact: z.string().exactOptional(),
    starred_only: z.stringbool().exactOptional(),
    label: z.string().exactOptional(),
    include_draft_only: z.stringbool().exactOptional(),
  }),
  response: z.array(ListableRawAppSchema),
})

export const getWWorkspaceSharedUiGetHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  response: z.object({
    files: z.record(z.string(), z.string()),
    version: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    edited_at: z.iso.datetime({ offset: true }),
    edited_by: z.string(),
  }),
})

export const getWWorkspaceSharedUiListHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  response: z.object({
    paths: z.array(z.string()),
    sizes: z.record(
      z.string(),
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    ),
    version: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    edited_at: z.iso.datetime({ offset: true }),
    edited_by: z.string(),
  }),
})

export const getWWorkspaceSharedUiVersionHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  response: z.object({
    version: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
  }),
})

export const putWWorkspaceSharedUiHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({ files: z.record(z.string(), z.string()) }),
})

export const getWWorkspaceAiUsageHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({
    days: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(365),
      )
      .exactOptional(),
    group_by: z.enum(['day', 'user', 'model']).exactOptional(),
    scope: z.enum(['workspace', 'self']).exactOptional(),
  }),
  response: z.object({
    buckets: z.array(AITokenUsageBucketSchema),
    truncated: z
      .boolean()
      .meta({
        description: 'more buckets matched than were returned, so summing them under-reports',
      }),
  }),
})

export const postWWorkspaceAiUsageHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({ events: z.array(AITokenUsageEventSchema) }),
})

export const postWWorkspaceAiSessionToolsNameHandler = defineHandler({
  param: z.object({ workspace: z.string(), name: z.string() }),
  json: z.object({
    args: z
      .any()
      .meta({ description: "the tool's arguments, as the model sent them" })
      .exactOptional(),
    context: z
      .looseObject({
        live_editors: z
          .array(
            z.object({
              kind: z.string(),
              storage_path: z.string(),
              effective_path: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        cells: z
          .array(z.object({ kind: z.string(), storage_path: z.string(), value: z.any() }))
          .exactOptional(),
      })
      .meta({ description: 'browser-held state the tool reads' })
      .exactOptional(),
  }),
  response: z.object({ text: z.string(), is_error: z.boolean(), effects: z.array(z.any()) }),
})

export const postWWorkspaceAiSessionToolsSecretRequestOpenHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({ token: z.string() }),
  response: z.any(),
})

export const getWWorkspaceAiSessionsListHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  response: z.object({
    enabled: z.boolean(),
    storage_id: z
      .string()
      .meta({
        description:
          'names the storage answered from; sync state recorded against another one is void',
      })
      .exactOptional(),
    backup_generation: z
      .int()
      .meta({
        description:
          'bumped by every workspace key rotation; sync state recorded under another one is void',
      })
      .exactOptional(),
    fallback: z
      .boolean()
      .meta({
        description:
          "the storage answered from is the instance object store, standing in for a workspace without storage of its own; a removal owed to it is retired by any answer from the workspace's own storage",
      })
      .exactOptional(),
    sessions: z.array(AISessionBackupListingSchema).meta({ description: 'the newest 500 at most' }),
    truncated: z
      .boolean()
      .meta({ description: 'the user has more sessions than the answer names' })
      .exactOptional(),
  }),
})

export const postWWorkspaceAiSessionsPullHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({
    ids: z.array(z.string()).max(20),
    resume: AISessionBackupCursorSchema.exactOptional(),
  }),
  response: z.object({
    enabled: z.boolean(),
    storage_id: z.string().exactOptional(),
    backup_generation: z.int().exactOptional(),
    fallback: z.boolean().exactOptional(),
    sessions: z.array(AISessionBackupSchema),
    deferred: z.array(z.string()),
  }),
})

export const postWWorkspaceAiSessionsPushHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({
    owner: z
      .string()
      .meta({
        description:
          "the email the push was prepared for; refused with a 409 when it is not the caller's",
      }),
    sessions: z.array(AISessionBackupPushSchema).exactOptional(),
    removed: z.array(z.string()).exactOptional(),
  }),
  response: z.object({
    enabled: z.boolean(),
    storage_id: z.string().exactOptional(),
    backup_generation: z.int().exactOptional(),
    fallback: z.boolean().exactOptional(),
    results: z.array(
      z.object({
        id: z.string(),
        error: z.string().exactOptional(),
        needs_whole: z
          .boolean()
          .meta({
            description:
              'nothing was written and the session must be pushed whole again; an incremental part found no listed session to ride on (the backup was removed, or a push split over parts is in progress or was abandoned), or a later part of a push split over parts found another push had superseded it',
          })
          .exactOptional(),
      }),
    ),
  }),
})

export const postWWorkspaceAiSharedArtifactsShareHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({
    artifact_id: z.string().meta({ description: "the artifact's id in the author's session" }),
    name: z.string(),
    kind: z.enum(['md', 'html']),
    version: z.int().min(1),
    content: z.string(),
  }),
  response: SharedAiArtifactInfoSchema,
})

export const getWWorkspaceAiSharedArtifactsStatusHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({ artifact_id: z.string() }),
  response: z.object({
    retention_secs: z.int(),
    share: SharedAiArtifactInfoSchema.exactOptional(),
  }),
})

export const getWWorkspaceAiSharedArtifactsListHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  response: z.array(SharedAiArtifactInfoSchema),
})

export const getWWorkspaceAiSharedArtifactsGetIdHandler = defineHandler({
  param: z.object({ workspace: z.string(), id: z.uuid() }),
  response: z.intersection(
    SharedAiArtifactInfoSchema,
    z.object({
      content: z.string(),
      can_unshare: z
        .boolean()
        .meta({ description: 'whether the caller authored the share or is a workspace admin' }),
    }),
  ),
})

export const deleteWWorkspaceAiSharedArtifactsDeleteIdHandler = defineHandler({
  param: z.object({ workspace: z.string(), id: z.uuid() }),
})

export const postWWorkspaceAiSharedSessionsShareHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({
    session_id: z.string().meta({ description: "the session's id in the author's browser" }),
    name: z.string(),
    is_public: z
      .boolean()
      .meta({
        description: 'left as it is on an existing share when absent; a new share starts private',
      })
      .exactOptional(),
    message_count: z.int().min(0),
    snapshot: z.any(),
  }),
  response: SharedAiSessionInfoSchema,
})

export const getWWorkspaceAiSharedSessionsStatusHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({ session_id: z.string() }),
  response: z.object({ share: SharedAiSessionInfoSchema.exactOptional() }),
})

export const getWWorkspaceAiSharedSessionsListHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  response: z.array(
    z.intersection(
      SharedAiSessionInfoSchema,
      z.object({
        mine: z.boolean(),
        session_id: z.string().exactOptional(),
        opened_at: z.iso
          .datetime({ offset: true })
          .meta({ description: 'when the caller last opened this share by link' })
          .exactOptional(),
      }),
    ),
  ),
})

export const postWWorkspaceAiSharedSessionsSetPublicIdHandler = defineHandler({
  param: z.object({ workspace: z.string(), id: z.uuid() }),
  json: z.object({ is_public: z.boolean() }),
  response: SharedAiSessionInfoSchema,
})

export const getWWorkspaceAiUSharedSessionsGetIdHandler = defineHandler({
  param: z.object({ workspace: z.string(), id: z.uuid() }),
  response: z.intersection(
    SharedAiSessionInfoSchema,
    z.object({
      snapshot: z.any(),
      can_unshare: z
        .boolean()
        .meta({ description: 'whether the caller authored the share or is a workspace admin' }),
      mine: z.boolean().meta({ description: 'whether the caller authored the share' }),
    }),
  ),
})

export const deleteWWorkspaceAiSharedSessionsOpenedIdHandler = defineHandler({
  param: z.object({ workspace: z.string(), id: z.uuid() }),
})

export const deleteWWorkspaceAiSharedSessionsDeleteIdHandler = defineHandler({
  param: z.object({ workspace: z.string(), id: z.uuid() }),
})

export const getWWorkspaceAppsGetDataVSecretWithExtensionHandler = defineHandler({
  param: z.object({ workspace: z.string(), secretWithExtension: z.string() }),
})

export const getWWorkspaceAppsListSearchHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  response: z.array(z.object({ path: z.string(), value: z.any() })),
})

export const getWWorkspaceAppsListHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    order_desc: z.stringbool().exactOptional(),
    created_by: z.string().exactOptional(),
    path_start: z.string().exactOptional(),
    path_exact: z.string().exactOptional(),
    starred_only: z.stringbool().exactOptional(),
    include_draft_only: z.stringbool().exactOptional(),
    with_deployment_msg: z.stringbool().exactOptional(),
    label: z.string().exactOptional(),
  }),
  response: z.array(ListableAppSchema),
})

export const postWWorkspaceAppsCreateHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({
    path: z.string(),
    value: z.any(),
    summary: z.string(),
    policy: PolicySchema,
    deployment_message: z.string().exactOptional(),
    custom_path: z.string().exactOptional(),
    preserve_on_behalf_of: z
      .boolean()
      .meta({
        description:
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original on_behalf_of value in the policy instead of overwriting it.",
      })
      .exactOptional(),
    labels: z.array(z.string()).exactOptional(),
    skip_draft_deletion: z
      .boolean()
      .meta({
        description:
          'When true (set by the CLI / git sync), deploying this app does not delete an existing user draft at the same path.',
      })
      .exactOptional(),
  }),
})

export const postWWorkspaceAppsCreateRawHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  form: z.object({
    app: z
      .object({
        path: z.string(),
        value: z.any(),
        summary: z.string(),
        policy: z.object({
          triggerables: z.record(z.string(), z.object({})).exactOptional(),
          triggerables_v2: z.record(z.string(), z.object({})).exactOptional(),
          s3_inputs: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.object({})),
            )
            .exactOptional(),
          allowed_s3_keys: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.object({
                  s3_path: z.string().exactOptional(),
                  resource: z.string().exactOptional(),
                }),
              ),
            )
            .exactOptional(),
          execution_mode: z
            .enum(['viewer', 'publisher', 'guest', 'anonymous'])
            .meta({
              description:
                "Who may open the app, and who its runnables execute as. Optional, and what omitting it means depends on the operation: creating an app defaults it to `publisher` (runs on behalf of the app's publisher and requires an authenticated viewer), while updating one keeps the mode the app is already deployed under. Neither `anonymous`, which makes the app publicly executable, nor `guest`, which opens it to anyone the identity provider authenticates, is ever assumed. Widening an app to `guest` is gated by the `RestrictGuestAppDeployment` protection rule",
            })
            .exactOptional(),
          on_behalf_of: z
            .string()
            .meta({
              description:
                "The user or group the app runs as in anonymous or publisher mode (e.g. 'u/admin' or 'g/mygroup'). The authority for the app's identity.",
            })
            .exactOptional(),
          on_behalf_of_email: z
            .string()
            .meta({
              description:
                'Address of `on_behalf_of`, written through from it on every save and returned as stored. Optional; when absent it is derived from `on_behalf_of`. Sending it is optional too; it must name the same account as `on_behalf_of`, and a pair that disagrees is rejected.',
            })
            .exactOptional(),
          sandbox: z
            .stringbool()
            .meta({
              description:
                "Publisher opt-in to app sandbox isolation (alpha). When true the app is isolated from each viewer's Windmill session. When false/absent the app runs same-origin with the session of viewers who are members of the app's workspace; anonymous viewers and everyone else always get the isolated render.\n",
            })
            .exactOptional(),
          frontend_sdk_scopes: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .meta({
              description:
                "Raw apps: author-declared scopes for the frontend SDK token. Takes effect only when `sandbox` is also true — an unsandboxed bundle runs with the viewer's own session, so no token is advertised or minted for it and this list stays inert. On a sandboxed app a non-empty list lets viewers mint (after consenting) a short-lived token carrying their own identity restricted to these scopes, handed to the app bundle so `windmill-client` calls run as the viewer. Must be a subset of the server's curated allowlist (jobs:run, jobs:read, users:read, resources:read, variables:read, flow_conversations:read, flow_conversations:write). Every such token can call whoami without consent, whether `users:read` is declared or not.\n",
            })
            .exactOptional(),
        }),
        deployment_message: z.string().exactOptional(),
        custom_path: z.string().exactOptional(),
        preserve_on_behalf_of: z
          .stringbool()
          .meta({
            description:
              "When true and the caller is a member of the 'wm_deployers' group, preserves the original on_behalf_of value in the policy instead of overwriting it.",
          })
          .exactOptional(),
        labels: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        skip_draft_deletion: z
          .stringbool()
          .meta({
            description:
              'When true (set by the CLI / git sync), deploying this app does not delete an existing user draft at the same path.',
          })
          .exactOptional(),
      })
      .exactOptional(),
    js: z.string().exactOptional(),
    css: z.string().exactOptional(),
  }),
})

export const getWWorkspaceAppsExistsPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  response: z.boolean(),
})

export const getWWorkspaceAppsGetPPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  query: z.object({
    with_starred_info: z.stringbool().exactOptional(),
    get_draft: z.stringbool().exactOptional(),
    raw_app: z.stringbool().exactOptional(),
  }),
  response: z.intersection(AppWithLastVersionSchema, UserDraftOverlaySchema),
})

export const postWWorkspaceAppsPreviewSdkTokenHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({
    path: z.string().meta({ description: 'App being edited; may not be deployed yet.' }),
    scopes: z
      .array(z.string())
      .meta({
        description:
          "Scopes from the policy being edited. Capped by the curated allowlist and by the caller's own scopes, and minted as the caller, so it grants nothing they could not mint themselves.\n",
      }),
  }),
})

export const getWWorkspaceAppsEmbedTokenPPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  query: z.object({ sdk_consent: z.stringbool().exactOptional() }),
  response: EmbedTokenResponseSchema,
})

export const getWWorkspaceAppsGetLitePathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  response: AppWithLastVersionSchema,
})

export const getWWorkspaceAppsHistoryPPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(AppHistorySchema),
})

export const getWWorkspaceAppsGetLatestVersionPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  response: AppHistorySchema,
})

export const getWWorkspaceAppsListPathsFromWorkspaceRunnableRunnableKindPathHandler = defineHandler(
  {
    param: z.object({
      workspace: z.string(),
      runnable_kind: z.enum(['script', 'flow']),
      path: z.string(),
    }),
    response: z.array(z.string()),
  },
)

export const postWWorkspaceAppsHistoryUpdateAIdVVersionHandler = defineHandler({
  param: z.object({
    workspace: z.string(),
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    version: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: z.object({ deployment_msg: z.string().exactOptional() }),
})

export const getWWorkspaceAppsUGuestEntryPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  response: GuestEntrySchema,
})

export const getWWorkspaceAppsUPublicAppPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  response: AppWithLastVersionSchema,
})

export const getWWorkspaceAppsUEmbedTokenSecretHandler = defineHandler({
  param: z.object({ workspace: z.string(), secret: z.string() }),
  query: z.object({ sdk_consent: z.stringbool().exactOptional() }),
  response: EmbedTokenResponseSchema,
})

export const getWWorkspaceAppsUPublicResourcePathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  response: z.any(),
})

export const getWWorkspaceAppsSecretOfPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
})

export const getWWorkspaceAppsSecretOfLatestVersionPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
})

export const getWWorkspaceAppsGetVIdHandler = defineHandler({
  param: z.object({
    workspace: z.string(),
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: AppWithLastVersionSchema,
})

export const deleteWWorkspaceAppsDeletePathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
})

export const postWWorkspaceAppsUpdatePathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  json: z.object({
    path: z.string().exactOptional(),
    summary: z.string().exactOptional(),
    value: z.any().exactOptional(),
    policy: PolicySchema.exactOptional(),
    execution_mode: z
      .enum(['viewer', 'publisher', 'guest', 'anonymous'])
      .meta({
        description:
          "Changes who may open the app and leaves the rest of the deployed policy, its run-as user included, as it is. Applied under the same lock as a deploy, so neither overwrites the other. Cannot be sent with `policy`, which states its own mode. When the app runs as another user, refused to a caller who is neither an admin nor in 'wm_deployers', and to an operator with builder rights even in 'wm_deployers'; they change the mode by deploying.",
      })
      .exactOptional(),
    deployment_message: z.string().exactOptional(),
    custom_path: z.string().exactOptional(),
    preserve_on_behalf_of: z
      .boolean()
      .meta({
        description:
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original on_behalf_of value in the policy instead of overwriting it.",
      })
      .exactOptional(),
    labels: z.array(z.string()).exactOptional(),
    skip_draft_deletion: z
      .boolean()
      .meta({
        description:
          'When true (set by the CLI / git sync), deploying this app does not delete an existing user draft at the same path.',
      })
      .exactOptional(),
    allow_kind_change: z
      .boolean()
      .meta({
        description:
          'When true, this deploy may switch the app between low-code and raw. Without it, deploying a value to an app of the other kind is refused so an app is never converted by accident.',
      })
      .exactOptional(),
  }),
  response: AppDeployedSchema,
})

export const postWWorkspaceAppsCreateRawSourceHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({
    path: z.string(),
    summary: z.string(),
    value: z
      .object({
        files: z.record(z.string(), z.string()),
        runnables: z.object({}).exactOptional(),
        data: z.object({}).exactOptional(),
      })
      .meta({
        description:
          "The raw app's value. `files` maps each source path to its content and must contain an entry point; `runnables` and `data` are carried through unchanged.",
      }),
    policy: PolicySchema,
    deployment_message: z.string().exactOptional(),
    custom_path: z.string().exactOptional(),
    preserve_on_behalf_of: z
      .boolean()
      .meta({
        description:
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original on_behalf_of value in the policy instead of overwriting it.",
      })
      .exactOptional(),
    labels: z.array(z.string()).exactOptional(),
    skip_draft_deletion: z
      .boolean()
      .meta({
        description:
          'When true (set by the CLI / git sync), deploying this app does not delete an existing user draft at the same path.',
      })
      .exactOptional(),
  }),
})

export const postWWorkspaceAppsUpdateRawSourcePathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  json: z.object({
    path: z.string().exactOptional(),
    summary: z.string().exactOptional(),
    value: z
      .object({
        files: z.record(z.string(), z.string()),
        runnables: z.object({}).exactOptional(),
        data: z.object({}).exactOptional(),
      })
      .meta({
        description:
          "The raw app's value. `files` maps each source path (e.g. `/index.tsx`, `/App.tsx`, `/package.json`) to its content and must contain an entry point (`/index.tsx`, `/index.ts` or `/index.js`); `runnables` and `data` are carried through unchanged.",
      }),
    policy: PolicySchema.exactOptional(),
    deployment_message: z.string().exactOptional(),
    custom_path: z.string().exactOptional(),
    preserve_on_behalf_of: z
      .boolean()
      .meta({
        description:
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original on_behalf_of value in the policy instead of overwriting it.",
      })
      .exactOptional(),
    labels: z.array(z.string()).exactOptional(),
    skip_draft_deletion: z
      .boolean()
      .meta({
        description:
          'When true (set by the CLI / git sync), deploying this app does not delete an existing user draft at the same path.',
      })
      .exactOptional(),
    allow_kind_change: z
      .boolean()
      .meta({
        description:
          'When true, this deploy may switch the app between low-code and raw. Without it, deploying a value to an app of the other kind is refused so an app is never converted by accident.',
      })
      .exactOptional(),
  }),
  response: AppDeployedSchema,
})

export const postWWorkspaceAppsUpdateRawPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  form: z.object({
    app: z
      .object({
        path: z.string().exactOptional(),
        summary: z.string().exactOptional(),
        value: z.any().exactOptional(),
        policy: z
          .object({
            triggerables: z.record(z.string(), z.object({})).exactOptional(),
            triggerables_v2: z.record(z.string(), z.object({})).exactOptional(),
            s3_inputs: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.object({})),
              )
              .exactOptional(),
            allowed_s3_keys: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.object({
                    s3_path: z.string().exactOptional(),
                    resource: z.string().exactOptional(),
                  }),
                ),
              )
              .exactOptional(),
            execution_mode: z
              .enum(['viewer', 'publisher', 'guest', 'anonymous'])
              .meta({
                description:
                  "Who may open the app, and who its runnables execute as. Optional, and what omitting it means depends on the operation: creating an app defaults it to `publisher` (runs on behalf of the app's publisher and requires an authenticated viewer), while updating one keeps the mode the app is already deployed under. Neither `anonymous`, which makes the app publicly executable, nor `guest`, which opens it to anyone the identity provider authenticates, is ever assumed. Widening an app to `guest` is gated by the `RestrictGuestAppDeployment` protection rule",
              })
              .exactOptional(),
            on_behalf_of: z
              .string()
              .meta({
                description:
                  "The user or group the app runs as in anonymous or publisher mode (e.g. 'u/admin' or 'g/mygroup'). The authority for the app's identity.",
              })
              .exactOptional(),
            on_behalf_of_email: z
              .string()
              .meta({
                description:
                  'Address of `on_behalf_of`, written through from it on every save and returned as stored. Optional; when absent it is derived from `on_behalf_of`. Sending it is optional too; it must name the same account as `on_behalf_of`, and a pair that disagrees is rejected.',
              })
              .exactOptional(),
            sandbox: z
              .stringbool()
              .meta({
                description:
                  "Publisher opt-in to app sandbox isolation (alpha). When true the app is isolated from each viewer's Windmill session. When false/absent the app runs same-origin with the session of viewers who are members of the app's workspace; anonymous viewers and everyone else always get the isolated render.\n",
              })
              .exactOptional(),
            frontend_sdk_scopes: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .meta({
                description:
                  "Raw apps: author-declared scopes for the frontend SDK token. Takes effect only when `sandbox` is also true — an unsandboxed bundle runs with the viewer's own session, so no token is advertised or minted for it and this list stays inert. On a sandboxed app a non-empty list lets viewers mint (after consenting) a short-lived token carrying their own identity restricted to these scopes, handed to the app bundle so `windmill-client` calls run as the viewer. Must be a subset of the server's curated allowlist (jobs:run, jobs:read, users:read, resources:read, variables:read, flow_conversations:read, flow_conversations:write). Every such token can call whoami without consent, whether `users:read` is declared or not.\n",
              })
              .exactOptional(),
          })
          .exactOptional(),
        deployment_message: z.string().exactOptional(),
        custom_path: z.string().exactOptional(),
        preserve_on_behalf_of: z
          .stringbool()
          .meta({
            description:
              "When true and the caller is a member of the 'wm_deployers' group, preserves the original on_behalf_of value in the policy instead of overwriting it.",
          })
          .exactOptional(),
        labels: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        skip_draft_deletion: z
          .stringbool()
          .meta({
            description:
              'When true (set by the CLI / git sync), deploying this app does not delete an existing user draft at the same path.',
          })
          .exactOptional(),
        allow_kind_change: z
          .stringbool()
          .meta({
            description:
              'When true, this deploy may switch the app between low-code and raw. Without it, deploying a value to an app of the other kind is refused so an app is never converted by accident.',
          })
          .exactOptional(),
      })
      .exactOptional(),
    js: z.string().exactOptional(),
    css: z.string().exactOptional(),
  }),
  response: AppDeployedSchema,
})

export const getWWorkspaceAppsCustomPathExistsCustomPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), custom_path: z.string() }),
  response: z.boolean(),
})

export const postWWorkspaceAppsSignS3ObjectsHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({
    s3_objects: z.array(S3ObjectSchema),
    expiry_secs: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'how long the signature stays valid, in seconds. Defaults to 43200 (12h) and is clamped server-side to [60, 604800] (1 minute to 7 days).',
      })
      .exactOptional(),
  }),
  response: z.array(S3ObjectSchema),
})

export const postWWorkspaceAppsUExecuteComponentPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  json: z.object({
    component: z.string(),
    path: z.string().exactOptional(),
    version: z.int().exactOptional(),
    args: z.any(),
    raw_code: z
      .object({
        content: z.string(),
        language: z.string(),
        path: z.string().exactOptional(),
        lock: z.string().exactOptional(),
        cache_ttl: z.int().exactOptional(),
        tag: z.string().exactOptional(),
        modules: z
          .record(z.string(), ScriptModuleSchema)
          .nullable()
          .meta({
            description:
              'Additional modules keyed by relative file path. Honored in preview only: a deployed app runs the modules stored with its runnable.',
          })
          .exactOptional(),
      })
      .exactOptional(),
    id: z.int().exactOptional(),
    force_viewer_static_fields: z.object({}).exactOptional(),
    force_viewer_one_of_fields: z.object({}).exactOptional(),
    force_viewer_allow_user_resources: z.array(z.string()).exactOptional(),
    force_viewer_sensitive_inputs: z.array(z.string()).exactOptional(),
    force_viewer_delete_after_secs: z.int().exactOptional(),
    run_query_params: z
      .object({})
      .meta({ description: 'Runnable query parameters' })
      .exactOptional(),
    temp_script_refs: z
      .record(z.string(), z.string())
      .nullable()
      .meta({
        description:
          'Map of relative-import script path -> temp storage hash. Only honored for inline-script (raw_code) execution so app dev resolves those imports from not-yet-deployed local content.',
      })
      .exactOptional(),
    on_behalf_of: z
      .string()
      .nullable()
      .meta({
        description:
          'Preview mode (force_viewer_static_fields set) only: run as this identity (an email, `u/<username>` or `g/<group>`) instead of the caller. Naming anyone other than yourself requires being an admin or a member of wm_deployers.',
      })
      .exactOptional(),
    viewer_data_access: z
      .boolean()
      .nullable()
      .meta({
        description:
          "Preview mode only: the inline runnable's viewer_data_access policy setting (run mode reads it from the deployed policy).",
      })
      .exactOptional(),
  }),
})

export const postWWorkspaceAppsUUploadS3FilePathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  query: z.object({
    file_key: z.string().exactOptional(),
    file_extension: z.string().exactOptional(),
    s3_resource_path: z.string().exactOptional(),
    resource_type: z.string().exactOptional(),
    storage: z.string().exactOptional(),
    content_type: z.string().exactOptional(),
    content_disposition: z.string().exactOptional(),
  }),
  response: z.object({ file_key: z.string(), delete_token: z.string() }),
})

export const deleteWWorkspaceAppsUDeleteS3FileHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({ delete_token: z.string() }),
})

export const getWWorkspaceAppsULoadFileMetadataPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  query: z.object({
    file_key: z.string(),
    storage: z.string().exactOptional(),
    sig: z.string().exactOptional(),
    exp: z.string().exactOptional(),
  }),
  response: WindmillFileMetadataSchema,
})

export const getWWorkspaceAppsULoadFilePreviewPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  query: z.object({
    file_key: z.string(),
    file_size_in_bytes: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    file_mime_type: z.string().exactOptional(),
    csv_separator: z.string().exactOptional(),
    csv_has_header: z.stringbool().exactOptional(),
    read_bytes_from: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    read_bytes_length: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    storage: z.string().exactOptional(),
    sig: z.string().exactOptional(),
    exp: z.string().exactOptional(),
  }),
  response: WindmillFilePreviewSchema,
})

export const getWWorkspaceAppsULoadParquetPreviewPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  query: z.object({
    file_key: z.string(),
    offset: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    sort_col: z.string().exactOptional(),
    sort_desc: z.stringbool().exactOptional(),
    search_col: z.string().exactOptional(),
    search_term: z.string().exactOptional(),
    storage: z.string().exactOptional(),
    filters: z.string().exactOptional(),
    sig: z.string().exactOptional(),
    exp: z.string().exactOptional(),
  }),
})

export const getWWorkspaceAppsULoadCsvPreviewPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  query: z.object({
    file_key: z.string(),
    offset: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    sort_col: z.string().exactOptional(),
    sort_desc: z.stringbool().exactOptional(),
    search_col: z.string().exactOptional(),
    search_term: z.string().exactOptional(),
    storage: z.string().exactOptional(),
    csv_separator: z.string().exactOptional(),
    csv_has_header: z.stringbool().exactOptional(),
    filters: z.string().exactOptional(),
    sig: z.string().exactOptional(),
    exp: z.string().exactOptional(),
  }),
})

export const getWWorkspaceAppsULoadTableCountPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  query: z.object({
    file_key: z.string(),
    search_col: z.string().exactOptional(),
    search_term: z.string().exactOptional(),
    storage: z.string().exactOptional(),
    csv_separator: z.string().exactOptional(),
    csv_has_header: z.stringbool().exactOptional(),
    filters: z.string().exactOptional(),
    sig: z.string().exactOptional(),
    exp: z.string().exactOptional(),
  }),
  response: z.object({ count: z.number().exactOptional() }),
})

export const getWWorkspaceAppsUDownloadS3ParquetFileAsCsvPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  query: z.object({
    file_key: z.string(),
    storage: z.string().exactOptional(),
    sig: z.string().exactOptional(),
    exp: z.string().exactOptional(),
  }),
})

export const postWWorkspaceJobsRunFPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  query: z.object({
    scheduled_for: z.iso.datetime({ offset: true }).exactOptional(),
    scheduled_in_secs: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip_preprocessor: z.stringbool().exactOptional(),
    parent_job: z.uuid().exactOptional(),
    tag: z.string().exactOptional(),
    job_id: z.uuid().exactOptional(),
    include_header: z.string().exactOptional(),
    invisible_to_owner: z.stringbool().exactOptional(),
    memory_id: z.string().exactOptional(),
    take_over: z.stringbool().exactOptional(),
  }),
  json: ScriptArgsSchema,
})

export const postWWorkspaceJobsRunFvVersionHandler = defineHandler({
  param: z.object({ workspace: z.string(), version: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    scheduled_for: z.iso.datetime({ offset: true }).exactOptional(),
    scheduled_in_secs: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip_preprocessor: z.stringbool().exactOptional(),
    parent_job: z.uuid().exactOptional(),
    tag: z.string().exactOptional(),
    job_id: z.uuid().exactOptional(),
    include_header: z.string().exactOptional(),
    invisible_to_owner: z.stringbool().exactOptional(),
    memory_id: z.string().exactOptional(),
    take_over: z.stringbool().exactOptional(),
  }),
  json: ScriptArgsSchema,
})

export const postWWorkspaceJobsRunBatchRerunJobsHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({
    job_ids: z.array(z.string()),
    script_options_by_path: z.record(
      z.string(),
      z.object({
        input_transforms: z.record(z.string(), InputTransformSchema).exactOptional(),
        use_latest_version: z.boolean().exactOptional(),
      }),
    ),
    flow_options_by_path: z.record(
      z.string(),
      z.object({
        input_transforms: z.record(z.string(), InputTransformSchema).exactOptional(),
        use_latest_version: z.boolean().exactOptional(),
      }),
    ),
  }),
})

export const postWWorkspaceJobsRestartFIdHandler = defineHandler({
  param: z.object({ workspace: z.string(), id: z.uuid() }),
  query: z.object({
    scheduled_for: z.iso.datetime({ offset: true }).exactOptional(),
    scheduled_in_secs: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    parent_job: z.uuid().exactOptional(),
    tag: z.string().exactOptional(),
    job_id: z.uuid().exactOptional(),
    include_header: z.string().exactOptional(),
    invisible_to_owner: z.stringbool().exactOptional(),
  }),
  json: z.object({
    step_id: z
      .string()
      .meta({
        description:
          'top-level step id to restart the flow from (or the outermost container when restarting at a nested step)',
      }),
    branch_or_iteration_n: z
      .int()
      .meta({
        description:
          'for branchall or loop at the top level, the iteration at which the flow should restart (optional)',
      })
      .exactOptional(),
    flow_version: z
      .int()
      .meta({
        description:
          'specific flow version to use for restart (optional, uses current version if not specified)',
      })
      .exactOptional(),
    failed_only: z
      .boolean()
      .meta({
        description:
          'for a parallel for-loop or branch-all at the restart point (`step_id`, or the last `nested_path` entry), keep the iterations (branches) that succeeded and rerun only the others from their first step, each in its original position. Cannot be combined with an iteration to restart at on that same step.',
      })
      .exactOptional(),
    from_failed_step: z
      .boolean()
      .meta({
        description:
          'with `failed_only`, resume each failed iteration (branch) at the step where it failed, keeping the steps before it, rather than rerunning it from its first step.',
      })
      .exactOptional(),
    nested_path: z
      .array(
        z.object({
          step_id: z.string().meta({ description: 'step id at this nesting level' }),
          branch_or_iteration_n: z
            .int()
            .meta({
              description:
                'for ForLoop containers, the iteration to restart at (0-based; iterations 0..n-1 are preserved)',
            })
            .exactOptional(),
        }),
      )
      .meta({
        description:
          "path of additional steps to descend into AFTER `step_id`. Each entry represents one level of nesting inside the spawned child of the previous level's container (BranchOne / sequential ForLoop iteration / Subflow). When non-empty, the actual restart point is the LAST entry's step_id.",
      })
      .exactOptional(),
  }),
})

export const postWWorkspaceJobsRunHHashHandler = defineHandler({
  param: z.object({ workspace: z.string(), hash: z.string() }),
  query: z.object({
    scheduled_for: z.iso.datetime({ offset: true }).exactOptional(),
    scheduled_in_secs: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    skip_preprocessor: z.stringbool().exactOptional(),
    parent_job: z.uuid().exactOptional(),
    tag: z.string().exactOptional(),
    cache_ttl: z.string().exactOptional(),
    job_id: z.uuid().exactOptional(),
    retry: z.string().exactOptional(),
    include_header: z.string().exactOptional(),
    invisible_to_owner: z.stringbool().exactOptional(),
  }),
  json: z.object({}),
})

export const postWWorkspaceJobsRunPreviewHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({
    include_header: z.string().exactOptional(),
    invisible_to_owner: z.stringbool().exactOptional(),
    timeout: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    job_id: z.uuid().exactOptional(),
  }),
  json: PreviewSchema,
})

export const postWWorkspaceJobsRunInlinePreviewHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: PreviewInlineSchema,
  response: z.any(),
})

export const postWWorkspaceJobsRunInlinePPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  json: InlineScriptArgsSchema,
  response: z.any(),
})

export const postWWorkspaceJobsRunInlineHHashHandler = defineHandler({
  param: z.object({ workspace: z.string(), hash: z.string() }),
  json: InlineScriptArgsSchema,
  response: z.any(),
})

export const postWWorkspaceJobsRunWaitResultPreviewHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: PreviewSchema,
  response: z.any(),
})

export const postWWorkspaceJobsWorkflowAsCodeJobIdEntrypointHandler = defineHandler({
  param: z.object({ workspace: z.string(), job_id: z.string(), entrypoint: z.string() }),
  json: WorkflowTaskSchema,
})

export const postWWorkspaceJobsRunDependenciesHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({ raw_scripts: z.array(RawScriptForDependenciesSchema), entrypoint: z.string() }),
  response: z.object({ lock: z.string() }),
})

export const postWWorkspaceJobsRunDependenciesAsyncHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({ raw_scripts: z.array(RawScriptForDependenciesSchema), entrypoint: z.string() }),
})

export const postWWorkspaceJobsRunFlowDependenciesAsyncHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({ path: z.string(), flow_value: FlowValueSchema }),
})

export const postWWorkspaceJobsRunFlowTestPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  query: z.object({ job_id: z.uuid().exactOptional() }),
  json: z.object({
    args: ScriptArgsSchema.exactOptional(),
    steps: z
      .record(
        z.string(),
        z.object({
          return_value: z
            .any()
            .meta({ description: 'the step is skipped and returns this value' })
            .exactOptional(),
          function: z
            .string()
            .meta({
              description:
                'name of a function of the code of `caller_job_id` that runs instead of the step (exported, in TypeScript)',
            })
            .exactOptional(),
        }),
      )
      .meta({
        description:
          'step id -> override. A step inside a subflow is named by the path of step ids to it, `sub:inner` for step `inner` of the subflow that step `sub` calls.',
      })
      .exactOptional(),
    caller_job_id: z
      .uuid()
      .meta({
        description:
          'the job whose code defines the replacing functions, usually the calling test; a script run or a script preview. Required with a `function` override.',
      })
      .exactOptional(),
  }),
})

export const postWWorkspaceJobsRunPreviewFlowHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({
    include_header: z.string().exactOptional(),
    invisible_to_owner: z.stringbool().exactOptional(),
    job_id: z.uuid().exactOptional(),
    memory_id: z.string().exactOptional(),
    take_over: z.stringbool().exactOptional(),
  }),
  json: FlowPreviewSchema,
})

export const postWWorkspaceJobsRunAgentPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  query: z.object({
    memory_id: z.string().exactOptional(),
    take_over: z.stringbool().exactOptional(),
  }),
  json: z.object({
    user_message: z.string().exactOptional(),
    user_attachments: z.array(z.any()).exactOptional(),
    previous_messages: z
      .array(z.any())
      .meta({
        description:
          "The history to answer from, as chat messages, when the agent's memory is off.\nAn agent with managed memory reads its conversation instead and ignores this.\n",
      })
      .exactOptional(),
  }),
})

export const postWWorkspaceJobsRunWaitResultPreviewFlowHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({
    memory_id: z.string().exactOptional(),
    take_over: z.stringbool().exactOptional(),
  }),
  json: FlowPreviewSchema,
  response: z.any(),
})

export const postWWorkspaceJobsRunDynamicSelectHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: DynamicInputDataSchema,
})

export const getWWorkspaceJobsQueueListHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({
    order_desc: z.stringbool().exactOptional(),
    created_by: z.string().exactOptional(),
    parent_job: z.uuid().exactOptional(),
    worker: z.string().exactOptional(),
    script_path_exact: z.string().exactOptional(),
    script_path_start: z.string().exactOptional(),
    schedule_path: z.string().exactOptional(),
    trigger_path: z.string().exactOptional(),
    trigger_kind: z.string().exactOptional(),
    script_hash: z.string().exactOptional(),
    started_before: z.iso.datetime({ offset: true }).exactOptional(),
    started_after: z.iso.datetime({ offset: true }).exactOptional(),
    success: z.stringbool().exactOptional(),
    scheduled_for_before_now: z.stringbool().exactOptional(),
    job_kinds: z.string().exactOptional(),
    suspended: z.stringbool().exactOptional(),
    running: z.stringbool().exactOptional(),
    args: z.string().exactOptional(),
    result: z.string().exactOptional(),
    allow_wildcards: z.stringbool().exactOptional(),
    tag: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    all_workspaces: z.stringbool().exactOptional(),
    is_not_schedule: z.stringbool().exactOptional(),
  }),
  response: z.array(QueuedJobSchema),
})

export const getWWorkspaceJobsQueueCountHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({ all_workspaces: z.stringbool().exactOptional() }),
  response: z.object({ database_length: z.int(), suspended: z.int().exactOptional() }),
})

export const getWWorkspaceJobsOldestHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({ all_workspaces: z.stringbool().exactOptional() }),
  response: z.object({ created_at: z.iso.datetime({ offset: true }).exactOptional() }),
})

export const getWWorkspaceJobsCompletedCountHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  response: z.object({ database_length: z.int() }),
})

export const getWWorkspaceJobsCompletedCountJobsHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({
    completed_after_s_ago: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    success: z.stringbool().exactOptional(),
    tags: z.string().exactOptional(),
    all_workspaces: z.stringbool().exactOptional(),
  }),
  response: z.int(),
})

export const getWWorkspaceJobsListFilteredUuidsHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({
    order_desc: z.stringbool().exactOptional(),
    created_by: z.string().exactOptional(),
    label: z.string().exactOptional(),
    worker: z.string().exactOptional(),
    parent_job: z.uuid().exactOptional(),
    script_path_exact: z.string().exactOptional(),
    script_path_start: z.string().exactOptional(),
    schedule_path: z.string().exactOptional(),
    script_hash: z.string().exactOptional(),
    started_before: z.iso.datetime({ offset: true }).exactOptional(),
    started_after: z.iso.datetime({ offset: true }).exactOptional(),
    created_before: z.iso.datetime({ offset: true }).exactOptional(),
    created_after: z.iso.datetime({ offset: true }).exactOptional(),
    completed_before: z.iso.datetime({ offset: true }).exactOptional(),
    completed_after: z.iso.datetime({ offset: true }).exactOptional(),
    created_before_queue: z.iso.datetime({ offset: true }).exactOptional(),
    created_after_queue: z.iso.datetime({ offset: true }).exactOptional(),
    running: z.stringbool().exactOptional(),
    scheduled_for_before_now: z.stringbool().exactOptional(),
    job_kinds: z.string().exactOptional(),
    suspended: z.stringbool().exactOptional(),
    args: z.string().exactOptional(),
    tag: z.string().exactOptional(),
    result: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    is_skipped: z.stringbool().exactOptional(),
    resolved: z.stringbool().exactOptional(),
    is_flow_step: z.stringbool().exactOptional(),
    has_null_parent: z.stringbool().exactOptional(),
    success: z.stringbool().exactOptional(),
    status: z.enum(['success', 'failure', 'canceled', 'skipped']).exactOptional(),
    all_workspaces: z.stringbool().exactOptional(),
    is_not_schedule: z.stringbool().exactOptional(),
  }),
  response: z.array(z.string()),
})

export const getWWorkspaceJobsQueueListFilteredUuidsHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({
    order_desc: z.stringbool().exactOptional(),
    created_by: z.string().exactOptional(),
    parent_job: z.uuid().exactOptional(),
    script_path_exact: z.string().exactOptional(),
    script_path_start: z.string().exactOptional(),
    schedule_path: z.string().exactOptional(),
    script_hash: z.string().exactOptional(),
    started_before: z.iso.datetime({ offset: true }).exactOptional(),
    started_after: z.iso.datetime({ offset: true }).exactOptional(),
    success: z.stringbool().exactOptional(),
    scheduled_for_before_now: z.stringbool().exactOptional(),
    job_kinds: z.string().exactOptional(),
    suspended: z.stringbool().exactOptional(),
    running: z.stringbool().exactOptional(),
    args: z.string().exactOptional(),
    result: z.string().exactOptional(),
    allow_wildcards: z.stringbool().exactOptional(),
    tag: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    concurrency_key: z.string().exactOptional(),
    has_null_parent: z.stringbool().exactOptional(),
    all_workspaces: z.stringbool().exactOptional(),
    is_not_schedule: z.stringbool().exactOptional(),
  }),
  response: z.array(z.string()),
})

export const postWWorkspaceJobsQueueRunNowIdHandler = defineHandler({
  param: z.object({ workspace: z.string(), id: z.uuid() }),
})

export const postWWorkspaceJobsQueueCancelSelectionHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({
    force_cancel: z.stringbool().exactOptional(),
    all_workspaces: z.stringbool().exactOptional(),
  }),
  json: z.array(z.string()),
  response: z.array(z.string()),
})

export const getWWorkspaceJobsGetOtelTracesIdHandler = defineHandler({
  param: z.object({ workspace: z.string(), id: z.uuid() }),
  response: z.array(z.object({})),
})

export const postWWorkspaceTriggerTriggerKindResumeSuspendedTriggerJobsTriggerPathHandler =
  defineHandler({
    param: z.object({
      workspace: z.string(),
      trigger_kind: JobTriggerKindSchema,
      trigger_path: z.string(),
    }),
    json: z.object({
      job_ids: z
        .array(z.uuid())
        .meta({
          description:
            'Optional list of specific job UUIDs to reassign. If not provided, all suspended jobs for the trigger will be reassigned.',
        })
        .exactOptional(),
    }),
    response: z.string(),
  })

export const postWWorkspaceTriggerTriggerKindCancelSuspendedTriggerJobsTriggerPathHandler =
  defineHandler({
    param: z.object({
      workspace: z.string(),
      trigger_kind: JobTriggerKindSchema,
      trigger_path: z.string(),
    }),
    json: z.object({
      job_ids: z
        .array(z.uuid())
        .meta({
          description:
            'Optional list of specific job UUIDs to cancel. If not provided, all suspended jobs for the trigger will be canceled.',
        })
        .exactOptional(),
    }),
    response: z.string(),
  })

export const getWWorkspaceJobsCompletedListHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({
    order_desc: z.stringbool().exactOptional(),
    created_by: z.string().exactOptional(),
    label: z.string().exactOptional(),
    worker: z.string().exactOptional(),
    parent_job: z.uuid().exactOptional(),
    script_path_exact: z.string().exactOptional(),
    script_path_start: z.string().exactOptional(),
    schedule_path: z.string().exactOptional(),
    script_hash: z.string().exactOptional(),
    started_before: z.iso.datetime({ offset: true }).exactOptional(),
    started_after: z.iso.datetime({ offset: true }).exactOptional(),
    success: z.stringbool().exactOptional(),
    status: z.enum(['success', 'failure', 'canceled', 'skipped']).exactOptional(),
    job_kinds: z.string().exactOptional(),
    args: z.string().exactOptional(),
    result: z.string().exactOptional(),
    allow_wildcards: z.stringbool().exactOptional(),
    tag: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    is_skipped: z.stringbool().exactOptional(),
    resolved: z.stringbool().exactOptional(),
    is_flow_step: z.stringbool().exactOptional(),
    has_null_parent: z.stringbool().exactOptional(),
    is_not_schedule: z.stringbool().exactOptional(),
  }),
  response: z.array(CompletedJobSchema),
})

export const getWWorkspaceJobsCompletedExportHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(ExportableCompletedJobSchema),
})

export const postWWorkspaceJobsCompletedImportHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.array(ExportableCompletedJobSchema),
})

export const getWWorkspaceJobsQueueExportHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(ExportableQueuedJobSchema),
})

export const postWWorkspaceJobsQueueImportHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.array(ExportableQueuedJobSchema),
})

export const postWWorkspaceJobsDeleteHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.array(z.uuid()).meta({ description: 'Array of job IDs to delete' }),
})

export const getWWorkspaceJobsRecentRunsHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({
    folder: z.string().exactOptional(),
    failed_ids_kind: z.enum(['script', 'flow', 'agent']).exactOptional(),
    failed_ids_path: z.string().exactOptional(),
  }),
  response: z.object({
    window_hours: z.int(),
    capped: z
      .boolean()
      .meta({
        description:
          'the window holds more runs than were read, so counts cover the newest ones only',
      }),
    total_runs: z.int(),
    failed_runs: z.int(),
    failing_items: z.int(),
    running_items: z.int(),
    items: z.array(
      z.object({
        path: z.string(),
        kind: z.enum(['script', 'flow', 'agent']),
        summary: z.string().exactOptional(),
        status: RecentRunStatusSchema,
        failed_runs: z
          .int()
          .meta({
            description:
              'unresolved failed runs of the item over the whole window, not only those in runs',
          }),
        failed_run_ids: z
          .array(z.uuid())
          .meta({
            description:
              'the ids of those failed runs, only for the item named by failed_ids_kind and failed_ids_path',
          })
          .exactOptional(),
        runs: z.array(
          z.object({
            id: z.uuid(),
            status: RecentRunStatusSchema,
            ran_at: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'when the run started, or was created for one that has not reported a start',
              }),
            duration_ms: z.int().exactOptional(),
          }),
        ),
      }),
    ),
    hidden_items: z
      .array(RecentRunHiddenItemSchema)
      .meta({
        description:
          'the items the caller hid, within the folder, whether or not they ran in the window; their runs are left out of items and of every count',
      }),
  }),
})

export const postWWorkspaceJobsRecentRunsHideHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: RecentRunItemRefsSchema,
})

export const postWWorkspaceJobsRecentRunsUnhideHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: RecentRunItemRefsSchema,
})

export const getWWorkspaceJobsListHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({
    created_by: z.string().exactOptional(),
    label: z.string().exactOptional(),
    worker: z.string().exactOptional(),
    parent_job: z.uuid().exactOptional(),
    script_path_exact: z.string().exactOptional(),
    script_path_start: z.string().exactOptional(),
    schedule_path: z.string().exactOptional(),
    script_hash: z.string().exactOptional(),
    started_before: z.iso.datetime({ offset: true }).exactOptional(),
    started_after: z.iso.datetime({ offset: true }).exactOptional(),
    created_before: z.iso.datetime({ offset: true }).exactOptional(),
    created_after: z.iso.datetime({ offset: true }).exactOptional(),
    completed_before: z.iso.datetime({ offset: true }).exactOptional(),
    completed_after: z.iso.datetime({ offset: true }).exactOptional(),
    created_before_queue: z.iso.datetime({ offset: true }).exactOptional(),
    created_after_queue: z.iso.datetime({ offset: true }).exactOptional(),
    running: z.stringbool().exactOptional(),
    scheduled_for_before_now: z.stringbool().exactOptional(),
    job_kinds: z.string().exactOptional(),
    suspended: z.stringbool().exactOptional(),
    args: z.string().exactOptional(),
    tag: z.string().exactOptional(),
    result: z.string().exactOptional(),
    allow_wildcards: z.stringbool().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    trigger_kind: z.string().exactOptional(),
    is_skipped: z.stringbool().exactOptional(),
    resolved: z.stringbool().exactOptional(),
    is_flow_step: z.stringbool().exactOptional(),
    has_null_parent: z.stringbool().exactOptional(),
    success: z.stringbool().exactOptional(),
    status: z.enum(['success', 'failure', 'canceled', 'skipped']).exactOptional(),
    all_workspaces: z.stringbool().exactOptional(),
    is_not_schedule: z.stringbool().exactOptional(),
    excludes_entrypoint_override: z.stringbool().exactOptional(),
    broad_filter: z.string().exactOptional(),
  }),
  response: z.array(JobSchema),
})

export const getWWorkspaceJobsUGetIdHandler = defineHandler({
  param: z.object({ workspace: z.string(), id: z.uuid() }),
  query: z.object({
    no_logs: z.stringbool().exactOptional(),
    no_code: z.stringbool().exactOptional(),
    approval_token: z.string().exactOptional(),
  }),
  response: JobSchema,
})

export const getWWorkspaceJobsUGetRootJobIdIdHandler = defineHandler({
  param: z.object({ workspace: z.string(), id: z.uuid() }),
  response: z.string(),
})

export const getWWorkspaceJobsWorkerIsDrainingIdHandler = defineHandler({
  param: z.object({ workspace: z.string(), id: z.uuid() }),
  response: z.boolean(),
})

export const getWWorkspaceJobsUGetLogsIdHandler = defineHandler({
  param: z.object({ workspace: z.string(), id: z.uuid() }),
  query: z.object({ remove_ansi_warnings: z.stringbool().exactOptional() }),
})

export const getWWorkspaceJobsUGetFlowAllLogsIdHandler = defineHandler({
  param: z.object({ workspace: z.string(), id: z.uuid() }),
})

export const getWWorkspaceJobsUGetFlowAllLogsStructuredIdHandler = defineHandler({
  param: z.object({ workspace: z.string(), id: z.uuid() }),
  response: z.array(
    z.object({
      job_id: z.string(),
      label: z
        .string()
        .meta({
          description: "human-readable label describing the job's position in the flow tree",
        }),
      kind: z.string().meta({ description: 'job kind (script, flow, forloopflow, ...)' }),
      flow_step_id: z.string().nullable().exactOptional(),
      step_path: z
        .string()
        .nullable()
        .meta({ description: 'materialized step path (e.g. "a/b")' })
        .exactOptional(),
      depth: z.int().meta({ description: 'depth in the flow tree (0 for the root flow job)' }),
      parent_module_type: z
        .string()
        .nullable()
        .meta({ description: 'parent module type (forloopflow, branchall, ...)' })
        .exactOptional(),
      sibling_index: z
        .int()
        .meta({ description: '1-based index of this job among siblings sharing the same step' }),
      sibling_count: z
        .int()
        .meta({ description: 'total number of siblings sharing the same step' }),
      logs: z.string(),
    }),
  ),
})

export const getWWorkspaceJobsUGetFlowAllResultsIdHandler = defineHandler({
  param: z.object({ workspace: z.string(), id: z.uuid() }),
  query: z.object({
    max_result_len: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    step: z.string().exactOptional(),
  }),
  response: z.object({
    enclosing_job: z
      .uuid()
      .meta({
        description:
          'set when the requested job is itself a step of a larger flow run; id of the flow run directly enclosing it',
      })
      .exactOptional(),
    entries: z.array(
      z.object({
        job_id: z.string(),
        label: z
          .string()
          .meta({
            description: "human-readable label describing the job's position in the flow tree",
          }),
        kind: z.string().meta({ description: 'job kind (script, flow, forloopflow, ...)' }),
        flow_step_id: z.string().nullable().exactOptional(),
        step_path: z
          .string()
          .nullable()
          .meta({ description: 'materialized step path (e.g. "a/b")' })
          .exactOptional(),
        depth: z.int().meta({ description: 'depth in the flow tree (0 for the root flow job)' }),
        parent_module_type: z
          .string()
          .nullable()
          .meta({ description: 'parent module type (forloopflow, branchall, ...)' })
          .exactOptional(),
        sibling_index: z
          .int()
          .meta({ description: '1-based index of this job among siblings sharing the same step' }),
        sibling_count: z
          .int()
          .meta({ description: 'total number of siblings sharing the same step' }),
        status: z.enum([
          'success',
          'failure',
          'canceled',
          'skipped',
          'suspended',
          'running',
          'queued',
        ]),
        success: z.boolean().exactOptional(),
        duration_ms: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        started_at: z.iso.datetime({ offset: true }).exactOptional(),
        result_prefix: z
          .string()
          .meta({
            description:
              'result JSON text truncated to the per-entry budget; absent until the job has completed',
          })
          .exactOptional(),
        result_length: z
          .int()
          .meta({
            description:
              'full length in characters of the result JSON text (greater than the prefix length when truncated)',
          })
          .exactOptional(),
      }),
    ),
    truncated: z
      .boolean()
      .meta({
        description:
          'true when the tree has more jobs than the entry cap; entries then hold the depth-first prefix',
      })
      .exactOptional(),
    scope_filtered: z
      .boolean()
      .meta({
        description:
          "true when the caller's token is tag-scoped; steps running on other tags are omitted",
      })
      .exactOptional(),
    step_error: z
      .string()
      .meta({
        description:
          'set when step was provided but could not be resolved; a diagnostic listing available step ids or iteration statuses',
      })
      .exactOptional(),
  }),
})

export const getWWorkspaceJobsUGetCompletedLogsTailIdHandler = defineHandler({
  param: z.object({ workspace: z.string(), id: z.uuid() }),
})

export const getWWorkspaceJobsUGetArgsIdHandler = defineHandler({
  param: z.object({ workspace: z.string(), id: z.uuid() }),
  response: z.any(),
})

export const postWWorkspaceJobsUQueueGetStartedAtByIdsHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.array(z.string()),
  response: z.array(z.iso.datetime({ offset: true })),
})

export const getWWorkspaceJobsUGetupdateIdHandler = defineHandler({
  param: z.object({ workspace: z.string(), id: z.uuid() }),
  query: z.object({
    running: z.stringbool().exactOptional(),
    log_offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    stream_offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    get_progress: z.stringbool().exactOptional(),
    no_logs: z.stringbool().exactOptional(),
  }),
  response: z.object({
    running: z.boolean().exactOptional(),
    completed: z.boolean().exactOptional(),
    new_logs: z.string().exactOptional(),
    log_offset: z.int().exactOptional(),
    mem_peak: z.int().exactOptional(),
    progress: z.int().exactOptional(),
    stream_offset: z.int().exactOptional(),
    new_result_stream: z.string().exactOptional(),
    flow_status: FlowStatusSchema.exactOptional(),
    workflow_as_code_status: WorkflowStatusSchema.exactOptional(),
  }),
})

export const getWWorkspaceJobsUGetupdateSseIdHandler = defineHandler({
  param: z.object({ workspace: z.string(), id: z.uuid() }),
  query: z.object({
    running: z.stringbool().exactOptional(),
    log_offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    stream_offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    get_progress: z.stringbool().exactOptional(),
    only_result: z.stringbool().exactOptional(),
    no_logs: z.stringbool().exactOptional(),
    fast: z.stringbool().exactOptional(),
  }),
})

export const getWWorkspaceJobsUGetLogFilePathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
})

export const getWWorkspaceJobsUGetFlowDebugInfoIdHandler = defineHandler({
  param: z.object({ workspace: z.string(), id: z.uuid() }),
  response: z.any(),
})

export const getWWorkspaceJobsUCompletedGetIdHandler = defineHandler({
  param: z.object({ workspace: z.string(), id: z.uuid() }),
  response: CompletedJobSchema,
})

export const getWWorkspaceJobsUCompletedGetResultIdHandler = defineHandler({
  param: z.object({ workspace: z.string(), id: z.uuid() }),
  query: z.object({
    suspended_job: z.string().exactOptional(),
    resume_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    secret: z.string().exactOptional(),
    approver: z.string().exactOptional(),
  }),
  response: z.any(),
})

export const getWWorkspaceJobsUCompletedGetResultShapeIdHandler = defineHandler({
  param: z.object({ workspace: z.string(), id: z.uuid() }),
  query: z.object({ json_path: z.string().exactOptional() }),
  response: z.object({
    type: z
      .string()
      .meta({ description: 'the JSON type of the value (object, array, string, ...)' }),
    length: z.int().meta({ description: "characters in the value's JSON text" }),
    keys: z
      .array(z.string())
      .meta({ description: 'up to 20 of the keys, for an object' })
      .exactOptional(),
    item_count: z.int().meta({ description: 'the number of elements, for a list' }).exactOptional(),
    items: z
      .array(z.object({ length: z.int(), keys: z.array(z.string()).exactOptional() }))
      .meta({ description: 'the first 100 elements, for a list' })
      .exactOptional(),
  }),
})

export const getWWorkspaceJobsUCompletedGetResultMaybeIdHandler = defineHandler({
  param: z.object({ workspace: z.string(), id: z.uuid() }),
  query: z.object({
    get_started: z.stringbool().exactOptional(),
    wait_for_child: z.stringbool().exactOptional(),
  }),
  response: z.object({
    completed: z.boolean(),
    result: z.any(),
    success: z.boolean().exactOptional(),
    started: z.boolean().exactOptional(),
    is_skipped: z
      .boolean()
      .meta({
        description:
          'set when the job is completed; true if it ended as skipped (also counted as success)',
      })
      .exactOptional(),
  }),
})

export const getWWorkspaceJobsUCompletedGetTimingIdHandler = defineHandler({
  param: z.object({ workspace: z.string(), id: z.uuid() }),
  response: z.object({
    created_at: z.iso.datetime({ offset: true }),
    started_at: z.iso.datetime({ offset: true }).exactOptional(),
    duration_ms: z.int().exactOptional(),
  }),
})

export const getWWorkspaceJobsUDispatchEventsIdHandler = defineHandler({
  param: z.object({ workspace: z.string(), id: z.uuid() }),
  response: z.array(
    z.object({
      subscriber_path: z.string(),
      asset_kind: z.enum([
        's3object',
        'resource',
        'variable',
        'ducklake',
        'datatable',
        'volume',
        'dbt',
      ]),
      asset_path: z.string(),
      outcome: z.enum(['dispatched', 'join_pending', 'skipped']),
      child_job_id: z.uuid().exactOptional(),
      partition: z.string().exactOptional(),
      received_inputs: z.int().exactOptional(),
      required_inputs: z.int().exactOptional(),
      debounce_s: z.int().exactOptional(),
      reason: z.string().exactOptional(),
      created_at: z.iso.datetime({ offset: true }),
    }),
  ),
})

export const getWWorkspaceJobsAssetDispatchEdgesHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({
    path_start: z.string(),
    created_after: z.iso.datetime({ offset: true }).exactOptional(),
  }),
  response: z.array(
    z.object({
      producer_job_id: z.uuid(),
      child_job_id: z
        .uuid()
        .meta({ description: 'Set for `dispatched`; absent for `join_pending` inputs.' })
        .exactOptional(),
      subscriber_path: z.string(),
      outcome: z.enum(['dispatched', 'join_pending']),
      asset_kind: z.enum([
        's3object',
        'resource',
        'variable',
        'ducklake',
        'datatable',
        'volume',
        'dbt',
      ]),
      asset_path: z.string(),
      created_at: z.iso.datetime({ offset: true }),
    }),
  ),
})

export const postWWorkspaceJobsCompletedDeleteIdHandler = defineHandler({
  param: z.object({ workspace: z.string(), id: z.uuid() }),
  response: CompletedJobSchema,
})

export const postWWorkspaceJobsCompletedResolveHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({
    job_ids: z.array(z.uuid()).max(1000),
    note: z
      .string()
      .max(2000)
      .meta({
        description:
          "a person's explanation of why the failure is considered handled. Enterprise-only: ignored outside enterprise",
      })
      .exactOptional(),
    superseded_by: z
      .uuid()
      .meta({
        description:
          "id of a later successful run of the same runnable that supersedes the failure. Verified server-side, and the resulting note is the server's own wording, so it is recorded regardless of licence. A claim that cannot be verified resolves nothing",
      })
      .exactOptional(),
  }),
  response: z.array(z.uuid()),
})

export const postWWorkspaceJobsCompletedUnresolveHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({ job_ids: z.array(z.uuid()).max(1000) }),
  response: z.array(z.uuid()),
})

export const postWWorkspaceJobsUQueueCancelIdHandler = defineHandler({
  param: z.object({ workspace: z.string(), id: z.uuid() }),
  json: z.object({ reason: z.string().exactOptional() }),
})

export const postWWorkspaceJobsUQueueCancelPersistentPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  json: z.object({ reason: z.string().exactOptional() }),
})

export const postWWorkspaceJobsUQueueForceCancelIdHandler = defineHandler({
  param: z.object({ workspace: z.string(), id: z.uuid() }),
  json: z.object({ reason: z.string().exactOptional() }),
})

export const getWWorkspaceJobsQueuePositionScheduledForHandler = defineHandler({
  param: z.object({
    workspace: z.string(),
    scheduled_for: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'The scheduled for timestamp in milliseconds' }),
  }),
  response: z.object({
    position: z
      .int()
      .meta({
        description: 'The position in queue (1-based), null if not in queue or already running',
      })
      .exactOptional(),
  }),
})

export const getWWorkspaceJobsQueueScheduledForIdHandler = defineHandler({
  param: z.object({ workspace: z.string(), id: z.uuid() }),
  response: z.int(),
})

export const getWWorkspaceJobsJobSignatureIdResumeIdHandler = defineHandler({
  param: z.object({
    workspace: z.string(),
    id: z.uuid(),
    resume_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ approver: z.string().exactOptional() }),
})

export const getWWorkspaceJobsResumeUrlsIdResumeIdHandler = defineHandler({
  param: z.object({
    workspace: z.string(),
    id: z.uuid(),
    resume_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    approver: z.string().exactOptional(),
    flow_level: z.stringbool().exactOptional(),
  }),
  response: z.object({ approvalPage: z.string(), resume: z.string(), cancel: z.string() }),
})

export const getWWorkspaceJobsWacApprovalUrlsIdStepKeyHandler = defineHandler({
  param: z.object({ workspace: z.string(), id: z.uuid(), step_key: z.string() }),
  query: z.object({ approver: z.string().exactOptional() }),
  response: z.object({ approvalPage: z.string(), resume: z.string(), cancel: z.string() }),
})

export const getWWorkspaceJobsSlackApprovalIdHandler = defineHandler({
  param: z.object({ workspace: z.string(), id: z.uuid() }),
  query: z.object({
    approver: z.string().exactOptional(),
    message: z.string().exactOptional(),
    slack_resource_path: z.string(),
    channel_id: z.string(),
    flow_step_id: z.string(),
    default_args_json: z.string().exactOptional(),
    dynamic_enums_json: z.string().exactOptional(),
    resume_button_text: z.string().exactOptional(),
    cancel_button_text: z.string().exactOptional(),
  }),
})

export const getWWorkspaceJobsTeamsApprovalIdHandler = defineHandler({
  param: z.object({ workspace: z.string(), id: z.uuid() }),
  query: z.object({
    approver: z.string().exactOptional(),
    message: z.string().exactOptional(),
    team_name: z.string(),
    channel_name: z.string(),
    flow_step_id: z.string(),
    default_args_json: z.string().exactOptional(),
    dynamic_enums_json: z.string().exactOptional(),
    resume_button_text: z.string().exactOptional(),
    cancel_button_text: z.string().exactOptional(),
  }),
})

export const postWWorkspaceJobsUFlowResumeSuspendedJobIdHandler = defineHandler({
  param: z.object({ workspace: z.string(), job_id: z.uuid() }),
  json: z.object({
    payload: z
      .any()
      .meta({
        description:
          "payload to send to the resumed job. On a denial, a string `reason` in it is shown in the step's error and the audit log.\n",
      })
      .exactOptional(),
    approval_token: z
      .string()
      .meta({ description: 'approval token for unauthenticated access' })
      .exactOptional(),
    approved: z
      .boolean()
      .default(true)
      .meta({ description: 'whether to approve (true) or cancel (false) the job' })
      .exactOptional(),
  }),
})

export const getWWorkspaceJobsUFlowApprovalInfoJobIdHandler = defineHandler({
  param: z.object({ workspace: z.string(), job_id: z.uuid() }),
  query: z.object({ token: z.string().exactOptional() }),
  response: z.object({
    flow_id: z.uuid(),
    form_schema: z.any().meta({ description: 'form schema for the approval step' }).exactOptional(),
    description: z.any().meta({ description: 'description of the approval step' }).exactOptional(),
    approval_conditions: z
      .object({
        user_auth_required: z.boolean(),
        user_groups_required: z.array(z.string()),
        self_approval_disabled: z.boolean(),
      })
      .exactOptional(),
    can_approve: z
      .boolean()
      .meta({ description: 'whether the current user/token holder can approve' }),
    user_auth_required: z
      .boolean()
      .meta({ description: 'whether user authentication is required to approve' }),
    hide_cancel: z
      .boolean()
      .meta({ description: 'whether to hide the cancel button in the UI' })
      .exactOptional(),
    skin: z
      .enum(['detailed', 'minimal'])
      .meta({ description: 'how the approval page presents the request' }),
    step_summary: z
      .string()
      .meta({ description: 'summary of the approval step, for the page title' })
      .exactOptional(),
    flow_summary: z
      .string()
      .meta({ description: 'summary of the flow or workflow the approval belongs to' })
      .exactOptional(),
    required_events: z
      .int()
      .meta({ description: 'approvals the step requires; absent for a workflow as code' })
      .exactOptional(),
    approvers: z.array(
      z.object({
        resume_id: z.int(),
        approver: z.string(),
        approved_at: z.iso.datetime({ offset: true }).exactOptional(),
        approved: z.boolean().exactOptional(),
      }),
    ),
    view_token: z
      .string()
      .meta({
        description:
          "Share-read-link token for the flow. An authenticated workspace member can append it as a `view_token` query param on the run page to read a flow they don't otherwise have access to.",
      })
      .exactOptional(),
  }),
})

export const getWWorkspaceJobsUResumeIdResumeIdSignatureHandler = defineHandler({
  param: z.object({
    workspace: z.string(),
    id: z.uuid(),
    resume_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    signature: z.string(),
  }),
  query: z.object({ payload: z.string().exactOptional(), approver: z.string().exactOptional() }),
})

export const postWWorkspaceJobsUResumeIdResumeIdSignatureHandler = defineHandler({
  param: z.object({
    workspace: z.string(),
    id: z.uuid(),
    resume_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    signature: z.string(),
  }),
  query: z.object({ approver: z.string().exactOptional() }),
  json: z.object({}),
})

export const getWWorkspaceJobsFlowUserStatesIdKeyHandler = defineHandler({
  param: z.object({ workspace: z.string(), id: z.uuid(), key: z.string() }),
  response: z.any(),
})

export const postWWorkspaceJobsFlowUserStatesIdKeyHandler = defineHandler({
  param: z.object({ workspace: z.string(), id: z.uuid(), key: z.string() }),
  json: z.any(),
})

export const postWWorkspaceJobsFlowResumeIdHandler = defineHandler({
  param: z.object({ workspace: z.string(), id: z.uuid() }),
  json: z.object({}),
})

export const getWWorkspaceJobsUCancelIdResumeIdSignatureHandler = defineHandler({
  param: z.object({
    workspace: z.string(),
    id: z.uuid(),
    resume_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    signature: z.string(),
  }),
  query: z.object({ approver: z.string().exactOptional() }),
})

export const postWWorkspaceJobsUCancelIdResumeIdSignatureHandler = defineHandler({
  param: z.object({
    workspace: z.string(),
    id: z.uuid(),
    resume_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    signature: z.string(),
  }),
  query: z.object({ approver: z.string().exactOptional() }),
  json: z.object({}),
})

export const getWWorkspaceJobsUGetFlowIdResumeIdSignatureHandler = defineHandler({
  param: z.object({
    workspace: z.string(),
    id: z.uuid(),
    resume_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    signature: z.string(),
  }),
  query: z.object({ approver: z.string().exactOptional() }),
  response: z.object({
    job: JobSchema,
    approvers: z.array(
      z.object({
        resume_id: z.int(),
        approver: z.string(),
        approved_at: z.iso.datetime({ offset: true }).exactOptional(),
        approved: z.boolean().exactOptional(),
      }),
    ),
    view_token: z
      .string()
      .meta({
        description:
          "Share-read-link token for the parent flow. An authenticated workspace member can append it as a `view_token` query param on the run page to read a flow they don't otherwise have access to.",
      })
      .exactOptional(),
  }),
})

export const postWWorkspaceSchedulesCreateHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: NewScheduleSchema,
})

export const postWWorkspaceSchedulesUpdatePathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  json: EditScheduleSchema,
})

export const postWWorkspaceSchedulesSetenabledPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  json: z.object({
    enabled: z.boolean(),
    force: z
      .boolean()
      .meta({
        description:
          'Bypass the parent-state conflict warning when enabling a schedule in a fork whose parent has the same path enabled.\n',
      })
      .exactOptional(),
  }),
})

export const deleteWWorkspaceSchedulesDeletePathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
})

export const getWWorkspaceSchedulesGetPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  query: z.object({ get_draft: z.stringbool().exactOptional() }),
  response: z.intersection(ScheduleSchema, UserDraftOverlaySchema),
})

export const getWWorkspaceSchedulesExistsPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  response: z.boolean(),
})

export const getWWorkspaceSchedulesListHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    args: z.string().exactOptional(),
    path: z.string().exactOptional(),
    is_flow: z.stringbool().exactOptional(),
    path_start: z.string().exactOptional(),
    schedule_path: z.string().exactOptional(),
    description: z.string().exactOptional(),
    summary: z.string().exactOptional(),
    broad_filter: z.string().exactOptional(),
    label: z.string().exactOptional(),
    include_draft_only: z.stringbool().exactOptional(),
  }),
  response: z.array(ScheduleSchema),
})

export const getWWorkspaceSchedulesListWithJobsHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(ScheduleWJobsSchema),
})

export const postWWorkspaceSchedulesSetdefaulthandlerHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({
    handler_type: z.enum(['error', 'recovery', 'success']),
    override_existing: z.boolean(),
    path: z.string().exactOptional(),
    extra_args: z.object({}).exactOptional(),
    number_of_occurence: z.int().exactOptional(),
    number_of_occurence_exact: z.boolean().exactOptional(),
    workspace_handler_muted: z.boolean().exactOptional(),
  }),
})

export const postWWorkspaceOpenapiGenerateHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: GenerateOpenapiSpecSchema,
})

export const postWWorkspaceOpenapiDownloadHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: GenerateOpenapiSpecSchema,
})

export const postWWorkspaceHttpTriggersCreateManyHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.array(NewHttpTriggerSchema),
})

export const postWWorkspaceHttpTriggersCreateHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: NewHttpTriggerSchema,
})

export const postWWorkspaceHttpTriggersUpdatePathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  json: EditHttpTriggerSchema,
})

export const deleteWWorkspaceHttpTriggersDeletePathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
})

export const getWWorkspaceHttpTriggersGetPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  query: z.object({ get_draft: z.stringbool().exactOptional() }),
  response: z.intersection(HttpTriggerSchema, UserDraftOverlaySchema),
})

export const getWWorkspaceHttpTriggersListHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    path: z.string().exactOptional(),
    is_flow: z.stringbool().exactOptional(),
    path_start: z.string().exactOptional(),
    label: z.string().exactOptional(),
    include_draft_only: z.stringbool().exactOptional(),
  }),
  response: z.array(HttpTriggerSchema),
})

export const getWWorkspaceHttpTriggersExistsPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  response: z.boolean(),
})

export const postWWorkspaceHttpTriggersRouteExistsHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({
    route_path: z.string(),
    http_method: HttpMethodSchema,
    trigger_path: z.string().exactOptional(),
    workspaced_route: z.boolean().exactOptional(),
  }),
  response: z.boolean(),
})

export const postWWorkspaceHttpTriggersSetmodePathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  json: z.object({
    mode: TriggerModeSchema,
    force: z
      .boolean()
      .meta({
        description:
          'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
      })
      .exactOptional(),
  }),
})

export const postWWorkspaceWebsocketTriggersCreateHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: NewWebsocketTriggerSchema,
})

export const postWWorkspaceWebsocketTriggersUpdatePathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  json: EditWebsocketTriggerSchema,
})

export const deleteWWorkspaceWebsocketTriggersDeletePathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
})

export const getWWorkspaceWebsocketTriggersGetPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  query: z.object({ get_draft: z.stringbool().exactOptional() }),
  response: z.intersection(WebsocketTriggerSchema, UserDraftOverlaySchema),
})

export const getWWorkspaceWebsocketTriggersListHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    path: z.string().exactOptional(),
    is_flow: z.stringbool().exactOptional(),
    path_start: z.string().exactOptional(),
    label: z.string().exactOptional(),
    include_draft_only: z.stringbool().exactOptional(),
  }),
  response: z.array(WebsocketTriggerSchema),
})

export const getWWorkspaceWebsocketTriggersExistsPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  response: z.boolean(),
})

export const postWWorkspaceWebsocketTriggersSetmodePathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  json: z.object({
    mode: TriggerModeSchema,
    force: z
      .boolean()
      .meta({
        description:
          'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
      })
      .exactOptional(),
  }),
})

export const postWWorkspaceWebsocketTriggersTestHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({
    url: z.string(),
    url_runnable_args: ScriptArgsSchema.exactOptional(),
    can_return_message: z.boolean(),
  }),
})

export const postWWorkspaceKafkaTriggersCreateHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: NewKafkaTriggerSchema,
})

export const postWWorkspaceKafkaTriggersUpdatePathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  json: EditKafkaTriggerSchema,
})

export const deleteWWorkspaceKafkaTriggersDeletePathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
})

export const getWWorkspaceKafkaTriggersGetPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  query: z.object({ get_draft: z.stringbool().exactOptional() }),
  response: z.intersection(KafkaTriggerSchema, UserDraftOverlaySchema),
})

export const getWWorkspaceKafkaTriggersListHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    path: z.string().exactOptional(),
    is_flow: z.stringbool().exactOptional(),
    path_start: z.string().exactOptional(),
    label: z.string().exactOptional(),
    include_draft_only: z.stringbool().exactOptional(),
  }),
  response: z.array(KafkaTriggerSchema),
})

export const getWWorkspaceKafkaTriggersExistsPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  response: z.boolean(),
})

export const postWWorkspaceKafkaTriggersSetmodePathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  json: z.object({
    mode: TriggerModeSchema,
    force: z
      .boolean()
      .meta({
        description:
          'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
      })
      .exactOptional(),
  }),
})

export const postWWorkspaceKafkaTriggersTestHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({ connection: z.object({}) }),
})

export const postWWorkspaceKafkaTriggersResetOffsetsPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
})

export const postWWorkspaceKafkaTriggersCommitOffsetsPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  json: z.object({
    topic: z.string(),
    partition: z.int32(),
    offset: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
  }),
})

export const postWWorkspaceNatsTriggersCreateHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: NewNatsTriggerSchema,
})

export const postWWorkspaceNatsTriggersUpdatePathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  json: EditNatsTriggerSchema,
})

export const deleteWWorkspaceNatsTriggersDeletePathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
})

export const getWWorkspaceNatsTriggersGetPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  query: z.object({ get_draft: z.stringbool().exactOptional() }),
  response: z.intersection(NatsTriggerSchema, UserDraftOverlaySchema),
})

export const getWWorkspaceNatsTriggersListHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    path: z.string().exactOptional(),
    is_flow: z.stringbool().exactOptional(),
    path_start: z.string().exactOptional(),
    label: z.string().exactOptional(),
    include_draft_only: z.stringbool().exactOptional(),
  }),
  response: z.array(NatsTriggerSchema),
})

export const getWWorkspaceNatsTriggersExistsPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  response: z.boolean(),
})

export const postWWorkspaceNatsTriggersSetmodePathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  json: z.object({
    mode: TriggerModeSchema,
    force: z
      .boolean()
      .meta({
        description:
          'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
      })
      .exactOptional(),
  }),
})

export const postWWorkspaceNatsTriggersTestHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({ connection: z.object({}) }),
})

export const postWWorkspaceSqsTriggersCreateHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: NewSqsTriggerSchema,
})

export const postWWorkspaceSqsTriggersUpdatePathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  json: EditSqsTriggerSchema,
})

export const deleteWWorkspaceSqsTriggersDeletePathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
})

export const getWWorkspaceSqsTriggersGetPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  query: z.object({ get_draft: z.stringbool().exactOptional() }),
  response: z.intersection(SqsTriggerSchema, UserDraftOverlaySchema),
})

export const getWWorkspaceSqsTriggersListHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    path: z.string().exactOptional(),
    is_flow: z.stringbool().exactOptional(),
    path_start: z.string().exactOptional(),
    label: z.string().exactOptional(),
    include_draft_only: z.stringbool().exactOptional(),
  }),
  response: z.array(SqsTriggerSchema),
})

export const getWWorkspaceSqsTriggersExistsPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  response: z.boolean(),
})

export const postWWorkspaceSqsTriggersSetmodePathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  json: z.object({
    mode: TriggerModeSchema,
    force: z
      .boolean()
      .meta({
        description:
          'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
      })
      .exactOptional(),
  }),
})

export const postWWorkspaceSqsTriggersTestHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({ connection: z.object({}) }),
})

export const getWWorkspaceNativeTriggersIntegrationsListHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  response: z.array(WorkspaceIntegrationsSchema),
})

export const getWWorkspaceNativeTriggersIntegrationsWorkspaceAppsHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  response: z.array(NativeServiceNameSchema),
})

export const getWWorkspaceNativeTriggersIntegrationsServiceNameRequiredScopesHandler =
  defineHandler({
    param: z.object({ workspace: z.string(), service_name: NativeServiceNameSchema }),
    response: z.array(z.string()),
  })

export const getWWorkspaceNativeTriggersIntegrationsServiceNameExistsHandler = defineHandler({
  param: z.object({ workspace: z.string(), service_name: NativeServiceNameSchema }),
  response: z.boolean(),
})

export const postWWorkspaceNativeTriggersIntegrationsServiceNameCreateHandler = defineHandler({
  param: z.object({ workspace: z.string(), service_name: NativeServiceNameSchema }),
  json: WorkspaceOAuthConfigSchema,
})

export const postWWorkspaceNativeTriggersIntegrationsServiceNameGenerateConnectUrlHandler =
  defineHandler({
    param: z.object({ workspace: z.string(), service_name: NativeServiceNameSchema }),
    json: z.object({ scopes: z.array(z.string()).exactOptional() }),
    response: z.string(),
  })

export const getWWorkspaceNativeTriggersIntegrationsServiceNameInstanceSharingAvailableHandler =
  defineHandler({
    param: z.object({ workspace: z.string(), service_name: NativeServiceNameSchema }),
    response: z.boolean(),
  })

export const getWWorkspaceNativeTriggersIntegrationsServiceNameConnectionsHandler = defineHandler({
  param: z.object({ workspace: z.string(), service_name: NativeServiceNameSchema }),
  response: z.array(NativeTriggerConnectionSchema),
})

export const deleteWWorkspaceNativeTriggersIntegrationsServiceNameConnectionsDeleteHandler =
  defineHandler({
    param: z.object({ workspace: z.string(), service_name: NativeServiceNameSchema }),
    query: z.object({ path: z.string() }),
    response: z.string(),
  })

export const postWWorkspaceNativeTriggersIntegrationsServiceNameWorkspaceConnectionHandler =
  defineHandler({
    param: z.object({ workspace: z.string(), service_name: NativeServiceNameSchema }),
    json: z.object({
      path: z
        .string()
        .nullable()
        .meta({ description: 'The connection to share, or null to stop sharing' })
        .exactOptional(),
    }),
    response: z.string(),
  })

export const deleteWWorkspaceNativeTriggersIntegrationsServiceNameDeleteHandler = defineHandler({
  param: z.object({ workspace: z.string(), service_name: NativeServiceNameSchema }),
})

export const postWWorkspaceNativeTriggersIntegrationsServiceNameCallbackHandler = defineHandler({
  param: z.object({ workspace: z.string(), service_name: NativeServiceNameSchema }),
  json: z.object({ code: z.string(), state: z.string() }),
  response: TokenResponseSchema,
})

export const postWWorkspaceNativeTriggersServiceNameCreateHandler = defineHandler({
  param: z.object({ workspace: z.string(), service_name: NativeServiceNameSchema }),
  json: NativeTriggerDataSchema,
  response: CreateTriggerResponseSchema,
})

export const postWWorkspaceNativeTriggersServiceNameUpdateExternalIdHandler = defineHandler({
  param: z.object({
    workspace: z.string(),
    service_name: NativeServiceNameSchema,
    external_id: z.string(),
  }),
  json: NativeTriggerDataSchema,
})

export const getWWorkspaceNativeTriggersServiceNameGetExternalIdHandler = defineHandler({
  param: z.object({
    workspace: z.string(),
    service_name: NativeServiceNameSchema,
    external_id: z.string(),
  }),
  response: NativeTriggerWithExternalSchema,
})

export const deleteWWorkspaceNativeTriggersServiceNameDeleteExternalIdHandler = defineHandler({
  param: z.object({
    workspace: z.string(),
    service_name: NativeServiceNameSchema,
    external_id: z.string(),
  }),
})

export const postWWorkspaceNativeTriggersServiceNameSetenabledExternalIdHandler = defineHandler({
  param: z.object({
    workspace: z.string(),
    service_name: NativeServiceNameSchema,
    external_id: z.string(),
  }),
  json: z.object({ enabled: z.boolean() }),
})

export const getWWorkspaceNativeTriggersServiceNameListHandler = defineHandler({
  param: z.object({ workspace: z.string(), service_name: NativeServiceNameSchema }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    path: z.string().exactOptional(),
    is_flow: z.stringbool().exactOptional(),
    label: z.string().exactOptional(),
    include_draft_only: z.stringbool().exactOptional(),
  }),
  response: z.array(NativeTriggerSchema),
})

export const getWWorkspaceNativeTriggersServiceNameExistsExternalIdHandler = defineHandler({
  param: z.object({
    workspace: z.string(),
    service_name: NativeServiceNameSchema,
    external_id: z.string(),
  }),
  response: z.boolean(),
})

export const postWWorkspaceNativeTriggersServiceNameSyncHandler = defineHandler({
  param: z.object({ workspace: z.string(), service_name: NativeServiceNameSchema }),
})

export const getWWorkspaceNativeTriggersNextcloudEventsHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({ connection_path: z.string().exactOptional() }),
  response: z.array(NextCloudEventTypeSchema),
})

export const getWWorkspaceNativeTriggersGoogleCalendarsHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({ connection_path: z.string().exactOptional() }),
  response: z.array(GoogleCalendarEntrySchema),
})

export const getWWorkspaceNativeTriggersGoogleDriveFilesHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({
    connection_path: z.string().exactOptional(),
    q: z.string().exactOptional(),
    parent_id: z.string().exactOptional(),
    page_token: z.string().exactOptional(),
    shared_with_me: z.stringbool().default(false).exactOptional(),
  }),
  response: GoogleDriveFilesResponseSchema,
})

export const getWWorkspaceNativeTriggersGoogleDriveSharedDrivesHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({ connection_path: z.string().exactOptional() }),
  response: z.array(SharedDriveEntrySchema),
})

export const getWWorkspaceNativeTriggersGithubReposHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({ connection_path: z.string().exactOptional() }),
  response: z.array(GithubRepoEntrySchema),
})

export const postWWorkspaceMqttTriggersCreateHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: NewMqttTriggerSchema,
})

export const postWWorkspaceMqttTriggersUpdatePathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  json: EditMqttTriggerSchema,
})

export const deleteWWorkspaceMqttTriggersDeletePathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
})

export const getWWorkspaceMqttTriggersGetPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  query: z.object({ get_draft: z.stringbool().exactOptional() }),
  response: z.intersection(MqttTriggerSchema, UserDraftOverlaySchema),
})

export const getWWorkspaceMqttTriggersListHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    path: z.string().exactOptional(),
    is_flow: z.stringbool().exactOptional(),
    path_start: z.string().exactOptional(),
    label: z.string().exactOptional(),
    include_draft_only: z.stringbool().exactOptional(),
  }),
  response: z.array(MqttTriggerSchema),
})

export const getWWorkspaceMqttTriggersExistsPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  response: z.boolean(),
})

export const postWWorkspaceMqttTriggersSetmodePathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  json: z.object({
    mode: TriggerModeSchema,
    force: z
      .boolean()
      .meta({
        description:
          'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
      })
      .exactOptional(),
  }),
})

export const postWWorkspaceMqttTriggersTestHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({ connection: z.object({}) }),
})

export const postWWorkspaceAmqpTriggersCreateHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: NewAmqpTriggerSchema,
})

export const postWWorkspaceAmqpTriggersUpdatePathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  json: EditAmqpTriggerSchema,
})

export const deleteWWorkspaceAmqpTriggersDeletePathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
})

export const getWWorkspaceAmqpTriggersGetPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  query: z.object({ get_draft: z.stringbool().exactOptional() }),
  response: z.intersection(AmqpTriggerSchema, UserDraftOverlaySchema),
})

export const getWWorkspaceAmqpTriggersListHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    path: z.string().exactOptional(),
    is_flow: z.stringbool().exactOptional(),
    path_start: z.string().exactOptional(),
    label: z.string().exactOptional(),
    include_draft_only: z.stringbool().exactOptional(),
  }),
  response: z.array(AmqpTriggerSchema),
})

export const getWWorkspaceAmqpTriggersExistsPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  response: z.boolean(),
})

export const postWWorkspaceAmqpTriggersSetmodePathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  json: z.object({
    mode: TriggerModeSchema,
    force: z
      .boolean()
      .meta({
        description:
          'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
      })
      .exactOptional(),
  }),
})

export const postWWorkspaceAmqpTriggersTestHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({
    amqp_resource_path: z
      .string()
      .meta({
        description: 'Path to the AMQP resource containing broker connection configuration',
      }),
  }),
})

export const postWWorkspaceGcpTriggersCreateHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: GcpTriggerDataSchema,
})

export const postWWorkspaceGcpTriggersUpdatePathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  json: GcpTriggerDataSchema,
})

export const deleteWWorkspaceGcpTriggersDeletePathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
})

export const getWWorkspaceGcpTriggersGetPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  query: z.object({ get_draft: z.stringbool().exactOptional() }),
  response: z.intersection(GcpTriggerSchema, UserDraftOverlaySchema),
})

export const getWWorkspaceGcpTriggersListHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    path: z.string().exactOptional(),
    is_flow: z.stringbool().exactOptional(),
    path_start: z.string().exactOptional(),
    label: z.string().exactOptional(),
    include_draft_only: z.stringbool().exactOptional(),
  }),
  response: z.array(GcpTriggerSchema),
})

export const getWWorkspaceGcpTriggersExistsPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  response: z.boolean(),
})

export const postWWorkspaceGcpTriggersSetmodePathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  json: z.object({
    mode: TriggerModeSchema,
    force: z
      .boolean()
      .meta({
        description:
          'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
      })
      .exactOptional(),
  }),
})

export const postWWorkspaceGcpTriggersTestHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({ connection: z.object({}) }),
})

export const deleteWWorkspaceGcpTriggersSubscriptionsDeletePathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  json: DeleteGcpSubscriptionSchema,
})

export const deleteWWorkspaceGcpTriggersSubscriptionsDeleteHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: DeleteGcpSubscriptionSchema,
})

export const getWWorkspaceGcpTriggersTopicsListPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  query: z.object({ project_id: z.string().exactOptional() }),
  response: z.array(z.string()),
})

export const getWWorkspaceGcpTriggersTopicsListHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({ project_id: z.string().exactOptional() }),
  response: z.array(z.string()),
})

export const postWWorkspaceGcpTriggersSubscriptionsListPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  json: GetAllTopicSubscriptionSchema,
  response: z.array(z.string()),
})

export const postWWorkspaceGcpTriggersSubscriptionsListHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: GetAllTopicSubscriptionSchema,
  response: z.array(z.string()),
})

export const postWWorkspaceAzureTriggersCreateHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: AzureTriggerDataSchema,
})

export const postWWorkspaceAzureTriggersUpdatePathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  json: AzureTriggerDataSchema,
})

export const deleteWWorkspaceAzureTriggersDeletePathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
})

export const getWWorkspaceAzureTriggersGetPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  query: z.object({ get_draft: z.stringbool().exactOptional() }),
  response: z.intersection(AzureTriggerSchema, UserDraftOverlaySchema),
})

export const getWWorkspaceAzureTriggersListHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    path: z.string().exactOptional(),
    is_flow: z.stringbool().exactOptional(),
    path_start: z.string().exactOptional(),
    include_draft_only: z.stringbool().exactOptional(),
  }),
  response: z.array(AzureTriggerSchema),
})

export const getWWorkspaceAzureTriggersExistsPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  response: z.boolean(),
})

export const postWWorkspaceAzureTriggersSetmodePathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  json: z.object({
    mode: TriggerModeSchema,
    force: z
      .boolean()
      .meta({
        description:
          'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
      })
      .exactOptional(),
  }),
})

export const postWWorkspaceAzureTriggersTestHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: TestAzureConnectionSchema,
})

export const postWWorkspaceAzureTriggersNamespacesTopicsListPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  json: AzureListTopicsSchema,
  response: z.array(z.object({})),
})

export const postWWorkspaceAzureTriggersNamespacesSubscriptionsListPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  json: AzureListSubscriptionsSchema,
  response: z.array(z.object({})),
})

export const deleteWWorkspaceAzureTriggersSubscriptionsDeletePathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  json: AzureDeleteSubscriptionSchema,
})

export const postWWorkspaceAzureTriggersNamespacesListPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  response: z.array(AzureArmResourceSchema),
})

export const postWWorkspaceAzureTriggersBasicTopicsListPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  response: z.array(AzureArmResourceSchema),
})

export const getWWorkspacePostgresTriggersPostgresVersionPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  response: z.string(),
})

export const getWWorkspacePostgresTriggersIsValidPostgresConfigurationPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  response: z.boolean(),
})

export const postWWorkspacePostgresTriggersCreateTemplateScriptHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: TemplateScriptSchema,
})

export const getWWorkspacePostgresTriggersGetTemplateScriptIdHandler = defineHandler({
  param: z.object({ workspace: z.string(), id: z.string() }),
})

export const getWWorkspacePostgresTriggersSlotListPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  response: z.array(SlotListSchema),
})

export const postWWorkspacePostgresTriggersSlotCreatePathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  json: SlotSchema,
})

export const deleteWWorkspacePostgresTriggersSlotDeletePathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  json: SlotSchema,
})

export const getWWorkspacePostgresTriggersPublicationListPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  response: z.array(z.string()),
})

export const getWWorkspacePostgresTriggersPublicationGetPublicationPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string(), publication: z.string() }),
  response: PublicationDataSchema,
})

export const postWWorkspacePostgresTriggersPublicationCreatePublicationPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string(), publication: z.string() }),
  json: PublicationDataSchema,
})

export const postWWorkspacePostgresTriggersPublicationUpdatePublicationPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string(), publication: z.string() }),
  json: PublicationDataSchema,
})

export const deleteWWorkspacePostgresTriggersPublicationDeletePublicationPathHandler =
  defineHandler({
    param: z.object({ workspace: z.string(), path: z.string(), publication: z.string() }),
  })

export const postWWorkspacePostgresTriggersCreateHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: NewPostgresTriggerSchema,
})

export const postWWorkspacePostgresTriggersUpdatePathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  json: EditPostgresTriggerSchema,
})

export const deleteWWorkspacePostgresTriggersDeletePathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
})

export const getWWorkspacePostgresTriggersGetPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  query: z.object({ get_draft: z.stringbool().exactOptional() }),
  response: z.intersection(PostgresTriggerSchema, UserDraftOverlaySchema),
})

export const getWWorkspacePostgresTriggersListHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    path: z.string().exactOptional(),
    is_flow: z.stringbool().exactOptional(),
    path_start: z.string().exactOptional(),
    label: z.string().exactOptional(),
    include_draft_only: z.stringbool().exactOptional(),
  }),
  response: z.array(PostgresTriggerSchema),
})

export const getWWorkspacePostgresTriggersExistsPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  response: z.boolean(),
})

export const postWWorkspacePostgresTriggersSetmodePathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  json: z.object({
    mode: TriggerModeSchema,
    force: z
      .boolean()
      .meta({
        description:
          'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
      })
      .exactOptional(),
  }),
})

export const postWWorkspacePostgresTriggersTestHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({ database: z.string() }),
})

export const postWWorkspaceEmailTriggersCreateHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: NewEmailTriggerSchema,
})

export const postWWorkspaceEmailTriggersUpdatePathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  json: EditEmailTriggerSchema,
})

export const deleteWWorkspaceEmailTriggersDeletePathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
})

export const getWWorkspaceEmailTriggersGetPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  query: z.object({ get_draft: z.stringbool().exactOptional() }),
  response: z.intersection(EmailTriggerSchema, UserDraftOverlaySchema),
})

export const getWWorkspaceEmailTriggersListHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    path: z.string().exactOptional(),
    is_flow: z.stringbool().exactOptional(),
    path_start: z.string().exactOptional(),
    label: z.string().exactOptional(),
    include_draft_only: z.stringbool().exactOptional(),
  }),
  response: z.array(EmailTriggerSchema),
})

export const getWWorkspaceEmailTriggersExistsPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  response: z.boolean(),
})

export const postWWorkspaceEmailTriggersLocalPartExistsHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({
    local_part: z.string(),
    workspaced_local_part: z.boolean().exactOptional(),
    trigger_path: z.string().exactOptional(),
  }),
  response: z.boolean(),
})

export const postWWorkspaceEmailTriggersSetmodePathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  json: z.object({
    mode: TriggerModeSchema,
    force: z
      .boolean()
      .meta({
        description:
          'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
      })
      .exactOptional(),
  }),
})

export const getWWorkspaceGroupsListHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(GroupSchema),
})

export const getWWorkspaceGroupsListnamesHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({ only_member_of: z.stringbool().exactOptional() }),
  response: z.array(z.string()),
})

export const postWWorkspaceGroupsCreateHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({ name: z.string(), summary: z.string().exactOptional() }),
})

export const postWWorkspaceGroupsUpdateNameHandler = defineHandler({
  param: z.object({ workspace: z.string(), name: z.string() }),
  json: z.object({ summary: z.string().exactOptional() }),
})

export const deleteWWorkspaceGroupsDeleteNameHandler = defineHandler({
  param: z.object({ workspace: z.string(), name: z.string() }),
})

export const getWWorkspaceGroupsGetNameHandler = defineHandler({
  param: z.object({ workspace: z.string(), name: z.string() }),
  response: GroupSchema,
})

export const postWWorkspaceGroupsAdduserNameHandler = defineHandler({
  param: z.object({ workspace: z.string(), name: z.string() }),
  json: z.object({ username: z.string().exactOptional() }),
})

export const postWWorkspaceGroupsRemoveuserNameHandler = defineHandler({
  param: z.object({ workspace: z.string(), name: z.string() }),
  json: z.object({ username: z.string().exactOptional() }),
})

export const getWWorkspaceGroupsHistoryGetNameHandler = defineHandler({
  param: z.object({ workspace: z.string(), name: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(
    z.object({
      id: z.int().exactOptional(),
      changed_by: z.string().exactOptional(),
      changed_at: z.iso.datetime({ offset: true }).exactOptional(),
      change_type: z.string().exactOptional(),
      member_affected: z.string().nullable().exactOptional(),
    }),
  ),
})

export const getWWorkspaceTriggersHistoryListHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    trigger_kind: z.string().exactOptional(),
    path: z.string().exactOptional(),
  }),
  response: z.array(TriggerHistoryEntrySchema),
})

export const getWWorkspaceFoldersListHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(FolderSchema),
})

export const getWWorkspaceFoldersListnamesHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    only_member_of: z.stringbool().exactOptional(),
  }),
  response: z.array(z.string()),
})

export const postWWorkspaceFoldersCreateHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({
    name: z.string(),
    display_name: z.string().meta({ description: 'Defaults to the name.' }).exactOptional(),
    summary: z.string().exactOptional(),
    owners: z.array(z.string()).exactOptional(),
    extra_perms: z.record(z.string(), z.boolean()).exactOptional(),
    default_permissioned_as: FolderDefaultPermissionedAsSchema.exactOptional(),
    labels: z.array(z.string()).exactOptional(),
  }),
})

export const postWWorkspaceFoldersUpdateNameHandler = defineHandler({
  param: z.object({ workspace: z.string(), name: z.string() }),
  json: z.object({
    summary: z.string().exactOptional(),
    display_name: z.string().exactOptional(),
    owners: z.array(z.string()).exactOptional(),
    extra_perms: z.record(z.string(), z.boolean()).exactOptional(),
    default_permissioned_as: FolderDefaultPermissionedAsSchema.exactOptional(),
    labels: z.array(z.string()).exactOptional(),
  }),
})

export const deleteWWorkspaceFoldersDeleteNameHandler = defineHandler({
  param: z.object({ workspace: z.string(), name: z.string() }),
})

export const getWWorkspaceFoldersGetNameHandler = defineHandler({
  param: z.object({ workspace: z.string(), name: z.string() }),
  response: FolderSchema,
})

export const getWWorkspaceFoldersExistsNameHandler = defineHandler({
  param: z.object({ workspace: z.string(), name: z.string() }),
  response: z.boolean(),
})

export const getWWorkspaceFoldersGetusageNameHandler = defineHandler({
  param: z.object({ workspace: z.string(), name: z.string() }),
  response: z.object({
    scripts: z.number(),
    flows: z.number(),
    apps: z.number(),
    resources: z.number().meta({ description: 'resources other than AI agents' }),
    agents: z.number().meta({ description: 'saved AI agents (resources of type `ai_agent`)' }),
    variables: z.number(),
    schedules: z.number(),
  }),
})

export const postWWorkspaceFoldersAddownerNameHandler = defineHandler({
  param: z.object({ workspace: z.string(), name: z.string() }),
  json: z.object({ owner: z.string() }),
})

export const postWWorkspaceFoldersRemoveownerNameHandler = defineHandler({
  param: z.object({ workspace: z.string(), name: z.string() }),
  json: z.object({ owner: z.string(), write: z.boolean().exactOptional() }),
})

export const getWWorkspaceFoldersHistoryGetNameHandler = defineHandler({
  param: z.object({ workspace: z.string(), name: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(
    z.object({
      id: z.int().exactOptional(),
      changed_by: z.string().exactOptional(),
      changed_at: z.iso.datetime({ offset: true }).exactOptional(),
      change_type: z.string().exactOptional(),
      affected: z.string().nullable().exactOptional(),
    }),
  ),
})

export const getWWorkspaceAccessGetHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({ principal: z.string() }),
  response: PrincipalAccessSchema,
})

export const getWWorkspaceAclsGetKindPathHandler = defineHandler({
  param: z.object({
    workspace: z.string(),
    path: z.string(),
    kind: z.enum([
      'script',
      'group_',
      'resource',
      'schedule',
      'variable',
      'flow',
      'folder',
      'app',
      'raw_app',
      'http_trigger',
      'websocket_trigger',
      'kafka_trigger',
      'nats_trigger',
      'postgres_trigger',
      'mqtt_trigger',
      'amqp_trigger',
      'gcp_trigger',
      'azure_trigger',
      'sqs_trigger',
      'email_trigger',
      'volume',
    ]),
  }),
  response: z.record(z.string(), z.boolean()),
})

export const postWWorkspaceAclsAddKindPathHandler = defineHandler({
  param: z.object({
    workspace: z.string(),
    path: z.string(),
    kind: z.enum([
      'script',
      'group_',
      'resource',
      'schedule',
      'variable',
      'flow',
      'folder',
      'app',
      'raw_app',
      'http_trigger',
      'websocket_trigger',
      'kafka_trigger',
      'nats_trigger',
      'postgres_trigger',
      'mqtt_trigger',
      'amqp_trigger',
      'gcp_trigger',
      'azure_trigger',
      'sqs_trigger',
      'email_trigger',
      'volume',
    ]),
  }),
  json: z.object({ owner: z.string(), write: z.boolean().exactOptional() }),
})

export const postWWorkspaceAclsRemoveKindPathHandler = defineHandler({
  param: z.object({
    workspace: z.string(),
    path: z.string(),
    kind: z.enum([
      'script',
      'group_',
      'resource',
      'schedule',
      'variable',
      'flow',
      'folder',
      'app',
      'raw_app',
      'http_trigger',
      'websocket_trigger',
      'kafka_trigger',
      'nats_trigger',
      'postgres_trigger',
      'mqtt_trigger',
      'amqp_trigger',
      'gcp_trigger',
      'azure_trigger',
      'sqs_trigger',
      'email_trigger',
      'volume',
    ]),
  }),
  json: z.object({ owner: z.string() }),
})

export const postWWorkspaceCaptureSetConfigHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({
    trigger_kind: CaptureTriggerKindSchema,
    path: z.string(),
    is_flow: z.boolean(),
    trigger_config: z.object({}).exactOptional(),
  }),
  response: z.object({}),
})

export const postWWorkspaceCapturePingConfigTriggerKindRunnableKindPathHandler = defineHandler({
  param: z.object({
    workspace: z.string(),
    trigger_kind: CaptureTriggerKindSchema,
    runnable_kind: z.enum(['script', 'flow']),
    path: z.string(),
  }),
})

export const getWWorkspaceCaptureGetConfigsRunnableKindPathHandler = defineHandler({
  param: z.object({
    workspace: z.string(),
    runnable_kind: z.enum(['script', 'flow']),
    path: z.string(),
  }),
  response: z.array(CaptureConfigSchema),
})

export const getWWorkspaceCaptureListRunnableKindPathHandler = defineHandler({
  param: z.object({
    workspace: z.string(),
    runnable_kind: z.enum(['script', 'flow']),
    path: z.string(),
  }),
  query: z.object({
    trigger_kind: CaptureTriggerKindSchema.exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(CaptureSchema),
})

export const postWWorkspaceCaptureMoveRunnableKindPathHandler = defineHandler({
  param: z.object({
    workspace: z.string(),
    runnable_kind: z.enum(['script', 'flow']),
    path: z.string(),
  }),
  json: z.object({ new_path: z.string().exactOptional() }),
})

export const getWWorkspaceCaptureIdHandler = defineHandler({
  param: z.object({
    workspace: z.string(),
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: CaptureSchema,
})

export const deleteWWorkspaceCaptureIdHandler = defineHandler({
  param: z.object({
    workspace: z.string(),
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const postWWorkspaceFavoritesStarHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({
    path: z.string().exactOptional(),
    favorite_kind: z.enum(['flow', 'app', 'script', 'raw_app', 'asset', 'agent']).exactOptional(),
  }),
})

export const postWWorkspaceFavoritesUnstarHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({
    path: z.string().exactOptional(),
    favorite_kind: z.enum(['flow', 'app', 'script', 'raw_app', 'asset', 'agent']).exactOptional(),
  }),
})

export const getWWorkspaceInputsHistoryHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({
    runnable_id: z.string().exactOptional(),
    runnable_type: RunnableTypeSchema.exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    args: z.string().exactOptional(),
    include_preview: z.stringbool().exactOptional(),
  }),
  response: z.array(InputSchema),
})

export const getWWorkspaceInputsJobOrInputIdArgsHandler = defineHandler({
  param: z.object({ workspace: z.string(), jobOrInputId: z.string() }),
  query: z.object({
    input: z.stringbool().exactOptional(),
    allow_large: z.stringbool().exactOptional(),
  }),
  response: z.any(),
})

export const getWWorkspaceInputsListHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({
    runnable_id: z.string().exactOptional(),
    runnable_type: RunnableTypeSchema.exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(InputSchema),
})

export const postWWorkspaceInputsCreateHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({
    runnable_id: z.string().exactOptional(),
    runnable_type: RunnableTypeSchema.exactOptional(),
  }),
  json: CreateInputSchema,
})

export const postWWorkspaceInputsUpdateHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: UpdateInputSchema,
})

export const postWWorkspaceInputsDeleteInputHandler = defineHandler({
  param: z.object({ workspace: z.string(), input: z.string() }),
})

export const postWWorkspaceJobHelpersDuckdbConnectionSettingsHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({ s3_resource: S3ResourceSchema.exactOptional() }),
  response: z.object({ connection_settings_str: z.string().exactOptional() }),
})

export const postWWorkspaceJobHelpersV2DuckdbConnectionSettingsHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({ s3_resource_path: z.string().exactOptional() }),
  response: z.object({
    connection_settings_str: z.string(),
    azure_container_path: z.string().exactOptional(),
  }),
})

export const postWWorkspaceJobHelpersPolarsConnectionSettingsHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({ s3_resource: S3ResourceSchema.exactOptional() }),
  response: z.object({
    endpoint_url: z.string(),
    key: z.string().exactOptional(),
    secret: z.string().exactOptional(),
    use_ssl: z.boolean(),
    cache_regions: z.boolean(),
    client_kwargs: PolarsClientKwargsSchema,
  }),
})

export const postWWorkspaceJobHelpersV2PolarsConnectionSettingsHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({ s3_resource_path: z.string().exactOptional() }),
  response: z.object({
    s3fs_args: z.object({
      endpoint_url: z.string(),
      key: z.string().exactOptional(),
      secret: z.string().exactOptional(),
      use_ssl: z.boolean(),
      cache_regions: z.boolean(),
      client_kwargs: PolarsClientKwargsSchema,
    }),
    storage_options: z.object({
      aws_endpoint_url: z.string(),
      aws_access_key_id: z.string().exactOptional(),
      aws_secret_access_key: z.string().exactOptional(),
      aws_region: z.string(),
      aws_allow_http: z.string(),
    }),
  }),
})

export const postWWorkspaceJobHelpersV2S3ResourceInfoHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({ s3_resource_path: z.string().exactOptional() }),
  response: S3ResourceSchema,
})

export const getWWorkspaceJobHelpersV2S3ProxyBucketHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({ storage: z.string().exactOptional() }),
  response: z.object({ bucket: z.string().nullable().exactOptional() }),
})

export const getWWorkspaceJobHelpersTestConnectionHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({
    storage: z.string().exactOptional(),
    s3_resource_path: z.string().exactOptional(),
  }),
  response: z.any(),
})

export const getWWorkspaceJobHelpersStorageUsageHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({ refresh: z.stringbool().exactOptional() }),
  response: z.object({
    total_bytes: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    quota_bytes: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'only present on Community Edition, where workspace storage is capped' })
      .exactOptional(),
    storages: z.array(
      z.object({
        storage: z.string(),
        bytes: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        computed_at: z.iso.datetime({ offset: true }),
      }),
    ),
  }),
})

export const getWWorkspaceJobHelpersListStoredFilesHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({
    max_keys: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    marker: z.string().exactOptional(),
    prefix: z.string().exactOptional(),
    search: z.string().exactOptional(),
    storage: z.string().exactOptional(),
    s3_resource_path: z.string().exactOptional(),
  }),
  response: z.object({
    next_marker: z.string().exactOptional(),
    windmill_large_files: z.array(WindmillLargeFileSchema),
    restricted_access: z.boolean().exactOptional(),
  }),
})

export const getWWorkspaceJobHelpersListStoredFilesPagedHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({
    prefix: z.string().exactOptional(),
    max_keys: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(100)
      .exactOptional(),
    page_token: z.string().exactOptional(),
    storage: z.string().exactOptional(),
    s3_resource_path: z.string().exactOptional(),
  }),
  response: z.object({
    folders: z.array(StorageFolderSchema),
    files: z.array(StorageFileSchema),
    next_page_token: z
      .string()
      .meta({ description: 'When set, more entries remain at this level' })
      .exactOptional(),
    restricted_access: z.boolean(),
  }),
})

export const getWWorkspaceJobHelpersLoadFileMetadataHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({
    file_key: z.string(),
    storage: z.string().exactOptional(),
    s3_resource_path: z.string().exactOptional(),
  }),
  response: WindmillFileMetadataSchema,
})

export const getWWorkspaceJobHelpersLoadFilePreviewHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({
    file_key: z.string(),
    file_size_in_bytes: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    file_mime_type: z.string().exactOptional(),
    csv_separator: z.string().exactOptional(),
    csv_has_header: z.stringbool().exactOptional(),
    read_bytes_from: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    read_bytes_length: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    storage: z.string().exactOptional(),
    s3_resource_path: z.string().exactOptional(),
  }),
  response: WindmillFilePreviewSchema,
})

export const getWWorkspaceJobHelpersListGitRepoFilesHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({
    max_keys: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    marker: z.string().exactOptional(),
    prefix: z
      .string()
      .meta({ description: 'Must follow format gitrepos/{workspace_id}/{resource_path}/...' })
      .exactOptional(),
    storage: z.string().exactOptional(),
  }),
  response: z.object({
    next_marker: z.string().exactOptional(),
    windmill_large_files: z.array(WindmillLargeFileSchema),
    restricted_access: z.boolean().exactOptional(),
  }),
})

export const getWWorkspaceJobHelpersLoadGitRepoFilePreviewHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({
    file_key: z
      .string()
      .meta({ description: 'Must follow format gitrepos/{workspace_id}/{resource_path}/...' }),
    file_size_in_bytes: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    file_mime_type: z.string().exactOptional(),
    csv_separator: z.string().exactOptional(),
    csv_has_header: z.stringbool().exactOptional(),
    read_bytes_from: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    read_bytes_length: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    storage: z.string().exactOptional(),
  }),
  response: WindmillFilePreviewSchema,
})

export const getWWorkspaceJobHelpersLoadGitRepoFileMetadataHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({
    file_key: z
      .string()
      .meta({ description: 'Must follow format gitrepos/{workspace_id}/{resource_path}/...' }),
    storage: z.string().exactOptional(),
  }),
  response: WindmillFileMetadataSchema,
})

export const getWWorkspaceJobHelpersCheckS3FolderExistsHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({ file_key: z.string(), marker_file: z.string().exactOptional() }),
  response: z.object({
    exists: z.boolean().meta({ description: 'Whether the path exists' }),
    is_folder: z
      .boolean()
      .meta({ description: 'Whether the path is a folder (true) or file (false)' }),
  }),
})

export const getWWorkspaceJobHelpersLoadParquetPreviewPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  query: z.object({
    offset: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    sort_col: z.string().exactOptional(),
    sort_desc: z.stringbool().exactOptional(),
    search_col: z.string().exactOptional(),
    search_term: z.string().exactOptional(),
    storage: z.string().exactOptional(),
    s3_resource_path: z.string().exactOptional(),
    filters: z.string().exactOptional(),
  }),
})

export const getWWorkspaceJobHelpersLoadTableCountPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  query: z.object({
    search_col: z.string().exactOptional(),
    search_term: z.string().exactOptional(),
    storage: z.string().exactOptional(),
    s3_resource_path: z.string().exactOptional(),
    csv_separator: z.string().exactOptional(),
    csv_has_header: z.stringbool().exactOptional(),
    filters: z.string().exactOptional(),
  }),
  response: z.object({ count: z.number().exactOptional() }),
})

export const getWWorkspaceJobHelpersLoadCsvPreviewPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  query: z.object({
    offset: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    sort_col: z.string().exactOptional(),
    sort_desc: z.stringbool().exactOptional(),
    search_col: z.string().exactOptional(),
    search_term: z.string().exactOptional(),
    storage: z.string().exactOptional(),
    s3_resource_path: z.string().exactOptional(),
    csv_separator: z.string().exactOptional(),
    csv_has_header: z.stringbool().exactOptional(),
    filters: z.string().exactOptional(),
  }),
})

export const deleteWWorkspaceJobHelpersDeleteS3FileHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({
    file_key: z.string(),
    storage: z.string().exactOptional(),
    s3_resource_path: z.string().exactOptional(),
  }),
  response: z.any(),
})

export const getWWorkspaceJobHelpersMoveS3FileHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({
    src_file_key: z.string(),
    dest_file_key: z.string(),
    storage: z.string().exactOptional(),
    s3_resource_path: z.string().exactOptional(),
  }),
  response: z.any(),
})

export const postWWorkspaceJobHelpersUploadS3FileHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({
    file_key: z.string().exactOptional(),
    file_extension: z.string().exactOptional(),
    s3_resource_path: z.string().exactOptional(),
    resource_type: z.string().exactOptional(),
    storage: z.string().exactOptional(),
    content_type: z.string().exactOptional(),
    content_disposition: z.string().exactOptional(),
  }),
  response: z.object({ file_key: z.string() }),
})

export const postWWorkspaceJobHelpersUploadGitRepoFileToInstanceStorageHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({
    file_key: z.string().exactOptional(),
    file_extension: z.string().exactOptional(),
    s3_resource_path: z.string().exactOptional(),
    resource_type: z.string().exactOptional(),
    storage: z.string().exactOptional(),
    content_type: z.string().exactOptional(),
    content_disposition: z.string().exactOptional(),
  }),
  response: z.object({ file_key: z.string() }),
})

export const getWWorkspaceJobHelpersDownloadS3FileHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({
    file_key: z.string(),
    s3_resource_path: z.string().exactOptional(),
    resource_type: z.string().exactOptional(),
    storage: z.string().exactOptional(),
  }),
})

export const getWWorkspaceJobHelpersDownloadS3ParquetFileAsCsvHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({
    file_key: z.string(),
    s3_resource_path: z.string().exactOptional(),
    resource_type: z.string().exactOptional(),
  }),
})

export const postWWorkspaceJobMetricsGetIdHandler = defineHandler({
  param: z.object({ workspace: z.string(), id: z.uuid() }),
  json: z.object({
    timeseries_max_datapoints: z.int().exactOptional(),
    from_timestamp: z.iso.datetime({ offset: true }).exactOptional(),
    to_timestamp: z.iso.datetime({ offset: true }).exactOptional(),
  }),
  response: z.object({
    metrics_metadata: z.array(MetricMetadataSchema).exactOptional(),
    scalar_metrics: z.array(ScalarMetricSchema).exactOptional(),
    timeseries_metrics: z.array(TimeseriesMetricSchema).exactOptional(),
  }),
})

export const postWWorkspaceJobMetricsSetProgressIdHandler = defineHandler({
  param: z.object({ workspace: z.string(), id: z.uuid() }),
  json: z.object({ percent: z.int().exactOptional(), flow_job_id: z.uuid().exactOptional() }),
  response: z.any(),
})

export const getWWorkspaceJobMetricsGetProgressIdHandler = defineHandler({
  param: z.object({ workspace: z.string(), id: z.uuid() }),
  response: z.int(),
})

export const getWWorkspaceConcurrencyGroupsListJobsHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({
    concurrency_key: z.string().exactOptional(),
    row_limit: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    created_by: z.string().exactOptional(),
    label: z.string().exactOptional(),
    parent_job: z.uuid().exactOptional(),
    script_path_exact: z.string().exactOptional(),
    script_path_start: z.string().exactOptional(),
    schedule_path: z.string().exactOptional(),
    script_hash: z.string().exactOptional(),
    started_before: z.iso.datetime({ offset: true }).exactOptional(),
    started_after: z.iso.datetime({ offset: true }).exactOptional(),
    running: z.stringbool().exactOptional(),
    scheduled_for_before_now: z.stringbool().exactOptional(),
    completed_before: z.iso.datetime({ offset: true }).exactOptional(),
    completed_after: z.iso.datetime({ offset: true }).exactOptional(),
    created_before_queue: z.iso.datetime({ offset: true }).exactOptional(),
    created_after_queue: z.iso.datetime({ offset: true }).exactOptional(),
    job_kinds: z.string().exactOptional(),
    args: z.string().exactOptional(),
    tag: z.string().exactOptional(),
    result: z.string().exactOptional(),
    allow_wildcards: z.stringbool().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    trigger_kind: z.string().exactOptional(),
    is_skipped: z.stringbool().exactOptional(),
    resolved: z.stringbool().exactOptional(),
    is_flow_step: z.stringbool().exactOptional(),
    has_null_parent: z.stringbool().exactOptional(),
    success: z.stringbool().exactOptional(),
    status: z.enum(['success', 'failure', 'canceled', 'skipped']).exactOptional(),
    all_workspaces: z.stringbool().exactOptional(),
    is_not_schedule: z.stringbool().exactOptional(),
  }),
  response: ExtendedJobsSchema,
})

export const getWWorkspaceAssetsListHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(50)
      .exactOptional(),
    cursor_created_at: z.iso.datetime({ offset: true }).exactOptional(),
    cursor_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    asset_path: z.string().exactOptional(),
    usage_path: z.string().exactOptional(),
    asset_kinds: z.string().exactOptional(),
    path: z.string().exactOptional(),
    columns: z.string().exactOptional(),
    broad_filter: z.string().exactOptional(),
  }),
  response: z.object({
    assets: z.array(
      z.object({
        path: z.string(),
        kind: AssetKindSchema,
        usages: z.array(
          z.object({
            path: z.string(),
            kind: AssetUsageKindSchema,
            access_type: AssetUsageAccessTypeSchema.exactOptional(),
            columns: z
              .record(z.string(), AssetUsageAccessTypeSchema)
              .meta({ description: 'The columns used (for tables)' })
              .exactOptional(),
            created_at: z.iso
              .datetime({ offset: true })
              .meta({ description: 'When the asset was detected' })
              .exactOptional(),
            metadata: z
              .object({
                runnable_path: z
                  .string()
                  .meta({
                    description:
                      "The path of the script/flow that was run (only present when kind is 'job')",
                  })
                  .exactOptional(),
                job_kind: z
                  .string()
                  .meta({
                    description:
                      "The kind of job (script, flow, preview, etc.) (only present when kind is 'job')",
                  })
                  .exactOptional(),
              })
              .exactOptional(),
          }),
        ),
        metadata: z
          .object({
            resource_type: z
              .string()
              .meta({
                description: "The type of the resource (only present when kind is 'resource')",
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    next_cursor: z
      .object({
        created_at: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Timestamp to use for next page' })
          .exactOptional(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'ID to use for next page' })
          .exactOptional(),
      })
      .nullable()
      .meta({ description: 'Cursor for the next page (null if no more pages)' })
      .exactOptional(),
  }),
})

export const postWWorkspaceAssetsListByUsagesHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({ usages: z.array(z.object({ path: z.string(), kind: AssetUsageKindSchema })) }),
  response: z.array(
    z.array(
      z.object({
        path: z.string(),
        kind: AssetKindSchema,
        access_type: AssetUsageAccessTypeSchema.exactOptional(),
      }),
    ),
  ),
})

export const getWWorkspaceAssetsListFavoritesHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  response: z.array(z.object({ path: z.string().meta({ description: 'The asset path' }) })),
})

export const getWWorkspaceAssetsGraphHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({
    asset_kinds: z.string().exactOptional(),
    folder: z.string().exactOptional(),
    dbt_script_hash: z.string().exactOptional(),
  }),
  response: AssetGraphSchema,
})

export const getWWorkspaceAssetsColumnLineageHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({
    asset_path: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()).min(1).max(1000),
    ),
    dbt_script_hash: z.string().exactOptional(),
  }),
  response: DbtColumnLineageSchema,
})

export const getWWorkspaceAssetsMacrosHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  response: z.array(
    z.object({
      name: z.string(),
      params: z.string().meta({ description: 'verbatim parameter list' }),
      body: z.string().meta({ description: 'verbatim body after AS [TABLE]' }),
      is_table: z.boolean(),
      provider_path: z.string().meta({ description: 'path of the `// macros` library script' }),
    }),
  ),
})

export const getWWorkspaceAssetsPipelinesHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  response: z.array(
    z.object({
      folder: z.string().meta({ description: 'The folder name (without the `f/` prefix)' }),
      script_count: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'Number of pipeline-member scripts in the folder' }),
    }),
  ),
})

export const getWWorkspaceAssetsPartitionsHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({ path: z.string() }),
  response: z.array(MaterializedPartitionSchema),
})

export const getWWorkspaceJobsDbtResumableIdHandler = defineHandler({
  param: z.object({ workspace: z.string(), id: z.uuid() }),
  response: z.uuid().nullable(),
})

export const getWWorkspaceJobsDbtResumableScriptPPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), path: z.string() }),
  response: z.uuid().nullable(),
})

export const getWWorkspaceJobsDbtGraphIdHandler = defineHandler({
  param: z.object({ workspace: z.string(), id: z.uuid() }),
  query: z.object({
    asset_kinds: z.string().exactOptional(),
    folder: z.string().exactOptional(),
    dbt_script_hash: z.string().exactOptional(),
  }),
  response: AssetGraphSchema,
})

export const getWWorkspaceJobsDbtColumnLineageIdHandler = defineHandler({
  param: z.object({ workspace: z.string(), id: z.uuid() }),
  query: z.object({
    asset_path: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()).min(1).max(1000),
    ),
  }),
  response: DbtColumnLineageSchema,
})

export const getWWorkspaceJobsRunProgressIdHandler = defineHandler({
  param: z.object({ workspace: z.string(), id: z.uuid() }),
  response: z.array(AssetProgressSchema),
})

export const getWWorkspaceJobsRunAssetsIdHandler = defineHandler({
  param: z.object({ workspace: z.string(), id: z.uuid() }),
  response: z.object({
    truncated: z
      .boolean()
      .meta({ description: 'whether the run touched more assets than are listed' }),
    assets: z.array(
      z.object({
        path: z.string(),
        kind: AssetKindSchema,
        access_type: AssetUsageAccessTypeSchema.exactOptional(),
      }),
    ),
  }),
})

export const getWWorkspaceAssetsPartitionsInRangeHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({ path: z.string(), from: z.iso.date(), to: z.iso.date() }),
  response: PartitionsInRangeSchema,
})

export const getWWorkspaceAssetsAssetSchemasHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({ path: z.string() }),
  response: z.array(AssetSchemaVersionSchema),
})

export const getWWorkspaceVolumesListHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  response: z.array(VolumeSchema),
})

export const getWWorkspaceVolumesStorageHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  response: z.string().nullable(),
})

export const postWWorkspaceVolumesCreateHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: z.object({ name: z.string() }),
})

export const deleteWWorkspaceVolumesDeleteNameHandler = defineHandler({
  param: z.object({ workspace: z.string(), name: z.string() }),
})

export const postWWorkspaceHubPublishDraftHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({ folder: z.string() }),
  json: PublishDraftBodySchema,
})

export const postWWorkspaceHubScriptsHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({ folder: z.string() }),
  json: PublishScriptBodySchema,
})

export const postWWorkspaceHubFlowsHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({ folder: z.string() }),
  json: PublishFlowBodySchema,
})

export const postWWorkspaceHubAppsHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({ folder: z.string() }),
  json: PublishAppBodySchema,
})

export const postWWorkspaceHubRawAppsHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({ folder: z.string() }),
  json: PublishRawAppBodySchema,
})

export const postWWorkspaceHubRawAppsIdRecordingHandler = defineHandler({
  param: z.object({ workspace: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ folder: z.string() }),
  json: RecordingBodySchema,
})

export const postWWorkspaceHubScriptsAskIdRecordingHandler = defineHandler({
  param: z.object({ workspace: z.string(), ask_id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ folder: z.string() }),
  json: RecordingBodySchema,
})

export const postWWorkspaceHubFlowsFlowIdRecordingHandler = defineHandler({
  param: z.object({ workspace: z.string(), flow_id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ folder: z.string() }),
  json: RecordingBodySchema,
})

export const postWWorkspaceHubProjectsSlugPipelineRecordingHandler = defineHandler({
  param: z.object({ workspace: z.string(), slug: HubProjectSlugSchema }),
  query: z.object({ folder: z.string() }),
  json: PipelineRecordingBodySchema,
})

export const postWWorkspaceHubResourceTypesHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({ folder: z.string() }),
  json: PublishResourceTypeBodySchema,
})

export const postWWorkspaceHubResourcesHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({ folder: z.string() }),
  json: PublishResourcesBodySchema,
})

export const postWWorkspaceHubTriggersHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({ folder: z.string() }),
  json: PublishTriggersBodySchema,
})

export const postWWorkspaceHubMigrationsHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({ folder: z.string() }),
  json: PublishMigrationsBodySchema,
})

export const getWWorkspaceHubProjectsSlugExportHandler = defineHandler({
  param: z.object({
    workspace: z.string(),
    slug: z
      .string()
      .regex(/^[a-z0-9][a-z0-9-]*[a-z0-9]$/)
      .min(3)
      .max(50),
  }),
  query: z.object({
    folder: z.string().exactOptional(),
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
  }),
})

export const postWWorkspaceHubProjectsSlugLogoHandler = defineHandler({
  param: z.object({ workspace: z.string(), slug: HubProjectSlugSchema }),
  query: z.object({ folder: z.string() }),
  json: ProjectLogoBodySchema,
})

export const postWWorkspaceHubProjectsSlugSubmitHandler = defineHandler({
  param: z.object({
    workspace: z.string(),
    slug: z
      .string()
      .regex(/^[a-z0-9][a-z0-9-]*[a-z0-9]$/)
      .min(3)
      .max(50),
  }),
  query: z.object({ folder: z.string() }),
})

export const postWWorkspaceHubProjectsSlugWithdrawHandler = defineHandler({
  param: z.object({
    workspace: z.string(),
    slug: z
      .string()
      .regex(/^[a-z0-9][a-z0-9-]*[a-z0-9]$/)
      .min(3)
      .max(50),
  }),
  query: z.object({ folder: z.string() }),
})

export const postWWorkspaceHubProjectsSlugDiscardUpdateHandler = defineHandler({
  param: z.object({
    workspace: z.string(),
    slug: z
      .string()
      .regex(/^[a-z0-9][a-z0-9-]*[a-z0-9]$/)
      .min(3)
      .max(50),
  }),
  query: z.object({ folder: z.string() }),
})

export const getWWorkspaceHubProjectsHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
})

export const getWWorkspaceHubProjectHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({ folder: z.string() }),
})

export const postAuthLoginHandler = defineHandler({ json: LoginSchema })

export const postAuthLoginTotpSetupHandler = defineHandler({
  json: z.object({ email: z.string(), password: z.string() }),
  response: z.object({ secret: z.string(), otpauth_url: z.string() }),
})

export const postAuthLoginTotpEnableHandler = defineHandler({
  json: z.object({ email: z.string(), password: z.string(), code: z.string() }),
  response: z.object({ recovery_codes: z.array(z.string()) }),
})

export const postAuthLogoutHandler = defineHandler({})

export const getAuthIsSmtpConfiguredHandler = defineHandler({ response: z.boolean() })

export const getAuthIsPasswordLoginDisabledHandler = defineHandler({ response: z.boolean() })

export const postAuthRequestPasswordResetHandler = defineHandler({
  json: z.object({ email: z.email() }),
  response: PasswordResetResponseSchema,
})

export const getAuthLoginLinkTokenHandler = defineHandler({
  param: z.object({ token: z.string() }),
  query: z.object({ rd: z.string().exactOptional() }),
})

export const postAuthResetPasswordHandler = defineHandler({
  json: z.object({ token: z.string(), new_password: z.string() }),
  response: PasswordResetResponseSchema,
})

export const postUsersSetpasswordHandler = defineHandler({
  json: z.object({ password: z.string() }),
})

export const getUsersTotpHandler = defineHandler({
  response: z.object({
    enabled: z.boolean(),
    required: z
      .boolean()
      .meta({
        description: 'whether the instance requires two-factor authentication for password logins',
      }),
  }),
})

export const postUsersTotpSetupHandler = defineHandler({
  json: z.object({ password: z.string() }),
  response: z.object({ secret: z.string(), otpauth_url: z.string() }),
})

export const postUsersTotpEnableHandler = defineHandler({
  json: z.object({ code: z.string() }),
  response: z.object({
    recovery_codes: z
      .array(z.string())
      .meta({
        description: 'single-use codes accepted in place of an authenticator code, shown only once',
      }),
  }),
})

export const postUsersTotpRecoveryCodesHandler = defineHandler({
  json: z.object({ code: z.string() }),
  response: z.object({
    recovery_codes: z
      .array(z.string())
      .meta({
        description: 'single-use codes accepted in place of an authenticator code, shown only once',
      }),
  }),
})

export const postUsersTotpDisableHandler = defineHandler({ json: z.object({ code: z.string() }) })

export const postUsersTotpResetUserHandler = defineHandler({
  param: z.object({ user: z.string() }),
})

export const getUsersTotpEnabledHandler = defineHandler({
  response: z.object({
    required: z
      .boolean()
      .meta({
        description: 'whether the instance requires two-factor authentication for password logins',
      }),
    users: z.array(z.string()),
  }),
})

export const postUsersSetPasswordOfUserHandler = defineHandler({
  param: z.object({ user: z.string() }),
  json: z.object({ password: z.string() }),
})

export const postUsersSetLoginTypeUserHandler = defineHandler({
  param: z.object({ user: z.string() }),
  json: z.object({ login_type: z.string() }),
})

export const postUsersCreateHandler = defineHandler({
  json: z.object({
    email: z.string(),
    password: z.string().exactOptional(),
    super_admin: z.boolean(),
    name: z.string().exactOptional(),
    company: z.string().exactOptional(),
    skip_email: z
      .boolean()
      .meta({ description: 'Skip sending email notifications to the user' })
      .exactOptional(),
    login_type: z
      .string()
      .meta({
        description:
          'password (default, requires `password`), pending_oauth (no credential until the first OAuth login proving the address adopts the account), or a configured OAuth login client key',
      })
      .exactOptional(),
  }),
})

export const postUsersUpdateEmailHandler = defineHandler({
  param: z.object({ email: z.string() }),
  json: z.object({
    is_super_admin: z.boolean().exactOptional(),
    is_devops: z.boolean().exactOptional(),
    name: z.string().exactOptional(),
    disabled: z.boolean().exactOptional(),
  }),
})

export const getUsersUsernameInfoEmailHandler = defineHandler({
  param: z.object({ email: z.string() }),
  response: z.object({
    username: z.string(),
    workspace_usernames: z.array(z.object({ workspace_id: z.string(), username: z.string() })),
  }),
})

export const postUsersRenameEmailHandler = defineHandler({
  param: z.object({ email: z.string() }),
  json: z.object({ new_username: z.string() }),
})

export const postUsersChangeEmailEmailHandler = defineHandler({
  param: z.object({ email: z.string() }),
  json: z.object({ new_email: z.string() }),
})

export const deleteUsersDeleteEmailHandler = defineHandler({
  param: z.object({ email: z.string() }),
})

export const postUsersOverwriteHandler = defineHandler({ json: z.array(ExportedUserSchema) })

export const getUsersExportHandler = defineHandler({ response: z.array(ExportedUserSchema) })

export const getUsersExtJwtTokensHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    active_only: z.stringbool().exactOptional(),
  }),
  response: z.array(ExternalJwtTokenSchema),
})

export const getUsersGuestsHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: GuestListSchema,
})

export const postUsersOnboardingHandler = defineHandler({
  json: z.object({ touch_point: z.string().exactOptional(), use_case: z.string().exactOptional() }),
  response: z.string(),
})

export const getUsersOffboardPreviewEmailHandler = defineHandler({
  param: z.object({ email: z.string() }),
  response: GlobalOffboardPreviewSchema,
})

export const postUsersOffboardEmailHandler = defineHandler({
  param: z.object({ email: z.string() }),
  json: GlobalOffboardRequestSchema,
  response: OffboardResponseSchema,
})

export const getUsersEmailHandler = defineHandler({})

export const getUsersRefreshTokenHandler = defineHandler({
  query: z.object({
    if_expiring_in_less_than_s: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getUsersTutorialProgressHandler = defineHandler({
  response: z.object({
    progress: z.int().exactOptional(),
    skipped_all: z.boolean().exactOptional(),
  }),
})

export const postUsersTutorialProgressHandler = defineHandler({
  json: z.object({ progress: z.int().exactOptional(), skipped_all: z.boolean().exactOptional() }),
})

export const postUsersLeaveInstanceHandler = defineHandler({})

export const getUsersUsageHandler = defineHandler({})

export const getUsersAllRunnablesHandler = defineHandler({
  response: z.object({
    workspace: z.string(),
    endpoint_async: z.string(),
    endpoint_sync: z.string(),
    summary: z.string(),
    description: z.string().exactOptional(),
    kind: z.string(),
  }),
})

export const getUsersWhoamiHandler = defineHandler({ response: GlobalUserInfoSchema })

export const getUsersListInvitesHandler = defineHandler({
  response: z.array(WorkspaceInviteSchema),
})

export const postUsersAcceptInviteHandler = defineHandler({
  json: z.object({ workspace_id: z.string(), username: z.string().exactOptional() }),
})

export const postUsersDeclineInviteHandler = defineHandler({
  json: z.object({ workspace_id: z.string() }),
})

export const getUsersExistsEmailHandler = defineHandler({
  param: z.object({ email: z.string() }),
  response: z.boolean(),
})

export const getUsersListAsSuperAdminHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    active_only: z.stringbool().exactOptional(),
  }),
  response: z.array(GlobalUserInfoSchema),
})

export const postUsersTokensCreateHandler = defineHandler({ json: NewTokenSchema })

export const postUsersTokensImpersonateHandler = defineHandler({ json: NewTokenImpersonateSchema })

export const postUsersLoginLinksHandler = defineHandler({
  json: z.object({
    email: z.string(),
    expires_in_s: z
      .int()
      .meta({ description: 'link lifetime in seconds, at most 900 (default 600)' })
      .exactOptional(),
    rd: z
      .string()
      .meta({
        description: 'same-origin path the browser lands on after login (default /user/workspaces)',
      })
      .exactOptional(),
    require_login_type: z
      .string()
      .meta({
        description:
          'mint only while the account still has this login type (for example pending_oauth), so a link stops working once the owner has set a password or signed in with a provider',
      })
      .exactOptional(),
  }),
  response: z.object({ url: z.string(), expires_at: z.iso.datetime({ offset: true }) }),
})

export const getUsersCloudTrialOfferHandler = defineHandler({
  response: z.object({ offered: z.boolean() }),
})

export const postUsersCloudTrialOfferHandler = defineHandler({
  json: z.object({
    email: z.string(),
    consumed: z
      .boolean()
      .meta({
        description:
          'mark the offer used (a trial or subscription now exists) instead of recording it',
      })
      .exactOptional(),
  }),
})

export const postUsersCloudTrialOfferGoHandler = defineHandler({
  response: z.object({
    location: z.string(),
    reason: z
      .string()
      .meta({
        description:
          'present when the portal refused (e.g. the account already has a subscription); the offer is then spent',
      })
      .exactOptional(),
  }),
})

export const getUsersOnboardingProfileHandler = defineHandler({
  response: z.object({ profile: z.any().nullable().exactOptional() }),
})

export const postUsersOnboardingProfileHandler = defineHandler({
  json: z.object({
    email: z.string(),
    profile: z
      .object({})
      .meta({
        description:
          "free-form context from the invite, every key optional. The frontend reads `touch_point` (answers onboarding's source question), `company` and `workspace_name` (prefill the first workspace's name), `hub_projects` (slugs surfaced first on an empty workspace), `tools` (integrations, used to pick hub projects when none are named) and `starter_prompts` (`[{label, prompt}]`, replacing the home page's example prompts); unknown keys are kept and ignored",
      }),
  }),
})

export const deleteUsersTokensDeleteTokenPrefixHandler = defineHandler({
  param: z.object({ token_prefix: z.string() }),
})

export const postUsersTokensUpdateScopesTokenPrefixHandler = defineHandler({
  param: z.object({ token_prefix: z.string() }),
  json: z.object({ scopes: z.array(z.string()).nullable().exactOptional() }),
})

export const postUsersTokensUpdateLimitsTokenPrefixHandler = defineHandler({
  param: z.object({ token_prefix: z.string() }),
  json: z.object({
    expiration: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'new expiration (null = never expires)' })
      .exactOptional(),
    allowed_ips: z
      .array(z.string())
      .nullable()
      .meta({ description: 'IPs or CIDRs the token may be used from (null = anywhere)' })
      .exactOptional(),
  }),
})

export const postUsersTokensUpdateLabelTokenPrefixHandler = defineHandler({
  param: z.object({ token_prefix: z.string() }),
  json: z.object({ label: z.string().nullable().exactOptional() }),
})

export const getUsersTokensListHandler = defineHandler({
  query: z.object({
    exclude_ephemeral: z.stringbool().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(TruncatedTokenSchema),
})

export const getUsersTokensRiskCountsHandler = defineHandler({ response: TokenRiskCountsSchema })

export const getUsersTokensRiskCountsAsSuperAdminHandler = defineHandler({
  response: TokenRiskCountsSchema,
})

export const getUsersTokensListAsSuperAdminHandler = defineHandler({
  query: z.object({
    flag: z
      .enum(['all', 'superadmin', 'admin', 'all_workspaces', 'never_expires', 'unused'])
      .exactOptional(),
    search: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    after_last_used_at: z.iso.datetime({ offset: true }).exactOptional(),
    after_token_prefix: z.string().exactOptional(),
  }),
  response: z.array(TokenForReviewSchema),
})

export const deleteUsersTokensDeleteAsSuperAdminEmailTokenPrefixHandler = defineHandler({
  param: z.object({ email: z.string(), token_prefix: z.string() }),
})

export const getGithubAppConnectedRepositoriesHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1)
      .exactOptional(),
  }),
  response: GithubInstallationsSchema,
})

export const getGithubAppGhesConfigHandler = defineHandler({
  response: z.object({
    base_url: z.string(),
    app_slug: z.string(),
    client_id: z.string(),
    app_owner: z.string().nullable().exactOptional(),
  }),
})

export const getGithubAppGhesDiscoverHandler = defineHandler({
  response: z.array(
    z.object({
      installation_id: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      account_id: z
        .string()
        .meta({ description: "GitHub login of the installation's account (org or user)" }),
      assigned_workspaces: z.array(
        z.object({ workspace_id: z.string(), provisioned_by_admin: z.boolean() }),
      ),
    }),
  ),
})

export const postGithubAppGhesAssignHandler = defineHandler({
  json: z.object({
    workspace_id: z.string(),
    installation_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
  }),
})

export const deleteGithubAppGhesAssignWorkspaceIdInstallationIdHandler = defineHandler({
  param: z.object({ workspace_id: z.string(), installation_id: z.coerce.bigint().pipe(z.int64()) }),
})

export const getWorkspacesListHandler = defineHandler({ response: z.array(WorkspaceSchema) })

export const getWorkspacesAllowedDomainAutoInviteHandler = defineHandler({ response: z.boolean() })

export const getWorkspacesUsersHandler = defineHandler({ response: UserWorkspaceListSchema })

export const postWorkspacesSessionWorkspaceStatusHandler = defineHandler({
  json: z.object({ workspace_ids: z.array(z.string()) }),
  response: z.record(z.string(), z.enum(['active', 'archived', 'deleted'])),
})

export const postWorkspacesSessionWorkspaceRetentionHandler = defineHandler({
  json: z.object({ workspace_ids: z.array(z.string()) }),
  response: z.record(z.string(), z.int()),
})

export const getWorkspacesListAsSuperadminHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(WorkspaceSchema),
})

export const postWorkspacesCreateHandler = defineHandler({ json: CreateWorkspaceSchema })

export const postWorkspacesExistsHandler = defineHandler({ json: z.object({ id: z.string() }) })

export const postWorkspacesExistsUsernameHandler = defineHandler({
  json: z.object({ id: z.string(), username: z.string() }),
})

export const postWorkspacesUnarchiveWorkspaceHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
})

export const deleteWorkspacesDeleteWorkspaceHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({ only_delete_forks: z.stringbool().exactOptional() }),
})

export const postSettingsRefreshCustomInstanceUserPwdHandler = defineHandler({
  response: z.object({}),
})

export const getSettingsExternalInstancePgStatusHandler = defineHandler({
  response: ExternalInstancePgStatusSchema,
})

export const postSettingsExternalInstancePgSetupHandler = defineHandler({
  json: z.object({ rotate_passwords: z.boolean().exactOptional() }),
  response: ExternalInstancePgSetupReportSchema,
})

export const getSettingsExternalInstancePgDatabasesHandler = defineHandler({
  response: z.record(z.string(), CustomInstanceDbSchema),
})

export const postSettingsExternalInstancePgDatabasesNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  json: z.object({ tag: CustomInstanceDbTagSchema.exactOptional() }),
  response: z.any(),
})

export const deleteSettingsExternalInstancePgDatabasesNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  response: z.any(),
})

export const postSettingsListCustomInstancePgDatabasesHandler = defineHandler({
  response: z.record(z.string(), CustomInstanceDbSchema),
})

export const getSettingsDatatableRolesHandler = defineHandler({
  query: z.object({ cluster: DatatableRoleClusterSchema.exactOptional() }),
  response: z.array(InstanceDatatableRoleSchema),
})

export const postSettingsDatatableRolesHandler = defineHandler({
  json: z.object({
    name: z.string(),
    cluster: DatatableRoleClusterSchema.exactOptional(),
    take_over: z
      .boolean()
      .meta({
        description:
          'manage a Postgres role of that name that already exists on the cluster, replacing its password, instead of refusing it. A role with cluster-wide attributes or memberships is refused either way\n',
      })
      .exactOptional(),
  }),
  response: InstanceDatatableRoleSchema,
})

export const postSettingsDatatableRolesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: z.object({ name: z.string().exactOptional(), enabled: z.boolean().exactOptional() }),
  response: InstanceDatatableRoleSchema,
})

export const deleteSettingsDatatableRolesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const postSettingsSetupCustomInstancePgDatabaseNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  json: z.object({ tag: CustomInstanceDbTagSchema.exactOptional() }),
  response: CustomInstanceDbSchema,
})

export const postSettingsDropCustomInstancePgDatabaseNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
})

export const getSettingsGlobalKeyHandler = defineHandler({
  param: z.object({ key: z.string() }),
  query: z.object({ dangerously_reveal_secrets: z.stringbool().exactOptional() }),
  response: z.any(),
})

export const postSettingsGlobalKeyHandler = defineHandler({
  param: z.object({ key: z.string() }),
  json: z.object({ value: z.any().exactOptional() }),
})

export const getSettingsInstanceUiHandler = defineHandler({
  response: z.object({
    instance_banner: z.any().exactOptional(),
    accent_color: z.any().exactOptional(),
    api_base_url: z.any().exactOptional(),
    api_base_url_applies_to: z.any().exactOptional(),
  }),
})

export const getSettingsLocalHandler = defineHandler({ response: z.any() })

export const getSettingsClientIpTrustHandler = defineHandler({
  response: z.object({ private_ranges_trusted: z.boolean() }),
})

export const getSettingsClientIpDiagnosticsHandler = defineHandler({
  response: ClientIpDiagnosticsSchema,
})

export const getSettingsSmtpConfiguredHandler = defineHandler({ response: z.boolean() })

export const postSettingsTestSmtpHandler = defineHandler({
  json: z.object({
    to: z.string(),
    smtp: z.object({
      host: z.string(),
      username: z.string(),
      password: z.string(),
      port: z.int(),
      from: z.string(),
      tls_implicit: z.boolean(),
      disable_tls: z.boolean(),
    }),
  }),
})

export const postSettingsTestCriticalChannelsHandler = defineHandler({
  json: z.array(
    z.object({ email: z.string().exactOptional(), slack_channel: z.string().exactOptional() }),
  ),
})

export const getSettingsCriticalAlertsHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1)
      .meta({ description: 'The page number to retrieve (minimum value is 1)' })
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(100),
      )
      .default(10)
      .meta({ description: 'Number of alerts per page (maximum is 100)' })
      .exactOptional(),
    acknowledged: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Filter by acknowledgment status; true for acknowledged, false for unacknowledged, and omit for all alerts',
          }),
      )
      .exactOptional(),
  }),
  response: z.object({
    alerts: z.array(CriticalAlertSchema).exactOptional(),
    total_rows: z
      .int()
      .meta({ description: 'Total number of rows matching the query.', examples: [100] })
      .exactOptional(),
    total_pages: z
      .int()
      .meta({ description: 'Total number of pages based on the page size.', examples: [10] })
      .exactOptional(),
  }),
})

export const postSettingsCriticalAlertsIdAcknowledgeHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.string().meta({ examples: ['Critical alert acknowledged'] }),
})

export const postSettingsCriticalAlertsAcknowledgeAllHandler = defineHandler({
  response: z.string().meta({ examples: ['All unacknowledged critical alerts acknowledged'] }),
})

export const postSettingsTestLicenseKeyHandler = defineHandler({
  json: z.object({ license_key: z.string() }),
})

export const postSettingsTestObjectStorageConfigHandler = defineHandler({ json: z.any() })

export const getSettingsObjectStorageUsageHandler = defineHandler({
  response: z
    .object({
      running: z.boolean(),
      started_at: z.iso.datetime({ offset: true }),
      finished_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      current_prefix: z.string().nullable().exactOptional(),
      scanned_objects: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      folders: z.array(
        z.object({
          prefix: z.string(),
          size: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
          partial: z.boolean().exactOptional(),
        }),
      ),
      error: z.string().nullable().exactOptional(),
    })
    .nullable(),
})

export const postSettingsObjectStorageUsageHandler = defineHandler({})

export const postSettingsRunLogCleanupHandler = defineHandler({})

export const getSettingsLogCleanupStatusHandler = defineHandler({
  response: z
    .object({
      running: z.boolean(),
      started_at: z.iso.datetime({ offset: true }),
      finished_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      phase: z.string(),
      total_service: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      processed_service: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      total_jobs: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      processed_jobs: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      s3_deleted: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      s3_not_found: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      orphans_scanned: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      orphans_deleted: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      errors: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      last_error: z.string().nullable().exactOptional(),
    })
    .nullable(),
})

export const getSettingsAuditLogsS3StatusHandler = defineHandler({
  response: z
    .object({
      last_xmin: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      last_ts: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      bootstrapping: z.boolean(),
      last_exported_audit_ts: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      last_run_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      last_run_exported: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      updated_at: z.iso.datetime({ offset: true }),
      owner: z.string().nullable().exactOptional(),
    })
    .nullable(),
})

export const postSettingsAuditLogsS3BackfillHandler = defineHandler({
  json: z.object({
    from: z.iso
      .datetime({ offset: true })
      .meta({ description: 'inclusive lower bound of the window to export' }),
    to: z.iso
      .datetime({ offset: true })
      .meta({ description: 'exclusive upper bound of the window to export' }),
  }),
})

export const getSettingsAuditLogsS3BackfillStatusHandler = defineHandler({
  response: z
    .object({
      running: z.boolean(),
      started_at: z.iso.datetime({ offset: true }),
      finished_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      phase: z.string(),
      from: z.iso.datetime({ offset: true }),
      to: z.iso.datetime({ offset: true }),
      rows_written: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      objects_written: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      last_ts: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      errors: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      last_error: z.string().nullable().exactOptional(),
    })
    .nullable(),
})

export const postSettingsSendStatsHandler = defineHandler({})

export const postSettingsRestartWorkerGroupWorkerGroupHandler = defineHandler({
  param: z.object({ worker_group: z.string() }),
})

export const getSettingsGetStatsHandler = defineHandler({
  response: z.object({ signature: z.string().exactOptional(), data: z.string().exactOptional() }),
})

export const getSettingsLatestKeyRenewalAttemptHandler = defineHandler({
  response: z
    .object({ result: z.string(), attempted_at: z.iso.datetime({ offset: true }) })
    .nullable(),
})

export const postSettingsRenewLicenseKeyHandler = defineHandler({
  query: z.object({ license_key: z.string().exactOptional() }),
})

export const getSettingsOfflineLicenseStatusHandler = defineHandler({
  response: z
    .object({
      seats_used: z
        .number()
        .meta({ description: 'Author-equivalent seats consumed (authors + 0.5 × operators)' })
        .exactOptional(),
      seats_cap: z.int().exactOptional(),
      author_count: z.int().exactOptional(),
      operator_count: z.int().exactOptional(),
      current_cu: z
        .number()
        .meta({ description: 'Sum of CU rate across workers that pinged in the last 2 minutes.' })
        .exactOptional(),
      cu_cap: z.number().exactOptional(),
      cu_over_cap: z.boolean().exactOptional(),
    })
    .nullable(),
})

export const getSettingsInstanceHashHandler = defineHandler({
  response: z.object({ instance_hash: z.string().nullable().exactOptional() }),
})

export const postSettingsCustomerPortalHandler = defineHandler({
  query: z.object({ license_key: z.string().exactOptional() }),
})

export const getSettingsListGlobalHandler = defineHandler({
  query: z.object({ dangerously_reveal_secrets: z.stringbool().exactOptional() }),
  response: z.array(GlobalSettingSchema),
})

export const getSettingsGithubAppStaleWebhooksHandler = defineHandler({
  response: z.array(
    z.object({
      workspace_id: z.string(),
      git_repo_resource_path: z.string(),
      registered_url: z.string().nullable().exactOptional(),
    }),
  ),
})

export const getSettingsInstanceConfigHandler = defineHandler({
  query: z.object({ dangerously_reveal_secrets: z.stringbool().exactOptional() }),
  response: InstanceConfigSchema,
})

export const putSettingsInstanceConfigHandler = defineHandler({ json: InstanceConfigSchema })

export const postSettingsTestSecretBackendHandler = defineHandler({ json: VaultSettingsSchema })

export const postSettingsMigrateSecretsToVaultHandler = defineHandler({
  json: VaultSettingsSchema,
  response: SecretMigrationReportSchema,
})

export const postSettingsMigrateSecretsToDatabaseHandler = defineHandler({
  json: VaultSettingsSchema,
  response: SecretMigrationReportSchema,
})

export const postSettingsTestAzureKvBackendHandler = defineHandler({
  json: AzureKeyVaultSettingsSchema,
})

export const postSettingsMigrateSecretsToAzureKvHandler = defineHandler({
  json: AzureKeyVaultSettingsSchema,
  response: SecretMigrationReportSchema,
})

export const postSettingsMigrateSecretsFromAzureKvHandler = defineHandler({
  json: AzureKeyVaultSettingsSchema,
  response: SecretMigrationReportSchema,
})

export const postSettingsTestAwsSmBackendHandler = defineHandler({
  json: AwsSecretsManagerSettingsSchema,
})

export const postSettingsMigrateSecretsToAwsSmHandler = defineHandler({
  json: AwsSecretsManagerSettingsSchema,
  response: SecretMigrationReportSchema,
})

export const postSettingsMigrateSecretsFromAwsSmHandler = defineHandler({
  json: AwsSecretsManagerSettingsSchema,
  response: SecretMigrationReportSchema,
})

export const postSettingsTestHttpStoreBackendHandler = defineHandler({
  json: z.object({
    settings: HttpStoreSettingsSchema,
    workspace_id: z
      .string()
      .meta({ description: 'workspace of a variable whose secret exists in the store' }),
    path: z.string().meta({ description: 'path of a variable whose secret exists in the store' }),
  }),
})

export const postSettingsMigrateSecretsFromHttpStoreHandler = defineHandler({
  json: HttpStoreSettingsSchema,
  response: SecretMigrationReportSchema,
})

export const getSettingsURuffConfigHandler = defineHandler({})

export const postSamlTestMetadataHandler = defineHandler({ json: z.string() })

export const getMinKeepAliveVersionHandler = defineHandler({
  response: z.object({
    worker: z.string().meta({ description: 'minimum version for normal workers' }),
    agent: z.string().meta({ description: 'minimum version for agent workers' }),
  }),
})

export const getWellKnownJwksJsonHandler = defineHandler({ response: JwksResponseSchema })

export const getTokensListScopesHandler = defineHandler({ response: z.array(ScopeDomainSchema) })

export const getTokensIntrospectHandler = defineHandler({
  query: z.object({
    workspace: z.string().exactOptional(),
    path: z.string().exactOptional(),
    method: z.string().exactOptional(),
  }),
  response: TokenIntrospectionSchema,
})

export const postTokensAdminRelianceHandler = defineHandler({
  json: z.object({
    workspace_ids: z.array(z.string()).exactOptional(),
    scopes: z.array(z.string()).exactOptional(),
    read_only: z.boolean().exactOptional(),
  }),
  response: z.array(TokenAdminRelianceSchema),
})

export const getOidcSigningStatusHandler = defineHandler({
  response: z.object({
    mode: z.enum(['database', 'file', 'external']),
    keys: z.array(
      z.object({
        kid: z.string().exactOptional(),
        alg: z.string(),
        state: z.enum(['pending', 'active', 'retired', 'published']),
        source: z.enum(['signer', 'database', 'file', 'publish_dir']),
      }),
    ),
    signer: z
      .object({
        last_refresh_success: z.iso.datetime({ offset: true }).exactOptional(),
        last_refresh_error: z.string().exactOptional(),
        breaker: z.enum(['closed', 'open', 'half_open']),
        max_rps: z.number(),
        current_rps: z.number(),
        keys_from_store: z
          .boolean()
          .meta({
            description:
              'the keys served are those stored by the last accepted listing, the signer has not answered this server yet',
          })
          .exactOptional(),
        tls_files_error: z
          .string()
          .meta({ description: 'why the mTLS files on disk are not the ones in use' })
          .exactOptional(),
      })
      .meta({ description: 'set when an external signer is configured' })
      .exactOptional(),
  }),
})

export const postOauthLoginCallbackClientNameHandler = defineHandler({
  param: z.object({ client_name: z.string() }),
  json: z.object({ code: z.string().exactOptional(), state: z.string().exactOptional() }),
})

export const postOauthConnectSlackCallbackHandler = defineHandler({
  json: z.object({ code: z.string(), state: z.string() }),
})

export const postOauthConnectSlackInstanceHandler = defineHandler({
  json: z.object({
    bot_token: z
      .string()
      .meta({ description: 'xoxb-... bot token obtained at api.slack.com/apps' }),
    team_id: z.string(),
    team_name: z.string(),
  }),
})

export const postOauthConnectCallbackClientNameHandler = defineHandler({
  param: z.object({ client_name: z.string() }),
  json: z.object({
    code: z.string(),
    state: z.string(),
    params: z
      .record(z.string(), z.string())
      .meta({
        description:
          "The callback URL's other query params, which the provider's `connect_fields` may read (QuickBooks' `realmId`)",
      })
      .exactOptional(),
  }),
  response: TokenResponseSchema,
})

export const getOauthListLoginsHandler = defineHandler({
  response: z.object({
    oauth: z.array(z.object({ type: z.string(), display_name: z.string().exactOptional() })),
    saml: z.string().exactOptional(),
    auto_login: z
      .string()
      .meta({ description: 'provider type to auto-redirect to on login (oauth key or "saml")' })
      .exactOptional(),
  }),
})

export const getOauthListConnectsHandler = defineHandler({
  response: z.array(
    z.object({
      name: z.string(),
      supports_client_credentials: z.boolean(),
      supports_authorization_code: z
        .boolean()
        .meta({
          description:
            'The instance entry declares the authorization-code grant, so users can sign in with their own account when has_shared_credentials is also true.',
        }),
      has_shared_credentials: z
        .boolean()
        .meta({
          description:
            'The instance entry holds a client id and secret users can connect with, for sign-in or as a shared service account.',
        }),
      shares_client_credentials: z
        .boolean()
        .meta({
          description:
            "Users may connect as the instance entry's own app with its shared client credentials, with no sign-in.",
        }),
    }),
  ),
})

export const getOauthGetConnectClientHandler = defineHandler({
  param: z.object({ client: z.string() }),
  response: z.object({
    extra_params: z.object({}).exactOptional(),
    scopes: z.array(z.string()).exactOptional(),
    grant_types: z.array(z.string()).exactOptional(),
    client_credentials_configured: z
      .boolean()
      .meta({
        description:
          'The instance OAuth entry carries shared client-credentials, so the connect dialog can skip the bring-your-own form and run the exchange server-side',
      })
      .exactOptional(),
  }),
})

export const postOauthTestClientCredentialsHandler = defineHandler({
  json: z.object({
    name: z
      .string()
      .meta({ description: 'client name, the key of the entry in the instance OAuth setting' }),
    entry: z.object({}).meta({ description: 'the entry as stored in the instance OAuth setting' }),
  }),
})

export const postTeamsActivitiesHandler = defineHandler({
  json: z.object({
    conversation_id: z.string().meta({ description: 'The ID of the Teams conversation/activity' }),
    success: z
      .boolean()
      .default(true)
      .meta({ description: 'Used for styling the card conditionally' })
      .exactOptional(),
    text: z.string().meta({ description: 'The message text to be sent in the Teams card' }),
    card_block: z
      .object({})
      .meta({ description: 'The card block to be sent in the Teams card' })
      .exactOptional(),
  }),
})

export const getIntegrationsHubListHandler = defineHandler({
  query: z.object({ kind: z.string().exactOptional() }),
  response: z.array(
    z.object({
      name: z.string(),
      documented: z
        .boolean()
        .meta({
          description:
            'whether the integration carries provider knowledge checked against the live API, on top of the resource type and example scripts /integrations/hub/{app}/meta returns for any integration. Absent on a hub predating the flag.',
        })
        .exactOptional(),
      picks: z
        .int()
        .meta({
          description:
            'how often the integration has been picked, absent on a hub that does not count picks',
        })
        .exactOptional(),
      display_name: z
        .string()
        .nullable()
        .meta({
          description:
            'the label the hub curates for the integration, null or absent where it names none',
        })
        .exactOptional(),
    }),
  ),
})

export const getIntegrationsHubAppMetaHandler = defineHandler({
  param: z.object({ app: z.string() }),
  response: z.object({
    app: z.string(),
    display_name: z.string(),
    description: z.string().nullable().exactOptional(),
    docs_url: z.string().nullable().exactOptional(),
    curated: z
      .boolean()
      .nullable()
      .meta({
        description:
          'whether the script set was pruned to idiomatic actions rather than generated one per endpoint; null when nobody has assessed it, which is distinct from a stated false',
      })
      .exactOptional(),
    metadata_source: z
      .enum(['curated', 'derived'])
      .meta({
        description:
          'whether the provider knowledge was authored (curated) or inferred from the shipped scripts (derived)',
      })
      .exactOptional(),
    meta: z
      .any()
      .nullable()
      .meta({
        description:
          "the integration's authored meta.json verbatim; the content repo owns its schema, so it is passed through unvalidated",
      })
      .exactOptional(),
    meta_updated_at: z.string().nullable().exactOptional(),
    derived: z
      .object({
        api_hosts: z.array(z.object({ host: z.string(), count: z.number() })),
        style: z.enum(['fetch', 'sdk', 'mixed', 'unknown']),
        languages: z.record(z.string(), z.number()),
        script_counts: z.object({ total: z.number(), by_kind: z.record(z.string(), z.number()) }),
        top_scripts: z.array(
          z.object({
            path: z.string(),
            ask_id: z.number().exactOptional(),
            version_id: z.number().exactOptional(),
            summary: z.string(),
            description: z.string().nullable().exactOptional(),
            kind: z.string(),
            language: z.string().nullable().exactOptional(),
            views: z.number().exactOptional(),
            votes: z.number().exactOptional(),
          }),
        ),
      })
      .meta({ description: "facts computed from the integration's shipped scripts" })
      .exactOptional(),
    resource_types: z
      .array(
        z.object({
          id: z.number().exactOptional(),
          name: z.string(),
          description: z.string().nullable().exactOptional(),
          schema: z
            .any()
            .meta({
              description:
                "the resource type's JSON schema; the hub stores it as text and returns it as a JSON string, so a client must be ready for either that or an object",
            }),
        }),
      )
      .exactOptional(),
  }),
})

export const getFlowsHubListHandler = defineHandler({
  response: z.object({
    flows: z
      .array(
        z.object({
          id: z.number(),
          flow_id: z.number(),
          summary: z.string(),
          apps: z.array(z.string()),
          approved: z.boolean(),
          votes: z.number(),
        }),
      )
      .exactOptional(),
  }),
})

export const getFlowsHubGetIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({ flow: OpenFlowSchema.exactOptional() }),
})

export const getAppsHubListHandler = defineHandler({
  response: z.object({
    apps: z
      .array(
        z.object({
          id: z.number(),
          app_id: z.number(),
          summary: z.string(),
          apps: z.array(z.string()),
          approved: z.boolean(),
          votes: z.number(),
        }),
      )
      .exactOptional(),
  }),
})

export const getAppsHubGetIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({ app: z.object({ summary: z.string(), value: z.any() }) }),
})

export const getAppsHubGetRawIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({ app: z.object({ summary: z.string(), value: z.any() }) }),
})

export const getAppsUGuestEntryByCustomPathCustomPathHandler = defineHandler({
  param: z.object({ custom_path: z.string() }),
  response: GuestEntrySchema,
})

export const getAppsUPublicAppByCustomPathCustomPathHandler = defineHandler({
  param: z.object({ custom_path: z.string() }),
  response: z.intersection(
    AppWithLastVersionSchema,
    z.object({ workspace_id: z.string().exactOptional() }),
  ),
})

export const getAppsUEmbedTokenByCustomPathCustomPathHandler = defineHandler({
  param: z.object({ custom_path: z.string() }),
  query: z.object({ sdk_consent: z.stringbool().exactOptional() }),
  response: EmbedTokenResponseSchema,
})

export const getScriptsHubGetPathHandler = defineHandler({ param: z.object({ path: z.string() }) })

export const getScriptsHubGetFullPathHandler = defineHandler({
  param: z.object({ path: z.string() }),
  response: z.object({
    content: z.string(),
    lockfile: z.string().exactOptional(),
    schema: z.any().exactOptional(),
    language: z.string(),
    summary: z.string().exactOptional(),
  }),
})

export const getScriptsHubPickPathHandler = defineHandler({
  param: z.object({ path: z.string() }),
  response: z.object({ success: z.boolean() }),
})

export const getScriptsHubTopHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    app: z.string().exactOptional(),
    kind: z.string().exactOptional(),
  }),
  response: z.object({
    asks: z
      .array(
        z.object({
          id: z.number(),
          ask_id: z.number(),
          summary: z.string(),
          description: z.string().nullable().exactOptional(),
          app: z.string(),
          version_id: z.number(),
          kind: HubScriptKindSchema,
          votes: z.number(),
          views: z.number(),
        }),
      )
      .exactOptional(),
  }),
})

export const getEmbeddingsQueryHubScriptsHandler = defineHandler({
  query: z.object({
    text: z.string(),
    kind: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    app: z.string().exactOptional(),
  }),
  response: z.array(
    z.object({
      ask_id: z.number(),
      id: z.number(),
      version_id: z.number(),
      summary: z.string(),
      description: z.string().exactOptional(),
      app: z.string(),
      kind: HubScriptKindSchema,
      score: z.number(),
    }),
  ),
})

export const getWorkersCustomTagsHandler = defineHandler({
  query: z.object({ show_workspace_restriction: z.stringbool().exactOptional() }),
  response: z.array(z.string()),
})

export const getWorkersGetDefaultTagsHandler = defineHandler({ response: z.array(z.string()) })

export const getWorkersIsDefaultTagsPerWorkspaceHandler = defineHandler({ response: z.boolean() })

export const getWorkersDevWorkspaceIsolationHandler = defineHandler({
  response: z.object({
    enabled: z
      .boolean()
      .meta({
        description: 'whether new jobs of dev workspaces and forks are queued on suffixed tags',
      }),
    suffix: z
      .string()
      .meta({
        description:
          'the suffix of those tags, which worker groups serving dev workspaces listen with',
      }),
    skip_non_dev_forks: z
      .boolean()
      .meta({
        description:
          "whether forks of a workspace that is not a dev workspace, nor under one, run on their parent's workers instead",
      }),
  }),
})

export const getWorkersListHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    ping_since: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(WorkerPingSchema),
})

export const getWorkersExistsWorkersWithTagsHandler = defineHandler({
  query: z.object({ tags: z.string(), workspace: z.string().exactOptional() }),
  response: z.record(z.string(), z.boolean()),
})

export const getWorkersQueueMetricsHandler = defineHandler({
  response: z.array(
    z.object({
      id: z.string(),
      values: z.array(z.object({ created_at: z.string(), value: z.number() })),
    }),
  ),
})

export const getWorkersRunnableStatsHandler = defineHandler({
  query: z.object({
    window_secs: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    worker_group: z.string().exactOptional(),
    workspace: z.string().exactOptional(),
    order_by: z.enum(['total_duration', 'max_memory', 'cpu']).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(RunnableStatsSchema),
})

export const getWorkersQueueMetricsSeriesHandler = defineHandler({
  query: z.object({
    window_secs: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    from: z.int().meta({ description: 'start of the window, in epoch milliseconds' }),
    to: z.int().meta({ description: 'end of the window, in epoch milliseconds' }),
    tags: z.array(
      z.object({
        tag: z.string(),
        count: z
          .array(z.array(z.number()))
          .meta({ description: '[epoch ms, jobs waiting more than 3 seconds] vertices' }),
        delay: z
          .array(z.array(z.number()))
          .meta({ description: '[epoch ms, seconds the next job has waited] vertices' }),
      }),
    ),
  }),
})

export const getWorkersQueueStatusHandler = defineHandler({
  response: z.array(
    z.object({
      tag: z.string(),
      waiting: z
        .int()
        .meta({ description: 'jobs due for more than 3 seconds that no worker has picked up' }),
      delay: z
        .number()
        .meta({
          description:
            'seconds the job the next pull would take has been waiting, absent when none is',
        })
        .exactOptional(),
      running: z.int(),
      workers: z
        .int()
        .meta({ description: 'workers that pinged in the last minute and pull this tag' }),
    }),
  ),
})

export const getWorkersQueueCountsHandler = defineHandler({
  response: z.record(z.string(), z.int()),
})

export const getWorkersQueueRunningCountsHandler = defineHandler({
  response: z.record(z.string(), z.int()),
})

export const getWorkersWorkspaceFairnessEventsHandler = defineHandler({
  response: z.array(
    z.object({
      timestamp: z.iso.datetime({ offset: true }),
      operation: z.string(),
      workspace_id: z.string().nullable().exactOptional(),
      parameters: z.any().nullable().exactOptional(),
    }),
  ),
})

export const getScriptsUTokenedRawWorkspaceTokenPathHandler = defineHandler({
  param: z.object({ workspace: z.string(), token: z.string(), path: z.string() }),
})

export const getJobsDbClockHandler = defineHandler({ response: z.int() })

export const getJobsCompletedCountByTagHandler = defineHandler({
  query: z.object({
    horizon_secs: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    workspace_id: z.string().exactOptional(),
  }),
  response: z.array(z.object({ tag: z.string(), count: z.int() })),
})

export const postSchedulesPreviewHandler = defineHandler({
  json: z.object({
    schedule: z.string(),
    timezone: z.string(),
    cron_version: z.string().exactOptional(),
  }),
  response: z.array(z.iso.datetime({ offset: true })),
})

export const postNativeTriggersServiceNameWWorkspaceIdWebhookInternalIdHandler = defineHandler({
  param: z.object({
    service_name: NativeServiceNameSchema,
    workspace_id: z.string(),
    internal_id: z.coerce.bigint().pipe(z.int64()),
  }),
  json: z.any(),
})

export const getGroupsListHandler = defineHandler({ response: z.array(InstanceGroupSchema) })

export const getGroupsListWithWorkspacesHandler = defineHandler({
  response: z.array(InstanceGroupWithWorkspacesSchema),
})

export const getGroupsGetNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  response: InstanceGroupWithWorkspacesSchema,
})

export const postGroupsCreateHandler = defineHandler({
  json: z.object({
    name: z.string(),
    summary: z.string().exactOptional(),
    external_id: z
      .string()
      .meta({
        description:
          'IdP group the SSO groups claim links this group to: a group id or a full path such as /operators/network-team. Blank or omitted leaves it unlinked.',
      })
      .exactOptional(),
  }),
})

export const postGroupsUpdateNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  json: z.object({
    new_summary: z.string(),
    instance_role: z
      .string()
      .nullable()
      .meta({
        description:
          "Instance-level role for group members. 'superadmin', 'devops', 'user' or empty to clear.",
      })
      .exactOptional(),
    external_id: z
      .string()
      .meta({
        description:
          'IdP group the SSO groups claim links this group to: a group id or a full path such as /operators/network-team. Omitted keeps the current link, blank clears it. Refused on a group SCIM provisioned.',
      })
      .exactOptional(),
  }),
})

export const deleteGroupsDeleteNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
})

export const postGroupsAdduserNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  json: z.object({ email: z.string() }),
})

export const postGroupsRemoveuserNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  json: z.object({ email: z.string() }),
})

export const getGroupsExportHandler = defineHandler({
  response: z.array(ExportedInstanceGroupSchema),
})

export const postGroupsOverwriteHandler = defineHandler({
  json: z.array(ExportedInstanceGroupSchema),
})

export const getConfigsListWorkerGroupsHandler = defineHandler({
  response: z.array(z.object({ name: z.string(), config: z.any() })),
})

export const getConfigsGetNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  response: ConfigsSchema,
})

export const postConfigsUpdateNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  json: z.any(),
})

export const deleteConfigsUpdateNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
})

export const getConfigsListHandler = defineHandler({ response: z.array(ConfigSchema) })

export const getConfigsListAutoscalingEventsWorkerGroupHandler = defineHandler({
  param: z.object({ worker_group: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(AutoscalingEventSchema),
})

export const getConfigsAutoscalingDiagnosticsWorkerGroupHandler = defineHandler({
  param: z.object({ worker_group: z.string() }),
  query: z.object({ include_decisions: z.stringbool().exactOptional() }),
  response: AutoscalingDiagnosticsSchema,
})

export const postConfigsAutoscalingRecordingWorkerGroupHandler = defineHandler({
  param: z.object({ worker_group: z.string() }),
  json: z.object({ record: z.boolean() }),
})

export const postConfigsTestAutoscalingWorkerGroupHandler = defineHandler({
  param: z.object({ worker_group: z.string() }),
  json: z.object({
    desired_workers: z.int().min(0),
    integration: z
      .object({
        type: z.enum(['script', 'kubernetes', 'dryrun']),
        path: z.string().exactOptional(),
        tag: z.string().exactOptional(),
      })
      .meta({ description: "The integration to run, as in the worker group's autoscaling config" }),
  }),
  response: z.object({ job_id: z.string().nullable().exactOptional() }),
})

export const getConfigsNativeKubernetesAutoscalingHealthcheckHandler = defineHandler({})

export const getConfigsListAvailablePythonVersionsHandler = defineHandler({
  response: z.array(z.string()),
})

export const getConfigsListAllWorkspaceDependenciesHandler = defineHandler({
  response: z.array(
    z.object({
      workspace_id: z.string(),
      name: z.string().exactOptional(),
      language: ScriptLangSchema,
    }),
  ),
})

export const getConfigsListAllDedicatedWithDepsHandler = defineHandler({
  response: z.array(
    z.object({
      workspace_id: z.string(),
      path: z.string(),
      language: ScriptLangSchema,
      workspace_dep_names: z.array(z.string()),
    }),
  ),
})

export const postAgentWorkersCreateAgentTokenHandler = defineHandler({
  json: z.object({ worker_group: z.string(), tags: z.array(z.string()), exp: z.int() }),
  response: z.string(),
})

export const postAgentWorkersBlacklistTokenHandler = defineHandler({
  json: z.object({
    token: z.string().meta({ description: 'The agent token to blacklist' }),
    expires_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Optional expiration date for the blacklist entry' })
      .exactOptional(),
  }),
})

export const postAgentWorkersRemoveBlacklistTokenHandler = defineHandler({
  json: z.object({
    token: z.string().meta({ description: 'The agent token to remove from blacklist' }),
  }),
})

export const getAgentWorkersListBlacklistedTokensHandler = defineHandler({
  query: z.object({ include_expired: z.stringbool().default(false).exactOptional() }),
  response: z.array(
    z.object({
      token: z.string().meta({ description: 'The blacklisted token (without prefix)' }),
      expires_at: z.iso
        .datetime({ offset: true })
        .meta({ description: 'When the blacklist entry expires' }),
      blacklisted_at: z.iso
        .datetime({ offset: true })
        .meta({ description: 'When the token was blacklisted' }),
      blacklisted_by: z
        .string()
        .meta({ description: 'Email of the user who blacklisted the token' }),
    }),
  ),
})

export const getAgentWorkersGetMinVersionHandler = defineHandler({
  response: z
    .string()
    .meta({ description: 'Minimum semantic version across all workers (e.g. "1.583.0")' }),
})

export const getServiceLogsListFilesHandler = defineHandler({
  query: z.object({
    before: z.iso.datetime({ offset: true }).exactOptional(),
    after: z.iso.datetime({ offset: true }).exactOptional(),
    with_error: z.stringbool().exactOptional(),
  }),
  response: z.array(
    z.object({
      hostname: z.string(),
      mode: z.string(),
      worker_group: z.string().exactOptional(),
      log_ts: z.iso.datetime({ offset: true }),
      file_path: z.string(),
      ok_lines: z.int().exactOptional(),
      err_lines: z.int().exactOptional(),
      json_fmt: z.boolean(),
    }),
  ),
})

export const getServiceLogsGetLogFilePathHandler = defineHandler({
  param: z.object({ path: z.string() }),
})

export const getConcurrencyGroupsListHandler = defineHandler({
  response: z.array(ConcurrencyGroupSchema),
})

export const deleteConcurrencyGroupsPruneConcurrencyIdHandler = defineHandler({
  param: z.object({ concurrency_id: z.string() }),
  response: z.object({}),
})

export const getConcurrencyGroupsIdKeyHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: z.string(),
})

export const getConcurrencyGroupsIdKeyStatusHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: z
    .object({
      key: z.string(),
      deferred_from: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({
          description:
            'When the job was first due. Set the first time its concurrency limit held it back, and kept after it ran.',
        })
        .exactOptional(),
      released_at: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({
          description:
            'When the concurrency limit let in a job it had held back, as the time the job was last due. The rest until it started is queue time.',
        })
        .exactOptional(),
    })
    .nullable(),
})

export const getSrchWWorkspaceIndexSearchJobHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({
    search_query: z.string(),
    pagination_offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    query_parse_errors: z
      .array(z.string())
      .meta({ description: "a list of the terms that couldn't be parsed (and thus ignored)" })
      .exactOptional(),
    hits: z
      .array(JobSearchHitSchema)
      .meta({ description: 'the jobs that matched the query' })
      .exactOptional(),
    hit_count: z.number().meta({ description: 'how many jobs matched in total' }).exactOptional(),
    index_metadata: z
      .object({
        indexed_until: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Datetime of the most recently indexed job' })
          .exactOptional(),
        lost_lock_ownership: z
          .boolean()
          .meta({ description: 'Is the current indexer service being replaced' })
          .exactOptional(),
        max_index_time_window_secs: z
          .number()
          .meta({ description: 'Maximum time window in seconds for indexing' })
          .exactOptional(),
      })
      .meta({ description: 'Metadata about the index current state' })
      .exactOptional(),
  }),
})

export const getSrchIndexSearchServiceLogsHandler = defineHandler({
  query: z.object({
    search_query: z.string(),
    mode: z.string(),
    worker_group: z.string().exactOptional(),
    hostname: z.string(),
    min_ts: z.iso.datetime({ offset: true }).exactOptional(),
    max_ts: z.iso.datetime({ offset: true }).exactOptional(),
  }),
  response: z.object({
    query_parse_errors: z
      .array(z.string())
      .meta({ description: "a list of the terms that couldn't be parsed (and thus ignored)" })
      .exactOptional(),
    hits: z
      .array(LogSearchHitSchema)
      .meta({ description: 'the log lines that matched the query, newest first' })
      .exactOptional(),
  }),
})

export const getSrchIndexSearchCountServiceLogsHandler = defineHandler({
  query: z.object({
    search_query: z.string(),
    min_ts: z.iso.datetime({ offset: true }).exactOptional(),
    max_ts: z.iso.datetime({ offset: true }).exactOptional(),
  }),
  response: z.object({
    query_parse_errors: z
      .array(z.string())
      .meta({ description: "a list of the terms that couldn't be parsed (and thus ignored)" })
      .exactOptional(),
    count_per_host: z
      .object({})
      .meta({ description: 'count of log lines that matched the query per hostname' })
      .exactOptional(),
  }),
})

export const getSrchIndexStorageDiskHandler = defineHandler({
  response: z.object({
    job_index_disk_size_bytes: z.int().nullable().exactOptional(),
    log_index_disk_size_bytes: z.int().nullable().exactOptional(),
  }),
})

export const deleteIndexerDeleteIdxNameHandler = defineHandler({
  param: z.object({ idx_name: z.enum(['JobIndex', 'ServiceLogIndex']) }),
})

export const getIndexerStorageHandler = defineHandler({
  response: z.object({
    job_index: z
      .object({
        disk_size_bytes: z.int().nullable().exactOptional(),
        s3_size_bytes: z.int().nullable().exactOptional(),
      })
      .exactOptional(),
    service_log_index: z
      .object({
        disk_size_bytes: z.int().nullable().exactOptional(),
        s3_size_bytes: z.int().nullable().exactOptional(),
      })
      .exactOptional(),
  }),
})

export const getIndexerStatusHandler = defineHandler({
  response: z.object({
    job_indexer: z
      .object({
        is_alive: z.boolean().exactOptional(),
        state: z.enum(['running', 'stale', 'never_started']).exactOptional(),
        last_locked_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        owner: z.string().nullable().exactOptional(),
        storage: z
          .object({
            disk_size_bytes: z.int().nullable().exactOptional(),
            s3_size_bytes: z.int().nullable().exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    log_indexer: z
      .object({
        is_alive: z.boolean().exactOptional(),
        state: z.enum(['running', 'stale', 'never_started']).exactOptional(),
        last_locked_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        owner: z.string().nullable().exactOptional(),
        storage: z
          .object({
            disk_size_bytes: z.int().nullable().exactOptional(),
            s3_size_bytes: z.int().nullable().exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const getMcpWWorkspaceListToolsHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  response: z.array(EndpointToolSchema),
})

export const getMcpGatewayOauthServerClientClientIdHandler = defineHandler({
  param: z.object({ client_id: z.string() }),
  response: z.object({
    client_id: z.string(),
    client_name: z
      .string()
      .meta({ description: 'The name the client chose when it registered, unverified.' }),
    redirect_uris: z.array(z.string()),
    created_at: z.iso.datetime({ offset: true }),
  }),
})

export const postMcpOauthDiscoverHandler = defineHandler({
  json: z.object({
    mcp_server_url: z
      .string()
      .meta({ description: 'URL of the MCP server to discover OAuth metadata from' }),
  }),
  response: z.object({
    scopes_supported: z.array(z.string()).exactOptional(),
    authorization_endpoint: z.string().exactOptional(),
    token_endpoint: z.string().exactOptional(),
    registration_endpoint: z.string().exactOptional(),
    supports_dynamic_registration: z.boolean().exactOptional(),
  }),
})

export const getMcpOauthStartHandler = defineHandler({
  query: z.object({ mcp_server_url: z.string(), scopes: z.string().exactOptional() }),
})

export const getMcpOauthCallbackHandler = defineHandler({
  query: z.object({ code: z.string(), state: z.string() }),
})
