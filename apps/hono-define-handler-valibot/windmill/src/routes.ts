import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AssetKindSchema = v.picklist([
  's3object',
  'resource',
  'ducklake',
  'datatable',
  'volume',
  'dbt',
])

export type AssetKind = v.InferOutput<typeof AssetKindSchema>

export const DbtAssetProvenanceSchema = v.pipe(
  v.object({
    unique_id: v.pipe(
      v.string(),
      v.description("dbt's own node id, e.g. `model.jaffle_shop.customers`."),
    ),
    resource_type: v.picklist(['model', 'snapshot', 'seed', 'source']),
    materialized: v.optional(
      v.pipe(
        v.string(),
        v.description("dbt's own word (`table`, `view`, `incremental`, `snapshot`)."),
      ),
    ),
    materialize_strategy: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The Windmill write strategy it maps to, absent for `view` and `ephemeral`, which have none.',
        ),
      ),
    ),
    tags: v.optional(v.array(v.string())),
    description: v.optional(v.string()),
    data_tests: v.optional(
      v.array(
        v.object({
          kind: v.pipe(
            v.string(),
            v.description(
              "One of the four generic tests, or a package test's namespaced name (`dbt_utils.accepted_range`).",
            ),
          ),
          column: v.optional(v.string()),
          args: v.optional(v.any()),
          severity: v.optional(
            v.pipe(
              v.string(),
              v.description("Lowercased. dbt's severity decides whether a failure fails the run."),
            ),
          ),
        }),
      ),
    ),
    columns: v.optional(
      v.pipe(
        v.any(),
        v.description(
          'Declared column metadata (name -> description) — what `manifest.json` carries, which is only the columns an author wrote down. Omitted when the caller cannot read the script.',
        ),
      ),
    ),
    column_schema: v.optional(
      v.pipe(
        v.array(
          v.object({
            name: v.string(),
            type: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The declared type where `schema.yml` gives one, else the inferred one. Omitted when neither is known.',
                ),
              ),
            ),
          }),
        ),
        v.description(
          "Every column of the relation, typed and in the order the model produces them, from the engine's static analysis. Present only for a project that opted into it, and gated like `columns` and the model's SQL: a full column list is the shape of what the author wrote.",
        ),
      ),
    ),
    freshness: v.optional(
      v.pipe(
        v.any(),
        v.description("A source's declared freshness policy, for the staleness chip."),
      ),
    ),
    raw_code: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The model's SQL as written, at the deploy this graph belongs to. Omitted when the caller cannot read the script.",
        ),
      ),
    ),
    original_file_path: v.optional(
      v.pipe(
        v.string(),
        v.description('Its path inside the dbt project, e.g. `models/staging/stg_orders.sql`.'),
      ),
    ),
  }),
  v.description(
    'What dbt says about the model, snapshot, seed or source that produces (or, for a source, is read at) this relation. A dbt project is one runnable node with many model assets, so per-model metadata belongs here rather than on the script.',
  ),
)

export type DbtAssetProvenance = v.InferOutput<typeof DbtAssetProvenanceSchema>

export const AssetUsageKindSchema = v.picklist(['script', 'flow', 'job'])

export type AssetUsageKind = v.InferOutput<typeof AssetUsageKindSchema>

export const AssetUsageAccessTypeSchema = v.nullable(v.picklist(['r', 'w', 'rw']))

export type AssetUsageAccessType = v.InferOutput<typeof AssetUsageAccessTypeSchema>

export const AssetGraphSchema = v.object({
  assets: v.array(
    v.object({
      kind: AssetKindSchema,
      path: v.string(),
      fork_materialization: v.optional(
        v.pipe(
          v.picklist(['fork', 'deferred']),
          v.description(
            "Fork workspaces only — 'fork' when this ducklake asset was materialized in the fork itself, 'deferred' when reads fall back to the parent workspace's current table via a defer view. Omitted otherwise.",
          ),
        ),
      ),
      dbt: v.optional(DbtAssetProvenanceSchema),
    }),
  ),
  runnables: v.array(
    v.object({
      path: v.string(),
      usage_kind: AssetUsageKindSchema,
      in_pipeline: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'True iff the script is a pipeline member (deployed with `// pipeline`). Omitted when false.',
          ),
        ),
      ),
      macros: v.optional(
        v.pipe(
          v.array(
            v.object({
              name: v.string(),
              params: v.pipe(v.string(), v.description('verbatim parameter list')),
              is_table: v.boolean(),
            }),
          ),
          v.description(
            'Macros this script provides to the workspace registry (deployed `// macros` library). Omitted when empty.',
          ),
        ),
      ),
      dbt: v.optional(
        v.pipe(
          v.object({ model_count: v.pipe(v.number(), v.integer()) }),
          v.description(
            'Set on a `dbt` script, which owns a whole project rather than a single output. Omitted otherwise.',
          ),
        ),
      ),
    }),
  ),
  edges: v.array(
    v.object({
      runnable_path: v.string(),
      runnable_kind: AssetUsageKindSchema,
      asset_kind: AssetKindSchema,
      asset_path: v.string(),
      access_type: v.optional(AssetUsageAccessTypeSchema),
    }),
  ),
  triggers: v.array(
    v.union([
      v.pipe(
        v.object({
          trigger_kind: v.literal('asset'),
          asset_kind: AssetKindSchema,
          asset_path: v.string(),
          runnable_kind: AssetUsageKindSchema,
          runnable_path: v.string(),
        }),
        v.description('Asset trigger edge (`// on <asset>`)'),
      ),
      v.pipe(
        v.object({
          trigger_kind: v.picklist([
            'schedule',
            'email',
            'kafka',
            'mqtt',
            'nats',
            'postgres',
            'sqs',
            'gcp',
          ]),
          path: v.string(),
          runnable_kind: AssetUsageKindSchema,
          runnable_path: v.string(),
        }),
        v.description(
          "Native trigger edge (schedule, email, kafka, ...). `path` is the trigger row's path.",
        ),
      ),
    ]),
  ),
  macro_edges: v.optional(
    v.pipe(
      v.array(
        v.object({
          lib_path: v.string(),
          consumer_path: v.string(),
          macro_names: v.array(v.string()),
          via_use: v.boolean(),
        }),
      ),
      v.description(
        'Macro-library → consumer edges (deploy-recorded call detection plus `// use`). Omitted when empty.',
      ),
    ),
  ),
  test_edges: v.optional(
    v.pipe(
      v.array(
        v.object({
          producer_kind: AssetUsageKindSchema,
          producer_path: v.string(),
          runnable_kind: AssetUsageKindSchema,
          runnable_path: v.string(),
          asset_kind: AssetKindSchema,
          asset_path: v.string(),
        }),
      ),
      v.description(
        'Ordering-only "must-run-after" edges — a `// data_test relationships` (or custom test reading a pipeline asset) requires the referenced asset\'s producer to run before the tested script. Not a data-consumption edge; fed into the cascade topo-sort so cold runs order correctly. Omitted when empty.',
      ),
    ),
  ),
  dbt_edges: v.optional(
    v.pipe(
      v.array(v.object({ from_asset_path: v.string(), to_asset_path: v.string() })),
      v.description(
        "`ref()` lineage BETWEEN two dbt models, in the terms the canvas draws — the relations, not dbt's node ids. Without it every model hangs off the one dbt runnable and the project reads as a flat fan-out. Omitted when empty.",
      ),
    ),
  ),
  dbt_snapshot_job: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        "The job whose own snapshot the dbt half was resolved from, when one was asked for and found. A run page polls the graph while its job runs, because a dynamic descriptor's snapshot is written mid-run, and this is what tells it to stop. Omitted when the answer came from the version's deployed graph.",
      ),
    ),
  ),
  dbt_graph_ingested_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'When the dbt half on screen was parsed, for a graph pinned to a job. What the dbt editor labels its provenance with — "parsed from the editor at 14:32" against "as of last deploy" — since the two are drawn identically and the ambiguity would otherwise just move into the editor. Omitted for the unpinned workspace graph, which spans every project and so has no one time.',
      ),
    ),
  ),
})

export type AssetGraph = v.InferOutput<typeof AssetGraphSchema>

export const DbtColumnLineageSchema = v.pipe(
  v.object({
    edges: v.array(
      v.object({
        from_asset_path: v.string(),
        from_column: v.string(),
        to_asset_path: v.string(),
        to_column: v.string(),
        kind: v.pipe(
          v.string(),
          v.description(
            "dbt's own word for how the value travelled — `copy` (passthrough) or `mod` (transformed). Not an enum: the engine treats the set as open.",
          ),
        ),
      }),
    ),
    truncated: v.pipe(
      v.boolean(),
      v.description(
        'The component reaches further than `edges`, which holds the part nearest the asked-for relations. A trace that stops short is otherwise indistinguishable from one that ends.',
      ),
    ),
  }),
  v.description(
    "The direct column-to-column lineage the asked-for relations' columns sit in — the connected component around them — in the terms the canvas draws: relations and columns, never dbt's node ids.",
  ),
)

export type DbtColumnLineage = v.InferOutput<typeof DbtColumnLineageSchema>

export const UserDraftOverlaySchema = v.pipe(
  v.object({
    is_draft: v.boolean(),
    draft_saved_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    draft_base: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The deployed version the draft forked from, as text whatever the\nkind (script hash, flow version id, app version id). Compare to the\ndeployed head to tell a draft that is behind. Absent when there is\nno draft or it was never forked from a deploy.\n',
        ),
      ),
    ),
    no_deployed: v.optional(v.boolean()),
    draft: v.optional(v.any()),
    other_drafts_users: v.optional(
      v.pipe(
        v.array(
          v.object({
            username: v.optional(
              v.pipe(
                v.nullable(v.string()),
                v.description(
                  'Workspace username of the draft owner. `null` represents\nthe legacy workspace-level (NULL-email) row. Emails never\nleave the server.\n',
                ),
              ),
            ),
            draft_saved_at: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'When this user\'s draft was last saved (`draft.created_at`),\nsurfaced in the fork modal as "Last updated".\n',
              ),
            ),
          }),
        ),
        v.description(
          'Other workspace users (and the legacy NULL-email row, if any)\nwith a saved draft at the same path. Populated only on the\nauthed user\'s "get by path" responses for kinds the editor\nsurfaces a fork banner for (script, flow, app, raw_app).\nEmpty / omitted for kinds without that UI.\n',
        ),
      ),
    ),
  }),
  v.description(
    'Overlay fields added to every "get by path" response that accepts\nthe `get_draft` query parameter. The deployed payload is sent\nuntouched in the response body; the authed user\'s saved draft\nfor this path — whatever shape the editor wrote — is attached\nas the sibling `draft` field when `get_draft=true` and a draft\nexists. The frontend pairs the two to present diff / reset /\ndiscard UI; the server never merges them.\n\nWhen `no_deployed=true` there is no deployed row at this path —\nthe response body is a best-effort stand-in synthesized from\nthe draft, and only `draft` is canonical. Callers should disable\n"diff vs deployed" UI in that case.\n',
  ),
)

export type UserDraftOverlay = v.InferOutput<typeof UserDraftOverlaySchema>

export const UserDraftItemKindSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description(
    'Closed set of item kinds a user can autosave as a draft. Mirrors the\nPostgres `DRAFT_KIND` enum and the backend `UserDraftItemKind`.\n',
  ),
)

export type UserDraftItemKind = v.InferOutput<typeof UserDraftItemKindSchema>

export const DraftItemRefSchema = v.object({ kind: UserDraftItemKindSchema, path: v.string() })

export type DraftItemRef = v.InferOutput<typeof DraftItemRefSchema>

export const StaticTransformSchema = v.pipe(
  v.object({
    value: v.optional(
      v.pipe(
        v.any(),
        v.description("The static value. For resources, use format '$res:path/to/resource'"),
      ),
    ),
    type: v.literal('static'),
  }),
  v.description(
    "Static value passed directly to the step. Use for hardcoded values or resource references like '$res:path/to/resource'",
  ),
)

export type StaticTransform = v.InferOutput<typeof StaticTransformSchema>

export const JavascriptTransformSchema = v.pipe(
  v.object({
    expr: v.pipe(
      v.string(),
      v.description(
        'JavaScript expression returning the value. Available variables - results (object with all previous step results), flow_input (flow inputs), flow_input.iter (in loops)',
      ),
    ),
    type: v.literal('javascript'),
  }),
  v.description(
    "JavaScript expression evaluated at runtime. Can reference previous step results via 'results.step_id' or flow inputs via 'flow_input.property'. Inside for loops, use 'flow_input.iter.value' for the current iteration value (in while loops it equals 'flow_input.iter.index')",
  ),
)

export type JavascriptTransform = v.InferOutput<typeof JavascriptTransformSchema>

export const AiTransformSchema = v.pipe(
  v.object({ type: v.literal('ai') }),
  v.description(
    'Value resolved by the AI runtime for this input. The AI engine decides how to satisfy the parameter.',
  ),
)

export type AiTransform = v.InferOutput<typeof AiTransformSchema>

export const InputTransformSchema = v.pipe(
  v.union([
    v.intersect([StaticTransformSchema, v.object({ type: v.literal('static') })]),
    v.intersect([JavascriptTransformSchema, v.object({ type: v.literal('javascript') })]),
    v.intersect([AiTransformSchema, v.object({ type: v.literal('ai') })]),
  ]),
  v.description(
    'Maps input parameters for a step. Can be a static value or a JavaScript expression that references previous results or flow inputs',
  ),
)

export type InputTransform = v.InferOutput<typeof InputTransformSchema>

export const RawScriptSchema = v.pipe(
  v.object({
    input_transforms: v.pipe(
      v.record(v.string(), InputTransformSchema),
      v.description(
        "Map of parameter names to their values (static or JavaScript expressions). These become the script's input arguments",
      ),
    ),
    content: v.pipe(
      v.string(),
      v.description("The script source code. Should export a 'main' function"),
    ),
    language: v.pipe(
      v.picklist([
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
      ]),
      v.description('Programming language for this script'),
    ),
    path: v.optional(v.pipe(v.string(), v.description('Optional path for saving this script'))),
    lock: v.optional(v.pipe(v.string(), v.description('Lock file content for dependencies'))),
    type: v.literal('rawscript'),
    tag: v.optional(v.pipe(v.string(), v.description('Worker group tag for execution routing'))),
    concurrent_limit: v.optional(
      v.pipe(v.number(), v.description('Maximum concurrent executions of this script')),
    ),
    concurrency_time_window_s: v.optional(
      v.pipe(v.number(), v.description('Time window for concurrent_limit')),
    ),
    on_concurrency_limit: v.optional(
      v.pipe(
        v.picklist(['queue', 'fail']),
        v.description(
          'What a run of this step does when its concurrency limit is reached. `queue` (default) re-queues it to a later slot, `fail` ends it immediately as failed.',
        ),
      ),
    ),
    custom_concurrency_key: v.optional(
      v.pipe(v.string(), v.description('Custom key for grouping concurrent executions')),
    ),
    is_trigger: v.optional(
      v.pipe(
        v.boolean(),
        v.description('If true, this script is a trigger that can start the flow'),
      ),
    ),
    assets: v.optional(
      v.pipe(
        v.array(
          v.object({
            path: v.pipe(v.string(), v.description('Path to the asset')),
            kind: v.pipe(
              v.picklist(['s3object', 'resource', 'ducklake', 'datatable', 'volume', 'dbt']),
              v.description('Type of asset'),
            ),
            access_type: v.optional(
              v.pipe(
                v.nullable(v.picklist(['r', 'w', 'rw'])),
                v.description('Access level for this asset'),
              ),
            ),
            alt_access_type: v.optional(
              v.pipe(
                v.nullable(v.picklist(['r', 'w', 'rw'])),
                v.description('Alternative access level'),
              ),
            ),
          }),
        ),
        v.description('External resources this script accesses (S3 objects, resources, etc.)'),
      ),
    ),
  }),
  v.description(
    "Inline script with code defined directly in the flow. Use 'bun' as default language if unspecified. The script receives arguments from input_transforms",
  ),
)

export type RawScript = v.InferOutput<typeof RawScriptSchema>

export const PathScriptSchema = v.pipe(
  v.object({
    input_transforms: v.pipe(
      v.record(v.string(), InputTransformSchema),
      v.description(
        "Map of parameter names to their values (static or JavaScript expressions). These become the script's input arguments",
      ),
    ),
    path: v.pipe(
      v.string(),
      v.description("Path to the script in the workspace (e.g., 'f/scripts/send_email')"),
    ),
    hash: v.optional(
      v.pipe(v.string(), v.description('Optional specific version hash of the script to use')),
    ),
    type: v.literal('script'),
    tag_override: v.optional(
      v.pipe(v.string(), v.description("Override the script's default worker group tag")),
    ),
    is_trigger: v.optional(
      v.pipe(
        v.boolean(),
        v.description('If true, this script is a trigger that can start the flow'),
      ),
    ),
  }),
  v.description(
    'Reference to an existing script by path. Use this when calling a previously saved script instead of writing inline code',
  ),
)

export type PathScript = v.InferOutput<typeof PathScriptSchema>

export const PathFlowSchema = v.pipe(
  v.object({
    input_transforms: v.pipe(
      v.record(v.string(), InputTransformSchema),
      v.description(
        "Map of parameter names to their values (static or JavaScript expressions). These become the subflow's input arguments",
      ),
    ),
    path: v.pipe(
      v.string(),
      v.description("Path to the flow in the workspace (e.g., 'f/flows/process_user')"),
    ),
    tag_override: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Override the subflow's worker group tag. Its steps run on this tag unless the subflow sets preserve_step_tags",
        ),
      ),
    ),
    type: v.literal('flow'),
  }),
  v.description(
    'Reference to an existing flow by path. Use this to call another flow as a subflow',
  ),
)

export type PathFlow = v.InferOutput<typeof PathFlowSchema>

export const IdentitySchema = v.pipe(
  v.object({
    type: v.literal('identity'),
    flow: v.optional(
      v.pipe(
        v.boolean(),
        v.description('If true, marks this as a flow identity (special handling)'),
      ),
    ),
  }),
  v.description(
    'Pass-through module that returns its input unchanged. Useful for flow structure or as a placeholder',
  ),
)

export type Identity = v.InferOutput<typeof IdentitySchema>

export const ProviderConfigSchema = v.pipe(
  v.object({
    kind: v.pipe(
      v.picklist([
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
      ]),
      v.description('Supported AI provider types'),
    ),
    resource: v.pipe(
      v.string(),
      v.description(
        "Resource reference in format '$res:{resource_path}' pointing to provider credentials",
      ),
    ),
    model: v.pipe(
      v.string(),
      v.description("Model identifier (e.g., 'gpt-4', 'claude-3-opus-20240229', 'gemini-pro')"),
    ),
    reasoning_effort: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Provider-native reasoning effort token (e.g. 'low', 'high', 'none') for models that support extended thinking. Optional; unset leaves the provider default.",
        ),
      ),
    ),
  }),
  v.description('Complete AI provider configuration with resource reference and model selection'),
)

export type ProviderConfig = v.InferOutput<typeof ProviderConfigSchema>

export const ProviderTransformSchema = v.pipe(
  v.union([
    v.pipe(
      v.object({ value: ProviderConfigSchema, type: v.literal('static') }),
      v.description('Static provider configuration passed directly to the AI agent'),
    ),
    v.intersect([JavascriptTransformSchema, v.object({ type: v.literal('javascript') })]),
    v.intersect([AiTransformSchema, v.object({ type: v.literal('ai') })]),
  ]),
  v.description(
    'Provider configuration - can be static (ProviderConfig), JavaScript expression, or AI-determined',
  ),
)

export type ProviderTransform = v.InferOutput<typeof ProviderTransformSchema>

export const MemoryConfigSchema = v.pipe(
  v.variant('kind', [
    v.pipe(v.object({ kind: v.literal('off') }), v.description('No conversation memory/context')),
    v.pipe(
      v.object({
        kind: v.literal('window'),
        context_length: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of most recent messages to load and store. 0 turns memory off.'),
        ),
      }),
      v.description(
        "Keeps the most recent messages of the memory named by the run's memory id (or the step's\n`memory_id`). Without a memory id the agent runs without memory.\n",
      ),
    ),
    v.pipe(
      v.object({
        kind: v.literal('compaction'),
        context_window: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Overrides the context window looked up from the model, in tokens. Only a model\nWindmill does not know needs one; those fall back to 128000.\n',
            ),
          ),
        ),
      }),
      v.description(
        "Keeps the whole memory named by the run's memory id (or the step's `memory_id`), replacing\nits older part with a summary as the conversation approaches the model's context window.\nWithout a memory id the agent runs without memory, and compaction bounds the run's own loop.\n",
      ),
    ),
    v.pipe(
      v.object({
        kind: v.literal('auto'),
        context_length: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Maximum number of messages to retain in context'),
          ),
        ),
        memory_id: v.optional(
          v.pipe(
            v.string(),
            v.description('Identifier for persistent memory across agent invocations'),
          ),
        ),
      }),
      v.description(
        "Deprecated, still read as it was written: the run's memory id, else the `memory_id` here.\nThe step's own `memory_id` is not read while this kind is set; switch the kind to `window`\nto use it. Without a `context_length`, or with 0, it is `off` and reads `previous_messages`.\n",
      ),
      v.metadata({ deprecated: true }),
    ),
    v.pipe(
      v.object({
        kind: v.literal('manual'),
        messages: v.array(
          v.pipe(
            v.object({ role: v.picklist(['user', 'assistant', 'system']), content: v.string() }),
            v.description('A single message in conversation history'),
          ),
        ),
      }),
      v.description(
        'Deprecated, still read as it was written. Move the step to `off` with `previous_messages` instead.',
      ),
      v.metadata({ deprecated: true }),
    ),
  ]),
  v.description(
    'Managed memory, stored by Windmill and replayed with each request. The memory is named by a memory id, see `memory_id`. While it is off, a step can supply its history in `previous_messages`.',
  ),
)

export type MemoryConfig = v.InferOutput<typeof MemoryConfigSchema>

export const AiDecisionSchema = v.pipe(
  v.object({
    input_transforms: v.pipe(
      v.object({
        provider: ProviderTransformSchema,
        state: v.pipe(
          InputTransformSchema,
          v.description(
            'What the questions are asked about: a string, an object or an array of strings.\nAn object with descriptive keys holding only what the questions need works best.\nExample: { message: flow_input.message, plan: results.a.plan }\n',
          ),
        ),
        questions: v.pipe(
          InputTransformSchema,
          v.description(
            "Object mapping each question name to { type, instructions, criteria }, where type is:\n- 'choice': criteria maps each option to its description (up to 255); the answer\n  has choice, probabilities and confidence\n- 'score': criteria is an ordered array of 2 to 10 level descriptions; the answer\n  has score, legend, probabilities and confidence\n- 'noul': yes/no, criteria optionally { true, false } descriptions; the answer has\n  noul, the probability of yes (0 to 1)\nExample: { intent: { type: 'choice', instructions: 'What does the customer want?',\ncriteria: { refund: 'Money back', bug: 'Something is broken' } } }\n",
          ),
        ),
      }),
      v.description('Input parameters for the decision mapped to their values'),
    ),
    type: v.literal('aidecision'),
    tag: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Worker group tag for execution routing. If not set, the step runs on the flow's tag (default `flow`)",
        ),
      ),
    ),
  }),
  v.description(
    "AI decision step: one call to a decision model (TypeSafe's Jev, Cloudflare's\nJev-compatible Clef, or OpenAI's or Gemini's Decisions API) that answers typed questions about a\nstate with calibrated probabilities, instead of generating text.\nPrefer it over an AI agent to classify, route, score or check something: it is fast,\ncheap and its answers are structured. Its result is { output: { <question name>: answer },\nmodel, usage }, so a later step reads e.g. results.<id>.output.intent.choice. To route on\nthe answers, follow it with a branchone whose branch exprs read\nresults.<id>.output.<question>.choice. Usable as an AI agent tool, where the calling agent\nsupplies the state.\n",
  ),
)

export type AiDecision = v.InferOutput<typeof AiDecisionSchema>

export const StopAfterIfSchema = v.pipe(
  v.object({
    skip_if_stopped: v.optional(
      v.pipe(
        v.boolean(),
        v.description('If true, following steps are skipped when this condition triggers'),
      ),
    ),
    expr: v.pipe(
      v.string(),
      v.description(
        "JavaScript expression evaluated after the module runs. Can use 'result' (step's result) or 'flow_input'. Return true to stop",
      ),
    ),
    error_message: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'Custom error message when stopping with an error. Mutually exclusive with skip_if_stopped. If set to a non-empty string, the flow stops with this error. If empty string, a default error message is used. If null or omitted, no error is raised.',
        ),
      ),
    ),
    error_include_result: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "When stopping with an error (error_message set), embed the stopping step's own result inside the raised error object (as error.result) instead of discarding it. The top-level result stays { error }. Defaults to false.",
        ),
      ),
    ),
  }),
  v.description('Early termination condition for a module'),
)

export type StopAfterIf = v.InferOutput<typeof StopAfterIfSchema>

export const RetrySchema = v.pipe(
  v.partial(
    v.object({
      constant: v.pipe(
        v.partial(
          v.object({
            attempts: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Number of retry attempts'),
            ),
            seconds: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Seconds to wait between retries'),
            ),
          }),
        ),
        v.description('Retry with constant delay between attempts'),
      ),
      exponential: v.pipe(
        v.partial(
          v.object({
            attempts: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Number of retry attempts'),
            ),
            multiplier: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Multiplier for exponential backoff'),
            ),
            seconds: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(1)),
              v.description(
                'Base of the exponential (seconds); the n-th retry waits multiplier × seconds^n, where n counts constant retries too',
              ),
            ),
            random_factor: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
              v.description('Random jitter percentage (0-100) to avoid thundering herd'),
            ),
          }),
        ),
        v.description(
          'Retry with exponential backoff: the n-th retry waits multiplier × seconds^n',
        ),
      ),
      retry_if: v.pipe(
        v.object({
          expr: v.pipe(
            v.string(),
            v.description(
              "JavaScript expression that returns true to retry. Has access to 'result' and 'error' variables",
            ),
          ),
        }),
        v.description('Conditional retry based on error or result'),
      ),
    }),
  ),
  v.description('Retry configuration for failed module executions'),
)

export type Retry = v.InferOutput<typeof RetrySchema>

type FlowModuleType = {
  id: string
  value: v.InferOutput<typeof FlowModuleValueSchema>
  stop_after_if?: v.InferOutput<typeof StopAfterIfSchema> | undefined
  stop_after_all_iters_if?: v.InferOutput<typeof StopAfterIfSchema> | undefined
  skip_if?: { expr: string } | undefined
  sleep?: v.InferOutput<typeof InputTransformSchema> | undefined
  cache_ttl?: number | undefined
  cache_ignore_s3_path?: boolean | undefined
  timeout?: v.InferOutput<typeof InputTransformSchema> | undefined
  delete_after_secs?: number | undefined
  summary?: string | undefined
  mock?:
    | {
        enabled?: boolean | undefined
        return_value?: { [key: string]: unknown } | undefined
        preview_only?: boolean | undefined
      }
    | undefined
  suspend?:
    | {
        required_events?: number | undefined
        timeout?: number | undefined
        resume_form?: { schema?: { [key: string]: unknown } | undefined } | undefined
        user_auth_required?: boolean | undefined
        user_groups_required?: v.InferOutput<typeof InputTransformSchema> | undefined
        self_approval_disabled?: boolean | undefined
        hide_cancel?: boolean | undefined
        continue_on_disapprove_timeout?: boolean | undefined
        skin?: 'detailed' | 'minimal' | undefined
        show_on_home?: boolean | undefined
      }
    | undefined
  priority?: number | undefined
  continue_on_error?: boolean | undefined
  job_token_scopes?: (string[] | null) | undefined
  retry?: v.InferOutput<typeof RetrySchema> | undefined
  debouncing?:
    | {
        debounce_delay_s?: number | undefined
        debounce_key?: string | undefined
        debounce_args_to_accumulate?: string[] | undefined
        max_total_debouncing_time?: number | undefined
        max_total_debounces_amount?: number | undefined
      }
    | undefined
}

export const FlowModuleSchema: v.GenericSchema<FlowModuleType> = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description(
        "Unique identifier for this step. Used to reference results via 'results.step_id'. Must be a valid identifier (alphanumeric, underscore, hyphen)",
      ),
    ),
    value: v.lazy(() => FlowModuleValueSchema),
    stop_after_if: v.optional(
      v.pipe(
        StopAfterIfSchema,
        v.description('Early termination condition evaluated after this step completes'),
      ),
    ),
    stop_after_all_iters_if: v.optional(
      v.pipe(
        StopAfterIfSchema,
        v.description(
          'For loops only - early termination condition evaluated after all iterations complete',
        ),
      ),
    ),
    skip_if: v.optional(
      v.pipe(
        v.object({
          expr: v.pipe(
            v.string(),
            v.description(
              "JavaScript expression that returns true to skip. Can use 'flow_input' or 'results.<step_id>'",
            ),
          ),
        }),
        v.description('Conditionally skip this step based on previous results or flow inputs'),
      ),
    ),
    sleep: v.optional(
      v.pipe(
        InputTransformSchema,
        v.description(
          'Delay after this step completes, before the next step starts (in seconds or as expression)',
        ),
      ),
    ),
    cache_ttl: v.optional(
      v.pipe(v.number(), v.description("Cache duration in seconds for this step's results")),
    ),
    cache_ignore_s3_path: v.optional(v.boolean()),
    timeout: v.optional(
      v.pipe(
        InputTransformSchema,
        v.description('Maximum execution time in seconds (static value or expression)'),
      ),
    ),
    delete_after_secs: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "If set, delete the step's args, result and logs after this many seconds following job completion",
        ),
      ),
    ),
    summary: v.optional(
      v.pipe(v.string(), v.description('Short description of what this step does')),
    ),
    mock: v.optional(
      v.pipe(
        v.partial(
          v.object({
            enabled: v.pipe(
              v.boolean(),
              v.description('If true, return mock value instead of executing'),
            ),
            return_value: v.pipe(v.any(), v.description('Value to return when mocked')),
            preview_only: v.pipe(
              v.boolean(),
              v.description(
                'If true, the mock applies only to runs started as a flow preview (from the editor, and every job under it, subflows included). Absent or false, it applies to every run.',
              ),
            ),
          }),
        ),
        v.description('Mock configuration for testing without executing the actual step'),
      ),
    ),
    suspend: v.optional(
      v.pipe(
        v.partial(
          v.object({
            required_events: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Number of approvals required before continuing'),
            ),
            timeout: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Timeout in seconds before auto-continuing or canceling'),
            ),
            resume_form: v.pipe(
              v.partial(
                v.object({
                  schema: v.pipe(v.object({}), v.description('JSON Schema for the resume form')),
                }),
              ),
              v.description('Form schema for collecting input when resuming'),
            ),
            user_auth_required: v.pipe(
              v.boolean(),
              v.description('If true, only authenticated users can approve'),
            ),
            user_groups_required: v.pipe(
              InputTransformSchema,
              v.description('Expression or list of groups that can approve'),
            ),
            self_approval_disabled: v.pipe(
              v.boolean(),
              v.description('If true, the user who started the flow cannot approve'),
            ),
            hide_cancel: v.pipe(
              v.boolean(),
              v.description('If true, hide the cancel button on the approval form'),
            ),
            continue_on_disapprove_timeout: v.pipe(
              v.boolean(),
              v.description('If true, continue flow on timeout instead of canceling'),
            ),
            skin: v.pipe(
              v.picklist(['detailed', 'minimal']),
              v.description(
                "How the approval request is presented, on the approval page and in Slack/Teams approval messages. 'detailed' (used when unset) shows the flow details (arguments, graph, approvers); 'minimal' shows only the request: the step description, form and approve/reject actions",
              ),
            ),
            show_on_home: v.pipe(
              v.boolean(),
              v.description(
                'If true, a run waiting on this step is listed on the Home page of each user who can approve it. Leave unset when the approval request is sent through another channel (Slack, Discord, email), so it does not sit there unanswered',
              ),
            ),
          }),
        ),
        v.description('Configuration for approval/resume steps that wait for user input'),
      ),
    ),
    priority: v.optional(
      v.pipe(
        v.number(),
        v.description('Execution priority for this step (higher numbers run first)'),
      ),
    ),
    continue_on_error: v.optional(
      v.pipe(v.boolean(), v.description('If true, flow continues even if this step fails')),
    ),
    job_token_scopes: v.optional(
      v.pipe(
        v.nullable(v.array(v.string())),
        v.description(
          "Scopes the token of this step's jobs is restricted to (domain:action[:resource], e.g. oidc:write), on top of the flow's own restriction: a step can only narrow it. Applies to everything the step runs (loop and branch bodies, AI agent tools).",
        ),
      ),
    ),
    retry: v.optional(v.pipe(RetrySchema, v.description('Retry configuration if this step fails'))),
    debouncing: v.optional(
      v.pipe(
        v.partial(
          v.object({
            debounce_delay_s: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description("Delay in seconds to debounce this step's executions across flow runs"),
            ),
            debounce_key: v.pipe(
              v.string(),
              v.description(
                'Expression to group debounced executions. Supports $workspace and $args[name]. Default: $workspace/flow/<flow_path>-<step_id>',
              ),
            ),
            debounce_args_to_accumulate: v.pipe(
              v.array(v.string()),
              v.description('Array-type arguments to accumulate across debounced executions'),
            ),
            max_total_debouncing_time: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Maximum total time in seconds before forced execution'),
            ),
            max_total_debounces_amount: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Maximum number of debounces before forced execution'),
            ),
          }),
        ),
        v.description('Debounce configuration for this step (EE only)'),
      ),
    ),
  }),
  v.description('A single step in a flow. Can be a script, subflow, loop, or branch'),
)

export type FlowModule = v.InferOutput<typeof FlowModuleSchema>

type FlowModuleValueType =
  | v.InferOutput<typeof RawScriptSchema>
  | v.InferOutput<typeof PathScriptSchema>
  | v.InferOutput<typeof PathFlowSchema>
  | v.InferOutput<typeof ForloopFlowSchema>
  | v.InferOutput<typeof WhileloopFlowSchema>
  | v.InferOutput<typeof BranchOneSchema>
  | v.InferOutput<typeof BranchAllSchema>
  | v.InferOutput<typeof IdentitySchema>
  | v.InferOutput<typeof AiAgentSchema>
  | v.InferOutput<typeof AiDecisionSchema>

export const FlowModuleValueSchema: v.GenericSchema<FlowModuleValueType> = v.pipe(
  v.union([
    v.intersect([RawScriptSchema, v.object({ type: v.literal('rawscript') })]),
    v.intersect([PathScriptSchema, v.object({ type: v.literal('script') })]),
    v.intersect([PathFlowSchema, v.object({ type: v.literal('flow') })]),
    v.intersect([v.lazy(() => ForloopFlowSchema), v.object({ type: v.literal('forloopflow') })]),
    v.intersect([
      v.lazy(() => WhileloopFlowSchema),
      v.object({ type: v.literal('whileloopflow') }),
    ]),
    v.intersect([v.lazy(() => BranchOneSchema), v.object({ type: v.literal('branchone') })]),
    v.intersect([v.lazy(() => BranchAllSchema), v.object({ type: v.literal('branchall') })]),
    v.intersect([IdentitySchema, v.object({ type: v.literal('identity') })]),
    v.intersect([v.lazy(() => AiAgentSchema), v.object({ type: v.literal('aiagent') })]),
    v.intersect([AiDecisionSchema, v.object({ type: v.literal('aidecision') })]),
  ]),
  v.description(
    'The actual implementation of a flow step. Can be a script (inline or referenced), subflow, loop, branch, or special module type',
  ),
)

export type FlowModuleValue = v.InferOutput<typeof FlowModuleValueSchema>

type ForloopFlowType = {
  modules: v.InferOutput<typeof FlowModuleSchema>[]
  iterator: v.InferOutput<typeof InputTransformSchema>
  skip_failures: boolean
  failure_threshold?: v.InferOutput<typeof InputTransformSchema> | undefined
  type: 'forloopflow'
  parallel?: boolean | undefined
  parallelism?: v.InferOutput<typeof InputTransformSchema> | undefined
  squash?: boolean | undefined
  iteration_label?: v.InferOutput<typeof InputTransformSchema> | undefined
}

export const ForloopFlowSchema: v.GenericSchema<ForloopFlowType> = v.pipe(
  v.object({
    modules: v.pipe(
      v.array(v.lazy(() => FlowModuleSchema)),
      v.description(
        "Steps to execute for each iteration. These can reference the iteration value via 'flow_input.iter.value'",
      ),
    ),
    iterator: v.pipe(
      InputTransformSchema,
      v.description(
        "JavaScript expression that returns an array to iterate over. Can reference 'results.step_id' or 'flow_input'",
      ),
    ),
    skip_failures: v.pipe(
      v.boolean(),
      v.description(
        "If true, iteration failures don't stop the loop. Failed iterations return null",
      ),
    ),
    failure_threshold: v.optional(
      v.pipe(
        InputTransformSchema,
        v.description(
          "With skip_failures, the loop fails with an error named 'FailureThresholdReached' as soon as this many iterations have failed. Static number or expression (e.g. 'Math.ceil(flow_input.targets.length * 0.1)' for a percentage), evaluated once when the loop starts. A sequential loop stops at the iteration that reaches it. A parallel loop cancels the iterations no worker has picked up yet, including those held back by parallelism, while iterations already picked up finish; set parallelism to bound how many are in flight when the threshold is reached",
        ),
      ),
    ),
    type: v.literal('forloopflow'),
    parallel: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'If true, iterations run concurrently (faster for I/O-bound operations). Use with parallelism to control concurrency',
        ),
      ),
    ),
    parallelism: v.optional(
      v.pipe(
        InputTransformSchema,
        v.description(
          'Maximum number of concurrent iterations when parallel=true. Limits resource usage. Can be static number or expression',
        ),
      ),
    ),
    squash: v.optional(v.boolean()),
    iteration_label: v.optional(
      v.pipe(
        InputTransformSchema,
        v.description(
          "Optional expression evaluated once per iteration into the label the run viewers show for it, e.g. 'flow_input.iter.value.name'. It can reference 'flow_input.iter' and 'results'. Purely informational, a failing expression leaves the iteration unlabelled and never fails it. Labels are capped at 100 characters",
        ),
      ),
    ),
  }),
  v.description(
    "Executes nested modules in a loop over an iterator. Inside the loop, use 'flow_input.iter.value' to access the current iteration value, and 'flow_input.iter.index' for the index. Supports parallel execution for better performance on I/O-bound operations",
  ),
)

export type ForloopFlow = v.InferOutput<typeof ForloopFlowSchema>

type WhileloopFlowType = {
  modules: v.InferOutput<typeof FlowModuleSchema>[]
  skip_failures: boolean
  type: 'whileloopflow'
  parallel?: boolean | undefined
  parallelism?: v.InferOutput<typeof InputTransformSchema> | undefined
  squash?: boolean | undefined
  max_iterations?: number | undefined
  max_duration_secs?: number | undefined
  failure_threshold?: v.InferOutput<typeof InputTransformSchema> | undefined
}

export const WhileloopFlowSchema: v.GenericSchema<WhileloopFlowType> = v.pipe(
  v.object({
    modules: v.pipe(
      v.array(v.lazy(() => FlowModuleSchema)),
      v.description('Steps to execute in each iteration'),
    ),
    skip_failures: v.pipe(
      v.boolean(),
      v.description(
        "If true, iteration failures don't stop the loop. Failed iterations return null",
      ),
    ),
    type: v.literal('whileloopflow'),
    parallel: v.optional(
      v.pipe(
        v.boolean(),
        v.description('If true, iterations run concurrently (use with caution in while loops)'),
      ),
    ),
    parallelism: v.optional(
      v.pipe(
        InputTransformSchema,
        v.description('Maximum number of concurrent iterations when parallel=true'),
      ),
    ),
    squash: v.optional(v.boolean()),
    max_iterations: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description(
          "Maximum number of iterations. Checked after each iteration; when reached and stop_after_if did not stop the loop, the loop fails with an error named 'LoopExhausted'",
        ),
      ),
    ),
    max_duration_secs: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description(
          "Maximum wall-clock seconds since the first iteration started, checked after each iteration. A running iteration is not interrupted, so the loop can exceed the limit by up to one iteration; the timeout of the body's steps caps an iteration. When reached and stop_after_if did not stop the loop, the loop fails with an error named 'LoopExhausted'",
        ),
      ),
    ),
    failure_threshold: v.optional(
      v.pipe(
        InputTransformSchema,
        v.description(
          "With skip_failures, the loop fails with an error named 'FailureThresholdReached' at the iteration that brings the failed iterations to this count. Static number or expression, evaluated once when the loop starts",
        ),
      ),
    ),
  }),
  v.description(
    "Executes nested modules repeatedly until stopped. The implicit iterator is the iteration counter, so 'flow_input.iter.value' equals 'flow_input.iter.index' (0, 1, 2, ...) and never carries state. To carry state across iterations, a step reads its own previous-iteration result via 'results.<its_own_id>' with a first-iteration fallback - the loop's stop_after_if must then be on that inner step (a plain single-step body with stop_after_if on the loop module does not resolve 'results' across iterations and never terminates); plain counters can instead be derived from 'flow_input.iter.index', which works in every configuration. stop_after_if is evaluated after each iteration - on the loop module 'result' is the last iteration's result",
  ),
)

export type WhileloopFlow = v.InferOutput<typeof WhileloopFlowSchema>

type BranchOneType = {
  branches: {
    summary?: string | undefined
    expr: string
    modules: v.InferOutput<typeof FlowModuleSchema>[]
  }[]
  default: v.InferOutput<typeof FlowModuleSchema>[]
  type: 'branchone'
}

export const BranchOneSchema: v.GenericSchema<BranchOneType> = v.pipe(
  v.object({
    branches: v.pipe(
      v.array(
        v.object({
          summary: v.optional(
            v.pipe(v.string(), v.description('Short description of this branch condition')),
          ),
          expr: v.pipe(
            v.string(),
            v.description(
              "JavaScript expression that returns boolean. Can use 'results.step_id' or 'flow_input'. First true expr wins",
            ),
          ),
          modules: v.pipe(
            v.array(v.lazy(() => FlowModuleSchema)),
            v.description("Steps to execute if this branch's expr is true"),
          ),
        }),
      ),
      v.description(
        'Array of branches to evaluate in order. The first branch with expr evaluating to true executes',
      ),
    ),
    default: v.pipe(
      v.array(v.lazy(() => FlowModuleSchema)),
      v.description('Steps to execute if no branch expressions match'),
    ),
    type: v.literal('branchone'),
  }),
  v.description(
    'Conditional branching where only the first matching branch executes. Branches are evaluated in order, and the first one with a true expression runs. If no branches match, the default branch executes',
  ),
)

export type BranchOne = v.InferOutput<typeof BranchOneSchema>

type BranchAllType = {
  branches: {
    summary?: string | undefined
    skip_failure?: boolean | undefined
    modules: v.InferOutput<typeof FlowModuleSchema>[]
  }[]
  type: 'branchall'
  parallel?: boolean | undefined
  parallelism?: v.InferOutput<typeof InputTransformSchema> | undefined
}

export const BranchAllSchema: v.GenericSchema<BranchAllType> = v.pipe(
  v.object({
    branches: v.pipe(
      v.array(
        v.object({
          summary: v.optional(
            v.pipe(v.string(), v.description("Short description of this branch's purpose")),
          ),
          skip_failure: v.optional(
            v.pipe(
              v.boolean(),
              v.description("If true, failure in this branch doesn't fail the entire flow"),
            ),
          ),
          modules: v.pipe(
            v.array(v.lazy(() => FlowModuleSchema)),
            v.description('Steps to execute in this branch'),
          ),
        }),
      ),
      v.description('Array of branches that all execute (either in parallel or sequentially)'),
    ),
    type: v.literal('branchall'),
    parallel: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'If true, all branches execute concurrently. If false, they execute sequentially',
        ),
      ),
    ),
    parallelism: v.optional(
      v.pipe(
        InputTransformSchema,
        v.description(
          'Maximum number of branches running at once when parallel=true. Can be static number or expression',
        ),
      ),
    ),
  }),
  v.description(
    'Parallel branching where all branches execute simultaneously. Unlike BranchOne, all branches run regardless of conditions. Useful for executing independent tasks concurrently',
  ),
)

export type BranchAll = v.InferOutput<typeof BranchAllSchema>

type AiAgentType = {
  input_transforms: {
    provider?: v.InferOutput<typeof ProviderTransformSchema> | undefined
    output_type?: v.InferOutput<typeof InputTransformSchema> | undefined
    user_message?: v.InferOutput<typeof InputTransformSchema> | undefined
    system_prompt?: v.InferOutput<typeof InputTransformSchema> | undefined
    streaming?: v.InferOutput<typeof InputTransformSchema> | undefined
    memory?:
      | (
          | { value: v.InferOutput<typeof MemoryConfigSchema>; type: 'static' }
          | v.InferOutput<typeof JavascriptTransformSchema>
          | v.InferOutput<typeof AiTransformSchema>
        )
      | undefined
    memory_id?: v.InferOutput<typeof InputTransformSchema> | undefined
    previous_messages?: v.InferOutput<typeof InputTransformSchema> | undefined
    output_schema?: v.InferOutput<typeof InputTransformSchema> | undefined
    user_attachments?: v.InferOutput<typeof InputTransformSchema> | undefined
    enabled_tools?: v.InferOutput<typeof InputTransformSchema> | undefined
    max_completion_tokens?: v.InferOutput<typeof InputTransformSchema> | undefined
    temperature?: v.InferOutput<typeof InputTransformSchema> | undefined
    max_iterations?: v.InferOutput<typeof InputTransformSchema> | undefined
    model?: v.InferOutput<typeof InputTransformSchema> | undefined
    reasoning_effort?: v.InferOutput<typeof InputTransformSchema> | undefined
  }
  tools?:
    | {
        id: string
        summary?: string | undefined
        description?: string | undefined
        job_token_scopes?: (string[] | null) | undefined
        requires_approval?: boolean | undefined
        background?: boolean | undefined
        background_after_secs?: number | undefined
        value:
          | ({ tool_type: 'flowmodule' } & v.InferOutput<typeof FlowModuleValueSchema>)
          | {
              tool_type: 'mcp'
              resource_path: string
              include_tools?: string[] | undefined
              exclude_tools?: string[] | undefined
            }
          | { tool_type: 'websearch' }
          | { tool_type: 'question'; timeout?: number | undefined }
      }[]
    | undefined
  type: 'aiagent'
  tag?: string | undefined
  omit_output_from_conversation?: boolean | undefined
  agent?: string | undefined
  tool_inputs?:
    | { [key: string]: { [key: string]: v.InferOutput<typeof InputTransformSchema> } }
    | undefined
  parallel?: boolean | undefined
}

export const AiAgentSchema: v.GenericSchema<AiAgentType> = v.pipe(
  v.object({
    input_transforms: v.pipe(
      v.partial(
        v.object({
          provider: ProviderTransformSchema,
          output_type: v.pipe(
            InputTransformSchema,
            v.description(
              "Output format type.\nValid values: 'text' (default) - plain text response, 'image' - image generation\n",
            ),
          ),
          user_message: v.pipe(
            InputTransformSchema,
            v.description(
              "The user's prompt/message to the AI agent. Supports variable interpolation with\nflow.input syntax. Required unless memory is off and `previous_messages` supplies\nthe prompt; image output always needs it.\n",
            ),
          ),
          system_prompt: v.pipe(
            InputTransformSchema,
            v.description(
              "System instructions that guide the AI's behavior, persona, and response style. Optional.",
            ),
          ),
          streaming: v.pipe(
            InputTransformSchema,
            v.description(
              'Boolean. If true, stream the AI response incrementally.\nStreaming events include: token_delta, reasoning_token_delta, tool_call, tool_call_arguments, tool_execution, tool_result\n',
            ),
          ),
          memory: v.pipe(
            v.union([
              v.pipe(
                v.object({ value: MemoryConfigSchema, type: v.literal('static') }),
                v.description('Static memory configuration passed directly to the AI agent'),
              ),
              v.intersect([JavascriptTransformSchema, v.object({ type: v.literal('javascript') })]),
              v.intersect([AiTransformSchema, v.object({ type: v.literal('ai') })]),
            ]),
            v.description(
              'Memory configuration - can be static (MemoryConfig), JavaScript expression, or AI-determined',
            ),
          ),
          memory_id: v.pipe(
            InputTransformSchema,
            v.description(
              "String. Names the memory this step reads and writes, overriding the memory id the run\nwas started with (the chat conversation, an app chat session or the `memory_id` run\nparameter). Leave unset to use the run's memory id. A fixed value shares one memory\nacross every run; an expression such as `flow_input.customer_id` keeps one memory per\nkey. When it evaluates to an empty value the agent runs without memory. Read only\nwhile `memory` is `window` or `compaction`: it is ignored when memory is off, and an\nolder `auto` or `manual` memory reads neither history input.\n",
            ),
          ),
          previous_messages: v.pipe(
            InputTransformSchema,
            v.description(
              'Array of MemoryMessage. History supplied by the flow, sent between the system prompt\nand the user message. Read only while `memory` is off or absent: managed memory\nignores it, and an older `auto` or `manual` memory reads neither history input.\n',
            ),
          ),
          output_schema: v.pipe(
            InputTransformSchema,
            v.description(
              "JSON Schema object defining structured output format. Used when you need the AI to return data in a specific shape.\nSupports standard JSON Schema properties: type, properties, required, items, enum, pattern, minLength, maxLength, minimum, maximum, etc.\nExample: { type: 'object', properties: { name: { type: 'string' }, age: { type: 'integer' } }, required: ['name'] }\n",
            ),
          ),
          user_attachments: v.pipe(
            InputTransformSchema,
            v.description(
              "Array of file references (images or PDFs) for the AI agent.\nFormat: Array<{ bucket: string, key: string }> - S3 object references\nExample: [{ bucket: 'my-bucket', key: 'documents/report.pdf' }]\n",
            ),
          ),
          enabled_tools: v.pipe(
            InputTransformSchema,
            v.description(
              "Array of strings naming which of the tools configured in `tools` the agent may call\nthis run. Leaving it unset carries every one of them; an empty array carries none.\nA tool is named as the model is shown it. An entry the model is shown nothing of is\nnamed by what identifies it instead: an MCP server by its resource path, carrying\nevery tool it exposes (which of them stays that entry's include_tools/exclude_tools),\nand a websearch entry by the reserved name '__wm_web_search', whatever summary it carries\n(no tool may take that name).\nExample: ['get_user', 'u/admin/github_mcp', '__wm_web_search']\n",
            ),
          ),
          max_completion_tokens: v.pipe(
            InputTransformSchema,
            v.description(
              'Integer. Maximum number of tokens the AI will generate in its response.\nRange: 1 to 4,294,967,295. Typical values: 256-4096 for most use cases.\n',
            ),
          ),
          temperature: v.pipe(
            InputTransformSchema,
            v.description(
              'Float. Controls randomness/creativity of responses.\nRange: 0.0 to 2.0 (provider-dependent)\n- 0.0 = deterministic, focused responses\n- 0.7 = balanced (common default)\n- 1.0+ = more creative/random\n',
            ),
          ),
          max_iterations: v.pipe(
            InputTransformSchema,
            v.description(
              'Number. Limits how many times the agent can loop through reasoning and tool use.\nRange: 1-1000.\n',
            ),
          ),
          model: v.pipe(
            InputTransformSchema,
            v.description(
              "String. Only on a step linked to a saved agent (see `agent`): replaces the model\nsaved on the agent for this step's runs, on the agent's own provider resource. An\nempty value keeps the saved model. Set it to an expression such as\n`flow_input.model` to choose the model per run.\n",
            ),
          ),
          reasoning_effort: v.pipe(
            InputTransformSchema,
            v.description(
              "String. Only on a step linked to a saved agent (see `agent`): replaces the reasoning\neffort saved on the agent for this step's runs, as a provider-native token (e.g.\n'low', 'high', 'none'). An empty value sends no effort, so the model runs at its\ndefault. Leave the input out to keep the saved effort, which holds only while the\nstep runs the saved model. A step that is not linked sets both inside `provider`.\n",
            ),
          ),
        }),
      ),
      v.description('Input parameters for the AI agent mapped to their values'),
    ),
    tools: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.object({
              id: v.pipe(
                v.string(),
                v.description(
                  "Unique identifier for this tool. Cannot contain spaces - use underscores instead (e.g., 'get_user_data' not 'get user data')",
                ),
              ),
              summary: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    "The name the AI agent calls this tool by, not a human label. On a flowmodule tool it must match ^[a-zA-Z0-9_]+$ - letters, numbers and underscores only (e.g. 'search_documentation', not 'Search documentation') - and always be set; on an mcp, websearch or question tool it is a plain label. Put the human-readable explanation in 'description'.",
                  ),
                ),
              ),
              description: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'Free-text description of the tool given to the AI to decide when and how to call it. Overrides the description auto-derived from the underlying script.',
                  ),
                ),
              ),
              job_token_scopes: v.optional(
                v.pipe(
                  v.nullable(v.array(v.string())),
                  v.description(
                    "Scopes the token of this tool's jobs is restricted to, on top of the agent step's own restriction: a tool can only narrow it.",
                  ),
                ),
              ),
              requires_approval: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    "Flowmodule and mcp tools only. Each call waits for a person to approve or reject it from the flow's run page or chat, without the agent holding a worker. Calls in the same turn that do not require approval run right away. A rejected call, or one nobody answers within 30 minutes, is reported to the AI as not run.",
                  ),
                ),
              ),
              background: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    "Flowmodule tools only. The agent is answered as soon as the tool's job starts and keeps working; the job's result reaches it in a later message. If the agent finishes its answer first, it stops without holding a worker until the job is done, then continues with the result.",
                  ),
                ),
              ),
              background_after_secs: v.optional(
                v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(1)),
                  v.description(
                    "Flowmodule tools only, with background unset. The agent waits up to this many seconds for the tool's job and gets its result as usual; a job still running then continues as a background one, its result reaching the agent in a later message.",
                  ),
                ),
              ),
              value: v.pipe(
                v.union([
                  v.pipe(
                    v.intersect([
                      v.object({ tool_type: v.literal('flowmodule') }),
                      v.lazy(() => FlowModuleValueSchema),
                    ]),
                    v.description(
                      'A tool implemented as a flow module (script, flow, etc.). The AI can call this like any other flow module',
                    ),
                  ),
                  v.pipe(
                    v.object({
                      tool_type: v.literal('mcp'),
                      resource_path: v.pipe(
                        v.string(),
                        v.description('Path to the MCP resource/server configuration'),
                      ),
                      include_tools: v.optional(
                        v.pipe(
                          v.array(v.string()),
                          v.description(
                            'Whitelist of specific tools to include from this MCP server',
                          ),
                        ),
                      ),
                      exclude_tools: v.optional(
                        v.pipe(
                          v.array(v.string()),
                          v.description('Blacklist of tools to exclude from this MCP server'),
                        ),
                      ),
                    }),
                    v.description(
                      'Reference to an external MCP (Model Context Protocol) tool. The AI can call tools from MCP servers',
                    ),
                  ),
                  v.pipe(
                    v.object({ tool_type: v.literal('websearch') }),
                    v.description(
                      'A tool implemented as a websearch tool. The AI can call this like any other websearch tool',
                    ),
                  ),
                  v.pipe(
                    v.object({
                      tool_type: v.literal('question'),
                      timeout: v.optional(
                        v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description(
                            'Seconds to wait for an answer before the question is reported to the AI as timed out. Defaults to 1800.',
                          ),
                        ),
                      ),
                    }),
                    v.description(
                      "Built-in tool the AI calls as ask_question: the agent stops, releasing its worker, until someone answers from the flow's run page or chat or the question times out, then resumes with the answer as the tool result.",
                    ),
                  ),
                ]),
                v.description(
                  'The implementation of a tool. Can be a flow module (script/flow) or an MCP tool reference',
                ),
              ),
            }),
            v.description(
              'A tool available to an AI agent. Can be a flow module or an external MCP (Model Context Protocol) tool',
            ),
          ),
        ),
        v.description(
          'Array of tools the agent can use. The agent decides which tools to call based on the task',
        ),
      ),
    ),
    type: v.literal('aiagent'),
    tag: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Worker group tag for execution routing. If not set, the AI agent step runs on the flow's tag (default `flow`)",
        ),
      ),
    ),
    omit_output_from_conversation: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'If true, this AI agent step does not persist its assistant or tool messages to the flow conversation when chat mode is enabled.',
      ),
    ),
    agent: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Path of a reusable `ai_agent` resource (hybrid linking). When set, the agent brain\nconfig (provider/model/system prompt/etc.) and tool set are resolved at runtime from\nthat resource; the module's input_transforms then only carry the flow-local inputs\n(user_message, user_attachments, enabled_tools and the history inputs memory_id and previous_messages)\nand, optionally, the `model` and `reasoning_effort` overrides of what the agent saved.\n",
        ),
      ),
    ),
    tool_inputs: v.optional(
      v.pipe(
        v.record(v.string(), v.record(v.string(), InputTransformSchema)),
        v.description(
          "Host-local wiring for an agent's tool inputs, keyed by tool id then input key. Binds the\nreferenced agent's tools to this flow's context (flow_input/results) without mutating the\nshared resource; overlaid onto the tools' input_transforms at runtime — including when\n`agent` is unset, since a step forked for editing keeps these overrides until it is saved\nback or unlinked.\n",
        ),
      ),
    ),
    parallel: v.optional(
      v.pipe(
        v.boolean(),
        v.description('If true, the agent can execute multiple tool calls in parallel'),
      ),
    ),
  }),
  v.description(
    'AI agent step that can use tools to accomplish tasks. The agent receives inputs and can call any of its configured tools to complete the task',
  ),
)

export type AiAgent = v.InferOutput<typeof AiAgentSchema>

export const FlowNoteSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('Unique identifier for the note')),
    text: v.pipe(v.string(), v.description('Content of the note')),
    position: v.optional(
      v.pipe(
        v.object({
          x: v.pipe(v.number(), v.description('X coordinate')),
          y: v.pipe(v.number(), v.description('Y coordinate')),
        }),
        v.description('Position of the note in the flow editor'),
      ),
    ),
    size: v.optional(
      v.pipe(
        v.object({
          width: v.pipe(v.number(), v.description('Width in pixels')),
          height: v.pipe(v.number(), v.description('Height in pixels')),
        }),
        v.description('Size of the note in the flow editor'),
      ),
    ),
    color: v.pipe(
      v.string(),
      v.description(
        'Color of the note, one of: yellow, blue, green, purple, pink, orange, red, cyan, lime, gray. Any other value renders unstyled.',
      ),
    ),
    type: v.pipe(
      v.picklist(['free', 'group']),
      v.description(
        "Type of note - 'free' for standalone notes. 'group' notes are deprecated; segment a flow with FlowValue.groups instead.",
      ),
    ),
    locked: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Whether the note is locked and cannot be edited or moved'),
    ),
    contained_node_ids: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('For group notes, the IDs of nodes contained within this group'),
      ),
    ),
  }),
  v.description('A sticky note attached to a flow for documentation and annotation'),
)

export type FlowNote = v.InferOutput<typeof FlowNoteSchema>

export const FlowValueSchema = v.pipe(
  v.object({
    modules: v.pipe(
      v.array(FlowModuleSchema),
      v.description(
        'Array of steps that execute in sequence. Each step can be a script, subflow, loop, or branch',
      ),
    ),
    failure_module: v.optional(
      v.pipe(
        FlowModuleSchema,
        v.description(
          "Special module that executes when the flow fails. Receives error object with message, name, stack, and step_id. Must have id 'failure'. Only supports script/rawscript types",
        ),
      ),
    ),
    preprocessor_module: v.optional(
      v.pipe(
        FlowModuleSchema,
        v.description(
          "Special module that runs before the first step on external triggers. Must have id 'preprocessor'. Only supports script/rawscript types. Cannot reference other step results",
        ),
      ),
    ),
    same_worker: v.optional(
      v.pipe(
        v.boolean(),
        v.description('If true, all steps run on the same worker for better performance'),
      ),
    ),
    preserve_step_tags: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'If true and the flow runs on a custom worker tag, steps that declare their own non-empty tag run on it instead of inheriting the flow tag. Steps without their own tag still inherit the flow tag.',
        ),
      ),
    ),
    concurrent_limit: v.optional(
      v.pipe(v.number(), v.description('Maximum number of concurrent executions of this flow')),
    ),
    concurrency_key: v.optional(
      v.pipe(
        v.string(),
        v.description('Expression to group concurrent executions (e.g., by user ID)'),
      ),
    ),
    concurrency_time_window_s: v.optional(
      v.pipe(v.number(), v.description('Time window in seconds for concurrent_limit')),
    ),
    on_concurrency_limit: v.optional(
      v.pipe(
        v.picklist(['queue', 'fail']),
        v.description(
          'What a run of this flow does when its concurrency limit is reached. `queue` (default) re-queues it to a later slot, `fail` ends it immediately as failed, like any failed step.',
        ),
      ),
    ),
    debounce_delay_s: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Delay in seconds to debounce flow executions'),
      ),
    ),
    debounce_key: v.optional(
      v.pipe(v.string(), v.description('Expression to group debounced executions')),
    ),
    debounce_args_to_accumulate: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('Arguments to accumulate across debounced executions'),
      ),
    ),
    max_total_debouncing_time: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Maximum total time in seconds that a job can be debounced'),
      ),
    ),
    max_total_debounces_amount: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Maximum number of times a job can be debounced'),
      ),
    ),
    skip_expr: v.optional(
      v.pipe(
        v.string(),
        v.description('JavaScript expression to conditionally skip the entire flow'),
      ),
    ),
    cache_ttl: v.optional(
      v.pipe(v.number(), v.description('Cache duration in seconds for flow results')),
    ),
    cache_ignore_s3_path: v.optional(v.boolean()),
    delete_after_secs: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "If set, delete the flow job's args, result and logs after this many seconds following job completion",
        ),
      ),
    ),
    timeout: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Wall-clock limit in seconds for the whole flow run, counted from its start and including time spent sleeping or suspended at an approval. It also applies when the flow is called as a subflow step, unless that step sets its own timeout, which replaces it. It is checked periodically, so a run can go a few seconds past it. When it expires, the running steps are cancelled, the failure module runs if there is one, and the flow ends cancelled with a timeout error. A calling flow sees the subflow step fail with that error.',
        ),
      ),
    ),
    flow_env: v.optional(
      v.pipe(
        v.record(v.string(), v.any()),
        v.description(
          "Environment variables available to all steps. Values can be strings, JSON values, or special references: '$var:path' (workspace variable) or '$res:path' (resource).",
        ),
      ),
    ),
    priority: v.optional(
      v.pipe(v.number(), v.description('Execution priority (higher numbers run first)')),
    ),
    early_return: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Id of the step whose result a sync webhook returns as soon as that step completes, while the rest of the flow keeps running. When the step does not run, or fails while the flow has a failure module, the flow's final result is returned instead.",
        ),
      ),
    ),
    chat_input_enabled: v.optional(
      v.pipe(v.boolean(), v.description('Whether this flow accepts chat-style input')),
    ),
    notes: v.optional(
      v.pipe(v.array(FlowNoteSchema), v.description('Sticky notes attached to the flow')),
    ),
    groups: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.object({
              summary: v.optional(v.pipe(v.string(), v.description('Display name for this group'))),
              note: v.optional(
                v.pipe(v.string(), v.description('Markdown note shown below the group header')),
              ),
              autocollapse: v.pipe(
                v.optional(v.boolean(), false),
                v.description(
                  'If true, this group is collapsed by default in the flow editor. UI hint only.',
                ),
              ),
              start_id: v.pipe(
                v.string(),
                v.description(
                  'ID of the first flow module in this group (topological entry point)',
                ),
              ),
              end_id: v.pipe(
                v.string(),
                v.description('ID of the last flow module in this group (topological exit point)'),
              ),
              color: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'Color for the group in the flow editor, one of: yellow, blue, green, purple, pink, orange, red, cyan, lime, gray. Omit it to let the editor pick one.',
                  ),
                ),
              ),
            }),
            v.description(
              'A semantic group of flow modules for organizational purposes. Does not affect execution — modules remain in their original position in the flow. Groups provide naming and collapsibility in the editor. Members are computed dynamically from all nodes on paths between start_id and end_id.',
            ),
          ),
        ),
        v.description('Semantic groups of modules for organizational purposes'),
      ),
    ),
  }),
  v.description('The flow structure containing modules and optional preprocessor/failure handlers'),
)

export type FlowValue = v.InferOutput<typeof FlowValueSchema>

export const OpenFlowSchema = v.pipe(
  v.object({
    summary: v.pipe(v.string(), v.description('Short description of what this flow does')),
    description: v.optional(
      v.pipe(v.string(), v.description('Detailed documentation for this flow')),
    ),
    value: FlowValueSchema,
    schema: v.optional(
      v.pipe(
        v.object({}),
        v.description(
          "JSON Schema for flow inputs. Use this to define input parameters, their types, defaults, and validation. For resource inputs, set type to 'object' and format to 'resource-<type>' (e.g., 'resource-stripe')",
        ),
      ),
    ),
    on_behalf_of_email: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Address of the account the flow runs on behalf of. Derived from on_behalf_of on read; accepted on write, where it is resolved to the account it names.',
        ),
      ),
    ),
    on_behalf_of: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The flow runs with the permissions of this identity: u/{username}, g/{group}, or a bare email when the username is itself email-shaped. The only stored half of the identity; on_behalf_of_email is derived from it. Omit it when writing and it is resolved from that address instead.',
        ),
      ),
    ),
  }),
  v.description(
    'Top-level flow definition containing metadata, configuration, and the flow structure',
  ),
)

export type OpenFlow = v.InferOutput<typeof OpenFlowSchema>

export const FlowStatusModuleSchema = v.object({
  type: v.picklist([
    'WaitingForPriorSteps',
    'WaitingForEvents',
    'WaitingForExecutor',
    'InProgress',
    'Success',
    'Failure',
  ]),
  id: v.optional(v.string()),
  job: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  count: v.optional(v.pipe(v.number(), v.integer())),
  progress: v.optional(v.pipe(v.number(), v.integer())),
  iterator: v.optional(
    v.partial(
      v.object({
        index: v.pipe(v.number(), v.integer()),
        itered: v.array(v.any()),
        itered_len: v.pipe(v.number(), v.integer()),
        args: v.any(),
      }),
    ),
  ),
  flow_jobs: v.optional(v.array(v.string())),
  flow_jobs_success: v.optional(v.array(v.boolean())),
  flow_jobs_labels: v.optional(
    v.pipe(
      v.array(v.nullable(v.string())),
      v.description(
        "For a for-loop step whose iteration_label is set, each iteration's label, aligned with flow_jobs. An entry is null when its label evaluated to nothing",
      ),
    ),
  ),
  flow_jobs_duration: v.optional(
    v.partial(
      v.object({
        started_at: v.array(v.string()),
        duration_ms: v.array(v.pipe(v.number(), v.integer())),
      }),
    ),
  ),
  branch_chosen: v.optional(
    v.object({
      type: v.picklist(['branch', 'default']),
      branch: v.optional(v.pipe(v.number(), v.integer())),
    }),
  ),
  branchall: v.optional(
    v.object({ branch: v.pipe(v.number(), v.integer()), len: v.pipe(v.number(), v.integer()) }),
  ),
  approvers: v.optional(
    v.array(
      v.object({
        resume_id: v.pipe(v.number(), v.integer()),
        approver: v.string(),
        approved_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('absent for approvals recorded before it was kept'),
          ),
        ),
        approved: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'false for a rejection the flow continued past; absent for approvals recorded before it was kept\n',
            ),
          ),
        ),
      }),
    ),
  ),
  failed_retries: v.optional(
    v.array(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
  ),
  skipped: v.optional(v.boolean()),
  agent_actions: v.optional(
    v.array(
      v.union([
        v.object({
          job_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          function_name: v.string(),
          type: v.literal('tool_call'),
          module_id: v.string(),
        }),
        v.object({
          call_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          function_name: v.string(),
          resource_path: v.string(),
          type: v.literal('mcp_tool_call'),
          arguments: v.optional(v.object({})),
        }),
        v.object({ type: v.literal('web_search') }),
        v.object({
          type: v.literal('approval'),
          call_id: v.string(),
          calls: v.array(v.object({ function_name: v.string(), arguments: v.any() })),
          expires_at: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
        v.object({
          type: v.literal('question'),
          call_id: v.string(),
          question: v.string(),
          choices: v.optional(
            v.pipe(
              v.array(v.string()),
              v.description('answers the model proposes; a free-text answer is always possible'),
            ),
          ),
          multi_select: v.optional(
            v.pipe(v.boolean(), v.description('whether several choices can be picked together')),
          ),
          expires_at: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
        v.pipe(
          v.looseObject({ type: v.literal('message') }),
          v.check((input) => ['content'].every((key) => key in input)),
        ),
      ]),
    ),
  ),
  agent_actions_success: v.optional(
    v.pipe(
      v.array(v.nullable(v.boolean())),
      v.description(
        'The outcome of each agent action, by position. null while a background tool call is still running.',
      ),
    ),
  ),
})

export type FlowStatusModule = v.InferOutput<typeof FlowStatusModuleSchema>

export const FlowStatusSchema = v.object({
  step: v.pipe(v.number(), v.integer()),
  modules: v.array(FlowStatusModuleSchema),
  user_states: v.optional(v.any()),
  preprocessor_module: v.optional(FlowStatusModuleSchema),
  failure_module: v.intersect([
    FlowStatusModuleSchema,
    v.partial(v.object({ parent_module: v.string() })),
  ]),
  retry: v.optional(
    v.partial(
      v.object({
        fail_count: v.pipe(v.number(), v.integer()),
        failed_jobs: v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      }),
    ),
  ),
  continued_on_error: v.optional(
    v.pipe(
      v.array(
        v.object({
          id: v.string(),
          job: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
      v.description(
        'On a root flow, the steps at any depth that failed and that the flow went past because of continue_on_error (at most 100).',
      ),
    ),
  ),
  test_subflows: v.optional(
    v.pipe(
      v.record(v.string(), v.object({})),
      v.description(
        "In a flow test run, deployed subflow path -> the flow value with the test's step overrides applied, run in place of the deployed subflow.",
      ),
    ),
  ),
})

export type FlowStatus = v.InferOutput<typeof FlowStatusSchema>

export const CiTestResultSchema = v.object({
  test_script_path: v.string(),
  job_id: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
  ),
  status: v.optional(v.nullable(v.string())),
  started_at: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
})

export type CiTestResult = v.InferOutput<typeof CiTestResultSchema>

export const HealthStatusResponseSchema = v.pipe(
  v.object({
    status: v.pipe(
      v.picklist(['healthy', 'degraded', 'unhealthy']),
      v.description('Overall health status'),
    ),
    checked_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Timestamp when the health check was actually performed (not cache return time)',
      ),
    ),
    database_healthy: v.pipe(v.boolean(), v.description('Whether the database is reachable')),
    workers_alive: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Number of workers that pinged within last 5 minutes'),
    ),
  }),
  v.description('Health status response (cached with 5s TTL)'),
)

export type HealthStatusResponse = v.InferOutput<typeof HealthStatusResponseSchema>

export const PoolStatsSchema = v.pipe(
  v.object({
    size: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Current number of connections in the pool'),
    ),
    idle: v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of idle connections')),
    max_connections: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Maximum number of connections allowed'),
    ),
  }),
  v.description('Database connection pool statistics'),
)

export type PoolStats = v.InferOutput<typeof PoolStatsSchema>

export const DatabaseHealthSchema = v.pipe(
  v.object({
    healthy: v.pipe(v.boolean(), v.description('Whether the database is reachable')),
    latency_ms: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Database query latency in milliseconds'),
    ),
    pool: PoolStatsSchema,
  }),
  v.description('Database health status'),
)

export type DatabaseHealth = v.InferOutput<typeof DatabaseHealthSchema>

export const WorkersHealthSchema = v.pipe(
  v.object({
    healthy: v.pipe(v.boolean(), v.description('Whether any workers are active')),
    active_count: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Number of active workers (pinged in last 5 minutes)'),
    ),
    worker_groups: v.pipe(v.array(v.string()), v.description('List of active worker groups')),
    min_version: v.pipe(v.string(), v.description('Minimum required worker version')),
    versions: v.pipe(v.array(v.string()), v.description('List of active worker versions')),
  }),
  v.description('Workers health status'),
)

export type WorkersHealth = v.InferOutput<typeof WorkersHealthSchema>

export const QueueHealthSchema = v.pipe(
  v.object({
    pending_jobs: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Number of pending jobs in the queue'),
    ),
    running_jobs: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Number of currently running jobs'),
    ),
  }),
  v.description('Job queue status'),
)

export type QueueHealth = v.InferOutput<typeof QueueHealthSchema>

export const ReadinessHealthSchema = v.pipe(
  v.object({
    healthy: v.pipe(v.boolean(), v.description('Whether the server is ready to accept requests')),
  }),
  v.description('Server readiness status'),
)

export type ReadinessHealth = v.InferOutput<typeof ReadinessHealthSchema>

export const HealthChecksSchema = v.pipe(
  v.object({
    database: DatabaseHealthSchema,
    workers: v.optional(
      v.pipe(
        v.nullable(WorkersHealthSchema),
        v.description('Worker status (null if database is unreachable)'),
      ),
    ),
    queue: v.optional(
      v.pipe(
        v.nullable(QueueHealthSchema),
        v.description('Queue status (null if database is unreachable)'),
      ),
    ),
    readiness: ReadinessHealthSchema,
  }),
  v.description('Detailed health checks'),
)

export type HealthChecks = v.InferOutput<typeof HealthChecksSchema>

export const DetailedHealthResponseSchema = v.pipe(
  v.object({
    status: v.pipe(
      v.picklist(['healthy', 'degraded', 'unhealthy']),
      v.description('Overall health status'),
    ),
    checked_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the health check was performed'),
    ),
    version: v.pipe(v.string(), v.description('Server version (e.g., "EE 1.615.3")')),
    checks: HealthChecksSchema,
  }),
  v.description('Detailed health status response (always fresh, no caching)'),
)

export type DetailedHealthResponse = v.InferOutput<typeof DetailedHealthResponseSchema>

export const AutoInviteConfigSchema = v.pipe(
  v.object({
    enabled: v.optional(v.boolean(), false),
    domain: v.optional(v.string()),
    operator: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'If true, auto-invited users are added as operators. If false, they are added as developers.',
      ),
    ),
    mode: v.optional(v.picklist(['invite', 'add']), 'invite'),
    instance_groups: v.optional(v.array(v.string())),
    instance_groups_roles: v.optional(v.record(v.string(), v.string())),
  }),
  v.description('Configuration for auto-inviting users to the workspace'),
)

export type AutoInviteConfig = v.InferOutput<typeof AutoInviteConfigSchema>

export const ScriptArgsSchema = v.pipe(
  v.any(),
  v.description('The arguments to pass to the script or flow'),
)

export type ScriptArgs = v.InferOutput<typeof ScriptArgsSchema>

export const ErrorHandlerConfigSchema = v.pipe(
  v.object({
    path: v.optional(v.pipe(v.string(), v.description('Path to the error handler script or flow'))),
    extra_args: v.optional(ScriptArgsSchema),
    muted_on_cancel: v.optional(v.boolean(), false),
    muted_on_user_path: v.optional(v.boolean(), false),
    muted_on_ui_runs: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Skip jobs started from the UI, whose trigger kind is `ui`. Stored only when true.',
      ),
    ),
  }),
  v.description('Configuration for the workspace error handler'),
)

export type ErrorHandlerConfig = v.InferOutput<typeof ErrorHandlerConfigSchema>

export const SuccessHandlerConfigSchema = v.pipe(
  v.partial(
    v.object({
      path: v.pipe(v.string(), v.description('Path to the success handler script or flow')),
      extra_args: ScriptArgsSchema,
    }),
  ),
  v.description('Configuration for the workspace success handler'),
)

export type SuccessHandlerConfig = v.InferOutput<typeof SuccessHandlerConfigSchema>

export const EditErrorHandlerNewSchema = v.pipe(
  v.object({
    path: v.optional(v.pipe(v.string(), v.description('Path to the error handler script or flow'))),
    extra_args: v.optional(ScriptArgsSchema),
    muted_on_cancel: v.optional(v.boolean(), false),
    muted_on_user_path: v.optional(v.boolean(), false),
    muted_on_ui_runs: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Skip jobs started from the UI, whose trigger kind is `ui`. Omit to leave the stored value untouched.',
        ),
      ),
    ),
    fallback_to_instance_alerts: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Report failed jobs to the instance critical alert channels when no workspace error handler is set. Omit to leave the stored value untouched.',
        ),
      ),
    ),
  }),
  v.description('New grouped format for editing error handler'),
)

export type EditErrorHandlerNew = v.InferOutput<typeof EditErrorHandlerNewSchema>

export const EditErrorHandlerLegacySchema = v.pipe(
  v.object({
    error_handler: v.optional(
      v.pipe(v.string(), v.description('Path to the error handler script or flow')),
    ),
    error_handler_extra_args: v.optional(ScriptArgsSchema),
    error_handler_muted_on_cancel: v.optional(v.boolean(), false),
  }),
  v.description('Legacy flat format for editing error handler (deprecated, use new format)'),
)

export type EditErrorHandlerLegacy = v.InferOutput<typeof EditErrorHandlerLegacySchema>

export const EditErrorHandlerSchema = v.pipe(
  v.union([EditErrorHandlerNewSchema, EditErrorHandlerLegacySchema]),
  v.description(
    'Request body for editing the workspace error handler. Accepts both new grouped format and legacy flat format for backward compatibility.',
  ),
)

export type EditErrorHandler = v.InferOutput<typeof EditErrorHandlerSchema>

export const EditVariableExpirationHandlerSchema = v.pipe(
  v.partial(
    v.object({
      path: v.pipe(
        v.nullable(v.string()),
        v.description('Path to the variable expiration handler script or flow'),
      ),
      extra_args: ScriptArgsSchema,
      muted_on_user_path: v.pipe(
        v.boolean(),
        v.description('Do not run the handler for variables on a personal (u/) path'),
      ),
      notify_before_secs: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description(
          "How long before a variable's value expires the handler runs. 1 day when omitted.",
        ),
      ),
      remind_every_secs: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description(
          'Run the handler again at this interval until the value expires. No reminders when omitted or 0.',
        ),
      ),
    }),
  ),
  v.description(
    'Request body for editing the workspace variable expiration handler. Omit `path` (or send null) to unset the handler.\n',
  ),
)

export type EditVariableExpirationHandler = v.InferOutput<
  typeof EditVariableExpirationHandlerSchema
>

export const VariableExpirationHandlerConfigSchema = v.pipe(
  v.partial(
    v.object({
      path: v.string(),
      extra_args: ScriptArgsSchema,
      muted_on_user_path: v.boolean(),
      notify_before_secs: v.pipe(v.number(), v.integer()),
      remind_every_secs: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.description('Workspace variable expiration handler configuration'),
)

export type VariableExpirationHandlerConfig = v.InferOutput<
  typeof VariableExpirationHandlerConfigSchema
>

export const EditSuccessHandlerNewSchema = v.pipe(
  v.partial(
    v.object({
      path: v.pipe(v.string(), v.description('Path to the success handler script or flow')),
      extra_args: ScriptArgsSchema,
    }),
  ),
  v.description('New grouped format for editing success handler'),
)

export type EditSuccessHandlerNew = v.InferOutput<typeof EditSuccessHandlerNewSchema>

export const EditSuccessHandlerLegacySchema = v.pipe(
  v.partial(
    v.object({
      success_handler: v.pipe(
        v.string(),
        v.description('Path to the success handler script or flow'),
      ),
      success_handler_extra_args: ScriptArgsSchema,
    }),
  ),
  v.description('Legacy flat format for editing success handler (deprecated, use new format)'),
)

export type EditSuccessHandlerLegacy = v.InferOutput<typeof EditSuccessHandlerLegacySchema>

export const EditSuccessHandlerSchema = v.pipe(
  v.union([EditSuccessHandlerNewSchema, EditSuccessHandlerLegacySchema]),
  v.description(
    'Request body for editing the workspace success handler. Accepts both new grouped format and legacy flat format for backward compatibility.',
  ),
)

export type EditSuccessHandler = v.InferOutput<typeof EditSuccessHandlerSchema>

export const VaultSettingsSchema = v.object({
  address: v.pipe(
    v.string(),
    v.description('HashiCorp Vault server address (e.g., https://vault.company.com:8200)'),
  ),
  mount_path: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "KV v2 secrets engine mount path (e.g., windmill). Empty to test the connection used for `$external:vault://` references, which checks only that Vault accepts Windmill's token.",
      ),
    ),
  ),
  kv_secret_path_prefix: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Optional path prefix inserted between the KV data/metadata segment and the workspace id (e.g., "apps/windmill"). When set, secrets are stored at `<mount>/data/<prefix>/<workspace>/<secret>`, allowing a Vault policy scoped to exactly `<mount>/data/<prefix>/*`.',
      ),
    ),
  ),
  jwt_role: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Vault JWT auth role name for Windmill (optional, if not provided token auth is used)',
      ),
    ),
  ),
  jwt_mount_path: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Mount path for the JWT auth method in Vault (optional, defaults to "jwt"). Set this when the JWT auth method is mounted at a non-default path, e.g. via `vault auth enable -path=<mount> jwt`.',
      ),
    ),
  ),
  approle_role_id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'AppRole role_id (optional). When set and no static token is given, Windmill logs in with AppRole.',
      ),
    ),
  ),
  approle_secret_id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'AppRole secret_id (optional). When empty, the `VAULT_APPROLE_SECRET_ID` environment variable of servers and workers is used; when that is unset too, no secret_id is sent (a role with `bind_secret_id=false`).',
      ),
    ),
  ),
  approle_mount_path: v.optional(
    v.pipe(
      v.string(),
      v.description('Mount path of the AppRole auth method (optional, defaults to "approle").'),
    ),
  ),
  namespace: v.optional(v.pipe(v.string(), v.description('Vault Enterprise namespace (optional)'))),
  token: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Static Vault token for testing/development (optional, if provided this is used instead of JWT authentication)',
      ),
    ),
  ),
  skip_ssl_verify: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Skip TLS certificate verification when connecting to Vault. Only use for self-signed certificates in development environments.',
      ),
    ),
  ),
})

export type VaultSettings = v.InferOutput<typeof VaultSettingsSchema>

export const AzureKeyVaultSettingsSchema = v.object({
  vault_url: v.pipe(
    v.string(),
    v.description('Azure Key Vault URL (e.g., https://myvault.vault.azure.net)'),
  ),
  tenant_id: v.pipe(v.string(), v.description('Azure AD tenant ID')),
  client_id: v.pipe(v.string(), v.description('Azure AD application (client) ID')),
  client_secret: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Azure AD client secret. Optional — when omitted, the integration falls back to Azure Workload Identity Federation, exchanging the Kubernetes-projected service-account JWT at AZURE_FEDERATED_TOKEN_FILE for an access token (no long-lived secret stored).',
      ),
    ),
  ),
  token: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Static Bearer token for testing/development (optional, if provided this is used instead of OAuth2 authentication)',
      ),
    ),
  ),
})

export type AzureKeyVaultSettings = v.InferOutput<typeof AzureKeyVaultSettingsSchema>

export const AwsSecretsManagerSettingsSchema = v.object({
  region: v.pipe(v.string(), v.description('AWS region (e.g., us-east-1)')),
  access_key_id: v.optional(
    v.pipe(
      v.string(),
      v.description('AWS Access Key ID (optional, uses default credential chain if not provided)'),
    ),
  ),
  secret_access_key: v.optional(
    v.pipe(v.string(), v.description('AWS Secret Access Key (optional)')),
  ),
  endpoint_url: v.optional(
    v.pipe(v.string(), v.description('Custom endpoint URL for testing (e.g., LocalStack)')),
  ),
  prefix: v.optional(
    v.pipe(v.string(), v.description('Prefix for secret names (e.g., windmill/)')),
  ),
})

export type AwsSecretsManagerSettings = v.InferOutput<typeof AwsSecretsManagerSettingsSchema>

export const HttpStoreAuthSchema = v.object({
  type: v.picklist(['None', 'StaticHeader', 'BearerTokenFile', 'ClientCertificate']),
  header_name: v.optional(
    v.pipe(v.string(), v.description('StaticHeader and BearerTokenFile (default Authorization)')),
  ),
  header_value: v.optional(v.pipe(v.string(), v.description('StaticHeader'))),
  token_path: v.optional(v.pipe(v.string(), v.description('BearerTokenFile'))),
  prefix: v.optional(v.pipe(v.string(), v.description('BearerTokenFile (default "Bearer ")'))),
  cert_path: v.optional(
    v.pipe(
      v.string(),
      v.description('ClientCertificate, PEM certificate optionally followed by its chain'),
    ),
  ),
  key_path: v.optional(v.pipe(v.string(), v.description('ClientCertificate, PEM private key'))),
  reload_interval_secs: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('BearerTokenFile (default 60) and ClientCertificate (default 300)'),
    ),
  ),
})

export type HttpStoreAuth = v.InferOutput<typeof HttpStoreAuthSchema>

export const HttpStoreSettingsSchema = v.pipe(
  v.object({
    base_url: v.pipe(
      v.string(),
      v.description('Scheme, host and optional path prefix of the store'),
    ),
    read: v.object({
      path: v.pipe(
        v.string(),
        v.description(
          'Path template appended to base_url. {workspace} and {path} must each appear here or in a query value.',
        ),
      ),
      query: v.optional(
        v.pipe(
          v.record(v.string(), v.string()),
          v.description('Query parameters; values may use {workspace} and {path}'),
        ),
      ),
      value_pointer: v.optional(
        v.pipe(
          v.string(),
          v.description('JSON pointer to the value in the response; empty means the whole body'),
        ),
      ),
      value_encoding: v.optional(v.picklist(['plain', 'base64'])),
    }),
    path_encoding: v.optional(
      v.pipe(
        v.picklist(['url', 'double_dash', 'raw']),
        v.description('How a variable path becomes a store key (default url)'),
      ),
    ),
    extra_headers: v.optional(v.record(v.string(), v.string())),
    auth: HttpStoreAuthSchema,
    ca_bundle_path: v.optional(
      v.pipe(
        v.string(),
        v.description('PEM bundle of additional CA certificates trusted for the store'),
      ),
    ),
    timeout_secs: v.optional(v.pipe(v.number(), v.integer())),
    skip_ssl_verify: v.optional(v.boolean()),
  }),
  v.description(
    'Read-only secret backend for any secret store with an HTTP API. A secret variable saved with an empty value references the store key derived from its workspace and path.',
  ),
)

export type HttpStoreSettings = v.InferOutput<typeof HttpStoreSettingsSchema>

export const SecretMigrationFailureSchema = v.object({
  workspace_id: v.pipe(v.string(), v.description('Workspace ID where the secret is located')),
  path: v.pipe(v.string(), v.description('Path of the secret that failed to migrate')),
  error: v.pipe(v.string(), v.description('Error message')),
})

export type SecretMigrationFailure = v.InferOutput<typeof SecretMigrationFailureSchema>

export const SecretMigrationReportSchema = v.object({
  total_secrets: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('Total number of secrets found'),
  ),
  migrated_count: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('Number of secrets successfully migrated'),
  ),
  failed_count: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('Number of secrets that failed to migrate'),
  ),
  failures: v.pipe(
    v.array(SecretMigrationFailureSchema),
    v.description('Details of any failures encountered during migration'),
  ),
})

export type SecretMigrationReport = v.InferOutput<typeof SecretMigrationReportSchema>

export const JwksResponseSchema = v.object({
  keys: v.pipe(v.array(v.any()), v.description('Array of JSON Web Keys for JWT verification')),
})

export type JwksResponse = v.InferOutput<typeof JwksResponseSchema>

export const AgentDraftSchema = v.pipe(
  v.partial(
    v.object({
      input_transforms: v.pipe(
        v.any(),
        v.description(
          "The agent's input transforms: provider, system prompt, output type and the rest. The message and attachments come from the case and override anything named here.\n",
        ),
      ),
      tools: v.array(v.any()),
    }),
  ),
  v.description(
    "The brain and tools of an agent, as the flow editor holds them. Carried by the request and present exactly when the subject kind is `agent_draft` — the edits exist only in the editor — where it is the whole definition of what ran: the run goes through the same unlinked branch of the agent executor the editor's own test uses.\n",
  ),
)

export type AgentDraft = v.InferOutput<typeof AgentDraftSchema>

export const EvalSubjectSchema = v.pipe(
  v.object({
    kind: v.pipe(
      v.picklist(['agent', 'agent_draft', 'agent_version']),
      v.description(
        "`agent` runs the ai_agent resource as it is deployed when the run opens, `agent_draft` the caller's unsaved edits of it as the editor holds them (carried in `draft`), and `agent_version` one past version named by `version`. The first and last are read server-side; all three are inlined into the run, so every case of a run executes one configuration: a deploy part-way through changes what the next run measures, never this one.\n",
      ),
    ),
    path: v.pipe(v.string(), v.description('Path of the ai_agent resource.')),
    version: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description(
          "The agent's per-path version number when the run opened: how many times the resource had been saved, not a resource_version row id. For `agent` and `agent_draft` it names the configuration the run read and every case executed. For `agent_version` it is the request's own, says which version to inline, and is required.\n",
        ),
      ),
    ),
    draft: v.optional(AgentDraftSchema),
    draft_hash: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Hash of the configuration a draft run executed, stamped server-side. A draft moves without the version moving, so this is what dates a run of one. It is also what recognises a draft run whose configuration was later deployed: when it matches the agent as deployed, the run's kind and version are rewritten to that version, once, and the hash is kept as what the resolution rests on.\n",
        ),
      ),
    ),
  }),
  v.description('What an eval run is executed against.'),
)

export type EvalSubject = v.InferOutput<typeof EvalSubjectSchema>

export const ScorerSchema = v.pipe(
  v.object({
    id: v.optional(v.string()),
    name: v.optional(
      v.pipe(v.string(), v.description('Column header. Defaults to the last segment of the path.')),
    ),
    pass_if: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'A score at or above this counts as a pass, and the column reports a pass rate beside its mean. Applied when results are read rather than when they are produced, so moving the line re-reads every score already recorded instead of invalidating them.\n',
        ),
      ),
    ),
    kind: v.picklist(['script', 'agent']),
    path: v.pipe(
      v.string(),
      v.description('The script, or the ai_agent resource used as a judge.'),
    ),
  }),
  v.description(
    'A scorer is a column of the results table, and it is always a runnable: an ai_agent resource sent the run to grade, or a script handed the run as an argument. `id` is assigned when the scorer is added to a dataset and never reused: it is what makes a column the same column across experiments when the scorer is renamed, and a delta is only ever computed between two scores carrying the same id. A scorer sent without an id is given one.\n',
  ),
)

export type Scorer = v.InferOutput<typeof ScorerSchema>

export const EvalDatasetSchema = v.object({
  path: v.pipe(v.string(), v.maxCodePoints(255)),
  summary: v.optional(v.pipe(v.string(), v.maxCodePoints(1000))),
  scorers: v.optional(
    v.pipe(
      v.array(ScorerSchema),
      v.description('The columns of the results table, in display order.'),
    ),
  ),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  created_by: v.string(),
  edited_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  edited_by: v.string(),
})

export type EvalDataset = v.InferOutput<typeof EvalDatasetSchema>

export const EvalCaseInputSchema = v.pipe(
  v.partial(v.object({ user_message: v.string(), user_attachments: v.array(v.object({})) })),
  v.description('The inputs a standalone run feeds the agent.'),
)

export type EvalCaseInput = v.InferOutput<typeof EvalCaseInputSchema>

export const NewEvalCaseSchema = v.partial(
  v.object({
    input: EvalCaseInputSchema,
    expected: v.pipe(v.any(), v.description('Reference output a scorer compares a rerun against.')),
  }),
)

export type NewEvalCase = v.InferOutput<typeof NewEvalCaseSchema>

export const SaveEvalCaseSchema = v.intersect([
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Absent for a case the dataset does not hold yet.'),
      ),
    }),
  ),
  NewEvalCaseSchema,
])

export type SaveEvalCase = v.InferOutput<typeof SaveEvalCaseSchema>

export const EvalCaseSchema = v.intersect([
  v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    created_by: v.string(),
  }),
  NewEvalCaseSchema,
])

export type EvalCase = v.InferOutput<typeof EvalCaseSchema>

export const ExperimentScoreSchema = v.pipe(
  v.object({
    scorer_id: v.string(),
    name: v.pipe(
      v.string(),
      v.description(
        "What the column is called in the dataset that ran it, resolved server-side because a list of runs spanning datasets cannot hold every dataset's scorers to look it up.\n",
      ),
    ),
    kind: v.picklist(['agent', 'script']),
    mean: v.optional(v.number()),
    pass_rate: v.optional(
      v.pipe(
        v.number(),
        v.description(
          "The share of scored cells at or above the column's threshold, for a column that has one. Absent where the column has no threshold and the mean is the whole headline.\n",
        ),
      ),
    ),
    scored: v.pipe(v.number(), v.integer()),
    failed: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        "How many of the run's cells the column failed on. A column that failed on all of them has no number to report and is still one of the columns that ran.\n",
      ),
    ),
  }),
  v.description(
    "One scorer's headline for one run: the two numbers a column reports, over that run's cells.",
  ),
)

export type ExperimentScore = v.InferOutput<typeof ExperimentScoreSchema>

export const EvalExperimentSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    dataset: v.string(),
    subject: EvalSubjectSchema,
    run_number: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        "This agent's nth run of this dataset, allocated once and never reused. What a run is called. Numbered per agent rather than per subject kind: runs of what is deployed and runs of its draft are the same agent's history.\n",
      ),
    ),
    run_job_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The flow executing the run: one job holding every case and its scores.\n'),
    ),
    case_count: v.pipe(v.number(), v.integer()),
    scores: v.optional(
      v.pipe(
        v.array(ExperimentScoreSchema),
        v.description(
          'What the run scored, one entry per scorer that produced a number. Carried on the run itself so a list of runs can say what each one scored without reading every cell of every one of them. Empty on a run whose scores have not been read yet.\n',
        ),
      ),
    ),
    running: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether the flow executing this run is still going. What makes a list of runs worth watching rather than worth reloading.\n',
        ),
      ),
    ),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    created_by: v.string(),
  }),
  v.description(
    'One run of a dataset: written once when the dataset is run, and only ever read afterwards. The case set it executed is returned by the results endpoint, not here: a listing would otherwise send the whole dataset back once per experiment.',
  ),
)

export type EvalExperiment = v.InferOutput<typeof EvalExperimentSchema>

export const CellScoreSchema = v.pipe(
  v.object({
    scorer_id: v.string(),
    score: v.optional(v.number()),
    reason: v.optional(v.string()),
    checks: v.optional(v.any()),
    error: v.optional(v.string()),
    not_applicable: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "The scorer read this case and had nothing to measure on it. Left out of the column's mean and pass rate rather than counted as a zero.\n",
        ),
      ),
    ),
    pending: v.pipe(v.boolean(), v.description('A scoring job is still running for this cell.')),
    passed: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "Which side of the scorer's `pass_if` threshold the score fell on. Absent when the column has no threshold, or has no score yet.\n",
        ),
      ),
    ),
    baseline: v.optional(
      v.pipe(v.number(), v.description("The same scorer's number on the baseline experiment.")),
    ),
    definition_changed: v.pipe(
      v.boolean(),
      v.description(
        "The baseline's score came from a different definition of this scorer, so the delta is a change of scorer as much as a change of agent.\n",
      ),
    ),
  }),
  v.description("One scorer's verdict on one run, and how it compares with the baseline."),
)

export type CellScore = v.InferOutput<typeof CellScoreSchema>

export const ExperimentRowSchema = v.object({
  case_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  input: EvalCaseInputSchema,
  expected: v.optional(v.any()),
  job_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'The iteration that ran this case. Absent between a run being recorded and its flow reaching this case, which reads as a case still to run.\n',
      ),
    ),
  ),
  status: v.pipe(
    v.picklist(['running', 'success', 'failure', 'canceled', 'skipped', 'unavailable']),
    v.description(
      "The case's status; `running` until its iteration completes, and `unavailable` for a case whose job was retained away before anything read what it produced.\n",
    ),
  ),
  output: v.optional(
    v.pipe(
      v.string(),
      v.description("The agent's answer. The full trajectory stays reachable through job_id."),
    ),
  ),
  subject_version: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The agent version this cell ran against. Cells of one experiment can differ, which the table says rather than averaging two versions silently.\n',
      ),
    ),
  ),
  subject_draft_hash: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'For a run of unsaved edits, the hash of the configuration this cell ran. Edits move without a version changing, so this is what identifies what ran, and what recognises a run whose edits were later saved as a run of that version.\n',
      ),
    ),
  ),
  scores: v.pipe(
    v.array(CellScoreSchema),
    v.description('One entry per scorer of the dataset, in column order.'),
  ),
})

export type ExperimentRow = v.InferOutput<typeof ExperimentRowSchema>

export const ScorerMeanSchema = v.pipe(
  v.object({
    scorer_id: v.string(),
    mean: v.optional(v.number()),
    baseline_mean: v.optional(v.number()),
    pass_rate: v.optional(
      v.pipe(
        v.number(),
        v.description(
          "The share of scored cells that passed, for a column with a threshold. Reported beside the mean rather than instead of it: a pass rate says how many cases are good enough, a mean says by how much, and neither answers the other's question.\n",
        ),
      ),
    ),
    baseline_pass_rate: v.optional(v.number()),
    scored: v.pipe(v.number(), v.integer()),
    missing_in_baseline: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Cells the baseline has no score for, so a column the baseline never ran shows as unscored rather than as a spurious difference.',
      ),
    ),
    definition_changed: v.boolean(),
  }),
  v.description(
    "A column's summary. There is no single number for a dataset: averaging a judge with an exact match would invent one.\n",
  ),
)

export type ScorerMean = v.InferOutput<typeof ScorerMeanSchema>

export const SlackAgentChannelSchema = v.object({
  channel_id: v.string(),
  channel_name: v.string(),
  agent_path: v.string(),
  is_default: v.pipe(
    v.boolean(),
    v.description('whether the agent answers bot mentions in the channel that name no agent'),
  ),
})

export type SlackAgentChannel = v.InferOutput<typeof SlackAgentChannelSchema>

export const FlowConversationSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Unique identifier for the conversation'),
  ),
  workspace_id: v.pipe(
    v.string(),
    v.description('The workspace ID where the conversation belongs'),
  ),
  flow_path: v.pipe(v.string(), v.description('Path of the flow this conversation is for')),
  title: v.optional(
    v.pipe(v.nullable(v.string()), v.description('Optional title for the conversation')),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('When the conversation was created'),
  ),
  updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('When the conversation was last updated'),
  ),
  created_by: v.pipe(v.string(), v.description('Username who created the conversation')),
  is_test: v.pipe(
    v.boolean(),
    v.description("Started from the flow editor's test panel rather than a deployed run"),
  ),
  running_turn: v.optional(
    v.pipe(
      v.nullable(
        v.object({
          job_id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('The flow run of the turn'),
          ),
          user_seq: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('created_seq of the user message that started the turn'),
          ),
        }),
      ),
      v.description(
        'The turn the conversation is still answering, set by the list endpoint: its newest user message, while the flow run it started is queued or running. A run into this conversation is refused with 409 until the turn ends.',
      ),
    ),
  ),
})

export type FlowConversation = v.InferOutput<typeof FlowConversationSchema>

export const FlowConversationMessageSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Unique identifier for the message'),
  ),
  conversation_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The conversation this message belongs to'),
  ),
  message_type: v.pipe(
    v.picklist(['user', 'assistant', 'system', 'tool']),
    v.description('Type of the message'),
  ),
  content: v.pipe(v.string(), v.description('The message content')),
  job_id: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('Associated job ID if this message came from a flow run'),
    ),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('When the message was created'),
  ),
  created_seq: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('Monotonic cursor assigned when the message is inserted'),
  ),
  step_name: v.optional(
    v.pipe(v.string(), v.description('The step name that produced that message')),
  ),
  success: v.optional(v.pipe(v.boolean(), v.description('Whether the message is a success'))),
  tool_arguments: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        "On a tool row, the arguments the model wrote for the call. For a script, flow or AI agent tool these exclude the inputs its step wires in, which only the tool's job holds. Null for a provider-native web search, whose query the provider does not return.",
      ),
    ),
  ),
  tool_result: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        "On a tool row, the text the model got back from the call, or what the call failed with — the row's own text names the tool rather than the reason. For a provider-native web search, its citations.",
      ),
    ),
  ),
  reasoning: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        "On an answer, the thinking that produced it; on a tool row, the thinking that led to the call. Each round's thinking is on one row. The agent job's result keeps the turn's thinking as a single string.",
      ),
    ),
  ),
  attachments: v.optional(
    v.pipe(
      v.nullable(
        v.array(
          v.object({
            input: v.pipe(v.string(), v.description('The flow input that held the file')),
            s3: v.pipe(v.string(), v.description("The file's key in object storage")),
            storage: v.optional(
              v.pipe(
                v.string(),
                v.description('The secondary storage holding the file, absent for the primary one'),
              ),
            ),
            filename: v.optional(v.string()),
          }),
        ),
      ),
      v.description(
        'The files a user message carried, as object-storage references: every flow input other than user_message that held one or a list of them, at most 20. Never file bytes or a presigned URL.',
      ),
    ),
  ),
})

export type FlowConversationMessage = v.InferOutput<typeof FlowConversationMessageSchema>

export const EndpointToolSchema = v.object({
  name: v.pipe(v.string(), v.description('The tool name/operation ID')),
  description: v.pipe(v.string(), v.description('Short description of the tool')),
  instructions: v.pipe(v.string(), v.description('Detailed instructions for using the tool')),
  path: v.pipe(v.string(), v.description('API endpoint path')),
  method: v.pipe(v.string(), v.description('HTTP method (GET, POST, etc.)')),
  path_params_schema: v.optional(
    v.pipe(v.nullable(v.object({})), v.description('JSON schema for path parameters')),
  ),
  query_params_schema: v.optional(
    v.pipe(v.nullable(v.object({})), v.description('JSON schema for query parameters')),
  ),
  body_schema: v.optional(
    v.pipe(v.nullable(v.object({})), v.description('JSON schema for request body')),
  ),
})

export type EndpointTool = v.InferOutput<typeof EndpointToolSchema>

export const AIProviderSchema = v.picklist([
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

export type AIProvider = v.InferOutput<typeof AIProviderSchema>

export const GitSyncObjectTypeSchema = v.picklist([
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

export type GitSyncObjectType = v.InferOutput<typeof GitSyncObjectTypeSchema>

export const AIProviderModelSchema = v.object({ model: v.string(), provider: AIProviderSchema })

export type AIProviderModel = v.InferOutput<typeof AIProviderModelSchema>

export const AIProviderConfigSchema = v.object({
  resource_path: v.string(),
  models: v.array(v.string()),
  web_search_enabled: v.optional(v.boolean()),
})

export type AIProviderConfig = v.InferOutput<typeof AIProviderConfigSchema>

export const FreeTierInfoSchema = v.pipe(
  v.object({
    exhausted: v.pipe(
      v.boolean(),
      v.description(
        'The one-time grant is spent; no provider is served and the user must add their own API key.',
      ),
    ),
    used_ratio: v.pipe(v.number(), v.description('Fraction of the grant consumed, 0 to 1.')),
  }),
  v.description(
    "Read-only. Present when the workspace has no AI provider of its own and is running on Windmill's free tier. Ignored on write.",
  ),
)

export type FreeTierInfo = v.InferOutput<typeof FreeTierInfoSchema>

export const ModelPriceOverrideSchema = v.pipe(
  v.object({
    input: v.pipe(v.number(), v.minValue(0), v.maxValue(1000)),
    output: v.pipe(v.number(), v.minValue(0), v.maxValue(1000)),
    cache_read: v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1000))),
    cache_write: v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1000))),
  }),
  v.description('negotiated rates in USD per million tokens, keyed `provider:model`'),
)

export type ModelPriceOverride = v.InferOutput<typeof ModelPriceOverrideSchema>

export const AIWebSearchConfigSchema = v.pipe(
  v.object({
    provider: v.picklist(['exa', 'tavily', 'linkup', 'deepseek']),
    resource_path: v.string(),
  }),
  v.description(
    "The search API the AI chat searches the web and reads pages through when the model's provider has no built-in web search. Read from the workspace's own settings like `copilot_disabled`.",
  ),
)

export type AIWebSearchConfig = v.InferOutput<typeof AIWebSearchConfigSchema>

export const AIConfigSchema = v.partial(
  v.object({
    providers: v.record(v.string(), AIProviderConfigSchema),
    default_model: AIProviderModelSchema,
    metadata_model: AIProviderModelSchema,
    code_completion_model: AIProviderModelSchema,
    custom_prompts: v.record(v.string(), v.string()),
    max_tokens_per_model: v.record(
      v.string(),
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2000000)),
    ),
    free_tier: FreeTierInfoSchema,
    model_pricing: v.record(v.string(), ModelPriceOverrideSchema),
    context_window_per_model: v.pipe(
      v.record(v.string(), v.pipe(v.number(), v.integer(), v.minValue(1024), v.maxValue(10000000))),
      v.description(
        'Context window in tokens per `provider:model`, overriding the built-in table the AI chat uses to decide when to compact its history.',
      ),
    ),
    copilot_disabled: v.pipe(
      v.boolean(),
      v.description(
        "Hides the Windmill AI assistant (chat, sessions, code generation, completion, fixes) from the workspace UI. Read from the workspace's own settings even when the providers served fall back to the instance config. AI agent steps and the AI sandbox in flows are unaffected.",
      ),
    ),
    sessions_storage_disabled: v.pipe(
      v.boolean(),
      v.description(
        "Stops browsers from backing their AI sessions up to the workspace's object storage. Read from the workspace's own settings like `copilot_disabled`.",
      ),
    ),
    sessions_retention_days: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(3650)),
      v.description(
        "The server deletes the backup of a session no push has reached for this many days. Unset keeps backups until the user deletes the session. Read from the workspace's own settings like `copilot_disabled`.",
      ),
    ),
    web_search: AIWebSearchConfigSchema,
  }),
)

export type AIConfig = v.InferOutput<typeof AIConfigSchema>

export const AISessionBackupListingSchema = v.object({
  id: v.string(),
  updated_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  epoch: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      "the session's move count when this copy was pushed; of a session two workspaces list, the copy with the higher one is the later",
    ),
  ),
})

export type AISessionBackupListing = v.InferOutput<typeof AISessionBackupListingSchema>

export const AISessionBackupImageSchema = v.object({
  chat_id: v.string(),
  id: v.string(),
  data_url: v.string(),
})

export type AISessionBackupImage = v.InferOutput<typeof AISessionBackupImageSchema>

export const AISessionBackupChatSchema = v.object({ id: v.string(), record: v.any() })

export type AISessionBackupChat = v.InferOutput<typeof AISessionBackupChatSchema>

export const AISessionBackupCursorSchema = v.pipe(
  v.object({ id: v.string(), images: v.boolean(), after: v.string() }),
  v.description(
    'where a pull of a session that did not fit one answer whole picks up; the rest of the session follows a pull naming that session alone with this as `resume`',
  ),
)

export type AISessionBackupCursor = v.InferOutput<typeof AISessionBackupCursorSchema>

export const AISessionBackupSchema = v.object({
  id: v.string(),
  head: v.any(),
  chats: v.array(AISessionBackupChatSchema),
  images: v.array(AISessionBackupImageSchema),
  artifacts: v.optional(v.any()),
  next: v.optional(AISessionBackupCursorSchema),
  listing: v.pipe(
    v.string(),
    v.description(
      "a fingerprint of the session's listing; pages of one session whose fingerprints differ do not belong together",
    ),
  ),
  moved: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'the backup kept changing while this page was read, so it may mix two versions; the browser starts the session over',
      ),
    ),
  ),
})

export type AISessionBackup = v.InferOutput<typeof AISessionBackupSchema>

export const AISessionBackupPushSchema = v.object({
  id: v.string(),
  head: v.optional(v.any()),
  chats: v.optional(v.array(AISessionBackupChatSchema)),
  images: v.optional(v.array(AISessionBackupImageSchema)),
  artifacts: v.optional(v.any()),
  delete_chats: v.optional(v.array(v.string())),
  delete_images: v.optional(v.array(v.object({ chat_id: v.string(), id: v.string() }))),
  partial: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'more parts of this session follow, in this push or a later one; the session is not listed on this one. Such a part names its push (`push`), or it is refused',
      ),
    ),
  ),
  whole: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'a part of a push of the session whole; the head is on the part that opens it, which replaces whatever the storage holds of the session, and every piece the browser has is on one of them. An incremental part instead rides on a session the storage lists and is refused with needs_whole when it lists none',
      ),
    ),
  ),
  push: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'a push split over several parts names itself on each with a token the browser draws; the part that opens it unlists the session and the last part lists it again, and a later part is written only while that token is the one there (refused with needs_whole otherwise)',
      ),
    ),
  ),
  opens: v.optional(v.pipe(v.boolean(), v.description('this part opens the push named by `push`'))),
  epoch: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        "the session's move count (its record's `moves`), kept with the marker that lists the session; an incremental part rides on the marker of the same count",
      ),
    ),
  ),
})

export type AISessionBackupPush = v.InferOutput<typeof AISessionBackupPushSchema>

export const AITokenUsageEventSchema = v.object({
  provider: AIProviderSchema,
  model: v.string(),
  session_id: v.optional(v.string()),
  input_tokens: v.optional(v.pipe(v.number(), v.integer())),
  cache_read_tokens: v.optional(v.pipe(v.number(), v.integer())),
  cache_write_tokens: v.optional(v.pipe(v.number(), v.integer())),
  output_tokens: v.optional(v.pipe(v.number(), v.integer())),
  reported_cost_nano_usd: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('only set by providers that bill back an exact figure'),
    ),
  ),
  requests: v.optional(v.pipe(v.number(), v.integer())),
})

export type AITokenUsageEvent = v.InferOutput<typeof AITokenUsageEventSchema>

export const AITokenUsageBucketSchema = v.object({
  key: v.pipe(
    v.string(),
    v.description("the grouped dimension's value; empty when grouping by model"),
  ),
  provider: v.string(),
  model: v.string(),
  input_tokens: v.pipe(v.number(), v.integer()),
  cache_read_tokens: v.pipe(v.number(), v.integer()),
  cache_write_tokens: v.pipe(v.number(), v.integer()),
  output_tokens: v.pipe(v.number(), v.integer()),
  reported_cost_nano_usd: v.optional(v.pipe(v.number(), v.integer())),
  requests: v.pipe(v.number(), v.integer()),
})

export type AITokenUsageBucket = v.InferOutput<typeof AITokenUsageBucketSchema>

export const SharedAiArtifactInfoSchema = v.object({
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  name: v.string(),
  kind: v.picklist(['md', 'html']),
  version: v.pipe(v.number(), v.integer()),
  created_by: v.string(),
  shared_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  expires_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export type SharedAiArtifactInfo = v.InferOutput<typeof SharedAiArtifactInfoSchema>

export const SharedAiSessionInfoSchema = v.object({
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  name: v.string(),
  is_public: v.boolean(),
  message_count: v.pipe(v.number(), v.integer()),
  created_by: v.string(),
  shared_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export type SharedAiSessionInfo = v.InferOutput<typeof SharedAiSessionInfoSchema>

export const InstanceAIProviderSummarySchema = v.object({
  provider: AIProviderSchema,
  models: v.array(v.string()),
})

export type InstanceAIProviderSummary = v.InferOutput<typeof InstanceAIProviderSummarySchema>

export const InstanceAISummarySchema = v.object({
  providers: v.array(InstanceAIProviderSummarySchema),
  default_model: v.optional(AIProviderModelSchema),
  metadata_model: v.optional(AIProviderModelSchema),
  code_completion_model: v.optional(AIProviderModelSchema),
})

export type InstanceAISummary = v.InferOutput<typeof InstanceAISummarySchema>

export const AlertSchema = v.object({
  name: v.string(),
  tags_to_monitor: v.array(v.string()),
  jobs_num_threshold: v.pipe(v.number(), v.integer()),
  alert_cooldown_seconds: v.pipe(v.number(), v.integer()),
  alert_time_threshold_seconds: v.pipe(v.number(), v.integer()),
})

export type Alert = v.InferOutput<typeof AlertSchema>

export const ConfigsSchema = v.nullable(v.partial(v.object({ alerts: v.array(AlertSchema) })))

export type Configs = v.InferOutput<typeof ConfigsSchema>

export const ScriptLangSchema = v.picklist([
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

export type ScriptLang = v.InferOutput<typeof ScriptLangSchema>

export const WorkspaceDependenciesSchema = v.object({
  id: v.pipe(v.number(), v.integer()),
  archived: v.boolean(),
  name: v.optional(v.string()),
  description: v.optional(v.string()),
  content: v.string(),
  language: ScriptLangSchema,
  workspace_id: v.string(),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export type WorkspaceDependencies = v.InferOutput<typeof WorkspaceDependenciesSchema>

export const NewWorkspaceDependenciesSchema = v.object({
  workspace_id: v.pipe(v.string(), v.description('must equal the workspace in the request path')),
  language: ScriptLangSchema,
  name: v.optional(v.string()),
  description: v.optional(v.string()),
  content: v.string(),
})

export type NewWorkspaceDependencies = v.InferOutput<typeof NewWorkspaceDependenciesSchema>

export const RunnableItemSchema = v.pipe(
  v.object({
    type: v.picklist(['script', 'flow', 'app', 'agent']),
    path: v.string(),
    summary: v.optional(v.string()),
    workspace_id: v.optional(v.string()),
    extra_perms: v.optional(v.record(v.string(), v.boolean())),
    starred: v.optional(v.boolean()),
    archived: v.optional(v.boolean()),
    is_draft: v.optional(v.boolean()),
    draft_only: v.optional(v.nullable(v.boolean())),
    draft_path: v.optional(v.string()),
    draft_users: v.optional(v.array(v.object({}))),
    labels: v.optional(v.array(v.string())),
    inherited_labels: v.optional(v.array(v.string())),
    ws_error_handler_muted: v.optional(v.boolean()),
    edited_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    hash: v.optional(
      v.pipe(v.string(), v.description('script version hash as a 16-char hex string')),
    ),
    language: v.optional(v.string()),
    kind: v.optional(v.string()),
    auto_kind: v.optional(v.string()),
    use_codebase: v.optional(v.boolean()),
    has_deploy_errors: v.optional(v.boolean()),
    chat_input_enabled: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "flow-only. `chat_input_enabled` of the flow's value, projected so the list can mark flows that open as a chat. Omitted when the value has no such field.",
        ),
      ),
    ),
    raw_app: v.optional(v.boolean()),
    execution_mode: v.optional(v.string()),
    id: v.optional(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    version: v.optional(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    agent_memory: v.optional(
      v.pipe(v.any(), v.description("agent-only. The agent's `memory` setting.")),
    ),
    ws_specific: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'agent-only. Whether the agent is workspace-specific, which keeps it out of deploys to other workspaces.',
        ),
      ),
    ),
  }),
  v.description(
    "A row in the merged runnables listing. `type` is the discriminator;\nkind-specific fields (hash/language/kind for scripts, execution_mode/\nversion for apps, agent_memory/ws_specific for agents) are present only\nfor that kind. An agent is an `ai_agent` resource whose description is\nreported as `summary`. `edited_at` is the unified last-updated time (a\nscript's created_at, a flow/app/agent's edit time).\n",
  ),
)

export type RunnableItem = v.InferOutput<typeof RunnableItemSchema>

export const ListableScriptSchema = v.pipe(
  v.object({
    hash: v.string(),
    path: v.string(),
    summary: v.string(),
    description: v.optional(v.string()),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    archived: v.boolean(),
    extra_perms: v.record(v.string(), v.boolean()),
    language: ScriptLangSchema,
    kind: v.picklist(['script', 'failure', 'trigger', 'approval', 'preprocessor']),
    starred: v.boolean(),
    tag: v.nullable(v.string()),
    draft_only: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'True on rows built from a draft that was never deployed. Omitted\non deployed rows.\n',
        ),
      ),
    ),
    has_deploy_errors: v.boolean(),
    ws_error_handler_muted: v.nullable(v.boolean()),
    auto_kind: v.optional(v.string()),
    use_codebase: v.optional(v.pipe(v.boolean(), v.description('Omitted when false.'))),
    deployment_msg: v.optional(
      v.pipe(v.string(), v.description('Only returned with `with_deployment_msg=true`.')),
    ),
    labels: v.optional(v.array(v.string())),
    inherited_labels: v.optional(v.array(v.string())),
    is_draft: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'True when the authed user has a draft for this\nscript — either no deployed row exists at this\npath (draft-only) or the user saved a per-user\ndraft on top of the deployed row. Omitted when false.\n',
        ),
      ),
    ),
    draft_path: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'User-typed path the editor has staged but not\nyet deployed. Surfaced for draft-only rows so\nthe home list can render the meaningful name\ninstead of the autogenerated\n`u/{user}/draft_{uuid}` URL path. Omitted\nwhen unchanged.\n',
        ),
      ),
    ),
    draft_users: v.optional(
      v.pipe(
        v.array(v.partial(v.object({ username: v.nullable(v.string()) }))),
        v.description(
          "Workspace users (including the authed user, and\nthe legacy NULL-email row if any) who have a\nper-user draft at this path. Drives the home\npage's user-avatar circles inside the Draft\nbadge. Omitted when no drafts exist.\n",
        ),
      ),
    ),
  }),
  v.description(
    "A script as returned by the list endpoint: the deployed row's summary\nfields, without its content, lock or schema.\n",
  ),
)

export type ListableScript = v.InferOutput<typeof ListableScriptSchema>

export const ScriptModuleSchema = v.pipe(
  v.object({
    content: v.pipe(v.string(), v.description('The source code content of this module')),
    language: ScriptLangSchema,
    lock: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description("Lock file content for this module's dependencies"),
      ),
    ),
  }),
  v.description('An additional module file associated with a script'),
)

export type ScriptModule = v.InferOutput<typeof ScriptModuleSchema>

export const ScriptSchema = v.object({
  workspace_id: v.optional(v.string()),
  hash: v.string(),
  path: v.string(),
  parent_hashes: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'The first element is the direct parent of the script, the second is the parent of the first, etc\n',
      ),
    ),
  ),
  summary: v.string(),
  description: v.string(),
  content: v.string(),
  created_by: v.string(),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  archived: v.boolean(),
  schema: v.optional(v.object({})),
  deleted: v.boolean(),
  is_template: v.boolean(),
  extra_perms: v.record(v.string(), v.boolean()),
  lock: v.optional(v.string()),
  lock_error_logs: v.optional(v.string()),
  language: ScriptLangSchema,
  kind: v.picklist(['script', 'failure', 'trigger', 'command', 'approval', 'preprocessor']),
  starred: v.boolean(),
  tag: v.optional(v.string()),
  draft_only: v.optional(v.boolean()),
  envs: v.optional(v.array(v.string())),
  concurrent_limit: v.optional(v.pipe(v.number(), v.integer())),
  concurrency_time_window_s: v.optional(v.pipe(v.number(), v.integer())),
  on_concurrency_limit: v.optional(
    v.pipe(
      v.picklist(['queue', 'fail']),
      v.description(
        'What a run does when its concurrency limit is reached when a worker picks it up. `queue` (default) re-queues it to a later slot, `fail` ends it immediately as failed.',
      ),
    ),
  ),
  concurrency_key: v.optional(v.string()),
  debounce_key: v.optional(v.string()),
  debounce_delay_s: v.optional(v.pipe(v.number(), v.integer())),
  debounce_args_to_accumulate: v.optional(v.array(v.string())),
  max_total_debouncing_time: v.optional(v.pipe(v.number(), v.integer())),
  max_total_debounces_amount: v.optional(v.pipe(v.number(), v.integer())),
  cache_ttl: v.optional(v.number()),
  cache_ignore_s3_path: v.optional(v.boolean()),
  dedicated_worker: v.optional(v.boolean()),
  ws_error_handler_muted: v.optional(v.boolean()),
  priority: v.optional(v.pipe(v.number(), v.integer())),
  restart_unless_cancelled: v.optional(v.boolean()),
  timeout: v.optional(v.pipe(v.number(), v.integer())),
  delete_after_secs: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        "If set, delete the job's args, result and logs after this many seconds following job completion",
      ),
    ),
  ),
  visible_to_runner_only: v.optional(v.boolean()),
  auto_kind: v.optional(v.string()),
  codebase: v.optional(v.string()),
  has_preprocessor: v.boolean(),
  on_behalf_of_email: v.optional(v.string()),
  on_behalf_of: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Authorization identity the runnable runs as: u/{username}, g/{group}, or a bare email when the username is itself email-shaped. The only stored half of the identity; on_behalf_of_email is derived from it.',
      ),
    ),
  ),
  modules: v.optional(
    v.pipe(
      v.nullable(v.record(v.string(), ScriptModuleSchema)),
      v.description('Additional script modules keyed by relative file path'),
    ),
  ),
  labels: v.optional(v.array(v.string()), []),
  job_token_scopes: v.optional(
    v.pipe(
      v.nullable(v.array(v.string())),
      v.description(
        'Scopes the token of every job of this runnable is restricted to (domain:action[:resource], e.g. oidc:write). Jobs it starts, flow steps and AI agent tools inherit the restriction. Unset, the job token carries the full permissions of the identity the job runs as; an empty list leaves it no API access beyond its own job.',
      ),
    ),
  ),
  inherited_labels: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'Labels inherited from the parent folder, computed at read time. Read-only — edit them on the folder.\n',
      ),
    ),
  ),
})

export type Script = v.InferOutput<typeof ScriptSchema>

export const NewScriptSchema = v.object({
  path: v.string(),
  parent_hash: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "The hash of the version this one supersedes: deploying with it archives that version and chains the new one onto its history, and a `path` differing from the superseded version's moves the script there.",
      ),
    ),
  ),
  auto_parent: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'When true, the backend resolves the parent to the current deployed head for this path within the transaction (ignoring parent_hash), instead of failing with a "lineage must be linear" error when the supplied parent_hash is stale.',
      ),
    ),
  ),
  summary: v.string(),
  description: v.optional(v.string()),
  content: v.string(),
  schema: v.optional(
    v.pipe(
      v.object({}),
      v.description(
        "JSON Schema of the arguments of `main`, which is what a run form and an MCP tool offer. Omitted (or `{}`), it is inferred from `content` for TypeScript, Python, Go, Bash, PowerShell, SQL, GraphQL and Ansible scripts. For other languages, or code that does not parse, a new script gets none. A new version of an existing script also keeps what the previous version's schema says about each argument, or that whole schema when nothing can be inferred. A dbt script always takes its schema from its descriptor, whatever is sent.",
      ),
    ),
  ),
  is_template: v.optional(v.boolean()),
  lock: v.optional(v.string()),
  language: ScriptLangSchema,
  kind: v.optional(
    v.picklist(['script', 'failure', 'trigger', 'command', 'approval', 'preprocessor']),
  ),
  tag: v.optional(v.string()),
  envs: v.optional(v.array(v.string())),
  concurrent_limit: v.optional(v.pipe(v.number(), v.integer())),
  concurrency_time_window_s: v.optional(v.pipe(v.number(), v.integer())),
  on_concurrency_limit: v.optional(
    v.pipe(
      v.picklist(['queue', 'fail']),
      v.description(
        'What a run does when its concurrency limit is reached when a worker picks it up. `queue` (default) re-queues it to a later slot, `fail` ends it immediately as failed.',
      ),
    ),
  ),
  cache_ttl: v.optional(v.number()),
  cache_ignore_s3_path: v.optional(v.boolean()),
  dedicated_worker: v.optional(v.boolean()),
  ws_error_handler_muted: v.optional(v.boolean()),
  priority: v.optional(v.pipe(v.number(), v.integer())),
  restart_unless_cancelled: v.optional(v.boolean()),
  timeout: v.optional(v.pipe(v.number(), v.integer())),
  delete_after_secs: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        "If set, delete the job's args, result and logs after this many seconds following job completion",
      ),
    ),
  ),
  deployment_message: v.optional(v.string()),
  concurrency_key: v.optional(v.string()),
  debounce_key: v.optional(v.string()),
  debounce_delay_s: v.optional(v.pipe(v.number(), v.integer())),
  debounce_args_to_accumulate: v.optional(v.array(v.string())),
  max_total_debouncing_time: v.optional(v.pipe(v.number(), v.integer())),
  max_total_debounces_amount: v.optional(v.pipe(v.number(), v.integer())),
  visible_to_runner_only: v.optional(v.boolean()),
  auto_kind: v.optional(v.string()),
  codebase: v.optional(v.string()),
  has_preprocessor: v.optional(v.boolean()),
  on_behalf_of_email: v.optional(v.string()),
  on_behalf_of: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Authorization identity to run as: u/{username}, g/{group}, or a bare email when the username is itself email-shaped. Supply this or on_behalf_of_email; when only the address is given it is resolved to the account it names, and an address naming nobody is rejected. A pair that disagrees is rejected.',
      ),
    ),
  ),
  preserve_on_behalf_of: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "When true and the caller is a member of the 'wm_deployers' group, preserves the original on_behalf_of_email / on_behalf_of pair instead of overwriting it with the caller's own identity.",
      ),
    ),
  ),
  assets: v.optional(
    v.array(
      v.object({
        path: v.string(),
        kind: AssetKindSchema,
        access_type: v.optional(v.picklist(['r', 'w', 'rw'])),
        alt_access_type: v.optional(v.picklist(['r', 'w', 'rw'])),
      }),
    ),
  ),
  modules: v.optional(
    v.pipe(
      v.nullable(v.record(v.string(), ScriptModuleSchema)),
      v.description('Additional script modules keyed by relative file path'),
    ),
  ),
  labels: v.optional(v.array(v.string())),
  job_token_scopes: v.optional(
    v.pipe(
      v.nullable(v.array(v.string())),
      v.description(
        'Scopes the token of every job of this runnable is restricted to (domain:action[:resource], e.g. oidc:write). Jobs it starts, flow steps and AI agent tools inherit the restriction. Unset, the job token carries the full permissions of the identity the job runs as; an empty list leaves it no API access beyond its own job. Omitting the field keeps the deployed value; null clears it.',
      ),
    ),
  ),
  skip_draft_deletion: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'When true (set by the CLI / git sync), deploying this script does not delete an existing user draft at the same path.',
      ),
    ),
  ),
})

export type NewScript = v.InferOutput<typeof NewScriptSchema>

export const ScriptHistorySchema = v.object({
  script_hash: v.string(),
  deployment_msg: v.optional(v.string()),
  created_at: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  created_by: v.optional(v.string()),
})

export type ScriptHistory = v.InferOutput<typeof ScriptHistorySchema>

export const InputSchema = v.pipe(
  v.looseObject({
    id: v.string(),
    name: v.string(),
    created_by: v.string(),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    is_public: v.boolean(),
    success: v.optional(v.boolean()),
  }),
  v.check((input) => ['args'].every((key) => key in input)),
)

export type Input = v.InferOutput<typeof InputSchema>

export const CreateInputSchema = v.pipe(
  v.looseObject({ name: v.string(), args: v.object({}) }),
  v.check((input) => ['created_by'].every((key) => key in input)),
)

export type CreateInput = v.InferOutput<typeof CreateInputSchema>

export const UpdateInputSchema = v.object({
  id: v.string(),
  name: v.string(),
  is_public: v.boolean(),
})

export type UpdateInput = v.InferOutput<typeof UpdateInputSchema>

export const RunnableTypeSchema = v.picklist(['ScriptHash', 'ScriptPath', 'FlowPath'])

export type RunnableType = v.InferOutput<typeof RunnableTypeSchema>

export const WorkflowStatusSchema = v.partial(
  v.object({
    scheduled_for: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    started_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    duration_ms: v.number(),
    name: v.string(),
  }),
)

export type WorkflowStatus = v.InferOutput<typeof WorkflowStatusSchema>

export const JobTriggerKindSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description('job trigger kind (schedule, http, websocket...)'),
)

export type JobTriggerKind = v.InferOutput<typeof JobTriggerKindSchema>

export const QueuedJobSchema = v.object({
  workspace_id: v.optional(v.string()),
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  parent_job: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  created_by: v.optional(v.string()),
  created_at: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  started_at: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  scheduled_for: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  running: v.boolean(),
  script_path: v.optional(v.string()),
  script_hash: v.optional(v.string()),
  args: v.optional(ScriptArgsSchema),
  logs: v.optional(v.string()),
  raw_code: v.optional(v.string()),
  canceled: v.boolean(),
  canceled_by: v.optional(v.string()),
  canceled_reason: v.optional(v.string()),
  last_ping: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  job_kind: v.picklist([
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
  schedule_path: v.optional(v.string()),
  permissioned_as: v.pipe(
    v.string(),
    v.description(
      'The user (u/userfoo) or group (g/groupfoo) whom\nthe execution of this script will be permissioned_as and by extension its DT_TOKEN.\n',
    ),
  ),
  flow_status: v.optional(FlowStatusSchema),
  workflow_as_code_status: v.optional(WorkflowStatusSchema),
  raw_flow: v.optional(FlowValueSchema),
  is_flow_step: v.boolean(),
  language: v.optional(ScriptLangSchema),
  email: v.string(),
  visible_to_owner: v.boolean(),
  mem_peak: v.optional(v.pipe(v.number(), v.integer())),
  tag: v.string(),
  priority: v.optional(v.pipe(v.number(), v.integer())),
  self_wait_time_ms: v.optional(v.number()),
  aggregate_wait_time_ms: v.optional(v.number()),
  suspend: v.optional(v.number()),
  preprocessed: v.optional(v.boolean()),
  is_retry: v.optional(v.boolean()),
  trigger_kind: v.optional(JobTriggerKindSchema),
  trigger_path: v.optional(
    v.pipe(
      v.string(),
      v.description('Path of the trigger, schedule or app that started the job, if any'),
    ),
  ),
  worker: v.optional(v.string()),
})

export type QueuedJob = v.InferOutput<typeof QueuedJobSchema>

export const CompletedJobSchema = v.object({
  workspace_id: v.optional(v.string()),
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  parent_job: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  created_by: v.string(),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  started_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  completed_at: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  duration_ms: v.pipe(v.number(), v.integer()),
  success: v.boolean(),
  script_path: v.optional(v.string()),
  script_hash: v.optional(v.string()),
  args: v.optional(ScriptArgsSchema),
  result: v.optional(
    v.pipe(
      v.any(),
      v.description(
        "For large results, this may be the placeholder string 'WINDMILL_TOO_BIG'.\nUse the completed job result endpoint to retrieve the full result.\n",
      ),
    ),
  ),
  logs: v.optional(v.string()),
  deleted: v.optional(v.boolean()),
  raw_code: v.optional(v.string()),
  canceled: v.boolean(),
  canceled_by: v.optional(v.string()),
  canceled_reason: v.optional(v.string()),
  job_kind: v.picklist([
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
  schedule_path: v.optional(v.string()),
  permissioned_as: v.pipe(
    v.string(),
    v.description(
      'The user (u/userfoo) or group (g/groupfoo) whom\nthe execution of this script will be permissioned_as and by extension its DT_TOKEN.\n',
    ),
  ),
  flow_status: v.optional(FlowStatusSchema),
  workflow_as_code_status: v.optional(WorkflowStatusSchema),
  raw_flow: v.optional(FlowValueSchema),
  is_flow_step: v.boolean(),
  language: v.optional(ScriptLangSchema),
  is_skipped: v.boolean(),
  email: v.string(),
  visible_to_owner: v.boolean(),
  mem_peak: v.optional(v.pipe(v.number(), v.integer())),
  tag: v.string(),
  priority: v.optional(v.pipe(v.number(), v.integer())),
  labels: v.optional(v.array(v.string())),
  self_wait_time_ms: v.optional(v.number()),
  aggregate_wait_time_ms: v.optional(v.number()),
  preprocessed: v.optional(v.boolean()),
  is_retry: v.optional(v.boolean()),
  resolved: v.optional(
    v.pipe(
      v.boolean(),
      v.description('whether this failed or canceled run has been marked as handled'),
    ),
  ),
  resolved_by: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'who resolved the failure. Enterprise-only, so also absent for a manual resolution outside enterprise; use resolved_automatically to tell the two apart',
      ),
    ),
  ),
  resolved_at: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  resolution_note: v.optional(v.string()),
  resolved_automatically: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'true when a succeeding retry resolved this rather than a person. Explicit rather than inferred from an absent resolved_by, which is also absent for a manual resolution outside enterprise',
      ),
    ),
  ),
  trigger_kind: v.optional(JobTriggerKindSchema),
  trigger_path: v.optional(
    v.pipe(
      v.string(),
      v.description('Path of the trigger, schedule or app that started the job, if any'),
    ),
  ),
  worker: v.optional(v.string()),
})

export type CompletedJob = v.InferOutput<typeof CompletedJobSchema>

export const ExportableCompletedJobSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    parent_job: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    created_by: v.string(),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    started_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    completed_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    duration_ms: v.optional(v.pipe(v.number(), v.integer())),
    script_path: v.optional(v.string()),
    script_hash: v.optional(v.string()),
    args: v.optional(
      v.pipe(v.object({}), v.description('Full job arguments without size restrictions')),
    ),
    result: v.optional(
      v.pipe(v.object({}), v.description('Full job result without size restrictions')),
    ),
    logs: v.optional(v.pipe(v.string(), v.description('Complete job logs from v2_job table'))),
    raw_code: v.optional(v.string()),
    raw_lock: v.optional(v.string()),
    canceled_by: v.optional(v.string()),
    canceled_reason: v.optional(v.string()),
    job_kind: v.picklist([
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
    trigger: v.optional(
      v.pipe(v.string(), v.description('Trigger path for the job (replaces schedule_path)')),
    ),
    trigger_kind: v.optional(
      v.picklist([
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
      ]),
    ),
    permissioned_as: v.string(),
    permissioned_as_email: v.optional(v.string()),
    flow_status: v.optional(
      v.pipe(v.object({}), v.description('Flow status from v2_job_status table')),
    ),
    workflow_as_code_status: v.optional(v.object({})),
    raw_flow: v.optional(v.object({})),
    is_flow_step: v.optional(v.boolean()),
    language: v.optional(ScriptLangSchema),
    is_skipped: v.optional(v.boolean()),
    email: v.string(),
    visible_to_owner: v.boolean(),
    mem_peak: v.optional(v.pipe(v.number(), v.integer())),
    tag: v.optional(v.string()),
    priority: v.optional(v.pipe(v.number(), v.integer())),
    labels: v.optional(v.array(v.string())),
    same_worker: v.optional(v.boolean()),
    flow_step_id: v.optional(v.string()),
    flow_innermost_root_job: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    concurrent_limit: v.optional(v.pipe(v.number(), v.integer())),
    concurrency_time_window_s: v.optional(v.pipe(v.number(), v.integer())),
    timeout: v.optional(v.pipe(v.number(), v.integer())),
    cache_ttl: v.optional(v.pipe(v.number(), v.integer())),
    self_wait_time_ms: v.optional(v.pipe(v.number(), v.integer())),
    aggregate_wait_time_ms: v.optional(v.pipe(v.number(), v.integer())),
    preprocessed: v.optional(v.boolean()),
    worker: v.optional(v.string()),
    status: v.optional(v.pipe(v.string(), v.description('Actual job status from database'))),
  }),
  v.description('Completed job with full data for export/import operations'),
)

export type ExportableCompletedJob = v.InferOutput<typeof ExportableCompletedJobSchema>

export const ExportableQueuedJobSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    parent_job: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    created_by: v.string(),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    started_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    scheduled_for: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    script_path: v.optional(v.string()),
    script_hash: v.optional(v.string()),
    args: v.optional(
      v.pipe(v.object({}), v.description('Full job arguments without size restrictions')),
    ),
    logs: v.optional(v.pipe(v.string(), v.description('Complete job logs from v2_job table'))),
    raw_code: v.optional(v.string()),
    raw_lock: v.optional(v.string()),
    canceled_by: v.optional(v.string()),
    canceled_reason: v.optional(v.string()),
    job_kind: v.picklist([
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
    trigger: v.optional(
      v.pipe(v.string(), v.description('Trigger path for the job (replaces schedule_path)')),
    ),
    trigger_kind: v.optional(
      v.picklist([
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
      ]),
    ),
    permissioned_as: v.string(),
    permissioned_as_email: v.optional(v.string()),
    flow_status: v.optional(
      v.pipe(v.object({}), v.description('Flow status from v2_job_status table')),
    ),
    workflow_as_code_status: v.optional(v.object({})),
    raw_flow: v.optional(v.object({})),
    is_flow_step: v.optional(v.boolean()),
    language: v.optional(ScriptLangSchema),
    email: v.string(),
    visible_to_owner: v.boolean(),
    mem_peak: v.optional(v.pipe(v.number(), v.integer())),
    tag: v.optional(v.string()),
    priority: v.optional(v.pipe(v.number(), v.integer())),
    labels: v.optional(v.array(v.string())),
    same_worker: v.optional(v.boolean()),
    flow_step_id: v.optional(v.string()),
    flow_innermost_root_job: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    concurrent_limit: v.optional(v.pipe(v.number(), v.integer())),
    concurrency_time_window_s: v.optional(v.pipe(v.number(), v.integer())),
    timeout: v.optional(v.pipe(v.number(), v.integer())),
    cache_ttl: v.optional(v.pipe(v.number(), v.integer())),
    self_wait_time_ms: v.optional(v.pipe(v.number(), v.integer())),
    aggregate_wait_time_ms: v.optional(v.pipe(v.number(), v.integer())),
    preprocessed: v.optional(v.boolean()),
    suspend: v.optional(v.pipe(v.number(), v.integer())),
    suspend_until: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  v.description('Queued job with full data for export/import operations'),
)

export type ExportableQueuedJob = v.InferOutput<typeof ExportableQueuedJobSchema>

export const ObscuredJobSchema = v.partial(
  v.object({
    typ: v.string(),
    started_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    duration_ms: v.number(),
  }),
)

export type ObscuredJob = v.InferOutput<typeof ObscuredJobSchema>

export const JobSchema = v.union([
  v.intersect([CompletedJobSchema, v.partial(v.object({ type: v.literal('CompletedJob') }))]),
  v.intersect([QueuedJobSchema, v.partial(v.object({ type: v.literal('QueuedJob') }))]),
])

export type Job = v.InferOutput<typeof JobSchema>

export const UserSourceSchema = v.object({
  source: v.pipe(
    v.picklist(['domain', 'instance_group', 'manual']),
    v.description('How the user was added to the workspace'),
  ),
  domain: v.optional(
    v.pipe(v.string(), v.description("The domain used for auto-invite (when source is 'domain')")),
  ),
  group: v.optional(
    v.pipe(v.string(), v.description("The instance group name (when source is 'instance_group')")),
  ),
})

export type UserSource = v.InferOutput<typeof UserSourceSchema>

export const UserSchema = v.object({
  email: v.string(),
  username: v.string(),
  is_admin: v.boolean(),
  name: v.optional(v.string()),
  is_super_admin: v.boolean(),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  operator: v.boolean(),
  role: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "The member's workspace role by name (`developer`, `operator` or a custom role). Admin is the separate `is_admin` flag.",
      ),
    ),
  ),
  disabled: v.boolean(),
  groups: v.optional(v.array(v.string())),
  folders: v.array(v.string()),
  folders_read: v.array(v.string()),
  folders_owners: v.array(v.string()),
  added_via: v.optional(v.nullable(UserSourceSchema)),
  is_service_account: v.optional(v.boolean()),
  non_member: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'True when this is a superadmin viewing a workspace they are not a member of (is_admin/role reflect the superadmin fallback, not an actual membership).',
      ),
    ),
  ),
})

export type User = v.InferOutput<typeof UserSchema>

export const UserUsageSchema = v.partial(v.object({ email: v.string(), executions: v.number() }))

export type UserUsage = v.InferOutput<typeof UserUsageSchema>

export const LoginSchema = v.object({
  email: v.string(),
  password: v.string(),
  totp_code: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Current code of the account\'s authenticator app, or one of its recovery codes. Required once the account has two-factor authentication enabled; the login answers "Two-factor code required" when it is missing and the password is correct.\n',
      ),
    ),
  ),
})

export type Login = v.InferOutput<typeof LoginSchema>

export const PasswordResetResponseSchema = v.object({ message: v.string() })

export type PasswordResetResponse = v.InferOutput<typeof PasswordResetResponseSchema>

export const EditWorkspaceUserSchema = v.partial(
  v.object({
    is_admin: v.boolean(),
    operator: v.pipe(
      v.boolean(),
      v.description(
        'Legacy role selector, true for the `operator` role and false for `developer`.',
      ),
    ),
    role: v.pipe(
      v.string(),
      v.description(
        "The member's workspace role, one of the workspace's roles. Wins over `operator`.",
      ),
    ),
    disabled: v.boolean(),
  }),
)

export type EditWorkspaceUser = v.InferOutput<typeof EditWorkspaceUserSchema>

export const OffboardAffectedPathsSchema = v.partial(
  v.object({
    scripts: v.array(v.string()),
    flows: v.array(v.string()),
    apps: v.array(v.string()),
    resources: v.array(v.string()),
    variables: v.array(v.string()),
    schedules: v.array(v.string()),
    triggers: v.record(v.string(), v.array(v.string())),
  }),
)

export type OffboardAffectedPaths = v.InferOutput<typeof OffboardAffectedPathsSchema>

export const OffboardTokenInfoSchema = v.object({
  label: v.string(),
  scopes: v.array(v.string()),
  expiration: v.optional(v.string()),
})

export type OffboardTokenInfo = v.InferOutput<typeof OffboardTokenInfoSchema>

export const OffboardPreviewSchema = v.object({
  owned: v.pipe(
    OffboardAffectedPathsSchema,
    v.description('Objects under u/{username}/ that will be reassigned'),
  ),
  executing_on_behalf: v.pipe(
    OffboardAffectedPathsSchema,
    v.description(
      "Objects not under the user's path but that execute on behalf of this user (permissioned_as/on_behalf_of will be updated)",
    ),
  ),
  referencing: v.pipe(
    OffboardAffectedPathsSchema,
    v.description(
      "Scripts/flows/apps/resources whose content or value references this user's paths (may break after reassignment)",
    ),
  ),
  tokens: v.pipe(
    v.array(OffboardTokenInfoSchema),
    v.description('Tokens owned by this user (will be deleted)'),
  ),
  http_triggers: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description("HTTP triggers under the user's path (webhook URLs will change)"),
  ),
  email_triggers: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description("Email triggers under the user's path (email addresses will change)"),
  ),
})

export type OffboardPreview = v.InferOutput<typeof OffboardPreviewSchema>

export const OffboardRequestSchema = v.object({
  reassign_to: v.pipe(
    v.string(),
    v.description("Target for reassignment: 'u/{username}' or 'f/{folder}'"),
  ),
  new_on_behalf_of_user: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Required when reassign_to is a folder. The username whose identity will be used as permissioned_as for schedules and triggers.',
      ),
    ),
  ),
  delete_user: v.pipe(
    v.optional(v.boolean(), true),
    v.description('Whether to also remove the user from the workspace'),
  ),
})

export type OffboardRequest = v.InferOutput<typeof OffboardRequestSchema>

export const OffboardPathConflictSchema = v.object({
  workspace_id: v.string(),
  kind: v.pipe(
    v.string(),
    v.description(
      'Item kind, as its table name (script, flow, app, resource, variable, schedule, eval_dataset, http_trigger, ...)',
    ),
  ),
  source_path: v.pipe(v.string(), v.description("The offboarded user's item, under u/{username}/")),
  target_path: v.pipe(v.string(), v.description('The existing item at the reassignment target')),
})

export type OffboardPathConflict = v.InferOutput<typeof OffboardPathConflictSchema>

export const OffboardSummarySchema = v.object({
  scripts_reassigned: v.pipe(v.number(), v.integer()),
  flows_reassigned: v.pipe(v.number(), v.integer()),
  apps_reassigned: v.pipe(v.number(), v.integer()),
  resources_reassigned: v.pipe(v.number(), v.integer()),
  variables_reassigned: v.pipe(v.number(), v.integer()),
  schedules_reassigned: v.pipe(v.number(), v.integer()),
  triggers_reassigned: v.pipe(v.number(), v.integer()),
  drafts_deleted: v.pipe(v.number(), v.integer()),
})

export type OffboardSummary = v.InferOutput<typeof OffboardSummarySchema>

export const OffboardResponseSchema = v.partial(
  v.object({
    conflicts: v.pipe(
      v.array(v.string()),
      v.description('List of path conflicts that block the offboarding. Empty on success.'),
    ),
    conflict_items: v.pipe(
      v.array(OffboardPathConflictSchema),
      v.description('The same conflicts as `conflicts`, structured. Empty on success.'),
    ),
    summary: OffboardSummarySchema,
  }),
)

export type OffboardResponse = v.InferOutput<typeof OffboardResponseSchema>

export const WorkspaceOffboardPreviewSchema = v.object({
  workspace_id: v.string(),
  username: v.string(),
  preview: OffboardPreviewSchema,
})

export type WorkspaceOffboardPreview = v.InferOutput<typeof WorkspaceOffboardPreviewSchema>

export const GlobalOffboardPreviewSchema = v.object({
  workspaces: v.array(WorkspaceOffboardPreviewSchema),
})

export type GlobalOffboardPreview = v.InferOutput<typeof GlobalOffboardPreviewSchema>

export const WorkspaceReassignmentSchema = v.object({
  reassign_to: v.pipe(v.string(), v.description("Target: 'u/{username}' or 'f/{folder}'")),
  new_on_behalf_of_user: v.optional(
    v.pipe(
      v.string(),
      v.description('Required when reassign_to is a folder. Username to use as permissioned_as.'),
    ),
  ),
})

export type WorkspaceReassignment = v.InferOutput<typeof WorkspaceReassignmentSchema>

export const GlobalOffboardRequestSchema = v.object({
  reassignments: v.optional(
    v.pipe(
      v.record(v.string(), WorkspaceReassignmentSchema),
      v.description('Map of workspace_id to reassignment config'),
    ),
  ),
  delete_user: v.pipe(
    v.optional(v.boolean(), true),
    v.description('Whether to also remove the user from the instance'),
  ),
})

export type GlobalOffboardRequest = v.InferOutput<typeof GlobalOffboardRequestSchema>

export const TokenRiskSchema = v.pipe(
  v.picklist(['superadmin', 'admin', 'all_workspaces', 'never_expires', 'unused']),
  v.description(
    'superadmin / admin: minted with those rights (and the owner still an admin where the token reaches), not narrowed by scopes or read-only mode. all_workspaces: not bound to a workspace. never_expires: no expiration. unused: not used in over 90 days.\n',
  ),
)

export type TokenRisk = v.InferOutput<typeof TokenRiskSchema>

export const TruncatedTokenSchema = v.object({
  label: v.optional(v.string()),
  expiration: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  token_prefix: v.string(),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  last_used_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  scopes: v.optional(v.array(v.string())),
  email: v.optional(v.string()),
  workspace_id: v.optional(v.string()),
  read_only: v.boolean(),
  allowed_ips: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'IPs or CIDRs the token may be used from; absent when it may be used from anywhere.',
      ),
    ),
  ),
  admin: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The token carries workspace admin rights: it was minted with them and its owner is an\nadmin of the workspace it is bound to (any workspace when unbound). Set by /users/tokens/list.\n',
      ),
    ),
  ),
  super_admin: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The token carries superadmin rights: it was minted with them (a session always is) and\nits owner is a superadmin. Set by /users/tokens/list.\n',
      ),
    ),
  ),
  risks: v.pipe(
    v.array(TokenRiskSchema),
    v.description(
      'what a token review flags on this token; empty for a token the server manages on its own',
    ),
  ),
})

export type TruncatedToken = v.InferOutput<typeof TruncatedTokenSchema>

export const TokenRiskCountsSchema = v.object({
  superadmin: v.pipe(v.number(), v.integer()),
  admin: v.pipe(v.number(), v.integer()),
  all_workspaces: v.pipe(v.number(), v.integer()),
  never_expires: v.pipe(v.number(), v.integer()),
  unused: v.pipe(v.number(), v.integer()),
})

export type TokenRiskCounts = v.InferOutput<typeof TokenRiskCountsSchema>

export const TokenForReviewSchema = v.object({
  email: v.optional(v.string()),
  label: v.optional(v.string()),
  expiration: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  token_prefix: v.string(),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  last_used_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  scopes: v.optional(v.array(v.string())),
  workspace_id: v.optional(v.string()),
  read_only: v.boolean(),
  risks: v.array(TokenRiskSchema),
})

export type TokenForReview = v.InferOutput<typeof TokenForReviewSchema>

export const ExternalJwtTokenSchema = v.object({
  jwt_hash: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  email: v.string(),
  username: v.string(),
  is_admin: v.boolean(),
  is_operator: v.boolean(),
  workspace_id: v.optional(v.string()),
  label: v.optional(v.string()),
  scopes: v.optional(v.array(v.string())),
  last_used_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export type ExternalJwtToken = v.InferOutput<typeof ExternalJwtTokenSchema>

export const GuestUsageSchema = v.pipe(
  v.object({
    available: v.boolean(),
    guest_count: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    window_days: v.pipe(v.number(), v.integer()),
    free_allowance: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    metered: v.boolean(),
    billable_guests: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    guest_seats: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  v.description(
    'Guests are free up to `free_allowance` distinct emails over the trailing `window_days`. Past that an Enterprise plan meters them (`metered`, four guests to one seat: `billable_guests`, `guest_seats`); every other plan and build admits no new email until the count drops. `available` is whether this deployment can have guests at all: false on the shared cloud, where guest access requires a self-hosted or dedicated deployment, and every other field is then moot.',
  ),
)

export type GuestUsage = v.InferOutput<typeof GuestUsageSchema>

export const GuestActivitySchema = v.object({
  email: v.string(),
  workspaces: v.array(v.string()),
  first_seen: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  last_seen: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
})

export type GuestActivity = v.InferOutput<typeof GuestActivitySchema>

export const GuestListSchema = v.object({
  usage: GuestUsageSchema,
  guests: v.array(GuestActivitySchema),
})

export type GuestList = v.InferOutput<typeof GuestListSchema>

export const NewTokenSchema = v.partial(
  v.object({
    label: v.string(),
    expiration: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    scopes: v.array(v.string()),
    workspace_id: v.pipe(
      v.string(),
      v.description(
        'Bind the token to this workspace: it is then refused on every other workspace and\non instance-level endpoints. Omit for a token that reaches every workspace.\n',
      ),
    ),
    read_only: v.pipe(
      v.boolean(),
      v.description(
        'If true, the token is restricted to read-only HTTP methods\n(GET/HEAD/OPTIONS). Mutating endpoints and job-run actions are\nrejected with 403, regardless of the scopes attached.\n',
      ),
    ),
    super_admin: v.pipe(
      v.boolean(),
      v.description(
        "Carry the owner's superadmin rights: admin in every workspace, including ones\nthey are not a member of, and the superadmin endpoints. Defaults to false, and\nis ignored when the owner or the calling token does not hold them.\n",
      ),
    ),
    admin: v.pipe(
      v.boolean(),
      v.description(
        "Carry the owner's workspace admin rights in the workspaces the token reaches.\nDefaults to false: the token then acts as a regular member. Ignored when the\ncalling token does not hold them.\n",
      ),
    ),
    allowed_ips: v.pipe(
      v.array(v.string()),
      v.description(
        'IPs or CIDRs (IPv4 or IPv6) the token may be used from; omit to allow any.\nA request from elsewhere is refused as unauthenticated. A token that is itself\nrestricted can only create tokens within its own networks, and creates one\nrestricted to them when this is omitted.\n',
      ),
    ),
  }),
)

export type NewToken = v.InferOutput<typeof NewTokenSchema>

export const NewTokenImpersonateSchema = v.object({
  label: v.optional(v.string()),
  expiration: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  impersonate_email: v.string(),
  workspace_id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Bind the token to this workspace; omit for a token that reaches every workspace.',
      ),
    ),
  ),
  super_admin: v.optional(
    v.pipe(
      v.boolean(),
      v.description("Carry the impersonated account's superadmin rights. Defaults to false."),
    ),
  ),
  admin: v.optional(
    v.pipe(
      v.boolean(),
      v.description("Carry the impersonated account's workspace admin rights. Defaults to false."),
    ),
  ),
  allowed_ips: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description('IPs or CIDRs the token may be used from; omit to allow any.'),
    ),
  ),
})

export type NewTokenImpersonate = v.InferOutput<typeof NewTokenImpersonateSchema>

export const ListableVariableSchema = v.object({
  workspace_id: v.string(),
  path: v.string(),
  value: v.optional(v.string()),
  is_secret: v.boolean(),
  description: v.optional(v.string()),
  account: v.optional(v.pipe(v.number(), v.integer())),
  is_oauth: v.optional(v.boolean()),
  extra_perms: v.record(v.string(), v.boolean()),
  is_expired: v.optional(v.boolean()),
  refresh_error: v.optional(v.string()),
  is_linked: v.optional(v.boolean()),
  is_refreshed: v.optional(v.boolean()),
  expires_at: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  value_valid_until: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  labels: v.optional(v.array(v.string())),
  inherited_labels: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'Labels inherited from the parent folder, computed at read time. Read-only — edit them on the folder.\n',
      ),
    ),
  ),
  ws_specific: v.optional(v.boolean()),
  edited_at: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  edited_by: v.optional(v.string()),
  draft_only: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'True when this row is a per-user draft with no deployed\nvariable at the same path. Frontend renders a "Draft" badge.\n',
      ),
    ),
  ),
  is_draft: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'True when the authed user has a per-user draft at this path\n(over a deployed row or a synthesized draft-only row).\nFrontend appends a `*` to the displayed name.\n',
      ),
    ),
  ),
})

export type ListableVariable = v.InferOutput<typeof ListableVariableSchema>

export const ContextualVariableSchema = v.object({
  name: v.string(),
  value: v.string(),
  description: v.string(),
  is_custom: v.boolean(),
})

export type ContextualVariable = v.InferOutput<typeof ContextualVariableSchema>

export const CreateVariableSchema = v.object({
  path: v.pipe(v.string(), v.description('The path to the variable')),
  value: v.pipe(
    v.string(),
    v.description(
      "The value of the variable. For a secret, `$external:vault://<path>#<key>` stores a reference to an existing secret in the instance's external HashiCorp Vault (path as `vault kv get` takes it) instead of a value; without `#<key>` it reads the whole secret as a JSON object of its fields. It is resolved on each read, only under the path prefixes a superadmin allowed for the workspace, and is returned as-is when the secret is not decrypted.\n",
    ),
  ),
  is_secret: v.pipe(v.boolean(), v.description('Whether the variable is a secret')),
  description: v.pipe(v.string(), v.description('The description of the variable')),
  account: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Ignored. A variable is linked to an OAuth account only when `createAccount` creates both.',
      ),
      v.metadata({ deprecated: true }),
    ),
  ),
  is_oauth: v.optional(
    v.pipe(v.boolean(), v.description('Whether the variable is an OAuth variable')),
  ),
  expires_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        "When to garbage-collect the variable. Used for ephemeral secrets; the variable is deleted once this is reached. Not the value's expiry — see value_valid_until.\n",
      ),
    ),
  ),
  value_valid_until: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        "When the value stored in this variable stops working. Triggers the workspace's variable expiration handler ahead of it, by the handler's `notify_before_secs` (1 day by default); never causes the variable to be deleted.\n",
      ),
    ),
  ),
  labels: v.optional(v.array(v.string())),
  ws_specific: v.optional(v.boolean()),
})

export type CreateVariable = v.InferOutput<typeof CreateVariableSchema>

export const EditVariableSchema = v.partial(
  v.object({
    path: v.pipe(v.string(), v.description('The path to the variable')),
    value: v.pipe(
      v.string(),
      v.description(
        'The new value of the variable. Accepts an `$external:vault://<path>[#<key>]` reference for a secret, as in CreateVariable.',
      ),
    ),
    is_secret: v.pipe(v.boolean(), v.description('Whether the variable is a secret')),
    description: v.pipe(v.string(), v.description('The new description of the variable')),
    value_valid_until: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        "When the value stored in this variable stops working. Omit to leave it unchanged; send null to clear it. Changing it re-arms the workspace's variable expiration handler.\n",
      ),
    ),
    unlink_account: v.pipe(
      v.boolean(),
      v.description(
        'Detach the OAuth account the variable refreshes through, deleting it when no other variable uses it.',
      ),
    ),
    labels: v.array(v.string()),
    ws_specific: v.boolean(),
  }),
)

export type EditVariable = v.InferOutput<typeof EditVariableSchema>

export const ClientIpTrustViewSchema = v.object({
  networks: v.array(v.string()),
  hosts: v.array(v.object({ name: v.string(), addresses: v.array(v.string()) })),
  cloudflare: v.boolean(),
})

export type ClientIpTrustView = v.InferOutput<typeof ClientIpTrustViewSchema>

export const ClientIpDiagnosticsSchema = v.object({
  peer: v.optional(v.nullable(v.string())),
  forwarding_header: v.optional(v.nullable(v.string())),
  client_ip: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('as audit entries and the login rate limit record it'),
    ),
  ),
  enforced_client_ip: v.optional(
    v.pipe(v.nullable(v.string()), v.description('as token IP allowlists see it')),
  ),
  trusted_proxies_set: v.boolean(),
  private_ranges_trusted: v.pipe(
    v.boolean(),
    v.description(
      'a whole private range is trusted, so any host on the private network can name its own client address',
    ),
  ),
  client_ip_header: v.optional(v.nullable(v.string())),
  enforced: ClientIpTrustViewSchema,
  attributed: v.optional(
    v.pipe(
      v.nullable(ClientIpTrustViewSchema),
      v.description(
        'absent when it is the enforced view, which it differs from only by Cloudflare',
      ),
    ),
  ),
  configuration: v.pipe(
    v.object({
      trusted_proxies: v.object({
        value: v.optional(v.nullable(v.string())),
        from_env: v.boolean(),
      }),
      trust_cloudflare: v.object({ value: v.boolean(), from_env: v.boolean() }),
      client_ip_header: v.object({
        value: v.optional(v.nullable(v.string())),
        from_env: v.boolean(),
      }),
    }),
    v.description(
      'what the trust is built from; a value whose environment variable is set cannot be changed from the settings',
    ),
  ),
  forwarders: v.array(
    v.object({
      peer: v.string(),
      attributed_only: v.pipe(
        v.boolean(),
        v.description(
          'a Cloudflare edge, believed by audit entries and the login rate limit, never by token IP allowlists',
        ),
      ),
      last_seen: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      requests: v.pipe(v.number(), v.integer()),
    }),
  ),
})

export type ClientIpDiagnostics = v.InferOutput<typeof ClientIpDiagnosticsSchema>

export const AuditLogSchema = v.object({
  workspace_id: v.string(),
  id: v.pipe(v.number(), v.integer()),
  timestamp: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  username: v.string(),
  operation: v.picklist([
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
  action_kind: v.picklist(['Created', 'Updated', 'Delete', 'Execute']),
  resource: v.optional(v.string()),
  parameters: v.optional(v.object({})),
  span: v.optional(v.string()),
  client_ip: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Address of the client that made the request. Forwarding headers are believed only from the proxies listed in the TRUSTED_PROXIES environment variable, or, when it is unset, from loopback and the private ranges, where a reverse proxy usually sits. Any host that reaches the server directly from a private address can then name any address here; peer_ip and forwarded_for tell such an entry apart. Absent on entries no request stands behind.',
      ),
    ),
  ),
  user_agent: v.optional(v.pipe(v.string(), v.description('User-Agent header of the request.'))),
  peer_ip: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Address the connection itself came from, when it is not client_ip (the proxy that forwarded the request).',
      ),
    ),
  ),
  forwarded_for: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The forwarding header as the request carried it (CLIENT_IP_HEADER when set, else X-Forwarded-For), whether or not its sender was trusted.',
      ),
    ),
  ),
})

export type AuditLog = v.InferOutput<typeof AuditLogSchema>

export const TrashItemSchema = v.object({
  id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  workspace_id: v.string(),
  item_kind: v.pipe(
    v.string(),
    v.description(
      'script, flow, app, schedule, variable, resource, or a trigger kind such as http_trigger',
    ),
  ),
  item_path: v.string(),
  deleted_by: v.string(),
  deleted_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  expires_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('when the item is permanently deleted unless restored first'),
  ),
})

export type TrashItem = v.InferOutput<typeof TrashItemSchema>

export const TrashItemWithDataSchema = v.intersect([
  TrashItemSchema,
  v.object({
    item_data: v.pipe(
      v.any(),
      v.description(
        "the deleted rows as they were stored; the shape depends on the kind, and a secret variable's value stays encrypted\n",
      ),
    ),
  }),
])

export type TrashItemWithData = v.InferOutput<typeof TrashItemWithDataSchema>

export const MainArgSignatureSchema = v.pipe(
  v.looseObject({
    type: v.picklist(['Valid', 'Invalid']),
    error: v.string(),
    star_args: v.boolean(),
    star_kwargs: v.optional(v.boolean()),
    args: v.array(
      v.object({
        name: v.string(),
        typ: v.union([
          v.picklist([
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
          v.object({ resource: v.nullable(v.string()) }),
          v.object({ str: v.nullable(v.array(v.string())) }),
          v.object({
            object: v.partial(
              v.object({
                name: v.string(),
                props: v.array(
                  v.object({
                    key: v.string(),
                    typ: v.union([
                      v.picklist([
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
                      v.object({ str: v.any() }),
                    ]),
                  }),
                ),
              }),
            ),
          }),
          v.object({
            list: v.nullable(
              v.union([
                v.picklist([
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
                v.object({ str: v.any() }),
              ]),
            ),
          }),
        ]),
        has_default: v.optional(v.boolean()),
        default: v.optional(v.any()),
      }),
    ),
    auto_kind: v.nullable(v.string()),
    has_preprocessor: v.nullable(v.boolean()),
  }),
  v.check((input) => ['start_kwargs'].every((key) => key in input)),
)

export type MainArgSignature = v.InferOutput<typeof MainArgSignatureSchema>

export const RecentRunStatusSchema = v.pipe(
  v.picklist(['success', 'failure', 'resolved', 'canceled', 'running', 'suspended']),
  v.description(
    'a failure someone or something marked as handled is `resolved`, not `failure`; a run waiting for an approval is `suspended`, not `running`\n',
  ),
)

export type RecentRunStatus = v.InferOutput<typeof RecentRunStatusSchema>

export const RecentRunHiddenItemSchema = v.object({
  kind: v.picklist(['script', 'flow', 'agent']),
  path: v.string(),
  summary: v.optional(v.string()),
})

export type RecentRunHiddenItem = v.InferOutput<typeof RecentRunHiddenItemSchema>

export const RecentRunItemRefsSchema = v.object({
  items: v.array(v.object({ kind: v.picklist(['script', 'flow', 'agent']), path: v.string() })),
})

export type RecentRunItemRefs = v.InferOutput<typeof RecentRunItemRefsSchema>

export const PreviewSchema = v.object({
  content: v.optional(v.pipe(v.string(), v.description('The code to run'))),
  path: v.optional(v.pipe(v.string(), v.description('The path to the script'))),
  script_hash: v.optional(v.pipe(v.string(), v.description('The hash of the script'))),
  args: ScriptArgsSchema,
  language: v.optional(ScriptLangSchema),
  tag: v.optional(v.string()),
  kind: v.optional(v.picklist(['code', 'identity', 'http'])),
  dedicated_worker: v.optional(v.boolean()),
  lock: v.optional(v.string()),
  flow_path: v.optional(v.string()),
  modules: v.optional(
    v.pipe(
      v.nullable(v.record(v.string(), ScriptModuleSchema)),
      v.description('Additional script modules keyed by relative file path'),
    ),
  ),
  temp_script_refs: v.optional(
    v.pipe(
      v.nullable(v.record(v.string(), v.string())),
      v.description(
        'Map of relative-import script path -> temp storage hash so the preview job resolves those imports from not-yet-deployed local content instead of the deployed script',
      ),
    ),
  ),
  on_behalf_of: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'Run the preview as this identity (an email, `u/<username>` or `g/<group>`) instead of the caller. Naming anyone other than yourself requires being an admin or a member of wm_deployers.',
      ),
    ),
  ),
  viewer_data_access: v.optional(
    v.pipe(
      v.nullable(v.boolean()),
      v.description(
        "Data table and object storage access as the caller rather than as the job's identity, as a full-code app's inline runnable flagged viewer_data_access does for its viewer.",
      ),
    ),
  ),
})

export type Preview = v.InferOutput<typeof PreviewSchema>

export const PreviewInlineSchema = v.object({
  content: v.pipe(v.string(), v.description('The code to run')),
  args: ScriptArgsSchema,
  language: ScriptLangSchema,
})

export type PreviewInline = v.InferOutput<typeof PreviewInlineSchema>

export const InlineScriptArgsSchema = v.partial(v.object({ args: ScriptArgsSchema }))

export type InlineScriptArgs = v.InferOutput<typeof InlineScriptArgsSchema>

export const WorkflowTaskSchema = v.object({ args: ScriptArgsSchema })

export type WorkflowTask = v.InferOutput<typeof WorkflowTaskSchema>

export const WorkflowStatusRecordSchema = v.record(v.string(), WorkflowStatusSchema)

export type WorkflowStatusRecord = v.InferOutput<typeof WorkflowStatusRecordSchema>

export const CreateResourceSchema = v.object({
  path: v.pipe(v.string(), v.description('The path to the resource')),
  value: v.any(),
  description: v.optional(v.pipe(v.string(), v.description('The description of the resource'))),
  resource_type: v.pipe(
    v.string(),
    v.description('The resource_type associated with the resource'),
  ),
  labels: v.optional(v.array(v.string())),
  ws_specific: v.optional(v.boolean()),
  preserve_on_behalf_of: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "ai_agent only. Keep the identity `value.on_behalf_of` names (`u/<username>`, `g/<group>`) rather than the caller's own. Honoured for admins and members of wm_deployers; otherwise every write of an agent sets it to the caller.",
      ),
    ),
  ),
})

export type CreateResource = v.InferOutput<typeof CreateResourceSchema>

export const EditResourceSchema = v.partial(
  v.object({
    path: v.pipe(v.string(), v.description('The path to the resource')),
    description: v.pipe(v.string(), v.description('The new description of the resource')),
    value: v.any(),
    resource_type: v.pipe(
      v.string(),
      v.description('The new resource_type to be associated with the resource'),
    ),
    labels: v.array(v.string()),
    ws_specific: v.boolean(),
    preserve_on_behalf_of: v.pipe(
      v.boolean(),
      v.description(
        "ai_agent only. Keep the identity `value.on_behalf_of` names (`u/<username>`, `g/<group>`) rather than the caller's own. Honoured for admins and members of wm_deployers; otherwise every write of an agent sets it to the caller.",
      ),
    ),
  }),
)

export type EditResource = v.InferOutput<typeof EditResourceSchema>

export const ResourceSchema = v.object({
  workspace_id: v.optional(v.string()),
  path: v.string(),
  description: v.optional(v.string()),
  resource_type: v.string(),
  value: v.optional(v.any()),
  is_oauth: v.boolean(),
  extra_perms: v.optional(v.record(v.string(), v.boolean())),
  created_by: v.optional(v.string()),
  edited_at: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  labels: v.optional(v.array(v.string())),
  inherited_labels: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'Labels inherited from the parent folder, computed at read time. Read-only — edit them on the folder.\n',
      ),
    ),
  ),
  ws_specific: v.optional(v.boolean()),
})

export type Resource = v.InferOutput<typeof ResourceSchema>

export const ResourceVersionSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description(
      'How this version is addressed. Unique across every resource, so it says nothing about how many times this one has been saved.',
    ),
  ),
  version: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description(
      'Which version of this resource it is, counted from its first. What a version is called.',
    ),
  ),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  created_by: v.optional(v.string()),
})

export type ResourceVersion = v.InferOutput<typeof ResourceVersionSchema>

export const ListableResourceSchema = v.object({
  workspace_id: v.optional(v.string()),
  path: v.string(),
  description: v.optional(v.string()),
  resource_type: v.string(),
  value: v.optional(v.any()),
  is_oauth: v.boolean(),
  extra_perms: v.optional(v.record(v.string(), v.boolean())),
  is_expired: v.optional(v.boolean()),
  refresh_error: v.optional(v.string()),
  is_linked: v.boolean(),
  is_refreshed: v.boolean(),
  account: v.optional(v.number()),
  scopes: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description('OAuth scopes the linked account was connected with'),
    ),
  ),
  client: v.optional(
    v.pipe(v.string(), v.description('OAuth client the linked account refreshes through')),
  ),
  is_workspace_integration: v.optional(
    v.pipe(
      v.boolean(),
      v.description("The linked account was connected through the workspace's own OAuth app"),
    ),
  ),
  created_by: v.optional(v.string()),
  edited_at: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  labels: v.optional(v.array(v.string())),
  inherited_labels: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'Labels inherited from the parent folder, computed at read time. Read-only — edit them on the folder.\n',
      ),
    ),
  ),
  ws_specific: v.optional(v.boolean()),
  draft_only: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'True when this row is a per-user draft with no deployed\nresource at the same path. Frontend renders a "Draft" badge.\n',
      ),
    ),
  ),
  is_draft: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'True when the authed user has a per-user draft at this path\n(over a deployed row or a synthesized draft-only row).\nFrontend appends a `*` to the displayed name.\n',
      ),
    ),
  ),
  agent_memory: v.optional(
    v.pipe(
      v.any(),
      v.description(
        'For an `ai_agent` resource only, its `memory` setting: the one part\nof the value a listing returns, since it decides whether the agent\nkeeps a conversation.\n',
      ),
    ),
  ),
  draft_path: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'On a draft-only row, the path its editor has staged when it\ndiffers from the storage path (e.g. a never-deployed item parked at\n`u/{user}/draft_{uuid}`).\n',
      ),
    ),
  ),
  grant_type: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The grant of the linked OAuth account: `client_credentials`\nconnects as the app, `authorization_code` as the user who\nconnected it.\n',
      ),
    ),
  ),
})

export type ListableResource = v.InferOutput<typeof ListableResourceSchema>

export const ResourceTypeSchema = v.object({
  workspace_id: v.optional(v.string()),
  name: v.string(),
  schema: v.optional(v.any()),
  description: v.optional(v.string()),
  created_by: v.optional(v.string()),
  edited_at: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  format_extension: v.optional(v.string()),
  is_fileset: v.optional(v.boolean()),
  display_name: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The name the product goes by, e.g. "Google Sheets" for gsheets. Absent where nobody named the type.',
      ),
    ),
  ),
})

export type ResourceType = v.InferOutput<typeof ResourceTypeSchema>

export const EditResourceTypeSchema = v.partial(
  v.object({
    schema: v.any(),
    description: v.string(),
    is_fileset: v.boolean(),
    format_extension: v.pipe(
      v.nullable(v.string()),
      v.description(
        'File extension for a type whose value is one file rather than a set of fields. Omit to leave it unchanged; send null to clear it.',
      ),
    ),
    display_name: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The name the product goes by. Omit to leave it unchanged; send null to clear it.',
      ),
    ),
  }),
)

export type EditResourceType = v.InferOutput<typeof EditResourceTypeSchema>

export const TriggerHistoryEntrySchema = v.object({
  id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  trigger_kind: v.pipe(
    v.string(),
    v.description("'schedule' or a trigger type (http, kafka, ...)"),
  ),
  path: v.string(),
  operation: v.picklist(['create', 'update', 'delete', 'enable', 'disable', 'suspend']),
  source: v.pipe(
    v.picklist(['ui', 'cli', 'api', 'worker']),
    v.description(
      'The kind of client the change came from. `worker` means the server disabled the trigger on its own after a failure.',
    ),
  ),
  username: v.optional(
    v.pipe(v.nullable(v.string()), v.description('Unset when the server acted on its own.')),
  ),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  changes: v.optional(
    v.pipe(
      v.nullable(v.any()),
      v.description(
        '{field: {old, new}} for the fields that actually changed. Unset for a delete.',
      ),
    ),
  ),
})

export type TriggerHistoryEntry = v.InferOutput<typeof TriggerHistoryEntrySchema>

export const ScheduleSchema = v.object({
  path: v.pipe(
    v.string(),
    v.description(
      'The unique Windmill path for this schedule. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`.',
    ),
  ),
  edited_by: v.pipe(
    v.string(),
    v.description('Username of the last person who edited this schedule'),
  ),
  edited_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Timestamp of the last edit'),
  ),
  schedule: v.pipe(
    v.string(),
    v.description(
      "Cron expression with 6 fields (seconds, minutes, hours, day of month, month, day of week). Example '0 0 12 * * *' for daily at noon",
    ),
  ),
  timezone: v.pipe(
    v.string(),
    v.description(
      "IANA timezone for the schedule (e.g., 'UTC', 'Europe/Paris', 'America/New_York')",
    ),
  ),
  enabled: v.pipe(
    v.boolean(),
    v.description('Whether the schedule is currently active and will trigger jobs'),
  ),
  script_path: v.pipe(
    v.string(),
    v.description('Path to the script or flow to execute when triggered'),
  ),
  is_flow: v.pipe(
    v.boolean(),
    v.description('True if script_path points to a flow, false if it points to a script'),
  ),
  args: v.optional(v.nullable(ScriptArgsSchema)),
  extra_perms: v.pipe(
    v.record(v.string(), v.boolean()),
    v.description('Additional permissions for this schedule'),
  ),
  email: v.pipe(
    v.string(),
    v.description('Email of the user who owns this schedule, used for permissioned_as'),
  ),
  permissioned_as: v.pipe(
    v.string(),
    v.description("The user or group this schedule runs as (e.g., 'u/admin' or 'g/mygroup')"),
  ),
  error: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Last error message if the schedule failed to trigger'),
    ),
  ),
  on_failure: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Path to a script or flow to run when the scheduled job fails'),
    ),
  ),
  on_failure_times: v.optional(
    v.pipe(
      v.nullable(v.number()),
      v.description(
        'Number of consecutive failures before the on_failure handler is triggered (default 1)',
      ),
    ),
  ),
  on_failure_exact: v.optional(
    v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'If true, trigger on_failure handler only on exactly N failures, not on every failure after N',
      ),
    ),
  ),
  on_failure_extra_args: v.optional(v.nullable(ScriptArgsSchema)),
  on_recovery: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Path to a script or flow to run when the schedule recovers after failures'),
    ),
  ),
  on_recovery_times: v.optional(
    v.pipe(
      v.nullable(v.number()),
      v.description(
        'Number of consecutive successes before the on_recovery handler is triggered (default 1)',
      ),
    ),
  ),
  on_recovery_extra_args: v.optional(v.nullable(ScriptArgsSchema)),
  on_success: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Path to a script or flow to run after each successful execution'),
    ),
  ),
  on_success_extra_args: v.optional(v.nullable(ScriptArgsSchema)),
  ws_error_handler_muted: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "If true, the workspace-level error handler will not be triggered for this schedule's failures",
      ),
    ),
  ),
  retry: v.optional(v.nullable(RetrySchema)),
  summary: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Short summary describing the purpose of this schedule'),
    ),
  ),
  description: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Detailed description of what this schedule does'),
    ),
  ),
  no_flow_overlap: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "If true, skip this schedule's execution if the previous run is still in progress (prevents concurrent runs)",
      ),
    ),
  ),
  tag: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Worker tag to route jobs to specific worker groups'),
    ),
  ),
  paused_until: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'ISO 8601 datetime until which the schedule is paused. Schedule resumes automatically after this time',
      ),
    ),
  ),
  cron_version: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description("Cron parser version. Use 'v2' for extended syntax with additional features"),
    ),
  ),
  dynamic_skip: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'Path to a script that validates scheduled datetimes. Receives scheduled_for datetime and returns boolean to skip (true) or run (false)',
      ),
    ),
  ),
  labels: v.optional(v.array(v.string()), []),
  draft_only: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'True when this row is a per-user draft with no deployed\nschedule at the same path. Frontend renders a "Draft" badge.\n',
      ),
    ),
  ),
  is_draft: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'True when the authed user has a per-user draft at this path\n(over a deployed row or a synthesized draft-only row).\nFrontend appends a `*` to the displayed name.\n',
      ),
    ),
  ),
  inherited_labels: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'Labels inherited from the parent folder, computed at read time. Read-only — edit them on the folder.\n',
      ),
    ),
  ),
})

export type Schedule = v.InferOutput<typeof ScheduleSchema>

export const ScheduleWJobsSchema = v.intersect([
  ScheduleSchema,
  v.partial(
    v.object({
      jobs: v.array(v.object({ id: v.string(), success: v.boolean(), duration_ms: v.number() })),
      late_run_streak: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'runs in a row, up to the latest, that started or finished after the next occurrence was due, so that occurrence was missed',
        ),
      ),
      missed_occurrences: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'occurrences missed by the latest streak of late runs, kept after it ends; a lower bound once a single late run misses 1000',
        ),
      ),
      last_missed_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'latest missed occurrence, kept after the schedule runs on time again; past 1000 misses in one late run, when the miss was detected, at most one period later',
        ),
      ),
    }),
  ),
])

export type ScheduleWJobs = v.InferOutput<typeof ScheduleWJobsSchema>

export const ErrorHandlerSchema = v.picklist([
  'custom',
  'slack',
  'teams',
  'email',
  'instance_alerts',
])

export type ErrorHandler = v.InferOutput<typeof ErrorHandlerSchema>

export const NewScheduleSchema = v.object({
  path: v.pipe(
    v.string(),
    v.description(
      'The unique Windmill path for this schedule. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`.',
    ),
  ),
  schedule: v.pipe(
    v.string(),
    v.description(
      "Cron expression with 6 fields (seconds, minutes, hours, day of month, month, day of week). Example '0 0 12 * * *' for daily at noon",
    ),
  ),
  timezone: v.pipe(
    v.string(),
    v.description(
      "IANA timezone for the schedule (e.g., 'UTC', 'Europe/Paris', 'America/New_York')",
    ),
  ),
  script_path: v.pipe(
    v.string(),
    v.description('Path to the script or flow to execute when triggered'),
  ),
  is_flow: v.pipe(
    v.boolean(),
    v.description('True if script_path points to a flow, false if it points to a script'),
  ),
  args: v.nullable(ScriptArgsSchema),
  enabled: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Whether the schedule is currently active and will trigger jobs'),
    ),
  ),
  on_failure: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Path to a script or flow to run when the scheduled job fails'),
    ),
  ),
  on_failure_times: v.optional(
    v.pipe(
      v.nullable(v.number()),
      v.description(
        'Number of consecutive failures before the on_failure handler is triggered (default 1)',
      ),
    ),
  ),
  on_failure_exact: v.optional(
    v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'If true, trigger on_failure handler only on exactly N failures, not on every failure after N',
      ),
    ),
  ),
  on_failure_extra_args: v.optional(v.nullable(ScriptArgsSchema)),
  on_recovery: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Path to a script or flow to run when the schedule recovers after failures'),
    ),
  ),
  on_recovery_times: v.optional(
    v.pipe(
      v.nullable(v.number()),
      v.description(
        'Number of consecutive successes before the on_recovery handler is triggered (default 1)',
      ),
    ),
  ),
  on_recovery_extra_args: v.optional(v.nullable(ScriptArgsSchema)),
  on_success: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Path to a script or flow to run after each successful execution'),
    ),
  ),
  on_success_extra_args: v.optional(v.nullable(ScriptArgsSchema)),
  ws_error_handler_muted: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "If true, the workspace-level error handler will not be triggered for this schedule's failures",
      ),
    ),
  ),
  retry: v.optional(v.nullable(RetrySchema)),
  no_flow_overlap: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "If true, skip this schedule's execution if the previous run is still in progress (prevents concurrent runs)",
      ),
    ),
  ),
  summary: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Short summary describing the purpose of this schedule'),
    ),
  ),
  description: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Detailed description of what this schedule does'),
    ),
  ),
  tag: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Worker tag to route jobs to specific worker groups'),
    ),
  ),
  paused_until: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'ISO 8601 datetime until which the schedule is paused. Schedule resumes automatically after this time',
      ),
    ),
  ),
  cron_version: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description("Cron parser version. Use 'v2' for extended syntax with additional features"),
    ),
  ),
  dynamic_skip: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'Path to a script that validates scheduled datetimes. Receives scheduled_for datetime and returns boolean to skip (true) or run (false)',
      ),
    ),
  ),
  permissioned_as: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The user or group this schedule runs as. Used during deployment to preserve the original schedule owner.',
      ),
    ),
  ),
  preserve_permissioned_as: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
      ),
    ),
  ),
  labels: v.optional(v.array(v.string())),
})

export type NewSchedule = v.InferOutput<typeof NewScheduleSchema>

export const EditScheduleSchema = v.object({
  schedule: v.pipe(
    v.string(),
    v.description(
      "Cron expression with 6 fields (seconds, minutes, hours, day of month, month, day of week). Example '0 0 12 * * *' for daily at noon",
    ),
  ),
  timezone: v.pipe(
    v.string(),
    v.description(
      "IANA timezone for the schedule (e.g., 'UTC', 'Europe/Paris', 'America/New_York')",
    ),
  ),
  args: v.nullable(ScriptArgsSchema),
  on_failure: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Path to a script or flow to run when the scheduled job fails'),
    ),
  ),
  on_failure_times: v.optional(
    v.pipe(
      v.nullable(v.number()),
      v.description(
        'Number of consecutive failures before the on_failure handler is triggered (default 1)',
      ),
    ),
  ),
  on_failure_exact: v.optional(
    v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'If true, trigger on_failure handler only on exactly N failures, not on every failure after N',
      ),
    ),
  ),
  on_failure_extra_args: v.optional(v.nullable(ScriptArgsSchema)),
  on_recovery: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Path to a script or flow to run when the schedule recovers after failures'),
    ),
  ),
  on_recovery_times: v.optional(
    v.pipe(
      v.nullable(v.number()),
      v.description(
        'Number of consecutive successes before the on_recovery handler is triggered (default 1)',
      ),
    ),
  ),
  on_recovery_extra_args: v.optional(v.nullable(ScriptArgsSchema)),
  on_success: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Path to a script or flow to run after each successful execution'),
    ),
  ),
  on_success_extra_args: v.optional(v.nullable(ScriptArgsSchema)),
  ws_error_handler_muted: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "If true, the workspace-level error handler will not be triggered for this schedule's failures",
      ),
    ),
  ),
  retry: v.optional(v.nullable(RetrySchema)),
  no_flow_overlap: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "If true, skip this schedule's execution if the previous run is still in progress (prevents concurrent runs)",
      ),
    ),
  ),
  summary: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Short summary describing the purpose of this schedule'),
    ),
  ),
  description: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Detailed description of what this schedule does'),
    ),
  ),
  tag: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Worker tag to route jobs to specific worker groups'),
    ),
  ),
  paused_until: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'ISO 8601 datetime until which the schedule is paused. Schedule resumes automatically after this time',
      ),
    ),
  ),
  cron_version: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description("Cron parser version. Use 'v2' for extended syntax with additional features"),
    ),
  ),
  dynamic_skip: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'Path to a script that validates scheduled datetimes. Receives scheduled_for datetime and returns boolean to skip (true) or run (false)',
      ),
    ),
  ),
  permissioned_as: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        "The user or group this schedule runs as (e.g., 'u/admin' or 'g/mygroup'). Only admins and wm_deployers can set this via preserve_permissioned_as.",
      ),
    ),
  ),
  preserve_permissioned_as: v.optional(
    v.pipe(
      v.nullable(v.boolean()),
      v.description(
        "If true and user is admin/wm_deployers, preserve the provided permissioned_as instead of using the deploying user's identity",
      ),
    ),
  ),
  labels: v.optional(v.array(v.string())),
})

export type EditSchedule = v.InferOutput<typeof EditScheduleSchema>

export const TriggerModeSchema = v.pipe(
  v.picklist(['enabled', 'disabled', 'suspended']),
  v.description('job trigger mode'),
)

export type TriggerMode = v.InferOutput<typeof TriggerModeSchema>

export const TriggerExtraPropertySchema = v.object({
  path: v.pipe(
    v.string(),
    v.description(
      'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
    ),
  ),
  script_path: v.pipe(
    v.string(),
    v.description('Path to the script or flow to execute when triggered'),
  ),
  permissioned_as: v.pipe(
    v.string(),
    v.description('The user or group this trigger runs as (permissioned_as)'),
  ),
  extra_perms: v.pipe(
    v.record(v.string(), v.boolean()),
    v.description('Additional permissions for this trigger'),
  ),
  workspace_id: v.pipe(v.string(), v.description('The workspace this trigger belongs to')),
  edited_by: v.pipe(
    v.string(),
    v.description('Username of the last person who edited this trigger'),
  ),
  edited_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Timestamp of the last edit'),
  ),
  is_flow: v.pipe(
    v.boolean(),
    v.description('True if script_path points to a flow, false if it points to a script'),
  ),
  mode: v.pipe(TriggerModeSchema, v.description('Trigger mode (enabled/disabled)')),
  labels: v.optional(v.array(v.string()), []),
  draft_only: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'True when this row is a per-user draft with no deployed\ntrigger at the same path. Set by list endpoints when\n`include_draft_only=true` synthesizes the row from the\ndraft. Frontend renders a "Draft" badge.\n',
      ),
    ),
  ),
  is_draft: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'True when the authed user has a per-user draft at this path\n(over a deployed row or a synthesized draft-only row).\nFrontend appends a `*` to the displayed name.\n',
      ),
    ),
  ),
})

export type TriggerExtraProperty = v.InferOutput<typeof TriggerExtraPropertySchema>

export const AuthenticationMethodSchema = v.picklist([
  'none',
  'windmill',
  'api_key',
  'basic_http',
  'custom_script',
  'signature',
])

export type AuthenticationMethod = v.InferOutput<typeof AuthenticationMethodSchema>

export const RunnableKindSchema = v.picklist(['script', 'flow'])

export type RunnableKind = v.InferOutput<typeof RunnableKindSchema>

export const OpenapiSpecFormatSchema = v.picklist(['yaml', 'json'])

export type OpenapiSpecFormat = v.InferOutput<typeof OpenapiSpecFormatSchema>

export const OpenapiHttpRouteFiltersSchema = v.object({
  folder_regex: v.string(),
  path_regex: v.string(),
  route_path_regex: v.string(),
})

export type OpenapiHttpRouteFilters = v.InferOutput<typeof OpenapiHttpRouteFiltersSchema>

export const WebhookFiltersSchema = v.object({
  user_or_folder_regex: v.picklist(['*', 'u', 'f']),
  user_or_folder_regex_value: v.string(),
  path: v.string(),
  runnable_kind: RunnableKindSchema,
})

export type WebhookFilters = v.InferOutput<typeof WebhookFiltersSchema>

export const OpenapiV3InfoSchema = v.object({
  title: v.string(),
  version: v.string(),
  description: v.optional(v.string()),
  terms_of_service: v.optional(v.string()),
  contact: v.optional(
    v.partial(v.object({ name: v.string(), url: v.string(), email: v.string() })),
  ),
  license: v.optional(
    v.object({ name: v.string(), identifier: v.optional(v.string()), url: v.optional(v.string()) }),
  ),
})

export type OpenapiV3Info = v.InferOutput<typeof OpenapiV3InfoSchema>

export const GenerateOpenapiSpecSchema = v.partial(
  v.object({
    info: OpenapiV3InfoSchema,
    url: v.string(),
    openapi_spec_format: OpenapiSpecFormatSchema,
    http_route_filters: v.array(OpenapiHttpRouteFiltersSchema),
    webhook_filters: v.array(WebhookFiltersSchema),
  }),
)

export type GenerateOpenapiSpec = v.InferOutput<typeof GenerateOpenapiSpecSchema>

export const HttpMethodSchema = v.picklist(['get', 'post', 'put', 'delete', 'patch'])

export type HttpMethod = v.InferOutput<typeof HttpMethodSchema>

export const HttpRequestTypeSchema = v.picklist(['sync', 'async', 'sync_sse'])

export type HttpRequestType = v.InferOutput<typeof HttpRequestTypeSchema>

export const HttpTriggerSchema = TriggerExtraPropertySchema

export type HttpTrigger = v.InferOutput<typeof HttpTriggerSchema>

export const NewHttpTriggerSchema = v.object({
  path: v.pipe(
    v.string(),
    v.description(
      'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
    ),
  ),
  script_path: v.pipe(
    v.string(),
    v.description('Path to the script or flow to execute when triggered'),
  ),
  route_path: v.pipe(
    v.string(),
    v.description(
      "The URL route path that will trigger this endpoint (e.g., 'api/myendpoint'). Must NOT start with a /.",
    ),
  ),
  workspaced_route: v.optional(
    v.pipe(v.boolean(), v.description('If true, the route includes the workspace ID in the path')),
  ),
  summary: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Short summary describing the purpose of this trigger'),
    ),
  ),
  description: v.optional(
    v.pipe(v.nullable(v.string()), v.description('Detailed description of what this trigger does')),
  ),
  static_asset_config: v.optional(
    v.pipe(
      v.nullable(
        v.object({
          s3: v.pipe(v.string(), v.description('S3 bucket path for static assets')),
          storage: v.optional(v.pipe(v.string(), v.description('Storage path for static assets'))),
          filename: v.optional(v.pipe(v.string(), v.description('Filename for the static asset'))),
        }),
      ),
      v.description('Configuration for serving static assets (s3 bucket, storage path, filename)'),
    ),
  ),
  is_flow: v.pipe(
    v.boolean(),
    v.description('True if script_path points to a flow, false if it points to a script'),
  ),
  http_method: v.pipe(
    HttpMethodSchema,
    v.description('HTTP method (get, post, put, delete, patch) that triggers this endpoint'),
  ),
  authentication_resource_path: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'Path to the resource containing authentication configuration (for api_key, basic_http, custom_script, signature methods)',
      ),
    ),
  ),
  is_async: v.optional(v.pipe(v.boolean(), v.description('Deprecated, use request_type instead'))),
  request_type: v.optional(
    v.pipe(
      HttpRequestTypeSchema,
      v.description(
        "How the request is handled - 'sync' waits for result, 'async' returns job ID immediately, 'sync_sse' streams results via Server-Sent Events",
      ),
    ),
  ),
  authentication_method: v.pipe(
    AuthenticationMethodSchema,
    v.description(
      "How requests are authenticated - 'none' (public), 'windmill' (Windmill token), 'api_key', 'basic_http', 'custom_script', 'signature'",
    ),
  ),
  is_static_website: v.pipe(
    v.boolean(),
    v.description('If true, serves static files from S3/storage instead of running a script'),
  ),
  wrap_body: v.optional(
    v.pipe(v.boolean(), v.description("If true, wraps the request body in a 'body' parameter")),
  ),
  mode: v.optional(TriggerModeSchema),
  raw_string: v.optional(
    v.pipe(
      v.boolean(),
      v.description('If true, passes the request body as a raw string instead of parsing as JSON'),
    ),
  ),
  allowed_origins: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.array(v.pipe(v.string(), v.maxCodePoints(256))), v.maxLength(100))),
      v.description(
        "Origins allowed to call this route cross-origin, matched against the request's Origin header (ignoring case) and echoed back on a match. When set, the list governs both the preflight and the response, overriding any Access-Control-Allow-Origin the runnable returns via wm_headers. Use ['*'] to opt out of any restriction, including the http_route_default_allowed_origins instance setting. An empty list is not a configuration and resolves exactly as null does. When null, the instance setting applies, or Access-Control-Allow-Origin: * if it is unset. Ignored on a static website, which has no authentication of its own and so hands out public files: restricting which browsers may read them protects nothing while breaking cross-origin webfonts and fetches. A single-file static asset is not exempt, since it can carry an authentication_method.",
      ),
    ),
  ),
  error_handler_path: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
      ),
    ),
  ),
  error_handler_args: v.optional(
    v.pipe(ScriptArgsSchema, v.description('Arguments to pass to the error handler')),
  ),
  retry: v.optional(
    v.pipe(RetrySchema, v.description('Retry configuration for failed executions')),
  ),
  permissioned_as: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
      ),
    ),
  ),
  preserve_permissioned_as: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
      ),
    ),
  ),
  labels: v.optional(v.array(v.string())),
})

export type NewHttpTrigger = v.InferOutput<typeof NewHttpTriggerSchema>

export const EditHttpTriggerSchema = v.pipe(
  v.looseObject({
    path: v.pipe(
      v.string(),
      v.description(
        'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
      ),
    ),
    script_path: v.pipe(
      v.string(),
      v.description('Path to the script or flow to execute when triggered'),
    ),
    route_path: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The URL route path that will trigger this endpoint (e.g., 'api/myendpoint'). Must NOT start with a /.",
        ),
      ),
    ),
    summary: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('Short summary describing the purpose of this trigger'),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('Detailed description of what this trigger does'),
      ),
    ),
    workspaced_route: v.optional(
      v.pipe(
        v.boolean(),
        v.description('If true, the route includes the workspace ID in the path'),
      ),
    ),
    static_asset_config: v.optional(
      v.pipe(
        v.nullable(
          v.object({
            s3: v.pipe(v.string(), v.description('S3 bucket path for static assets')),
            storage: v.optional(
              v.pipe(v.string(), v.description('Storage path for static assets')),
            ),
            filename: v.optional(
              v.pipe(v.string(), v.description('Filename for the static asset')),
            ),
          }),
        ),
        v.description(
          'Configuration for serving static assets (s3 bucket, storage path, filename)',
        ),
      ),
    ),
    authentication_resource_path: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'Path to the resource containing authentication configuration (for api_key, basic_http, custom_script, signature methods)',
        ),
      ),
    ),
    is_flow: v.pipe(
      v.boolean(),
      v.description('True if script_path points to a flow, false if it points to a script'),
    ),
    http_method: v.pipe(
      HttpMethodSchema,
      v.description('HTTP method (get, post, put, delete, patch) that triggers this endpoint'),
    ),
    is_async: v.optional(
      v.pipe(v.boolean(), v.description('Deprecated, use request_type instead')),
    ),
    request_type: v.optional(
      v.pipe(
        HttpRequestTypeSchema,
        v.description(
          "How the request is handled - 'sync' waits for result, 'async' returns job ID immediately, 'sync_sse' streams results via Server-Sent Events",
        ),
      ),
    ),
    authentication_method: v.pipe(
      AuthenticationMethodSchema,
      v.description(
        "How requests are authenticated - 'none' (public), 'windmill' (Windmill token), 'api_key', 'basic_http', 'custom_script', 'signature'",
      ),
    ),
    is_static_website: v.pipe(
      v.boolean(),
      v.description('If true, serves static files from S3/storage instead of running a script'),
    ),
    wrap_body: v.optional(
      v.pipe(v.boolean(), v.description("If true, wraps the request body in a 'body' parameter")),
    ),
    raw_string: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'If true, passes the request body as a raw string instead of parsing as JSON',
        ),
      ),
    ),
    allowed_origins: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.array(v.pipe(v.string(), v.maxCodePoints(256))), v.maxLength(100))),
        v.description(
          "Origins allowed to call this route cross-origin, matched against the request's Origin header (ignoring case) and echoed back on a match. When set, the list governs both the preflight and the response, overriding any Access-Control-Allow-Origin the runnable returns via wm_headers. Use ['*'] to opt out of any restriction, including the http_route_default_allowed_origins instance setting. An empty list is not a configuration and resolves exactly as null does. When null, the instance setting applies, or Access-Control-Allow-Origin: * if it is unset. Ignored on a static website, which has no authentication of its own and so hands out public files: restricting which browsers may read them protects nothing while breaking cross-origin webfonts and fetches. A single-file static asset is not exempt, since it can carry an authentication_method.",
        ),
      ),
    ),
    error_handler_path: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
        ),
      ),
    ),
    error_handler_args: v.optional(
      v.pipe(ScriptArgsSchema, v.description('Arguments to pass to the error handler')),
    ),
    retry: v.optional(
      v.pipe(RetrySchema, v.description('Retry configuration for failed executions')),
    ),
    permissioned_as: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
        ),
      ),
    ),
    preserve_permissioned_as: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
        ),
      ),
    ),
    labels: v.optional(v.array(v.string())),
  }),
  v.check((input) => ['kind'].every((key) => key in input)),
)

export type EditHttpTrigger = v.InferOutput<typeof EditHttpTriggerSchema>

export const TriggersCountSchema = v.partial(
  v.object({
    primary_schedule: v.partial(v.object({ schedule: v.string() })),
    schedule_count: v.number(),
    http_routes_count: v.number(),
    webhook_count: v.number(),
    email_count: v.number(),
    default_email_count: v.number(),
    websocket_count: v.number(),
    postgres_count: v.number(),
    kafka_count: v.number(),
    nats_count: v.number(),
    mqtt_count: v.number(),
    amqp_count: v.number(),
    gcp_count: v.number(),
    azure_count: v.number(),
    sqs_count: v.number(),
    nextcloud_count: v.number(),
    google_count: v.number(),
    github_count: v.number(),
  }),
)

export type TriggersCount = v.InferOutput<typeof TriggersCountSchema>

export const WebsocketHeartbeatSchema = v.object({
  interval_secs: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(1)),
    v.description('Interval in seconds between heartbeat messages'),
  ),
  message: v.pipe(
    v.string(),
    v.description(
      'Message to send as heartbeat. Use {{state}} as a placeholder for a value extracted from incoming messages (see state_field).',
    ),
  ),
  state_field: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Optional. Top-level JSON field to extract from incoming messages. The extracted value replaces {{state}} in the heartbeat message.',
      ),
    ),
  ),
})

export type WebsocketHeartbeat = v.InferOutput<typeof WebsocketHeartbeatSchema>

type TriggerFilterType =
  | { key: string; value: { [key: string]: unknown } }
  | { path: string; value: { [key: string]: unknown } }
  | { any_of: TriggerFilterType[] }
  | { all_of: TriggerFilterType[] }
  | { none_of: TriggerFilterType[] }

export const TriggerFilterSchema: v.GenericSchema<TriggerFilterType> = v.pipe(
  v.union([
    v.object({ key: v.string(), value: v.any() }),
    v.object({
      path: v.pipe(
        v.string(),
        v.description('Dotted path into nested objects, e.g. `a.b.c`. Does not traverse arrays.'),
      ),
      value: v.any(),
    }),
    v.object({ any_of: v.array(v.lazy(() => TriggerFilterSchema)) }),
    v.object({ all_of: v.array(v.lazy(() => TriggerFilterSchema)) }),
    v.object({ none_of: v.array(v.lazy(() => TriggerFilterSchema)) }),
  ]),
  v.description(
    'Either a leaf filter, matching a field of the message (parsed as JSON) against a value by equality (or superset, when the value is an object or array) — addressed by `key` for a top-level field or `path` for a dotted path into nested objects — or a group nesting sub-filters under a boolean operator (`none_of` matches when none of its sub-filters do).\n',
  ),
)

export type TriggerFilter = v.InferOutput<typeof TriggerFilterSchema>

export const WebsocketTriggerInitialMessageSchema = v.union([
  v.object({ raw_message: v.string() }),
  v.object({
    runnable_result: v.object({ path: v.string(), args: ScriptArgsSchema, is_flow: v.boolean() }),
  }),
])

export type WebsocketTriggerInitialMessage = v.InferOutput<
  typeof WebsocketTriggerInitialMessageSchema
>

export const WebsocketTriggerSchema = TriggerExtraPropertySchema

export type WebsocketTrigger = v.InferOutput<typeof WebsocketTriggerSchema>

export const NewWebsocketTriggerSchema = v.object({
  path: v.pipe(
    v.string(),
    v.description(
      'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
    ),
  ),
  script_path: v.pipe(
    v.string(),
    v.description('Path to the script or flow to execute when a message is received'),
  ),
  is_flow: v.pipe(
    v.boolean(),
    v.description('True if script_path points to a flow, false if it points to a script'),
  ),
  url: v.pipe(
    v.string(),
    v.description(
      'The WebSocket URL to connect to (can be a static URL or computed by a runnable)',
    ),
  ),
  mode: v.optional(TriggerModeSchema),
  filters: v.pipe(
    v.array(TriggerFilterSchema),
    v.description(
      'Filters to match incoming messages (only matching messages trigger the script). Each entry is either a leaf `{key, value}` (top-level field) or `{path, value}` (dotted path into nested objects), or a group `{any_of: [...]}` / `{all_of: [...]}` / `{none_of: [...]}` nesting more entries. Entries at the top level are combined with `filter_logic`.',
    ),
  ),
  filter_logic: v.pipe(
    v.optional(v.picklist(['and', 'or']), 'and'),
    v.description(
      "Logic to apply when evaluating the top-level filters. 'and' requires all of them to match, 'or' requires any of them to match. Nested `any_of`/`all_of`/`none_of` groups carry their own logic.",
    ),
  ),
  run_on_filter_error: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Whether a message the filters cannot read (not UTF-8, or not JSON) still runs the target, as if the trigger had no filters. A preprocessor then finds the reason in `event.filter_error`. When false, such a message is skipped.',
    ),
  ),
  initial_messages: v.optional(
    v.pipe(
      v.nullable(v.array(WebsocketTriggerInitialMessageSchema)),
      v.description(
        'Messages to send immediately after connecting (can be raw strings or computed by runnables)',
      ),
    ),
  ),
  url_runnable_args: v.optional(
    v.pipe(
      v.nullable(ScriptArgsSchema),
      v.description('Arguments to pass to the script/flow that computes the WebSocket URL'),
    ),
  ),
  can_return_message: v.pipe(
    v.boolean(),
    v.description('If true, the script can return a message to send back through the WebSocket'),
  ),
  can_return_error_result: v.pipe(
    v.boolean(),
    v.description('If true, error results are sent back through the WebSocket'),
  ),
  heartbeat: v.optional(
    v.pipe(
      v.nullable(WebsocketHeartbeatSchema),
      v.description('Optional periodic heartbeat message configuration'),
    ),
  ),
  error_handler_path: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
      ),
    ),
  ),
  error_handler_args: v.optional(
    v.pipe(ScriptArgsSchema, v.description('Arguments to pass to the error handler')),
  ),
  retry: v.optional(
    v.pipe(RetrySchema, v.description('Retry configuration for failed executions')),
  ),
  permissioned_as: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
      ),
    ),
  ),
  preserve_permissioned_as: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
      ),
    ),
  ),
  labels: v.optional(v.array(v.string())),
})

export type NewWebsocketTrigger = v.InferOutput<typeof NewWebsocketTriggerSchema>

export const EditWebsocketTriggerSchema = v.object({
  url: v.pipe(
    v.string(),
    v.description(
      'The WebSocket URL to connect to (can be a static URL or computed by a runnable)',
    ),
  ),
  path: v.pipe(
    v.string(),
    v.description(
      'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
    ),
  ),
  script_path: v.pipe(
    v.string(),
    v.description('Path to the script or flow to execute when a message is received'),
  ),
  is_flow: v.pipe(
    v.boolean(),
    v.description('True if script_path points to a flow, false if it points to a script'),
  ),
  filters: v.pipe(
    v.array(TriggerFilterSchema),
    v.description(
      'Filters to match incoming messages (only matching messages trigger the script). Each entry is either a leaf `{key, value}` (top-level field) or `{path, value}` (dotted path into nested objects), or a group `{any_of: [...]}` / `{all_of: [...]}` / `{none_of: [...]}` nesting more entries. Entries at the top level are combined with `filter_logic`.',
    ),
  ),
  filter_logic: v.pipe(
    v.optional(v.picklist(['and', 'or']), 'and'),
    v.description(
      "Logic to apply when evaluating the top-level filters. 'and' requires all of them to match, 'or' requires any of them to match. Nested `any_of`/`all_of`/`none_of` groups carry their own logic.",
    ),
  ),
  run_on_filter_error: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Whether a message the filters cannot read (not UTF-8, or not JSON) still runs the target, as if the trigger had no filters. A preprocessor then finds the reason in `event.filter_error`. When false, such a message is skipped.',
    ),
  ),
  initial_messages: v.optional(
    v.pipe(
      v.nullable(v.array(WebsocketTriggerInitialMessageSchema)),
      v.description(
        'Messages to send immediately after connecting (can be raw strings or computed by runnables)',
      ),
    ),
  ),
  url_runnable_args: v.optional(
    v.pipe(
      v.nullable(ScriptArgsSchema),
      v.description('Arguments to pass to the script/flow that computes the WebSocket URL'),
    ),
  ),
  can_return_message: v.pipe(
    v.boolean(),
    v.description('If true, the script can return a message to send back through the WebSocket'),
  ),
  can_return_error_result: v.pipe(
    v.boolean(),
    v.description('If true, error results are sent back through the WebSocket'),
  ),
  heartbeat: v.optional(
    v.pipe(
      v.nullable(WebsocketHeartbeatSchema),
      v.description('Optional periodic heartbeat message configuration'),
    ),
  ),
  error_handler_path: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
      ),
    ),
  ),
  error_handler_args: v.optional(
    v.pipe(ScriptArgsSchema, v.description('Arguments to pass to the error handler')),
  ),
  retry: v.optional(
    v.pipe(RetrySchema, v.description('Retry configuration for failed executions')),
  ),
  permissioned_as: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
      ),
    ),
  ),
  preserve_permissioned_as: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
      ),
    ),
  ),
  labels: v.optional(v.array(v.string())),
})

export type EditWebsocketTrigger = v.InferOutput<typeof EditWebsocketTriggerSchema>

export const MqttQoSSchema = v.picklist(['qos0', 'qos1', 'qos2'])

export type MqttQoS = v.InferOutput<typeof MqttQoSSchema>

export const MqttV3ConfigSchema = v.partial(v.object({ clean_session: v.boolean() }))

export type MqttV3Config = v.InferOutput<typeof MqttV3ConfigSchema>

export const MqttV5ConfigSchema = v.partial(
  v.object({
    clean_start: v.boolean(),
    topic_alias_maximum: v.number(),
    session_expiry_interval: v.number(),
  }),
)

export type MqttV5Config = v.InferOutput<typeof MqttV5ConfigSchema>

export const MqttSubscribeTopicSchema = v.object({ qos: MqttQoSSchema, topic: v.string() })

export type MqttSubscribeTopic = v.InferOutput<typeof MqttSubscribeTopicSchema>

export const MqttClientVersionSchema = v.picklist(['v3', 'v5'])

export type MqttClientVersion = v.InferOutput<typeof MqttClientVersionSchema>

export const MqttTriggerSchema = TriggerExtraPropertySchema

export type MqttTrigger = v.InferOutput<typeof MqttTriggerSchema>

export const NewMqttTriggerSchema = v.object({
  mqtt_resource_path: v.pipe(
    v.string(),
    v.description('Path to the MQTT resource containing broker connection configuration'),
  ),
  subscribe_topics: v.pipe(
    v.array(MqttSubscribeTopicSchema),
    v.description('Array of MQTT topics to subscribe to, each with topic name and QoS level'),
  ),
  client_id: v.optional(
    v.pipe(v.nullable(v.string()), v.description('MQTT client ID for this connection')),
  ),
  v3_config: v.optional(
    v.pipe(
      v.nullable(MqttV3ConfigSchema),
      v.description('MQTT v3 specific configuration (clean_session)'),
    ),
  ),
  v5_config: v.optional(
    v.pipe(
      v.nullable(MqttV5ConfigSchema),
      v.description(
        'MQTT v5 specific configuration (clean_start, topic_alias_maximum, session_expiry_interval)',
      ),
    ),
  ),
  client_version: v.optional(
    v.pipe(
      v.nullable(MqttClientVersionSchema),
      v.description("MQTT protocol version ('v3' or 'v5')"),
    ),
  ),
  path: v.pipe(
    v.string(),
    v.description(
      'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
    ),
  ),
  script_path: v.pipe(
    v.string(),
    v.description('Path to the script or flow to execute when a message is received'),
  ),
  is_flow: v.pipe(
    v.boolean(),
    v.description('True if script_path points to a flow, false if it points to a script'),
  ),
  mode: v.optional(TriggerModeSchema),
  error_handler_path: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
      ),
    ),
  ),
  error_handler_args: v.optional(
    v.pipe(ScriptArgsSchema, v.description('Arguments to pass to the error handler')),
  ),
  retry: v.optional(
    v.pipe(RetrySchema, v.description('Retry configuration for failed executions')),
  ),
  permissioned_as: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
      ),
    ),
  ),
  preserve_permissioned_as: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
      ),
    ),
  ),
  labels: v.optional(v.array(v.string())),
})

export type NewMqttTrigger = v.InferOutput<typeof NewMqttTriggerSchema>

export const EditMqttTriggerSchema = v.pipe(
  v.looseObject({
    mqtt_resource_path: v.pipe(
      v.string(),
      v.description('Path to the MQTT resource containing broker connection configuration'),
    ),
    subscribe_topics: v.pipe(
      v.array(MqttSubscribeTopicSchema),
      v.description('Array of MQTT topics to subscribe to, each with topic name and QoS level'),
    ),
    client_id: v.optional(
      v.pipe(v.nullable(v.string()), v.description('MQTT client ID for this connection')),
    ),
    v3_config: v.optional(
      v.pipe(
        v.nullable(MqttV3ConfigSchema),
        v.description('MQTT v3 specific configuration (clean_session)'),
      ),
    ),
    v5_config: v.optional(
      v.pipe(
        v.nullable(MqttV5ConfigSchema),
        v.description(
          'MQTT v5 specific configuration (clean_start, topic_alias_maximum, session_expiry_interval)',
        ),
      ),
    ),
    client_version: v.optional(
      v.pipe(
        v.nullable(MqttClientVersionSchema),
        v.description("MQTT protocol version ('v3' or 'v5')"),
      ),
    ),
    path: v.pipe(
      v.string(),
      v.description(
        'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
      ),
    ),
    script_path: v.pipe(
      v.string(),
      v.description('Path to the script or flow to execute when a message is received'),
    ),
    is_flow: v.pipe(
      v.boolean(),
      v.description('True if script_path points to a flow, false if it points to a script'),
    ),
    mode: v.optional(TriggerModeSchema),
    error_handler_path: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
        ),
      ),
    ),
    error_handler_args: v.optional(
      v.pipe(ScriptArgsSchema, v.description('Arguments to pass to the error handler')),
    ),
    retry: v.optional(
      v.pipe(RetrySchema, v.description('Retry configuration for failed executions')),
    ),
    permissioned_as: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
        ),
      ),
    ),
    preserve_permissioned_as: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
        ),
      ),
    ),
    labels: v.optional(v.array(v.string())),
  }),
  v.check((input) => ['enabled'].every((key) => key in input)),
)

export type EditMqttTrigger = v.InferOutput<typeof EditMqttTriggerSchema>

export const AmqpExchangeSchema = v.object({
  exchange_name: v.pipe(
    v.string(),
    v.description('Name of the exchange to bind the consumed queue to'),
  ),
  routing_keys: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description('Routing keys used to bind the queue to the exchange'),
    ),
  ),
})

export type AmqpExchange = v.InferOutput<typeof AmqpExchangeSchema>

export const AmqpOptionsSchema = v.partial(
  v.object({
    declare_queue: v.pipe(
      v.boolean(),
      v.description(
        'Declare the queue (durable) before consuming; when false the queue is declared passively and must already exist',
      ),
    ),
    prefetch_count: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(65535),
      ),
      v.description(
        'Maximum number of unacknowledged messages the broker delivers at once (1-65535)',
      ),
    ),
  }),
)

export type AmqpOptions = v.InferOutput<typeof AmqpOptionsSchema>

export const AmqpTriggerSchema = TriggerExtraPropertySchema

export type AmqpTrigger = v.InferOutput<typeof AmqpTriggerSchema>

export const NewAmqpTriggerSchema = v.object({
  amqp_resource_path: v.pipe(
    v.string(),
    v.description('Path to the AMQP resource containing broker connection configuration'),
  ),
  queue_name: v.pipe(v.string(), v.description('Name of the queue to consume messages from')),
  exchange: v.optional(
    v.pipe(
      v.nullable(AmqpExchangeSchema),
      v.description('Optional exchange binding for the consumed queue'),
    ),
  ),
  options: v.optional(
    v.pipe(
      v.nullable(AmqpOptionsSchema),
      v.description('Optional consumer options (queue declaration, prefetch)'),
    ),
  ),
  path: v.pipe(
    v.string(),
    v.description(
      'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`.',
    ),
  ),
  script_path: v.pipe(
    v.string(),
    v.description('Path to the script or flow to execute when a message is received'),
  ),
  is_flow: v.pipe(
    v.boolean(),
    v.description('True if script_path points to a flow, false if it points to a script'),
  ),
  mode: v.optional(TriggerModeSchema),
  error_handler_path: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
      ),
    ),
  ),
  error_handler_args: v.optional(
    v.pipe(ScriptArgsSchema, v.description('Arguments to pass to the error handler')),
  ),
  retry: v.optional(
    v.pipe(RetrySchema, v.description('Retry configuration for failed executions')),
  ),
  permissioned_as: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
      ),
    ),
  ),
  preserve_permissioned_as: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
      ),
    ),
  ),
  labels: v.optional(v.array(v.string())),
})

export type NewAmqpTrigger = v.InferOutput<typeof NewAmqpTriggerSchema>

export const EditAmqpTriggerSchema = v.object({
  amqp_resource_path: v.pipe(
    v.string(),
    v.description('Path to the AMQP resource containing broker connection configuration'),
  ),
  queue_name: v.pipe(v.string(), v.description('Name of the queue to consume messages from')),
  exchange: v.optional(
    v.pipe(
      v.nullable(AmqpExchangeSchema),
      v.description('Optional exchange binding for the consumed queue'),
    ),
  ),
  options: v.optional(
    v.pipe(
      v.nullable(AmqpOptionsSchema),
      v.description('Optional consumer options (queue declaration, prefetch)'),
    ),
  ),
  path: v.pipe(
    v.string(),
    v.description(
      'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`.',
    ),
  ),
  script_path: v.pipe(
    v.string(),
    v.description('Path to the script or flow to execute when a message is received'),
  ),
  is_flow: v.pipe(
    v.boolean(),
    v.description('True if script_path points to a flow, false if it points to a script'),
  ),
  mode: v.optional(TriggerModeSchema),
  error_handler_path: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
      ),
    ),
  ),
  error_handler_args: v.optional(
    v.pipe(ScriptArgsSchema, v.description('Arguments to pass to the error handler')),
  ),
  retry: v.optional(
    v.pipe(RetrySchema, v.description('Retry configuration for failed executions')),
  ),
  permissioned_as: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
      ),
    ),
  ),
  preserve_permissioned_as: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
      ),
    ),
  ),
  labels: v.optional(v.array(v.string())),
})

export type EditAmqpTrigger = v.InferOutput<typeof EditAmqpTriggerSchema>

export const DeliveryTypeSchema = v.pipe(
  v.picklist(['push', 'pull']),
  v.description(
    "Delivery mode for messages. 'push' for HTTP push delivery where messages are sent to a webhook endpoint, 'pull' for polling where the trigger actively fetches messages.",
  ),
)

export type DeliveryType = v.InferOutput<typeof DeliveryTypeSchema>

export const PushConfigSchema = v.pipe(
  v.pipe(
    v.looseObject({
      audience: v.optional(
        v.pipe(
          v.string(),
          v.description('The audience claim for OIDC tokens used in push authentication.'),
        ),
      ),
      authenticate: v.pipe(
        v.boolean(),
        v.description('If true, push messages will include OIDC authentication tokens.'),
      ),
    }),
    v.check((input) => ['base_endpoint'].every((key) => key in input)),
  ),
  v.description('Configuration for push delivery mode.'),
)

export type PushConfig = v.InferOutput<typeof PushConfigSchema>

export const SubscriptionModeSchema = v.pipe(
  v.picklist(['existing', 'create_update']),
  v.description(
    "The mode of subscription. 'existing' means using an existing GCP subscription, while 'create_update' involves creating or updating a new subscription.",
  ),
)

export type SubscriptionMode = v.InferOutput<typeof SubscriptionModeSchema>

export const GcpTriggerSchema = v.pipe(
  TriggerExtraPropertySchema,
  v.description(
    'A Google Cloud Pub/Sub trigger that executes a script or flow when messages are received.',
  ),
)

export type GcpTrigger = v.InferOutput<typeof GcpTriggerSchema>

export const GcpTriggerDataSchema = v.pipe(
  v.object({
    gcp_resource_path: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Path to the GCP resource containing service account credentials for authentication. Omit to authenticate with the instance's application default credentials, which only workspace admins may select.",
        ),
      ),
    ),
    project_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'GCP project the client operates in. Defaults to the project of the credentials. Topics and subscriptions given as fully qualified names are reached whatever it is.',
        ),
      ),
    ),
    subscription_mode: SubscriptionModeSchema,
    topic_id: v.pipe(
      v.string(),
      v.description(
        'Google Cloud Pub/Sub topic ID to subscribe to. Accepts a bare ID or a fully qualified name (projects/<project>/topics/<id>).',
      ),
    ),
    subscription_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Google Cloud Pub/Sub subscription ID. Accepts a bare ID or a fully qualified name (projects/<project>/subscriptions/<id>).',
        ),
      ),
    ),
    base_endpoint: v.optional(
      v.pipe(v.string(), v.description('Base URL for push delivery endpoint.')),
    ),
    delivery_type: v.optional(DeliveryTypeSchema),
    delivery_config: v.optional(v.nullable(PushConfigSchema)),
    path: v.pipe(
      v.string(),
      v.description(
        'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
      ),
    ),
    script_path: v.pipe(
      v.string(),
      v.description('Path to the script or flow to execute when a message is received.'),
    ),
    is_flow: v.pipe(
      v.boolean(),
      v.description('True if script_path points to a flow, false if it points to a script.'),
    ),
    mode: v.optional(TriggerModeSchema),
    auto_acknowledge_msg: v.optional(
      v.pipe(
        v.boolean(),
        v.description('If true, automatically acknowledge messages after processing.'),
      ),
    ),
    ack_deadline: v.optional(
      v.pipe(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(10),
          v.maxValue(600),
        ),
        v.description(
          "Time in seconds within which the message must be acknowledged. If not provided, defaults to the subscription's acknowledgment deadline (600 seconds).",
        ),
      ),
    ),
    error_handler_path: v.optional(
      v.pipe(
        v.string(),
        v.description('Path to a script or flow to run when the triggered job fails.'),
      ),
    ),
    error_handler_args: v.optional(
      v.pipe(ScriptArgsSchema, v.description('Arguments to pass to the error handler.')),
    ),
    retry: v.optional(
      v.pipe(RetrySchema, v.description('Retry configuration for failed executions.')),
    ),
    permissioned_as: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
        ),
      ),
    ),
    preserve_permissioned_as: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
        ),
      ),
    ),
    labels: v.optional(v.array(v.string())),
  }),
  v.description('Data for creating or updating a Google Cloud Pub/Sub trigger.'),
)

export type GcpTriggerData = v.InferOutput<typeof GcpTriggerDataSchema>

export const GetAllTopicSubscriptionSchema = v.object({
  topic_id: v.string(),
  project_id: v.optional(v.string()),
})

export type GetAllTopicSubscription = v.InferOutput<typeof GetAllTopicSubscriptionSchema>

export const DeleteGcpSubscriptionSchema = v.object({
  subscription_id: v.string(),
  project_id: v.optional(v.string()),
})

export type DeleteGcpSubscription = v.InferOutput<typeof DeleteGcpSubscriptionSchema>

export const AzureModeSchema = v.pipe(
  v.picklist(['basic_push', 'namespace_push', 'namespace_pull']),
  v.description('Azure Event Grid trigger mode.'),
)

export type AzureMode = v.InferOutput<typeof AzureModeSchema>

export const AzureArmResourceSchema = v.pipe(
  v.object({
    id: v.string(),
    name: v.string(),
    location: v.optional(v.string()),
    type: v.string(),
  }),
  v.description('An ARM resource the service principal can see.'),
)

export type AzureArmResource = v.InferOutput<typeof AzureArmResourceSchema>

export const AzureDeleteSubscriptionSchema = v.object({
  azure_mode: AzureModeSchema,
  scope_resource_id: v.string(),
  topic_name: v.optional(v.nullable(v.string())),
  subscription_name: v.string(),
})

export type AzureDeleteSubscription = v.InferOutput<typeof AzureDeleteSubscriptionSchema>

export const AzureTriggerSchema = v.pipe(
  TriggerExtraPropertySchema,
  v.description('An Azure Event Grid trigger that executes a script or flow when events arrive.'),
)

export type AzureTrigger = v.InferOutput<typeof AzureTriggerSchema>

export const AzureTriggerDataSchema = v.pipe(
  v.object({
    azure_resource_path: v.string(),
    azure_mode: AzureModeSchema,
    scope_resource_id: v.string(),
    topic_name: v.optional(v.nullable(v.string())),
    subscription_name: v.string(),
    base_endpoint: v.optional(
      v.pipe(v.string(), v.description('Base URL for push delivery endpoints (push modes only).')),
    ),
    event_type_filters: v.optional(v.array(v.string())),
    path: v.pipe(
      v.string(),
      v.description(
        'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
      ),
    ),
    script_path: v.string(),
    is_flow: v.boolean(),
    mode: v.optional(TriggerModeSchema),
    error_handler_path: v.optional(v.string()),
    error_handler_args: v.optional(ScriptArgsSchema),
    retry: v.optional(RetrySchema),
    permissioned_as: v.optional(v.string()),
    preserve_permissioned_as: v.optional(v.boolean()),
    labels: v.optional(v.array(v.string())),
  }),
  v.description('Data for creating or updating an Azure Event Grid trigger.'),
)

export type AzureTriggerData = v.InferOutput<typeof AzureTriggerDataSchema>

export const TestAzureConnectionSchema = v.object({ azure_resource_path: v.string() })

export type TestAzureConnection = v.InferOutput<typeof TestAzureConnectionSchema>

export const AzureListTopicsSchema = v.object({ scope_resource_id: v.string() })

export type AzureListTopics = v.InferOutput<typeof AzureListTopicsSchema>

export const AzureListSubscriptionsSchema = v.object({
  scope_resource_id: v.string(),
  topic_name: v.string(),
})

export type AzureListSubscriptions = v.InferOutput<typeof AzureListSubscriptionsSchema>

export const AwsAuthResourceTypeSchema = v.picklist(['oidc', 'credentials'])

export type AwsAuthResourceType = v.InferOutput<typeof AwsAuthResourceTypeSchema>

export const SqsTriggerSchema = TriggerExtraPropertySchema

export type SqsTrigger = v.InferOutput<typeof SqsTriggerSchema>

export const LoggedWizardStatusSchema = v.picklist(['OK', 'SKIP', 'FAIL'])

export type LoggedWizardStatus = v.InferOutput<typeof LoggedWizardStatusSchema>

export const CustomInstanceDbLogsSchema = v.partial(
  v.object({
    super_admin: LoggedWizardStatusSchema,
    database_credentials: LoggedWizardStatusSchema,
    valid_dbname: LoggedWizardStatusSchema,
    created_database: LoggedWizardStatusSchema,
    db_connect: LoggedWizardStatusSchema,
    grant_permissions: LoggedWizardStatusSchema,
    replication_user: LoggedWizardStatusSchema,
    replication_user_error: v.string(),
    user_connect: LoggedWizardStatusSchema,
  }),
)

export type CustomInstanceDbLogs = v.InferOutput<typeof CustomInstanceDbLogsSchema>

export const CustomInstanceDbTagSchema = v.picklist(['ducklake', 'datatable'])

export type CustomInstanceDbTag = v.InferOutput<typeof CustomInstanceDbTagSchema>

export const ExternalInstancePgSetupStepSchema = v.object({
  name: v.string(),
  status: v.picklist(['ok', 'warning', 'error']),
  message: v.string(),
})

export type ExternalInstancePgSetupStep = v.InferOutput<typeof ExternalInstancePgSetupStepSchema>

export const ExternalInstancePgSetupReportSchema = v.object({
  success: v.pipe(v.boolean(), v.description('no step failed; warnings leave it true')),
  finished_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  steps: v.array(ExternalInstancePgSetupStepSchema),
})

export type ExternalInstancePgSetupReport = v.InferOutput<
  typeof ExternalInstancePgSetupReportSchema
>

export const ExternalInstancePgStatusSchema = v.object({
  configured: v.boolean(),
  database_count: v.pipe(v.number(), v.integer()),
  last_setup: v.optional(ExternalInstancePgSetupReportSchema),
})

export type ExternalInstancePgStatus = v.InferOutput<typeof ExternalInstancePgStatusSchema>

export const DatatableRoleClusterSchema = v.pipe(
  v.picklist(['instance', 'external_instance']),
  v.description(
    "The Windmill-managed Postgres cluster a data table role is a login on: Windmill's own (behind `instance` data tables) or the external instance cluster (behind `external_instance` ones). Defaults to `instance`.",
  ),
)

export type DatatableRoleCluster = v.InferOutput<typeof DatatableRoleClusterSchema>

export const InstanceDatatableRoleSchema = v.object({
  id: v.string(),
  name: v.string(),
  enabled: v.boolean(),
  cluster: DatatableRoleClusterSchema,
  in_use: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "Whether any data table, in any workspace, lets someone connect as this role. Only set in a data table's available_roles.",
      ),
    ),
  ),
})

export type InstanceDatatableRole = v.InferOutput<typeof InstanceDatatableRoleSchema>

export const DatatableRoleTenantsSchema = v.object({
  id: v.string(),
  name: v.optional(v.string()),
  tenants: v.array(v.string()),
})

export type DatatableRoleTenants = v.InferOutput<typeof DatatableRoleTenantsSchema>

export const DatatablePermissionsSchema = v.object({
  supported: v.pipe(
    v.boolean(),
    v.description(
      "Whether this data table can be put under roles at all. Only one on a database Windmill manages can: a role is a login on that database's cluster.",
    ),
  ),
  cluster: v.optional(DatatableRoleClusterSchema),
  permissioned: v.boolean(),
  default_role: v.pipe(
    v.string(),
    v.description('A role id, `admin`, or `$none` when the data table has no default role.'),
  ),
  roles: v.array(DatatableRoleTenantsSchema),
  governing_workspace_id: v.optional(v.string()),
  clone_of: v.optional(
    v.pipe(
      v.object({ workspace_id: v.string(), datatable: v.string() }),
      v.description('for a clone, the data table whose roles it takes'),
    ),
  ),
  editable: v.boolean(),
  available_roles: v.array(InstanceDatatableRoleSchema),
  ungoverned_reachers: v.optional(
    v.array(v.object({ workspace_id: v.string(), datatable: v.string() })),
  ),
})

export type DatatablePermissions = v.InferOutput<typeof DatatablePermissionsSchema>

export const AclTargetDatabaseSchema = v.object({ kind: v.literal('database') })

export type AclTargetDatabase = v.InferOutput<typeof AclTargetDatabaseSchema>

export const AclTargetSchemaSchema = v.object({ kind: v.literal('schema'), schema: v.string() })

export type AclTargetSchema = v.InferOutput<typeof AclTargetSchemaSchema>

export const AclTargetTableSchema = v.object({
  kind: v.literal('table'),
  schema: v.string(),
  table: v.string(),
})

export type AclTargetTable = v.InferOutput<typeof AclTargetTableSchema>

export const AclTargetSchema = v.pipe(
  v.union([
    v.intersect([AclTargetDatabaseSchema, v.object({ kind: v.literal('database') })]),
    v.intersect([AclTargetSchemaSchema, v.object({ kind: v.literal('schema') })]),
    v.intersect([AclTargetTableSchema, v.object({ kind: v.literal('table') })]),
  ]),
  v.description('what access is read or changed on'),
)

export type AclTarget = v.InferOutput<typeof AclTargetSchema>

export const AclChangeSetOwnerSchema = v.pipe(
  v.object({
    type: v.literal('set_owner'),
    role: v.pipe(v.string(), v.description('a data table role of the instance, or admin')),
  }),
  v.description(
    "hands the target to role — for a schema, with everything already in it but an extension's members, which stay with the extension",
  ),
)

export type AclChangeSetOwner = v.InferOutput<typeof AclChangeSetOwnerSchema>

export const AclGrantScopeSchema = v.picklist([
  'target',
  'all_tables',
  'all_sequences',
  'all_functions',
  'future_tables',
  'future_sequences',
  'future_functions',
])

export type AclGrantScope = v.InferOutput<typeof AclGrantScopeSchema>

export const AclChangeGrantSchema = v.object({
  type: v.literal('grant'),
  role: v.pipe(v.string(), v.description('a data table role of the instance, or admin')),
  privileges: v.array(v.string()),
  scope: AclGrantScopeSchema,
})

export type AclChangeGrant = v.InferOutput<typeof AclChangeGrantSchema>

export const AclObjectSchema = v.object({
  name: v.string(),
  kind: v.pipe(
    v.string(),
    v.description(
      "TABLE, SEQUENCE, FUNCTION, PROCEDURE or TYPE — what the object is. A revoke turns it into the keyword it takes, ROUTINE for both routine kinds; a type's grants are read only.",
    ),
  ),
  args: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'identity arguments of a routine, which is what tells two of the same name apart',
      ),
    ),
  ),
})

export type AclObject = v.InferOutput<typeof AclObjectSchema>

export const AclChangeRevokeSchema = v.object({
  type: v.literal('revoke'),
  role: v.pipe(v.string(), v.description('a data table role of the instance, other than admin')),
  privileges: v.array(v.string()),
  scope: AclGrantScopeSchema,
  objects: v.optional(
    v.pipe(
      v.array(AclObjectSchema),
      v.description(
        'objects inside the target the revoke covers, empty for the target itself. Only with the target scope; a revoke on all objects of a kind is refused, since it cannot say which grants it takes back.',
      ),
    ),
  ),
})

export type AclChangeRevoke = v.InferOutput<typeof AclChangeRevokeSchema>

export const AclChangeSchema = v.pipe(
  v.union([
    v.intersect([AclChangeSetOwnerSchema, v.object({ type: v.literal('set_owner') })]),
    v.intersect([AclChangeGrantSchema, v.object({ type: v.literal('grant') })]),
    v.intersect([AclChangeRevokeSchema, v.object({ type: v.literal('revoke') })]),
  ]),
  v.description('one change to plan or apply'),
)

export type AclChange = v.InferOutput<typeof AclChangeSchema>

export const AclChangeRequestSchema = v.object({
  target: AclTargetSchema,
  change: AclChangeSchema,
  statements: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'The statements the plan showed. Required to apply, which plans again and refuses if the result differs.',
      ),
    ),
  ),
})

export type AclChangeRequest = v.InferOutput<typeof AclChangeRequestSchema>

export const AclPlanSchema = v.object({
  statements: v.array(v.string()),
  warnings: v.array(v.string()),
})

export type AclPlan = v.InferOutput<typeof AclPlanSchema>

export const AclSourceSchema = v.object({
  role: v.string(),
  privileges: v.pipe(
    v.array(v.string()),
    v.description(
      "what role gave of the grant's privileges. A revoke is held back only by a source out of reach that gave some of what it takes back.",
    ),
  ),
  reachable: v.pipe(
    v.boolean(),
    v.description(
      "whether the data table's connection can take back what role gave. On an object that is the owner, when the connection acts for the owner, and otherwise the connection itself; for a default privilege, a creating role the connection acts for. What a source out of reach gave is not revocable from here; privileges only other sources gave still are.",
    ),
  ),
})

export type AclSource = v.InferOutput<typeof AclSourceSchema>

export const AclGrantSchema = v.object({
  grantee: v.string(),
  privileges: v.array(v.string()),
  object: v.optional(AclObjectSchema),
  future: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "set for a default privilege, naming the kind of object it covers (TABLES, SEQUENCES, FUNCTIONS, TYPES, or SCHEMAS). On a schema, the defaults set in that schema; on the database, the ones set database-wide, which apply in every schema and which no schema's own defaults take back.",
      ),
    ),
  ),
  sources: v.pipe(
    v.array(AclSourceSchema),
    v.description(
      "the roles the grant comes from, each once — who granted it, or for a default privilege the role whose future objects it covers. A revoke of some of the grant's privileges takes them back from every source that gave them.",
    ),
  ),
})

export type AclGrant = v.InferOutput<typeof AclGrantSchema>

export const DatatableAclInfoSchema = v.object({
  owner: v.string(),
  roles: v.pipe(
    v.array(v.string()),
    v.description('the roles a change may name; empty unless the caller may change anything'),
  ),
  editable: v.pipe(v.boolean(), v.description('whether the caller may plan and apply changes')),
  clone: v.pipe(
    v.boolean(),
    v.description('whether this is a clone, whose grants stay as they were copied'),
  ),
  supports_maintain: v.pipe(
    v.boolean(),
    v.description('whether the server is Postgres 17+, which added the MAINTAIN table privilege'),
  ),
  dbname: v.pipe(v.string(), v.description('the database the target lives in')),
  grants: v.array(AclGrantSchema),
  children: v.pipe(
    v.array(v.string()),
    v.description("a database's schemas, or a schema's tables"),
  ),
})

export type DatatableAclInfo = v.InferOutput<typeof DatatableAclInfoSchema>

export const CustomInstanceDbSchema = v.object({
  logs: CustomInstanceDbLogsSchema,
  success: v.pipe(
    v.boolean(),
    v.description('Whether the operation completed successfully'),
    v.metadata({ examples: [true] }),
  ),
  error: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Error message if the operation failed'),
      v.metadata({ examples: ['Connection timeout'] }),
    ),
  ),
  tag: v.optional(CustomInstanceDbTagSchema),
  used_by_workspaces: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        "Workspaces that reference this database through a ducklake catalog or a datatable database of the kind being listed — 'instance' for the instance databases endpoint, 'external_instance' for the external cluster one. Computed at request time, not persisted, and only returned to superadmins.",
      ),
    ),
  ),
  workspace_id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The workspace a member created this database for as a fork copy. Only that workspace can import into it or point a fork at it.',
      ),
    ),
  ),
})

export type CustomInstanceDb = v.InferOutput<typeof CustomInstanceDbSchema>

export const NewSqsTriggerSchema = v.object({
  queue_url: v.pipe(
    v.string(),
    v.description('The full URL of the AWS SQS queue to poll for messages'),
  ),
  aws_auth_resource_type: v.pipe(
    AwsAuthResourceTypeSchema,
    v.description(
      "Authentication type - 'credentials' for access key/secret, 'oidc' for OpenID Connect",
    ),
  ),
  aws_resource_path: v.pipe(
    v.string(),
    v.description('Path to the AWS resource containing credentials or OIDC configuration'),
  ),
  message_attributes: v.optional(
    v.pipe(
      v.nullable(v.array(v.string())),
      v.description('Array of SQS message attribute names to include with each message'),
    ),
  ),
  path: v.pipe(
    v.string(),
    v.description(
      'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
    ),
  ),
  script_path: v.pipe(
    v.string(),
    v.description('Path to the script or flow to execute when a message is received'),
  ),
  is_flow: v.pipe(
    v.boolean(),
    v.description('True if script_path points to a flow, false if it points to a script'),
  ),
  mode: v.optional(TriggerModeSchema),
  error_handler_path: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
      ),
    ),
  ),
  error_handler_args: v.optional(
    v.pipe(ScriptArgsSchema, v.description('Arguments to pass to the error handler')),
  ),
  retry: v.optional(
    v.pipe(RetrySchema, v.description('Retry configuration for failed executions')),
  ),
  permissioned_as: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
      ),
    ),
  ),
  preserve_permissioned_as: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
      ),
    ),
  ),
  labels: v.optional(v.array(v.string())),
})

export type NewSqsTrigger = v.InferOutput<typeof NewSqsTriggerSchema>

export const EditSqsTriggerSchema = v.pipe(
  v.looseObject({
    queue_url: v.pipe(
      v.string(),
      v.description('The full URL of the AWS SQS queue to poll for messages'),
    ),
    aws_auth_resource_type: v.pipe(
      AwsAuthResourceTypeSchema,
      v.description(
        "Authentication type - 'credentials' for access key/secret, 'oidc' for OpenID Connect",
      ),
    ),
    aws_resource_path: v.pipe(
      v.string(),
      v.description('Path to the AWS resource containing credentials or OIDC configuration'),
    ),
    message_attributes: v.optional(
      v.pipe(
        v.nullable(v.array(v.string())),
        v.description('Array of SQS message attribute names to include with each message'),
      ),
    ),
    path: v.pipe(
      v.string(),
      v.description(
        'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
      ),
    ),
    script_path: v.pipe(
      v.string(),
      v.description('Path to the script or flow to execute when a message is received'),
    ),
    is_flow: v.pipe(
      v.boolean(),
      v.description('True if script_path points to a flow, false if it points to a script'),
    ),
    mode: v.optional(TriggerModeSchema),
    error_handler_path: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
        ),
      ),
    ),
    error_handler_args: v.optional(
      v.pipe(ScriptArgsSchema, v.description('Arguments to pass to the error handler')),
    ),
    retry: v.optional(
      v.pipe(RetrySchema, v.description('Retry configuration for failed executions')),
    ),
    permissioned_as: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
        ),
      ),
    ),
    preserve_permissioned_as: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
        ),
      ),
    ),
    labels: v.optional(v.array(v.string())),
  }),
  v.check((input) => ['enabled'].every((key) => key in input)),
)

export type EditSqsTrigger = v.InferOutput<typeof EditSqsTriggerSchema>

export const SlotSchema = v.partial(v.object({ name: v.string() }))

export type Slot = v.InferOutput<typeof SlotSchema>

export const SlotListSchema = v.partial(v.object({ slot_name: v.string(), active: v.boolean() }))

export type SlotList = v.InferOutput<typeof SlotListSchema>

export const TableToTrackSchema = v.array(
  v.object({
    table_name: v.string(),
    columns_name: v.optional(v.array(v.string())),
    where_clause: v.optional(v.string()),
  }),
)

export type TableToTrack = v.InferOutput<typeof TableToTrackSchema>

export const RelationsSchema = v.object({
  schema_name: v.string(),
  table_to_track: TableToTrackSchema,
})

export type Relations = v.InferOutput<typeof RelationsSchema>

export const PublicationDataSchema = v.object({
  table_to_track: v.optional(v.array(RelationsSchema)),
  transaction_to_track: v.array(v.string()),
})

export type PublicationData = v.InferOutput<typeof PublicationDataSchema>

export const LanguageSchema = v.literal('Typescript')

export type Language = v.InferOutput<typeof LanguageSchema>

export const TemplateScriptSchema = v.object({
  postgres_resource_path: v.string(),
  relations: v.array(RelationsSchema),
  language: LanguageSchema,
})

export type TemplateScript = v.InferOutput<typeof TemplateScriptSchema>

export const PostgresTriggerSchema = TriggerExtraPropertySchema

export type PostgresTrigger = v.InferOutput<typeof PostgresTriggerSchema>

export const NewPostgresTriggerSchema = v.pipe(
  v.looseObject({
    replication_slot_name: v.optional(
      v.pipe(v.string(), v.description('Name of the PostgreSQL logical replication slot to use')),
    ),
    publication_name: v.optional(
      v.pipe(
        v.string(),
        v.description('Name of the PostgreSQL publication to subscribe to for change data capture'),
      ),
    ),
    path: v.pipe(
      v.string(),
      v.description(
        'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
      ),
    ),
    script_path: v.pipe(
      v.string(),
      v.description('Path to the script or flow to execute when database changes are detected'),
    ),
    is_flow: v.pipe(
      v.boolean(),
      v.description('True if script_path points to a flow, false if it points to a script'),
    ),
    mode: v.optional(TriggerModeSchema),
    postgres_resource_path: v.pipe(
      v.string(),
      v.description('Path to the PostgreSQL resource containing connection configuration'),
    ),
    publication: v.optional(
      v.pipe(
        PublicationDataSchema,
        v.description('Configuration for creating/managing the publication (tables, operations)'),
      ),
    ),
    error_handler_path: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
        ),
      ),
    ),
    error_handler_args: v.optional(
      v.pipe(ScriptArgsSchema, v.description('Arguments to pass to the error handler')),
    ),
    retry: v.optional(
      v.pipe(RetrySchema, v.description('Retry configuration for failed executions')),
    ),
    permissioned_as: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
        ),
      ),
    ),
    preserve_permissioned_as: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
        ),
      ),
    ),
    labels: v.optional(v.array(v.string())),
  }),
  v.check((input) => ['enabled'].every((key) => key in input)),
)

export type NewPostgresTrigger = v.InferOutput<typeof NewPostgresTriggerSchema>

export const EditPostgresTriggerSchema = v.pipe(
  v.looseObject({
    replication_slot_name: v.pipe(
      v.string(),
      v.description('Name of the PostgreSQL logical replication slot to use'),
    ),
    publication_name: v.pipe(
      v.string(),
      v.description('Name of the PostgreSQL publication to subscribe to for change data capture'),
    ),
    path: v.pipe(
      v.string(),
      v.description(
        'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
      ),
    ),
    script_path: v.pipe(
      v.string(),
      v.description('Path to the script or flow to execute when database changes are detected'),
    ),
    is_flow: v.pipe(
      v.boolean(),
      v.description('True if script_path points to a flow, false if it points to a script'),
    ),
    mode: v.optional(TriggerModeSchema),
    postgres_resource_path: v.pipe(
      v.string(),
      v.description('Path to the PostgreSQL resource containing connection configuration'),
    ),
    publication: v.optional(
      v.pipe(
        PublicationDataSchema,
        v.description('Configuration for creating/managing the publication (tables, operations)'),
      ),
    ),
    error_handler_path: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
        ),
      ),
    ),
    error_handler_args: v.optional(
      v.pipe(ScriptArgsSchema, v.description('Arguments to pass to the error handler')),
    ),
    retry: v.optional(
      v.pipe(RetrySchema, v.description('Retry configuration for failed executions')),
    ),
    permissioned_as: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
        ),
      ),
    ),
    preserve_permissioned_as: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
        ),
      ),
    ),
    labels: v.optional(v.array(v.string())),
  }),
  v.check((input) => ['enabled'].every((key) => key in input)),
)

export type EditPostgresTrigger = v.InferOutput<typeof EditPostgresTriggerSchema>

export const KafkaTriggerSchema = TriggerExtraPropertySchema

export type KafkaTrigger = v.InferOutput<typeof KafkaTriggerSchema>

export const NewKafkaTriggerSchema = v.object({
  path: v.pipe(
    v.string(),
    v.description(
      'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
    ),
  ),
  script_path: v.pipe(
    v.string(),
    v.description('Path to the script or flow to execute when a message is received'),
  ),
  is_flow: v.pipe(
    v.boolean(),
    v.description('True if script_path points to a flow, false if it points to a script'),
  ),
  kafka_resource_path: v.pipe(
    v.string(),
    v.description('Path to the Kafka resource containing connection configuration'),
  ),
  group_id: v.pipe(v.string(), v.description('Kafka consumer group ID for this trigger')),
  topics: v.pipe(v.array(v.string()), v.description('Array of Kafka topic names to subscribe to')),
  filters: v.pipe(
    v.array(TriggerFilterSchema),
    v.description(
      'Filters to match incoming messages (only matching messages trigger the script). Each entry is either a leaf `{key, value}` (top-level field) or `{path, value}` (dotted path into nested objects), or a group `{any_of: [...]}` / `{all_of: [...]}` / `{none_of: [...]}` nesting more entries. Entries at the top level are combined with `filter_logic`.',
    ),
  ),
  filter_logic: v.pipe(
    v.optional(v.picklist(['and', 'or']), 'and'),
    v.description(
      "Logic to apply when evaluating the top-level filters. 'and' requires all of them to match, 'or' requires any of them to match. Nested `any_of`/`all_of`/`none_of` groups carry their own logic.",
    ),
  ),
  run_on_filter_error: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Whether a message the filters cannot read (not UTF-8, or not JSON) still runs the target, as if the trigger had no filters. A preprocessor then finds the reason in `event.filter_error`. When false, such a message is skipped.',
    ),
  ),
  auto_offset_reset: v.pipe(
    v.optional(v.picklist(['latest', 'earliest']), 'latest'),
    v.description('Initial offset behavior when consumer group has no committed offset.'),
  ),
  auto_commit: v.pipe(
    v.optional(v.boolean(), true),
    v.description(
      'When true (default), offsets are committed automatically after receiving each message. When false, you must manually commit offsets using the commit_offsets endpoint.',
    ),
  ),
  mode: v.optional(TriggerModeSchema),
  error_handler_path: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
      ),
    ),
  ),
  error_handler_args: v.optional(
    v.pipe(ScriptArgsSchema, v.description('Arguments to pass to the error handler')),
  ),
  retry: v.optional(
    v.pipe(RetrySchema, v.description('Retry configuration for failed executions')),
  ),
  permissioned_as: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
      ),
    ),
  ),
  preserve_permissioned_as: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
      ),
    ),
  ),
  labels: v.optional(v.array(v.string())),
})

export type NewKafkaTrigger = v.InferOutput<typeof NewKafkaTriggerSchema>

export const EditKafkaTriggerSchema = v.object({
  kafka_resource_path: v.pipe(
    v.string(),
    v.description('Path to the Kafka resource containing connection configuration'),
  ),
  group_id: v.pipe(v.string(), v.description('Kafka consumer group ID for this trigger')),
  topics: v.pipe(v.array(v.string()), v.description('Array of Kafka topic names to subscribe to')),
  filters: v.pipe(
    v.array(TriggerFilterSchema),
    v.description(
      'Filters to match incoming messages (only matching messages trigger the script). Each entry is either a leaf `{key, value}` (top-level field) or `{path, value}` (dotted path into nested objects), or a group `{any_of: [...]}` / `{all_of: [...]}` / `{none_of: [...]}` nesting more entries. Entries at the top level are combined with `filter_logic`.',
    ),
  ),
  filter_logic: v.pipe(
    v.optional(v.picklist(['and', 'or']), 'and'),
    v.description(
      "Logic to apply when evaluating the top-level filters. 'and' requires all of them to match, 'or' requires any of them to match. Nested `any_of`/`all_of`/`none_of` groups carry their own logic.",
    ),
  ),
  run_on_filter_error: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Whether a message the filters cannot read (not UTF-8, or not JSON) still runs the target, as if the trigger had no filters. A preprocessor then finds the reason in `event.filter_error`. When false, such a message is skipped.',
    ),
  ),
  auto_offset_reset: v.pipe(
    v.optional(v.picklist(['latest', 'earliest']), 'latest'),
    v.description('Initial offset behavior when consumer group has no committed offset.'),
  ),
  auto_commit: v.pipe(
    v.optional(v.boolean(), true),
    v.description(
      'When true (default), offsets are committed automatically after receiving each message. When false, you must manually commit offsets using the commit_offsets endpoint.',
    ),
  ),
  path: v.pipe(
    v.string(),
    v.description(
      'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
    ),
  ),
  script_path: v.pipe(
    v.string(),
    v.description('Path to the script or flow to execute when a message is received'),
  ),
  is_flow: v.pipe(
    v.boolean(),
    v.description('True if script_path points to a flow, false if it points to a script'),
  ),
  error_handler_path: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
      ),
    ),
  ),
  error_handler_args: v.optional(
    v.pipe(ScriptArgsSchema, v.description('Arguments to pass to the error handler')),
  ),
  retry: v.optional(
    v.pipe(RetrySchema, v.description('Retry configuration for failed executions')),
  ),
  permissioned_as: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
      ),
    ),
  ),
  preserve_permissioned_as: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
      ),
    ),
  ),
  labels: v.optional(v.array(v.string())),
})

export type EditKafkaTrigger = v.InferOutput<typeof EditKafkaTriggerSchema>

export const NatsTriggerSchema = TriggerExtraPropertySchema

export type NatsTrigger = v.InferOutput<typeof NatsTriggerSchema>

export const NewNatsTriggerSchema = v.object({
  path: v.pipe(
    v.string(),
    v.description(
      'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
    ),
  ),
  script_path: v.pipe(
    v.string(),
    v.description('Path to the script or flow to execute when a message is received'),
  ),
  is_flow: v.pipe(
    v.boolean(),
    v.description('True if script_path points to a flow, false if it points to a script'),
  ),
  nats_resource_path: v.pipe(
    v.string(),
    v.description('Path to the NATS resource containing connection configuration'),
  ),
  use_jetstream: v.pipe(
    v.boolean(),
    v.description('If true, uses NATS JetStream for durable message delivery'),
  ),
  stream_name: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('JetStream stream name (required when use_jetstream is true)'),
    ),
  ),
  consumer_name: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('JetStream consumer name (required when use_jetstream is true)'),
    ),
  ),
  subjects: v.pipe(v.array(v.string()), v.description('Array of NATS subjects to subscribe to')),
  mode: v.optional(TriggerModeSchema),
  error_handler_path: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
      ),
    ),
  ),
  error_handler_args: v.optional(
    v.pipe(ScriptArgsSchema, v.description('Arguments to pass to the error handler')),
  ),
  retry: v.optional(
    v.pipe(RetrySchema, v.description('Retry configuration for failed executions')),
  ),
  permissioned_as: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
      ),
    ),
  ),
  preserve_permissioned_as: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
      ),
    ),
  ),
  labels: v.optional(v.array(v.string())),
})

export type NewNatsTrigger = v.InferOutput<typeof NewNatsTriggerSchema>

export const EditNatsTriggerSchema = v.object({
  nats_resource_path: v.pipe(
    v.string(),
    v.description('Path to the NATS resource containing connection configuration'),
  ),
  use_jetstream: v.pipe(
    v.boolean(),
    v.description('If true, uses NATS JetStream for durable message delivery'),
  ),
  stream_name: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('JetStream stream name (required when use_jetstream is true)'),
    ),
  ),
  consumer_name: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('JetStream consumer name (required when use_jetstream is true)'),
    ),
  ),
  subjects: v.pipe(v.array(v.string()), v.description('Array of NATS subjects to subscribe to')),
  path: v.pipe(
    v.string(),
    v.description(
      'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
    ),
  ),
  script_path: v.pipe(
    v.string(),
    v.description('Path to the script or flow to execute when a message is received'),
  ),
  is_flow: v.pipe(
    v.boolean(),
    v.description('True if script_path points to a flow, false if it points to a script'),
  ),
  error_handler_path: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
      ),
    ),
  ),
  error_handler_args: v.optional(
    v.pipe(ScriptArgsSchema, v.description('Arguments to pass to the error handler')),
  ),
  retry: v.optional(
    v.pipe(RetrySchema, v.description('Retry configuration for failed executions')),
  ),
  permissioned_as: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
      ),
    ),
  ),
  preserve_permissioned_as: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
      ),
    ),
  ),
  labels: v.optional(v.array(v.string())),
})

export type EditNatsTrigger = v.InferOutput<typeof EditNatsTriggerSchema>

export const EmailTriggerSchema = TriggerExtraPropertySchema

export type EmailTrigger = v.InferOutput<typeof EmailTriggerSchema>

export const NewEmailTriggerSchema = v.object({
  path: v.string(),
  script_path: v.string(),
  local_part: v.string(),
  workspaced_local_part: v.optional(v.boolean()),
  is_flow: v.boolean(),
  error_handler_path: v.optional(v.string()),
  error_handler_args: v.optional(ScriptArgsSchema),
  retry: v.optional(RetrySchema),
  mode: v.optional(TriggerModeSchema),
  permissioned_as: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
      ),
    ),
  ),
  preserve_permissioned_as: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
      ),
    ),
  ),
  labels: v.optional(v.array(v.string())),
})

export type NewEmailTrigger = v.InferOutput<typeof NewEmailTriggerSchema>

export const EditEmailTriggerSchema = v.object({
  path: v.string(),
  script_path: v.string(),
  local_part: v.optional(v.string()),
  workspaced_local_part: v.optional(v.boolean()),
  is_flow: v.boolean(),
  error_handler_path: v.optional(v.string()),
  error_handler_args: v.optional(ScriptArgsSchema),
  retry: v.optional(RetrySchema),
  permissioned_as: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
      ),
    ),
  ),
  preserve_permissioned_as: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
      ),
    ),
  ),
  labels: v.optional(v.array(v.string())),
})

export type EditEmailTrigger = v.InferOutput<typeof EditEmailTriggerSchema>

export const AccessReasonSchema = v.object({
  type: v.picklist(['own', 'group_path', 'user', 'group', 'folder']),
  group: v.optional(v.string()),
  folder: v.optional(v.string()),
  write: v.optional(v.boolean()),
})

export type AccessReason = v.InferOutput<typeof AccessReasonSchema>

export const PrincipalAccessSchema = v.object({
  principal: v.string(),
  is_admin: v.boolean(),
  groups: v.array(v.string()),
  folders: v.array(
    v.object({
      name: v.string(),
      write: v.boolean(),
      owner: v.boolean(),
      via: v.pipe(
        v.array(v.string()),
        v.description(
          'the `u/<user>` or `g/<group>` grants on the folder that reach the principal',
        ),
      ),
    }),
  ),
  items: v.array(
    v.object({
      kind: v.string(),
      path: v.string(),
      write: v.boolean(),
      reasons: v.array(AccessReasonSchema),
    }),
  ),
})

export type PrincipalAccess = v.InferOutput<typeof PrincipalAccessSchema>

export const GroupSchema = v.object({
  name: v.string(),
  summary: v.optional(v.string()),
  members: v.optional(v.array(v.string())),
  extra_perms: v.optional(v.record(v.string(), v.boolean())),
})

export type Group = v.InferOutput<typeof GroupSchema>

export const InstanceGroupSchema = v.object({
  name: v.string(),
  summary: v.optional(v.string()),
  emails: v.optional(v.array(v.string())),
  instance_role: v.optional(v.nullable(v.picklist(['superadmin', 'devops']))),
  external_id: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'IdP group this group is linked to; its membership then follows the SSO groups claim',
      ),
    ),
  ),
  scim_managed: v.optional(
    v.pipe(v.boolean(), v.description('Provisioned by SCIM, which then owns external_id')),
  ),
})

export type InstanceGroup = v.InferOutput<typeof InstanceGroupSchema>

export const WorkspaceInfoSchema = v.pipe(
  v.looseObject({
    workspace_id: v.optional(v.string()),
    workspace_name: v.optional(v.string()),
    role: v.optional(v.string()),
  }),
  v.check((input) => ['name'].every((key) => key in input)),
)

export type WorkspaceInfo = v.InferOutput<typeof WorkspaceInfoSchema>

export const InstanceGroupWithWorkspacesSchema = v.object({
  name: v.string(),
  summary: v.optional(v.string()),
  emails: v.optional(v.array(v.string())),
  instance_role: v.optional(v.nullable(v.picklist(['superadmin', 'devops']))),
  external_id: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'IdP group this group is linked to; its membership then follows the SSO groups claim',
      ),
    ),
  ),
  scim_managed: v.optional(
    v.pipe(v.boolean(), v.description('Provisioned by SCIM, which then owns external_id')),
  ),
  workspaces: v.optional(v.array(WorkspaceInfoSchema)),
})

export type InstanceGroupWithWorkspaces = v.InferOutput<typeof InstanceGroupWithWorkspacesSchema>

export const FolderDefaultPermissionedAsSchema = v.pipe(
  v.array(
    v.object({
      path_glob: v.pipe(
        v.string(),
        v.description(
          'Glob pattern evaluated against the item path *relative* to the folder root (e.g. "jobs/**" matches every item whose full path is `f/<folder>/jobs/...`). Supports `*`, `**`, `?`, `[abc]`, `{a,b}`.\n',
        ),
      ),
      permissioned_as: v.pipe(
        v.string(),
        v.description(
          'Target identity the matched item should be permissioned as. Must be `u/<username>`, `g/<groupname>`, or an email that exists in this workspace.\n',
        ),
      ),
    }),
  ),
  v.description(
    'Ordered list of rules applied at create-time when admins or `wm_deployers` members deploy items in this folder. The first rule whose `path_glob` matches the item path (relative to the folder root) wins, and its `permissioned_as` is used as the default.\n',
  ),
)

export type FolderDefaultPermissionedAs = v.InferOutput<typeof FolderDefaultPermissionedAsSchema>

export const FolderSchema = v.object({
  name: v.string(),
  display_name: v.optional(v.string()),
  owners: v.array(v.string()),
  extra_perms: v.record(v.string(), v.boolean()),
  summary: v.optional(v.string()),
  created_by: v.optional(v.string()),
  edited_at: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  default_permissioned_as: v.optional(FolderDefaultPermissionedAsSchema),
  labels: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'Labels set on the folder. Items inside the folder inherit them, exposed as `inherited_labels` on scripts and flows and stamped into job labels at run time.\n',
      ),
    ),
  ),
})

export type Folder = v.InferOutput<typeof FolderSchema>

export const RunnableStatsSchema = v.pipe(
  v.object({
    workspace_id: v.string(),
    runnable_path: v.pipe(
      v.string(),
      v.description(
        'path of the script or flow step; `<adhoc>` gathers previews and other runs without a stable path',
      ),
    ),
    worker_group: v.string(),
    job_count: v.pipe(v.number(), v.integer()),
    total_duration_ms: v.pipe(v.number(), v.integer()),
    max_memory_peak: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('highest peak memory of a job, in kB'),
    ),
    sum_memory_peak: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('sum of the peak memory of the jobs that have one, in kB'),
    ),
    memory_sample_count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('number of jobs that have a peak memory reading'),
    ),
    total_cpu_ms: v.pipe(v.number(), v.integer()),
  }),
  v.description(
    "Resource usage of the jobs of one runnable on one worker group. Memory and CPU are only known for jobs run as a subprocess; memory is the peak of the job's main process.\n",
  ),
)

export type RunnableStats = v.InferOutput<typeof RunnableStatsSchema>

export const WorkerJobCountsSchema = v.object({
  executed: v.pipe(v.number(), v.integer()),
  failed: v.pipe(v.number(), v.integer()),
})

export type WorkerJobCounts = v.InferOutput<typeof WorkerJobCountsSchema>

export const WorkerPingSchema = v.pipe(
  v.looseObject({
    worker: v.string(),
    worker_instance: v.string(),
    last_ping: v.optional(v.number()),
    started_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    ip: v.string(),
    jobs_executed: v.pipe(v.number(), v.integer()),
    custom_tags: v.optional(v.array(v.string())),
    worker_group: v.string(),
    wm_version: v.string(),
    last_job_id: v.optional(v.string()),
    last_job_workspace_id: v.optional(v.string()),
    occupancy_rate: v.optional(v.number()),
    occupancy_rate_15s: v.optional(v.number()),
    occupancy_rate_5m: v.optional(v.number()),
    occupancy_rate_30m: v.optional(v.number()),
    memory: v.optional(v.number()),
    vcpus: v.optional(v.number()),
    memory_usage: v.optional(v.number()),
    wm_memory_usage: v.optional(v.number()),
    job_isolation: v.optional(v.string()),
    native_mode: v.optional(v.boolean()),
    draining: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'the worker received its shutdown signal and exits once its current job is done',
        ),
      ),
    ),
    job_stats: v.optional(
      v.pipe(
        v.object({
          total: WorkerJobCountsSchema,
          last_24h: WorkerJobCountsSchema,
          last_100: WorkerJobCountsSchema,
        }),
        v.description(
          "script and flow-step jobs this worker ran and how many of them failed, over its whole life, the last 24 hours and its last 100 jobs. A flow's own outcome is not counted, since its failure is that of a step already counted on the worker that ran it. Canceled jobs count as executed, not failed.",
        ),
      ),
    ),
  }),
  v.check((input) => ['ping_at'].every((key) => key in input)),
)

export type WorkerPing = v.InferOutput<typeof WorkerPingSchema>

export const OperatorSettingsSchema = v.nullable(
  v.object({
    runs: v.pipe(v.boolean(), v.description('Whether operators can view runs')),
    schedules: v.pipe(v.boolean(), v.description('Whether operators can view schedules')),
    resources: v.pipe(v.boolean(), v.description('Whether operators can view resources')),
    variables: v.pipe(v.boolean(), v.description('Whether operators can view variables')),
    assets: v.pipe(v.boolean(), v.description('Whether operators can view assets')),
    audit_logs: v.pipe(v.boolean(), v.description('Whether operators can view audit logs')),
    triggers: v.pipe(v.boolean(), v.description('Whether operators can view triggers')),
    groups: v.pipe(v.boolean(), v.description('Whether operators can view groups page')),
    folders: v.pipe(v.boolean(), v.description('Whether operators can view folders page')),
    workers: v.pipe(v.boolean(), v.description('Whether operators can view workers page')),
    builder_flows: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether operators can compose flows out of existing runnables (consumes a full seat). Omitting the field leaves the stored value unchanged.',
        ),
      ),
    ),
    builder_apps: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether operators can compose full-code apps out of existing runnables (consumes a full seat). Omitting the field leaves the stored value unchanged.',
        ),
      ),
    ),
    manage_schedules: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether operators can create, edit and delete schedules. Granted unless withdrawn; omitting the field leaves the stored value unchanged.',
        ),
      ),
    ),
    manage_triggers: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether operators can create, edit and delete triggers. Granted unless withdrawn; omitting the field leaves the stored value unchanged.',
        ),
      ),
    ),
  }),
)

export type OperatorSettings = v.InferOutput<typeof OperatorSettingsSchema>

export const AuthorLevelSchema = v.pipe(
  v.picklist(['none', 'compose', 'full']),
  v.description(
    "How much of a kind of runnable a role may author. `compose` assembles already-deployed runnables with no code of one's own.",
  ),
)

export type AuthorLevel = v.InferOutput<typeof AuthorLevelSchema>

export const RoleVisibilitySchema = v.pipe(
  v.object({
    runs: v.boolean(),
    schedules: v.boolean(),
    resources: v.boolean(),
    variables: v.boolean(),
    assets: v.boolean(),
    triggers: v.boolean(),
    audit_logs: v.boolean(),
    groups: v.boolean(),
    folders: v.boolean(),
    workers: v.boolean(),
  }),
  v.description('Pages a role sees. Not enforced.'),
)

export type RoleVisibility = v.InferOutput<typeof RoleVisibilitySchema>

export const RoleCapabilitiesSchema = v.object({
  code: v.pipe(
    v.boolean(),
    v.description(
      "Author scripts and run code of one's own (previews, dependency jobs, dynamic selects, resolving jobs, data table migrations). Required by `full` flows or apps. Previews also need `run`.",
    ),
  ),
  flows: AuthorLevelSchema,
  apps: AuthorLevelSchema,
  manage_schedules: v.boolean(),
  manage_triggers: v.boolean(),
  run: v.pipe(
    v.boolean(),
    v.description(
      'Start runs of scripts, flows and AI agents (by path, hash or version, restarts, previews, MCP run tools). Without it a role is view-only. Schedules and triggers keep their own rights; resuming a suspended step is not a run.',
    ),
  ),
  fork: v.pipe(v.boolean(), v.description('Fork the workspace.')),
  visibility: RoleVisibilitySchema,
})

export type RoleCapabilities = v.InferOutput<typeof RoleCapabilitiesSchema>

export const UserWorkspaceListSchema = v.object({
  email: v.string(),
  workspaces: v.array(
    v.object({
      id: v.string(),
      name: v.string(),
      username: v.string(),
      color: v.string(),
      operator_settings: v.optional(OperatorSettingsSchema),
      parent_workspace_id: v.optional(v.nullable(v.string())),
      is_dev_workspace: v.boolean(),
      dev_workspace_label: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            "Environment label of the dev workspace, e.g. 'dev' or 'staging'; null defaults to 'dev'",
          ),
        ),
      ),
      created_by: v.optional(v.nullable(v.string())),
      disabled: v.boolean(),
      is_service_account: v.optional(
        v.pipe(v.boolean(), v.description('Whether this membership is a service account.')),
      ),
      role: v.pipe(v.string(), v.description("The member's workspace role.")),
      capabilities: RoleCapabilitiesSchema,
    }),
  ),
})

export type UserWorkspaceList = v.InferOutput<typeof UserWorkspaceListSchema>

export const WorkspaceWebhookEventTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description('the `type` of a workspace webhook message'),
)

export type WorkspaceWebhookEventType = v.InferOutput<typeof WorkspaceWebhookEventTypeSchema>

export const CreateWorkspaceSchema = v.object({
  id: v.string(),
  name: v.string(),
  username: v.optional(v.string()),
  color: v.optional(v.string()),
  error_handler_fallback_to_instance_alerts: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Report failed jobs to the instance critical alert channels when no workspace error handler is set. Not available on cloud or on fork workspaces.',
    ),
  ),
})

export type CreateWorkspace = v.InferOutput<typeof CreateWorkspaceSchema>

export const CreateWorkspaceForkSchema = v.pipe(
  v.looseObject({
    id: v.string(),
    name: v.string(),
    color: v.optional(v.string()),
    forked_datatables: v.optional(
      v.array(
        v.object({
          name: v.pipe(v.string(), v.description('Datatable name')),
          new_dbname: v.pipe(v.string(), v.description('New database name for the fork')),
          fork_behavior: v.optional(
            v.pipe(
              v.picklist(['schema_only', 'schema_and_data']),
              v.description(
                'What the fork request copies into `new_dbname`, which it creates — with the owners and grants of a data table under roles. This server refuses an entry without it; servers predating it expect `new_dbname` created and filled beforehand.',
              ),
            ),
          ),
        }),
      ),
    ),
    shared_ducklakes: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          "Lake names the fork SHARES with the parent (reads and writes the parent's lake directly). Every lake not listed gets the default isolated fork namespace with read-defer to the parent.",
        ),
      ),
    ),
    shared_storages: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          "Workspace storages the fork SHARES with the parent (`_default_` for the primary one): it reads and writes the parent's objects directly. Every storage not listed is isolated: the fork writes under its own prefix and reads through to the parent's objects.",
        ),
      ),
    ),
    is_dev_workspace: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Create the fork as a persistent dev workspace (id not required to carry the wm-fork- prefix; at most one per parent)',
        ),
      ),
    ),
    lock_prod_deploy: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'When creating a dev workspace, lock the parent (prod) against direct deployment',
        ),
      ),
    ),
    lock_prod_forking: v.optional(
      v.pipe(
        v.boolean(),
        v.description('When creating a dev workspace, prevent forking the parent (prod)'),
      ),
    ),
    copy_members: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "Copy the parent's members (users + group memberships) into the fork so the team can work in it",
        ),
      ),
    ),
    dev_workspace_label: v.optional(
      v.pipe(
        v.picklist(['dev', 'qa', 'test', 'uat', 'staging', 'demo', 'sandbox', 'preprod']),
        v.description(
          "Environment label for the dev workspace: its badge text and the branch it deploys to. Ignored for non-dev forks. Omitted defaults to 'dev'",
        ),
      ),
    ),
  }),
  v.check((input) => ['parent_workspace_id'].every((key) => key in input)),
)

export type CreateWorkspaceFork = v.InferOutput<typeof CreateWorkspaceForkSchema>

export const WorkspaceSchema = v.pipe(
  v.looseObject({
    id: v.string(),
    name: v.string(),
    owner: v.string(),
    domain: v.optional(v.string()),
    color: v.optional(v.string()),
    parent_workspace_id: v.optional(v.nullable(v.string())),
    deleted: v.optional(v.pipe(v.boolean(), v.description('Archived (soft-deleted) workspace'))),
    is_dev_workspace: v.optional(v.boolean()),
    dev_workspace_label: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          "Environment label of the dev workspace, e.g. 'dev' or 'staging'; null defaults to 'dev'",
        ),
      ),
    ),
  }),
  v.check((input) => ['created_at'].every((key) => key in input)),
)

export type Workspace = v.InferOutput<typeof WorkspaceSchema>

export const DependencyMapSchema = v.partial(
  v.object({
    workspace_id: v.nullable(v.string()),
    importer_path: v.nullable(v.string()),
    importer_kind: v.nullable(v.string()),
    imported_path: v.nullable(v.string()),
    importer_node_id: v.nullable(v.string()),
  }),
)

export type DependencyMap = v.InferOutput<typeof DependencyMapSchema>

export const DependencyDependentSchema = v.object({
  importer_path: v.string(),
  importer_kind: v.picklist(['script', 'flow', 'app']),
  importer_node_ids: v.optional(v.nullable(v.array(v.string()))),
})

export type DependencyDependent = v.InferOutput<typeof DependencyDependentSchema>

export const DependentsAmountSchema = v.object({
  imported_path: v.string(),
  count: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
})

export type DependentsAmount = v.InferOutput<typeof DependentsAmountSchema>

export const WorkspaceInviteSchema = v.object({
  workspace_id: v.string(),
  email: v.string(),
  is_admin: v.boolean(),
  operator: v.boolean(),
  role: v.pipe(v.string(), v.description('The workspace role the invite grants.')),
  parent_workspace_id: v.optional(v.nullable(v.string())),
})

export type WorkspaceInvite = v.InferOutput<typeof WorkspaceInviteSchema>

export const GlobalUserInfoSchema = v.object({
  email: v.string(),
  login_type: v.picklist(['password', 'github', 'service_account', 'pending_oauth']),
  super_admin: v.boolean(),
  devops: v.optional(v.boolean()),
  verified: v.boolean(),
  name: v.optional(v.string()),
  company: v.optional(v.string()),
  username: v.optional(v.string()),
  operator_only: v.optional(v.boolean()),
  is_workspace_admin: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Populated only for service accounts. True if the service account has workspace admin in its (single) workspace.',
      ),
    ),
  ),
  first_time_user: v.boolean(),
  role_source: v.picklist(['manual', 'instance_group', 'service_account']),
  disabled: v.boolean(),
  workspace_id: v.optional(v.string()),
})

export type GlobalUserInfo = v.InferOutput<typeof GlobalUserInfoSchema>

export const ExtraPermsSchema = v.record(v.string(), v.boolean())

export type ExtraPerms = v.InferOutput<typeof ExtraPermsSchema>

export const FlowMetadataSchema = v.object({
  workspace_id: v.optional(v.string()),
  path: v.string(),
  edited_by: v.string(),
  edited_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  archived: v.boolean(),
  extra_perms: ExtraPermsSchema,
  starred: v.optional(v.boolean()),
  draft_only: v.optional(v.boolean()),
  tag: v.optional(v.string()),
  ws_error_handler_muted: v.optional(v.boolean()),
  priority: v.optional(v.pipe(v.number(), v.integer())),
  dedicated_worker: v.optional(v.boolean()),
  timeout: v.optional(v.number()),
  visible_to_runner_only: v.optional(v.boolean()),
  on_behalf_of_email: v.optional(v.string()),
  on_behalf_of: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Authorization identity the runnable runs as: u/{username}, g/{group}, or a bare email when the username is itself email-shaped. The only stored half of the identity; on_behalf_of_email is derived from it.',
      ),
    ),
  ),
  labels: v.optional(v.array(v.string()), []),
  job_token_scopes: v.optional(
    v.pipe(
      v.nullable(v.array(v.string())),
      v.description(
        'Scopes the token of every job of this runnable is restricted to (domain:action[:resource], e.g. oidc:write). Jobs it starts, flow steps and AI agent tools inherit the restriction. Unset, the job token carries the full permissions of the identity the job runs as; an empty list leaves it no API access beyond its own job.',
      ),
    ),
  ),
  inherited_labels: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'Labels inherited from the parent folder, computed at read time. Read-only — edit them on the folder.\n',
      ),
    ),
  ),
})

export type FlowMetadata = v.InferOutput<typeof FlowMetadataSchema>

export const FlowSchema = v.intersect([
  OpenFlowSchema,
  FlowMetadataSchema,
  v.partial(v.object({ lock_error_logs: v.string(), version_id: v.number() })),
])

export type Flow = v.InferOutput<typeof FlowSchema>

export const OpenFlowWPathSchema = v.intersect([
  OpenFlowSchema,
  v.object({
    path: v.string(),
    tag: v.optional(v.string()),
    ws_error_handler_muted: v.optional(v.boolean()),
    priority: v.optional(v.pipe(v.number(), v.integer())),
    dedicated_worker: v.optional(v.boolean()),
    timeout: v.optional(v.number()),
    visible_to_runner_only: v.optional(v.boolean()),
    on_behalf_of_email: v.optional(v.string()),
    on_behalf_of: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Authorization identity to run as: u/{username}, g/{group}, or a bare email when the username is itself email-shaped. Supply this or on_behalf_of_email; when only the address is given it is resolved to the account it names, and an address naming nobody is rejected. A pair that disagrees is rejected.',
        ),
      ),
    ),
    preserve_on_behalf_of: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original on_behalf_of_email / on_behalf_of pair instead of overwriting it with the caller's own identity.",
        ),
      ),
    ),
    labels: v.optional(v.array(v.string())),
    job_token_scopes: v.optional(
      v.pipe(
        v.nullable(v.array(v.string())),
        v.description(
          'Scopes the token of every job of this runnable is restricted to (domain:action[:resource], e.g. oidc:write). Jobs it starts, flow steps and AI agent tools inherit the restriction. Unset, the job token carries the full permissions of the identity the job runs as; an empty list leaves it no API access beyond its own job. Omitting the field keeps the deployed value; null clears it.',
        ),
      ),
    ),
  }),
])

export type OpenFlowWPath = v.InferOutput<typeof OpenFlowWPathSchema>

export const EditFlowSchema = v.intersect([
  OpenFlowSchema,
  v.partial(
    v.object({
      path: v.string(),
      tag: v.string(),
      ws_error_handler_muted: v.boolean(),
      priority: v.pipe(v.number(), v.integer()),
      dedicated_worker: v.boolean(),
      timeout: v.number(),
      visible_to_runner_only: v.boolean(),
      on_behalf_of_email: v.string(),
      on_behalf_of: v.pipe(
        v.string(),
        v.description(
          'Authorization identity to run as: u/{username}, g/{group}, or a bare email when the username is itself email-shaped. Supply this or on_behalf_of_email; when only the address is given it is resolved to the account it names, and an address naming nobody is rejected. A pair that disagrees is rejected.',
        ),
      ),
      preserve_on_behalf_of: v.pipe(
        v.boolean(),
        v.description(
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original on_behalf_of_email / on_behalf_of pair instead of overwriting it with the caller's own identity.",
        ),
      ),
      labels: v.array(v.string()),
      job_token_scopes: v.pipe(
        v.nullable(v.array(v.string())),
        v.description(
          'Scopes the token of every job of this runnable is restricted to (domain:action[:resource], e.g. oidc:write). Jobs it starts, flow steps and AI agent tools inherit the restriction. Unset, the job token carries the full permissions of the identity the job runs as; an empty list leaves it no API access beyond its own job. Omitting the field keeps the deployed value; null clears it.',
        ),
      ),
    }),
  ),
])

export type EditFlow = v.InferOutput<typeof EditFlowSchema>

type RestartedFromType = {
  flow_job_id?: string | undefined
  step_id?: string | undefined
  branch_or_iteration_n?: number | undefined
  flow_version?: number | undefined
  branch_chosen?:
    | { type?: 'default' | 'branch' | undefined; branch?: number | undefined }
    | undefined
  nested?: RestartedFromType | undefined
  failed_only?: boolean | undefined
  from_failed_step?: boolean | undefined
}

export const RestartedFromSchema: v.GenericSchema<RestartedFromType> = v.partial(
  v.object({
    flow_job_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    step_id: v.string(),
    branch_or_iteration_n: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        '0-based iteration index for ForLoop / branch index for BranchAll. Iterations 0..n-1 are preserved; iteration n is restarted.',
      ),
    ),
    flow_version: v.pipe(v.number(), v.integer()),
    branch_chosen: v.pipe(
      v.partial(
        v.object({
          type: v.picklist(['default', 'branch']),
          branch: v.pipe(v.number(), v.integer()),
        }),
      ),
      v.description(
        'For BranchOne nested restart — the branch that was originally chosen, used to lock branch evaluation.',
      ),
    ),
    nested: v.pipe(
      v.lazy(() => RestartedFromSchema),
      v.description(
        'When set, the worker spawns the child for `step_id` as a `RestartedFlow` against `nested.flow_job_id` instead of fresh-launching it.',
      ),
    ),
    failed_only: v.pipe(
      v.boolean(),
      v.description(
        'For a parallel for-loop or branch-all at `step_id`, keep the iterations (branches) that succeeded and rerun only the others.',
      ),
    ),
    from_failed_step: v.pipe(
      v.boolean(),
      v.description(
        'With `failed_only`, resume each failed iteration (branch) at the step where it failed rather than rerunning it from its first step.',
      ),
    ),
  }),
)

export type RestartedFrom = v.InferOutput<typeof RestartedFromSchema>

export const FlowPreviewSchema = v.pipe(
  v.looseObject({
    value: FlowValueSchema,
    path: v.optional(v.string()),
    args: ScriptArgsSchema,
    tag: v.optional(v.string()),
    restarted_from: v.optional(RestartedFromSchema),
    temp_script_refs: v.optional(
      v.pipe(
        v.nullable(v.record(v.string(), v.string())),
        v.description(
          'Map of relative-import script path -> temp storage hash, propagated to each flow step so inline-script relative imports resolve from not-yet-deployed local content instead of the deployed script',
        ),
      ),
    ),
    on_behalf_of: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'Run the preview as this identity (an email, `u/<username>` or `g/<group>`) instead of the caller. Naming anyone other than yourself requires being an admin or a member of wm_deployers.',
        ),
      ),
    ),
  }),
  v.check((input) => ['content'].every((key) => key in input)),
)

export type FlowPreview = v.InferOutput<typeof FlowPreviewSchema>

export const PolicySchema = v.partial(
  v.object({
    triggerables: v.record(v.string(), v.object({})),
    triggerables_v2: v.record(v.string(), v.object({})),
    s3_inputs: v.array(v.object({})),
    allowed_s3_keys: v.array(v.partial(v.object({ s3_path: v.string(), resource: v.string() }))),
    execution_mode: v.pipe(
      v.picklist(['viewer', 'publisher', 'guest', 'anonymous']),
      v.description(
        "Who may open the app, and who its runnables execute as. Optional, and what omitting it means depends on the operation: creating an app defaults it to `publisher` (runs on behalf of the app's publisher and requires an authenticated viewer), while updating one keeps the mode the app is already deployed under. Neither `anonymous`, which makes the app publicly executable, nor `guest`, which opens it to anyone the identity provider authenticates, is ever assumed. Widening an app to `guest` is gated by the `RestrictGuestAppDeployment` protection rule",
      ),
    ),
    on_behalf_of: v.pipe(
      v.string(),
      v.description(
        "The user or group the app runs as in anonymous or publisher mode (e.g. 'u/admin' or 'g/mygroup'). The authority for the app's identity.",
      ),
    ),
    on_behalf_of_email: v.pipe(
      v.string(),
      v.description(
        'Address of `on_behalf_of`, written through from it on every save and returned as stored. Optional; when absent it is derived from `on_behalf_of`. Sending it is optional too; it must name the same account as `on_behalf_of`, and a pair that disagrees is rejected.',
      ),
    ),
    sandbox: v.pipe(
      v.boolean(),
      v.description(
        "Publisher opt-in to app sandbox isolation (alpha). When true the app is isolated from each viewer's Windmill session. When false/absent the app runs same-origin with the session of viewers who are members of the app's workspace; anonymous viewers and everyone else always get the isolated render.\n",
      ),
    ),
    frontend_sdk_scopes: v.pipe(
      v.array(v.string()),
      v.description(
        "Raw apps: author-declared scopes for the frontend SDK token. Takes effect only when `sandbox` is also true — an unsandboxed bundle runs with the viewer's own session, so no token is advertised or minted for it and this list stays inert. On a sandboxed app a non-empty list lets viewers mint (after consenting) a short-lived token carrying their own identity restricted to these scopes, handed to the app bundle so `windmill-client` calls run as the viewer. Must be a subset of the server's curated allowlist (jobs:run, jobs:read, users:read, resources:read, variables:read, flow_conversations:read, flow_conversations:write). Every such token can call whoami without consent, whether `users:read` is declared or not.\n",
      ),
    ),
  }),
)

export type Policy = v.InferOutput<typeof PolicySchema>

export const ListableAppSchema = v.object({
  id: v.pipe(v.number(), v.integer()),
  workspace_id: v.string(),
  path: v.string(),
  summary: v.string(),
  version: v.pipe(v.number(), v.integer()),
  extra_perms: v.record(v.string(), v.boolean()),
  starred: v.optional(v.boolean()),
  edited_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  execution_mode: v.picklist(['viewer', 'publisher', 'guest', 'anonymous']),
  raw_app: v.optional(v.boolean()),
  labels: v.optional(v.array(v.string()), []),
  is_draft: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'True when the authed user has a draft for this app — either no\ndeployed row exists at this path (draft-only) or the user has\nsaved a per-user draft on top of the deployed row.\n',
      ),
    ),
  ),
  draft_only: v.optional(
    v.pipe(
      v.boolean(),
      v.description('No deployed counterpart exists at this path — the draft is the whole item.'),
    ),
  ),
  draft_path: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "User-typed path the editor has staged but not yet deployed.\nSourced from the draft JSON's `draft_path` field (the editor\nonly writes it when the typed path differs from the deployed\none). Lets the home list render the meaningful name instead of\nthe autogenerated `u/{user}/draft_{uuid}` URL path. Omitted\nwhen unchanged.\n",
      ),
    ),
  ),
  draft_users: v.optional(
    v.pipe(
      v.array(v.partial(v.object({ username: v.nullable(v.string()) }))),
      v.description(
        "Workspace users (including the authed user, and the legacy\nNULL-email row if any) who have a per-user draft at this\npath. Drives the home page's user-avatar circles inside the\nDraft badge. Omitted when no drafts exist.\n",
      ),
    ),
  ),
  inherited_labels: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'Labels inherited from the parent folder, computed at read time. Read-only — edit them on the folder.\n',
      ),
    ),
  ),
})

export type ListableApp = v.InferOutput<typeof ListableAppSchema>

export const ScopeDefinitionSchema = v.object({
  value: v.string(),
  label: v.string(),
  description: v.optional(v.nullable(v.string())),
  requires_resource_path: v.boolean(),
})

export type ScopeDefinition = v.InferOutput<typeof ScopeDefinitionSchema>

export const TokenAdminRelianceSchema = v.object({
  workspace_id: v.string(),
  username: v.pipe(v.string(), v.description("the caller's username in the workspace")),
  folders: v.pipe(
    v.array(v.string()),
    v.description(
      'folders within the scopes the caller cannot read, or write to when `folders_write` (first 50)',
    ),
  ),
  folders_total: v.pipe(v.number(), v.integer()),
  folders_write: v.pipe(
    v.boolean(),
    v.description(
      'the folders are ones the caller cannot write to (the token can change items),\nrather than ones they cannot read\n',
    ),
  ),
  other_users_items: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description("items under other users' paths not shared with the caller"),
  ),
  assets: v.pipe(
    v.array(
      v.object({
        runnable_kind: v.string(),
        runnable_path: v.string(),
        kind: v.string(),
        path: v.string(),
      }),
    ),
    v.description('resources the runnables named by the scopes reference'),
  ),
  admin_only: v.pipe(v.array(v.string()), v.description('admin-only actions the scopes allow')),
})

export type TokenAdminReliance = v.InferOutput<typeof TokenAdminRelianceSchema>

export const TokenWorkspaceAccessSchema = v.object({
  workspace_id: v.string(),
  usable: v.pipe(
    v.boolean(),
    v.description('whether the token is accepted in this workspace at all'),
  ),
  is_admin: v.optional(v.boolean()),
  is_operator: v.optional(v.boolean()),
  groups: v.optional(v.array(v.string())),
  folders: v.optional(
    v.array(v.object({ name: v.string(), write: v.boolean(), owner: v.boolean() })),
  ),
})

export type TokenWorkspaceAccess = v.InferOutput<typeof TokenWorkspaceAccessSchema>

export const TokenRouteCheckSchema = v.object({
  method: v.string(),
  path: v.string(),
  allowed: v.boolean(),
  reason: v.optional(
    v.pipe(v.string(), v.description('why the route layer refuses the token, when it does')),
  ),
})

export type TokenRouteCheck = v.InferOutput<typeof TokenRouteCheckSchema>

export const TokenIntrospectionSchema = v.object({
  kind: v.picklist(['session', 'api_token', 'jwt', 'external', 'superadmin_secret']),
  email: v.string(),
  username: v.string(),
  label: v.optional(v.string()),
  token_prefix: v.optional(v.string()),
  created_at: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  expiration: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  workspace_id: v.optional(
    v.pipe(
      v.string(),
      v.description('the one workspace the token is bound to; absent when it is not bound'),
    ),
  ),
  workspace_ids: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description('the workspaces a signed token is bound to, when it names several'),
    ),
  ),
  scopes: v.optional(
    v.pipe(v.array(v.string()), v.description('absent when the token is unrestricted')),
  ),
  read_only: v.boolean(),
  admin_withheld: v.pipe(
    v.boolean(),
    v.description(
      "the token does not carry its owner's workspace admin rights; the rights it does hold\nin a workspace are in `workspace`\n",
    ),
  ),
  super_admin: v.pipe(
    v.boolean(),
    v.description(
      'whether the token reaches superadmin routes: its owner is a superadmin, and it is\nneither a job token nor one that withholds those rights\n',
    ),
  ),
  allowed_ips: v.optional(v.array(v.string())),
  job_id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  workspace: v.optional(TokenWorkspaceAccessSchema),
  route: v.optional(TokenRouteCheckSchema),
})

export type TokenIntrospection = v.InferOutput<typeof TokenIntrospectionSchema>

export const ScopeDomainSchema = v.object({
  name: v.string(),
  description: v.optional(v.nullable(v.string())),
  scopes: v.array(ScopeDefinitionSchema),
})

export type ScopeDomain = v.InferOutput<typeof ScopeDomainSchema>

export const ListableRawAppSchema = v.object({
  workspace_id: v.string(),
  path: v.string(),
  summary: v.string(),
  extra_perms: v.record(v.string(), v.boolean()),
  starred: v.optional(v.boolean()),
  version: v.number(),
  edited_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  labels: v.optional(v.array(v.string()), []),
  inherited_labels: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'Labels inherited from the parent folder, computed at read time. Read-only — edit them on the folder.\n',
      ),
    ),
  ),
})

export type ListableRawApp = v.InferOutput<typeof ListableRawAppSchema>

export const AppWithLastVersionSchema = v.object({
  id: v.pipe(v.number(), v.integer()),
  workspace_id: v.string(),
  path: v.string(),
  summary: v.string(),
  versions: v.array(v.pipe(v.number(), v.integer())),
  created_by: v.string(),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  value: v.any(),
  policy: PolicySchema,
  execution_mode: v.picklist(['viewer', 'publisher', 'anonymous']),
  extra_perms: v.record(v.string(), v.boolean()),
  custom_path: v.optional(v.string()),
  raw_app: v.boolean(),
  bundle_secret: v.optional(v.string()),
  labels: v.optional(v.array(v.string()), []),
})

export type AppWithLastVersion = v.InferOutput<typeof AppWithLastVersionSchema>

export const AppDeployedSchema = v.pipe(
  v.object({
    path: v.pipe(
      v.string(),
      v.description('Where the app now lives, which differs from the request path on a rename.'),
    ),
    version: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  v.description(
    'What a deploy of an existing app answers with. `version` is the one this call wrote, which is what an editor pins as the fork base of the draft it starts next: reading the head back afterwards cannot tell it from a deploy that landed beside it. A metadata-only update writes none and reports the head it kept.',
  ),
)

export type AppDeployed = v.InferOutput<typeof AppDeployedSchema>

export const AppHistorySchema = v.object({
  version: v.pipe(v.number(), v.integer()),
  deployment_msg: v.optional(v.string()),
  created_at: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  created_by: v.optional(v.string()),
})

export type AppHistory = v.InferOutput<typeof AppHistorySchema>

export const EmbedTokenResponseSchema = v.object({
  token: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'Scoped token for the app. For sandboxed low-code apps this is the embed token handed to the opaque iframe. For a raw app it is the viewer-scoped frontend SDK token, returned only when the app is sandboxed, its policy declares frontend_sdk_scopes, and the request carries sdk_consent=true. Absent for anonymous viewers and whenever no token is needed.\n',
      ),
    ),
  ),
  expiration: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Expiration of the embed token.'),
    ),
  ),
  raw_app: v.pipe(
    v.boolean(),
    v.description(
      'Raw apps render single-iframe and skip the opaque-viewer indirection and the embed token entirely. A sandboxed one may still carry a token here: the viewer-scoped frontend SDK token, which is a different credential from the low-code embed token.\n',
    ),
  ),
  sandbox: v.pipe(
    v.boolean(),
    v.description(
      "Whether the viewer must render the app isolated, because the publisher opted in or because the viewer is not a member of the app's workspace. When false the viewer runs the app same-origin with its full session.",
    ),
  ),
  app_path: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        "The resolved app path; the embedder uses it to scope the app's backing localStorage per app.",
      ),
    ),
  ),
  workspace_id: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        "The resolved workspace; pairs with app_path so apps at the same path in different workspaces don't share a localStorage store.",
      ),
    ),
  ),
  sdk_scopes: v.optional(
    v.pipe(
      v.nullable(v.array(v.string())),
      v.description(
        'Sandboxed raw apps: scopes the app policy declares for the frontend SDK token. Null when the app is unsandboxed, however the policy reads. The viewer renders these in the permission prompt; token stays absent until the endpoint is re-called with sdk_consent=true.\n',
      ),
    ),
  ),
  viewer_email: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'The caller\'s own email, returned alongside sdk_scopes so the viewer can key its stored "do not ask again" per person.\n',
      ),
    ),
  ),
})

export type EmbedTokenResponse = v.InferOutput<typeof EmbedTokenResponseSchema>

export const FlowVersionSchema = v.object({
  id: v.pipe(v.number(), v.integer()),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  deployment_msg: v.optional(v.string()),
  created_by: v.optional(v.string()),
})

export type FlowVersion = v.InferOutput<typeof FlowVersionSchema>

export const SlackTokenSchema = v.object({
  access_token: v.string(),
  team: v.optional(v.object({ id: v.string(), name: v.string() })),
})

export type SlackToken = v.InferOutput<typeof SlackTokenSchema>

export const TokenResponseSchema = v.object({
  access_token: v.string(),
  expires_in: v.optional(v.pipe(v.number(), v.integer())),
  refresh_token: v.optional(v.string()),
  scope: v.optional(v.array(v.string())),
  grant_type: v.optional(v.string()),
  resource_fields: v.optional(
    v.pipe(
      v.record(v.string(), v.any()),
      v.description(
        "Resource fields the provider's `connect_fields` picked on connect (Salesforce's instance_url, Docusign's account_id and base_uri, QuickBooks' realmId), for the connect dialog to prefill.\n",
      ),
    ),
  ),
})

export type TokenResponse = v.InferOutput<typeof TokenResponseSchema>

export const HubScriptKindSchema = v.picklist(['script', 'failure', 'trigger', 'approval'])

export type HubScriptKind = v.InferOutput<typeof HubScriptKindSchema>

export const PolarsClientKwargsSchema = v.object({ region_name: v.string() })

export type PolarsClientKwargs = v.InferOutput<typeof PolarsClientKwargsSchema>

export const DbtWarehousesSchema = v.pipe(
  v.record(v.string(), v.object({ resource_path: v.string(), target: v.optional(v.string()) })),
  v.description(
    'Warehouses a dbt project may run against, by name. `main` is the one a project gets when its descriptor names none. Each entry points at a resource; it never holds credentials.',
  ),
)

export type DbtWarehouses = v.InferOutput<typeof DbtWarehousesSchema>

export const DbtWarehouseConnectionSchema = v.object({
  value: v.pipe(v.any(), v.description('the resolved resource, rendered into profiles.yml')),
  target: v.optional(v.string()),
  resource_type: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'decides whether the value is translated into a profiles.yml target or already is one',
      ),
    ),
  ),
})

export type DbtWarehouseConnection = v.InferOutput<typeof DbtWarehouseConnectionSchema>

export const S3PermissionRuleSchema = v.object({ pattern: v.string(), allow: v.string() })

export type S3PermissionRule = v.InferOutput<typeof S3PermissionRuleSchema>

export const LargeFileStorageSchema = v.partial(
  v.object({
    type: v.picklist([
      'S3Storage',
      'AzureBlobStorage',
      'AzureWorkloadIdentity',
      'S3AwsOidc',
      'GoogleCloudStorage',
    ]),
    s3_resource_path: v.string(),
    azure_blob_resource_path: v.string(),
    gcs_resource_path: v.string(),
    public_resource: v.boolean(),
    advanced_permissions: v.array(S3PermissionRuleSchema),
    secondary_storage: v.record(
      v.string(),
      v.partial(
        v.object({
          type: v.picklist([
            'S3Storage',
            'AzureBlobStorage',
            'AzureWorkloadIdentity',
            'S3AwsOidc',
            'GoogleCloudStorage',
          ]),
          s3_resource_path: v.string(),
          azure_blob_resource_path: v.string(),
          gcs_resource_path: v.string(),
          public_resource: v.boolean(),
        }),
      ),
    ),
  }),
)

export type LargeFileStorage = v.InferOutput<typeof LargeFileStorageSchema>

export const DucklakeSettingsSchema = v.object({
  ducklakes: v.record(
    v.string(),
    v.object({
      catalog: v.object({
        resource_type: v.picklist(['postgresql', 'mysql', 'instance', 'external_instance']),
        resource_path: v.optional(v.string()),
      }),
      storage: v.object({ storage: v.optional(v.string()), path: v.string() }),
      extra_args: v.optional(v.string()),
      fork_behavior: v.optional(
        v.pipe(
          v.picklist(['isolated', 'shared']),
          v.description(
            'Fork workspaces only - how this lake behaves in the fork, stamped at fork creation. Absent = isolated (fork-scoped namespace + read-defer to parent).',
          ),
        ),
      ),
      maintenance: v.optional(
        v.pipe(
          v.object({
            enabled: v.boolean(),
            schedule: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'cron cadence (v2, UTC); defaults to daily at 03h with a per-lake minute offset',
                ),
              ),
            ),
            retention_days: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'snapshot retention window in days (default 7); time-travel older than this stops working',
                ),
              ),
            ),
            compaction: v.optional(
              v.pipe(
                v.boolean(),
                v.description('merge adjacent small parquet files (default true)'),
              ),
            ),
            orphan_cleanup: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'delete orphaned files older than max(retention, 1 day) (default true)',
                ),
              ),
            ),
          }),
          v.description(
            'Scheduled maintenance (enterprise) - snapshot expiry, adjacent-file compaction and orphaned-file cleanup, run as a managed per-lake schedule',
          ),
        ),
      ),
    }),
  ),
})

export type DucklakeSettings = v.InferOutput<typeof DucklakeSettingsSchema>

export const DataTableSettingsSchema = v.object({
  datatables: v.record(
    v.string(),
    v.partial(
      v.object({
        database: v.pipe(
          v.object({
            resource_type: v.picklist(['postgresql', 'instance', 'external_instance']),
            resource_path: v.optional(v.string()),
          }),
          v.description(
            "Set on an entry that owns its database. Absent on a fork's entry, which points at another workspace's data table instead.",
          ),
        ),
        reference: v.pipe(
          v.object({ workspace_id: v.string(), datatable: v.string() }),
          v.description(
            'The workspace and data table that govern this one. Server-owned: written by fork creation, and carried across a settings save whatever the request says.',
          ),
        ),
        governed_by: v.pipe(
          v.object({ workspace_id: v.string(), datatable: v.string() }),
          v.description(
            'On a clone, the data table it was copied from, whose roles it takes. Server-owned like `reference`.',
          ),
        ),
        migrations_enabled: v.pipe(
          v.boolean(),
          v.description('Whether the SQL migrations feature is opted in for this data table'),
        ),
        forked_from: v.pipe(
          v.partial(
            v.object({ schema: v.pipe(v.any(), v.description('Schema snapshot at fork time')) }),
          ),
          v.description('Fork origin info with schema snapshot'),
        ),
      }),
    ),
  ),
})

export type DataTableSettings = v.InferOutput<typeof DataTableSettingsSchema>

export const DatatableMigrationSchema = v.object({
  datatable: v.string(),
  timestamp: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  name: v.string(),
  code_up: v.string(),
  code_down: v.optional(v.string()),
})

export type DatatableMigration = v.InferOutput<typeof DatatableMigrationSchema>

export const DatatableMigrationWithStatusSchema = v.object({
  timestamp: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  name: v.string(),
  code_up: v.string(),
  code_down: v.optional(v.string()),
  status: v.picklist(['ran', 'not_run', 'unknown']),
  schemas: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'the schemas its `-- schemas` annotation declares; absent when it applies to the whole database',
      ),
    ),
  ),
  blocked_by: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'when not run, the earliest pending migration that must be applied first; when run, the latest applied migration that must be rolled back first',
      ),
    ),
  ),
})

export type DatatableMigrationWithStatus = v.InferOutput<typeof DatatableMigrationWithStatusSchema>

export const DataTableSchemaSchema = v.object({
  datatable_name: v.string(),
  schemas: v.pipe(
    v.record(
      v.string(),
      v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.record(
              v.string(),
              v.pipe(
                v.string(),
                v.description("Compact type: 'type[?][=default]' where ? means nullable"),
              ),
            ),
            v.description('Columns in this table'),
          ),
        ),
        v.description('Tables in this schema'),
      ),
    ),
    v.description(
      "Hierarchical schema: schema_name -> table_name -> column_name -> compact_type (e.g. 'int4', 'text?', 'int4?=0')",
    ),
  ),
  error: v.optional(v.string()),
})

export type DataTableSchema = v.InferOutput<typeof DataTableSchemaSchema>

export const DataTableTablesSchema = v.object({
  datatable_name: v.string(),
  schemas: v.pipe(
    v.record(v.string(), v.array(v.string())),
    v.description('Hierarchical metadata: schema_name -> table_names'),
  ),
  error: v.optional(v.string()),
  instance: v.pipe(
    v.boolean(),
    v.description(
      'on the instance database, the only kind that can be under roles or have its access edited',
    ),
  ),
  permissioned: v.boolean(),
  usable_roles: v.pipe(
    v.array(v.string()),
    v.description('the roles the caller may connect as, by name; empty when not under roles'),
  ),
  default_role: v.string(),
  can_create_schema: v.pipe(
    v.boolean(),
    v.description('whether the role the listing connected as may create schemas'),
  ),
  creatable_schemas: v.pipe(
    v.array(v.string()),
    v.description('the schemas the role the listing connected as may create in'),
  ),
  migrations_enabled: v.pipe(
    v.boolean(),
    v.description(
      'whether its schema is kept as versioned migrations, which a change made with plain SQL would bypass',
    ),
  ),
})

export type DataTableTables = v.InferOutput<typeof DataTableTablesSchema>

export const DataTableTableSchemaSchema = v.object({
  datatable_name: v.string(),
  schema_name: v.string(),
  table_name: v.string(),
  columns: v.pipe(
    v.record(
      v.string(),
      v.pipe(v.string(), v.description("Compact type: 'type[?][=default]' where ? means nullable")),
    ),
    v.description('Columns in this table: column_name -> compact_type'),
  ),
})

export type DataTableTableSchema = v.InferOutput<typeof DataTableTableSchemaSchema>

export const DynamicInputDataSchema = v.object({
  entrypoint_function: v.pipe(
    v.string(),
    v.description('Name of the function to execute for dynamic select'),
  ),
  args: v.optional(v.pipe(v.object({}), v.description('Arguments to pass to the function'))),
  runnable_ref: v.union([
    v.object({
      source: v.literal('deployed'),
      path: v.pipe(v.string(), v.description('Path to the deployed script or flow')),
      runnable_kind: RunnableKindSchema,
    }),
    v.object({
      source: v.literal('inline'),
      code: v.pipe(v.string(), v.description('Code content for inline execution')),
      language: v.optional(ScriptLangSchema),
    }),
  ]),
})

export type DynamicInputData = v.InferOutput<typeof DynamicInputDataSchema>

export const WindmillLargeFileSchema = v.object({ s3: v.string() })

export type WindmillLargeFile = v.InferOutput<typeof WindmillLargeFileSchema>

export const StorageFolderSchema = v.object({
  prefix: v.pipe(v.string(), v.description("Full key prefix of the folder, ending with '/'")),
  name: v.pipe(v.string(), v.description("Last path segment, without the trailing '/'")),
})

export type StorageFolder = v.InferOutput<typeof StorageFolderSchema>

export const StorageFileSchema = v.object({
  key: v.string(),
  name: v.string(),
  size: v.optional(v.pipe(v.number(), v.integer())),
  last_modified: v.optional(v.string()),
})

export type StorageFile = v.InferOutput<typeof StorageFileSchema>

export const WindmillFileMetadataSchema = v.partial(
  v.object({
    mime_type: v.string(),
    size_in_bytes: v.pipe(v.number(), v.integer()),
    last_modified: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    expires: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    version_id: v.string(),
  }),
)

export type WindmillFileMetadata = v.InferOutput<typeof WindmillFileMetadataSchema>

export const WindmillFilePreviewSchema = v.object({
  msg: v.optional(v.string()),
  content: v.optional(v.string()),
  content_type: v.picklist(['RawText', 'Csv', 'Parquet', 'Unknown']),
})

export type WindmillFilePreview = v.InferOutput<typeof WindmillFilePreviewSchema>

export const S3ResourceSchema = v.object({
  bucket: v.string(),
  region: v.string(),
  endPoint: v.string(),
  useSSL: v.boolean(),
  accessKey: v.optional(v.string()),
  secretKey: v.optional(v.string()),
  pathStyle: v.boolean(),
})

export type S3Resource = v.InferOutput<typeof S3ResourceSchema>

export const AutoPullModeSchema = v.picklist(['auto', 'webhook', 'polling'])

export type AutoPullMode = v.InferOutput<typeof AutoPullModeSchema>

export const AutoPullStatusSchema = v.object({
  synced_sha: v.optional(v.string()),
  at: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  job_id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  success: v.boolean(),
  error: v.optional(v.string()),
})

export type AutoPullStatus = v.InferOutput<typeof AutoPullStatusSchema>

export const AutoPullSettingsSchema = v.object({
  enabled: v.boolean(),
  mode: v.optional(AutoPullModeSchema),
  poll_interval_s: v.optional(v.pipe(v.number(), v.integer())),
  sync_forks: v.optional(v.boolean()),
  webhook_id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  webhook_secret: v.optional(v.string()),
  webhook_url: v.optional(v.string()),
  webhook_error: v.optional(v.string()),
  webhook_verified_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The webhook_id a delivery from the host last arrived for. Polling relaxes to about every 10 minutes only while it matches webhook_id. Set by the server.',
      ),
    ),
  ),
  last_synced_sha: v.optional(v.record(v.string(), v.string())),
  last_pull_status: v.optional(AutoPullStatusSchema),
  enabled_by: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Email of the admin automatic pulls apply changes as. Set by the server when the settings are saved.',
      ),
    ),
  ),
})

export type AutoPullSettings = v.InferOutput<typeof AutoPullSettingsSchema>

export const GitCredentialStatusSchema = v.pipe(
  v.object({
    provider: v.literal('gitlab'),
    token_id: v.optional(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    expires_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('absent for a non-expiring token'),
      ),
    ),
    scopes: v.optional(v.array(v.string())),
    rotatable: v.pipe(
      v.boolean(),
      v.description('whether this workspace renews the credential itself'),
    ),
    checked_at: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    error: v.optional(v.string()),
  }),
  v.description("server-owned, what the repo's own credential reports about itself"),
)

export type GitCredentialStatus = v.InferOutput<typeof GitCredentialStatusSchema>

export const GitRepositorySettingsSchema = v.object({
  script_path: v.optional(v.string()),
  git_repo_resource_path: v.string(),
  use_individual_branch: v.optional(v.boolean()),
  group_by_folder: v.optional(v.boolean()),
  collapsed: v.optional(v.boolean()),
  settings: v.optional(
    v.partial(
      v.object({
        include_path: v.array(v.string()),
        include_type: v.array(GitSyncObjectTypeSchema),
        exclude_path: v.array(v.string()),
        extra_include_path: v.array(v.string()),
      }),
    ),
  ),
  exclude_types_override: v.optional(v.array(GitSyncObjectTypeSchema)),
  auto_pull: v.optional(AutoPullSettingsSchema),
  promotion_open_prs: v.optional(v.boolean()),
  fork_open_prs: v.optional(v.boolean()),
  ai_review_prs: v.optional(
    v.pipe(
      v.boolean(),
      v.description("review every pull request against the tracked branch with the workspace's AI"),
    ),
  ),
  open_pr_error: v.optional(
    v.pipe(
      v.string(),
      v.description('server-owned, last failure opening a PR for a deploy branch of this repo'),
    ),
  ),
  credential: v.optional(GitCredentialStatusSchema),
})

export type GitRepositorySettings = v.InferOutput<typeof GitRepositorySettingsSchema>

export const WorkspaceGitSyncSettingsSchema = v.partial(
  v.object({ repositories: v.array(GitRepositorySettingsSchema) }),
)

export type WorkspaceGitSyncSettings = v.InferOutput<typeof WorkspaceGitSyncSettingsSchema>

export const WorkspaceDeployUISettingsSchema = v.partial(
  v.object({ include_path: v.array(v.string()), include_type: v.array(GitSyncObjectTypeSchema) }),
)

export type WorkspaceDeployUISettings = v.InferOutput<typeof WorkspaceDeployUISettingsSchema>

export const RemoteDeployTargetSchema = v.object({
  base_url: v.pipe(
    v.string(),
    v.description('root URL of the remote Windmill instance, without /api'),
  ),
  workspace_id: v.pipe(
    v.string(),
    v.description('workspace on the remote instance that deploys land in'),
  ),
})

export type RemoteDeployTarget = v.InferOutput<typeof RemoteDeployTargetSchema>

export const RemoteDeployConnectionSchema = v.object({
  remote_email: v.pipe(
    v.string(),
    v.description('identity the stored token has on the remote instance'),
  ),
  proxy_key: v.pipe(
    v.string(),
    v.description(
      'goes in every proxy URL, `/w/{workspace}/remote_deploy/proxy/{proxy_key}/{route}`',
    ),
  ),
  connected_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export type RemoteDeployConnection = v.InferOutput<typeof RemoteDeployConnectionSchema>

export const RemoteDeployStatusSchema = v.partial(
  v.object({ target: RemoteDeployTargetSchema, connection: RemoteDeployConnectionSchema }),
)

export type RemoteDeployStatus = v.InferOutput<typeof RemoteDeployStatusSchema>

export const WorkspaceDefaultScriptsSchema = v.partial(
  v.object({
    order: v.array(v.string()),
    hidden: v.array(v.string()),
    default_script_content: v.record(v.string(), v.string()),
  }),
)

export type WorkspaceDefaultScripts = v.InferOutput<typeof WorkspaceDefaultScriptsSchema>

export const GitlabProjectSchema = v.pipe(
  v.object({
    path_with_namespace: v.pipe(
      v.string(),
      v.description("nested group path plus project name, which is also GitLab's project id"),
    ),
    http_url_to_repo: v.string(),
    default_branch: v.optional(v.string()),
  }),
  v.description('a GitLab project a token can sync, as the resource form needs it'),
)

export type GitlabProject = v.InferOutput<typeof GitlabProjectSchema>

export const MetricMetadataSchema = v.object({ id: v.string(), name: v.optional(v.string()) })

export type MetricMetadata = v.InferOutput<typeof MetricMetadataSchema>

export const ScalarMetricSchema = v.pipe(
  v.looseObject({ metric_id: v.optional(v.string()), value: v.number() }),
  v.check((input) => ['id'].every((key) => key in input)),
)

export type ScalarMetric = v.InferOutput<typeof ScalarMetricSchema>

export const MetricDataPointSchema = v.object({
  timestamp: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  value: v.number(),
})

export type MetricDataPoint = v.InferOutput<typeof MetricDataPointSchema>

export const TimeseriesMetricSchema = v.pipe(
  v.looseObject({ metric_id: v.optional(v.string()), values: v.array(MetricDataPointSchema) }),
  v.check((input) => ['id'].every((key) => key in input)),
)

export type TimeseriesMetric = v.InferOutput<typeof TimeseriesMetricSchema>

export const RawScriptForDependenciesSchema = v.object({
  raw_code: v.string(),
  path: v.string(),
  language: ScriptLangSchema,
})

export type RawScriptForDependencies = v.InferOutput<typeof RawScriptForDependenciesSchema>

export const ConcurrencyGroupSchema = v.object({
  concurrency_key: v.string(),
  total_running: v.number(),
})

export type ConcurrencyGroup = v.InferOutput<typeof ConcurrencyGroupSchema>

export const ExtendedJobsSchema = v.object({
  jobs: v.array(JobSchema),
  obscured_jobs: v.array(ObscuredJobSchema),
  omitted_obscured_jobs: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Obscured jobs omitted for security because of too specific filtering'),
    ),
  ),
})

export type ExtendedJobs = v.InferOutput<typeof ExtendedJobsSchema>

export const ExportedUserSchema = v.object({
  email: v.string(),
  password_hash: v.optional(v.string()),
  super_admin: v.boolean(),
  verified: v.boolean(),
  name: v.optional(v.string()),
  company: v.optional(v.string()),
  first_time_user: v.boolean(),
  username: v.optional(v.string()),
})

export type ExportedUser = v.InferOutput<typeof ExportedUserSchema>

export const GlobalSettingSchema = v.object({ name: v.string(), value: v.any() })

export type GlobalSetting = v.InferOutput<typeof GlobalSettingSchema>

export const InstanceConfigSchema = v.pipe(
  v.partial(
    v.object({
      global_settings: v.pipe(
        v.any(),
        v.description(
          'Global settings keyed by setting name. Known fields include base_url, license_key, retention_period_secs, smtp_settings, otel, etc. Unknown fields are preserved as-is.\n',
        ),
      ),
      worker_configs: v.pipe(
        v.record(v.string(), v.any()),
        v.description(
          'Worker group configurations keyed by group name (e.g. "default", "gpu"). Each value contains worker_tags, init_bash, autoscaling, etc.\n',
        ),
      ),
    }),
  ),
  v.description(
    'Unified instance configuration combining global settings and worker group configs',
  ),
)

export type InstanceConfig = v.InferOutput<typeof InstanceConfigSchema>

export const ConfigSchema = v.object({ name: v.string(), config: v.optional(v.object({})) })

export type Config = v.InferOutput<typeof ConfigSchema>

export const ExportedInstanceGroupSchema = v.object({
  name: v.string(),
  summary: v.optional(v.string()),
  emails: v.optional(v.array(v.string())),
  id: v.optional(v.string()),
  scim_display_name: v.optional(v.string()),
  external_id: v.optional(v.string()),
  instance_role: v.optional(v.nullable(v.picklist(['superadmin', 'devops']))),
})

export type ExportedInstanceGroup = v.InferOutput<typeof ExportedInstanceGroupSchema>

export const JobSearchHitSchema = v.partial(v.object({ dancer: v.string() }))

export type JobSearchHit = v.InferOutput<typeof JobSearchHitSchema>

export const LogSearchHitSchema = v.object({
  ts: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('timestamp of the log line itself, not of the file containing it'),
  ),
  host: v.string(),
  level: v.picklist(['TRACE', 'DEBUG', 'INFO', 'WARN', 'ERROR']),
  target: v.optional(
    v.pipe(v.nullable(v.string()), v.description('the tracing target that emitted the line')),
  ),
  message: v.string(),
  file_path: v.pipe(v.string(), v.description('the log file the line came from')),
  line_no: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('offset of the line within its file'),
  ),
})

export type LogSearchHit = v.InferOutput<typeof LogSearchHitSchema>

export const AutoscalingEventSchema = v.partial(
  v.object({
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    worker_group: v.string(),
    event_type: v.string(),
    desired_workers: v.pipe(v.number(), v.integer()),
    reason: v.string(),
    applied_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type AutoscalingEvent = v.InferOutput<typeof AutoscalingEventSchema>

export const AutoscalingDecisionSchema = v.object({
  recorded_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  worker_count: v.pipe(v.number(), v.integer()),
  occupancy_rate_15s: v.optional(v.nullable(v.number())),
  occupancy_rate_5m: v.optional(v.nullable(v.number())),
  occupancy_rate_30m: v.optional(v.nullable(v.number())),
  jobs_waiting: v.record(v.string(), v.pipe(v.number(), v.integer())),
  decision: v.string(),
})

export type AutoscalingDecision = v.InferOutput<typeof AutoscalingDecisionSchema>

export const AutoscalingDiagnosticsSchema = v.object({
  recording_until: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  recording_started_by: v.optional(v.nullable(v.string())),
  decision_count: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  decisions: v.array(AutoscalingDecisionSchema),
})

export type AutoscalingDiagnostics = v.InferOutput<typeof AutoscalingDiagnosticsSchema>

export const CriticalAlertSchema = v.partial(
  v.object({
    id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Unique identifier for the alert')),
    alert_type: v.pipe(v.string(), v.description('Type of alert (e.g., critical_error)')),
    message: v.pipe(v.string(), v.description('The message content of the alert')),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Time when the alert was created'),
    ),
    acknowledged: v.pipe(
      v.nullable(v.boolean()),
      v.description('Acknowledgment status of the alert, can be true, false, or null if not set'),
    ),
    workspace_id: v.pipe(
      v.nullable(v.string()),
      v.description('Workspace id if the alert is in the scope of a workspace'),
    ),
  }),
)

export type CriticalAlert = v.InferOutput<typeof CriticalAlertSchema>

export const CaptureTriggerKindSchema = v.picklist([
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

export type CaptureTriggerKind = v.InferOutput<typeof CaptureTriggerKindSchema>

export const CaptureSchema = v.object({
  trigger_kind: CaptureTriggerKindSchema,
  main_args: v.any(),
  preprocessor_args: v.any(),
  id: v.pipe(v.number(), v.integer()),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export type Capture = v.InferOutput<typeof CaptureSchema>

export const CaptureConfigSchema = v.object({
  trigger_config: v.optional(v.any()),
  trigger_kind: CaptureTriggerKindSchema,
  error: v.optional(v.string()),
  last_server_ping: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type CaptureConfig = v.InferOutput<typeof CaptureConfigSchema>

export const RoleCapabilitiesPatchSchema = v.pipe(
  v.partial(
    v.object({
      code: v.boolean(),
      flows: AuthorLevelSchema,
      apps: AuthorLevelSchema,
      manage_schedules: v.boolean(),
      manage_triggers: v.boolean(),
      run: v.boolean(),
      fork: v.boolean(),
      visibility: v.record(v.string(), v.boolean()),
    }),
  ),
  v.description('A partial RoleCapabilities; an unset key falls through to the layer below.'),
)

export type RoleCapabilitiesPatch = v.InferOutput<typeof RoleCapabilitiesPatchSchema>

export const RoleDefinitionSchema = v.pipe(
  v.object({
    name: v.string(),
    label: v.optional(v.string()),
    capabilities: v.optional(RoleCapabilitiesPatchSchema),
  }),
  v.description('One entry of the `workspace_roles` instance setting.'),
)

export type RoleDefinition = v.InferOutput<typeof RoleDefinitionSchema>

export const RoleOverrideSchema = v.partial(
  v.object({ label: v.string(), capabilities: RoleCapabilitiesPatchSchema }),
)

export type RoleOverride = v.InferOutput<typeof RoleOverrideSchema>

export const RoleOverridesSchema = v.pipe(
  v.record(v.string(), RoleOverrideSchema),
  v.description(
    "A workspace's overrides keyed by role name; a name the instance does not define adds a workspace-only role (EE).",
  ),
)

export type RoleOverrides = v.InferOutput<typeof RoleOverridesSchema>

export const EffectiveRoleSchema = v.object({
  name: v.string(),
  label: v.string(),
  capabilities: RoleCapabilitiesSchema,
  source: v.picklist(['instance', 'workspace']),
  overridden: v.boolean(),
})

export type EffectiveRole = v.InferOutput<typeof EffectiveRoleSchema>

export const WorkspaceRolesSchema = v.object({
  roles: v.array(EffectiveRoleSchema),
  overrides: RoleOverridesSchema,
  custom_roles_enabled: v.pipe(
    v.boolean(),
    v.description('Whether this workspace may add roles of its own.'),
  ),
  my_role: v.optional(v.nullable(v.string())),
  my_capabilities: RoleCapabilitiesSchema,
})

export type WorkspaceRoles = v.InferOutput<typeof WorkspaceRolesSchema>

export const DeployEventKindSchema = v.pipe(
  v.picklist(['write', 'delete', 'rename_from']),
  v.description(
    'What a deploy event did to the path it is recorded against: `write` (the path holds an item\nafter the event), `delete` (it does not), or `rename_from` (the path was vacated by a rename\nto another path). Create and update are not distinguished. Omitted when no such event has\nbeen recorded for that side, which counts as no evidence.\n',
  ),
)

export type DeployEventKind = v.InferOutput<typeof DeployEventKindSchema>

export const DeployEventOriginSchema = v.pipe(
  v.picklist(['authored', 'sync']),
  v.description(
    'Who caused a deploy event: `authored` (written in that workspace by the requester) or `sync`\n(applied there by a git-sync pull or a workspace-to-workspace deploy). Only an authored\nremoval is evidence that the workspace dropped the item on purpose. Omitted when no such\nevent has been recorded for that side.\n',
  ),
)

export type DeployEventOrigin = v.InferOutput<typeof DeployEventOriginSchema>

export const WorkspaceItemDiffSchema = v.object({
  kind: v.pipe(
    v.picklist([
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
    ]),
    v.description('Type of the item'),
  ),
  path: v.pipe(v.string(), v.description('Path of the item in the workspace')),
  ahead: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Number of versions source is ahead of target'),
  ),
  behind: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Number of versions source is behind target'),
  ),
  has_changes: v.pipe(v.boolean(), v.description('Whether the item has any differences')),
  exists_in_source: v.pipe(
    v.boolean(),
    v.description('If the item exists in the source workspace'),
  ),
  exists_in_fork: v.pipe(v.boolean(), v.description('If the item exists in the fork workspace')),
  fork_last_event_kind: v.optional(DeployEventKindSchema),
  fork_last_event_origin: v.optional(DeployEventOriginSchema),
  source_last_event_kind: v.optional(DeployEventKindSchema),
  source_last_event_origin: v.optional(DeployEventOriginSchema),
})

export type WorkspaceItemDiff = v.InferOutput<typeof WorkspaceItemDiffSchema>

export const CompareSummarySchema = v.object({
  total_diffs: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total number of items with differences'),
  ),
  total_ahead: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total number of ahead changes'),
  ),
  total_behind: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total number of behind changes'),
  ),
  scripts_changed: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Number of scripts with differences'),
  ),
  flows_changed: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Number of flows with differences'),
  ),
  apps_changed: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Number of apps with differences'),
  ),
  resources_changed: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Number of resources with differences'),
  ),
  variables_changed: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Number of variables with differences'),
  ),
  resource_types_changed: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Number of resource types with differences'),
  ),
  folders_changed: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Number of folders with differences'),
  ),
  schedules_changed: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Number of schedules with differences'),
  ),
  triggers_changed: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Number of triggers with differences (sum across all trigger kinds)'),
  ),
  datatable_migrations_changed: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Number of data table migrations with differences'),
  ),
  conflicts: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Number of items that are both ahead and behind (conflicts)'),
  ),
})

export type CompareSummary = v.InferOutput<typeof CompareSummarySchema>

export const HiddenItemSchema = v.object({
  kind: v.pipe(v.string(), v.description('Type of the hidden item')),
  path: v.pipe(v.string(), v.description('Path of the hidden item')),
})

export type HiddenItem = v.InferOutput<typeof HiddenItemSchema>

export const HiddenItemsSummarySchema = v.object({
  total: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total number of hidden items on this side'),
  ),
  by_kind: v.pipe(
    v.record(v.string(), v.pipe(v.number(), v.integer())),
    v.description('Count of hidden items keyed by item kind (always populated)'),
  ),
  items: v.pipe(
    v.array(HiddenItemSchema),
    v.description(
      'Kind and path of each hidden item; only populated when the caller is an admin of the relevant side (empty otherwise)',
    ),
  ),
})

export type HiddenItemsSummary = v.InferOutput<typeof HiddenItemsSummarySchema>

export const WorkspaceComparisonSchema = v.object({
  all_ahead_items_visible: v.pipe(
    v.boolean(),
    v.description('All items with changes ahead are visible by the user of the request.'),
  ),
  all_behind_items_visible: v.pipe(
    v.boolean(),
    v.description('All items with changes behind are visible by the user of the request.'),
  ),
  skipped_comparison: v.pipe(
    v.boolean(),
    v.description(
      'Whether the comparison was skipped. This happens with old forks that where not being kept track of',
    ),
  ),
  diffs: v.pipe(
    v.array(WorkspaceItemDiffSchema),
    v.description('List of differences found between workspaces'),
  ),
  summary: v.pipe(CompareSummarySchema, v.description('Summary statistics of the comparison')),
  hidden_ahead: v.pipe(
    HiddenItemsSummarySchema,
    v.description('Ahead items excluded from `diffs` because they are not visible to the caller'),
  ),
  hidden_behind: v.pipe(
    HiddenItemsSummarySchema,
    v.description('Behind items excluded from `diffs` because they are not visible to the caller'),
  ),
  full_scan_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'For a pair outside the fork lineage, when its candidate set was last seeded by an explicit full scan. Absent when the pair has never been scanned (an empty `diffs` then says nothing about whether the workspaces agree) or when the pair is a lineage pair, which the tally keeps current.',
      ),
    ),
  ),
})

export type WorkspaceComparison = v.InferOutput<typeof WorkspaceComparisonSchema>

export const ChannelInfoSchema = v.object({
  channel_id: v.pipe(
    v.string(),
    v.description('The unique identifier of the channel'),
    v.metadata({ examples: ['19:channel123@thread.tacv2'] }),
  ),
  channel_name: v.pipe(
    v.string(),
    v.description('The display name of the channel'),
    v.metadata({ examples: ['General'] }),
  ),
  tenant_id: v.pipe(
    v.string(),
    v.description('The Microsoft Teams tenant identifier'),
    v.metadata({ examples: ['12345678-1234-1234-1234-123456789012'] }),
  ),
  service_url: v.pipe(
    v.string(),
    v.description('The service URL for the channel'),
    v.metadata({
      examples: ['https://smba.trafficmanager.net/amer/12345678-1234-1234-1234-123456789012/'],
    }),
  ),
})

export type ChannelInfo = v.InferOutput<typeof ChannelInfoSchema>

export const TeamInfoSchema = v.object({
  team_id: v.pipe(
    v.string(),
    v.description('The unique identifier of the Microsoft Teams team'),
    v.metadata({ examples: ['19:abc123def456@thread.tacv2'] }),
  ),
  team_name: v.pipe(
    v.string(),
    v.description('The display name of the Microsoft Teams team'),
    v.metadata({ examples: ['Engineering Team'] }),
  ),
  channels: v.pipe(v.array(ChannelInfoSchema), v.description('List of channels within the team')),
})

export type TeamInfo = v.InferOutput<typeof TeamInfoSchema>

export const GithubInstallationsSchema = v.array(
  v.object({
    workspace_id: v.optional(v.string()),
    installation_id: v.number(),
    account_id: v.string(),
    repositories: v.array(v.object({ name: v.string(), url: v.string() })),
    total_count: v.pipe(
      v.number(),
      v.description('Total number of repositories available for this installation'),
    ),
    per_page: v.pipe(v.number(), v.description('Number of repositories loaded per page')),
    error: v.optional(v.pipe(v.string(), v.description('Error message if token retrieval failed'))),
    github_base_url: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('Set for self-managed (GHES) installs. Cloud installs omit this field.'),
      ),
    ),
    provisioned_by_admin: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'True when the installation was assigned by the instance super-admin from instance settings. Workspace admins cannot remove these.',
        ),
      ),
    ),
  }),
)

export type GithubInstallations = v.InferOutput<typeof GithubInstallationsSchema>

export const WorkspaceGithubInstallationSchema = v.object({
  account_id: v.string(),
  installation_id: v.number(),
})

export type WorkspaceGithubInstallation = v.InferOutput<typeof WorkspaceGithubInstallationSchema>

export const S3ObjectSchema = v.object({
  s3: v.string(),
  filename: v.optional(v.string()),
  storage: v.optional(v.string()),
  presigned: v.optional(v.string()),
})

export type S3Object = v.InferOutput<typeof S3ObjectSchema>

export const TeamsChannelSchema = v.object({
  team_id: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Microsoft Teams team ID')),
  team_name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.description('Microsoft Teams team name'),
  ),
  channel_id: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.description('Microsoft Teams channel ID'),
  ),
  channel_name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.description('Microsoft Teams channel name'),
  ),
})

export type TeamsChannel = v.InferOutput<typeof TeamsChannelSchema>

export const AssetProgressSchema = v.object({
  asset_kind: AssetKindSchema,
  asset_path: v.string(),
  status: v.picklist(['running', 'materialized', 'failed']),
  row_count: v.optional(
    v.nullable(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
  ),
  error: v.optional(v.nullable(v.string())),
})

export type AssetProgress = v.InferOutput<typeof AssetProgressSchema>

export const MaterializedPartitionSchema = v.object({
  asset_kind: AssetKindSchema,
  asset_path: v.string(),
  partition: v.string(),
  status: v.picklist(['running', 'materialized', 'failed']),
  snapshot_id: v.optional(
    v.nullable(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
  ),
  row_count: v.optional(
    v.nullable(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
  ),
  job_id: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
  ),
  materialized_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  error: v.optional(v.nullable(v.string())),
})

export type MaterializedPartition = v.InferOutput<typeof MaterializedPartitionSchema>

export const PartitionsInRangeSchema = v.object({
  producer_path: v.pipe(
    v.string(),
    v.description(
      'the pipeline script that materializes the asset (managed `// materialize` target, or a partitioned writer using the SDK helpers) — the runnable a backfill launches',
    ),
  ),
  partition_kind: v.picklist(['daily', 'hourly', 'weekly', 'monthly', 'dynamic']),
  partitions: v.array(
    v.object({
      partition: v.string(),
      status: v.picklist(['missing', 'running', 'materialized', 'failed']),
    }),
  ),
})

export type PartitionsInRange = v.InferOutput<typeof PartitionsInRangeSchema>

export const AssetSchemaVersionSchema = v.object({
  version: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  columns: v.array(v.object({ name: v.string(), type: v.string() })),
  snapshot_id: v.optional(
    v.nullable(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
  ),
  job_id: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
  ),
  captured_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export type AssetSchemaVersion = v.InferOutput<typeof AssetSchemaVersionSchema>

export const AssetSchema = v.object({ path: v.string(), kind: AssetKindSchema })

export type Asset = v.InferOutput<typeof AssetSchema>

export const DataMetricSchema = v.pipe(
  v.object({
    script_path: v.pipe(
      v.string(),
      v.description('The declaring script, and the path reads are authorized against'),
    ),
    table_path: v.pipe(
      v.string(),
      v.description(
        'Canonical scheme-less DuckLake path, `<lake>/<schema>.<table>` (schema defaults to `main`)',
      ),
    ),
    kind: v.picklist(['measure', 'dimension']),
    name: v.string(),
    expr: v.string(),
    filter: v.optional(
      v.pipe(v.string(), v.description("Row predicate from a measure's trailing `where`")),
    ),
  }),
  v.description(
    "One `// measure` or `// dimension` declaration, as catalogued from the\nscript that materializes the table. `expr` and `filter` are the author's\nown SQL: a reader renders a measure as `expr` plus, when `filter` is set,\na trailing `FILTER (WHERE filter)`.\n",
  ),
)

export type DataMetric = v.InferOutput<typeof DataMetricSchema>

export const ContractWarningSchema = v.pipe(
  v.object({
    kind: v.picklist([
      'missing_column',
      'missing_lineage_source',
      'missing_relationship_column',
      'relationship_type_mismatch',
      'missing_measure_column',
      'missing_dimension_column',
      'non_aggregate_measure',
      'suppressed',
    ]),
    asset_path: v.string(),
    column: v.optional(v.string()),
    expected_type: v.optional(v.string()),
    found_type: v.optional(v.string()),
    schema_version: v.optional(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    captured_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    message: v.string(),
  }),
  v.description(
    "One save-time schema-contract warning: a consumer reference that does\nnot match the referenced asset's latest captured schema.\n`schema_version`/`captured_at` identify the capture the check ran\nagainst (as-of the producer's last run, not its latest save).\n",
  ),
)

export type ContractWarning = v.InferOutput<typeof ContractWarningSchema>

export const VolumeSchema = v.object({
  name: v.string(),
  size_bytes: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  file_count: v.pipe(v.number(), v.integer()),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  created_by: v.string(),
  updated_at: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  last_used_at: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  extra_perms: v.optional(v.any()),
})

export type Volume = v.InferOutput<typeof VolumeSchema>

export const ProtectionRuleKindSchema = v.picklist([
  'DisableDirectDeployment',
  'DisableWorkspaceForking',
  'RestrictDeployToDeployers',
  'RestrictAnonymousAppDeployment',
  'RestrictPublicRunSharing',
  'RestrictGuestAppDeployment',
  'RequireIsolatedForks',
  'RequireSso',
])

export type ProtectionRuleKind = v.InferOutput<typeof ProtectionRuleKindSchema>

export const ProtectionRulesSchema = v.pipe(
  v.array(ProtectionRuleKindSchema),
  v.description('Configuration of protection restrictions'),
)

export type ProtectionRules = v.InferOutput<typeof ProtectionRulesSchema>

export const RuleBypasserGroupsSchema = v.pipe(
  v.array(v.string()),
  v.description('Groups that can bypass this ruleset'),
)

export type RuleBypasserGroups = v.InferOutput<typeof RuleBypasserGroupsSchema>

export const RuleBypasserUsersSchema = v.pipe(
  v.array(v.string()),
  v.description('Users that can bypass this ruleset'),
)

export type RuleBypasserUsers = v.InferOutput<typeof RuleBypasserUsersSchema>

export const ForkRoleMappingSchema = v.pipe(
  v.record(v.string(), v.string()),
  v.description(
    'Role a member of this workspace gets in a fork of it, keyed by the role it holds here. Unmapped roles carry over unchanged; where two rulesets map the same role, the first by name wins. On update, omitting it leaves the stored mapping unchanged.',
  ),
)

export type ForkRoleMapping = v.InferOutput<typeof ForkRoleMappingSchema>

export const ProtectionRulesetSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.string(),
      v.description('Unique name for the protection rule'),
      v.metadata({ examples: ['Production Protection'] }),
    ),
    workspace_id: v.optional(v.string()),
    rules: ProtectionRulesSchema,
    bypass_groups: RuleBypasserGroupsSchema,
    bypass_users: RuleBypasserUsersSchema,
    fork_role_mapping: v.optional(ForkRoleMappingSchema),
  }),
  v.description('A workspace protection rule defining restrictions and bypass permissions'),
)

export type ProtectionRuleset = v.InferOutput<typeof ProtectionRulesetSchema>

export const GuestEntrySchema = v.pipe(
  v.object({ workspace_id: v.string(), app_path: v.string() }),
  v.description('What a signed-out visitor needs to start a guest sign-in.'),
)

export type GuestEntry = v.InferOutput<typeof GuestEntrySchema>

export const DeploymentRequestEligibleDeployerSchema = v.object({
  username: v.string(),
  email: v.string(),
  is_admin: v.boolean(),
})

export type DeploymentRequestEligibleDeployer = v.InferOutput<
  typeof DeploymentRequestEligibleDeployerSchema
>

export const DeploymentRequestAssigneeSchema = v.object({ username: v.string(), email: v.string() })

export type DeploymentRequestAssignee = v.InferOutput<typeof DeploymentRequestAssigneeSchema>

export const DeploymentRequestCommentSchema = v.object({
  id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  parent_id: v.optional(
    v.nullable(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
  ),
  author: v.string(),
  author_email: v.string(),
  body: v.string(),
  anchor_kind: v.optional(v.nullable(v.string())),
  anchor_path: v.optional(v.nullable(v.string())),
  obsolete: v.boolean(),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export type DeploymentRequestComment = v.InferOutput<typeof DeploymentRequestCommentSchema>

export const DeploymentRequestSchema = v.object({
  id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  source_workspace_id: v.string(),
  fork_workspace_id: v.string(),
  requested_by: v.string(),
  requested_by_email: v.string(),
  requested_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  assignees: v.array(DeploymentRequestAssigneeSchema),
  comments: v.array(DeploymentRequestCommentSchema),
})

export type DeploymentRequest = v.InferOutput<typeof DeploymentRequestSchema>

export const QuotaInfoSchema = v.object({
  used: v.pipe(v.number(), v.integer()),
  limit: v.pipe(v.number(), v.integer()),
  prunable: v.pipe(v.number(), v.integer()),
})

export type QuotaInfo = v.InferOutput<typeof QuotaInfoSchema>

export const NativeServiceNameSchema = v.picklist(['nextcloud', 'google', 'github'])

export type NativeServiceName = v.InferOutput<typeof NativeServiceNameSchema>

export const NativeTriggerSchema = v.pipe(
  v.object({
    external_id: v.pipe(
      v.string(),
      v.description('The unique identifier from the external service'),
    ),
    workspace_id: v.pipe(v.string(), v.description('The workspace this trigger belongs to')),
    service_name: NativeServiceNameSchema,
    script_path: v.pipe(
      v.string(),
      v.description('The path to the script or flow that will be triggered'),
    ),
    is_flow: v.pipe(
      v.boolean(),
      v.description('Whether the trigger targets a flow (true) or a script (false)'),
    ),
    service_config: v.pipe(
      v.any(),
      v.description('Configuration for the trigger including event_type and service_config'),
    ),
    error: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('Error message if the trigger is in an error state'),
      ),
    ),
    summary: v.optional(
      v.pipe(v.nullable(v.string()), v.description('Short summary to be displayed when listed')),
    ),
    enabled: v.pipe(v.boolean(), v.description('Whether the trigger starts a job when it fires')),
    connection_path: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('Path of the connection the trigger acts through on the external service'),
      ),
    ),
  }),
  v.description('A native trigger stored in Windmill'),
)

export type NativeTrigger = v.InferOutput<typeof NativeTriggerSchema>

export const NativeTriggerWithExternalSchema = v.pipe(
  v.object({
    external_id: v.pipe(
      v.string(),
      v.description('The unique identifier from the external service'),
    ),
    workspace_id: v.pipe(v.string(), v.description('The workspace this trigger belongs to')),
    service_name: NativeServiceNameSchema,
    script_path: v.pipe(
      v.string(),
      v.description('The path to the script or flow that will be triggered'),
    ),
    is_flow: v.pipe(
      v.boolean(),
      v.description('Whether the trigger targets a flow (true) or a script (false)'),
    ),
    service_config: v.pipe(
      v.any(),
      v.description('Configuration for the trigger including event_type and service_config'),
    ),
    error: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('Error message if the trigger is in an error state'),
      ),
    ),
    summary: v.optional(
      v.pipe(v.nullable(v.string()), v.description('Short summary to be displayed when listed')),
    ),
    enabled: v.pipe(v.boolean(), v.description('Whether the trigger starts a job when it fires')),
    connection_path: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('Path of the connection the trigger acts through on the external service'),
      ),
    ),
    external_data: v.pipe(
      v.nullable(v.any()),
      v.description(
        'Configuration data from the external service. Null when the service has no such API, or when it could not be read — see external_error.',
      ),
    ),
    external_error: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'Why the external service configuration could not be read. When set, external_data is null and the configuration Windmill stored is returned instead.',
        ),
      ),
    ),
  }),
  v.description('Full trigger response containing both Windmill data and external service data'),
)

export type NativeTriggerWithExternal = v.InferOutput<typeof NativeTriggerWithExternalSchema>

export const WorkspaceOAuthConfigSchema = v.object({
  client_id: v.pipe(v.string(), v.description('The OAuth client ID for the workspace')),
  client_secret: v.pipe(v.string(), v.description('The OAuth client secret for the workspace')),
  base_url: v.pipe(v.pipe(v.string(), v.url()), v.description('The base URL of the workspace')),
  redirect_uri: v.optional(
    v.pipe(
      v.pipe(v.string(), v.url()),
      v.description(
        'The redirect URI registered on the OAuth app. Absent for an app saved before it was stored, which uses the workspace settings page.',
      ),
    ),
  ),
})

export type WorkspaceOAuthConfig = v.InferOutput<typeof WorkspaceOAuthConfigSchema>

export const WorkspaceIntegrationsSchema = v.object({
  service_name: NativeServiceNameSchema,
  oauth_data: v.optional(v.nullable(WorkspaceOAuthConfigSchema)),
})

export type WorkspaceIntegrations = v.InferOutput<typeof WorkspaceIntegrationsSchema>

export const WebhookRequestTypeSchema = v.pipe(
  v.picklist(['async', 'sync']),
  v.description('The type of webhook request (define possible values here)'),
)

export type WebhookRequestType = v.InferOutput<typeof WebhookRequestTypeSchema>

export const WebhookEventSchema = v.object({
  type: v.literal('webhook'),
  request_type: WebhookRequestTypeSchema,
})

export type WebhookEvent = v.InferOutput<typeof WebhookEventSchema>

export const NativeTriggerDataSchema = v.pipe(
  v.object({
    script_path: v.pipe(
      v.string(),
      v.description('The path to the script or flow that will be triggered'),
    ),
    is_flow: v.pipe(
      v.boolean(),
      v.description('Whether the trigger targets a flow (true) or a script (false)'),
    ),
    service_config: v.pipe(
      v.any(),
      v.description('Service-specific configuration (e.g., event types, filters)'),
    ),
    summary: v.optional(
      v.pipe(v.nullable(v.string()), v.description('Short summary to be displayed when listed')),
    ),
    enabled: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "Whether the trigger starts a job when it fires. Honoured on create only, so a trigger can be registered already paused; an update ignores it and setenabled is the only way to change an existing trigger's state. Defaults to true.",
        ),
      ),
    ),
    connection_path: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          "Path of the connection the trigger acts through. Honoured on create only; an update keeps the trigger's connection. When omitted on create, the caller's only usable connection for the service is used.",
        ),
      ),
    ),
  }),
  v.description('Data for creating or updating a native trigger'),
)

export type NativeTriggerData = v.InferOutput<typeof NativeTriggerDataSchema>

export const NativeTriggerConnectionSchema = v.pipe(
  v.object({
    path: v.pipe(
      v.string(),
      v.description('Path of the resource and variable holding the connection'),
    ),
    owner: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'Username of whoever connected the account, when the caller can read its resource',
        ),
      ),
    ),
    workspace: v.pipe(
      v.boolean(),
      v.description('Whether this is the workspace connection, which every member may use'),
    ),
    scopes: v.optional(
      v.pipe(
        v.nullable(v.array(v.string())),
        v.description('Scopes the account was connected with; absent when unknown'),
      ),
    ),
    missing_scopes: v.optional(
      v.pipe(
        v.nullable(v.array(v.string())),
        v.description(
          "Scopes the service's triggers need that the account lacks; absent when unknown",
        ),
      ),
    ),
  }),
  v.description('An account connected for native triggers, stored as an OAuth resource'),
)

export type NativeTriggerConnection = v.InferOutput<typeof NativeTriggerConnectionSchema>

export const CreateTriggerResponseSchema = v.pipe(
  v.object({
    external_id: v.pipe(
      v.string(),
      v.description('The external ID of the created trigger from the external service'),
    ),
  }),
  v.description('Response returned when a native trigger is created'),
)

export type CreateTriggerResponse = v.InferOutput<typeof CreateTriggerResponseSchema>

export const SyncResultSchema = v.object({
  already_in_sync: v.boolean(),
  added_count: v.pipe(v.number(), v.integer()),
  added_triggers: v.array(v.string()),
  total_external: v.pipe(v.number(), v.integer()),
  total_windmill: v.pipe(v.number(), v.integer()),
})

export type SyncResult = v.InferOutput<typeof SyncResultSchema>

export const NextCloudEventTypeSchema = v.object({
  id: v.string(),
  name: v.string(),
  description: v.optional(v.string()),
  category: v.optional(v.string()),
  path: v.string(),
})

export type NextCloudEventType = v.InferOutput<typeof NextCloudEventTypeSchema>

export const GoogleCalendarEntrySchema = v.object({
  id: v.string(),
  summary: v.string(),
  primary: v.optional(v.boolean(), false),
})

export type GoogleCalendarEntry = v.InferOutput<typeof GoogleCalendarEntrySchema>

export const GoogleDriveFileSchema = v.object({
  id: v.string(),
  name: v.string(),
  mime_type: v.string(),
  is_folder: v.optional(v.boolean(), false),
})

export type GoogleDriveFile = v.InferOutput<typeof GoogleDriveFileSchema>

export const GoogleDriveFilesResponseSchema = v.object({
  files: v.array(GoogleDriveFileSchema),
  next_page_token: v.optional(v.string()),
})

export type GoogleDriveFilesResponse = v.InferOutput<typeof GoogleDriveFilesResponseSchema>

export const SharedDriveEntrySchema = v.object({ id: v.string(), name: v.string() })

export type SharedDriveEntry = v.InferOutput<typeof SharedDriveEntrySchema>

export const GithubRepoEntrySchema = v.object({
  full_name: v.string(),
  name: v.string(),
  owner: v.string(),
  private: v.boolean(),
})

export type GithubRepoEntry = v.InferOutput<typeof GithubRepoEntrySchema>

export const HubProjectSlugSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^[a-z0-9][a-z0-9-]*[a-z0-9]$/),
    v.minCodePoints(3),
    v.maxCodePoints(50),
  ),
  v.description(
    'hub project slug (3-50 chars, lowercase alphanumeric and hyphens, no leading/trailing hyphen)',
  ),
)

export type HubProjectSlug = v.InferOutput<typeof HubProjectSlugSchema>

export const PublishDraftBodySchema = v.object({
  slug: HubProjectSlugSchema,
  name: v.string(),
  summary: v.string(),
  readme: v.optional(v.string()),
})

export type PublishDraftBody = v.InferOutput<typeof PublishDraftBodySchema>

export const PublishScriptBodySchema = v.object({
  summary: v.string(),
  app: v.string(),
  description: v.optional(v.string()),
  kind: v.optional(v.string()),
  content: v.string(),
  language: v.string(),
  schema: v.optional(v.object({})),
  lockfile: v.optional(v.string()),
  path: v.optional(v.string()),
  source_path: v.optional(v.string()),
  project_slug: HubProjectSlugSchema,
})

export type PublishScriptBody = v.InferOutput<typeof PublishScriptBodySchema>

export const PublishFlowInnerSchema = v.object({
  summary: v.string(),
  description: v.optional(v.string()),
  value: v.object({}),
  schema: v.optional(v.object({})),
})

export type PublishFlowInner = v.InferOutput<typeof PublishFlowInnerSchema>

export const PublishFlowBodySchema = v.object({
  flow: PublishFlowInnerSchema,
  apps: v.array(v.string()),
  path: v.optional(v.string()),
  source_path: v.optional(v.string()),
  project_slug: HubProjectSlugSchema,
})

export type PublishFlowBody = v.InferOutput<typeof PublishFlowBodySchema>

export const PublishAppBodySchema = v.object({
  app: v.object({}),
  apps: v.array(v.string()),
  description: v.optional(v.string()),
  summary: v.string(),
  path: v.optional(v.string()),
  source_path: v.optional(v.string()),
  project_slug: HubProjectSlugSchema,
})

export type PublishAppBody = v.InferOutput<typeof PublishAppBodySchema>

export const PublishRawAppBodySchema = v.object({
  raw: v.string(),
  apps: v.array(v.string()),
  description: v.optional(v.string()),
  summary: v.string(),
  path: v.optional(v.string()),
  source_path: v.optional(v.string()),
  project_slug: HubProjectSlugSchema,
})

export type PublishRawAppBody = v.InferOutput<typeof PublishRawAppBodySchema>

export const RecordingBodySchema = v.object({
  recording: v.optional(v.object({})),
  project_slug: HubProjectSlugSchema,
})

export type RecordingBody = v.InferOutput<typeof RecordingBodySchema>

export const PipelineRecordingBodySchema = v.partial(v.object({ recording: v.object({}) }))

export type PipelineRecordingBody = v.InferOutput<typeof PipelineRecordingBodySchema>

export const ProjectLogoBodySchema = v.object({
  logo: v.pipe(
    v.nullable(
      v.object({
        b64: v.pipe(
          v.string(),
          v.description('base64-encoded image bytes (decoded size max 512KB)'),
        ),
        mime: v.picklist(['image/png', 'image/svg+xml']),
      }),
    ),
    v.description("the logo to set, or null to clear the project's current logo"),
  ),
})

export type ProjectLogoBody = v.InferOutput<typeof ProjectLogoBodySchema>

export const PublishResourceTypeBodySchema = v.object({
  name: v.string(),
  schema: v.optional(v.object({})),
  description: v.optional(v.string()),
  project_slug: HubProjectSlugSchema,
})

export type PublishResourceTypeBody = v.InferOutput<typeof PublishResourceTypeBodySchema>

export const PublishResourceBodySchema = v.object({ path: v.string(), resource_type: v.string() })

export type PublishResourceBody = v.InferOutput<typeof PublishResourceBodySchema>

export const PublishResourcesBodySchema = v.object({
  resources: v.array(PublishResourceBodySchema),
  project_slug: HubProjectSlugSchema,
})

export type PublishResourcesBody = v.InferOutput<typeof PublishResourcesBodySchema>

export const PublishTriggerBodySchema = v.object({
  path: v.string(),
  kind: v.string(),
  summary: v.optional(v.nullable(v.string())),
  description: v.optional(v.nullable(v.string())),
  config: v.object({}),
  script_ask_id: v.optional(
    v.nullable(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
  ),
  flow_id: v.optional(
    v.nullable(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
  ),
})

export type PublishTriggerBody = v.InferOutput<typeof PublishTriggerBodySchema>

export const PublishTriggersBodySchema = v.object({
  triggers: v.array(PublishTriggerBodySchema),
  project_slug: HubProjectSlugSchema,
})

export type PublishTriggersBody = v.InferOutput<typeof PublishTriggersBodySchema>

export const PublishMigrationBodySchema = v.pipe(
  v.object({
    datatable_name: v.string(),
    sql: v.string(),
    sql_down: v.optional(
      v.pipe(v.string(), v.description('defaults to an empty string when omitted')),
    ),
    enabled: v.boolean(),
  }),
  v.description('one best-effort data table migration attached to a project (per data table)'),
)

export type PublishMigrationBody = v.InferOutput<typeof PublishMigrationBodySchema>

export const PublishMigrationsBodySchema = v.object({
  migrations: v.array(PublishMigrationBodySchema),
  project_slug: HubProjectSlugSchema,
})

export type PublishMigrationsBody = v.InferOutput<typeof PublishMigrationsBodySchema>

export const GetDraftParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const IncludeDraftOnlyParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const IdParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const DangerouslyRevealSecretsParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const WorkspaceIdParamsSchema = v.string()
export const SkipCiTestsParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const TablePreviewS3ResourcePathParamsSchema = v.string()
export const TablePreviewCsvHasHeaderParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const TablePreviewFiltersParamsSchema = v.string()
export const HubPublishFolderParamsSchema = v.string()
export const PublicationNameParamsSchema = v.string()
export const VersionIdParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
  v.metadata({ type: 'number' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.finite(),
)
export const TokenParamsSchema = v.string()
export const AccountIdParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const ClientNameParamsSchema = v.string()
export const ScriptPathParamsSchema = v.string()
export const ScriptHashParamsSchema = v.string()
export const JobIdParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)
export const PathParamsSchema = v.string()
export const GcpProjectIdParamsSchema = v.string()
export const S3SigParamsSchema = v.string()
export const S3ExpParamsSchema = v.string()
export const CustomPathParamsSchema = v.string()
export const SdkConsentParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const PathIdParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const PathVersionParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const NameParamsSchema = v.string()
export const PageParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const PerPageParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const JobTriggerKindParamsSchema = v.string()
export const OrderDescParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const CreatedByParamsSchema = v.string()
export const LabelParamsSchema = v.string()
export const WorkerParamsSchema = v.string()
export const ParentJobParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)
export const WorkerTagParamsSchema = v.string()
export const CacheTtlParamsSchema = v.string()
export const RunRetryParamsSchema = v.string()
export const NewJobIdParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)
export const IncludeHeaderParamsSchema = v.string()
export const QueueLimitParamsSchema = v.string()
export const SkipPreprocessorParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const PayloadParamsSchema = v.string()
export const ScriptStartPathParamsSchema = v.string()
export const SchedulePathParamsSchema = v.string()
export const TriggerPathParamsSchema = v.string()
export const ScriptExactPathParamsSchema = v.string()
export const ScriptExactHashParamsSchema = v.string()
export const CreatedBeforeParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const CreatedAfterParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const StartedBeforeParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const StartedAfterParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const BeforeParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const CompletedBeforeParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const CompletedAfterParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const CreatedAfterQueueParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const CreatedBeforeQueueParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const SuccessParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const ScheduledForBeforeNowParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const SuspendedParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const RunningParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const AllowWildcardsParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const ArgsFilterParamsSchema = v.string()
export const TagParamsSchema = v.string()
export const ResultFilterParamsSchema = v.string()
export const AfterParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const UsernameParamsSchema = v.string()
export const OperationParamsSchema = v.string()
export const ResourceNameParamsSchema = v.string()
export const ActionKindParamsSchema = v.picklist(['Create', 'Update', 'Delete', 'Execute'])
export const JobKindsParamsSchema = v.string()
export const RunnableIdParamsSchema = v.string()
export const RunnableTypeQueryParamsSchema = RunnableTypeSchema
export const InputIdParamsSchema = v.string()
export const GetStartedParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const ConcurrencyIdParamsSchema = v.string()
export const RunnableKindParamsSchema = v.picklist(['script', 'flow'])

export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
export const CookieAuthSecurityScheme = { type: 'apiKey', in: 'cookie', name: 'token' }

export const getVersionHandler = defineHandler({})

export const getClientIpHandler = defineHandler({})

export const getHealthStatusHandler = defineHandler({
  query: v.object({
    force: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: HealthStatusResponseSchema,
})

export const getHealthDetailedHandler = defineHandler({ response: DetailedHealthResponseSchema })

export const getUptodateHandler = defineHandler({})

export const getEeLicenseHandler = defineHandler({})

export const getDocsSearchHandler = defineHandler({
  query: v.object({ query: v.string() }),
  response: v.object({
    text: v.pipe(v.string(), v.description('Model-ready rendering of the results')),
    results: v.array(
      v.object({
        url: v.string(),
        title: v.string(),
        score: v.pipe(v.number(), v.integer()),
        snippets: v.array(v.string()),
      }),
    ),
  }),
})

export const getDocsPageHandler = defineHandler({
  query: v.object({ url: v.string(), section: v.optional(v.string()) }),
  response: v.object({ text: v.string(), source_url: v.string() }),
})

export const getOpenapiYamlHandler = defineHandler({})

export const getWWorkspaceAuditGetIdHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: AuditLogSchema,
})

export const getWWorkspaceAuditListHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      before: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      after: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      username: v.string(),
      operation: v.string(),
      operations: v.string(),
      exclude_operations: v.string(),
      resource: v.string(),
      action_kind: v.picklist(['Create', 'Update', 'Delete', 'Execute']),
      before_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      before_id_timestamp: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      all_workspaces: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      job_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  response: v.array(AuditLogSchema),
})

export const getWWorkspaceTrashListHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(
    v.object({
      item_kind: v.string(),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(TrashItemSchema),
})

export const getWWorkspaceTrashGetIdHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: TrashItemWithDataSchema,
})

export const postWWorkspaceTrashRestoreIdHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const deleteWWorkspaceTrashDeleteIdHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const postWWorkspaceTrashEmptyHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
})

export const getWWorkspaceUsersGetUsernameHandler = defineHandler({
  param: v.object({ workspace: v.string(), username: v.string() }),
  response: UserSchema,
})

export const postWWorkspaceUsersUpdateUsernameHandler = defineHandler({
  param: v.object({ workspace: v.string(), username: v.string() }),
  json: EditWorkspaceUserSchema,
})

export const getWWorkspaceUsersIsOwnerPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  response: v.boolean(),
})

export const deleteWWorkspaceUsersDeleteUsernameHandler = defineHandler({
  param: v.object({ workspace: v.string(), username: v.string() }),
})

export const getWWorkspaceUsersOffboardPreviewUsernameHandler = defineHandler({
  param: v.object({ workspace: v.string(), username: v.string() }),
  response: OffboardPreviewSchema,
})

export const postWWorkspaceUsersOffboardUsernameHandler = defineHandler({
  param: v.object({ workspace: v.string(), username: v.string() }),
  json: OffboardRequestSchema,
  response: OffboardResponseSchema,
})

export const postWWorkspaceUsersConvertToGroupUsernameHandler = defineHandler({
  param: v.object({ workspace: v.string(), username: v.string() }),
})

export const getWWorkspaceWorkspacesGetAsSuperadminHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  response: WorkspaceSchema,
})

export const postWWorkspaceWorkspacesCreateWorkspaceForkBranchHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: CreateWorkspaceForkSchema,
  response: v.array(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
})

export const postWWorkspaceWorkspacesCreateForkHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(
    v.object({
      background: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: CreateWorkspaceForkSchema,
})

export const getWWorkspaceWorkspacesForkCreationStatusCreationIdHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    creation_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.object({
    status: v.picklist(['running', 'completed', 'failed']),
    step: v.optional(
      v.pipe(v.string(), v.description('the part of the copy a running fork is in')),
    ),
    error: v.optional(v.string()),
  }),
})

export const postWWorkspaceWorkspacesAttachDevWorkspaceHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.object({
    dev_workspace_id: v.string(),
    lock_prod_deploy: v.optional(v.boolean()),
    lock_prod_forking: v.optional(v.boolean()),
    dev_workspace_label: v.optional(
      v.pipe(
        v.picklist(['dev', 'qa', 'test', 'uat', 'staging', 'demo', 'sandbox', 'preprod']),
        v.description(
          "Environment label; also names the branch the dev workspace deploys to. Omitted defaults to 'dev'",
        ),
      ),
    ),
  }),
})

export const postWWorkspaceWorkspacesDetachDevWorkspaceHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.object({ dev_workspace_id: v.string() }),
})

export const getWWorkspaceWorkspacesGetDevWorkspaceHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  response: v.nullable(
    v.object({
      id: v.string(),
      name: v.string(),
      dev_workspace_label: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description("Environment label, e.g. 'dev' or 'staging'; null defaults to 'dev'"),
        ),
      ),
    }),
  ),
})

export const getWWorkspaceUsersWhoamiHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  response: UserSchema,
})

export const postWWorkspaceGithubAppTokenHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.object({ job_token: v.string() }),
  response: v.object({ token: v.string() }),
})

export const getWWorkspaceGithubAppRepoArchivePathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  query: v.partial(v.object({ ref: v.string() })),
})

export const postWWorkspaceGithubAppInstallFromWorkspaceHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.object({
    source_workspace_id: v.pipe(
      v.string(),
      v.description('The ID of the workspace containing the installation to copy'),
    ),
    installation_id: v.pipe(v.number(), v.description('The ID of the GitHub installation to copy')),
  }),
})

export const deleteWWorkspaceGithubAppInstallationInstallationIdHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    installation_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const getWWorkspaceGithubAppExportInstallationIdHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    installationId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(v.object({ jwt_token: v.string() })),
})

export const postWWorkspaceGithubAppImportHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.object({ jwt_token: v.string() }),
})

export const postWWorkspaceGitSyncGitlabProjectsHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.object({
    base_url: v.pipe(v.string(), v.description('The GitLab instance, e.g. https://gitlab.com')),
    token: v.pipe(
      v.string(),
      v.description(
        'A project access token with the api scope, or a group token that reaches the project',
      ),
    ),
    search: v.optional(
      v.pipe(v.string(), v.description('Narrow the list to projects matching this text')),
    ),
  }),
  response: v.array(GitlabProjectSchema),
})

export const getWWorkspaceGitSyncCredentialOriginHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.object({ path: v.string() }),
  response: v.partial(
    v.object({ origin: v.picklist(['held', 'borrowed']), provider: v.literal('gitlab') }),
  ),
})

export const postWWorkspaceGitSyncCredentialHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.object({
    repo_url: v.pipe(
      v.string(),
      v.description(
        'The repository the credential is for, and the key it is stored under. It is served for this repository and no other, so repointing a resource elsewhere cannot carry the token along.',
      ),
    ),
    token: v.pipe(v.string(), v.description('The access token, as pasted')),
  }),
})

export const postWWorkspaceGithubAppGhesInstallationCallbackHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.object({
    installation_id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The GitHub App installation ID from GHES'),
    ),
  }),
})

export const postWWorkspaceWorkspacesInviteUserHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.object({
    email: v.string(),
    is_admin: v.boolean(),
    operator: v.optional(
      v.pipe(v.boolean(), v.description('Legacy role selector, true for the `operator` role.')),
    ),
    role: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The workspace role to give, one of the workspace's roles. Wins over `operator`.",
        ),
      ),
    ),
    parent_workspace_id: v.optional(v.nullable(v.string())),
  }),
})

export const postWWorkspaceWorkspacesAddUserHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.object({
    email: v.string(),
    is_admin: v.boolean(),
    username: v.optional(v.string()),
    operator: v.optional(
      v.pipe(v.boolean(), v.description('Legacy role selector, true for the `operator` role.')),
    ),
    role: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The workspace role to give, one of the workspace's roles. Wins over `operator`.",
        ),
      ),
    ),
  }),
})

export const postWWorkspaceWorkspacesCreateServiceAccountHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.object({
    username: v.string(),
    is_admin: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Grant the service account workspace admin. Defaults to false. Cannot be combined with operator=true.',
        ),
      ),
    ),
    operator: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Make the service account an operator. Defaults to true for backward compatibility. Set to false to count as a developer (1 seat) instead of 0.5 seat.',
        ),
      ),
    ),
    add_to_deployers: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Add the service account to the workspace `wm_deployers` group on creation. Recommended when the account will be used as a CLI sync / CI deploy identity so it can deploy on behalf of other users.',
        ),
      ),
    ),
  }),
})

export const postWWorkspaceUsersImpersonateServiceAccountHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.object({ username: v.string() }),
})

export const postWWorkspaceUsersExitImpersonationHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.object({ token: v.string() }),
})

export const postWWorkspaceWorkspacesDeleteInviteHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.object({ email: v.string(), is_admin: v.boolean(), operator: v.boolean() }),
})

export const postWWorkspaceWorkspacesArchiveHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
})

export const postWWorkspaceWorkspacesLeaveHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
})

export const getWWorkspaceWorkspacesGetWorkspaceNameHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
})

export const postWWorkspaceWorkspacesChangeWorkspaceNameHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.pipe(
    v.looseObject({ new_name: v.optional(v.string()) }),
    v.check((input) => ['username'].every((key) => key in input)),
  ),
})

export const postWWorkspaceWorkspacesChangeWorkspaceIdHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.pipe(
    v.looseObject({ new_id: v.optional(v.string()), new_name: v.optional(v.string()) }),
    v.check((input) => ['username'].every((key) => key in input)),
  ),
})

export const postWWorkspaceWorkspacesChangeWorkspaceColorHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.partial(v.object({ color: v.string() })),
})

export const getWWorkspaceUsersWhoisUsernameHandler = defineHandler({
  param: v.object({ workspace: v.string(), username: v.string() }),
  response: UserSchema,
})

export const postWWorkspaceWorkspacesOperatorSettingsHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: OperatorSettingsSchema,
})

export const getWWorkspaceWorkspacesRolesHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  response: WorkspaceRolesSchema,
})

export const postWWorkspaceWorkspacesRoleOverridesHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: RoleOverridesSchema,
})

export const getWWorkspaceWorkspacesCompareTargetWorkspaceIdHandler = defineHandler({
  param: v.object({ workspace: v.string(), target_workspace_id: v.string() }),
  response: WorkspaceComparisonSchema,
})

export const postWWorkspaceWorkspacesSeedFullDiffTargetWorkspaceIdHandler = defineHandler({
  param: v.object({ workspace: v.string(), target_workspace_id: v.string() }),
  response: v.object({
    candidates: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of candidate items the comparison will evaluate'),
    ),
    scanned_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
})

export const postWWorkspaceWorkspacesResetDiffTallyForkWorkspaceIdHandler = defineHandler({
  param: v.object({ workspace: v.string(), fork_workspace_id: v.string() }),
  response: v.any(),
})

export const getWWorkspaceWorkspacesListPendingInvitesHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  response: v.array(WorkspaceInviteSchema),
})

export const getWWorkspaceWorkspacesGetPublicSettingsHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  response: v.object({
    workspace_id: v.string(),
    slack_name: v.optional(v.string()),
    slack_team_id: v.optional(v.string()),
    teams_team_id: v.optional(v.string()),
    teams_team_name: v.optional(v.string()),
    teams_team_guid: v.optional(v.string()),
    large_file_storage: v.optional(LargeFileStorageSchema),
    datatable: v.optional(DataTableSettingsSchema),
    deploy_ui: v.optional(WorkspaceDeployUISettingsSchema),
    mute_critical_alerts: v.optional(v.boolean()),
    add_admins_and_developers_to_forks: v.pipe(
      v.boolean(),
      v.description(
        'Whether every new fork of this workspace starts with its admins and developers as members, keeping their role.',
      ),
    ),
  }),
})

export const getWWorkspaceWorkspacesGetSettingsHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  response: v.partial(
    v.object({
      workspace_id: v.string(),
      slack_name: v.string(),
      slack_team_id: v.string(),
      slack_command_script: v.string(),
      slack_oauth_client_id: v.string(),
      slack_oauth_client_secret: v.string(),
      teams_team_id: v.string(),
      teams_command_script: v.string(),
      teams_team_name: v.string(),
      teams_team_guid: v.string(),
      auto_invite: AutoInviteConfigSchema,
      plan: v.string(),
      customer_id: v.string(),
      webhook: v.string(),
      webhook_events: v.pipe(
        v.array(WorkspaceWebhookEventTypeSchema),
        v.description('event types the webhook is sent; absent sends every event'),
      ),
      ai_config: AIConfigSchema,
      error_handler: ErrorHandlerConfigSchema,
      success_handler: SuccessHandlerConfigSchema,
      variable_expiration_handler: VariableExpirationHandlerConfigSchema,
      large_file_storage: LargeFileStorageSchema,
      ducklake: DucklakeSettingsSchema,
      dbt_warehouses: DbtWarehousesSchema,
      datatable: DataTableSettingsSchema,
      git_sync: WorkspaceGitSyncSettingsSchema,
      deploy_ui: WorkspaceDeployUISettingsSchema,
      default_app: v.string(),
      default_scripts: WorkspaceDefaultScriptsSchema,
      mute_critical_alerts: v.boolean(),
      color: v.string(),
      operator_settings: OperatorSettingsSchema,
      public_app_execution_limit_per_minute: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Rate limit for public app executions per minute per server. NULL or 0 means disabled.',
        ),
      ),
      error_handler_fallback_to_instance_alerts: v.pipe(
        v.boolean(),
        v.description(
          'Report failed jobs to the instance critical alert channels when no workspace error handler is set.',
        ),
      ),
      guest_jwt_public_key: v.pipe(
        v.string(),
        v.description(
          'PEM public key a guest JWT (`jwt_guest_`) is verified against for this workspace. Mutually exclusive with `guest_jwt_jwks_url`.',
        ),
      ),
      guest_jwt_jwks_url: v.pipe(
        v.string(),
        v.description(
          'JWKS URL a guest JWT (`jwt_guest_`) is verified against for this workspace. Mutually exclusive with `guest_jwt_public_key`.',
        ),
      ),
      add_admins_and_developers_to_forks: v.pipe(
        v.boolean(),
        v.description(
          'Whether every new fork of this workspace starts with its admins and developers as members, keeping their role.',
        ),
      ),
    }),
  ),
})

export const getWWorkspaceWorkspacesGetDeployToHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  response: v.partial(v.object({ deploy_to: v.string() })),
})

export const getWWorkspaceRemoteDeployTargetHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  response: RemoteDeployStatusSchema,
})

export const postWWorkspaceRemoteDeployTargetHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.partial(v.object({ target: RemoteDeployTargetSchema })),
})

export const postWWorkspaceRemoteDeployConnectHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.object({ token: v.string(), target: RemoteDeployTargetSchema }),
  response: RemoteDeployConnectionSchema,
})

export const postWWorkspaceRemoteDeployDisconnectHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
})

export const getWWorkspaceWorkspacesIsPremiumHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  response: v.boolean(),
})

export const getWWorkspaceWorkspacesBillableSeatsHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  response: v.object({
    developers: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "Omitted when the seats counted are another workspace's, as they are for a fork resolving to its billing root.",
        ),
      ),
    ),
    operators: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "Omitted when the seats counted are another workspace's, as they are for a fork resolving to its billing root.",
        ),
      ),
    ),
    service_accounts: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "Enabled service accounts, half a seat each like operators. Omitted when the seats counted are another workspace's, as they are for a fork resolving to its billing root.",
        ),
      ),
    ),
    seats: v.pipe(v.number(), v.integer()),
  }),
})

export const getWWorkspaceWorkspacesPremiumInfoHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(
    v.object({
      skip_subscription_fetch: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.object({
    premium: v.boolean(),
    usage: v.optional(v.number()),
    owner: v.string(),
    status: v.optional(v.string()),
    is_past_due: v.boolean(),
    is_canceled: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'the team plan was canceled this month; it stays premium until the month ends, capped at max_tolerated_executions',
        ),
      ),
    ),
    max_tolerated_executions: v.optional(v.number()),
  }),
})

export const getWWorkspaceWorkspacesThresholdAlertHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  response: v.partial(
    v.object({
      threshold_alert_amount: v.number(),
      last_alert_sent: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
})

export const postWWorkspaceWorkspacesThresholdAlertHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.partial(v.object({ threshold_alert_amount: v.number() })),
})

export const postWWorkspaceWorkspacesRebuildDependencyMapHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
})

export const getWWorkspaceWorkspacesGetDependentsImportedPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), imported_path: v.string() }),
  response: v.array(DependencyDependentSchema),
})

export const getWWorkspaceWorkspacesGetImportsImporterPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), importer_path: v.string() }),
  response: v.array(v.string()),
})

export const postWWorkspaceWorkspacesGetDependentsAmountsHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.array(v.string()),
  response: v.array(DependentsAmountSchema),
})

export const getWWorkspaceWorkspacesGetDependencyMapHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  response: v.array(DependencyMapSchema),
})

export const postWWorkspaceWorkspacesEditSlackCommandHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.partial(v.object({ slack_command_script: v.string() })),
})

export const getWWorkspaceWorkspacesSlackOauthConfigHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  response: v.partial(
    v.object({
      slack_oauth_client_id: v.nullable(v.string()),
      slack_oauth_client_secret: v.pipe(
        v.nullable(v.string()),
        v.description('Masked with *** if set'),
      ),
      slack_signing_secret: v.pipe(v.nullable(v.string()), v.description('Masked with *** if set')),
    }),
  ),
})

export const postWWorkspaceWorkspacesSlackOauthConfigHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.object({ slack_oauth_client_id: v.string(), slack_oauth_client_secret: v.string() }),
})

export const deleteWWorkspaceWorkspacesSlackOauthConfigHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
})

export const postWWorkspaceWorkspacesSlackSigningSecretHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.partial(v.object({ slack_signing_secret: v.nullable(v.string()) })),
})

export const postWWorkspaceWorkspacesEditTeamsCommandHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.partial(v.object({ slack_command_script: v.string() })),
})

export const getWWorkspaceWorkspacesAvailableTeamsIdsHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(v.object({ search: v.string(), next_link: v.string() })),
  response: v.partial(
    v.object({
      teams: v.array(v.partial(v.object({ team_name: v.string(), team_id: v.string() }))),
      total_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total number of teams across all pages'),
      ),
      per_page: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of teams per page (configurable via TEAMS_PER_PAGE env var)'),
      ),
      next_link: v.pipe(
        v.nullable(v.string()),
        v.description('URL to fetch next page of results. Null if no more pages.'),
      ),
    }),
  ),
})

export const getWWorkspaceWorkspacesAvailableTeamsChannelsHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.object({ team_id: v.string() }),
  response: v.partial(
    v.object({
      channels: v.array(v.partial(v.object({ channel_name: v.string(), channel_id: v.string() }))),
      total_count: v.pipe(v.number(), v.integer()),
    }),
  ),
})

export const postWWorkspaceWorkspacesConnectTeamsHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.partial(v.object({ team_id: v.string(), team_name: v.string() })),
})

export const postWWorkspaceWorkspacesConnectSlackHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.object({
    bot_token: v.pipe(
      v.string(),
      v.description('xoxb-... bot token obtained at api.slack.com/apps'),
    ),
    team_id: v.string(),
    team_name: v.string(),
  }),
})

export const postWWorkspaceWorkspacesRunSlackMessageTestJobHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.partial(
    v.object({ hub_script_path: v.string(), channel: v.string(), test_msg: v.string() }),
  ),
})

export const postWWorkspaceWorkspacesRunTeamsMessageTestJobHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.partial(
    v.object({ hub_script_path: v.string(), channel: v.string(), test_msg: v.string() }),
  ),
})

export const postWWorkspaceWorkspacesEditAutoInviteHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.partial(
    v.object({
      operator: v.boolean(),
      role: v.pipe(
        v.string(),
        v.description(
          "The workspace role to give, one of the workspace's roles. Wins over `operator`.",
        ),
      ),
      invite_all: v.boolean(),
      auto_add: v.boolean(),
    }),
  ),
})

export const postWWorkspaceWorkspacesEditInstanceGroupsHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.partial(
    v.object({ groups: v.array(v.string()), roles: v.record(v.string(), v.string()) }),
  ),
})

export const postWWorkspaceWorkspacesEditWebhookHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.partial(
    v.object({
      webhook: v.pipe(
        v.string(),
        v.description('the URL to POST events to. Omitted or empty removes the webhook.'),
      ),
      events: v.pipe(
        v.nullable(v.array(WorkspaceWebhookEventTypeSchema)),
        v.description(
          'event types to send, at least one. Omitted keeps the stored filter, null sends every event.\n',
        ),
      ),
    }),
  ),
})

export const postWWorkspaceWorkspacesEditCopilotConfigHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: AIConfigSchema,
  response: v.object({
    effective_ai_config: AIConfigSchema,
    has_instance_ai_config: v.boolean(),
    uses_instance_ai_config: v.boolean(),
    instance_ai_summary: v.optional(InstanceAISummarySchema),
  }),
})

export const getWWorkspaceWorkspacesSettingsDocumentHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(v.object({ secrets: v.picklist(['redacted', 'encrypted']) })),
  response: v.any(),
})

export const postWWorkspaceWorkspacesSettingsDocumentHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.object({
    document: v.pipe(
      v.any(),
      v.description(
        'The settings to apply, in the layout of the document. A secret given as `__SENSITIVE_AND_UNCHANGED__` keeps its stored value; one prefixed with `$encrypted:` is decrypted with the workspace key.',
      ),
    ),
    replace: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Clear the settings `wmill sync push` clears when settings.yaml omits them. Otherwise a setting the document omits is left as it is.',
        ),
      ),
    ),
    dry_run: v.optional(
      v.pipe(v.boolean(), v.description('Only compute the changes, without applying them.')),
    ),
  }),
  response: v.object({
    changes: v.array(v.object({ key: v.string(), before: v.any(), after: v.any() })),
    applied: v.boolean(),
    warnings: v.optional(v.array(v.string())),
  }),
})

export const getWWorkspaceWorkspacesGetCopilotSettingsStateHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  response: v.object({
    has_instance_ai_config: v.boolean(),
    uses_instance_ai_config: v.boolean(),
    instance_ai_summary: v.optional(InstanceAISummarySchema),
  }),
})

export const getWWorkspaceWorkspacesGetCopilotInfoHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  response: AIConfigSchema,
})

export const postWWorkspaceWorkspacesEditErrorHandlerHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: EditErrorHandlerSchema,
})

export const postWWorkspaceWorkspacesEditVariableExpirationHandlerHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: EditVariableExpirationHandlerSchema,
})

export const postWWorkspaceWorkspacesEditSuccessHandlerHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: EditSuccessHandlerSchema,
})

export const postWWorkspaceWorkspacesEditLargeFileStorageConfigHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.partial(v.object({ large_file_storage: LargeFileStorageSchema })),
  response: v.any(),
})

export const postWWorkspaceWorkspacesEditDbtWarehousesHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.partial(v.object({ dbt_warehouses: DbtWarehousesSchema })),
  response: v.any(),
})

export const postWWorkspaceDbtRunProgressHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.array(
    v.object({
      asset_path: v.string(),
      status: v.string(),
      row_count: v.optional(v.pipe(v.number(), v.integer())),
      error: v.optional(v.string()),
    }),
  ),
})

export const getWWorkspaceDbtWarehouseNameHandler = defineHandler({
  param: v.object({ workspace: v.string(), name: v.string() }),
  response: DbtWarehouseConnectionSchema,
})

export const getWWorkspaceDbtWarehouseExistsNameHandler = defineHandler({
  param: v.object({ workspace: v.string(), name: v.string() }),
})

export const getWWorkspaceWorkspacesListDucklakesHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  response: v.array(v.string()),
})

export const getWWorkspaceDataMetricsListHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(
    v.object({
      table: v.string(),
      path_prefix: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      cursor_table: v.string(),
      cursor_kind: v.string(),
      cursor_name: v.string(),
      cursor_script: v.string(),
    }),
  ),
  response: v.object({
    metrics: v.array(DataMetricSchema),
    next_cursor: v.optional(
      v.pipe(
        v.object({
          table_path: v.string(),
          kind: v.string(),
          name: v.string(),
          script_path: v.string(),
        }),
        v.description(
          'Present when more rows may follow: pass its fields back as the `cursor_*` params. Absent means the catalog is exhausted.\n',
        ),
      ),
    ),
  }),
})

export const getWWorkspaceWorkspacesListDatatablesHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  response: v.array(
    v.object({
      name: v.string(),
      resource_type: v.picklist(['postgres', 'instance', 'external_instance']),
      resource_path: v.string(),
      governing_workspace_id: v.optional(v.string()),
      database_workspace_id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The workspace owning the database this entry points at, when it is not this workspace.',
          ),
        ),
      ),
      permissioned: v.boolean(),
    }),
  ),
})

export const getWWorkspaceWorkspacesDatatablePermissionsDatatableNameHandler = defineHandler({
  param: v.object({ workspace: v.string(), datatable_name: v.string() }),
  response: DatatablePermissionsSchema,
})

export const postWWorkspaceWorkspacesDatatablePermissionsDatatableNameHandler = defineHandler({
  param: v.object({ workspace: v.string(), datatable_name: v.string() }),
  json: v.object({
    permissioned: v.boolean(),
    default_role: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The id of one of `roles`, `admin` (the default), or `$none` for no default role: a connection that names no role then holds its viewer's roles only.",
        ),
      ),
    ),
    roles: v.optional(v.array(DatatableRoleTenantsSchema)),
  }),
})

export const getWWorkspaceWorkspacesDatatableAclDatatableNameHandler = defineHandler({
  param: v.object({ workspace: v.string(), datatable_name: v.string() }),
  query: v.object({
    kind: v.picklist(['database', 'schema', 'table']),
    schema: v.optional(v.string()),
    table: v.optional(v.string()),
  }),
  response: DatatableAclInfoSchema,
})

export const postWWorkspaceWorkspacesDatatableAclDatatableNamePlanHandler = defineHandler({
  param: v.object({ workspace: v.string(), datatable_name: v.string() }),
  json: AclChangeRequestSchema,
  response: AclPlanSchema,
})

export const postWWorkspaceWorkspacesDatatableAclDatatableNameApplyHandler = defineHandler({
  param: v.object({ workspace: v.string(), datatable_name: v.string() }),
  json: AclChangeRequestSchema,
})

export const getWWorkspaceWorkspacesDatatableUsableRolesDatatableNameHandler = defineHandler({
  param: v.object({ workspace: v.string(), datatable_name: v.string() }),
  response: v.object({
    permissioned: v.boolean(),
    roles: v.array(v.string()),
    default_role: v.string(),
  }),
})

export const getWWorkspaceWorkspacesListDatatableSchemasHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  response: v.array(DataTableSchemaSchema),
})

export const getWWorkspaceWorkspacesTestDatatableConnectionDatatableNameHandler = defineHandler({
  param: v.object({ workspace: v.string(), datatable_name: v.string() }),
  response: v.object({
    user: v.string(),
    schema: v.nullable(v.string()),
    can_create_table: v.boolean(),
    can_create_schema: v.boolean(),
    migrations_table_exists: v.boolean(),
    suggested_grants: v.array(v.string()),
    suggested_search_path: v.optional(v.string()),
  }),
})

export const getWWorkspaceWorkspacesListDatatableTablesHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(
    v.object({ datatable_name: v.string(), role_for: v.string(), role: v.string() }),
  ),
  response: v.array(DataTableTablesSchema),
})

export const getWWorkspaceWorkspacesGetDatatableTableSchemaHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.object({
    datatable_name: v.string(),
    schema_name: v.string(),
    table_name: v.string(),
    role: v.optional(v.string()),
  }),
  response: DataTableTableSchemaSchema,
})

export const postWWorkspaceWorkspacesEditDucklakeConfigHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.object({ settings: DucklakeSettingsSchema }),
  response: v.any(),
})

export const postWWorkspaceWorkspacesEditDatatableConfigHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.object({
    settings: DataTableSettingsSchema,
    renames: v.optional(
      v.pipe(
        v.array(v.object({ from: v.string(), to: v.string() })),
        v.description('data tables renamed in this save, so their migrations cascade'),
      ),
    ),
    deleted_datatables: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('data tables removed in this save, so their migrations are deleted'),
      ),
    ),
  }),
  response: v.partial(
    v.object({
      stranded_references: v.pipe(
        v.array(v.object({ workspace_id: v.string(), datatable: v.string() })),
        v.description(
          'Data tables in other workspaces that were governed by one this save deleted and no longer resolve.',
        ),
      ),
    }),
  ),
})

export const postWWorkspaceWorkspacesRunDatatableMigrationsDatatableNameHandler = defineHandler({
  param: v.object({ workspace: v.string(), datatable_name: v.string() }),
  query: v.partial(
    v.object({
      up_to: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      only: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      schema: v.string(),
    }),
  ),
  response: v.object({
    applied: v.array(
      v.object({
        version: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        name: v.string(),
      }),
    ),
  }),
})

export const postWWorkspaceWorkspacesRollbackDatatableMigrationsDatatableNameHandler =
  defineHandler({
    param: v.object({ workspace: v.string(), datatable_name: v.string() }),
    query: v.partial(
      v.object({
        only: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    response: v.object({
      rolled_back: v.array(
        v.object({
          version: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          name: v.string(),
        }),
      ),
    }),
  })

export const getWWorkspaceWorkspacesListDatatableMigrationsHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  response: v.array(DatatableMigrationSchema),
})

export const getWWorkspaceWorkspacesDatatableMigrationsStatusDatatableNameHandler = defineHandler({
  param: v.object({ workspace: v.string(), datatable_name: v.string() }),
  response: v.object({
    enabled: v.boolean(),
    migrations: v.array(DatatableMigrationWithStatusSchema),
    error: v.optional(v.string()),
  }),
})

export const postWWorkspaceWorkspacesEnableDatatableMigrationsDatatableNameHandler = defineHandler({
  param: v.object({ workspace: v.string(), datatable_name: v.string() }),
})

export const postWWorkspaceWorkspacesDisableDatatableMigrationsDatatableNameHandler = defineHandler(
  { param: v.object({ workspace: v.string(), datatable_name: v.string() }) },
)

export const postWWorkspaceWorkspacesCreateDatatableMigrationDatatableNameHandler = defineHandler({
  param: v.object({ workspace: v.string(), datatable_name: v.string() }),
  json: v.object({ name: v.string(), code_up: v.string(), code_down: v.optional(v.string()) }),
  response: DatatableMigrationSchema,
})

export const deleteWWorkspaceWorkspacesDeleteDatatableMigrationDatatableNameTimestampHandler =
  defineHandler({
    param: v.object({
      workspace: v.string(),
      datatable_name: v.string(),
      timestamp: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  })

export const postWWorkspaceWorkspacesUpsertDatatableMigrationDatatableNameHandler = defineHandler({
  param: v.object({ workspace: v.string(), datatable_name: v.string() }),
  json: v.object({
    timestamp: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    name: v.string(),
    code_up: v.string(),
    code_down: v.optional(v.string()),
  }),
})

export const postWWorkspaceWorkspacesGenerateInitialDatatableMigrationDatatableNameHandler =
  defineHandler({
    param: v.object({ workspace: v.string(), datatable_name: v.string() }),
    response: DatatableMigrationSchema,
  })

export const postWWorkspaceWorkspacesCreatePgDatabaseHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.object({
    source: v.pipe(
      v.string(),
      v.description(
        "Datatable source to determine connection info: 'datatable://name' or '$res:path'",
      ),
    ),
    target_dbname: v.pipe(v.string(), v.description('Name for the new database')),
  }),
})

export const postWWorkspaceWorkspacesDropForkedDatatableDatabasesHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.object({ datatable_names: v.array(v.string()) }),
  response: v.array(v.string()),
})

export const postWWorkspaceWorkspacesDropForkedDucklakeNamespacesHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  response: v.array(v.string()),
})

export const postWWorkspaceWorkspacesImportPgDatabaseHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.object({
    source: v.pipe(v.string(), v.description("Source database: 'datatable://name' or '$res:path'")),
    target: v.pipe(v.string(), v.description("Target database: 'datatable://name' or '$res:path'")),
    target_dbname_override: v.optional(
      v.pipe(v.string(), v.description('Override the target database name')),
    ),
    fork_behavior: v.picklist(['schema_only', 'schema_and_data', 'keep_original']),
  }),
})

export const postWWorkspaceWorkspacesExportPgSchemaHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.object({
    source: v.pipe(v.string(), v.description("Source database: 'datatable://name' or '$res:path'")),
  }),
})

export const postWWorkspaceWorkspacesGetDatatableFullSchemaHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.object({
    source: v.pipe(v.string(), v.description("Source datatable, e.g. 'datatable://main'")),
  }),
  response: v.record(
    v.string(),
    v.record(
      v.string(),
      v.object({
        name: v.string(),
        columns: v.array(
          v.object({
            name: v.string(),
            datatype: v.string(),
            primary_key: v.optional(v.boolean()),
            default_value: v.optional(v.string()),
            nullable: v.optional(v.boolean()),
          }),
        ),
        foreign_keys: v.array(
          v.object({
            target_table: v.optional(v.string()),
            columns: v.array(
              v.partial(v.object({ source_column: v.string(), target_column: v.string() })),
            ),
            on_delete: v.string(),
            on_update: v.string(),
            fk_constraint_name: v.optional(v.string()),
          }),
        ),
        pk_constraint_name: v.optional(v.string()),
      }),
    ),
  ),
})

export const getWWorkspaceWorkspacesGitSyncEnabledHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  response: v.partial(
    v.object({
      enabled: v.boolean(),
      reason: v.nullable(v.string()),
      max_repos: v.nullable(v.pipe(v.number(), v.integer())),
      user_count: v.nullable(v.pipe(v.number(), v.integer())),
      max_users: v.nullable(v.pipe(v.number(), v.integer())),
    }),
  ),
})

export const getWWorkspaceWorkspacesGitSyncDeployModeHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(v.object({ branch: v.string() })),
  response: v.object({
    configured: v.pipe(
      v.boolean(),
      v.description('At least one git-sync repository is configured.'),
    ),
    deploy_on_push: v.pipe(
      v.boolean(),
      v.description(
        'True means a `git push` is confirmed to deploy via auto-pull: exactly one licensed, deliverable repository tracks the branch. False is *not confirmed* rather than a definite no — it also covers unlicensed, ambiguous (several repos track it), and conservative false-negatives; determine the deploy path another way (CI `git push`, or `wmill sync push`).',
      ),
    ),
  }),
})

export const postWWorkspaceWorkspacesEditGitSyncConfigHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.partial(v.object({ git_sync_settings: WorkspaceGitSyncSettingsSchema })),
  response: v.any(),
})

export const postWWorkspaceWorkspacesEditGitSyncRepositoryHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.object({
    git_repo_resource_path: v.pipe(
      v.string(),
      v.description('The resource path of the git repository to update'),
    ),
    repository: GitRepositorySettingsSchema,
  }),
  response: v.any(),
})

export const deleteWWorkspaceWorkspacesDeleteGitSyncRepositoryHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.object({
    git_repo_resource_path: v.pipe(
      v.string(),
      v.description('The resource path of the git repository to delete'),
    ),
  }),
  response: v.any(),
})

export const postWWorkspaceWorkspacesEditDeployUiConfigHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.partial(v.object({ deploy_ui_settings: WorkspaceDeployUISettingsSchema })),
  response: v.any(),
})

export const postWWorkspaceWorkspacesEditDefaultAppHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.partial(v.object({ default_app_path: v.string() })),
})

export const postWWorkspaceWorkspacesEditAddAdminsAndDevelopersToForksHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.object({ add_admins_and_developers_to_forks: v.boolean() }),
})

export const postWWorkspaceWorkspacesEditGuestJwtKeyHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.partial(
    v.object({
      public_key: v.pipe(v.string(), v.description('A PEM public key (RS or ES family).')),
      jwks_url: v.pipe(
        v.string(),
        v.description('A JWKS URL whose keys are fetched and refreshed.'),
      ),
    }),
  ),
})

export const getWWorkspaceWorkspacesGuestUsageHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  response: GuestUsageSchema,
})

export const getWWorkspaceWorkspacesDefaultScriptsHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  response: WorkspaceDefaultScriptsSchema,
})

export const postWWorkspaceWorkspacesDefaultScriptsHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: WorkspaceDefaultScriptsSchema,
})

export const postWWorkspaceWorkspacesSetEnvironmentVariableHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.object({
    name: v.pipe(
      v.string(),
      v.description(
        'Environment variable name. New names must be a plain JS identifier (matching ^[A-Za-z_$][A-Za-z0-9_$]*$) since the name is spliced into the NativeTS/Bun worker prologue; otherwise the request is rejected with 400. Existing names can still be updated regardless of shape.',
      ),
    ),
    value: v.optional(v.string()),
  }),
})

export const getWWorkspaceWorkspacesEncryptionKeyHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  response: v.object({ key: v.string() }),
})

export const postWWorkspaceWorkspacesEncryptionKeyHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.object({ new_key: v.string(), skip_reencrypt: v.optional(v.boolean()) }),
})

export const getWWorkspaceWorkspacesDefaultAppHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  response: v.partial(v.object({ default_app_path: v.string(), default_app_raw: v.boolean() })),
})

export const getWWorkspaceWorkspacesUsageHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
})

export const getWWorkspaceWorkspacesUsedTriggersHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  response: v.object({
    http_routes_used: v.boolean(),
    websocket_used: v.boolean(),
    kafka_used: v.boolean(),
    nats_used: v.boolean(),
    postgres_used: v.boolean(),
    mqtt_used: v.boolean(),
    amqp_used: v.boolean(),
    gcp_used: v.boolean(),
    azure_used: v.boolean(),
    sqs_used: v.boolean(),
    email_used: v.boolean(),
    nextcloud_used: v.boolean(),
    google_used: v.boolean(),
    github_used: v.boolean(),
  }),
})

export const getWWorkspaceUsersListHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  response: v.array(UserSchema),
})

export const getWWorkspaceUsersListAddableHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(
    v.object({
      search: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(v.object({ email: v.string(), username: v.optional(v.string()) })),
})

export const getWWorkspaceUsersListUsageHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  response: v.array(UserUsageSchema),
})

export const getWWorkspaceUsersListUsernamesHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  response: v.array(v.string()),
})

export const getWWorkspaceUsersUsernameToEmailUsernameHandler = defineHandler({
  param: v.object({ workspace: v.string(), username: v.string() }),
})

export const postWWorkspaceOidcTokenAudienceHandler = defineHandler({
  param: v.object({ workspace: v.string(), audience: v.string() }),
  query: v.partial(
    v.object({
      expires_in: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    }),
  ),
})

export const postWWorkspaceVariablesCreateHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(
    v.object({
      already_encrypted: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: CreateVariableSchema,
})

export const postWWorkspaceVariablesEncryptHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.string(),
})

export const getWWorkspaceVariablesExternalSecretPrefixesHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  response: v.array(v.string()),
})

export const deleteWWorkspaceVariablesDeletePathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
})

export const deleteWWorkspaceVariablesDeleteBulkHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.object({ paths: v.array(v.string()) }),
  response: v.array(v.string()),
})

export const postWWorkspaceVariablesUpdatePathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  query: v.partial(
    v.object({
      already_encrypted: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: EditVariableSchema,
})

export const getWWorkspaceVariablesGetPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  query: v.partial(
    v.object({
      decrypt_secret: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      include_encrypted: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      get_draft: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.intersect([ListableVariableSchema, UserDraftOverlaySchema]),
})

export const getWWorkspaceVariablesGetValuePathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  query: v.partial(
    v.object({
      allow_cache: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.string(),
})

export const getWWorkspaceVariablesExistsPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  response: v.boolean(),
})

export const getWWorkspaceVariablesListHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(
    v.object({
      path_start: v.string(),
      path: v.string(),
      description: v.string(),
      value: v.string(),
      broad_filter: v.string(),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      label: v.string(),
      include_draft_only: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.array(ListableVariableSchema),
})

export const getWWorkspaceVariablesListContextualHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  response: v.array(ContextualVariableSchema),
})

export const getWWorkspaceWorkspacesGetSecondaryStorageNamesHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.object({
    include_default: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: v.array(v.string()),
})

export const getWWorkspaceWorkspacesCriticalAlertsHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '1',
      ),
      v.description('The page number to retrieve (minimum value is 1)'),
      v.metadata({ default: 1 }),
    ),
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.maxValue(100),
        ),
        '10',
      ),
      v.description('Number of alerts per page (maximum is 100)'),
      v.metadata({ default: 10 }),
    ),
    acknowledged: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
        ),
        v.description(
          'Filter by acknowledgment status; true for acknowledged, false for unacknowledged, and omit for all alerts',
        ),
      ),
    ),
  }),
  response: v.partial(
    v.object({
      alerts: v.array(CriticalAlertSchema),
      total_rows: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total number of rows matching the query.'),
        v.metadata({ examples: [100] }),
      ),
      total_pages: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total number of pages based on the page size.'),
        v.metadata({ examples: [10] }),
      ),
    }),
  ),
})

export const postWWorkspaceWorkspacesCriticalAlertsIdAcknowledgeHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.pipe(v.string(), v.metadata({ examples: ['Critical alert acknowledged'] })),
})

export const postWWorkspaceWorkspacesCriticalAlertsAcknowledgeAllHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  response: v.pipe(
    v.string(),
    v.metadata({ examples: ['All unacknowledged critical alerts acknowledged'] }),
  ),
})

export const postWWorkspaceWorkspacesCriticalAlertsMuteHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.partial(
    v.object({
      mute_critical_alerts: v.pipe(
        v.boolean(),
        v.description('Whether critical alerts should be muted.'),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
  response: v.pipe(
    v.string(),
    v.metadata({
      examples: ['Updated mute critical alert UI settings for workspace: workspace_id'],
    }),
  ),
})

export const getWWorkspaceWorkspacesProtectionRulesHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  response: v.array(ProtectionRulesetSchema),
})

export const postWWorkspaceWorkspacesProtectionRulesHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.object({
    name: v.pipe(
      v.string(),
      v.description('Unique name for the protection rule'),
      v.metadata({ examples: ['Production Protection'] }),
    ),
    rules: ProtectionRulesSchema,
    bypass_groups: RuleBypasserGroupsSchema,
    bypass_users: RuleBypasserUsersSchema,
    fork_role_mapping: v.optional(ForkRoleMappingSchema),
  }),
})

export const getWWorkspaceWorkspacesPasswordLoginMembersHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  response: v.array(
    v.object({ username: v.string(), email: v.string(), groups: v.array(v.string()) }),
  ),
})

export const postWWorkspaceWorkspacesProtectionRulesRuleNameHandler = defineHandler({
  param: v.object({ workspace: v.string(), rule_name: v.string() }),
  json: v.object({
    name: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'New name for the rule. Omit, or pass the current name, to leave it unchanged. The reserved `dev_workspace_lock` rule cannot be renamed, nor can another rule be renamed onto it.',
        ),
      ),
    ),
    rules: ProtectionRulesSchema,
    bypass_groups: RuleBypasserGroupsSchema,
    bypass_users: RuleBypasserUsersSchema,
    fork_role_mapping: v.optional(ForkRoleMappingSchema),
  }),
})

export const deleteWWorkspaceWorkspacesProtectionRulesRuleNameHandler = defineHandler({
  param: v.object({ workspace: v.string(), rule_name: v.string() }),
})

export const getWWorkspaceDeploymentRequestEligibleDeployersHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  response: v.array(DeploymentRequestEligibleDeployerSchema),
})

export const getWWorkspaceDeploymentRequestOpenHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  response: v.nullable(DeploymentRequestSchema),
})

export const postWWorkspaceDeploymentRequestHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.object({
    assignees: v.pipe(
      v.array(v.string()),
      v.description('Usernames in the parent workspace. Must be admin or wm_deployers.'),
    ),
  }),
  response: DeploymentRequestSchema,
})

export const postWWorkspaceDeploymentRequestIdCancelHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const postWWorkspaceDeploymentRequestIdCloseMergedHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const postWWorkspaceDeploymentRequestIdCommentHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: v.object({
    body: v.string(),
    parent_id: v.optional(
      v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
    ),
    anchor_kind: v.optional(v.nullable(v.string())),
    anchor_path: v.optional(v.nullable(v.string())),
  }),
  response: DeploymentRequestCommentSchema,
})

export const postWWorkspaceWorkspacesLogFeatureUsageHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.object({
    events: v.array(
      v.object({
        feature: v.string(),
        kind: v.string(),
        key: v.optional(v.string()),
        entity_id: v.optional(v.string()),
        value: v.optional(v.pipe(v.number(), v.integer())),
      }),
    ),
  }),
})

export const getWWorkspaceWorkspacesCloudQuotasHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  response: v.object({
    scripts: QuotaInfoSchema,
    flows: QuotaInfoSchema,
    apps: QuotaInfoSchema,
    variables: QuotaInfoSchema,
    resources: QuotaInfoSchema,
    forks: QuotaInfoSchema,
  }),
})

export const postWWorkspaceWorkspacesPruneVersionsHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.object({ resource_type: v.picklist(['scripts', 'flows', 'apps', 'resources']) }),
  response: v.object({ pruned: v.pipe(v.number(), v.integer()) }),
})

export const getWWorkspaceWorkspacesListWsSpecificHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  response: v.array(v.object({ item_kind: v.string(), path: v.string() })),
})

export const getWWorkspaceWorkspacesListWsSpecificVersionsHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.object({ kind: v.picklist(['resource', 'variable']), path: v.string() }),
  response: v.array(v.string()),
})

export const postWWorkspaceWorkspacesSetWsSpecificHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.object({
    item_kind: v.picklist(['resource', 'variable']),
    path: v.string(),
    value: v.boolean(),
  }),
})

export const postWWorkspaceWorkspacesPublicAppRateLimitHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.partial(
    v.object({
      public_app_execution_limit_per_minute: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Rate limit for public app executions per minute per server. NULL or 0 to disable.',
        ),
        v.metadata({ examples: [100] }),
      ),
    }),
  ),
  response: v.pipe(
    v.string(),
    v.metadata({ examples: ['Updated public app rate limit for workspace: workspace_id'] }),
  ),
})

export const postWWorkspaceOauthConnectSlackCallbackHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.object({ code: v.string(), state: v.string() }),
})

export const postWWorkspaceOauthCreateAccountHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.object({
    refresh_token: v.pipe(
      v.string(),
      v.description(
        'OAuth refresh token. For authorization_code flow, this contains the actual refresh token. For client_credentials flow, this must be set to an empty string.',
      ),
    ),
    expires_in: v.pipe(v.number(), v.integer()),
    client: v.string(),
    grant_type: v.optional(v.string(), 'authorization_code'),
    cc_client_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'OAuth client ID for resource-level credentials (client_credentials flow only)',
        ),
      ),
    ),
    cc_client_secret: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'OAuth client secret for resource-level credentials (client_credentials flow only)',
        ),
      ),
    ),
    cc_instance: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Instance name for built-in providers whose client-credentials token URL is instance-templated; substituted into the fixed-host registry template server-side (client_credentials flow only). The token URL is never caller-supplied.',
        ),
      ),
    ),
    cc_token_url: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Bring-your-own token endpoint override (client_credentials flow only). Only honored together with cc_client_id/cc_client_secret and mutually exclusive with cc_instance; ignored/rejected on the shared-instance path.',
        ),
      ),
    ),
    mcp_server_url: v.optional(
      v.pipe(v.string(), v.description('MCP server URL for MCP OAuth token refresh')),
    ),
    scopes: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('OAuth scopes to use for token refresh. Overrides instance-level scopes.'),
      ),
    ),
    variable: v.optional(
      v.pipe(
        CreateVariableSchema,
        v.description(
          "The variable holding this account's access token. It is created with the account, in one transaction and with the same checks as createVariable, and linked to it so it refreshes through it.",
        ),
      ),
    ),
    is_workspace_integration: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "Issued by the workspace's own OAuth app, with `client` naming its service (google, github, nextcloud).",
        ),
      ),
    ),
    replace: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Reconnect: swap the token and account of the existing variable at variable.path in place, keeping its sharing and description.',
        ),
      ),
    ),
  }),
})

export const postWWorkspaceOauthConnectClientCredentialsClientHandler = defineHandler({
  param: v.object({ workspace: v.string(), client: v.string() }),
  json: v.partial(
    v.object({
      scopes: v.array(v.string()),
      cc_client_id: v.pipe(
        v.string(),
        v.description(
          "OAuth client ID. Omit to use the credentials configured on the provider's instance OAuth entry.",
        ),
      ),
      cc_client_secret: v.pipe(
        v.string(),
        v.description(
          "OAuth client secret. Omit to use the credentials configured on the provider's instance OAuth entry.",
        ),
      ),
      cc_instance: v.pipe(
        v.string(),
        v.description(
          'Instance name for built-in providers whose client-credentials token URL is instance-templated; substituted into the fixed-host registry template server-side. The token URL is never caller-supplied.',
        ),
      ),
      cc_token_url: v.pipe(
        v.string(),
        v.description(
          'Bring-your-own token endpoint override. Only honored together with cc_client_id/cc_client_secret and mutually exclusive with cc_instance; rejected on the shared-instance path.',
        ),
      ),
    }),
  ),
  response: TokenResponseSchema,
})

export const postWWorkspaceOauthRefreshTokenIdHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.object({ path: v.string() }),
})

export const postWWorkspaceOauthDisconnectIdHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const postWWorkspaceOauthDisconnectSlackHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
})

export const postWWorkspaceOauthDisconnectTeamsHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
})

export const postWWorkspaceResourcesCreateHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(
    v.object({
      update_if_exists: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      skip_ci_tests: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: CreateResourceSchema,
})

export const deleteWWorkspaceResourcesDeletePathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
})

export const deleteWWorkspaceResourcesDeleteBulkHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.object({ paths: v.array(v.string()) }),
  response: v.array(v.string()),
})

export const postWWorkspaceResourcesUpdatePathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  query: v.partial(
    v.object({
      skip_ci_tests: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: EditResourceSchema,
})

export const postWWorkspaceResourcesUpdateValuePathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  json: v.partial(v.object({ value: v.any() })),
})

export const getWWorkspaceResourcesHistoryPPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  response: v.object({ versions: v.array(ResourceVersionSchema), versioned: v.boolean() }),
})

export const deleteWWorkspaceResourcesHistoryPPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
})

export const getWWorkspaceResourcesHistoryVIdHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: v.intersect([
    ResourceVersionSchema,
    v.object({ value: v.optional(v.any()), missing_references: v.array(v.string()) }),
  ]),
})

export const postWWorkspaceResourcesHistoryRestoreVIdHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const getWWorkspaceResourcesGetPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  query: v.partial(
    v.object({
      get_draft: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.intersect([ListableResourceSchema, UserDraftOverlaySchema]),
})

export const getWWorkspaceResourcesGetValueInterpolatedPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  query: v.partial(
    v.object({
      job_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      allow_cache: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.any(),
})

export const getWWorkspaceResourcesGetValuePathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  response: v.any(),
})

export const getWWorkspaceResourcesGitCommitHashPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  query: v.partial(v.object({ git_ssh_identity: v.string() })),
  response: v.object({
    commit_hash: v.pipe(v.string(), v.description('Latest commit hash from git ls-remote')),
  }),
})

export const getWWorkspaceResourcesExistsPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  response: v.boolean(),
})

export const getWWorkspaceResourcesListHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      resource_type: v.string(),
      resource_type_exclude: v.string(),
      path_start: v.string(),
      path: v.string(),
      description: v.string(),
      value: v.string(),
      broad_filter: v.string(),
      label: v.string(),
      include_draft_only: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      starred_only: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.array(ListableResourceSchema),
})

export const getWWorkspaceResourcesListSearchHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  response: v.array(
    v.object({
      path: v.string(),
      value: v.pipe(
        v.string(),
        v.description(
          'pretty-printed JSON rendering of the resource value, capped at 4000 characters — a search preview, not the value itself (use get_value for that)',
        ),
      ),
      truncated: v.pipe(v.boolean(), v.description('whether value was cut short by that cap')),
    }),
  ),
})

export const postWWorkspaceResourcesMcpToolsPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  response: v.array(
    v.object({
      name: v.string(),
      description: v.optional(v.string()),
      inputSchema: v.object({}),
      annotations: v.optional(
        v.partial(
          v.object({
            title: v.string(),
            readOnlyHint: v.boolean(),
            destructiveHint: v.boolean(),
            idempotentHint: v.boolean(),
            openWorldHint: v.boolean(),
          }),
        ),
      ),
    }),
  ),
})

export const postWWorkspaceResourcesMcpCallToolPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  json: v.object({
    tool: v.string(),
    arguments: v.optional(v.object({})),
    read_only: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "set when the caller ran the tool without asking the user to\nconfirm it; the call is refused unless the server's live\nlisting marks the tool read-only\n",
        ),
      ),
    ),
  }),
  response: v.partial(
    v.object({
      content: v.array(v.object({})),
      structuredContent: v.object({}),
      isError: v.boolean(),
    }),
  ),
})

export const getWWorkspaceResourcesListNamesNameHandler = defineHandler({
  param: v.object({ workspace: v.string(), name: v.string() }),
  response: v.array(v.object({ name: v.string(), path: v.string() })),
})

export const postWWorkspaceResourcesTypeCreateHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: ResourceTypeSchema,
})

export const getWWorkspaceResourcesFileResourceTypeToFileExtMapHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  response: v.record(
    v.string(),
    v.partial(v.object({ format_extension: v.nullable(v.string()), is_fileset: v.boolean() })),
  ),
})

export const deleteWWorkspaceResourcesTypeDeletePathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
})

export const postWWorkspaceResourcesTypeUpdatePathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  json: EditResourceTypeSchema,
})

export const getWWorkspaceResourcesTypeGetPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  response: ResourceTypeSchema,
})

export const getWWorkspaceResourcesTypeExistsPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  response: v.boolean(),
})

export const getWWorkspaceResourcesTypeListHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  response: v.array(ResourceTypeSchema),
})

export const getWWorkspaceResourcesTypeListnamesHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  response: v.array(v.string()),
})

export const getWWorkspaceResourcesTypeResourceCountsHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  response: v.array(
    v.object({ resource_type: v.string(), count: v.pipe(v.number(), v.integer()) }),
  ),
})

export const getWWorkspaceResourcesTypeHubInfoHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  response: v.array(
    v.object({
      name: v.string(),
      app: v.pipe(
        v.string(),
        v.description(
          'the integration the resource type belongs to, which is not always its own name',
        ),
      ),
      picks: v.pipe(v.number(), v.integer()),
    }),
  ),
})

export const postWWorkspaceResourcesTypeHubPickNameHandler = defineHandler({
  param: v.object({ workspace: v.string(), name: v.string() }),
  response: v.object({ success: v.boolean() }),
})

export const getWWorkspaceNpmProxyConfigHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  response: v.object({ registry_configured: v.boolean() }),
})

export const getWWorkspaceNpmProxyMetadataPackageHandler = defineHandler({
  param: v.object({ workspace: v.string(), package: v.string() }),
  response: v.partial(
    v.object({ tags: v.record(v.string(), v.string()), versions: v.array(v.string()) }),
  ),
})

export const getWWorkspaceNpmProxyResolvePackageHandler = defineHandler({
  param: v.object({ workspace: v.string(), package: v.string() }),
  query: v.partial(v.object({ tag: v.string() })),
  response: v.partial(v.object({ version: v.nullable(v.string()) })),
})

export const getWWorkspaceNpmProxyFiletreePackageVersionHandler = defineHandler({
  param: v.object({ workspace: v.string(), package: v.string(), version: v.string() }),
  response: v.partial(
    v.object({ default: v.string(), files: v.array(v.partial(v.object({ name: v.string() }))) }),
  ),
})

export const getWWorkspaceNpmProxyFilePackageVersionFilepathHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    package: v.string(),
    version: v.string(),
    filepath: v.string(),
  }),
})

export const getWWorkspaceNpmProxyTarballPackageVersionHandler = defineHandler({
  param: v.object({ workspace: v.string(), package: v.string(), version: v.string() }),
})

export const getWWorkspaceEmbeddingsQueryResourceTypesHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.object({
    text: v.string(),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
  }),
  response: v.array(v.object({ name: v.string(), score: v.number(), schema: v.optional(v.any()) })),
})

export const getWWorkspaceScriptsListSearchHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  response: v.array(v.object({ path: v.string(), content: v.string() })),
})

export const getWWorkspaceScriptsListHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      order_desc: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      created_by: v.string(),
      path_start: v.string(),
      path_exact: v.string(),
      first_parent_hash: v.string(),
      last_parent_hash: v.string(),
      parent_hash: v.string(),
      show_archived: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      include_without_main: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      include_draft_only: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      is_template: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      kinds: v.string(),
      starred_only: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      with_deployment_msg: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      languages: v.string(),
      without_description: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      dedicated_worker: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      label: v.string(),
    }),
  ),
  response: v.array(ListableScriptSchema),
})

export const getWWorkspaceScriptsListPathsHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
})

export const getWWorkspaceDraftsListHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(
    v.object({
      all_users: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      compare_to_workspace: v.string(),
    }),
  ),
  response: v.array(
    v.object({
      kind: UserDraftItemKindSchema,
      path: v.string(),
      summary: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "Best-effort, read from the draft JSON's `summary` field when the editor shape carries one, or its `description` for an agent's draft.",
          ),
        ),
      ),
      draft_path: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "User-typed friendly path from the draft JSON's `draft_path`, when set and different from the storage path (e.g. a never-deployed item parked at `u/{user}/draft_{uuid}`).",
          ),
        ),
      ),
      resource_type: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "A `resource` draft's type, the deployed row's when there is one, else the one the draft names. `ai_agent` marks an agent's draft.",
          ),
        ),
      ),
      draft_only: v.pipe(
        v.boolean(),
        v.description('No deployed counterpart exists at this path — the draft is the whole item.'),
      ),
      legacy_draft: v.pipe(
        v.boolean(),
        v.description(
          'The listed draft is a legacy workspace-level row (email NULL) predating the per-user drafts migration. Only true when no per-user draft exists at this path.',
        ),
      ),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      can_write: v.pipe(
        v.boolean(),
        v.description(
          'Whether the current user may deploy/discard this draft (same check the deploy/discard endpoints enforce).',
        ),
      ),
      mine: v.pipe(
        v.boolean(),
        v.description(
          "The row belongs to the current user (own draft or the legacy no-owner row) and is therefore actionable. Always true in the default listing; with `all_users=true`, other users' rows are false (view-only).",
        ),
      ),
      unchanged_from_parent: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            "Only present when `compare_to_workspace` was passed. True when this draft is identical to the parent's draft at the same path/kind/owner (cloned in on fork and never edited here).",
          ),
        ),
      ),
      draft_users: v.optional(
        v.pipe(
          v.array(v.partial(v.object({ username: v.nullable(v.string()) }))),
          v.description(
            "Draft authors at this (path, kind) — the legacy NULL-email row surfaced as a null username.\nPopulated only for the shared full-page-editor kinds (script/flow/app/raw_app); omitted for\ndrawer kinds, which keep their drafts private. Feeds the Draft badge's owner-avatar circles.\n",
          ),
        ),
      ),
    }),
  ),
})

export const getWWorkspaceDraftsGetKindPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), kind: UserDraftItemKindSchema, path: v.string() }),
  query: v.partial(v.object({ username: v.string() })),
  response: v.object({
    value: v.any(),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
})

export const getWWorkspaceDraftsGetOwnKindPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), kind: UserDraftItemKindSchema, path: v.string() }),
  response: v.nullable(
    v.object({
      value: v.any(),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
})

export const postWWorkspaceDraftsUpdateKindPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), kind: UserDraftItemKindSchema, path: v.string() }),
  json: v.partial(
    v.object({
      value: v.pipe(
        v.nullable(v.any()),
        v.description(
          'Draft content to save. `null` (or omitted) signals a delete — the row is removed under the same conflict rules.',
        ),
      ),
      last_sync: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          "Server timestamp of the client's last known sync for this draft. Omit on first save.",
        ),
      ),
      force: v.pipe(
        v.boolean(),
        v.description('Skip the conflict check and overwrite the server copy.'),
      ),
      legacy: v.pipe(
        v.boolean(),
        v.description(
          "Delete-only. Target the legacy workspace-level row (email NULL) instead of the current user's row. Used to discard a legacy draft from the review page.",
        ),
      ),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          "Upsert-only override for the stored creation timestamp. Normal saves omit it (stamped server-side); the localStorage→DB migration passes the draft's original write time so migrated drafts keep their age.",
        ),
      ),
    }),
  ),
  response: v.object({
    status: v.picklist(['saved', 'conflict']),
    current_timestamp: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    path: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '`saved` only, upsert or delete: where the write landed. Differs from the URL path when the item had moved away from it; the editor follows it there. Absent when a delete found nothing to remove and the caller cannot read the path it moved to.',
        ),
      ),
    ),
  }),
})

export const postWWorkspaceDraftsDeleteForUserKindPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), kind: UserDraftItemKindSchema, path: v.string() }),
  query: v.partial(v.object({ username: v.string() })),
})

export const postWWorkspaceDraftsMoveKindPathHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    kind: v.picklist(['script', 'flow', 'app', 'raw_app']),
    path: v.string(),
  }),
  json: v.object({
    new_path: v.string(),
    summary: v.optional(v.pipe(v.string(), v.description("Also restate the draft's summary."))),
  }),
})

export const postWWorkspaceDraftsTransferHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.object({
    target_workspace: v.optional(v.string()),
    items: v.array(DraftItemRefSchema),
    remove_from_source: v.optional(v.boolean()),
    replace_existing: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "Overwrite the user's own drafts of `items` already in the target instead of returning them as conflicts.",
        ),
      ),
    ),
  }),
  response: v.object({
    copied: v.array(DraftItemRefSchema),
    removed: v.array(DraftItemRefSchema),
    conflicts: v.array(DraftItemRefSchema),
  }),
})

export const postWWorkspaceDraftsMigrateLegacyKindPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), kind: UserDraftItemKindSchema, path: v.string() }),
  json: v.object({
    action: v.pipe(
      v.picklist(['delete', 'assign_to_self']),
      v.description('delete the legacy draft, or take ownership of it.'),
    ),
  }),
})

export const postWWorkspaceScriptsCreateHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(
    v.object({
      skip_ci_tests: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: NewScriptSchema,
})

export const postWWorkspaceScriptsUpdatePathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  query: v.partial(
    v.object({
      skip_ci_tests: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: NewScriptSchema,
})

export const postWWorkspaceScriptsToggleWorkspaceErrorHandlerPPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  json: v.partial(v.object({ muted: v.boolean() })),
})

export const getWWorkspaceWorkersCustomTagsHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  response: v.array(v.string()),
})

export const postWWorkspaceWorkspaceDependenciesCreateHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: NewWorkspaceDependenciesSchema,
})

export const postWWorkspaceWorkspaceDependenciesArchiveLanguageHandler = defineHandler({
  param: v.object({ workspace: v.string(), language: ScriptLangSchema }),
  query: v.partial(v.object({ name: v.string() })),
  response: v.any(),
})

export const postWWorkspaceWorkspaceDependenciesDeleteLanguageHandler = defineHandler({
  param: v.object({ workspace: v.string(), language: ScriptLangSchema }),
  query: v.partial(v.object({ name: v.string() })),
  response: v.any(),
})

export const getWWorkspaceWorkspaceDependenciesListHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  response: v.array(WorkspaceDependenciesSchema),
})

export const getWWorkspaceWorkspaceDependenciesGetLatestLanguageHandler = defineHandler({
  param: v.object({ workspace: v.string(), language: ScriptLangSchema }),
  query: v.partial(v.object({ name: v.string() })),
  response: WorkspaceDependenciesSchema,
})

export const postWWorkspaceScriptsArchivePPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
})

export const postWWorkspaceScriptsArchiveHHashHandler = defineHandler({
  param: v.object({ workspace: v.string(), hash: v.string() }),
  response: ScriptSchema,
})

export const postWWorkspaceScriptsDeleteHHashHandler = defineHandler({
  param: v.object({ workspace: v.string(), hash: v.string() }),
  response: ScriptSchema,
})

export const postWWorkspaceScriptsDeletePPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  query: v.partial(
    v.object({
      keep_captures: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.string(),
})

export const deleteWWorkspaceScriptsDeleteBulkHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.object({ paths: v.array(v.string()) }),
  response: v.array(v.string()),
})

export const getWWorkspaceScriptsGetPPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  query: v.partial(
    v.object({
      with_starred_info: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      get_draft: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.intersect([ScriptSchema, UserDraftOverlaySchema]),
})

export const getWWorkspaceScriptsGetTriggersCountPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  response: TriggersCountSchema,
})

export const getWWorkspaceScriptsListTokensPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  response: v.array(TruncatedTokenSchema),
})

export const getWWorkspaceScriptsHistoryPPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(ScriptHistorySchema),
})

export const getWWorkspaceScriptsListPathsFromWorkspaceRunnablePathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  response: v.array(v.string()),
})

export const getWWorkspaceScriptsGetLatestVersionPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  response: ScriptHistorySchema,
})

export const postWWorkspaceScriptsHistoryUpdateHHashPPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), hash: v.string(), path: v.string() }),
  json: v.partial(v.object({ deployment_msg: v.string() })),
})

export const getWWorkspaceScriptsListDedicatedWithDepsHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  response: v.array(
    v.object({
      path: v.string(),
      language: v.picklist([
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
      workspace_dep_names: v.array(v.string()),
    }),
  ),
})

export const getWWorkspaceScriptsRawPPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
})

export const getWWorkspaceScriptsExistsPPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  response: v.boolean(),
})

export const getWWorkspaceScriptsGetHHashHandler = defineHandler({
  param: v.object({ workspace: v.string(), hash: v.string() }),
  query: v.partial(
    v.object({
      with_starred_info: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      authed: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: ScriptSchema,
})

export const getWWorkspaceScriptsRawHPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
})

export const getWWorkspaceScriptsDeploymentStatusHHashHandler = defineHandler({
  param: v.object({ workspace: v.string(), hash: v.string() }),
  response: v.partial(
    v.object({
      lock: v.string(),
      lock_error_logs: v.string(),
      job_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
})

export const getWWorkspaceScriptsCiTestResultsKindPathHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    kind: v.picklist(['script', 'flow', 'resource']),
    path: v.string(),
  }),
  response: v.array(CiTestResultSchema),
})

export const postWWorkspaceScriptsCiTestResultsBatchHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.object({
    items: v.array(
      v.object({ path: v.string(), kind: v.picklist(['script', 'flow', 'resource']) }),
    ),
  }),
  response: v.record(v.string(), v.array(CiTestResultSchema)),
})

export const postWWorkspaceScriptsTriggerCiTestsBatchHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.object({
    items: v.array(
      v.object({ path: v.string(), kind: v.picklist(['script', 'flow', 'resource']) }),
    ),
    ignore_pending: v.optional(v.boolean()),
  }),
  response: v.object({
    pending: v.array(v.string()),
    job_ids: v.array(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
  }),
})

export const postWWorkspaceScriptsCheckSchemaContractsHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.object({
    language: ScriptLangSchema,
    content: v.string(),
    path: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The script's path. A `// materialize` that names no table writes the\ntable named after the script, so without it such a target is not checked.\n",
        ),
      ),
    ),
  }),
  response: v.object({ warnings: v.array(ContractWarningSchema) }),
})

export const postWWorkspaceScriptsRawTempStoreHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.string(),
  response: v.string(),
})

export const postWWorkspaceScriptsRawTempDiffHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.object({
    scripts: v.pipe(
      v.record(v.string(), v.string()),
      v.description('map of script path to SHA256 content hash'),
    ),
    workspace_deps: v.optional(
      v.pipe(
        v.array(
          v.object({
            path: v.pipe(v.string(), v.description('CLI path (e.g. dependencies/package.json)')),
            language: ScriptLangSchema,
            name: v.optional(
              v.pipe(v.string(), v.description('named workspace dependency (null for default)')),
            ),
            hash: v.pipe(v.string(), v.description('SHA256 content hash')),
          }),
        ),
        v.description('workspace dependencies to diff'),
      ),
    ),
  }),
  response: v.array(v.string()),
})

export const postWWorkspaceJobsListSelectedJobGroupsHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.array(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
})

export const postWWorkspaceJobsRunPPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  query: v.partial(
    v.object({
      scheduled_for: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      scheduled_in_secs: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      skip_preprocessor: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      parent_job: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      tag: v.string(),
      cache_ttl: v.string(),
      job_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      retry: v.string(),
      invisible_to_owner: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: ScriptArgsSchema,
})

export const getWWorkspaceJobsRunWaitResultPPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  query: v.partial(
    v.object({
      parent_job: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      tag: v.string(),
      cache_ttl: v.string(),
      job_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      include_header: v.string(),
      queue_limit: v.string(),
      payload: v.string(),
      skip_preprocessor: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.any(),
})

export const postWWorkspaceJobsRunWaitResultPPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  query: v.partial(
    v.object({
      parent_job: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      tag: v.string(),
      cache_ttl: v.string(),
      job_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      include_header: v.string(),
      queue_limit: v.string(),
      skip_preprocessor: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: ScriptArgsSchema,
  response: v.any(),
})

export const postWWorkspaceJobsRunWaitResultFPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  query: v.partial(
    v.object({
      include_header: v.string(),
      queue_limit: v.string(),
      job_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      skip_preprocessor: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      memory_id: v.string(),
      take_over: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: ScriptArgsSchema,
  response: v.any(),
})

export const getWWorkspaceJobsRunWaitResultFvVersionHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    version: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(
    v.object({
      include_header: v.string(),
      queue_limit: v.string(),
      payload: v.string(),
      job_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      skip_preprocessor: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      memory_id: v.string(),
      take_over: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.any(),
})

export const postWWorkspaceJobsRunWaitResultFvVersionHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    version: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(
    v.object({
      include_header: v.string(),
      queue_limit: v.string(),
      job_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      skip_preprocessor: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      memory_id: v.string(),
      take_over: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: ScriptArgsSchema,
  response: v.any(),
})

export const getWWorkspaceJobsRunAndStreamFPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  query: v.partial(
    v.object({
      include_header: v.string(),
      queue_limit: v.string(),
      payload: v.string(),
      job_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      skip_preprocessor: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      memory_id: v.string(),
      take_over: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      poll_delay_ms: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
})

export const postWWorkspaceJobsRunAndStreamFPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  query: v.partial(
    v.object({
      include_header: v.string(),
      queue_limit: v.string(),
      job_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      skip_preprocessor: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      memory_id: v.string(),
      take_over: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      poll_delay_ms: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  json: ScriptArgsSchema,
})

export const getWWorkspaceJobsRunAndStreamFvVersionHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    version: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(
    v.object({
      include_header: v.string(),
      queue_limit: v.string(),
      payload: v.string(),
      job_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      skip_preprocessor: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      memory_id: v.string(),
      take_over: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      poll_delay_ms: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
})

export const postWWorkspaceJobsRunAndStreamFvVersionHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    version: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(
    v.object({
      include_header: v.string(),
      queue_limit: v.string(),
      job_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      skip_preprocessor: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      memory_id: v.string(),
      take_over: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      poll_delay_ms: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  json: ScriptArgsSchema,
})

export const getWWorkspaceJobsRunAndStreamPPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  query: v.partial(
    v.object({
      parent_job: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      tag: v.string(),
      cache_ttl: v.string(),
      job_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      include_header: v.string(),
      queue_limit: v.string(),
      payload: v.string(),
      skip_preprocessor: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      poll_delay_ms: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
})

export const postWWorkspaceJobsRunAndStreamPPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  query: v.partial(
    v.object({
      parent_job: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      tag: v.string(),
      cache_ttl: v.string(),
      job_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      include_header: v.string(),
      queue_limit: v.string(),
      skip_preprocessor: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      poll_delay_ms: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  json: ScriptArgsSchema,
})

export const getWWorkspaceJobsRunAndStreamHHashHandler = defineHandler({
  param: v.object({ workspace: v.string(), hash: v.string() }),
  query: v.partial(
    v.object({
      parent_job: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      tag: v.string(),
      cache_ttl: v.string(),
      job_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      include_header: v.string(),
      queue_limit: v.string(),
      payload: v.string(),
      skip_preprocessor: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      poll_delay_ms: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
})

export const postWWorkspaceJobsRunAndStreamHHashHandler = defineHandler({
  param: v.object({ workspace: v.string(), hash: v.string() }),
  query: v.partial(
    v.object({
      parent_job: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      tag: v.string(),
      cache_ttl: v.string(),
      job_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      include_header: v.string(),
      queue_limit: v.string(),
      skip_preprocessor: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      poll_delay_ms: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  json: ScriptArgsSchema,
})

export const getWWorkspaceJobsResultByIdFlowJobIdNodeIdHandler = defineHandler({
  param: v.object({ workspace: v.string(), flow_job_id: v.string(), node_id: v.string() }),
  response: v.any(),
})

export const getWWorkspaceJobsFlowNestedApprovalsJobIdHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    job_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.object({
    approvals: v.array(
      v.object({
        job_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('the nested run the step belongs to'),
        ),
        subflows: v.pipe(
          v.array(v.string()),
          v.description(
            "ids of the subflow steps leading to the nested run, outermost first. Step ids are unique across a flow, loop and branch steps included, so the first one (or the step itself) is a step of the flow run's own graph\n",
          ),
        ),
        step_id: v.string(),
        step_summary: v.optional(v.string()),
        required_events: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'approvals the step required; fewer approvers means it timed out and the flow continued\n',
          ),
        ),
        approvers: v.array(
          v.object({
            resume_id: v.pipe(v.number(), v.integer()),
            approver: v.string(),
            approved_at: v.optional(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            approved: v.optional(v.boolean()),
          }),
        ),
      }),
    ),
    more: v.pipe(
      v.boolean(),
      v.description(
        "more nested runs than are read, typically a loop with an approval in every iteration: their approvals are on those runs' own pages\n",
      ),
    ),
  }),
})

export const getWWorkspaceJobsFlowApprovalStepDetailJobIdStepIdHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    job_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    step_id: v.string(),
  }),
  response: v.object({
    flow_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    step_id: v.string(),
    status: v.pipe(
      v.picklist(['not_reached', 'skipped', 'failed', 'waiting', 'resumed', 'not_resumed']),
      v.description(
        "not_reached: the step's own script has not finished yet. failed: the step failed before asking for approval. waiting: the run is suspended on this step. resumed: the run moved past this step. not_resumed: the run ended while waiting (denied, timed out or cancelled).\n",
      ),
    ),
    step_job: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('the job of the approval step, once it ran'),
      ),
    ),
    step_summary: v.optional(v.string()),
    required_events: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('number of approvals required to resume'),
    ),
    timeout: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('seconds the run waits for approvals')),
    ),
    suspended_until: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('when the wait times out, while waiting'),
      ),
    ),
    form_schema: v.optional(v.pipe(v.any(), v.description('form schema for the approval step'))),
    hide_cancel: v.boolean(),
    continue_on_disapprove_timeout: v.boolean(),
    skin: v.picklist(['detailed', 'minimal']),
    approval_conditions: v.optional(
      v.object({
        user_auth_required: v.boolean(),
        user_groups_required: v.array(v.string()),
        self_approval_disabled: v.boolean(),
      }),
    ),
    can_approve: v.optional(
      v.pipe(v.boolean(), v.description('whether the caller can approve, set only while waiting')),
    ),
    description: v.optional(
      v.pipe(v.any(), v.description("description returned by the approval step's script")),
    ),
    default_args: v.optional(
      v.pipe(v.any(), v.description("default form values returned by the approval step's script")),
    ),
    enums: v.optional(
      v.pipe(v.any(), v.description("form enums returned by the approval step's script")),
    ),
    approvals: v.pipe(
      v.array(
        v.object({
          resume_id: v.pipe(v.number(), v.integer()),
          approver: v.string(),
          approved: v.optional(v.boolean()),
          value: v.optional(v.any()),
          created_at: v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
      v.description(
        'approvals received. approved and value are known only while the run is live; a finished run keeps approver names and, for approvals recorded since it was kept, created_at.\n',
      ),
    ),
    error: v.optional(
      v.pipe(v.any(), v.description("the run's error, when status is not_resumed")),
    ),
  }),
})

export const getWWorkspaceJobsApprovalsWaitingHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  response: v.object({
    approvals: v.pipe(
      v.array(
        v.object({
          job_id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description(
              'the suspended flow run, the one its approval page takes: the root run, or the branch, loop or subflow run holding the approval step\n',
            ),
          ),
          flow_path: v.optional(v.string()),
          flow_summary: v.optional(v.string()),
          step_summary: v.optional(v.string()),
          started_by: v.string(),
          created_at: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          approvals: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('approvals received so far'),
          ),
          required_approvals: v.pipe(v.number(), v.integer()),
        }),
      ),
      v.description('the most recent of the listed runs, at most 100'),
    ),
    total: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('how many runs are listed in all'),
    ),
  }),
})

export const getWWorkspaceJobsJobViewTokenIdHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const getWWorkspaceJobsJobPublicViewTokenIdHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const getWWorkspaceFlowsListPathsHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
})

export const getWWorkspaceFlowsListSearchHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  response: v.array(v.object({ path: v.string(), value: v.any() })),
})

export const getWWorkspaceRunnablesListHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(
    v.object({
      order_by: v.picklist(['updated', 'name']),
      order_desc: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      kinds: v.string(),
      show_archived: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      include_without_main: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      path_start: v.string(),
      paths: v.string(),
      label: v.string(),
      search: v.string(),
      search_any_order: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      cursor: v.string(),
      include_draft_only: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.object({ items: v.array(RunnableItemSchema), next_cursor: v.optional(v.string()) }),
})

export const getWWorkspaceRunnablesCountsHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(
    v.object({
      kinds: v.string(),
      include_without_main: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      include_draft_only: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.object({
    counts: v.pipe(
      v.record(v.string(), v.pipe(v.number(), v.integer())),
      v.description('owner prefix (f/<folder> or u/<user>) to count'),
    ),
  }),
})

export const getWWorkspaceFlowsListHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      order_desc: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      created_by: v.string(),
      path_start: v.string(),
      path_exact: v.string(),
      show_archived: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      starred_only: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      include_draft_only: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      with_deployment_msg: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      without_description: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      dedicated_worker: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      label: v.string(),
    }),
  ),
  response: v.array(
    v.intersect([
      FlowSchema,
      v.partial(
        v.object({
          draft_only: v.boolean(),
          chat_input_enabled: v.pipe(
            v.boolean(),
            v.description(
              "`chat_input_enabled` of the flow's value,\nprojected so the list can mark flows that open\nas a chat. Omitted when the value has no such\nfield.\n",
            ),
          ),
          is_draft: v.pipe(
            v.boolean(),
            v.description(
              'True when the authed user has a draft for this\nflow — either no deployed row exists at this\npath (draft-only) or the user saved a per-user\ndraft on top of the deployed row.\n',
            ),
          ),
          draft_path: v.pipe(
            v.string(),
            v.description(
              "User-typed path the editor has staged but not\nyet deployed. Sourced from the draft JSON's\n`draft_path` field (the editor only writes it\nwhen the typed path differs from the deployed\none). Lets the home list render the meaningful\nname instead of the autogenerated\n`u/{user}/draft_{uuid}` URL path. Omitted when\nunchanged.\n",
            ),
          ),
          draft_users: v.pipe(
            v.array(v.partial(v.object({ username: v.nullable(v.string()) }))),
            v.description(
              "Workspace users (including the authed user, and\nthe legacy NULL-email row if any) who have a\nper-user draft at this path. Drives the home\npage's user-avatar circles inside the Draft\nbadge. Omitted when no drafts exist.\n",
            ),
          ),
        }),
      ),
    ]),
  ),
})

export const getWWorkspaceFlowsHistoryPPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(FlowVersionSchema),
})

export const getWWorkspaceFlowsGetLatestVersionPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  response: FlowVersionSchema,
})

export const getWWorkspaceFlowsListPathsFromWorkspaceRunnableRunnableKindPathHandler =
  defineHandler({
    param: v.object({
      workspace: v.string(),
      runnable_kind: v.picklist(['script', 'flow']),
      path: v.string(),
    }),
    query: v.partial(
      v.object({
        match_path_start: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      }),
    ),
    response: v.array(v.string()),
  })

export const getWWorkspaceFlowsListPathsLinkingAgentPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  response: v.array(v.string()),
})

export const getWWorkspaceFlowsGetVVersionHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    version: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  response: FlowSchema,
})

export const postWWorkspaceFlowsHistoryUpdateVVersionHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    version: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  json: v.object({ deployment_msg: v.string() }),
})

export const getWWorkspaceFlowsGetPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  query: v.partial(
    v.object({
      with_starred_info: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      get_draft: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.intersect([FlowSchema, UserDraftOverlaySchema]),
})

export const getWWorkspaceFlowsDeploymentStatusPPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  response: v.partial(
    v.object({
      lock_error_logs: v.string(),
      job_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
})

export const getWWorkspaceFlowsGetTriggersCountPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  response: TriggersCountSchema,
})

export const getWWorkspaceFlowsListTokensPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  response: v.array(TruncatedTokenSchema),
})

export const postWWorkspaceFlowsToggleWorkspaceErrorHandlerPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  json: v.partial(v.object({ muted: v.boolean() })),
})

export const getWWorkspaceFlowsExistsPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  response: v.boolean(),
})

export const postWWorkspaceFlowsCreateHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(
    v.object({
      skip_ci_tests: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: v.intersect([
    OpenFlowWPathSchema,
    v.partial(
      v.object({
        deployment_message: v.string(),
        skip_draft_deletion: v.pipe(
          v.boolean(),
          v.description(
            'When true (set by the CLI / git sync), deploying this flow does not delete an existing user draft at the same path.',
          ),
        ),
      }),
    ),
  ]),
})

export const postWWorkspaceFlowsUpdatePathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  query: v.partial(
    v.object({
      skip_ci_tests: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: v.intersect([
    EditFlowSchema,
    v.partial(
      v.object({
        deployment_message: v.string(),
        skip_draft_deletion: v.pipe(
          v.boolean(),
          v.description(
            'When true (set by the CLI / git sync), deploying this flow does not delete an existing user draft at the same path.',
          ),
        ),
      }),
    ),
  ]),
})

export const postWWorkspaceFlowsArchivePathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  json: v.partial(v.object({ archived: v.boolean() })),
})

export const deleteWWorkspaceFlowsDeletePathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  query: v.partial(
    v.object({
      keep_captures: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
})

export const getWWorkspaceFlowConversationsListHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      flow_path: v.string(),
      kind: v.picklist(['test', 'deployed', 'all']),
      mine: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.array(FlowConversationSchema),
})

export const getWWorkspaceSlackAgentsChannelsHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  response: v.array(SlackAgentChannelSchema),
})

export const getWWorkspaceSlackAgentsAvailableChannelsHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(v.object({ cursor: v.string() })),
  response: v.object({
    channels: v.array(v.object({ id: v.string(), name: v.string() })),
    next_cursor: v.optional(v.string()),
  }),
})

export const getWWorkspaceSlackAgentsStatusHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  response: v.object({
    signing_secret_set: v.pipe(
      v.boolean(),
      v.description(
        "agents answer in Slack only when the server has the Slack app's signing secret (SLACK_SIGNING_SECRET)",
      ),
    ),
  }),
})

export const getWWorkspaceSlackAgentsAgentChannelsPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  response: v.object({
    slack_team_name: v.optional(
      v.pipe(
        v.string(),
        v.description('the connected Slack workspace; absent when Slack is not connected'),
      ),
    ),
    signing_secret_set: v.pipe(
      v.boolean(),
      v.description(
        "agents answer in Slack only when the server has the Slack app's signing secret (SLACK_SIGNING_SECRET)",
      ),
    ),
    bot_name: v.optional(
      v.pipe(
        v.string(),
        v.description("the bot's Slack handle; absent when Slack can't be reached"),
      ),
    ),
    missing_scopes: v.pipe(
      v.array(v.string()),
      v.description(
        "agent scopes the workspace's Slack connection lacks, so it must be reconnected with AI agents enabled",
      ),
    ),
    runs_as: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'who the agent runs as (its on_behalf_of); absent unless it runs on behalf of someone',
        ),
      ),
    ),
    anyone: v.pipe(
      v.boolean(),
      v.description(
        'whether anyone in its channels can ask it (its slack_anyone, kept only while it runs on behalf of someone), rather than workspace members only',
      ),
    ),
    can_share: v.pipe(
      v.boolean(),
      v.description(
        "whether the caller can change the agent's channels, as anyone who can edit it can",
      ),
    ),
    channels: v.array(SlackAgentChannelSchema),
  }),
})

export const postWWorkspaceSlackAgentsAgentChannelsPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  json: v.object({
    channel_id: v.string(),
    channel_name: v.string(),
    is_default: v.optional(
      v.pipe(
        v.boolean(),
        v.description('whether the agent answers bot mentions in the channel that name no agent'),
      ),
    ),
  }),
})

export const deleteWWorkspaceSlackAgentsAgentChannelsPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  query: v.object({ channel_id: v.string() }),
})

export const postWWorkspaceFlowConversationsUpdateConversationIdHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    conversation_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.object({ title: v.pipe(v.string(), v.description("the chat's name")) }),
})

export const deleteWWorkspaceFlowConversationsDeleteConversationIdHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    conversation_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const getWWorkspaceFlowConversationsConversationIdMessagesHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    conversation_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      after_seq: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  response: v.array(FlowConversationMessageSchema),
})

export const postWWorkspaceAiCompleteHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.object({
    system: v.string(),
    user: v.string(),
    model: v.optional(
      v.pipe(
        AIProviderModelSchema,
        v.description(
          "defaults to the AI config's default model. Must be enabled in the AI settings, or be the default, metadata or code-completion model.\n",
        ),
      ),
    ),
    max_tokens: v.optional(v.pipe(v.number(), v.integer())),
  }),
  response: v.object({ text: v.string(), model: AIProviderModelSchema }),
})

export const postWWorkspaceAiWebSearchHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.object({
    query: v.string(),
    max_results: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10))),
  }),
  response: v.object({
    results: v.array(
      v.object({
        title: v.string(),
        url: v.string(),
        published_date: v.optional(v.string()),
        content: v.string(),
      }),
    ),
  }),
})

export const postWWorkspaceAiWebFetchHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.object({ url: v.string() }),
  response: v.object({
    url: v.string(),
    title: v.optional(v.string()),
    content: v.string(),
    truncated: v.boolean(),
  }),
})

export const getWWorkspaceAiEvalsDatasetsListHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  response: v.array(EvalDatasetSchema),
})

export const postWWorkspaceAiEvalsDatasetsCreateHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.object({
    path: v.pipe(v.string(), v.maxCodePoints(255)),
    summary: v.optional(v.pipe(v.string(), v.maxCodePoints(1000))),
    scorers: v.optional(v.pipe(v.array(ScorerSchema), v.maxLength(20))),
    cases: v.optional(
      v.pipe(
        v.pipe(v.array(NewEvalCaseSchema), v.maxLength(1000)),
        v.description(
          'The cases to create the dataset holding, so one can be assembled in a single act rather than created empty and filled in afterwards.',
        ),
      ),
    ),
  }),
})

export const getWWorkspaceAiEvalsDatasetsGetPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  response: EvalDatasetSchema,
})

export const postWWorkspaceAiEvalsDatasetsUpdatePathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  json: v.partial(
    v.object({
      path: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description(
          'Renames the dataset. Its cases and experiments follow through the foreign keys, so a rename keeps the history it already has.\n',
        ),
      ),
      summary: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1000)),
        v.description('Left out to keep the stored summary; sent as "" to clear it.'),
      ),
      scorers: v.pipe(
        v.pipe(v.array(ScorerSchema), v.maxLength(20)),
        v.description(
          "Left out to keep the dataset's columns as they are; sent to replace them wholesale.\n",
        ),
      ),
      cases: v.pipe(
        v.pipe(v.array(SaveEvalCaseSchema), v.maxLength(1000)),
        v.description(
          'The cases as they should stand afterwards: all of them, each carrying its id if the dataset already has it. Sent with the rest of an edit so that a rename the dataset refuses refuses the case edits with it.\n',
        ),
      ),
    }),
  ),
})

export const postWWorkspaceAiEvalsDatasetsDeletePathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
})

export const getWWorkspaceAiEvalsCasesListPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.object({ cases: v.array(EvalCaseSchema) }),
})

export const getWWorkspaceAiEvalsSubjectStateHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.object({ path: v.string() }),
  response: v.partial(
    v.object({
      version: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
})

export const getWWorkspaceAiEvalsRunPayloadHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.object({
    job_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.object({
    run: v.pipe(
      v.object({}),
      v.description('The case, the answer, and every tool call the agent made.'),
    ),
    rendered: v.pipe(v.string(), v.description('The same run as a judge agent is shown it.')),
  }),
})

export const getWWorkspaceAiEvalsScorerDefaultsHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  response: v.object({
    judge_prompt: v.pipe(
      v.string(),
      v.description('The system prompt a judge agent is created with.'),
    ),
    script_template: v.string(),
  }),
})

export const getWWorkspaceAiEvalsScorersRecentHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(v.object({ kind: v.picklist(['script', 'agent']) })),
  response: v.array(
    v.intersect([
      ScorerSchema,
      v.object({ dataset: v.pipe(v.string(), v.description('The dataset it is a column of.')) }),
    ]),
  ),
})

export const postWWorkspaceAiEvalsExperimentsRunHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.object({ dataset: v.string(), subject: EvalSubjectSchema }),
})

export const postWWorkspaceAiEvalsExperimentsCollectHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.pipe(v.number(), v.integer()),
})

export const getWWorkspaceAiEvalsExperimentsListAllHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(v.object({ subject_path: v.string() })),
  response: v.array(EvalExperimentSchema),
})

export const getWWorkspaceAiEvalsExperimentsResultsPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  query: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    baseline: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
  }),
  response: v.object({
    experiment: EvalExperimentSchema,
    baseline: v.optional(EvalExperimentSchema),
    scorers: v.pipe(
      v.array(ScorerSchema),
      v.description('The columns, which belong to the dataset rather than the experiment.'),
    ),
    rows: v.array(ExperimentRowSchema),
    means: v.array(ScorerMeanSchema),
    regressed: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Cells scoring lower than the baseline, across every column.'),
    ),
    subject_current_version: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The version the subject is on now. A row that ran against an earlier one describes an agent that no longer exists.\n',
        ),
      ),
    ),
    subject_deployed_hash: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'What the agent hashes to as deployed. A run of unsaved edits carrying this hash ran exactly what is deployed now — the edits were saved — so it is a run of that version rather than of edits.\n',
        ),
      ),
    ),
  }),
})

export const getWWorkspacePathAutocompleteListPathsHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(
    v.object({
      force: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.object({ paths: v.array(v.string()) }),
})

export const getWWorkspaceRawAppsListHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      order_desc: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      created_by: v.string(),
      path_start: v.string(),
      path_exact: v.string(),
      starred_only: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      label: v.string(),
      include_draft_only: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.array(ListableRawAppSchema),
})

export const getWWorkspaceSharedUiGetHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  response: v.object({
    files: v.record(v.string(), v.string()),
    version: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    edited_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    edited_by: v.string(),
  }),
})

export const getWWorkspaceSharedUiListHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  response: v.object({
    paths: v.array(v.string()),
    sizes: v.record(
      v.string(),
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    version: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    edited_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    edited_by: v.string(),
  }),
})

export const getWWorkspaceSharedUiVersionHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  response: v.object({
    version: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const putWWorkspaceSharedUiHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.object({ files: v.record(v.string(), v.string()) }),
})

export const getWWorkspaceAiUsageHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(
    v.object({
      days: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 365 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(365),
      ),
      group_by: v.picklist(['day', 'user', 'model']),
      scope: v.picklist(['workspace', 'self']),
    }),
  ),
  response: v.object({
    buckets: v.array(AITokenUsageBucketSchema),
    truncated: v.pipe(
      v.boolean(),
      v.description('more buckets matched than were returned, so summing them under-reports'),
    ),
  }),
})

export const postWWorkspaceAiUsageHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.object({ events: v.array(AITokenUsageEventSchema) }),
})

export const postWWorkspaceAiSessionToolsNameHandler = defineHandler({
  param: v.object({ workspace: v.string(), name: v.string() }),
  json: v.partial(
    v.object({
      args: v.pipe(v.any(), v.description("the tool's arguments, as the model sent them")),
      context: v.pipe(
        v.partial(
          v.looseObject({
            live_editors: v.array(
              v.object({
                kind: v.string(),
                storage_path: v.string(),
                effective_path: v.optional(v.string()),
              }),
            ),
            cells: v.array(
              v.object({ kind: v.string(), storage_path: v.string(), value: v.any() }),
            ),
          }),
        ),
        v.description('browser-held state the tool reads'),
      ),
    }),
  ),
  response: v.object({ text: v.string(), is_error: v.boolean(), effects: v.array(v.any()) }),
})

export const postWWorkspaceAiSessionToolsSecretRequestOpenHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.object({ token: v.string() }),
  response: v.any(),
})

export const getWWorkspaceAiSessionsListHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  response: v.object({
    enabled: v.boolean(),
    storage_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'names the storage answered from; sync state recorded against another one is void',
        ),
      ),
    ),
    backup_generation: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'bumped by every workspace key rotation; sync state recorded under another one is void',
        ),
      ),
    ),
    fallback: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "the storage answered from is the instance object store, standing in for a workspace without storage of its own; a removal owed to it is retired by any answer from the workspace's own storage",
        ),
      ),
    ),
    sessions: v.pipe(
      v.array(AISessionBackupListingSchema),
      v.description('the newest 500 at most'),
    ),
    truncated: v.optional(
      v.pipe(v.boolean(), v.description('the user has more sessions than the answer names')),
    ),
  }),
})

export const postWWorkspaceAiSessionsPullHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.object({
    ids: v.pipe(v.array(v.string()), v.maxLength(20)),
    resume: v.optional(AISessionBackupCursorSchema),
  }),
  response: v.object({
    enabled: v.boolean(),
    storage_id: v.optional(v.string()),
    backup_generation: v.optional(v.pipe(v.number(), v.integer())),
    fallback: v.optional(v.boolean()),
    sessions: v.array(AISessionBackupSchema),
    deferred: v.array(v.string()),
  }),
})

export const postWWorkspaceAiSessionsPushHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.object({
    owner: v.pipe(
      v.string(),
      v.description(
        "the email the push was prepared for; refused with a 409 when it is not the caller's",
      ),
    ),
    sessions: v.optional(v.array(AISessionBackupPushSchema)),
    removed: v.optional(v.array(v.string())),
  }),
  response: v.object({
    enabled: v.boolean(),
    storage_id: v.optional(v.string()),
    backup_generation: v.optional(v.pipe(v.number(), v.integer())),
    fallback: v.optional(v.boolean()),
    results: v.array(
      v.object({
        id: v.string(),
        error: v.optional(v.string()),
        needs_whole: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'nothing was written and the session must be pushed whole again; an incremental part found no listed session to ride on (the backup was removed, or a push split over parts is in progress or was abandoned), or a later part of a push split over parts found another push had superseded it',
            ),
          ),
        ),
      }),
    ),
  }),
})

export const postWWorkspaceAiSharedArtifactsShareHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.object({
    artifact_id: v.pipe(v.string(), v.description("the artifact's id in the author's session")),
    name: v.string(),
    kind: v.picklist(['md', 'html']),
    version: v.pipe(v.number(), v.integer(), v.minValue(1)),
    content: v.string(),
  }),
  response: SharedAiArtifactInfoSchema,
})

export const getWWorkspaceAiSharedArtifactsStatusHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.object({ artifact_id: v.string() }),
  response: v.object({
    retention_secs: v.pipe(v.number(), v.integer()),
    share: v.optional(SharedAiArtifactInfoSchema),
  }),
})

export const getWWorkspaceAiSharedArtifactsListHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  response: v.array(SharedAiArtifactInfoSchema),
})

export const getWWorkspaceAiSharedArtifactsGetIdHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.intersect([
    SharedAiArtifactInfoSchema,
    v.object({
      content: v.string(),
      can_unshare: v.pipe(
        v.boolean(),
        v.description('whether the caller authored the share or is a workspace admin'),
      ),
    }),
  ]),
})

export const deleteWWorkspaceAiSharedArtifactsDeleteIdHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const postWWorkspaceAiSharedSessionsShareHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.object({
    session_id: v.pipe(v.string(), v.description("the session's id in the author's browser")),
    name: v.string(),
    is_public: v.optional(
      v.pipe(
        v.boolean(),
        v.description('left as it is on an existing share when absent; a new share starts private'),
      ),
    ),
    message_count: v.pipe(v.number(), v.integer(), v.minValue(0)),
    snapshot: v.any(),
  }),
  response: SharedAiSessionInfoSchema,
})

export const getWWorkspaceAiSharedSessionsStatusHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.object({ session_id: v.string() }),
  response: v.partial(v.object({ share: SharedAiSessionInfoSchema })),
})

export const getWWorkspaceAiSharedSessionsListHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  response: v.array(
    v.intersect([
      SharedAiSessionInfoSchema,
      v.object({
        mine: v.boolean(),
        session_id: v.optional(v.string()),
        opened_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('when the caller last opened this share by link'),
          ),
        ),
      }),
    ]),
  ),
})

export const postWWorkspaceAiSharedSessionsSetPublicIdHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.object({ is_public: v.boolean() }),
  response: SharedAiSessionInfoSchema,
})

export const getWWorkspaceAiUSharedSessionsGetIdHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.intersect([
    SharedAiSessionInfoSchema,
    v.object({
      snapshot: v.any(),
      can_unshare: v.pipe(
        v.boolean(),
        v.description('whether the caller authored the share or is a workspace admin'),
      ),
      mine: v.pipe(v.boolean(), v.description('whether the caller authored the share')),
    }),
  ]),
})

export const deleteWWorkspaceAiSharedSessionsOpenedIdHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const deleteWWorkspaceAiSharedSessionsDeleteIdHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const getWWorkspaceAppsGetDataVSecretWithExtensionHandler = defineHandler({
  param: v.object({ workspace: v.string(), secretWithExtension: v.string() }),
})

export const getWWorkspaceAppsListSearchHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  response: v.array(v.object({ path: v.string(), value: v.any() })),
})

export const getWWorkspaceAppsListHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      order_desc: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      created_by: v.string(),
      path_start: v.string(),
      path_exact: v.string(),
      starred_only: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      include_draft_only: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      with_deployment_msg: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      label: v.string(),
    }),
  ),
  response: v.array(ListableAppSchema),
})

export const postWWorkspaceAppsCreateHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.object({
    path: v.string(),
    value: v.any(),
    summary: v.string(),
    policy: PolicySchema,
    deployment_message: v.optional(v.string()),
    custom_path: v.optional(v.string()),
    preserve_on_behalf_of: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original on_behalf_of value in the policy instead of overwriting it.",
        ),
      ),
    ),
    labels: v.optional(v.array(v.string())),
    skip_draft_deletion: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'When true (set by the CLI / git sync), deploying this app does not delete an existing user draft at the same path.',
        ),
      ),
    ),
  }),
})

export const postWWorkspaceAppsCreateRawHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  form: v.partial(
    v.object({
      app: v.object({
        path: v.string(),
        value: v.any(),
        summary: v.string(),
        policy: v.partial(
          v.object({
            triggerables: v.record(v.string(), v.object({})),
            triggerables_v2: v.record(v.string(), v.object({})),
            s3_inputs: v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.object({})),
            ),
            allowed_s3_keys: v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.partial(v.object({ s3_path: v.string(), resource: v.string() }))),
            ),
            execution_mode: v.pipe(
              v.picklist(['viewer', 'publisher', 'guest', 'anonymous']),
              v.description(
                "Who may open the app, and who its runnables execute as. Optional, and what omitting it means depends on the operation: creating an app defaults it to `publisher` (runs on behalf of the app's publisher and requires an authenticated viewer), while updating one keeps the mode the app is already deployed under. Neither `anonymous`, which makes the app publicly executable, nor `guest`, which opens it to anyone the identity provider authenticates, is ever assumed. Widening an app to `guest` is gated by the `RestrictGuestAppDeployment` protection rule",
              ),
            ),
            on_behalf_of: v.pipe(
              v.string(),
              v.description(
                "The user or group the app runs as in anonymous or publisher mode (e.g. 'u/admin' or 'g/mygroup'). The authority for the app's identity.",
              ),
            ),
            on_behalf_of_email: v.pipe(
              v.string(),
              v.description(
                'Address of `on_behalf_of`, written through from it on every save and returned as stored. Optional; when absent it is derived from `on_behalf_of`. Sending it is optional too; it must name the same account as `on_behalf_of`, and a pair that disagrees is rejected.',
              ),
            ),
            sandbox: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description(
                "Publisher opt-in to app sandbox isolation (alpha). When true the app is isolated from each viewer's Windmill session. When false/absent the app runs same-origin with the session of viewers who are members of the app's workspace; anonymous viewers and everyone else always get the isolated render.\n",
              ),
            ),
            frontend_sdk_scopes: v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
              v.description(
                "Raw apps: author-declared scopes for the frontend SDK token. Takes effect only when `sandbox` is also true — an unsandboxed bundle runs with the viewer's own session, so no token is advertised or minted for it and this list stays inert. On a sandboxed app a non-empty list lets viewers mint (after consenting) a short-lived token carrying their own identity restricted to these scopes, handed to the app bundle so `windmill-client` calls run as the viewer. Must be a subset of the server's curated allowlist (jobs:run, jobs:read, users:read, resources:read, variables:read, flow_conversations:read, flow_conversations:write). Every such token can call whoami without consent, whether `users:read` is declared or not.\n",
              ),
            ),
          }),
        ),
        deployment_message: v.optional(v.string()),
        custom_path: v.optional(v.string()),
        preserve_on_behalf_of: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              "When true and the caller is a member of the 'wm_deployers' group, preserves the original on_behalf_of value in the policy instead of overwriting it.",
            ),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        skip_draft_deletion: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'When true (set by the CLI / git sync), deploying this app does not delete an existing user draft at the same path.',
            ),
          ),
        ),
      }),
      js: v.string(),
      css: v.string(),
    }),
  ),
})

export const getWWorkspaceAppsExistsPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  response: v.boolean(),
})

export const getWWorkspaceAppsGetPPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  query: v.partial(
    v.object({
      with_starred_info: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      get_draft: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      raw_app: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.intersect([AppWithLastVersionSchema, UserDraftOverlaySchema]),
})

export const postWWorkspaceAppsPreviewSdkTokenHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.object({
    path: v.pipe(v.string(), v.description('App being edited; may not be deployed yet.')),
    scopes: v.pipe(
      v.array(v.string()),
      v.description(
        "Scopes from the policy being edited. Capped by the curated allowlist and by the caller's own scopes, and minted as the caller, so it grants nothing they could not mint themselves.\n",
      ),
    ),
  }),
})

export const getWWorkspaceAppsEmbedTokenPPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  query: v.partial(
    v.object({
      sdk_consent: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: EmbedTokenResponseSchema,
})

export const getWWorkspaceAppsGetLitePathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  response: AppWithLastVersionSchema,
})

export const getWWorkspaceAppsHistoryPPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(AppHistorySchema),
})

export const getWWorkspaceAppsGetLatestVersionPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  response: AppHistorySchema,
})

export const getWWorkspaceAppsListPathsFromWorkspaceRunnableRunnableKindPathHandler = defineHandler(
  {
    param: v.object({
      workspace: v.string(),
      runnable_kind: v.picklist(['script', 'flow']),
      path: v.string(),
    }),
    response: v.array(v.string()),
  },
)

export const postWWorkspaceAppsHistoryUpdateAIdVVersionHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    version: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.partial(v.object({ deployment_msg: v.string() })),
})

export const getWWorkspaceAppsUGuestEntryPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  response: GuestEntrySchema,
})

export const getWWorkspaceAppsUPublicAppPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  response: AppWithLastVersionSchema,
})

export const getWWorkspaceAppsUEmbedTokenSecretHandler = defineHandler({
  param: v.object({ workspace: v.string(), secret: v.string() }),
  query: v.partial(
    v.object({
      sdk_consent: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: EmbedTokenResponseSchema,
})

export const getWWorkspaceAppsUPublicResourcePathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  response: v.any(),
})

export const getWWorkspaceAppsSecretOfPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
})

export const getWWorkspaceAppsSecretOfLatestVersionPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
})

export const getWWorkspaceAppsGetVIdHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: AppWithLastVersionSchema,
})

export const deleteWWorkspaceAppsDeletePathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
})

export const postWWorkspaceAppsUpdatePathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  json: v.partial(
    v.object({
      path: v.string(),
      summary: v.string(),
      value: v.any(),
      policy: PolicySchema,
      execution_mode: v.pipe(
        v.picklist(['viewer', 'publisher', 'guest', 'anonymous']),
        v.description(
          "Changes who may open the app and leaves the rest of the deployed policy, its run-as user included, as it is. Applied under the same lock as a deploy, so neither overwrites the other. Cannot be sent with `policy`, which states its own mode. When the app runs as another user, refused to a caller who is neither an admin nor in 'wm_deployers', and to an operator with builder rights even in 'wm_deployers'; they change the mode by deploying.",
        ),
      ),
      deployment_message: v.string(),
      custom_path: v.string(),
      preserve_on_behalf_of: v.pipe(
        v.boolean(),
        v.description(
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original on_behalf_of value in the policy instead of overwriting it.",
        ),
      ),
      labels: v.array(v.string()),
      skip_draft_deletion: v.pipe(
        v.boolean(),
        v.description(
          'When true (set by the CLI / git sync), deploying this app does not delete an existing user draft at the same path.',
        ),
      ),
      allow_kind_change: v.pipe(
        v.boolean(),
        v.description(
          'When true, this deploy may switch the app between low-code and raw. Without it, deploying a value to an app of the other kind is refused so an app is never converted by accident.',
        ),
      ),
    }),
  ),
  response: AppDeployedSchema,
})

export const postWWorkspaceAppsCreateRawSourceHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.object({
    path: v.string(),
    summary: v.string(),
    value: v.pipe(
      v.object({
        files: v.record(v.string(), v.string()),
        runnables: v.optional(v.object({})),
        data: v.optional(v.object({})),
      }),
      v.description(
        "The raw app's value. `files` maps each source path to its content and must contain an entry point; `runnables` and `data` are carried through unchanged.",
      ),
    ),
    policy: PolicySchema,
    deployment_message: v.optional(v.string()),
    custom_path: v.optional(v.string()),
    preserve_on_behalf_of: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original on_behalf_of value in the policy instead of overwriting it.",
        ),
      ),
    ),
    labels: v.optional(v.array(v.string())),
    skip_draft_deletion: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'When true (set by the CLI / git sync), deploying this app does not delete an existing user draft at the same path.',
        ),
      ),
    ),
  }),
})

export const postWWorkspaceAppsUpdateRawSourcePathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  json: v.object({
    path: v.optional(v.string()),
    summary: v.optional(v.string()),
    value: v.pipe(
      v.object({
        files: v.record(v.string(), v.string()),
        runnables: v.optional(v.object({})),
        data: v.optional(v.object({})),
      }),
      v.description(
        "The raw app's value. `files` maps each source path (e.g. `/index.tsx`, `/App.tsx`, `/package.json`) to its content and must contain an entry point (`/index.tsx`, `/index.ts` or `/index.js`); `runnables` and `data` are carried through unchanged.",
      ),
    ),
    policy: v.optional(PolicySchema),
    deployment_message: v.optional(v.string()),
    custom_path: v.optional(v.string()),
    preserve_on_behalf_of: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original on_behalf_of value in the policy instead of overwriting it.",
        ),
      ),
    ),
    labels: v.optional(v.array(v.string())),
    skip_draft_deletion: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'When true (set by the CLI / git sync), deploying this app does not delete an existing user draft at the same path.',
        ),
      ),
    ),
    allow_kind_change: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'When true, this deploy may switch the app between low-code and raw. Without it, deploying a value to an app of the other kind is refused so an app is never converted by accident.',
        ),
      ),
    ),
  }),
  response: AppDeployedSchema,
})

export const postWWorkspaceAppsUpdateRawPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  form: v.partial(
    v.object({
      app: v.partial(
        v.object({
          path: v.string(),
          summary: v.string(),
          value: v.any(),
          policy: v.partial(
            v.object({
              triggerables: v.record(v.string(), v.object({})),
              triggerables_v2: v.record(v.string(), v.object({})),
              s3_inputs: v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.object({})),
              ),
              allowed_s3_keys: v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.partial(v.object({ s3_path: v.string(), resource: v.string() }))),
              ),
              execution_mode: v.pipe(
                v.picklist(['viewer', 'publisher', 'guest', 'anonymous']),
                v.description(
                  "Who may open the app, and who its runnables execute as. Optional, and what omitting it means depends on the operation: creating an app defaults it to `publisher` (runs on behalf of the app's publisher and requires an authenticated viewer), while updating one keeps the mode the app is already deployed under. Neither `anonymous`, which makes the app publicly executable, nor `guest`, which opens it to anyone the identity provider authenticates, is ever assumed. Widening an app to `guest` is gated by the `RestrictGuestAppDeployment` protection rule",
                ),
              ),
              on_behalf_of: v.pipe(
                v.string(),
                v.description(
                  "The user or group the app runs as in anonymous or publisher mode (e.g. 'u/admin' or 'g/mygroup'). The authority for the app's identity.",
                ),
              ),
              on_behalf_of_email: v.pipe(
                v.string(),
                v.description(
                  'Address of `on_behalf_of`, written through from it on every save and returned as stored. Optional; when absent it is derived from `on_behalf_of`. Sending it is optional too; it must name the same account as `on_behalf_of`, and a pair that disagrees is rejected.',
                ),
              ),
              sandbox: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                v.description(
                  "Publisher opt-in to app sandbox isolation (alpha). When true the app is isolated from each viewer's Windmill session. When false/absent the app runs same-origin with the session of viewers who are members of the app's workspace; anonymous viewers and everyone else always get the isolated render.\n",
                ),
              ),
              frontend_sdk_scopes: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
                v.description(
                  "Raw apps: author-declared scopes for the frontend SDK token. Takes effect only when `sandbox` is also true — an unsandboxed bundle runs with the viewer's own session, so no token is advertised or minted for it and this list stays inert. On a sandboxed app a non-empty list lets viewers mint (after consenting) a short-lived token carrying their own identity restricted to these scopes, handed to the app bundle so `windmill-client` calls run as the viewer. Must be a subset of the server's curated allowlist (jobs:run, jobs:read, users:read, resources:read, variables:read, flow_conversations:read, flow_conversations:write). Every such token can call whoami without consent, whether `users:read` is declared or not.\n",
                ),
              ),
            }),
          ),
          deployment_message: v.string(),
          custom_path: v.string(),
          preserve_on_behalf_of: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              "When true and the caller is a member of the 'wm_deployers' group, preserves the original on_behalf_of value in the policy instead of overwriting it.",
            ),
          ),
          labels: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          skip_draft_deletion: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'When true (set by the CLI / git sync), deploying this app does not delete an existing user draft at the same path.',
            ),
          ),
          allow_kind_change: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'When true, this deploy may switch the app between low-code and raw. Without it, deploying a value to an app of the other kind is refused so an app is never converted by accident.',
            ),
          ),
        }),
      ),
      js: v.string(),
      css: v.string(),
    }),
  ),
  response: AppDeployedSchema,
})

export const getWWorkspaceAppsCustomPathExistsCustomPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), custom_path: v.string() }),
  response: v.boolean(),
})

export const postWWorkspaceAppsSignS3ObjectsHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.object({
    s3_objects: v.array(S3ObjectSchema),
    expiry_secs: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'how long the signature stays valid, in seconds. Defaults to 43200 (12h) and is clamped server-side to [60, 604800] (1 minute to 7 days).',
        ),
      ),
    ),
  }),
  response: v.array(S3ObjectSchema),
})

export const postWWorkspaceAppsUExecuteComponentPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  json: v.object({
    component: v.string(),
    path: v.optional(v.string()),
    version: v.optional(v.pipe(v.number(), v.integer())),
    args: v.any(),
    raw_code: v.optional(
      v.object({
        content: v.string(),
        language: v.string(),
        path: v.optional(v.string()),
        lock: v.optional(v.string()),
        cache_ttl: v.optional(v.pipe(v.number(), v.integer())),
        tag: v.optional(v.string()),
        modules: v.optional(
          v.pipe(
            v.nullable(v.record(v.string(), ScriptModuleSchema)),
            v.description(
              'Additional modules keyed by relative file path. Honored in preview only: a deployed app runs the modules stored with its runnable.',
            ),
          ),
        ),
      }),
    ),
    id: v.optional(v.pipe(v.number(), v.integer())),
    force_viewer_static_fields: v.optional(v.object({})),
    force_viewer_one_of_fields: v.optional(v.object({})),
    force_viewer_allow_user_resources: v.optional(v.array(v.string())),
    force_viewer_sensitive_inputs: v.optional(v.array(v.string())),
    force_viewer_delete_after_secs: v.optional(v.pipe(v.number(), v.integer())),
    run_query_params: v.optional(v.pipe(v.object({}), v.description('Runnable query parameters'))),
    temp_script_refs: v.optional(
      v.pipe(
        v.nullable(v.record(v.string(), v.string())),
        v.description(
          'Map of relative-import script path -> temp storage hash. Only honored for inline-script (raw_code) execution so app dev resolves those imports from not-yet-deployed local content.',
        ),
      ),
    ),
    on_behalf_of: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'Preview mode (force_viewer_static_fields set) only: run as this identity (an email, `u/<username>` or `g/<group>`) instead of the caller. Naming anyone other than yourself requires being an admin or a member of wm_deployers.',
        ),
      ),
    ),
    viewer_data_access: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description(
          "Preview mode only: the inline runnable's viewer_data_access policy setting (run mode reads it from the deployed policy).",
        ),
      ),
    ),
  }),
})

export const postWWorkspaceAppsUUploadS3FilePathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  query: v.partial(
    v.object({
      file_key: v.string(),
      file_extension: v.string(),
      s3_resource_path: v.string(),
      resource_type: v.string(),
      storage: v.string(),
      content_type: v.string(),
      content_disposition: v.string(),
    }),
  ),
  response: v.object({ file_key: v.string(), delete_token: v.string() }),
})

export const deleteWWorkspaceAppsUDeleteS3FileHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.object({ delete_token: v.string() }),
})

export const getWWorkspaceAppsULoadFileMetadataPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  query: v.object({
    file_key: v.string(),
    storage: v.optional(v.string()),
    sig: v.optional(v.string()),
    exp: v.optional(v.string()),
  }),
  response: WindmillFileMetadataSchema,
})

export const getWWorkspaceAppsULoadFilePreviewPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  query: v.object({
    file_key: v.string(),
    file_size_in_bytes: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    file_mime_type: v.optional(v.string()),
    csv_separator: v.optional(v.string()),
    csv_has_header: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    read_bytes_from: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    read_bytes_length: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    storage: v.optional(v.string()),
    sig: v.optional(v.string()),
    exp: v.optional(v.string()),
  }),
  response: WindmillFilePreviewSchema,
})

export const getWWorkspaceAppsULoadParquetPreviewPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  query: v.object({
    file_key: v.string(),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    sort_col: v.optional(v.string()),
    sort_desc: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    search_col: v.optional(v.string()),
    search_term: v.optional(v.string()),
    storage: v.optional(v.string()),
    filters: v.optional(v.string()),
    sig: v.optional(v.string()),
    exp: v.optional(v.string()),
  }),
})

export const getWWorkspaceAppsULoadCsvPreviewPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  query: v.object({
    file_key: v.string(),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    sort_col: v.optional(v.string()),
    sort_desc: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    search_col: v.optional(v.string()),
    search_term: v.optional(v.string()),
    storage: v.optional(v.string()),
    csv_separator: v.optional(v.string()),
    csv_has_header: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    filters: v.optional(v.string()),
    sig: v.optional(v.string()),
    exp: v.optional(v.string()),
  }),
})

export const getWWorkspaceAppsULoadTableCountPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  query: v.object({
    file_key: v.string(),
    search_col: v.optional(v.string()),
    search_term: v.optional(v.string()),
    storage: v.optional(v.string()),
    csv_separator: v.optional(v.string()),
    csv_has_header: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    filters: v.optional(v.string()),
    sig: v.optional(v.string()),
    exp: v.optional(v.string()),
  }),
  response: v.partial(v.object({ count: v.number() })),
})

export const getWWorkspaceAppsUDownloadS3ParquetFileAsCsvPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  query: v.object({
    file_key: v.string(),
    storage: v.optional(v.string()),
    sig: v.optional(v.string()),
    exp: v.optional(v.string()),
  }),
})

export const postWWorkspaceJobsRunFPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  query: v.partial(
    v.object({
      scheduled_for: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      scheduled_in_secs: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      skip_preprocessor: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      parent_job: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      tag: v.string(),
      job_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      include_header: v.string(),
      invisible_to_owner: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      memory_id: v.string(),
      take_over: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: ScriptArgsSchema,
})

export const postWWorkspaceJobsRunFvVersionHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    version: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(
    v.object({
      scheduled_for: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      scheduled_in_secs: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      skip_preprocessor: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      parent_job: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      tag: v.string(),
      job_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      include_header: v.string(),
      invisible_to_owner: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      memory_id: v.string(),
      take_over: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: ScriptArgsSchema,
})

export const postWWorkspaceJobsRunBatchRerunJobsHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.object({
    job_ids: v.array(v.string()),
    script_options_by_path: v.record(
      v.string(),
      v.partial(
        v.object({
          input_transforms: v.record(v.string(), InputTransformSchema),
          use_latest_version: v.boolean(),
        }),
      ),
    ),
    flow_options_by_path: v.record(
      v.string(),
      v.partial(
        v.object({
          input_transforms: v.record(v.string(), InputTransformSchema),
          use_latest_version: v.boolean(),
        }),
      ),
    ),
  }),
})

export const postWWorkspaceJobsRestartFIdHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      scheduled_for: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      scheduled_in_secs: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parent_job: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      tag: v.string(),
      job_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      include_header: v.string(),
      invisible_to_owner: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: v.object({
    step_id: v.pipe(
      v.string(),
      v.description(
        'top-level step id to restart the flow from (or the outermost container when restarting at a nested step)',
      ),
    ),
    branch_or_iteration_n: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'for branchall or loop at the top level, the iteration at which the flow should restart (optional)',
        ),
      ),
    ),
    flow_version: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'specific flow version to use for restart (optional, uses current version if not specified)',
        ),
      ),
    ),
    failed_only: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'for a parallel for-loop or branch-all at the restart point (`step_id`, or the last `nested_path` entry), keep the iterations (branches) that succeeded and rerun only the others from their first step, each in its original position. Cannot be combined with an iteration to restart at on that same step.',
        ),
      ),
    ),
    from_failed_step: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'with `failed_only`, resume each failed iteration (branch) at the step where it failed, keeping the steps before it, rather than rerunning it from its first step.',
        ),
      ),
    ),
    nested_path: v.optional(
      v.pipe(
        v.array(
          v.object({
            step_id: v.pipe(v.string(), v.description('step id at this nesting level')),
            branch_or_iteration_n: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'for ForLoop containers, the iteration to restart at (0-based; iterations 0..n-1 are preserved)',
                ),
              ),
            ),
          }),
        ),
        v.description(
          "path of additional steps to descend into AFTER `step_id`. Each entry represents one level of nesting inside the spawned child of the previous level's container (BranchOne / sequential ForLoop iteration / Subflow). When non-empty, the actual restart point is the LAST entry's step_id.",
        ),
      ),
    ),
  }),
})

export const postWWorkspaceJobsRunHHashHandler = defineHandler({
  param: v.object({ workspace: v.string(), hash: v.string() }),
  query: v.partial(
    v.object({
      scheduled_for: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      scheduled_in_secs: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      skip_preprocessor: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      parent_job: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      tag: v.string(),
      cache_ttl: v.string(),
      job_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      retry: v.string(),
      include_header: v.string(),
      invisible_to_owner: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: v.object({}),
})

export const postWWorkspaceJobsRunPreviewHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(
    v.object({
      include_header: v.string(),
      invisible_to_owner: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      timeout: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      job_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  json: PreviewSchema,
})

export const postWWorkspaceJobsRunInlinePreviewHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: PreviewInlineSchema,
  response: v.any(),
})

export const postWWorkspaceJobsRunInlinePPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  json: InlineScriptArgsSchema,
  response: v.any(),
})

export const postWWorkspaceJobsRunInlineHHashHandler = defineHandler({
  param: v.object({ workspace: v.string(), hash: v.string() }),
  json: InlineScriptArgsSchema,
  response: v.any(),
})

export const postWWorkspaceJobsRunWaitResultPreviewHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: PreviewSchema,
  response: v.any(),
})

export const postWWorkspaceJobsWorkflowAsCodeJobIdEntrypointHandler = defineHandler({
  param: v.object({ workspace: v.string(), job_id: v.string(), entrypoint: v.string() }),
  json: WorkflowTaskSchema,
})

export const postWWorkspaceJobsRunDependenciesHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.object({ raw_scripts: v.array(RawScriptForDependenciesSchema), entrypoint: v.string() }),
  response: v.object({ lock: v.string() }),
})

export const postWWorkspaceJobsRunDependenciesAsyncHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.object({ raw_scripts: v.array(RawScriptForDependenciesSchema), entrypoint: v.string() }),
})

export const postWWorkspaceJobsRunFlowDependenciesAsyncHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.object({ path: v.string(), flow_value: FlowValueSchema }),
})

export const postWWorkspaceJobsRunFlowTestPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  query: v.partial(
    v.object({
      job_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  json: v.partial(
    v.object({
      args: ScriptArgsSchema,
      steps: v.pipe(
        v.record(
          v.string(),
          v.partial(
            v.object({
              return_value: v.pipe(
                v.any(),
                v.description('the step is skipped and returns this value'),
              ),
              function: v.pipe(
                v.string(),
                v.description(
                  'name of a function of the code of `caller_job_id` that runs instead of the step (exported, in TypeScript)',
                ),
              ),
            }),
          ),
        ),
        v.description(
          'step id -> override. A step inside a subflow is named by the path of step ids to it, `sub:inner` for step `inner` of the subflow that step `sub` calls.',
        ),
      ),
      caller_job_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'the job whose code defines the replacing functions, usually the calling test; a script run or a script preview. Required with a `function` override.',
        ),
      ),
    }),
  ),
})

export const postWWorkspaceJobsRunPreviewFlowHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(
    v.object({
      include_header: v.string(),
      invisible_to_owner: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      job_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      memory_id: v.string(),
      take_over: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: FlowPreviewSchema,
})

export const postWWorkspaceJobsRunAgentPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  query: v.partial(
    v.object({
      memory_id: v.string(),
      take_over: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: v.partial(
    v.object({
      user_message: v.string(),
      user_attachments: v.array(v.any()),
      previous_messages: v.pipe(
        v.array(v.any()),
        v.description(
          "The history to answer from, as chat messages, when the agent's memory is off.\nAn agent with managed memory reads its conversation instead and ignores this.\n",
        ),
      ),
    }),
  ),
})

export const postWWorkspaceJobsRunWaitResultPreviewFlowHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(
    v.object({
      memory_id: v.string(),
      take_over: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: FlowPreviewSchema,
  response: v.any(),
})

export const postWWorkspaceJobsRunDynamicSelectHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: DynamicInputDataSchema,
})

export const getWWorkspaceJobsQueueListHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(
    v.object({
      order_desc: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      created_by: v.string(),
      parent_job: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      worker: v.string(),
      script_path_exact: v.string(),
      script_path_start: v.string(),
      schedule_path: v.string(),
      trigger_path: v.string(),
      trigger_kind: v.string(),
      script_hash: v.string(),
      started_before: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      started_after: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      success: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      scheduled_for_before_now: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      job_kinds: v.string(),
      suspended: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      running: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      args: v.string(),
      result: v.string(),
      allow_wildcards: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      tag: v.string(),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      all_workspaces: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      is_not_schedule: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.array(QueuedJobSchema),
})

export const getWWorkspaceJobsQueueCountHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(
    v.object({
      all_workspaces: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.object({
    database_length: v.pipe(v.number(), v.integer()),
    suspended: v.optional(v.pipe(v.number(), v.integer())),
  }),
})

export const getWWorkspaceJobsOldestHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(
    v.object({
      all_workspaces: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.partial(
    v.object({
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
})

export const getWWorkspaceJobsCompletedCountHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  response: v.object({ database_length: v.pipe(v.number(), v.integer()) }),
})

export const getWWorkspaceJobsCompletedCountJobsHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(
    v.object({
      completed_after_s_ago: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      success: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      tags: v.string(),
      all_workspaces: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.pipe(v.number(), v.integer()),
})

export const getWWorkspaceJobsListFilteredUuidsHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(
    v.object({
      order_desc: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      created_by: v.string(),
      label: v.string(),
      worker: v.string(),
      parent_job: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      script_path_exact: v.string(),
      script_path_start: v.string(),
      schedule_path: v.string(),
      script_hash: v.string(),
      started_before: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      started_after: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      created_before: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      created_after: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      completed_before: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      completed_after: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      created_before_queue: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      created_after_queue: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      running: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      scheduled_for_before_now: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      job_kinds: v.string(),
      suspended: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      args: v.string(),
      tag: v.string(),
      result: v.string(),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      is_skipped: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      resolved: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      is_flow_step: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      has_null_parent: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      success: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      status: v.picklist(['success', 'failure', 'canceled', 'skipped']),
      all_workspaces: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      is_not_schedule: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.array(v.string()),
})

export const getWWorkspaceJobsQueueListFilteredUuidsHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(
    v.object({
      order_desc: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      created_by: v.string(),
      parent_job: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      script_path_exact: v.string(),
      script_path_start: v.string(),
      schedule_path: v.string(),
      script_hash: v.string(),
      started_before: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      started_after: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      success: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      scheduled_for_before_now: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      job_kinds: v.string(),
      suspended: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      running: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      args: v.string(),
      result: v.string(),
      allow_wildcards: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      tag: v.string(),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      concurrency_key: v.string(),
      has_null_parent: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      all_workspaces: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      is_not_schedule: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.array(v.string()),
})

export const postWWorkspaceJobsQueueRunNowIdHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const postWWorkspaceJobsQueueCancelSelectionHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(
    v.object({
      force_cancel: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      all_workspaces: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: v.array(v.string()),
  response: v.array(v.string()),
})

export const getWWorkspaceJobsGetOtelTracesIdHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.array(v.object({})),
})

export const postWWorkspaceTriggerTriggerKindResumeSuspendedTriggerJobsTriggerPathHandler =
  defineHandler({
    param: v.object({
      workspace: v.string(),
      trigger_kind: JobTriggerKindSchema,
      trigger_path: v.string(),
    }),
    json: v.partial(
      v.object({
        job_ids: v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            'Optional list of specific job UUIDs to reassign. If not provided, all suspended jobs for the trigger will be reassigned.',
          ),
        ),
      }),
    ),
    response: v.string(),
  })

export const postWWorkspaceTriggerTriggerKindCancelSuspendedTriggerJobsTriggerPathHandler =
  defineHandler({
    param: v.object({
      workspace: v.string(),
      trigger_kind: JobTriggerKindSchema,
      trigger_path: v.string(),
    }),
    json: v.partial(
      v.object({
        job_ids: v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            'Optional list of specific job UUIDs to cancel. If not provided, all suspended jobs for the trigger will be canceled.',
          ),
        ),
      }),
    ),
    response: v.string(),
  })

export const getWWorkspaceJobsCompletedListHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(
    v.object({
      order_desc: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      created_by: v.string(),
      label: v.string(),
      worker: v.string(),
      parent_job: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      script_path_exact: v.string(),
      script_path_start: v.string(),
      schedule_path: v.string(),
      script_hash: v.string(),
      started_before: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      started_after: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      success: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      status: v.picklist(['success', 'failure', 'canceled', 'skipped']),
      job_kinds: v.string(),
      args: v.string(),
      result: v.string(),
      allow_wildcards: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      tag: v.string(),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      is_skipped: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      resolved: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      is_flow_step: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      has_null_parent: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      is_not_schedule: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.array(CompletedJobSchema),
})

export const getWWorkspaceJobsCompletedExportHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(ExportableCompletedJobSchema),
})

export const postWWorkspaceJobsCompletedImportHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.array(ExportableCompletedJobSchema),
})

export const getWWorkspaceJobsQueueExportHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(ExportableQueuedJobSchema),
})

export const postWWorkspaceJobsQueueImportHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.array(ExportableQueuedJobSchema),
})

export const postWWorkspaceJobsDeleteHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.pipe(
    v.array(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    v.description('Array of job IDs to delete'),
  ),
})

export const getWWorkspaceJobsRecentRunsHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(
    v.object({
      folder: v.string(),
      failed_ids_kind: v.picklist(['script', 'flow', 'agent']),
      failed_ids_path: v.string(),
    }),
  ),
  response: v.object({
    window_hours: v.pipe(v.number(), v.integer()),
    capped: v.pipe(
      v.boolean(),
      v.description(
        'the window holds more runs than were read, so counts cover the newest ones only',
      ),
    ),
    total_runs: v.pipe(v.number(), v.integer()),
    failed_runs: v.pipe(v.number(), v.integer()),
    failing_items: v.pipe(v.number(), v.integer()),
    running_items: v.pipe(v.number(), v.integer()),
    items: v.array(
      v.object({
        path: v.string(),
        kind: v.picklist(['script', 'flow', 'agent']),
        summary: v.optional(v.string()),
        status: RecentRunStatusSchema,
        failed_runs: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'unresolved failed runs of the item over the whole window, not only those in runs',
          ),
        ),
        failed_run_ids: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'the ids of those failed runs, only for the item named by failed_ids_kind and failed_ids_path',
            ),
          ),
        ),
        runs: v.array(
          v.object({
            id: v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            status: RecentRunStatusSchema,
            ran_at: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'when the run started, or was created for one that has not reported a start',
              ),
            ),
            duration_ms: v.optional(v.pipe(v.number(), v.integer())),
          }),
        ),
      }),
    ),
    hidden_items: v.pipe(
      v.array(RecentRunHiddenItemSchema),
      v.description(
        'the items the caller hid, within the folder, whether or not they ran in the window; their runs are left out of items and of every count',
      ),
    ),
  }),
})

export const postWWorkspaceJobsRecentRunsHideHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: RecentRunItemRefsSchema,
})

export const postWWorkspaceJobsRecentRunsUnhideHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: RecentRunItemRefsSchema,
})

export const getWWorkspaceJobsListHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(
    v.object({
      created_by: v.string(),
      label: v.string(),
      worker: v.string(),
      parent_job: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      script_path_exact: v.string(),
      script_path_start: v.string(),
      schedule_path: v.string(),
      script_hash: v.string(),
      started_before: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      started_after: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      created_before: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      created_after: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      completed_before: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      completed_after: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      created_before_queue: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      created_after_queue: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      running: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      scheduled_for_before_now: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      job_kinds: v.string(),
      suspended: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      args: v.string(),
      tag: v.string(),
      result: v.string(),
      allow_wildcards: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      trigger_kind: v.string(),
      is_skipped: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      resolved: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      is_flow_step: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      has_null_parent: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      success: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      status: v.picklist(['success', 'failure', 'canceled', 'skipped']),
      all_workspaces: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      is_not_schedule: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      excludes_entrypoint_override: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      broad_filter: v.string(),
    }),
  ),
  response: v.array(JobSchema),
})

export const getWWorkspaceJobsUGetIdHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      no_logs: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      no_code: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      approval_token: v.string(),
    }),
  ),
  response: JobSchema,
})

export const getWWorkspaceJobsUGetRootJobIdIdHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.string(),
})

export const getWWorkspaceJobsWorkerIsDrainingIdHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.boolean(),
})

export const getWWorkspaceJobsUGetLogsIdHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      remove_ansi_warnings: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
})

export const getWWorkspaceJobsUGetFlowAllLogsIdHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const getWWorkspaceJobsUGetFlowAllLogsStructuredIdHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.array(
    v.object({
      job_id: v.string(),
      label: v.pipe(
        v.string(),
        v.description("human-readable label describing the job's position in the flow tree"),
      ),
      kind: v.pipe(v.string(), v.description('job kind (script, flow, forloopflow, ...)')),
      flow_step_id: v.optional(v.nullable(v.string())),
      step_path: v.optional(
        v.pipe(v.nullable(v.string()), v.description('materialized step path (e.g. "a/b")')),
      ),
      depth: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('depth in the flow tree (0 for the root flow job)'),
      ),
      parent_module_type: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('parent module type (forloopflow, branchall, ...)'),
        ),
      ),
      sibling_index: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('1-based index of this job among siblings sharing the same step'),
      ),
      sibling_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('total number of siblings sharing the same step'),
      ),
      logs: v.string(),
    }),
  ),
})

export const getWWorkspaceJobsUGetFlowAllResultsIdHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      max_result_len: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      step: v.string(),
    }),
  ),
  response: v.object({
    enclosing_job: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'set when the requested job is itself a step of a larger flow run; id of the flow run directly enclosing it',
        ),
      ),
    ),
    entries: v.array(
      v.object({
        job_id: v.string(),
        label: v.pipe(
          v.string(),
          v.description("human-readable label describing the job's position in the flow tree"),
        ),
        kind: v.pipe(v.string(), v.description('job kind (script, flow, forloopflow, ...)')),
        flow_step_id: v.optional(v.nullable(v.string())),
        step_path: v.optional(
          v.pipe(v.nullable(v.string()), v.description('materialized step path (e.g. "a/b")')),
        ),
        depth: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('depth in the flow tree (0 for the root flow job)'),
        ),
        parent_module_type: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('parent module type (forloopflow, branchall, ...)'),
          ),
        ),
        sibling_index: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('1-based index of this job among siblings sharing the same step'),
        ),
        sibling_count: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('total number of siblings sharing the same step'),
        ),
        status: v.picklist([
          'success',
          'failure',
          'canceled',
          'skipped',
          'suspended',
          'running',
          'queued',
        ]),
        success: v.optional(v.boolean()),
        duration_ms: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        started_at: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        result_prefix: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'result JSON text truncated to the per-entry budget; absent until the job has completed',
            ),
          ),
        ),
        result_length: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'full length in characters of the result JSON text (greater than the prefix length when truncated)',
            ),
          ),
        ),
      }),
    ),
    truncated: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'true when the tree has more jobs than the entry cap; entries then hold the depth-first prefix',
        ),
      ),
    ),
    scope_filtered: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "true when the caller's token is tag-scoped; steps running on other tags are omitted",
        ),
      ),
    ),
    step_error: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'set when step was provided but could not be resolved; a diagnostic listing available step ids or iteration statuses',
        ),
      ),
    ),
  }),
})

export const getWWorkspaceJobsUGetCompletedLogsTailIdHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const getWWorkspaceJobsUGetArgsIdHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.any(),
})

export const postWWorkspaceJobsUQueueGetStartedAtByIdsHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.array(v.string()),
  response: v.array(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export const getWWorkspaceJobsUGetupdateIdHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      running: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      log_offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      stream_offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      get_progress: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      no_logs: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.partial(
    v.object({
      running: v.boolean(),
      completed: v.boolean(),
      new_logs: v.string(),
      log_offset: v.pipe(v.number(), v.integer()),
      mem_peak: v.pipe(v.number(), v.integer()),
      progress: v.pipe(v.number(), v.integer()),
      stream_offset: v.pipe(v.number(), v.integer()),
      new_result_stream: v.string(),
      flow_status: FlowStatusSchema,
      workflow_as_code_status: WorkflowStatusSchema,
    }),
  ),
})

export const getWWorkspaceJobsUGetupdateSseIdHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      running: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      log_offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      stream_offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      get_progress: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      only_result: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      no_logs: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      fast: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
})

export const getWWorkspaceJobsUGetLogFilePathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
})

export const getWWorkspaceJobsUGetFlowDebugInfoIdHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.any(),
})

export const getWWorkspaceJobsUCompletedGetIdHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: CompletedJobSchema,
})

export const getWWorkspaceJobsUCompletedGetResultIdHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      suspended_job: v.string(),
      resume_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      secret: v.string(),
      approver: v.string(),
    }),
  ),
  response: v.any(),
})

export const getWWorkspaceJobsUCompletedGetResultShapeIdHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(v.object({ json_path: v.string() })),
  response: v.object({
    type: v.pipe(
      v.string(),
      v.description('the JSON type of the value (object, array, string, ...)'),
    ),
    length: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description("characters in the value's JSON text"),
    ),
    keys: v.optional(
      v.pipe(v.array(v.string()), v.description('up to 20 of the keys, for an object')),
    ),
    item_count: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('the number of elements, for a list')),
    ),
    items: v.optional(
      v.pipe(
        v.array(
          v.object({
            length: v.pipe(v.number(), v.integer()),
            keys: v.optional(v.array(v.string())),
          }),
        ),
        v.description('the first 100 elements, for a list'),
      ),
    ),
  }),
})

export const getWWorkspaceJobsUCompletedGetResultMaybeIdHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      get_started: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      wait_for_child: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.object({
    completed: v.boolean(),
    result: v.any(),
    success: v.optional(v.boolean()),
    started: v.optional(v.boolean()),
    is_skipped: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'set when the job is completed; true if it ended as skipped (also counted as success)',
        ),
      ),
    ),
  }),
})

export const getWWorkspaceJobsUCompletedGetTimingIdHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.object({
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    started_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    duration_ms: v.optional(v.pipe(v.number(), v.integer())),
  }),
})

export const getWWorkspaceJobsUDispatchEventsIdHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.array(
    v.object({
      subscriber_path: v.string(),
      asset_kind: v.picklist([
        's3object',
        'resource',
        'variable',
        'ducklake',
        'datatable',
        'volume',
        'dbt',
      ]),
      asset_path: v.string(),
      outcome: v.picklist(['dispatched', 'join_pending', 'skipped']),
      child_job_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      partition: v.optional(v.string()),
      received_inputs: v.optional(v.pipe(v.number(), v.integer())),
      required_inputs: v.optional(v.pipe(v.number(), v.integer())),
      debounce_s: v.optional(v.pipe(v.number(), v.integer())),
      reason: v.optional(v.string()),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
})

export const getWWorkspaceJobsAssetDispatchEdgesHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.object({
    path_start: v.string(),
    created_after: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  response: v.array(
    v.object({
      producer_job_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      child_job_id: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Set for `dispatched`; absent for `join_pending` inputs.'),
        ),
      ),
      subscriber_path: v.string(),
      outcome: v.picklist(['dispatched', 'join_pending']),
      asset_kind: v.picklist([
        's3object',
        'resource',
        'variable',
        'ducklake',
        'datatable',
        'volume',
        'dbt',
      ]),
      asset_path: v.string(),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
})

export const postWWorkspaceJobsCompletedDeleteIdHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: CompletedJobSchema,
})

export const postWWorkspaceJobsCompletedResolveHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.object({
    job_ids: v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.maxLength(1000),
    ),
    note: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(2000)),
        v.description(
          "a person's explanation of why the failure is considered handled. Enterprise-only: ignored outside enterprise",
        ),
      ),
    ),
    superseded_by: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          "id of a later successful run of the same runnable that supersedes the failure. Verified server-side, and the resulting note is the server's own wording, so it is recorded regardless of licence. A claim that cannot be verified resolves nothing",
        ),
      ),
    ),
  }),
  response: v.array(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
})

export const postWWorkspaceJobsCompletedUnresolveHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.object({
    job_ids: v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.maxLength(1000),
    ),
  }),
  response: v.array(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
})

export const postWWorkspaceJobsUQueueCancelIdHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.partial(v.object({ reason: v.string() })),
})

export const postWWorkspaceJobsUQueueCancelPersistentPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  json: v.partial(v.object({ reason: v.string() })),
})

export const postWWorkspaceJobsUQueueForceCancelIdHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.partial(v.object({ reason: v.string() })),
})

export const getWWorkspaceJobsQueuePositionScheduledForHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    scheduled_for: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.description('The scheduled for timestamp in milliseconds'),
    ),
  }),
  response: v.partial(
    v.object({
      position: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The position in queue (1-based), null if not in queue or already running'),
      ),
    }),
  ),
})

export const getWWorkspaceJobsQueueScheduledForIdHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.pipe(v.number(), v.integer()),
})

export const getWWorkspaceJobsJobSignatureIdResumeIdHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    resume_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(v.object({ approver: v.string() })),
})

export const getWWorkspaceJobsResumeUrlsIdResumeIdHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    resume_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(
    v.object({
      approver: v.string(),
      flow_level: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.object({ approvalPage: v.string(), resume: v.string(), cancel: v.string() }),
})

export const getWWorkspaceJobsWacApprovalUrlsIdStepKeyHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    step_key: v.string(),
  }),
  query: v.partial(v.object({ approver: v.string() })),
  response: v.object({ approvalPage: v.string(), resume: v.string(), cancel: v.string() }),
})

export const getWWorkspaceJobsSlackApprovalIdHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
    approver: v.optional(v.string()),
    message: v.optional(v.string()),
    slack_resource_path: v.string(),
    channel_id: v.string(),
    flow_step_id: v.string(),
    default_args_json: v.optional(v.string()),
    dynamic_enums_json: v.optional(v.string()),
    resume_button_text: v.optional(v.string()),
    cancel_button_text: v.optional(v.string()),
  }),
})

export const getWWorkspaceJobsTeamsApprovalIdHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
    approver: v.optional(v.string()),
    message: v.optional(v.string()),
    team_name: v.string(),
    channel_name: v.string(),
    flow_step_id: v.string(),
    default_args_json: v.optional(v.string()),
    dynamic_enums_json: v.optional(v.string()),
    resume_button_text: v.optional(v.string()),
    cancel_button_text: v.optional(v.string()),
  }),
})

export const postWWorkspaceJobsUFlowResumeSuspendedJobIdHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    job_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.object({
    payload: v.optional(
      v.pipe(
        v.any(),
        v.description(
          "payload to send to the resumed job. On a denial, a string `reason` in it is shown in the step's error and the audit log.\n",
        ),
      ),
    ),
    approval_token: v.optional(
      v.pipe(v.string(), v.description('approval token for unauthenticated access')),
    ),
    approved: v.pipe(
      v.optional(v.boolean(), true),
      v.description('whether to approve (true) or cancel (false) the job'),
    ),
  }),
})

export const getWWorkspaceJobsUFlowApprovalInfoJobIdHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    job_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(v.object({ token: v.string() })),
  response: v.object({
    flow_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    form_schema: v.optional(v.pipe(v.any(), v.description('form schema for the approval step'))),
    description: v.optional(v.pipe(v.any(), v.description('description of the approval step'))),
    approval_conditions: v.optional(
      v.object({
        user_auth_required: v.boolean(),
        user_groups_required: v.array(v.string()),
        self_approval_disabled: v.boolean(),
      }),
    ),
    can_approve: v.pipe(
      v.boolean(),
      v.description('whether the current user/token holder can approve'),
    ),
    user_auth_required: v.pipe(
      v.boolean(),
      v.description('whether user authentication is required to approve'),
    ),
    hide_cancel: v.optional(
      v.pipe(v.boolean(), v.description('whether to hide the cancel button in the UI')),
    ),
    skin: v.pipe(
      v.picklist(['detailed', 'minimal']),
      v.description('how the approval page presents the request'),
    ),
    step_summary: v.optional(
      v.pipe(v.string(), v.description('summary of the approval step, for the page title')),
    ),
    flow_summary: v.optional(
      v.pipe(v.string(), v.description('summary of the flow or workflow the approval belongs to')),
    ),
    required_events: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('approvals the step requires; absent for a workflow as code'),
      ),
    ),
    approvers: v.array(
      v.object({
        resume_id: v.pipe(v.number(), v.integer()),
        approver: v.string(),
        approved_at: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        approved: v.optional(v.boolean()),
      }),
    ),
    view_token: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Share-read-link token for the flow. An authenticated workspace member can append it as a `view_token` query param on the run page to read a flow they don't otherwise have access to.",
        ),
      ),
    ),
  }),
})

export const getWWorkspaceJobsUResumeIdResumeIdSignatureHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    resume_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    signature: v.string(),
  }),
  query: v.partial(v.object({ payload: v.string(), approver: v.string() })),
})

export const postWWorkspaceJobsUResumeIdResumeIdSignatureHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    resume_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    signature: v.string(),
  }),
  query: v.partial(v.object({ approver: v.string() })),
  json: v.object({}),
})

export const getWWorkspaceJobsFlowUserStatesIdKeyHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    key: v.string(),
  }),
  response: v.any(),
})

export const postWWorkspaceJobsFlowUserStatesIdKeyHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    key: v.string(),
  }),
  json: v.any(),
})

export const postWWorkspaceJobsFlowResumeIdHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.object({}),
})

export const getWWorkspaceJobsUCancelIdResumeIdSignatureHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    resume_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    signature: v.string(),
  }),
  query: v.partial(v.object({ approver: v.string() })),
})

export const postWWorkspaceJobsUCancelIdResumeIdSignatureHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    resume_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    signature: v.string(),
  }),
  query: v.partial(v.object({ approver: v.string() })),
  json: v.object({}),
})

export const getWWorkspaceJobsUGetFlowIdResumeIdSignatureHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    resume_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    signature: v.string(),
  }),
  query: v.partial(v.object({ approver: v.string() })),
  response: v.object({
    job: JobSchema,
    approvers: v.array(
      v.object({
        resume_id: v.pipe(v.number(), v.integer()),
        approver: v.string(),
        approved_at: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        approved: v.optional(v.boolean()),
      }),
    ),
    view_token: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Share-read-link token for the parent flow. An authenticated workspace member can append it as a `view_token` query param on the run page to read a flow they don't otherwise have access to.",
        ),
      ),
    ),
  }),
})

export const postWWorkspaceSchedulesCreateHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: NewScheduleSchema,
})

export const postWWorkspaceSchedulesUpdatePathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  json: EditScheduleSchema,
})

export const postWWorkspaceSchedulesSetenabledPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  json: v.object({
    enabled: v.boolean(),
    force: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Bypass the parent-state conflict warning when enabling a schedule in a fork whose parent has the same path enabled.\n',
        ),
      ),
    ),
  }),
})

export const deleteWWorkspaceSchedulesDeletePathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
})

export const getWWorkspaceSchedulesGetPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  query: v.partial(
    v.object({
      get_draft: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.intersect([ScheduleSchema, UserDraftOverlaySchema]),
})

export const getWWorkspaceSchedulesExistsPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  response: v.boolean(),
})

export const getWWorkspaceSchedulesListHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      args: v.string(),
      path: v.string(),
      is_flow: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      path_start: v.string(),
      schedule_path: v.string(),
      description: v.string(),
      summary: v.string(),
      broad_filter: v.string(),
      label: v.string(),
      include_draft_only: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.array(ScheduleSchema),
})

export const getWWorkspaceSchedulesListWithJobsHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(ScheduleWJobsSchema),
})

export const postWWorkspaceSchedulesSetdefaulthandlerHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.object({
    handler_type: v.picklist(['error', 'recovery', 'success']),
    override_existing: v.boolean(),
    path: v.optional(v.string()),
    extra_args: v.optional(v.object({})),
    number_of_occurence: v.optional(v.pipe(v.number(), v.integer())),
    number_of_occurence_exact: v.optional(v.boolean()),
    workspace_handler_muted: v.optional(v.boolean()),
  }),
})

export const postWWorkspaceOpenapiGenerateHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: GenerateOpenapiSpecSchema,
})

export const postWWorkspaceOpenapiDownloadHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: GenerateOpenapiSpecSchema,
})

export const postWWorkspaceHttpTriggersCreateManyHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.array(NewHttpTriggerSchema),
})

export const postWWorkspaceHttpTriggersCreateHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: NewHttpTriggerSchema,
})

export const postWWorkspaceHttpTriggersUpdatePathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  json: EditHttpTriggerSchema,
})

export const deleteWWorkspaceHttpTriggersDeletePathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
})

export const getWWorkspaceHttpTriggersGetPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  query: v.partial(
    v.object({
      get_draft: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.intersect([HttpTriggerSchema, UserDraftOverlaySchema]),
})

export const getWWorkspaceHttpTriggersListHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      path: v.string(),
      is_flow: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      path_start: v.string(),
      label: v.string(),
      include_draft_only: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.array(HttpTriggerSchema),
})

export const getWWorkspaceHttpTriggersExistsPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  response: v.boolean(),
})

export const postWWorkspaceHttpTriggersRouteExistsHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.object({
    route_path: v.string(),
    http_method: HttpMethodSchema,
    trigger_path: v.optional(v.string()),
    workspaced_route: v.optional(v.boolean()),
  }),
  response: v.boolean(),
})

export const postWWorkspaceHttpTriggersSetmodePathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  json: v.object({
    mode: TriggerModeSchema,
    force: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
        ),
      ),
    ),
  }),
})

export const postWWorkspaceWebsocketTriggersCreateHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: NewWebsocketTriggerSchema,
})

export const postWWorkspaceWebsocketTriggersUpdatePathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  json: EditWebsocketTriggerSchema,
})

export const deleteWWorkspaceWebsocketTriggersDeletePathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
})

export const getWWorkspaceWebsocketTriggersGetPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  query: v.partial(
    v.object({
      get_draft: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.intersect([WebsocketTriggerSchema, UserDraftOverlaySchema]),
})

export const getWWorkspaceWebsocketTriggersListHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      path: v.string(),
      is_flow: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      path_start: v.string(),
      label: v.string(),
      include_draft_only: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.array(WebsocketTriggerSchema),
})

export const getWWorkspaceWebsocketTriggersExistsPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  response: v.boolean(),
})

export const postWWorkspaceWebsocketTriggersSetmodePathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  json: v.object({
    mode: TriggerModeSchema,
    force: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
        ),
      ),
    ),
  }),
})

export const postWWorkspaceWebsocketTriggersTestHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.object({
    url: v.string(),
    url_runnable_args: v.optional(ScriptArgsSchema),
    can_return_message: v.boolean(),
  }),
})

export const postWWorkspaceKafkaTriggersCreateHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: NewKafkaTriggerSchema,
})

export const postWWorkspaceKafkaTriggersUpdatePathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  json: EditKafkaTriggerSchema,
})

export const deleteWWorkspaceKafkaTriggersDeletePathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
})

export const getWWorkspaceKafkaTriggersGetPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  query: v.partial(
    v.object({
      get_draft: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.intersect([KafkaTriggerSchema, UserDraftOverlaySchema]),
})

export const getWWorkspaceKafkaTriggersListHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      path: v.string(),
      is_flow: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      path_start: v.string(),
      label: v.string(),
      include_draft_only: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.array(KafkaTriggerSchema),
})

export const getWWorkspaceKafkaTriggersExistsPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  response: v.boolean(),
})

export const postWWorkspaceKafkaTriggersSetmodePathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  json: v.object({
    mode: TriggerModeSchema,
    force: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
        ),
      ),
    ),
  }),
})

export const postWWorkspaceKafkaTriggersTestHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.object({ connection: v.object({}) }),
})

export const postWWorkspaceKafkaTriggersResetOffsetsPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
})

export const postWWorkspaceKafkaTriggersCommitOffsetsPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  json: v.object({
    topic: v.string(),
    partition: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    offset: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const postWWorkspaceNatsTriggersCreateHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: NewNatsTriggerSchema,
})

export const postWWorkspaceNatsTriggersUpdatePathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  json: EditNatsTriggerSchema,
})

export const deleteWWorkspaceNatsTriggersDeletePathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
})

export const getWWorkspaceNatsTriggersGetPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  query: v.partial(
    v.object({
      get_draft: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.intersect([NatsTriggerSchema, UserDraftOverlaySchema]),
})

export const getWWorkspaceNatsTriggersListHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      path: v.string(),
      is_flow: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      path_start: v.string(),
      label: v.string(),
      include_draft_only: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.array(NatsTriggerSchema),
})

export const getWWorkspaceNatsTriggersExistsPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  response: v.boolean(),
})

export const postWWorkspaceNatsTriggersSetmodePathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  json: v.object({
    mode: TriggerModeSchema,
    force: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
        ),
      ),
    ),
  }),
})

export const postWWorkspaceNatsTriggersTestHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.object({ connection: v.object({}) }),
})

export const postWWorkspaceSqsTriggersCreateHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: NewSqsTriggerSchema,
})

export const postWWorkspaceSqsTriggersUpdatePathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  json: EditSqsTriggerSchema,
})

export const deleteWWorkspaceSqsTriggersDeletePathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
})

export const getWWorkspaceSqsTriggersGetPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  query: v.partial(
    v.object({
      get_draft: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.intersect([SqsTriggerSchema, UserDraftOverlaySchema]),
})

export const getWWorkspaceSqsTriggersListHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      path: v.string(),
      is_flow: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      path_start: v.string(),
      label: v.string(),
      include_draft_only: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.array(SqsTriggerSchema),
})

export const getWWorkspaceSqsTriggersExistsPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  response: v.boolean(),
})

export const postWWorkspaceSqsTriggersSetmodePathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  json: v.object({
    mode: TriggerModeSchema,
    force: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
        ),
      ),
    ),
  }),
})

export const postWWorkspaceSqsTriggersTestHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.object({ connection: v.object({}) }),
})

export const getWWorkspaceNativeTriggersIntegrationsListHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  response: v.array(WorkspaceIntegrationsSchema),
})

export const getWWorkspaceNativeTriggersIntegrationsWorkspaceAppsHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  response: v.array(NativeServiceNameSchema),
})

export const getWWorkspaceNativeTriggersIntegrationsServiceNameRequiredScopesHandler =
  defineHandler({
    param: v.object({ workspace: v.string(), service_name: NativeServiceNameSchema }),
    response: v.array(v.string()),
  })

export const getWWorkspaceNativeTriggersIntegrationsServiceNameExistsHandler = defineHandler({
  param: v.object({ workspace: v.string(), service_name: NativeServiceNameSchema }),
  response: v.boolean(),
})

export const postWWorkspaceNativeTriggersIntegrationsServiceNameCreateHandler = defineHandler({
  param: v.object({ workspace: v.string(), service_name: NativeServiceNameSchema }),
  json: WorkspaceOAuthConfigSchema,
})

export const postWWorkspaceNativeTriggersIntegrationsServiceNameGenerateConnectUrlHandler =
  defineHandler({
    param: v.object({ workspace: v.string(), service_name: NativeServiceNameSchema }),
    json: v.partial(v.object({ scopes: v.array(v.string()) })),
    response: v.string(),
  })

export const getWWorkspaceNativeTriggersIntegrationsServiceNameInstanceSharingAvailableHandler =
  defineHandler({
    param: v.object({ workspace: v.string(), service_name: NativeServiceNameSchema }),
    response: v.boolean(),
  })

export const getWWorkspaceNativeTriggersIntegrationsServiceNameConnectionsHandler = defineHandler({
  param: v.object({ workspace: v.string(), service_name: NativeServiceNameSchema }),
  response: v.array(NativeTriggerConnectionSchema),
})

export const deleteWWorkspaceNativeTriggersIntegrationsServiceNameConnectionsDeleteHandler =
  defineHandler({
    param: v.object({ workspace: v.string(), service_name: NativeServiceNameSchema }),
    query: v.object({ path: v.string() }),
    response: v.string(),
  })

export const postWWorkspaceNativeTriggersIntegrationsServiceNameWorkspaceConnectionHandler =
  defineHandler({
    param: v.object({ workspace: v.string(), service_name: NativeServiceNameSchema }),
    json: v.partial(
      v.object({
        path: v.pipe(
          v.nullable(v.string()),
          v.description('The connection to share, or null to stop sharing'),
        ),
      }),
    ),
    response: v.string(),
  })

export const deleteWWorkspaceNativeTriggersIntegrationsServiceNameDeleteHandler = defineHandler({
  param: v.object({ workspace: v.string(), service_name: NativeServiceNameSchema }),
})

export const postWWorkspaceNativeTriggersIntegrationsServiceNameCallbackHandler = defineHandler({
  param: v.object({ workspace: v.string(), service_name: NativeServiceNameSchema }),
  json: v.object({ code: v.string(), state: v.string() }),
  response: TokenResponseSchema,
})

export const postWWorkspaceNativeTriggersServiceNameCreateHandler = defineHandler({
  param: v.object({ workspace: v.string(), service_name: NativeServiceNameSchema }),
  json: NativeTriggerDataSchema,
  response: CreateTriggerResponseSchema,
})

export const postWWorkspaceNativeTriggersServiceNameUpdateExternalIdHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    service_name: NativeServiceNameSchema,
    external_id: v.string(),
  }),
  json: NativeTriggerDataSchema,
})

export const getWWorkspaceNativeTriggersServiceNameGetExternalIdHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    service_name: NativeServiceNameSchema,
    external_id: v.string(),
  }),
  response: NativeTriggerWithExternalSchema,
})

export const deleteWWorkspaceNativeTriggersServiceNameDeleteExternalIdHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    service_name: NativeServiceNameSchema,
    external_id: v.string(),
  }),
})

export const postWWorkspaceNativeTriggersServiceNameSetenabledExternalIdHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    service_name: NativeServiceNameSchema,
    external_id: v.string(),
  }),
  json: v.object({ enabled: v.boolean() }),
})

export const getWWorkspaceNativeTriggersServiceNameListHandler = defineHandler({
  param: v.object({ workspace: v.string(), service_name: NativeServiceNameSchema }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      path: v.string(),
      is_flow: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      label: v.string(),
      include_draft_only: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.array(NativeTriggerSchema),
})

export const getWWorkspaceNativeTriggersServiceNameExistsExternalIdHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    service_name: NativeServiceNameSchema,
    external_id: v.string(),
  }),
  response: v.boolean(),
})

export const postWWorkspaceNativeTriggersServiceNameSyncHandler = defineHandler({
  param: v.object({ workspace: v.string(), service_name: NativeServiceNameSchema }),
})

export const getWWorkspaceNativeTriggersNextcloudEventsHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(v.object({ connection_path: v.string() })),
  response: v.array(NextCloudEventTypeSchema),
})

export const getWWorkspaceNativeTriggersGoogleCalendarsHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(v.object({ connection_path: v.string() })),
  response: v.array(GoogleCalendarEntrySchema),
})

export const getWWorkspaceNativeTriggersGoogleDriveFilesHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.object({
    connection_path: v.optional(v.string()),
    q: v.optional(v.string()),
    parent_id: v.optional(v.string()),
    page_token: v.optional(v.string()),
    shared_with_me: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: GoogleDriveFilesResponseSchema,
})

export const getWWorkspaceNativeTriggersGoogleDriveSharedDrivesHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(v.object({ connection_path: v.string() })),
  response: v.array(SharedDriveEntrySchema),
})

export const getWWorkspaceNativeTriggersGithubReposHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(v.object({ connection_path: v.string() })),
  response: v.array(GithubRepoEntrySchema),
})

export const postWWorkspaceMqttTriggersCreateHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: NewMqttTriggerSchema,
})

export const postWWorkspaceMqttTriggersUpdatePathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  json: EditMqttTriggerSchema,
})

export const deleteWWorkspaceMqttTriggersDeletePathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
})

export const getWWorkspaceMqttTriggersGetPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  query: v.partial(
    v.object({
      get_draft: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.intersect([MqttTriggerSchema, UserDraftOverlaySchema]),
})

export const getWWorkspaceMqttTriggersListHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      path: v.string(),
      is_flow: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      path_start: v.string(),
      label: v.string(),
      include_draft_only: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.array(MqttTriggerSchema),
})

export const getWWorkspaceMqttTriggersExistsPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  response: v.boolean(),
})

export const postWWorkspaceMqttTriggersSetmodePathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  json: v.object({
    mode: TriggerModeSchema,
    force: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
        ),
      ),
    ),
  }),
})

export const postWWorkspaceMqttTriggersTestHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.object({ connection: v.object({}) }),
})

export const postWWorkspaceAmqpTriggersCreateHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: NewAmqpTriggerSchema,
})

export const postWWorkspaceAmqpTriggersUpdatePathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  json: EditAmqpTriggerSchema,
})

export const deleteWWorkspaceAmqpTriggersDeletePathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
})

export const getWWorkspaceAmqpTriggersGetPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  query: v.partial(
    v.object({
      get_draft: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.intersect([AmqpTriggerSchema, UserDraftOverlaySchema]),
})

export const getWWorkspaceAmqpTriggersListHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      path: v.string(),
      is_flow: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      path_start: v.string(),
      label: v.string(),
      include_draft_only: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.array(AmqpTriggerSchema),
})

export const getWWorkspaceAmqpTriggersExistsPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  response: v.boolean(),
})

export const postWWorkspaceAmqpTriggersSetmodePathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  json: v.object({
    mode: TriggerModeSchema,
    force: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
        ),
      ),
    ),
  }),
})

export const postWWorkspaceAmqpTriggersTestHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.object({
    amqp_resource_path: v.pipe(
      v.string(),
      v.description('Path to the AMQP resource containing broker connection configuration'),
    ),
  }),
})

export const postWWorkspaceGcpTriggersCreateHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: GcpTriggerDataSchema,
})

export const postWWorkspaceGcpTriggersUpdatePathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  json: GcpTriggerDataSchema,
})

export const deleteWWorkspaceGcpTriggersDeletePathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
})

export const getWWorkspaceGcpTriggersGetPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  query: v.partial(
    v.object({
      get_draft: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.intersect([GcpTriggerSchema, UserDraftOverlaySchema]),
})

export const getWWorkspaceGcpTriggersListHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      path: v.string(),
      is_flow: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      path_start: v.string(),
      label: v.string(),
      include_draft_only: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.array(GcpTriggerSchema),
})

export const getWWorkspaceGcpTriggersExistsPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  response: v.boolean(),
})

export const postWWorkspaceGcpTriggersSetmodePathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  json: v.object({
    mode: TriggerModeSchema,
    force: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
        ),
      ),
    ),
  }),
})

export const postWWorkspaceGcpTriggersTestHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.object({ connection: v.object({}) }),
})

export const deleteWWorkspaceGcpTriggersSubscriptionsDeletePathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  json: DeleteGcpSubscriptionSchema,
})

export const deleteWWorkspaceGcpTriggersSubscriptionsDeleteHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: DeleteGcpSubscriptionSchema,
})

export const getWWorkspaceGcpTriggersTopicsListPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  query: v.partial(v.object({ project_id: v.string() })),
  response: v.array(v.string()),
})

export const getWWorkspaceGcpTriggersTopicsListHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(v.object({ project_id: v.string() })),
  response: v.array(v.string()),
})

export const postWWorkspaceGcpTriggersSubscriptionsListPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  json: GetAllTopicSubscriptionSchema,
  response: v.array(v.string()),
})

export const postWWorkspaceGcpTriggersSubscriptionsListHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: GetAllTopicSubscriptionSchema,
  response: v.array(v.string()),
})

export const postWWorkspaceAzureTriggersCreateHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: AzureTriggerDataSchema,
})

export const postWWorkspaceAzureTriggersUpdatePathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  json: AzureTriggerDataSchema,
})

export const deleteWWorkspaceAzureTriggersDeletePathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
})

export const getWWorkspaceAzureTriggersGetPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  query: v.partial(
    v.object({
      get_draft: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.intersect([AzureTriggerSchema, UserDraftOverlaySchema]),
})

export const getWWorkspaceAzureTriggersListHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      path: v.string(),
      is_flow: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      path_start: v.string(),
      include_draft_only: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.array(AzureTriggerSchema),
})

export const getWWorkspaceAzureTriggersExistsPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  response: v.boolean(),
})

export const postWWorkspaceAzureTriggersSetmodePathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  json: v.object({
    mode: TriggerModeSchema,
    force: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
        ),
      ),
    ),
  }),
})

export const postWWorkspaceAzureTriggersTestHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: TestAzureConnectionSchema,
})

export const postWWorkspaceAzureTriggersNamespacesTopicsListPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  json: AzureListTopicsSchema,
  response: v.array(v.object({})),
})

export const postWWorkspaceAzureTriggersNamespacesSubscriptionsListPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  json: AzureListSubscriptionsSchema,
  response: v.array(v.object({})),
})

export const deleteWWorkspaceAzureTriggersSubscriptionsDeletePathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  json: AzureDeleteSubscriptionSchema,
})

export const postWWorkspaceAzureTriggersNamespacesListPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  response: v.array(AzureArmResourceSchema),
})

export const postWWorkspaceAzureTriggersBasicTopicsListPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  response: v.array(AzureArmResourceSchema),
})

export const getWWorkspacePostgresTriggersPostgresVersionPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  response: v.string(),
})

export const getWWorkspacePostgresTriggersIsValidPostgresConfigurationPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  response: v.boolean(),
})

export const postWWorkspacePostgresTriggersCreateTemplateScriptHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: TemplateScriptSchema,
})

export const getWWorkspacePostgresTriggersGetTemplateScriptIdHandler = defineHandler({
  param: v.object({ workspace: v.string(), id: v.string() }),
})

export const getWWorkspacePostgresTriggersSlotListPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  response: v.array(SlotListSchema),
})

export const postWWorkspacePostgresTriggersSlotCreatePathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  json: SlotSchema,
})

export const deleteWWorkspacePostgresTriggersSlotDeletePathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  json: SlotSchema,
})

export const getWWorkspacePostgresTriggersPublicationListPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  response: v.array(v.string()),
})

export const getWWorkspacePostgresTriggersPublicationGetPublicationPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string(), publication: v.string() }),
  response: PublicationDataSchema,
})

export const postWWorkspacePostgresTriggersPublicationCreatePublicationPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string(), publication: v.string() }),
  json: PublicationDataSchema,
})

export const postWWorkspacePostgresTriggersPublicationUpdatePublicationPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string(), publication: v.string() }),
  json: PublicationDataSchema,
})

export const deleteWWorkspacePostgresTriggersPublicationDeletePublicationPathHandler =
  defineHandler({
    param: v.object({ workspace: v.string(), path: v.string(), publication: v.string() }),
  })

export const postWWorkspacePostgresTriggersCreateHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: NewPostgresTriggerSchema,
})

export const postWWorkspacePostgresTriggersUpdatePathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  json: EditPostgresTriggerSchema,
})

export const deleteWWorkspacePostgresTriggersDeletePathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
})

export const getWWorkspacePostgresTriggersGetPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  query: v.partial(
    v.object({
      get_draft: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.intersect([PostgresTriggerSchema, UserDraftOverlaySchema]),
})

export const getWWorkspacePostgresTriggersListHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      path: v.string(),
      is_flow: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      path_start: v.string(),
      label: v.string(),
      include_draft_only: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.array(PostgresTriggerSchema),
})

export const getWWorkspacePostgresTriggersExistsPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  response: v.boolean(),
})

export const postWWorkspacePostgresTriggersSetmodePathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  json: v.object({
    mode: TriggerModeSchema,
    force: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
        ),
      ),
    ),
  }),
})

export const postWWorkspacePostgresTriggersTestHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.object({ database: v.string() }),
})

export const postWWorkspaceEmailTriggersCreateHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: NewEmailTriggerSchema,
})

export const postWWorkspaceEmailTriggersUpdatePathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  json: EditEmailTriggerSchema,
})

export const deleteWWorkspaceEmailTriggersDeletePathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
})

export const getWWorkspaceEmailTriggersGetPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  query: v.partial(
    v.object({
      get_draft: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.intersect([EmailTriggerSchema, UserDraftOverlaySchema]),
})

export const getWWorkspaceEmailTriggersListHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      path: v.string(),
      is_flow: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      path_start: v.string(),
      label: v.string(),
      include_draft_only: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.array(EmailTriggerSchema),
})

export const getWWorkspaceEmailTriggersExistsPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  response: v.boolean(),
})

export const postWWorkspaceEmailTriggersLocalPartExistsHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.object({
    local_part: v.string(),
    workspaced_local_part: v.optional(v.boolean()),
    trigger_path: v.optional(v.string()),
  }),
  response: v.boolean(),
})

export const postWWorkspaceEmailTriggersSetmodePathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  json: v.object({
    mode: TriggerModeSchema,
    force: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
        ),
      ),
    ),
  }),
})

export const getWWorkspaceGroupsListHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(GroupSchema),
})

export const getWWorkspaceGroupsListnamesHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(
    v.object({
      only_member_of: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.array(v.string()),
})

export const postWWorkspaceGroupsCreateHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.object({ name: v.string(), summary: v.optional(v.string()) }),
})

export const postWWorkspaceGroupsUpdateNameHandler = defineHandler({
  param: v.object({ workspace: v.string(), name: v.string() }),
  json: v.partial(v.object({ summary: v.string() })),
})

export const deleteWWorkspaceGroupsDeleteNameHandler = defineHandler({
  param: v.object({ workspace: v.string(), name: v.string() }),
})

export const getWWorkspaceGroupsGetNameHandler = defineHandler({
  param: v.object({ workspace: v.string(), name: v.string() }),
  response: GroupSchema,
})

export const postWWorkspaceGroupsAdduserNameHandler = defineHandler({
  param: v.object({ workspace: v.string(), name: v.string() }),
  json: v.partial(v.object({ username: v.string() })),
})

export const postWWorkspaceGroupsRemoveuserNameHandler = defineHandler({
  param: v.object({ workspace: v.string(), name: v.string() }),
  json: v.partial(v.object({ username: v.string() })),
})

export const getWWorkspaceGroupsHistoryGetNameHandler = defineHandler({
  param: v.object({ workspace: v.string(), name: v.string() }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(
    v.partial(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        changed_by: v.string(),
        changed_at: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        change_type: v.string(),
        member_affected: v.nullable(v.string()),
      }),
    ),
  ),
})

export const getWWorkspaceTriggersHistoryListHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      trigger_kind: v.string(),
      path: v.string(),
    }),
  ),
  response: v.array(TriggerHistoryEntrySchema),
})

export const getWWorkspaceFoldersListHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(FolderSchema),
})

export const getWWorkspaceFoldersListnamesHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      only_member_of: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.array(v.string()),
})

export const postWWorkspaceFoldersCreateHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.object({
    name: v.string(),
    display_name: v.optional(v.pipe(v.string(), v.description('Defaults to the name.'))),
    summary: v.optional(v.string()),
    owners: v.optional(v.array(v.string())),
    extra_perms: v.optional(v.record(v.string(), v.boolean())),
    default_permissioned_as: v.optional(FolderDefaultPermissionedAsSchema),
    labels: v.optional(v.array(v.string())),
  }),
})

export const postWWorkspaceFoldersUpdateNameHandler = defineHandler({
  param: v.object({ workspace: v.string(), name: v.string() }),
  json: v.partial(
    v.object({
      summary: v.string(),
      display_name: v.string(),
      owners: v.array(v.string()),
      extra_perms: v.record(v.string(), v.boolean()),
      default_permissioned_as: FolderDefaultPermissionedAsSchema,
      labels: v.array(v.string()),
    }),
  ),
})

export const deleteWWorkspaceFoldersDeleteNameHandler = defineHandler({
  param: v.object({ workspace: v.string(), name: v.string() }),
})

export const getWWorkspaceFoldersGetNameHandler = defineHandler({
  param: v.object({ workspace: v.string(), name: v.string() }),
  response: FolderSchema,
})

export const getWWorkspaceFoldersExistsNameHandler = defineHandler({
  param: v.object({ workspace: v.string(), name: v.string() }),
  response: v.boolean(),
})

export const getWWorkspaceFoldersGetusageNameHandler = defineHandler({
  param: v.object({ workspace: v.string(), name: v.string() }),
  response: v.object({
    scripts: v.number(),
    flows: v.number(),
    apps: v.number(),
    resources: v.pipe(v.number(), v.description('resources other than AI agents')),
    agents: v.pipe(v.number(), v.description('saved AI agents (resources of type `ai_agent`)')),
    variables: v.number(),
    schedules: v.number(),
  }),
})

export const postWWorkspaceFoldersAddownerNameHandler = defineHandler({
  param: v.object({ workspace: v.string(), name: v.string() }),
  json: v.object({ owner: v.string() }),
})

export const postWWorkspaceFoldersRemoveownerNameHandler = defineHandler({
  param: v.object({ workspace: v.string(), name: v.string() }),
  json: v.object({ owner: v.string(), write: v.optional(v.boolean()) }),
})

export const getWWorkspaceFoldersHistoryGetNameHandler = defineHandler({
  param: v.object({ workspace: v.string(), name: v.string() }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(
    v.partial(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        changed_by: v.string(),
        changed_at: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        change_type: v.string(),
        affected: v.nullable(v.string()),
      }),
    ),
  ),
})

export const getWWorkspaceAccessGetHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.object({ principal: v.string() }),
  response: PrincipalAccessSchema,
})

export const getWWorkspaceAclsGetKindPathHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    path: v.string(),
    kind: v.picklist([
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
  response: v.record(v.string(), v.boolean()),
})

export const postWWorkspaceAclsAddKindPathHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    path: v.string(),
    kind: v.picklist([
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
  json: v.object({ owner: v.string(), write: v.optional(v.boolean()) }),
})

export const postWWorkspaceAclsRemoveKindPathHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    path: v.string(),
    kind: v.picklist([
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
  json: v.object({ owner: v.string() }),
})

export const postWWorkspaceCaptureSetConfigHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.object({
    trigger_kind: CaptureTriggerKindSchema,
    path: v.string(),
    is_flow: v.boolean(),
    trigger_config: v.optional(v.object({})),
  }),
  response: v.object({}),
})

export const postWWorkspaceCapturePingConfigTriggerKindRunnableKindPathHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    trigger_kind: CaptureTriggerKindSchema,
    runnable_kind: v.picklist(['script', 'flow']),
    path: v.string(),
  }),
})

export const getWWorkspaceCaptureGetConfigsRunnableKindPathHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    runnable_kind: v.picklist(['script', 'flow']),
    path: v.string(),
  }),
  response: v.array(CaptureConfigSchema),
})

export const getWWorkspaceCaptureListRunnableKindPathHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    runnable_kind: v.picklist(['script', 'flow']),
    path: v.string(),
  }),
  query: v.partial(
    v.object({
      trigger_kind: CaptureTriggerKindSchema,
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(CaptureSchema),
})

export const postWWorkspaceCaptureMoveRunnableKindPathHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    runnable_kind: v.picklist(['script', 'flow']),
    path: v.string(),
  }),
  json: v.partial(v.object({ new_path: v.string() })),
})

export const getWWorkspaceCaptureIdHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: CaptureSchema,
})

export const deleteWWorkspaceCaptureIdHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const postWWorkspaceFavoritesStarHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.partial(
    v.object({
      path: v.string(),
      favorite_kind: v.picklist(['flow', 'app', 'script', 'raw_app', 'asset', 'agent']),
    }),
  ),
})

export const postWWorkspaceFavoritesUnstarHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.partial(
    v.object({
      path: v.string(),
      favorite_kind: v.picklist(['flow', 'app', 'script', 'raw_app', 'asset', 'agent']),
    }),
  ),
})

export const getWWorkspaceInputsHistoryHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(
    v.object({
      runnable_id: v.string(),
      runnable_type: RunnableTypeSchema,
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      args: v.string(),
      include_preview: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.array(InputSchema),
})

export const getWWorkspaceInputsJobOrInputIdArgsHandler = defineHandler({
  param: v.object({ workspace: v.string(), jobOrInputId: v.string() }),
  query: v.partial(
    v.object({
      input: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      allow_large: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.any(),
})

export const getWWorkspaceInputsListHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(
    v.object({
      runnable_id: v.string(),
      runnable_type: RunnableTypeSchema,
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(InputSchema),
})

export const postWWorkspaceInputsCreateHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(v.object({ runnable_id: v.string(), runnable_type: RunnableTypeSchema })),
  json: CreateInputSchema,
})

export const postWWorkspaceInputsUpdateHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: UpdateInputSchema,
})

export const postWWorkspaceInputsDeleteInputHandler = defineHandler({
  param: v.object({ workspace: v.string(), input: v.string() }),
})

export const postWWorkspaceJobHelpersDuckdbConnectionSettingsHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.partial(v.object({ s3_resource: S3ResourceSchema })),
  response: v.partial(v.object({ connection_settings_str: v.string() })),
})

export const postWWorkspaceJobHelpersV2DuckdbConnectionSettingsHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.partial(v.object({ s3_resource_path: v.string() })),
  response: v.object({
    connection_settings_str: v.string(),
    azure_container_path: v.optional(v.string()),
  }),
})

export const postWWorkspaceJobHelpersPolarsConnectionSettingsHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.partial(v.object({ s3_resource: S3ResourceSchema })),
  response: v.object({
    endpoint_url: v.string(),
    key: v.optional(v.string()),
    secret: v.optional(v.string()),
    use_ssl: v.boolean(),
    cache_regions: v.boolean(),
    client_kwargs: PolarsClientKwargsSchema,
  }),
})

export const postWWorkspaceJobHelpersV2PolarsConnectionSettingsHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.partial(v.object({ s3_resource_path: v.string() })),
  response: v.object({
    s3fs_args: v.object({
      endpoint_url: v.string(),
      key: v.optional(v.string()),
      secret: v.optional(v.string()),
      use_ssl: v.boolean(),
      cache_regions: v.boolean(),
      client_kwargs: PolarsClientKwargsSchema,
    }),
    storage_options: v.object({
      aws_endpoint_url: v.string(),
      aws_access_key_id: v.optional(v.string()),
      aws_secret_access_key: v.optional(v.string()),
      aws_region: v.string(),
      aws_allow_http: v.string(),
    }),
  }),
})

export const postWWorkspaceJobHelpersV2S3ResourceInfoHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.partial(v.object({ s3_resource_path: v.string() })),
  response: S3ResourceSchema,
})

export const getWWorkspaceJobHelpersV2S3ProxyBucketHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(v.object({ storage: v.string() })),
  response: v.partial(v.object({ bucket: v.nullable(v.string()) })),
})

export const getWWorkspaceJobHelpersTestConnectionHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(v.object({ storage: v.string(), s3_resource_path: v.string() })),
  response: v.any(),
})

export const getWWorkspaceJobHelpersStorageUsageHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(
    v.object({
      refresh: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.object({
    total_bytes: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    quota_bytes: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('only present on Community Edition, where workspace storage is capped'),
      ),
    ),
    storages: v.array(
      v.object({
        storage: v.string(),
        bytes: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        computed_at: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    ),
  }),
})

export const getWWorkspaceJobHelpersListStoredFilesHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.object({
    max_keys: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    marker: v.optional(v.string()),
    prefix: v.optional(v.string()),
    search: v.optional(v.string()),
    storage: v.optional(v.string()),
    s3_resource_path: v.optional(v.string()),
  }),
  response: v.object({
    next_marker: v.optional(v.string()),
    windmill_large_files: v.array(WindmillLargeFileSchema),
    restricted_access: v.optional(v.boolean()),
  }),
})

export const getWWorkspaceJobHelpersListStoredFilesPagedHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.object({
    prefix: v.optional(v.string()),
    max_keys: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    page_token: v.optional(v.string()),
    storage: v.optional(v.string()),
    s3_resource_path: v.optional(v.string()),
  }),
  response: v.object({
    folders: v.array(StorageFolderSchema),
    files: v.array(StorageFileSchema),
    next_page_token: v.optional(
      v.pipe(v.string(), v.description('When set, more entries remain at this level')),
    ),
    restricted_access: v.boolean(),
  }),
})

export const getWWorkspaceJobHelpersLoadFileMetadataHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.object({
    file_key: v.string(),
    storage: v.optional(v.string()),
    s3_resource_path: v.optional(v.string()),
  }),
  response: WindmillFileMetadataSchema,
})

export const getWWorkspaceJobHelpersLoadFilePreviewHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.object({
    file_key: v.string(),
    file_size_in_bytes: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    file_mime_type: v.optional(v.string()),
    csv_separator: v.optional(v.string()),
    csv_has_header: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    read_bytes_from: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    read_bytes_length: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    storage: v.optional(v.string()),
    s3_resource_path: v.optional(v.string()),
  }),
  response: WindmillFilePreviewSchema,
})

export const getWWorkspaceJobHelpersListGitRepoFilesHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.object({
    max_keys: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    marker: v.optional(v.string()),
    prefix: v.optional(
      v.pipe(
        v.string(),
        v.description('Must follow format gitrepos/{workspace_id}/{resource_path}/...'),
      ),
    ),
    storage: v.optional(v.string()),
  }),
  response: v.object({
    next_marker: v.optional(v.string()),
    windmill_large_files: v.array(WindmillLargeFileSchema),
    restricted_access: v.optional(v.boolean()),
  }),
})

export const getWWorkspaceJobHelpersLoadGitRepoFilePreviewHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.object({
    file_key: v.pipe(
      v.string(),
      v.description('Must follow format gitrepos/{workspace_id}/{resource_path}/...'),
    ),
    file_size_in_bytes: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    file_mime_type: v.optional(v.string()),
    csv_separator: v.optional(v.string()),
    csv_has_header: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    read_bytes_from: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    read_bytes_length: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    storage: v.optional(v.string()),
  }),
  response: WindmillFilePreviewSchema,
})

export const getWWorkspaceJobHelpersLoadGitRepoFileMetadataHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.object({
    file_key: v.pipe(
      v.string(),
      v.description('Must follow format gitrepos/{workspace_id}/{resource_path}/...'),
    ),
    storage: v.optional(v.string()),
  }),
  response: WindmillFileMetadataSchema,
})

export const getWWorkspaceJobHelpersCheckS3FolderExistsHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.object({ file_key: v.string(), marker_file: v.optional(v.string()) }),
  response: v.object({
    exists: v.pipe(v.boolean(), v.description('Whether the path exists')),
    is_folder: v.pipe(
      v.boolean(),
      v.description('Whether the path is a folder (true) or file (false)'),
    ),
  }),
})

export const getWWorkspaceJobHelpersLoadParquetPreviewPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  query: v.partial(
    v.object({
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      sort_col: v.string(),
      sort_desc: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      search_col: v.string(),
      search_term: v.string(),
      storage: v.string(),
      s3_resource_path: v.string(),
      filters: v.string(),
    }),
  ),
})

export const getWWorkspaceJobHelpersLoadTableCountPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  query: v.partial(
    v.object({
      search_col: v.string(),
      search_term: v.string(),
      storage: v.string(),
      s3_resource_path: v.string(),
      csv_separator: v.string(),
      csv_has_header: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      filters: v.string(),
    }),
  ),
  response: v.partial(v.object({ count: v.number() })),
})

export const getWWorkspaceJobHelpersLoadCsvPreviewPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  query: v.partial(
    v.object({
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      sort_col: v.string(),
      sort_desc: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      search_col: v.string(),
      search_term: v.string(),
      storage: v.string(),
      s3_resource_path: v.string(),
      csv_separator: v.string(),
      csv_has_header: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      filters: v.string(),
    }),
  ),
})

export const deleteWWorkspaceJobHelpersDeleteS3FileHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.object({
    file_key: v.string(),
    storage: v.optional(v.string()),
    s3_resource_path: v.optional(v.string()),
  }),
  response: v.any(),
})

export const getWWorkspaceJobHelpersMoveS3FileHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.object({
    src_file_key: v.string(),
    dest_file_key: v.string(),
    storage: v.optional(v.string()),
    s3_resource_path: v.optional(v.string()),
  }),
  response: v.any(),
})

export const postWWorkspaceJobHelpersUploadS3FileHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(
    v.object({
      file_key: v.string(),
      file_extension: v.string(),
      s3_resource_path: v.string(),
      resource_type: v.string(),
      storage: v.string(),
      content_type: v.string(),
      content_disposition: v.string(),
    }),
  ),
  response: v.object({ file_key: v.string() }),
})

export const postWWorkspaceJobHelpersUploadGitRepoFileToInstanceStorageHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(
    v.object({
      file_key: v.string(),
      file_extension: v.string(),
      s3_resource_path: v.string(),
      resource_type: v.string(),
      storage: v.string(),
      content_type: v.string(),
      content_disposition: v.string(),
    }),
  ),
  response: v.object({ file_key: v.string() }),
})

export const getWWorkspaceJobHelpersDownloadS3FileHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.object({
    file_key: v.string(),
    s3_resource_path: v.optional(v.string()),
    resource_type: v.optional(v.string()),
    storage: v.optional(v.string()),
  }),
})

export const getWWorkspaceJobHelpersDownloadS3ParquetFileAsCsvHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.object({
    file_key: v.string(),
    s3_resource_path: v.optional(v.string()),
    resource_type: v.optional(v.string()),
  }),
})

export const postWWorkspaceJobMetricsGetIdHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.partial(
    v.object({
      timeseries_max_datapoints: v.pipe(v.number(), v.integer()),
      from_timestamp: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      to_timestamp: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  response: v.partial(
    v.object({
      metrics_metadata: v.array(MetricMetadataSchema),
      scalar_metrics: v.array(ScalarMetricSchema),
      timeseries_metrics: v.array(TimeseriesMetricSchema),
    }),
  ),
})

export const postWWorkspaceJobMetricsSetProgressIdHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.partial(
    v.object({
      percent: v.pipe(v.number(), v.integer()),
      flow_job_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  response: v.any(),
})

export const getWWorkspaceJobMetricsGetProgressIdHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.pipe(v.number(), v.integer()),
})

export const getWWorkspaceConcurrencyGroupsListJobsHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(
    v.object({
      concurrency_key: v.string(),
      row_limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      created_by: v.string(),
      label: v.string(),
      parent_job: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      script_path_exact: v.string(),
      script_path_start: v.string(),
      schedule_path: v.string(),
      script_hash: v.string(),
      started_before: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      started_after: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      running: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      scheduled_for_before_now: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      completed_before: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      completed_after: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      created_before_queue: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      created_after_queue: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      job_kinds: v.string(),
      args: v.string(),
      tag: v.string(),
      result: v.string(),
      allow_wildcards: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      trigger_kind: v.string(),
      is_skipped: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      resolved: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      is_flow_step: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      has_null_parent: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      success: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      status: v.picklist(['success', 'failure', 'canceled', 'skipped']),
      all_workspaces: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      is_not_schedule: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: ExtendedJobsSchema,
})

export const getWWorkspaceAssetsListHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.object({
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
    cursor_created_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    cursor_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    asset_path: v.optional(v.string()),
    usage_path: v.optional(v.string()),
    asset_kinds: v.optional(v.string()),
    path: v.optional(v.string()),
    columns: v.optional(v.string()),
    broad_filter: v.optional(v.string()),
  }),
  response: v.object({
    assets: v.array(
      v.object({
        path: v.string(),
        kind: AssetKindSchema,
        usages: v.array(
          v.object({
            path: v.string(),
            kind: AssetUsageKindSchema,
            access_type: v.optional(AssetUsageAccessTypeSchema),
            columns: v.optional(
              v.pipe(
                v.record(v.string(), AssetUsageAccessTypeSchema),
                v.description('The columns used (for tables)'),
              ),
            ),
            created_at: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('When the asset was detected'),
              ),
            ),
            metadata: v.optional(
              v.partial(
                v.object({
                  runnable_path: v.pipe(
                    v.string(),
                    v.description(
                      "The path of the script/flow that was run (only present when kind is 'job')",
                    ),
                  ),
                  job_kind: v.pipe(
                    v.string(),
                    v.description(
                      "The kind of job (script, flow, preview, etc.) (only present when kind is 'job')",
                    ),
                  ),
                }),
              ),
            ),
          }),
        ),
        metadata: v.optional(
          v.partial(
            v.object({
              resource_type: v.pipe(
                v.string(),
                v.description("The type of the resource (only present when kind is 'resource')"),
              ),
            }),
          ),
        ),
      }),
    ),
    next_cursor: v.optional(
      v.pipe(
        v.nullable(
          v.partial(
            v.object({
              created_at: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('Timestamp to use for next page'),
              ),
              id: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description('ID to use for next page'),
              ),
            }),
          ),
        ),
        v.description('Cursor for the next page (null if no more pages)'),
      ),
    ),
  }),
})

export const postWWorkspaceAssetsListByUsagesHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.object({ usages: v.array(v.object({ path: v.string(), kind: AssetUsageKindSchema })) }),
  response: v.array(
    v.array(
      v.object({
        path: v.string(),
        kind: AssetKindSchema,
        access_type: v.optional(AssetUsageAccessTypeSchema),
      }),
    ),
  ),
})

export const getWWorkspaceAssetsListFavoritesHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  response: v.array(v.object({ path: v.pipe(v.string(), v.description('The asset path')) })),
})

export const getWWorkspaceAssetsGraphHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(
    v.object({ asset_kinds: v.string(), folder: v.string(), dbt_script_hash: v.string() }),
  ),
  response: AssetGraphSchema,
})

export const getWWorkspaceAssetsColumnLineageHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.object({
    asset_path: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
      v.minLength(1),
      v.maxLength(1000),
    ),
    dbt_script_hash: v.optional(v.string()),
  }),
  response: DbtColumnLineageSchema,
})

export const getWWorkspaceAssetsMacrosHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  response: v.array(
    v.object({
      name: v.string(),
      params: v.pipe(v.string(), v.description('verbatim parameter list')),
      body: v.pipe(v.string(), v.description('verbatim body after AS [TABLE]')),
      is_table: v.boolean(),
      provider_path: v.pipe(v.string(), v.description('path of the `// macros` library script')),
    }),
  ),
})

export const getWWorkspaceAssetsPipelinesHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  response: v.array(
    v.object({
      folder: v.pipe(v.string(), v.description('The folder name (without the `f/` prefix)')),
      script_count: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of pipeline-member scripts in the folder'),
      ),
    }),
  ),
})

export const getWWorkspaceAssetsPartitionsHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.object({ path: v.string() }),
  response: v.array(MaterializedPartitionSchema),
})

export const getWWorkspaceJobsDbtResumableIdHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.nullable(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
})

export const getWWorkspaceJobsDbtResumableScriptPPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), path: v.string() }),
  response: v.nullable(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
})

export const getWWorkspaceJobsDbtGraphIdHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({ asset_kinds: v.string(), folder: v.string(), dbt_script_hash: v.string() }),
  ),
  response: AssetGraphSchema,
})

export const getWWorkspaceJobsDbtColumnLineageIdHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
    asset_path: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
      v.minLength(1),
      v.maxLength(1000),
    ),
  }),
  response: DbtColumnLineageSchema,
})

export const getWWorkspaceJobsRunProgressIdHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.array(AssetProgressSchema),
})

export const getWWorkspaceJobsRunAssetsIdHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.object({
    truncated: v.pipe(
      v.boolean(),
      v.description('whether the run touched more assets than are listed'),
    ),
    assets: v.array(
      v.object({
        path: v.string(),
        kind: AssetKindSchema,
        access_type: v.optional(AssetUsageAccessTypeSchema),
      }),
    ),
  }),
})

export const getWWorkspaceAssetsPartitionsInRangeHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.object({
    path: v.string(),
    from: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    to: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  }),
  response: PartitionsInRangeSchema,
})

export const getWWorkspaceAssetsAssetSchemasHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.object({ path: v.string() }),
  response: v.array(AssetSchemaVersionSchema),
})

export const getWWorkspaceVolumesListHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  response: v.array(VolumeSchema),
})

export const getWWorkspaceVolumesStorageHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  response: v.nullable(v.string()),
})

export const postWWorkspaceVolumesCreateHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  json: v.object({ name: v.string() }),
})

export const deleteWWorkspaceVolumesDeleteNameHandler = defineHandler({
  param: v.object({ workspace: v.string(), name: v.string() }),
})

export const postWWorkspaceHubPublishDraftHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.object({ folder: v.string() }),
  json: PublishDraftBodySchema,
})

export const postWWorkspaceHubScriptsHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.object({ folder: v.string() }),
  json: PublishScriptBodySchema,
})

export const postWWorkspaceHubFlowsHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.object({ folder: v.string() }),
  json: PublishFlowBodySchema,
})

export const postWWorkspaceHubAppsHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.object({ folder: v.string() }),
  json: PublishAppBodySchema,
})

export const postWWorkspaceHubRawAppsHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.object({ folder: v.string() }),
  json: PublishRawAppBodySchema,
})

export const postWWorkspaceHubRawAppsIdRecordingHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({ folder: v.string() }),
  json: RecordingBodySchema,
})

export const postWWorkspaceHubScriptsAskIdRecordingHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    ask_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({ folder: v.string() }),
  json: RecordingBodySchema,
})

export const postWWorkspaceHubFlowsFlowIdRecordingHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    flow_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({ folder: v.string() }),
  json: RecordingBodySchema,
})

export const postWWorkspaceHubProjectsSlugPipelineRecordingHandler = defineHandler({
  param: v.object({ workspace: v.string(), slug: HubProjectSlugSchema }),
  query: v.object({ folder: v.string() }),
  json: PipelineRecordingBodySchema,
})

export const postWWorkspaceHubResourceTypesHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.object({ folder: v.string() }),
  json: PublishResourceTypeBodySchema,
})

export const postWWorkspaceHubResourcesHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.object({ folder: v.string() }),
  json: PublishResourcesBodySchema,
})

export const postWWorkspaceHubTriggersHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.object({ folder: v.string() }),
  json: PublishTriggersBodySchema,
})

export const postWWorkspaceHubMigrationsHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.object({ folder: v.string() }),
  json: PublishMigrationsBodySchema,
})

export const getWWorkspaceHubProjectsSlugExportHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    slug: v.pipe(
      v.string(),
      v.regex(/^[a-z0-9][a-z0-9-]*[a-z0-9]$/),
      v.minCodePoints(3),
      v.maxCodePoints(50),
    ),
  }),
  query: v.partial(
    v.object({
      folder: v.string(),
      version: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
    }),
  ),
})

export const postWWorkspaceHubProjectsSlugLogoHandler = defineHandler({
  param: v.object({ workspace: v.string(), slug: HubProjectSlugSchema }),
  query: v.object({ folder: v.string() }),
  json: ProjectLogoBodySchema,
})

export const postWWorkspaceHubProjectsSlugSubmitHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    slug: v.pipe(
      v.string(),
      v.regex(/^[a-z0-9][a-z0-9-]*[a-z0-9]$/),
      v.minCodePoints(3),
      v.maxCodePoints(50),
    ),
  }),
  query: v.object({ folder: v.string() }),
})

export const postWWorkspaceHubProjectsSlugWithdrawHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    slug: v.pipe(
      v.string(),
      v.regex(/^[a-z0-9][a-z0-9-]*[a-z0-9]$/),
      v.minCodePoints(3),
      v.maxCodePoints(50),
    ),
  }),
  query: v.object({ folder: v.string() }),
})

export const postWWorkspaceHubProjectsSlugDiscardUpdateHandler = defineHandler({
  param: v.object({
    workspace: v.string(),
    slug: v.pipe(
      v.string(),
      v.regex(/^[a-z0-9][a-z0-9-]*[a-z0-9]$/),
      v.minCodePoints(3),
      v.maxCodePoints(50),
    ),
  }),
  query: v.object({ folder: v.string() }),
})

export const getWWorkspaceHubProjectsHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
})

export const getWWorkspaceHubProjectHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.object({ folder: v.string() }),
})

export const postAuthLoginHandler = defineHandler({ json: LoginSchema })

export const postAuthLoginTotpSetupHandler = defineHandler({
  json: v.object({ email: v.string(), password: v.string() }),
  response: v.object({ secret: v.string(), otpauth_url: v.string() }),
})

export const postAuthLoginTotpEnableHandler = defineHandler({
  json: v.object({ email: v.string(), password: v.string(), code: v.string() }),
  response: v.object({ recovery_codes: v.array(v.string()) }),
})

export const postAuthLogoutHandler = defineHandler({})

export const getAuthIsSmtpConfiguredHandler = defineHandler({ response: v.boolean() })

export const getAuthIsPasswordLoginDisabledHandler = defineHandler({ response: v.boolean() })

export const postAuthRequestPasswordResetHandler = defineHandler({
  json: v.object({ email: v.pipe(v.string(), v.email()) }),
  response: PasswordResetResponseSchema,
})

export const getAuthLoginLinkTokenHandler = defineHandler({
  param: v.object({ token: v.string() }),
  query: v.partial(v.object({ rd: v.string() })),
})

export const postAuthResetPasswordHandler = defineHandler({
  json: v.object({ token: v.string(), new_password: v.string() }),
  response: PasswordResetResponseSchema,
})

export const postUsersSetpasswordHandler = defineHandler({
  json: v.object({ password: v.string() }),
})

export const getUsersTotpHandler = defineHandler({
  response: v.object({
    enabled: v.boolean(),
    required: v.pipe(
      v.boolean(),
      v.description('whether the instance requires two-factor authentication for password logins'),
    ),
  }),
})

export const postUsersTotpSetupHandler = defineHandler({
  json: v.object({ password: v.string() }),
  response: v.object({ secret: v.string(), otpauth_url: v.string() }),
})

export const postUsersTotpEnableHandler = defineHandler({
  json: v.object({ code: v.string() }),
  response: v.object({
    recovery_codes: v.pipe(
      v.array(v.string()),
      v.description('single-use codes accepted in place of an authenticator code, shown only once'),
    ),
  }),
})

export const postUsersTotpRecoveryCodesHandler = defineHandler({
  json: v.object({ code: v.string() }),
  response: v.object({
    recovery_codes: v.pipe(
      v.array(v.string()),
      v.description('single-use codes accepted in place of an authenticator code, shown only once'),
    ),
  }),
})

export const postUsersTotpDisableHandler = defineHandler({ json: v.object({ code: v.string() }) })

export const postUsersTotpResetUserHandler = defineHandler({
  param: v.object({ user: v.string() }),
})

export const getUsersTotpEnabledHandler = defineHandler({
  response: v.object({
    required: v.pipe(
      v.boolean(),
      v.description('whether the instance requires two-factor authentication for password logins'),
    ),
    users: v.array(v.string()),
  }),
})

export const postUsersSetPasswordOfUserHandler = defineHandler({
  param: v.object({ user: v.string() }),
  json: v.object({ password: v.string() }),
})

export const postUsersSetLoginTypeUserHandler = defineHandler({
  param: v.object({ user: v.string() }),
  json: v.object({ login_type: v.string() }),
})

export const postUsersCreateHandler = defineHandler({
  json: v.object({
    email: v.string(),
    password: v.optional(v.string()),
    super_admin: v.boolean(),
    name: v.optional(v.string()),
    company: v.optional(v.string()),
    skip_email: v.optional(
      v.pipe(v.boolean(), v.description('Skip sending email notifications to the user')),
    ),
    login_type: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'password (default, requires `password`), pending_oauth (no credential until the first OAuth login proving the address adopts the account), or a configured OAuth login client key',
        ),
      ),
    ),
  }),
})

export const postUsersUpdateEmailHandler = defineHandler({
  param: v.object({ email: v.string() }),
  json: v.partial(
    v.object({
      is_super_admin: v.boolean(),
      is_devops: v.boolean(),
      name: v.string(),
      disabled: v.boolean(),
    }),
  ),
})

export const getUsersUsernameInfoEmailHandler = defineHandler({
  param: v.object({ email: v.string() }),
  response: v.object({
    username: v.string(),
    workspace_usernames: v.array(v.object({ workspace_id: v.string(), username: v.string() })),
  }),
})

export const postUsersRenameEmailHandler = defineHandler({
  param: v.object({ email: v.string() }),
  json: v.object({ new_username: v.string() }),
})

export const postUsersChangeEmailEmailHandler = defineHandler({
  param: v.object({ email: v.string() }),
  json: v.object({ new_email: v.string() }),
})

export const deleteUsersDeleteEmailHandler = defineHandler({
  param: v.object({ email: v.string() }),
})

export const postUsersOverwriteHandler = defineHandler({ json: v.array(ExportedUserSchema) })

export const getUsersExportHandler = defineHandler({ response: v.array(ExportedUserSchema) })

export const getUsersExtJwtTokensHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      active_only: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.array(ExternalJwtTokenSchema),
})

export const getUsersGuestsHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: GuestListSchema,
})

export const postUsersOnboardingHandler = defineHandler({
  json: v.partial(v.object({ touch_point: v.string(), use_case: v.string() })),
  response: v.string(),
})

export const getUsersOffboardPreviewEmailHandler = defineHandler({
  param: v.object({ email: v.string() }),
  response: GlobalOffboardPreviewSchema,
})

export const postUsersOffboardEmailHandler = defineHandler({
  param: v.object({ email: v.string() }),
  json: GlobalOffboardRequestSchema,
  response: OffboardResponseSchema,
})

export const getUsersEmailHandler = defineHandler({})

export const getUsersRefreshTokenHandler = defineHandler({
  query: v.partial(
    v.object({
      if_expiring_in_less_than_s: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
})

export const getUsersTutorialProgressHandler = defineHandler({
  response: v.partial(
    v.object({ progress: v.pipe(v.number(), v.integer()), skipped_all: v.boolean() }),
  ),
})

export const postUsersTutorialProgressHandler = defineHandler({
  json: v.partial(
    v.object({ progress: v.pipe(v.number(), v.integer()), skipped_all: v.boolean() }),
  ),
})

export const postUsersLeaveInstanceHandler = defineHandler({})

export const getUsersUsageHandler = defineHandler({})

export const getUsersAllRunnablesHandler = defineHandler({
  response: v.object({
    workspace: v.string(),
    endpoint_async: v.string(),
    endpoint_sync: v.string(),
    summary: v.string(),
    description: v.optional(v.string()),
    kind: v.string(),
  }),
})

export const getUsersWhoamiHandler = defineHandler({ response: GlobalUserInfoSchema })

export const getUsersListInvitesHandler = defineHandler({
  response: v.array(WorkspaceInviteSchema),
})

export const postUsersAcceptInviteHandler = defineHandler({
  json: v.object({ workspace_id: v.string(), username: v.optional(v.string()) }),
})

export const postUsersDeclineInviteHandler = defineHandler({
  json: v.object({ workspace_id: v.string() }),
})

export const getUsersExistsEmailHandler = defineHandler({
  param: v.object({ email: v.string() }),
  response: v.boolean(),
})

export const getUsersListAsSuperAdminHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      active_only: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.array(GlobalUserInfoSchema),
})

export const postUsersTokensCreateHandler = defineHandler({ json: NewTokenSchema })

export const postUsersTokensImpersonateHandler = defineHandler({ json: NewTokenImpersonateSchema })

export const postUsersLoginLinksHandler = defineHandler({
  json: v.object({
    email: v.string(),
    expires_in_s: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('link lifetime in seconds, at most 900 (default 600)'),
      ),
    ),
    rd: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'same-origin path the browser lands on after login (default /user/workspaces)',
        ),
      ),
    ),
    require_login_type: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'mint only while the account still has this login type (for example pending_oauth), so a link stops working once the owner has set a password or signed in with a provider',
        ),
      ),
    ),
  }),
  response: v.object({
    url: v.string(),
    expires_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
})

export const getUsersCloudTrialOfferHandler = defineHandler({
  response: v.object({ offered: v.boolean() }),
})

export const postUsersCloudTrialOfferHandler = defineHandler({
  json: v.object({
    email: v.string(),
    consumed: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'mark the offer used (a trial or subscription now exists) instead of recording it',
        ),
      ),
    ),
  }),
})

export const postUsersCloudTrialOfferGoHandler = defineHandler({
  response: v.object({
    location: v.string(),
    reason: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'present when the portal refused (e.g. the account already has a subscription); the offer is then spent',
        ),
      ),
    ),
  }),
})

export const getUsersOnboardingProfileHandler = defineHandler({
  response: v.partial(v.object({ profile: v.nullable(v.any()) })),
})

export const postUsersOnboardingProfileHandler = defineHandler({
  json: v.object({
    email: v.string(),
    profile: v.pipe(
      v.object({}),
      v.description(
        "free-form context from the invite, every key optional. The frontend reads `touch_point` (answers onboarding's source question), `company` and `workspace_name` (prefill the first workspace's name), `hub_projects` (slugs surfaced first on an empty workspace), `tools` (integrations, used to pick hub projects when none are named) and `starter_prompts` (`[{label, prompt}]`, replacing the home page's example prompts); unknown keys are kept and ignored",
      ),
    ),
  }),
})

export const deleteUsersTokensDeleteTokenPrefixHandler = defineHandler({
  param: v.object({ token_prefix: v.string() }),
})

export const postUsersTokensUpdateScopesTokenPrefixHandler = defineHandler({
  param: v.object({ token_prefix: v.string() }),
  json: v.partial(v.object({ scopes: v.nullable(v.array(v.string())) })),
})

export const postUsersTokensUpdateLimitsTokenPrefixHandler = defineHandler({
  param: v.object({ token_prefix: v.string() }),
  json: v.partial(
    v.object({
      expiration: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('new expiration (null = never expires)'),
      ),
      allowed_ips: v.pipe(
        v.nullable(v.array(v.string())),
        v.description('IPs or CIDRs the token may be used from (null = anywhere)'),
      ),
    }),
  ),
})

export const postUsersTokensUpdateLabelTokenPrefixHandler = defineHandler({
  param: v.object({ token_prefix: v.string() }),
  json: v.partial(v.object({ label: v.nullable(v.string()) })),
})

export const getUsersTokensListHandler = defineHandler({
  query: v.partial(
    v.object({
      exclude_ephemeral: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(TruncatedTokenSchema),
})

export const getUsersTokensRiskCountsHandler = defineHandler({ response: TokenRiskCountsSchema })

export const getUsersTokensRiskCountsAsSuperAdminHandler = defineHandler({
  response: TokenRiskCountsSchema,
})

export const getUsersTokensListAsSuperAdminHandler = defineHandler({
  query: v.partial(
    v.object({
      flag: v.picklist(['all', 'superadmin', 'admin', 'all_workspaces', 'never_expires', 'unused']),
      search: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      after_last_used_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      after_token_prefix: v.string(),
    }),
  ),
  response: v.array(TokenForReviewSchema),
})

export const deleteUsersTokensDeleteAsSuperAdminEmailTokenPrefixHandler = defineHandler({
  param: v.object({ email: v.string(), token_prefix: v.string() }),
})

export const getGithubAppConnectedRepositoriesHandler = defineHandler({
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
  }),
  response: GithubInstallationsSchema,
})

export const getGithubAppGhesConfigHandler = defineHandler({
  response: v.object({
    base_url: v.string(),
    app_slug: v.string(),
    client_id: v.string(),
    app_owner: v.optional(v.nullable(v.string())),
  }),
})

export const getGithubAppGhesDiscoverHandler = defineHandler({
  response: v.array(
    v.object({
      installation_id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      account_id: v.pipe(
        v.string(),
        v.description("GitHub login of the installation's account (org or user)"),
      ),
      assigned_workspaces: v.array(
        v.object({ workspace_id: v.string(), provisioned_by_admin: v.boolean() }),
      ),
    }),
  ),
})

export const postGithubAppGhesAssignHandler = defineHandler({
  json: v.object({
    workspace_id: v.string(),
    installation_id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const deleteGithubAppGhesAssignWorkspaceIdInstallationIdHandler = defineHandler({
  param: v.object({
    workspace_id: v.string(),
    installation_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const getWorkspacesListHandler = defineHandler({ response: v.array(WorkspaceSchema) })

export const getWorkspacesAllowedDomainAutoInviteHandler = defineHandler({ response: v.boolean() })

export const getWorkspacesUsersHandler = defineHandler({ response: UserWorkspaceListSchema })

export const postWorkspacesSessionWorkspaceStatusHandler = defineHandler({
  json: v.object({ workspace_ids: v.array(v.string()) }),
  response: v.record(v.string(), v.picklist(['active', 'archived', 'deleted'])),
})

export const postWorkspacesSessionWorkspaceRetentionHandler = defineHandler({
  json: v.object({ workspace_ids: v.array(v.string()) }),
  response: v.record(v.string(), v.pipe(v.number(), v.integer())),
})

export const getWorkspacesListAsSuperadminHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(WorkspaceSchema),
})

export const postWorkspacesCreateHandler = defineHandler({ json: CreateWorkspaceSchema })

export const postWorkspacesExistsHandler = defineHandler({ json: v.object({ id: v.string() }) })

export const postWorkspacesExistsUsernameHandler = defineHandler({
  json: v.object({ id: v.string(), username: v.string() }),
})

export const postWorkspacesUnarchiveWorkspaceHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
})

export const deleteWorkspacesDeleteWorkspaceHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.partial(
    v.object({
      only_delete_forks: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
})

export const postSettingsRefreshCustomInstanceUserPwdHandler = defineHandler({
  response: v.object({}),
})

export const getSettingsExternalInstancePgStatusHandler = defineHandler({
  response: ExternalInstancePgStatusSchema,
})

export const postSettingsExternalInstancePgSetupHandler = defineHandler({
  json: v.partial(v.object({ rotate_passwords: v.boolean() })),
  response: ExternalInstancePgSetupReportSchema,
})

export const getSettingsExternalInstancePgDatabasesHandler = defineHandler({
  response: v.record(v.string(), CustomInstanceDbSchema),
})

export const postSettingsExternalInstancePgDatabasesNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  json: v.partial(v.object({ tag: CustomInstanceDbTagSchema })),
  response: v.any(),
})

export const deleteSettingsExternalInstancePgDatabasesNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  response: v.any(),
})

export const postSettingsListCustomInstancePgDatabasesHandler = defineHandler({
  response: v.record(v.string(), CustomInstanceDbSchema),
})

export const getSettingsDatatableRolesHandler = defineHandler({
  query: v.partial(v.object({ cluster: DatatableRoleClusterSchema })),
  response: v.array(InstanceDatatableRoleSchema),
})

export const postSettingsDatatableRolesHandler = defineHandler({
  json: v.object({
    name: v.string(),
    cluster: v.optional(DatatableRoleClusterSchema),
    take_over: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'manage a Postgres role of that name that already exists on the cluster, replacing its password, instead of refusing it. A role with cluster-wide attributes or memberships is refused either way\n',
        ),
      ),
    ),
  }),
  response: InstanceDatatableRoleSchema,
})

export const postSettingsDatatableRolesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.partial(v.object({ name: v.string(), enabled: v.boolean() })),
  response: InstanceDatatableRoleSchema,
})

export const deleteSettingsDatatableRolesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const postSettingsSetupCustomInstancePgDatabaseNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  json: v.partial(v.object({ tag: CustomInstanceDbTagSchema })),
  response: CustomInstanceDbSchema,
})

export const postSettingsDropCustomInstancePgDatabaseNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
})

export const getSettingsGlobalKeyHandler = defineHandler({
  param: v.object({ key: v.string() }),
  query: v.partial(
    v.object({
      dangerously_reveal_secrets: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.any(),
})

export const postSettingsGlobalKeyHandler = defineHandler({
  param: v.object({ key: v.string() }),
  json: v.partial(v.object({ value: v.any() })),
})

export const getSettingsInstanceUiHandler = defineHandler({
  response: v.partial(
    v.object({
      instance_banner: v.any(),
      accent_color: v.any(),
      api_base_url: v.any(),
      api_base_url_applies_to: v.any(),
    }),
  ),
})

export const getSettingsLocalHandler = defineHandler({ response: v.any() })

export const getSettingsClientIpTrustHandler = defineHandler({
  response: v.object({ private_ranges_trusted: v.boolean() }),
})

export const getSettingsClientIpDiagnosticsHandler = defineHandler({
  response: ClientIpDiagnosticsSchema,
})

export const getSettingsSmtpConfiguredHandler = defineHandler({ response: v.boolean() })

export const postSettingsTestSmtpHandler = defineHandler({
  json: v.object({
    to: v.string(),
    smtp: v.object({
      host: v.string(),
      username: v.string(),
      password: v.string(),
      port: v.pipe(v.number(), v.integer()),
      from: v.string(),
      tls_implicit: v.boolean(),
      disable_tls: v.boolean(),
    }),
  }),
})

export const postSettingsTestCriticalChannelsHandler = defineHandler({
  json: v.array(v.partial(v.object({ email: v.string(), slack_channel: v.string() }))),
})

export const getSettingsCriticalAlertsHandler = defineHandler({
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '1',
      ),
      v.description('The page number to retrieve (minimum value is 1)'),
      v.metadata({ default: 1 }),
    ),
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.maxValue(100),
        ),
        '10',
      ),
      v.description('Number of alerts per page (maximum is 100)'),
      v.metadata({ default: 10 }),
    ),
    acknowledged: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
        ),
        v.description(
          'Filter by acknowledgment status; true for acknowledged, false for unacknowledged, and omit for all alerts',
        ),
      ),
    ),
  }),
  response: v.partial(
    v.object({
      alerts: v.array(CriticalAlertSchema),
      total_rows: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total number of rows matching the query.'),
        v.metadata({ examples: [100] }),
      ),
      total_pages: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total number of pages based on the page size.'),
        v.metadata({ examples: [10] }),
      ),
    }),
  ),
})

export const postSettingsCriticalAlertsIdAcknowledgeHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.pipe(v.string(), v.metadata({ examples: ['Critical alert acknowledged'] })),
})

export const postSettingsCriticalAlertsAcknowledgeAllHandler = defineHandler({
  response: v.pipe(
    v.string(),
    v.metadata({ examples: ['All unacknowledged critical alerts acknowledged'] }),
  ),
})

export const postSettingsTestLicenseKeyHandler = defineHandler({
  json: v.object({ license_key: v.string() }),
})

export const postSettingsTestObjectStorageConfigHandler = defineHandler({ json: v.any() })

export const getSettingsObjectStorageUsageHandler = defineHandler({
  response: v.nullable(
    v.object({
      running: v.boolean(),
      started_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      finished_at: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
      current_prefix: v.optional(v.nullable(v.string())),
      scanned_objects: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      folders: v.array(
        v.object({
          prefix: v.string(),
          size: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          partial: v.optional(v.boolean()),
        }),
      ),
      error: v.optional(v.nullable(v.string())),
    }),
  ),
})

export const postSettingsObjectStorageUsageHandler = defineHandler({})

export const postSettingsRunLogCleanupHandler = defineHandler({})

export const getSettingsLogCleanupStatusHandler = defineHandler({
  response: v.nullable(
    v.object({
      running: v.boolean(),
      started_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      finished_at: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
      phase: v.string(),
      total_service: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      processed_service: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      total_jobs: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      processed_jobs: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      s3_deleted: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      s3_not_found: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      orphans_scanned: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      orphans_deleted: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      errors: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      last_error: v.optional(v.nullable(v.string())),
    }),
  ),
})

export const getSettingsAuditLogsS3StatusHandler = defineHandler({
  response: v.nullable(
    v.object({
      last_xmin: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      last_ts: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
      bootstrapping: v.boolean(),
      last_exported_audit_ts: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
      last_run_at: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
      last_run_exported: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      updated_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      owner: v.optional(v.nullable(v.string())),
    }),
  ),
})

export const postSettingsAuditLogsS3BackfillHandler = defineHandler({
  json: v.object({
    from: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('inclusive lower bound of the window to export'),
    ),
    to: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('exclusive upper bound of the window to export'),
    ),
  }),
})

export const getSettingsAuditLogsS3BackfillStatusHandler = defineHandler({
  response: v.nullable(
    v.object({
      running: v.boolean(),
      started_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      finished_at: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
      phase: v.string(),
      from: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      to: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      rows_written: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      objects_written: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      last_ts: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
      errors: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      last_error: v.optional(v.nullable(v.string())),
    }),
  ),
})

export const postSettingsSendStatsHandler = defineHandler({})

export const postSettingsRestartWorkerGroupWorkerGroupHandler = defineHandler({
  param: v.object({ worker_group: v.string() }),
})

export const getSettingsGetStatsHandler = defineHandler({
  response: v.partial(v.object({ signature: v.string(), data: v.string() })),
})

export const getSettingsLatestKeyRenewalAttemptHandler = defineHandler({
  response: v.nullable(
    v.object({
      result: v.string(),
      attempted_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
})

export const postSettingsRenewLicenseKeyHandler = defineHandler({
  query: v.partial(v.object({ license_key: v.string() })),
})

export const getSettingsOfflineLicenseStatusHandler = defineHandler({
  response: v.nullable(
    v.partial(
      v.object({
        seats_used: v.pipe(
          v.number(),
          v.description('Author-equivalent seats consumed (authors + 0.5 × operators)'),
        ),
        seats_cap: v.pipe(v.number(), v.integer()),
        author_count: v.pipe(v.number(), v.integer()),
        operator_count: v.pipe(v.number(), v.integer()),
        current_cu: v.pipe(
          v.number(),
          v.description('Sum of CU rate across workers that pinged in the last 2 minutes.'),
        ),
        cu_cap: v.number(),
        cu_over_cap: v.boolean(),
      }),
    ),
  ),
})

export const getSettingsInstanceHashHandler = defineHandler({
  response: v.partial(v.object({ instance_hash: v.nullable(v.string()) })),
})

export const postSettingsCustomerPortalHandler = defineHandler({
  query: v.partial(v.object({ license_key: v.string() })),
})

export const getSettingsListGlobalHandler = defineHandler({
  query: v.partial(
    v.object({
      dangerously_reveal_secrets: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.array(GlobalSettingSchema),
})

export const getSettingsGithubAppStaleWebhooksHandler = defineHandler({
  response: v.array(
    v.object({
      workspace_id: v.string(),
      git_repo_resource_path: v.string(),
      registered_url: v.optional(v.nullable(v.string())),
    }),
  ),
})

export const getSettingsInstanceConfigHandler = defineHandler({
  query: v.partial(
    v.object({
      dangerously_reveal_secrets: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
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
  json: v.object({
    settings: HttpStoreSettingsSchema,
    workspace_id: v.pipe(
      v.string(),
      v.description('workspace of a variable whose secret exists in the store'),
    ),
    path: v.pipe(v.string(), v.description('path of a variable whose secret exists in the store')),
  }),
})

export const postSettingsMigrateSecretsFromHttpStoreHandler = defineHandler({
  json: HttpStoreSettingsSchema,
  response: SecretMigrationReportSchema,
})

export const getSettingsURuffConfigHandler = defineHandler({})

export const postSamlTestMetadataHandler = defineHandler({ json: v.string() })

export const getMinKeepAliveVersionHandler = defineHandler({
  response: v.object({
    worker: v.pipe(v.string(), v.description('minimum version for normal workers')),
    agent: v.pipe(v.string(), v.description('minimum version for agent workers')),
  }),
})

export const getWellKnownJwksJsonHandler = defineHandler({ response: JwksResponseSchema })

export const getTokensListScopesHandler = defineHandler({ response: v.array(ScopeDomainSchema) })

export const getTokensIntrospectHandler = defineHandler({
  query: v.partial(v.object({ workspace: v.string(), path: v.string(), method: v.string() })),
  response: TokenIntrospectionSchema,
})

export const postTokensAdminRelianceHandler = defineHandler({
  json: v.partial(
    v.object({
      workspace_ids: v.array(v.string()),
      scopes: v.array(v.string()),
      read_only: v.boolean(),
    }),
  ),
  response: v.array(TokenAdminRelianceSchema),
})

export const getOidcSigningStatusHandler = defineHandler({
  response: v.object({
    mode: v.picklist(['database', 'file', 'external']),
    keys: v.array(
      v.object({
        kid: v.optional(v.string()),
        alg: v.string(),
        state: v.picklist(['pending', 'active', 'retired', 'published']),
        source: v.picklist(['signer', 'database', 'file', 'publish_dir']),
      }),
    ),
    signer: v.optional(
      v.pipe(
        v.object({
          last_refresh_success: v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          last_refresh_error: v.optional(v.string()),
          breaker: v.picklist(['closed', 'open', 'half_open']),
          max_rps: v.number(),
          current_rps: v.number(),
          keys_from_store: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'the keys served are those stored by the last accepted listing, the signer has not answered this server yet',
              ),
            ),
          ),
          tls_files_error: v.optional(
            v.pipe(v.string(), v.description('why the mTLS files on disk are not the ones in use')),
          ),
        }),
        v.description('set when an external signer is configured'),
      ),
    ),
  }),
})

export const postOauthLoginCallbackClientNameHandler = defineHandler({
  param: v.object({ client_name: v.string() }),
  json: v.partial(v.object({ code: v.string(), state: v.string() })),
})

export const postOauthConnectSlackCallbackHandler = defineHandler({
  json: v.object({ code: v.string(), state: v.string() }),
})

export const postOauthConnectSlackInstanceHandler = defineHandler({
  json: v.object({
    bot_token: v.pipe(
      v.string(),
      v.description('xoxb-... bot token obtained at api.slack.com/apps'),
    ),
    team_id: v.string(),
    team_name: v.string(),
  }),
})

export const postOauthConnectCallbackClientNameHandler = defineHandler({
  param: v.object({ client_name: v.string() }),
  json: v.object({
    code: v.string(),
    state: v.string(),
    params: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          "The callback URL's other query params, which the provider's `connect_fields` may read (QuickBooks' `realmId`)",
        ),
      ),
    ),
  }),
  response: TokenResponseSchema,
})

export const getOauthListLoginsHandler = defineHandler({
  response: v.object({
    oauth: v.array(v.object({ type: v.string(), display_name: v.optional(v.string()) })),
    saml: v.optional(v.string()),
    auto_login: v.optional(
      v.pipe(
        v.string(),
        v.description('provider type to auto-redirect to on login (oauth key or "saml")'),
      ),
    ),
  }),
})

export const getOauthListConnectsHandler = defineHandler({
  response: v.array(
    v.object({
      name: v.string(),
      supports_client_credentials: v.boolean(),
      supports_authorization_code: v.pipe(
        v.boolean(),
        v.description(
          'The instance entry declares the authorization-code grant, so users can sign in with their own account when has_shared_credentials is also true.',
        ),
      ),
      has_shared_credentials: v.pipe(
        v.boolean(),
        v.description(
          'The instance entry holds a client id and secret users can connect with, for sign-in or as a shared service account.',
        ),
      ),
      shares_client_credentials: v.pipe(
        v.boolean(),
        v.description(
          "Users may connect as the instance entry's own app with its shared client credentials, with no sign-in.",
        ),
      ),
    }),
  ),
})

export const getOauthGetConnectClientHandler = defineHandler({
  param: v.object({ client: v.string() }),
  response: v.partial(
    v.object({
      extra_params: v.object({}),
      scopes: v.array(v.string()),
      grant_types: v.array(v.string()),
      client_credentials_configured: v.pipe(
        v.boolean(),
        v.description(
          'The instance OAuth entry carries shared client-credentials, so the connect dialog can skip the bring-your-own form and run the exchange server-side',
        ),
      ),
    }),
  ),
})

export const postOauthTestClientCredentialsHandler = defineHandler({
  json: v.object({
    name: v.pipe(
      v.string(),
      v.description('client name, the key of the entry in the instance OAuth setting'),
    ),
    entry: v.pipe(v.object({}), v.description('the entry as stored in the instance OAuth setting')),
  }),
})

export const postTeamsActivitiesHandler = defineHandler({
  json: v.object({
    conversation_id: v.pipe(v.string(), v.description('The ID of the Teams conversation/activity')),
    success: v.pipe(
      v.optional(v.boolean(), true),
      v.description('Used for styling the card conditionally'),
    ),
    text: v.pipe(v.string(), v.description('The message text to be sent in the Teams card')),
    card_block: v.optional(
      v.pipe(v.object({}), v.description('The card block to be sent in the Teams card')),
    ),
  }),
})

export const getIntegrationsHubListHandler = defineHandler({
  query: v.partial(v.object({ kind: v.string() })),
  response: v.array(
    v.object({
      name: v.string(),
      documented: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'whether the integration carries provider knowledge checked against the live API, on top of the resource type and example scripts /integrations/hub/{app}/meta returns for any integration. Absent on a hub predating the flag.',
          ),
        ),
      ),
      picks: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'how often the integration has been picked, absent on a hub that does not count picks',
          ),
        ),
      ),
      display_name: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'the label the hub curates for the integration, null or absent where it names none',
          ),
        ),
      ),
    }),
  ),
})

export const getIntegrationsHubAppMetaHandler = defineHandler({
  param: v.object({ app: v.string() }),
  response: v.object({
    app: v.string(),
    display_name: v.string(),
    description: v.optional(v.nullable(v.string())),
    docs_url: v.optional(v.nullable(v.string())),
    curated: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'whether the script set was pruned to idiomatic actions rather than generated one per endpoint; null when nobody has assessed it, which is distinct from a stated false',
        ),
      ),
    ),
    metadata_source: v.optional(
      v.pipe(
        v.picklist(['curated', 'derived']),
        v.description(
          'whether the provider knowledge was authored (curated) or inferred from the shipped scripts (derived)',
        ),
      ),
    ),
    meta: v.optional(
      v.pipe(
        v.nullable(v.any()),
        v.description(
          "the integration's authored meta.json verbatim; the content repo owns its schema, so it is passed through unvalidated",
        ),
      ),
    ),
    meta_updated_at: v.optional(v.nullable(v.string())),
    derived: v.optional(
      v.pipe(
        v.object({
          api_hosts: v.array(v.object({ host: v.string(), count: v.number() })),
          style: v.picklist(['fetch', 'sdk', 'mixed', 'unknown']),
          languages: v.record(v.string(), v.number()),
          script_counts: v.object({ total: v.number(), by_kind: v.record(v.string(), v.number()) }),
          top_scripts: v.array(
            v.object({
              path: v.string(),
              ask_id: v.optional(v.number()),
              version_id: v.optional(v.number()),
              summary: v.string(),
              description: v.optional(v.nullable(v.string())),
              kind: v.string(),
              language: v.optional(v.nullable(v.string())),
              views: v.optional(v.number()),
              votes: v.optional(v.number()),
            }),
          ),
        }),
        v.description("facts computed from the integration's shipped scripts"),
      ),
    ),
    resource_types: v.optional(
      v.array(
        v.object({
          id: v.optional(v.number()),
          name: v.string(),
          description: v.optional(v.nullable(v.string())),
          schema: v.pipe(
            v.any(),
            v.description(
              "the resource type's JSON schema; the hub stores it as text and returns it as a JSON string, so a client must be ready for either that or an object",
            ),
          ),
        }),
      ),
    ),
  }),
})

export const getFlowsHubListHandler = defineHandler({
  response: v.partial(
    v.object({
      flows: v.array(
        v.object({
          id: v.number(),
          flow_id: v.number(),
          summary: v.string(),
          apps: v.array(v.string()),
          approved: v.boolean(),
          votes: v.number(),
        }),
      ),
    }),
  ),
})

export const getFlowsHubGetIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(v.object({ flow: OpenFlowSchema })),
})

export const getAppsHubListHandler = defineHandler({
  response: v.partial(
    v.object({
      apps: v.array(
        v.object({
          id: v.number(),
          app_id: v.number(),
          summary: v.string(),
          apps: v.array(v.string()),
          approved: v.boolean(),
          votes: v.number(),
        }),
      ),
    }),
  ),
})

export const getAppsHubGetIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.object({ app: v.object({ summary: v.string(), value: v.any() }) }),
})

export const getAppsHubGetRawIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.object({ app: v.object({ summary: v.string(), value: v.any() }) }),
})

export const getAppsUGuestEntryByCustomPathCustomPathHandler = defineHandler({
  param: v.object({ custom_path: v.string() }),
  response: GuestEntrySchema,
})

export const getAppsUPublicAppByCustomPathCustomPathHandler = defineHandler({
  param: v.object({ custom_path: v.string() }),
  response: v.intersect([
    AppWithLastVersionSchema,
    v.partial(v.object({ workspace_id: v.string() })),
  ]),
})

export const getAppsUEmbedTokenByCustomPathCustomPathHandler = defineHandler({
  param: v.object({ custom_path: v.string() }),
  query: v.partial(
    v.object({
      sdk_consent: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: EmbedTokenResponseSchema,
})

export const getScriptsHubGetPathHandler = defineHandler({ param: v.object({ path: v.string() }) })

export const getScriptsHubGetFullPathHandler = defineHandler({
  param: v.object({ path: v.string() }),
  response: v.object({
    content: v.string(),
    lockfile: v.optional(v.string()),
    schema: v.optional(v.any()),
    language: v.string(),
    summary: v.optional(v.string()),
  }),
})

export const getScriptsHubPickPathHandler = defineHandler({
  param: v.object({ path: v.string() }),
  response: v.object({ success: v.boolean() }),
})

export const getScriptsHubTopHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      app: v.string(),
      kind: v.string(),
    }),
  ),
  response: v.partial(
    v.object({
      asks: v.array(
        v.object({
          id: v.number(),
          ask_id: v.number(),
          summary: v.string(),
          description: v.optional(v.nullable(v.string())),
          app: v.string(),
          version_id: v.number(),
          kind: HubScriptKindSchema,
          votes: v.number(),
          views: v.number(),
        }),
      ),
    }),
  ),
})

export const getEmbeddingsQueryHubScriptsHandler = defineHandler({
  query: v.object({
    text: v.string(),
    kind: v.optional(v.string()),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    app: v.optional(v.string()),
  }),
  response: v.array(
    v.object({
      ask_id: v.number(),
      id: v.number(),
      version_id: v.number(),
      summary: v.string(),
      description: v.optional(v.string()),
      app: v.string(),
      kind: HubScriptKindSchema,
      score: v.number(),
    }),
  ),
})

export const getWorkersCustomTagsHandler = defineHandler({
  query: v.partial(
    v.object({
      show_workspace_restriction: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.array(v.string()),
})

export const getWorkersGetDefaultTagsHandler = defineHandler({ response: v.array(v.string()) })

export const getWorkersIsDefaultTagsPerWorkspaceHandler = defineHandler({ response: v.boolean() })

export const getWorkersDevWorkspaceIsolationHandler = defineHandler({
  response: v.object({
    enabled: v.pipe(
      v.boolean(),
      v.description('whether new jobs of dev workspaces and forks are queued on suffixed tags'),
    ),
    suffix: v.pipe(
      v.string(),
      v.description(
        'the suffix of those tags, which worker groups serving dev workspaces listen with',
      ),
    ),
    skip_non_dev_forks: v.pipe(
      v.boolean(),
      v.description(
        "whether forks of a workspace that is not a dev workspace, nor under one, run on their parent's workers instead",
      ),
    ),
  }),
})

export const getWorkersListHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      ping_since: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(WorkerPingSchema),
})

export const getWorkersExistsWorkersWithTagsHandler = defineHandler({
  query: v.object({ tags: v.string(), workspace: v.optional(v.string()) }),
  response: v.record(v.string(), v.boolean()),
})

export const getWorkersQueueMetricsHandler = defineHandler({
  response: v.array(
    v.object({
      id: v.string(),
      values: v.array(v.object({ created_at: v.string(), value: v.number() })),
    }),
  ),
})

export const getWorkersRunnableStatsHandler = defineHandler({
  query: v.partial(
    v.object({
      window_secs: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      worker_group: v.string(),
      workspace: v.string(),
      order_by: v.picklist(['total_duration', 'max_memory', 'cpu']),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(RunnableStatsSchema),
})

export const getWorkersQueueMetricsSeriesHandler = defineHandler({
  query: v.partial(
    v.object({
      window_secs: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.object({
    from: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('start of the window, in epoch milliseconds'),
    ),
    to: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('end of the window, in epoch milliseconds'),
    ),
    tags: v.array(
      v.object({
        tag: v.string(),
        count: v.pipe(
          v.array(v.array(v.number())),
          v.description('[epoch ms, jobs waiting more than 3 seconds] vertices'),
        ),
        delay: v.pipe(
          v.array(v.array(v.number())),
          v.description('[epoch ms, seconds the next job has waited] vertices'),
        ),
      }),
    ),
  }),
})

export const getWorkersQueueStatusHandler = defineHandler({
  response: v.array(
    v.object({
      tag: v.string(),
      waiting: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('jobs due for more than 3 seconds that no worker has picked up'),
      ),
      delay: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'seconds the job the next pull would take has been waiting, absent when none is',
          ),
        ),
      ),
      running: v.pipe(v.number(), v.integer()),
      workers: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('workers that pinged in the last minute and pull this tag'),
      ),
    }),
  ),
})

export const getWorkersQueueCountsHandler = defineHandler({
  response: v.record(v.string(), v.pipe(v.number(), v.integer())),
})

export const getWorkersQueueRunningCountsHandler = defineHandler({
  response: v.record(v.string(), v.pipe(v.number(), v.integer())),
})

export const getWorkersWorkspaceFairnessEventsHandler = defineHandler({
  response: v.array(
    v.object({
      timestamp: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      operation: v.string(),
      workspace_id: v.optional(v.nullable(v.string())),
      parameters: v.optional(v.nullable(v.any())),
    }),
  ),
})

export const getScriptsUTokenedRawWorkspaceTokenPathHandler = defineHandler({
  param: v.object({ workspace: v.string(), token: v.string(), path: v.string() }),
})

export const getJobsDbClockHandler = defineHandler({ response: v.pipe(v.number(), v.integer()) })

export const getJobsCompletedCountByTagHandler = defineHandler({
  query: v.partial(
    v.object({
      horizon_secs: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      workspace_id: v.string(),
    }),
  ),
  response: v.array(v.object({ tag: v.string(), count: v.pipe(v.number(), v.integer()) })),
})

export const postSchedulesPreviewHandler = defineHandler({
  json: v.object({
    schedule: v.string(),
    timezone: v.string(),
    cron_version: v.optional(v.string()),
  }),
  response: v.array(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export const postNativeTriggersServiceNameWWorkspaceIdWebhookInternalIdHandler = defineHandler({
  param: v.object({
    service_name: NativeServiceNameSchema,
    workspace_id: v.string(),
    internal_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: v.any(),
})

export const getGroupsListHandler = defineHandler({ response: v.array(InstanceGroupSchema) })

export const getGroupsListWithWorkspacesHandler = defineHandler({
  response: v.array(InstanceGroupWithWorkspacesSchema),
})

export const getGroupsGetNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  response: InstanceGroupWithWorkspacesSchema,
})

export const postGroupsCreateHandler = defineHandler({
  json: v.object({
    name: v.string(),
    summary: v.optional(v.string()),
    external_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'IdP group the SSO groups claim links this group to: a group id or a full path such as /operators/network-team. Blank or omitted leaves it unlinked.',
        ),
      ),
    ),
  }),
})

export const postGroupsUpdateNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  json: v.object({
    new_summary: v.string(),
    instance_role: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          "Instance-level role for group members. 'superadmin', 'devops', 'user' or empty to clear.",
        ),
      ),
    ),
    external_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'IdP group the SSO groups claim links this group to: a group id or a full path such as /operators/network-team. Omitted keeps the current link, blank clears it. Refused on a group SCIM provisioned.',
        ),
      ),
    ),
  }),
})

export const deleteGroupsDeleteNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
})

export const postGroupsAdduserNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  json: v.object({ email: v.string() }),
})

export const postGroupsRemoveuserNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  json: v.object({ email: v.string() }),
})

export const getGroupsExportHandler = defineHandler({
  response: v.array(ExportedInstanceGroupSchema),
})

export const postGroupsOverwriteHandler = defineHandler({
  json: v.array(ExportedInstanceGroupSchema),
})

export const getConfigsListWorkerGroupsHandler = defineHandler({
  response: v.array(v.object({ name: v.string(), config: v.any() })),
})

export const getConfigsGetNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  response: ConfigsSchema,
})

export const postConfigsUpdateNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  json: v.any(),
})

export const deleteConfigsUpdateNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
})

export const getConfigsListHandler = defineHandler({ response: v.array(ConfigSchema) })

export const getConfigsListAutoscalingEventsWorkerGroupHandler = defineHandler({
  param: v.object({ worker_group: v.string() }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(AutoscalingEventSchema),
})

export const getConfigsAutoscalingDiagnosticsWorkerGroupHandler = defineHandler({
  param: v.object({ worker_group: v.string() }),
  query: v.partial(
    v.object({
      include_decisions: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: AutoscalingDiagnosticsSchema,
})

export const postConfigsAutoscalingRecordingWorkerGroupHandler = defineHandler({
  param: v.object({ worker_group: v.string() }),
  json: v.object({ record: v.boolean() }),
})

export const postConfigsTestAutoscalingWorkerGroupHandler = defineHandler({
  param: v.object({ worker_group: v.string() }),
  json: v.object({
    desired_workers: v.pipe(v.number(), v.integer(), v.minValue(0)),
    integration: v.pipe(
      v.object({
        type: v.picklist(['script', 'kubernetes', 'dryrun']),
        path: v.optional(v.string()),
        tag: v.optional(v.string()),
      }),
      v.description("The integration to run, as in the worker group's autoscaling config"),
    ),
  }),
  response: v.partial(v.object({ job_id: v.nullable(v.string()) })),
})

export const getConfigsNativeKubernetesAutoscalingHealthcheckHandler = defineHandler({})

export const getConfigsListAvailablePythonVersionsHandler = defineHandler({
  response: v.array(v.string()),
})

export const getConfigsListAllWorkspaceDependenciesHandler = defineHandler({
  response: v.array(
    v.object({
      workspace_id: v.string(),
      name: v.optional(v.string()),
      language: ScriptLangSchema,
    }),
  ),
})

export const getConfigsListAllDedicatedWithDepsHandler = defineHandler({
  response: v.array(
    v.object({
      workspace_id: v.string(),
      path: v.string(),
      language: ScriptLangSchema,
      workspace_dep_names: v.array(v.string()),
    }),
  ),
})

export const postAgentWorkersCreateAgentTokenHandler = defineHandler({
  json: v.object({
    worker_group: v.string(),
    tags: v.array(v.string()),
    exp: v.pipe(v.number(), v.integer()),
  }),
  response: v.string(),
})

export const postAgentWorkersBlacklistTokenHandler = defineHandler({
  json: v.object({
    token: v.pipe(v.string(), v.description('The agent token to blacklist')),
    expires_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Optional expiration date for the blacklist entry'),
      ),
    ),
  }),
})

export const postAgentWorkersRemoveBlacklistTokenHandler = defineHandler({
  json: v.object({
    token: v.pipe(v.string(), v.description('The agent token to remove from blacklist')),
  }),
})

export const getAgentWorkersListBlacklistedTokensHandler = defineHandler({
  query: v.object({
    include_expired: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: v.array(
    v.object({
      token: v.pipe(v.string(), v.description('The blacklisted token (without prefix)')),
      expires_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When the blacklist entry expires'),
      ),
      blacklisted_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When the token was blacklisted'),
      ),
      blacklisted_by: v.pipe(
        v.string(),
        v.description('Email of the user who blacklisted the token'),
      ),
    }),
  ),
})

export const getAgentWorkersGetMinVersionHandler = defineHandler({
  response: v.pipe(
    v.string(),
    v.description('Minimum semantic version across all workers (e.g. "1.583.0")'),
  ),
})

export const getServiceLogsListFilesHandler = defineHandler({
  query: v.partial(
    v.object({
      before: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      after: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      with_error: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.array(
    v.object({
      hostname: v.string(),
      mode: v.string(),
      worker_group: v.optional(v.string()),
      log_ts: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      file_path: v.string(),
      ok_lines: v.optional(v.pipe(v.number(), v.integer())),
      err_lines: v.optional(v.pipe(v.number(), v.integer())),
      json_fmt: v.boolean(),
    }),
  ),
})

export const getServiceLogsGetLogFilePathHandler = defineHandler({
  param: v.object({ path: v.string() }),
})

export const getConcurrencyGroupsListHandler = defineHandler({
  response: v.array(ConcurrencyGroupSchema),
})

export const deleteConcurrencyGroupsPruneConcurrencyIdHandler = defineHandler({
  param: v.object({ concurrency_id: v.string() }),
  response: v.partial(v.object({})),
})

export const getConcurrencyGroupsIdKeyHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.string(),
})

export const getConcurrencyGroupsIdKeyStatusHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.nullable(
    v.object({
      key: v.string(),
      deferred_from: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description(
            'When the job was first due. Set the first time its concurrency limit held it back, and kept after it ran.',
          ),
        ),
      ),
      released_at: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description(
            'When the concurrency limit let in a job it had held back, as the time the job was last due. The rest until it started is queue time.',
          ),
        ),
      ),
    }),
  ),
})

export const getSrchWWorkspaceIndexSearchJobHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  query: v.object({
    search_query: v.string(),
    pagination_offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
  }),
  response: v.partial(
    v.object({
      query_parse_errors: v.pipe(
        v.array(v.string()),
        v.description("a list of the terms that couldn't be parsed (and thus ignored)"),
      ),
      hits: v.pipe(v.array(JobSearchHitSchema), v.description('the jobs that matched the query')),
      hit_count: v.pipe(v.number(), v.description('how many jobs matched in total')),
      index_metadata: v.pipe(
        v.partial(
          v.object({
            indexed_until: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('Datetime of the most recently indexed job'),
            ),
            lost_lock_ownership: v.pipe(
              v.boolean(),
              v.description('Is the current indexer service being replaced'),
            ),
            max_index_time_window_secs: v.pipe(
              v.number(),
              v.description('Maximum time window in seconds for indexing'),
            ),
          }),
        ),
        v.description('Metadata about the index current state'),
      ),
    }),
  ),
})

export const getSrchIndexSearchServiceLogsHandler = defineHandler({
  query: v.object({
    search_query: v.string(),
    mode: v.string(),
    worker_group: v.optional(v.string()),
    hostname: v.string(),
    min_ts: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    max_ts: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  response: v.partial(
    v.object({
      query_parse_errors: v.pipe(
        v.array(v.string()),
        v.description("a list of the terms that couldn't be parsed (and thus ignored)"),
      ),
      hits: v.pipe(
        v.array(LogSearchHitSchema),
        v.description('the log lines that matched the query, newest first'),
      ),
    }),
  ),
})

export const getSrchIndexSearchCountServiceLogsHandler = defineHandler({
  query: v.object({
    search_query: v.string(),
    min_ts: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    max_ts: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  response: v.partial(
    v.object({
      query_parse_errors: v.pipe(
        v.array(v.string()),
        v.description("a list of the terms that couldn't be parsed (and thus ignored)"),
      ),
      count_per_host: v.pipe(
        v.object({}),
        v.description('count of log lines that matched the query per hostname'),
      ),
    }),
  ),
})

export const getSrchIndexStorageDiskHandler = defineHandler({
  response: v.partial(
    v.object({
      job_index_disk_size_bytes: v.nullable(v.pipe(v.number(), v.integer())),
      log_index_disk_size_bytes: v.nullable(v.pipe(v.number(), v.integer())),
    }),
  ),
})

export const deleteIndexerDeleteIdxNameHandler = defineHandler({
  param: v.object({ idx_name: v.picklist(['JobIndex', 'ServiceLogIndex']) }),
})

export const getIndexerStorageHandler = defineHandler({
  response: v.partial(
    v.object({
      job_index: v.partial(
        v.object({
          disk_size_bytes: v.nullable(v.pipe(v.number(), v.integer())),
          s3_size_bytes: v.nullable(v.pipe(v.number(), v.integer())),
        }),
      ),
      service_log_index: v.partial(
        v.object({
          disk_size_bytes: v.nullable(v.pipe(v.number(), v.integer())),
          s3_size_bytes: v.nullable(v.pipe(v.number(), v.integer())),
        }),
      ),
    }),
  ),
})

export const getIndexerStatusHandler = defineHandler({
  response: v.partial(
    v.object({
      job_indexer: v.partial(
        v.object({
          is_alive: v.boolean(),
          state: v.picklist(['running', 'stale', 'never_started']),
          last_locked_at: v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          owner: v.nullable(v.string()),
          storage: v.partial(
            v.object({
              disk_size_bytes: v.nullable(v.pipe(v.number(), v.integer())),
              s3_size_bytes: v.nullable(v.pipe(v.number(), v.integer())),
            }),
          ),
        }),
      ),
      log_indexer: v.partial(
        v.object({
          is_alive: v.boolean(),
          state: v.picklist(['running', 'stale', 'never_started']),
          last_locked_at: v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          owner: v.nullable(v.string()),
          storage: v.partial(
            v.object({
              disk_size_bytes: v.nullable(v.pipe(v.number(), v.integer())),
              s3_size_bytes: v.nullable(v.pipe(v.number(), v.integer())),
            }),
          ),
        }),
      ),
    }),
  ),
})

export const getMcpWWorkspaceListToolsHandler = defineHandler({
  param: v.object({ workspace: v.string() }),
  response: v.array(EndpointToolSchema),
})

export const getMcpGatewayOauthServerClientClientIdHandler = defineHandler({
  param: v.object({ client_id: v.string() }),
  response: v.object({
    client_id: v.string(),
    client_name: v.pipe(
      v.string(),
      v.description('The name the client chose when it registered, unverified.'),
    ),
    redirect_uris: v.array(v.string()),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
})

export const postMcpOauthDiscoverHandler = defineHandler({
  json: v.object({
    mcp_server_url: v.pipe(
      v.string(),
      v.description('URL of the MCP server to discover OAuth metadata from'),
    ),
  }),
  response: v.partial(
    v.object({
      scopes_supported: v.array(v.string()),
      authorization_endpoint: v.string(),
      token_endpoint: v.string(),
      registration_endpoint: v.string(),
      supports_dynamic_registration: v.boolean(),
    }),
  ),
})

export const getMcpOauthStartHandler = defineHandler({
  query: v.object({ mcp_server_url: v.string(), scopes: v.optional(v.string()) }),
})

export const getMcpOauthCallbackHandler = defineHandler({
  query: v.object({ code: v.string(), state: v.string() }),
})
