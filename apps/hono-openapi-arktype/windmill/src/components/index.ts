import { resolver } from 'hono-openapi'
import { type, scope } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AssetKindSchema = type(
  "'s3object' | 'resource' | 'ducklake' | 'datatable' | 'volume' | 'dbt'",
).configure({ ref: 'AssetKind' })

export type AssetKind = typeof AssetKindSchema.infer

export const DbtAssetProvenanceSchema = type({
  unique_id: type('string').describe("dbt's own node id, e.g. `model.jaffle_shop.customers`."),
  resource_type: "'model' | 'snapshot' | 'seed' | 'source'",
  'materialized?': type('string').describe(
    "dbt's own word (`table`, `view`, `incremental`, `snapshot`).",
  ),
  'materialize_strategy?': type('string').describe(
    'The Windmill write strategy it maps to, absent for `view` and `ephemeral`, which have none.',
  ),
  'tags?': 'string[]',
  'description?': 'string',
  'data_tests?': type(
    type({
      kind: type('string').describe(
        "One of the four generic tests, or a package test's namespaced name (`dbt_utils.accepted_range`).",
      ),
      'column?': 'string',
      'args?': 'unknown',
      'severity?': type('string').describe(
        "Lowercased. dbt's severity decides whether a failure fails the run.",
      ),
    }),
  ).array(),
  'columns?': type('unknown').describe(
    'Declared column metadata (name -> description) — what `manifest.json` carries, which is only the columns an author wrote down. Omitted when the caller cannot read the script.',
  ),
  'column_schema?': type(
    type({
      name: 'string',
      'type?': type('string').describe(
        'The declared type where `schema.yml` gives one, else the inferred one. Omitted when neither is known.',
      ),
    }),
  )
    .array()
    .describe(
      "Every column of the relation, typed and in the order the model produces them, from the engine's static analysis. Present only for a project that opted into it, and gated like `columns` and the model's SQL: a full column list is the shape of what the author wrote.",
    ),
  'freshness?': type('unknown').describe(
    "A source's declared freshness policy, for the staleness chip.",
  ),
  'raw_code?': type('string').describe(
    "The model's SQL as written, at the deploy this graph belongs to. Omitted when the caller cannot read the script.",
  ),
  'original_file_path?': type('string').describe(
    'Its path inside the dbt project, e.g. `models/staging/stg_orders.sql`.',
  ),
})
  .describe(
    'What dbt says about the model, snapshot, seed or source that produces (or, for a source, is read at) this relation. A dbt project is one runnable node with many model assets, so per-model metadata belongs here rather than on the script.',
  )
  .configure({ ref: 'DbtAssetProvenance' })

export type DbtAssetProvenance = typeof DbtAssetProvenanceSchema.infer

export const AssetUsageKindSchema = type("'script' | 'flow' | 'job'").configure({
  ref: 'AssetUsageKind',
})

export type AssetUsageKind = typeof AssetUsageKindSchema.infer

export const AssetUsageAccessTypeSchema = type("'r' | 'w' | 'rw' | null").configure({
  ref: 'AssetUsageAccessType',
})

export type AssetUsageAccessType = typeof AssetUsageAccessTypeSchema.infer

export const AssetGraphSchema = type({
  assets: type(
    type({
      kind: AssetKindSchema,
      path: 'string',
      'fork_materialization?': type("'fork' | 'deferred'").describe(
        "Fork workspaces only — 'fork' when this ducklake asset was materialized in the fork itself, 'deferred' when reads fall back to the parent workspace's current table via a defer view. Omitted otherwise.",
      ),
      'dbt?': DbtAssetProvenanceSchema,
    }),
  ).array(),
  runnables: type(
    type({
      path: 'string',
      usage_kind: AssetUsageKindSchema,
      'in_pipeline?': type('boolean').describe(
        'True iff the script is a pipeline member (deployed with `// pipeline`). Omitted when false.',
      ),
      'macros?': type(
        type({
          name: 'string',
          params: type('string').describe('verbatim parameter list'),
          is_table: 'boolean',
        }),
      )
        .array()
        .describe(
          'Macros this script provides to the workspace registry (deployed `// macros` library). Omitted when empty.',
        ),
      'dbt?': type({ model_count: 'number.integer' }).describe(
        'Set on a `dbt` script, which owns a whole project rather than a single output. Omitted otherwise.',
      ),
    }),
  ).array(),
  edges: type(
    type({
      runnable_path: 'string',
      runnable_kind: AssetUsageKindSchema,
      asset_kind: AssetKindSchema,
      asset_path: 'string',
      'access_type?': AssetUsageAccessTypeSchema,
    }),
  ).array(),
  triggers: type(
    type(
      type({
        trigger_kind: "'asset'",
        asset_kind: AssetKindSchema,
        asset_path: 'string',
        runnable_kind: AssetUsageKindSchema,
        runnable_path: 'string',
      }).describe('Asset trigger edge (`// on <asset>`)'),
    ).or(
      type({
        trigger_kind:
          "'schedule' | 'email' | 'kafka' | 'mqtt' | 'nats' | 'postgres' | 'sqs' | 'gcp'",
        path: 'string',
        runnable_kind: AssetUsageKindSchema,
        runnable_path: 'string',
      }).describe(
        "Native trigger edge (schedule, email, kafka, ...). `path` is the trigger row's path.",
      ),
    ),
  ).array(),
  'macro_edges?': type(
    type({
      lib_path: 'string',
      consumer_path: 'string',
      macro_names: 'string[]',
      via_use: 'boolean',
    }),
  )
    .array()
    .describe(
      'Macro-library → consumer edges (deploy-recorded call detection plus `// use`). Omitted when empty.',
    ),
  'test_edges?': type(
    type({
      producer_kind: AssetUsageKindSchema,
      producer_path: 'string',
      runnable_kind: AssetUsageKindSchema,
      runnable_path: 'string',
      asset_kind: AssetKindSchema,
      asset_path: 'string',
    }),
  )
    .array()
    .describe(
      'Ordering-only "must-run-after" edges — a `// data_test relationships` (or custom test reading a pipeline asset) requires the referenced asset\'s producer to run before the tested script. Not a data-consumption edge; fed into the cascade topo-sort so cold runs order correctly. Omitted when empty.',
    ),
  'dbt_edges?': type(type({ from_asset_path: 'string', to_asset_path: 'string' }))
    .array()
    .describe(
      "`ref()` lineage BETWEEN two dbt models, in the terms the canvas draws — the relations, not dbt's node ids. Without it every model hangs off the one dbt runnable and the project reads as a flat fan-out. Omitted when empty.",
    ),
  'dbt_snapshot_job?': type('string.uuid').describe(
    "The job whose own snapshot the dbt half was resolved from, when one was asked for and found. A run page polls the graph while its job runs, because a dynamic descriptor's snapshot is written mid-run, and this is what tells it to stop. Omitted when the answer came from the version's deployed graph.",
  ),
  'dbt_graph_ingested_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'When the dbt half on screen was parsed, for a graph pinned to a job. What the dbt editor labels its provenance with — "parsed from the editor at 14:32" against "as of last deploy" — since the two are drawn identically and the ambiguity would otherwise just move into the editor. Omitted for the unpinned workspace graph, which spans every project and so has no one time.',
  ),
}).configure({ ref: 'AssetGraph' })

export type AssetGraph = typeof AssetGraphSchema.infer

export const DbtColumnLineageSchema = type({
  edges: type(
    type({
      from_asset_path: 'string',
      from_column: 'string',
      to_asset_path: 'string',
      to_column: 'string',
      kind: type('string').describe(
        "dbt's own word for how the value travelled — `copy` (passthrough) or `mod` (transformed). Not an enum: the engine treats the set as open.",
      ),
    }),
  ).array(),
  truncated: type('boolean').describe(
    'The component reaches further than `edges`, which holds the part nearest the asked-for relations. A trace that stops short is otherwise indistinguishable from one that ends.',
  ),
})
  .describe(
    "The direct column-to-column lineage the asked-for relations' columns sit in — the connected component around them — in the terms the canvas draws: relations and columns, never dbt's node ids.",
  )
  .configure({ ref: 'DbtColumnLineage' })

export type DbtColumnLineage = typeof DbtColumnLineageSchema.infer

export const UserDraftOverlaySchema = type({
  is_draft: 'boolean',
  'draft_saved_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'draft_base?': type('string').describe(
    'The deployed version the draft forked from, as text whatever the\nkind (script hash, flow version id, app version id). Compare to the\ndeployed head to tell a draft that is behind. Absent when there is\nno draft or it was never forked from a deploy.\n',
  ),
  'no_deployed?': 'boolean',
  'draft?': 'unknown',
  'other_drafts_users?': type(
    type({
      'username?': type('string | null').describe(
        'Workspace username of the draft owner. `null` represents\nthe legacy workspace-level (NULL-email) row. Emails never\nleave the server.\n',
      ),
      draft_saved_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'When this user\'s draft was last saved (`draft.created_at`),\nsurfaced in the fork modal as "Last updated".\n',
      ),
    }),
  )
    .array()
    .describe(
      'Other workspace users (and the legacy NULL-email row, if any)\nwith a saved draft at the same path. Populated only on the\nauthed user\'s "get by path" responses for kinds the editor\nsurfaces a fork banner for (script, flow, app, raw_app).\nEmpty / omitted for kinds without that UI.\n',
    ),
})
  .describe(
    'Overlay fields added to every "get by path" response that accepts\nthe `get_draft` query parameter. The deployed payload is sent\nuntouched in the response body; the authed user\'s saved draft\nfor this path — whatever shape the editor wrote — is attached\nas the sibling `draft` field when `get_draft=true` and a draft\nexists. The frontend pairs the two to present diff / reset /\ndiscard UI; the server never merges them.\n\nWhen `no_deployed=true` there is no deployed row at this path —\nthe response body is a best-effort stand-in synthesized from\nthe draft, and only `draft` is canonical. Callers should disable\n"diff vs deployed" UI in that case.\n',
  )
  .configure({ ref: 'UserDraftOverlay' })

export type UserDraftOverlay = typeof UserDraftOverlaySchema.infer

export const UserDraftItemKindSchema = type
  .enumerated(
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
  )
  .describe(
    'Closed set of item kinds a user can autosave as a draft. Mirrors the\nPostgres `DRAFT_KIND` enum and the backend `UserDraftItemKind`.\n',
  )
  .configure({ ref: 'UserDraftItemKind' })

export type UserDraftItemKind = typeof UserDraftItemKindSchema.infer

export const DraftItemRefSchema = type({ kind: UserDraftItemKindSchema, path: 'string' }).configure(
  { ref: 'DraftItemRef' },
)

export type DraftItemRef = typeof DraftItemRefSchema.infer

export const StaticTransformSchema = type({
  'value?': type('unknown').describe(
    "The static value. For resources, use format '$res:path/to/resource'",
  ),
  type: "'static'",
})
  .describe(
    "Static value passed directly to the step. Use for hardcoded values or resource references like '$res:path/to/resource'",
  )
  .configure({ ref: 'StaticTransform' })

export type StaticTransform = typeof StaticTransformSchema.infer

export const JavascriptTransformSchema = type({
  expr: type('string').describe(
    'JavaScript expression returning the value. Available variables - results (object with all previous step results), flow_input (flow inputs), flow_input.iter (in loops)',
  ),
  type: "'javascript'",
})
  .describe(
    "JavaScript expression evaluated at runtime. Can reference previous step results via 'results.step_id' or flow inputs via 'flow_input.property'. Inside for loops, use 'flow_input.iter.value' for the current iteration value (in while loops it equals 'flow_input.iter.index')",
  )
  .configure({ ref: 'JavascriptTransform' })

export type JavascriptTransform = typeof JavascriptTransformSchema.infer

export const AiTransformSchema = type({ type: "'ai'" })
  .describe(
    'Value resolved by the AI runtime for this input. The AI engine decides how to satisfy the parameter.',
  )
  .configure({ ref: 'AiTransform' })

export type AiTransform = typeof AiTransformSchema.infer

export const InputTransformSchema = type(
  type(type(StaticTransformSchema).and({ type: "'static'" })).or(
    type(JavascriptTransformSchema).and({ type: "'javascript'" }),
  ),
)
  .or(type(AiTransformSchema).and({ type: "'ai'" }))
  .describe(
    'Maps input parameters for a step. Can be a static value or a JavaScript expression that references previous results or flow inputs',
  )
  .configure({ ref: 'InputTransform' })

export type InputTransform = typeof InputTransformSchema.infer

export const RawScriptSchema = type({
  input_transforms: type({ '[string]': InputTransformSchema }).describe(
    "Map of parameter names to their values (static or JavaScript expressions). These become the script's input arguments",
  ),
  content: type('string').describe("The script source code. Should export a 'main' function"),
  language: type
    .enumerated(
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
    )
    .describe('Programming language for this script'),
  'path?': type('string').describe('Optional path for saving this script'),
  'lock?': type('string').describe('Lock file content for dependencies'),
  type: "'rawscript'",
  'tag?': type('string').describe('Worker group tag for execution routing'),
  'concurrent_limit?': type('number').describe('Maximum concurrent executions of this script'),
  'concurrency_time_window_s?': type('number').describe('Time window for concurrent_limit'),
  'on_concurrency_limit?': type("'queue' | 'fail'").describe(
    'What a run of this step does when its concurrency limit is reached. `queue` (default) re-queues it to a later slot, `fail` ends it immediately as failed.',
  ),
  'custom_concurrency_key?': type('string').describe(
    'Custom key for grouping concurrent executions',
  ),
  'is_trigger?': type('boolean').describe(
    'If true, this script is a trigger that can start the flow',
  ),
  'assets?': type(
    type({
      path: type('string').describe('Path to the asset'),
      kind: type("'s3object' | 'resource' | 'ducklake' | 'datatable' | 'volume' | 'dbt'").describe(
        'Type of asset',
      ),
      'access_type?': type("'r' | 'w' | 'rw' | null").describe('Access level for this asset'),
      'alt_access_type?': type("'r' | 'w' | 'rw' | null").describe('Alternative access level'),
    }),
  )
    .array()
    .describe('External resources this script accesses (S3 objects, resources, etc.)'),
})
  .describe(
    "Inline script with code defined directly in the flow. Use 'bun' as default language if unspecified. The script receives arguments from input_transforms",
  )
  .configure({ ref: 'RawScript' })

export type RawScript = typeof RawScriptSchema.infer

export const PathScriptSchema = type({
  input_transforms: type({ '[string]': InputTransformSchema }).describe(
    "Map of parameter names to their values (static or JavaScript expressions). These become the script's input arguments",
  ),
  path: type('string').describe(
    "Path to the script in the workspace (e.g., 'f/scripts/send_email')",
  ),
  'hash?': type('string').describe('Optional specific version hash of the script to use'),
  type: "'script'",
  'tag_override?': type('string').describe("Override the script's default worker group tag"),
  'is_trigger?': type('boolean').describe(
    'If true, this script is a trigger that can start the flow',
  ),
})
  .describe(
    'Reference to an existing script by path. Use this when calling a previously saved script instead of writing inline code',
  )
  .configure({ ref: 'PathScript' })

export type PathScript = typeof PathScriptSchema.infer

export const PathFlowSchema = type({
  input_transforms: type({ '[string]': InputTransformSchema }).describe(
    "Map of parameter names to their values (static or JavaScript expressions). These become the subflow's input arguments",
  ),
  path: type('string').describe("Path to the flow in the workspace (e.g., 'f/flows/process_user')"),
  'tag_override?': type('string').describe(
    "Override the subflow's worker group tag. Its steps run on this tag unless the subflow sets preserve_step_tags",
  ),
  type: "'flow'",
})
  .describe('Reference to an existing flow by path. Use this to call another flow as a subflow')
  .configure({ ref: 'PathFlow' })

export type PathFlow = typeof PathFlowSchema.infer

export const IdentitySchema = type({
  type: "'identity'",
  'flow?': type('boolean').describe('If true, marks this as a flow identity (special handling)'),
})
  .describe(
    'Pass-through module that returns its input unchanged. Useful for flow structure or as a placeholder',
  )
  .configure({ ref: 'Identity' })

export type Identity = typeof IdentitySchema.infer

export const ProviderConfigSchema = type({
  kind: type(
    "'openai' | 'azure_openai' | 'azure_foundry' | 'anthropic' | 'mistral' | 'deepseek' | 'googleai' | 'groq' | 'openrouter' | 'togetherai' | 'customai' | 'aws_bedrock' | 'typesafe' | 'cloudflare'",
  ).describe('Supported AI provider types'),
  resource: type('string').describe(
    "Resource reference in format '$res:{resource_path}' pointing to provider credentials",
  ),
  model: type('string').describe(
    "Model identifier (e.g., 'gpt-4', 'claude-3-opus-20240229', 'gemini-pro')",
  ),
  'reasoning_effort?': type('string').describe(
    "Provider-native reasoning effort token (e.g. 'low', 'high', 'none') for models that support extended thinking. Optional; unset leaves the provider default.",
  ),
})
  .describe('Complete AI provider configuration with resource reference and model selection')
  .configure({ ref: 'ProviderConfig' })

export type ProviderConfig = typeof ProviderConfigSchema.infer

export const ProviderTransformSchema = type(
  type(
    type({ value: ProviderConfigSchema, type: "'static'" }).describe(
      'Static provider configuration passed directly to the AI agent',
    ),
  ).or(type(JavascriptTransformSchema).and({ type: "'javascript'" })),
)
  .or(type(AiTransformSchema).and({ type: "'ai'" }))
  .describe(
    'Provider configuration - can be static (ProviderConfig), JavaScript expression, or AI-determined',
  )
  .configure({ ref: 'ProviderTransform' })

export type ProviderTransform = typeof ProviderTransformSchema.infer

export const MemoryConfigSchema = type(
  type(
    type(
      type(type({ kind: "'off'" }).describe('No conversation memory/context')).or(
        type({
          kind: "'window'",
          context_length: type('number.integer').describe(
            'Number of most recent messages to load and store. 0 turns memory off.',
          ),
        }).describe(
          "Keeps the most recent messages of the memory named by the run's memory id (or the step's\n`memory_id`). Without a memory id the agent runs without memory.\n",
        ),
      ),
    ).or(
      type({
        kind: "'compaction'",
        'context_window?': type('number.integer').describe(
          'Overrides the context window looked up from the model, in tokens. Only a model\nWindmill does not know needs one; those fall back to 128000.\n',
        ),
      }).describe(
        "Keeps the whole memory named by the run's memory id (or the step's `memory_id`), replacing\nits older part with a summary as the conversation approaches the model's context window.\nWithout a memory id the agent runs without memory, and compaction bounds the run's own loop.\n",
      ),
    ),
  ).or(
    type({
      kind: "'auto'",
      'context_length?': type('number.integer').describe(
        'Maximum number of messages to retain in context',
      ),
      'memory_id?': type('string').describe(
        'Identifier for persistent memory across agent invocations',
      ),
    }).describe(
      "Deprecated, still read as it was written: the run's memory id, else the `memory_id` here.\nThe step's own `memory_id` is not read while this kind is set; switch the kind to `window`\nto use it. Without a `context_length`, or with 0, it is `off` and reads `previous_messages`.\n",
    ),
  ),
)
  .or(
    type({
      kind: "'manual'",
      messages: type(
        type({ role: "'user' | 'assistant' | 'system'", content: 'string' }).describe(
          'A single message in conversation history',
        ),
      ).array(),
    }).describe(
      'Deprecated, still read as it was written. Move the step to `off` with `previous_messages` instead.',
    ),
  )
  .describe(
    'Managed memory, stored by Windmill and replayed with each request. The memory is named by a memory id, see `memory_id`. While it is off, a step can supply its history in `previous_messages`.',
  )
  .configure({ ref: 'MemoryConfig' })

export type MemoryConfig = typeof MemoryConfigSchema.infer

export const AiDecisionSchema = type({
  input_transforms: type({
    provider: ProviderTransformSchema,
    state: InputTransformSchema.describe(
      'What the questions are asked about: a string, an object or an array of strings.\nAn object with descriptive keys holding only what the questions need works best.\nExample: { message: flow_input.message, plan: results.a.plan }\n',
    ),
    questions: InputTransformSchema.describe(
      "Object mapping each question name to { type, instructions, criteria }, where type is:\n- 'choice': criteria maps each option to its description (up to 255); the answer\n  has choice, probabilities and confidence\n- 'score': criteria is an ordered array of 2 to 10 level descriptions; the answer\n  has score, legend, probabilities and confidence\n- 'noul': yes/no, criteria optionally { true, false } descriptions; the answer has\n  noul, the probability of yes (0 to 1)\nExample: { intent: { type: 'choice', instructions: 'What does the customer want?',\ncriteria: { refund: 'Money back', bug: 'Something is broken' } } }\n",
    ),
  }).describe('Input parameters for the decision mapped to their values'),
  type: "'aidecision'",
  'tag?': type('string').describe(
    "Worker group tag for execution routing. If not set, the step runs on the flow's tag (default `flow`)",
  ),
})
  .describe(
    "AI decision step: one call to a decision model (TypeSafe's Jev, Cloudflare's\nJev-compatible Clef, or OpenAI's or Gemini's Decisions API) that answers typed questions about a\nstate with calibrated probabilities, instead of generating text.\nPrefer it over an AI agent to classify, route, score or check something: it is fast,\ncheap and its answers are structured. Its result is { output: { <question name>: answer },\nmodel, usage }, so a later step reads e.g. results.<id>.output.intent.choice. To route on\nthe answers, follow it with a branchone whose branch exprs read\nresults.<id>.output.<question>.choice. Usable as an AI agent tool, where the calling agent\nsupplies the state.\n",
  )
  .configure({ ref: 'AiDecision' })

export type AiDecision = typeof AiDecisionSchema.infer

export const StopAfterIfSchema = type({
  'skip_if_stopped?': type('boolean').describe(
    'If true, following steps are skipped when this condition triggers',
  ),
  expr: type('string').describe(
    "JavaScript expression evaluated after the module runs. Can use 'result' (step's result) or 'flow_input'. Return true to stop",
  ),
  'error_message?': type('string | null').describe(
    'Custom error message when stopping with an error. Mutually exclusive with skip_if_stopped. If set to a non-empty string, the flow stops with this error. If empty string, a default error message is used. If null or omitted, no error is raised.',
  ),
  'error_include_result?': type('boolean').describe(
    "When stopping with an error (error_message set), embed the stopping step's own result inside the raised error object (as error.result) instead of discarding it. The top-level result stays { error }. Defaults to false.",
  ),
})
  .describe('Early termination condition for a module')
  .configure({ ref: 'StopAfterIf' })

export type StopAfterIf = typeof StopAfterIfSchema.infer

export const RetrySchema = type({
  'constant?': type({
    'attempts?': type('number.integer').describe('Number of retry attempts'),
    'seconds?': type('number.integer').describe('Seconds to wait between retries'),
  }).describe('Retry with constant delay between attempts'),
  'exponential?': type({
    'attempts?': type('number.integer').describe('Number of retry attempts'),
    'multiplier?': type('number.integer').describe('Multiplier for exponential backoff'),
    'seconds?': type('number.integer >= 1').describe(
      'Base of the exponential (seconds); the n-th retry waits multiplier × seconds^n, where n counts constant retries too',
    ),
    'random_factor?': type('number.integer >= 0 & number.integer <= 100').describe(
      'Random jitter percentage (0-100) to avoid thundering herd',
    ),
  }).describe('Retry with exponential backoff: the n-th retry waits multiplier × seconds^n'),
  'retry_if?': type({
    expr: type('string').describe(
      "JavaScript expression that returns true to retry. Has access to 'result' and 'error' variables",
    ),
  }).describe('Conditional retry based on error or result'),
})
  .describe('Retry configuration for failed module executions')
  .configure({ ref: 'Retry' })

export type Retry = typeof RetrySchema.infer

export const FlowModuleSchema = scope({
  StopAfterIfSchema: StopAfterIfSchema,
  InputTransformSchema: InputTransformSchema,
  RetrySchema: RetrySchema,
  RawScriptSchema: RawScriptSchema,
  PathScriptSchema: PathScriptSchema,
  PathFlowSchema: PathFlowSchema,
  IdentitySchema: IdentitySchema,
  AiDecisionSchema: AiDecisionSchema,
  ProviderTransformSchema: ProviderTransformSchema,
  MemoryConfigSchema: MemoryConfigSchema,
  JavascriptTransformSchema: JavascriptTransformSchema,
  AiTransformSchema: AiTransformSchema,
  FlowModuleSchema: [
    {
      id: [
        'string',
        '@',
        "Unique identifier for this step. Used to reference results via 'results.step_id'. Must be a valid identifier (alphanumeric, underscore, hyphen)",
      ],
      value: 'FlowModuleValueSchema',
      'stop_after_if?': [
        'StopAfterIfSchema',
        '@',
        'Early termination condition evaluated after this step completes',
      ],
      'stop_after_all_iters_if?': [
        'StopAfterIfSchema',
        '@',
        'For loops only - early termination condition evaluated after all iterations complete',
      ],
      'skip_if?': [
        {
          expr: [
            'string',
            '@',
            "JavaScript expression that returns true to skip. Can use 'flow_input' or 'results.<step_id>'",
          ],
        },
        '@',
        'Conditionally skip this step based on previous results or flow inputs',
      ],
      'sleep?': [
        'InputTransformSchema',
        '@',
        'Delay after this step completes, before the next step starts (in seconds or as expression)',
      ],
      'cache_ttl?': ['number', '@', "Cache duration in seconds for this step's results"],
      'cache_ignore_s3_path?': 'boolean',
      'timeout?': [
        'InputTransformSchema',
        '@',
        'Maximum execution time in seconds (static value or expression)',
      ],
      'delete_after_secs?': [
        'number.integer',
        '@',
        "If set, delete the step's args, result and logs after this many seconds following job completion",
      ],
      'summary?': ['string', '@', 'Short description of what this step does'],
      'mock?': [
        {
          'enabled?': ['boolean', '@', 'If true, return mock value instead of executing'],
          'return_value?': ['unknown', '@', 'Value to return when mocked'],
          'preview_only?': [
            'boolean',
            '@',
            'If true, the mock applies only to runs started as a flow preview (from the editor, and every job under it, subflows included). Absent or false, it applies to every run.',
          ],
        },
        '@',
        'Mock configuration for testing without executing the actual step',
      ],
      'suspend?': [
        {
          'required_events?': [
            'number.integer',
            '@',
            'Number of approvals required before continuing',
          ],
          'timeout?': [
            'number.integer',
            '@',
            'Timeout in seconds before auto-continuing or canceling',
          ],
          'resume_form?': [
            { 'schema?': [{}, '@', 'JSON Schema for the resume form'] },
            '@',
            'Form schema for collecting input when resuming',
          ],
          'user_auth_required?': ['boolean', '@', 'If true, only authenticated users can approve'],
          'user_groups_required?': [
            'InputTransformSchema',
            '@',
            'Expression or list of groups that can approve',
          ],
          'self_approval_disabled?': [
            'boolean',
            '@',
            'If true, the user who started the flow cannot approve',
          ],
          'hide_cancel?': ['boolean', '@', 'If true, hide the cancel button on the approval form'],
          'continue_on_disapprove_timeout?': [
            'boolean',
            '@',
            'If true, continue flow on timeout instead of canceling',
          ],
          'skin?': [
            "'detailed' | 'minimal'",
            '@',
            "How the approval request is presented, on the approval page and in Slack/Teams approval messages. 'detailed' (used when unset) shows the flow details (arguments, graph, approvers); 'minimal' shows only the request: the step description, form and approve/reject actions",
          ],
          'show_on_home?': [
            'boolean',
            '@',
            'If true, a run waiting on this step is listed on the Home page of each user who can approve it. Leave unset when the approval request is sent through another channel (Slack, Discord, email), so it does not sit there unanswered',
          ],
        },
        '@',
        'Configuration for approval/resume steps that wait for user input',
      ],
      'priority?': ['number', '@', 'Execution priority for this step (higher numbers run first)'],
      'continue_on_error?': ['boolean', '@', 'If true, flow continues even if this step fails'],
      'job_token_scopes?': [
        'string[] | null',
        '@',
        "Scopes the token of this step's jobs is restricted to (domain:action[:resource], e.g. oidc:write), on top of the flow's own restriction: a step can only narrow it. Applies to everything the step runs (loop and branch bodies, AI agent tools).",
      ],
      'retry?': ['RetrySchema', '@', 'Retry configuration if this step fails'],
      'debouncing?': [
        {
          'debounce_delay_s?': [
            'number.integer',
            '@',
            "Delay in seconds to debounce this step's executions across flow runs",
          ],
          'debounce_key?': [
            'string',
            '@',
            'Expression to group debounced executions. Supports $workspace and $args[name]. Default: $workspace/flow/<flow_path>-<step_id>',
          ],
          'debounce_args_to_accumulate?': [
            'string[]',
            '@',
            'Array-type arguments to accumulate across debounced executions',
          ],
          'max_total_debouncing_time?': [
            'number.integer',
            '@',
            'Maximum total time in seconds before forced execution',
          ],
          'max_total_debounces_amount?': [
            'number.integer',
            '@',
            'Maximum number of debounces before forced execution',
          ],
        },
        '@',
        'Debounce configuration for this step (EE only)',
      ],
    },
    '@',
    'A single step in a flow. Can be a script, subflow, loop, or branch',
  ],
  BranchAllSchema: [
    {
      branches: [
        [
          {
            'summary?': ['string', '@', "Short description of this branch's purpose"],
            'skip_failure?': [
              'boolean',
              '@',
              "If true, failure in this branch doesn't fail the entire flow",
            ],
            modules: ['FlowModuleSchema[]', '@', 'Steps to execute in this branch'],
          },
          '[]',
        ],
        '@',
        'Array of branches that all execute (either in parallel or sequentially)',
      ],
      type: "'branchall'",
      'parallel?': [
        'boolean',
        '@',
        'If true, all branches execute concurrently. If false, they execute sequentially',
      ],
      'parallelism?': [
        'InputTransformSchema',
        '@',
        'Maximum number of branches running at once when parallel=true. Can be static number or expression',
      ],
    },
    '@',
    'Parallel branching where all branches execute simultaneously. Unlike BranchOne, all branches run regardless of conditions. Useful for executing independent tasks concurrently',
  ],
  BranchOneSchema: [
    {
      branches: [
        [
          {
            'summary?': ['string', '@', 'Short description of this branch condition'],
            expr: [
              'string',
              '@',
              "JavaScript expression that returns boolean. Can use 'results.step_id' or 'flow_input'. First true expr wins",
            ],
            modules: ['FlowModuleSchema[]', '@', "Steps to execute if this branch's expr is true"],
          },
          '[]',
        ],
        '@',
        'Array of branches to evaluate in order. The first branch with expr evaluating to true executes',
      ],
      default: ['FlowModuleSchema[]', '@', 'Steps to execute if no branch expressions match'],
      type: "'branchone'",
    },
    '@',
    'Conditional branching where only the first matching branch executes. Branches are evaluated in order, and the first one with a true expression runs. If no branches match, the default branch executes',
  ],
  ForloopFlowSchema: [
    {
      modules: [
        'FlowModuleSchema[]',
        '@',
        "Steps to execute for each iteration. These can reference the iteration value via 'flow_input.iter.value'",
      ],
      iterator: [
        'InputTransformSchema',
        '@',
        "JavaScript expression that returns an array to iterate over. Can reference 'results.step_id' or 'flow_input'",
      ],
      skip_failures: [
        'boolean',
        '@',
        "If true, iteration failures don't stop the loop. Failed iterations return null",
      ],
      'failure_threshold?': [
        'InputTransformSchema',
        '@',
        "With skip_failures, the loop fails with an error named 'FailureThresholdReached' as soon as this many iterations have failed. Static number or expression (e.g. 'Math.ceil(flow_input.targets.length * 0.1)' for a percentage), evaluated once when the loop starts. A sequential loop stops at the iteration that reaches it. A parallel loop cancels the iterations no worker has picked up yet, including those held back by parallelism, while iterations already picked up finish; set parallelism to bound how many are in flight when the threshold is reached",
      ],
      type: "'forloopflow'",
      'parallel?': [
        'boolean',
        '@',
        'If true, iterations run concurrently (faster for I/O-bound operations). Use with parallelism to control concurrency',
      ],
      'parallelism?': [
        'InputTransformSchema',
        '@',
        'Maximum number of concurrent iterations when parallel=true. Limits resource usage. Can be static number or expression',
      ],
      'squash?': 'boolean',
      'iteration_label?': [
        'InputTransformSchema',
        '@',
        "Optional expression evaluated once per iteration into the label the run viewers show for it, e.g. 'flow_input.iter.value.name'. It can reference 'flow_input.iter' and 'results'. Purely informational, a failing expression leaves the iteration unlabelled and never fails it. Labels are capped at 100 characters",
      ],
    },
    '@',
    "Executes nested modules in a loop over an iterator. Inside the loop, use 'flow_input.iter.value' to access the current iteration value, and 'flow_input.iter.index' for the index. Supports parallel execution for better performance on I/O-bound operations",
  ],
  WhileloopFlowSchema: [
    {
      modules: ['FlowModuleSchema[]', '@', 'Steps to execute in each iteration'],
      skip_failures: [
        'boolean',
        '@',
        "If true, iteration failures don't stop the loop. Failed iterations return null",
      ],
      type: "'whileloopflow'",
      'parallel?': [
        'boolean',
        '@',
        'If true, iterations run concurrently (use with caution in while loops)',
      ],
      'parallelism?': [
        'InputTransformSchema',
        '@',
        'Maximum number of concurrent iterations when parallel=true',
      ],
      'squash?': 'boolean',
      'max_iterations?': [
        'number.integer >= 1',
        '@',
        "Maximum number of iterations. Checked after each iteration; when reached and stop_after_if did not stop the loop, the loop fails with an error named 'LoopExhausted'",
      ],
      'max_duration_secs?': [
        'number.integer >= 1',
        '@',
        "Maximum wall-clock seconds since the first iteration started, checked after each iteration. A running iteration is not interrupted, so the loop can exceed the limit by up to one iteration; the timeout of the body's steps caps an iteration. When reached and stop_after_if did not stop the loop, the loop fails with an error named 'LoopExhausted'",
      ],
      'failure_threshold?': [
        'InputTransformSchema',
        '@',
        "With skip_failures, the loop fails with an error named 'FailureThresholdReached' at the iteration that brings the failed iterations to this count. Static number or expression, evaluated once when the loop starts",
      ],
    },
    '@',
    "Executes nested modules repeatedly until stopped. The implicit iterator is the iteration counter, so 'flow_input.iter.value' equals 'flow_input.iter.index' (0, 1, 2, ...) and never carries state. To carry state across iterations, a step reads its own previous-iteration result via 'results.<its_own_id>' with a first-iteration fallback - the loop's stop_after_if must then be on that inner step (a plain single-step body with stop_after_if on the loop module does not resolve 'results' across iterations and never terminates); plain counters can instead be derived from 'flow_input.iter.index', which works in every configuration. stop_after_if is evaluated after each iteration - on the loop module 'result' is the last iteration's result",
  ],
  FlowModuleValueSchema: [
    [
      [
        [
          [
            [
              [
                [
                  [
                    [
                      ['RawScriptSchema', '&', { type: "'rawscript'" }],
                      '|',
                      ['PathScriptSchema', '&', { type: "'script'" }],
                    ],
                    '|',
                    ['PathFlowSchema', '&', { type: "'flow'" }],
                  ],
                  '|',
                  ['ForloopFlowSchema', '&', { type: "'forloopflow'" }],
                ],
                '|',
                ['WhileloopFlowSchema', '&', { type: "'whileloopflow'" }],
              ],
              '|',
              ['BranchOneSchema', '&', { type: "'branchone'" }],
            ],
            '|',
            ['BranchAllSchema', '&', { type: "'branchall'" }],
          ],
          '|',
          ['IdentitySchema', '&', { type: "'identity'" }],
        ],
        '|',
        ['AiAgentSchema', '&', { type: "'aiagent'" }],
      ],
      '|',
      ['AiDecisionSchema', '&', { type: "'aidecision'" }],
    ],
    '@',
    'The actual implementation of a flow step. Can be a script (inline or referenced), subflow, loop, branch, or special module type',
  ],
  AiAgentSchema: [
    {
      input_transforms: [
        {
          'provider?': 'ProviderTransformSchema',
          'output_type?': [
            'InputTransformSchema',
            '@',
            "Output format type.\nValid values: 'text' (default) - plain text response, 'image' - image generation\n",
          ],
          'user_message?': [
            'InputTransformSchema',
            '@',
            "The user's prompt/message to the AI agent. Supports variable interpolation with\nflow.input syntax. Required unless memory is off and `previous_messages` supplies\nthe prompt; image output always needs it.\n",
          ],
          'system_prompt?': [
            'InputTransformSchema',
            '@',
            "System instructions that guide the AI's behavior, persona, and response style. Optional.",
          ],
          'streaming?': [
            'InputTransformSchema',
            '@',
            'Boolean. If true, stream the AI response incrementally.\nStreaming events include: token_delta, reasoning_token_delta, tool_call, tool_call_arguments, tool_execution, tool_result\n',
          ],
          'memory?': [
            [
              [
                [
                  { value: 'MemoryConfigSchema', type: "'static'" },
                  '@',
                  'Static memory configuration passed directly to the AI agent',
                ],
                '|',
                ['JavascriptTransformSchema', '&', { type: "'javascript'" }],
              ],
              '|',
              ['AiTransformSchema', '&', { type: "'ai'" }],
            ],
            '@',
            'Memory configuration - can be static (MemoryConfig), JavaScript expression, or AI-determined',
          ],
          'memory_id?': [
            'InputTransformSchema',
            '@',
            "String. Names the memory this step reads and writes, overriding the memory id the run\nwas started with (the chat conversation, an app chat session or the `memory_id` run\nparameter). Leave unset to use the run's memory id. A fixed value shares one memory\nacross every run; an expression such as `flow_input.customer_id` keeps one memory per\nkey. When it evaluates to an empty value the agent runs without memory. Read only\nwhile `memory` is `window` or `compaction`: it is ignored when memory is off, and an\nolder `auto` or `manual` memory reads neither history input.\n",
          ],
          'previous_messages?': [
            'InputTransformSchema',
            '@',
            'Array of MemoryMessage. History supplied by the flow, sent between the system prompt\nand the user message. Read only while `memory` is off or absent: managed memory\nignores it, and an older `auto` or `manual` memory reads neither history input.\n',
          ],
          'output_schema?': [
            'InputTransformSchema',
            '@',
            "JSON Schema object defining structured output format. Used when you need the AI to return data in a specific shape.\nSupports standard JSON Schema properties: type, properties, required, items, enum, pattern, minLength, maxLength, minimum, maximum, etc.\nExample: { type: 'object', properties: { name: { type: 'string' }, age: { type: 'integer' } }, required: ['name'] }\n",
          ],
          'user_attachments?': [
            'InputTransformSchema',
            '@',
            "Array of file references (images or PDFs) for the AI agent.\nFormat: Array<{ bucket: string, key: string }> - S3 object references\nExample: [{ bucket: 'my-bucket', key: 'documents/report.pdf' }]\n",
          ],
          'enabled_tools?': [
            'InputTransformSchema',
            '@',
            "Array of strings naming which of the tools configured in `tools` the agent may call\nthis run. Leaving it unset carries every one of them; an empty array carries none.\nA tool is named as the model is shown it. An entry the model is shown nothing of is\nnamed by what identifies it instead: an MCP server by its resource path, carrying\nevery tool it exposes (which of them stays that entry's include_tools/exclude_tools),\nand a websearch entry by the reserved name '__wm_web_search', whatever summary it carries\n(no tool may take that name).\nExample: ['get_user', 'u/admin/github_mcp', '__wm_web_search']\n",
          ],
          'max_completion_tokens?': [
            'InputTransformSchema',
            '@',
            'Integer. Maximum number of tokens the AI will generate in its response.\nRange: 1 to 4,294,967,295. Typical values: 256-4096 for most use cases.\n',
          ],
          'temperature?': [
            'InputTransformSchema',
            '@',
            'Float. Controls randomness/creativity of responses.\nRange: 0.0 to 2.0 (provider-dependent)\n- 0.0 = deterministic, focused responses\n- 0.7 = balanced (common default)\n- 1.0+ = more creative/random\n',
          ],
          'max_iterations?': [
            'InputTransformSchema',
            '@',
            'Number. Limits how many times the agent can loop through reasoning and tool use.\nRange: 1-1000.\n',
          ],
          'model?': [
            'InputTransformSchema',
            '@',
            "String. Only on a step linked to a saved agent (see `agent`): replaces the model\nsaved on the agent for this step's runs, on the agent's own provider resource. An\nempty value keeps the saved model. Set it to an expression such as\n`flow_input.model` to choose the model per run.\n",
          ],
          'reasoning_effort?': [
            'InputTransformSchema',
            '@',
            "String. Only on a step linked to a saved agent (see `agent`): replaces the reasoning\neffort saved on the agent for this step's runs, as a provider-native token (e.g.\n'low', 'high', 'none'). An empty value sends no effort, so the model runs at its\ndefault. Leave the input out to keep the saved effort, which holds only while the\nstep runs the saved model. A step that is not linked sets both inside `provider`.\n",
          ],
        },
        '@',
        'Input parameters for the AI agent mapped to their values',
      ],
      'tools?': [
        [
          [
            {
              id: [
                'string',
                '@',
                "Unique identifier for this tool. Cannot contain spaces - use underscores instead (e.g., 'get_user_data' not 'get user data')",
              ],
              'summary?': [
                'string',
                '@',
                "The name the AI agent calls this tool by, not a human label. On a flowmodule tool it must match ^[a-zA-Z0-9_]+$ - letters, numbers and underscores only (e.g. 'search_documentation', not 'Search documentation') - and always be set; on an mcp, websearch or question tool it is a plain label. Put the human-readable explanation in 'description'.",
              ],
              'description?': [
                'string',
                '@',
                'Free-text description of the tool given to the AI to decide when and how to call it. Overrides the description auto-derived from the underlying script.',
              ],
              'job_token_scopes?': [
                'string[] | null',
                '@',
                "Scopes the token of this tool's jobs is restricted to, on top of the agent step's own restriction: a tool can only narrow it.",
              ],
              'requires_approval?': [
                'boolean',
                '@',
                "Flowmodule and mcp tools only. Each call waits for a person to approve or reject it from the flow's run page or chat, without the agent holding a worker. Calls in the same turn that do not require approval run right away. A rejected call, or one nobody answers within 30 minutes, is reported to the AI as not run.",
              ],
              'background?': [
                'boolean',
                '@',
                "Flowmodule tools only. The agent is answered as soon as the tool's job starts and keeps working; the job's result reaches it in a later message. If the agent finishes its answer first, it stops without holding a worker until the job is done, then continues with the result.",
              ],
              'background_after_secs?': [
                'number.integer >= 1',
                '@',
                "Flowmodule tools only, with background unset. The agent waits up to this many seconds for the tool's job and gets its result as usual; a job still running then continues as a background one, its result reaching the agent in a later message.",
              ],
              value: [
                [
                  [
                    [
                      [
                        [{ tool_type: "'flowmodule'" }, '&', 'FlowModuleValueSchema'],
                        '@',
                        'A tool implemented as a flow module (script, flow, etc.). The AI can call this like any other flow module',
                      ],
                      '|',
                      [
                        {
                          tool_type: "'mcp'",
                          resource_path: [
                            'string',
                            '@',
                            'Path to the MCP resource/server configuration',
                          ],
                          'include_tools?': [
                            'string[]',
                            '@',
                            'Whitelist of specific tools to include from this MCP server',
                          ],
                          'exclude_tools?': [
                            'string[]',
                            '@',
                            'Blacklist of tools to exclude from this MCP server',
                          ],
                        },
                        '@',
                        'Reference to an external MCP (Model Context Protocol) tool. The AI can call tools from MCP servers',
                      ],
                    ],
                    '|',
                    [
                      { tool_type: "'websearch'" },
                      '@',
                      'A tool implemented as a websearch tool. The AI can call this like any other websearch tool',
                    ],
                  ],
                  '|',
                  [
                    {
                      tool_type: "'question'",
                      'timeout?': [
                        'number.integer',
                        '@',
                        'Seconds to wait for an answer before the question is reported to the AI as timed out. Defaults to 1800.',
                      ],
                    },
                    '@',
                    "Built-in tool the AI calls as ask_question: the agent stops, releasing its worker, until someone answers from the flow's run page or chat or the question times out, then resumes with the answer as the tool result.",
                  ],
                ],
                '@',
                'The implementation of a tool. Can be a flow module (script/flow) or an MCP tool reference',
              ],
            },
            '@',
            'A tool available to an AI agent. Can be a flow module or an external MCP (Model Context Protocol) tool',
          ],
          '[]',
        ],
        '@',
        'Array of tools the agent can use. The agent decides which tools to call based on the task',
      ],
      type: "'aiagent'",
      'tag?': [
        'string',
        '@',
        "Worker group tag for execution routing. If not set, the AI agent step runs on the flow's tag (default `flow`)",
      ],
      'omit_output_from_conversation?': [
        'boolean',
        '@',
        'If true, this AI agent step does not persist its assistant or tool messages to the flow conversation when chat mode is enabled.',
      ],
      'agent?': [
        'string',
        '@',
        "Path of a reusable `ai_agent` resource (hybrid linking). When set, the agent brain\nconfig (provider/model/system prompt/etc.) and tool set are resolved at runtime from\nthat resource; the module's input_transforms then only carry the flow-local inputs\n(user_message, user_attachments, enabled_tools and the history inputs memory_id and previous_messages)\nand, optionally, the `model` and `reasoning_effort` overrides of what the agent saved.\n",
      ],
      'tool_inputs?': [
        { '[string]': { '[string]': 'InputTransformSchema' } },
        '@',
        "Host-local wiring for an agent's tool inputs, keyed by tool id then input key. Binds the\nreferenced agent's tools to this flow's context (flow_input/results) without mutating the\nshared resource; overlaid onto the tools' input_transforms at runtime — including when\n`agent` is unset, since a step forked for editing keeps these overrides until it is saved\nback or unlinked.\n",
      ],
      'parallel?': [
        'boolean',
        '@',
        'If true, the agent can execute multiple tool calls in parallel',
      ],
    },
    '@',
    'AI agent step that can use tools to accomplish tasks. The agent receives inputs and can call any of its configured tools to complete the task',
  ],
})
  .export()
  .FlowModuleSchema.configure({ ref: 'FlowModule' })

export type FlowModule = typeof FlowModuleSchema.infer

export const FlowModuleValueSchema = scope({
  StopAfterIfSchema: StopAfterIfSchema,
  InputTransformSchema: InputTransformSchema,
  RetrySchema: RetrySchema,
  RawScriptSchema: RawScriptSchema,
  PathScriptSchema: PathScriptSchema,
  PathFlowSchema: PathFlowSchema,
  IdentitySchema: IdentitySchema,
  AiDecisionSchema: AiDecisionSchema,
  ProviderTransformSchema: ProviderTransformSchema,
  MemoryConfigSchema: MemoryConfigSchema,
  JavascriptTransformSchema: JavascriptTransformSchema,
  AiTransformSchema: AiTransformSchema,
  FlowModuleSchema: [
    {
      id: [
        'string',
        '@',
        "Unique identifier for this step. Used to reference results via 'results.step_id'. Must be a valid identifier (alphanumeric, underscore, hyphen)",
      ],
      value: 'FlowModuleValueSchema',
      'stop_after_if?': [
        'StopAfterIfSchema',
        '@',
        'Early termination condition evaluated after this step completes',
      ],
      'stop_after_all_iters_if?': [
        'StopAfterIfSchema',
        '@',
        'For loops only - early termination condition evaluated after all iterations complete',
      ],
      'skip_if?': [
        {
          expr: [
            'string',
            '@',
            "JavaScript expression that returns true to skip. Can use 'flow_input' or 'results.<step_id>'",
          ],
        },
        '@',
        'Conditionally skip this step based on previous results or flow inputs',
      ],
      'sleep?': [
        'InputTransformSchema',
        '@',
        'Delay after this step completes, before the next step starts (in seconds or as expression)',
      ],
      'cache_ttl?': ['number', '@', "Cache duration in seconds for this step's results"],
      'cache_ignore_s3_path?': 'boolean',
      'timeout?': [
        'InputTransformSchema',
        '@',
        'Maximum execution time in seconds (static value or expression)',
      ],
      'delete_after_secs?': [
        'number.integer',
        '@',
        "If set, delete the step's args, result and logs after this many seconds following job completion",
      ],
      'summary?': ['string', '@', 'Short description of what this step does'],
      'mock?': [
        {
          'enabled?': ['boolean', '@', 'If true, return mock value instead of executing'],
          'return_value?': ['unknown', '@', 'Value to return when mocked'],
          'preview_only?': [
            'boolean',
            '@',
            'If true, the mock applies only to runs started as a flow preview (from the editor, and every job under it, subflows included). Absent or false, it applies to every run.',
          ],
        },
        '@',
        'Mock configuration for testing without executing the actual step',
      ],
      'suspend?': [
        {
          'required_events?': [
            'number.integer',
            '@',
            'Number of approvals required before continuing',
          ],
          'timeout?': [
            'number.integer',
            '@',
            'Timeout in seconds before auto-continuing or canceling',
          ],
          'resume_form?': [
            { 'schema?': [{}, '@', 'JSON Schema for the resume form'] },
            '@',
            'Form schema for collecting input when resuming',
          ],
          'user_auth_required?': ['boolean', '@', 'If true, only authenticated users can approve'],
          'user_groups_required?': [
            'InputTransformSchema',
            '@',
            'Expression or list of groups that can approve',
          ],
          'self_approval_disabled?': [
            'boolean',
            '@',
            'If true, the user who started the flow cannot approve',
          ],
          'hide_cancel?': ['boolean', '@', 'If true, hide the cancel button on the approval form'],
          'continue_on_disapprove_timeout?': [
            'boolean',
            '@',
            'If true, continue flow on timeout instead of canceling',
          ],
          'skin?': [
            "'detailed' | 'minimal'",
            '@',
            "How the approval request is presented, on the approval page and in Slack/Teams approval messages. 'detailed' (used when unset) shows the flow details (arguments, graph, approvers); 'minimal' shows only the request: the step description, form and approve/reject actions",
          ],
          'show_on_home?': [
            'boolean',
            '@',
            'If true, a run waiting on this step is listed on the Home page of each user who can approve it. Leave unset when the approval request is sent through another channel (Slack, Discord, email), so it does not sit there unanswered',
          ],
        },
        '@',
        'Configuration for approval/resume steps that wait for user input',
      ],
      'priority?': ['number', '@', 'Execution priority for this step (higher numbers run first)'],
      'continue_on_error?': ['boolean', '@', 'If true, flow continues even if this step fails'],
      'job_token_scopes?': [
        'string[] | null',
        '@',
        "Scopes the token of this step's jobs is restricted to (domain:action[:resource], e.g. oidc:write), on top of the flow's own restriction: a step can only narrow it. Applies to everything the step runs (loop and branch bodies, AI agent tools).",
      ],
      'retry?': ['RetrySchema', '@', 'Retry configuration if this step fails'],
      'debouncing?': [
        {
          'debounce_delay_s?': [
            'number.integer',
            '@',
            "Delay in seconds to debounce this step's executions across flow runs",
          ],
          'debounce_key?': [
            'string',
            '@',
            'Expression to group debounced executions. Supports $workspace and $args[name]. Default: $workspace/flow/<flow_path>-<step_id>',
          ],
          'debounce_args_to_accumulate?': [
            'string[]',
            '@',
            'Array-type arguments to accumulate across debounced executions',
          ],
          'max_total_debouncing_time?': [
            'number.integer',
            '@',
            'Maximum total time in seconds before forced execution',
          ],
          'max_total_debounces_amount?': [
            'number.integer',
            '@',
            'Maximum number of debounces before forced execution',
          ],
        },
        '@',
        'Debounce configuration for this step (EE only)',
      ],
    },
    '@',
    'A single step in a flow. Can be a script, subflow, loop, or branch',
  ],
  BranchAllSchema: [
    {
      branches: [
        [
          {
            'summary?': ['string', '@', "Short description of this branch's purpose"],
            'skip_failure?': [
              'boolean',
              '@',
              "If true, failure in this branch doesn't fail the entire flow",
            ],
            modules: ['FlowModuleSchema[]', '@', 'Steps to execute in this branch'],
          },
          '[]',
        ],
        '@',
        'Array of branches that all execute (either in parallel or sequentially)',
      ],
      type: "'branchall'",
      'parallel?': [
        'boolean',
        '@',
        'If true, all branches execute concurrently. If false, they execute sequentially',
      ],
      'parallelism?': [
        'InputTransformSchema',
        '@',
        'Maximum number of branches running at once when parallel=true. Can be static number or expression',
      ],
    },
    '@',
    'Parallel branching where all branches execute simultaneously. Unlike BranchOne, all branches run regardless of conditions. Useful for executing independent tasks concurrently',
  ],
  BranchOneSchema: [
    {
      branches: [
        [
          {
            'summary?': ['string', '@', 'Short description of this branch condition'],
            expr: [
              'string',
              '@',
              "JavaScript expression that returns boolean. Can use 'results.step_id' or 'flow_input'. First true expr wins",
            ],
            modules: ['FlowModuleSchema[]', '@', "Steps to execute if this branch's expr is true"],
          },
          '[]',
        ],
        '@',
        'Array of branches to evaluate in order. The first branch with expr evaluating to true executes',
      ],
      default: ['FlowModuleSchema[]', '@', 'Steps to execute if no branch expressions match'],
      type: "'branchone'",
    },
    '@',
    'Conditional branching where only the first matching branch executes. Branches are evaluated in order, and the first one with a true expression runs. If no branches match, the default branch executes',
  ],
  ForloopFlowSchema: [
    {
      modules: [
        'FlowModuleSchema[]',
        '@',
        "Steps to execute for each iteration. These can reference the iteration value via 'flow_input.iter.value'",
      ],
      iterator: [
        'InputTransformSchema',
        '@',
        "JavaScript expression that returns an array to iterate over. Can reference 'results.step_id' or 'flow_input'",
      ],
      skip_failures: [
        'boolean',
        '@',
        "If true, iteration failures don't stop the loop. Failed iterations return null",
      ],
      'failure_threshold?': [
        'InputTransformSchema',
        '@',
        "With skip_failures, the loop fails with an error named 'FailureThresholdReached' as soon as this many iterations have failed. Static number or expression (e.g. 'Math.ceil(flow_input.targets.length * 0.1)' for a percentage), evaluated once when the loop starts. A sequential loop stops at the iteration that reaches it. A parallel loop cancels the iterations no worker has picked up yet, including those held back by parallelism, while iterations already picked up finish; set parallelism to bound how many are in flight when the threshold is reached",
      ],
      type: "'forloopflow'",
      'parallel?': [
        'boolean',
        '@',
        'If true, iterations run concurrently (faster for I/O-bound operations). Use with parallelism to control concurrency',
      ],
      'parallelism?': [
        'InputTransformSchema',
        '@',
        'Maximum number of concurrent iterations when parallel=true. Limits resource usage. Can be static number or expression',
      ],
      'squash?': 'boolean',
      'iteration_label?': [
        'InputTransformSchema',
        '@',
        "Optional expression evaluated once per iteration into the label the run viewers show for it, e.g. 'flow_input.iter.value.name'. It can reference 'flow_input.iter' and 'results'. Purely informational, a failing expression leaves the iteration unlabelled and never fails it. Labels are capped at 100 characters",
      ],
    },
    '@',
    "Executes nested modules in a loop over an iterator. Inside the loop, use 'flow_input.iter.value' to access the current iteration value, and 'flow_input.iter.index' for the index. Supports parallel execution for better performance on I/O-bound operations",
  ],
  WhileloopFlowSchema: [
    {
      modules: ['FlowModuleSchema[]', '@', 'Steps to execute in each iteration'],
      skip_failures: [
        'boolean',
        '@',
        "If true, iteration failures don't stop the loop. Failed iterations return null",
      ],
      type: "'whileloopflow'",
      'parallel?': [
        'boolean',
        '@',
        'If true, iterations run concurrently (use with caution in while loops)',
      ],
      'parallelism?': [
        'InputTransformSchema',
        '@',
        'Maximum number of concurrent iterations when parallel=true',
      ],
      'squash?': 'boolean',
      'max_iterations?': [
        'number.integer >= 1',
        '@',
        "Maximum number of iterations. Checked after each iteration; when reached and stop_after_if did not stop the loop, the loop fails with an error named 'LoopExhausted'",
      ],
      'max_duration_secs?': [
        'number.integer >= 1',
        '@',
        "Maximum wall-clock seconds since the first iteration started, checked after each iteration. A running iteration is not interrupted, so the loop can exceed the limit by up to one iteration; the timeout of the body's steps caps an iteration. When reached and stop_after_if did not stop the loop, the loop fails with an error named 'LoopExhausted'",
      ],
      'failure_threshold?': [
        'InputTransformSchema',
        '@',
        "With skip_failures, the loop fails with an error named 'FailureThresholdReached' at the iteration that brings the failed iterations to this count. Static number or expression, evaluated once when the loop starts",
      ],
    },
    '@',
    "Executes nested modules repeatedly until stopped. The implicit iterator is the iteration counter, so 'flow_input.iter.value' equals 'flow_input.iter.index' (0, 1, 2, ...) and never carries state. To carry state across iterations, a step reads its own previous-iteration result via 'results.<its_own_id>' with a first-iteration fallback - the loop's stop_after_if must then be on that inner step (a plain single-step body with stop_after_if on the loop module does not resolve 'results' across iterations and never terminates); plain counters can instead be derived from 'flow_input.iter.index', which works in every configuration. stop_after_if is evaluated after each iteration - on the loop module 'result' is the last iteration's result",
  ],
  FlowModuleValueSchema: [
    [
      [
        [
          [
            [
              [
                [
                  [
                    [
                      ['RawScriptSchema', '&', { type: "'rawscript'" }],
                      '|',
                      ['PathScriptSchema', '&', { type: "'script'" }],
                    ],
                    '|',
                    ['PathFlowSchema', '&', { type: "'flow'" }],
                  ],
                  '|',
                  ['ForloopFlowSchema', '&', { type: "'forloopflow'" }],
                ],
                '|',
                ['WhileloopFlowSchema', '&', { type: "'whileloopflow'" }],
              ],
              '|',
              ['BranchOneSchema', '&', { type: "'branchone'" }],
            ],
            '|',
            ['BranchAllSchema', '&', { type: "'branchall'" }],
          ],
          '|',
          ['IdentitySchema', '&', { type: "'identity'" }],
        ],
        '|',
        ['AiAgentSchema', '&', { type: "'aiagent'" }],
      ],
      '|',
      ['AiDecisionSchema', '&', { type: "'aidecision'" }],
    ],
    '@',
    'The actual implementation of a flow step. Can be a script (inline or referenced), subflow, loop, branch, or special module type',
  ],
  AiAgentSchema: [
    {
      input_transforms: [
        {
          'provider?': 'ProviderTransformSchema',
          'output_type?': [
            'InputTransformSchema',
            '@',
            "Output format type.\nValid values: 'text' (default) - plain text response, 'image' - image generation\n",
          ],
          'user_message?': [
            'InputTransformSchema',
            '@',
            "The user's prompt/message to the AI agent. Supports variable interpolation with\nflow.input syntax. Required unless memory is off and `previous_messages` supplies\nthe prompt; image output always needs it.\n",
          ],
          'system_prompt?': [
            'InputTransformSchema',
            '@',
            "System instructions that guide the AI's behavior, persona, and response style. Optional.",
          ],
          'streaming?': [
            'InputTransformSchema',
            '@',
            'Boolean. If true, stream the AI response incrementally.\nStreaming events include: token_delta, reasoning_token_delta, tool_call, tool_call_arguments, tool_execution, tool_result\n',
          ],
          'memory?': [
            [
              [
                [
                  { value: 'MemoryConfigSchema', type: "'static'" },
                  '@',
                  'Static memory configuration passed directly to the AI agent',
                ],
                '|',
                ['JavascriptTransformSchema', '&', { type: "'javascript'" }],
              ],
              '|',
              ['AiTransformSchema', '&', { type: "'ai'" }],
            ],
            '@',
            'Memory configuration - can be static (MemoryConfig), JavaScript expression, or AI-determined',
          ],
          'memory_id?': [
            'InputTransformSchema',
            '@',
            "String. Names the memory this step reads and writes, overriding the memory id the run\nwas started with (the chat conversation, an app chat session or the `memory_id` run\nparameter). Leave unset to use the run's memory id. A fixed value shares one memory\nacross every run; an expression such as `flow_input.customer_id` keeps one memory per\nkey. When it evaluates to an empty value the agent runs without memory. Read only\nwhile `memory` is `window` or `compaction`: it is ignored when memory is off, and an\nolder `auto` or `manual` memory reads neither history input.\n",
          ],
          'previous_messages?': [
            'InputTransformSchema',
            '@',
            'Array of MemoryMessage. History supplied by the flow, sent between the system prompt\nand the user message. Read only while `memory` is off or absent: managed memory\nignores it, and an older `auto` or `manual` memory reads neither history input.\n',
          ],
          'output_schema?': [
            'InputTransformSchema',
            '@',
            "JSON Schema object defining structured output format. Used when you need the AI to return data in a specific shape.\nSupports standard JSON Schema properties: type, properties, required, items, enum, pattern, minLength, maxLength, minimum, maximum, etc.\nExample: { type: 'object', properties: { name: { type: 'string' }, age: { type: 'integer' } }, required: ['name'] }\n",
          ],
          'user_attachments?': [
            'InputTransformSchema',
            '@',
            "Array of file references (images or PDFs) for the AI agent.\nFormat: Array<{ bucket: string, key: string }> - S3 object references\nExample: [{ bucket: 'my-bucket', key: 'documents/report.pdf' }]\n",
          ],
          'enabled_tools?': [
            'InputTransformSchema',
            '@',
            "Array of strings naming which of the tools configured in `tools` the agent may call\nthis run. Leaving it unset carries every one of them; an empty array carries none.\nA tool is named as the model is shown it. An entry the model is shown nothing of is\nnamed by what identifies it instead: an MCP server by its resource path, carrying\nevery tool it exposes (which of them stays that entry's include_tools/exclude_tools),\nand a websearch entry by the reserved name '__wm_web_search', whatever summary it carries\n(no tool may take that name).\nExample: ['get_user', 'u/admin/github_mcp', '__wm_web_search']\n",
          ],
          'max_completion_tokens?': [
            'InputTransformSchema',
            '@',
            'Integer. Maximum number of tokens the AI will generate in its response.\nRange: 1 to 4,294,967,295. Typical values: 256-4096 for most use cases.\n',
          ],
          'temperature?': [
            'InputTransformSchema',
            '@',
            'Float. Controls randomness/creativity of responses.\nRange: 0.0 to 2.0 (provider-dependent)\n- 0.0 = deterministic, focused responses\n- 0.7 = balanced (common default)\n- 1.0+ = more creative/random\n',
          ],
          'max_iterations?': [
            'InputTransformSchema',
            '@',
            'Number. Limits how many times the agent can loop through reasoning and tool use.\nRange: 1-1000.\n',
          ],
          'model?': [
            'InputTransformSchema',
            '@',
            "String. Only on a step linked to a saved agent (see `agent`): replaces the model\nsaved on the agent for this step's runs, on the agent's own provider resource. An\nempty value keeps the saved model. Set it to an expression such as\n`flow_input.model` to choose the model per run.\n",
          ],
          'reasoning_effort?': [
            'InputTransformSchema',
            '@',
            "String. Only on a step linked to a saved agent (see `agent`): replaces the reasoning\neffort saved on the agent for this step's runs, as a provider-native token (e.g.\n'low', 'high', 'none'). An empty value sends no effort, so the model runs at its\ndefault. Leave the input out to keep the saved effort, which holds only while the\nstep runs the saved model. A step that is not linked sets both inside `provider`.\n",
          ],
        },
        '@',
        'Input parameters for the AI agent mapped to their values',
      ],
      'tools?': [
        [
          [
            {
              id: [
                'string',
                '@',
                "Unique identifier for this tool. Cannot contain spaces - use underscores instead (e.g., 'get_user_data' not 'get user data')",
              ],
              'summary?': [
                'string',
                '@',
                "The name the AI agent calls this tool by, not a human label. On a flowmodule tool it must match ^[a-zA-Z0-9_]+$ - letters, numbers and underscores only (e.g. 'search_documentation', not 'Search documentation') - and always be set; on an mcp, websearch or question tool it is a plain label. Put the human-readable explanation in 'description'.",
              ],
              'description?': [
                'string',
                '@',
                'Free-text description of the tool given to the AI to decide when and how to call it. Overrides the description auto-derived from the underlying script.',
              ],
              'job_token_scopes?': [
                'string[] | null',
                '@',
                "Scopes the token of this tool's jobs is restricted to, on top of the agent step's own restriction: a tool can only narrow it.",
              ],
              'requires_approval?': [
                'boolean',
                '@',
                "Flowmodule and mcp tools only. Each call waits for a person to approve or reject it from the flow's run page or chat, without the agent holding a worker. Calls in the same turn that do not require approval run right away. A rejected call, or one nobody answers within 30 minutes, is reported to the AI as not run.",
              ],
              'background?': [
                'boolean',
                '@',
                "Flowmodule tools only. The agent is answered as soon as the tool's job starts and keeps working; the job's result reaches it in a later message. If the agent finishes its answer first, it stops without holding a worker until the job is done, then continues with the result.",
              ],
              'background_after_secs?': [
                'number.integer >= 1',
                '@',
                "Flowmodule tools only, with background unset. The agent waits up to this many seconds for the tool's job and gets its result as usual; a job still running then continues as a background one, its result reaching the agent in a later message.",
              ],
              value: [
                [
                  [
                    [
                      [
                        [{ tool_type: "'flowmodule'" }, '&', 'FlowModuleValueSchema'],
                        '@',
                        'A tool implemented as a flow module (script, flow, etc.). The AI can call this like any other flow module',
                      ],
                      '|',
                      [
                        {
                          tool_type: "'mcp'",
                          resource_path: [
                            'string',
                            '@',
                            'Path to the MCP resource/server configuration',
                          ],
                          'include_tools?': [
                            'string[]',
                            '@',
                            'Whitelist of specific tools to include from this MCP server',
                          ],
                          'exclude_tools?': [
                            'string[]',
                            '@',
                            'Blacklist of tools to exclude from this MCP server',
                          ],
                        },
                        '@',
                        'Reference to an external MCP (Model Context Protocol) tool. The AI can call tools from MCP servers',
                      ],
                    ],
                    '|',
                    [
                      { tool_type: "'websearch'" },
                      '@',
                      'A tool implemented as a websearch tool. The AI can call this like any other websearch tool',
                    ],
                  ],
                  '|',
                  [
                    {
                      tool_type: "'question'",
                      'timeout?': [
                        'number.integer',
                        '@',
                        'Seconds to wait for an answer before the question is reported to the AI as timed out. Defaults to 1800.',
                      ],
                    },
                    '@',
                    "Built-in tool the AI calls as ask_question: the agent stops, releasing its worker, until someone answers from the flow's run page or chat or the question times out, then resumes with the answer as the tool result.",
                  ],
                ],
                '@',
                'The implementation of a tool. Can be a flow module (script/flow) or an MCP tool reference',
              ],
            },
            '@',
            'A tool available to an AI agent. Can be a flow module or an external MCP (Model Context Protocol) tool',
          ],
          '[]',
        ],
        '@',
        'Array of tools the agent can use. The agent decides which tools to call based on the task',
      ],
      type: "'aiagent'",
      'tag?': [
        'string',
        '@',
        "Worker group tag for execution routing. If not set, the AI agent step runs on the flow's tag (default `flow`)",
      ],
      'omit_output_from_conversation?': [
        'boolean',
        '@',
        'If true, this AI agent step does not persist its assistant or tool messages to the flow conversation when chat mode is enabled.',
      ],
      'agent?': [
        'string',
        '@',
        "Path of a reusable `ai_agent` resource (hybrid linking). When set, the agent brain\nconfig (provider/model/system prompt/etc.) and tool set are resolved at runtime from\nthat resource; the module's input_transforms then only carry the flow-local inputs\n(user_message, user_attachments, enabled_tools and the history inputs memory_id and previous_messages)\nand, optionally, the `model` and `reasoning_effort` overrides of what the agent saved.\n",
      ],
      'tool_inputs?': [
        { '[string]': { '[string]': 'InputTransformSchema' } },
        '@',
        "Host-local wiring for an agent's tool inputs, keyed by tool id then input key. Binds the\nreferenced agent's tools to this flow's context (flow_input/results) without mutating the\nshared resource; overlaid onto the tools' input_transforms at runtime — including when\n`agent` is unset, since a step forked for editing keeps these overrides until it is saved\nback or unlinked.\n",
      ],
      'parallel?': [
        'boolean',
        '@',
        'If true, the agent can execute multiple tool calls in parallel',
      ],
    },
    '@',
    'AI agent step that can use tools to accomplish tasks. The agent receives inputs and can call any of its configured tools to complete the task',
  ],
})
  .export()
  .FlowModuleValueSchema.configure({ ref: 'FlowModuleValue' })

export type FlowModuleValue = typeof FlowModuleValueSchema.infer

export const ForloopFlowSchema = scope({
  StopAfterIfSchema: StopAfterIfSchema,
  InputTransformSchema: InputTransformSchema,
  RetrySchema: RetrySchema,
  RawScriptSchema: RawScriptSchema,
  PathScriptSchema: PathScriptSchema,
  PathFlowSchema: PathFlowSchema,
  IdentitySchema: IdentitySchema,
  AiDecisionSchema: AiDecisionSchema,
  ProviderTransformSchema: ProviderTransformSchema,
  MemoryConfigSchema: MemoryConfigSchema,
  JavascriptTransformSchema: JavascriptTransformSchema,
  AiTransformSchema: AiTransformSchema,
  FlowModuleSchema: [
    {
      id: [
        'string',
        '@',
        "Unique identifier for this step. Used to reference results via 'results.step_id'. Must be a valid identifier (alphanumeric, underscore, hyphen)",
      ],
      value: 'FlowModuleValueSchema',
      'stop_after_if?': [
        'StopAfterIfSchema',
        '@',
        'Early termination condition evaluated after this step completes',
      ],
      'stop_after_all_iters_if?': [
        'StopAfterIfSchema',
        '@',
        'For loops only - early termination condition evaluated after all iterations complete',
      ],
      'skip_if?': [
        {
          expr: [
            'string',
            '@',
            "JavaScript expression that returns true to skip. Can use 'flow_input' or 'results.<step_id>'",
          ],
        },
        '@',
        'Conditionally skip this step based on previous results or flow inputs',
      ],
      'sleep?': [
        'InputTransformSchema',
        '@',
        'Delay after this step completes, before the next step starts (in seconds or as expression)',
      ],
      'cache_ttl?': ['number', '@', "Cache duration in seconds for this step's results"],
      'cache_ignore_s3_path?': 'boolean',
      'timeout?': [
        'InputTransformSchema',
        '@',
        'Maximum execution time in seconds (static value or expression)',
      ],
      'delete_after_secs?': [
        'number.integer',
        '@',
        "If set, delete the step's args, result and logs after this many seconds following job completion",
      ],
      'summary?': ['string', '@', 'Short description of what this step does'],
      'mock?': [
        {
          'enabled?': ['boolean', '@', 'If true, return mock value instead of executing'],
          'return_value?': ['unknown', '@', 'Value to return when mocked'],
          'preview_only?': [
            'boolean',
            '@',
            'If true, the mock applies only to runs started as a flow preview (from the editor, and every job under it, subflows included). Absent or false, it applies to every run.',
          ],
        },
        '@',
        'Mock configuration for testing without executing the actual step',
      ],
      'suspend?': [
        {
          'required_events?': [
            'number.integer',
            '@',
            'Number of approvals required before continuing',
          ],
          'timeout?': [
            'number.integer',
            '@',
            'Timeout in seconds before auto-continuing or canceling',
          ],
          'resume_form?': [
            { 'schema?': [{}, '@', 'JSON Schema for the resume form'] },
            '@',
            'Form schema for collecting input when resuming',
          ],
          'user_auth_required?': ['boolean', '@', 'If true, only authenticated users can approve'],
          'user_groups_required?': [
            'InputTransformSchema',
            '@',
            'Expression or list of groups that can approve',
          ],
          'self_approval_disabled?': [
            'boolean',
            '@',
            'If true, the user who started the flow cannot approve',
          ],
          'hide_cancel?': ['boolean', '@', 'If true, hide the cancel button on the approval form'],
          'continue_on_disapprove_timeout?': [
            'boolean',
            '@',
            'If true, continue flow on timeout instead of canceling',
          ],
          'skin?': [
            "'detailed' | 'minimal'",
            '@',
            "How the approval request is presented, on the approval page and in Slack/Teams approval messages. 'detailed' (used when unset) shows the flow details (arguments, graph, approvers); 'minimal' shows only the request: the step description, form and approve/reject actions",
          ],
          'show_on_home?': [
            'boolean',
            '@',
            'If true, a run waiting on this step is listed on the Home page of each user who can approve it. Leave unset when the approval request is sent through another channel (Slack, Discord, email), so it does not sit there unanswered',
          ],
        },
        '@',
        'Configuration for approval/resume steps that wait for user input',
      ],
      'priority?': ['number', '@', 'Execution priority for this step (higher numbers run first)'],
      'continue_on_error?': ['boolean', '@', 'If true, flow continues even if this step fails'],
      'job_token_scopes?': [
        'string[] | null',
        '@',
        "Scopes the token of this step's jobs is restricted to (domain:action[:resource], e.g. oidc:write), on top of the flow's own restriction: a step can only narrow it. Applies to everything the step runs (loop and branch bodies, AI agent tools).",
      ],
      'retry?': ['RetrySchema', '@', 'Retry configuration if this step fails'],
      'debouncing?': [
        {
          'debounce_delay_s?': [
            'number.integer',
            '@',
            "Delay in seconds to debounce this step's executions across flow runs",
          ],
          'debounce_key?': [
            'string',
            '@',
            'Expression to group debounced executions. Supports $workspace and $args[name]. Default: $workspace/flow/<flow_path>-<step_id>',
          ],
          'debounce_args_to_accumulate?': [
            'string[]',
            '@',
            'Array-type arguments to accumulate across debounced executions',
          ],
          'max_total_debouncing_time?': [
            'number.integer',
            '@',
            'Maximum total time in seconds before forced execution',
          ],
          'max_total_debounces_amount?': [
            'number.integer',
            '@',
            'Maximum number of debounces before forced execution',
          ],
        },
        '@',
        'Debounce configuration for this step (EE only)',
      ],
    },
    '@',
    'A single step in a flow. Can be a script, subflow, loop, or branch',
  ],
  BranchAllSchema: [
    {
      branches: [
        [
          {
            'summary?': ['string', '@', "Short description of this branch's purpose"],
            'skip_failure?': [
              'boolean',
              '@',
              "If true, failure in this branch doesn't fail the entire flow",
            ],
            modules: ['FlowModuleSchema[]', '@', 'Steps to execute in this branch'],
          },
          '[]',
        ],
        '@',
        'Array of branches that all execute (either in parallel or sequentially)',
      ],
      type: "'branchall'",
      'parallel?': [
        'boolean',
        '@',
        'If true, all branches execute concurrently. If false, they execute sequentially',
      ],
      'parallelism?': [
        'InputTransformSchema',
        '@',
        'Maximum number of branches running at once when parallel=true. Can be static number or expression',
      ],
    },
    '@',
    'Parallel branching where all branches execute simultaneously. Unlike BranchOne, all branches run regardless of conditions. Useful for executing independent tasks concurrently',
  ],
  BranchOneSchema: [
    {
      branches: [
        [
          {
            'summary?': ['string', '@', 'Short description of this branch condition'],
            expr: [
              'string',
              '@',
              "JavaScript expression that returns boolean. Can use 'results.step_id' or 'flow_input'. First true expr wins",
            ],
            modules: ['FlowModuleSchema[]', '@', "Steps to execute if this branch's expr is true"],
          },
          '[]',
        ],
        '@',
        'Array of branches to evaluate in order. The first branch with expr evaluating to true executes',
      ],
      default: ['FlowModuleSchema[]', '@', 'Steps to execute if no branch expressions match'],
      type: "'branchone'",
    },
    '@',
    'Conditional branching where only the first matching branch executes. Branches are evaluated in order, and the first one with a true expression runs. If no branches match, the default branch executes',
  ],
  ForloopFlowSchema: [
    {
      modules: [
        'FlowModuleSchema[]',
        '@',
        "Steps to execute for each iteration. These can reference the iteration value via 'flow_input.iter.value'",
      ],
      iterator: [
        'InputTransformSchema',
        '@',
        "JavaScript expression that returns an array to iterate over. Can reference 'results.step_id' or 'flow_input'",
      ],
      skip_failures: [
        'boolean',
        '@',
        "If true, iteration failures don't stop the loop. Failed iterations return null",
      ],
      'failure_threshold?': [
        'InputTransformSchema',
        '@',
        "With skip_failures, the loop fails with an error named 'FailureThresholdReached' as soon as this many iterations have failed. Static number or expression (e.g. 'Math.ceil(flow_input.targets.length * 0.1)' for a percentage), evaluated once when the loop starts. A sequential loop stops at the iteration that reaches it. A parallel loop cancels the iterations no worker has picked up yet, including those held back by parallelism, while iterations already picked up finish; set parallelism to bound how many are in flight when the threshold is reached",
      ],
      type: "'forloopflow'",
      'parallel?': [
        'boolean',
        '@',
        'If true, iterations run concurrently (faster for I/O-bound operations). Use with parallelism to control concurrency',
      ],
      'parallelism?': [
        'InputTransformSchema',
        '@',
        'Maximum number of concurrent iterations when parallel=true. Limits resource usage. Can be static number or expression',
      ],
      'squash?': 'boolean',
      'iteration_label?': [
        'InputTransformSchema',
        '@',
        "Optional expression evaluated once per iteration into the label the run viewers show for it, e.g. 'flow_input.iter.value.name'. It can reference 'flow_input.iter' and 'results'. Purely informational, a failing expression leaves the iteration unlabelled and never fails it. Labels are capped at 100 characters",
      ],
    },
    '@',
    "Executes nested modules in a loop over an iterator. Inside the loop, use 'flow_input.iter.value' to access the current iteration value, and 'flow_input.iter.index' for the index. Supports parallel execution for better performance on I/O-bound operations",
  ],
  WhileloopFlowSchema: [
    {
      modules: ['FlowModuleSchema[]', '@', 'Steps to execute in each iteration'],
      skip_failures: [
        'boolean',
        '@',
        "If true, iteration failures don't stop the loop. Failed iterations return null",
      ],
      type: "'whileloopflow'",
      'parallel?': [
        'boolean',
        '@',
        'If true, iterations run concurrently (use with caution in while loops)',
      ],
      'parallelism?': [
        'InputTransformSchema',
        '@',
        'Maximum number of concurrent iterations when parallel=true',
      ],
      'squash?': 'boolean',
      'max_iterations?': [
        'number.integer >= 1',
        '@',
        "Maximum number of iterations. Checked after each iteration; when reached and stop_after_if did not stop the loop, the loop fails with an error named 'LoopExhausted'",
      ],
      'max_duration_secs?': [
        'number.integer >= 1',
        '@',
        "Maximum wall-clock seconds since the first iteration started, checked after each iteration. A running iteration is not interrupted, so the loop can exceed the limit by up to one iteration; the timeout of the body's steps caps an iteration. When reached and stop_after_if did not stop the loop, the loop fails with an error named 'LoopExhausted'",
      ],
      'failure_threshold?': [
        'InputTransformSchema',
        '@',
        "With skip_failures, the loop fails with an error named 'FailureThresholdReached' at the iteration that brings the failed iterations to this count. Static number or expression, evaluated once when the loop starts",
      ],
    },
    '@',
    "Executes nested modules repeatedly until stopped. The implicit iterator is the iteration counter, so 'flow_input.iter.value' equals 'flow_input.iter.index' (0, 1, 2, ...) and never carries state. To carry state across iterations, a step reads its own previous-iteration result via 'results.<its_own_id>' with a first-iteration fallback - the loop's stop_after_if must then be on that inner step (a plain single-step body with stop_after_if on the loop module does not resolve 'results' across iterations and never terminates); plain counters can instead be derived from 'flow_input.iter.index', which works in every configuration. stop_after_if is evaluated after each iteration - on the loop module 'result' is the last iteration's result",
  ],
  FlowModuleValueSchema: [
    [
      [
        [
          [
            [
              [
                [
                  [
                    [
                      ['RawScriptSchema', '&', { type: "'rawscript'" }],
                      '|',
                      ['PathScriptSchema', '&', { type: "'script'" }],
                    ],
                    '|',
                    ['PathFlowSchema', '&', { type: "'flow'" }],
                  ],
                  '|',
                  ['ForloopFlowSchema', '&', { type: "'forloopflow'" }],
                ],
                '|',
                ['WhileloopFlowSchema', '&', { type: "'whileloopflow'" }],
              ],
              '|',
              ['BranchOneSchema', '&', { type: "'branchone'" }],
            ],
            '|',
            ['BranchAllSchema', '&', { type: "'branchall'" }],
          ],
          '|',
          ['IdentitySchema', '&', { type: "'identity'" }],
        ],
        '|',
        ['AiAgentSchema', '&', { type: "'aiagent'" }],
      ],
      '|',
      ['AiDecisionSchema', '&', { type: "'aidecision'" }],
    ],
    '@',
    'The actual implementation of a flow step. Can be a script (inline or referenced), subflow, loop, branch, or special module type',
  ],
  AiAgentSchema: [
    {
      input_transforms: [
        {
          'provider?': 'ProviderTransformSchema',
          'output_type?': [
            'InputTransformSchema',
            '@',
            "Output format type.\nValid values: 'text' (default) - plain text response, 'image' - image generation\n",
          ],
          'user_message?': [
            'InputTransformSchema',
            '@',
            "The user's prompt/message to the AI agent. Supports variable interpolation with\nflow.input syntax. Required unless memory is off and `previous_messages` supplies\nthe prompt; image output always needs it.\n",
          ],
          'system_prompt?': [
            'InputTransformSchema',
            '@',
            "System instructions that guide the AI's behavior, persona, and response style. Optional.",
          ],
          'streaming?': [
            'InputTransformSchema',
            '@',
            'Boolean. If true, stream the AI response incrementally.\nStreaming events include: token_delta, reasoning_token_delta, tool_call, tool_call_arguments, tool_execution, tool_result\n',
          ],
          'memory?': [
            [
              [
                [
                  { value: 'MemoryConfigSchema', type: "'static'" },
                  '@',
                  'Static memory configuration passed directly to the AI agent',
                ],
                '|',
                ['JavascriptTransformSchema', '&', { type: "'javascript'" }],
              ],
              '|',
              ['AiTransformSchema', '&', { type: "'ai'" }],
            ],
            '@',
            'Memory configuration - can be static (MemoryConfig), JavaScript expression, or AI-determined',
          ],
          'memory_id?': [
            'InputTransformSchema',
            '@',
            "String. Names the memory this step reads and writes, overriding the memory id the run\nwas started with (the chat conversation, an app chat session or the `memory_id` run\nparameter). Leave unset to use the run's memory id. A fixed value shares one memory\nacross every run; an expression such as `flow_input.customer_id` keeps one memory per\nkey. When it evaluates to an empty value the agent runs without memory. Read only\nwhile `memory` is `window` or `compaction`: it is ignored when memory is off, and an\nolder `auto` or `manual` memory reads neither history input.\n",
          ],
          'previous_messages?': [
            'InputTransformSchema',
            '@',
            'Array of MemoryMessage. History supplied by the flow, sent between the system prompt\nand the user message. Read only while `memory` is off or absent: managed memory\nignores it, and an older `auto` or `manual` memory reads neither history input.\n',
          ],
          'output_schema?': [
            'InputTransformSchema',
            '@',
            "JSON Schema object defining structured output format. Used when you need the AI to return data in a specific shape.\nSupports standard JSON Schema properties: type, properties, required, items, enum, pattern, minLength, maxLength, minimum, maximum, etc.\nExample: { type: 'object', properties: { name: { type: 'string' }, age: { type: 'integer' } }, required: ['name'] }\n",
          ],
          'user_attachments?': [
            'InputTransformSchema',
            '@',
            "Array of file references (images or PDFs) for the AI agent.\nFormat: Array<{ bucket: string, key: string }> - S3 object references\nExample: [{ bucket: 'my-bucket', key: 'documents/report.pdf' }]\n",
          ],
          'enabled_tools?': [
            'InputTransformSchema',
            '@',
            "Array of strings naming which of the tools configured in `tools` the agent may call\nthis run. Leaving it unset carries every one of them; an empty array carries none.\nA tool is named as the model is shown it. An entry the model is shown nothing of is\nnamed by what identifies it instead: an MCP server by its resource path, carrying\nevery tool it exposes (which of them stays that entry's include_tools/exclude_tools),\nand a websearch entry by the reserved name '__wm_web_search', whatever summary it carries\n(no tool may take that name).\nExample: ['get_user', 'u/admin/github_mcp', '__wm_web_search']\n",
          ],
          'max_completion_tokens?': [
            'InputTransformSchema',
            '@',
            'Integer. Maximum number of tokens the AI will generate in its response.\nRange: 1 to 4,294,967,295. Typical values: 256-4096 for most use cases.\n',
          ],
          'temperature?': [
            'InputTransformSchema',
            '@',
            'Float. Controls randomness/creativity of responses.\nRange: 0.0 to 2.0 (provider-dependent)\n- 0.0 = deterministic, focused responses\n- 0.7 = balanced (common default)\n- 1.0+ = more creative/random\n',
          ],
          'max_iterations?': [
            'InputTransformSchema',
            '@',
            'Number. Limits how many times the agent can loop through reasoning and tool use.\nRange: 1-1000.\n',
          ],
          'model?': [
            'InputTransformSchema',
            '@',
            "String. Only on a step linked to a saved agent (see `agent`): replaces the model\nsaved on the agent for this step's runs, on the agent's own provider resource. An\nempty value keeps the saved model. Set it to an expression such as\n`flow_input.model` to choose the model per run.\n",
          ],
          'reasoning_effort?': [
            'InputTransformSchema',
            '@',
            "String. Only on a step linked to a saved agent (see `agent`): replaces the reasoning\neffort saved on the agent for this step's runs, as a provider-native token (e.g.\n'low', 'high', 'none'). An empty value sends no effort, so the model runs at its\ndefault. Leave the input out to keep the saved effort, which holds only while the\nstep runs the saved model. A step that is not linked sets both inside `provider`.\n",
          ],
        },
        '@',
        'Input parameters for the AI agent mapped to their values',
      ],
      'tools?': [
        [
          [
            {
              id: [
                'string',
                '@',
                "Unique identifier for this tool. Cannot contain spaces - use underscores instead (e.g., 'get_user_data' not 'get user data')",
              ],
              'summary?': [
                'string',
                '@',
                "The name the AI agent calls this tool by, not a human label. On a flowmodule tool it must match ^[a-zA-Z0-9_]+$ - letters, numbers and underscores only (e.g. 'search_documentation', not 'Search documentation') - and always be set; on an mcp, websearch or question tool it is a plain label. Put the human-readable explanation in 'description'.",
              ],
              'description?': [
                'string',
                '@',
                'Free-text description of the tool given to the AI to decide when and how to call it. Overrides the description auto-derived from the underlying script.',
              ],
              'job_token_scopes?': [
                'string[] | null',
                '@',
                "Scopes the token of this tool's jobs is restricted to, on top of the agent step's own restriction: a tool can only narrow it.",
              ],
              'requires_approval?': [
                'boolean',
                '@',
                "Flowmodule and mcp tools only. Each call waits for a person to approve or reject it from the flow's run page or chat, without the agent holding a worker. Calls in the same turn that do not require approval run right away. A rejected call, or one nobody answers within 30 minutes, is reported to the AI as not run.",
              ],
              'background?': [
                'boolean',
                '@',
                "Flowmodule tools only. The agent is answered as soon as the tool's job starts and keeps working; the job's result reaches it in a later message. If the agent finishes its answer first, it stops without holding a worker until the job is done, then continues with the result.",
              ],
              'background_after_secs?': [
                'number.integer >= 1',
                '@',
                "Flowmodule tools only, with background unset. The agent waits up to this many seconds for the tool's job and gets its result as usual; a job still running then continues as a background one, its result reaching the agent in a later message.",
              ],
              value: [
                [
                  [
                    [
                      [
                        [{ tool_type: "'flowmodule'" }, '&', 'FlowModuleValueSchema'],
                        '@',
                        'A tool implemented as a flow module (script, flow, etc.). The AI can call this like any other flow module',
                      ],
                      '|',
                      [
                        {
                          tool_type: "'mcp'",
                          resource_path: [
                            'string',
                            '@',
                            'Path to the MCP resource/server configuration',
                          ],
                          'include_tools?': [
                            'string[]',
                            '@',
                            'Whitelist of specific tools to include from this MCP server',
                          ],
                          'exclude_tools?': [
                            'string[]',
                            '@',
                            'Blacklist of tools to exclude from this MCP server',
                          ],
                        },
                        '@',
                        'Reference to an external MCP (Model Context Protocol) tool. The AI can call tools from MCP servers',
                      ],
                    ],
                    '|',
                    [
                      { tool_type: "'websearch'" },
                      '@',
                      'A tool implemented as a websearch tool. The AI can call this like any other websearch tool',
                    ],
                  ],
                  '|',
                  [
                    {
                      tool_type: "'question'",
                      'timeout?': [
                        'number.integer',
                        '@',
                        'Seconds to wait for an answer before the question is reported to the AI as timed out. Defaults to 1800.',
                      ],
                    },
                    '@',
                    "Built-in tool the AI calls as ask_question: the agent stops, releasing its worker, until someone answers from the flow's run page or chat or the question times out, then resumes with the answer as the tool result.",
                  ],
                ],
                '@',
                'The implementation of a tool. Can be a flow module (script/flow) or an MCP tool reference',
              ],
            },
            '@',
            'A tool available to an AI agent. Can be a flow module or an external MCP (Model Context Protocol) tool',
          ],
          '[]',
        ],
        '@',
        'Array of tools the agent can use. The agent decides which tools to call based on the task',
      ],
      type: "'aiagent'",
      'tag?': [
        'string',
        '@',
        "Worker group tag for execution routing. If not set, the AI agent step runs on the flow's tag (default `flow`)",
      ],
      'omit_output_from_conversation?': [
        'boolean',
        '@',
        'If true, this AI agent step does not persist its assistant or tool messages to the flow conversation when chat mode is enabled.',
      ],
      'agent?': [
        'string',
        '@',
        "Path of a reusable `ai_agent` resource (hybrid linking). When set, the agent brain\nconfig (provider/model/system prompt/etc.) and tool set are resolved at runtime from\nthat resource; the module's input_transforms then only carry the flow-local inputs\n(user_message, user_attachments, enabled_tools and the history inputs memory_id and previous_messages)\nand, optionally, the `model` and `reasoning_effort` overrides of what the agent saved.\n",
      ],
      'tool_inputs?': [
        { '[string]': { '[string]': 'InputTransformSchema' } },
        '@',
        "Host-local wiring for an agent's tool inputs, keyed by tool id then input key. Binds the\nreferenced agent's tools to this flow's context (flow_input/results) without mutating the\nshared resource; overlaid onto the tools' input_transforms at runtime — including when\n`agent` is unset, since a step forked for editing keeps these overrides until it is saved\nback or unlinked.\n",
      ],
      'parallel?': [
        'boolean',
        '@',
        'If true, the agent can execute multiple tool calls in parallel',
      ],
    },
    '@',
    'AI agent step that can use tools to accomplish tasks. The agent receives inputs and can call any of its configured tools to complete the task',
  ],
})
  .export()
  .ForloopFlowSchema.configure({ ref: 'ForloopFlow' })

export type ForloopFlow = typeof ForloopFlowSchema.infer

export const WhileloopFlowSchema = scope({
  StopAfterIfSchema: StopAfterIfSchema,
  InputTransformSchema: InputTransformSchema,
  RetrySchema: RetrySchema,
  RawScriptSchema: RawScriptSchema,
  PathScriptSchema: PathScriptSchema,
  PathFlowSchema: PathFlowSchema,
  IdentitySchema: IdentitySchema,
  AiDecisionSchema: AiDecisionSchema,
  ProviderTransformSchema: ProviderTransformSchema,
  MemoryConfigSchema: MemoryConfigSchema,
  JavascriptTransformSchema: JavascriptTransformSchema,
  AiTransformSchema: AiTransformSchema,
  FlowModuleSchema: [
    {
      id: [
        'string',
        '@',
        "Unique identifier for this step. Used to reference results via 'results.step_id'. Must be a valid identifier (alphanumeric, underscore, hyphen)",
      ],
      value: 'FlowModuleValueSchema',
      'stop_after_if?': [
        'StopAfterIfSchema',
        '@',
        'Early termination condition evaluated after this step completes',
      ],
      'stop_after_all_iters_if?': [
        'StopAfterIfSchema',
        '@',
        'For loops only - early termination condition evaluated after all iterations complete',
      ],
      'skip_if?': [
        {
          expr: [
            'string',
            '@',
            "JavaScript expression that returns true to skip. Can use 'flow_input' or 'results.<step_id>'",
          ],
        },
        '@',
        'Conditionally skip this step based on previous results or flow inputs',
      ],
      'sleep?': [
        'InputTransformSchema',
        '@',
        'Delay after this step completes, before the next step starts (in seconds or as expression)',
      ],
      'cache_ttl?': ['number', '@', "Cache duration in seconds for this step's results"],
      'cache_ignore_s3_path?': 'boolean',
      'timeout?': [
        'InputTransformSchema',
        '@',
        'Maximum execution time in seconds (static value or expression)',
      ],
      'delete_after_secs?': [
        'number.integer',
        '@',
        "If set, delete the step's args, result and logs after this many seconds following job completion",
      ],
      'summary?': ['string', '@', 'Short description of what this step does'],
      'mock?': [
        {
          'enabled?': ['boolean', '@', 'If true, return mock value instead of executing'],
          'return_value?': ['unknown', '@', 'Value to return when mocked'],
          'preview_only?': [
            'boolean',
            '@',
            'If true, the mock applies only to runs started as a flow preview (from the editor, and every job under it, subflows included). Absent or false, it applies to every run.',
          ],
        },
        '@',
        'Mock configuration for testing without executing the actual step',
      ],
      'suspend?': [
        {
          'required_events?': [
            'number.integer',
            '@',
            'Number of approvals required before continuing',
          ],
          'timeout?': [
            'number.integer',
            '@',
            'Timeout in seconds before auto-continuing or canceling',
          ],
          'resume_form?': [
            { 'schema?': [{}, '@', 'JSON Schema for the resume form'] },
            '@',
            'Form schema for collecting input when resuming',
          ],
          'user_auth_required?': ['boolean', '@', 'If true, only authenticated users can approve'],
          'user_groups_required?': [
            'InputTransformSchema',
            '@',
            'Expression or list of groups that can approve',
          ],
          'self_approval_disabled?': [
            'boolean',
            '@',
            'If true, the user who started the flow cannot approve',
          ],
          'hide_cancel?': ['boolean', '@', 'If true, hide the cancel button on the approval form'],
          'continue_on_disapprove_timeout?': [
            'boolean',
            '@',
            'If true, continue flow on timeout instead of canceling',
          ],
          'skin?': [
            "'detailed' | 'minimal'",
            '@',
            "How the approval request is presented, on the approval page and in Slack/Teams approval messages. 'detailed' (used when unset) shows the flow details (arguments, graph, approvers); 'minimal' shows only the request: the step description, form and approve/reject actions",
          ],
          'show_on_home?': [
            'boolean',
            '@',
            'If true, a run waiting on this step is listed on the Home page of each user who can approve it. Leave unset when the approval request is sent through another channel (Slack, Discord, email), so it does not sit there unanswered',
          ],
        },
        '@',
        'Configuration for approval/resume steps that wait for user input',
      ],
      'priority?': ['number', '@', 'Execution priority for this step (higher numbers run first)'],
      'continue_on_error?': ['boolean', '@', 'If true, flow continues even if this step fails'],
      'job_token_scopes?': [
        'string[] | null',
        '@',
        "Scopes the token of this step's jobs is restricted to (domain:action[:resource], e.g. oidc:write), on top of the flow's own restriction: a step can only narrow it. Applies to everything the step runs (loop and branch bodies, AI agent tools).",
      ],
      'retry?': ['RetrySchema', '@', 'Retry configuration if this step fails'],
      'debouncing?': [
        {
          'debounce_delay_s?': [
            'number.integer',
            '@',
            "Delay in seconds to debounce this step's executions across flow runs",
          ],
          'debounce_key?': [
            'string',
            '@',
            'Expression to group debounced executions. Supports $workspace and $args[name]. Default: $workspace/flow/<flow_path>-<step_id>',
          ],
          'debounce_args_to_accumulate?': [
            'string[]',
            '@',
            'Array-type arguments to accumulate across debounced executions',
          ],
          'max_total_debouncing_time?': [
            'number.integer',
            '@',
            'Maximum total time in seconds before forced execution',
          ],
          'max_total_debounces_amount?': [
            'number.integer',
            '@',
            'Maximum number of debounces before forced execution',
          ],
        },
        '@',
        'Debounce configuration for this step (EE only)',
      ],
    },
    '@',
    'A single step in a flow. Can be a script, subflow, loop, or branch',
  ],
  BranchAllSchema: [
    {
      branches: [
        [
          {
            'summary?': ['string', '@', "Short description of this branch's purpose"],
            'skip_failure?': [
              'boolean',
              '@',
              "If true, failure in this branch doesn't fail the entire flow",
            ],
            modules: ['FlowModuleSchema[]', '@', 'Steps to execute in this branch'],
          },
          '[]',
        ],
        '@',
        'Array of branches that all execute (either in parallel or sequentially)',
      ],
      type: "'branchall'",
      'parallel?': [
        'boolean',
        '@',
        'If true, all branches execute concurrently. If false, they execute sequentially',
      ],
      'parallelism?': [
        'InputTransformSchema',
        '@',
        'Maximum number of branches running at once when parallel=true. Can be static number or expression',
      ],
    },
    '@',
    'Parallel branching where all branches execute simultaneously. Unlike BranchOne, all branches run regardless of conditions. Useful for executing independent tasks concurrently',
  ],
  BranchOneSchema: [
    {
      branches: [
        [
          {
            'summary?': ['string', '@', 'Short description of this branch condition'],
            expr: [
              'string',
              '@',
              "JavaScript expression that returns boolean. Can use 'results.step_id' or 'flow_input'. First true expr wins",
            ],
            modules: ['FlowModuleSchema[]', '@', "Steps to execute if this branch's expr is true"],
          },
          '[]',
        ],
        '@',
        'Array of branches to evaluate in order. The first branch with expr evaluating to true executes',
      ],
      default: ['FlowModuleSchema[]', '@', 'Steps to execute if no branch expressions match'],
      type: "'branchone'",
    },
    '@',
    'Conditional branching where only the first matching branch executes. Branches are evaluated in order, and the first one with a true expression runs. If no branches match, the default branch executes',
  ],
  ForloopFlowSchema: [
    {
      modules: [
        'FlowModuleSchema[]',
        '@',
        "Steps to execute for each iteration. These can reference the iteration value via 'flow_input.iter.value'",
      ],
      iterator: [
        'InputTransformSchema',
        '@',
        "JavaScript expression that returns an array to iterate over. Can reference 'results.step_id' or 'flow_input'",
      ],
      skip_failures: [
        'boolean',
        '@',
        "If true, iteration failures don't stop the loop. Failed iterations return null",
      ],
      'failure_threshold?': [
        'InputTransformSchema',
        '@',
        "With skip_failures, the loop fails with an error named 'FailureThresholdReached' as soon as this many iterations have failed. Static number or expression (e.g. 'Math.ceil(flow_input.targets.length * 0.1)' for a percentage), evaluated once when the loop starts. A sequential loop stops at the iteration that reaches it. A parallel loop cancels the iterations no worker has picked up yet, including those held back by parallelism, while iterations already picked up finish; set parallelism to bound how many are in flight when the threshold is reached",
      ],
      type: "'forloopflow'",
      'parallel?': [
        'boolean',
        '@',
        'If true, iterations run concurrently (faster for I/O-bound operations). Use with parallelism to control concurrency',
      ],
      'parallelism?': [
        'InputTransformSchema',
        '@',
        'Maximum number of concurrent iterations when parallel=true. Limits resource usage. Can be static number or expression',
      ],
      'squash?': 'boolean',
      'iteration_label?': [
        'InputTransformSchema',
        '@',
        "Optional expression evaluated once per iteration into the label the run viewers show for it, e.g. 'flow_input.iter.value.name'. It can reference 'flow_input.iter' and 'results'. Purely informational, a failing expression leaves the iteration unlabelled and never fails it. Labels are capped at 100 characters",
      ],
    },
    '@',
    "Executes nested modules in a loop over an iterator. Inside the loop, use 'flow_input.iter.value' to access the current iteration value, and 'flow_input.iter.index' for the index. Supports parallel execution for better performance on I/O-bound operations",
  ],
  WhileloopFlowSchema: [
    {
      modules: ['FlowModuleSchema[]', '@', 'Steps to execute in each iteration'],
      skip_failures: [
        'boolean',
        '@',
        "If true, iteration failures don't stop the loop. Failed iterations return null",
      ],
      type: "'whileloopflow'",
      'parallel?': [
        'boolean',
        '@',
        'If true, iterations run concurrently (use with caution in while loops)',
      ],
      'parallelism?': [
        'InputTransformSchema',
        '@',
        'Maximum number of concurrent iterations when parallel=true',
      ],
      'squash?': 'boolean',
      'max_iterations?': [
        'number.integer >= 1',
        '@',
        "Maximum number of iterations. Checked after each iteration; when reached and stop_after_if did not stop the loop, the loop fails with an error named 'LoopExhausted'",
      ],
      'max_duration_secs?': [
        'number.integer >= 1',
        '@',
        "Maximum wall-clock seconds since the first iteration started, checked after each iteration. A running iteration is not interrupted, so the loop can exceed the limit by up to one iteration; the timeout of the body's steps caps an iteration. When reached and stop_after_if did not stop the loop, the loop fails with an error named 'LoopExhausted'",
      ],
      'failure_threshold?': [
        'InputTransformSchema',
        '@',
        "With skip_failures, the loop fails with an error named 'FailureThresholdReached' at the iteration that brings the failed iterations to this count. Static number or expression, evaluated once when the loop starts",
      ],
    },
    '@',
    "Executes nested modules repeatedly until stopped. The implicit iterator is the iteration counter, so 'flow_input.iter.value' equals 'flow_input.iter.index' (0, 1, 2, ...) and never carries state. To carry state across iterations, a step reads its own previous-iteration result via 'results.<its_own_id>' with a first-iteration fallback - the loop's stop_after_if must then be on that inner step (a plain single-step body with stop_after_if on the loop module does not resolve 'results' across iterations and never terminates); plain counters can instead be derived from 'flow_input.iter.index', which works in every configuration. stop_after_if is evaluated after each iteration - on the loop module 'result' is the last iteration's result",
  ],
  FlowModuleValueSchema: [
    [
      [
        [
          [
            [
              [
                [
                  [
                    [
                      ['RawScriptSchema', '&', { type: "'rawscript'" }],
                      '|',
                      ['PathScriptSchema', '&', { type: "'script'" }],
                    ],
                    '|',
                    ['PathFlowSchema', '&', { type: "'flow'" }],
                  ],
                  '|',
                  ['ForloopFlowSchema', '&', { type: "'forloopflow'" }],
                ],
                '|',
                ['WhileloopFlowSchema', '&', { type: "'whileloopflow'" }],
              ],
              '|',
              ['BranchOneSchema', '&', { type: "'branchone'" }],
            ],
            '|',
            ['BranchAllSchema', '&', { type: "'branchall'" }],
          ],
          '|',
          ['IdentitySchema', '&', { type: "'identity'" }],
        ],
        '|',
        ['AiAgentSchema', '&', { type: "'aiagent'" }],
      ],
      '|',
      ['AiDecisionSchema', '&', { type: "'aidecision'" }],
    ],
    '@',
    'The actual implementation of a flow step. Can be a script (inline or referenced), subflow, loop, branch, or special module type',
  ],
  AiAgentSchema: [
    {
      input_transforms: [
        {
          'provider?': 'ProviderTransformSchema',
          'output_type?': [
            'InputTransformSchema',
            '@',
            "Output format type.\nValid values: 'text' (default) - plain text response, 'image' - image generation\n",
          ],
          'user_message?': [
            'InputTransformSchema',
            '@',
            "The user's prompt/message to the AI agent. Supports variable interpolation with\nflow.input syntax. Required unless memory is off and `previous_messages` supplies\nthe prompt; image output always needs it.\n",
          ],
          'system_prompt?': [
            'InputTransformSchema',
            '@',
            "System instructions that guide the AI's behavior, persona, and response style. Optional.",
          ],
          'streaming?': [
            'InputTransformSchema',
            '@',
            'Boolean. If true, stream the AI response incrementally.\nStreaming events include: token_delta, reasoning_token_delta, tool_call, tool_call_arguments, tool_execution, tool_result\n',
          ],
          'memory?': [
            [
              [
                [
                  { value: 'MemoryConfigSchema', type: "'static'" },
                  '@',
                  'Static memory configuration passed directly to the AI agent',
                ],
                '|',
                ['JavascriptTransformSchema', '&', { type: "'javascript'" }],
              ],
              '|',
              ['AiTransformSchema', '&', { type: "'ai'" }],
            ],
            '@',
            'Memory configuration - can be static (MemoryConfig), JavaScript expression, or AI-determined',
          ],
          'memory_id?': [
            'InputTransformSchema',
            '@',
            "String. Names the memory this step reads and writes, overriding the memory id the run\nwas started with (the chat conversation, an app chat session or the `memory_id` run\nparameter). Leave unset to use the run's memory id. A fixed value shares one memory\nacross every run; an expression such as `flow_input.customer_id` keeps one memory per\nkey. When it evaluates to an empty value the agent runs without memory. Read only\nwhile `memory` is `window` or `compaction`: it is ignored when memory is off, and an\nolder `auto` or `manual` memory reads neither history input.\n",
          ],
          'previous_messages?': [
            'InputTransformSchema',
            '@',
            'Array of MemoryMessage. History supplied by the flow, sent between the system prompt\nand the user message. Read only while `memory` is off or absent: managed memory\nignores it, and an older `auto` or `manual` memory reads neither history input.\n',
          ],
          'output_schema?': [
            'InputTransformSchema',
            '@',
            "JSON Schema object defining structured output format. Used when you need the AI to return data in a specific shape.\nSupports standard JSON Schema properties: type, properties, required, items, enum, pattern, minLength, maxLength, minimum, maximum, etc.\nExample: { type: 'object', properties: { name: { type: 'string' }, age: { type: 'integer' } }, required: ['name'] }\n",
          ],
          'user_attachments?': [
            'InputTransformSchema',
            '@',
            "Array of file references (images or PDFs) for the AI agent.\nFormat: Array<{ bucket: string, key: string }> - S3 object references\nExample: [{ bucket: 'my-bucket', key: 'documents/report.pdf' }]\n",
          ],
          'enabled_tools?': [
            'InputTransformSchema',
            '@',
            "Array of strings naming which of the tools configured in `tools` the agent may call\nthis run. Leaving it unset carries every one of them; an empty array carries none.\nA tool is named as the model is shown it. An entry the model is shown nothing of is\nnamed by what identifies it instead: an MCP server by its resource path, carrying\nevery tool it exposes (which of them stays that entry's include_tools/exclude_tools),\nand a websearch entry by the reserved name '__wm_web_search', whatever summary it carries\n(no tool may take that name).\nExample: ['get_user', 'u/admin/github_mcp', '__wm_web_search']\n",
          ],
          'max_completion_tokens?': [
            'InputTransformSchema',
            '@',
            'Integer. Maximum number of tokens the AI will generate in its response.\nRange: 1 to 4,294,967,295. Typical values: 256-4096 for most use cases.\n',
          ],
          'temperature?': [
            'InputTransformSchema',
            '@',
            'Float. Controls randomness/creativity of responses.\nRange: 0.0 to 2.0 (provider-dependent)\n- 0.0 = deterministic, focused responses\n- 0.7 = balanced (common default)\n- 1.0+ = more creative/random\n',
          ],
          'max_iterations?': [
            'InputTransformSchema',
            '@',
            'Number. Limits how many times the agent can loop through reasoning and tool use.\nRange: 1-1000.\n',
          ],
          'model?': [
            'InputTransformSchema',
            '@',
            "String. Only on a step linked to a saved agent (see `agent`): replaces the model\nsaved on the agent for this step's runs, on the agent's own provider resource. An\nempty value keeps the saved model. Set it to an expression such as\n`flow_input.model` to choose the model per run.\n",
          ],
          'reasoning_effort?': [
            'InputTransformSchema',
            '@',
            "String. Only on a step linked to a saved agent (see `agent`): replaces the reasoning\neffort saved on the agent for this step's runs, as a provider-native token (e.g.\n'low', 'high', 'none'). An empty value sends no effort, so the model runs at its\ndefault. Leave the input out to keep the saved effort, which holds only while the\nstep runs the saved model. A step that is not linked sets both inside `provider`.\n",
          ],
        },
        '@',
        'Input parameters for the AI agent mapped to their values',
      ],
      'tools?': [
        [
          [
            {
              id: [
                'string',
                '@',
                "Unique identifier for this tool. Cannot contain spaces - use underscores instead (e.g., 'get_user_data' not 'get user data')",
              ],
              'summary?': [
                'string',
                '@',
                "The name the AI agent calls this tool by, not a human label. On a flowmodule tool it must match ^[a-zA-Z0-9_]+$ - letters, numbers and underscores only (e.g. 'search_documentation', not 'Search documentation') - and always be set; on an mcp, websearch or question tool it is a plain label. Put the human-readable explanation in 'description'.",
              ],
              'description?': [
                'string',
                '@',
                'Free-text description of the tool given to the AI to decide when and how to call it. Overrides the description auto-derived from the underlying script.',
              ],
              'job_token_scopes?': [
                'string[] | null',
                '@',
                "Scopes the token of this tool's jobs is restricted to, on top of the agent step's own restriction: a tool can only narrow it.",
              ],
              'requires_approval?': [
                'boolean',
                '@',
                "Flowmodule and mcp tools only. Each call waits for a person to approve or reject it from the flow's run page or chat, without the agent holding a worker. Calls in the same turn that do not require approval run right away. A rejected call, or one nobody answers within 30 minutes, is reported to the AI as not run.",
              ],
              'background?': [
                'boolean',
                '@',
                "Flowmodule tools only. The agent is answered as soon as the tool's job starts and keeps working; the job's result reaches it in a later message. If the agent finishes its answer first, it stops without holding a worker until the job is done, then continues with the result.",
              ],
              'background_after_secs?': [
                'number.integer >= 1',
                '@',
                "Flowmodule tools only, with background unset. The agent waits up to this many seconds for the tool's job and gets its result as usual; a job still running then continues as a background one, its result reaching the agent in a later message.",
              ],
              value: [
                [
                  [
                    [
                      [
                        [{ tool_type: "'flowmodule'" }, '&', 'FlowModuleValueSchema'],
                        '@',
                        'A tool implemented as a flow module (script, flow, etc.). The AI can call this like any other flow module',
                      ],
                      '|',
                      [
                        {
                          tool_type: "'mcp'",
                          resource_path: [
                            'string',
                            '@',
                            'Path to the MCP resource/server configuration',
                          ],
                          'include_tools?': [
                            'string[]',
                            '@',
                            'Whitelist of specific tools to include from this MCP server',
                          ],
                          'exclude_tools?': [
                            'string[]',
                            '@',
                            'Blacklist of tools to exclude from this MCP server',
                          ],
                        },
                        '@',
                        'Reference to an external MCP (Model Context Protocol) tool. The AI can call tools from MCP servers',
                      ],
                    ],
                    '|',
                    [
                      { tool_type: "'websearch'" },
                      '@',
                      'A tool implemented as a websearch tool. The AI can call this like any other websearch tool',
                    ],
                  ],
                  '|',
                  [
                    {
                      tool_type: "'question'",
                      'timeout?': [
                        'number.integer',
                        '@',
                        'Seconds to wait for an answer before the question is reported to the AI as timed out. Defaults to 1800.',
                      ],
                    },
                    '@',
                    "Built-in tool the AI calls as ask_question: the agent stops, releasing its worker, until someone answers from the flow's run page or chat or the question times out, then resumes with the answer as the tool result.",
                  ],
                ],
                '@',
                'The implementation of a tool. Can be a flow module (script/flow) or an MCP tool reference',
              ],
            },
            '@',
            'A tool available to an AI agent. Can be a flow module or an external MCP (Model Context Protocol) tool',
          ],
          '[]',
        ],
        '@',
        'Array of tools the agent can use. The agent decides which tools to call based on the task',
      ],
      type: "'aiagent'",
      'tag?': [
        'string',
        '@',
        "Worker group tag for execution routing. If not set, the AI agent step runs on the flow's tag (default `flow`)",
      ],
      'omit_output_from_conversation?': [
        'boolean',
        '@',
        'If true, this AI agent step does not persist its assistant or tool messages to the flow conversation when chat mode is enabled.',
      ],
      'agent?': [
        'string',
        '@',
        "Path of a reusable `ai_agent` resource (hybrid linking). When set, the agent brain\nconfig (provider/model/system prompt/etc.) and tool set are resolved at runtime from\nthat resource; the module's input_transforms then only carry the flow-local inputs\n(user_message, user_attachments, enabled_tools and the history inputs memory_id and previous_messages)\nand, optionally, the `model` and `reasoning_effort` overrides of what the agent saved.\n",
      ],
      'tool_inputs?': [
        { '[string]': { '[string]': 'InputTransformSchema' } },
        '@',
        "Host-local wiring for an agent's tool inputs, keyed by tool id then input key. Binds the\nreferenced agent's tools to this flow's context (flow_input/results) without mutating the\nshared resource; overlaid onto the tools' input_transforms at runtime — including when\n`agent` is unset, since a step forked for editing keeps these overrides until it is saved\nback or unlinked.\n",
      ],
      'parallel?': [
        'boolean',
        '@',
        'If true, the agent can execute multiple tool calls in parallel',
      ],
    },
    '@',
    'AI agent step that can use tools to accomplish tasks. The agent receives inputs and can call any of its configured tools to complete the task',
  ],
})
  .export()
  .WhileloopFlowSchema.configure({ ref: 'WhileloopFlow' })

export type WhileloopFlow = typeof WhileloopFlowSchema.infer

export const BranchOneSchema = scope({
  StopAfterIfSchema: StopAfterIfSchema,
  InputTransformSchema: InputTransformSchema,
  RetrySchema: RetrySchema,
  RawScriptSchema: RawScriptSchema,
  PathScriptSchema: PathScriptSchema,
  PathFlowSchema: PathFlowSchema,
  IdentitySchema: IdentitySchema,
  AiDecisionSchema: AiDecisionSchema,
  ProviderTransformSchema: ProviderTransformSchema,
  MemoryConfigSchema: MemoryConfigSchema,
  JavascriptTransformSchema: JavascriptTransformSchema,
  AiTransformSchema: AiTransformSchema,
  FlowModuleSchema: [
    {
      id: [
        'string',
        '@',
        "Unique identifier for this step. Used to reference results via 'results.step_id'. Must be a valid identifier (alphanumeric, underscore, hyphen)",
      ],
      value: 'FlowModuleValueSchema',
      'stop_after_if?': [
        'StopAfterIfSchema',
        '@',
        'Early termination condition evaluated after this step completes',
      ],
      'stop_after_all_iters_if?': [
        'StopAfterIfSchema',
        '@',
        'For loops only - early termination condition evaluated after all iterations complete',
      ],
      'skip_if?': [
        {
          expr: [
            'string',
            '@',
            "JavaScript expression that returns true to skip. Can use 'flow_input' or 'results.<step_id>'",
          ],
        },
        '@',
        'Conditionally skip this step based on previous results or flow inputs',
      ],
      'sleep?': [
        'InputTransformSchema',
        '@',
        'Delay after this step completes, before the next step starts (in seconds or as expression)',
      ],
      'cache_ttl?': ['number', '@', "Cache duration in seconds for this step's results"],
      'cache_ignore_s3_path?': 'boolean',
      'timeout?': [
        'InputTransformSchema',
        '@',
        'Maximum execution time in seconds (static value or expression)',
      ],
      'delete_after_secs?': [
        'number.integer',
        '@',
        "If set, delete the step's args, result and logs after this many seconds following job completion",
      ],
      'summary?': ['string', '@', 'Short description of what this step does'],
      'mock?': [
        {
          'enabled?': ['boolean', '@', 'If true, return mock value instead of executing'],
          'return_value?': ['unknown', '@', 'Value to return when mocked'],
          'preview_only?': [
            'boolean',
            '@',
            'If true, the mock applies only to runs started as a flow preview (from the editor, and every job under it, subflows included). Absent or false, it applies to every run.',
          ],
        },
        '@',
        'Mock configuration for testing without executing the actual step',
      ],
      'suspend?': [
        {
          'required_events?': [
            'number.integer',
            '@',
            'Number of approvals required before continuing',
          ],
          'timeout?': [
            'number.integer',
            '@',
            'Timeout in seconds before auto-continuing or canceling',
          ],
          'resume_form?': [
            { 'schema?': [{}, '@', 'JSON Schema for the resume form'] },
            '@',
            'Form schema for collecting input when resuming',
          ],
          'user_auth_required?': ['boolean', '@', 'If true, only authenticated users can approve'],
          'user_groups_required?': [
            'InputTransformSchema',
            '@',
            'Expression or list of groups that can approve',
          ],
          'self_approval_disabled?': [
            'boolean',
            '@',
            'If true, the user who started the flow cannot approve',
          ],
          'hide_cancel?': ['boolean', '@', 'If true, hide the cancel button on the approval form'],
          'continue_on_disapprove_timeout?': [
            'boolean',
            '@',
            'If true, continue flow on timeout instead of canceling',
          ],
          'skin?': [
            "'detailed' | 'minimal'",
            '@',
            "How the approval request is presented, on the approval page and in Slack/Teams approval messages. 'detailed' (used when unset) shows the flow details (arguments, graph, approvers); 'minimal' shows only the request: the step description, form and approve/reject actions",
          ],
          'show_on_home?': [
            'boolean',
            '@',
            'If true, a run waiting on this step is listed on the Home page of each user who can approve it. Leave unset when the approval request is sent through another channel (Slack, Discord, email), so it does not sit there unanswered',
          ],
        },
        '@',
        'Configuration for approval/resume steps that wait for user input',
      ],
      'priority?': ['number', '@', 'Execution priority for this step (higher numbers run first)'],
      'continue_on_error?': ['boolean', '@', 'If true, flow continues even if this step fails'],
      'job_token_scopes?': [
        'string[] | null',
        '@',
        "Scopes the token of this step's jobs is restricted to (domain:action[:resource], e.g. oidc:write), on top of the flow's own restriction: a step can only narrow it. Applies to everything the step runs (loop and branch bodies, AI agent tools).",
      ],
      'retry?': ['RetrySchema', '@', 'Retry configuration if this step fails'],
      'debouncing?': [
        {
          'debounce_delay_s?': [
            'number.integer',
            '@',
            "Delay in seconds to debounce this step's executions across flow runs",
          ],
          'debounce_key?': [
            'string',
            '@',
            'Expression to group debounced executions. Supports $workspace and $args[name]. Default: $workspace/flow/<flow_path>-<step_id>',
          ],
          'debounce_args_to_accumulate?': [
            'string[]',
            '@',
            'Array-type arguments to accumulate across debounced executions',
          ],
          'max_total_debouncing_time?': [
            'number.integer',
            '@',
            'Maximum total time in seconds before forced execution',
          ],
          'max_total_debounces_amount?': [
            'number.integer',
            '@',
            'Maximum number of debounces before forced execution',
          ],
        },
        '@',
        'Debounce configuration for this step (EE only)',
      ],
    },
    '@',
    'A single step in a flow. Can be a script, subflow, loop, or branch',
  ],
  BranchAllSchema: [
    {
      branches: [
        [
          {
            'summary?': ['string', '@', "Short description of this branch's purpose"],
            'skip_failure?': [
              'boolean',
              '@',
              "If true, failure in this branch doesn't fail the entire flow",
            ],
            modules: ['FlowModuleSchema[]', '@', 'Steps to execute in this branch'],
          },
          '[]',
        ],
        '@',
        'Array of branches that all execute (either in parallel or sequentially)',
      ],
      type: "'branchall'",
      'parallel?': [
        'boolean',
        '@',
        'If true, all branches execute concurrently. If false, they execute sequentially',
      ],
      'parallelism?': [
        'InputTransformSchema',
        '@',
        'Maximum number of branches running at once when parallel=true. Can be static number or expression',
      ],
    },
    '@',
    'Parallel branching where all branches execute simultaneously. Unlike BranchOne, all branches run regardless of conditions. Useful for executing independent tasks concurrently',
  ],
  BranchOneSchema: [
    {
      branches: [
        [
          {
            'summary?': ['string', '@', 'Short description of this branch condition'],
            expr: [
              'string',
              '@',
              "JavaScript expression that returns boolean. Can use 'results.step_id' or 'flow_input'. First true expr wins",
            ],
            modules: ['FlowModuleSchema[]', '@', "Steps to execute if this branch's expr is true"],
          },
          '[]',
        ],
        '@',
        'Array of branches to evaluate in order. The first branch with expr evaluating to true executes',
      ],
      default: ['FlowModuleSchema[]', '@', 'Steps to execute if no branch expressions match'],
      type: "'branchone'",
    },
    '@',
    'Conditional branching where only the first matching branch executes. Branches are evaluated in order, and the first one with a true expression runs. If no branches match, the default branch executes',
  ],
  ForloopFlowSchema: [
    {
      modules: [
        'FlowModuleSchema[]',
        '@',
        "Steps to execute for each iteration. These can reference the iteration value via 'flow_input.iter.value'",
      ],
      iterator: [
        'InputTransformSchema',
        '@',
        "JavaScript expression that returns an array to iterate over. Can reference 'results.step_id' or 'flow_input'",
      ],
      skip_failures: [
        'boolean',
        '@',
        "If true, iteration failures don't stop the loop. Failed iterations return null",
      ],
      'failure_threshold?': [
        'InputTransformSchema',
        '@',
        "With skip_failures, the loop fails with an error named 'FailureThresholdReached' as soon as this many iterations have failed. Static number or expression (e.g. 'Math.ceil(flow_input.targets.length * 0.1)' for a percentage), evaluated once when the loop starts. A sequential loop stops at the iteration that reaches it. A parallel loop cancels the iterations no worker has picked up yet, including those held back by parallelism, while iterations already picked up finish; set parallelism to bound how many are in flight when the threshold is reached",
      ],
      type: "'forloopflow'",
      'parallel?': [
        'boolean',
        '@',
        'If true, iterations run concurrently (faster for I/O-bound operations). Use with parallelism to control concurrency',
      ],
      'parallelism?': [
        'InputTransformSchema',
        '@',
        'Maximum number of concurrent iterations when parallel=true. Limits resource usage. Can be static number or expression',
      ],
      'squash?': 'boolean',
      'iteration_label?': [
        'InputTransformSchema',
        '@',
        "Optional expression evaluated once per iteration into the label the run viewers show for it, e.g. 'flow_input.iter.value.name'. It can reference 'flow_input.iter' and 'results'. Purely informational, a failing expression leaves the iteration unlabelled and never fails it. Labels are capped at 100 characters",
      ],
    },
    '@',
    "Executes nested modules in a loop over an iterator. Inside the loop, use 'flow_input.iter.value' to access the current iteration value, and 'flow_input.iter.index' for the index. Supports parallel execution for better performance on I/O-bound operations",
  ],
  WhileloopFlowSchema: [
    {
      modules: ['FlowModuleSchema[]', '@', 'Steps to execute in each iteration'],
      skip_failures: [
        'boolean',
        '@',
        "If true, iteration failures don't stop the loop. Failed iterations return null",
      ],
      type: "'whileloopflow'",
      'parallel?': [
        'boolean',
        '@',
        'If true, iterations run concurrently (use with caution in while loops)',
      ],
      'parallelism?': [
        'InputTransformSchema',
        '@',
        'Maximum number of concurrent iterations when parallel=true',
      ],
      'squash?': 'boolean',
      'max_iterations?': [
        'number.integer >= 1',
        '@',
        "Maximum number of iterations. Checked after each iteration; when reached and stop_after_if did not stop the loop, the loop fails with an error named 'LoopExhausted'",
      ],
      'max_duration_secs?': [
        'number.integer >= 1',
        '@',
        "Maximum wall-clock seconds since the first iteration started, checked after each iteration. A running iteration is not interrupted, so the loop can exceed the limit by up to one iteration; the timeout of the body's steps caps an iteration. When reached and stop_after_if did not stop the loop, the loop fails with an error named 'LoopExhausted'",
      ],
      'failure_threshold?': [
        'InputTransformSchema',
        '@',
        "With skip_failures, the loop fails with an error named 'FailureThresholdReached' at the iteration that brings the failed iterations to this count. Static number or expression, evaluated once when the loop starts",
      ],
    },
    '@',
    "Executes nested modules repeatedly until stopped. The implicit iterator is the iteration counter, so 'flow_input.iter.value' equals 'flow_input.iter.index' (0, 1, 2, ...) and never carries state. To carry state across iterations, a step reads its own previous-iteration result via 'results.<its_own_id>' with a first-iteration fallback - the loop's stop_after_if must then be on that inner step (a plain single-step body with stop_after_if on the loop module does not resolve 'results' across iterations and never terminates); plain counters can instead be derived from 'flow_input.iter.index', which works in every configuration. stop_after_if is evaluated after each iteration - on the loop module 'result' is the last iteration's result",
  ],
  FlowModuleValueSchema: [
    [
      [
        [
          [
            [
              [
                [
                  [
                    [
                      ['RawScriptSchema', '&', { type: "'rawscript'" }],
                      '|',
                      ['PathScriptSchema', '&', { type: "'script'" }],
                    ],
                    '|',
                    ['PathFlowSchema', '&', { type: "'flow'" }],
                  ],
                  '|',
                  ['ForloopFlowSchema', '&', { type: "'forloopflow'" }],
                ],
                '|',
                ['WhileloopFlowSchema', '&', { type: "'whileloopflow'" }],
              ],
              '|',
              ['BranchOneSchema', '&', { type: "'branchone'" }],
            ],
            '|',
            ['BranchAllSchema', '&', { type: "'branchall'" }],
          ],
          '|',
          ['IdentitySchema', '&', { type: "'identity'" }],
        ],
        '|',
        ['AiAgentSchema', '&', { type: "'aiagent'" }],
      ],
      '|',
      ['AiDecisionSchema', '&', { type: "'aidecision'" }],
    ],
    '@',
    'The actual implementation of a flow step. Can be a script (inline or referenced), subflow, loop, branch, or special module type',
  ],
  AiAgentSchema: [
    {
      input_transforms: [
        {
          'provider?': 'ProviderTransformSchema',
          'output_type?': [
            'InputTransformSchema',
            '@',
            "Output format type.\nValid values: 'text' (default) - plain text response, 'image' - image generation\n",
          ],
          'user_message?': [
            'InputTransformSchema',
            '@',
            "The user's prompt/message to the AI agent. Supports variable interpolation with\nflow.input syntax. Required unless memory is off and `previous_messages` supplies\nthe prompt; image output always needs it.\n",
          ],
          'system_prompt?': [
            'InputTransformSchema',
            '@',
            "System instructions that guide the AI's behavior, persona, and response style. Optional.",
          ],
          'streaming?': [
            'InputTransformSchema',
            '@',
            'Boolean. If true, stream the AI response incrementally.\nStreaming events include: token_delta, reasoning_token_delta, tool_call, tool_call_arguments, tool_execution, tool_result\n',
          ],
          'memory?': [
            [
              [
                [
                  { value: 'MemoryConfigSchema', type: "'static'" },
                  '@',
                  'Static memory configuration passed directly to the AI agent',
                ],
                '|',
                ['JavascriptTransformSchema', '&', { type: "'javascript'" }],
              ],
              '|',
              ['AiTransformSchema', '&', { type: "'ai'" }],
            ],
            '@',
            'Memory configuration - can be static (MemoryConfig), JavaScript expression, or AI-determined',
          ],
          'memory_id?': [
            'InputTransformSchema',
            '@',
            "String. Names the memory this step reads and writes, overriding the memory id the run\nwas started with (the chat conversation, an app chat session or the `memory_id` run\nparameter). Leave unset to use the run's memory id. A fixed value shares one memory\nacross every run; an expression such as `flow_input.customer_id` keeps one memory per\nkey. When it evaluates to an empty value the agent runs without memory. Read only\nwhile `memory` is `window` or `compaction`: it is ignored when memory is off, and an\nolder `auto` or `manual` memory reads neither history input.\n",
          ],
          'previous_messages?': [
            'InputTransformSchema',
            '@',
            'Array of MemoryMessage. History supplied by the flow, sent between the system prompt\nand the user message. Read only while `memory` is off or absent: managed memory\nignores it, and an older `auto` or `manual` memory reads neither history input.\n',
          ],
          'output_schema?': [
            'InputTransformSchema',
            '@',
            "JSON Schema object defining structured output format. Used when you need the AI to return data in a specific shape.\nSupports standard JSON Schema properties: type, properties, required, items, enum, pattern, minLength, maxLength, minimum, maximum, etc.\nExample: { type: 'object', properties: { name: { type: 'string' }, age: { type: 'integer' } }, required: ['name'] }\n",
          ],
          'user_attachments?': [
            'InputTransformSchema',
            '@',
            "Array of file references (images or PDFs) for the AI agent.\nFormat: Array<{ bucket: string, key: string }> - S3 object references\nExample: [{ bucket: 'my-bucket', key: 'documents/report.pdf' }]\n",
          ],
          'enabled_tools?': [
            'InputTransformSchema',
            '@',
            "Array of strings naming which of the tools configured in `tools` the agent may call\nthis run. Leaving it unset carries every one of them; an empty array carries none.\nA tool is named as the model is shown it. An entry the model is shown nothing of is\nnamed by what identifies it instead: an MCP server by its resource path, carrying\nevery tool it exposes (which of them stays that entry's include_tools/exclude_tools),\nand a websearch entry by the reserved name '__wm_web_search', whatever summary it carries\n(no tool may take that name).\nExample: ['get_user', 'u/admin/github_mcp', '__wm_web_search']\n",
          ],
          'max_completion_tokens?': [
            'InputTransformSchema',
            '@',
            'Integer. Maximum number of tokens the AI will generate in its response.\nRange: 1 to 4,294,967,295. Typical values: 256-4096 for most use cases.\n',
          ],
          'temperature?': [
            'InputTransformSchema',
            '@',
            'Float. Controls randomness/creativity of responses.\nRange: 0.0 to 2.0 (provider-dependent)\n- 0.0 = deterministic, focused responses\n- 0.7 = balanced (common default)\n- 1.0+ = more creative/random\n',
          ],
          'max_iterations?': [
            'InputTransformSchema',
            '@',
            'Number. Limits how many times the agent can loop through reasoning and tool use.\nRange: 1-1000.\n',
          ],
          'model?': [
            'InputTransformSchema',
            '@',
            "String. Only on a step linked to a saved agent (see `agent`): replaces the model\nsaved on the agent for this step's runs, on the agent's own provider resource. An\nempty value keeps the saved model. Set it to an expression such as\n`flow_input.model` to choose the model per run.\n",
          ],
          'reasoning_effort?': [
            'InputTransformSchema',
            '@',
            "String. Only on a step linked to a saved agent (see `agent`): replaces the reasoning\neffort saved on the agent for this step's runs, as a provider-native token (e.g.\n'low', 'high', 'none'). An empty value sends no effort, so the model runs at its\ndefault. Leave the input out to keep the saved effort, which holds only while the\nstep runs the saved model. A step that is not linked sets both inside `provider`.\n",
          ],
        },
        '@',
        'Input parameters for the AI agent mapped to their values',
      ],
      'tools?': [
        [
          [
            {
              id: [
                'string',
                '@',
                "Unique identifier for this tool. Cannot contain spaces - use underscores instead (e.g., 'get_user_data' not 'get user data')",
              ],
              'summary?': [
                'string',
                '@',
                "The name the AI agent calls this tool by, not a human label. On a flowmodule tool it must match ^[a-zA-Z0-9_]+$ - letters, numbers and underscores only (e.g. 'search_documentation', not 'Search documentation') - and always be set; on an mcp, websearch or question tool it is a plain label. Put the human-readable explanation in 'description'.",
              ],
              'description?': [
                'string',
                '@',
                'Free-text description of the tool given to the AI to decide when and how to call it. Overrides the description auto-derived from the underlying script.',
              ],
              'job_token_scopes?': [
                'string[] | null',
                '@',
                "Scopes the token of this tool's jobs is restricted to, on top of the agent step's own restriction: a tool can only narrow it.",
              ],
              'requires_approval?': [
                'boolean',
                '@',
                "Flowmodule and mcp tools only. Each call waits for a person to approve or reject it from the flow's run page or chat, without the agent holding a worker. Calls in the same turn that do not require approval run right away. A rejected call, or one nobody answers within 30 minutes, is reported to the AI as not run.",
              ],
              'background?': [
                'boolean',
                '@',
                "Flowmodule tools only. The agent is answered as soon as the tool's job starts and keeps working; the job's result reaches it in a later message. If the agent finishes its answer first, it stops without holding a worker until the job is done, then continues with the result.",
              ],
              'background_after_secs?': [
                'number.integer >= 1',
                '@',
                "Flowmodule tools only, with background unset. The agent waits up to this many seconds for the tool's job and gets its result as usual; a job still running then continues as a background one, its result reaching the agent in a later message.",
              ],
              value: [
                [
                  [
                    [
                      [
                        [{ tool_type: "'flowmodule'" }, '&', 'FlowModuleValueSchema'],
                        '@',
                        'A tool implemented as a flow module (script, flow, etc.). The AI can call this like any other flow module',
                      ],
                      '|',
                      [
                        {
                          tool_type: "'mcp'",
                          resource_path: [
                            'string',
                            '@',
                            'Path to the MCP resource/server configuration',
                          ],
                          'include_tools?': [
                            'string[]',
                            '@',
                            'Whitelist of specific tools to include from this MCP server',
                          ],
                          'exclude_tools?': [
                            'string[]',
                            '@',
                            'Blacklist of tools to exclude from this MCP server',
                          ],
                        },
                        '@',
                        'Reference to an external MCP (Model Context Protocol) tool. The AI can call tools from MCP servers',
                      ],
                    ],
                    '|',
                    [
                      { tool_type: "'websearch'" },
                      '@',
                      'A tool implemented as a websearch tool. The AI can call this like any other websearch tool',
                    ],
                  ],
                  '|',
                  [
                    {
                      tool_type: "'question'",
                      'timeout?': [
                        'number.integer',
                        '@',
                        'Seconds to wait for an answer before the question is reported to the AI as timed out. Defaults to 1800.',
                      ],
                    },
                    '@',
                    "Built-in tool the AI calls as ask_question: the agent stops, releasing its worker, until someone answers from the flow's run page or chat or the question times out, then resumes with the answer as the tool result.",
                  ],
                ],
                '@',
                'The implementation of a tool. Can be a flow module (script/flow) or an MCP tool reference',
              ],
            },
            '@',
            'A tool available to an AI agent. Can be a flow module or an external MCP (Model Context Protocol) tool',
          ],
          '[]',
        ],
        '@',
        'Array of tools the agent can use. The agent decides which tools to call based on the task',
      ],
      type: "'aiagent'",
      'tag?': [
        'string',
        '@',
        "Worker group tag for execution routing. If not set, the AI agent step runs on the flow's tag (default `flow`)",
      ],
      'omit_output_from_conversation?': [
        'boolean',
        '@',
        'If true, this AI agent step does not persist its assistant or tool messages to the flow conversation when chat mode is enabled.',
      ],
      'agent?': [
        'string',
        '@',
        "Path of a reusable `ai_agent` resource (hybrid linking). When set, the agent brain\nconfig (provider/model/system prompt/etc.) and tool set are resolved at runtime from\nthat resource; the module's input_transforms then only carry the flow-local inputs\n(user_message, user_attachments, enabled_tools and the history inputs memory_id and previous_messages)\nand, optionally, the `model` and `reasoning_effort` overrides of what the agent saved.\n",
      ],
      'tool_inputs?': [
        { '[string]': { '[string]': 'InputTransformSchema' } },
        '@',
        "Host-local wiring for an agent's tool inputs, keyed by tool id then input key. Binds the\nreferenced agent's tools to this flow's context (flow_input/results) without mutating the\nshared resource; overlaid onto the tools' input_transforms at runtime — including when\n`agent` is unset, since a step forked for editing keeps these overrides until it is saved\nback or unlinked.\n",
      ],
      'parallel?': [
        'boolean',
        '@',
        'If true, the agent can execute multiple tool calls in parallel',
      ],
    },
    '@',
    'AI agent step that can use tools to accomplish tasks. The agent receives inputs and can call any of its configured tools to complete the task',
  ],
})
  .export()
  .BranchOneSchema.configure({ ref: 'BranchOne' })

export type BranchOne = typeof BranchOneSchema.infer

export const BranchAllSchema = scope({
  StopAfterIfSchema: StopAfterIfSchema,
  InputTransformSchema: InputTransformSchema,
  RetrySchema: RetrySchema,
  RawScriptSchema: RawScriptSchema,
  PathScriptSchema: PathScriptSchema,
  PathFlowSchema: PathFlowSchema,
  IdentitySchema: IdentitySchema,
  AiDecisionSchema: AiDecisionSchema,
  ProviderTransformSchema: ProviderTransformSchema,
  MemoryConfigSchema: MemoryConfigSchema,
  JavascriptTransformSchema: JavascriptTransformSchema,
  AiTransformSchema: AiTransformSchema,
  FlowModuleSchema: [
    {
      id: [
        'string',
        '@',
        "Unique identifier for this step. Used to reference results via 'results.step_id'. Must be a valid identifier (alphanumeric, underscore, hyphen)",
      ],
      value: 'FlowModuleValueSchema',
      'stop_after_if?': [
        'StopAfterIfSchema',
        '@',
        'Early termination condition evaluated after this step completes',
      ],
      'stop_after_all_iters_if?': [
        'StopAfterIfSchema',
        '@',
        'For loops only - early termination condition evaluated after all iterations complete',
      ],
      'skip_if?': [
        {
          expr: [
            'string',
            '@',
            "JavaScript expression that returns true to skip. Can use 'flow_input' or 'results.<step_id>'",
          ],
        },
        '@',
        'Conditionally skip this step based on previous results or flow inputs',
      ],
      'sleep?': [
        'InputTransformSchema',
        '@',
        'Delay after this step completes, before the next step starts (in seconds or as expression)',
      ],
      'cache_ttl?': ['number', '@', "Cache duration in seconds for this step's results"],
      'cache_ignore_s3_path?': 'boolean',
      'timeout?': [
        'InputTransformSchema',
        '@',
        'Maximum execution time in seconds (static value or expression)',
      ],
      'delete_after_secs?': [
        'number.integer',
        '@',
        "If set, delete the step's args, result and logs after this many seconds following job completion",
      ],
      'summary?': ['string', '@', 'Short description of what this step does'],
      'mock?': [
        {
          'enabled?': ['boolean', '@', 'If true, return mock value instead of executing'],
          'return_value?': ['unknown', '@', 'Value to return when mocked'],
          'preview_only?': [
            'boolean',
            '@',
            'If true, the mock applies only to runs started as a flow preview (from the editor, and every job under it, subflows included). Absent or false, it applies to every run.',
          ],
        },
        '@',
        'Mock configuration for testing without executing the actual step',
      ],
      'suspend?': [
        {
          'required_events?': [
            'number.integer',
            '@',
            'Number of approvals required before continuing',
          ],
          'timeout?': [
            'number.integer',
            '@',
            'Timeout in seconds before auto-continuing or canceling',
          ],
          'resume_form?': [
            { 'schema?': [{}, '@', 'JSON Schema for the resume form'] },
            '@',
            'Form schema for collecting input when resuming',
          ],
          'user_auth_required?': ['boolean', '@', 'If true, only authenticated users can approve'],
          'user_groups_required?': [
            'InputTransformSchema',
            '@',
            'Expression or list of groups that can approve',
          ],
          'self_approval_disabled?': [
            'boolean',
            '@',
            'If true, the user who started the flow cannot approve',
          ],
          'hide_cancel?': ['boolean', '@', 'If true, hide the cancel button on the approval form'],
          'continue_on_disapprove_timeout?': [
            'boolean',
            '@',
            'If true, continue flow on timeout instead of canceling',
          ],
          'skin?': [
            "'detailed' | 'minimal'",
            '@',
            "How the approval request is presented, on the approval page and in Slack/Teams approval messages. 'detailed' (used when unset) shows the flow details (arguments, graph, approvers); 'minimal' shows only the request: the step description, form and approve/reject actions",
          ],
          'show_on_home?': [
            'boolean',
            '@',
            'If true, a run waiting on this step is listed on the Home page of each user who can approve it. Leave unset when the approval request is sent through another channel (Slack, Discord, email), so it does not sit there unanswered',
          ],
        },
        '@',
        'Configuration for approval/resume steps that wait for user input',
      ],
      'priority?': ['number', '@', 'Execution priority for this step (higher numbers run first)'],
      'continue_on_error?': ['boolean', '@', 'If true, flow continues even if this step fails'],
      'job_token_scopes?': [
        'string[] | null',
        '@',
        "Scopes the token of this step's jobs is restricted to (domain:action[:resource], e.g. oidc:write), on top of the flow's own restriction: a step can only narrow it. Applies to everything the step runs (loop and branch bodies, AI agent tools).",
      ],
      'retry?': ['RetrySchema', '@', 'Retry configuration if this step fails'],
      'debouncing?': [
        {
          'debounce_delay_s?': [
            'number.integer',
            '@',
            "Delay in seconds to debounce this step's executions across flow runs",
          ],
          'debounce_key?': [
            'string',
            '@',
            'Expression to group debounced executions. Supports $workspace and $args[name]. Default: $workspace/flow/<flow_path>-<step_id>',
          ],
          'debounce_args_to_accumulate?': [
            'string[]',
            '@',
            'Array-type arguments to accumulate across debounced executions',
          ],
          'max_total_debouncing_time?': [
            'number.integer',
            '@',
            'Maximum total time in seconds before forced execution',
          ],
          'max_total_debounces_amount?': [
            'number.integer',
            '@',
            'Maximum number of debounces before forced execution',
          ],
        },
        '@',
        'Debounce configuration for this step (EE only)',
      ],
    },
    '@',
    'A single step in a flow. Can be a script, subflow, loop, or branch',
  ],
  BranchAllSchema: [
    {
      branches: [
        [
          {
            'summary?': ['string', '@', "Short description of this branch's purpose"],
            'skip_failure?': [
              'boolean',
              '@',
              "If true, failure in this branch doesn't fail the entire flow",
            ],
            modules: ['FlowModuleSchema[]', '@', 'Steps to execute in this branch'],
          },
          '[]',
        ],
        '@',
        'Array of branches that all execute (either in parallel or sequentially)',
      ],
      type: "'branchall'",
      'parallel?': [
        'boolean',
        '@',
        'If true, all branches execute concurrently. If false, they execute sequentially',
      ],
      'parallelism?': [
        'InputTransformSchema',
        '@',
        'Maximum number of branches running at once when parallel=true. Can be static number or expression',
      ],
    },
    '@',
    'Parallel branching where all branches execute simultaneously. Unlike BranchOne, all branches run regardless of conditions. Useful for executing independent tasks concurrently',
  ],
  BranchOneSchema: [
    {
      branches: [
        [
          {
            'summary?': ['string', '@', 'Short description of this branch condition'],
            expr: [
              'string',
              '@',
              "JavaScript expression that returns boolean. Can use 'results.step_id' or 'flow_input'. First true expr wins",
            ],
            modules: ['FlowModuleSchema[]', '@', "Steps to execute if this branch's expr is true"],
          },
          '[]',
        ],
        '@',
        'Array of branches to evaluate in order. The first branch with expr evaluating to true executes',
      ],
      default: ['FlowModuleSchema[]', '@', 'Steps to execute if no branch expressions match'],
      type: "'branchone'",
    },
    '@',
    'Conditional branching where only the first matching branch executes. Branches are evaluated in order, and the first one with a true expression runs. If no branches match, the default branch executes',
  ],
  ForloopFlowSchema: [
    {
      modules: [
        'FlowModuleSchema[]',
        '@',
        "Steps to execute for each iteration. These can reference the iteration value via 'flow_input.iter.value'",
      ],
      iterator: [
        'InputTransformSchema',
        '@',
        "JavaScript expression that returns an array to iterate over. Can reference 'results.step_id' or 'flow_input'",
      ],
      skip_failures: [
        'boolean',
        '@',
        "If true, iteration failures don't stop the loop. Failed iterations return null",
      ],
      'failure_threshold?': [
        'InputTransformSchema',
        '@',
        "With skip_failures, the loop fails with an error named 'FailureThresholdReached' as soon as this many iterations have failed. Static number or expression (e.g. 'Math.ceil(flow_input.targets.length * 0.1)' for a percentage), evaluated once when the loop starts. A sequential loop stops at the iteration that reaches it. A parallel loop cancels the iterations no worker has picked up yet, including those held back by parallelism, while iterations already picked up finish; set parallelism to bound how many are in flight when the threshold is reached",
      ],
      type: "'forloopflow'",
      'parallel?': [
        'boolean',
        '@',
        'If true, iterations run concurrently (faster for I/O-bound operations). Use with parallelism to control concurrency',
      ],
      'parallelism?': [
        'InputTransformSchema',
        '@',
        'Maximum number of concurrent iterations when parallel=true. Limits resource usage. Can be static number or expression',
      ],
      'squash?': 'boolean',
      'iteration_label?': [
        'InputTransformSchema',
        '@',
        "Optional expression evaluated once per iteration into the label the run viewers show for it, e.g. 'flow_input.iter.value.name'. It can reference 'flow_input.iter' and 'results'. Purely informational, a failing expression leaves the iteration unlabelled and never fails it. Labels are capped at 100 characters",
      ],
    },
    '@',
    "Executes nested modules in a loop over an iterator. Inside the loop, use 'flow_input.iter.value' to access the current iteration value, and 'flow_input.iter.index' for the index. Supports parallel execution for better performance on I/O-bound operations",
  ],
  WhileloopFlowSchema: [
    {
      modules: ['FlowModuleSchema[]', '@', 'Steps to execute in each iteration'],
      skip_failures: [
        'boolean',
        '@',
        "If true, iteration failures don't stop the loop. Failed iterations return null",
      ],
      type: "'whileloopflow'",
      'parallel?': [
        'boolean',
        '@',
        'If true, iterations run concurrently (use with caution in while loops)',
      ],
      'parallelism?': [
        'InputTransformSchema',
        '@',
        'Maximum number of concurrent iterations when parallel=true',
      ],
      'squash?': 'boolean',
      'max_iterations?': [
        'number.integer >= 1',
        '@',
        "Maximum number of iterations. Checked after each iteration; when reached and stop_after_if did not stop the loop, the loop fails with an error named 'LoopExhausted'",
      ],
      'max_duration_secs?': [
        'number.integer >= 1',
        '@',
        "Maximum wall-clock seconds since the first iteration started, checked after each iteration. A running iteration is not interrupted, so the loop can exceed the limit by up to one iteration; the timeout of the body's steps caps an iteration. When reached and stop_after_if did not stop the loop, the loop fails with an error named 'LoopExhausted'",
      ],
      'failure_threshold?': [
        'InputTransformSchema',
        '@',
        "With skip_failures, the loop fails with an error named 'FailureThresholdReached' at the iteration that brings the failed iterations to this count. Static number or expression, evaluated once when the loop starts",
      ],
    },
    '@',
    "Executes nested modules repeatedly until stopped. The implicit iterator is the iteration counter, so 'flow_input.iter.value' equals 'flow_input.iter.index' (0, 1, 2, ...) and never carries state. To carry state across iterations, a step reads its own previous-iteration result via 'results.<its_own_id>' with a first-iteration fallback - the loop's stop_after_if must then be on that inner step (a plain single-step body with stop_after_if on the loop module does not resolve 'results' across iterations and never terminates); plain counters can instead be derived from 'flow_input.iter.index', which works in every configuration. stop_after_if is evaluated after each iteration - on the loop module 'result' is the last iteration's result",
  ],
  FlowModuleValueSchema: [
    [
      [
        [
          [
            [
              [
                [
                  [
                    [
                      ['RawScriptSchema', '&', { type: "'rawscript'" }],
                      '|',
                      ['PathScriptSchema', '&', { type: "'script'" }],
                    ],
                    '|',
                    ['PathFlowSchema', '&', { type: "'flow'" }],
                  ],
                  '|',
                  ['ForloopFlowSchema', '&', { type: "'forloopflow'" }],
                ],
                '|',
                ['WhileloopFlowSchema', '&', { type: "'whileloopflow'" }],
              ],
              '|',
              ['BranchOneSchema', '&', { type: "'branchone'" }],
            ],
            '|',
            ['BranchAllSchema', '&', { type: "'branchall'" }],
          ],
          '|',
          ['IdentitySchema', '&', { type: "'identity'" }],
        ],
        '|',
        ['AiAgentSchema', '&', { type: "'aiagent'" }],
      ],
      '|',
      ['AiDecisionSchema', '&', { type: "'aidecision'" }],
    ],
    '@',
    'The actual implementation of a flow step. Can be a script (inline or referenced), subflow, loop, branch, or special module type',
  ],
  AiAgentSchema: [
    {
      input_transforms: [
        {
          'provider?': 'ProviderTransformSchema',
          'output_type?': [
            'InputTransformSchema',
            '@',
            "Output format type.\nValid values: 'text' (default) - plain text response, 'image' - image generation\n",
          ],
          'user_message?': [
            'InputTransformSchema',
            '@',
            "The user's prompt/message to the AI agent. Supports variable interpolation with\nflow.input syntax. Required unless memory is off and `previous_messages` supplies\nthe prompt; image output always needs it.\n",
          ],
          'system_prompt?': [
            'InputTransformSchema',
            '@',
            "System instructions that guide the AI's behavior, persona, and response style. Optional.",
          ],
          'streaming?': [
            'InputTransformSchema',
            '@',
            'Boolean. If true, stream the AI response incrementally.\nStreaming events include: token_delta, reasoning_token_delta, tool_call, tool_call_arguments, tool_execution, tool_result\n',
          ],
          'memory?': [
            [
              [
                [
                  { value: 'MemoryConfigSchema', type: "'static'" },
                  '@',
                  'Static memory configuration passed directly to the AI agent',
                ],
                '|',
                ['JavascriptTransformSchema', '&', { type: "'javascript'" }],
              ],
              '|',
              ['AiTransformSchema', '&', { type: "'ai'" }],
            ],
            '@',
            'Memory configuration - can be static (MemoryConfig), JavaScript expression, or AI-determined',
          ],
          'memory_id?': [
            'InputTransformSchema',
            '@',
            "String. Names the memory this step reads and writes, overriding the memory id the run\nwas started with (the chat conversation, an app chat session or the `memory_id` run\nparameter). Leave unset to use the run's memory id. A fixed value shares one memory\nacross every run; an expression such as `flow_input.customer_id` keeps one memory per\nkey. When it evaluates to an empty value the agent runs without memory. Read only\nwhile `memory` is `window` or `compaction`: it is ignored when memory is off, and an\nolder `auto` or `manual` memory reads neither history input.\n",
          ],
          'previous_messages?': [
            'InputTransformSchema',
            '@',
            'Array of MemoryMessage. History supplied by the flow, sent between the system prompt\nand the user message. Read only while `memory` is off or absent: managed memory\nignores it, and an older `auto` or `manual` memory reads neither history input.\n',
          ],
          'output_schema?': [
            'InputTransformSchema',
            '@',
            "JSON Schema object defining structured output format. Used when you need the AI to return data in a specific shape.\nSupports standard JSON Schema properties: type, properties, required, items, enum, pattern, minLength, maxLength, minimum, maximum, etc.\nExample: { type: 'object', properties: { name: { type: 'string' }, age: { type: 'integer' } }, required: ['name'] }\n",
          ],
          'user_attachments?': [
            'InputTransformSchema',
            '@',
            "Array of file references (images or PDFs) for the AI agent.\nFormat: Array<{ bucket: string, key: string }> - S3 object references\nExample: [{ bucket: 'my-bucket', key: 'documents/report.pdf' }]\n",
          ],
          'enabled_tools?': [
            'InputTransformSchema',
            '@',
            "Array of strings naming which of the tools configured in `tools` the agent may call\nthis run. Leaving it unset carries every one of them; an empty array carries none.\nA tool is named as the model is shown it. An entry the model is shown nothing of is\nnamed by what identifies it instead: an MCP server by its resource path, carrying\nevery tool it exposes (which of them stays that entry's include_tools/exclude_tools),\nand a websearch entry by the reserved name '__wm_web_search', whatever summary it carries\n(no tool may take that name).\nExample: ['get_user', 'u/admin/github_mcp', '__wm_web_search']\n",
          ],
          'max_completion_tokens?': [
            'InputTransformSchema',
            '@',
            'Integer. Maximum number of tokens the AI will generate in its response.\nRange: 1 to 4,294,967,295. Typical values: 256-4096 for most use cases.\n',
          ],
          'temperature?': [
            'InputTransformSchema',
            '@',
            'Float. Controls randomness/creativity of responses.\nRange: 0.0 to 2.0 (provider-dependent)\n- 0.0 = deterministic, focused responses\n- 0.7 = balanced (common default)\n- 1.0+ = more creative/random\n',
          ],
          'max_iterations?': [
            'InputTransformSchema',
            '@',
            'Number. Limits how many times the agent can loop through reasoning and tool use.\nRange: 1-1000.\n',
          ],
          'model?': [
            'InputTransformSchema',
            '@',
            "String. Only on a step linked to a saved agent (see `agent`): replaces the model\nsaved on the agent for this step's runs, on the agent's own provider resource. An\nempty value keeps the saved model. Set it to an expression such as\n`flow_input.model` to choose the model per run.\n",
          ],
          'reasoning_effort?': [
            'InputTransformSchema',
            '@',
            "String. Only on a step linked to a saved agent (see `agent`): replaces the reasoning\neffort saved on the agent for this step's runs, as a provider-native token (e.g.\n'low', 'high', 'none'). An empty value sends no effort, so the model runs at its\ndefault. Leave the input out to keep the saved effort, which holds only while the\nstep runs the saved model. A step that is not linked sets both inside `provider`.\n",
          ],
        },
        '@',
        'Input parameters for the AI agent mapped to their values',
      ],
      'tools?': [
        [
          [
            {
              id: [
                'string',
                '@',
                "Unique identifier for this tool. Cannot contain spaces - use underscores instead (e.g., 'get_user_data' not 'get user data')",
              ],
              'summary?': [
                'string',
                '@',
                "The name the AI agent calls this tool by, not a human label. On a flowmodule tool it must match ^[a-zA-Z0-9_]+$ - letters, numbers and underscores only (e.g. 'search_documentation', not 'Search documentation') - and always be set; on an mcp, websearch or question tool it is a plain label. Put the human-readable explanation in 'description'.",
              ],
              'description?': [
                'string',
                '@',
                'Free-text description of the tool given to the AI to decide when and how to call it. Overrides the description auto-derived from the underlying script.',
              ],
              'job_token_scopes?': [
                'string[] | null',
                '@',
                "Scopes the token of this tool's jobs is restricted to, on top of the agent step's own restriction: a tool can only narrow it.",
              ],
              'requires_approval?': [
                'boolean',
                '@',
                "Flowmodule and mcp tools only. Each call waits for a person to approve or reject it from the flow's run page or chat, without the agent holding a worker. Calls in the same turn that do not require approval run right away. A rejected call, or one nobody answers within 30 minutes, is reported to the AI as not run.",
              ],
              'background?': [
                'boolean',
                '@',
                "Flowmodule tools only. The agent is answered as soon as the tool's job starts and keeps working; the job's result reaches it in a later message. If the agent finishes its answer first, it stops without holding a worker until the job is done, then continues with the result.",
              ],
              'background_after_secs?': [
                'number.integer >= 1',
                '@',
                "Flowmodule tools only, with background unset. The agent waits up to this many seconds for the tool's job and gets its result as usual; a job still running then continues as a background one, its result reaching the agent in a later message.",
              ],
              value: [
                [
                  [
                    [
                      [
                        [{ tool_type: "'flowmodule'" }, '&', 'FlowModuleValueSchema'],
                        '@',
                        'A tool implemented as a flow module (script, flow, etc.). The AI can call this like any other flow module',
                      ],
                      '|',
                      [
                        {
                          tool_type: "'mcp'",
                          resource_path: [
                            'string',
                            '@',
                            'Path to the MCP resource/server configuration',
                          ],
                          'include_tools?': [
                            'string[]',
                            '@',
                            'Whitelist of specific tools to include from this MCP server',
                          ],
                          'exclude_tools?': [
                            'string[]',
                            '@',
                            'Blacklist of tools to exclude from this MCP server',
                          ],
                        },
                        '@',
                        'Reference to an external MCP (Model Context Protocol) tool. The AI can call tools from MCP servers',
                      ],
                    ],
                    '|',
                    [
                      { tool_type: "'websearch'" },
                      '@',
                      'A tool implemented as a websearch tool. The AI can call this like any other websearch tool',
                    ],
                  ],
                  '|',
                  [
                    {
                      tool_type: "'question'",
                      'timeout?': [
                        'number.integer',
                        '@',
                        'Seconds to wait for an answer before the question is reported to the AI as timed out. Defaults to 1800.',
                      ],
                    },
                    '@',
                    "Built-in tool the AI calls as ask_question: the agent stops, releasing its worker, until someone answers from the flow's run page or chat or the question times out, then resumes with the answer as the tool result.",
                  ],
                ],
                '@',
                'The implementation of a tool. Can be a flow module (script/flow) or an MCP tool reference',
              ],
            },
            '@',
            'A tool available to an AI agent. Can be a flow module or an external MCP (Model Context Protocol) tool',
          ],
          '[]',
        ],
        '@',
        'Array of tools the agent can use. The agent decides which tools to call based on the task',
      ],
      type: "'aiagent'",
      'tag?': [
        'string',
        '@',
        "Worker group tag for execution routing. If not set, the AI agent step runs on the flow's tag (default `flow`)",
      ],
      'omit_output_from_conversation?': [
        'boolean',
        '@',
        'If true, this AI agent step does not persist its assistant or tool messages to the flow conversation when chat mode is enabled.',
      ],
      'agent?': [
        'string',
        '@',
        "Path of a reusable `ai_agent` resource (hybrid linking). When set, the agent brain\nconfig (provider/model/system prompt/etc.) and tool set are resolved at runtime from\nthat resource; the module's input_transforms then only carry the flow-local inputs\n(user_message, user_attachments, enabled_tools and the history inputs memory_id and previous_messages)\nand, optionally, the `model` and `reasoning_effort` overrides of what the agent saved.\n",
      ],
      'tool_inputs?': [
        { '[string]': { '[string]': 'InputTransformSchema' } },
        '@',
        "Host-local wiring for an agent's tool inputs, keyed by tool id then input key. Binds the\nreferenced agent's tools to this flow's context (flow_input/results) without mutating the\nshared resource; overlaid onto the tools' input_transforms at runtime — including when\n`agent` is unset, since a step forked for editing keeps these overrides until it is saved\nback or unlinked.\n",
      ],
      'parallel?': [
        'boolean',
        '@',
        'If true, the agent can execute multiple tool calls in parallel',
      ],
    },
    '@',
    'AI agent step that can use tools to accomplish tasks. The agent receives inputs and can call any of its configured tools to complete the task',
  ],
})
  .export()
  .BranchAllSchema.configure({ ref: 'BranchAll' })

export type BranchAll = typeof BranchAllSchema.infer

export const AiAgentSchema = scope({
  StopAfterIfSchema: StopAfterIfSchema,
  InputTransformSchema: InputTransformSchema,
  RetrySchema: RetrySchema,
  RawScriptSchema: RawScriptSchema,
  PathScriptSchema: PathScriptSchema,
  PathFlowSchema: PathFlowSchema,
  IdentitySchema: IdentitySchema,
  AiDecisionSchema: AiDecisionSchema,
  ProviderTransformSchema: ProviderTransformSchema,
  MemoryConfigSchema: MemoryConfigSchema,
  JavascriptTransformSchema: JavascriptTransformSchema,
  AiTransformSchema: AiTransformSchema,
  FlowModuleSchema: [
    {
      id: [
        'string',
        '@',
        "Unique identifier for this step. Used to reference results via 'results.step_id'. Must be a valid identifier (alphanumeric, underscore, hyphen)",
      ],
      value: 'FlowModuleValueSchema',
      'stop_after_if?': [
        'StopAfterIfSchema',
        '@',
        'Early termination condition evaluated after this step completes',
      ],
      'stop_after_all_iters_if?': [
        'StopAfterIfSchema',
        '@',
        'For loops only - early termination condition evaluated after all iterations complete',
      ],
      'skip_if?': [
        {
          expr: [
            'string',
            '@',
            "JavaScript expression that returns true to skip. Can use 'flow_input' or 'results.<step_id>'",
          ],
        },
        '@',
        'Conditionally skip this step based on previous results or flow inputs',
      ],
      'sleep?': [
        'InputTransformSchema',
        '@',
        'Delay after this step completes, before the next step starts (in seconds or as expression)',
      ],
      'cache_ttl?': ['number', '@', "Cache duration in seconds for this step's results"],
      'cache_ignore_s3_path?': 'boolean',
      'timeout?': [
        'InputTransformSchema',
        '@',
        'Maximum execution time in seconds (static value or expression)',
      ],
      'delete_after_secs?': [
        'number.integer',
        '@',
        "If set, delete the step's args, result and logs after this many seconds following job completion",
      ],
      'summary?': ['string', '@', 'Short description of what this step does'],
      'mock?': [
        {
          'enabled?': ['boolean', '@', 'If true, return mock value instead of executing'],
          'return_value?': ['unknown', '@', 'Value to return when mocked'],
          'preview_only?': [
            'boolean',
            '@',
            'If true, the mock applies only to runs started as a flow preview (from the editor, and every job under it, subflows included). Absent or false, it applies to every run.',
          ],
        },
        '@',
        'Mock configuration for testing without executing the actual step',
      ],
      'suspend?': [
        {
          'required_events?': [
            'number.integer',
            '@',
            'Number of approvals required before continuing',
          ],
          'timeout?': [
            'number.integer',
            '@',
            'Timeout in seconds before auto-continuing or canceling',
          ],
          'resume_form?': [
            { 'schema?': [{}, '@', 'JSON Schema for the resume form'] },
            '@',
            'Form schema for collecting input when resuming',
          ],
          'user_auth_required?': ['boolean', '@', 'If true, only authenticated users can approve'],
          'user_groups_required?': [
            'InputTransformSchema',
            '@',
            'Expression or list of groups that can approve',
          ],
          'self_approval_disabled?': [
            'boolean',
            '@',
            'If true, the user who started the flow cannot approve',
          ],
          'hide_cancel?': ['boolean', '@', 'If true, hide the cancel button on the approval form'],
          'continue_on_disapprove_timeout?': [
            'boolean',
            '@',
            'If true, continue flow on timeout instead of canceling',
          ],
          'skin?': [
            "'detailed' | 'minimal'",
            '@',
            "How the approval request is presented, on the approval page and in Slack/Teams approval messages. 'detailed' (used when unset) shows the flow details (arguments, graph, approvers); 'minimal' shows only the request: the step description, form and approve/reject actions",
          ],
          'show_on_home?': [
            'boolean',
            '@',
            'If true, a run waiting on this step is listed on the Home page of each user who can approve it. Leave unset when the approval request is sent through another channel (Slack, Discord, email), so it does not sit there unanswered',
          ],
        },
        '@',
        'Configuration for approval/resume steps that wait for user input',
      ],
      'priority?': ['number', '@', 'Execution priority for this step (higher numbers run first)'],
      'continue_on_error?': ['boolean', '@', 'If true, flow continues even if this step fails'],
      'job_token_scopes?': [
        'string[] | null',
        '@',
        "Scopes the token of this step's jobs is restricted to (domain:action[:resource], e.g. oidc:write), on top of the flow's own restriction: a step can only narrow it. Applies to everything the step runs (loop and branch bodies, AI agent tools).",
      ],
      'retry?': ['RetrySchema', '@', 'Retry configuration if this step fails'],
      'debouncing?': [
        {
          'debounce_delay_s?': [
            'number.integer',
            '@',
            "Delay in seconds to debounce this step's executions across flow runs",
          ],
          'debounce_key?': [
            'string',
            '@',
            'Expression to group debounced executions. Supports $workspace and $args[name]. Default: $workspace/flow/<flow_path>-<step_id>',
          ],
          'debounce_args_to_accumulate?': [
            'string[]',
            '@',
            'Array-type arguments to accumulate across debounced executions',
          ],
          'max_total_debouncing_time?': [
            'number.integer',
            '@',
            'Maximum total time in seconds before forced execution',
          ],
          'max_total_debounces_amount?': [
            'number.integer',
            '@',
            'Maximum number of debounces before forced execution',
          ],
        },
        '@',
        'Debounce configuration for this step (EE only)',
      ],
    },
    '@',
    'A single step in a flow. Can be a script, subflow, loop, or branch',
  ],
  BranchAllSchema: [
    {
      branches: [
        [
          {
            'summary?': ['string', '@', "Short description of this branch's purpose"],
            'skip_failure?': [
              'boolean',
              '@',
              "If true, failure in this branch doesn't fail the entire flow",
            ],
            modules: ['FlowModuleSchema[]', '@', 'Steps to execute in this branch'],
          },
          '[]',
        ],
        '@',
        'Array of branches that all execute (either in parallel or sequentially)',
      ],
      type: "'branchall'",
      'parallel?': [
        'boolean',
        '@',
        'If true, all branches execute concurrently. If false, they execute sequentially',
      ],
      'parallelism?': [
        'InputTransformSchema',
        '@',
        'Maximum number of branches running at once when parallel=true. Can be static number or expression',
      ],
    },
    '@',
    'Parallel branching where all branches execute simultaneously. Unlike BranchOne, all branches run regardless of conditions. Useful for executing independent tasks concurrently',
  ],
  BranchOneSchema: [
    {
      branches: [
        [
          {
            'summary?': ['string', '@', 'Short description of this branch condition'],
            expr: [
              'string',
              '@',
              "JavaScript expression that returns boolean. Can use 'results.step_id' or 'flow_input'. First true expr wins",
            ],
            modules: ['FlowModuleSchema[]', '@', "Steps to execute if this branch's expr is true"],
          },
          '[]',
        ],
        '@',
        'Array of branches to evaluate in order. The first branch with expr evaluating to true executes',
      ],
      default: ['FlowModuleSchema[]', '@', 'Steps to execute if no branch expressions match'],
      type: "'branchone'",
    },
    '@',
    'Conditional branching where only the first matching branch executes. Branches are evaluated in order, and the first one with a true expression runs. If no branches match, the default branch executes',
  ],
  ForloopFlowSchema: [
    {
      modules: [
        'FlowModuleSchema[]',
        '@',
        "Steps to execute for each iteration. These can reference the iteration value via 'flow_input.iter.value'",
      ],
      iterator: [
        'InputTransformSchema',
        '@',
        "JavaScript expression that returns an array to iterate over. Can reference 'results.step_id' or 'flow_input'",
      ],
      skip_failures: [
        'boolean',
        '@',
        "If true, iteration failures don't stop the loop. Failed iterations return null",
      ],
      'failure_threshold?': [
        'InputTransformSchema',
        '@',
        "With skip_failures, the loop fails with an error named 'FailureThresholdReached' as soon as this many iterations have failed. Static number or expression (e.g. 'Math.ceil(flow_input.targets.length * 0.1)' for a percentage), evaluated once when the loop starts. A sequential loop stops at the iteration that reaches it. A parallel loop cancels the iterations no worker has picked up yet, including those held back by parallelism, while iterations already picked up finish; set parallelism to bound how many are in flight when the threshold is reached",
      ],
      type: "'forloopflow'",
      'parallel?': [
        'boolean',
        '@',
        'If true, iterations run concurrently (faster for I/O-bound operations). Use with parallelism to control concurrency',
      ],
      'parallelism?': [
        'InputTransformSchema',
        '@',
        'Maximum number of concurrent iterations when parallel=true. Limits resource usage. Can be static number or expression',
      ],
      'squash?': 'boolean',
      'iteration_label?': [
        'InputTransformSchema',
        '@',
        "Optional expression evaluated once per iteration into the label the run viewers show for it, e.g. 'flow_input.iter.value.name'. It can reference 'flow_input.iter' and 'results'. Purely informational, a failing expression leaves the iteration unlabelled and never fails it. Labels are capped at 100 characters",
      ],
    },
    '@',
    "Executes nested modules in a loop over an iterator. Inside the loop, use 'flow_input.iter.value' to access the current iteration value, and 'flow_input.iter.index' for the index. Supports parallel execution for better performance on I/O-bound operations",
  ],
  WhileloopFlowSchema: [
    {
      modules: ['FlowModuleSchema[]', '@', 'Steps to execute in each iteration'],
      skip_failures: [
        'boolean',
        '@',
        "If true, iteration failures don't stop the loop. Failed iterations return null",
      ],
      type: "'whileloopflow'",
      'parallel?': [
        'boolean',
        '@',
        'If true, iterations run concurrently (use with caution in while loops)',
      ],
      'parallelism?': [
        'InputTransformSchema',
        '@',
        'Maximum number of concurrent iterations when parallel=true',
      ],
      'squash?': 'boolean',
      'max_iterations?': [
        'number.integer >= 1',
        '@',
        "Maximum number of iterations. Checked after each iteration; when reached and stop_after_if did not stop the loop, the loop fails with an error named 'LoopExhausted'",
      ],
      'max_duration_secs?': [
        'number.integer >= 1',
        '@',
        "Maximum wall-clock seconds since the first iteration started, checked after each iteration. A running iteration is not interrupted, so the loop can exceed the limit by up to one iteration; the timeout of the body's steps caps an iteration. When reached and stop_after_if did not stop the loop, the loop fails with an error named 'LoopExhausted'",
      ],
      'failure_threshold?': [
        'InputTransformSchema',
        '@',
        "With skip_failures, the loop fails with an error named 'FailureThresholdReached' at the iteration that brings the failed iterations to this count. Static number or expression, evaluated once when the loop starts",
      ],
    },
    '@',
    "Executes nested modules repeatedly until stopped. The implicit iterator is the iteration counter, so 'flow_input.iter.value' equals 'flow_input.iter.index' (0, 1, 2, ...) and never carries state. To carry state across iterations, a step reads its own previous-iteration result via 'results.<its_own_id>' with a first-iteration fallback - the loop's stop_after_if must then be on that inner step (a plain single-step body with stop_after_if on the loop module does not resolve 'results' across iterations and never terminates); plain counters can instead be derived from 'flow_input.iter.index', which works in every configuration. stop_after_if is evaluated after each iteration - on the loop module 'result' is the last iteration's result",
  ],
  FlowModuleValueSchema: [
    [
      [
        [
          [
            [
              [
                [
                  [
                    [
                      ['RawScriptSchema', '&', { type: "'rawscript'" }],
                      '|',
                      ['PathScriptSchema', '&', { type: "'script'" }],
                    ],
                    '|',
                    ['PathFlowSchema', '&', { type: "'flow'" }],
                  ],
                  '|',
                  ['ForloopFlowSchema', '&', { type: "'forloopflow'" }],
                ],
                '|',
                ['WhileloopFlowSchema', '&', { type: "'whileloopflow'" }],
              ],
              '|',
              ['BranchOneSchema', '&', { type: "'branchone'" }],
            ],
            '|',
            ['BranchAllSchema', '&', { type: "'branchall'" }],
          ],
          '|',
          ['IdentitySchema', '&', { type: "'identity'" }],
        ],
        '|',
        ['AiAgentSchema', '&', { type: "'aiagent'" }],
      ],
      '|',
      ['AiDecisionSchema', '&', { type: "'aidecision'" }],
    ],
    '@',
    'The actual implementation of a flow step. Can be a script (inline or referenced), subflow, loop, branch, or special module type',
  ],
  AiAgentSchema: [
    {
      input_transforms: [
        {
          'provider?': 'ProviderTransformSchema',
          'output_type?': [
            'InputTransformSchema',
            '@',
            "Output format type.\nValid values: 'text' (default) - plain text response, 'image' - image generation\n",
          ],
          'user_message?': [
            'InputTransformSchema',
            '@',
            "The user's prompt/message to the AI agent. Supports variable interpolation with\nflow.input syntax. Required unless memory is off and `previous_messages` supplies\nthe prompt; image output always needs it.\n",
          ],
          'system_prompt?': [
            'InputTransformSchema',
            '@',
            "System instructions that guide the AI's behavior, persona, and response style. Optional.",
          ],
          'streaming?': [
            'InputTransformSchema',
            '@',
            'Boolean. If true, stream the AI response incrementally.\nStreaming events include: token_delta, reasoning_token_delta, tool_call, tool_call_arguments, tool_execution, tool_result\n',
          ],
          'memory?': [
            [
              [
                [
                  { value: 'MemoryConfigSchema', type: "'static'" },
                  '@',
                  'Static memory configuration passed directly to the AI agent',
                ],
                '|',
                ['JavascriptTransformSchema', '&', { type: "'javascript'" }],
              ],
              '|',
              ['AiTransformSchema', '&', { type: "'ai'" }],
            ],
            '@',
            'Memory configuration - can be static (MemoryConfig), JavaScript expression, or AI-determined',
          ],
          'memory_id?': [
            'InputTransformSchema',
            '@',
            "String. Names the memory this step reads and writes, overriding the memory id the run\nwas started with (the chat conversation, an app chat session or the `memory_id` run\nparameter). Leave unset to use the run's memory id. A fixed value shares one memory\nacross every run; an expression such as `flow_input.customer_id` keeps one memory per\nkey. When it evaluates to an empty value the agent runs without memory. Read only\nwhile `memory` is `window` or `compaction`: it is ignored when memory is off, and an\nolder `auto` or `manual` memory reads neither history input.\n",
          ],
          'previous_messages?': [
            'InputTransformSchema',
            '@',
            'Array of MemoryMessage. History supplied by the flow, sent between the system prompt\nand the user message. Read only while `memory` is off or absent: managed memory\nignores it, and an older `auto` or `manual` memory reads neither history input.\n',
          ],
          'output_schema?': [
            'InputTransformSchema',
            '@',
            "JSON Schema object defining structured output format. Used when you need the AI to return data in a specific shape.\nSupports standard JSON Schema properties: type, properties, required, items, enum, pattern, minLength, maxLength, minimum, maximum, etc.\nExample: { type: 'object', properties: { name: { type: 'string' }, age: { type: 'integer' } }, required: ['name'] }\n",
          ],
          'user_attachments?': [
            'InputTransformSchema',
            '@',
            "Array of file references (images or PDFs) for the AI agent.\nFormat: Array<{ bucket: string, key: string }> - S3 object references\nExample: [{ bucket: 'my-bucket', key: 'documents/report.pdf' }]\n",
          ],
          'enabled_tools?': [
            'InputTransformSchema',
            '@',
            "Array of strings naming which of the tools configured in `tools` the agent may call\nthis run. Leaving it unset carries every one of them; an empty array carries none.\nA tool is named as the model is shown it. An entry the model is shown nothing of is\nnamed by what identifies it instead: an MCP server by its resource path, carrying\nevery tool it exposes (which of them stays that entry's include_tools/exclude_tools),\nand a websearch entry by the reserved name '__wm_web_search', whatever summary it carries\n(no tool may take that name).\nExample: ['get_user', 'u/admin/github_mcp', '__wm_web_search']\n",
          ],
          'max_completion_tokens?': [
            'InputTransformSchema',
            '@',
            'Integer. Maximum number of tokens the AI will generate in its response.\nRange: 1 to 4,294,967,295. Typical values: 256-4096 for most use cases.\n',
          ],
          'temperature?': [
            'InputTransformSchema',
            '@',
            'Float. Controls randomness/creativity of responses.\nRange: 0.0 to 2.0 (provider-dependent)\n- 0.0 = deterministic, focused responses\n- 0.7 = balanced (common default)\n- 1.0+ = more creative/random\n',
          ],
          'max_iterations?': [
            'InputTransformSchema',
            '@',
            'Number. Limits how many times the agent can loop through reasoning and tool use.\nRange: 1-1000.\n',
          ],
          'model?': [
            'InputTransformSchema',
            '@',
            "String. Only on a step linked to a saved agent (see `agent`): replaces the model\nsaved on the agent for this step's runs, on the agent's own provider resource. An\nempty value keeps the saved model. Set it to an expression such as\n`flow_input.model` to choose the model per run.\n",
          ],
          'reasoning_effort?': [
            'InputTransformSchema',
            '@',
            "String. Only on a step linked to a saved agent (see `agent`): replaces the reasoning\neffort saved on the agent for this step's runs, as a provider-native token (e.g.\n'low', 'high', 'none'). An empty value sends no effort, so the model runs at its\ndefault. Leave the input out to keep the saved effort, which holds only while the\nstep runs the saved model. A step that is not linked sets both inside `provider`.\n",
          ],
        },
        '@',
        'Input parameters for the AI agent mapped to their values',
      ],
      'tools?': [
        [
          [
            {
              id: [
                'string',
                '@',
                "Unique identifier for this tool. Cannot contain spaces - use underscores instead (e.g., 'get_user_data' not 'get user data')",
              ],
              'summary?': [
                'string',
                '@',
                "The name the AI agent calls this tool by, not a human label. On a flowmodule tool it must match ^[a-zA-Z0-9_]+$ - letters, numbers and underscores only (e.g. 'search_documentation', not 'Search documentation') - and always be set; on an mcp, websearch or question tool it is a plain label. Put the human-readable explanation in 'description'.",
              ],
              'description?': [
                'string',
                '@',
                'Free-text description of the tool given to the AI to decide when and how to call it. Overrides the description auto-derived from the underlying script.',
              ],
              'job_token_scopes?': [
                'string[] | null',
                '@',
                "Scopes the token of this tool's jobs is restricted to, on top of the agent step's own restriction: a tool can only narrow it.",
              ],
              'requires_approval?': [
                'boolean',
                '@',
                "Flowmodule and mcp tools only. Each call waits for a person to approve or reject it from the flow's run page or chat, without the agent holding a worker. Calls in the same turn that do not require approval run right away. A rejected call, or one nobody answers within 30 minutes, is reported to the AI as not run.",
              ],
              'background?': [
                'boolean',
                '@',
                "Flowmodule tools only. The agent is answered as soon as the tool's job starts and keeps working; the job's result reaches it in a later message. If the agent finishes its answer first, it stops without holding a worker until the job is done, then continues with the result.",
              ],
              'background_after_secs?': [
                'number.integer >= 1',
                '@',
                "Flowmodule tools only, with background unset. The agent waits up to this many seconds for the tool's job and gets its result as usual; a job still running then continues as a background one, its result reaching the agent in a later message.",
              ],
              value: [
                [
                  [
                    [
                      [
                        [{ tool_type: "'flowmodule'" }, '&', 'FlowModuleValueSchema'],
                        '@',
                        'A tool implemented as a flow module (script, flow, etc.). The AI can call this like any other flow module',
                      ],
                      '|',
                      [
                        {
                          tool_type: "'mcp'",
                          resource_path: [
                            'string',
                            '@',
                            'Path to the MCP resource/server configuration',
                          ],
                          'include_tools?': [
                            'string[]',
                            '@',
                            'Whitelist of specific tools to include from this MCP server',
                          ],
                          'exclude_tools?': [
                            'string[]',
                            '@',
                            'Blacklist of tools to exclude from this MCP server',
                          ],
                        },
                        '@',
                        'Reference to an external MCP (Model Context Protocol) tool. The AI can call tools from MCP servers',
                      ],
                    ],
                    '|',
                    [
                      { tool_type: "'websearch'" },
                      '@',
                      'A tool implemented as a websearch tool. The AI can call this like any other websearch tool',
                    ],
                  ],
                  '|',
                  [
                    {
                      tool_type: "'question'",
                      'timeout?': [
                        'number.integer',
                        '@',
                        'Seconds to wait for an answer before the question is reported to the AI as timed out. Defaults to 1800.',
                      ],
                    },
                    '@',
                    "Built-in tool the AI calls as ask_question: the agent stops, releasing its worker, until someone answers from the flow's run page or chat or the question times out, then resumes with the answer as the tool result.",
                  ],
                ],
                '@',
                'The implementation of a tool. Can be a flow module (script/flow) or an MCP tool reference',
              ],
            },
            '@',
            'A tool available to an AI agent. Can be a flow module or an external MCP (Model Context Protocol) tool',
          ],
          '[]',
        ],
        '@',
        'Array of tools the agent can use. The agent decides which tools to call based on the task',
      ],
      type: "'aiagent'",
      'tag?': [
        'string',
        '@',
        "Worker group tag for execution routing. If not set, the AI agent step runs on the flow's tag (default `flow`)",
      ],
      'omit_output_from_conversation?': [
        'boolean',
        '@',
        'If true, this AI agent step does not persist its assistant or tool messages to the flow conversation when chat mode is enabled.',
      ],
      'agent?': [
        'string',
        '@',
        "Path of a reusable `ai_agent` resource (hybrid linking). When set, the agent brain\nconfig (provider/model/system prompt/etc.) and tool set are resolved at runtime from\nthat resource; the module's input_transforms then only carry the flow-local inputs\n(user_message, user_attachments, enabled_tools and the history inputs memory_id and previous_messages)\nand, optionally, the `model` and `reasoning_effort` overrides of what the agent saved.\n",
      ],
      'tool_inputs?': [
        { '[string]': { '[string]': 'InputTransformSchema' } },
        '@',
        "Host-local wiring for an agent's tool inputs, keyed by tool id then input key. Binds the\nreferenced agent's tools to this flow's context (flow_input/results) without mutating the\nshared resource; overlaid onto the tools' input_transforms at runtime — including when\n`agent` is unset, since a step forked for editing keeps these overrides until it is saved\nback or unlinked.\n",
      ],
      'parallel?': [
        'boolean',
        '@',
        'If true, the agent can execute multiple tool calls in parallel',
      ],
    },
    '@',
    'AI agent step that can use tools to accomplish tasks. The agent receives inputs and can call any of its configured tools to complete the task',
  ],
})
  .export()
  .AiAgentSchema.configure({ ref: 'AiAgent' })

export type AiAgent = typeof AiAgentSchema.infer

export const FlowNoteSchema = type({
  id: type('string').describe('Unique identifier for the note'),
  text: type('string').describe('Content of the note'),
  'position?': type({
    x: type('number').describe('X coordinate'),
    y: type('number').describe('Y coordinate'),
  }).describe('Position of the note in the flow editor'),
  'size?': type({
    width: type('number').describe('Width in pixels'),
    height: type('number').describe('Height in pixels'),
  }).describe('Size of the note in the flow editor'),
  color: type('string').describe(
    'Color of the note, one of: yellow, blue, green, purple, pink, orange, red, cyan, lime, gray. Any other value renders unstyled.',
  ),
  type: type("'free' | 'group'").describe(
    "Type of note - 'free' for standalone notes. 'group' notes are deprecated; segment a flow with FlowValue.groups instead.",
  ),
  'locked?': type('boolean').describe('Whether the note is locked and cannot be edited or moved'),
  'contained_node_ids?': type('string[]').describe(
    'For group notes, the IDs of nodes contained within this group',
  ),
})
  .describe('A sticky note attached to a flow for documentation and annotation')
  .configure({ ref: 'FlowNote' })

export type FlowNote = typeof FlowNoteSchema.infer

export const FlowValueSchema = type({
  modules: type(FlowModuleSchema)
    .array()
    .describe(
      'Array of steps that execute in sequence. Each step can be a script, subflow, loop, or branch',
    ),
  'failure_module?': FlowModuleSchema.describe(
    "Special module that executes when the flow fails. Receives error object with message, name, stack, and step_id. Must have id 'failure'. Only supports script/rawscript types",
  ),
  'preprocessor_module?': FlowModuleSchema.describe(
    "Special module that runs before the first step on external triggers. Must have id 'preprocessor'. Only supports script/rawscript types. Cannot reference other step results",
  ),
  'same_worker?': type('boolean').describe(
    'If true, all steps run on the same worker for better performance',
  ),
  'preserve_step_tags?': type('boolean').describe(
    'If true and the flow runs on a custom worker tag, steps that declare their own non-empty tag run on it instead of inheriting the flow tag. Steps without their own tag still inherit the flow tag.',
  ),
  'concurrent_limit?': type('number').describe(
    'Maximum number of concurrent executions of this flow',
  ),
  'concurrency_key?': type('string').describe(
    'Expression to group concurrent executions (e.g., by user ID)',
  ),
  'concurrency_time_window_s?': type('number').describe(
    'Time window in seconds for concurrent_limit',
  ),
  'on_concurrency_limit?': type("'queue' | 'fail'").describe(
    'What a run of this flow does when its concurrency limit is reached. `queue` (default) re-queues it to a later slot, `fail` ends it immediately as failed, like any failed step.',
  ),
  'debounce_delay_s?': type('number.integer').describe(
    'Delay in seconds to debounce flow executions',
  ),
  'debounce_key?': type('string').describe('Expression to group debounced executions'),
  'debounce_args_to_accumulate?': type('string[]').describe(
    'Arguments to accumulate across debounced executions',
  ),
  'max_total_debouncing_time?': type('number.integer').describe(
    'Maximum total time in seconds that a job can be debounced',
  ),
  'max_total_debounces_amount?': type('number.integer').describe(
    'Maximum number of times a job can be debounced',
  ),
  'skip_expr?': type('string').describe(
    'JavaScript expression to conditionally skip the entire flow',
  ),
  'cache_ttl?': type('number').describe('Cache duration in seconds for flow results'),
  'cache_ignore_s3_path?': 'boolean',
  'delete_after_secs?': type('number.integer').describe(
    "If set, delete the flow job's args, result and logs after this many seconds following job completion",
  ),
  'timeout?': type('number.integer').describe(
    'Wall-clock limit in seconds for the whole flow run, counted from its start and including time spent sleeping or suspended at an approval. It also applies when the flow is called as a subflow step, unless that step sets its own timeout, which replaces it. It is checked periodically, so a run can go a few seconds past it. When it expires, the running steps are cancelled, the failure module runs if there is one, and the flow ends cancelled with a timeout error. A calling flow sees the subflow step fail with that error.',
  ),
  'flow_env?': type({ '[string]': 'unknown' }).describe(
    "Environment variables available to all steps. Values can be strings, JSON values, or special references: '$var:path' (workspace variable) or '$res:path' (resource).",
  ),
  'priority?': type('number').describe('Execution priority (higher numbers run first)'),
  'early_return?': type('string').describe(
    "Id of the step whose result a sync webhook returns as soon as that step completes, while the rest of the flow keeps running. When the step does not run, or fails while the flow has a failure module, the flow's final result is returned instead.",
  ),
  'chat_input_enabled?': type('boolean').describe('Whether this flow accepts chat-style input'),
  'notes?': type(FlowNoteSchema).array().describe('Sticky notes attached to the flow'),
  'groups?': type(
    type({
      'summary?': type('string').describe('Display name for this group'),
      'note?': type('string').describe('Markdown note shown below the group header'),
      'autocollapse?': type('boolean').describe(
        'If true, this group is collapsed by default in the flow editor. UI hint only.',
      ),
      start_id: type('string').describe(
        'ID of the first flow module in this group (topological entry point)',
      ),
      end_id: type('string').describe(
        'ID of the last flow module in this group (topological exit point)',
      ),
      'color?': type('string').describe(
        'Color for the group in the flow editor, one of: yellow, blue, green, purple, pink, orange, red, cyan, lime, gray. Omit it to let the editor pick one.',
      ),
    }).describe(
      'A semantic group of flow modules for organizational purposes. Does not affect execution — modules remain in their original position in the flow. Groups provide naming and collapsibility in the editor. Members are computed dynamically from all nodes on paths between start_id and end_id.',
    ),
  )
    .array()
    .describe('Semantic groups of modules for organizational purposes'),
})
  .describe('The flow structure containing modules and optional preprocessor/failure handlers')
  .configure({ ref: 'FlowValue' })

export type FlowValue = typeof FlowValueSchema.infer

export const OpenFlowSchema = type({
  summary: type('string').describe('Short description of what this flow does'),
  'description?': type('string').describe('Detailed documentation for this flow'),
  value: FlowValueSchema,
  'schema?': type({}).describe(
    "JSON Schema for flow inputs. Use this to define input parameters, their types, defaults, and validation. For resource inputs, set type to 'object' and format to 'resource-<type>' (e.g., 'resource-stripe')",
  ),
  'on_behalf_of_email?': type('string').describe(
    'Address of the account the flow runs on behalf of. Derived from on_behalf_of on read; accepted on write, where it is resolved to the account it names.',
  ),
  'on_behalf_of?': type('string').describe(
    'The flow runs with the permissions of this identity: u/{username}, g/{group}, or a bare email when the username is itself email-shaped. The only stored half of the identity; on_behalf_of_email is derived from it. Omit it when writing and it is resolved from that address instead.',
  ),
})
  .describe('Top-level flow definition containing metadata, configuration, and the flow structure')
  .configure({ ref: 'OpenFlow' })

export type OpenFlow = typeof OpenFlowSchema.infer

export const FlowStatusModuleSchema = type({
  type: "'WaitingForPriorSteps' | 'WaitingForEvents' | 'WaitingForExecutor' | 'InProgress' | 'Success' | 'Failure'",
  'id?': 'string',
  'job?': 'string.uuid',
  'count?': 'number.integer',
  'progress?': 'number.integer',
  'iterator?': type({
    'index?': 'number.integer',
    'itered?': 'unknown[]',
    'itered_len?': 'number.integer',
    'args?': 'unknown',
  }),
  'flow_jobs?': 'string[]',
  'flow_jobs_success?': 'boolean[]',
  'flow_jobs_labels?': type('string | null')
    .array()
    .describe(
      "For a for-loop step whose iteration_label is set, each iteration's label, aligned with flow_jobs. An entry is null when its label evaluated to nothing",
    ),
  'flow_jobs_duration?': type({ 'started_at?': 'string[]', 'duration_ms?': 'number.integer[]' }),
  'branch_chosen?': type({ type: "'branch' | 'default'", 'branch?': 'number.integer' }),
  'branchall?': type({ branch: 'number.integer', len: 'number.integer' }),
  'approvers?': type(
    type({
      resume_id: 'number.integer',
      approver: 'string',
      'approved_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('absent for approvals recorded before it was kept'),
      'approved?': type('boolean').describe(
        'false for a rejection the flow continued past; absent for approvals recorded before it was kept\n',
      ),
    }),
  ).array(),
  'failed_retries?': 'string.uuid[]',
  'skipped?': 'boolean',
  'agent_actions?': type(
    type(
      type(
        type(
          type(
            type(
              type({
                job_id: 'string.uuid',
                function_name: 'string',
                type: "'tool_call'",
                module_id: 'string',
              }),
            ).or(
              type({
                call_id: 'string.uuid',
                function_name: 'string',
                resource_path: 'string',
                type: "'mcp_tool_call'",
                'arguments?': type({}),
              }),
            ),
          ).or(type({ type: "'web_search'" })),
        ).or(
          type({
            type: "'approval'",
            call_id: 'string',
            calls: type(type({ function_name: 'string', arguments: 'unknown' })).array(),
            expires_at: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          }),
        ),
      ).or(
        type({
          type: "'question'",
          call_id: 'string',
          question: 'string',
          'choices?': type('string[]').describe(
            'answers the model proposes; a free-text answer is always possible',
          ),
          'multi_select?': type('boolean').describe(
            'whether several choices can be picked together',
          ),
          expires_at: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        }),
      ),
    ).or(type({ type: "'message'", content: 'unknown' })),
  ).array(),
  'agent_actions_success?': type('boolean | null')
    .array()
    .describe(
      'The outcome of each agent action, by position. null while a background tool call is still running.',
    ),
}).configure({ ref: 'FlowStatusModule' })

export type FlowStatusModule = typeof FlowStatusModuleSchema.infer

export const FlowStatusSchema = type({
  step: 'number.integer',
  modules: type(FlowStatusModuleSchema).array(),
  'user_states?': 'unknown',
  'preprocessor_module?': FlowStatusModuleSchema,
  failure_module: type(FlowStatusModuleSchema).and(type({ 'parent_module?': 'string' })),
  'retry?': type({ 'fail_count?': 'number.integer', 'failed_jobs?': 'string.uuid[]' }),
  'continued_on_error?': type(type({ id: 'string', job: 'string.uuid' }))
    .array()
    .describe(
      'On a root flow, the steps at any depth that failed and that the flow went past because of continue_on_error (at most 100).',
    ),
  'test_subflows?': type({ '[string]': type({}) }).describe(
    "In a flow test run, deployed subflow path -> the flow value with the test's step overrides applied, run in place of the deployed subflow.",
  ),
}).configure({ ref: 'FlowStatus' })

export type FlowStatus = typeof FlowStatusSchema.infer

export const CiTestResultSchema = type({
  test_script_path: 'string',
  'job_id?': 'string.uuid | null',
  'status?': 'string | null',
  'started_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
}).configure({ ref: 'CiTestResult' })

export type CiTestResult = typeof CiTestResultSchema.infer

export const HealthStatusResponseSchema = type({
  status: type("'healthy' | 'degraded' | 'unhealthy'").describe('Overall health status'),
  checked_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the health check was actually performed (not cache return time)'),
  database_healthy: type('boolean').describe('Whether the database is reachable'),
  workers_alive: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of workers that pinged within last 5 minutes'),
})
  .describe('Health status response (cached with 5s TTL)')
  .configure({ ref: 'HealthStatusResponse' })

export type HealthStatusResponse = typeof HealthStatusResponseSchema.infer

export const PoolStatsSchema = type({
  size: type('number.integer').describe('Current number of connections in the pool'),
  idle: type('number.integer').describe('Number of idle connections'),
  max_connections: type('number.integer').describe('Maximum number of connections allowed'),
})
  .describe('Database connection pool statistics')
  .configure({ ref: 'PoolStats' })

export type PoolStats = typeof PoolStatsSchema.infer

export const DatabaseHealthSchema = type({
  healthy: type('boolean').describe('Whether the database is reachable'),
  latency_ms: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Database query latency in milliseconds'),
  pool: PoolStatsSchema,
})
  .describe('Database health status')
  .configure({ ref: 'DatabaseHealth' })

export type DatabaseHealth = typeof DatabaseHealthSchema.infer

export const WorkersHealthSchema = type({
  healthy: type('boolean').describe('Whether any workers are active'),
  active_count: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of active workers (pinged in last 5 minutes)'),
  worker_groups: type('string[]').describe('List of active worker groups'),
  min_version: type('string').describe('Minimum required worker version'),
  versions: type('string[]').describe('List of active worker versions'),
})
  .describe('Workers health status')
  .configure({ ref: 'WorkersHealth' })

export type WorkersHealth = typeof WorkersHealthSchema.infer

export const QueueHealthSchema = type({
  pending_jobs: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of pending jobs in the queue'),
  running_jobs: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of currently running jobs'),
})
  .describe('Job queue status')
  .configure({ ref: 'QueueHealth' })

export type QueueHealth = typeof QueueHealthSchema.infer

export const ReadinessHealthSchema = type({
  healthy: type('boolean').describe('Whether the server is ready to accept requests'),
})
  .describe('Server readiness status')
  .configure({ ref: 'ReadinessHealth' })

export type ReadinessHealth = typeof ReadinessHealthSchema.infer

export const HealthChecksSchema = type({
  database: DatabaseHealthSchema,
  'workers?': type(WorkersHealthSchema)
    .or('null')
    .describe('Worker status (null if database is unreachable)'),
  'queue?': type(QueueHealthSchema)
    .or('null')
    .describe('Queue status (null if database is unreachable)'),
  readiness: ReadinessHealthSchema,
})
  .describe('Detailed health checks')
  .configure({ ref: 'HealthChecks' })

export type HealthChecks = typeof HealthChecksSchema.infer

export const DetailedHealthResponseSchema = type({
  status: type("'healthy' | 'degraded' | 'unhealthy'").describe('Overall health status'),
  checked_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the health check was performed'),
  version: type('string').describe('Server version (e.g., "EE 1.615.3")'),
  checks: HealthChecksSchema,
})
  .describe('Detailed health status response (always fresh, no caching)')
  .configure({ ref: 'DetailedHealthResponse' })

export type DetailedHealthResponse = typeof DetailedHealthResponseSchema.infer

export const AutoInviteConfigSchema = type({
  'enabled?': 'boolean',
  'domain?': 'string',
  'operator?': type('boolean').describe(
    'If true, auto-invited users are added as operators. If false, they are added as developers.',
  ),
  'mode?': "'invite' | 'add'",
  'instance_groups?': 'string[]',
  'instance_groups_roles?': type({ '[string]': 'string' }),
})
  .describe('Configuration for auto-inviting users to the workspace')
  .configure({ ref: 'AutoInviteConfig' })

export type AutoInviteConfig = typeof AutoInviteConfigSchema.infer

export const ScriptArgsSchema = type('unknown')
  .describe('The arguments to pass to the script or flow')
  .configure({ ref: 'ScriptArgs' })

export type ScriptArgs = typeof ScriptArgsSchema.infer

export const ErrorHandlerConfigSchema = type({
  'path?': type('string').describe('Path to the error handler script or flow'),
  'extra_args?': ScriptArgsSchema,
  'muted_on_cancel?': 'boolean',
  'muted_on_user_path?': 'boolean',
  'muted_on_ui_runs?': type('boolean').describe(
    'Skip jobs started from the UI, whose trigger kind is `ui`. Stored only when true.',
  ),
})
  .describe('Configuration for the workspace error handler')
  .configure({ ref: 'ErrorHandlerConfig' })

export type ErrorHandlerConfig = typeof ErrorHandlerConfigSchema.infer

export const SuccessHandlerConfigSchema = type({
  'path?': type('string').describe('Path to the success handler script or flow'),
  'extra_args?': ScriptArgsSchema,
})
  .describe('Configuration for the workspace success handler')
  .configure({ ref: 'SuccessHandlerConfig' })

export type SuccessHandlerConfig = typeof SuccessHandlerConfigSchema.infer

export const EditErrorHandlerNewSchema = type({
  'path?': type('string').describe('Path to the error handler script or flow'),
  'extra_args?': ScriptArgsSchema,
  'muted_on_cancel?': 'boolean',
  'muted_on_user_path?': 'boolean',
  'muted_on_ui_runs?': type('boolean').describe(
    'Skip jobs started from the UI, whose trigger kind is `ui`. Omit to leave the stored value untouched.',
  ),
  'fallback_to_instance_alerts?': type('boolean').describe(
    'Report failed jobs to the instance critical alert channels when no workspace error handler is set. Omit to leave the stored value untouched.',
  ),
})
  .describe('New grouped format for editing error handler')
  .configure({ ref: 'EditErrorHandlerNew' })

export type EditErrorHandlerNew = typeof EditErrorHandlerNewSchema.infer

export const EditErrorHandlerLegacySchema = type({
  'error_handler?': type('string').describe('Path to the error handler script or flow'),
  'error_handler_extra_args?': ScriptArgsSchema,
  'error_handler_muted_on_cancel?': 'boolean',
})
  .describe('Legacy flat format for editing error handler (deprecated, use new format)')
  .configure({ ref: 'EditErrorHandlerLegacy' })

export type EditErrorHandlerLegacy = typeof EditErrorHandlerLegacySchema.infer

export const EditErrorHandlerSchema = type(EditErrorHandlerNewSchema)
  .or(EditErrorHandlerLegacySchema)
  .describe(
    'Request body for editing the workspace error handler. Accepts both new grouped format and legacy flat format for backward compatibility.',
  )
  .configure({ ref: 'EditErrorHandler' })

export type EditErrorHandler = typeof EditErrorHandlerSchema.infer

export const EditVariableExpirationHandlerSchema = type({
  'path?': type('string | null').describe('Path to the variable expiration handler script or flow'),
  'extra_args?': ScriptArgsSchema,
  'muted_on_user_path?': type('boolean').describe(
    'Do not run the handler for variables on a personal (u/) path',
  ),
  'notify_before_secs?': type('number.integer >= 0').describe(
    "How long before a variable's value expires the handler runs. 1 day when omitted.",
  ),
  'remind_every_secs?': type('number.integer >= 0').describe(
    'Run the handler again at this interval until the value expires. No reminders when omitted or 0.',
  ),
})
  .describe(
    'Request body for editing the workspace variable expiration handler. Omit `path` (or send null) to unset the handler.\n',
  )
  .configure({ ref: 'EditVariableExpirationHandler' })

export type EditVariableExpirationHandler = typeof EditVariableExpirationHandlerSchema.infer

export const VariableExpirationHandlerConfigSchema = type({
  'path?': 'string',
  'extra_args?': ScriptArgsSchema,
  'muted_on_user_path?': 'boolean',
  'notify_before_secs?': 'number.integer',
  'remind_every_secs?': 'number.integer',
})
  .describe('Workspace variable expiration handler configuration')
  .configure({ ref: 'VariableExpirationHandlerConfig' })

export type VariableExpirationHandlerConfig = typeof VariableExpirationHandlerConfigSchema.infer

export const EditSuccessHandlerNewSchema = type({
  'path?': type('string').describe('Path to the success handler script or flow'),
  'extra_args?': ScriptArgsSchema,
})
  .describe('New grouped format for editing success handler')
  .configure({ ref: 'EditSuccessHandlerNew' })

export type EditSuccessHandlerNew = typeof EditSuccessHandlerNewSchema.infer

export const EditSuccessHandlerLegacySchema = type({
  'success_handler?': type('string').describe('Path to the success handler script or flow'),
  'success_handler_extra_args?': ScriptArgsSchema,
})
  .describe('Legacy flat format for editing success handler (deprecated, use new format)')
  .configure({ ref: 'EditSuccessHandlerLegacy' })

export type EditSuccessHandlerLegacy = typeof EditSuccessHandlerLegacySchema.infer

export const EditSuccessHandlerSchema = type(EditSuccessHandlerNewSchema)
  .or(EditSuccessHandlerLegacySchema)
  .describe(
    'Request body for editing the workspace success handler. Accepts both new grouped format and legacy flat format for backward compatibility.',
  )
  .configure({ ref: 'EditSuccessHandler' })

export type EditSuccessHandler = typeof EditSuccessHandlerSchema.infer

export const VaultSettingsSchema = type({
  address: type('string').describe(
    'HashiCorp Vault server address (e.g., https://vault.company.com:8200)',
  ),
  'mount_path?': type('string').describe(
    "KV v2 secrets engine mount path (e.g., windmill). Empty to test the connection used for `$external:vault://` references, which checks only that Vault accepts Windmill's token.",
  ),
  'kv_secret_path_prefix?': type('string').describe(
    'Optional path prefix inserted between the KV data/metadata segment and the workspace id (e.g., "apps/windmill"). When set, secrets are stored at `<mount>/data/<prefix>/<workspace>/<secret>`, allowing a Vault policy scoped to exactly `<mount>/data/<prefix>/*`.',
  ),
  'jwt_role?': type('string').describe(
    'Vault JWT auth role name for Windmill (optional, if not provided token auth is used)',
  ),
  'jwt_mount_path?': type('string').describe(
    'Mount path for the JWT auth method in Vault (optional, defaults to "jwt"). Set this when the JWT auth method is mounted at a non-default path, e.g. via `vault auth enable -path=<mount> jwt`.',
  ),
  'approle_role_id?': type('string').describe(
    'AppRole role_id (optional). When set and no static token is given, Windmill logs in with AppRole.',
  ),
  'approle_secret_id?': type('string').describe(
    'AppRole secret_id (optional). When empty, the `VAULT_APPROLE_SECRET_ID` environment variable of servers and workers is used; when that is unset too, no secret_id is sent (a role with `bind_secret_id=false`).',
  ),
  'approle_mount_path?': type('string').describe(
    'Mount path of the AppRole auth method (optional, defaults to "approle").',
  ),
  'namespace?': type('string').describe('Vault Enterprise namespace (optional)'),
  'token?': type('string').describe(
    'Static Vault token for testing/development (optional, if provided this is used instead of JWT authentication)',
  ),
  'skip_ssl_verify?': type('boolean').describe(
    'Skip TLS certificate verification when connecting to Vault. Only use for self-signed certificates in development environments.',
  ),
}).configure({ ref: 'VaultSettings' })

export type VaultSettings = typeof VaultSettingsSchema.infer

export const AzureKeyVaultSettingsSchema = type({
  vault_url: type('string').describe('Azure Key Vault URL (e.g., https://myvault.vault.azure.net)'),
  tenant_id: type('string').describe('Azure AD tenant ID'),
  client_id: type('string').describe('Azure AD application (client) ID'),
  'client_secret?': type('string').describe(
    'Azure AD client secret. Optional — when omitted, the integration falls back to Azure Workload Identity Federation, exchanging the Kubernetes-projected service-account JWT at AZURE_FEDERATED_TOKEN_FILE for an access token (no long-lived secret stored).',
  ),
  'token?': type('string').describe(
    'Static Bearer token for testing/development (optional, if provided this is used instead of OAuth2 authentication)',
  ),
}).configure({ ref: 'AzureKeyVaultSettings' })

export type AzureKeyVaultSettings = typeof AzureKeyVaultSettingsSchema.infer

export const AwsSecretsManagerSettingsSchema = type({
  region: type('string').describe('AWS region (e.g., us-east-1)'),
  'access_key_id?': type('string').describe(
    'AWS Access Key ID (optional, uses default credential chain if not provided)',
  ),
  'secret_access_key?': type('string').describe('AWS Secret Access Key (optional)'),
  'endpoint_url?': type('string').describe('Custom endpoint URL for testing (e.g., LocalStack)'),
  'prefix?': type('string').describe('Prefix for secret names (e.g., windmill/)'),
}).configure({ ref: 'AwsSecretsManagerSettings' })

export type AwsSecretsManagerSettings = typeof AwsSecretsManagerSettingsSchema.infer

export const HttpStoreAuthSchema = type({
  type: "'None' | 'StaticHeader' | 'BearerTokenFile' | 'ClientCertificate'",
  'header_name?': type('string').describe(
    'StaticHeader and BearerTokenFile (default Authorization)',
  ),
  'header_value?': type('string').describe('StaticHeader'),
  'token_path?': type('string').describe('BearerTokenFile'),
  'prefix?': type('string').describe('BearerTokenFile (default "Bearer ")'),
  'cert_path?': type('string').describe(
    'ClientCertificate, PEM certificate optionally followed by its chain',
  ),
  'key_path?': type('string').describe('ClientCertificate, PEM private key'),
  'reload_interval_secs?': type('number.integer').describe(
    'BearerTokenFile (default 60) and ClientCertificate (default 300)',
  ),
}).configure({ ref: 'HttpStoreAuth' })

export type HttpStoreAuth = typeof HttpStoreAuthSchema.infer

export const HttpStoreSettingsSchema = type({
  base_url: type('string').describe('Scheme, host and optional path prefix of the store'),
  read: type({
    path: type('string').describe(
      'Path template appended to base_url. {workspace} and {path} must each appear here or in a query value.',
    ),
    'query?': type({ '[string]': 'string' }).describe(
      'Query parameters; values may use {workspace} and {path}',
    ),
    'value_pointer?': type('string').describe(
      'JSON pointer to the value in the response; empty means the whole body',
    ),
    'value_encoding?': "'plain' | 'base64'",
  }),
  'path_encoding?': type("'url' | 'double_dash' | 'raw'").describe(
    'How a variable path becomes a store key (default url)',
  ),
  'extra_headers?': type({ '[string]': 'string' }),
  auth: HttpStoreAuthSchema,
  'ca_bundle_path?': type('string').describe(
    'PEM bundle of additional CA certificates trusted for the store',
  ),
  'timeout_secs?': 'number.integer',
  'skip_ssl_verify?': 'boolean',
})
  .describe(
    'Read-only secret backend for any secret store with an HTTP API. A secret variable saved with an empty value references the store key derived from its workspace and path.',
  )
  .configure({ ref: 'HttpStoreSettings' })

export type HttpStoreSettings = typeof HttpStoreSettingsSchema.infer

export const SecretMigrationFailureSchema = type({
  workspace_id: type('string').describe('Workspace ID where the secret is located'),
  path: type('string').describe('Path of the secret that failed to migrate'),
  error: type('string').describe('Error message'),
}).configure({ ref: 'SecretMigrationFailure' })

export type SecretMigrationFailure = typeof SecretMigrationFailureSchema.infer

export const SecretMigrationReportSchema = type({
  total_secrets: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Total number of secrets found'),
  migrated_count: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of secrets successfully migrated'),
  failed_count: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of secrets that failed to migrate'),
  failures: type(SecretMigrationFailureSchema)
    .array()
    .describe('Details of any failures encountered during migration'),
}).configure({ ref: 'SecretMigrationReport' })

export type SecretMigrationReport = typeof SecretMigrationReportSchema.infer

export const JwksResponseSchema = type({
  keys: type('unknown[]').describe('Array of JSON Web Keys for JWT verification'),
}).configure({ ref: 'JwksResponse' })

export type JwksResponse = typeof JwksResponseSchema.infer

export const AgentDraftSchema = type({
  'input_transforms?': type('unknown').describe(
    "The agent's input transforms: provider, system prompt, output type and the rest. The message and attachments come from the case and override anything named here.\n",
  ),
  'tools?': 'unknown[]',
})
  .describe(
    "The brain and tools of an agent, as the flow editor holds them. Carried by the request and present exactly when the subject kind is `agent_draft` — the edits exist only in the editor — where it is the whole definition of what ran: the run goes through the same unlinked branch of the agent executor the editor's own test uses.\n",
  )
  .configure({ ref: 'AgentDraft' })

export type AgentDraft = typeof AgentDraftSchema.infer

export const EvalSubjectSchema = type({
  kind: type("'agent' | 'agent_draft' | 'agent_version'").describe(
    "`agent` runs the ai_agent resource as it is deployed when the run opens, `agent_draft` the caller's unsaved edits of it as the editor holds them (carried in `draft`), and `agent_version` one past version named by `version`. The first and last are read server-side; all three are inlined into the run, so every case of a run executes one configuration: a deploy part-way through changes what the next run measures, never this one.\n",
  ),
  path: type('string').describe('Path of the ai_agent resource.'),
  'version?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe(
      "The agent's per-path version number when the run opened: how many times the resource had been saved, not a resource_version row id. For `agent` and `agent_draft` it names the configuration the run read and every case executed. For `agent_version` it is the request's own, says which version to inline, and is required.\n",
    ),
  'draft?': AgentDraftSchema,
  'draft_hash?': type('string').describe(
    "Hash of the configuration a draft run executed, stamped server-side. A draft moves without the version moving, so this is what dates a run of one. It is also what recognises a draft run whose configuration was later deployed: when it matches the agent as deployed, the run's kind and version are rewritten to that version, once, and the hash is kept as what the resolution rests on.\n",
  ),
})
  .describe('What an eval run is executed against.')
  .configure({ ref: 'EvalSubject' })

export type EvalSubject = typeof EvalSubjectSchema.infer

export const ScorerSchema = type({
  'id?': 'string',
  'name?': type('string').describe('Column header. Defaults to the last segment of the path.'),
  'pass_if?': type('number').describe(
    'A score at or above this counts as a pass, and the column reports a pass rate beside its mean. Applied when results are read rather than when they are produced, so moving the line re-reads every score already recorded instead of invalidating them.\n',
  ),
  kind: "'script' | 'agent'",
  path: type('string').describe('The script, or the ai_agent resource used as a judge.'),
})
  .describe(
    'A scorer is a column of the results table, and it is always a runnable: an ai_agent resource sent the run to grade, or a script handed the run as an argument. `id` is assigned when the scorer is added to a dataset and never reused: it is what makes a column the same column across experiments when the scorer is renamed, and a delta is only ever computed between two scores carrying the same id. A scorer sent without an id is given one.\n',
  )
  .configure({ ref: 'Scorer' })

export type Scorer = typeof ScorerSchema.infer

export const EvalDatasetSchema = type({
  path: type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  'summary?': type('string').narrow(
    (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
  ),
  'scorers?': type(ScorerSchema)
    .array()
    .describe('The columns of the results table, in display order.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  created_by: 'string',
  edited_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  edited_by: 'string',
}).configure({ ref: 'EvalDataset' })

export type EvalDataset = typeof EvalDatasetSchema.infer

export const EvalCaseInputSchema = type({
  'user_message?': 'string',
  'user_attachments?': type(type({})).array(),
})
  .describe('The inputs a standalone run feeds the agent.')
  .configure({ ref: 'EvalCaseInput' })

export type EvalCaseInput = typeof EvalCaseInputSchema.infer

export const NewEvalCaseSchema = type({
  'input?': EvalCaseInputSchema,
  'expected?': type('unknown').describe('Reference output a scorer compares a rerun against.'),
}).configure({ ref: 'NewEvalCase' })

export type NewEvalCase = typeof NewEvalCaseSchema.infer

export const SaveEvalCaseSchema = type(
  type({ 'id?': type('string.uuid').describe('Absent for a case the dataset does not hold yet.') }),
)
  .and(NewEvalCaseSchema)
  .configure({ ref: 'SaveEvalCase' })

export type SaveEvalCase = typeof SaveEvalCaseSchema.infer

export const EvalCaseSchema = type(
  type({
    id: 'string.uuid',
    created_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    created_by: 'string',
  }),
)
  .and(NewEvalCaseSchema)
  .configure({ ref: 'EvalCase' })

export type EvalCase = typeof EvalCaseSchema.infer

export const ExperimentScoreSchema = type({
  scorer_id: 'string',
  name: type('string').describe(
    "What the column is called in the dataset that ran it, resolved server-side because a list of runs spanning datasets cannot hold every dataset's scorers to look it up.\n",
  ),
  kind: "'agent' | 'script'",
  'mean?': 'number',
  'pass_rate?': type('number').describe(
    "The share of scored cells at or above the column's threshold, for a column that has one. Absent where the column has no threshold and the mean is the whole headline.\n",
  ),
  scored: 'number.integer',
  failed: type('number.integer').describe(
    "How many of the run's cells the column failed on. A column that failed on all of them has no number to report and is still one of the columns that ran.\n",
  ),
})
  .describe(
    "One scorer's headline for one run: the two numbers a column reports, over that run's cells.",
  )
  .configure({ ref: 'ExperimentScore' })

export type ExperimentScore = typeof ExperimentScoreSchema.infer

export const EvalExperimentSchema = type({
  id: 'string.uuid',
  dataset: 'string',
  subject: EvalSubjectSchema,
  run_number: type('number.integer').describe(
    "This agent's nth run of this dataset, allocated once and never reused. What a run is called. Numbered per agent rather than per subject kind: runs of what is deployed and runs of its draft are the same agent's history.\n",
  ),
  run_job_id: type('string.uuid').describe(
    'The flow executing the run: one job holding every case and its scores.\n',
  ),
  case_count: 'number.integer',
  'scores?': type(ExperimentScoreSchema)
    .array()
    .describe(
      'What the run scored, one entry per scorer that produced a number. Carried on the run itself so a list of runs can say what each one scored without reading every cell of every one of them. Empty on a run whose scores have not been read yet.\n',
    ),
  'running?': type('boolean').describe(
    'Whether the flow executing this run is still going. What makes a list of runs worth watching rather than worth reloading.\n',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  created_by: 'string',
})
  .describe(
    'One run of a dataset: written once when the dataset is run, and only ever read afterwards. The case set it executed is returned by the results endpoint, not here: a listing would otherwise send the whole dataset back once per experiment.',
  )
  .configure({ ref: 'EvalExperiment' })

export type EvalExperiment = typeof EvalExperimentSchema.infer

export const CellScoreSchema = type({
  scorer_id: 'string',
  'score?': 'number',
  'reason?': 'string',
  'checks?': 'unknown',
  'error?': 'string',
  'not_applicable?': type('boolean').describe(
    "The scorer read this case and had nothing to measure on it. Left out of the column's mean and pass rate rather than counted as a zero.\n",
  ),
  pending: type('boolean').describe('A scoring job is still running for this cell.'),
  'passed?': type('boolean').describe(
    "Which side of the scorer's `pass_if` threshold the score fell on. Absent when the column has no threshold, or has no score yet.\n",
  ),
  'baseline?': type('number').describe("The same scorer's number on the baseline experiment."),
  definition_changed: type('boolean').describe(
    "The baseline's score came from a different definition of this scorer, so the delta is a change of scorer as much as a change of agent.\n",
  ),
})
  .describe("One scorer's verdict on one run, and how it compares with the baseline.")
  .configure({ ref: 'CellScore' })

export type CellScore = typeof CellScoreSchema.infer

export const ExperimentRowSchema = type({
  case_id: 'string.uuid',
  input: EvalCaseInputSchema,
  'expected?': 'unknown',
  'job_id?': type('string.uuid').describe(
    'The iteration that ran this case. Absent between a run being recorded and its flow reaching this case, which reads as a case still to run.\n',
  ),
  status: type(
    "'running' | 'success' | 'failure' | 'canceled' | 'skipped' | 'unavailable'",
  ).describe(
    "The case's status; `running` until its iteration completes, and `unavailable` for a case whose job was retained away before anything read what it produced.\n",
  ),
  'output?': type('string').describe(
    "The agent's answer. The full trajectory stays reachable through job_id.",
  ),
  'subject_version?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The agent version this cell ran against. Cells of one experiment can differ, which the table says rather than averaging two versions silently.\n',
    ),
  'subject_draft_hash?': type('string').describe(
    'For a run of unsaved edits, the hash of the configuration this cell ran. Edits move without a version changing, so this is what identifies what ran, and what recognises a run whose edits were later saved as a run of that version.\n',
  ),
  scores: type(CellScoreSchema)
    .array()
    .describe('One entry per scorer of the dataset, in column order.'),
}).configure({ ref: 'ExperimentRow' })

export type ExperimentRow = typeof ExperimentRowSchema.infer

export const ScorerMeanSchema = type({
  scorer_id: 'string',
  'mean?': 'number',
  'baseline_mean?': 'number',
  'pass_rate?': type('number').describe(
    "The share of scored cells that passed, for a column with a threshold. Reported beside the mean rather than instead of it: a pass rate says how many cases are good enough, a mean says by how much, and neither answers the other's question.\n",
  ),
  'baseline_pass_rate?': 'number',
  scored: 'number.integer',
  missing_in_baseline: type('number.integer').describe(
    'Cells the baseline has no score for, so a column the baseline never ran shows as unscored rather than as a spurious difference.',
  ),
  definition_changed: 'boolean',
})
  .describe(
    "A column's summary. There is no single number for a dataset: averaging a judge with an exact match would invent one.\n",
  )
  .configure({ ref: 'ScorerMean' })

export type ScorerMean = typeof ScorerMeanSchema.infer

export const SlackAgentChannelSchema = type({
  channel_id: 'string',
  channel_name: 'string',
  agent_path: 'string',
  is_default: type('boolean').describe(
    'whether the agent answers bot mentions in the channel that name no agent',
  ),
}).configure({ ref: 'SlackAgentChannel' })

export type SlackAgentChannel = typeof SlackAgentChannelSchema.infer

export const FlowConversationSchema = type({
  id: type('string.uuid').describe('Unique identifier for the conversation'),
  workspace_id: type('string').describe('The workspace ID where the conversation belongs'),
  flow_path: type('string').describe('Path of the flow this conversation is for'),
  'title?': type('string | null').describe('Optional title for the conversation'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the conversation was created'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the conversation was last updated'),
  created_by: type('string').describe('Username who created the conversation'),
  is_test: type('boolean').describe(
    "Started from the flow editor's test panel rather than a deployed run",
  ),
  'running_turn?': type(
    type({
      job_id: type('string.uuid').describe('The flow run of the turn'),
      user_seq: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('created_seq of the user message that started the turn'),
    }),
  )
    .or('null')
    .describe(
      'The turn the conversation is still answering, set by the list endpoint: its newest user message, while the flow run it started is queued or running. A run into this conversation is refused with 409 until the turn ends.',
    ),
}).configure({ ref: 'FlowConversation' })

export type FlowConversation = typeof FlowConversationSchema.infer

export const FlowConversationMessageSchema = type({
  id: type('string.uuid').describe('Unique identifier for the message'),
  conversation_id: type('string.uuid').describe('The conversation this message belongs to'),
  message_type: type("'user' | 'assistant' | 'system' | 'tool'").describe('Type of the message'),
  content: type('string').describe('The message content'),
  'job_id?': type('string.uuid | null').describe(
    'Associated job ID if this message came from a flow run',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the message was created'),
  created_seq: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Monotonic cursor assigned when the message is inserted'),
  'step_name?': type('string').describe('The step name that produced that message'),
  'success?': type('boolean').describe('Whether the message is a success'),
  'tool_arguments?': type('string | null').describe(
    "On a tool row, the arguments the model wrote for the call. For a script, flow or AI agent tool these exclude the inputs its step wires in, which only the tool's job holds. Null for a provider-native web search, whose query the provider does not return.",
  ),
  'tool_result?': type('string | null').describe(
    "On a tool row, the text the model got back from the call, or what the call failed with — the row's own text names the tool rather than the reason. For a provider-native web search, its citations.",
  ),
  'reasoning?': type('string | null').describe(
    "On an answer, the thinking that produced it; on a tool row, the thinking that led to the call. Each round's thinking is on one row. The agent job's result keeps the turn's thinking as a single string.",
  ),
  'attachments?': type(
    type(
      type({
        input: type('string').describe('The flow input that held the file'),
        s3: type('string').describe("The file's key in object storage"),
        'storage?': type('string').describe(
          'The secondary storage holding the file, absent for the primary one',
        ),
        'filename?': 'string',
      }),
    ).array(),
  )
    .or('null')
    .describe(
      'The files a user message carried, as object-storage references: every flow input other than user_message that held one or a list of them, at most 20. Never file bytes or a presigned URL.',
    ),
}).configure({ ref: 'FlowConversationMessage' })

export type FlowConversationMessage = typeof FlowConversationMessageSchema.infer

export const EndpointToolSchema = type({
  name: type('string').describe('The tool name/operation ID'),
  description: type('string').describe('Short description of the tool'),
  instructions: type('string').describe('Detailed instructions for using the tool'),
  path: type('string').describe('API endpoint path'),
  method: type('string').describe('HTTP method (GET, POST, etc.)'),
  'path_params_schema?': type(type({})).or('null').describe('JSON schema for path parameters'),
  'query_params_schema?': type(type({})).or('null').describe('JSON schema for query parameters'),
  'body_schema?': type(type({})).or('null').describe('JSON schema for request body'),
}).configure({ ref: 'EndpointTool' })

export type EndpointTool = typeof EndpointToolSchema.infer

export const AIProviderSchema = type(
  "'openai' | 'azure_openai' | 'azure_foundry' | 'anthropic' | 'mistral' | 'deepseek' | 'googleai' | 'groq' | 'openrouter' | 'togetherai' | 'aws_bedrock' | 'customai' | 'typesafe' | 'cloudflare'",
).configure({ ref: 'AIProvider' })

export type AIProvider = typeof AIProviderSchema.infer

export const GitSyncObjectTypeSchema = type(
  "'script' | 'flow' | 'app' | 'folder' | 'resource' | 'variable' | 'secret' | 'resourcetype' | 'schedule' | 'user' | 'group' | 'trigger' | 'settings' | 'key' | 'workspacedependencies' | 'datatablemigration'",
).configure({ ref: 'GitSyncObjectType' })

export type GitSyncObjectType = typeof GitSyncObjectTypeSchema.infer

export const AIProviderModelSchema = type({
  model: 'string',
  provider: AIProviderSchema,
}).configure({ ref: 'AIProviderModel' })

export type AIProviderModel = typeof AIProviderModelSchema.infer

export const AIProviderConfigSchema = type({
  resource_path: 'string',
  models: 'string[]',
  'web_search_enabled?': 'boolean',
}).configure({ ref: 'AIProviderConfig' })

export type AIProviderConfig = typeof AIProviderConfigSchema.infer

export const FreeTierInfoSchema = type({
  exhausted: type('boolean').describe(
    'The one-time grant is spent; no provider is served and the user must add their own API key.',
  ),
  used_ratio: type('number').describe('Fraction of the grant consumed, 0 to 1.'),
})
  .describe(
    "Read-only. Present when the workspace has no AI provider of its own and is running on Windmill's free tier. Ignored on write.",
  )
  .configure({ ref: 'FreeTierInfo' })

export type FreeTierInfo = typeof FreeTierInfoSchema.infer

export const ModelPriceOverrideSchema = type({
  input: 'number >= 0 & number <= 1000',
  output: 'number >= 0 & number <= 1000',
  'cache_read?': 'number >= 0 & number <= 1000',
  'cache_write?': 'number >= 0 & number <= 1000',
})
  .describe('negotiated rates in USD per million tokens, keyed `provider:model`')
  .configure({ ref: 'ModelPriceOverride' })

export type ModelPriceOverride = typeof ModelPriceOverrideSchema.infer

export const AIWebSearchConfigSchema = type({
  provider: "'exa' | 'tavily' | 'linkup' | 'deepseek'",
  resource_path: 'string',
})
  .describe(
    "The search API the AI chat searches the web and reads pages through when the model's provider has no built-in web search. Read from the workspace's own settings like `copilot_disabled`.",
  )
  .configure({ ref: 'AIWebSearchConfig' })

export type AIWebSearchConfig = typeof AIWebSearchConfigSchema.infer

export const AIConfigSchema = type({
  'providers?': type({ '[string]': AIProviderConfigSchema }),
  'default_model?': AIProviderModelSchema,
  'metadata_model?': AIProviderModelSchema,
  'code_completion_model?': AIProviderModelSchema,
  'custom_prompts?': type({ '[string]': 'string' }),
  'max_tokens_per_model?': type({ '[string]': 'number.integer >= 1 & number.integer <= 2000000' }),
  'free_tier?': FreeTierInfoSchema,
  'model_pricing?': type({ '[string]': ModelPriceOverrideSchema }),
  'context_window_per_model?': type({
    '[string]': 'number.integer >= 1024 & number.integer <= 10000000',
  }).describe(
    'Context window in tokens per `provider:model`, overriding the built-in table the AI chat uses to decide when to compact its history.',
  ),
  'copilot_disabled?': type('boolean').describe(
    "Hides the Windmill AI assistant (chat, sessions, code generation, completion, fixes) from the workspace UI. Read from the workspace's own settings even when the providers served fall back to the instance config. AI agent steps and the AI sandbox in flows are unaffected.",
  ),
  'sessions_storage_disabled?': type('boolean').describe(
    "Stops browsers from backing their AI sessions up to the workspace's object storage. Read from the workspace's own settings like `copilot_disabled`.",
  ),
  'sessions_retention_days?': type('number.integer >= 1 & number.integer <= 3650').describe(
    "The server deletes the backup of a session no push has reached for this many days. Unset keeps backups until the user deletes the session. Read from the workspace's own settings like `copilot_disabled`.",
  ),
  'web_search?': AIWebSearchConfigSchema,
}).configure({ ref: 'AIConfig' })

export type AIConfig = typeof AIConfigSchema.infer

export const AISessionBackupListingSchema = type({
  id: 'string',
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  epoch: type('number.integer').describe(
    "the session's move count when this copy was pushed; of a session two workspaces list, the copy with the higher one is the later",
  ),
}).configure({ ref: 'AISessionBackupListing' })

export type AISessionBackupListing = typeof AISessionBackupListingSchema.infer

export const AISessionBackupImageSchema = type({
  chat_id: 'string',
  id: 'string',
  data_url: 'string',
}).configure({ ref: 'AISessionBackupImage' })

export type AISessionBackupImage = typeof AISessionBackupImageSchema.infer

export const AISessionBackupChatSchema = type({ id: 'string', record: 'unknown' }).configure({
  ref: 'AISessionBackupChat',
})

export type AISessionBackupChat = typeof AISessionBackupChatSchema.infer

export const AISessionBackupCursorSchema = type({
  id: 'string',
  images: 'boolean',
  after: 'string',
})
  .describe(
    'where a pull of a session that did not fit one answer whole picks up; the rest of the session follows a pull naming that session alone with this as `resume`',
  )
  .configure({ ref: 'AISessionBackupCursor' })

export type AISessionBackupCursor = typeof AISessionBackupCursorSchema.infer

export const AISessionBackupSchema = type({
  id: 'string',
  head: 'unknown',
  chats: type(AISessionBackupChatSchema).array(),
  images: type(AISessionBackupImageSchema).array(),
  'artifacts?': 'unknown',
  'next?': AISessionBackupCursorSchema,
  listing: type('string').describe(
    "a fingerprint of the session's listing; pages of one session whose fingerprints differ do not belong together",
  ),
  'moved?': type('boolean').describe(
    'the backup kept changing while this page was read, so it may mix two versions; the browser starts the session over',
  ),
}).configure({ ref: 'AISessionBackup' })

export type AISessionBackup = typeof AISessionBackupSchema.infer

export const AISessionBackupPushSchema = type({
  id: 'string',
  'head?': 'unknown',
  'chats?': type(AISessionBackupChatSchema).array(),
  'images?': type(AISessionBackupImageSchema).array(),
  'artifacts?': 'unknown',
  'delete_chats?': 'string[]',
  'delete_images?': type(type({ chat_id: 'string', id: 'string' })).array(),
  'partial?': type('boolean').describe(
    'more parts of this session follow, in this push or a later one; the session is not listed on this one. Such a part names its push (`push`), or it is refused',
  ),
  'whole?': type('boolean').describe(
    'a part of a push of the session whole; the head is on the part that opens it, which replaces whatever the storage holds of the session, and every piece the browser has is on one of them. An incremental part instead rides on a session the storage lists and is refused with needs_whole when it lists none',
  ),
  'push?': type('string').describe(
    'a push split over several parts names itself on each with a token the browser draws; the part that opens it unlists the session and the last part lists it again, and a later part is written only while that token is the one there (refused with needs_whole otherwise)',
  ),
  'opens?': type('boolean').describe('this part opens the push named by `push`'),
  'epoch?': type('number.integer').describe(
    "the session's move count (its record's `moves`), kept with the marker that lists the session; an incremental part rides on the marker of the same count",
  ),
}).configure({ ref: 'AISessionBackupPush' })

export type AISessionBackupPush = typeof AISessionBackupPushSchema.infer

export const AITokenUsageEventSchema = type({
  provider: AIProviderSchema,
  model: 'string',
  'session_id?': 'string',
  'input_tokens?': 'number.integer',
  'cache_read_tokens?': 'number.integer',
  'cache_write_tokens?': 'number.integer',
  'output_tokens?': 'number.integer',
  'reported_cost_nano_usd?': type('number.integer').describe(
    'only set by providers that bill back an exact figure',
  ),
  'requests?': 'number.integer',
}).configure({ ref: 'AITokenUsageEvent' })

export type AITokenUsageEvent = typeof AITokenUsageEventSchema.infer

export const AITokenUsageBucketSchema = type({
  key: type('string').describe("the grouped dimension's value; empty when grouping by model"),
  provider: 'string',
  model: 'string',
  input_tokens: 'number.integer',
  cache_read_tokens: 'number.integer',
  cache_write_tokens: 'number.integer',
  output_tokens: 'number.integer',
  'reported_cost_nano_usd?': 'number.integer',
  requests: 'number.integer',
}).configure({ ref: 'AITokenUsageBucket' })

export type AITokenUsageBucket = typeof AITokenUsageBucketSchema.infer

export const SharedAiArtifactInfoSchema = type({
  id: 'string.uuid',
  name: 'string',
  kind: "'md' | 'html'",
  version: 'number.integer',
  created_by: 'string',
  shared_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  expires_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'SharedAiArtifactInfo' })

export type SharedAiArtifactInfo = typeof SharedAiArtifactInfoSchema.infer

export const SharedAiSessionInfoSchema = type({
  id: 'string.uuid',
  name: 'string',
  is_public: 'boolean',
  message_count: 'number.integer',
  created_by: 'string',
  shared_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'SharedAiSessionInfo' })

export type SharedAiSessionInfo = typeof SharedAiSessionInfoSchema.infer

export const InstanceAIProviderSummarySchema = type({
  provider: AIProviderSchema,
  models: 'string[]',
}).configure({ ref: 'InstanceAIProviderSummary' })

export type InstanceAIProviderSummary = typeof InstanceAIProviderSummarySchema.infer

export const InstanceAISummarySchema = type({
  providers: type(InstanceAIProviderSummarySchema).array(),
  'default_model?': AIProviderModelSchema,
  'metadata_model?': AIProviderModelSchema,
  'code_completion_model?': AIProviderModelSchema,
}).configure({ ref: 'InstanceAISummary' })

export type InstanceAISummary = typeof InstanceAISummarySchema.infer

export const AlertSchema = type({
  name: 'string',
  tags_to_monitor: 'string[]',
  jobs_num_threshold: 'number.integer',
  alert_cooldown_seconds: 'number.integer',
  alert_time_threshold_seconds: 'number.integer',
}).configure({ ref: 'Alert' })

export type Alert = typeof AlertSchema.infer

export const ConfigsSchema = type(type({ 'alerts?': type(AlertSchema).array() }))
  .or('null')
  .configure({ ref: 'Configs' })

export type Configs = typeof ConfigsSchema.infer

export const ScriptLangSchema = type
  .enumerated(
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
  )
  .configure({ ref: 'ScriptLang' })

export type ScriptLang = typeof ScriptLangSchema.infer

export const WorkspaceDependenciesSchema = type({
  id: 'number.integer',
  archived: 'boolean',
  'name?': 'string',
  'description?': 'string',
  content: 'string',
  language: ScriptLangSchema,
  workspace_id: 'string',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'WorkspaceDependencies' })

export type WorkspaceDependencies = typeof WorkspaceDependenciesSchema.infer

export const NewWorkspaceDependenciesSchema = type({
  workspace_id: type('string').describe('must equal the workspace in the request path'),
  language: ScriptLangSchema,
  'name?': 'string',
  'description?': 'string',
  content: 'string',
}).configure({ ref: 'NewWorkspaceDependencies' })

export type NewWorkspaceDependencies = typeof NewWorkspaceDependenciesSchema.infer

export const RunnableItemSchema = type({
  type: "'script' | 'flow' | 'app' | 'agent'",
  path: 'string',
  'summary?': 'string',
  'workspace_id?': 'string',
  'extra_perms?': type({ '[string]': 'boolean' }),
  'starred?': 'boolean',
  'archived?': 'boolean',
  'is_draft?': 'boolean',
  'draft_only?': 'boolean | null',
  'draft_path?': 'string',
  'draft_users?': type(type({})).array(),
  'labels?': 'string[]',
  'inherited_labels?': 'string[]',
  'ws_error_handler_muted?': 'boolean',
  'edited_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'hash?': type('string').describe('script version hash as a 16-char hex string'),
  'language?': 'string',
  'kind?': 'string',
  'auto_kind?': 'string',
  'use_codebase?': 'boolean',
  'has_deploy_errors?': 'boolean',
  'chat_input_enabled?': type('boolean').describe(
    "flow-only. `chat_input_enabled` of the flow's value, projected so the list can mark flows that open as a chat. Omitted when the value has no such field.",
  ),
  'raw_app?': 'boolean',
  'execution_mode?': 'string',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'version?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'agent_memory?': type('unknown').describe("agent-only. The agent's `memory` setting."),
  'ws_specific?': type('boolean').describe(
    'agent-only. Whether the agent is workspace-specific, which keeps it out of deploys to other workspaces.',
  ),
})
  .describe(
    "A row in the merged runnables listing. `type` is the discriminator;\nkind-specific fields (hash/language/kind for scripts, execution_mode/\nversion for apps, agent_memory/ws_specific for agents) are present only\nfor that kind. An agent is an `ai_agent` resource whose description is\nreported as `summary`. `edited_at` is the unified last-updated time (a\nscript's created_at, a flow/app/agent's edit time).\n",
  )
  .configure({ ref: 'RunnableItem' })

export type RunnableItem = typeof RunnableItemSchema.infer

export const ListableScriptSchema = type({
  hash: 'string',
  path: 'string',
  summary: 'string',
  'description?': 'string',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  archived: 'boolean',
  extra_perms: type({ '[string]': 'boolean' }),
  language: ScriptLangSchema,
  kind: "'script' | 'failure' | 'trigger' | 'approval' | 'preprocessor'",
  starred: 'boolean',
  tag: 'string | null',
  'draft_only?': type('boolean').describe(
    'True on rows built from a draft that was never deployed. Omitted\non deployed rows.\n',
  ),
  has_deploy_errors: 'boolean',
  ws_error_handler_muted: 'boolean | null',
  'auto_kind?': 'string',
  'use_codebase?': type('boolean').describe('Omitted when false.'),
  'deployment_msg?': type('string').describe('Only returned with `with_deployment_msg=true`.'),
  'labels?': 'string[]',
  'inherited_labels?': 'string[]',
  'is_draft?': type('boolean').describe(
    'True when the authed user has a draft for this\nscript — either no deployed row exists at this\npath (draft-only) or the user saved a per-user\ndraft on top of the deployed row. Omitted when false.\n',
  ),
  'draft_path?': type('string').describe(
    'User-typed path the editor has staged but not\nyet deployed. Surfaced for draft-only rows so\nthe home list can render the meaningful name\ninstead of the autogenerated\n`u/{user}/draft_{uuid}` URL path. Omitted\nwhen unchanged.\n',
  ),
  'draft_users?': type(type({ 'username?': 'string | null' }))
    .array()
    .describe(
      "Workspace users (including the authed user, and\nthe legacy NULL-email row if any) who have a\nper-user draft at this path. Drives the home\npage's user-avatar circles inside the Draft\nbadge. Omitted when no drafts exist.\n",
    ),
})
  .describe(
    "A script as returned by the list endpoint: the deployed row's summary\nfields, without its content, lock or schema.\n",
  )
  .configure({ ref: 'ListableScript' })

export type ListableScript = typeof ListableScriptSchema.infer

export const ScriptModuleSchema = type({
  content: type('string').describe('The source code content of this module'),
  language: ScriptLangSchema,
  'lock?': type('string | null').describe("Lock file content for this module's dependencies"),
})
  .describe('An additional module file associated with a script')
  .configure({ ref: 'ScriptModule' })

export type ScriptModule = typeof ScriptModuleSchema.infer

export const ScriptSchema = type({
  'workspace_id?': 'string',
  hash: 'string',
  path: 'string',
  'parent_hashes?': type('string[]').describe(
    'The first element is the direct parent of the script, the second is the parent of the first, etc\n',
  ),
  summary: 'string',
  description: 'string',
  content: 'string',
  created_by: 'string',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  archived: 'boolean',
  'schema?': type({}),
  deleted: 'boolean',
  is_template: 'boolean',
  extra_perms: type({ '[string]': 'boolean' }),
  'lock?': 'string',
  'lock_error_logs?': 'string',
  language: ScriptLangSchema,
  kind: "'script' | 'failure' | 'trigger' | 'command' | 'approval' | 'preprocessor'",
  starred: 'boolean',
  'tag?': 'string',
  'draft_only?': 'boolean',
  'envs?': 'string[]',
  'concurrent_limit?': 'number.integer',
  'concurrency_time_window_s?': 'number.integer',
  'on_concurrency_limit?': type("'queue' | 'fail'").describe(
    'What a run does when its concurrency limit is reached when a worker picks it up. `queue` (default) re-queues it to a later slot, `fail` ends it immediately as failed.',
  ),
  'concurrency_key?': 'string',
  'debounce_key?': 'string',
  'debounce_delay_s?': 'number.integer',
  'debounce_args_to_accumulate?': 'string[]',
  'max_total_debouncing_time?': 'number.integer',
  'max_total_debounces_amount?': 'number.integer',
  'cache_ttl?': 'number',
  'cache_ignore_s3_path?': 'boolean',
  'dedicated_worker?': 'boolean',
  'ws_error_handler_muted?': 'boolean',
  'priority?': 'number.integer',
  'restart_unless_cancelled?': 'boolean',
  'timeout?': 'number.integer',
  'delete_after_secs?': type('number.integer').describe(
    "If set, delete the job's args, result and logs after this many seconds following job completion",
  ),
  'visible_to_runner_only?': 'boolean',
  'auto_kind?': 'string',
  'codebase?': 'string',
  has_preprocessor: 'boolean',
  'on_behalf_of_email?': 'string',
  'on_behalf_of?': type('string').describe(
    'Authorization identity the runnable runs as: u/{username}, g/{group}, or a bare email when the username is itself email-shaped. The only stored half of the identity; on_behalf_of_email is derived from it.',
  ),
  'modules?': type(type({ '[string]': ScriptModuleSchema }))
    .or('null')
    .describe('Additional script modules keyed by relative file path'),
  'labels?': 'string[]',
  'job_token_scopes?': type('string[] | null').describe(
    'Scopes the token of every job of this runnable is restricted to (domain:action[:resource], e.g. oidc:write). Jobs it starts, flow steps and AI agent tools inherit the restriction. Unset, the job token carries the full permissions of the identity the job runs as; an empty list leaves it no API access beyond its own job.',
  ),
  'inherited_labels?': type('string[]').describe(
    'Labels inherited from the parent folder, computed at read time. Read-only — edit them on the folder.\n',
  ),
}).configure({ ref: 'Script' })

export type Script = typeof ScriptSchema.infer

export const NewScriptSchema = type({
  path: 'string',
  'parent_hash?': type('string').describe(
    "The hash of the version this one supersedes: deploying with it archives that version and chains the new one onto its history, and a `path` differing from the superseded version's moves the script there.",
  ),
  'auto_parent?': type('boolean').describe(
    'When true, the backend resolves the parent to the current deployed head for this path within the transaction (ignoring parent_hash), instead of failing with a "lineage must be linear" error when the supplied parent_hash is stale.',
  ),
  summary: 'string',
  'description?': 'string',
  content: 'string',
  'schema?': type({}).describe(
    "JSON Schema of the arguments of `main`, which is what a run form and an MCP tool offer. Omitted (or `{}`), it is inferred from `content` for TypeScript, Python, Go, Bash, PowerShell, SQL, GraphQL and Ansible scripts. For other languages, or code that does not parse, a new script gets none. A new version of an existing script also keeps what the previous version's schema says about each argument, or that whole schema when nothing can be inferred. A dbt script always takes its schema from its descriptor, whatever is sent.",
  ),
  'is_template?': 'boolean',
  'lock?': 'string',
  language: ScriptLangSchema,
  'kind?': "'script' | 'failure' | 'trigger' | 'command' | 'approval' | 'preprocessor'",
  'tag?': 'string',
  'envs?': 'string[]',
  'concurrent_limit?': 'number.integer',
  'concurrency_time_window_s?': 'number.integer',
  'on_concurrency_limit?': type("'queue' | 'fail'").describe(
    'What a run does when its concurrency limit is reached when a worker picks it up. `queue` (default) re-queues it to a later slot, `fail` ends it immediately as failed.',
  ),
  'cache_ttl?': 'number',
  'cache_ignore_s3_path?': 'boolean',
  'dedicated_worker?': 'boolean',
  'ws_error_handler_muted?': 'boolean',
  'priority?': 'number.integer',
  'restart_unless_cancelled?': 'boolean',
  'timeout?': 'number.integer',
  'delete_after_secs?': type('number.integer').describe(
    "If set, delete the job's args, result and logs after this many seconds following job completion",
  ),
  'deployment_message?': 'string',
  'concurrency_key?': 'string',
  'debounce_key?': 'string',
  'debounce_delay_s?': 'number.integer',
  'debounce_args_to_accumulate?': 'string[]',
  'max_total_debouncing_time?': 'number.integer',
  'max_total_debounces_amount?': 'number.integer',
  'visible_to_runner_only?': 'boolean',
  'auto_kind?': 'string',
  'codebase?': 'string',
  'has_preprocessor?': 'boolean',
  'on_behalf_of_email?': 'string',
  'on_behalf_of?': type('string').describe(
    'Authorization identity to run as: u/{username}, g/{group}, or a bare email when the username is itself email-shaped. Supply this or on_behalf_of_email; when only the address is given it is resolved to the account it names, and an address naming nobody is rejected. A pair that disagrees is rejected.',
  ),
  'preserve_on_behalf_of?': type('boolean').describe(
    "When true and the caller is a member of the 'wm_deployers' group, preserves the original on_behalf_of_email / on_behalf_of pair instead of overwriting it with the caller's own identity.",
  ),
  'assets?': type(
    type({
      path: 'string',
      kind: AssetKindSchema,
      'access_type?': "'r' | 'w' | 'rw'",
      'alt_access_type?': "'r' | 'w' | 'rw'",
    }),
  ).array(),
  'modules?': type(type({ '[string]': ScriptModuleSchema }))
    .or('null')
    .describe('Additional script modules keyed by relative file path'),
  'labels?': 'string[]',
  'job_token_scopes?': type('string[] | null').describe(
    'Scopes the token of every job of this runnable is restricted to (domain:action[:resource], e.g. oidc:write). Jobs it starts, flow steps and AI agent tools inherit the restriction. Unset, the job token carries the full permissions of the identity the job runs as; an empty list leaves it no API access beyond its own job. Omitting the field keeps the deployed value; null clears it.',
  ),
  'skip_draft_deletion?': type('boolean').describe(
    'When true (set by the CLI / git sync), deploying this script does not delete an existing user draft at the same path.',
  ),
}).configure({ ref: 'NewScript' })

export type NewScript = typeof NewScriptSchema.infer

export const ScriptHistorySchema = type({
  script_hash: 'string',
  'deployment_msg?': 'string',
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_by?': 'string',
}).configure({ ref: 'ScriptHistory' })

export type ScriptHistory = typeof ScriptHistorySchema.infer

export const InputSchema = type({
  id: 'string',
  name: 'string',
  created_by: 'string',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  is_public: 'boolean',
  'success?': 'boolean',
  args: 'unknown',
}).configure({ ref: 'Input' })

export type Input = typeof InputSchema.infer

export const CreateInputSchema = type({
  name: 'string',
  args: type({}),
  created_by: 'unknown',
}).configure({ ref: 'CreateInput' })

export type CreateInput = typeof CreateInputSchema.infer

export const UpdateInputSchema = type({
  id: 'string',
  name: 'string',
  is_public: 'boolean',
}).configure({ ref: 'UpdateInput' })

export type UpdateInput = typeof UpdateInputSchema.infer

export const RunnableTypeSchema = type("'ScriptHash' | 'ScriptPath' | 'FlowPath'").configure({
  ref: 'RunnableType',
})

export type RunnableType = typeof RunnableTypeSchema.infer

export const WorkflowStatusSchema = type({
  'scheduled_for?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'started_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'duration_ms?': 'number',
  'name?': 'string',
}).configure({ ref: 'WorkflowStatus' })

export type WorkflowStatus = typeof WorkflowStatusSchema.infer

export const JobTriggerKindSchema = type
  .enumerated(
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
  )
  .describe('job trigger kind (schedule, http, websocket...)')
  .configure({ ref: 'JobTriggerKind' })

export type JobTriggerKind = typeof JobTriggerKindSchema.infer

export const QueuedJobSchema = type({
  'workspace_id?': 'string',
  id: 'string.uuid',
  'parent_job?': 'string.uuid',
  'created_by?': 'string',
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'started_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'scheduled_for?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  running: 'boolean',
  'script_path?': 'string',
  'script_hash?': 'string',
  'args?': ScriptArgsSchema,
  'logs?': 'string',
  'raw_code?': 'string',
  canceled: 'boolean',
  'canceled_by?': 'string',
  'canceled_reason?': 'string',
  'last_ping?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  job_kind: type.enumerated(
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
  ),
  'schedule_path?': 'string',
  permissioned_as: type('string').describe(
    'The user (u/userfoo) or group (g/groupfoo) whom\nthe execution of this script will be permissioned_as and by extension its DT_TOKEN.\n',
  ),
  'flow_status?': FlowStatusSchema,
  'workflow_as_code_status?': WorkflowStatusSchema,
  'raw_flow?': FlowValueSchema,
  is_flow_step: 'boolean',
  'language?': ScriptLangSchema,
  email: 'string',
  visible_to_owner: 'boolean',
  'mem_peak?': 'number.integer',
  tag: 'string',
  'priority?': 'number.integer',
  'self_wait_time_ms?': 'number',
  'aggregate_wait_time_ms?': 'number',
  'suspend?': 'number',
  'preprocessed?': 'boolean',
  'is_retry?': 'boolean',
  'trigger_kind?': JobTriggerKindSchema,
  'trigger_path?': type('string').describe(
    'Path of the trigger, schedule or app that started the job, if any',
  ),
  'worker?': 'string',
}).configure({ ref: 'QueuedJob' })

export type QueuedJob = typeof QueuedJobSchema.infer

export const CompletedJobSchema = type({
  'workspace_id?': 'string',
  id: 'string.uuid',
  'parent_job?': 'string.uuid',
  created_by: 'string',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  started_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'completed_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  duration_ms: 'number.integer',
  success: 'boolean',
  'script_path?': 'string',
  'script_hash?': 'string',
  'args?': ScriptArgsSchema,
  'result?': type('unknown').describe(
    "For large results, this may be the placeholder string 'WINDMILL_TOO_BIG'.\nUse the completed job result endpoint to retrieve the full result.\n",
  ),
  'logs?': 'string',
  'deleted?': 'boolean',
  'raw_code?': 'string',
  canceled: 'boolean',
  'canceled_by?': 'string',
  'canceled_reason?': 'string',
  job_kind: type.enumerated(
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
  ),
  'schedule_path?': 'string',
  permissioned_as: type('string').describe(
    'The user (u/userfoo) or group (g/groupfoo) whom\nthe execution of this script will be permissioned_as and by extension its DT_TOKEN.\n',
  ),
  'flow_status?': FlowStatusSchema,
  'workflow_as_code_status?': WorkflowStatusSchema,
  'raw_flow?': FlowValueSchema,
  is_flow_step: 'boolean',
  'language?': ScriptLangSchema,
  is_skipped: 'boolean',
  email: 'string',
  visible_to_owner: 'boolean',
  'mem_peak?': 'number.integer',
  tag: 'string',
  'priority?': 'number.integer',
  'labels?': 'string[]',
  'self_wait_time_ms?': 'number',
  'aggregate_wait_time_ms?': 'number',
  'preprocessed?': 'boolean',
  'is_retry?': 'boolean',
  'resolved?': type('boolean').describe(
    'whether this failed or canceled run has been marked as handled',
  ),
  'resolved_by?': type('string').describe(
    'who resolved the failure. Enterprise-only, so also absent for a manual resolution outside enterprise; use resolved_automatically to tell the two apart',
  ),
  'resolved_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'resolution_note?': 'string',
  'resolved_automatically?': type('boolean').describe(
    'true when a succeeding retry resolved this rather than a person. Explicit rather than inferred from an absent resolved_by, which is also absent for a manual resolution outside enterprise',
  ),
  'trigger_kind?': JobTriggerKindSchema,
  'trigger_path?': type('string').describe(
    'Path of the trigger, schedule or app that started the job, if any',
  ),
  'worker?': 'string',
}).configure({ ref: 'CompletedJob' })

export type CompletedJob = typeof CompletedJobSchema.infer

export const ExportableCompletedJobSchema = type({
  id: 'string.uuid',
  'parent_job?': 'string.uuid',
  created_by: 'string',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'started_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'completed_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'duration_ms?': 'number.integer',
  'script_path?': 'string',
  'script_hash?': 'string',
  'args?': type({}).describe('Full job arguments without size restrictions'),
  'result?': type({}).describe('Full job result without size restrictions'),
  'logs?': type('string').describe('Complete job logs from v2_job table'),
  'raw_code?': 'string',
  'raw_lock?': 'string',
  'canceled_by?': 'string',
  'canceled_reason?': 'string',
  job_kind: type.enumerated(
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
  ),
  'trigger?': type('string').describe('Trigger path for the job (replaces schedule_path)'),
  'trigger_kind?':
    "'webhook' | 'http' | 'websocket' | 'kafka' | 'email' | 'nats' | 'schedule' | 'app' | 'ui' | 'postgres' | 'sqs' | 'gcp'",
  permissioned_as: 'string',
  'permissioned_as_email?': 'string',
  'flow_status?': type({}).describe('Flow status from v2_job_status table'),
  'workflow_as_code_status?': type({}),
  'raw_flow?': type({}),
  'is_flow_step?': 'boolean',
  'language?': ScriptLangSchema,
  'is_skipped?': 'boolean',
  email: 'string',
  visible_to_owner: 'boolean',
  'mem_peak?': 'number.integer',
  'tag?': 'string',
  'priority?': 'number.integer',
  'labels?': 'string[]',
  'same_worker?': 'boolean',
  'flow_step_id?': 'string',
  'flow_innermost_root_job?': 'string.uuid',
  'concurrent_limit?': 'number.integer',
  'concurrency_time_window_s?': 'number.integer',
  'timeout?': 'number.integer',
  'cache_ttl?': 'number.integer',
  'self_wait_time_ms?': 'number.integer',
  'aggregate_wait_time_ms?': 'number.integer',
  'preprocessed?': 'boolean',
  'worker?': 'string',
  'status?': type('string').describe('Actual job status from database'),
})
  .describe('Completed job with full data for export/import operations')
  .configure({ ref: 'ExportableCompletedJob' })

export type ExportableCompletedJob = typeof ExportableCompletedJobSchema.infer

export const ExportableQueuedJobSchema = type({
  id: 'string.uuid',
  'parent_job?': 'string.uuid',
  created_by: 'string',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'started_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'scheduled_for?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'script_path?': 'string',
  'script_hash?': 'string',
  'args?': type({}).describe('Full job arguments without size restrictions'),
  'logs?': type('string').describe('Complete job logs from v2_job table'),
  'raw_code?': 'string',
  'raw_lock?': 'string',
  'canceled_by?': 'string',
  'canceled_reason?': 'string',
  job_kind: type.enumerated(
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
  ),
  'trigger?': type('string').describe('Trigger path for the job (replaces schedule_path)'),
  'trigger_kind?':
    "'webhook' | 'http' | 'websocket' | 'kafka' | 'email' | 'nats' | 'schedule' | 'app' | 'ui' | 'postgres' | 'sqs' | 'gcp'",
  permissioned_as: 'string',
  'permissioned_as_email?': 'string',
  'flow_status?': type({}).describe('Flow status from v2_job_status table'),
  'workflow_as_code_status?': type({}),
  'raw_flow?': type({}),
  'is_flow_step?': 'boolean',
  'language?': ScriptLangSchema,
  email: 'string',
  visible_to_owner: 'boolean',
  'mem_peak?': 'number.integer',
  'tag?': 'string',
  'priority?': 'number.integer',
  'labels?': 'string[]',
  'same_worker?': 'boolean',
  'flow_step_id?': 'string',
  'flow_innermost_root_job?': 'string.uuid',
  'concurrent_limit?': 'number.integer',
  'concurrency_time_window_s?': 'number.integer',
  'timeout?': 'number.integer',
  'cache_ttl?': 'number.integer',
  'self_wait_time_ms?': 'number.integer',
  'aggregate_wait_time_ms?': 'number.integer',
  'preprocessed?': 'boolean',
  'suspend?': 'number.integer',
  'suspend_until?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})
  .describe('Queued job with full data for export/import operations')
  .configure({ ref: 'ExportableQueuedJob' })

export type ExportableQueuedJob = typeof ExportableQueuedJobSchema.infer

export const ObscuredJobSchema = type({
  'typ?': 'string',
  'started_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'duration_ms?': 'number',
}).configure({ ref: 'ObscuredJob' })

export type ObscuredJob = typeof ObscuredJobSchema.infer

export const JobSchema = type(type(CompletedJobSchema).and(type({ 'type?': "'CompletedJob'" })))
  .or(type(QueuedJobSchema).and(type({ 'type?': "'QueuedJob'" })))
  .configure({ ref: 'Job' })

export type Job = typeof JobSchema.infer

export const UserSourceSchema = type({
  source: type("'domain' | 'instance_group' | 'manual'").describe(
    'How the user was added to the workspace',
  ),
  'domain?': type('string').describe("The domain used for auto-invite (when source is 'domain')"),
  'group?': type('string').describe("The instance group name (when source is 'instance_group')"),
}).configure({ ref: 'UserSource' })

export type UserSource = typeof UserSourceSchema.infer

export const UserSchema = type({
  email: 'string',
  username: 'string',
  is_admin: 'boolean',
  'name?': 'string',
  is_super_admin: 'boolean',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  operator: 'boolean',
  'role?': type('string').describe(
    "The member's workspace role by name (`developer`, `operator` or a custom role). Admin is the separate `is_admin` flag.",
  ),
  disabled: 'boolean',
  'groups?': 'string[]',
  folders: 'string[]',
  folders_read: 'string[]',
  folders_owners: 'string[]',
  'added_via?': type(UserSourceSchema).or('null'),
  'is_service_account?': 'boolean',
  'non_member?': type('boolean').describe(
    'True when this is a superadmin viewing a workspace they are not a member of (is_admin/role reflect the superadmin fallback, not an actual membership).',
  ),
}).configure({ ref: 'User' })

export type User = typeof UserSchema.infer

export const UserUsageSchema = type({ 'email?': 'string', 'executions?': 'number' }).configure({
  ref: 'UserUsage',
})

export type UserUsage = typeof UserUsageSchema.infer

export const LoginSchema = type({
  email: 'string',
  password: 'string',
  'totp_code?': type('string').describe(
    'Current code of the account\'s authenticator app, or one of its recovery codes. Required once the account has two-factor authentication enabled; the login answers "Two-factor code required" when it is missing and the password is correct.\n',
  ),
}).configure({ ref: 'Login' })

export type Login = typeof LoginSchema.infer

export const PasswordResetResponseSchema = type({ message: 'string' }).configure({
  ref: 'PasswordResetResponse',
})

export type PasswordResetResponse = typeof PasswordResetResponseSchema.infer

export const EditWorkspaceUserSchema = type({
  'is_admin?': 'boolean',
  'operator?': type('boolean').describe(
    'Legacy role selector, true for the `operator` role and false for `developer`.',
  ),
  'role?': type('string').describe(
    "The member's workspace role, one of the workspace's roles. Wins over `operator`.",
  ),
  'disabled?': 'boolean',
}).configure({ ref: 'EditWorkspaceUser' })

export type EditWorkspaceUser = typeof EditWorkspaceUserSchema.infer

export const OffboardAffectedPathsSchema = type({
  'scripts?': 'string[]',
  'flows?': 'string[]',
  'apps?': 'string[]',
  'resources?': 'string[]',
  'variables?': 'string[]',
  'schedules?': 'string[]',
  'triggers?': type({ '[string]': 'string[]' }),
}).configure({ ref: 'OffboardAffectedPaths' })

export type OffboardAffectedPaths = typeof OffboardAffectedPathsSchema.infer

export const OffboardTokenInfoSchema = type({
  label: 'string',
  scopes: 'string[]',
  'expiration?': 'string',
}).configure({ ref: 'OffboardTokenInfo' })

export type OffboardTokenInfo = typeof OffboardTokenInfoSchema.infer

export const OffboardPreviewSchema = type({
  owned: OffboardAffectedPathsSchema.describe(
    'Objects under u/{username}/ that will be reassigned',
  ),
  executing_on_behalf: OffboardAffectedPathsSchema.describe(
    "Objects not under the user's path but that execute on behalf of this user (permissioned_as/on_behalf_of will be updated)",
  ),
  referencing: OffboardAffectedPathsSchema.describe(
    "Scripts/flows/apps/resources whose content or value references this user's paths (may break after reassignment)",
  ),
  tokens: type(OffboardTokenInfoSchema)
    .array()
    .describe('Tokens owned by this user (will be deleted)'),
  http_triggers: type('number.integer').describe(
    "HTTP triggers under the user's path (webhook URLs will change)",
  ),
  email_triggers: type('number.integer').describe(
    "Email triggers under the user's path (email addresses will change)",
  ),
}).configure({ ref: 'OffboardPreview' })

export type OffboardPreview = typeof OffboardPreviewSchema.infer

export const OffboardRequestSchema = type({
  reassign_to: type('string').describe("Target for reassignment: 'u/{username}' or 'f/{folder}'"),
  'new_on_behalf_of_user?': type('string').describe(
    'Required when reassign_to is a folder. The username whose identity will be used as permissioned_as for schedules and triggers.',
  ),
  'delete_user?': type('boolean').describe('Whether to also remove the user from the workspace'),
}).configure({ ref: 'OffboardRequest' })

export type OffboardRequest = typeof OffboardRequestSchema.infer

export const OffboardPathConflictSchema = type({
  workspace_id: 'string',
  kind: type('string').describe(
    'Item kind, as its table name (script, flow, app, resource, variable, schedule, eval_dataset, http_trigger, ...)',
  ),
  source_path: type('string').describe("The offboarded user's item, under u/{username}/"),
  target_path: type('string').describe('The existing item at the reassignment target'),
}).configure({ ref: 'OffboardPathConflict' })

export type OffboardPathConflict = typeof OffboardPathConflictSchema.infer

export const OffboardSummarySchema = type({
  scripts_reassigned: 'number.integer',
  flows_reassigned: 'number.integer',
  apps_reassigned: 'number.integer',
  resources_reassigned: 'number.integer',
  variables_reassigned: 'number.integer',
  schedules_reassigned: 'number.integer',
  triggers_reassigned: 'number.integer',
  drafts_deleted: 'number.integer',
}).configure({ ref: 'OffboardSummary' })

export type OffboardSummary = typeof OffboardSummarySchema.infer

export const OffboardResponseSchema = type({
  'conflicts?': type('string[]').describe(
    'List of path conflicts that block the offboarding. Empty on success.',
  ),
  'conflict_items?': type(OffboardPathConflictSchema)
    .array()
    .describe('The same conflicts as `conflicts`, structured. Empty on success.'),
  'summary?': OffboardSummarySchema,
}).configure({ ref: 'OffboardResponse' })

export type OffboardResponse = typeof OffboardResponseSchema.infer

export const WorkspaceOffboardPreviewSchema = type({
  workspace_id: 'string',
  username: 'string',
  preview: OffboardPreviewSchema,
}).configure({ ref: 'WorkspaceOffboardPreview' })

export type WorkspaceOffboardPreview = typeof WorkspaceOffboardPreviewSchema.infer

export const GlobalOffboardPreviewSchema = type({
  workspaces: type(WorkspaceOffboardPreviewSchema).array(),
}).configure({ ref: 'GlobalOffboardPreview' })

export type GlobalOffboardPreview = typeof GlobalOffboardPreviewSchema.infer

export const WorkspaceReassignmentSchema = type({
  reassign_to: type('string').describe("Target: 'u/{username}' or 'f/{folder}'"),
  'new_on_behalf_of_user?': type('string').describe(
    'Required when reassign_to is a folder. Username to use as permissioned_as.',
  ),
}).configure({ ref: 'WorkspaceReassignment' })

export type WorkspaceReassignment = typeof WorkspaceReassignmentSchema.infer

export const GlobalOffboardRequestSchema = type({
  'reassignments?': type({ '[string]': WorkspaceReassignmentSchema }).describe(
    'Map of workspace_id to reassignment config',
  ),
  'delete_user?': type('boolean').describe('Whether to also remove the user from the instance'),
}).configure({ ref: 'GlobalOffboardRequest' })

export type GlobalOffboardRequest = typeof GlobalOffboardRequestSchema.infer

export const TokenRiskSchema = type(
  "'superadmin' | 'admin' | 'all_workspaces' | 'never_expires' | 'unused'",
)
  .describe(
    'superadmin / admin: minted with those rights (and the owner still an admin where the token reaches), not narrowed by scopes or read-only mode. all_workspaces: not bound to a workspace. never_expires: no expiration. unused: not used in over 90 days.\n',
  )
  .configure({ ref: 'TokenRisk' })

export type TokenRisk = typeof TokenRiskSchema.infer

export const TruncatedTokenSchema = type({
  'label?': 'string',
  'expiration?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  token_prefix: 'string',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  last_used_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'scopes?': 'string[]',
  'email?': 'string',
  'workspace_id?': 'string',
  read_only: 'boolean',
  'allowed_ips?': type('string[]').describe(
    'IPs or CIDRs the token may be used from; absent when it may be used from anywhere.',
  ),
  'admin?': type('boolean').describe(
    'The token carries workspace admin rights: it was minted with them and its owner is an\nadmin of the workspace it is bound to (any workspace when unbound). Set by /users/tokens/list.\n',
  ),
  'super_admin?': type('boolean').describe(
    'The token carries superadmin rights: it was minted with them (a session always is) and\nits owner is a superadmin. Set by /users/tokens/list.\n',
  ),
  risks: type(TokenRiskSchema)
    .array()
    .describe(
      'what a token review flags on this token; empty for a token the server manages on its own',
    ),
}).configure({ ref: 'TruncatedToken' })

export type TruncatedToken = typeof TruncatedTokenSchema.infer

export const TokenRiskCountsSchema = type({
  superadmin: 'number.integer',
  admin: 'number.integer',
  all_workspaces: 'number.integer',
  never_expires: 'number.integer',
  unused: 'number.integer',
}).configure({ ref: 'TokenRiskCounts' })

export type TokenRiskCounts = typeof TokenRiskCountsSchema.infer

export const TokenForReviewSchema = type({
  'email?': 'string',
  'label?': 'string',
  'expiration?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  token_prefix: 'string',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  last_used_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'scopes?': 'string[]',
  'workspace_id?': 'string',
  read_only: 'boolean',
  risks: type(TokenRiskSchema).array(),
}).configure({ ref: 'TokenForReview' })

export type TokenForReview = typeof TokenForReviewSchema.infer

export const ExternalJwtTokenSchema = type({
  jwt_hash: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  email: 'string',
  username: 'string',
  is_admin: 'boolean',
  is_operator: 'boolean',
  'workspace_id?': 'string',
  'label?': 'string',
  'scopes?': 'string[]',
  last_used_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'ExternalJwtToken' })

export type ExternalJwtToken = typeof ExternalJwtTokenSchema.infer

export const GuestUsageSchema = type({
  available: 'boolean',
  guest_count: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  window_days: 'number.integer',
  free_allowance: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  metered: 'boolean',
  billable_guests: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  guest_seats: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})
  .describe(
    'Guests are free up to `free_allowance` distinct emails over the trailing `window_days`. Past that an Enterprise plan meters them (`metered`, four guests to one seat: `billable_guests`, `guest_seats`); every other plan and build admits no new email until the count drops. `available` is whether this deployment can have guests at all: false on the shared cloud, where guest access requires a self-hosted or dedicated deployment, and every other field is then moot.',
  )
  .configure({ ref: 'GuestUsage' })

export type GuestUsage = typeof GuestUsageSchema.infer

export const GuestActivitySchema = type({
  email: 'string',
  workspaces: 'string[]',
  first_seen: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  last_seen: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
}).configure({ ref: 'GuestActivity' })

export type GuestActivity = typeof GuestActivitySchema.infer

export const GuestListSchema = type({
  usage: GuestUsageSchema,
  guests: type(GuestActivitySchema).array(),
}).configure({ ref: 'GuestList' })

export type GuestList = typeof GuestListSchema.infer

export const NewTokenSchema = type({
  'label?': 'string',
  'expiration?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'scopes?': 'string[]',
  'workspace_id?': type('string').describe(
    'Bind the token to this workspace: it is then refused on every other workspace and\non instance-level endpoints. Omit for a token that reaches every workspace.\n',
  ),
  'read_only?': type('boolean').describe(
    'If true, the token is restricted to read-only HTTP methods\n(GET/HEAD/OPTIONS). Mutating endpoints and job-run actions are\nrejected with 403, regardless of the scopes attached.\n',
  ),
  'super_admin?': type('boolean').describe(
    "Carry the owner's superadmin rights: admin in every workspace, including ones\nthey are not a member of, and the superadmin endpoints. Defaults to false, and\nis ignored when the owner or the calling token does not hold them.\n",
  ),
  'admin?': type('boolean').describe(
    "Carry the owner's workspace admin rights in the workspaces the token reaches.\nDefaults to false: the token then acts as a regular member. Ignored when the\ncalling token does not hold them.\n",
  ),
  'allowed_ips?': type('string[]').describe(
    'IPs or CIDRs (IPv4 or IPv6) the token may be used from; omit to allow any.\nA request from elsewhere is refused as unauthenticated. A token that is itself\nrestricted can only create tokens within its own networks, and creates one\nrestricted to them when this is omitted.\n',
  ),
}).configure({ ref: 'NewToken' })

export type NewToken = typeof NewTokenSchema.infer

export const NewTokenImpersonateSchema = type({
  'label?': 'string',
  'expiration?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  impersonate_email: 'string',
  'workspace_id?': type('string').describe(
    'Bind the token to this workspace; omit for a token that reaches every workspace.',
  ),
  'super_admin?': type('boolean').describe(
    "Carry the impersonated account's superadmin rights. Defaults to false.",
  ),
  'admin?': type('boolean').describe(
    "Carry the impersonated account's workspace admin rights. Defaults to false.",
  ),
  'allowed_ips?': type('string[]').describe(
    'IPs or CIDRs the token may be used from; omit to allow any.',
  ),
}).configure({ ref: 'NewTokenImpersonate' })

export type NewTokenImpersonate = typeof NewTokenImpersonateSchema.infer

export const ListableVariableSchema = type({
  workspace_id: 'string',
  path: 'string',
  'value?': 'string',
  is_secret: 'boolean',
  'description?': 'string',
  'account?': 'number.integer',
  'is_oauth?': 'boolean',
  extra_perms: type({ '[string]': 'boolean' }),
  'is_expired?': 'boolean',
  'refresh_error?': 'string',
  'is_linked?': 'boolean',
  'is_refreshed?': 'boolean',
  'expires_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'value_valid_until?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'labels?': 'string[]',
  'inherited_labels?': type('string[]').describe(
    'Labels inherited from the parent folder, computed at read time. Read-only — edit them on the folder.\n',
  ),
  'ws_specific?': 'boolean',
  'edited_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'edited_by?': 'string',
  'draft_only?': type('boolean').describe(
    'True when this row is a per-user draft with no deployed\nvariable at the same path. Frontend renders a "Draft" badge.\n',
  ),
  'is_draft?': type('boolean').describe(
    'True when the authed user has a per-user draft at this path\n(over a deployed row or a synthesized draft-only row).\nFrontend appends a `*` to the displayed name.\n',
  ),
}).configure({ ref: 'ListableVariable' })

export type ListableVariable = typeof ListableVariableSchema.infer

export const ContextualVariableSchema = type({
  name: 'string',
  value: 'string',
  description: 'string',
  is_custom: 'boolean',
}).configure({ ref: 'ContextualVariable' })

export type ContextualVariable = typeof ContextualVariableSchema.infer

export const CreateVariableSchema = type({
  path: type('string').describe('The path to the variable'),
  value: type('string').describe(
    "The value of the variable. For a secret, `$external:vault://<path>#<key>` stores a reference to an existing secret in the instance's external HashiCorp Vault (path as `vault kv get` takes it) instead of a value; without `#<key>` it reads the whole secret as a JSON object of its fields. It is resolved on each read, only under the path prefixes a superadmin allowed for the workspace, and is returned as-is when the secret is not decrypted.\n",
  ),
  is_secret: type('boolean').describe('Whether the variable is a secret'),
  description: type('string').describe('The description of the variable'),
  'account?': type('number.integer').describe(
    'Ignored. A variable is linked to an OAuth account only when `createAccount` creates both.',
  ),
  'is_oauth?': type('boolean').describe('Whether the variable is an OAuth variable'),
  'expires_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    "When to garbage-collect the variable. Used for ephemeral secrets; the variable is deleted once this is reached. Not the value's expiry — see value_valid_until.\n",
  ),
  'value_valid_until?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    "When the value stored in this variable stops working. Triggers the workspace's variable expiration handler ahead of it, by the handler's `notify_before_secs` (1 day by default); never causes the variable to be deleted.\n",
  ),
  'labels?': 'string[]',
  'ws_specific?': 'boolean',
}).configure({ ref: 'CreateVariable' })

export type CreateVariable = typeof CreateVariableSchema.infer

export const EditVariableSchema = type({
  'path?': type('string').describe('The path to the variable'),
  'value?': type('string').describe(
    'The new value of the variable. Accepts an `$external:vault://<path>[#<key>]` reference for a secret, as in CreateVariable.',
  ),
  'is_secret?': type('boolean').describe('Whether the variable is a secret'),
  'description?': type('string').describe('The new description of the variable'),
  'value_valid_until?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      "When the value stored in this variable stops working. Omit to leave it unchanged; send null to clear it. Changing it re-arms the workspace's variable expiration handler.\n",
    ),
  'unlink_account?': type('boolean').describe(
    'Detach the OAuth account the variable refreshes through, deleting it when no other variable uses it.',
  ),
  'labels?': 'string[]',
  'ws_specific?': 'boolean',
}).configure({ ref: 'EditVariable' })

export type EditVariable = typeof EditVariableSchema.infer

export const ClientIpTrustViewSchema = type({
  networks: 'string[]',
  hosts: type(type({ name: 'string', addresses: 'string[]' })).array(),
  cloudflare: 'boolean',
}).configure({ ref: 'ClientIpTrustView' })

export type ClientIpTrustView = typeof ClientIpTrustViewSchema.infer

export const ClientIpDiagnosticsSchema = type({
  'peer?': 'string | null',
  'forwarding_header?': 'string | null',
  'client_ip?': type('string | null').describe(
    'as audit entries and the login rate limit record it',
  ),
  'enforced_client_ip?': type('string | null').describe('as token IP allowlists see it'),
  trusted_proxies_set: 'boolean',
  private_ranges_trusted: type('boolean').describe(
    'a whole private range is trusted, so any host on the private network can name its own client address',
  ),
  'client_ip_header?': 'string | null',
  enforced: ClientIpTrustViewSchema,
  'attributed?': type(ClientIpTrustViewSchema)
    .or('null')
    .describe('absent when it is the enforced view, which it differs from only by Cloudflare'),
  configuration: type({
    trusted_proxies: type({ 'value?': 'string | null', from_env: 'boolean' }),
    trust_cloudflare: type({ value: 'boolean', from_env: 'boolean' }),
    client_ip_header: type({ 'value?': 'string | null', from_env: 'boolean' }),
  }).describe(
    'what the trust is built from; a value whose environment variable is set cannot be changed from the settings',
  ),
  forwarders: type(
    type({
      peer: 'string',
      attributed_only: type('boolean').describe(
        'a Cloudflare edge, believed by audit entries and the login rate limit, never by token IP allowlists',
      ),
      last_seen: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      requests: 'number.integer',
    }),
  ).array(),
}).configure({ ref: 'ClientIpDiagnostics' })

export type ClientIpDiagnostics = typeof ClientIpDiagnosticsSchema.infer

export const AuditLogSchema = type({
  workspace_id: 'string',
  id: 'number.integer',
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  username: 'string',
  operation: type.enumerated(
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
  ),
  action_kind: "'Created' | 'Updated' | 'Delete' | 'Execute'",
  'resource?': 'string',
  'parameters?': type({}),
  'span?': 'string',
  'client_ip?': type('string').describe(
    'Address of the client that made the request. Forwarding headers are believed only from the proxies listed in the TRUSTED_PROXIES environment variable, or, when it is unset, from loopback and the private ranges, where a reverse proxy usually sits. Any host that reaches the server directly from a private address can then name any address here; peer_ip and forwarded_for tell such an entry apart. Absent on entries no request stands behind.',
  ),
  'user_agent?': type('string').describe('User-Agent header of the request.'),
  'peer_ip?': type('string').describe(
    'Address the connection itself came from, when it is not client_ip (the proxy that forwarded the request).',
  ),
  'forwarded_for?': type('string').describe(
    'The forwarding header as the request carried it (CLIENT_IP_HEADER when set, else X-Forwarded-For), whether or not its sender was trusted.',
  ),
}).configure({ ref: 'AuditLog' })

export type AuditLog = typeof AuditLogSchema.infer

export const TrashItemSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  workspace_id: 'string',
  item_kind: type('string').describe(
    'script, flow, app, schedule, variable, resource, or a trigger kind such as http_trigger',
  ),
  item_path: 'string',
  deleted_by: 'string',
  deleted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  expires_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('when the item is permanently deleted unless restored first'),
}).configure({ ref: 'TrashItem' })

export type TrashItem = typeof TrashItemSchema.infer

export const TrashItemWithDataSchema = type(TrashItemSchema)
  .and(
    type({
      item_data: type('unknown').describe(
        "the deleted rows as they were stored; the shape depends on the kind, and a secret variable's value stays encrypted\n",
      ),
    }),
  )
  .configure({ ref: 'TrashItemWithData' })

export type TrashItemWithData = typeof TrashItemWithDataSchema.infer

export const MainArgSignatureSchema = type({
  type: "'Valid' | 'Invalid'",
  error: 'string',
  star_args: 'boolean',
  'star_kwargs?': 'boolean',
  args: type(
    type({
      name: 'string',
      typ: type(
        type(
          type(
            type(
              "'float' | 'int' | 'bool' | 'email' | 'unknown' | 'bytes' | 'dict' | 'datetime' | 'sql'",
            ).or(type({ resource: 'string | null' })),
          ).or(type({ str: 'string[] | null' })),
        ).or(
          type({
            object: type({
              'name?': 'string',
              'props?': type(
                type({
                  key: 'string',
                  typ: type(
                    "'float' | 'int' | 'bool' | 'email' | 'unknown' | 'bytes' | 'dict' | 'datetime' | 'sql'",
                  ).or(type({ str: 'unknown' })),
                }),
              ).array(),
            }),
          }),
        ),
      ).or(
        type({
          list: type(
            type(
              "'float' | 'int' | 'bool' | 'email' | 'unknown' | 'bytes' | 'dict' | 'datetime' | 'sql'",
            ).or(type({ str: 'unknown' })),
          ).or('null'),
        }),
      ),
      'has_default?': 'boolean',
      'default?': 'unknown',
    }),
  ).array(),
  auto_kind: 'string | null',
  has_preprocessor: 'boolean | null',
  start_kwargs: 'unknown',
}).configure({ ref: 'MainArgSignature' })

export type MainArgSignature = typeof MainArgSignatureSchema.infer

export const RecentRunStatusSchema = type(
  "'success' | 'failure' | 'resolved' | 'canceled' | 'running' | 'suspended'",
)
  .describe(
    'a failure someone or something marked as handled is `resolved`, not `failure`; a run waiting for an approval is `suspended`, not `running`\n',
  )
  .configure({ ref: 'RecentRunStatus' })

export type RecentRunStatus = typeof RecentRunStatusSchema.infer

export const RecentRunHiddenItemSchema = type({
  kind: "'script' | 'flow' | 'agent'",
  path: 'string',
  'summary?': 'string',
}).configure({ ref: 'RecentRunHiddenItem' })

export type RecentRunHiddenItem = typeof RecentRunHiddenItemSchema.infer

export const RecentRunItemRefsSchema = type({
  items: type(type({ kind: "'script' | 'flow' | 'agent'", path: 'string' })).array(),
}).configure({ ref: 'RecentRunItemRefs' })

export type RecentRunItemRefs = typeof RecentRunItemRefsSchema.infer

export const PreviewSchema = type({
  'content?': type('string').describe('The code to run'),
  'path?': type('string').describe('The path to the script'),
  'script_hash?': type('string').describe('The hash of the script'),
  args: ScriptArgsSchema,
  'language?': ScriptLangSchema,
  'tag?': 'string',
  'kind?': "'code' | 'identity' | 'http'",
  'dedicated_worker?': 'boolean',
  'lock?': 'string',
  'flow_path?': 'string',
  'modules?': type(type({ '[string]': ScriptModuleSchema }))
    .or('null')
    .describe('Additional script modules keyed by relative file path'),
  'temp_script_refs?': type(type({ '[string]': 'string' }))
    .or('null')
    .describe(
      'Map of relative-import script path -> temp storage hash so the preview job resolves those imports from not-yet-deployed local content instead of the deployed script',
    ),
  'on_behalf_of?': type('string | null').describe(
    'Run the preview as this identity (an email, `u/<username>` or `g/<group>`) instead of the caller. Naming anyone other than yourself requires being an admin or a member of wm_deployers.',
  ),
  'viewer_data_access?': type('boolean | null').describe(
    "Data table and object storage access as the caller rather than as the job's identity, as a full-code app's inline runnable flagged viewer_data_access does for its viewer.",
  ),
}).configure({ ref: 'Preview' })

export type Preview = typeof PreviewSchema.infer

export const PreviewInlineSchema = type({
  content: type('string').describe('The code to run'),
  args: ScriptArgsSchema,
  language: ScriptLangSchema,
}).configure({ ref: 'PreviewInline' })

export type PreviewInline = typeof PreviewInlineSchema.infer

export const InlineScriptArgsSchema = type({ 'args?': ScriptArgsSchema }).configure({
  ref: 'InlineScriptArgs',
})

export type InlineScriptArgs = typeof InlineScriptArgsSchema.infer

export const WorkflowTaskSchema = type({ args: ScriptArgsSchema }).configure({
  ref: 'WorkflowTask',
})

export type WorkflowTask = typeof WorkflowTaskSchema.infer

export const WorkflowStatusRecordSchema = type({ '[string]': WorkflowStatusSchema }).configure({
  ref: 'WorkflowStatusRecord',
})

export type WorkflowStatusRecord = typeof WorkflowStatusRecordSchema.infer

export const CreateResourceSchema = type({
  path: type('string').describe('The path to the resource'),
  value: 'unknown',
  'description?': type('string').describe('The description of the resource'),
  resource_type: type('string').describe('The resource_type associated with the resource'),
  'labels?': 'string[]',
  'ws_specific?': 'boolean',
  'preserve_on_behalf_of?': type('boolean').describe(
    "ai_agent only. Keep the identity `value.on_behalf_of` names (`u/<username>`, `g/<group>`) rather than the caller's own. Honoured for admins and members of wm_deployers; otherwise every write of an agent sets it to the caller.",
  ),
}).configure({ ref: 'CreateResource' })

export type CreateResource = typeof CreateResourceSchema.infer

export const EditResourceSchema = type({
  'path?': type('string').describe('The path to the resource'),
  'description?': type('string').describe('The new description of the resource'),
  'value?': 'unknown',
  'resource_type?': type('string').describe(
    'The new resource_type to be associated with the resource',
  ),
  'labels?': 'string[]',
  'ws_specific?': 'boolean',
  'preserve_on_behalf_of?': type('boolean').describe(
    "ai_agent only. Keep the identity `value.on_behalf_of` names (`u/<username>`, `g/<group>`) rather than the caller's own. Honoured for admins and members of wm_deployers; otherwise every write of an agent sets it to the caller.",
  ),
}).configure({ ref: 'EditResource' })

export type EditResource = typeof EditResourceSchema.infer

export const ResourceSchema = type({
  'workspace_id?': 'string',
  path: 'string',
  'description?': 'string',
  resource_type: 'string',
  'value?': 'unknown',
  is_oauth: 'boolean',
  'extra_perms?': type({ '[string]': 'boolean' }),
  'created_by?': 'string',
  'edited_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'labels?': 'string[]',
  'inherited_labels?': type('string[]').describe(
    'Labels inherited from the parent folder, computed at read time. Read-only — edit them on the folder.\n',
  ),
  'ws_specific?': 'boolean',
}).configure({ ref: 'Resource' })

export type Resource = typeof ResourceSchema.infer

export const ResourceVersionSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'How this version is addressed. Unique across every resource, so it says nothing about how many times this one has been saved.',
    ),
  version: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Which version of this resource it is, counted from its first. What a version is called.',
    ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_by?': 'string',
}).configure({ ref: 'ResourceVersion' })

export type ResourceVersion = typeof ResourceVersionSchema.infer

export const ListableResourceSchema = type({
  'workspace_id?': 'string',
  path: 'string',
  'description?': 'string',
  resource_type: 'string',
  'value?': 'unknown',
  is_oauth: 'boolean',
  'extra_perms?': type({ '[string]': 'boolean' }),
  'is_expired?': 'boolean',
  'refresh_error?': 'string',
  is_linked: 'boolean',
  is_refreshed: 'boolean',
  'account?': 'number',
  'scopes?': type('string[]').describe('OAuth scopes the linked account was connected with'),
  'client?': type('string').describe('OAuth client the linked account refreshes through'),
  'is_workspace_integration?': type('boolean').describe(
    "The linked account was connected through the workspace's own OAuth app",
  ),
  'created_by?': 'string',
  'edited_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'labels?': 'string[]',
  'inherited_labels?': type('string[]').describe(
    'Labels inherited from the parent folder, computed at read time. Read-only — edit them on the folder.\n',
  ),
  'ws_specific?': 'boolean',
  'draft_only?': type('boolean').describe(
    'True when this row is a per-user draft with no deployed\nresource at the same path. Frontend renders a "Draft" badge.\n',
  ),
  'is_draft?': type('boolean').describe(
    'True when the authed user has a per-user draft at this path\n(over a deployed row or a synthesized draft-only row).\nFrontend appends a `*` to the displayed name.\n',
  ),
  'agent_memory?': type('unknown').describe(
    'For an `ai_agent` resource only, its `memory` setting: the one part\nof the value a listing returns, since it decides whether the agent\nkeeps a conversation.\n',
  ),
  'draft_path?': type('string').describe(
    'On a draft-only row, the path its editor has staged when it\ndiffers from the storage path (e.g. a never-deployed item parked at\n`u/{user}/draft_{uuid}`).\n',
  ),
  'grant_type?': type('string').describe(
    'The grant of the linked OAuth account: `client_credentials`\nconnects as the app, `authorization_code` as the user who\nconnected it.\n',
  ),
}).configure({ ref: 'ListableResource' })

export type ListableResource = typeof ListableResourceSchema.infer

export const ResourceTypeSchema = type({
  'workspace_id?': 'string',
  name: 'string',
  'schema?': 'unknown',
  'description?': 'string',
  'created_by?': 'string',
  'edited_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'format_extension?': 'string',
  'is_fileset?': 'boolean',
  'display_name?': type('string').describe(
    'The name the product goes by, e.g. "Google Sheets" for gsheets. Absent where nobody named the type.',
  ),
}).configure({ ref: 'ResourceType' })

export type ResourceType = typeof ResourceTypeSchema.infer

export const EditResourceTypeSchema = type({
  'schema?': 'unknown',
  'description?': 'string',
  'is_fileset?': 'boolean',
  'format_extension?': type('string | null').describe(
    'File extension for a type whose value is one file rather than a set of fields. Omit to leave it unchanged; send null to clear it.',
  ),
  'display_name?': type('string | null').describe(
    'The name the product goes by. Omit to leave it unchanged; send null to clear it.',
  ),
}).configure({ ref: 'EditResourceType' })

export type EditResourceType = typeof EditResourceTypeSchema.infer

export const TriggerHistoryEntrySchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  trigger_kind: type('string').describe("'schedule' or a trigger type (http, kafka, ...)"),
  path: 'string',
  operation: "'create' | 'update' | 'delete' | 'enable' | 'disable' | 'suspend'",
  source: type("'ui' | 'cli' | 'api' | 'worker'").describe(
    'The kind of client the change came from. `worker` means the server disabled the trigger on its own after a failure.',
  ),
  'username?': type('string | null').describe('Unset when the server acted on its own.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'changes?': type('unknown | null').describe(
    '{field: {old, new}} for the fields that actually changed. Unset for a delete.',
  ),
}).configure({ ref: 'TriggerHistoryEntry' })

export type TriggerHistoryEntry = typeof TriggerHistoryEntrySchema.infer

export const ScheduleSchema = type({
  path: type('string').describe(
    'The unique Windmill path for this schedule. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`.',
  ),
  edited_by: type('string').describe('Username of the last person who edited this schedule'),
  edited_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of the last edit'),
  schedule: type('string').describe(
    "Cron expression with 6 fields (seconds, minutes, hours, day of month, month, day of week). Example '0 0 12 * * *' for daily at noon",
  ),
  timezone: type('string').describe(
    "IANA timezone for the schedule (e.g., 'UTC', 'Europe/Paris', 'America/New_York')",
  ),
  enabled: type('boolean').describe(
    'Whether the schedule is currently active and will trigger jobs',
  ),
  script_path: type('string').describe('Path to the script or flow to execute when triggered'),
  is_flow: type('boolean').describe(
    'True if script_path points to a flow, false if it points to a script',
  ),
  'args?': type(ScriptArgsSchema).or('null'),
  extra_perms: type({ '[string]': 'boolean' }).describe('Additional permissions for this schedule'),
  email: type('string').describe(
    'Email of the user who owns this schedule, used for permissioned_as',
  ),
  permissioned_as: type('string').describe(
    "The user or group this schedule runs as (e.g., 'u/admin' or 'g/mygroup')",
  ),
  'error?': type('string | null').describe('Last error message if the schedule failed to trigger'),
  'on_failure?': type('string | null').describe(
    'Path to a script or flow to run when the scheduled job fails',
  ),
  'on_failure_times?': type('number | null').describe(
    'Number of consecutive failures before the on_failure handler is triggered (default 1)',
  ),
  'on_failure_exact?': type('boolean | null').describe(
    'If true, trigger on_failure handler only on exactly N failures, not on every failure after N',
  ),
  'on_failure_extra_args?': type(ScriptArgsSchema).or('null'),
  'on_recovery?': type('string | null').describe(
    'Path to a script or flow to run when the schedule recovers after failures',
  ),
  'on_recovery_times?': type('number | null').describe(
    'Number of consecutive successes before the on_recovery handler is triggered (default 1)',
  ),
  'on_recovery_extra_args?': type(ScriptArgsSchema).or('null'),
  'on_success?': type('string | null').describe(
    'Path to a script or flow to run after each successful execution',
  ),
  'on_success_extra_args?': type(ScriptArgsSchema).or('null'),
  'ws_error_handler_muted?': type('boolean').describe(
    "If true, the workspace-level error handler will not be triggered for this schedule's failures",
  ),
  'retry?': type(RetrySchema).or('null'),
  'summary?': type('string | null').describe(
    'Short summary describing the purpose of this schedule',
  ),
  'description?': type('string | null').describe('Detailed description of what this schedule does'),
  'no_flow_overlap?': type('boolean').describe(
    "If true, skip this schedule's execution if the previous run is still in progress (prevents concurrent runs)",
  ),
  'tag?': type('string | null').describe('Worker tag to route jobs to specific worker groups'),
  'paused_until?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'ISO 8601 datetime until which the schedule is paused. Schedule resumes automatically after this time',
    ),
  'cron_version?': type('string | null').describe(
    "Cron parser version. Use 'v2' for extended syntax with additional features",
  ),
  'dynamic_skip?': type('string | null').describe(
    'Path to a script that validates scheduled datetimes. Receives scheduled_for datetime and returns boolean to skip (true) or run (false)',
  ),
  'labels?': 'string[]',
  'draft_only?': type('boolean').describe(
    'True when this row is a per-user draft with no deployed\nschedule at the same path. Frontend renders a "Draft" badge.\n',
  ),
  'is_draft?': type('boolean').describe(
    'True when the authed user has a per-user draft at this path\n(over a deployed row or a synthesized draft-only row).\nFrontend appends a `*` to the displayed name.\n',
  ),
  'inherited_labels?': type('string[]').describe(
    'Labels inherited from the parent folder, computed at read time. Read-only — edit them on the folder.\n',
  ),
}).configure({ ref: 'Schedule' })

export type Schedule = typeof ScheduleSchema.infer

export const ScheduleWJobsSchema = type(ScheduleSchema)
  .and(
    type({
      'jobs?': type(type({ id: 'string', success: 'boolean', duration_ms: 'number' })).array(),
      'late_run_streak?': type('number.integer').describe(
        'runs in a row, up to the latest, that started or finished after the next occurrence was due, so that occurrence was missed',
      ),
      'missed_occurrences?': type('number.integer').describe(
        'occurrences missed by the latest streak of late runs, kept after it ends; a lower bound once a single late run misses 1000',
      ),
      'last_missed_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'latest missed occurrence, kept after the schedule runs on time again; past 1000 misses in one late run, when the miss was detected, at most one period later',
      ),
    }),
  )
  .configure({ ref: 'ScheduleWJobs' })

export type ScheduleWJobs = typeof ScheduleWJobsSchema.infer

export const ErrorHandlerSchema = type(
  "'custom' | 'slack' | 'teams' | 'email' | 'instance_alerts'",
).configure({ ref: 'ErrorHandler' })

export type ErrorHandler = typeof ErrorHandlerSchema.infer

export const NewScheduleSchema = type({
  path: type('string').describe(
    'The unique Windmill path for this schedule. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`.',
  ),
  schedule: type('string').describe(
    "Cron expression with 6 fields (seconds, minutes, hours, day of month, month, day of week). Example '0 0 12 * * *' for daily at noon",
  ),
  timezone: type('string').describe(
    "IANA timezone for the schedule (e.g., 'UTC', 'Europe/Paris', 'America/New_York')",
  ),
  script_path: type('string').describe('Path to the script or flow to execute when triggered'),
  is_flow: type('boolean').describe(
    'True if script_path points to a flow, false if it points to a script',
  ),
  args: type(ScriptArgsSchema).or('null'),
  'enabled?': type('boolean').describe(
    'Whether the schedule is currently active and will trigger jobs',
  ),
  'on_failure?': type('string | null').describe(
    'Path to a script or flow to run when the scheduled job fails',
  ),
  'on_failure_times?': type('number | null').describe(
    'Number of consecutive failures before the on_failure handler is triggered (default 1)',
  ),
  'on_failure_exact?': type('boolean | null').describe(
    'If true, trigger on_failure handler only on exactly N failures, not on every failure after N',
  ),
  'on_failure_extra_args?': type(ScriptArgsSchema).or('null'),
  'on_recovery?': type('string | null').describe(
    'Path to a script or flow to run when the schedule recovers after failures',
  ),
  'on_recovery_times?': type('number | null').describe(
    'Number of consecutive successes before the on_recovery handler is triggered (default 1)',
  ),
  'on_recovery_extra_args?': type(ScriptArgsSchema).or('null'),
  'on_success?': type('string | null').describe(
    'Path to a script or flow to run after each successful execution',
  ),
  'on_success_extra_args?': type(ScriptArgsSchema).or('null'),
  'ws_error_handler_muted?': type('boolean').describe(
    "If true, the workspace-level error handler will not be triggered for this schedule's failures",
  ),
  'retry?': type(RetrySchema).or('null'),
  'no_flow_overlap?': type('boolean').describe(
    "If true, skip this schedule's execution if the previous run is still in progress (prevents concurrent runs)",
  ),
  'summary?': type('string | null').describe(
    'Short summary describing the purpose of this schedule',
  ),
  'description?': type('string | null').describe('Detailed description of what this schedule does'),
  'tag?': type('string | null').describe('Worker tag to route jobs to specific worker groups'),
  'paused_until?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'ISO 8601 datetime until which the schedule is paused. Schedule resumes automatically after this time',
    ),
  'cron_version?': type('string | null').describe(
    "Cron parser version. Use 'v2' for extended syntax with additional features",
  ),
  'dynamic_skip?': type('string | null').describe(
    'Path to a script that validates scheduled datetimes. Receives scheduled_for datetime and returns boolean to skip (true) or run (false)',
  ),
  'permissioned_as?': type('string').describe(
    'The user or group this schedule runs as. Used during deployment to preserve the original schedule owner.',
  ),
  'preserve_permissioned_as?': type('boolean').describe(
    "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
  ),
  'labels?': 'string[]',
}).configure({ ref: 'NewSchedule' })

export type NewSchedule = typeof NewScheduleSchema.infer

export const EditScheduleSchema = type({
  schedule: type('string').describe(
    "Cron expression with 6 fields (seconds, minutes, hours, day of month, month, day of week). Example '0 0 12 * * *' for daily at noon",
  ),
  timezone: type('string').describe(
    "IANA timezone for the schedule (e.g., 'UTC', 'Europe/Paris', 'America/New_York')",
  ),
  args: type(ScriptArgsSchema).or('null'),
  'on_failure?': type('string | null').describe(
    'Path to a script or flow to run when the scheduled job fails',
  ),
  'on_failure_times?': type('number | null').describe(
    'Number of consecutive failures before the on_failure handler is triggered (default 1)',
  ),
  'on_failure_exact?': type('boolean | null').describe(
    'If true, trigger on_failure handler only on exactly N failures, not on every failure after N',
  ),
  'on_failure_extra_args?': type(ScriptArgsSchema).or('null'),
  'on_recovery?': type('string | null').describe(
    'Path to a script or flow to run when the schedule recovers after failures',
  ),
  'on_recovery_times?': type('number | null').describe(
    'Number of consecutive successes before the on_recovery handler is triggered (default 1)',
  ),
  'on_recovery_extra_args?': type(ScriptArgsSchema).or('null'),
  'on_success?': type('string | null').describe(
    'Path to a script or flow to run after each successful execution',
  ),
  'on_success_extra_args?': type(ScriptArgsSchema).or('null'),
  'ws_error_handler_muted?': type('boolean').describe(
    "If true, the workspace-level error handler will not be triggered for this schedule's failures",
  ),
  'retry?': type(RetrySchema).or('null'),
  'no_flow_overlap?': type('boolean').describe(
    "If true, skip this schedule's execution if the previous run is still in progress (prevents concurrent runs)",
  ),
  'summary?': type('string | null').describe(
    'Short summary describing the purpose of this schedule',
  ),
  'description?': type('string | null').describe('Detailed description of what this schedule does'),
  'tag?': type('string | null').describe('Worker tag to route jobs to specific worker groups'),
  'paused_until?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'ISO 8601 datetime until which the schedule is paused. Schedule resumes automatically after this time',
    ),
  'cron_version?': type('string | null').describe(
    "Cron parser version. Use 'v2' for extended syntax with additional features",
  ),
  'dynamic_skip?': type('string | null').describe(
    'Path to a script that validates scheduled datetimes. Receives scheduled_for datetime and returns boolean to skip (true) or run (false)',
  ),
  'permissioned_as?': type('string | null').describe(
    "The user or group this schedule runs as (e.g., 'u/admin' or 'g/mygroup'). Only admins and wm_deployers can set this via preserve_permissioned_as.",
  ),
  'preserve_permissioned_as?': type('boolean | null').describe(
    "If true and user is admin/wm_deployers, preserve the provided permissioned_as instead of using the deploying user's identity",
  ),
  'labels?': 'string[]',
}).configure({ ref: 'EditSchedule' })

export type EditSchedule = typeof EditScheduleSchema.infer

export const TriggerModeSchema = type("'enabled' | 'disabled' | 'suspended'")
  .describe('job trigger mode')
  .configure({ ref: 'TriggerMode' })

export type TriggerMode = typeof TriggerModeSchema.infer

export const TriggerExtraPropertySchema = type({
  path: type('string').describe(
    'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
  ),
  script_path: type('string').describe('Path to the script or flow to execute when triggered'),
  permissioned_as: type('string').describe(
    'The user or group this trigger runs as (permissioned_as)',
  ),
  extra_perms: type({ '[string]': 'boolean' }).describe('Additional permissions for this trigger'),
  workspace_id: type('string').describe('The workspace this trigger belongs to'),
  edited_by: type('string').describe('Username of the last person who edited this trigger'),
  edited_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of the last edit'),
  is_flow: type('boolean').describe(
    'True if script_path points to a flow, false if it points to a script',
  ),
  mode: TriggerModeSchema.describe('Trigger mode (enabled/disabled)'),
  'labels?': 'string[]',
  'draft_only?': type('boolean').describe(
    'True when this row is a per-user draft with no deployed\ntrigger at the same path. Set by list endpoints when\n`include_draft_only=true` synthesizes the row from the\ndraft. Frontend renders a "Draft" badge.\n',
  ),
  'is_draft?': type('boolean').describe(
    'True when the authed user has a per-user draft at this path\n(over a deployed row or a synthesized draft-only row).\nFrontend appends a `*` to the displayed name.\n',
  ),
}).configure({ ref: 'TriggerExtraProperty' })

export type TriggerExtraProperty = typeof TriggerExtraPropertySchema.infer

export const AuthenticationMethodSchema = type(
  "'none' | 'windmill' | 'api_key' | 'basic_http' | 'custom_script' | 'signature'",
).configure({ ref: 'AuthenticationMethod' })

export type AuthenticationMethod = typeof AuthenticationMethodSchema.infer

export const RunnableKindSchema = type("'script' | 'flow'").configure({ ref: 'RunnableKind' })

export type RunnableKind = typeof RunnableKindSchema.infer

export const OpenapiSpecFormatSchema = type("'yaml' | 'json'").configure({
  ref: 'OpenapiSpecFormat',
})

export type OpenapiSpecFormat = typeof OpenapiSpecFormatSchema.infer

export const OpenapiHttpRouteFiltersSchema = type({
  folder_regex: 'string',
  path_regex: 'string',
  route_path_regex: 'string',
}).configure({ ref: 'OpenapiHttpRouteFilters' })

export type OpenapiHttpRouteFilters = typeof OpenapiHttpRouteFiltersSchema.infer

export const WebhookFiltersSchema = type({
  user_or_folder_regex: "'*' | 'u' | 'f'",
  user_or_folder_regex_value: 'string',
  path: 'string',
  runnable_kind: RunnableKindSchema,
}).configure({ ref: 'WebhookFilters' })

export type WebhookFilters = typeof WebhookFiltersSchema.infer

export const OpenapiV3InfoSchema = type({
  title: 'string',
  version: 'string',
  'description?': 'string',
  'terms_of_service?': 'string',
  'contact?': type({ 'name?': 'string', 'url?': 'string', 'email?': 'string' }),
  'license?': type({ name: 'string', 'identifier?': 'string', 'url?': 'string' }),
}).configure({ ref: 'OpenapiV3Info' })

export type OpenapiV3Info = typeof OpenapiV3InfoSchema.infer

export const GenerateOpenapiSpecSchema = type({
  'info?': OpenapiV3InfoSchema,
  'url?': 'string',
  'openapi_spec_format?': OpenapiSpecFormatSchema,
  'http_route_filters?': type(OpenapiHttpRouteFiltersSchema).array(),
  'webhook_filters?': type(WebhookFiltersSchema).array(),
}).configure({ ref: 'GenerateOpenapiSpec' })

export type GenerateOpenapiSpec = typeof GenerateOpenapiSpecSchema.infer

export const HttpMethodSchema = type("'get' | 'post' | 'put' | 'delete' | 'patch'").configure({
  ref: 'HttpMethod',
})

export type HttpMethod = typeof HttpMethodSchema.infer

export const HttpRequestTypeSchema = type("'sync' | 'async' | 'sync_sse'").configure({
  ref: 'HttpRequestType',
})

export type HttpRequestType = typeof HttpRequestTypeSchema.infer

export const HttpTriggerSchema = TriggerExtraPropertySchema

export type HttpTrigger = typeof HttpTriggerSchema.infer

export const NewHttpTriggerSchema = type({
  path: type('string').describe(
    'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
  ),
  script_path: type('string').describe('Path to the script or flow to execute when triggered'),
  route_path: type('string').describe(
    "The URL route path that will trigger this endpoint (e.g., 'api/myendpoint'). Must NOT start with a /.",
  ),
  'workspaced_route?': type('boolean').describe(
    'If true, the route includes the workspace ID in the path',
  ),
  'summary?': type('string | null').describe(
    'Short summary describing the purpose of this trigger',
  ),
  'description?': type('string | null').describe('Detailed description of what this trigger does'),
  'static_asset_config?': type(
    type({
      s3: type('string').describe('S3 bucket path for static assets'),
      'storage?': type('string').describe('Storage path for static assets'),
      'filename?': type('string').describe('Filename for the static asset'),
    }),
  )
    .or('null')
    .describe('Configuration for serving static assets (s3 bucket, storage path, filename)'),
  is_flow: type('boolean').describe(
    'True if script_path points to a flow, false if it points to a script',
  ),
  http_method: HttpMethodSchema.describe(
    'HTTP method (get, post, put, delete, patch) that triggers this endpoint',
  ),
  'authentication_resource_path?': type('string | null').describe(
    'Path to the resource containing authentication configuration (for api_key, basic_http, custom_script, signature methods)',
  ),
  'is_async?': type('boolean').describe('Deprecated, use request_type instead'),
  'request_type?': HttpRequestTypeSchema.describe(
    "How the request is handled - 'sync' waits for result, 'async' returns job ID immediately, 'sync_sse' streams results via Server-Sent Events",
  ),
  authentication_method: AuthenticationMethodSchema.describe(
    "How requests are authenticated - 'none' (public), 'windmill' (Windmill token), 'api_key', 'basic_http', 'custom_script', 'signature'",
  ),
  is_static_website: type('boolean').describe(
    'If true, serves static files from S3/storage instead of running a script',
  ),
  'wrap_body?': type('boolean').describe("If true, wraps the request body in a 'body' parameter"),
  'mode?': TriggerModeSchema,
  'raw_string?': type('boolean').describe(
    'If true, passes the request body as a raw string instead of parsing as JSON',
  ),
  'allowed_origins?': type(
    type(
      type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
      ).array(),
    ).and(type('unknown[] <= 100')),
  )
    .or('null')
    .describe(
      "Origins allowed to call this route cross-origin, matched against the request's Origin header (ignoring case) and echoed back on a match. When set, the list governs both the preflight and the response, overriding any Access-Control-Allow-Origin the runnable returns via wm_headers. Use ['*'] to opt out of any restriction, including the http_route_default_allowed_origins instance setting. An empty list is not a configuration and resolves exactly as null does. When null, the instance setting applies, or Access-Control-Allow-Origin: * if it is unset. Ignored on a static website, which has no authentication of its own and so hands out public files: restricting which browsers may read them protects nothing while breaking cross-origin webfonts and fetches. A single-file static asset is not exempt, since it can carry an authentication_method.",
    ),
  'error_handler_path?': type('string').describe(
    'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
  ),
  'error_handler_args?': ScriptArgsSchema.describe('Arguments to pass to the error handler'),
  'retry?': RetrySchema.describe('Retry configuration for failed executions'),
  'permissioned_as?': type('string').describe(
    'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
  ),
  'preserve_permissioned_as?': type('boolean').describe(
    "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
  ),
  'labels?': 'string[]',
}).configure({ ref: 'NewHttpTrigger' })

export type NewHttpTrigger = typeof NewHttpTriggerSchema.infer

export const EditHttpTriggerSchema = type({
  path: type('string').describe(
    'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
  ),
  script_path: type('string').describe('Path to the script or flow to execute when triggered'),
  'route_path?': type('string').describe(
    "The URL route path that will trigger this endpoint (e.g., 'api/myendpoint'). Must NOT start with a /.",
  ),
  'summary?': type('string | null').describe(
    'Short summary describing the purpose of this trigger',
  ),
  'description?': type('string | null').describe('Detailed description of what this trigger does'),
  'workspaced_route?': type('boolean').describe(
    'If true, the route includes the workspace ID in the path',
  ),
  'static_asset_config?': type(
    type({
      s3: type('string').describe('S3 bucket path for static assets'),
      'storage?': type('string').describe('Storage path for static assets'),
      'filename?': type('string').describe('Filename for the static asset'),
    }),
  )
    .or('null')
    .describe('Configuration for serving static assets (s3 bucket, storage path, filename)'),
  'authentication_resource_path?': type('string | null').describe(
    'Path to the resource containing authentication configuration (for api_key, basic_http, custom_script, signature methods)',
  ),
  is_flow: type('boolean').describe(
    'True if script_path points to a flow, false if it points to a script',
  ),
  http_method: HttpMethodSchema.describe(
    'HTTP method (get, post, put, delete, patch) that triggers this endpoint',
  ),
  'is_async?': type('boolean').describe('Deprecated, use request_type instead'),
  'request_type?': HttpRequestTypeSchema.describe(
    "How the request is handled - 'sync' waits for result, 'async' returns job ID immediately, 'sync_sse' streams results via Server-Sent Events",
  ),
  authentication_method: AuthenticationMethodSchema.describe(
    "How requests are authenticated - 'none' (public), 'windmill' (Windmill token), 'api_key', 'basic_http', 'custom_script', 'signature'",
  ),
  is_static_website: type('boolean').describe(
    'If true, serves static files from S3/storage instead of running a script',
  ),
  'wrap_body?': type('boolean').describe("If true, wraps the request body in a 'body' parameter"),
  'raw_string?': type('boolean').describe(
    'If true, passes the request body as a raw string instead of parsing as JSON',
  ),
  'allowed_origins?': type(
    type(
      type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
      ).array(),
    ).and(type('unknown[] <= 100')),
  )
    .or('null')
    .describe(
      "Origins allowed to call this route cross-origin, matched against the request's Origin header (ignoring case) and echoed back on a match. When set, the list governs both the preflight and the response, overriding any Access-Control-Allow-Origin the runnable returns via wm_headers. Use ['*'] to opt out of any restriction, including the http_route_default_allowed_origins instance setting. An empty list is not a configuration and resolves exactly as null does. When null, the instance setting applies, or Access-Control-Allow-Origin: * if it is unset. Ignored on a static website, which has no authentication of its own and so hands out public files: restricting which browsers may read them protects nothing while breaking cross-origin webfonts and fetches. A single-file static asset is not exempt, since it can carry an authentication_method.",
    ),
  'error_handler_path?': type('string').describe(
    'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
  ),
  'error_handler_args?': ScriptArgsSchema.describe('Arguments to pass to the error handler'),
  'retry?': RetrySchema.describe('Retry configuration for failed executions'),
  'permissioned_as?': type('string').describe(
    'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
  ),
  'preserve_permissioned_as?': type('boolean').describe(
    "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
  ),
  'labels?': 'string[]',
  kind: 'unknown',
}).configure({ ref: 'EditHttpTrigger' })

export type EditHttpTrigger = typeof EditHttpTriggerSchema.infer

export const TriggersCountSchema = type({
  'primary_schedule?': type({ 'schedule?': 'string' }),
  'schedule_count?': 'number',
  'http_routes_count?': 'number',
  'webhook_count?': 'number',
  'email_count?': 'number',
  'default_email_count?': 'number',
  'websocket_count?': 'number',
  'postgres_count?': 'number',
  'kafka_count?': 'number',
  'nats_count?': 'number',
  'mqtt_count?': 'number',
  'amqp_count?': 'number',
  'gcp_count?': 'number',
  'azure_count?': 'number',
  'sqs_count?': 'number',
  'nextcloud_count?': 'number',
  'google_count?': 'number',
  'github_count?': 'number',
}).configure({ ref: 'TriggersCount' })

export type TriggersCount = typeof TriggersCountSchema.infer

export const WebsocketHeartbeatSchema = type({
  interval_secs: type('number.integer >= 1').describe(
    'Interval in seconds between heartbeat messages',
  ),
  message: type('string').describe(
    'Message to send as heartbeat. Use {{state}} as a placeholder for a value extracted from incoming messages (see state_field).',
  ),
  'state_field?': type('string').describe(
    'Optional. Top-level JSON field to extract from incoming messages. The extracted value replaces {{state}} in the heartbeat message.',
  ),
}).configure({ ref: 'WebsocketHeartbeat' })

export type WebsocketHeartbeat = typeof WebsocketHeartbeatSchema.infer

export const TriggerFilterSchema = scope({
  TriggerFilterSchema: [
    [
      [
        [
          [
            { key: 'string', value: 'unknown' },
            '|',
            {
              path: [
                'string',
                '@',
                'Dotted path into nested objects, e.g. `a.b.c`. Does not traverse arrays.',
              ],
              value: 'unknown',
            },
          ],
          '|',
          { any_of: 'TriggerFilterSchema[]' },
        ],
        '|',
        { all_of: 'TriggerFilterSchema[]' },
      ],
      '|',
      { none_of: 'TriggerFilterSchema[]' },
    ],
    '@',
    'Either a leaf filter, matching a field of the message (parsed as JSON) against a value by equality (or superset, when the value is an object or array) — addressed by `key` for a top-level field or `path` for a dotted path into nested objects — or a group nesting sub-filters under a boolean operator (`none_of` matches when none of its sub-filters do).\n',
  ],
})
  .export()
  .TriggerFilterSchema.configure({ ref: 'TriggerFilter' })

export type TriggerFilter = typeof TriggerFilterSchema.infer

export const WebsocketTriggerInitialMessageSchema = type(type({ raw_message: 'string' }))
  .or(
    type({ runnable_result: type({ path: 'string', args: ScriptArgsSchema, is_flow: 'boolean' }) }),
  )
  .configure({ ref: 'WebsocketTriggerInitialMessage' })

export type WebsocketTriggerInitialMessage = typeof WebsocketTriggerInitialMessageSchema.infer

export const WebsocketTriggerSchema = TriggerExtraPropertySchema

export type WebsocketTrigger = typeof WebsocketTriggerSchema.infer

export const NewWebsocketTriggerSchema = type({
  path: type('string').describe(
    'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
  ),
  script_path: type('string').describe(
    'Path to the script or flow to execute when a message is received',
  ),
  is_flow: type('boolean').describe(
    'True if script_path points to a flow, false if it points to a script',
  ),
  url: type('string').describe(
    'The WebSocket URL to connect to (can be a static URL or computed by a runnable)',
  ),
  'mode?': TriggerModeSchema,
  filters: type(TriggerFilterSchema)
    .array()
    .describe(
      'Filters to match incoming messages (only matching messages trigger the script). Each entry is either a leaf `{key, value}` (top-level field) or `{path, value}` (dotted path into nested objects), or a group `{any_of: [...]}` / `{all_of: [...]}` / `{none_of: [...]}` nesting more entries. Entries at the top level are combined with `filter_logic`.',
    ),
  'filter_logic?': type("'and' | 'or'").describe(
    "Logic to apply when evaluating the top-level filters. 'and' requires all of them to match, 'or' requires any of them to match. Nested `any_of`/`all_of`/`none_of` groups carry their own logic.",
  ),
  'run_on_filter_error?': type('boolean').describe(
    'Whether a message the filters cannot read (not UTF-8, or not JSON) still runs the target, as if the trigger had no filters. A preprocessor then finds the reason in `event.filter_error`. When false, such a message is skipped.',
  ),
  'initial_messages?': type(type(WebsocketTriggerInitialMessageSchema).array())
    .or('null')
    .describe(
      'Messages to send immediately after connecting (can be raw strings or computed by runnables)',
    ),
  'url_runnable_args?': type(ScriptArgsSchema)
    .or('null')
    .describe('Arguments to pass to the script/flow that computes the WebSocket URL'),
  can_return_message: type('boolean').describe(
    'If true, the script can return a message to send back through the WebSocket',
  ),
  can_return_error_result: type('boolean').describe(
    'If true, error results are sent back through the WebSocket',
  ),
  'heartbeat?': type(WebsocketHeartbeatSchema)
    .or('null')
    .describe('Optional periodic heartbeat message configuration'),
  'error_handler_path?': type('string').describe(
    'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
  ),
  'error_handler_args?': ScriptArgsSchema.describe('Arguments to pass to the error handler'),
  'retry?': RetrySchema.describe('Retry configuration for failed executions'),
  'permissioned_as?': type('string').describe(
    'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
  ),
  'preserve_permissioned_as?': type('boolean').describe(
    "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
  ),
  'labels?': 'string[]',
}).configure({ ref: 'NewWebsocketTrigger' })

export type NewWebsocketTrigger = typeof NewWebsocketTriggerSchema.infer

export const EditWebsocketTriggerSchema = type({
  url: type('string').describe(
    'The WebSocket URL to connect to (can be a static URL or computed by a runnable)',
  ),
  path: type('string').describe(
    'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
  ),
  script_path: type('string').describe(
    'Path to the script or flow to execute when a message is received',
  ),
  is_flow: type('boolean').describe(
    'True if script_path points to a flow, false if it points to a script',
  ),
  filters: type(TriggerFilterSchema)
    .array()
    .describe(
      'Filters to match incoming messages (only matching messages trigger the script). Each entry is either a leaf `{key, value}` (top-level field) or `{path, value}` (dotted path into nested objects), or a group `{any_of: [...]}` / `{all_of: [...]}` / `{none_of: [...]}` nesting more entries. Entries at the top level are combined with `filter_logic`.',
    ),
  'filter_logic?': type("'and' | 'or'").describe(
    "Logic to apply when evaluating the top-level filters. 'and' requires all of them to match, 'or' requires any of them to match. Nested `any_of`/`all_of`/`none_of` groups carry their own logic.",
  ),
  'run_on_filter_error?': type('boolean').describe(
    'Whether a message the filters cannot read (not UTF-8, or not JSON) still runs the target, as if the trigger had no filters. A preprocessor then finds the reason in `event.filter_error`. When false, such a message is skipped.',
  ),
  'initial_messages?': type(type(WebsocketTriggerInitialMessageSchema).array())
    .or('null')
    .describe(
      'Messages to send immediately after connecting (can be raw strings or computed by runnables)',
    ),
  'url_runnable_args?': type(ScriptArgsSchema)
    .or('null')
    .describe('Arguments to pass to the script/flow that computes the WebSocket URL'),
  can_return_message: type('boolean').describe(
    'If true, the script can return a message to send back through the WebSocket',
  ),
  can_return_error_result: type('boolean').describe(
    'If true, error results are sent back through the WebSocket',
  ),
  'heartbeat?': type(WebsocketHeartbeatSchema)
    .or('null')
    .describe('Optional periodic heartbeat message configuration'),
  'error_handler_path?': type('string').describe(
    'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
  ),
  'error_handler_args?': ScriptArgsSchema.describe('Arguments to pass to the error handler'),
  'retry?': RetrySchema.describe('Retry configuration for failed executions'),
  'permissioned_as?': type('string').describe(
    'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
  ),
  'preserve_permissioned_as?': type('boolean').describe(
    "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
  ),
  'labels?': 'string[]',
}).configure({ ref: 'EditWebsocketTrigger' })

export type EditWebsocketTrigger = typeof EditWebsocketTriggerSchema.infer

export const MqttQoSSchema = type("'qos0' | 'qos1' | 'qos2'").configure({ ref: 'MqttQoS' })

export type MqttQoS = typeof MqttQoSSchema.infer

export const MqttV3ConfigSchema = type({ 'clean_session?': 'boolean' }).configure({
  ref: 'MqttV3Config',
})

export type MqttV3Config = typeof MqttV3ConfigSchema.infer

export const MqttV5ConfigSchema = type({
  'clean_start?': 'boolean',
  'topic_alias_maximum?': 'number',
  'session_expiry_interval?': 'number',
}).configure({ ref: 'MqttV5Config' })

export type MqttV5Config = typeof MqttV5ConfigSchema.infer

export const MqttSubscribeTopicSchema = type({ qos: MqttQoSSchema, topic: 'string' }).configure({
  ref: 'MqttSubscribeTopic',
})

export type MqttSubscribeTopic = typeof MqttSubscribeTopicSchema.infer

export const MqttClientVersionSchema = type("'v3' | 'v5'").configure({ ref: 'MqttClientVersion' })

export type MqttClientVersion = typeof MqttClientVersionSchema.infer

export const MqttTriggerSchema = TriggerExtraPropertySchema

export type MqttTrigger = typeof MqttTriggerSchema.infer

export const NewMqttTriggerSchema = type({
  mqtt_resource_path: type('string').describe(
    'Path to the MQTT resource containing broker connection configuration',
  ),
  subscribe_topics: type(MqttSubscribeTopicSchema)
    .array()
    .describe('Array of MQTT topics to subscribe to, each with topic name and QoS level'),
  'client_id?': type('string | null').describe('MQTT client ID for this connection'),
  'v3_config?': type(MqttV3ConfigSchema)
    .or('null')
    .describe('MQTT v3 specific configuration (clean_session)'),
  'v5_config?': type(MqttV5ConfigSchema)
    .or('null')
    .describe(
      'MQTT v5 specific configuration (clean_start, topic_alias_maximum, session_expiry_interval)',
    ),
  'client_version?': type(MqttClientVersionSchema)
    .or('null')
    .describe("MQTT protocol version ('v3' or 'v5')"),
  path: type('string').describe(
    'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
  ),
  script_path: type('string').describe(
    'Path to the script or flow to execute when a message is received',
  ),
  is_flow: type('boolean').describe(
    'True if script_path points to a flow, false if it points to a script',
  ),
  'mode?': TriggerModeSchema,
  'error_handler_path?': type('string').describe(
    'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
  ),
  'error_handler_args?': ScriptArgsSchema.describe('Arguments to pass to the error handler'),
  'retry?': RetrySchema.describe('Retry configuration for failed executions'),
  'permissioned_as?': type('string').describe(
    'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
  ),
  'preserve_permissioned_as?': type('boolean').describe(
    "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
  ),
  'labels?': 'string[]',
}).configure({ ref: 'NewMqttTrigger' })

export type NewMqttTrigger = typeof NewMqttTriggerSchema.infer

export const EditMqttTriggerSchema = type({
  mqtt_resource_path: type('string').describe(
    'Path to the MQTT resource containing broker connection configuration',
  ),
  subscribe_topics: type(MqttSubscribeTopicSchema)
    .array()
    .describe('Array of MQTT topics to subscribe to, each with topic name and QoS level'),
  'client_id?': type('string | null').describe('MQTT client ID for this connection'),
  'v3_config?': type(MqttV3ConfigSchema)
    .or('null')
    .describe('MQTT v3 specific configuration (clean_session)'),
  'v5_config?': type(MqttV5ConfigSchema)
    .or('null')
    .describe(
      'MQTT v5 specific configuration (clean_start, topic_alias_maximum, session_expiry_interval)',
    ),
  'client_version?': type(MqttClientVersionSchema)
    .or('null')
    .describe("MQTT protocol version ('v3' or 'v5')"),
  path: type('string').describe(
    'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
  ),
  script_path: type('string').describe(
    'Path to the script or flow to execute when a message is received',
  ),
  is_flow: type('boolean').describe(
    'True if script_path points to a flow, false if it points to a script',
  ),
  'mode?': TriggerModeSchema,
  'error_handler_path?': type('string').describe(
    'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
  ),
  'error_handler_args?': ScriptArgsSchema.describe('Arguments to pass to the error handler'),
  'retry?': RetrySchema.describe('Retry configuration for failed executions'),
  'permissioned_as?': type('string').describe(
    'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
  ),
  'preserve_permissioned_as?': type('boolean').describe(
    "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
  ),
  'labels?': 'string[]',
  enabled: 'unknown',
}).configure({ ref: 'EditMqttTrigger' })

export type EditMqttTrigger = typeof EditMqttTriggerSchema.infer

export const AmqpExchangeSchema = type({
  exchange_name: type('string').describe('Name of the exchange to bind the consumed queue to'),
  'routing_keys?': type('string[]').describe('Routing keys used to bind the queue to the exchange'),
}).configure({ ref: 'AmqpExchange' })

export type AmqpExchange = typeof AmqpExchangeSchema.infer

export const AmqpOptionsSchema = type({
  'declare_queue?': type('boolean').describe(
    'Declare the queue (durable) before consuming; when false the queue is declared passively and must already exist',
  ),
  'prefetch_count?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 65535',
  ).describe('Maximum number of unacknowledged messages the broker delivers at once (1-65535)'),
}).configure({ ref: 'AmqpOptions' })

export type AmqpOptions = typeof AmqpOptionsSchema.infer

export const AmqpTriggerSchema = TriggerExtraPropertySchema

export type AmqpTrigger = typeof AmqpTriggerSchema.infer

export const NewAmqpTriggerSchema = type({
  amqp_resource_path: type('string').describe(
    'Path to the AMQP resource containing broker connection configuration',
  ),
  queue_name: type('string').describe('Name of the queue to consume messages from'),
  'exchange?': type(AmqpExchangeSchema)
    .or('null')
    .describe('Optional exchange binding for the consumed queue'),
  'options?': type(AmqpOptionsSchema)
    .or('null')
    .describe('Optional consumer options (queue declaration, prefetch)'),
  path: type('string').describe(
    'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`.',
  ),
  script_path: type('string').describe(
    'Path to the script or flow to execute when a message is received',
  ),
  is_flow: type('boolean').describe(
    'True if script_path points to a flow, false if it points to a script',
  ),
  'mode?': TriggerModeSchema,
  'error_handler_path?': type('string').describe(
    'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
  ),
  'error_handler_args?': ScriptArgsSchema.describe('Arguments to pass to the error handler'),
  'retry?': RetrySchema.describe('Retry configuration for failed executions'),
  'permissioned_as?': type('string').describe(
    'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
  ),
  'preserve_permissioned_as?': type('boolean').describe(
    "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
  ),
  'labels?': 'string[]',
}).configure({ ref: 'NewAmqpTrigger' })

export type NewAmqpTrigger = typeof NewAmqpTriggerSchema.infer

export const EditAmqpTriggerSchema = type({
  amqp_resource_path: type('string').describe(
    'Path to the AMQP resource containing broker connection configuration',
  ),
  queue_name: type('string').describe('Name of the queue to consume messages from'),
  'exchange?': type(AmqpExchangeSchema)
    .or('null')
    .describe('Optional exchange binding for the consumed queue'),
  'options?': type(AmqpOptionsSchema)
    .or('null')
    .describe('Optional consumer options (queue declaration, prefetch)'),
  path: type('string').describe(
    'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`.',
  ),
  script_path: type('string').describe(
    'Path to the script or flow to execute when a message is received',
  ),
  is_flow: type('boolean').describe(
    'True if script_path points to a flow, false if it points to a script',
  ),
  'mode?': TriggerModeSchema,
  'error_handler_path?': type('string').describe(
    'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
  ),
  'error_handler_args?': ScriptArgsSchema.describe('Arguments to pass to the error handler'),
  'retry?': RetrySchema.describe('Retry configuration for failed executions'),
  'permissioned_as?': type('string').describe(
    'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
  ),
  'preserve_permissioned_as?': type('boolean').describe(
    "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
  ),
  'labels?': 'string[]',
}).configure({ ref: 'EditAmqpTrigger' })

export type EditAmqpTrigger = typeof EditAmqpTriggerSchema.infer

export const DeliveryTypeSchema = type("'push' | 'pull'")
  .describe(
    "Delivery mode for messages. 'push' for HTTP push delivery where messages are sent to a webhook endpoint, 'pull' for polling where the trigger actively fetches messages.",
  )
  .configure({ ref: 'DeliveryType' })

export type DeliveryType = typeof DeliveryTypeSchema.infer

export const PushConfigSchema = type({
  'audience?': type('string').describe(
    'The audience claim for OIDC tokens used in push authentication.',
  ),
  authenticate: type('boolean').describe(
    'If true, push messages will include OIDC authentication tokens.',
  ),
  base_endpoint: 'unknown',
})
  .describe('Configuration for push delivery mode.')
  .configure({ ref: 'PushConfig' })

export type PushConfig = typeof PushConfigSchema.infer

export const SubscriptionModeSchema = type("'existing' | 'create_update'")
  .describe(
    "The mode of subscription. 'existing' means using an existing GCP subscription, while 'create_update' involves creating or updating a new subscription.",
  )
  .configure({ ref: 'SubscriptionMode' })

export type SubscriptionMode = typeof SubscriptionModeSchema.infer

export const GcpTriggerSchema = TriggerExtraPropertySchema.describe(
  'A Google Cloud Pub/Sub trigger that executes a script or flow when messages are received.',
).configure({ ref: 'GcpTrigger' })

export type GcpTrigger = typeof GcpTriggerSchema.infer

export const GcpTriggerDataSchema = type({
  'gcp_resource_path?': type('string').describe(
    "Path to the GCP resource containing service account credentials for authentication. Omit to authenticate with the instance's application default credentials, which only workspace admins may select.",
  ),
  'project_id?': type('string').describe(
    'GCP project the client operates in. Defaults to the project of the credentials. Topics and subscriptions given as fully qualified names are reached whatever it is.',
  ),
  subscription_mode: SubscriptionModeSchema,
  topic_id: type('string').describe(
    'Google Cloud Pub/Sub topic ID to subscribe to. Accepts a bare ID or a fully qualified name (projects/<project>/topics/<id>).',
  ),
  'subscription_id?': type('string').describe(
    'Google Cloud Pub/Sub subscription ID. Accepts a bare ID or a fully qualified name (projects/<project>/subscriptions/<id>).',
  ),
  'base_endpoint?': type('string').describe('Base URL for push delivery endpoint.'),
  'delivery_type?': DeliveryTypeSchema,
  'delivery_config?': type(PushConfigSchema).or('null'),
  path: type('string').describe(
    'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
  ),
  script_path: type('string').describe(
    'Path to the script or flow to execute when a message is received.',
  ),
  is_flow: type('boolean').describe(
    'True if script_path points to a flow, false if it points to a script.',
  ),
  'mode?': TriggerModeSchema,
  'auto_acknowledge_msg?': type('boolean').describe(
    'If true, automatically acknowledge messages after processing.',
  ),
  'ack_deadline?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 10 & number.integer <= 600',
  ).describe(
    "Time in seconds within which the message must be acknowledged. If not provided, defaults to the subscription's acknowledgment deadline (600 seconds).",
  ),
  'error_handler_path?': type('string').describe(
    'Path to a script or flow to run when the triggered job fails.',
  ),
  'error_handler_args?': ScriptArgsSchema.describe('Arguments to pass to the error handler.'),
  'retry?': RetrySchema.describe('Retry configuration for failed executions.'),
  'permissioned_as?': type('string').describe(
    'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
  ),
  'preserve_permissioned_as?': type('boolean').describe(
    "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
  ),
  'labels?': 'string[]',
})
  .describe('Data for creating or updating a Google Cloud Pub/Sub trigger.')
  .configure({ ref: 'GcpTriggerData' })

export type GcpTriggerData = typeof GcpTriggerDataSchema.infer

export const GetAllTopicSubscriptionSchema = type({
  topic_id: 'string',
  'project_id?': 'string',
}).configure({ ref: 'GetAllTopicSubscription' })

export type GetAllTopicSubscription = typeof GetAllTopicSubscriptionSchema.infer

export const DeleteGcpSubscriptionSchema = type({
  subscription_id: 'string',
  'project_id?': 'string',
}).configure({ ref: 'DeleteGcpSubscription' })

export type DeleteGcpSubscription = typeof DeleteGcpSubscriptionSchema.infer

export const AzureModeSchema = type("'basic_push' | 'namespace_push' | 'namespace_pull'")
  .describe('Azure Event Grid trigger mode.')
  .configure({ ref: 'AzureMode' })

export type AzureMode = typeof AzureModeSchema.infer

export const AzureArmResourceSchema = type({
  id: 'string',
  name: 'string',
  'location?': 'string',
  type: 'string',
})
  .describe('An ARM resource the service principal can see.')
  .configure({ ref: 'AzureArmResource' })

export type AzureArmResource = typeof AzureArmResourceSchema.infer

export const AzureDeleteSubscriptionSchema = type({
  azure_mode: AzureModeSchema,
  scope_resource_id: 'string',
  'topic_name?': 'string | null',
  subscription_name: 'string',
}).configure({ ref: 'AzureDeleteSubscription' })

export type AzureDeleteSubscription = typeof AzureDeleteSubscriptionSchema.infer

export const AzureTriggerSchema = TriggerExtraPropertySchema.describe(
  'An Azure Event Grid trigger that executes a script or flow when events arrive.',
).configure({ ref: 'AzureTrigger' })

export type AzureTrigger = typeof AzureTriggerSchema.infer

export const AzureTriggerDataSchema = type({
  azure_resource_path: 'string',
  azure_mode: AzureModeSchema,
  scope_resource_id: 'string',
  'topic_name?': 'string | null',
  subscription_name: 'string',
  'base_endpoint?': type('string').describe(
    'Base URL for push delivery endpoints (push modes only).',
  ),
  'event_type_filters?': 'string[]',
  path: type('string').describe(
    'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
  ),
  script_path: 'string',
  is_flow: 'boolean',
  'mode?': TriggerModeSchema,
  'error_handler_path?': 'string',
  'error_handler_args?': ScriptArgsSchema,
  'retry?': RetrySchema,
  'permissioned_as?': 'string',
  'preserve_permissioned_as?': 'boolean',
  'labels?': 'string[]',
})
  .describe('Data for creating or updating an Azure Event Grid trigger.')
  .configure({ ref: 'AzureTriggerData' })

export type AzureTriggerData = typeof AzureTriggerDataSchema.infer

export const TestAzureConnectionSchema = type({ azure_resource_path: 'string' }).configure({
  ref: 'TestAzureConnection',
})

export type TestAzureConnection = typeof TestAzureConnectionSchema.infer

export const AzureListTopicsSchema = type({ scope_resource_id: 'string' }).configure({
  ref: 'AzureListTopics',
})

export type AzureListTopics = typeof AzureListTopicsSchema.infer

export const AzureListSubscriptionsSchema = type({
  scope_resource_id: 'string',
  topic_name: 'string',
}).configure({ ref: 'AzureListSubscriptions' })

export type AzureListSubscriptions = typeof AzureListSubscriptionsSchema.infer

export const AwsAuthResourceTypeSchema = type("'oidc' | 'credentials'").configure({
  ref: 'AwsAuthResourceType',
})

export type AwsAuthResourceType = typeof AwsAuthResourceTypeSchema.infer

export const SqsTriggerSchema = TriggerExtraPropertySchema

export type SqsTrigger = typeof SqsTriggerSchema.infer

export const LoggedWizardStatusSchema = type("'OK' | 'SKIP' | 'FAIL'").configure({
  ref: 'LoggedWizardStatus',
})

export type LoggedWizardStatus = typeof LoggedWizardStatusSchema.infer

export const CustomInstanceDbLogsSchema = type({
  'super_admin?': LoggedWizardStatusSchema,
  'database_credentials?': LoggedWizardStatusSchema,
  'valid_dbname?': LoggedWizardStatusSchema,
  'created_database?': LoggedWizardStatusSchema,
  'db_connect?': LoggedWizardStatusSchema,
  'grant_permissions?': LoggedWizardStatusSchema,
  'replication_user?': LoggedWizardStatusSchema,
  'replication_user_error?': 'string',
  'user_connect?': LoggedWizardStatusSchema,
}).configure({ ref: 'CustomInstanceDbLogs' })

export type CustomInstanceDbLogs = typeof CustomInstanceDbLogsSchema.infer

export const CustomInstanceDbTagSchema = type("'ducklake' | 'datatable'").configure({
  ref: 'CustomInstanceDbTag',
})

export type CustomInstanceDbTag = typeof CustomInstanceDbTagSchema.infer

export const ExternalInstancePgSetupStepSchema = type({
  name: 'string',
  status: "'ok' | 'warning' | 'error'",
  message: 'string',
}).configure({ ref: 'ExternalInstancePgSetupStep' })

export type ExternalInstancePgSetupStep = typeof ExternalInstancePgSetupStepSchema.infer

export const ExternalInstancePgSetupReportSchema = type({
  success: type('boolean').describe('no step failed; warnings leave it true'),
  finished_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  steps: type(ExternalInstancePgSetupStepSchema).array(),
}).configure({ ref: 'ExternalInstancePgSetupReport' })

export type ExternalInstancePgSetupReport = typeof ExternalInstancePgSetupReportSchema.infer

export const ExternalInstancePgStatusSchema = type({
  configured: 'boolean',
  database_count: 'number.integer',
  'last_setup?': ExternalInstancePgSetupReportSchema,
}).configure({ ref: 'ExternalInstancePgStatus' })

export type ExternalInstancePgStatus = typeof ExternalInstancePgStatusSchema.infer

export const DatatableRoleClusterSchema = type("'instance' | 'external_instance'")
  .describe(
    "The Windmill-managed Postgres cluster a data table role is a login on: Windmill's own (behind `instance` data tables) or the external instance cluster (behind `external_instance` ones). Defaults to `instance`.",
  )
  .configure({ ref: 'DatatableRoleCluster' })

export type DatatableRoleCluster = typeof DatatableRoleClusterSchema.infer

export const InstanceDatatableRoleSchema = type({
  id: 'string',
  name: 'string',
  enabled: 'boolean',
  cluster: DatatableRoleClusterSchema,
  'in_use?': type('boolean').describe(
    "Whether any data table, in any workspace, lets someone connect as this role. Only set in a data table's available_roles.",
  ),
}).configure({ ref: 'InstanceDatatableRole' })

export type InstanceDatatableRole = typeof InstanceDatatableRoleSchema.infer

export const DatatableRoleTenantsSchema = type({
  id: 'string',
  'name?': 'string',
  tenants: 'string[]',
}).configure({ ref: 'DatatableRoleTenants' })

export type DatatableRoleTenants = typeof DatatableRoleTenantsSchema.infer

export const DatatablePermissionsSchema = type({
  supported: type('boolean').describe(
    "Whether this data table can be put under roles at all. Only one on a database Windmill manages can: a role is a login on that database's cluster.",
  ),
  'cluster?': DatatableRoleClusterSchema,
  permissioned: 'boolean',
  default_role: type('string').describe(
    'A role id, `admin`, or `$none` when the data table has no default role.',
  ),
  roles: type(DatatableRoleTenantsSchema).array(),
  'governing_workspace_id?': 'string',
  'clone_of?': type({ workspace_id: 'string', datatable: 'string' }).describe(
    'for a clone, the data table whose roles it takes',
  ),
  editable: 'boolean',
  available_roles: type(InstanceDatatableRoleSchema).array(),
  'ungoverned_reachers?': type(type({ workspace_id: 'string', datatable: 'string' })).array(),
}).configure({ ref: 'DatatablePermissions' })

export type DatatablePermissions = typeof DatatablePermissionsSchema.infer

export const AclTargetDatabaseSchema = type({ kind: "'database'" }).configure({
  ref: 'AclTargetDatabase',
})

export type AclTargetDatabase = typeof AclTargetDatabaseSchema.infer

export const AclTargetSchemaSchema = type({ kind: "'schema'", schema: 'string' }).configure({
  ref: 'AclTargetSchema',
})

export type AclTargetSchema = typeof AclTargetSchemaSchema.infer

export const AclTargetTableSchema = type({
  kind: "'table'",
  schema: 'string',
  table: 'string',
}).configure({ ref: 'AclTargetTable' })

export type AclTargetTable = typeof AclTargetTableSchema.infer

export const AclTargetSchema = type(
  type(type(AclTargetDatabaseSchema).and({ kind: "'database'" })).or(
    type(AclTargetSchemaSchema).and({ kind: "'schema'" }),
  ),
)
  .or(type(AclTargetTableSchema).and({ kind: "'table'" }))
  .describe('what access is read or changed on')
  .configure({ ref: 'AclTarget' })

export type AclTarget = typeof AclTargetSchema.infer

export const AclChangeSetOwnerSchema = type({
  type: "'set_owner'",
  role: type('string').describe('a data table role of the instance, or admin'),
})
  .describe(
    "hands the target to role — for a schema, with everything already in it but an extension's members, which stay with the extension",
  )
  .configure({ ref: 'AclChangeSetOwner' })

export type AclChangeSetOwner = typeof AclChangeSetOwnerSchema.infer

export const AclGrantScopeSchema = type(
  "'target' | 'all_tables' | 'all_sequences' | 'all_functions' | 'future_tables' | 'future_sequences' | 'future_functions'",
).configure({ ref: 'AclGrantScope' })

export type AclGrantScope = typeof AclGrantScopeSchema.infer

export const AclChangeGrantSchema = type({
  type: "'grant'",
  role: type('string').describe('a data table role of the instance, or admin'),
  privileges: 'string[]',
  scope: AclGrantScopeSchema,
}).configure({ ref: 'AclChangeGrant' })

export type AclChangeGrant = typeof AclChangeGrantSchema.infer

export const AclObjectSchema = type({
  name: 'string',
  kind: type('string').describe(
    "TABLE, SEQUENCE, FUNCTION, PROCEDURE or TYPE — what the object is. A revoke turns it into the keyword it takes, ROUTINE for both routine kinds; a type's grants are read only.",
  ),
  'args?': type('string').describe(
    'identity arguments of a routine, which is what tells two of the same name apart',
  ),
}).configure({ ref: 'AclObject' })

export type AclObject = typeof AclObjectSchema.infer

export const AclChangeRevokeSchema = type({
  type: "'revoke'",
  role: type('string').describe('a data table role of the instance, other than admin'),
  privileges: 'string[]',
  scope: AclGrantScopeSchema,
  'objects?': type(AclObjectSchema)
    .array()
    .describe(
      'objects inside the target the revoke covers, empty for the target itself. Only with the target scope; a revoke on all objects of a kind is refused, since it cannot say which grants it takes back.',
    ),
}).configure({ ref: 'AclChangeRevoke' })

export type AclChangeRevoke = typeof AclChangeRevokeSchema.infer

export const AclChangeSchema = type(
  type(type(AclChangeSetOwnerSchema).and({ type: "'set_owner'" })).or(
    type(AclChangeGrantSchema).and({ type: "'grant'" }),
  ),
)
  .or(type(AclChangeRevokeSchema).and({ type: "'revoke'" }))
  .describe('one change to plan or apply')
  .configure({ ref: 'AclChange' })

export type AclChange = typeof AclChangeSchema.infer

export const AclChangeRequestSchema = type({
  target: AclTargetSchema,
  change: AclChangeSchema,
  'statements?': type('string[]').describe(
    'The statements the plan showed. Required to apply, which plans again and refuses if the result differs.',
  ),
}).configure({ ref: 'AclChangeRequest' })

export type AclChangeRequest = typeof AclChangeRequestSchema.infer

export const AclPlanSchema = type({ statements: 'string[]', warnings: 'string[]' }).configure({
  ref: 'AclPlan',
})

export type AclPlan = typeof AclPlanSchema.infer

export const AclSourceSchema = type({
  role: 'string',
  privileges: type('string[]').describe(
    "what role gave of the grant's privileges. A revoke is held back only by a source out of reach that gave some of what it takes back.",
  ),
  reachable: type('boolean').describe(
    "whether the data table's connection can take back what role gave. On an object that is the owner, when the connection acts for the owner, and otherwise the connection itself; for a default privilege, a creating role the connection acts for. What a source out of reach gave is not revocable from here; privileges only other sources gave still are.",
  ),
}).configure({ ref: 'AclSource' })

export type AclSource = typeof AclSourceSchema.infer

export const AclGrantSchema = type({
  grantee: 'string',
  privileges: 'string[]',
  'object?': AclObjectSchema,
  'future?': type('string').describe(
    "set for a default privilege, naming the kind of object it covers (TABLES, SEQUENCES, FUNCTIONS, TYPES, or SCHEMAS). On a schema, the defaults set in that schema; on the database, the ones set database-wide, which apply in every schema and which no schema's own defaults take back.",
  ),
  sources: type(AclSourceSchema)
    .array()
    .describe(
      "the roles the grant comes from, each once — who granted it, or for a default privilege the role whose future objects it covers. A revoke of some of the grant's privileges takes them back from every source that gave them.",
    ),
}).configure({ ref: 'AclGrant' })

export type AclGrant = typeof AclGrantSchema.infer

export const DatatableAclInfoSchema = type({
  owner: 'string',
  roles: type('string[]').describe(
    'the roles a change may name; empty unless the caller may change anything',
  ),
  editable: type('boolean').describe('whether the caller may plan and apply changes'),
  clone: type('boolean').describe('whether this is a clone, whose grants stay as they were copied'),
  supports_maintain: type('boolean').describe(
    'whether the server is Postgres 17+, which added the MAINTAIN table privilege',
  ),
  dbname: type('string').describe('the database the target lives in'),
  grants: type(AclGrantSchema).array(),
  children: type('string[]').describe("a database's schemas, or a schema's tables"),
}).configure({ ref: 'DatatableAclInfo' })

export type DatatableAclInfo = typeof DatatableAclInfoSchema.infer

export const CustomInstanceDbSchema = type({
  logs: CustomInstanceDbLogsSchema,
  success: type('boolean').describe('Whether the operation completed successfully'),
  'error?': type('string | null').describe('Error message if the operation failed'),
  'tag?': CustomInstanceDbTagSchema,
  'used_by_workspaces?': type('string[]').describe(
    "Workspaces that reference this database through a ducklake catalog or a datatable database of the kind being listed — 'instance' for the instance databases endpoint, 'external_instance' for the external cluster one. Computed at request time, not persisted, and only returned to superadmins.",
  ),
  'workspace_id?': type('string').describe(
    'The workspace a member created this database for as a fork copy. Only that workspace can import into it or point a fork at it.',
  ),
}).configure({ ref: 'CustomInstanceDb' })

export type CustomInstanceDb = typeof CustomInstanceDbSchema.infer

export const NewSqsTriggerSchema = type({
  queue_url: type('string').describe('The full URL of the AWS SQS queue to poll for messages'),
  aws_auth_resource_type: AwsAuthResourceTypeSchema.describe(
    "Authentication type - 'credentials' for access key/secret, 'oidc' for OpenID Connect",
  ),
  aws_resource_path: type('string').describe(
    'Path to the AWS resource containing credentials or OIDC configuration',
  ),
  'message_attributes?': type('string[] | null').describe(
    'Array of SQS message attribute names to include with each message',
  ),
  path: type('string').describe(
    'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
  ),
  script_path: type('string').describe(
    'Path to the script or flow to execute when a message is received',
  ),
  is_flow: type('boolean').describe(
    'True if script_path points to a flow, false if it points to a script',
  ),
  'mode?': TriggerModeSchema,
  'error_handler_path?': type('string').describe(
    'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
  ),
  'error_handler_args?': ScriptArgsSchema.describe('Arguments to pass to the error handler'),
  'retry?': RetrySchema.describe('Retry configuration for failed executions'),
  'permissioned_as?': type('string').describe(
    'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
  ),
  'preserve_permissioned_as?': type('boolean').describe(
    "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
  ),
  'labels?': 'string[]',
}).configure({ ref: 'NewSqsTrigger' })

export type NewSqsTrigger = typeof NewSqsTriggerSchema.infer

export const EditSqsTriggerSchema = type({
  queue_url: type('string').describe('The full URL of the AWS SQS queue to poll for messages'),
  aws_auth_resource_type: AwsAuthResourceTypeSchema.describe(
    "Authentication type - 'credentials' for access key/secret, 'oidc' for OpenID Connect",
  ),
  aws_resource_path: type('string').describe(
    'Path to the AWS resource containing credentials or OIDC configuration',
  ),
  'message_attributes?': type('string[] | null').describe(
    'Array of SQS message attribute names to include with each message',
  ),
  path: type('string').describe(
    'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
  ),
  script_path: type('string').describe(
    'Path to the script or flow to execute when a message is received',
  ),
  is_flow: type('boolean').describe(
    'True if script_path points to a flow, false if it points to a script',
  ),
  'mode?': TriggerModeSchema,
  'error_handler_path?': type('string').describe(
    'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
  ),
  'error_handler_args?': ScriptArgsSchema.describe('Arguments to pass to the error handler'),
  'retry?': RetrySchema.describe('Retry configuration for failed executions'),
  'permissioned_as?': type('string').describe(
    'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
  ),
  'preserve_permissioned_as?': type('boolean').describe(
    "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
  ),
  'labels?': 'string[]',
  enabled: 'unknown',
}).configure({ ref: 'EditSqsTrigger' })

export type EditSqsTrigger = typeof EditSqsTriggerSchema.infer

export const SlotSchema = type({ 'name?': 'string' }).configure({ ref: 'Slot' })

export type Slot = typeof SlotSchema.infer

export const SlotListSchema = type({ 'slot_name?': 'string', 'active?': 'boolean' }).configure({
  ref: 'SlotList',
})

export type SlotList = typeof SlotListSchema.infer

export const TableToTrackSchema = type(
  type({ table_name: 'string', 'columns_name?': 'string[]', 'where_clause?': 'string' }),
)
  .array()
  .configure({ ref: 'TableToTrack' })

export type TableToTrack = typeof TableToTrackSchema.infer

export const RelationsSchema = type({
  schema_name: 'string',
  table_to_track: TableToTrackSchema,
}).configure({ ref: 'Relations' })

export type Relations = typeof RelationsSchema.infer

export const PublicationDataSchema = type({
  'table_to_track?': type(RelationsSchema).array(),
  transaction_to_track: 'string[]',
}).configure({ ref: 'PublicationData' })

export type PublicationData = typeof PublicationDataSchema.infer

export const LanguageSchema = type("'Typescript'").configure({ ref: 'Language' })

export type Language = typeof LanguageSchema.infer

export const TemplateScriptSchema = type({
  postgres_resource_path: 'string',
  relations: type(RelationsSchema).array(),
  language: LanguageSchema,
}).configure({ ref: 'TemplateScript' })

export type TemplateScript = typeof TemplateScriptSchema.infer

export const PostgresTriggerSchema = TriggerExtraPropertySchema

export type PostgresTrigger = typeof PostgresTriggerSchema.infer

export const NewPostgresTriggerSchema = type({
  'replication_slot_name?': type('string').describe(
    'Name of the PostgreSQL logical replication slot to use',
  ),
  'publication_name?': type('string').describe(
    'Name of the PostgreSQL publication to subscribe to for change data capture',
  ),
  path: type('string').describe(
    'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
  ),
  script_path: type('string').describe(
    'Path to the script or flow to execute when database changes are detected',
  ),
  is_flow: type('boolean').describe(
    'True if script_path points to a flow, false if it points to a script',
  ),
  'mode?': TriggerModeSchema,
  postgres_resource_path: type('string').describe(
    'Path to the PostgreSQL resource containing connection configuration',
  ),
  'publication?': PublicationDataSchema.describe(
    'Configuration for creating/managing the publication (tables, operations)',
  ),
  'error_handler_path?': type('string').describe(
    'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
  ),
  'error_handler_args?': ScriptArgsSchema.describe('Arguments to pass to the error handler'),
  'retry?': RetrySchema.describe('Retry configuration for failed executions'),
  'permissioned_as?': type('string').describe(
    'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
  ),
  'preserve_permissioned_as?': type('boolean').describe(
    "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
  ),
  'labels?': 'string[]',
  enabled: 'unknown',
}).configure({ ref: 'NewPostgresTrigger' })

export type NewPostgresTrigger = typeof NewPostgresTriggerSchema.infer

export const EditPostgresTriggerSchema = type({
  replication_slot_name: type('string').describe(
    'Name of the PostgreSQL logical replication slot to use',
  ),
  publication_name: type('string').describe(
    'Name of the PostgreSQL publication to subscribe to for change data capture',
  ),
  path: type('string').describe(
    'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
  ),
  script_path: type('string').describe(
    'Path to the script or flow to execute when database changes are detected',
  ),
  is_flow: type('boolean').describe(
    'True if script_path points to a flow, false if it points to a script',
  ),
  'mode?': TriggerModeSchema,
  postgres_resource_path: type('string').describe(
    'Path to the PostgreSQL resource containing connection configuration',
  ),
  'publication?': PublicationDataSchema.describe(
    'Configuration for creating/managing the publication (tables, operations)',
  ),
  'error_handler_path?': type('string').describe(
    'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
  ),
  'error_handler_args?': ScriptArgsSchema.describe('Arguments to pass to the error handler'),
  'retry?': RetrySchema.describe('Retry configuration for failed executions'),
  'permissioned_as?': type('string').describe(
    'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
  ),
  'preserve_permissioned_as?': type('boolean').describe(
    "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
  ),
  'labels?': 'string[]',
  enabled: 'unknown',
}).configure({ ref: 'EditPostgresTrigger' })

export type EditPostgresTrigger = typeof EditPostgresTriggerSchema.infer

export const KafkaTriggerSchema = TriggerExtraPropertySchema

export type KafkaTrigger = typeof KafkaTriggerSchema.infer

export const NewKafkaTriggerSchema = type({
  path: type('string').describe(
    'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
  ),
  script_path: type('string').describe(
    'Path to the script or flow to execute when a message is received',
  ),
  is_flow: type('boolean').describe(
    'True if script_path points to a flow, false if it points to a script',
  ),
  kafka_resource_path: type('string').describe(
    'Path to the Kafka resource containing connection configuration',
  ),
  group_id: type('string').describe('Kafka consumer group ID for this trigger'),
  topics: type('string[]').describe('Array of Kafka topic names to subscribe to'),
  filters: type(TriggerFilterSchema)
    .array()
    .describe(
      'Filters to match incoming messages (only matching messages trigger the script). Each entry is either a leaf `{key, value}` (top-level field) or `{path, value}` (dotted path into nested objects), or a group `{any_of: [...]}` / `{all_of: [...]}` / `{none_of: [...]}` nesting more entries. Entries at the top level are combined with `filter_logic`.',
    ),
  'filter_logic?': type("'and' | 'or'").describe(
    "Logic to apply when evaluating the top-level filters. 'and' requires all of them to match, 'or' requires any of them to match. Nested `any_of`/`all_of`/`none_of` groups carry their own logic.",
  ),
  'run_on_filter_error?': type('boolean').describe(
    'Whether a message the filters cannot read (not UTF-8, or not JSON) still runs the target, as if the trigger had no filters. A preprocessor then finds the reason in `event.filter_error`. When false, such a message is skipped.',
  ),
  'auto_offset_reset?': type("'latest' | 'earliest'").describe(
    'Initial offset behavior when consumer group has no committed offset.',
  ),
  'auto_commit?': type('boolean').describe(
    'When true (default), offsets are committed automatically after receiving each message. When false, you must manually commit offsets using the commit_offsets endpoint.',
  ),
  'mode?': TriggerModeSchema,
  'error_handler_path?': type('string').describe(
    'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
  ),
  'error_handler_args?': ScriptArgsSchema.describe('Arguments to pass to the error handler'),
  'retry?': RetrySchema.describe('Retry configuration for failed executions'),
  'permissioned_as?': type('string').describe(
    'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
  ),
  'preserve_permissioned_as?': type('boolean').describe(
    "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
  ),
  'labels?': 'string[]',
}).configure({ ref: 'NewKafkaTrigger' })

export type NewKafkaTrigger = typeof NewKafkaTriggerSchema.infer

export const EditKafkaTriggerSchema = type({
  kafka_resource_path: type('string').describe(
    'Path to the Kafka resource containing connection configuration',
  ),
  group_id: type('string').describe('Kafka consumer group ID for this trigger'),
  topics: type('string[]').describe('Array of Kafka topic names to subscribe to'),
  filters: type(TriggerFilterSchema)
    .array()
    .describe(
      'Filters to match incoming messages (only matching messages trigger the script). Each entry is either a leaf `{key, value}` (top-level field) or `{path, value}` (dotted path into nested objects), or a group `{any_of: [...]}` / `{all_of: [...]}` / `{none_of: [...]}` nesting more entries. Entries at the top level are combined with `filter_logic`.',
    ),
  'filter_logic?': type("'and' | 'or'").describe(
    "Logic to apply when evaluating the top-level filters. 'and' requires all of them to match, 'or' requires any of them to match. Nested `any_of`/`all_of`/`none_of` groups carry their own logic.",
  ),
  'run_on_filter_error?': type('boolean').describe(
    'Whether a message the filters cannot read (not UTF-8, or not JSON) still runs the target, as if the trigger had no filters. A preprocessor then finds the reason in `event.filter_error`. When false, such a message is skipped.',
  ),
  'auto_offset_reset?': type("'latest' | 'earliest'").describe(
    'Initial offset behavior when consumer group has no committed offset.',
  ),
  'auto_commit?': type('boolean').describe(
    'When true (default), offsets are committed automatically after receiving each message. When false, you must manually commit offsets using the commit_offsets endpoint.',
  ),
  path: type('string').describe(
    'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
  ),
  script_path: type('string').describe(
    'Path to the script or flow to execute when a message is received',
  ),
  is_flow: type('boolean').describe(
    'True if script_path points to a flow, false if it points to a script',
  ),
  'error_handler_path?': type('string').describe(
    'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
  ),
  'error_handler_args?': ScriptArgsSchema.describe('Arguments to pass to the error handler'),
  'retry?': RetrySchema.describe('Retry configuration for failed executions'),
  'permissioned_as?': type('string').describe(
    'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
  ),
  'preserve_permissioned_as?': type('boolean').describe(
    "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
  ),
  'labels?': 'string[]',
}).configure({ ref: 'EditKafkaTrigger' })

export type EditKafkaTrigger = typeof EditKafkaTriggerSchema.infer

export const NatsTriggerSchema = TriggerExtraPropertySchema

export type NatsTrigger = typeof NatsTriggerSchema.infer

export const NewNatsTriggerSchema = type({
  path: type('string').describe(
    'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
  ),
  script_path: type('string').describe(
    'Path to the script or flow to execute when a message is received',
  ),
  is_flow: type('boolean').describe(
    'True if script_path points to a flow, false if it points to a script',
  ),
  nats_resource_path: type('string').describe(
    'Path to the NATS resource containing connection configuration',
  ),
  use_jetstream: type('boolean').describe(
    'If true, uses NATS JetStream for durable message delivery',
  ),
  'stream_name?': type('string | null').describe(
    'JetStream stream name (required when use_jetstream is true)',
  ),
  'consumer_name?': type('string | null').describe(
    'JetStream consumer name (required when use_jetstream is true)',
  ),
  subjects: type('string[]').describe('Array of NATS subjects to subscribe to'),
  'mode?': TriggerModeSchema,
  'error_handler_path?': type('string').describe(
    'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
  ),
  'error_handler_args?': ScriptArgsSchema.describe('Arguments to pass to the error handler'),
  'retry?': RetrySchema.describe('Retry configuration for failed executions'),
  'permissioned_as?': type('string').describe(
    'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
  ),
  'preserve_permissioned_as?': type('boolean').describe(
    "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
  ),
  'labels?': 'string[]',
}).configure({ ref: 'NewNatsTrigger' })

export type NewNatsTrigger = typeof NewNatsTriggerSchema.infer

export const EditNatsTriggerSchema = type({
  nats_resource_path: type('string').describe(
    'Path to the NATS resource containing connection configuration',
  ),
  use_jetstream: type('boolean').describe(
    'If true, uses NATS JetStream for durable message delivery',
  ),
  'stream_name?': type('string | null').describe(
    'JetStream stream name (required when use_jetstream is true)',
  ),
  'consumer_name?': type('string | null').describe(
    'JetStream consumer name (required when use_jetstream is true)',
  ),
  subjects: type('string[]').describe('Array of NATS subjects to subscribe to'),
  path: type('string').describe(
    'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
  ),
  script_path: type('string').describe(
    'Path to the script or flow to execute when a message is received',
  ),
  is_flow: type('boolean').describe(
    'True if script_path points to a flow, false if it points to a script',
  ),
  'error_handler_path?': type('string').describe(
    'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
  ),
  'error_handler_args?': ScriptArgsSchema.describe('Arguments to pass to the error handler'),
  'retry?': RetrySchema.describe('Retry configuration for failed executions'),
  'permissioned_as?': type('string').describe(
    'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
  ),
  'preserve_permissioned_as?': type('boolean').describe(
    "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
  ),
  'labels?': 'string[]',
}).configure({ ref: 'EditNatsTrigger' })

export type EditNatsTrigger = typeof EditNatsTriggerSchema.infer

export const EmailTriggerSchema = TriggerExtraPropertySchema

export type EmailTrigger = typeof EmailTriggerSchema.infer

export const NewEmailTriggerSchema = type({
  path: 'string',
  script_path: 'string',
  local_part: 'string',
  'workspaced_local_part?': 'boolean',
  is_flow: 'boolean',
  'error_handler_path?': 'string',
  'error_handler_args?': ScriptArgsSchema,
  'retry?': RetrySchema,
  'mode?': TriggerModeSchema,
  'permissioned_as?': type('string').describe(
    'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
  ),
  'preserve_permissioned_as?': type('boolean').describe(
    "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
  ),
  'labels?': 'string[]',
}).configure({ ref: 'NewEmailTrigger' })

export type NewEmailTrigger = typeof NewEmailTriggerSchema.infer

export const EditEmailTriggerSchema = type({
  path: 'string',
  script_path: 'string',
  'local_part?': 'string',
  'workspaced_local_part?': 'boolean',
  is_flow: 'boolean',
  'error_handler_path?': 'string',
  'error_handler_args?': ScriptArgsSchema,
  'retry?': RetrySchema,
  'permissioned_as?': type('string').describe(
    'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
  ),
  'preserve_permissioned_as?': type('boolean').describe(
    "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
  ),
  'labels?': 'string[]',
}).configure({ ref: 'EditEmailTrigger' })

export type EditEmailTrigger = typeof EditEmailTriggerSchema.infer

export const AccessReasonSchema = type({
  type: "'own' | 'group_path' | 'user' | 'group' | 'folder'",
  'group?': 'string',
  'folder?': 'string',
  'write?': 'boolean',
}).configure({ ref: 'AccessReason' })

export type AccessReason = typeof AccessReasonSchema.infer

export const PrincipalAccessSchema = type({
  principal: 'string',
  is_admin: 'boolean',
  groups: 'string[]',
  folders: type(
    type({
      name: 'string',
      write: 'boolean',
      owner: 'boolean',
      via: type('string[]').describe(
        'the `u/<user>` or `g/<group>` grants on the folder that reach the principal',
      ),
    }),
  ).array(),
  items: type(
    type({
      kind: 'string',
      path: 'string',
      write: 'boolean',
      reasons: type(AccessReasonSchema).array(),
    }),
  ).array(),
}).configure({ ref: 'PrincipalAccess' })

export type PrincipalAccess = typeof PrincipalAccessSchema.infer

export const GroupSchema = type({
  name: 'string',
  'summary?': 'string',
  'members?': 'string[]',
  'extra_perms?': type({ '[string]': 'boolean' }),
}).configure({ ref: 'Group' })

export type Group = typeof GroupSchema.infer

export const InstanceGroupSchema = type({
  name: 'string',
  'summary?': 'string',
  'emails?': 'string[]',
  'instance_role?': "'superadmin' | 'devops' | null",
  'external_id?': type('string | null').describe(
    'IdP group this group is linked to; its membership then follows the SSO groups claim',
  ),
  'scim_managed?': type('boolean').describe('Provisioned by SCIM, which then owns external_id'),
}).configure({ ref: 'InstanceGroup' })

export type InstanceGroup = typeof InstanceGroupSchema.infer

export const WorkspaceInfoSchema = type({
  'workspace_id?': 'string',
  'workspace_name?': 'string',
  'role?': 'string',
  name: 'unknown',
}).configure({ ref: 'WorkspaceInfo' })

export type WorkspaceInfo = typeof WorkspaceInfoSchema.infer

export const InstanceGroupWithWorkspacesSchema = type({
  name: 'string',
  'summary?': 'string',
  'emails?': 'string[]',
  'instance_role?': "'superadmin' | 'devops' | null",
  'external_id?': type('string | null').describe(
    'IdP group this group is linked to; its membership then follows the SSO groups claim',
  ),
  'scim_managed?': type('boolean').describe('Provisioned by SCIM, which then owns external_id'),
  'workspaces?': type(WorkspaceInfoSchema).array(),
}).configure({ ref: 'InstanceGroupWithWorkspaces' })

export type InstanceGroupWithWorkspaces = typeof InstanceGroupWithWorkspacesSchema.infer

export const FolderDefaultPermissionedAsSchema = type(
  type({
    path_glob: type('string').describe(
      'Glob pattern evaluated against the item path *relative* to the folder root (e.g. "jobs/**" matches every item whose full path is `f/<folder>/jobs/...`). Supports `*`, `**`, `?`, `[abc]`, `{a,b}`.\n',
    ),
    permissioned_as: type('string').describe(
      'Target identity the matched item should be permissioned as. Must be `u/<username>`, `g/<groupname>`, or an email that exists in this workspace.\n',
    ),
  }),
)
  .array()
  .describe(
    'Ordered list of rules applied at create-time when admins or `wm_deployers` members deploy items in this folder. The first rule whose `path_glob` matches the item path (relative to the folder root) wins, and its `permissioned_as` is used as the default.\n',
  )
  .configure({ ref: 'FolderDefaultPermissionedAs' })

export type FolderDefaultPermissionedAs = typeof FolderDefaultPermissionedAsSchema.infer

export const FolderSchema = type({
  name: 'string',
  'display_name?': 'string',
  owners: 'string[]',
  extra_perms: type({ '[string]': 'boolean' }),
  'summary?': 'string',
  'created_by?': 'string',
  'edited_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'default_permissioned_as?': FolderDefaultPermissionedAsSchema,
  'labels?': type('string[]').describe(
    'Labels set on the folder. Items inside the folder inherit them, exposed as `inherited_labels` on scripts and flows and stamped into job labels at run time.\n',
  ),
}).configure({ ref: 'Folder' })

export type Folder = typeof FolderSchema.infer

export const RunnableStatsSchema = type({
  workspace_id: 'string',
  runnable_path: type('string').describe(
    'path of the script or flow step; `<adhoc>` gathers previews and other runs without a stable path',
  ),
  worker_group: 'string',
  job_count: 'number.integer',
  total_duration_ms: 'number.integer',
  max_memory_peak: type('number.integer').describe('highest peak memory of a job, in kB'),
  sum_memory_peak: type('number.integer').describe(
    'sum of the peak memory of the jobs that have one, in kB',
  ),
  memory_sample_count: type('number.integer').describe(
    'number of jobs that have a peak memory reading',
  ),
  total_cpu_ms: 'number.integer',
})
  .describe(
    "Resource usage of the jobs of one runnable on one worker group. Memory and CPU are only known for jobs run as a subprocess; memory is the peak of the job's main process.\n",
  )
  .configure({ ref: 'RunnableStats' })

export type RunnableStats = typeof RunnableStatsSchema.infer

export const WorkerJobCountsSchema = type({
  executed: 'number.integer',
  failed: 'number.integer',
}).configure({ ref: 'WorkerJobCounts' })

export type WorkerJobCounts = typeof WorkerJobCountsSchema.infer

export const WorkerPingSchema = type({
  worker: 'string',
  worker_instance: 'string',
  'last_ping?': 'number',
  started_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  ip: 'string',
  jobs_executed: 'number.integer',
  'custom_tags?': 'string[]',
  worker_group: 'string',
  wm_version: 'string',
  'last_job_id?': 'string',
  'last_job_workspace_id?': 'string',
  'occupancy_rate?': 'number',
  'occupancy_rate_15s?': 'number',
  'occupancy_rate_5m?': 'number',
  'occupancy_rate_30m?': 'number',
  'memory?': 'number',
  'vcpus?': 'number',
  'memory_usage?': 'number',
  'wm_memory_usage?': 'number',
  'job_isolation?': 'string',
  'native_mode?': 'boolean',
  'draining?': type('boolean').describe(
    'the worker received its shutdown signal and exits once its current job is done',
  ),
  'job_stats?': type({
    total: WorkerJobCountsSchema,
    last_24h: WorkerJobCountsSchema,
    last_100: WorkerJobCountsSchema,
  }).describe(
    "script and flow-step jobs this worker ran and how many of them failed, over its whole life, the last 24 hours and its last 100 jobs. A flow's own outcome is not counted, since its failure is that of a step already counted on the worker that ran it. Canceled jobs count as executed, not failed.",
  ),
  ping_at: 'unknown',
}).configure({ ref: 'WorkerPing' })

export type WorkerPing = typeof WorkerPingSchema.infer

export const OperatorSettingsSchema = type(
  type({
    runs: type('boolean').describe('Whether operators can view runs'),
    schedules: type('boolean').describe('Whether operators can view schedules'),
    resources: type('boolean').describe('Whether operators can view resources'),
    variables: type('boolean').describe('Whether operators can view variables'),
    assets: type('boolean').describe('Whether operators can view assets'),
    audit_logs: type('boolean').describe('Whether operators can view audit logs'),
    triggers: type('boolean').describe('Whether operators can view triggers'),
    groups: type('boolean').describe('Whether operators can view groups page'),
    folders: type('boolean').describe('Whether operators can view folders page'),
    workers: type('boolean').describe('Whether operators can view workers page'),
    'builder_flows?': type('boolean').describe(
      'Whether operators can compose flows out of existing runnables (consumes a full seat). Omitting the field leaves the stored value unchanged.',
    ),
    'builder_apps?': type('boolean').describe(
      'Whether operators can compose full-code apps out of existing runnables (consumes a full seat). Omitting the field leaves the stored value unchanged.',
    ),
    'manage_schedules?': type('boolean').describe(
      'Whether operators can create, edit and delete schedules. Granted unless withdrawn; omitting the field leaves the stored value unchanged.',
    ),
    'manage_triggers?': type('boolean').describe(
      'Whether operators can create, edit and delete triggers. Granted unless withdrawn; omitting the field leaves the stored value unchanged.',
    ),
  }),
)
  .or('null')
  .configure({ ref: 'OperatorSettings' })

export type OperatorSettings = typeof OperatorSettingsSchema.infer

export const AuthorLevelSchema = type("'none' | 'compose' | 'full'")
  .describe(
    "How much of a kind of runnable a role may author. `compose` assembles already-deployed runnables with no code of one's own.",
  )
  .configure({ ref: 'AuthorLevel' })

export type AuthorLevel = typeof AuthorLevelSchema.infer

export const RoleVisibilitySchema = type({
  runs: 'boolean',
  schedules: 'boolean',
  resources: 'boolean',
  variables: 'boolean',
  assets: 'boolean',
  triggers: 'boolean',
  audit_logs: 'boolean',
  groups: 'boolean',
  folders: 'boolean',
  workers: 'boolean',
})
  .describe('Pages a role sees. Not enforced.')
  .configure({ ref: 'RoleVisibility' })

export type RoleVisibility = typeof RoleVisibilitySchema.infer

export const RoleCapabilitiesSchema = type({
  code: type('boolean').describe(
    "Author scripts and run code of one's own (previews, dependency jobs, dynamic selects, resolving jobs, data table migrations). Required by `full` flows or apps. Previews also need `run`.",
  ),
  flows: AuthorLevelSchema,
  apps: AuthorLevelSchema,
  manage_schedules: 'boolean',
  manage_triggers: 'boolean',
  run: type('boolean').describe(
    'Start runs of scripts, flows and AI agents (by path, hash or version, restarts, previews, MCP run tools). Without it a role is view-only. Schedules and triggers keep their own rights; resuming a suspended step is not a run.',
  ),
  fork: type('boolean').describe('Fork the workspace.'),
  visibility: RoleVisibilitySchema,
}).configure({ ref: 'RoleCapabilities' })

export type RoleCapabilities = typeof RoleCapabilitiesSchema.infer

export const UserWorkspaceListSchema = type({
  email: 'string',
  workspaces: type(
    type({
      id: 'string',
      name: 'string',
      username: 'string',
      color: 'string',
      'operator_settings?': OperatorSettingsSchema,
      'parent_workspace_id?': 'string | null',
      is_dev_workspace: 'boolean',
      'dev_workspace_label?': type('string | null').describe(
        "Environment label of the dev workspace, e.g. 'dev' or 'staging'; null defaults to 'dev'",
      ),
      'created_by?': 'string | null',
      disabled: 'boolean',
      'is_service_account?': type('boolean').describe(
        'Whether this membership is a service account.',
      ),
      role: type('string').describe("The member's workspace role."),
      capabilities: RoleCapabilitiesSchema,
    }),
  ).array(),
}).configure({ ref: 'UserWorkspaceList' })

export type UserWorkspaceList = typeof UserWorkspaceListSchema.infer

export const WorkspaceWebhookEventTypeSchema = type
  .enumerated(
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
  )
  .describe('the `type` of a workspace webhook message')
  .configure({ ref: 'WorkspaceWebhookEventType' })

export type WorkspaceWebhookEventType = typeof WorkspaceWebhookEventTypeSchema.infer

export const CreateWorkspaceSchema = type({
  id: 'string',
  name: 'string',
  'username?': 'string',
  'color?': 'string',
  'error_handler_fallback_to_instance_alerts?': type('boolean').describe(
    'Report failed jobs to the instance critical alert channels when no workspace error handler is set. Not available on cloud or on fork workspaces.',
  ),
}).configure({ ref: 'CreateWorkspace' })

export type CreateWorkspace = typeof CreateWorkspaceSchema.infer

export const CreateWorkspaceForkSchema = type({
  id: 'string',
  name: 'string',
  'color?': 'string',
  'forked_datatables?': type(
    type({
      name: type('string').describe('Datatable name'),
      new_dbname: type('string').describe('New database name for the fork'),
      'fork_behavior?': type("'schema_only' | 'schema_and_data'").describe(
        'What the fork request copies into `new_dbname`, which it creates — with the owners and grants of a data table under roles. This server refuses an entry without it; servers predating it expect `new_dbname` created and filled beforehand.',
      ),
    }),
  ).array(),
  'shared_ducklakes?': type('string[]').describe(
    "Lake names the fork SHARES with the parent (reads and writes the parent's lake directly). Every lake not listed gets the default isolated fork namespace with read-defer to the parent.",
  ),
  'shared_storages?': type('string[]').describe(
    "Workspace storages the fork SHARES with the parent (`_default_` for the primary one): it reads and writes the parent's objects directly. Every storage not listed is isolated: the fork writes under its own prefix and reads through to the parent's objects.",
  ),
  'is_dev_workspace?': type('boolean').describe(
    'Create the fork as a persistent dev workspace (id not required to carry the wm-fork- prefix; at most one per parent)',
  ),
  'lock_prod_deploy?': type('boolean').describe(
    'When creating a dev workspace, lock the parent (prod) against direct deployment',
  ),
  'lock_prod_forking?': type('boolean').describe(
    'When creating a dev workspace, prevent forking the parent (prod)',
  ),
  'copy_members?': type('boolean').describe(
    "Copy the parent's members (users + group memberships) into the fork so the team can work in it",
  ),
  'dev_workspace_label?': type(
    "'dev' | 'qa' | 'test' | 'uat' | 'staging' | 'demo' | 'sandbox' | 'preprod'",
  ).describe(
    "Environment label for the dev workspace: its badge text and the branch it deploys to. Ignored for non-dev forks. Omitted defaults to 'dev'",
  ),
  parent_workspace_id: 'unknown',
}).configure({ ref: 'CreateWorkspaceFork' })

export type CreateWorkspaceFork = typeof CreateWorkspaceForkSchema.infer

export const WorkspaceSchema = type({
  id: 'string',
  name: 'string',
  owner: 'string',
  'domain?': 'string',
  'color?': 'string',
  'parent_workspace_id?': 'string | null',
  'deleted?': type('boolean').describe('Archived (soft-deleted) workspace'),
  'is_dev_workspace?': 'boolean',
  'dev_workspace_label?': type('string | null').describe(
    "Environment label of the dev workspace, e.g. 'dev' or 'staging'; null defaults to 'dev'",
  ),
  created_at: 'unknown',
}).configure({ ref: 'Workspace' })

export type Workspace = typeof WorkspaceSchema.infer

export const DependencyMapSchema = type({
  'workspace_id?': 'string | null',
  'importer_path?': 'string | null',
  'importer_kind?': 'string | null',
  'imported_path?': 'string | null',
  'importer_node_id?': 'string | null',
}).configure({ ref: 'DependencyMap' })

export type DependencyMap = typeof DependencyMapSchema.infer

export const DependencyDependentSchema = type({
  importer_path: 'string',
  importer_kind: "'script' | 'flow' | 'app'",
  'importer_node_ids?': 'string[] | null',
}).configure({ ref: 'DependencyDependent' })

export type DependencyDependent = typeof DependencyDependentSchema.infer

export const DependentsAmountSchema = type({
  imported_path: 'string',
  count: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'DependentsAmount' })

export type DependentsAmount = typeof DependentsAmountSchema.infer

export const WorkspaceInviteSchema = type({
  workspace_id: 'string',
  email: 'string',
  is_admin: 'boolean',
  operator: 'boolean',
  role: type('string').describe('The workspace role the invite grants.'),
  'parent_workspace_id?': 'string | null',
}).configure({ ref: 'WorkspaceInvite' })

export type WorkspaceInvite = typeof WorkspaceInviteSchema.infer

export const GlobalUserInfoSchema = type({
  email: 'string',
  login_type: "'password' | 'github' | 'service_account' | 'pending_oauth'",
  super_admin: 'boolean',
  'devops?': 'boolean',
  verified: 'boolean',
  'name?': 'string',
  'company?': 'string',
  'username?': 'string',
  'operator_only?': 'boolean',
  'is_workspace_admin?': type('boolean').describe(
    'Populated only for service accounts. True if the service account has workspace admin in its (single) workspace.',
  ),
  first_time_user: 'boolean',
  role_source: "'manual' | 'instance_group' | 'service_account'",
  disabled: 'boolean',
  'workspace_id?': 'string',
}).configure({ ref: 'GlobalUserInfo' })

export type GlobalUserInfo = typeof GlobalUserInfoSchema.infer

export const ExtraPermsSchema = type({ '[string]': 'boolean' }).configure({ ref: 'ExtraPerms' })

export type ExtraPerms = typeof ExtraPermsSchema.infer

export const FlowMetadataSchema = type({
  'workspace_id?': 'string',
  path: 'string',
  edited_by: 'string',
  edited_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  archived: 'boolean',
  extra_perms: ExtraPermsSchema,
  'starred?': 'boolean',
  'draft_only?': 'boolean',
  'tag?': 'string',
  'ws_error_handler_muted?': 'boolean',
  'priority?': 'number.integer',
  'dedicated_worker?': 'boolean',
  'timeout?': 'number',
  'visible_to_runner_only?': 'boolean',
  'on_behalf_of_email?': 'string',
  'on_behalf_of?': type('string').describe(
    'Authorization identity the runnable runs as: u/{username}, g/{group}, or a bare email when the username is itself email-shaped. The only stored half of the identity; on_behalf_of_email is derived from it.',
  ),
  'labels?': 'string[]',
  'job_token_scopes?': type('string[] | null').describe(
    'Scopes the token of every job of this runnable is restricted to (domain:action[:resource], e.g. oidc:write). Jobs it starts, flow steps and AI agent tools inherit the restriction. Unset, the job token carries the full permissions of the identity the job runs as; an empty list leaves it no API access beyond its own job.',
  ),
  'inherited_labels?': type('string[]').describe(
    'Labels inherited from the parent folder, computed at read time. Read-only — edit them on the folder.\n',
  ),
}).configure({ ref: 'FlowMetadata' })

export type FlowMetadata = typeof FlowMetadataSchema.infer

export const FlowSchema = type(type(OpenFlowSchema).and(FlowMetadataSchema))
  .and(type({ 'lock_error_logs?': 'string', 'version_id?': 'number' }))
  .configure({ ref: 'Flow' })

export type Flow = typeof FlowSchema.infer

export const OpenFlowWPathSchema = type(OpenFlowSchema)
  .and(
    type({
      path: 'string',
      'tag?': 'string',
      'ws_error_handler_muted?': 'boolean',
      'priority?': 'number.integer',
      'dedicated_worker?': 'boolean',
      'timeout?': 'number',
      'visible_to_runner_only?': 'boolean',
      'on_behalf_of_email?': 'string',
      'on_behalf_of?': type('string').describe(
        'Authorization identity to run as: u/{username}, g/{group}, or a bare email when the username is itself email-shaped. Supply this or on_behalf_of_email; when only the address is given it is resolved to the account it names, and an address naming nobody is rejected. A pair that disagrees is rejected.',
      ),
      'preserve_on_behalf_of?': type('boolean').describe(
        "When true and the caller is a member of the 'wm_deployers' group, preserves the original on_behalf_of_email / on_behalf_of pair instead of overwriting it with the caller's own identity.",
      ),
      'labels?': 'string[]',
      'job_token_scopes?': type('string[] | null').describe(
        'Scopes the token of every job of this runnable is restricted to (domain:action[:resource], e.g. oidc:write). Jobs it starts, flow steps and AI agent tools inherit the restriction. Unset, the job token carries the full permissions of the identity the job runs as; an empty list leaves it no API access beyond its own job. Omitting the field keeps the deployed value; null clears it.',
      ),
    }),
  )
  .configure({ ref: 'OpenFlowWPath' })

export type OpenFlowWPath = typeof OpenFlowWPathSchema.infer

export const EditFlowSchema = type(OpenFlowSchema)
  .and(
    type({
      'path?': 'string',
      'tag?': 'string',
      'ws_error_handler_muted?': 'boolean',
      'priority?': 'number.integer',
      'dedicated_worker?': 'boolean',
      'timeout?': 'number',
      'visible_to_runner_only?': 'boolean',
      'on_behalf_of_email?': 'string',
      'on_behalf_of?': type('string').describe(
        'Authorization identity to run as: u/{username}, g/{group}, or a bare email when the username is itself email-shaped. Supply this or on_behalf_of_email; when only the address is given it is resolved to the account it names, and an address naming nobody is rejected. A pair that disagrees is rejected.',
      ),
      'preserve_on_behalf_of?': type('boolean').describe(
        "When true and the caller is a member of the 'wm_deployers' group, preserves the original on_behalf_of_email / on_behalf_of pair instead of overwriting it with the caller's own identity.",
      ),
      'labels?': 'string[]',
      'job_token_scopes?': type('string[] | null').describe(
        'Scopes the token of every job of this runnable is restricted to (domain:action[:resource], e.g. oidc:write). Jobs it starts, flow steps and AI agent tools inherit the restriction. Unset, the job token carries the full permissions of the identity the job runs as; an empty list leaves it no API access beyond its own job. Omitting the field keeps the deployed value; null clears it.',
      ),
    }),
  )
  .configure({ ref: 'EditFlow' })

export type EditFlow = typeof EditFlowSchema.infer

export const RestartedFromSchema = scope({
  RestartedFromSchema: {
    'flow_job_id?': 'string.uuid',
    'step_id?': 'string',
    'branch_or_iteration_n?': [
      'number.integer',
      '@',
      '0-based iteration index for ForLoop / branch index for BranchAll. Iterations 0..n-1 are preserved; iteration n is restarted.',
    ],
    'flow_version?': 'number.integer',
    'branch_chosen?': [
      { 'type?': "'default' | 'branch'", 'branch?': 'number.integer' },
      '@',
      'For BranchOne nested restart — the branch that was originally chosen, used to lock branch evaluation.',
    ],
    'nested?': [
      'RestartedFromSchema',
      '@',
      'When set, the worker spawns the child for `step_id` as a `RestartedFlow` against `nested.flow_job_id` instead of fresh-launching it.',
    ],
    'failed_only?': [
      'boolean',
      '@',
      'For a parallel for-loop or branch-all at `step_id`, keep the iterations (branches) that succeeded and rerun only the others.',
    ],
    'from_failed_step?': [
      'boolean',
      '@',
      'With `failed_only`, resume each failed iteration (branch) at the step where it failed rather than rerunning it from its first step.',
    ],
  },
})
  .export()
  .RestartedFromSchema.configure({ ref: 'RestartedFrom' })

export type RestartedFrom = typeof RestartedFromSchema.infer

export const FlowPreviewSchema = type({
  value: FlowValueSchema,
  'path?': 'string',
  args: ScriptArgsSchema,
  'tag?': 'string',
  'restarted_from?': RestartedFromSchema,
  'temp_script_refs?': type(type({ '[string]': 'string' }))
    .or('null')
    .describe(
      'Map of relative-import script path -> temp storage hash, propagated to each flow step so inline-script relative imports resolve from not-yet-deployed local content instead of the deployed script',
    ),
  'on_behalf_of?': type('string | null').describe(
    'Run the preview as this identity (an email, `u/<username>` or `g/<group>`) instead of the caller. Naming anyone other than yourself requires being an admin or a member of wm_deployers.',
  ),
  content: 'unknown',
}).configure({ ref: 'FlowPreview' })

export type FlowPreview = typeof FlowPreviewSchema.infer

export const PolicySchema = type({
  'triggerables?': type({ '[string]': type({}) }),
  'triggerables_v2?': type({ '[string]': type({}) }),
  's3_inputs?': type(type({})).array(),
  'allowed_s3_keys?': type(type({ 's3_path?': 'string', 'resource?': 'string' })).array(),
  'execution_mode?': type("'viewer' | 'publisher' | 'guest' | 'anonymous'").describe(
    "Who may open the app, and who its runnables execute as. Optional, and what omitting it means depends on the operation: creating an app defaults it to `publisher` (runs on behalf of the app's publisher and requires an authenticated viewer), while updating one keeps the mode the app is already deployed under. Neither `anonymous`, which makes the app publicly executable, nor `guest`, which opens it to anyone the identity provider authenticates, is ever assumed. Widening an app to `guest` is gated by the `RestrictGuestAppDeployment` protection rule",
  ),
  'on_behalf_of?': type('string').describe(
    "The user or group the app runs as in anonymous or publisher mode (e.g. 'u/admin' or 'g/mygroup'). The authority for the app's identity.",
  ),
  'on_behalf_of_email?': type('string').describe(
    'Address of `on_behalf_of`, written through from it on every save and returned as stored. Optional; when absent it is derived from `on_behalf_of`. Sending it is optional too; it must name the same account as `on_behalf_of`, and a pair that disagrees is rejected.',
  ),
  'sandbox?': type('boolean').describe(
    "Publisher opt-in to app sandbox isolation (alpha). When true the app is isolated from each viewer's Windmill session. When false/absent the app runs same-origin with the session of viewers who are members of the app's workspace; anonymous viewers and everyone else always get the isolated render.\n",
  ),
  'frontend_sdk_scopes?': type('string[]').describe(
    "Raw apps: author-declared scopes for the frontend SDK token. Takes effect only when `sandbox` is also true — an unsandboxed bundle runs with the viewer's own session, so no token is advertised or minted for it and this list stays inert. On a sandboxed app a non-empty list lets viewers mint (after consenting) a short-lived token carrying their own identity restricted to these scopes, handed to the app bundle so `windmill-client` calls run as the viewer. Must be a subset of the server's curated allowlist (jobs:run, jobs:read, users:read, resources:read, variables:read, flow_conversations:read, flow_conversations:write). Every such token can call whoami without consent, whether `users:read` is declared or not.\n",
  ),
}).configure({ ref: 'Policy' })

export type Policy = typeof PolicySchema.infer

export const ListableAppSchema = type({
  id: 'number.integer',
  workspace_id: 'string',
  path: 'string',
  summary: 'string',
  version: 'number.integer',
  extra_perms: type({ '[string]': 'boolean' }),
  'starred?': 'boolean',
  edited_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  execution_mode: "'viewer' | 'publisher' | 'guest' | 'anonymous'",
  'raw_app?': 'boolean',
  'labels?': 'string[]',
  'is_draft?': type('boolean').describe(
    'True when the authed user has a draft for this app — either no\ndeployed row exists at this path (draft-only) or the user has\nsaved a per-user draft on top of the deployed row.\n',
  ),
  'draft_only?': type('boolean').describe(
    'No deployed counterpart exists at this path — the draft is the whole item.',
  ),
  'draft_path?': type('string').describe(
    "User-typed path the editor has staged but not yet deployed.\nSourced from the draft JSON's `draft_path` field (the editor\nonly writes it when the typed path differs from the deployed\none). Lets the home list render the meaningful name instead of\nthe autogenerated `u/{user}/draft_{uuid}` URL path. Omitted\nwhen unchanged.\n",
  ),
  'draft_users?': type(type({ 'username?': 'string | null' }))
    .array()
    .describe(
      "Workspace users (including the authed user, and the legacy\nNULL-email row if any) who have a per-user draft at this\npath. Drives the home page's user-avatar circles inside the\nDraft badge. Omitted when no drafts exist.\n",
    ),
  'inherited_labels?': type('string[]').describe(
    'Labels inherited from the parent folder, computed at read time. Read-only — edit them on the folder.\n',
  ),
}).configure({ ref: 'ListableApp' })

export type ListableApp = typeof ListableAppSchema.infer

export const ScopeDefinitionSchema = type({
  value: 'string',
  label: 'string',
  'description?': 'string | null',
  requires_resource_path: 'boolean',
}).configure({ ref: 'ScopeDefinition' })

export type ScopeDefinition = typeof ScopeDefinitionSchema.infer

export const TokenAdminRelianceSchema = type({
  workspace_id: 'string',
  username: type('string').describe("the caller's username in the workspace"),
  folders: type('string[]').describe(
    'folders within the scopes the caller cannot read, or write to when `folders_write` (first 50)',
  ),
  folders_total: 'number.integer',
  folders_write: type('boolean').describe(
    'the folders are ones the caller cannot write to (the token can change items),\nrather than ones they cannot read\n',
  ),
  other_users_items: type('number.integer').describe(
    "items under other users' paths not shared with the caller",
  ),
  assets: type(
    type({ runnable_kind: 'string', runnable_path: 'string', kind: 'string', path: 'string' }),
  )
    .array()
    .describe('resources the runnables named by the scopes reference'),
  admin_only: type('string[]').describe('admin-only actions the scopes allow'),
}).configure({ ref: 'TokenAdminReliance' })

export type TokenAdminReliance = typeof TokenAdminRelianceSchema.infer

export const TokenWorkspaceAccessSchema = type({
  workspace_id: 'string',
  usable: type('boolean').describe('whether the token is accepted in this workspace at all'),
  'is_admin?': 'boolean',
  'is_operator?': 'boolean',
  'groups?': 'string[]',
  'folders?': type(type({ name: 'string', write: 'boolean', owner: 'boolean' })).array(),
}).configure({ ref: 'TokenWorkspaceAccess' })

export type TokenWorkspaceAccess = typeof TokenWorkspaceAccessSchema.infer

export const TokenRouteCheckSchema = type({
  method: 'string',
  path: 'string',
  allowed: 'boolean',
  'reason?': type('string').describe('why the route layer refuses the token, when it does'),
}).configure({ ref: 'TokenRouteCheck' })

export type TokenRouteCheck = typeof TokenRouteCheckSchema.infer

export const TokenIntrospectionSchema = type({
  kind: "'session' | 'api_token' | 'jwt' | 'external' | 'superadmin_secret'",
  email: 'string',
  username: 'string',
  'label?': 'string',
  'token_prefix?': 'string',
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'expiration?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'workspace_id?': type('string').describe(
    'the one workspace the token is bound to; absent when it is not bound',
  ),
  'workspace_ids?': type('string[]').describe(
    'the workspaces a signed token is bound to, when it names several',
  ),
  'scopes?': type('string[]').describe('absent when the token is unrestricted'),
  read_only: 'boolean',
  admin_withheld: type('boolean').describe(
    "the token does not carry its owner's workspace admin rights; the rights it does hold\nin a workspace are in `workspace`\n",
  ),
  super_admin: type('boolean').describe(
    'whether the token reaches superadmin routes: its owner is a superadmin, and it is\nneither a job token nor one that withholds those rights\n',
  ),
  'allowed_ips?': 'string[]',
  'job_id?': 'string.uuid',
  'workspace?': TokenWorkspaceAccessSchema,
  'route?': TokenRouteCheckSchema,
}).configure({ ref: 'TokenIntrospection' })

export type TokenIntrospection = typeof TokenIntrospectionSchema.infer

export const ScopeDomainSchema = type({
  name: 'string',
  'description?': 'string | null',
  scopes: type(ScopeDefinitionSchema).array(),
}).configure({ ref: 'ScopeDomain' })

export type ScopeDomain = typeof ScopeDomainSchema.infer

export const ListableRawAppSchema = type({
  workspace_id: 'string',
  path: 'string',
  summary: 'string',
  extra_perms: type({ '[string]': 'boolean' }),
  'starred?': 'boolean',
  version: 'number',
  edited_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'labels?': 'string[]',
  'inherited_labels?': type('string[]').describe(
    'Labels inherited from the parent folder, computed at read time. Read-only — edit them on the folder.\n',
  ),
}).configure({ ref: 'ListableRawApp' })

export type ListableRawApp = typeof ListableRawAppSchema.infer

export const AppWithLastVersionSchema = type({
  id: 'number.integer',
  workspace_id: 'string',
  path: 'string',
  summary: 'string',
  versions: 'number.integer[]',
  created_by: 'string',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  value: 'unknown',
  policy: PolicySchema,
  execution_mode: "'viewer' | 'publisher' | 'anonymous'",
  extra_perms: type({ '[string]': 'boolean' }),
  'custom_path?': 'string',
  raw_app: 'boolean',
  'bundle_secret?': 'string',
  'labels?': 'string[]',
}).configure({ ref: 'AppWithLastVersion' })

export type AppWithLastVersion = typeof AppWithLastVersionSchema.infer

export const AppDeployedSchema = type({
  path: type('string').describe(
    'Where the app now lives, which differs from the request path on a rename.',
  ),
  version: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})
  .describe(
    'What a deploy of an existing app answers with. `version` is the one this call wrote, which is what an editor pins as the fork base of the draft it starts next: reading the head back afterwards cannot tell it from a deploy that landed beside it. A metadata-only update writes none and reports the head it kept.',
  )
  .configure({ ref: 'AppDeployed' })

export type AppDeployed = typeof AppDeployedSchema.infer

export const AppHistorySchema = type({
  version: 'number.integer',
  'deployment_msg?': 'string',
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_by?': 'string',
}).configure({ ref: 'AppHistory' })

export type AppHistory = typeof AppHistorySchema.infer

export const EmbedTokenResponseSchema = type({
  'token?': type('string | null').describe(
    'Scoped token for the app. For sandboxed low-code apps this is the embed token handed to the opaque iframe. For a raw app it is the viewer-scoped frontend SDK token, returned only when the app is sandboxed, its policy declares frontend_sdk_scopes, and the request carries sdk_consent=true. Absent for anonymous viewers and whenever no token is needed.\n',
  ),
  'expiration?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Expiration of the embed token.'),
  raw_app: type('boolean').describe(
    'Raw apps render single-iframe and skip the opaque-viewer indirection and the embed token entirely. A sandboxed one may still carry a token here: the viewer-scoped frontend SDK token, which is a different credential from the low-code embed token.\n',
  ),
  sandbox: type('boolean').describe(
    "Whether the viewer must render the app isolated, because the publisher opted in or because the viewer is not a member of the app's workspace. When false the viewer runs the app same-origin with its full session.",
  ),
  'app_path?': type('string | null').describe(
    "The resolved app path; the embedder uses it to scope the app's backing localStorage per app.",
  ),
  'workspace_id?': type('string | null').describe(
    "The resolved workspace; pairs with app_path so apps at the same path in different workspaces don't share a localStorage store.",
  ),
  'sdk_scopes?': type('string[] | null').describe(
    'Sandboxed raw apps: scopes the app policy declares for the frontend SDK token. Null when the app is unsandboxed, however the policy reads. The viewer renders these in the permission prompt; token stays absent until the endpoint is re-called with sdk_consent=true.\n',
  ),
  'viewer_email?': type('string | null').describe(
    'The caller\'s own email, returned alongside sdk_scopes so the viewer can key its stored "do not ask again" per person.\n',
  ),
}).configure({ ref: 'EmbedTokenResponse' })

export type EmbedTokenResponse = typeof EmbedTokenResponseSchema.infer

export const FlowVersionSchema = type({
  id: 'number.integer',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'deployment_msg?': 'string',
  'created_by?': 'string',
}).configure({ ref: 'FlowVersion' })

export type FlowVersion = typeof FlowVersionSchema.infer

export const SlackTokenSchema = type({
  access_token: 'string',
  'team?': type({ id: 'string', name: 'string' }),
}).configure({ ref: 'SlackToken' })

export type SlackToken = typeof SlackTokenSchema.infer

export const TokenResponseSchema = type({
  access_token: 'string',
  'expires_in?': 'number.integer',
  'refresh_token?': 'string',
  'scope?': 'string[]',
  'grant_type?': 'string',
  'resource_fields?': type({ '[string]': 'unknown' }).describe(
    "Resource fields the provider's `connect_fields` picked on connect (Salesforce's instance_url, Docusign's account_id and base_uri, QuickBooks' realmId), for the connect dialog to prefill.\n",
  ),
}).configure({ ref: 'TokenResponse' })

export type TokenResponse = typeof TokenResponseSchema.infer

export const HubScriptKindSchema = type("'script' | 'failure' | 'trigger' | 'approval'").configure({
  ref: 'HubScriptKind',
})

export type HubScriptKind = typeof HubScriptKindSchema.infer

export const PolarsClientKwargsSchema = type({ region_name: 'string' }).configure({
  ref: 'PolarsClientKwargs',
})

export type PolarsClientKwargs = typeof PolarsClientKwargsSchema.infer

export const DbtWarehousesSchema = type({
  '[string]': type({ resource_path: 'string', 'target?': 'string' }),
})
  .describe(
    'Warehouses a dbt project may run against, by name. `main` is the one a project gets when its descriptor names none. Each entry points at a resource; it never holds credentials.',
  )
  .configure({ ref: 'DbtWarehouses' })

export type DbtWarehouses = typeof DbtWarehousesSchema.infer

export const DbtWarehouseConnectionSchema = type({
  value: type('unknown').describe('the resolved resource, rendered into profiles.yml'),
  'target?': 'string',
  'resource_type?': type('string').describe(
    'decides whether the value is translated into a profiles.yml target or already is one',
  ),
}).configure({ ref: 'DbtWarehouseConnection' })

export type DbtWarehouseConnection = typeof DbtWarehouseConnectionSchema.infer

export const S3PermissionRuleSchema = type({ pattern: 'string', allow: 'string' }).configure({
  ref: 'S3PermissionRule',
})

export type S3PermissionRule = typeof S3PermissionRuleSchema.infer

export const LargeFileStorageSchema = type({
  'type?':
    "'S3Storage' | 'AzureBlobStorage' | 'AzureWorkloadIdentity' | 'S3AwsOidc' | 'GoogleCloudStorage'",
  's3_resource_path?': 'string',
  'azure_blob_resource_path?': 'string',
  'gcs_resource_path?': 'string',
  'public_resource?': 'boolean',
  'advanced_permissions?': type(S3PermissionRuleSchema).array(),
  'secondary_storage?': type({
    '[string]': type({
      'type?':
        "'S3Storage' | 'AzureBlobStorage' | 'AzureWorkloadIdentity' | 'S3AwsOidc' | 'GoogleCloudStorage'",
      's3_resource_path?': 'string',
      'azure_blob_resource_path?': 'string',
      'gcs_resource_path?': 'string',
      'public_resource?': 'boolean',
    }),
  }),
}).configure({ ref: 'LargeFileStorage' })

export type LargeFileStorage = typeof LargeFileStorageSchema.infer

export const DucklakeSettingsSchema = type({
  ducklakes: type({
    '[string]': type({
      catalog: type({
        resource_type: "'postgresql' | 'mysql' | 'instance' | 'external_instance'",
        'resource_path?': 'string',
      }),
      storage: type({ 'storage?': 'string', path: 'string' }),
      'extra_args?': 'string',
      'fork_behavior?': type("'isolated' | 'shared'").describe(
        'Fork workspaces only - how this lake behaves in the fork, stamped at fork creation. Absent = isolated (fork-scoped namespace + read-defer to parent).',
      ),
      'maintenance?': type({
        enabled: 'boolean',
        'schedule?': type('string').describe(
          'cron cadence (v2, UTC); defaults to daily at 03h with a per-lake minute offset',
        ),
        'retention_days?': type('number.integer').describe(
          'snapshot retention window in days (default 7); time-travel older than this stops working',
        ),
        'compaction?': type('boolean').describe(
          'merge adjacent small parquet files (default true)',
        ),
        'orphan_cleanup?': type('boolean').describe(
          'delete orphaned files older than max(retention, 1 day) (default true)',
        ),
      }).describe(
        'Scheduled maintenance (enterprise) - snapshot expiry, adjacent-file compaction and orphaned-file cleanup, run as a managed per-lake schedule',
      ),
    }),
  }),
}).configure({ ref: 'DucklakeSettings' })

export type DucklakeSettings = typeof DucklakeSettingsSchema.infer

export const DataTableSettingsSchema = type({
  datatables: type({
    '[string]': type({
      'database?': type({
        resource_type: "'postgresql' | 'instance' | 'external_instance'",
        'resource_path?': 'string',
      }).describe(
        "Set on an entry that owns its database. Absent on a fork's entry, which points at another workspace's data table instead.",
      ),
      'reference?': type({ workspace_id: 'string', datatable: 'string' }).describe(
        'The workspace and data table that govern this one. Server-owned: written by fork creation, and carried across a settings save whatever the request says.',
      ),
      'governed_by?': type({ workspace_id: 'string', datatable: 'string' }).describe(
        'On a clone, the data table it was copied from, whose roles it takes. Server-owned like `reference`.',
      ),
      'migrations_enabled?': type('boolean').describe(
        'Whether the SQL migrations feature is opted in for this data table',
      ),
      'forked_from?': type({
        'schema?': type('unknown').describe('Schema snapshot at fork time'),
      }).describe('Fork origin info with schema snapshot'),
    }),
  }),
}).configure({ ref: 'DataTableSettings' })

export type DataTableSettings = typeof DataTableSettingsSchema.infer

export const DatatableMigrationSchema = type({
  datatable: 'string',
  timestamp: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  name: 'string',
  code_up: 'string',
  'code_down?': 'string',
}).configure({ ref: 'DatatableMigration' })

export type DatatableMigration = typeof DatatableMigrationSchema.infer

export const DatatableMigrationWithStatusSchema = type({
  timestamp: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  name: 'string',
  code_up: 'string',
  'code_down?': 'string',
  status: "'ran' | 'not_run' | 'unknown'",
  'schemas?': type('string[]').describe(
    'the schemas its `-- schemas` annotation declares; absent when it applies to the whole database',
  ),
  'blocked_by?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'when not run, the earliest pending migration that must be applied first; when run, the latest applied migration that must be rolled back first',
    ),
}).configure({ ref: 'DatatableMigrationWithStatus' })

export type DatatableMigrationWithStatus = typeof DatatableMigrationWithStatusSchema.infer

export const DataTableSchemaSchema = type({
  datatable_name: 'string',
  schemas: type({
    '[string]': type({
      '[string]': type({
        '[string]': type('string').describe(
          "Compact type: 'type[?][=default]' where ? means nullable",
        ),
      }).describe('Columns in this table'),
    }).describe('Tables in this schema'),
  }).describe(
    "Hierarchical schema: schema_name -> table_name -> column_name -> compact_type (e.g. 'int4', 'text?', 'int4?=0')",
  ),
  'error?': 'string',
}).configure({ ref: 'DataTableSchema' })

export type DataTableSchema = typeof DataTableSchemaSchema.infer

export const DataTableTablesSchema = type({
  datatable_name: 'string',
  schemas: type({ '[string]': 'string[]' }).describe(
    'Hierarchical metadata: schema_name -> table_names',
  ),
  'error?': 'string',
  instance: type('boolean').describe(
    'on the instance database, the only kind that can be under roles or have its access edited',
  ),
  permissioned: 'boolean',
  usable_roles: type('string[]').describe(
    'the roles the caller may connect as, by name; empty when not under roles',
  ),
  default_role: 'string',
  can_create_schema: type('boolean').describe(
    'whether the role the listing connected as may create schemas',
  ),
  creatable_schemas: type('string[]').describe(
    'the schemas the role the listing connected as may create in',
  ),
  migrations_enabled: type('boolean').describe(
    'whether its schema is kept as versioned migrations, which a change made with plain SQL would bypass',
  ),
}).configure({ ref: 'DataTableTables' })

export type DataTableTables = typeof DataTableTablesSchema.infer

export const DataTableTableSchemaSchema = type({
  datatable_name: 'string',
  schema_name: 'string',
  table_name: 'string',
  columns: type({
    '[string]': type('string').describe("Compact type: 'type[?][=default]' where ? means nullable"),
  }).describe('Columns in this table: column_name -> compact_type'),
}).configure({ ref: 'DataTableTableSchema' })

export type DataTableTableSchema = typeof DataTableTableSchemaSchema.infer

export const DynamicInputDataSchema = type({
  entrypoint_function: type('string').describe(
    'Name of the function to execute for dynamic select',
  ),
  'args?': type({}).describe('Arguments to pass to the function'),
  runnable_ref: type(
    type({
      source: "'deployed'",
      path: type('string').describe('Path to the deployed script or flow'),
      runnable_kind: RunnableKindSchema,
    }),
  ).or(
    type({
      source: "'inline'",
      code: type('string').describe('Code content for inline execution'),
      'language?': ScriptLangSchema,
    }),
  ),
}).configure({ ref: 'DynamicInputData' })

export type DynamicInputData = typeof DynamicInputDataSchema.infer

export const WindmillLargeFileSchema = type({ s3: 'string' }).configure({
  ref: 'WindmillLargeFile',
})

export type WindmillLargeFile = typeof WindmillLargeFileSchema.infer

export const StorageFolderSchema = type({
  prefix: type('string').describe("Full key prefix of the folder, ending with '/'"),
  name: type('string').describe("Last path segment, without the trailing '/'"),
}).configure({ ref: 'StorageFolder' })

export type StorageFolder = typeof StorageFolderSchema.infer

export const StorageFileSchema = type({
  key: 'string',
  name: 'string',
  'size?': 'number.integer',
  'last_modified?': 'string',
}).configure({ ref: 'StorageFile' })

export type StorageFile = typeof StorageFileSchema.infer

export const WindmillFileMetadataSchema = type({
  'mime_type?': 'string',
  'size_in_bytes?': 'number.integer',
  'last_modified?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'expires?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'version_id?': 'string',
}).configure({ ref: 'WindmillFileMetadata' })

export type WindmillFileMetadata = typeof WindmillFileMetadataSchema.infer

export const WindmillFilePreviewSchema = type({
  'msg?': 'string',
  'content?': 'string',
  content_type: "'RawText' | 'Csv' | 'Parquet' | 'Unknown'",
}).configure({ ref: 'WindmillFilePreview' })

export type WindmillFilePreview = typeof WindmillFilePreviewSchema.infer

export const S3ResourceSchema = type({
  bucket: 'string',
  region: 'string',
  endPoint: 'string',
  useSSL: 'boolean',
  'accessKey?': 'string',
  'secretKey?': 'string',
  pathStyle: 'boolean',
}).configure({ ref: 'S3Resource' })

export type S3Resource = typeof S3ResourceSchema.infer

export const AutoPullModeSchema = type("'auto' | 'webhook' | 'polling'").configure({
  ref: 'AutoPullMode',
})

export type AutoPullMode = typeof AutoPullModeSchema.infer

export const AutoPullStatusSchema = type({
  'synced_sha?': 'string',
  at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'job_id?': 'string.uuid',
  success: 'boolean',
  'error?': 'string',
}).configure({ ref: 'AutoPullStatus' })

export type AutoPullStatus = typeof AutoPullStatusSchema.infer

export const AutoPullSettingsSchema = type({
  enabled: 'boolean',
  'mode?': AutoPullModeSchema,
  'poll_interval_s?': 'number.integer',
  'sync_forks?': 'boolean',
  'webhook_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'webhook_secret?': 'string',
  'webhook_url?': 'string',
  'webhook_error?': 'string',
  'webhook_verified_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The webhook_id a delivery from the host last arrived for. Polling relaxes to about every 10 minutes only while it matches webhook_id. Set by the server.',
    ),
  'last_synced_sha?': type({ '[string]': 'string' }),
  'last_pull_status?': AutoPullStatusSchema,
  'enabled_by?': type('string').describe(
    'Email of the admin automatic pulls apply changes as. Set by the server when the settings are saved.',
  ),
}).configure({ ref: 'AutoPullSettings' })

export type AutoPullSettings = typeof AutoPullSettingsSchema.infer

export const GitCredentialStatusSchema = type({
  provider: "'gitlab'",
  'token_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'expires_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('absent for a non-expiring token'),
  'scopes?': 'string[]',
  rotatable: type('boolean').describe('whether this workspace renews the credential itself'),
  checked_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'error?': 'string',
})
  .describe("server-owned, what the repo's own credential reports about itself")
  .configure({ ref: 'GitCredentialStatus' })

export type GitCredentialStatus = typeof GitCredentialStatusSchema.infer

export const GitRepositorySettingsSchema = type({
  'script_path?': 'string',
  git_repo_resource_path: 'string',
  'use_individual_branch?': 'boolean',
  'group_by_folder?': 'boolean',
  'collapsed?': 'boolean',
  'settings?': type({
    'include_path?': 'string[]',
    'include_type?': type(GitSyncObjectTypeSchema).array(),
    'exclude_path?': 'string[]',
    'extra_include_path?': 'string[]',
  }),
  'exclude_types_override?': type(GitSyncObjectTypeSchema).array(),
  'auto_pull?': AutoPullSettingsSchema,
  'promotion_open_prs?': 'boolean',
  'fork_open_prs?': 'boolean',
  'ai_review_prs?': type('boolean').describe(
    "review every pull request against the tracked branch with the workspace's AI",
  ),
  'open_pr_error?': type('string').describe(
    'server-owned, last failure opening a PR for a deploy branch of this repo',
  ),
  'credential?': GitCredentialStatusSchema,
}).configure({ ref: 'GitRepositorySettings' })

export type GitRepositorySettings = typeof GitRepositorySettingsSchema.infer

export const WorkspaceGitSyncSettingsSchema = type({
  'repositories?': type(GitRepositorySettingsSchema).array(),
}).configure({ ref: 'WorkspaceGitSyncSettings' })

export type WorkspaceGitSyncSettings = typeof WorkspaceGitSyncSettingsSchema.infer

export const WorkspaceDeployUISettingsSchema = type({
  'include_path?': 'string[]',
  'include_type?': type(GitSyncObjectTypeSchema).array(),
}).configure({ ref: 'WorkspaceDeployUISettings' })

export type WorkspaceDeployUISettings = typeof WorkspaceDeployUISettingsSchema.infer

export const RemoteDeployTargetSchema = type({
  base_url: type('string').describe('root URL of the remote Windmill instance, without /api'),
  workspace_id: type('string').describe('workspace on the remote instance that deploys land in'),
}).configure({ ref: 'RemoteDeployTarget' })

export type RemoteDeployTarget = typeof RemoteDeployTargetSchema.infer

export const RemoteDeployConnectionSchema = type({
  remote_email: type('string').describe('identity the stored token has on the remote instance'),
  proxy_key: type('string').describe(
    'goes in every proxy URL, `/w/{workspace}/remote_deploy/proxy/{proxy_key}/{route}`',
  ),
  connected_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'RemoteDeployConnection' })

export type RemoteDeployConnection = typeof RemoteDeployConnectionSchema.infer

export const RemoteDeployStatusSchema = type({
  'target?': RemoteDeployTargetSchema,
  'connection?': RemoteDeployConnectionSchema,
}).configure({ ref: 'RemoteDeployStatus' })

export type RemoteDeployStatus = typeof RemoteDeployStatusSchema.infer

export const WorkspaceDefaultScriptsSchema = type({
  'order?': 'string[]',
  'hidden?': 'string[]',
  'default_script_content?': type({ '[string]': 'string' }),
}).configure({ ref: 'WorkspaceDefaultScripts' })

export type WorkspaceDefaultScripts = typeof WorkspaceDefaultScriptsSchema.infer

export const GitlabProjectSchema = type({
  path_with_namespace: type('string').describe(
    "nested group path plus project name, which is also GitLab's project id",
  ),
  http_url_to_repo: 'string',
  'default_branch?': 'string',
})
  .describe('a GitLab project a token can sync, as the resource form needs it')
  .configure({ ref: 'GitlabProject' })

export type GitlabProject = typeof GitlabProjectSchema.infer

export const MetricMetadataSchema = type({ id: 'string', 'name?': 'string' }).configure({
  ref: 'MetricMetadata',
})

export type MetricMetadata = typeof MetricMetadataSchema.infer

export const ScalarMetricSchema = type({
  'metric_id?': 'string',
  value: 'number',
  id: 'unknown',
}).configure({ ref: 'ScalarMetric' })

export type ScalarMetric = typeof ScalarMetricSchema.infer

export const MetricDataPointSchema = type({
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  value: 'number',
}).configure({ ref: 'MetricDataPoint' })

export type MetricDataPoint = typeof MetricDataPointSchema.infer

export const TimeseriesMetricSchema = type({
  'metric_id?': 'string',
  values: type(MetricDataPointSchema).array(),
  id: 'unknown',
}).configure({ ref: 'TimeseriesMetric' })

export type TimeseriesMetric = typeof TimeseriesMetricSchema.infer

export const RawScriptForDependenciesSchema = type({
  raw_code: 'string',
  path: 'string',
  language: ScriptLangSchema,
}).configure({ ref: 'RawScriptForDependencies' })

export type RawScriptForDependencies = typeof RawScriptForDependenciesSchema.infer

export const ConcurrencyGroupSchema = type({
  concurrency_key: 'string',
  total_running: 'number',
}).configure({ ref: 'ConcurrencyGroup' })

export type ConcurrencyGroup = typeof ConcurrencyGroupSchema.infer

export const ExtendedJobsSchema = type({
  jobs: type(JobSchema).array(),
  obscured_jobs: type(ObscuredJobSchema).array(),
  'omitted_obscured_jobs?': type('boolean').describe(
    'Obscured jobs omitted for security because of too specific filtering',
  ),
}).configure({ ref: 'ExtendedJobs' })

export type ExtendedJobs = typeof ExtendedJobsSchema.infer

export const ExportedUserSchema = type({
  email: 'string',
  'password_hash?': 'string',
  super_admin: 'boolean',
  verified: 'boolean',
  'name?': 'string',
  'company?': 'string',
  first_time_user: 'boolean',
  'username?': 'string',
}).configure({ ref: 'ExportedUser' })

export type ExportedUser = typeof ExportedUserSchema.infer

export const GlobalSettingSchema = type({ name: 'string', value: 'unknown' }).configure({
  ref: 'GlobalSetting',
})

export type GlobalSetting = typeof GlobalSettingSchema.infer

export const InstanceConfigSchema = type({
  'global_settings?': type('unknown').describe(
    'Global settings keyed by setting name. Known fields include base_url, license_key, retention_period_secs, smtp_settings, otel, etc. Unknown fields are preserved as-is.\n',
  ),
  'worker_configs?': type({ '[string]': 'unknown' }).describe(
    'Worker group configurations keyed by group name (e.g. "default", "gpu"). Each value contains worker_tags, init_bash, autoscaling, etc.\n',
  ),
})
  .describe('Unified instance configuration combining global settings and worker group configs')
  .configure({ ref: 'InstanceConfig' })

export type InstanceConfig = typeof InstanceConfigSchema.infer

export const ConfigSchema = type({ name: 'string', 'config?': type({}) }).configure({
  ref: 'Config',
})

export type Config = typeof ConfigSchema.infer

export const ExportedInstanceGroupSchema = type({
  name: 'string',
  'summary?': 'string',
  'emails?': 'string[]',
  'id?': 'string',
  'scim_display_name?': 'string',
  'external_id?': 'string',
  'instance_role?': "'superadmin' | 'devops' | null",
}).configure({ ref: 'ExportedInstanceGroup' })

export type ExportedInstanceGroup = typeof ExportedInstanceGroupSchema.infer

export const JobSearchHitSchema = type({ 'dancer?': 'string' }).configure({ ref: 'JobSearchHit' })

export type JobSearchHit = typeof JobSearchHitSchema.infer

export const LogSearchHitSchema = type({
  ts: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('timestamp of the log line itself, not of the file containing it'),
  host: 'string',
  level: "'TRACE' | 'DEBUG' | 'INFO' | 'WARN' | 'ERROR'",
  'target?': type('string | null').describe('the tracing target that emitted the line'),
  message: 'string',
  file_path: type('string').describe('the log file the line came from'),
  line_no: type('number.integer').describe('offset of the line within its file'),
}).configure({ ref: 'LogSearchHit' })

export type LogSearchHit = typeof LogSearchHitSchema.infer

export const AutoscalingEventSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'worker_group?': 'string',
  'event_type?': 'string',
  'desired_workers?': 'number.integer',
  'reason?': 'string',
  'applied_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'AutoscalingEvent' })

export type AutoscalingEvent = typeof AutoscalingEventSchema.infer

export const AutoscalingDecisionSchema = type({
  recorded_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  worker_count: 'number.integer',
  'occupancy_rate_15s?': 'number | null',
  'occupancy_rate_5m?': 'number | null',
  'occupancy_rate_30m?': 'number | null',
  jobs_waiting: type({ '[string]': 'number.integer' }),
  decision: 'string',
}).configure({ ref: 'AutoscalingDecision' })

export type AutoscalingDecision = typeof AutoscalingDecisionSchema.infer

export const AutoscalingDiagnosticsSchema = type({
  'recording_until?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'recording_started_by?': 'string | null',
  decision_count: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  decisions: type(AutoscalingDecisionSchema).array(),
}).configure({ ref: 'AutoscalingDiagnostics' })

export type AutoscalingDiagnostics = typeof AutoscalingDiagnosticsSchema.infer

export const CriticalAlertSchema = type({
  'id?': type('number.integer').describe('Unique identifier for the alert'),
  'alert_type?': type('string').describe('Type of alert (e.g., critical_error)'),
  'message?': type('string').describe('The message content of the alert'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time when the alert was created'),
  'acknowledged?': type('boolean | null').describe(
    'Acknowledgment status of the alert, can be true, false, or null if not set',
  ),
  'workspace_id?': type('string | null').describe(
    'Workspace id if the alert is in the scope of a workspace',
  ),
}).configure({ ref: 'CriticalAlert' })

export type CriticalAlert = typeof CriticalAlertSchema.infer

export const CaptureTriggerKindSchema = type(
  "'webhook' | 'http' | 'websocket' | 'kafka' | 'default_email' | 'nats' | 'postgres' | 'sqs' | 'mqtt' | 'amqp' | 'gcp' | 'azure' | 'email'",
).configure({ ref: 'CaptureTriggerKind' })

export type CaptureTriggerKind = typeof CaptureTriggerKindSchema.infer

export const CaptureSchema = type({
  trigger_kind: CaptureTriggerKindSchema,
  main_args: 'unknown',
  preprocessor_args: 'unknown',
  id: 'number.integer',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'Capture' })

export type Capture = typeof CaptureSchema.infer

export const CaptureConfigSchema = type({
  'trigger_config?': 'unknown',
  trigger_kind: CaptureTriggerKindSchema,
  'error?': 'string',
  'last_server_ping?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'CaptureConfig' })

export type CaptureConfig = typeof CaptureConfigSchema.infer

export const RoleCapabilitiesPatchSchema = type({
  'code?': 'boolean',
  'flows?': AuthorLevelSchema,
  'apps?': AuthorLevelSchema,
  'manage_schedules?': 'boolean',
  'manage_triggers?': 'boolean',
  'run?': 'boolean',
  'fork?': 'boolean',
  'visibility?': type({ '[string]': 'boolean' }),
})
  .describe('A partial RoleCapabilities; an unset key falls through to the layer below.')
  .configure({ ref: 'RoleCapabilitiesPatch' })

export type RoleCapabilitiesPatch = typeof RoleCapabilitiesPatchSchema.infer

export const RoleDefinitionSchema = type({
  name: 'string',
  'label?': 'string',
  'capabilities?': RoleCapabilitiesPatchSchema,
})
  .describe('One entry of the `workspace_roles` instance setting.')
  .configure({ ref: 'RoleDefinition' })

export type RoleDefinition = typeof RoleDefinitionSchema.infer

export const RoleOverrideSchema = type({
  'label?': 'string',
  'capabilities?': RoleCapabilitiesPatchSchema,
}).configure({ ref: 'RoleOverride' })

export type RoleOverride = typeof RoleOverrideSchema.infer

export const RoleOverridesSchema = type({ '[string]': RoleOverrideSchema })
  .describe(
    "A workspace's overrides keyed by role name; a name the instance does not define adds a workspace-only role (EE).",
  )
  .configure({ ref: 'RoleOverrides' })

export type RoleOverrides = typeof RoleOverridesSchema.infer

export const EffectiveRoleSchema = type({
  name: 'string',
  label: 'string',
  capabilities: RoleCapabilitiesSchema,
  source: "'instance' | 'workspace'",
  overridden: 'boolean',
}).configure({ ref: 'EffectiveRole' })

export type EffectiveRole = typeof EffectiveRoleSchema.infer

export const WorkspaceRolesSchema = type({
  roles: type(EffectiveRoleSchema).array(),
  overrides: RoleOverridesSchema,
  custom_roles_enabled: type('boolean').describe(
    'Whether this workspace may add roles of its own.',
  ),
  'my_role?': 'string | null',
  my_capabilities: RoleCapabilitiesSchema,
}).configure({ ref: 'WorkspaceRoles' })

export type WorkspaceRoles = typeof WorkspaceRolesSchema.infer

export const DeployEventKindSchema = type("'write' | 'delete' | 'rename_from'")
  .describe(
    'What a deploy event did to the path it is recorded against: `write` (the path holds an item\nafter the event), `delete` (it does not), or `rename_from` (the path was vacated by a rename\nto another path). Create and update are not distinguished. Omitted when no such event has\nbeen recorded for that side, which counts as no evidence.\n',
  )
  .configure({ ref: 'DeployEventKind' })

export type DeployEventKind = typeof DeployEventKindSchema.infer

export const DeployEventOriginSchema = type("'authored' | 'sync'")
  .describe(
    'Who caused a deploy event: `authored` (written in that workspace by the requester) or `sync`\n(applied there by a git-sync pull or a workspace-to-workspace deploy). Only an authored\nremoval is evidence that the workspace dropped the item on purpose. Omitted when no such\nevent has been recorded for that side.\n',
  )
  .configure({ ref: 'DeployEventOrigin' })

export type DeployEventOrigin = typeof DeployEventOriginSchema.infer

export const WorkspaceItemDiffSchema = type({
  kind: type
    .enumerated(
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
    )
    .describe('Type of the item'),
  path: type('string').describe('Path of the item in the workspace'),
  ahead: type('number.integer').describe('Number of versions source is ahead of target'),
  behind: type('number.integer').describe('Number of versions source is behind target'),
  has_changes: type('boolean').describe('Whether the item has any differences'),
  exists_in_source: type('boolean').describe('If the item exists in the source workspace'),
  exists_in_fork: type('boolean').describe('If the item exists in the fork workspace'),
  'fork_last_event_kind?': DeployEventKindSchema,
  'fork_last_event_origin?': DeployEventOriginSchema,
  'source_last_event_kind?': DeployEventKindSchema,
  'source_last_event_origin?': DeployEventOriginSchema,
}).configure({ ref: 'WorkspaceItemDiff' })

export type WorkspaceItemDiff = typeof WorkspaceItemDiffSchema.infer

export const CompareSummarySchema = type({
  total_diffs: type('number.integer').describe('Total number of items with differences'),
  total_ahead: type('number.integer').describe('Total number of ahead changes'),
  total_behind: type('number.integer').describe('Total number of behind changes'),
  scripts_changed: type('number.integer').describe('Number of scripts with differences'),
  flows_changed: type('number.integer').describe('Number of flows with differences'),
  apps_changed: type('number.integer').describe('Number of apps with differences'),
  resources_changed: type('number.integer').describe('Number of resources with differences'),
  variables_changed: type('number.integer').describe('Number of variables with differences'),
  resource_types_changed: type('number.integer').describe(
    'Number of resource types with differences',
  ),
  folders_changed: type('number.integer').describe('Number of folders with differences'),
  schedules_changed: type('number.integer').describe('Number of schedules with differences'),
  triggers_changed: type('number.integer').describe(
    'Number of triggers with differences (sum across all trigger kinds)',
  ),
  datatable_migrations_changed: type('number.integer').describe(
    'Number of data table migrations with differences',
  ),
  conflicts: type('number.integer').describe(
    'Number of items that are both ahead and behind (conflicts)',
  ),
}).configure({ ref: 'CompareSummary' })

export type CompareSummary = typeof CompareSummarySchema.infer

export const HiddenItemSchema = type({
  kind: type('string').describe('Type of the hidden item'),
  path: type('string').describe('Path of the hidden item'),
}).configure({ ref: 'HiddenItem' })

export type HiddenItem = typeof HiddenItemSchema.infer

export const HiddenItemsSummarySchema = type({
  total: type('number.integer').describe('Total number of hidden items on this side'),
  by_kind: type({ '[string]': 'number.integer' }).describe(
    'Count of hidden items keyed by item kind (always populated)',
  ),
  items: type(HiddenItemSchema)
    .array()
    .describe(
      'Kind and path of each hidden item; only populated when the caller is an admin of the relevant side (empty otherwise)',
    ),
}).configure({ ref: 'HiddenItemsSummary' })

export type HiddenItemsSummary = typeof HiddenItemsSummarySchema.infer

export const WorkspaceComparisonSchema = type({
  all_ahead_items_visible: type('boolean').describe(
    'All items with changes ahead are visible by the user of the request.',
  ),
  all_behind_items_visible: type('boolean').describe(
    'All items with changes behind are visible by the user of the request.',
  ),
  skipped_comparison: type('boolean').describe(
    'Whether the comparison was skipped. This happens with old forks that where not being kept track of',
  ),
  diffs: type(WorkspaceItemDiffSchema)
    .array()
    .describe('List of differences found between workspaces'),
  summary: CompareSummarySchema.describe('Summary statistics of the comparison'),
  hidden_ahead: HiddenItemsSummarySchema.describe(
    'Ahead items excluded from `diffs` because they are not visible to the caller',
  ),
  hidden_behind: HiddenItemsSummarySchema.describe(
    'Behind items excluded from `diffs` because they are not visible to the caller',
  ),
  'full_scan_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'For a pair outside the fork lineage, when its candidate set was last seeded by an explicit full scan. Absent when the pair has never been scanned (an empty `diffs` then says nothing about whether the workspaces agree) or when the pair is a lineage pair, which the tally keeps current.',
  ),
}).configure({ ref: 'WorkspaceComparison' })

export type WorkspaceComparison = typeof WorkspaceComparisonSchema.infer

export const ChannelInfoSchema = type({
  channel_id: type('string').describe('The unique identifier of the channel'),
  channel_name: type('string').describe('The display name of the channel'),
  tenant_id: type('string').describe('The Microsoft Teams tenant identifier'),
  service_url: type('string').describe('The service URL for the channel'),
}).configure({ ref: 'ChannelInfo' })

export type ChannelInfo = typeof ChannelInfoSchema.infer

export const TeamInfoSchema = type({
  team_id: type('string').describe('The unique identifier of the Microsoft Teams team'),
  team_name: type('string').describe('The display name of the Microsoft Teams team'),
  channels: type(ChannelInfoSchema).array().describe('List of channels within the team'),
}).configure({ ref: 'TeamInfo' })

export type TeamInfo = typeof TeamInfoSchema.infer

export const GithubInstallationsSchema = type(
  type({
    'workspace_id?': 'string',
    installation_id: 'number',
    account_id: 'string',
    repositories: type(type({ name: 'string', url: 'string' })).array(),
    total_count: type('number').describe(
      'Total number of repositories available for this installation',
    ),
    per_page: type('number').describe('Number of repositories loaded per page'),
    'error?': type('string').describe('Error message if token retrieval failed'),
    'github_base_url?': type('string | null').describe(
      'Set for self-managed (GHES) installs. Cloud installs omit this field.',
    ),
    'provisioned_by_admin?': type('boolean').describe(
      'True when the installation was assigned by the instance super-admin from instance settings. Workspace admins cannot remove these.',
    ),
  }),
)
  .array()
  .configure({ ref: 'GithubInstallations' })

export type GithubInstallations = typeof GithubInstallationsSchema.infer

export const WorkspaceGithubInstallationSchema = type({
  account_id: 'string',
  installation_id: 'number',
}).configure({ ref: 'WorkspaceGithubInstallation' })

export type WorkspaceGithubInstallation = typeof WorkspaceGithubInstallationSchema.infer

export const S3ObjectSchema = type({
  s3: 'string',
  'filename?': 'string',
  'storage?': 'string',
  'presigned?': 'string',
}).configure({ ref: 'S3Object' })

export type S3Object = typeof S3ObjectSchema.infer

export const TeamsChannelSchema = type({
  team_id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Microsoft Teams team ID'),
  team_name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Microsoft Teams team name'),
  channel_id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Microsoft Teams channel ID'),
  channel_name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Microsoft Teams channel name'),
}).configure({ ref: 'TeamsChannel' })

export type TeamsChannel = typeof TeamsChannelSchema.infer

export const AssetProgressSchema = type({
  asset_kind: AssetKindSchema,
  asset_path: 'string',
  status: "'running' | 'materialized' | 'failed'",
  'row_count?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  'error?': 'string | null',
}).configure({ ref: 'AssetProgress' })

export type AssetProgress = typeof AssetProgressSchema.infer

export const MaterializedPartitionSchema = type({
  asset_kind: AssetKindSchema,
  asset_path: 'string',
  partition: 'string',
  status: "'running' | 'materialized' | 'failed'",
  'snapshot_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  'row_count?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  'job_id?': 'string.uuid | null',
  materialized_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'error?': 'string | null',
}).configure({ ref: 'MaterializedPartition' })

export type MaterializedPartition = typeof MaterializedPartitionSchema.infer

export const PartitionsInRangeSchema = type({
  producer_path: type('string').describe(
    'the pipeline script that materializes the asset (managed `// materialize` target, or a partitioned writer using the SDK helpers) — the runnable a backfill launches',
  ),
  partition_kind: "'daily' | 'hourly' | 'weekly' | 'monthly' | 'dynamic'",
  partitions: type(
    type({ partition: 'string', status: "'missing' | 'running' | 'materialized' | 'failed'" }),
  ).array(),
}).configure({ ref: 'PartitionsInRange' })

export type PartitionsInRange = typeof PartitionsInRangeSchema.infer

export const AssetSchemaVersionSchema = type({
  version: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  columns: type(type({ name: 'string', type: 'string' })).array(),
  'snapshot_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  'job_id?': 'string.uuid | null',
  captured_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'AssetSchemaVersion' })

export type AssetSchemaVersion = typeof AssetSchemaVersionSchema.infer

export const AssetSchema = type({ path: 'string', kind: AssetKindSchema }).configure({
  ref: 'Asset',
})

export type Asset = typeof AssetSchema.infer

export const DataMetricSchema = type({
  script_path: type('string').describe(
    'The declaring script, and the path reads are authorized against',
  ),
  table_path: type('string').describe(
    'Canonical scheme-less DuckLake path, `<lake>/<schema>.<table>` (schema defaults to `main`)',
  ),
  kind: "'measure' | 'dimension'",
  name: 'string',
  expr: 'string',
  'filter?': type('string').describe("Row predicate from a measure's trailing `where`"),
})
  .describe(
    "One `// measure` or `// dimension` declaration, as catalogued from the\nscript that materializes the table. `expr` and `filter` are the author's\nown SQL: a reader renders a measure as `expr` plus, when `filter` is set,\na trailing `FILTER (WHERE filter)`.\n",
  )
  .configure({ ref: 'DataMetric' })

export type DataMetric = typeof DataMetricSchema.infer

export const ContractWarningSchema = type({
  kind: "'missing_column' | 'missing_lineage_source' | 'missing_relationship_column' | 'relationship_type_mismatch' | 'missing_measure_column' | 'missing_dimension_column' | 'non_aggregate_measure' | 'suppressed'",
  asset_path: 'string',
  'column?': 'string',
  'expected_type?': 'string',
  'found_type?': 'string',
  'schema_version?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'captured_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  message: 'string',
})
  .describe(
    "One save-time schema-contract warning: a consumer reference that does\nnot match the referenced asset's latest captured schema.\n`schema_version`/`captured_at` identify the capture the check ran\nagainst (as-of the producer's last run, not its latest save).\n",
  )
  .configure({ ref: 'ContractWarning' })

export type ContractWarning = typeof ContractWarningSchema.infer

export const VolumeSchema = type({
  name: 'string',
  size_bytes: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  file_count: 'number.integer',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  created_by: 'string',
  'updated_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'last_used_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'extra_perms?': 'unknown',
}).configure({ ref: 'Volume' })

export type Volume = typeof VolumeSchema.infer

export const ProtectionRuleKindSchema = type(
  "'DisableDirectDeployment' | 'DisableWorkspaceForking' | 'RestrictDeployToDeployers' | 'RestrictAnonymousAppDeployment' | 'RestrictPublicRunSharing' | 'RestrictGuestAppDeployment' | 'RequireIsolatedForks' | 'RequireSso'",
).configure({ ref: 'ProtectionRuleKind' })

export type ProtectionRuleKind = typeof ProtectionRuleKindSchema.infer

export const ProtectionRulesSchema = type(ProtectionRuleKindSchema)
  .array()
  .describe('Configuration of protection restrictions')
  .configure({ ref: 'ProtectionRules' })

export type ProtectionRules = typeof ProtectionRulesSchema.infer

export const RuleBypasserGroupsSchema = type('string[]')
  .describe('Groups that can bypass this ruleset')
  .configure({ ref: 'RuleBypasserGroups' })

export type RuleBypasserGroups = typeof RuleBypasserGroupsSchema.infer

export const RuleBypasserUsersSchema = type('string[]')
  .describe('Users that can bypass this ruleset')
  .configure({ ref: 'RuleBypasserUsers' })

export type RuleBypasserUsers = typeof RuleBypasserUsersSchema.infer

export const ForkRoleMappingSchema = type({ '[string]': 'string' })
  .describe(
    'Role a member of this workspace gets in a fork of it, keyed by the role it holds here. Unmapped roles carry over unchanged; where two rulesets map the same role, the first by name wins. On update, omitting it leaves the stored mapping unchanged.',
  )
  .configure({ ref: 'ForkRoleMapping' })

export type ForkRoleMapping = typeof ForkRoleMappingSchema.infer

export const ProtectionRulesetSchema = type({
  name: type('string').describe('Unique name for the protection rule'),
  'workspace_id?': 'string',
  rules: ProtectionRulesSchema,
  bypass_groups: RuleBypasserGroupsSchema,
  bypass_users: RuleBypasserUsersSchema,
  'fork_role_mapping?': ForkRoleMappingSchema,
})
  .describe('A workspace protection rule defining restrictions and bypass permissions')
  .configure({ ref: 'ProtectionRuleset' })

export type ProtectionRuleset = typeof ProtectionRulesetSchema.infer

export const GuestEntrySchema = type({ workspace_id: 'string', app_path: 'string' })
  .describe('What a signed-out visitor needs to start a guest sign-in.')
  .configure({ ref: 'GuestEntry' })

export type GuestEntry = typeof GuestEntrySchema.infer

export const DeploymentRequestEligibleDeployerSchema = type({
  username: 'string',
  email: 'string',
  is_admin: 'boolean',
}).configure({ ref: 'DeploymentRequestEligibleDeployer' })

export type DeploymentRequestEligibleDeployer = typeof DeploymentRequestEligibleDeployerSchema.infer

export const DeploymentRequestAssigneeSchema = type({
  username: 'string',
  email: 'string',
}).configure({ ref: 'DeploymentRequestAssignee' })

export type DeploymentRequestAssignee = typeof DeploymentRequestAssigneeSchema.infer

export const DeploymentRequestCommentSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'parent_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  author: 'string',
  author_email: 'string',
  body: 'string',
  'anchor_kind?': 'string | null',
  'anchor_path?': 'string | null',
  obsolete: 'boolean',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'DeploymentRequestComment' })

export type DeploymentRequestComment = typeof DeploymentRequestCommentSchema.infer

export const DeploymentRequestSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  source_workspace_id: 'string',
  fork_workspace_id: 'string',
  requested_by: 'string',
  requested_by_email: 'string',
  requested_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  assignees: type(DeploymentRequestAssigneeSchema).array(),
  comments: type(DeploymentRequestCommentSchema).array(),
}).configure({ ref: 'DeploymentRequest' })

export type DeploymentRequest = typeof DeploymentRequestSchema.infer

export const QuotaInfoSchema = type({
  used: 'number.integer',
  limit: 'number.integer',
  prunable: 'number.integer',
}).configure({ ref: 'QuotaInfo' })

export type QuotaInfo = typeof QuotaInfoSchema.infer

export const NativeServiceNameSchema = type("'nextcloud' | 'google' | 'github'").configure({
  ref: 'NativeServiceName',
})

export type NativeServiceName = typeof NativeServiceNameSchema.infer

export const NativeTriggerSchema = type({
  external_id: type('string').describe('The unique identifier from the external service'),
  workspace_id: type('string').describe('The workspace this trigger belongs to'),
  service_name: NativeServiceNameSchema,
  script_path: type('string').describe('The path to the script or flow that will be triggered'),
  is_flow: type('boolean').describe(
    'Whether the trigger targets a flow (true) or a script (false)',
  ),
  service_config: type('unknown').describe(
    'Configuration for the trigger including event_type and service_config',
  ),
  'error?': type('string | null').describe('Error message if the trigger is in an error state'),
  'summary?': type('string | null').describe('Short summary to be displayed when listed'),
  enabled: type('boolean').describe('Whether the trigger starts a job when it fires'),
  'connection_path?': type('string | null').describe(
    'Path of the connection the trigger acts through on the external service',
  ),
})
  .describe('A native trigger stored in Windmill')
  .configure({ ref: 'NativeTrigger' })

export type NativeTrigger = typeof NativeTriggerSchema.infer

export const NativeTriggerWithExternalSchema = type({
  external_id: type('string').describe('The unique identifier from the external service'),
  workspace_id: type('string').describe('The workspace this trigger belongs to'),
  service_name: NativeServiceNameSchema,
  script_path: type('string').describe('The path to the script or flow that will be triggered'),
  is_flow: type('boolean').describe(
    'Whether the trigger targets a flow (true) or a script (false)',
  ),
  service_config: type('unknown').describe(
    'Configuration for the trigger including event_type and service_config',
  ),
  'error?': type('string | null').describe('Error message if the trigger is in an error state'),
  'summary?': type('string | null').describe('Short summary to be displayed when listed'),
  enabled: type('boolean').describe('Whether the trigger starts a job when it fires'),
  'connection_path?': type('string | null').describe(
    'Path of the connection the trigger acts through on the external service',
  ),
  external_data: type('unknown | null').describe(
    'Configuration data from the external service. Null when the service has no such API, or when it could not be read — see external_error.',
  ),
  'external_error?': type('string | null').describe(
    'Why the external service configuration could not be read. When set, external_data is null and the configuration Windmill stored is returned instead.',
  ),
})
  .describe('Full trigger response containing both Windmill data and external service data')
  .configure({ ref: 'NativeTriggerWithExternal' })

export type NativeTriggerWithExternal = typeof NativeTriggerWithExternalSchema.infer

export const WorkspaceOAuthConfigSchema = type({
  client_id: type('string').describe('The OAuth client ID for the workspace'),
  client_secret: type('string').describe('The OAuth client secret for the workspace'),
  base_url: type('string.url').describe('The base URL of the workspace'),
  'redirect_uri?': type('string.url').describe(
    'The redirect URI registered on the OAuth app. Absent for an app saved before it was stored, which uses the workspace settings page.',
  ),
}).configure({ ref: 'WorkspaceOAuthConfig' })

export type WorkspaceOAuthConfig = typeof WorkspaceOAuthConfigSchema.infer

export const WorkspaceIntegrationsSchema = type({
  service_name: NativeServiceNameSchema,
  'oauth_data?': type(WorkspaceOAuthConfigSchema).or('null'),
}).configure({ ref: 'WorkspaceIntegrations' })

export type WorkspaceIntegrations = typeof WorkspaceIntegrationsSchema.infer

export const WebhookRequestTypeSchema = type("'async' | 'sync'")
  .describe('The type of webhook request (define possible values here)')
  .configure({ ref: 'WebhookRequestType' })

export type WebhookRequestType = typeof WebhookRequestTypeSchema.infer

export const WebhookEventSchema = type({
  type: "'webhook'",
  request_type: WebhookRequestTypeSchema,
}).configure({ ref: 'WebhookEvent' })

export type WebhookEvent = typeof WebhookEventSchema.infer

export const NativeTriggerDataSchema = type({
  script_path: type('string').describe('The path to the script or flow that will be triggered'),
  is_flow: type('boolean').describe(
    'Whether the trigger targets a flow (true) or a script (false)',
  ),
  service_config: type('unknown').describe(
    'Service-specific configuration (e.g., event types, filters)',
  ),
  'summary?': type('string | null').describe('Short summary to be displayed when listed'),
  'enabled?': type('boolean').describe(
    "Whether the trigger starts a job when it fires. Honoured on create only, so a trigger can be registered already paused; an update ignores it and setenabled is the only way to change an existing trigger's state. Defaults to true.",
  ),
  'connection_path?': type('string | null').describe(
    "Path of the connection the trigger acts through. Honoured on create only; an update keeps the trigger's connection. When omitted on create, the caller's only usable connection for the service is used.",
  ),
})
  .describe('Data for creating or updating a native trigger')
  .configure({ ref: 'NativeTriggerData' })

export type NativeTriggerData = typeof NativeTriggerDataSchema.infer

export const NativeTriggerConnectionSchema = type({
  path: type('string').describe('Path of the resource and variable holding the connection'),
  'owner?': type('string | null').describe(
    'Username of whoever connected the account, when the caller can read its resource',
  ),
  workspace: type('boolean').describe(
    'Whether this is the workspace connection, which every member may use',
  ),
  'scopes?': type('string[] | null').describe(
    'Scopes the account was connected with; absent when unknown',
  ),
  'missing_scopes?': type('string[] | null').describe(
    "Scopes the service's triggers need that the account lacks; absent when unknown",
  ),
})
  .describe('An account connected for native triggers, stored as an OAuth resource')
  .configure({ ref: 'NativeTriggerConnection' })

export type NativeTriggerConnection = typeof NativeTriggerConnectionSchema.infer

export const CreateTriggerResponseSchema = type({
  external_id: type('string').describe(
    'The external ID of the created trigger from the external service',
  ),
})
  .describe('Response returned when a native trigger is created')
  .configure({ ref: 'CreateTriggerResponse' })

export type CreateTriggerResponse = typeof CreateTriggerResponseSchema.infer

export const SyncResultSchema = type({
  already_in_sync: 'boolean',
  added_count: 'number.integer',
  added_triggers: 'string[]',
  total_external: 'number.integer',
  total_windmill: 'number.integer',
}).configure({ ref: 'SyncResult' })

export type SyncResult = typeof SyncResultSchema.infer

export const NextCloudEventTypeSchema = type({
  id: 'string',
  name: 'string',
  'description?': 'string',
  'category?': 'string',
  path: 'string',
}).configure({ ref: 'NextCloudEventType' })

export type NextCloudEventType = typeof NextCloudEventTypeSchema.infer

export const GoogleCalendarEntrySchema = type({
  id: 'string',
  summary: 'string',
  'primary?': 'boolean',
}).configure({ ref: 'GoogleCalendarEntry' })

export type GoogleCalendarEntry = typeof GoogleCalendarEntrySchema.infer

export const GoogleDriveFileSchema = type({
  id: 'string',
  name: 'string',
  mime_type: 'string',
  'is_folder?': 'boolean',
}).configure({ ref: 'GoogleDriveFile' })

export type GoogleDriveFile = typeof GoogleDriveFileSchema.infer

export const GoogleDriveFilesResponseSchema = type({
  files: type(GoogleDriveFileSchema).array(),
  'next_page_token?': 'string',
}).configure({ ref: 'GoogleDriveFilesResponse' })

export type GoogleDriveFilesResponse = typeof GoogleDriveFilesResponseSchema.infer

export const SharedDriveEntrySchema = type({ id: 'string', name: 'string' }).configure({
  ref: 'SharedDriveEntry',
})

export type SharedDriveEntry = typeof SharedDriveEntrySchema.infer

export const GithubRepoEntrySchema = type({
  full_name: 'string',
  name: 'string',
  owner: 'string',
  private: 'boolean',
}).configure({ ref: 'GithubRepoEntry' })

export type GithubRepoEntry = typeof GithubRepoEntrySchema.infer

export const HubProjectSlugSchema = type('string')
  .and(/^[a-z0-9][a-z0-9-]*[a-z0-9]$/)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
  .describe(
    'hub project slug (3-50 chars, lowercase alphanumeric and hyphens, no leading/trailing hyphen)',
  )
  .configure({ ref: 'HubProjectSlug' })

export type HubProjectSlug = typeof HubProjectSlugSchema.infer

export const PublishDraftBodySchema = type({
  slug: HubProjectSlugSchema,
  name: 'string',
  summary: 'string',
  'readme?': 'string',
}).configure({ ref: 'PublishDraftBody' })

export type PublishDraftBody = typeof PublishDraftBodySchema.infer

export const PublishScriptBodySchema = type({
  summary: 'string',
  app: 'string',
  'description?': 'string',
  'kind?': 'string',
  content: 'string',
  language: 'string',
  'schema?': type({}),
  'lockfile?': 'string',
  'path?': 'string',
  'source_path?': 'string',
  project_slug: HubProjectSlugSchema,
}).configure({ ref: 'PublishScriptBody' })

export type PublishScriptBody = typeof PublishScriptBodySchema.infer

export const PublishFlowInnerSchema = type({
  summary: 'string',
  'description?': 'string',
  value: type({}),
  'schema?': type({}),
}).configure({ ref: 'PublishFlowInner' })

export type PublishFlowInner = typeof PublishFlowInnerSchema.infer

export const PublishFlowBodySchema = type({
  flow: PublishFlowInnerSchema,
  apps: 'string[]',
  'path?': 'string',
  'source_path?': 'string',
  project_slug: HubProjectSlugSchema,
}).configure({ ref: 'PublishFlowBody' })

export type PublishFlowBody = typeof PublishFlowBodySchema.infer

export const PublishAppBodySchema = type({
  app: type({}),
  apps: 'string[]',
  'description?': 'string',
  summary: 'string',
  'path?': 'string',
  'source_path?': 'string',
  project_slug: HubProjectSlugSchema,
}).configure({ ref: 'PublishAppBody' })

export type PublishAppBody = typeof PublishAppBodySchema.infer

export const PublishRawAppBodySchema = type({
  raw: 'string',
  apps: 'string[]',
  'description?': 'string',
  summary: 'string',
  'path?': 'string',
  'source_path?': 'string',
  project_slug: HubProjectSlugSchema,
}).configure({ ref: 'PublishRawAppBody' })

export type PublishRawAppBody = typeof PublishRawAppBodySchema.infer

export const RecordingBodySchema = type({
  'recording?': type({}),
  project_slug: HubProjectSlugSchema,
}).configure({ ref: 'RecordingBody' })

export type RecordingBody = typeof RecordingBodySchema.infer

export const PipelineRecordingBodySchema = type({ 'recording?': type({}) }).configure({
  ref: 'PipelineRecordingBody',
})

export type PipelineRecordingBody = typeof PipelineRecordingBodySchema.infer

export const ProjectLogoBodySchema = type({
  logo: type(
    type({
      b64: type('string').describe('base64-encoded image bytes (decoded size max 512KB)'),
      mime: "'image/png' | 'image/svg+xml'",
    }),
  )
    .or('null')
    .describe("the logo to set, or null to clear the project's current logo"),
}).configure({ ref: 'ProjectLogoBody' })

export type ProjectLogoBody = typeof ProjectLogoBodySchema.infer

export const PublishResourceTypeBodySchema = type({
  name: 'string',
  'schema?': type({}),
  'description?': 'string',
  project_slug: HubProjectSlugSchema,
}).configure({ ref: 'PublishResourceTypeBody' })

export type PublishResourceTypeBody = typeof PublishResourceTypeBodySchema.infer

export const PublishResourceBodySchema = type({
  path: 'string',
  resource_type: 'string',
}).configure({ ref: 'PublishResourceBody' })

export type PublishResourceBody = typeof PublishResourceBodySchema.infer

export const PublishResourcesBodySchema = type({
  resources: type(PublishResourceBodySchema).array(),
  project_slug: HubProjectSlugSchema,
}).configure({ ref: 'PublishResourcesBody' })

export type PublishResourcesBody = typeof PublishResourcesBodySchema.infer

export const PublishTriggerBodySchema = type({
  path: 'string',
  kind: 'string',
  'summary?': 'string | null',
  'description?': 'string | null',
  config: type({}),
  'script_ask_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  'flow_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
}).configure({ ref: 'PublishTriggerBody' })

export type PublishTriggerBody = typeof PublishTriggerBodySchema.infer

export const PublishTriggersBodySchema = type({
  triggers: type(PublishTriggerBodySchema).array(),
  project_slug: HubProjectSlugSchema,
}).configure({ ref: 'PublishTriggersBody' })

export type PublishTriggersBody = typeof PublishTriggersBodySchema.infer

export const PublishMigrationBodySchema = type({
  datatable_name: 'string',
  sql: 'string',
  'sql_down?': type('string').describe('defaults to an empty string when omitted'),
  enabled: 'boolean',
})
  .describe('one best-effort data table migration attached to a project (per data table)')
  .configure({ ref: 'PublishMigrationBody' })

export type PublishMigrationBody = typeof PublishMigrationBodySchema.infer

export const PublishMigrationsBodySchema = type({
  migrations: type(PublishMigrationBodySchema).array(),
  project_slug: HubProjectSlugSchema,
}).configure({ ref: 'PublishMigrationsBody' })

export type PublishMigrationsBody = typeof PublishMigrationsBodySchema.infer

export const GetDraftParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const IncludeDraftOnlyParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const IdParamsSchema = resolver(type('string'))
export const KeyParamsSchema = resolver(type('string'))
export const DangerouslyRevealSecretsParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const WorkspaceIdParamsSchema = resolver(type('string'))
export const SkipCiTestsParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const TablePreviewS3ResourcePathParamsSchema = resolver(type('string'))
export const TablePreviewCsvHasHeaderParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const TablePreviewFiltersParamsSchema = resolver(type('string'))
export const HubPublishFolderParamsSchema = resolver(type('string'))
export const PublicationNameParamsSchema = resolver(type('string'))
export const VersionIdParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
      ? Number(data)
      : Number.NaN
    return Number.isFinite(value) ? value : ctx.error('a number')
  }),
)
export const TokenParamsSchema = resolver(type('string'))
export const AccountIdParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const ClientNameParamsSchema = resolver(type('string'))
export const ScriptPathParamsSchema = resolver(type('string'))
export const ScriptHashParamsSchema = resolver(type('string'))
export const JobIdParamsSchema = resolver(type('string.uuid'))
export const PathParamsSchema = resolver(type('string'))
export const GcpProjectIdParamsSchema = resolver(type('string'))
export const S3SigParamsSchema = resolver(type('string'))
export const S3ExpParamsSchema = resolver(type('string'))
export const CustomPathParamsSchema = resolver(type('string'))
export const SdkConsentParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const PathIdParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const PathVersionParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const NameParamsSchema = resolver(type('string'))
export const PageParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const PerPageParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const JobTriggerKindParamsSchema = resolver(type('string'))
export const OrderDescParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const CreatedByParamsSchema = resolver(type('string'))
export const LabelParamsSchema = resolver(type('string'))
export const WorkerParamsSchema = resolver(type('string'))
export const ParentJobParamsSchema = resolver(type('string.uuid'))
export const WorkerTagParamsSchema = resolver(type('string'))
export const CacheTtlParamsSchema = resolver(type('string'))
export const RunRetryParamsSchema = resolver(type('string'))
export const NewJobIdParamsSchema = resolver(type('string.uuid'))
export const IncludeHeaderParamsSchema = resolver(type('string'))
export const QueueLimitParamsSchema = resolver(type('string'))
export const SkipPreprocessorParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const PayloadParamsSchema = resolver(type('string'))
export const ScriptStartPathParamsSchema = resolver(type('string'))
export const SchedulePathParamsSchema = resolver(type('string'))
export const TriggerPathParamsSchema = resolver(type('string'))
export const ScriptExactPathParamsSchema = resolver(type('string'))
export const ScriptExactHashParamsSchema = resolver(type('string'))
export const CreatedBeforeParamsSchema = resolver(
  type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const CreatedAfterParamsSchema = resolver(
  type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const StartedBeforeParamsSchema = resolver(
  type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const StartedAfterParamsSchema = resolver(
  type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const BeforeParamsSchema = resolver(
  type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const CompletedBeforeParamsSchema = resolver(
  type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const CompletedAfterParamsSchema = resolver(
  type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const CreatedAfterQueueParamsSchema = resolver(
  type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const CreatedBeforeQueueParamsSchema = resolver(
  type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const SuccessParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const ScheduledForBeforeNowParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const SuspendedParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const RunningParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const AllowWildcardsParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const ArgsFilterParamsSchema = resolver(type('string'))
export const TagParamsSchema = resolver(type('string'))
export const ResultFilterParamsSchema = resolver(type('string'))
export const AfterParamsSchema = resolver(
  type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const UsernameParamsSchema = resolver(type('string'))
export const OperationParamsSchema = resolver(type('string'))
export const ResourceNameParamsSchema = resolver(type('string'))
export const ActionKindParamsSchema = resolver(type("'Create' | 'Update' | 'Delete' | 'Execute'"))
export const JobKindsParamsSchema = resolver(type('string'))
export const RunnableIdParamsSchema = resolver(type('string'))
export const RunnableTypeQueryParamsSchema = resolver(RunnableTypeSchema)
export const InputIdParamsSchema = resolver(type('string'))
export const GetStartedParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const ConcurrencyIdParamsSchema = resolver(type('string'))
export const RunnableKindParamsSchema = resolver(type("'script' | 'flow'"))

export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
export const CookieAuthSecurityScheme = { type: 'apiKey', in: 'cookie', name: 'token' }
