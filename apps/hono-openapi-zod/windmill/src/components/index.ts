import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const AssetKindSchema = z
  .enum(['s3object', 'resource', 'ducklake', 'datatable', 'volume', 'dbt'])
  .meta({ ref: 'AssetKind' })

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
  .meta({ ref: 'DbtAssetProvenance' })

export type DbtAssetProvenance = z.infer<typeof DbtAssetProvenanceSchema>

export const AssetUsageKindSchema = z
  .enum(['script', 'flow', 'job'])
  .meta({ ref: 'AssetUsageKind' })

export type AssetUsageKind = z.infer<typeof AssetUsageKindSchema>

export const AssetUsageAccessTypeSchema = z
  .enum(['r', 'w', 'rw'])
  .nullable()
  .meta({ ref: 'AssetUsageAccessType' })

export type AssetUsageAccessType = z.infer<typeof AssetUsageAccessTypeSchema>

export const AssetGraphSchema = z
  .object({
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
  .meta({ ref: 'AssetGraph' })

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
  .meta({ ref: 'DbtColumnLineage' })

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
  .meta({ ref: 'UserDraftOverlay' })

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
  .meta({ ref: 'UserDraftItemKind' })

export type UserDraftItemKind = z.infer<typeof UserDraftItemKindSchema>

export const DraftItemRefSchema = z
  .object({ kind: UserDraftItemKindSchema, path: z.string() })
  .meta({ ref: 'DraftItemRef' })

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
  .meta({ ref: 'StaticTransform' })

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
  .meta({ ref: 'JavascriptTransform' })

export type JavascriptTransform = z.infer<typeof JavascriptTransformSchema>

export const AiTransformSchema = z
  .object({ type: z.literal('ai') })
  .meta({
    description:
      'Value resolved by the AI runtime for this input. The AI engine decides how to satisfy the parameter.',
  })
  .meta({ ref: 'AiTransform' })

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
  .meta({ ref: 'InputTransform' })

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
  .meta({ ref: 'RawScript' })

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
  .meta({ ref: 'PathScript' })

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
  .meta({ ref: 'PathFlow' })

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
  .meta({ ref: 'Identity' })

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
  .meta({ ref: 'ProviderConfig' })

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
  .meta({ ref: 'ProviderTransform' })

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
  .meta({ ref: 'MemoryConfig' })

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
  .meta({ ref: 'AiDecision' })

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
  .meta({ ref: 'StopAfterIf' })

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
  .meta({ ref: 'Retry' })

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
  .meta({ ref: 'FlowModule' })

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
  .meta({ ref: 'FlowModuleValue' })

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
  .meta({ ref: 'ForloopFlow' })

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
  .meta({ ref: 'WhileloopFlow' })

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
  .meta({ ref: 'BranchOne' })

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
  .meta({ ref: 'BranchAll' })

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
  .meta({ ref: 'AiAgent' })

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
  .meta({ ref: 'FlowNote' })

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
  .meta({ ref: 'FlowValue' })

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
  .meta({ ref: 'OpenFlow' })

export type OpenFlow = z.infer<typeof OpenFlowSchema>

export const FlowStatusModuleSchema = z
  .object({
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
  .meta({ ref: 'FlowStatusModule' })

export type FlowStatusModule = z.infer<typeof FlowStatusModuleSchema>

export const FlowStatusSchema = z
  .object({
    step: z.int(),
    modules: z.array(FlowStatusModuleSchema),
    user_states: z.any().exactOptional(),
    preprocessor_module: FlowStatusModuleSchema.exactOptional(),
    failure_module: z.intersection(
      FlowStatusModuleSchema,
      z.object({ parent_module: z.string().exactOptional() }),
    ),
    retry: z
      .object({
        fail_count: z.int().exactOptional(),
        failed_jobs: z.array(z.uuid()).exactOptional(),
      })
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
  .meta({ ref: 'FlowStatus' })

export type FlowStatus = z.infer<typeof FlowStatusSchema>

export const CiTestResultSchema = z
  .object({
    test_script_path: z.string(),
    job_id: z.uuid().nullable().exactOptional(),
    status: z.string().nullable().exactOptional(),
    started_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  })
  .meta({ ref: 'CiTestResult' })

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
  .meta({ ref: 'HealthStatusResponse' })

export type HealthStatusResponse = z.infer<typeof HealthStatusResponseSchema>

export const PoolStatsSchema = z
  .object({
    size: z.int().meta({ description: 'Current number of connections in the pool' }),
    idle: z.int().meta({ description: 'Number of idle connections' }),
    max_connections: z.int().meta({ description: 'Maximum number of connections allowed' }),
  })
  .meta({ description: 'Database connection pool statistics' })
  .meta({ ref: 'PoolStats' })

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
  .meta({ ref: 'DatabaseHealth' })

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
  .meta({ ref: 'WorkersHealth' })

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
  .meta({ ref: 'QueueHealth' })

export type QueueHealth = z.infer<typeof QueueHealthSchema>

export const ReadinessHealthSchema = z
  .object({
    healthy: z.boolean().meta({ description: 'Whether the server is ready to accept requests' }),
  })
  .meta({ description: 'Server readiness status' })
  .meta({ ref: 'ReadinessHealth' })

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
  .meta({ ref: 'HealthChecks' })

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
  .meta({ ref: 'DetailedHealthResponse' })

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
  .meta({ ref: 'AutoInviteConfig' })

export type AutoInviteConfig = z.infer<typeof AutoInviteConfigSchema>

export const ScriptArgsSchema = z
  .any()
  .meta({ description: 'The arguments to pass to the script or flow' })
  .meta({ ref: 'ScriptArgs' })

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
  .meta({ ref: 'ErrorHandlerConfig' })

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
  .meta({ ref: 'SuccessHandlerConfig' })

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
  .meta({ ref: 'EditErrorHandlerNew' })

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
  .meta({ ref: 'EditErrorHandlerLegacy' })

export type EditErrorHandlerLegacy = z.infer<typeof EditErrorHandlerLegacySchema>

export const EditErrorHandlerSchema = z
  .xor([EditErrorHandlerNewSchema, EditErrorHandlerLegacySchema])
  .meta({
    description:
      'Request body for editing the workspace error handler. Accepts both new grouped format and legacy flat format for backward compatibility.',
  })
  .meta({ ref: 'EditErrorHandler' })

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
  .meta({ ref: 'EditVariableExpirationHandler' })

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
  .meta({ ref: 'VariableExpirationHandlerConfig' })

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
  .meta({ ref: 'EditSuccessHandlerNew' })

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
  .meta({ ref: 'EditSuccessHandlerLegacy' })

export type EditSuccessHandlerLegacy = z.infer<typeof EditSuccessHandlerLegacySchema>

export const EditSuccessHandlerSchema = z
  .xor([EditSuccessHandlerNewSchema, EditSuccessHandlerLegacySchema])
  .meta({
    description:
      'Request body for editing the workspace success handler. Accepts both new grouped format and legacy flat format for backward compatibility.',
  })
  .meta({ ref: 'EditSuccessHandler' })

export type EditSuccessHandler = z.infer<typeof EditSuccessHandlerSchema>

export const VaultSettingsSchema = z
  .object({
    address: z
      .string()
      .meta({
        description: 'HashiCorp Vault server address (e.g., https://vault.company.com:8200)',
      }),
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
  .meta({ ref: 'VaultSettings' })

export type VaultSettings = z.infer<typeof VaultSettingsSchema>

export const AzureKeyVaultSettingsSchema = z
  .object({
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
  .meta({ ref: 'AzureKeyVaultSettings' })

export type AzureKeyVaultSettings = z.infer<typeof AzureKeyVaultSettingsSchema>

export const AwsSecretsManagerSettingsSchema = z
  .object({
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
  .meta({ ref: 'AwsSecretsManagerSettings' })

export type AwsSecretsManagerSettings = z.infer<typeof AwsSecretsManagerSettingsSchema>

export const HttpStoreAuthSchema = z
  .object({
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
    key_path: z
      .string()
      .meta({ description: 'ClientCertificate, PEM private key' })
      .exactOptional(),
    reload_interval_secs: z
      .int()
      .meta({ description: 'BearerTokenFile (default 60) and ClientCertificate (default 300)' })
      .exactOptional(),
  })
  .meta({ ref: 'HttpStoreAuth' })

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
  .meta({ ref: 'HttpStoreSettings' })

export type HttpStoreSettings = z.infer<typeof HttpStoreSettingsSchema>

export const SecretMigrationFailureSchema = z
  .object({
    workspace_id: z.string().meta({ description: 'Workspace ID where the secret is located' }),
    path: z.string().meta({ description: 'Path of the secret that failed to migrate' }),
    error: z.string().meta({ description: 'Error message' }),
  })
  .meta({ ref: 'SecretMigrationFailure' })

export type SecretMigrationFailure = z.infer<typeof SecretMigrationFailureSchema>

export const SecretMigrationReportSchema = z
  .object({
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
  .meta({ ref: 'SecretMigrationReport' })

export type SecretMigrationReport = z.infer<typeof SecretMigrationReportSchema>

export const JwksResponseSchema = z
  .object({
    keys: z.array(z.any()).meta({ description: 'Array of JSON Web Keys for JWT verification' }),
  })
  .meta({ ref: 'JwksResponse' })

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
  .meta({ ref: 'AgentDraft' })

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
  .meta({ ref: 'EvalSubject' })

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
  .meta({ ref: 'Scorer' })

export type Scorer = z.infer<typeof ScorerSchema>

export const EvalDatasetSchema = z
  .object({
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
  .meta({ ref: 'EvalDataset' })

export type EvalDataset = z.infer<typeof EvalDatasetSchema>

export const EvalCaseInputSchema = z
  .object({
    user_message: z.string().exactOptional(),
    user_attachments: z.array(z.object({})).exactOptional(),
  })
  .meta({ description: 'The inputs a standalone run feeds the agent.' })
  .meta({ ref: 'EvalCaseInput' })

export type EvalCaseInput = z.infer<typeof EvalCaseInputSchema>

export const NewEvalCaseSchema = z
  .object({
    input: EvalCaseInputSchema.exactOptional(),
    expected: z
      .any()
      .meta({ description: 'Reference output a scorer compares a rerun against.' })
      .exactOptional(),
  })
  .meta({ ref: 'NewEvalCase' })

export type NewEvalCase = z.infer<typeof NewEvalCaseSchema>

export const SaveEvalCaseSchema = z
  .intersection(
    z.object({
      id: z
        .uuid()
        .meta({ description: 'Absent for a case the dataset does not hold yet.' })
        .exactOptional(),
    }),
    NewEvalCaseSchema,
  )
  .meta({ ref: 'SaveEvalCase' })

export type SaveEvalCase = z.infer<typeof SaveEvalCaseSchema>

export const EvalCaseSchema = z
  .intersection(
    z.object({
      id: z.uuid(),
      created_at: z.iso.datetime({ offset: true }),
      created_by: z.string(),
    }),
    NewEvalCaseSchema,
  )
  .meta({ ref: 'EvalCase' })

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
  .meta({ ref: 'ExperimentScore' })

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
  .meta({ ref: 'EvalExperiment' })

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
  .meta({ ref: 'CellScore' })

export type CellScore = z.infer<typeof CellScoreSchema>

export const ExperimentRowSchema = z
  .object({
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
  .meta({ ref: 'ExperimentRow' })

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
  .meta({ ref: 'ScorerMean' })

export type ScorerMean = z.infer<typeof ScorerMeanSchema>

export const SlackAgentChannelSchema = z
  .object({
    channel_id: z.string(),
    channel_name: z.string(),
    agent_path: z.string(),
    is_default: z
      .boolean()
      .meta({
        description: 'whether the agent answers bot mentions in the channel that name no agent',
      }),
  })
  .meta({ ref: 'SlackAgentChannel' })

export type SlackAgentChannel = z.infer<typeof SlackAgentChannelSchema>

export const FlowConversationSchema = z
  .object({
    id: z.uuid().meta({ description: 'Unique identifier for the conversation' }),
    workspace_id: z
      .string()
      .meta({ description: 'The workspace ID where the conversation belongs' }),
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
      .meta({
        description: "Started from the flow editor's test panel rather than a deployed run",
      }),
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
  .meta({ ref: 'FlowConversation' })

export type FlowConversation = z.infer<typeof FlowConversationSchema>

export const FlowConversationMessageSchema = z
  .object({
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
  .meta({ ref: 'FlowConversationMessage' })

export type FlowConversationMessage = z.infer<typeof FlowConversationMessageSchema>

export const EndpointToolSchema = z
  .object({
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
  .meta({ ref: 'EndpointTool' })

export type EndpointTool = z.infer<typeof EndpointToolSchema>

export const AIProviderSchema = z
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
    'aws_bedrock',
    'customai',
    'typesafe',
    'cloudflare',
  ])
  .meta({ ref: 'AIProvider' })

export type AIProvider = z.infer<typeof AIProviderSchema>

export const GitSyncObjectTypeSchema = z
  .enum([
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
  .meta({ ref: 'GitSyncObjectType' })

export type GitSyncObjectType = z.infer<typeof GitSyncObjectTypeSchema>

export const AIProviderModelSchema = z
  .object({ model: z.string(), provider: AIProviderSchema })
  .meta({ ref: 'AIProviderModel' })

export type AIProviderModel = z.infer<typeof AIProviderModelSchema>

export const AIProviderConfigSchema = z
  .object({
    resource_path: z.string(),
    models: z.array(z.string()),
    web_search_enabled: z.boolean().exactOptional(),
  })
  .meta({ ref: 'AIProviderConfig' })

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
  .meta({ ref: 'FreeTierInfo' })

export type FreeTierInfo = z.infer<typeof FreeTierInfoSchema>

export const ModelPriceOverrideSchema = z
  .object({
    input: z.number().min(0).max(1000),
    output: z.number().min(0).max(1000),
    cache_read: z.number().min(0).max(1000).exactOptional(),
    cache_write: z.number().min(0).max(1000).exactOptional(),
  })
  .meta({ description: 'negotiated rates in USD per million tokens, keyed `provider:model`' })
  .meta({ ref: 'ModelPriceOverride' })

export type ModelPriceOverride = z.infer<typeof ModelPriceOverrideSchema>

export const AIWebSearchConfigSchema = z
  .object({ provider: z.enum(['exa', 'tavily', 'linkup', 'deepseek']), resource_path: z.string() })
  .meta({
    description:
      "The search API the AI chat searches the web and reads pages through when the model's provider has no built-in web search. Read from the workspace's own settings like `copilot_disabled`.",
  })
  .meta({ ref: 'AIWebSearchConfig' })

export type AIWebSearchConfig = z.infer<typeof AIWebSearchConfigSchema>

export const AIConfigSchema = z
  .object({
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
  .meta({ ref: 'AIConfig' })

export type AIConfig = z.infer<typeof AIConfigSchema>

export const AISessionBackupListingSchema = z
  .object({
    id: z.string(),
    updated_at: z.iso.datetime({ offset: true }),
    epoch: z
      .int()
      .meta({
        description:
          "the session's move count when this copy was pushed; of a session two workspaces list, the copy with the higher one is the later",
      }),
  })
  .meta({ ref: 'AISessionBackupListing' })

export type AISessionBackupListing = z.infer<typeof AISessionBackupListingSchema>

export const AISessionBackupImageSchema = z
  .object({ chat_id: z.string(), id: z.string(), data_url: z.string() })
  .meta({ ref: 'AISessionBackupImage' })

export type AISessionBackupImage = z.infer<typeof AISessionBackupImageSchema>

export const AISessionBackupChatSchema = z
  .object({ id: z.string(), record: z.any() })
  .meta({ ref: 'AISessionBackupChat' })

export type AISessionBackupChat = z.infer<typeof AISessionBackupChatSchema>

export const AISessionBackupCursorSchema = z
  .object({ id: z.string(), images: z.boolean(), after: z.string() })
  .meta({
    description:
      'where a pull of a session that did not fit one answer whole picks up; the rest of the session follows a pull naming that session alone with this as `resume`',
  })
  .meta({ ref: 'AISessionBackupCursor' })

export type AISessionBackupCursor = z.infer<typeof AISessionBackupCursorSchema>

export const AISessionBackupSchema = z
  .object({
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
  .meta({ ref: 'AISessionBackup' })

export type AISessionBackup = z.infer<typeof AISessionBackupSchema>

export const AISessionBackupPushSchema = z
  .object({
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
  .meta({ ref: 'AISessionBackupPush' })

export type AISessionBackupPush = z.infer<typeof AISessionBackupPushSchema>

export const AITokenUsageEventSchema = z
  .object({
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
  .meta({ ref: 'AITokenUsageEvent' })

export type AITokenUsageEvent = z.infer<typeof AITokenUsageEventSchema>

export const AITokenUsageBucketSchema = z
  .object({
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
  .meta({ ref: 'AITokenUsageBucket' })

export type AITokenUsageBucket = z.infer<typeof AITokenUsageBucketSchema>

export const SharedAiArtifactInfoSchema = z
  .object({
    id: z.uuid(),
    name: z.string(),
    kind: z.enum(['md', 'html']),
    version: z.int(),
    created_by: z.string(),
    shared_at: z.iso.datetime({ offset: true }),
    expires_at: z.iso.datetime({ offset: true }),
  })
  .meta({ ref: 'SharedAiArtifactInfo' })

export type SharedAiArtifactInfo = z.infer<typeof SharedAiArtifactInfoSchema>

export const SharedAiSessionInfoSchema = z
  .object({
    id: z.uuid(),
    name: z.string(),
    is_public: z.boolean(),
    message_count: z.int(),
    created_by: z.string(),
    shared_at: z.iso.datetime({ offset: true }),
  })
  .meta({ ref: 'SharedAiSessionInfo' })

export type SharedAiSessionInfo = z.infer<typeof SharedAiSessionInfoSchema>

export const InstanceAIProviderSummarySchema = z
  .object({ provider: AIProviderSchema, models: z.array(z.string()) })
  .meta({ ref: 'InstanceAIProviderSummary' })

export type InstanceAIProviderSummary = z.infer<typeof InstanceAIProviderSummarySchema>

export const InstanceAISummarySchema = z
  .object({
    providers: z.array(InstanceAIProviderSummarySchema),
    default_model: AIProviderModelSchema.exactOptional(),
    metadata_model: AIProviderModelSchema.exactOptional(),
    code_completion_model: AIProviderModelSchema.exactOptional(),
  })
  .meta({ ref: 'InstanceAISummary' })

export type InstanceAISummary = z.infer<typeof InstanceAISummarySchema>

export const AlertSchema = z
  .object({
    name: z.string(),
    tags_to_monitor: z.array(z.string()),
    jobs_num_threshold: z.int(),
    alert_cooldown_seconds: z.int(),
    alert_time_threshold_seconds: z.int(),
  })
  .meta({ ref: 'Alert' })

export type Alert = z.infer<typeof AlertSchema>

export const ConfigsSchema = z
  .object({ alerts: z.array(AlertSchema).exactOptional() })
  .nullable()
  .meta({ ref: 'Configs' })

export type Configs = z.infer<typeof ConfigsSchema>

export const ScriptLangSchema = z
  .enum([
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
  .meta({ ref: 'ScriptLang' })

export type ScriptLang = z.infer<typeof ScriptLangSchema>

export const WorkspaceDependenciesSchema = z
  .object({
    id: z.int(),
    archived: z.boolean(),
    name: z.string().exactOptional(),
    description: z.string().exactOptional(),
    content: z.string(),
    language: ScriptLangSchema,
    workspace_id: z.string(),
    created_at: z.iso.datetime({ offset: true }),
  })
  .meta({ ref: 'WorkspaceDependencies' })

export type WorkspaceDependencies = z.infer<typeof WorkspaceDependenciesSchema>

export const NewWorkspaceDependenciesSchema = z
  .object({
    workspace_id: z.string().meta({ description: 'must equal the workspace in the request path' }),
    language: ScriptLangSchema,
    name: z.string().exactOptional(),
    description: z.string().exactOptional(),
    content: z.string(),
  })
  .meta({ ref: 'NewWorkspaceDependencies' })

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
  .meta({ ref: 'RunnableItem' })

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
  .meta({ ref: 'ListableScript' })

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
  .meta({ ref: 'ScriptModule' })

export type ScriptModule = z.infer<typeof ScriptModuleSchema>

export const ScriptSchema = z
  .object({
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
  .meta({ ref: 'Script' })

export type Script = z.infer<typeof ScriptSchema>

export const NewScriptSchema = z
  .object({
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
  .meta({ ref: 'NewScript' })

export type NewScript = z.infer<typeof NewScriptSchema>

export const ScriptHistorySchema = z
  .object({
    script_hash: z.string(),
    deployment_msg: z.string().exactOptional(),
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    created_by: z.string().exactOptional(),
  })
  .meta({ ref: 'ScriptHistory' })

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
  .meta({ ref: 'Input' })

export type Input = z.infer<typeof InputSchema>

export const CreateInputSchema = z
  .looseObject({ name: z.string(), args: z.object({}) })
  .refine((val) => ['created_by'].every((key) => key in val))
  .meta({ ref: 'CreateInput' })

export type CreateInput = z.infer<typeof CreateInputSchema>

export const UpdateInputSchema = z
  .object({ id: z.string(), name: z.string(), is_public: z.boolean() })
  .meta({ ref: 'UpdateInput' })

export type UpdateInput = z.infer<typeof UpdateInputSchema>

export const RunnableTypeSchema = z
  .enum(['ScriptHash', 'ScriptPath', 'FlowPath'])
  .meta({ ref: 'RunnableType' })

export type RunnableType = z.infer<typeof RunnableTypeSchema>

export const WorkflowStatusSchema = z
  .object({
    scheduled_for: z.iso.datetime({ offset: true }).exactOptional(),
    started_at: z.iso.datetime({ offset: true }).exactOptional(),
    duration_ms: z.number().exactOptional(),
    name: z.string().exactOptional(),
  })
  .meta({ ref: 'WorkflowStatus' })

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
  .meta({ ref: 'JobTriggerKind' })

export type JobTriggerKind = z.infer<typeof JobTriggerKindSchema>

export const QueuedJobSchema = z
  .object({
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
  .meta({ ref: 'QueuedJob' })

export type QueuedJob = z.infer<typeof QueuedJobSchema>

export const CompletedJobSchema = z
  .object({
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
  .meta({ ref: 'CompletedJob' })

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
  .meta({ ref: 'ExportableCompletedJob' })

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
  .meta({ ref: 'ExportableQueuedJob' })

export type ExportableQueuedJob = z.infer<typeof ExportableQueuedJobSchema>

export const ObscuredJobSchema = z
  .object({
    typ: z.string().exactOptional(),
    started_at: z.iso.datetime({ offset: true }).exactOptional(),
    duration_ms: z.number().exactOptional(),
  })
  .meta({ ref: 'ObscuredJob' })

export type ObscuredJob = z.infer<typeof ObscuredJobSchema>

export const JobSchema = z
  .xor([
    z.intersection(
      CompletedJobSchema,
      z.object({ type: z.literal('CompletedJob').exactOptional() }),
    ),
    z.intersection(QueuedJobSchema, z.object({ type: z.literal('QueuedJob').exactOptional() })),
  ])
  .meta({ ref: 'Job' })

export type Job = z.infer<typeof JobSchema>

export const UserSourceSchema = z
  .object({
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
  .meta({ ref: 'UserSource' })

export type UserSource = z.infer<typeof UserSourceSchema>

export const UserSchema = z
  .object({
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
  .meta({ ref: 'User' })

export type User = z.infer<typeof UserSchema>

export const UserUsageSchema = z
  .object({ email: z.string().exactOptional(), executions: z.number().exactOptional() })
  .meta({ ref: 'UserUsage' })

export type UserUsage = z.infer<typeof UserUsageSchema>

export const LoginSchema = z
  .object({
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
  .meta({ ref: 'Login' })

export type Login = z.infer<typeof LoginSchema>

export const PasswordResetResponseSchema = z
  .object({ message: z.string() })
  .meta({ ref: 'PasswordResetResponse' })

export type PasswordResetResponse = z.infer<typeof PasswordResetResponseSchema>

export const EditWorkspaceUserSchema = z
  .object({
    is_admin: z.boolean().exactOptional(),
    operator: z
      .boolean()
      .meta({
        description:
          'Legacy role selector, true for the `operator` role and false for `developer`.',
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
  .meta({ ref: 'EditWorkspaceUser' })

export type EditWorkspaceUser = z.infer<typeof EditWorkspaceUserSchema>

export const OffboardAffectedPathsSchema = z
  .object({
    scripts: z.array(z.string()).exactOptional(),
    flows: z.array(z.string()).exactOptional(),
    apps: z.array(z.string()).exactOptional(),
    resources: z.array(z.string()).exactOptional(),
    variables: z.array(z.string()).exactOptional(),
    schedules: z.array(z.string()).exactOptional(),
    triggers: z.record(z.string(), z.array(z.string())).exactOptional(),
  })
  .meta({ ref: 'OffboardAffectedPaths' })

export type OffboardAffectedPaths = z.infer<typeof OffboardAffectedPathsSchema>

export const OffboardTokenInfoSchema = z
  .object({
    label: z.string(),
    scopes: z.array(z.string()),
    expiration: z.string().exactOptional(),
  })
  .meta({ ref: 'OffboardTokenInfo' })

export type OffboardTokenInfo = z.infer<typeof OffboardTokenInfoSchema>

export const OffboardPreviewSchema = z
  .object({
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
  .meta({ ref: 'OffboardPreview' })

export type OffboardPreview = z.infer<typeof OffboardPreviewSchema>

export const OffboardRequestSchema = z
  .object({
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
  .meta({ ref: 'OffboardRequest' })

export type OffboardRequest = z.infer<typeof OffboardRequestSchema>

export const OffboardPathConflictSchema = z
  .object({
    workspace_id: z.string(),
    kind: z
      .string()
      .meta({
        description:
          'Item kind, as its table name (script, flow, app, resource, variable, schedule, eval_dataset, http_trigger, ...)',
      }),
    source_path: z
      .string()
      .meta({ description: "The offboarded user's item, under u/{username}/" }),
    target_path: z.string().meta({ description: 'The existing item at the reassignment target' }),
  })
  .meta({ ref: 'OffboardPathConflict' })

export type OffboardPathConflict = z.infer<typeof OffboardPathConflictSchema>

export const OffboardSummarySchema = z
  .object({
    scripts_reassigned: z.int(),
    flows_reassigned: z.int(),
    apps_reassigned: z.int(),
    resources_reassigned: z.int(),
    variables_reassigned: z.int(),
    schedules_reassigned: z.int(),
    triggers_reassigned: z.int(),
    drafts_deleted: z.int(),
  })
  .meta({ ref: 'OffboardSummary' })

export type OffboardSummary = z.infer<typeof OffboardSummarySchema>

export const OffboardResponseSchema = z
  .object({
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
  .meta({ ref: 'OffboardResponse' })

export type OffboardResponse = z.infer<typeof OffboardResponseSchema>

export const WorkspaceOffboardPreviewSchema = z
  .object({ workspace_id: z.string(), username: z.string(), preview: OffboardPreviewSchema })
  .meta({ ref: 'WorkspaceOffboardPreview' })

export type WorkspaceOffboardPreview = z.infer<typeof WorkspaceOffboardPreviewSchema>

export const GlobalOffboardPreviewSchema = z
  .object({ workspaces: z.array(WorkspaceOffboardPreviewSchema) })
  .meta({ ref: 'GlobalOffboardPreview' })

export type GlobalOffboardPreview = z.infer<typeof GlobalOffboardPreviewSchema>

export const WorkspaceReassignmentSchema = z
  .object({
    reassign_to: z.string().meta({ description: "Target: 'u/{username}' or 'f/{folder}'" }),
    new_on_behalf_of_user: z
      .string()
      .meta({
        description: 'Required when reassign_to is a folder. Username to use as permissioned_as.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'WorkspaceReassignment' })

export type WorkspaceReassignment = z.infer<typeof WorkspaceReassignmentSchema>

export const GlobalOffboardRequestSchema = z
  .object({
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
  .meta({ ref: 'GlobalOffboardRequest' })

export type GlobalOffboardRequest = z.infer<typeof GlobalOffboardRequestSchema>

export const TokenRiskSchema = z
  .enum(['superadmin', 'admin', 'all_workspaces', 'never_expires', 'unused'])
  .meta({
    description:
      'superadmin / admin: minted with those rights (and the owner still an admin where the token reaches), not narrowed by scopes or read-only mode. all_workspaces: not bound to a workspace. never_expires: no expiration. unused: not used in over 90 days.\n',
  })
  .meta({ ref: 'TokenRisk' })

export type TokenRisk = z.infer<typeof TokenRiskSchema>

export const TruncatedTokenSchema = z
  .object({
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
  .meta({ ref: 'TruncatedToken' })

export type TruncatedToken = z.infer<typeof TruncatedTokenSchema>

export const TokenRiskCountsSchema = z
  .object({
    superadmin: z.int(),
    admin: z.int(),
    all_workspaces: z.int(),
    never_expires: z.int(),
    unused: z.int(),
  })
  .meta({ ref: 'TokenRiskCounts' })

export type TokenRiskCounts = z.infer<typeof TokenRiskCountsSchema>

export const TokenForReviewSchema = z
  .object({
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
  .meta({ ref: 'TokenForReview' })

export type TokenForReview = z.infer<typeof TokenForReviewSchema>

export const ExternalJwtTokenSchema = z
  .object({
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
  .meta({ ref: 'ExternalJwtToken' })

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
  .meta({ ref: 'GuestUsage' })

export type GuestUsage = z.infer<typeof GuestUsageSchema>

export const GuestActivitySchema = z
  .object({
    email: z.string(),
    workspaces: z.array(z.string()),
    first_seen: z.iso.date(),
    last_seen: z.iso.date(),
  })
  .meta({ ref: 'GuestActivity' })

export type GuestActivity = z.infer<typeof GuestActivitySchema>

export const GuestListSchema = z
  .object({ usage: GuestUsageSchema, guests: z.array(GuestActivitySchema) })
  .meta({ ref: 'GuestList' })

export type GuestList = z.infer<typeof GuestListSchema>

export const NewTokenSchema = z
  .object({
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
  .meta({ ref: 'NewToken' })

export type NewToken = z.infer<typeof NewTokenSchema>

export const NewTokenImpersonateSchema = z
  .object({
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
      .meta({
        description: "Carry the impersonated account's superadmin rights. Defaults to false.",
      })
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
  .meta({ ref: 'NewTokenImpersonate' })

export type NewTokenImpersonate = z.infer<typeof NewTokenImpersonateSchema>

export const ListableVariableSchema = z
  .object({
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
  .meta({ ref: 'ListableVariable' })

export type ListableVariable = z.infer<typeof ListableVariableSchema>

export const ContextualVariableSchema = z
  .object({ name: z.string(), value: z.string(), description: z.string(), is_custom: z.boolean() })
  .meta({ ref: 'ContextualVariable' })

export type ContextualVariable = z.infer<typeof ContextualVariableSchema>

export const CreateVariableSchema = z
  .object({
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
  .meta({ ref: 'CreateVariable' })

export type CreateVariable = z.infer<typeof CreateVariableSchema>

export const EditVariableSchema = z
  .object({
    path: z.string().meta({ description: 'The path to the variable' }).exactOptional(),
    value: z
      .string()
      .meta({
        description:
          'The new value of the variable. Accepts an `$external:vault://<path>[#<key>]` reference for a secret, as in CreateVariable.',
      })
      .exactOptional(),
    is_secret: z
      .boolean()
      .meta({ description: 'Whether the variable is a secret' })
      .exactOptional(),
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
  .meta({ ref: 'EditVariable' })

export type EditVariable = z.infer<typeof EditVariableSchema>

export const ClientIpTrustViewSchema = z
  .object({
    networks: z.array(z.string()),
    hosts: z.array(z.object({ name: z.string(), addresses: z.array(z.string()) })),
    cloudflare: z.boolean(),
  })
  .meta({ ref: 'ClientIpTrustView' })

export type ClientIpTrustView = z.infer<typeof ClientIpTrustViewSchema>

export const ClientIpDiagnosticsSchema = z
  .object({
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
        description:
          'absent when it is the enforced view, which it differs from only by Cloudflare',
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
  .meta({ ref: 'ClientIpDiagnostics' })

export type ClientIpDiagnostics = z.infer<typeof ClientIpDiagnosticsSchema>

export const AuditLogSchema = z
  .object({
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
    user_agent: z
      .string()
      .meta({ description: 'User-Agent header of the request.' })
      .exactOptional(),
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
  .meta({ ref: 'AuditLog' })

export type AuditLog = z.infer<typeof AuditLogSchema>

export const TrashItemSchema = z
  .object({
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
  .meta({ ref: 'TrashItem' })

export type TrashItem = z.infer<typeof TrashItemSchema>

export const TrashItemWithDataSchema = z
  .intersection(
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
  .meta({ ref: 'TrashItemWithData' })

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
  .meta({ ref: 'MainArgSignature' })

export type MainArgSignature = z.infer<typeof MainArgSignatureSchema>

export const RecentRunStatusSchema = z
  .enum(['success', 'failure', 'resolved', 'canceled', 'running', 'suspended'])
  .meta({
    description:
      'a failure someone or something marked as handled is `resolved`, not `failure`; a run waiting for an approval is `suspended`, not `running`\n',
  })
  .meta({ ref: 'RecentRunStatus' })

export type RecentRunStatus = z.infer<typeof RecentRunStatusSchema>

export const RecentRunHiddenItemSchema = z
  .object({
    kind: z.enum(['script', 'flow', 'agent']),
    path: z.string(),
    summary: z.string().exactOptional(),
  })
  .meta({ ref: 'RecentRunHiddenItem' })

export type RecentRunHiddenItem = z.infer<typeof RecentRunHiddenItemSchema>

export const RecentRunItemRefsSchema = z
  .object({
    items: z.array(z.object({ kind: z.enum(['script', 'flow', 'agent']), path: z.string() })),
  })
  .meta({ ref: 'RecentRunItemRefs' })

export type RecentRunItemRefs = z.infer<typeof RecentRunItemRefsSchema>

export const PreviewSchema = z
  .object({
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
  .meta({ ref: 'Preview' })

export type Preview = z.infer<typeof PreviewSchema>

export const PreviewInlineSchema = z
  .object({
    content: z.string().meta({ description: 'The code to run' }),
    args: ScriptArgsSchema,
    language: ScriptLangSchema,
  })
  .meta({ ref: 'PreviewInline' })

export type PreviewInline = z.infer<typeof PreviewInlineSchema>

export const InlineScriptArgsSchema = z
  .object({ args: ScriptArgsSchema.exactOptional() })
  .meta({ ref: 'InlineScriptArgs' })

export type InlineScriptArgs = z.infer<typeof InlineScriptArgsSchema>

export const WorkflowTaskSchema = z.object({ args: ScriptArgsSchema }).meta({ ref: 'WorkflowTask' })

export type WorkflowTask = z.infer<typeof WorkflowTaskSchema>

export const WorkflowStatusRecordSchema = z
  .record(z.string(), WorkflowStatusSchema)
  .meta({ ref: 'WorkflowStatusRecord' })

export type WorkflowStatusRecord = z.infer<typeof WorkflowStatusRecordSchema>

export const CreateResourceSchema = z
  .object({
    path: z.string().meta({ description: 'The path to the resource' }),
    value: z.any(),
    description: z
      .string()
      .meta({ description: 'The description of the resource' })
      .exactOptional(),
    resource_type: z
      .string()
      .meta({ description: 'The resource_type associated with the resource' }),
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
  .meta({ ref: 'CreateResource' })

export type CreateResource = z.infer<typeof CreateResourceSchema>

export const EditResourceSchema = z
  .object({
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
  .meta({ ref: 'EditResource' })

export type EditResource = z.infer<typeof EditResourceSchema>

export const ResourceSchema = z
  .object({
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
  .meta({ ref: 'Resource' })

export type Resource = z.infer<typeof ResourceSchema>

export const ResourceVersionSchema = z
  .object({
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
  .meta({ ref: 'ResourceVersion' })

export type ResourceVersion = z.infer<typeof ResourceVersionSchema>

export const ListableResourceSchema = z
  .object({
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
      .meta({
        description: "The linked account was connected through the workspace's own OAuth app",
      })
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
  .meta({ ref: 'ListableResource' })

export type ListableResource = z.infer<typeof ListableResourceSchema>

export const ResourceTypeSchema = z
  .object({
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
  .meta({ ref: 'ResourceType' })

export type ResourceType = z.infer<typeof ResourceTypeSchema>

export const EditResourceTypeSchema = z
  .object({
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
  .meta({ ref: 'EditResourceType' })

export type EditResourceType = z.infer<typeof EditResourceTypeSchema>

export const TriggerHistoryEntrySchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    trigger_kind: z
      .string()
      .meta({ description: "'schedule' or a trigger type (http, kafka, ...)" }),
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
        description:
          '{field: {old, new}} for the fields that actually changed. Unset for a delete.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'TriggerHistoryEntry' })

export type TriggerHistoryEntry = z.infer<typeof TriggerHistoryEntrySchema>

export const ScheduleSchema = z
  .object({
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
      .meta({
        description: 'True if script_path points to a flow, false if it points to a script',
      }),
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
  .meta({ ref: 'Schedule' })

export type Schedule = z.infer<typeof ScheduleSchema>

export const ScheduleWJobsSchema = z
  .intersection(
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
  .meta({ ref: 'ScheduleWJobs' })

export type ScheduleWJobs = z.infer<typeof ScheduleWJobsSchema>

export const ErrorHandlerSchema = z
  .enum(['custom', 'slack', 'teams', 'email', 'instance_alerts'])
  .meta({ ref: 'ErrorHandler' })

export type ErrorHandler = z.infer<typeof ErrorHandlerSchema>

export const NewScheduleSchema = z
  .object({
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
      .meta({
        description: 'True if script_path points to a flow, false if it points to a script',
      }),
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
  .meta({ ref: 'NewSchedule' })

export type NewSchedule = z.infer<typeof NewScheduleSchema>

export const EditScheduleSchema = z
  .object({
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
  .meta({ ref: 'EditSchedule' })

export type EditSchedule = z.infer<typeof EditScheduleSchema>

export const TriggerModeSchema = z
  .enum(['enabled', 'disabled', 'suspended'])
  .meta({ description: 'job trigger mode' })
  .meta({ ref: 'TriggerMode' })

export type TriggerMode = z.infer<typeof TriggerModeSchema>

export const TriggerExtraPropertySchema = z
  .object({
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
      .meta({
        description: 'True if script_path points to a flow, false if it points to a script',
      }),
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
  .meta({ ref: 'TriggerExtraProperty' })

export type TriggerExtraProperty = z.infer<typeof TriggerExtraPropertySchema>

export const AuthenticationMethodSchema = z
  .enum(['none', 'windmill', 'api_key', 'basic_http', 'custom_script', 'signature'])
  .meta({ ref: 'AuthenticationMethod' })

export type AuthenticationMethod = z.infer<typeof AuthenticationMethodSchema>

export const RunnableKindSchema = z.enum(['script', 'flow']).meta({ ref: 'RunnableKind' })

export type RunnableKind = z.infer<typeof RunnableKindSchema>

export const OpenapiSpecFormatSchema = z.enum(['yaml', 'json']).meta({ ref: 'OpenapiSpecFormat' })

export type OpenapiSpecFormat = z.infer<typeof OpenapiSpecFormatSchema>

export const OpenapiHttpRouteFiltersSchema = z
  .object({ folder_regex: z.string(), path_regex: z.string(), route_path_regex: z.string() })
  .meta({ ref: 'OpenapiHttpRouteFilters' })

export type OpenapiHttpRouteFilters = z.infer<typeof OpenapiHttpRouteFiltersSchema>

export const WebhookFiltersSchema = z
  .object({
    user_or_folder_regex: z.enum(['*', 'u', 'f']),
    user_or_folder_regex_value: z.string(),
    path: z.string(),
    runnable_kind: RunnableKindSchema,
  })
  .meta({ ref: 'WebhookFilters' })

export type WebhookFilters = z.infer<typeof WebhookFiltersSchema>

export const OpenapiV3InfoSchema = z
  .object({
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
  .meta({ ref: 'OpenapiV3Info' })

export type OpenapiV3Info = z.infer<typeof OpenapiV3InfoSchema>

export const GenerateOpenapiSpecSchema = z
  .object({
    info: OpenapiV3InfoSchema.exactOptional(),
    url: z.string().exactOptional(),
    openapi_spec_format: OpenapiSpecFormatSchema.exactOptional(),
    http_route_filters: z.array(OpenapiHttpRouteFiltersSchema).exactOptional(),
    webhook_filters: z.array(WebhookFiltersSchema).exactOptional(),
  })
  .meta({ ref: 'GenerateOpenapiSpec' })

export type GenerateOpenapiSpec = z.infer<typeof GenerateOpenapiSpecSchema>

export const HttpMethodSchema = z
  .enum(['get', 'post', 'put', 'delete', 'patch'])
  .meta({ ref: 'HttpMethod' })

export type HttpMethod = z.infer<typeof HttpMethodSchema>

export const HttpRequestTypeSchema = z
  .enum(['sync', 'async', 'sync_sse'])
  .meta({ ref: 'HttpRequestType' })

export type HttpRequestType = z.infer<typeof HttpRequestTypeSchema>

export const HttpTriggerSchema = TriggerExtraPropertySchema

export type HttpTrigger = z.infer<typeof HttpTriggerSchema>

export const NewHttpTriggerSchema = z
  .object({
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
      .meta({
        description: 'True if script_path points to a flow, false if it points to a script',
      }),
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
  .meta({ ref: 'NewHttpTrigger' })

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
  .meta({ ref: 'EditHttpTrigger' })

export type EditHttpTrigger = z.infer<typeof EditHttpTriggerSchema>

export const TriggersCountSchema = z
  .object({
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
  .meta({ ref: 'TriggersCount' })

export type TriggersCount = z.infer<typeof TriggersCountSchema>

export const WebsocketHeartbeatSchema = z
  .object({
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
  .meta({ ref: 'WebsocketHeartbeat' })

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
  .meta({ ref: 'TriggerFilter' })

export type TriggerFilter = z.infer<typeof TriggerFilterSchema>

export const WebsocketTriggerInitialMessageSchema = z
  .union([
    z.object({ raw_message: z.string() }),
    z.object({
      runnable_result: z.object({ path: z.string(), args: ScriptArgsSchema, is_flow: z.boolean() }),
    }),
  ])
  .meta({ ref: 'WebsocketTriggerInitialMessage' })

export type WebsocketTriggerInitialMessage = z.infer<typeof WebsocketTriggerInitialMessageSchema>

export const WebsocketTriggerSchema = TriggerExtraPropertySchema

export type WebsocketTrigger = z.infer<typeof WebsocketTriggerSchema>

export const NewWebsocketTriggerSchema = z
  .object({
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
  .meta({ ref: 'NewWebsocketTrigger' })

export type NewWebsocketTrigger = z.infer<typeof NewWebsocketTriggerSchema>

export const EditWebsocketTriggerSchema = z
  .object({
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
      .meta({
        description: 'True if script_path points to a flow, false if it points to a script',
      }),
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
  .meta({ ref: 'EditWebsocketTrigger' })

export type EditWebsocketTrigger = z.infer<typeof EditWebsocketTriggerSchema>

export const MqttQoSSchema = z.enum(['qos0', 'qos1', 'qos2']).meta({ ref: 'MqttQoS' })

export type MqttQoS = z.infer<typeof MqttQoSSchema>

export const MqttV3ConfigSchema = z
  .object({ clean_session: z.boolean().exactOptional() })
  .meta({ ref: 'MqttV3Config' })

export type MqttV3Config = z.infer<typeof MqttV3ConfigSchema>

export const MqttV5ConfigSchema = z
  .object({
    clean_start: z.boolean().exactOptional(),
    topic_alias_maximum: z.number().exactOptional(),
    session_expiry_interval: z.number().exactOptional(),
  })
  .meta({ ref: 'MqttV5Config' })

export type MqttV5Config = z.infer<typeof MqttV5ConfigSchema>

export const MqttSubscribeTopicSchema = z
  .object({ qos: MqttQoSSchema, topic: z.string() })
  .meta({ ref: 'MqttSubscribeTopic' })

export type MqttSubscribeTopic = z.infer<typeof MqttSubscribeTopicSchema>

export const MqttClientVersionSchema = z.enum(['v3', 'v5']).meta({ ref: 'MqttClientVersion' })

export type MqttClientVersion = z.infer<typeof MqttClientVersionSchema>

export const MqttTriggerSchema = TriggerExtraPropertySchema

export type MqttTrigger = z.infer<typeof MqttTriggerSchema>

export const NewMqttTriggerSchema = z
  .object({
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
  .meta({ ref: 'NewMqttTrigger' })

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
  .meta({ ref: 'EditMqttTrigger' })

export type EditMqttTrigger = z.infer<typeof EditMqttTriggerSchema>

export const AmqpExchangeSchema = z
  .object({
    exchange_name: z
      .string()
      .meta({ description: 'Name of the exchange to bind the consumed queue to' }),
    routing_keys: z
      .array(z.string())
      .meta({ description: 'Routing keys used to bind the queue to the exchange' })
      .exactOptional(),
  })
  .meta({ ref: 'AmqpExchange' })

export type AmqpExchange = z.infer<typeof AmqpExchangeSchema>

export const AmqpOptionsSchema = z
  .object({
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
  .meta({ ref: 'AmqpOptions' })

export type AmqpOptions = z.infer<typeof AmqpOptionsSchema>

export const AmqpTriggerSchema = TriggerExtraPropertySchema

export type AmqpTrigger = z.infer<typeof AmqpTriggerSchema>

export const NewAmqpTriggerSchema = z
  .object({
    amqp_resource_path: z
      .string()
      .meta({
        description: 'Path to the AMQP resource containing broker connection configuration',
      }),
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
  .meta({ ref: 'NewAmqpTrigger' })

export type NewAmqpTrigger = z.infer<typeof NewAmqpTriggerSchema>

export const EditAmqpTriggerSchema = z
  .object({
    amqp_resource_path: z
      .string()
      .meta({
        description: 'Path to the AMQP resource containing broker connection configuration',
      }),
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
  .meta({ ref: 'EditAmqpTrigger' })

export type EditAmqpTrigger = z.infer<typeof EditAmqpTriggerSchema>

export const DeliveryTypeSchema = z
  .enum(['push', 'pull'])
  .meta({
    description:
      "Delivery mode for messages. 'push' for HTTP push delivery where messages are sent to a webhook endpoint, 'pull' for polling where the trigger actively fetches messages.",
  })
  .meta({ ref: 'DeliveryType' })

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
  .meta({ ref: 'PushConfig' })

export type PushConfig = z.infer<typeof PushConfigSchema>

export const SubscriptionModeSchema = z
  .enum(['existing', 'create_update'])
  .meta({
    description:
      "The mode of subscription. 'existing' means using an existing GCP subscription, while 'create_update' involves creating or updating a new subscription.",
  })
  .meta({ ref: 'SubscriptionMode' })

export type SubscriptionMode = z.infer<typeof SubscriptionModeSchema>

export const GcpTriggerSchema = TriggerExtraPropertySchema.meta({
  description:
    'A Google Cloud Pub/Sub trigger that executes a script or flow when messages are received.',
}).meta({ ref: 'GcpTrigger' })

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
  .meta({ ref: 'GcpTriggerData' })

export type GcpTriggerData = z.infer<typeof GcpTriggerDataSchema>

export const GetAllTopicSubscriptionSchema = z
  .object({ topic_id: z.string(), project_id: z.string().exactOptional() })
  .meta({ ref: 'GetAllTopicSubscription' })

export type GetAllTopicSubscription = z.infer<typeof GetAllTopicSubscriptionSchema>

export const DeleteGcpSubscriptionSchema = z
  .object({ subscription_id: z.string(), project_id: z.string().exactOptional() })
  .meta({ ref: 'DeleteGcpSubscription' })

export type DeleteGcpSubscription = z.infer<typeof DeleteGcpSubscriptionSchema>

export const AzureModeSchema = z
  .enum(['basic_push', 'namespace_push', 'namespace_pull'])
  .meta({ description: 'Azure Event Grid trigger mode.' })
  .meta({ ref: 'AzureMode' })

export type AzureMode = z.infer<typeof AzureModeSchema>

export const AzureArmResourceSchema = z
  .object({
    id: z.string(),
    name: z.string(),
    location: z.string().exactOptional(),
    type: z.string(),
  })
  .meta({ description: 'An ARM resource the service principal can see.' })
  .meta({ ref: 'AzureArmResource' })

export type AzureArmResource = z.infer<typeof AzureArmResourceSchema>

export const AzureDeleteSubscriptionSchema = z
  .object({
    azure_mode: AzureModeSchema,
    scope_resource_id: z.string(),
    topic_name: z.string().nullable().exactOptional(),
    subscription_name: z.string(),
  })
  .meta({ ref: 'AzureDeleteSubscription' })

export type AzureDeleteSubscription = z.infer<typeof AzureDeleteSubscriptionSchema>

export const AzureTriggerSchema = TriggerExtraPropertySchema.meta({
  description: 'An Azure Event Grid trigger that executes a script or flow when events arrive.',
}).meta({ ref: 'AzureTrigger' })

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
  .meta({ ref: 'AzureTriggerData' })

export type AzureTriggerData = z.infer<typeof AzureTriggerDataSchema>

export const TestAzureConnectionSchema = z
  .object({ azure_resource_path: z.string() })
  .meta({ ref: 'TestAzureConnection' })

export type TestAzureConnection = z.infer<typeof TestAzureConnectionSchema>

export const AzureListTopicsSchema = z
  .object({ scope_resource_id: z.string() })
  .meta({ ref: 'AzureListTopics' })

export type AzureListTopics = z.infer<typeof AzureListTopicsSchema>

export const AzureListSubscriptionsSchema = z
  .object({ scope_resource_id: z.string(), topic_name: z.string() })
  .meta({ ref: 'AzureListSubscriptions' })

export type AzureListSubscriptions = z.infer<typeof AzureListSubscriptionsSchema>

export const AwsAuthResourceTypeSchema = z
  .enum(['oidc', 'credentials'])
  .meta({ ref: 'AwsAuthResourceType' })

export type AwsAuthResourceType = z.infer<typeof AwsAuthResourceTypeSchema>

export const SqsTriggerSchema = TriggerExtraPropertySchema

export type SqsTrigger = z.infer<typeof SqsTriggerSchema>

export const LoggedWizardStatusSchema = z
  .enum(['OK', 'SKIP', 'FAIL'])
  .meta({ ref: 'LoggedWizardStatus' })

export type LoggedWizardStatus = z.infer<typeof LoggedWizardStatusSchema>

export const CustomInstanceDbLogsSchema = z
  .object({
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
  .meta({ ref: 'CustomInstanceDbLogs' })

export type CustomInstanceDbLogs = z.infer<typeof CustomInstanceDbLogsSchema>

export const CustomInstanceDbTagSchema = z
  .enum(['ducklake', 'datatable'])
  .meta({ ref: 'CustomInstanceDbTag' })

export type CustomInstanceDbTag = z.infer<typeof CustomInstanceDbTagSchema>

export const ExternalInstancePgSetupStepSchema = z
  .object({ name: z.string(), status: z.enum(['ok', 'warning', 'error']), message: z.string() })
  .meta({ ref: 'ExternalInstancePgSetupStep' })

export type ExternalInstancePgSetupStep = z.infer<typeof ExternalInstancePgSetupStepSchema>

export const ExternalInstancePgSetupReportSchema = z
  .object({
    success: z.boolean().meta({ description: 'no step failed; warnings leave it true' }),
    finished_at: z.iso.datetime({ offset: true }),
    steps: z.array(ExternalInstancePgSetupStepSchema),
  })
  .meta({ ref: 'ExternalInstancePgSetupReport' })

export type ExternalInstancePgSetupReport = z.infer<typeof ExternalInstancePgSetupReportSchema>

export const ExternalInstancePgStatusSchema = z
  .object({
    configured: z.boolean(),
    database_count: z.int(),
    last_setup: ExternalInstancePgSetupReportSchema.exactOptional(),
  })
  .meta({ ref: 'ExternalInstancePgStatus' })

export type ExternalInstancePgStatus = z.infer<typeof ExternalInstancePgStatusSchema>

export const DatatableRoleClusterSchema = z
  .enum(['instance', 'external_instance'])
  .meta({
    description:
      "The Windmill-managed Postgres cluster a data table role is a login on: Windmill's own (behind `instance` data tables) or the external instance cluster (behind `external_instance` ones). Defaults to `instance`.",
  })
  .meta({ ref: 'DatatableRoleCluster' })

export type DatatableRoleCluster = z.infer<typeof DatatableRoleClusterSchema>

export const InstanceDatatableRoleSchema = z
  .object({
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
  .meta({ ref: 'InstanceDatatableRole' })

export type InstanceDatatableRole = z.infer<typeof InstanceDatatableRoleSchema>

export const DatatableRoleTenantsSchema = z
  .object({ id: z.string(), name: z.string().exactOptional(), tenants: z.array(z.string()) })
  .meta({ ref: 'DatatableRoleTenants' })

export type DatatableRoleTenants = z.infer<typeof DatatableRoleTenantsSchema>

export const DatatablePermissionsSchema = z
  .object({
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
  .meta({ ref: 'DatatablePermissions' })

export type DatatablePermissions = z.infer<typeof DatatablePermissionsSchema>

export const AclTargetDatabaseSchema = z
  .object({ kind: z.literal('database') })
  .meta({ ref: 'AclTargetDatabase' })

export type AclTargetDatabase = z.infer<typeof AclTargetDatabaseSchema>

export const AclTargetSchemaSchema = z
  .object({ kind: z.literal('schema'), schema: z.string() })
  .meta({ ref: 'AclTargetSchema' })

export type AclTargetSchema = z.infer<typeof AclTargetSchemaSchema>

export const AclTargetTableSchema = z
  .object({ kind: z.literal('table'), schema: z.string(), table: z.string() })
  .meta({ ref: 'AclTargetTable' })

export type AclTargetTable = z.infer<typeof AclTargetTableSchema>

export const AclTargetSchema = z
  .xor([
    z.intersection(AclTargetDatabaseSchema, z.object({ kind: z.literal('database') })),
    z.intersection(AclTargetSchemaSchema, z.object({ kind: z.literal('schema') })),
    z.intersection(AclTargetTableSchema, z.object({ kind: z.literal('table') })),
  ])
  .meta({ description: 'what access is read or changed on' })
  .meta({ ref: 'AclTarget' })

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
  .meta({ ref: 'AclChangeSetOwner' })

export type AclChangeSetOwner = z.infer<typeof AclChangeSetOwnerSchema>

export const AclGrantScopeSchema = z
  .enum([
    'target',
    'all_tables',
    'all_sequences',
    'all_functions',
    'future_tables',
    'future_sequences',
    'future_functions',
  ])
  .meta({ ref: 'AclGrantScope' })

export type AclGrantScope = z.infer<typeof AclGrantScopeSchema>

export const AclChangeGrantSchema = z
  .object({
    type: z.literal('grant'),
    role: z.string().meta({ description: 'a data table role of the instance, or admin' }),
    privileges: z.array(z.string()),
    scope: AclGrantScopeSchema,
  })
  .meta({ ref: 'AclChangeGrant' })

export type AclChangeGrant = z.infer<typeof AclChangeGrantSchema>

export const AclObjectSchema = z
  .object({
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
  .meta({ ref: 'AclObject' })

export type AclObject = z.infer<typeof AclObjectSchema>

export const AclChangeRevokeSchema = z
  .object({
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
  .meta({ ref: 'AclChangeRevoke' })

export type AclChangeRevoke = z.infer<typeof AclChangeRevokeSchema>

export const AclChangeSchema = z
  .xor([
    z.intersection(AclChangeSetOwnerSchema, z.object({ type: z.literal('set_owner') })),
    z.intersection(AclChangeGrantSchema, z.object({ type: z.literal('grant') })),
    z.intersection(AclChangeRevokeSchema, z.object({ type: z.literal('revoke') })),
  ])
  .meta({ description: 'one change to plan or apply' })
  .meta({ ref: 'AclChange' })

export type AclChange = z.infer<typeof AclChangeSchema>

export const AclChangeRequestSchema = z
  .object({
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
  .meta({ ref: 'AclChangeRequest' })

export type AclChangeRequest = z.infer<typeof AclChangeRequestSchema>

export const AclPlanSchema = z
  .object({ statements: z.array(z.string()), warnings: z.array(z.string()) })
  .meta({ ref: 'AclPlan' })

export type AclPlan = z.infer<typeof AclPlanSchema>

export const AclSourceSchema = z
  .object({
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
  .meta({ ref: 'AclSource' })

export type AclSource = z.infer<typeof AclSourceSchema>

export const AclGrantSchema = z
  .object({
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
  .meta({ ref: 'AclGrant' })

export type AclGrant = z.infer<typeof AclGrantSchema>

export const DatatableAclInfoSchema = z
  .object({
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
    children: z
      .array(z.string())
      .meta({ description: "a database's schemas, or a schema's tables" }),
  })
  .meta({ ref: 'DatatableAclInfo' })

export type DatatableAclInfo = z.infer<typeof DatatableAclInfoSchema>

export const CustomInstanceDbSchema = z
  .object({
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
  .meta({ ref: 'CustomInstanceDb' })

export type CustomInstanceDb = z.infer<typeof CustomInstanceDbSchema>

export const NewSqsTriggerSchema = z
  .object({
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
  .meta({ ref: 'NewSqsTrigger' })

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
  .meta({ ref: 'EditSqsTrigger' })

export type EditSqsTrigger = z.infer<typeof EditSqsTriggerSchema>

export const SlotSchema = z.object({ name: z.string().exactOptional() }).meta({ ref: 'Slot' })

export type Slot = z.infer<typeof SlotSchema>

export const SlotListSchema = z
  .object({ slot_name: z.string().exactOptional(), active: z.boolean().exactOptional() })
  .meta({ ref: 'SlotList' })

export type SlotList = z.infer<typeof SlotListSchema>

export const TableToTrackSchema = z
  .array(
    z.object({
      table_name: z.string(),
      columns_name: z.array(z.string()).exactOptional(),
      where_clause: z.string().exactOptional(),
    }),
  )
  .meta({ ref: 'TableToTrack' })

export type TableToTrack = z.infer<typeof TableToTrackSchema>

export const RelationsSchema = z
  .object({ schema_name: z.string(), table_to_track: TableToTrackSchema })
  .meta({ ref: 'Relations' })

export type Relations = z.infer<typeof RelationsSchema>

export const PublicationDataSchema = z
  .object({
    table_to_track: z.array(RelationsSchema).exactOptional(),
    transaction_to_track: z.array(z.string()),
  })
  .meta({ ref: 'PublicationData' })

export type PublicationData = z.infer<typeof PublicationDataSchema>

export const LanguageSchema = z.literal('Typescript').meta({ ref: 'Language' })

export type Language = z.infer<typeof LanguageSchema>

export const TemplateScriptSchema = z
  .object({
    postgres_resource_path: z.string(),
    relations: z.array(RelationsSchema),
    language: LanguageSchema,
  })
  .meta({ ref: 'TemplateScript' })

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
  .meta({ ref: 'NewPostgresTrigger' })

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
  .meta({ ref: 'EditPostgresTrigger' })

export type EditPostgresTrigger = z.infer<typeof EditPostgresTriggerSchema>

export const KafkaTriggerSchema = TriggerExtraPropertySchema

export type KafkaTrigger = z.infer<typeof KafkaTriggerSchema>

export const NewKafkaTriggerSchema = z
  .object({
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
  .meta({ ref: 'NewKafkaTrigger' })

export type NewKafkaTrigger = z.infer<typeof NewKafkaTriggerSchema>

export const EditKafkaTriggerSchema = z
  .object({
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
      .meta({
        description: 'True if script_path points to a flow, false if it points to a script',
      }),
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
  .meta({ ref: 'EditKafkaTrigger' })

export type EditKafkaTrigger = z.infer<typeof EditKafkaTriggerSchema>

export const NatsTriggerSchema = TriggerExtraPropertySchema

export type NatsTrigger = z.infer<typeof NatsTriggerSchema>

export const NewNatsTriggerSchema = z
  .object({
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
  .meta({ ref: 'NewNatsTrigger' })

export type NewNatsTrigger = z.infer<typeof NewNatsTriggerSchema>

export const EditNatsTriggerSchema = z
  .object({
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
      .meta({
        description: 'True if script_path points to a flow, false if it points to a script',
      }),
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
  .meta({ ref: 'EditNatsTrigger' })

export type EditNatsTrigger = z.infer<typeof EditNatsTriggerSchema>

export const EmailTriggerSchema = TriggerExtraPropertySchema

export type EmailTrigger = z.infer<typeof EmailTriggerSchema>

export const NewEmailTriggerSchema = z
  .object({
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
  .meta({ ref: 'NewEmailTrigger' })

export type NewEmailTrigger = z.infer<typeof NewEmailTriggerSchema>

export const EditEmailTriggerSchema = z
  .object({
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
  .meta({ ref: 'EditEmailTrigger' })

export type EditEmailTrigger = z.infer<typeof EditEmailTriggerSchema>

export const AccessReasonSchema = z
  .object({
    type: z.enum(['own', 'group_path', 'user', 'group', 'folder']),
    group: z.string().exactOptional(),
    folder: z.string().exactOptional(),
    write: z.boolean().exactOptional(),
  })
  .meta({ ref: 'AccessReason' })

export type AccessReason = z.infer<typeof AccessReasonSchema>

export const PrincipalAccessSchema = z
  .object({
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
  .meta({ ref: 'PrincipalAccess' })

export type PrincipalAccess = z.infer<typeof PrincipalAccessSchema>

export const GroupSchema = z
  .object({
    name: z.string(),
    summary: z.string().exactOptional(),
    members: z.array(z.string()).exactOptional(),
    extra_perms: z.record(z.string(), z.boolean()).exactOptional(),
  })
  .meta({ ref: 'Group' })

export type Group = z.infer<typeof GroupSchema>

export const InstanceGroupSchema = z
  .object({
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
  .meta({ ref: 'InstanceGroup' })

export type InstanceGroup = z.infer<typeof InstanceGroupSchema>

export const WorkspaceInfoSchema = z
  .looseObject({
    workspace_id: z.string().exactOptional(),
    workspace_name: z.string().exactOptional(),
    role: z.string().exactOptional(),
  })
  .refine((val) => ['name'].every((key) => key in val))
  .meta({ ref: 'WorkspaceInfo' })

export type WorkspaceInfo = z.infer<typeof WorkspaceInfoSchema>

export const InstanceGroupWithWorkspacesSchema = z
  .object({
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
  .meta({ ref: 'InstanceGroupWithWorkspaces' })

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
  .meta({ ref: 'FolderDefaultPermissionedAs' })

export type FolderDefaultPermissionedAs = z.infer<typeof FolderDefaultPermissionedAsSchema>

export const FolderSchema = z
  .object({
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
  .meta({ ref: 'Folder' })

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
  .meta({ ref: 'RunnableStats' })

export type RunnableStats = z.infer<typeof RunnableStatsSchema>

export const WorkerJobCountsSchema = z
  .object({ executed: z.int(), failed: z.int() })
  .meta({ ref: 'WorkerJobCounts' })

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
  .meta({ ref: 'WorkerPing' })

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
  .meta({ ref: 'OperatorSettings' })

export type OperatorSettings = z.infer<typeof OperatorSettingsSchema>

export const AuthorLevelSchema = z
  .enum(['none', 'compose', 'full'])
  .meta({
    description:
      "How much of a kind of runnable a role may author. `compose` assembles already-deployed runnables with no code of one's own.",
  })
  .meta({ ref: 'AuthorLevel' })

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
  .meta({ ref: 'RoleVisibility' })

export type RoleVisibility = z.infer<typeof RoleVisibilitySchema>

export const RoleCapabilitiesSchema = z
  .object({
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
  .meta({ ref: 'RoleCapabilities' })

export type RoleCapabilities = z.infer<typeof RoleCapabilitiesSchema>

export const UserWorkspaceListSchema = z
  .object({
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
  .meta({ ref: 'UserWorkspaceList' })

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
  .meta({ ref: 'WorkspaceWebhookEventType' })

export type WorkspaceWebhookEventType = z.infer<typeof WorkspaceWebhookEventTypeSchema>

export const CreateWorkspaceSchema = z
  .object({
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
  .meta({ ref: 'CreateWorkspace' })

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
  .meta({ ref: 'CreateWorkspaceFork' })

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
  .meta({ ref: 'Workspace' })

export type Workspace = z.infer<typeof WorkspaceSchema>

export const DependencyMapSchema = z
  .object({
    workspace_id: z.string().nullable().exactOptional(),
    importer_path: z.string().nullable().exactOptional(),
    importer_kind: z.string().nullable().exactOptional(),
    imported_path: z.string().nullable().exactOptional(),
    importer_node_id: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'DependencyMap' })

export type DependencyMap = z.infer<typeof DependencyMapSchema>

export const DependencyDependentSchema = z
  .object({
    importer_path: z.string(),
    importer_kind: z.enum(['script', 'flow', 'app']),
    importer_node_ids: z.array(z.string()).nullable().exactOptional(),
  })
  .meta({ ref: 'DependencyDependent' })

export type DependencyDependent = z.infer<typeof DependencyDependentSchema>

export const DependentsAmountSchema = z
  .object({
    imported_path: z.string(),
    count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
  })
  .meta({ ref: 'DependentsAmount' })

export type DependentsAmount = z.infer<typeof DependentsAmountSchema>

export const WorkspaceInviteSchema = z
  .object({
    workspace_id: z.string(),
    email: z.string(),
    is_admin: z.boolean(),
    operator: z.boolean(),
    role: z.string().meta({ description: 'The workspace role the invite grants.' }),
    parent_workspace_id: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'WorkspaceInvite' })

export type WorkspaceInvite = z.infer<typeof WorkspaceInviteSchema>

export const GlobalUserInfoSchema = z
  .object({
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
  .meta({ ref: 'GlobalUserInfo' })

export type GlobalUserInfo = z.infer<typeof GlobalUserInfoSchema>

export const ExtraPermsSchema = z.record(z.string(), z.boolean()).meta({ ref: 'ExtraPerms' })

export type ExtraPerms = z.infer<typeof ExtraPermsSchema>

export const FlowMetadataSchema = z
  .object({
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
  .meta({ ref: 'FlowMetadata' })

export type FlowMetadata = z.infer<typeof FlowMetadataSchema>

export const FlowSchema = z
  .intersection(
    z.intersection(OpenFlowSchema, FlowMetadataSchema),
    z.object({
      lock_error_logs: z.string().exactOptional(),
      version_id: z.number().exactOptional(),
    }),
  )
  .meta({ ref: 'Flow' })

export type Flow = z.infer<typeof FlowSchema>

export const OpenFlowWPathSchema = z
  .intersection(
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
  .meta({ ref: 'OpenFlowWPath' })

export type OpenFlowWPath = z.infer<typeof OpenFlowWPathSchema>

export const EditFlowSchema = z
  .intersection(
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
  .meta({ ref: 'EditFlow' })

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

export const RestartedFromSchema: z.ZodType<RestartedFromType> = z
  .object({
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
  .meta({ ref: 'RestartedFrom' })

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
  .meta({ ref: 'FlowPreview' })

export type FlowPreview = z.infer<typeof FlowPreviewSchema>

export const PolicySchema = z
  .object({
    triggerables: z.record(z.string(), z.object({})).exactOptional(),
    triggerables_v2: z.record(z.string(), z.object({})).exactOptional(),
    s3_inputs: z.array(z.object({})).exactOptional(),
    allowed_s3_keys: z
      .array(
        z.object({ s3_path: z.string().exactOptional(), resource: z.string().exactOptional() }),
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
  .meta({ ref: 'Policy' })

export type Policy = z.infer<typeof PolicySchema>

export const ListableAppSchema = z
  .object({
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
  .meta({ ref: 'ListableApp' })

export type ListableApp = z.infer<typeof ListableAppSchema>

export const ScopeDefinitionSchema = z
  .object({
    value: z.string(),
    label: z.string(),
    description: z.string().nullable().exactOptional(),
    requires_resource_path: z.boolean(),
  })
  .meta({ ref: 'ScopeDefinition' })

export type ScopeDefinition = z.infer<typeof ScopeDefinitionSchema>

export const TokenAdminRelianceSchema = z
  .object({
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
  .meta({ ref: 'TokenAdminReliance' })

export type TokenAdminReliance = z.infer<typeof TokenAdminRelianceSchema>

export const TokenWorkspaceAccessSchema = z
  .object({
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
  .meta({ ref: 'TokenWorkspaceAccess' })

export type TokenWorkspaceAccess = z.infer<typeof TokenWorkspaceAccessSchema>

export const TokenRouteCheckSchema = z
  .object({
    method: z.string(),
    path: z.string(),
    allowed: z.boolean(),
    reason: z
      .string()
      .meta({ description: 'why the route layer refuses the token, when it does' })
      .exactOptional(),
  })
  .meta({ ref: 'TokenRouteCheck' })

export type TokenRouteCheck = z.infer<typeof TokenRouteCheckSchema>

export const TokenIntrospectionSchema = z
  .object({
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
  .meta({ ref: 'TokenIntrospection' })

export type TokenIntrospection = z.infer<typeof TokenIntrospectionSchema>

export const ScopeDomainSchema = z
  .object({
    name: z.string(),
    description: z.string().nullable().exactOptional(),
    scopes: z.array(ScopeDefinitionSchema),
  })
  .meta({ ref: 'ScopeDomain' })

export type ScopeDomain = z.infer<typeof ScopeDomainSchema>

export const ListableRawAppSchema = z
  .object({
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
  .meta({ ref: 'ListableRawApp' })

export type ListableRawApp = z.infer<typeof ListableRawAppSchema>

export const AppWithLastVersionSchema = z
  .object({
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
  .meta({ ref: 'AppWithLastVersion' })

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
  .meta({ ref: 'AppDeployed' })

export type AppDeployed = z.infer<typeof AppDeployedSchema>

export const AppHistorySchema = z
  .object({
    version: z.int(),
    deployment_msg: z.string().exactOptional(),
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    created_by: z.string().exactOptional(),
  })
  .meta({ ref: 'AppHistory' })

export type AppHistory = z.infer<typeof AppHistorySchema>

export const EmbedTokenResponseSchema = z
  .object({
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
  .meta({ ref: 'EmbedTokenResponse' })

export type EmbedTokenResponse = z.infer<typeof EmbedTokenResponseSchema>

export const FlowVersionSchema = z
  .object({
    id: z.int(),
    created_at: z.iso.datetime({ offset: true }),
    deployment_msg: z.string().exactOptional(),
    created_by: z.string().exactOptional(),
  })
  .meta({ ref: 'FlowVersion' })

export type FlowVersion = z.infer<typeof FlowVersionSchema>

export const SlackTokenSchema = z
  .object({
    access_token: z.string(),
    team: z.object({ id: z.string(), name: z.string() }).exactOptional(),
  })
  .meta({ ref: 'SlackToken' })

export type SlackToken = z.infer<typeof SlackTokenSchema>

export const TokenResponseSchema = z
  .object({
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
  .meta({ ref: 'TokenResponse' })

export type TokenResponse = z.infer<typeof TokenResponseSchema>

export const HubScriptKindSchema = z
  .enum(['script', 'failure', 'trigger', 'approval'])
  .meta({ ref: 'HubScriptKind' })

export type HubScriptKind = z.infer<typeof HubScriptKindSchema>

export const PolarsClientKwargsSchema = z
  .object({ region_name: z.string() })
  .meta({ ref: 'PolarsClientKwargs' })

export type PolarsClientKwargs = z.infer<typeof PolarsClientKwargsSchema>

export const DbtWarehousesSchema = z
  .record(z.string(), z.object({ resource_path: z.string(), target: z.string().exactOptional() }))
  .meta({
    description:
      'Warehouses a dbt project may run against, by name. `main` is the one a project gets when its descriptor names none. Each entry points at a resource; it never holds credentials.',
  })
  .meta({ ref: 'DbtWarehouses' })

export type DbtWarehouses = z.infer<typeof DbtWarehousesSchema>

export const DbtWarehouseConnectionSchema = z
  .object({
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
  .meta({ ref: 'DbtWarehouseConnection' })

export type DbtWarehouseConnection = z.infer<typeof DbtWarehouseConnectionSchema>

export const S3PermissionRuleSchema = z
  .object({ pattern: z.string(), allow: z.string() })
  .meta({ ref: 'S3PermissionRule' })

export type S3PermissionRule = z.infer<typeof S3PermissionRuleSchema>

export const LargeFileStorageSchema = z
  .object({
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
  .meta({ ref: 'LargeFileStorage' })

export type LargeFileStorage = z.infer<typeof LargeFileStorageSchema>

export const DucklakeSettingsSchema = z
  .object({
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
                description:
                  'delete orphaned files older than max(retention, 1 day) (default true)',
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
  .meta({ ref: 'DucklakeSettings' })

export type DucklakeSettings = z.infer<typeof DucklakeSettingsSchema>

export const DataTableSettingsSchema = z
  .object({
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
          .meta({
            description: 'Whether the SQL migrations feature is opted in for this data table',
          })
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
  .meta({ ref: 'DataTableSettings' })

export type DataTableSettings = z.infer<typeof DataTableSettingsSchema>

export const DatatableMigrationSchema = z
  .object({
    datatable: z.string(),
    timestamp: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    name: z.string(),
    code_up: z.string(),
    code_down: z.string().exactOptional(),
  })
  .meta({ ref: 'DatatableMigration' })

export type DatatableMigration = z.infer<typeof DatatableMigrationSchema>

export const DatatableMigrationWithStatusSchema = z
  .object({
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
  .meta({ ref: 'DatatableMigrationWithStatus' })

export type DatatableMigrationWithStatus = z.infer<typeof DatatableMigrationWithStatusSchema>

export const DataTableSchemaSchema = z
  .object({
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
                  .meta({
                    description: "Compact type: 'type[?][=default]' where ? means nullable",
                  }),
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
  .meta({ ref: 'DataTableSchema' })

export type DataTableSchema = z.infer<typeof DataTableSchemaSchema>

export const DataTableTablesSchema = z
  .object({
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
  .meta({ ref: 'DataTableTables' })

export type DataTableTables = z.infer<typeof DataTableTablesSchema>

export const DataTableTableSchemaSchema = z
  .object({
    datatable_name: z.string(),
    schema_name: z.string(),
    table_name: z.string(),
    columns: z
      .record(
        z.string(),
        z
          .string()
          .meta({ description: "Compact type: 'type[?][=default]' where ? means nullable" }),
      )
      .meta({ description: 'Columns in this table: column_name -> compact_type' }),
  })
  .meta({ ref: 'DataTableTableSchema' })

export type DataTableTableSchema = z.infer<typeof DataTableTableSchemaSchema>

export const DynamicInputDataSchema = z
  .object({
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
  .meta({ ref: 'DynamicInputData' })

export type DynamicInputData = z.infer<typeof DynamicInputDataSchema>

export const WindmillLargeFileSchema = z
  .object({ s3: z.string() })
  .meta({ ref: 'WindmillLargeFile' })

export type WindmillLargeFile = z.infer<typeof WindmillLargeFileSchema>

export const StorageFolderSchema = z
  .object({
    prefix: z.string().meta({ description: "Full key prefix of the folder, ending with '/'" }),
    name: z.string().meta({ description: "Last path segment, without the trailing '/'" }),
  })
  .meta({ ref: 'StorageFolder' })

export type StorageFolder = z.infer<typeof StorageFolderSchema>

export const StorageFileSchema = z
  .object({
    key: z.string(),
    name: z.string(),
    size: z.int().exactOptional(),
    last_modified: z.string().exactOptional(),
  })
  .meta({ ref: 'StorageFile' })

export type StorageFile = z.infer<typeof StorageFileSchema>

export const WindmillFileMetadataSchema = z
  .object({
    mime_type: z.string().exactOptional(),
    size_in_bytes: z.int().exactOptional(),
    last_modified: z.iso.datetime({ offset: true }).exactOptional(),
    expires: z.iso.datetime({ offset: true }).exactOptional(),
    version_id: z.string().exactOptional(),
  })
  .meta({ ref: 'WindmillFileMetadata' })

export type WindmillFileMetadata = z.infer<typeof WindmillFileMetadataSchema>

export const WindmillFilePreviewSchema = z
  .object({
    msg: z.string().exactOptional(),
    content: z.string().exactOptional(),
    content_type: z.enum(['RawText', 'Csv', 'Parquet', 'Unknown']),
  })
  .meta({ ref: 'WindmillFilePreview' })

export type WindmillFilePreview = z.infer<typeof WindmillFilePreviewSchema>

export const S3ResourceSchema = z
  .object({
    bucket: z.string(),
    region: z.string(),
    endPoint: z.string(),
    useSSL: z.boolean(),
    accessKey: z.string().exactOptional(),
    secretKey: z.string().exactOptional(),
    pathStyle: z.boolean(),
  })
  .meta({ ref: 'S3Resource' })

export type S3Resource = z.infer<typeof S3ResourceSchema>

export const AutoPullModeSchema = z
  .enum(['auto', 'webhook', 'polling'])
  .meta({ ref: 'AutoPullMode' })

export type AutoPullMode = z.infer<typeof AutoPullModeSchema>

export const AutoPullStatusSchema = z
  .object({
    synced_sha: z.string().exactOptional(),
    at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    job_id: z.uuid().exactOptional(),
    success: z.boolean(),
    error: z.string().exactOptional(),
  })
  .meta({ ref: 'AutoPullStatus' })

export type AutoPullStatus = z.infer<typeof AutoPullStatusSchema>

export const AutoPullSettingsSchema = z
  .object({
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
  .meta({ ref: 'AutoPullSettings' })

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
  .meta({ ref: 'GitCredentialStatus' })

export type GitCredentialStatus = z.infer<typeof GitCredentialStatusSchema>

export const GitRepositorySettingsSchema = z
  .object({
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
  .meta({ ref: 'GitRepositorySettings' })

export type GitRepositorySettings = z.infer<typeof GitRepositorySettingsSchema>

export const WorkspaceGitSyncSettingsSchema = z
  .object({ repositories: z.array(GitRepositorySettingsSchema).exactOptional() })
  .meta({ ref: 'WorkspaceGitSyncSettings' })

export type WorkspaceGitSyncSettings = z.infer<typeof WorkspaceGitSyncSettingsSchema>

export const WorkspaceDeployUISettingsSchema = z
  .object({
    include_path: z.array(z.string()).exactOptional(),
    include_type: z.array(GitSyncObjectTypeSchema).exactOptional(),
  })
  .meta({ ref: 'WorkspaceDeployUISettings' })

export type WorkspaceDeployUISettings = z.infer<typeof WorkspaceDeployUISettingsSchema>

export const RemoteDeployTargetSchema = z
  .object({
    base_url: z
      .string()
      .meta({ description: 'root URL of the remote Windmill instance, without /api' }),
    workspace_id: z
      .string()
      .meta({ description: 'workspace on the remote instance that deploys land in' }),
  })
  .meta({ ref: 'RemoteDeployTarget' })

export type RemoteDeployTarget = z.infer<typeof RemoteDeployTargetSchema>

export const RemoteDeployConnectionSchema = z
  .object({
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
  .meta({ ref: 'RemoteDeployConnection' })

export type RemoteDeployConnection = z.infer<typeof RemoteDeployConnectionSchema>

export const RemoteDeployStatusSchema = z
  .object({
    target: RemoteDeployTargetSchema.exactOptional(),
    connection: RemoteDeployConnectionSchema.exactOptional(),
  })
  .meta({ ref: 'RemoteDeployStatus' })

export type RemoteDeployStatus = z.infer<typeof RemoteDeployStatusSchema>

export const WorkspaceDefaultScriptsSchema = z
  .object({
    order: z.array(z.string()).exactOptional(),
    hidden: z.array(z.string()).exactOptional(),
    default_script_content: z.record(z.string(), z.string()).exactOptional(),
  })
  .meta({ ref: 'WorkspaceDefaultScripts' })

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
  .meta({ ref: 'GitlabProject' })

export type GitlabProject = z.infer<typeof GitlabProjectSchema>

export const MetricMetadataSchema = z
  .object({ id: z.string(), name: z.string().exactOptional() })
  .meta({ ref: 'MetricMetadata' })

export type MetricMetadata = z.infer<typeof MetricMetadataSchema>

export const ScalarMetricSchema = z
  .looseObject({ metric_id: z.string().exactOptional(), value: z.number() })
  .refine((val) => ['id'].every((key) => key in val))
  .meta({ ref: 'ScalarMetric' })

export type ScalarMetric = z.infer<typeof ScalarMetricSchema>

export const MetricDataPointSchema = z
  .object({ timestamp: z.iso.datetime({ offset: true }), value: z.number() })
  .meta({ ref: 'MetricDataPoint' })

export type MetricDataPoint = z.infer<typeof MetricDataPointSchema>

export const TimeseriesMetricSchema = z
  .looseObject({ metric_id: z.string().exactOptional(), values: z.array(MetricDataPointSchema) })
  .refine((val) => ['id'].every((key) => key in val))
  .meta({ ref: 'TimeseriesMetric' })

export type TimeseriesMetric = z.infer<typeof TimeseriesMetricSchema>

export const RawScriptForDependenciesSchema = z
  .object({ raw_code: z.string(), path: z.string(), language: ScriptLangSchema })
  .meta({ ref: 'RawScriptForDependencies' })

export type RawScriptForDependencies = z.infer<typeof RawScriptForDependenciesSchema>

export const ConcurrencyGroupSchema = z
  .object({ concurrency_key: z.string(), total_running: z.number() })
  .meta({ ref: 'ConcurrencyGroup' })

export type ConcurrencyGroup = z.infer<typeof ConcurrencyGroupSchema>

export const ExtendedJobsSchema = z
  .object({
    jobs: z.array(JobSchema),
    obscured_jobs: z.array(ObscuredJobSchema),
    omitted_obscured_jobs: z
      .boolean()
      .meta({ description: 'Obscured jobs omitted for security because of too specific filtering' })
      .exactOptional(),
  })
  .meta({ ref: 'ExtendedJobs' })

export type ExtendedJobs = z.infer<typeof ExtendedJobsSchema>

export const ExportedUserSchema = z
  .object({
    email: z.string(),
    password_hash: z.string().exactOptional(),
    super_admin: z.boolean(),
    verified: z.boolean(),
    name: z.string().exactOptional(),
    company: z.string().exactOptional(),
    first_time_user: z.boolean(),
    username: z.string().exactOptional(),
  })
  .meta({ ref: 'ExportedUser' })

export type ExportedUser = z.infer<typeof ExportedUserSchema>

export const GlobalSettingSchema = z
  .object({ name: z.string(), value: z.any() })
  .meta({ ref: 'GlobalSetting' })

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
  .meta({ ref: 'InstanceConfig' })

export type InstanceConfig = z.infer<typeof InstanceConfigSchema>

export const ConfigSchema = z
  .object({ name: z.string(), config: z.object({}).exactOptional() })
  .meta({ ref: 'Config' })

export type Config = z.infer<typeof ConfigSchema>

export const ExportedInstanceGroupSchema = z
  .object({
    name: z.string(),
    summary: z.string().exactOptional(),
    emails: z.array(z.string()).exactOptional(),
    id: z.string().exactOptional(),
    scim_display_name: z.string().exactOptional(),
    external_id: z.string().exactOptional(),
    instance_role: z.enum(['superadmin', 'devops']).nullable().exactOptional(),
  })
  .meta({ ref: 'ExportedInstanceGroup' })

export type ExportedInstanceGroup = z.infer<typeof ExportedInstanceGroupSchema>

export const JobSearchHitSchema = z
  .object({ dancer: z.string().exactOptional() })
  .meta({ ref: 'JobSearchHit' })

export type JobSearchHit = z.infer<typeof JobSearchHitSchema>

export const LogSearchHitSchema = z
  .object({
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
  .meta({ ref: 'LogSearchHit' })

export type LogSearchHit = z.infer<typeof LogSearchHitSchema>

export const AutoscalingEventSchema = z
  .object({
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
  .meta({ ref: 'AutoscalingEvent' })

export type AutoscalingEvent = z.infer<typeof AutoscalingEventSchema>

export const AutoscalingDecisionSchema = z
  .object({
    recorded_at: z.iso.datetime({ offset: true }),
    worker_count: z.int(),
    occupancy_rate_15s: z.number().nullable().exactOptional(),
    occupancy_rate_5m: z.number().nullable().exactOptional(),
    occupancy_rate_30m: z.number().nullable().exactOptional(),
    jobs_waiting: z.record(z.string(), z.int()),
    decision: z.string(),
  })
  .meta({ ref: 'AutoscalingDecision' })

export type AutoscalingDecision = z.infer<typeof AutoscalingDecisionSchema>

export const AutoscalingDiagnosticsSchema = z
  .object({
    recording_until: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    recording_started_by: z.string().nullable().exactOptional(),
    decision_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    decisions: z.array(AutoscalingDecisionSchema),
  })
  .meta({ ref: 'AutoscalingDiagnostics' })

export type AutoscalingDiagnostics = z.infer<typeof AutoscalingDiagnosticsSchema>

export const CriticalAlertSchema = z
  .object({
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
  .meta({ ref: 'CriticalAlert' })

export type CriticalAlert = z.infer<typeof CriticalAlertSchema>

export const CaptureTriggerKindSchema = z
  .enum([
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
  .meta({ ref: 'CaptureTriggerKind' })

export type CaptureTriggerKind = z.infer<typeof CaptureTriggerKindSchema>

export const CaptureSchema = z
  .object({
    trigger_kind: CaptureTriggerKindSchema,
    main_args: z.any(),
    preprocessor_args: z.any(),
    id: z.int(),
    created_at: z.iso.datetime({ offset: true }),
  })
  .meta({ ref: 'Capture' })

export type Capture = z.infer<typeof CaptureSchema>

export const CaptureConfigSchema = z
  .object({
    trigger_config: z.any().exactOptional(),
    trigger_kind: CaptureTriggerKindSchema,
    error: z.string().exactOptional(),
    last_server_ping: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ ref: 'CaptureConfig' })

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
  .meta({ ref: 'RoleCapabilitiesPatch' })

export type RoleCapabilitiesPatch = z.infer<typeof RoleCapabilitiesPatchSchema>

export const RoleDefinitionSchema = z
  .object({
    name: z.string(),
    label: z.string().exactOptional(),
    capabilities: RoleCapabilitiesPatchSchema.exactOptional(),
  })
  .meta({ description: 'One entry of the `workspace_roles` instance setting.' })
  .meta({ ref: 'RoleDefinition' })

export type RoleDefinition = z.infer<typeof RoleDefinitionSchema>

export const RoleOverrideSchema = z
  .object({
    label: z.string().exactOptional(),
    capabilities: RoleCapabilitiesPatchSchema.exactOptional(),
  })
  .meta({ ref: 'RoleOverride' })

export type RoleOverride = z.infer<typeof RoleOverrideSchema>

export const RoleOverridesSchema = z
  .record(z.string(), RoleOverrideSchema)
  .meta({
    description:
      "A workspace's overrides keyed by role name; a name the instance does not define adds a workspace-only role (EE).",
  })
  .meta({ ref: 'RoleOverrides' })

export type RoleOverrides = z.infer<typeof RoleOverridesSchema>

export const EffectiveRoleSchema = z
  .object({
    name: z.string(),
    label: z.string(),
    capabilities: RoleCapabilitiesSchema,
    source: z.enum(['instance', 'workspace']),
    overridden: z.boolean(),
  })
  .meta({ ref: 'EffectiveRole' })

export type EffectiveRole = z.infer<typeof EffectiveRoleSchema>

export const WorkspaceRolesSchema = z
  .object({
    roles: z.array(EffectiveRoleSchema),
    overrides: RoleOverridesSchema,
    custom_roles_enabled: z
      .boolean()
      .meta({ description: 'Whether this workspace may add roles of its own.' }),
    my_role: z.string().nullable().exactOptional(),
    my_capabilities: RoleCapabilitiesSchema,
  })
  .meta({ ref: 'WorkspaceRoles' })

export type WorkspaceRoles = z.infer<typeof WorkspaceRolesSchema>

export const DeployEventKindSchema = z
  .enum(['write', 'delete', 'rename_from'])
  .meta({
    description:
      'What a deploy event did to the path it is recorded against: `write` (the path holds an item\nafter the event), `delete` (it does not), or `rename_from` (the path was vacated by a rename\nto another path). Create and update are not distinguished. Omitted when no such event has\nbeen recorded for that side, which counts as no evidence.\n',
  })
  .meta({ ref: 'DeployEventKind' })

export type DeployEventKind = z.infer<typeof DeployEventKindSchema>

export const DeployEventOriginSchema = z
  .enum(['authored', 'sync'])
  .meta({
    description:
      'Who caused a deploy event: `authored` (written in that workspace by the requester) or `sync`\n(applied there by a git-sync pull or a workspace-to-workspace deploy). Only an authored\nremoval is evidence that the workspace dropped the item on purpose. Omitted when no such\nevent has been recorded for that side.\n',
  })
  .meta({ ref: 'DeployEventOrigin' })

export type DeployEventOrigin = z.infer<typeof DeployEventOriginSchema>

export const WorkspaceItemDiffSchema = z
  .object({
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
    exists_in_source: z
      .boolean()
      .meta({ description: 'If the item exists in the source workspace' }),
    exists_in_fork: z.boolean().meta({ description: 'If the item exists in the fork workspace' }),
    fork_last_event_kind: DeployEventKindSchema.exactOptional(),
    fork_last_event_origin: DeployEventOriginSchema.exactOptional(),
    source_last_event_kind: DeployEventKindSchema.exactOptional(),
    source_last_event_origin: DeployEventOriginSchema.exactOptional(),
  })
  .meta({ ref: 'WorkspaceItemDiff' })

export type WorkspaceItemDiff = z.infer<typeof WorkspaceItemDiffSchema>

export const CompareSummarySchema = z
  .object({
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
  .meta({ ref: 'CompareSummary' })

export type CompareSummary = z.infer<typeof CompareSummarySchema>

export const HiddenItemSchema = z
  .object({
    kind: z.string().meta({ description: 'Type of the hidden item' }),
    path: z.string().meta({ description: 'Path of the hidden item' }),
  })
  .meta({ ref: 'HiddenItem' })

export type HiddenItem = z.infer<typeof HiddenItemSchema>

export const HiddenItemsSummarySchema = z
  .object({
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
  .meta({ ref: 'HiddenItemsSummary' })

export type HiddenItemsSummary = z.infer<typeof HiddenItemsSummarySchema>

export const WorkspaceComparisonSchema = z
  .object({
    all_ahead_items_visible: z
      .boolean()
      .meta({
        description: 'All items with changes ahead are visible by the user of the request.',
      }),
    all_behind_items_visible: z
      .boolean()
      .meta({
        description: 'All items with changes behind are visible by the user of the request.',
      }),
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
  .meta({ ref: 'WorkspaceComparison' })

export type WorkspaceComparison = z.infer<typeof WorkspaceComparisonSchema>

export const ChannelInfoSchema = z
  .object({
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
  .meta({ ref: 'ChannelInfo' })

export type ChannelInfo = z.infer<typeof ChannelInfoSchema>

export const TeamInfoSchema = z
  .object({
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
  .meta({ ref: 'TeamInfo' })

export type TeamInfo = z.infer<typeof TeamInfoSchema>

export const GithubInstallationsSchema = z
  .array(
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
  .meta({ ref: 'GithubInstallations' })

export type GithubInstallations = z.infer<typeof GithubInstallationsSchema>

export const WorkspaceGithubInstallationSchema = z
  .object({ account_id: z.string(), installation_id: z.number() })
  .meta({ ref: 'WorkspaceGithubInstallation' })

export type WorkspaceGithubInstallation = z.infer<typeof WorkspaceGithubInstallationSchema>

export const S3ObjectSchema = z
  .object({
    s3: z.string(),
    filename: z.string().exactOptional(),
    storage: z.string().exactOptional(),
    presigned: z.string().exactOptional(),
  })
  .meta({ ref: 'S3Object' })

export type S3Object = z.infer<typeof S3ObjectSchema>

export const TeamsChannelSchema = z
  .object({
    team_id: z.string().min(1).meta({ description: 'Microsoft Teams team ID' }),
    team_name: z.string().min(1).meta({ description: 'Microsoft Teams team name' }),
    channel_id: z.string().min(1).meta({ description: 'Microsoft Teams channel ID' }),
    channel_name: z.string().min(1).meta({ description: 'Microsoft Teams channel name' }),
  })
  .meta({ ref: 'TeamsChannel' })

export type TeamsChannel = z.infer<typeof TeamsChannelSchema>

export const AssetProgressSchema = z
  .object({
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
  .meta({ ref: 'AssetProgress' })

export type AssetProgress = z.infer<typeof AssetProgressSchema>

export const MaterializedPartitionSchema = z
  .object({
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
  .meta({ ref: 'MaterializedPartition' })

export type MaterializedPartition = z.infer<typeof MaterializedPartitionSchema>

export const PartitionsInRangeSchema = z
  .object({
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
  .meta({ ref: 'PartitionsInRange' })

export type PartitionsInRange = z.infer<typeof PartitionsInRangeSchema>

export const AssetSchemaVersionSchema = z
  .object({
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
  .meta({ ref: 'AssetSchemaVersion' })

export type AssetSchemaVersion = z.infer<typeof AssetSchemaVersionSchema>

export const AssetSchema = z
  .object({ path: z.string(), kind: AssetKindSchema })
  .meta({ ref: 'Asset' })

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
  .meta({ ref: 'DataMetric' })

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
  .meta({ ref: 'ContractWarning' })

export type ContractWarning = z.infer<typeof ContractWarningSchema>

export const VolumeSchema = z
  .object({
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
  .meta({ ref: 'Volume' })

export type Volume = z.infer<typeof VolumeSchema>

export const ProtectionRuleKindSchema = z
  .enum([
    'DisableDirectDeployment',
    'DisableWorkspaceForking',
    'RestrictDeployToDeployers',
    'RestrictAnonymousAppDeployment',
    'RestrictPublicRunSharing',
    'RestrictGuestAppDeployment',
    'RequireIsolatedForks',
    'RequireSso',
  ])
  .meta({ ref: 'ProtectionRuleKind' })

export type ProtectionRuleKind = z.infer<typeof ProtectionRuleKindSchema>

export const ProtectionRulesSchema = z
  .array(ProtectionRuleKindSchema)
  .meta({ description: 'Configuration of protection restrictions' })
  .meta({ ref: 'ProtectionRules' })

export type ProtectionRules = z.infer<typeof ProtectionRulesSchema>

export const RuleBypasserGroupsSchema = z
  .array(z.string())
  .meta({ description: 'Groups that can bypass this ruleset' })
  .meta({ ref: 'RuleBypasserGroups' })

export type RuleBypasserGroups = z.infer<typeof RuleBypasserGroupsSchema>

export const RuleBypasserUsersSchema = z
  .array(z.string())
  .meta({ description: 'Users that can bypass this ruleset' })
  .meta({ ref: 'RuleBypasserUsers' })

export type RuleBypasserUsers = z.infer<typeof RuleBypasserUsersSchema>

export const ForkRoleMappingSchema = z
  .record(z.string(), z.string())
  .meta({
    description:
      'Role a member of this workspace gets in a fork of it, keyed by the role it holds here. Unmapped roles carry over unchanged; where two rulesets map the same role, the first by name wins. On update, omitting it leaves the stored mapping unchanged.',
  })
  .meta({ ref: 'ForkRoleMapping' })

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
  .meta({ ref: 'ProtectionRuleset' })

export type ProtectionRuleset = z.infer<typeof ProtectionRulesetSchema>

export const GuestEntrySchema = z
  .object({ workspace_id: z.string(), app_path: z.string() })
  .meta({ description: 'What a signed-out visitor needs to start a guest sign-in.' })
  .meta({ ref: 'GuestEntry' })

export type GuestEntry = z.infer<typeof GuestEntrySchema>

export const DeploymentRequestEligibleDeployerSchema = z
  .object({ username: z.string(), email: z.string(), is_admin: z.boolean() })
  .meta({ ref: 'DeploymentRequestEligibleDeployer' })

export type DeploymentRequestEligibleDeployer = z.infer<
  typeof DeploymentRequestEligibleDeployerSchema
>

export const DeploymentRequestAssigneeSchema = z
  .object({ username: z.string(), email: z.string() })
  .meta({ ref: 'DeploymentRequestAssignee' })

export type DeploymentRequestAssignee = z.infer<typeof DeploymentRequestAssigneeSchema>

export const DeploymentRequestCommentSchema = z
  .object({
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
  .meta({ ref: 'DeploymentRequestComment' })

export type DeploymentRequestComment = z.infer<typeof DeploymentRequestCommentSchema>

export const DeploymentRequestSchema = z
  .object({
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
  .meta({ ref: 'DeploymentRequest' })

export type DeploymentRequest = z.infer<typeof DeploymentRequestSchema>

export const QuotaInfoSchema = z
  .object({ used: z.int(), limit: z.int(), prunable: z.int() })
  .meta({ ref: 'QuotaInfo' })

export type QuotaInfo = z.infer<typeof QuotaInfoSchema>

export const NativeServiceNameSchema = z
  .enum(['nextcloud', 'google', 'github'])
  .meta({ ref: 'NativeServiceName' })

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
  .meta({ ref: 'NativeTrigger' })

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
  .meta({ ref: 'NativeTriggerWithExternal' })

export type NativeTriggerWithExternal = z.infer<typeof NativeTriggerWithExternalSchema>

export const WorkspaceOAuthConfigSchema = z
  .object({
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
  .meta({ ref: 'WorkspaceOAuthConfig' })

export type WorkspaceOAuthConfig = z.infer<typeof WorkspaceOAuthConfigSchema>

export const WorkspaceIntegrationsSchema = z
  .object({
    service_name: NativeServiceNameSchema,
    oauth_data: WorkspaceOAuthConfigSchema.nullable().exactOptional(),
  })
  .meta({ ref: 'WorkspaceIntegrations' })

export type WorkspaceIntegrations = z.infer<typeof WorkspaceIntegrationsSchema>

export const WebhookRequestTypeSchema = z
  .enum(['async', 'sync'])
  .meta({ description: 'The type of webhook request (define possible values here)' })
  .meta({ ref: 'WebhookRequestType' })

export type WebhookRequestType = z.infer<typeof WebhookRequestTypeSchema>

export const WebhookEventSchema = z
  .object({ type: z.literal('webhook'), request_type: WebhookRequestTypeSchema })
  .meta({ ref: 'WebhookEvent' })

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
  .meta({ ref: 'NativeTriggerData' })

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
  .meta({ ref: 'NativeTriggerConnection' })

export type NativeTriggerConnection = z.infer<typeof NativeTriggerConnectionSchema>

export const CreateTriggerResponseSchema = z
  .object({
    external_id: z
      .string()
      .meta({ description: 'The external ID of the created trigger from the external service' }),
  })
  .meta({ description: 'Response returned when a native trigger is created' })
  .meta({ ref: 'CreateTriggerResponse' })

export type CreateTriggerResponse = z.infer<typeof CreateTriggerResponseSchema>

export const SyncResultSchema = z
  .object({
    already_in_sync: z.boolean(),
    added_count: z.int(),
    added_triggers: z.array(z.string()),
    total_external: z.int(),
    total_windmill: z.int(),
  })
  .meta({ ref: 'SyncResult' })

export type SyncResult = z.infer<typeof SyncResultSchema>

export const NextCloudEventTypeSchema = z
  .object({
    id: z.string(),
    name: z.string(),
    description: z.string().exactOptional(),
    category: z.string().exactOptional(),
    path: z.string(),
  })
  .meta({ ref: 'NextCloudEventType' })

export type NextCloudEventType = z.infer<typeof NextCloudEventTypeSchema>

export const GoogleCalendarEntrySchema = z
  .object({
    id: z.string(),
    summary: z.string(),
    primary: z.boolean().default(false).exactOptional(),
  })
  .meta({ ref: 'GoogleCalendarEntry' })

export type GoogleCalendarEntry = z.infer<typeof GoogleCalendarEntrySchema>

export const GoogleDriveFileSchema = z
  .object({
    id: z.string(),
    name: z.string(),
    mime_type: z.string(),
    is_folder: z.boolean().default(false).exactOptional(),
  })
  .meta({ ref: 'GoogleDriveFile' })

export type GoogleDriveFile = z.infer<typeof GoogleDriveFileSchema>

export const GoogleDriveFilesResponseSchema = z
  .object({ files: z.array(GoogleDriveFileSchema), next_page_token: z.string().exactOptional() })
  .meta({ ref: 'GoogleDriveFilesResponse' })

export type GoogleDriveFilesResponse = z.infer<typeof GoogleDriveFilesResponseSchema>

export const SharedDriveEntrySchema = z
  .object({ id: z.string(), name: z.string() })
  .meta({ ref: 'SharedDriveEntry' })

export type SharedDriveEntry = z.infer<typeof SharedDriveEntrySchema>

export const GithubRepoEntrySchema = z
  .object({ full_name: z.string(), name: z.string(), owner: z.string(), private: z.boolean() })
  .meta({ ref: 'GithubRepoEntry' })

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
  .meta({ ref: 'HubProjectSlug' })

export type HubProjectSlug = z.infer<typeof HubProjectSlugSchema>

export const PublishDraftBodySchema = z
  .object({
    slug: HubProjectSlugSchema,
    name: z.string(),
    summary: z.string(),
    readme: z.string().exactOptional(),
  })
  .meta({ ref: 'PublishDraftBody' })

export type PublishDraftBody = z.infer<typeof PublishDraftBodySchema>

export const PublishScriptBodySchema = z
  .object({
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
  .meta({ ref: 'PublishScriptBody' })

export type PublishScriptBody = z.infer<typeof PublishScriptBodySchema>

export const PublishFlowInnerSchema = z
  .object({
    summary: z.string(),
    description: z.string().exactOptional(),
    value: z.object({}),
    schema: z.object({}).exactOptional(),
  })
  .meta({ ref: 'PublishFlowInner' })

export type PublishFlowInner = z.infer<typeof PublishFlowInnerSchema>

export const PublishFlowBodySchema = z
  .object({
    flow: PublishFlowInnerSchema,
    apps: z.array(z.string()),
    path: z.string().exactOptional(),
    source_path: z.string().exactOptional(),
    project_slug: HubProjectSlugSchema,
  })
  .meta({ ref: 'PublishFlowBody' })

export type PublishFlowBody = z.infer<typeof PublishFlowBodySchema>

export const PublishAppBodySchema = z
  .object({
    app: z.object({}),
    apps: z.array(z.string()),
    description: z.string().exactOptional(),
    summary: z.string(),
    path: z.string().exactOptional(),
    source_path: z.string().exactOptional(),
    project_slug: HubProjectSlugSchema,
  })
  .meta({ ref: 'PublishAppBody' })

export type PublishAppBody = z.infer<typeof PublishAppBodySchema>

export const PublishRawAppBodySchema = z
  .object({
    raw: z.string(),
    apps: z.array(z.string()),
    description: z.string().exactOptional(),
    summary: z.string(),
    path: z.string().exactOptional(),
    source_path: z.string().exactOptional(),
    project_slug: HubProjectSlugSchema,
  })
  .meta({ ref: 'PublishRawAppBody' })

export type PublishRawAppBody = z.infer<typeof PublishRawAppBodySchema>

export const RecordingBodySchema = z
  .object({ recording: z.object({}).exactOptional(), project_slug: HubProjectSlugSchema })
  .meta({ ref: 'RecordingBody' })

export type RecordingBody = z.infer<typeof RecordingBodySchema>

export const PipelineRecordingBodySchema = z
  .object({ recording: z.object({}).exactOptional() })
  .meta({ ref: 'PipelineRecordingBody' })

export type PipelineRecordingBody = z.infer<typeof PipelineRecordingBodySchema>

export const ProjectLogoBodySchema = z
  .object({
    logo: z
      .object({
        b64: z
          .string()
          .meta({ description: 'base64-encoded image bytes (decoded size max 512KB)' }),
        mime: z.enum(['image/png', 'image/svg+xml']),
      })
      .nullable()
      .meta({ description: "the logo to set, or null to clear the project's current logo" }),
  })
  .meta({ ref: 'ProjectLogoBody' })

export type ProjectLogoBody = z.infer<typeof ProjectLogoBodySchema>

export const PublishResourceTypeBodySchema = z
  .object({
    name: z.string(),
    schema: z.object({}).exactOptional(),
    description: z.string().exactOptional(),
    project_slug: HubProjectSlugSchema,
  })
  .meta({ ref: 'PublishResourceTypeBody' })

export type PublishResourceTypeBody = z.infer<typeof PublishResourceTypeBodySchema>

export const PublishResourceBodySchema = z
  .object({ path: z.string(), resource_type: z.string() })
  .meta({ ref: 'PublishResourceBody' })

export type PublishResourceBody = z.infer<typeof PublishResourceBodySchema>

export const PublishResourcesBodySchema = z
  .object({ resources: z.array(PublishResourceBodySchema), project_slug: HubProjectSlugSchema })
  .meta({ ref: 'PublishResourcesBody' })

export type PublishResourcesBody = z.infer<typeof PublishResourcesBodySchema>

export const PublishTriggerBodySchema = z
  .object({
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
  .meta({ ref: 'PublishTriggerBody' })

export type PublishTriggerBody = z.infer<typeof PublishTriggerBodySchema>

export const PublishTriggersBodySchema = z
  .object({ triggers: z.array(PublishTriggerBodySchema), project_slug: HubProjectSlugSchema })
  .meta({ ref: 'PublishTriggersBody' })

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
  .meta({ ref: 'PublishMigrationBody' })

export type PublishMigrationBody = z.infer<typeof PublishMigrationBodySchema>

export const PublishMigrationsBodySchema = z
  .object({ migrations: z.array(PublishMigrationBodySchema), project_slug: HubProjectSlugSchema })
  .meta({ ref: 'PublishMigrationsBody' })

export type PublishMigrationsBody = z.infer<typeof PublishMigrationsBodySchema>

export const GetDraftParamsSchema = resolver(z.stringbool())
export const IncludeDraftOnlyParamsSchema = resolver(z.stringbool())
export const IdParamsSchema = resolver(z.string())
export const KeyParamsSchema = resolver(z.string())
export const DangerouslyRevealSecretsParamsSchema = resolver(z.stringbool())
export const WorkspaceIdParamsSchema = resolver(z.string())
export const SkipCiTestsParamsSchema = resolver(z.stringbool())
export const TablePreviewS3ResourcePathParamsSchema = resolver(z.string())
export const TablePreviewCsvHasHeaderParamsSchema = resolver(z.stringbool())
export const TablePreviewFiltersParamsSchema = resolver(z.string())
export const HubPublishFolderParamsSchema = resolver(z.string())
export const PublicationNameParamsSchema = resolver(z.string())
export const VersionIdParamsSchema = resolver(
  z.preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.number(),
  ),
)
export const TokenParamsSchema = resolver(z.string())
export const AccountIdParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  ),
)
export const ClientNameParamsSchema = resolver(z.string())
export const ScriptPathParamsSchema = resolver(z.string())
export const ScriptHashParamsSchema = resolver(z.string())
export const JobIdParamsSchema = resolver(z.uuid())
export const PathParamsSchema = resolver(z.string())
export const GcpProjectIdParamsSchema = resolver(z.string())
export const S3SigParamsSchema = resolver(z.string())
export const S3ExpParamsSchema = resolver(z.string())
export const CustomPathParamsSchema = resolver(z.string())
export const SdkConsentParamsSchema = resolver(z.stringbool())
export const PathIdParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  ),
)
export const PathVersionParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  ),
)
export const NameParamsSchema = resolver(z.string())
export const PageParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  ),
)
export const PerPageParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  ),
)
export const JobTriggerKindParamsSchema = resolver(z.string())
export const OrderDescParamsSchema = resolver(z.stringbool())
export const CreatedByParamsSchema = resolver(z.string())
export const LabelParamsSchema = resolver(z.string())
export const WorkerParamsSchema = resolver(z.string())
export const ParentJobParamsSchema = resolver(z.uuid())
export const WorkerTagParamsSchema = resolver(z.string())
export const CacheTtlParamsSchema = resolver(z.string())
export const RunRetryParamsSchema = resolver(z.string())
export const NewJobIdParamsSchema = resolver(z.uuid())
export const IncludeHeaderParamsSchema = resolver(z.string())
export const QueueLimitParamsSchema = resolver(z.string())
export const SkipPreprocessorParamsSchema = resolver(z.stringbool())
export const PayloadParamsSchema = resolver(z.string())
export const ScriptStartPathParamsSchema = resolver(z.string())
export const SchedulePathParamsSchema = resolver(z.string())
export const TriggerPathParamsSchema = resolver(z.string())
export const ScriptExactPathParamsSchema = resolver(z.string())
export const ScriptExactHashParamsSchema = resolver(z.string())
export const CreatedBeforeParamsSchema = resolver(z.iso.datetime({ offset: true }))
export const CreatedAfterParamsSchema = resolver(z.iso.datetime({ offset: true }))
export const StartedBeforeParamsSchema = resolver(z.iso.datetime({ offset: true }))
export const StartedAfterParamsSchema = resolver(z.iso.datetime({ offset: true }))
export const BeforeParamsSchema = resolver(z.iso.datetime({ offset: true }))
export const CompletedBeforeParamsSchema = resolver(z.iso.datetime({ offset: true }))
export const CompletedAfterParamsSchema = resolver(z.iso.datetime({ offset: true }))
export const CreatedAfterQueueParamsSchema = resolver(z.iso.datetime({ offset: true }))
export const CreatedBeforeQueueParamsSchema = resolver(z.iso.datetime({ offset: true }))
export const SuccessParamsSchema = resolver(z.stringbool())
export const ScheduledForBeforeNowParamsSchema = resolver(z.stringbool())
export const SuspendedParamsSchema = resolver(z.stringbool())
export const RunningParamsSchema = resolver(z.stringbool())
export const AllowWildcardsParamsSchema = resolver(z.stringbool())
export const ArgsFilterParamsSchema = resolver(z.string())
export const TagParamsSchema = resolver(z.string())
export const ResultFilterParamsSchema = resolver(z.string())
export const AfterParamsSchema = resolver(z.iso.datetime({ offset: true }))
export const UsernameParamsSchema = resolver(z.string())
export const OperationParamsSchema = resolver(z.string())
export const ResourceNameParamsSchema = resolver(z.string())
export const ActionKindParamsSchema = resolver(z.enum(['Create', 'Update', 'Delete', 'Execute']))
export const JobKindsParamsSchema = resolver(z.string())
export const RunnableIdParamsSchema = resolver(z.string())
export const RunnableTypeQueryParamsSchema = resolver(RunnableTypeSchema)
export const InputIdParamsSchema = resolver(z.string())
export const GetStartedParamsSchema = resolver(z.stringbool())
export const ConcurrencyIdParamsSchema = resolver(z.string())
export const RunnableKindParamsSchema = resolver(z.enum(['script', 'flow']))

export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
export const CookieAuthSecurityScheme = { type: 'apiKey', in: 'cookie', name: 'token' }
