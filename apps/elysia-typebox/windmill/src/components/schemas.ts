import { t } from 'elysia'

export const AssetKindSchema = t.UnionEnum(
  ['s3object', 'resource', 'ducklake', 'datatable', 'volume', 'dbt'],
  { default: undefined },
)

export const DbtAssetProvenanceSchema = t.Object(
  {
    unique_id: t.String({ description: "dbt's own node id, e.g. `model.jaffle_shop.customers`." }),
    resource_type: t.UnionEnum(['model', 'snapshot', 'seed', 'source'], { default: undefined }),
    materialized: t.Optional(
      t.String({ description: "dbt's own word (`table`, `view`, `incremental`, `snapshot`)." }),
    ),
    materialize_strategy: t.Optional(
      t.String({
        description:
          'The Windmill write strategy it maps to, absent for `view` and `ephemeral`, which have none.',
      }),
    ),
    tags: t.Optional(t.Array(t.String())),
    description: t.Optional(t.String()),
    data_tests: t.Optional(
      t.Array(
        t.Object({
          kind: t.String({
            description:
              "One of the four generic tests, or a package test's namespaced name (`dbt_utils.accepted_range`).",
          }),
          column: t.Optional(t.String()),
          args: t.Optional(t.Object({})),
          severity: t.Optional(
            t.String({
              description: "Lowercased. dbt's severity decides whether a failure fails the run.",
            }),
          ),
        }),
      ),
    ),
    columns: t.Optional(
      t.Object(
        {},
        {
          description:
            'Declared column metadata (name -> description) — what `manifest.json` carries, which is only the columns an author wrote down. Omitted when the caller cannot read the script.',
        },
      ),
    ),
    column_schema: t.Optional(
      t.Array(
        t.Object({
          name: t.String(),
          type: t.Optional(
            t.String({
              description:
                'The declared type where `schema.yml` gives one, else the inferred one. Omitted when neither is known.',
            }),
          ),
        }),
        {
          description:
            "Every column of the relation, typed and in the order the model produces them, from the engine's static analysis. Present only for a project that opted into it, and gated like `columns` and the model's SQL: a full column list is the shape of what the author wrote.",
        },
      ),
    ),
    freshness: t.Optional(
      t.Object(
        {},
        { description: "A source's declared freshness policy, for the staleness chip." },
      ),
    ),
    raw_code: t.Optional(
      t.String({
        description:
          "The model's SQL as written, at the deploy this graph belongs to. Omitted when the caller cannot read the script.",
      }),
    ),
    original_file_path: t.Optional(
      t.String({
        description: 'Its path inside the dbt project, e.g. `models/staging/stg_orders.sql`.',
      }),
    ),
  },
  {
    description:
      'What dbt says about the model, snapshot, seed or source that produces (or, for a source, is read at) this relation. A dbt project is one runnable node with many model assets, so per-model metadata belongs here rather than on the script.',
  },
)

export const AssetUsageKindSchema = t.UnionEnum(['script', 'flow', 'job'], { default: undefined })

export const AssetUsageAccessTypeSchema = t.Union([
  t.UnionEnum(['r', 'w', 'rw'], { default: undefined }),
  t.Null(),
])

export const AssetGraphSchema = t.Object({
  assets: t.Array(
    t.Object({
      kind: AssetKindSchema,
      path: t.String(),
      fork_materialization: t.Optional(
        t.UnionEnum(['fork', 'deferred'], {
          description:
            "Fork workspaces only — 'fork' when this ducklake asset was materialized in the fork itself, 'deferred' when reads fall back to the parent workspace's current table via a defer view. Omitted otherwise.",
          default: undefined,
        }),
      ),
      dbt: t.Optional(DbtAssetProvenanceSchema),
    }),
  ),
  runnables: t.Array(
    t.Object({
      path: t.String(),
      usage_kind: AssetUsageKindSchema,
      in_pipeline: t.Optional(
        t.Boolean({
          description:
            'True iff the script is a pipeline member (deployed with `// pipeline`). Omitted when false.',
        }),
      ),
      macros: t.Optional(
        t.Array(
          t.Object({
            name: t.String(),
            params: t.String({ description: 'verbatim parameter list' }),
            is_table: t.Boolean(),
          }),
          {
            description:
              'Macros this script provides to the workspace registry (deployed `// macros` library). Omitted when empty.',
          },
        ),
      ),
      dbt: t.Optional(
        t.Object(
          { model_count: t.Integer({ maximum: 9007199254740991 }) },
          {
            description:
              'Set on a `dbt` script, which owns a whole project rather than a single output. Omitted otherwise.',
          },
        ),
      ),
    }),
  ),
  edges: t.Array(
    t.Object({
      runnable_path: t.String(),
      runnable_kind: AssetUsageKindSchema,
      asset_kind: AssetKindSchema,
      asset_path: t.String(),
      access_type: t.Optional(AssetUsageAccessTypeSchema),
    }),
  ),
  triggers: t.Array(
    t.Union([
      t.Object(
        {
          trigger_kind: t.Literal('asset'),
          asset_kind: AssetKindSchema,
          asset_path: t.String(),
          runnable_kind: AssetUsageKindSchema,
          runnable_path: t.String(),
        },
        { description: 'Asset trigger edge (`// on <asset>`)' },
      ),
      t.Object(
        {
          trigger_kind: t.UnionEnum(
            ['schedule', 'email', 'kafka', 'mqtt', 'nats', 'postgres', 'sqs', 'gcp'],
            { default: undefined },
          ),
          path: t.String(),
          runnable_kind: AssetUsageKindSchema,
          runnable_path: t.String(),
        },
        {
          description:
            "Native trigger edge (schedule, email, kafka, ...). `path` is the trigger row's path.",
        },
      ),
    ]),
  ),
  macro_edges: t.Optional(
    t.Array(
      t.Object({
        lib_path: t.String(),
        consumer_path: t.String(),
        macro_names: t.Array(t.String()),
        via_use: t.Boolean(),
      }),
      {
        description:
          'Macro-library → consumer edges (deploy-recorded call detection plus `// use`). Omitted when empty.',
      },
    ),
  ),
  test_edges: t.Optional(
    t.Array(
      t.Object({
        producer_kind: AssetUsageKindSchema,
        producer_path: t.String(),
        runnable_kind: AssetUsageKindSchema,
        runnable_path: t.String(),
        asset_kind: AssetKindSchema,
        asset_path: t.String(),
      }),
      {
        description:
          'Ordering-only "must-run-after" edges — a `// data_test relationships` (or custom test reading a pipeline asset) requires the referenced asset\'s producer to run before the tested script. Not a data-consumption edge; fed into the cascade topo-sort so cold runs order correctly. Omitted when empty.',
      },
    ),
  ),
  dbt_edges: t.Optional(
    t.Array(t.Object({ from_asset_path: t.String(), to_asset_path: t.String() }), {
      description:
        "`ref()` lineage BETWEEN two dbt models, in the terms the canvas draws — the relations, not dbt's node ids. Without it every model hangs off the one dbt runnable and the project reads as a flat fan-out. Omitted when empty.",
    }),
  ),
  dbt_snapshot_job: t.Optional(
    t.String({
      format: 'uuid',
      description:
        "The job whose own snapshot the dbt half was resolved from, when one was asked for and found. A run page polls the graph while its job runs, because a dynamic descriptor's snapshot is written mid-run, and this is what tells it to stop. Omitted when the answer came from the version's deployed graph.",
    }),
  ),
  dbt_graph_ingested_at: t.Optional(
    t.Date({
      description:
        'When the dbt half on screen was parsed, for a graph pinned to a job. What the dbt editor labels its provenance with — "parsed from the editor at 14:32" against "as of last deploy" — since the two are drawn identically and the ambiguity would otherwise just move into the editor. Omitted for the unpinned workspace graph, which spans every project and so has no one time.',
    }),
  ),
})

export const DbtColumnLineageSchema = t.Object(
  {
    edges: t.Array(
      t.Object({
        from_asset_path: t.String(),
        from_column: t.String(),
        to_asset_path: t.String(),
        to_column: t.String(),
        kind: t.String({
          description:
            "dbt's own word for how the value travelled — `copy` (passthrough) or `mod` (transformed). Not an enum: the engine treats the set as open.",
        }),
      }),
    ),
    truncated: t.Boolean({
      description:
        'The component reaches further than `edges`, which holds the part nearest the asked-for relations. A trace that stops short is otherwise indistinguishable from one that ends.',
    }),
  },
  {
    description:
      "The direct column-to-column lineage the asked-for relations' columns sit in — the connected component around them — in the terms the canvas draws: relations and columns, never dbt's node ids.",
  },
)

export const UserDraftOverlaySchema = t.Object(
  {
    is_draft: t.Boolean(),
    draft_saved_at: t.Optional(t.Date()),
    draft_base: t.Optional(
      t.String({
        description:
          'The deployed version the draft forked from, as text whatever the\nkind (script hash, flow version id, app version id). Compare to the\ndeployed head to tell a draft that is behind. Absent when there is\nno draft or it was never forked from a deploy.\n',
      }),
    ),
    no_deployed: t.Optional(t.Boolean()),
    draft: t.Optional(t.Object({})),
    other_drafts_users: t.Optional(
      t.Array(
        t.Object({
          username: t.Optional(
            t.Union([
              t.String({
                description:
                  'Workspace username of the draft owner. `null` represents\nthe legacy workspace-level (NULL-email) row. Emails never\nleave the server.\n',
              }),
              t.Null(),
            ]),
          ),
          draft_saved_at: t.Date({
            description:
              'When this user\'s draft was last saved (`draft.created_at`),\nsurfaced in the fork modal as "Last updated".\n',
          }),
        }),
        {
          description:
            'Other workspace users (and the legacy NULL-email row, if any)\nwith a saved draft at the same path. Populated only on the\nauthed user\'s "get by path" responses for kinds the editor\nsurfaces a fork banner for (script, flow, app, raw_app).\nEmpty / omitted for kinds without that UI.\n',
        },
      ),
    ),
  },
  {
    description:
      'Overlay fields added to every "get by path" response that accepts\nthe `get_draft` query parameter. The deployed payload is sent\nuntouched in the response body; the authed user\'s saved draft\nfor this path — whatever shape the editor wrote — is attached\nas the sibling `draft` field when `get_draft=true` and a draft\nexists. The frontend pairs the two to present diff / reset /\ndiscard UI; the server never merges them.\n\nWhen `no_deployed=true` there is no deployed row at this path —\nthe response body is a best-effort stand-in synthesized from\nthe draft, and only `draft` is canonical. Callers should disable\n"diff vs deployed" UI in that case.\n',
  },
)

export const UserDraftItemKindSchema = t.UnionEnum(
  [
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
  ],
  {
    description:
      'Closed set of item kinds a user can autosave as a draft. Mirrors the\nPostgres `DRAFT_KIND` enum and the backend `UserDraftItemKind`.\n',
    default: undefined,
  },
)

export const DraftItemRefSchema = t.Object({ kind: UserDraftItemKindSchema, path: t.String() })

export const StaticTransformSchema = t.Object(
  { value: t.Optional(t.Unknown()), type: t.Literal('static') },
  {
    description:
      "Static value passed directly to the step. Use for hardcoded values or resource references like '$res:path/to/resource'",
  },
)

export const JavascriptTransformSchema = t.Object(
  {
    expr: t.String({
      description:
        'JavaScript expression returning the value. Available variables - results (object with all previous step results), flow_input (flow inputs), flow_input.iter (in loops)',
    }),
    type: t.Literal('javascript'),
  },
  {
    description:
      "JavaScript expression evaluated at runtime. Can reference previous step results via 'results.step_id' or flow inputs via 'flow_input.property'. Inside for loops, use 'flow_input.iter.value' for the current iteration value (in while loops it equals 'flow_input.iter.index')",
  },
)

export const AiTransformSchema = t.Object(
  { type: t.Literal('ai') },
  {
    description:
      'Value resolved by the AI runtime for this input. The AI engine decides how to satisfy the parameter.',
  },
)

export const InputTransformSchema = t.Union(
  [StaticTransformSchema, JavascriptTransformSchema, AiTransformSchema],
  {
    description:
      'Maps input parameters for a step. Can be a static value or a JavaScript expression that references previous results or flow inputs',
  },
)

export const RawScriptSchema = t.Object(
  {
    input_transforms: t.Record(t.String(), InputTransformSchema, {
      description:
        "Map of parameter names to their values (static or JavaScript expressions). These become the script's input arguments",
    }),
    content: t.String({ description: "The script source code. Should export a 'main' function" }),
    language: t.UnionEnum(
      [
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
      ],
      { description: 'Programming language for this script', default: undefined },
    ),
    path: t.Optional(t.String({ description: 'Optional path for saving this script' })),
    lock: t.Optional(t.String({ description: 'Lock file content for dependencies' })),
    type: t.Literal('rawscript'),
    tag: t.Optional(t.String({ description: 'Worker group tag for execution routing' })),
    concurrent_limit: t.Optional(
      t.Number({ description: 'Maximum concurrent executions of this script' }),
    ),
    concurrency_time_window_s: t.Optional(
      t.Number({ description: 'Time window for concurrent_limit' }),
    ),
    on_concurrency_limit: t.Optional(
      t.UnionEnum(['queue', 'fail'], {
        description:
          'What a run of this step does when its concurrency limit is reached. `queue` (default) re-queues it to a later slot, `fail` ends it immediately as failed.',
        default: undefined,
      }),
    ),
    custom_concurrency_key: t.Optional(
      t.String({ description: 'Custom key for grouping concurrent executions' }),
    ),
    is_trigger: t.Optional(
      t.Boolean({ description: 'If true, this script is a trigger that can start the flow' }),
    ),
    assets: t.Optional(
      t.Array(
        t.Object({
          path: t.String({ description: 'Path to the asset' }),
          kind: t.UnionEnum(['s3object', 'resource', 'ducklake', 'datatable', 'volume', 'dbt'], {
            description: 'Type of asset',
            default: undefined,
          }),
          access_type: t.Optional(
            t.Union([
              t.UnionEnum(['r', 'w', 'rw'], {
                description: 'Access level for this asset',
                default: undefined,
              }),
              t.Null(),
            ]),
          ),
          alt_access_type: t.Optional(
            t.Union([
              t.UnionEnum(['r', 'w', 'rw'], {
                description: 'Alternative access level',
                default: undefined,
              }),
              t.Null(),
            ]),
          ),
        }),
        { description: 'External resources this script accesses (S3 objects, resources, etc.)' },
      ),
    ),
  },
  {
    description:
      "Inline script with code defined directly in the flow. Use 'bun' as default language if unspecified. The script receives arguments from input_transforms",
  },
)

export const PathScriptSchema = t.Object(
  {
    input_transforms: t.Record(t.String(), InputTransformSchema, {
      description:
        "Map of parameter names to their values (static or JavaScript expressions). These become the script's input arguments",
    }),
    path: t.String({
      description: "Path to the script in the workspace (e.g., 'f/scripts/send_email')",
    }),
    hash: t.Optional(
      t.String({ description: 'Optional specific version hash of the script to use' }),
    ),
    type: t.Literal('script'),
    tag_override: t.Optional(
      t.String({ description: "Override the script's default worker group tag" }),
    ),
    is_trigger: t.Optional(
      t.Boolean({ description: 'If true, this script is a trigger that can start the flow' }),
    ),
  },
  {
    description:
      'Reference to an existing script by path. Use this when calling a previously saved script instead of writing inline code',
  },
)

export const PathFlowSchema = t.Object(
  {
    input_transforms: t.Record(t.String(), InputTransformSchema, {
      description:
        "Map of parameter names to their values (static or JavaScript expressions). These become the subflow's input arguments",
    }),
    path: t.String({
      description: "Path to the flow in the workspace (e.g., 'f/flows/process_user')",
    }),
    tag_override: t.Optional(
      t.String({
        description:
          "Override the subflow's worker group tag. Its steps run on this tag unless the subflow sets preserve_step_tags",
      }),
    ),
    type: t.Literal('flow'),
  },
  {
    description:
      'Reference to an existing flow by path. Use this to call another flow as a subflow',
  },
)

export const IdentitySchema = t.Object(
  {
    type: t.Literal('identity'),
    flow: t.Optional(
      t.Boolean({ description: 'If true, marks this as a flow identity (special handling)' }),
    ),
  },
  {
    description:
      'Pass-through module that returns its input unchanged. Useful for flow structure or as a placeholder',
  },
)

export const ProviderConfigSchema = t.Object(
  {
    kind: t.UnionEnum(
      [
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
      ],
      { description: 'Supported AI provider types', default: undefined },
    ),
    resource: t.String({
      description:
        "Resource reference in format '$res:{resource_path}' pointing to provider credentials",
    }),
    model: t.String({
      description: "Model identifier (e.g., 'gpt-4', 'claude-3-opus-20240229', 'gemini-pro')",
    }),
    reasoning_effort: t.Optional(
      t.String({
        description:
          "Provider-native reasoning effort token (e.g. 'low', 'high', 'none') for models that support extended thinking. Optional; unset leaves the provider default.",
      }),
    ),
  },
  { description: 'Complete AI provider configuration with resource reference and model selection' },
)

export const ProviderTransformSchema = t.Union(
  [
    t.Object(
      { value: ProviderConfigSchema, type: t.Literal('static') },
      { description: 'Static provider configuration passed directly to the AI agent' },
    ),
    JavascriptTransformSchema,
    AiTransformSchema,
  ],
  {
    description:
      'Provider configuration - can be static (ProviderConfig), JavaScript expression, or AI-determined',
  },
)

export const MemoryConfigSchema = t.Union(
  [
    t.Object({ kind: t.Literal('off') }, { description: 'No conversation memory/context' }),
    t.Object(
      {
        kind: t.Literal('window'),
        context_length: t.Integer({
          maximum: 9007199254740991,
          description: 'Number of most recent messages to load and store. 0 turns memory off.',
        }),
      },
      {
        description:
          "Keeps the most recent messages of the memory named by the run's memory id (or the step's\n`memory_id`). Without a memory id the agent runs without memory.\n",
      },
    ),
    t.Object(
      {
        kind: t.Literal('compaction'),
        context_window: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description:
              'Overrides the context window looked up from the model, in tokens. Only a model\nWindmill does not know needs one; those fall back to 128000.\n',
          }),
        ),
      },
      {
        description:
          "Keeps the whole memory named by the run's memory id (or the step's `memory_id`), replacing\nits older part with a summary as the conversation approaches the model's context window.\nWithout a memory id the agent runs without memory, and compaction bounds the run's own loop.\n",
      },
    ),
    t.Object(
      {
        kind: t.Literal('auto'),
        context_length: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'Maximum number of messages to retain in context',
          }),
        ),
        memory_id: t.Optional(
          t.String({ description: 'Identifier for persistent memory across agent invocations' }),
        ),
      },
      {
        description:
          "Deprecated, still read as it was written: the run's memory id, else the `memory_id` here.\nThe step's own `memory_id` is not read while this kind is set; switch the kind to `window`\nto use it. Without a `context_length`, or with 0, it is `off` and reads `previous_messages`.\n",
        deprecated: true,
      },
    ),
    t.Object(
      {
        kind: t.Literal('manual'),
        messages: t.Array(
          t.Object(
            {
              role: t.UnionEnum(['user', 'assistant', 'system'], { default: undefined }),
              content: t.String(),
            },
            { description: 'A single message in conversation history' },
          ),
        ),
      },
      {
        description:
          'Deprecated, still read as it was written. Move the step to `off` with `previous_messages` instead.',
        deprecated: true,
      },
    ),
  ],
  {
    description:
      'Managed memory, stored by Windmill and replayed with each request. The memory is named by a memory id, see `memory_id`. While it is off, a step can supply its history in `previous_messages`.',
  },
)

export const AiDecisionSchema = t.Object(
  {
    input_transforms: t.Object(
      {
        provider: ProviderTransformSchema,
        state: InputTransformSchema,
        questions: InputTransformSchema,
      },
      { description: 'Input parameters for the decision mapped to their values' },
    ),
    type: t.Literal('aidecision'),
    tag: t.Optional(
      t.String({
        description:
          "Worker group tag for execution routing. If not set, the step runs on the flow's tag (default `flow`)",
      }),
    ),
  },
  {
    description:
      "AI decision step: one call to a decision model (TypeSafe's Jev, Cloudflare's\nJev-compatible Clef, or OpenAI's or Gemini's Decisions API) that answers typed questions about a\nstate with calibrated probabilities, instead of generating text.\nPrefer it over an AI agent to classify, route, score or check something: it is fast,\ncheap and its answers are structured. Its result is { output: { <question name>: answer },\nmodel, usage }, so a later step reads e.g. results.<id>.output.intent.choice. To route on\nthe answers, follow it with a branchone whose branch exprs read\nresults.<id>.output.<question>.choice. Usable as an AI agent tool, where the calling agent\nsupplies the state.\n",
  },
)

export const StopAfterIfSchema = t.Object(
  {
    skip_if_stopped: t.Optional(
      t.Boolean({
        description: 'If true, following steps are skipped when this condition triggers',
      }),
    ),
    expr: t.String({
      description:
        "JavaScript expression evaluated after the module runs. Can use 'result' (step's result) or 'flow_input'. Return true to stop",
    }),
    error_message: t.Optional(
      t.Union([
        t.String({
          description:
            'Custom error message when stopping with an error. Mutually exclusive with skip_if_stopped. If set to a non-empty string, the flow stops with this error. If empty string, a default error message is used. If null or omitted, no error is raised.',
        }),
        t.Null(),
      ]),
    ),
    error_include_result: t.Optional(
      t.Boolean({
        description:
          "When stopping with an error (error_message set), embed the stopping step's own result inside the raised error object (as error.result) instead of discarding it. The top-level result stays { error }. Defaults to false.",
      }),
    ),
  },
  { description: 'Early termination condition for a module' },
)

export const RetrySchema = t.Object(
  {
    constant: t.Optional(
      t.Object(
        {
          attempts: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'Number of retry attempts' }),
          ),
          seconds: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'Seconds to wait between retries',
            }),
          ),
        },
        { description: 'Retry with constant delay between attempts' },
      ),
    ),
    exponential: t.Optional(
      t.Object(
        {
          attempts: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'Number of retry attempts' }),
          ),
          multiplier: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'Multiplier for exponential backoff',
            }),
          ),
          seconds: t.Optional(
            t.Integer({
              minimum: 1,
              maximum: 9007199254740991,
              description:
                'Base of the exponential (seconds); the n-th retry waits multiplier × seconds^n, where n counts constant retries too',
            }),
          ),
          random_factor: t.Optional(
            t.Integer({
              minimum: 0,
              maximum: 100,
              description: 'Random jitter percentage (0-100) to avoid thundering herd',
            }),
          ),
        },
        {
          description:
            'Retry with exponential backoff: the n-th retry waits multiplier × seconds^n',
        },
      ),
    ),
    retry_if: t.Optional(
      t.Object(
        {
          expr: t.String({
            description:
              "JavaScript expression that returns true to retry. Has access to 'result' and 'error' variables",
          }),
        },
        { description: 'Conditional retry based on error or result' },
      ),
    ),
  },
  { description: 'Retry configuration for failed module executions' },
)

const AiAgentModule = t.Module({
  AiAgent: t.Object(
    {
      input_transforms: t.Object(
        {
          provider: t.Optional(ProviderTransformSchema),
          output_type: t.Optional(InputTransformSchema),
          user_message: t.Optional(InputTransformSchema),
          system_prompt: t.Optional(InputTransformSchema),
          streaming: t.Optional(InputTransformSchema),
          memory: t.Optional(
            t.Union(
              [
                t.Object(
                  { value: MemoryConfigSchema, type: t.Literal('static') },
                  { description: 'Static memory configuration passed directly to the AI agent' },
                ),
                JavascriptTransformSchema,
                AiTransformSchema,
              ],
              {
                description:
                  'Memory configuration - can be static (MemoryConfig), JavaScript expression, or AI-determined',
              },
            ),
          ),
          memory_id: t.Optional(InputTransformSchema),
          previous_messages: t.Optional(InputTransformSchema),
          output_schema: t.Optional(InputTransformSchema),
          user_attachments: t.Optional(InputTransformSchema),
          enabled_tools: t.Optional(InputTransformSchema),
          max_completion_tokens: t.Optional(InputTransformSchema),
          temperature: t.Optional(InputTransformSchema),
          max_iterations: t.Optional(InputTransformSchema),
          model: t.Optional(InputTransformSchema),
          reasoning_effort: t.Optional(InputTransformSchema),
        },
        { description: 'Input parameters for the AI agent mapped to their values' },
      ),
      tools: t.Optional(
        t.Array(
          t.Object(
            {
              id: t.String({
                description:
                  "Unique identifier for this tool. Cannot contain spaces - use underscores instead (e.g., 'get_user_data' not 'get user data')",
              }),
              summary: t.Optional(
                t.String({
                  description:
                    "The name the AI agent calls this tool by, not a human label. On a flowmodule tool it must match ^[a-zA-Z0-9_]+$ - letters, numbers and underscores only (e.g. 'search_documentation', not 'Search documentation') - and always be set; on an mcp, websearch or question tool it is a plain label. Put the human-readable explanation in 'description'.",
                }),
              ),
              description: t.Optional(
                t.String({
                  description:
                    'Free-text description of the tool given to the AI to decide when and how to call it. Overrides the description auto-derived from the underlying script.',
                }),
              ),
              job_token_scopes: t.Optional(
                t.Union([
                  t.Array(t.String(), {
                    description:
                      "Scopes the token of this tool's jobs is restricted to, on top of the agent step's own restriction: a tool can only narrow it.",
                  }),
                  t.Null(),
                ]),
              ),
              requires_approval: t.Optional(
                t.Boolean({
                  description:
                    "Flowmodule and mcp tools only. Each call waits for a person to approve or reject it from the flow's run page or chat, without the agent holding a worker. Calls in the same turn that do not require approval run right away. A rejected call, or one nobody answers within 30 minutes, is reported to the AI as not run.",
                }),
              ),
              background: t.Optional(
                t.Boolean({
                  description:
                    "Flowmodule tools only. The agent is answered as soon as the tool's job starts and keeps working; the job's result reaches it in a later message. If the agent finishes its answer first, it stops without holding a worker until the job is done, then continues with the result.",
                }),
              ),
              background_after_secs: t.Optional(
                t.Integer({
                  minimum: 1,
                  maximum: 9007199254740991,
                  description:
                    "Flowmodule tools only, with background unset. The agent waits up to this many seconds for the tool's job and gets its result as usual; a job still running then continues as a background one, its result reaching the agent in a later message.",
                }),
              ),
              value: t.Union(
                [
                  t.Intersect(
                    [t.Object({ tool_type: t.Literal('flowmodule') }), t.Ref('FlowModuleValue')],
                    {
                      description:
                        'A tool implemented as a flow module (script, flow, etc.). The AI can call this like any other flow module',
                    },
                  ),
                  t.Object(
                    {
                      tool_type: t.Literal('mcp'),
                      resource_path: t.String({
                        description: 'Path to the MCP resource/server configuration',
                      }),
                      include_tools: t.Optional(
                        t.Array(t.String(), {
                          description:
                            'Whitelist of specific tools to include from this MCP server',
                        }),
                      ),
                      exclude_tools: t.Optional(
                        t.Array(t.String(), {
                          description: 'Blacklist of tools to exclude from this MCP server',
                        }),
                      ),
                    },
                    {
                      description:
                        'Reference to an external MCP (Model Context Protocol) tool. The AI can call tools from MCP servers',
                    },
                  ),
                  t.Object(
                    { tool_type: t.Literal('websearch') },
                    {
                      description:
                        'A tool implemented as a websearch tool. The AI can call this like any other websearch tool',
                    },
                  ),
                  t.Object(
                    {
                      tool_type: t.Literal('question'),
                      timeout: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          description:
                            'Seconds to wait for an answer before the question is reported to the AI as timed out. Defaults to 1800.',
                        }),
                      ),
                    },
                    {
                      description:
                        "Built-in tool the AI calls as ask_question: the agent stops, releasing its worker, until someone answers from the flow's run page or chat or the question times out, then resumes with the answer as the tool result.",
                    },
                  ),
                ],
                {
                  description:
                    'The implementation of a tool. Can be a flow module (script/flow) or an MCP tool reference',
                },
              ),
            },
            {
              description:
                'A tool available to an AI agent. Can be a flow module or an external MCP (Model Context Protocol) tool',
            },
          ),
          {
            description:
              'Array of tools the agent can use. The agent decides which tools to call based on the task',
          },
        ),
      ),
      type: t.Literal('aiagent'),
      tag: t.Optional(
        t.String({
          description:
            "Worker group tag for execution routing. If not set, the AI agent step runs on the flow's tag (default `flow`)",
        }),
      ),
      omit_output_from_conversation: t.Optional(
        t.Boolean({
          description:
            'If true, this AI agent step does not persist its assistant or tool messages to the flow conversation when chat mode is enabled.',
          default: false,
        }),
      ),
      agent: t.Optional(
        t.String({
          description:
            "Path of a reusable `ai_agent` resource (hybrid linking). When set, the agent brain\nconfig (provider/model/system prompt/etc.) and tool set are resolved at runtime from\nthat resource; the module's input_transforms then only carry the flow-local inputs\n(user_message, user_attachments, enabled_tools and the history inputs memory_id and previous_messages)\nand, optionally, the `model` and `reasoning_effort` overrides of what the agent saved.\n",
        }),
      ),
      tool_inputs: t.Optional(
        t.Record(t.String(), t.Record(t.String(), InputTransformSchema), {
          description:
            "Host-local wiring for an agent's tool inputs, keyed by tool id then input key. Binds the\nreferenced agent's tools to this flow's context (flow_input/results) without mutating the\nshared resource; overlaid onto the tools' input_transforms at runtime — including when\n`agent` is unset, since a step forked for editing keeps these overrides until it is saved\nback or unlinked.\n",
        }),
      ),
      parallel: t.Optional(
        t.Boolean({
          description: 'If true, the agent can execute multiple tool calls in parallel',
        }),
      ),
    },
    {
      description:
        'AI agent step that can use tools to accomplish tasks. The agent receives inputs and can call any of its configured tools to complete the task',
    },
  ),
  BranchAll: t.Object(
    {
      branches: t.Array(
        t.Object({
          summary: t.Optional(
            t.String({ description: "Short description of this branch's purpose" }),
          ),
          skip_failure: t.Optional(
            t.Boolean({
              description: "If true, failure in this branch doesn't fail the entire flow",
            }),
          ),
          modules: t.Array(t.Ref('FlowModule'), { description: 'Steps to execute in this branch' }),
        }),
        { description: 'Array of branches that all execute (either in parallel or sequentially)' },
      ),
      type: t.Literal('branchall'),
      parallel: t.Optional(
        t.Boolean({
          description:
            'If true, all branches execute concurrently. If false, they execute sequentially',
        }),
      ),
      parallelism: t.Optional(InputTransformSchema),
    },
    {
      description:
        'Parallel branching where all branches execute simultaneously. Unlike BranchOne, all branches run regardless of conditions. Useful for executing independent tasks concurrently',
    },
  ),
  BranchOne: t.Object(
    {
      branches: t.Array(
        t.Object({
          summary: t.Optional(
            t.String({ description: 'Short description of this branch condition' }),
          ),
          expr: t.String({
            description:
              "JavaScript expression that returns boolean. Can use 'results.step_id' or 'flow_input'. First true expr wins",
          }),
          modules: t.Array(t.Ref('FlowModule'), {
            description: "Steps to execute if this branch's expr is true",
          }),
        }),
        {
          description:
            'Array of branches to evaluate in order. The first branch with expr evaluating to true executes',
        },
      ),
      default: t.Array(t.Ref('FlowModule'), {
        description: 'Steps to execute if no branch expressions match',
      }),
      type: t.Literal('branchone'),
    },
    {
      description:
        'Conditional branching where only the first matching branch executes. Branches are evaluated in order, and the first one with a true expression runs. If no branches match, the default branch executes',
    },
  ),
  WhileloopFlow: t.Object(
    {
      modules: t.Array(t.Ref('FlowModule'), { description: 'Steps to execute in each iteration' }),
      skip_failures: t.Boolean({
        description:
          "If true, iteration failures don't stop the loop. Failed iterations return null",
      }),
      type: t.Literal('whileloopflow'),
      parallel: t.Optional(
        t.Boolean({
          description: 'If true, iterations run concurrently (use with caution in while loops)',
        }),
      ),
      parallelism: t.Optional(InputTransformSchema),
      squash: t.Optional(t.Boolean()),
      max_iterations: t.Optional(
        t.Integer({
          minimum: 1,
          maximum: 9007199254740991,
          description:
            "Maximum number of iterations. Checked after each iteration; when reached and stop_after_if did not stop the loop, the loop fails with an error named 'LoopExhausted'",
        }),
      ),
      max_duration_secs: t.Optional(
        t.Integer({
          minimum: 1,
          maximum: 9007199254740991,
          description:
            "Maximum wall-clock seconds since the first iteration started, checked after each iteration. A running iteration is not interrupted, so the loop can exceed the limit by up to one iteration; the timeout of the body's steps caps an iteration. When reached and stop_after_if did not stop the loop, the loop fails with an error named 'LoopExhausted'",
        }),
      ),
      failure_threshold: t.Optional(InputTransformSchema),
    },
    {
      description:
        "Executes nested modules repeatedly until stopped. The implicit iterator is the iteration counter, so 'flow_input.iter.value' equals 'flow_input.iter.index' (0, 1, 2, ...) and never carries state. To carry state across iterations, a step reads its own previous-iteration result via 'results.<its_own_id>' with a first-iteration fallback - the loop's stop_after_if must then be on that inner step (a plain single-step body with stop_after_if on the loop module does not resolve 'results' across iterations and never terminates); plain counters can instead be derived from 'flow_input.iter.index', which works in every configuration. stop_after_if is evaluated after each iteration - on the loop module 'result' is the last iteration's result",
    },
  ),
  ForloopFlow: t.Object(
    {
      modules: t.Array(t.Ref('FlowModule'), {
        description:
          "Steps to execute for each iteration. These can reference the iteration value via 'flow_input.iter.value'",
      }),
      iterator: InputTransformSchema,
      skip_failures: t.Boolean({
        description:
          "If true, iteration failures don't stop the loop. Failed iterations return null",
      }),
      failure_threshold: t.Optional(InputTransformSchema),
      type: t.Literal('forloopflow'),
      parallel: t.Optional(
        t.Boolean({
          description:
            'If true, iterations run concurrently (faster for I/O-bound operations). Use with parallelism to control concurrency',
        }),
      ),
      parallelism: t.Optional(InputTransformSchema),
      squash: t.Optional(t.Boolean()),
      iteration_label: t.Optional(InputTransformSchema),
    },
    {
      description:
        "Executes nested modules in a loop over an iterator. Inside the loop, use 'flow_input.iter.value' to access the current iteration value, and 'flow_input.iter.index' for the index. Supports parallel execution for better performance on I/O-bound operations",
    },
  ),
  FlowModuleValue: t.Union(
    [
      RawScriptSchema,
      PathScriptSchema,
      PathFlowSchema,
      t.Ref('ForloopFlow'),
      t.Ref('WhileloopFlow'),
      t.Ref('BranchOne'),
      t.Ref('BranchAll'),
      IdentitySchema,
      t.Ref('AiAgent'),
      AiDecisionSchema,
    ],
    {
      description:
        'The actual implementation of a flow step. Can be a script (inline or referenced), subflow, loop, branch, or special module type',
    },
  ),
  FlowModule: t.Object(
    {
      id: t.String({
        description:
          "Unique identifier for this step. Used to reference results via 'results.step_id'. Must be a valid identifier (alphanumeric, underscore, hyphen)",
      }),
      value: t.Ref('FlowModuleValue'),
      stop_after_if: t.Optional(StopAfterIfSchema),
      stop_after_all_iters_if: t.Optional(StopAfterIfSchema),
      skip_if: t.Optional(
        t.Object(
          {
            expr: t.String({
              description:
                "JavaScript expression that returns true to skip. Can use 'flow_input' or 'results.<step_id>'",
            }),
          },
          { description: 'Conditionally skip this step based on previous results or flow inputs' },
        ),
      ),
      sleep: t.Optional(InputTransformSchema),
      cache_ttl: t.Optional(
        t.Number({ description: "Cache duration in seconds for this step's results" }),
      ),
      cache_ignore_s3_path: t.Optional(t.Boolean()),
      timeout: t.Optional(InputTransformSchema),
      delete_after_secs: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            "If set, delete the step's args, result and logs after this many seconds following job completion",
        }),
      ),
      summary: t.Optional(t.String({ description: 'Short description of what this step does' })),
      mock: t.Optional(
        t.Object(
          {
            enabled: t.Optional(
              t.Boolean({ description: 'If true, return mock value instead of executing' }),
            ),
            return_value: t.Optional(t.Unknown()),
            preview_only: t.Optional(
              t.Boolean({
                description:
                  'If true, the mock applies only to runs started as a flow preview (from the editor, and every job under it, subflows included). Absent or false, it applies to every run.',
              }),
            ),
          },
          { description: 'Mock configuration for testing without executing the actual step' },
        ),
      ),
      suspend: t.Optional(
        t.Object(
          {
            required_events: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'Number of approvals required before continuing',
              }),
            ),
            timeout: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'Timeout in seconds before auto-continuing or canceling',
              }),
            ),
            resume_form: t.Optional(
              t.Object(
                {
                  schema: t.Optional(
                    t.Object({}, { description: 'JSON Schema for the resume form' }),
                  ),
                },
                { description: 'Form schema for collecting input when resuming' },
              ),
            ),
            user_auth_required: t.Optional(
              t.Boolean({ description: 'If true, only authenticated users can approve' }),
            ),
            user_groups_required: t.Optional(InputTransformSchema),
            self_approval_disabled: t.Optional(
              t.Boolean({ description: 'If true, the user who started the flow cannot approve' }),
            ),
            hide_cancel: t.Optional(
              t.Boolean({ description: 'If true, hide the cancel button on the approval form' }),
            ),
            continue_on_disapprove_timeout: t.Optional(
              t.Boolean({ description: 'If true, continue flow on timeout instead of canceling' }),
            ),
            skin: t.Optional(
              t.UnionEnum(['detailed', 'minimal'], {
                description:
                  "How the approval request is presented, on the approval page and in Slack/Teams approval messages. 'detailed' (used when unset) shows the flow details (arguments, graph, approvers); 'minimal' shows only the request: the step description, form and approve/reject actions",
                default: undefined,
              }),
            ),
            show_on_home: t.Optional(
              t.Boolean({
                description:
                  'If true, a run waiting on this step is listed on the Home page of each user who can approve it. Leave unset when the approval request is sent through another channel (Slack, Discord, email), so it does not sit there unanswered',
              }),
            ),
          },
          { description: 'Configuration for approval/resume steps that wait for user input' },
        ),
      ),
      priority: t.Optional(
        t.Number({ description: 'Execution priority for this step (higher numbers run first)' }),
      ),
      continue_on_error: t.Optional(
        t.Boolean({ description: 'If true, flow continues even if this step fails' }),
      ),
      job_token_scopes: t.Optional(
        t.Union([
          t.Array(t.String(), {
            description:
              "Scopes the token of this step's jobs is restricted to (domain:action[:resource], e.g. oidc:write), on top of the flow's own restriction: a step can only narrow it. Applies to everything the step runs (loop and branch bodies, AI agent tools).",
          }),
          t.Null(),
        ]),
      ),
      retry: t.Optional(RetrySchema),
      debouncing: t.Optional(
        t.Object(
          {
            debounce_delay_s: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: "Delay in seconds to debounce this step's executions across flow runs",
              }),
            ),
            debounce_key: t.Optional(
              t.String({
                description:
                  'Expression to group debounced executions. Supports $workspace and $args[name]. Default: $workspace/flow/<flow_path>-<step_id>',
              }),
            ),
            debounce_args_to_accumulate: t.Optional(
              t.Array(t.String(), {
                description: 'Array-type arguments to accumulate across debounced executions',
              }),
            ),
            max_total_debouncing_time: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'Maximum total time in seconds before forced execution',
              }),
            ),
            max_total_debounces_amount: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'Maximum number of debounces before forced execution',
              }),
            ),
          },
          { description: 'Debounce configuration for this step (EE only)' },
        ),
      ),
    },
    { description: 'A single step in a flow. Can be a script, subflow, loop, or branch' },
  ),
})

export const AiAgentSchema = AiAgentModule.Import('AiAgent')

export const BranchAllSchema = AiAgentModule.Import('BranchAll')

export const BranchOneSchema = AiAgentModule.Import('BranchOne')

export const WhileloopFlowSchema = AiAgentModule.Import('WhileloopFlow')

export const ForloopFlowSchema = AiAgentModule.Import('ForloopFlow')

export const FlowModuleValueSchema = AiAgentModule.Import('FlowModuleValue')

export const FlowModuleSchema = AiAgentModule.Import('FlowModule')

export const FlowNoteSchema = t.Object(
  {
    id: t.String({ description: 'Unique identifier for the note' }),
    text: t.String({ description: 'Content of the note' }),
    position: t.Optional(
      t.Object(
        {
          x: t.Number({ description: 'X coordinate' }),
          y: t.Number({ description: 'Y coordinate' }),
        },
        { description: 'Position of the note in the flow editor' },
      ),
    ),
    size: t.Optional(
      t.Object(
        {
          width: t.Number({ description: 'Width in pixels' }),
          height: t.Number({ description: 'Height in pixels' }),
        },
        { description: 'Size of the note in the flow editor' },
      ),
    ),
    color: t.String({
      description:
        'Color of the note, one of: yellow, blue, green, purple, pink, orange, red, cyan, lime, gray. Any other value renders unstyled.',
    }),
    type: t.UnionEnum(['free', 'group'], {
      description:
        "Type of note - 'free' for standalone notes. 'group' notes are deprecated; segment a flow with FlowValue.groups instead.",
      default: undefined,
    }),
    locked: t.Optional(
      t.Boolean({
        description: 'Whether the note is locked and cannot be edited or moved',
        default: false,
      }),
    ),
    contained_node_ids: t.Optional(
      t.Array(t.String(), {
        description: 'For group notes, the IDs of nodes contained within this group',
      }),
    ),
  },
  { description: 'A sticky note attached to a flow for documentation and annotation' },
)

export const FlowValueSchema = t.Object(
  {
    modules: t.Array(FlowModuleSchema, {
      description:
        'Array of steps that execute in sequence. Each step can be a script, subflow, loop, or branch',
    }),
    failure_module: t.Optional(FlowModuleSchema),
    preprocessor_module: t.Optional(FlowModuleSchema),
    same_worker: t.Optional(
      t.Boolean({
        description: 'If true, all steps run on the same worker for better performance',
      }),
    ),
    preserve_step_tags: t.Optional(
      t.Boolean({
        description:
          'If true and the flow runs on a custom worker tag, steps that declare their own non-empty tag run on it instead of inheriting the flow tag. Steps without their own tag still inherit the flow tag.',
      }),
    ),
    concurrent_limit: t.Optional(
      t.Number({ description: 'Maximum number of concurrent executions of this flow' }),
    ),
    concurrency_key: t.Optional(
      t.String({ description: 'Expression to group concurrent executions (e.g., by user ID)' }),
    ),
    concurrency_time_window_s: t.Optional(
      t.Number({ description: 'Time window in seconds for concurrent_limit' }),
    ),
    on_concurrency_limit: t.Optional(
      t.UnionEnum(['queue', 'fail'], {
        description:
          'What a run of this flow does when its concurrency limit is reached. `queue` (default) re-queues it to a later slot, `fail` ends it immediately as failed, like any failed step.',
        default: undefined,
      }),
    ),
    debounce_delay_s: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Delay in seconds to debounce flow executions',
      }),
    ),
    debounce_key: t.Optional(t.String({ description: 'Expression to group debounced executions' })),
    debounce_args_to_accumulate: t.Optional(
      t.Array(t.String(), { description: 'Arguments to accumulate across debounced executions' }),
    ),
    max_total_debouncing_time: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Maximum total time in seconds that a job can be debounced',
      }),
    ),
    max_total_debounces_amount: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Maximum number of times a job can be debounced',
      }),
    ),
    skip_expr: t.Optional(
      t.String({ description: 'JavaScript expression to conditionally skip the entire flow' }),
    ),
    cache_ttl: t.Optional(t.Number({ description: 'Cache duration in seconds for flow results' })),
    cache_ignore_s3_path: t.Optional(t.Boolean()),
    delete_after_secs: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "If set, delete the flow job's args, result and logs after this many seconds following job completion",
      }),
    ),
    timeout: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Wall-clock limit in seconds for the whole flow run, counted from its start and including time spent sleeping or suspended at an approval. It also applies when the flow is called as a subflow step, unless that step sets its own timeout, which replaces it. It is checked periodically, so a run can go a few seconds past it. When it expires, the running steps are cancelled, the failure module runs if there is one, and the flow ends cancelled with a timeout error. A calling flow sees the subflow step fail with that error.',
      }),
    ),
    flow_env: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          "Environment variables available to all steps. Values can be strings, JSON values, or special references: '$var:path' (workspace variable) or '$res:path' (resource).",
      }),
    ),
    priority: t.Optional(
      t.Number({ description: 'Execution priority (higher numbers run first)' }),
    ),
    early_return: t.Optional(
      t.String({
        description:
          "Id of the step whose result a sync webhook returns as soon as that step completes, while the rest of the flow keeps running. When the step does not run, or fails while the flow has a failure module, the flow's final result is returned instead.",
      }),
    ),
    chat_input_enabled: t.Optional(
      t.Boolean({ description: 'Whether this flow accepts chat-style input' }),
    ),
    notes: t.Optional(
      t.Array(FlowNoteSchema, { description: 'Sticky notes attached to the flow' }),
    ),
    groups: t.Optional(
      t.Array(
        t.Object(
          {
            summary: t.Optional(t.String({ description: 'Display name for this group' })),
            note: t.Optional(
              t.String({ description: 'Markdown note shown below the group header' }),
            ),
            autocollapse: t.Optional(
              t.Boolean({
                description:
                  'If true, this group is collapsed by default in the flow editor. UI hint only.',
                default: false,
              }),
            ),
            start_id: t.String({
              description: 'ID of the first flow module in this group (topological entry point)',
            }),
            end_id: t.String({
              description: 'ID of the last flow module in this group (topological exit point)',
            }),
            color: t.Optional(
              t.String({
                description:
                  'Color for the group in the flow editor, one of: yellow, blue, green, purple, pink, orange, red, cyan, lime, gray. Omit it to let the editor pick one.',
              }),
            ),
          },
          {
            description:
              'A semantic group of flow modules for organizational purposes. Does not affect execution — modules remain in their original position in the flow. Groups provide naming and collapsibility in the editor. Members are computed dynamically from all nodes on paths between start_id and end_id.',
          },
        ),
        { description: 'Semantic groups of modules for organizational purposes' },
      ),
    ),
  },
  {
    description: 'The flow structure containing modules and optional preprocessor/failure handlers',
  },
)

export const OpenFlowSchema = t.Object(
  {
    summary: t.String({ description: 'Short description of what this flow does' }),
    description: t.Optional(t.String({ description: 'Detailed documentation for this flow' })),
    value: FlowValueSchema,
    schema: t.Optional(
      t.Object(
        {},
        {
          description:
            "JSON Schema for flow inputs. Use this to define input parameters, their types, defaults, and validation. For resource inputs, set type to 'object' and format to 'resource-<type>' (e.g., 'resource-stripe')",
        },
      ),
    ),
    on_behalf_of_email: t.Optional(
      t.String({
        description:
          'Address of the account the flow runs on behalf of. Derived from on_behalf_of on read; accepted on write, where it is resolved to the account it names.',
      }),
    ),
    on_behalf_of: t.Optional(
      t.String({
        description:
          'The flow runs with the permissions of this identity: u/{username}, g/{group}, or a bare email when the username is itself email-shaped. The only stored half of the identity; on_behalf_of_email is derived from it. Omit it when writing and it is resolved from that address instead.',
      }),
    ),
  },
  {
    description:
      'Top-level flow definition containing metadata, configuration, and the flow structure',
  },
)

export const FlowStatusModuleSchema = t.Object({
  type: t.UnionEnum(
    [
      'WaitingForPriorSteps',
      'WaitingForEvents',
      'WaitingForExecutor',
      'InProgress',
      'Success',
      'Failure',
    ],
    { default: undefined },
  ),
  id: t.Optional(t.String()),
  job: t.Optional(t.String({ format: 'uuid' })),
  count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  progress: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  iterator: t.Optional(
    t.Object({
      index: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      itered: t.Optional(t.Array(t.Unknown())),
      itered_len: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      args: t.Optional(t.Unknown()),
    }),
  ),
  flow_jobs: t.Optional(t.Array(t.String())),
  flow_jobs_success: t.Optional(t.Array(t.Boolean())),
  flow_jobs_labels: t.Optional(
    t.Array(t.Union([t.String(), t.Null()]), {
      description:
        "For a for-loop step whose iteration_label is set, each iteration's label, aligned with flow_jobs. An entry is null when its label evaluated to nothing",
    }),
  ),
  flow_jobs_duration: t.Optional(
    t.Object({
      started_at: t.Optional(t.Array(t.String())),
      duration_ms: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
    }),
  ),
  branch_chosen: t.Optional(
    t.Object({
      type: t.UnionEnum(['branch', 'default'], { default: undefined }),
      branch: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    }),
  ),
  branchall: t.Optional(
    t.Object({
      branch: t.Integer({ maximum: 9007199254740991 }),
      len: t.Integer({ maximum: 9007199254740991 }),
    }),
  ),
  approvers: t.Optional(
    t.Array(
      t.Object({
        resume_id: t.Integer({ maximum: 9007199254740991 }),
        approver: t.String(),
        approved_at: t.Optional(
          t.Date({ description: 'absent for approvals recorded before it was kept' }),
        ),
        approved: t.Optional(
          t.Boolean({
            description:
              'false for a rejection the flow continued past; absent for approvals recorded before it was kept\n',
          }),
        ),
      }),
    ),
  ),
  failed_retries: t.Optional(t.Array(t.String({ format: 'uuid' }))),
  skipped: t.Optional(t.Boolean()),
  agent_actions: t.Optional(
    t.Array(
      t.Union([
        t.Object({
          job_id: t.String({ format: 'uuid' }),
          function_name: t.String(),
          type: t.Literal('tool_call'),
          module_id: t.String(),
        }),
        t.Object({
          call_id: t.String({ format: 'uuid' }),
          function_name: t.String(),
          resource_path: t.String(),
          type: t.Literal('mcp_tool_call'),
          arguments: t.Optional(t.Object({})),
        }),
        t.Object({ type: t.Literal('web_search') }),
        t.Object({
          type: t.Literal('approval'),
          call_id: t.String(),
          calls: t.Array(t.Object({ function_name: t.String(), arguments: t.Unknown() })),
          expires_at: t.Date(),
        }),
        t.Object({
          type: t.Literal('question'),
          call_id: t.String(),
          question: t.String(),
          choices: t.Optional(
            t.Array(t.String(), {
              description: 'answers the model proposes; a free-text answer is always possible',
            }),
          ),
          multi_select: t.Optional(
            t.Boolean({ description: 'whether several choices can be picked together' }),
          ),
          expires_at: t.Date(),
        }),
        t.Object({ type: t.Literal('message') }),
      ]),
    ),
  ),
  agent_actions_success: t.Optional(
    t.Array(t.Union([t.Boolean(), t.Null()]), {
      description:
        'The outcome of each agent action, by position. null while a background tool call is still running.',
    }),
  ),
})

export const FlowStatusSchema = t.Object({
  step: t.Integer({ maximum: 9007199254740991 }),
  modules: t.Array(FlowStatusModuleSchema),
  user_states: t.Optional(t.Object({})),
  preprocessor_module: t.Optional(FlowStatusModuleSchema),
  failure_module: t.Intersect([
    FlowStatusModuleSchema,
    t.Object({ parent_module: t.Optional(t.String()) }),
  ]),
  retry: t.Optional(
    t.Object({
      fail_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      failed_jobs: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    }),
  ),
  continued_on_error: t.Optional(
    t.Array(t.Object({ id: t.String(), job: t.String({ format: 'uuid' }) }), {
      description:
        'On a root flow, the steps at any depth that failed and that the flow went past because of continue_on_error (at most 100).',
    }),
  ),
  test_subflows: t.Optional(
    t.Record(t.String(), t.Object({}), {
      description:
        "In a flow test run, deployed subflow path -> the flow value with the test's step overrides applied, run in place of the deployed subflow.",
    }),
  ),
})

export const CiTestResultSchema = t.Object({
  test_script_path: t.String(),
  job_id: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
  status: t.Optional(t.Union([t.String(), t.Null()])),
  started_at: t.Optional(t.Union([t.Date(), t.Null()])),
})

export const HealthStatusResponseSchema = t.Object(
  {
    status: t.UnionEnum(['healthy', 'degraded', 'unhealthy'], {
      description: 'Overall health status',
      default: undefined,
    }),
    checked_at: t.Date({
      description: 'Timestamp when the health check was actually performed (not cache return time)',
    }),
    database_healthy: t.Boolean({ description: 'Whether the database is reachable' }),
    workers_alive: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Number of workers that pinged within last 5 minutes',
    }),
  },
  { description: 'Health status response (cached with 5s TTL)' },
)

export const PoolStatsSchema = t.Object(
  {
    size: t.Integer({
      maximum: 9007199254740991,
      description: 'Current number of connections in the pool',
    }),
    idle: t.Integer({ maximum: 9007199254740991, description: 'Number of idle connections' }),
    max_connections: t.Integer({
      maximum: 9007199254740991,
      description: 'Maximum number of connections allowed',
    }),
  },
  { description: 'Database connection pool statistics' },
)

export const DatabaseHealthSchema = t.Object(
  {
    healthy: t.Boolean({ description: 'Whether the database is reachable' }),
    latency_ms: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Database query latency in milliseconds',
    }),
    pool: PoolStatsSchema,
  },
  { description: 'Database health status' },
)

export const WorkersHealthSchema = t.Object(
  {
    healthy: t.Boolean({ description: 'Whether any workers are active' }),
    active_count: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Number of active workers (pinged in last 5 minutes)',
    }),
    worker_groups: t.Array(t.String(), { description: 'List of active worker groups' }),
    min_version: t.String({ description: 'Minimum required worker version' }),
    versions: t.Array(t.String(), { description: 'List of active worker versions' }),
  },
  { description: 'Workers health status' },
)

export const QueueHealthSchema = t.Object(
  {
    pending_jobs: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Number of pending jobs in the queue',
    }),
    running_jobs: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Number of currently running jobs',
    }),
  },
  { description: 'Job queue status' },
)

export const ReadinessHealthSchema = t.Object(
  { healthy: t.Boolean({ description: 'Whether the server is ready to accept requests' }) },
  { description: 'Server readiness status' },
)

export const HealthChecksSchema = t.Object(
  {
    database: DatabaseHealthSchema,
    workers: t.Optional(WorkersHealthSchema),
    queue: t.Optional(QueueHealthSchema),
    readiness: ReadinessHealthSchema,
  },
  { description: 'Detailed health checks' },
)

export const DetailedHealthResponseSchema = t.Object(
  {
    status: t.UnionEnum(['healthy', 'degraded', 'unhealthy'], {
      description: 'Overall health status',
      default: undefined,
    }),
    checked_at: t.Date({ description: 'Timestamp when the health check was performed' }),
    version: t.String({ description: 'Server version (e.g., "EE 1.615.3")' }),
    checks: HealthChecksSchema,
  },
  { description: 'Detailed health status response (always fresh, no caching)' },
)

export const AutoInviteConfigSchema = t.Object(
  {
    enabled: t.Optional(t.Boolean({ default: false })),
    domain: t.Optional(t.String()),
    operator: t.Optional(
      t.Boolean({
        description:
          'If true, auto-invited users are added as operators. If false, they are added as developers.',
        default: false,
      }),
    ),
    mode: t.Optional(t.UnionEnum(['invite', 'add'], { default: 'invite' })),
    instance_groups: t.Optional(t.Array(t.String())),
    instance_groups_roles: t.Optional(t.Record(t.String(), t.String())),
  },
  { description: 'Configuration for auto-inviting users to the workspace' },
)

export const ScriptArgsSchema = t.Object(
  {},
  { description: 'The arguments to pass to the script or flow' },
)

export const ErrorHandlerConfigSchema = t.Object(
  {
    path: t.Optional(t.String({ description: 'Path to the error handler script or flow' })),
    extra_args: t.Optional(ScriptArgsSchema),
    muted_on_cancel: t.Optional(t.Boolean({ default: false })),
    muted_on_user_path: t.Optional(t.Boolean({ default: false })),
    muted_on_ui_runs: t.Optional(
      t.Boolean({
        description:
          'Skip jobs started from the UI, whose trigger kind is `ui`. Stored only when true.',
        default: false,
      }),
    ),
  },
  { description: 'Configuration for the workspace error handler' },
)

export const SuccessHandlerConfigSchema = t.Object(
  {
    path: t.Optional(t.String({ description: 'Path to the success handler script or flow' })),
    extra_args: t.Optional(ScriptArgsSchema),
  },
  { description: 'Configuration for the workspace success handler' },
)

export const EditErrorHandlerNewSchema = t.Object(
  {
    path: t.Optional(t.String({ description: 'Path to the error handler script or flow' })),
    extra_args: t.Optional(ScriptArgsSchema),
    muted_on_cancel: t.Optional(t.Boolean({ default: false })),
    muted_on_user_path: t.Optional(t.Boolean({ default: false })),
    muted_on_ui_runs: t.Optional(
      t.Boolean({
        description:
          'Skip jobs started from the UI, whose trigger kind is `ui`. Omit to leave the stored value untouched.',
      }),
    ),
    fallback_to_instance_alerts: t.Optional(
      t.Boolean({
        description:
          'Report failed jobs to the instance critical alert channels when no workspace error handler is set. Omit to leave the stored value untouched.',
      }),
    ),
  },
  { description: 'New grouped format for editing error handler' },
)

export const EditErrorHandlerLegacySchema = t.Object(
  {
    error_handler: t.Optional(
      t.String({ description: 'Path to the error handler script or flow' }),
    ),
    error_handler_extra_args: t.Optional(ScriptArgsSchema),
    error_handler_muted_on_cancel: t.Optional(t.Boolean({ default: false })),
  },
  { description: 'Legacy flat format for editing error handler (deprecated, use new format)' },
)

export const EditErrorHandlerSchema = t.Union(
  [EditErrorHandlerNewSchema, EditErrorHandlerLegacySchema],
  {
    description:
      'Request body for editing the workspace error handler. Accepts both new grouped format and legacy flat format for backward compatibility.',
  },
)

export const EditVariableExpirationHandlerSchema = t.Object(
  {
    path: t.Optional(
      t.Union([
        t.String({ description: 'Path to the variable expiration handler script or flow' }),
        t.Null(),
      ]),
    ),
    extra_args: t.Optional(ScriptArgsSchema),
    muted_on_user_path: t.Optional(
      t.Boolean({ description: 'Do not run the handler for variables on a personal (u/) path' }),
    ),
    notify_before_secs: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          "How long before a variable's value expires the handler runs. 1 day when omitted.",
      }),
    ),
    remind_every_secs: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Run the handler again at this interval until the value expires. No reminders when omitted or 0.',
      }),
    ),
  },
  {
    description:
      'Request body for editing the workspace variable expiration handler. Omit `path` (or send null) to unset the handler.\n',
  },
)

export const VariableExpirationHandlerConfigSchema = t.Object(
  {
    path: t.Optional(t.String()),
    extra_args: t.Optional(ScriptArgsSchema),
    muted_on_user_path: t.Optional(t.Boolean()),
    notify_before_secs: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    remind_every_secs: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  },
  { description: 'Workspace variable expiration handler configuration' },
)

export const EditSuccessHandlerNewSchema = t.Object(
  {
    path: t.Optional(t.String({ description: 'Path to the success handler script or flow' })),
    extra_args: t.Optional(ScriptArgsSchema),
  },
  { description: 'New grouped format for editing success handler' },
)

export const EditSuccessHandlerLegacySchema = t.Object(
  {
    success_handler: t.Optional(
      t.String({ description: 'Path to the success handler script or flow' }),
    ),
    success_handler_extra_args: t.Optional(ScriptArgsSchema),
  },
  { description: 'Legacy flat format for editing success handler (deprecated, use new format)' },
)

export const EditSuccessHandlerSchema = t.Union(
  [EditSuccessHandlerNewSchema, EditSuccessHandlerLegacySchema],
  {
    description:
      'Request body for editing the workspace success handler. Accepts both new grouped format and legacy flat format for backward compatibility.',
  },
)

export const VaultSettingsSchema = t.Object({
  address: t.String({
    description: 'HashiCorp Vault server address (e.g., https://vault.company.com:8200)',
  }),
  mount_path: t.Optional(
    t.String({
      description:
        "KV v2 secrets engine mount path (e.g., windmill). Empty to test the connection used for `$external:vault://` references, which checks only that Vault accepts Windmill's token.",
    }),
  ),
  kv_secret_path_prefix: t.Optional(
    t.String({
      description:
        'Optional path prefix inserted between the KV data/metadata segment and the workspace id (e.g., "apps/windmill"). When set, secrets are stored at `<mount>/data/<prefix>/<workspace>/<secret>`, allowing a Vault policy scoped to exactly `<mount>/data/<prefix>/*`.',
    }),
  ),
  jwt_role: t.Optional(
    t.String({
      description:
        'Vault JWT auth role name for Windmill (optional, if not provided token auth is used)',
    }),
  ),
  jwt_mount_path: t.Optional(
    t.String({
      description:
        'Mount path for the JWT auth method in Vault (optional, defaults to "jwt"). Set this when the JWT auth method is mounted at a non-default path, e.g. via `vault auth enable -path=<mount> jwt`.',
    }),
  ),
  approle_role_id: t.Optional(
    t.String({
      description:
        'AppRole role_id (optional). When set and no static token is given, Windmill logs in with AppRole.',
    }),
  ),
  approle_secret_id: t.Optional(
    t.String({
      description:
        'AppRole secret_id (optional). When empty, the `VAULT_APPROLE_SECRET_ID` environment variable of servers and workers is used; when that is unset too, no secret_id is sent (a role with `bind_secret_id=false`).',
    }),
  ),
  approle_mount_path: t.Optional(
    t.String({
      description: 'Mount path of the AppRole auth method (optional, defaults to "approle").',
    }),
  ),
  namespace: t.Optional(t.String({ description: 'Vault Enterprise namespace (optional)' })),
  token: t.Optional(
    t.String({
      description:
        'Static Vault token for testing/development (optional, if provided this is used instead of JWT authentication)',
    }),
  ),
  skip_ssl_verify: t.Optional(
    t.Boolean({
      description:
        'Skip TLS certificate verification when connecting to Vault. Only use for self-signed certificates in development environments.',
    }),
  ),
})

export const AzureKeyVaultSettingsSchema = t.Object({
  vault_url: t.String({
    description: 'Azure Key Vault URL (e.g., https://myvault.vault.azure.net)',
  }),
  tenant_id: t.String({ description: 'Azure AD tenant ID' }),
  client_id: t.String({ description: 'Azure AD application (client) ID' }),
  client_secret: t.Optional(
    t.String({
      description:
        'Azure AD client secret. Optional — when omitted, the integration falls back to Azure Workload Identity Federation, exchanging the Kubernetes-projected service-account JWT at AZURE_FEDERATED_TOKEN_FILE for an access token (no long-lived secret stored).',
    }),
  ),
  token: t.Optional(
    t.String({
      description:
        'Static Bearer token for testing/development (optional, if provided this is used instead of OAuth2 authentication)',
    }),
  ),
})

export const AwsSecretsManagerSettingsSchema = t.Object({
  region: t.String({ description: 'AWS region (e.g., us-east-1)' }),
  access_key_id: t.Optional(
    t.String({
      description: 'AWS Access Key ID (optional, uses default credential chain if not provided)',
    }),
  ),
  secret_access_key: t.Optional(t.String({ description: 'AWS Secret Access Key (optional)' })),
  endpoint_url: t.Optional(
    t.String({ description: 'Custom endpoint URL for testing (e.g., LocalStack)' }),
  ),
  prefix: t.Optional(t.String({ description: 'Prefix for secret names (e.g., windmill/)' })),
})

export const HttpStoreAuthSchema = t.Object({
  type: t.UnionEnum(['None', 'StaticHeader', 'BearerTokenFile', 'ClientCertificate'], {
    default: undefined,
  }),
  header_name: t.Optional(
    t.String({ description: 'StaticHeader and BearerTokenFile (default Authorization)' }),
  ),
  header_value: t.Optional(t.String({ description: 'StaticHeader' })),
  token_path: t.Optional(t.String({ description: 'BearerTokenFile' })),
  prefix: t.Optional(t.String({ description: 'BearerTokenFile (default "Bearer ")' })),
  cert_path: t.Optional(
    t.String({
      description: 'ClientCertificate, PEM certificate optionally followed by its chain',
    }),
  ),
  key_path: t.Optional(t.String({ description: 'ClientCertificate, PEM private key' })),
  reload_interval_secs: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'BearerTokenFile (default 60) and ClientCertificate (default 300)',
    }),
  ),
})

export const HttpStoreSettingsSchema = t.Object(
  {
    base_url: t.String({ description: 'Scheme, host and optional path prefix of the store' }),
    read: t.Object({
      path: t.String({
        description:
          'Path template appended to base_url. {workspace} and {path} must each appear here or in a query value.',
      }),
      query: t.Optional(
        t.Record(t.String(), t.String(), {
          description: 'Query parameters; values may use {workspace} and {path}',
        }),
      ),
      value_pointer: t.Optional(
        t.String({
          description: 'JSON pointer to the value in the response; empty means the whole body',
        }),
      ),
      value_encoding: t.Optional(t.UnionEnum(['plain', 'base64'], { default: undefined })),
    }),
    path_encoding: t.Optional(
      t.UnionEnum(['url', 'double_dash', 'raw'], {
        description: 'How a variable path becomes a store key (default url)',
        default: undefined,
      }),
    ),
    extra_headers: t.Optional(t.Record(t.String(), t.String())),
    auth: HttpStoreAuthSchema,
    ca_bundle_path: t.Optional(
      t.String({ description: 'PEM bundle of additional CA certificates trusted for the store' }),
    ),
    timeout_secs: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    skip_ssl_verify: t.Optional(t.Boolean()),
  },
  {
    description:
      'Read-only secret backend for any secret store with an HTTP API. A secret variable saved with an empty value references the store key derived from its workspace and path.',
  },
)

export const SecretMigrationFailureSchema = t.Object({
  workspace_id: t.String({ description: 'Workspace ID where the secret is located' }),
  path: t.String({ description: 'Path of the secret that failed to migrate' }),
  error: t.String({ description: 'Error message' }),
})

export const SecretMigrationReportSchema = t.Object({
  total_secrets: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'Total number of secrets found',
  }),
  migrated_count: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'Number of secrets successfully migrated',
  }),
  failed_count: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'Number of secrets that failed to migrate',
  }),
  failures: t.Array(SecretMigrationFailureSchema, {
    description: 'Details of any failures encountered during migration',
  }),
})

export const JwksResponseSchema = t.Object({
  keys: t.Array(t.Object({}), { description: 'Array of JSON Web Keys for JWT verification' }),
})

export const AgentDraftSchema = t.Object(
  {
    input_transforms: t.Optional(
      t.Object(
        {},
        {
          description:
            "The agent's input transforms: provider, system prompt, output type and the rest. The message and attachments come from the case and override anything named here.\n",
        },
      ),
    ),
    tools: t.Optional(t.Array(t.Object({}))),
  },
  {
    description:
      "The brain and tools of an agent, as the flow editor holds them. Carried by the request and present exactly when the subject kind is `agent_draft` — the edits exist only in the editor — where it is the whole definition of what ran: the run goes through the same unlinked branch of the agent executor the editor's own test uses.\n",
  },
)

export const EvalSubjectSchema = t.Object(
  {
    kind: t.UnionEnum(['agent', 'agent_draft', 'agent_version'], {
      description:
        "`agent` runs the ai_agent resource as it is deployed when the run opens, `agent_draft` the caller's unsaved edits of it as the editor holds them (carried in `draft`), and `agent_version` one past version named by `version`. The first and last are read server-side; all three are inlined into the run, so every case of a run executes one configuration: a deploy part-way through changes what the next run measures, never this one.\n",
      default: undefined,
    }),
    path: t.String({ description: 'Path of the ai_agent resource.' }),
    version: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description:
            "The agent's per-path version number when the run opened: how many times the resource had been saved, not a resource_version row id. For `agent` and `agent_draft` it names the configuration the run read and every case executed. For `agent_version` it is the request's own, says which version to inline, and is required.\n",
        }),
        t.Null(),
      ]),
    ),
    draft: t.Optional(AgentDraftSchema),
    draft_hash: t.Optional(
      t.String({
        description:
          "Hash of the configuration a draft run executed, stamped server-side. A draft moves without the version moving, so this is what dates a run of one. It is also what recognises a draft run whose configuration was later deployed: when it matches the agent as deployed, the run's kind and version are rewritten to that version, once, and the hash is kept as what the resolution rests on.\n",
      }),
    ),
  },
  { description: 'What an eval run is executed against.' },
)

export const ScorerSchema = t.Object(
  {
    id: t.Optional(t.String()),
    name: t.Optional(
      t.String({ description: 'Column header. Defaults to the last segment of the path.' }),
    ),
    pass_if: t.Optional(
      t.Number({
        description:
          'A score at or above this counts as a pass, and the column reports a pass rate beside its mean. Applied when results are read rather than when they are produced, so moving the line re-reads every score already recorded instead of invalidating them.\n',
      }),
    ),
    kind: t.UnionEnum(['script', 'agent'], { default: undefined }),
    path: t.String({ description: 'The script, or the ai_agent resource used as a judge.' }),
  },
  {
    description:
      'A scorer is a column of the results table, and it is always a runnable: an ai_agent resource sent the run to grade, or a script handed the run as an argument. `id` is assigned when the scorer is added to a dataset and never reused: it is what makes a column the same column across experiments when the scorer is renamed, and a delta is only ever computed between two scores carrying the same id. A scorer sent without an id is given one.\n',
  },
)

export const EvalDatasetSchema = t.Object({
  path: t.String({ maxLength: 255 }),
  summary: t.Optional(t.String({ maxLength: 1000 })),
  scorers: t.Optional(
    t.Array(ScorerSchema, { description: 'The columns of the results table, in display order.' }),
  ),
  created_at: t.Date(),
  created_by: t.String(),
  edited_at: t.Date(),
  edited_by: t.String(),
})

export const EvalCaseInputSchema = t.Object(
  { user_message: t.Optional(t.String()), user_attachments: t.Optional(t.Array(t.Object({}))) },
  { description: 'The inputs a standalone run feeds the agent.' },
)

export const NewEvalCaseSchema = t.Object({
  input: t.Optional(EvalCaseInputSchema),
  expected: t.Optional(t.Unknown()),
})

export const SaveEvalCaseSchema = t.Intersect([
  t.Object({
    id: t.Optional(
      t.String({ format: 'uuid', description: 'Absent for a case the dataset does not hold yet.' }),
    ),
  }),
  NewEvalCaseSchema,
])

export const EvalCaseSchema = t.Intersect([
  t.Object({ id: t.String({ format: 'uuid' }), created_at: t.Date(), created_by: t.String() }),
  NewEvalCaseSchema,
])

export const ExperimentScoreSchema = t.Object(
  {
    scorer_id: t.String(),
    name: t.String({
      description:
        "What the column is called in the dataset that ran it, resolved server-side because a list of runs spanning datasets cannot hold every dataset's scorers to look it up.\n",
    }),
    kind: t.UnionEnum(['agent', 'script'], { default: undefined }),
    mean: t.Optional(t.Number()),
    pass_rate: t.Optional(
      t.Number({
        description:
          "The share of scored cells at or above the column's threshold, for a column that has one. Absent where the column has no threshold and the mean is the whole headline.\n",
      }),
    ),
    scored: t.Integer({ maximum: 9007199254740991 }),
    failed: t.Integer({
      maximum: 9007199254740991,
      description:
        "How many of the run's cells the column failed on. A column that failed on all of them has no number to report and is still one of the columns that ran.\n",
    }),
  },
  {
    description:
      "One scorer's headline for one run: the two numbers a column reports, over that run's cells.",
  },
)

export const EvalExperimentSchema = t.Object(
  {
    id: t.String({ format: 'uuid' }),
    dataset: t.String(),
    subject: EvalSubjectSchema,
    run_number: t.Integer({
      maximum: 9007199254740991,
      description:
        "This agent's nth run of this dataset, allocated once and never reused. What a run is called. Numbered per agent rather than per subject kind: runs of what is deployed and runs of its draft are the same agent's history.\n",
    }),
    run_job_id: t.String({
      format: 'uuid',
      description: 'The flow executing the run: one job holding every case and its scores.\n',
    }),
    case_count: t.Integer({ maximum: 9007199254740991 }),
    scores: t.Optional(
      t.Array(ExperimentScoreSchema, {
        description:
          'What the run scored, one entry per scorer that produced a number. Carried on the run itself so a list of runs can say what each one scored without reading every cell of every one of them. Empty on a run whose scores have not been read yet.\n',
      }),
    ),
    running: t.Optional(
      t.Boolean({
        description:
          'Whether the flow executing this run is still going. What makes a list of runs worth watching rather than worth reloading.\n',
      }),
    ),
    created_at: t.Date(),
    created_by: t.String(),
  },
  {
    description:
      'One run of a dataset: written once when the dataset is run, and only ever read afterwards. The case set it executed is returned by the results endpoint, not here: a listing would otherwise send the whole dataset back once per experiment.',
  },
)

export const CellScoreSchema = t.Object(
  {
    scorer_id: t.String(),
    score: t.Optional(t.Number()),
    reason: t.Optional(t.String()),
    checks: t.Optional(t.Unknown()),
    error: t.Optional(t.String()),
    not_applicable: t.Optional(
      t.Boolean({
        description:
          "The scorer read this case and had nothing to measure on it. Left out of the column's mean and pass rate rather than counted as a zero.\n",
      }),
    ),
    pending: t.Boolean({ description: 'A scoring job is still running for this cell.' }),
    passed: t.Optional(
      t.Boolean({
        description:
          "Which side of the scorer's `pass_if` threshold the score fell on. Absent when the column has no threshold, or has no score yet.\n",
      }),
    ),
    baseline: t.Optional(
      t.Number({ description: "The same scorer's number on the baseline experiment." }),
    ),
    definition_changed: t.Boolean({
      description:
        "The baseline's score came from a different definition of this scorer, so the delta is a change of scorer as much as a change of agent.\n",
    }),
  },
  { description: "One scorer's verdict on one run, and how it compares with the baseline." },
)

export const ExperimentRowSchema = t.Object({
  case_id: t.String({ format: 'uuid' }),
  input: EvalCaseInputSchema,
  expected: t.Optional(t.Unknown()),
  job_id: t.Optional(
    t.String({
      format: 'uuid',
      description:
        'The iteration that ran this case. Absent between a run being recorded and its flow reaching this case, which reads as a case still to run.\n',
    }),
  ),
  status: t.UnionEnum(['running', 'success', 'failure', 'canceled', 'skipped', 'unavailable'], {
    description:
      "The case's status; `running` until its iteration completes, and `unavailable` for a case whose job was retained away before anything read what it produced.\n",
    default: undefined,
  }),
  output: t.Optional(
    t.String({
      description: "The agent's answer. The full trajectory stays reachable through job_id.",
    }),
  ),
  subject_version: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The agent version this cell ran against. Cells of one experiment can differ, which the table says rather than averaging two versions silently.\n',
    }),
  ),
  subject_draft_hash: t.Optional(
    t.String({
      description:
        'For a run of unsaved edits, the hash of the configuration this cell ran. Edits move without a version changing, so this is what identifies what ran, and what recognises a run whose edits were later saved as a run of that version.\n',
    }),
  ),
  scores: t.Array(CellScoreSchema, {
    description: 'One entry per scorer of the dataset, in column order.',
  }),
})

export const ScorerMeanSchema = t.Object(
  {
    scorer_id: t.String(),
    mean: t.Optional(t.Number()),
    baseline_mean: t.Optional(t.Number()),
    pass_rate: t.Optional(
      t.Number({
        description:
          "The share of scored cells that passed, for a column with a threshold. Reported beside the mean rather than instead of it: a pass rate says how many cases are good enough, a mean says by how much, and neither answers the other's question.\n",
      }),
    ),
    baseline_pass_rate: t.Optional(t.Number()),
    scored: t.Integer({ maximum: 9007199254740991 }),
    missing_in_baseline: t.Integer({
      maximum: 9007199254740991,
      description:
        'Cells the baseline has no score for, so a column the baseline never ran shows as unscored rather than as a spurious difference.',
    }),
    definition_changed: t.Boolean(),
  },
  {
    description:
      "A column's summary. There is no single number for a dataset: averaging a judge with an exact match would invent one.\n",
  },
)

export const SlackAgentChannelSchema = t.Object({
  channel_id: t.String(),
  channel_name: t.String(),
  agent_path: t.String(),
  is_default: t.Boolean({
    description: 'whether the agent answers bot mentions in the channel that name no agent',
  }),
})

export const FlowConversationSchema = t.Object({
  id: t.String({ format: 'uuid', description: 'Unique identifier for the conversation' }),
  workspace_id: t.String({ description: 'The workspace ID where the conversation belongs' }),
  flow_path: t.String({ description: 'Path of the flow this conversation is for' }),
  title: t.Optional(
    t.Union([t.String({ description: 'Optional title for the conversation' }), t.Null()]),
  ),
  created_at: t.Date({ description: 'When the conversation was created' }),
  updated_at: t.Date({ description: 'When the conversation was last updated' }),
  created_by: t.String({ description: 'Username who created the conversation' }),
  is_test: t.Boolean({
    description: "Started from the flow editor's test panel rather than a deployed run",
  }),
  running_turn: t.Optional(
    t.Union([
      t.Object(
        {
          job_id: t.String({ format: 'uuid', description: 'The flow run of the turn' }),
          user_seq: t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'created_seq of the user message that started the turn',
          }),
        },
        {
          description:
            'The turn the conversation is still answering, set by the list endpoint: its newest user message, while the flow run it started is queued or running. A run into this conversation is refused with 409 until the turn ends.',
        },
      ),
      t.Null(),
    ]),
  ),
})

export const FlowConversationMessageSchema = t.Object({
  id: t.String({ format: 'uuid', description: 'Unique identifier for the message' }),
  conversation_id: t.String({
    format: 'uuid',
    description: 'The conversation this message belongs to',
  }),
  message_type: t.UnionEnum(['user', 'assistant', 'system', 'tool'], {
    description: 'Type of the message',
    default: undefined,
  }),
  content: t.String({ description: 'The message content' }),
  job_id: t.Optional(
    t.Union([
      t.String({
        format: 'uuid',
        description: 'Associated job ID if this message came from a flow run',
      }),
      t.Null(),
    ]),
  ),
  created_at: t.Date({ description: 'When the message was created' }),
  created_seq: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'Monotonic cursor assigned when the message is inserted',
  }),
  step_name: t.Optional(t.String({ description: 'The step name that produced that message' })),
  success: t.Optional(t.Boolean({ description: 'Whether the message is a success' })),
  tool_arguments: t.Optional(
    t.Union([
      t.String({
        description:
          "On a tool row, the arguments the model wrote for the call. For a script, flow or AI agent tool these exclude the inputs its step wires in, which only the tool's job holds. Null for a provider-native web search, whose query the provider does not return.",
      }),
      t.Null(),
    ]),
  ),
  tool_result: t.Optional(
    t.Union([
      t.String({
        description:
          "On a tool row, the text the model got back from the call, or what the call failed with — the row's own text names the tool rather than the reason. For a provider-native web search, its citations.",
      }),
      t.Null(),
    ]),
  ),
  reasoning: t.Optional(
    t.Union([
      t.String({
        description:
          "On an answer, the thinking that produced it; on a tool row, the thinking that led to the call. Each round's thinking is on one row. The agent job's result keeps the turn's thinking as a single string.",
      }),
      t.Null(),
    ]),
  ),
  attachments: t.Optional(
    t.Union([
      t.Array(
        t.Object({
          input: t.String({ description: 'The flow input that held the file' }),
          s3: t.String({ description: "The file's key in object storage" }),
          storage: t.Optional(
            t.String({
              description: 'The secondary storage holding the file, absent for the primary one',
            }),
          ),
          filename: t.Optional(t.String()),
        }),
        {
          description:
            'The files a user message carried, as object-storage references: every flow input other than user_message that held one or a list of them, at most 20. Never file bytes or a presigned URL.',
        },
      ),
      t.Null(),
    ]),
  ),
})

export const EndpointToolSchema = t.Object({
  name: t.String({ description: 'The tool name/operation ID' }),
  description: t.String({ description: 'Short description of the tool' }),
  instructions: t.String({ description: 'Detailed instructions for using the tool' }),
  path: t.String({ description: 'API endpoint path' }),
  method: t.String({ description: 'HTTP method (GET, POST, etc.)' }),
  path_params_schema: t.Optional(
    t.Union([t.Object({}, { description: 'JSON schema for path parameters' }), t.Null()]),
  ),
  query_params_schema: t.Optional(
    t.Union([t.Object({}, { description: 'JSON schema for query parameters' }), t.Null()]),
  ),
  body_schema: t.Optional(
    t.Union([t.Object({}, { description: 'JSON schema for request body' }), t.Null()]),
  ),
})

export const AIProviderSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const GitSyncObjectTypeSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const AIProviderModelSchema = t.Object({ model: t.String(), provider: AIProviderSchema })

export const AIProviderConfigSchema = t.Object({
  resource_path: t.String(),
  models: t.Array(t.String()),
  web_search_enabled: t.Optional(t.Boolean()),
})

export const FreeTierInfoSchema = t.Object(
  {
    exhausted: t.Boolean({
      description:
        'The one-time grant is spent; no provider is served and the user must add their own API key.',
    }),
    used_ratio: t.Number({ description: 'Fraction of the grant consumed, 0 to 1.' }),
  },
  {
    description:
      "Read-only. Present when the workspace has no AI provider of its own and is running on Windmill's free tier. Ignored on write.",
  },
)

export const ModelPriceOverrideSchema = t.Object(
  {
    input: t.Number({ minimum: 0, maximum: 1000 }),
    output: t.Number({ minimum: 0, maximum: 1000 }),
    cache_read: t.Optional(t.Number({ minimum: 0, maximum: 1000 })),
    cache_write: t.Optional(t.Number({ minimum: 0, maximum: 1000 })),
  },
  { description: 'negotiated rates in USD per million tokens, keyed `provider:model`' },
)

export const AIWebSearchConfigSchema = t.Object(
  {
    provider: t.UnionEnum(['exa', 'tavily', 'linkup', 'deepseek'], { default: undefined }),
    resource_path: t.String(),
  },
  {
    description:
      "The search API the AI chat searches the web and reads pages through when the model's provider has no built-in web search. Read from the workspace's own settings like `copilot_disabled`.",
  },
)

export const AIConfigSchema = t.Object({
  providers: t.Optional(t.Record(t.String(), AIProviderConfigSchema)),
  default_model: t.Optional(AIProviderModelSchema),
  metadata_model: t.Optional(AIProviderModelSchema),
  code_completion_model: t.Optional(AIProviderModelSchema),
  custom_prompts: t.Optional(t.Record(t.String(), t.String())),
  max_tokens_per_model: t.Optional(
    t.Record(t.String(), t.Integer({ minimum: 1, maximum: 2000000 })),
  ),
  free_tier: t.Optional(FreeTierInfoSchema),
  model_pricing: t.Optional(t.Record(t.String(), ModelPriceOverrideSchema)),
  context_window_per_model: t.Optional(
    t.Record(t.String(), t.Integer({ minimum: 1024, maximum: 10000000 }), {
      description:
        'Context window in tokens per `provider:model`, overriding the built-in table the AI chat uses to decide when to compact its history.',
    }),
  ),
  copilot_disabled: t.Optional(
    t.Boolean({
      description:
        "Hides the Windmill AI assistant (chat, sessions, code generation, completion, fixes) from the workspace UI. Read from the workspace's own settings even when the providers served fall back to the instance config. AI agent steps and the AI sandbox in flows are unaffected.",
    }),
  ),
  sessions_storage_disabled: t.Optional(
    t.Boolean({
      description:
        "Stops browsers from backing their AI sessions up to the workspace's object storage. Read from the workspace's own settings like `copilot_disabled`.",
    }),
  ),
  sessions_retention_days: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 3650,
      description:
        "The server deletes the backup of a session no push has reached for this many days. Unset keeps backups until the user deletes the session. Read from the workspace's own settings like `copilot_disabled`.",
    }),
  ),
  web_search: t.Optional(AIWebSearchConfigSchema),
})

export const AISessionBackupListingSchema = t.Object({
  id: t.String(),
  updated_at: t.Date(),
  epoch: t.Integer({
    maximum: 9007199254740991,
    description:
      "the session's move count when this copy was pushed; of a session two workspaces list, the copy with the higher one is the later",
  }),
})

export const AISessionBackupImageSchema = t.Object({
  chat_id: t.String(),
  id: t.String(),
  data_url: t.String(),
})

export const AISessionBackupChatSchema = t.Object({ id: t.String(), record: t.Object({}) })

export const AISessionBackupCursorSchema = t.Object(
  { id: t.String(), images: t.Boolean(), after: t.String() },
  {
    description:
      'where a pull of a session that did not fit one answer whole picks up; the rest of the session follows a pull naming that session alone with this as `resume`',
  },
)

export const AISessionBackupSchema = t.Object({
  id: t.String(),
  head: t.Object({}),
  chats: t.Array(AISessionBackupChatSchema),
  images: t.Array(AISessionBackupImageSchema),
  artifacts: t.Optional(t.Object({})),
  next: t.Optional(AISessionBackupCursorSchema),
  listing: t.String({
    description:
      "a fingerprint of the session's listing; pages of one session whose fingerprints differ do not belong together",
  }),
  moved: t.Optional(
    t.Boolean({
      description:
        'the backup kept changing while this page was read, so it may mix two versions; the browser starts the session over',
    }),
  ),
})

export const AISessionBackupPushSchema = t.Object({
  id: t.String(),
  head: t.Optional(t.Object({})),
  chats: t.Optional(t.Array(AISessionBackupChatSchema)),
  images: t.Optional(t.Array(AISessionBackupImageSchema)),
  artifacts: t.Optional(t.Object({})),
  delete_chats: t.Optional(t.Array(t.String())),
  delete_images: t.Optional(t.Array(t.Object({ chat_id: t.String(), id: t.String() }))),
  partial: t.Optional(
    t.Boolean({
      description:
        'more parts of this session follow, in this push or a later one; the session is not listed on this one. Such a part names its push (`push`), or it is refused',
    }),
  ),
  whole: t.Optional(
    t.Boolean({
      description:
        'a part of a push of the session whole; the head is on the part that opens it, which replaces whatever the storage holds of the session, and every piece the browser has is on one of them. An incremental part instead rides on a session the storage lists and is refused with needs_whole when it lists none',
    }),
  ),
  push: t.Optional(
    t.String({
      description:
        'a push split over several parts names itself on each with a token the browser draws; the part that opens it unlists the session and the last part lists it again, and a later part is written only while that token is the one there (refused with needs_whole otherwise)',
    }),
  ),
  opens: t.Optional(t.Boolean({ description: 'this part opens the push named by `push`' })),
  epoch: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        "the session's move count (its record's `moves`), kept with the marker that lists the session; an incremental part rides on the marker of the same count",
    }),
  ),
})

export const AITokenUsageEventSchema = t.Object({
  provider: AIProviderSchema,
  model: t.String(),
  session_id: t.Optional(t.String()),
  input_tokens: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  cache_read_tokens: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  cache_write_tokens: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  output_tokens: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  reported_cost_nano_usd: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'only set by providers that bill back an exact figure',
    }),
  ),
  requests: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const AITokenUsageBucketSchema = t.Object({
  key: t.String({ description: "the grouped dimension's value; empty when grouping by model" }),
  provider: t.String(),
  model: t.String(),
  input_tokens: t.Integer({ maximum: 9007199254740991 }),
  cache_read_tokens: t.Integer({ maximum: 9007199254740991 }),
  cache_write_tokens: t.Integer({ maximum: 9007199254740991 }),
  output_tokens: t.Integer({ maximum: 9007199254740991 }),
  reported_cost_nano_usd: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  requests: t.Integer({ maximum: 9007199254740991 }),
})

export const SharedAiArtifactInfoSchema = t.Object({
  id: t.String({ format: 'uuid' }),
  name: t.String(),
  kind: t.UnionEnum(['md', 'html'], { default: undefined }),
  version: t.Integer({ maximum: 9007199254740991 }),
  created_by: t.String(),
  shared_at: t.Date(),
  expires_at: t.Date(),
})

export const SharedAiSessionInfoSchema = t.Object({
  id: t.String({ format: 'uuid' }),
  name: t.String(),
  is_public: t.Boolean(),
  message_count: t.Integer({ maximum: 9007199254740991 }),
  created_by: t.String(),
  shared_at: t.Date(),
})

export const InstanceAIProviderSummarySchema = t.Object({
  provider: AIProviderSchema,
  models: t.Array(t.String()),
})

export const InstanceAISummarySchema = t.Object({
  providers: t.Array(InstanceAIProviderSummarySchema),
  default_model: t.Optional(AIProviderModelSchema),
  metadata_model: t.Optional(AIProviderModelSchema),
  code_completion_model: t.Optional(AIProviderModelSchema),
})

export const AlertSchema = t.Object({
  name: t.String(),
  tags_to_monitor: t.Array(t.String()),
  jobs_num_threshold: t.Integer({ maximum: 9007199254740991 }),
  alert_cooldown_seconds: t.Integer({ maximum: 9007199254740991 }),
  alert_time_threshold_seconds: t.Integer({ maximum: 9007199254740991 }),
})

export const ConfigsSchema = t.Union([
  t.Object({ alerts: t.Optional(t.Array(AlertSchema)) }),
  t.Null(),
])

export const ScriptLangSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const WorkspaceDependenciesSchema = t.Object({
  id: t.Integer({ maximum: 9007199254740991 }),
  archived: t.Boolean(),
  name: t.Optional(t.String()),
  description: t.Optional(t.String()),
  content: t.String(),
  language: ScriptLangSchema,
  workspace_id: t.String(),
  created_at: t.Date(),
})

export const NewWorkspaceDependenciesSchema = t.Object({
  workspace_id: t.String({ description: 'must equal the workspace in the request path' }),
  language: ScriptLangSchema,
  name: t.Optional(t.String()),
  description: t.Optional(t.String()),
  content: t.String(),
})

export const RunnableItemSchema = t.Object(
  {
    type: t.UnionEnum(['script', 'flow', 'app', 'agent'], { default: undefined }),
    path: t.String(),
    summary: t.Optional(t.String()),
    workspace_id: t.Optional(t.String()),
    extra_perms: t.Optional(t.Record(t.String(), t.Boolean())),
    starred: t.Optional(t.Boolean()),
    archived: t.Optional(t.Boolean()),
    is_draft: t.Optional(t.Boolean()),
    draft_only: t.Optional(t.Union([t.Boolean(), t.Null()])),
    draft_path: t.Optional(t.String()),
    draft_users: t.Optional(t.Array(t.Object({}))),
    labels: t.Optional(t.Array(t.String())),
    inherited_labels: t.Optional(t.Array(t.String())),
    ws_error_handler_muted: t.Optional(t.Boolean()),
    edited_at: t.Optional(t.Date()),
    hash: t.Optional(t.String({ description: 'script version hash as a 16-char hex string' })),
    language: t.Optional(t.String()),
    kind: t.Optional(t.String()),
    auto_kind: t.Optional(t.String()),
    use_codebase: t.Optional(t.Boolean()),
    has_deploy_errors: t.Optional(t.Boolean()),
    chat_input_enabled: t.Optional(
      t.Boolean({
        description:
          "flow-only. `chat_input_enabled` of the flow's value, projected so the list can mark flows that open as a chat. Omitted when the value has no such field.",
      }),
    ),
    raw_app: t.Optional(t.Boolean()),
    execution_mode: t.Optional(t.String()),
    id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    version: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    agent_memory: t.Optional(t.Unknown()),
    ws_specific: t.Optional(
      t.Boolean({
        description:
          'agent-only. Whether the agent is workspace-specific, which keeps it out of deploys to other workspaces.',
      }),
    ),
  },
  {
    description:
      "A row in the merged runnables listing. `type` is the discriminator;\nkind-specific fields (hash/language/kind for scripts, execution_mode/\nversion for apps, agent_memory/ws_specific for agents) are present only\nfor that kind. An agent is an `ai_agent` resource whose description is\nreported as `summary`. `edited_at` is the unified last-updated time (a\nscript's created_at, a flow/app/agent's edit time).\n",
  },
)

export const ListableScriptSchema = t.Object(
  {
    hash: t.String(),
    path: t.String(),
    summary: t.String(),
    description: t.Optional(t.String()),
    created_at: t.Date(),
    archived: t.Boolean(),
    extra_perms: t.Record(t.String(), t.Boolean()),
    language: ScriptLangSchema,
    kind: t.UnionEnum(['script', 'failure', 'trigger', 'approval', 'preprocessor'], {
      default: undefined,
    }),
    starred: t.Boolean(),
    tag: t.Union([t.String(), t.Null()]),
    draft_only: t.Optional(
      t.Boolean({
        description:
          'True on rows built from a draft that was never deployed. Omitted\non deployed rows.\n',
      }),
    ),
    has_deploy_errors: t.Boolean(),
    ws_error_handler_muted: t.Union([t.Boolean(), t.Null()]),
    auto_kind: t.Optional(t.String()),
    use_codebase: t.Optional(t.Boolean({ description: 'Omitted when false.' })),
    deployment_msg: t.Optional(
      t.String({ description: 'Only returned with `with_deployment_msg=true`.' }),
    ),
    labels: t.Optional(t.Array(t.String())),
    inherited_labels: t.Optional(t.Array(t.String())),
    is_draft: t.Optional(
      t.Boolean({
        description:
          'True when the authed user has a draft for this\nscript — either no deployed row exists at this\npath (draft-only) or the user saved a per-user\ndraft on top of the deployed row. Omitted when false.\n',
      }),
    ),
    draft_path: t.Optional(
      t.String({
        description:
          'User-typed path the editor has staged but not\nyet deployed. Surfaced for draft-only rows so\nthe home list can render the meaningful name\ninstead of the autogenerated\n`u/{user}/draft_{uuid}` URL path. Omitted\nwhen unchanged.\n',
      }),
    ),
    draft_users: t.Optional(
      t.Array(t.Object({ username: t.Optional(t.Union([t.String(), t.Null()])) }), {
        description:
          "Workspace users (including the authed user, and\nthe legacy NULL-email row if any) who have a\nper-user draft at this path. Drives the home\npage's user-avatar circles inside the Draft\nbadge. Omitted when no drafts exist.\n",
      }),
    ),
  },
  {
    description:
      "A script as returned by the list endpoint: the deployed row's summary\nfields, without its content, lock or schema.\n",
  },
)

export const ScriptModuleSchema = t.Object(
  {
    content: t.String({ description: 'The source code content of this module' }),
    language: ScriptLangSchema,
    lock: t.Optional(
      t.Union([
        t.String({ description: "Lock file content for this module's dependencies" }),
        t.Null(),
      ]),
    ),
  },
  { description: 'An additional module file associated with a script' },
)

export const ScriptSchema = t.Object({
  workspace_id: t.Optional(t.String()),
  hash: t.String(),
  path: t.String(),
  parent_hashes: t.Optional(
    t.Array(t.String(), {
      description:
        'The first element is the direct parent of the script, the second is the parent of the first, etc\n',
    }),
  ),
  summary: t.String(),
  description: t.String(),
  content: t.String(),
  created_by: t.String(),
  created_at: t.Date(),
  archived: t.Boolean(),
  schema: t.Optional(t.Object({})),
  deleted: t.Boolean(),
  is_template: t.Boolean(),
  extra_perms: t.Record(t.String(), t.Boolean()),
  lock: t.Optional(t.String()),
  lock_error_logs: t.Optional(t.String()),
  language: ScriptLangSchema,
  kind: t.UnionEnum(['script', 'failure', 'trigger', 'command', 'approval', 'preprocessor'], {
    default: undefined,
  }),
  starred: t.Boolean(),
  tag: t.Optional(t.String()),
  draft_only: t.Optional(t.Boolean()),
  envs: t.Optional(t.Array(t.String())),
  concurrent_limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  concurrency_time_window_s: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  on_concurrency_limit: t.Optional(
    t.UnionEnum(['queue', 'fail'], {
      description:
        'What a run does when its concurrency limit is reached when a worker picks it up. `queue` (default) re-queues it to a later slot, `fail` ends it immediately as failed.',
      default: undefined,
    }),
  ),
  concurrency_key: t.Optional(t.String()),
  debounce_key: t.Optional(t.String()),
  debounce_delay_s: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  debounce_args_to_accumulate: t.Optional(t.Array(t.String())),
  max_total_debouncing_time: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  max_total_debounces_amount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  cache_ttl: t.Optional(t.Number()),
  cache_ignore_s3_path: t.Optional(t.Boolean()),
  dedicated_worker: t.Optional(t.Boolean()),
  ws_error_handler_muted: t.Optional(t.Boolean()),
  priority: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  restart_unless_cancelled: t.Optional(t.Boolean()),
  timeout: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  delete_after_secs: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        "If set, delete the job's args, result and logs after this many seconds following job completion",
    }),
  ),
  visible_to_runner_only: t.Optional(t.Boolean()),
  auto_kind: t.Optional(t.String()),
  codebase: t.Optional(t.String()),
  has_preprocessor: t.Boolean(),
  on_behalf_of_email: t.Optional(t.String()),
  on_behalf_of: t.Optional(
    t.String({
      description:
        'Authorization identity the runnable runs as: u/{username}, g/{group}, or a bare email when the username is itself email-shaped. The only stored half of the identity; on_behalf_of_email is derived from it.',
    }),
  ),
  modules: t.Optional(
    t.Union([
      t.Record(t.String(), ScriptModuleSchema, {
        description: 'Additional script modules keyed by relative file path',
      }),
      t.Null(),
    ]),
  ),
  labels: t.Optional(t.Array(t.String(), { default: [] })),
  job_token_scopes: t.Optional(
    t.Union([
      t.Array(t.String(), {
        description:
          'Scopes the token of every job of this runnable is restricted to (domain:action[:resource], e.g. oidc:write). Jobs it starts, flow steps and AI agent tools inherit the restriction. Unset, the job token carries the full permissions of the identity the job runs as; an empty list leaves it no API access beyond its own job.',
      }),
      t.Null(),
    ]),
  ),
  inherited_labels: t.Optional(
    t.Array(t.String(), {
      description:
        'Labels inherited from the parent folder, computed at read time. Read-only — edit them on the folder.\n',
    }),
  ),
})

export const NewScriptSchema = t.Object({
  path: t.String(),
  parent_hash: t.Optional(
    t.String({
      description:
        "The hash of the version this one supersedes: deploying with it archives that version and chains the new one onto its history, and a `path` differing from the superseded version's moves the script there.",
    }),
  ),
  auto_parent: t.Optional(
    t.Boolean({
      description:
        'When true, the backend resolves the parent to the current deployed head for this path within the transaction (ignoring parent_hash), instead of failing with a "lineage must be linear" error when the supplied parent_hash is stale.',
    }),
  ),
  summary: t.String(),
  description: t.Optional(t.String()),
  content: t.String(),
  schema: t.Optional(
    t.Object(
      {},
      {
        description:
          "JSON Schema of the arguments of `main`, which is what a run form and an MCP tool offer. Omitted (or `{}`), it is inferred from `content` for TypeScript, Python, Go, Bash, PowerShell, SQL, GraphQL and Ansible scripts. For other languages, or code that does not parse, a new script gets none. A new version of an existing script also keeps what the previous version's schema says about each argument, or that whole schema when nothing can be inferred. A dbt script always takes its schema from its descriptor, whatever is sent.",
      },
    ),
  ),
  is_template: t.Optional(t.Boolean()),
  lock: t.Optional(t.String()),
  language: ScriptLangSchema,
  kind: t.Optional(
    t.UnionEnum(['script', 'failure', 'trigger', 'command', 'approval', 'preprocessor'], {
      default: undefined,
    }),
  ),
  tag: t.Optional(t.String()),
  envs: t.Optional(t.Array(t.String())),
  concurrent_limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  concurrency_time_window_s: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  on_concurrency_limit: t.Optional(
    t.UnionEnum(['queue', 'fail'], {
      description:
        'What a run does when its concurrency limit is reached when a worker picks it up. `queue` (default) re-queues it to a later slot, `fail` ends it immediately as failed.',
      default: undefined,
    }),
  ),
  cache_ttl: t.Optional(t.Number()),
  cache_ignore_s3_path: t.Optional(t.Boolean()),
  dedicated_worker: t.Optional(t.Boolean()),
  ws_error_handler_muted: t.Optional(t.Boolean()),
  priority: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  restart_unless_cancelled: t.Optional(t.Boolean()),
  timeout: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  delete_after_secs: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        "If set, delete the job's args, result and logs after this many seconds following job completion",
    }),
  ),
  deployment_message: t.Optional(t.String()),
  concurrency_key: t.Optional(t.String()),
  debounce_key: t.Optional(t.String()),
  debounce_delay_s: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  debounce_args_to_accumulate: t.Optional(t.Array(t.String())),
  max_total_debouncing_time: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  max_total_debounces_amount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  visible_to_runner_only: t.Optional(t.Boolean()),
  auto_kind: t.Optional(t.String()),
  codebase: t.Optional(t.String()),
  has_preprocessor: t.Optional(t.Boolean()),
  on_behalf_of_email: t.Optional(t.String()),
  on_behalf_of: t.Optional(
    t.String({
      description:
        'Authorization identity to run as: u/{username}, g/{group}, or a bare email when the username is itself email-shaped. Supply this or on_behalf_of_email; when only the address is given it is resolved to the account it names, and an address naming nobody is rejected. A pair that disagrees is rejected.',
    }),
  ),
  preserve_on_behalf_of: t.Optional(
    t.Boolean({
      description:
        "When true and the caller is a member of the 'wm_deployers' group, preserves the original on_behalf_of_email / on_behalf_of pair instead of overwriting it with the caller's own identity.",
    }),
  ),
  assets: t.Optional(
    t.Array(
      t.Object({
        path: t.String(),
        kind: AssetKindSchema,
        access_type: t.Optional(t.UnionEnum(['r', 'w', 'rw'], { default: undefined })),
        alt_access_type: t.Optional(t.UnionEnum(['r', 'w', 'rw'], { default: undefined })),
      }),
    ),
  ),
  modules: t.Optional(
    t.Union([
      t.Record(t.String(), ScriptModuleSchema, {
        description: 'Additional script modules keyed by relative file path',
      }),
      t.Null(),
    ]),
  ),
  labels: t.Optional(t.Array(t.String())),
  job_token_scopes: t.Optional(
    t.Union([
      t.Array(t.String(), {
        description:
          'Scopes the token of every job of this runnable is restricted to (domain:action[:resource], e.g. oidc:write). Jobs it starts, flow steps and AI agent tools inherit the restriction. Unset, the job token carries the full permissions of the identity the job runs as; an empty list leaves it no API access beyond its own job. Omitting the field keeps the deployed value; null clears it.',
      }),
      t.Null(),
    ]),
  ),
  skip_draft_deletion: t.Optional(
    t.Boolean({
      description:
        'When true (set by the CLI / git sync), deploying this script does not delete an existing user draft at the same path.',
    }),
  ),
})

export const ScriptHistorySchema = t.Object({
  script_hash: t.String(),
  deployment_msg: t.Optional(t.String()),
  created_at: t.Optional(t.Date()),
  created_by: t.Optional(t.String()),
})

export const InputSchema = t.Object({
  id: t.String(),
  name: t.String(),
  created_by: t.String(),
  created_at: t.Date(),
  is_public: t.Boolean(),
  success: t.Optional(t.Boolean()),
})

export const CreateInputSchema = t.Object({ name: t.String(), args: t.Object({}) })

export const UpdateInputSchema = t.Object({
  id: t.String(),
  name: t.String(),
  is_public: t.Boolean(),
})

export const RunnableTypeSchema = t.UnionEnum(['ScriptHash', 'ScriptPath', 'FlowPath'], {
  default: undefined,
})

export const WorkflowStatusSchema = t.Object({
  scheduled_for: t.Optional(t.Date()),
  started_at: t.Optional(t.Date()),
  duration_ms: t.Optional(t.Number()),
  name: t.Optional(t.String()),
})

export const JobTriggerKindSchema = t.UnionEnum(
  [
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
  ],
  { description: 'job trigger kind (schedule, http, websocket...)', default: undefined },
)

export const QueuedJobSchema = t.Object({
  workspace_id: t.Optional(t.String()),
  id: t.String({ format: 'uuid' }),
  parent_job: t.Optional(t.String({ format: 'uuid' })),
  created_by: t.Optional(t.String()),
  created_at: t.Optional(t.Date()),
  started_at: t.Optional(t.Date()),
  scheduled_for: t.Optional(t.Date()),
  running: t.Boolean(),
  script_path: t.Optional(t.String()),
  script_hash: t.Optional(t.String()),
  args: t.Optional(ScriptArgsSchema),
  logs: t.Optional(t.String()),
  raw_code: t.Optional(t.String()),
  canceled: t.Boolean(),
  canceled_by: t.Optional(t.String()),
  canceled_reason: t.Optional(t.String()),
  last_ping: t.Optional(t.Date()),
  job_kind: t.UnionEnum(
    [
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
    ],
    { default: undefined },
  ),
  schedule_path: t.Optional(t.String()),
  permissioned_as: t.String({
    description:
      'The user (u/userfoo) or group (g/groupfoo) whom\nthe execution of this script will be permissioned_as and by extension its DT_TOKEN.\n',
  }),
  flow_status: t.Optional(FlowStatusSchema),
  workflow_as_code_status: t.Optional(WorkflowStatusSchema),
  raw_flow: t.Optional(FlowValueSchema),
  is_flow_step: t.Boolean(),
  language: t.Optional(ScriptLangSchema),
  email: t.String(),
  visible_to_owner: t.Boolean(),
  mem_peak: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  tag: t.String(),
  priority: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  self_wait_time_ms: t.Optional(t.Number()),
  aggregate_wait_time_ms: t.Optional(t.Number()),
  suspend: t.Optional(t.Number()),
  preprocessed: t.Optional(t.Boolean()),
  is_retry: t.Optional(t.Boolean()),
  trigger_kind: t.Optional(JobTriggerKindSchema),
  trigger_path: t.Optional(
    t.String({ description: 'Path of the trigger, schedule or app that started the job, if any' }),
  ),
  worker: t.Optional(t.String()),
})

export const CompletedJobSchema = t.Object({
  workspace_id: t.Optional(t.String()),
  id: t.String({ format: 'uuid' }),
  parent_job: t.Optional(t.String({ format: 'uuid' })),
  created_by: t.String(),
  created_at: t.Date(),
  started_at: t.Date(),
  completed_at: t.Optional(t.Date()),
  duration_ms: t.Integer({ maximum: 9007199254740991 }),
  success: t.Boolean(),
  script_path: t.Optional(t.String()),
  script_hash: t.Optional(t.String()),
  args: t.Optional(ScriptArgsSchema),
  result: t.Optional(t.Unknown()),
  logs: t.Optional(t.String()),
  deleted: t.Optional(t.Boolean()),
  raw_code: t.Optional(t.String()),
  canceled: t.Boolean(),
  canceled_by: t.Optional(t.String()),
  canceled_reason: t.Optional(t.String()),
  job_kind: t.UnionEnum(
    [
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
    ],
    { default: undefined },
  ),
  schedule_path: t.Optional(t.String()),
  permissioned_as: t.String({
    description:
      'The user (u/userfoo) or group (g/groupfoo) whom\nthe execution of this script will be permissioned_as and by extension its DT_TOKEN.\n',
  }),
  flow_status: t.Optional(FlowStatusSchema),
  workflow_as_code_status: t.Optional(WorkflowStatusSchema),
  raw_flow: t.Optional(FlowValueSchema),
  is_flow_step: t.Boolean(),
  language: t.Optional(ScriptLangSchema),
  is_skipped: t.Boolean(),
  email: t.String(),
  visible_to_owner: t.Boolean(),
  mem_peak: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  tag: t.String(),
  priority: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  labels: t.Optional(t.Array(t.String())),
  self_wait_time_ms: t.Optional(t.Number()),
  aggregate_wait_time_ms: t.Optional(t.Number()),
  preprocessed: t.Optional(t.Boolean()),
  is_retry: t.Optional(t.Boolean()),
  resolved: t.Optional(
    t.Boolean({ description: 'whether this failed or canceled run has been marked as handled' }),
  ),
  resolved_by: t.Optional(
    t.String({
      description:
        'who resolved the failure. Enterprise-only, so also absent for a manual resolution outside enterprise; use resolved_automatically to tell the two apart',
    }),
  ),
  resolved_at: t.Optional(t.Date()),
  resolution_note: t.Optional(t.String()),
  resolved_automatically: t.Optional(
    t.Boolean({
      description:
        'true when a succeeding retry resolved this rather than a person. Explicit rather than inferred from an absent resolved_by, which is also absent for a manual resolution outside enterprise',
    }),
  ),
  trigger_kind: t.Optional(JobTriggerKindSchema),
  trigger_path: t.Optional(
    t.String({ description: 'Path of the trigger, schedule or app that started the job, if any' }),
  ),
  worker: t.Optional(t.String()),
})

export const ExportableCompletedJobSchema = t.Object(
  {
    id: t.String({ format: 'uuid' }),
    parent_job: t.Optional(t.String({ format: 'uuid' })),
    created_by: t.String(),
    created_at: t.Date(),
    started_at: t.Optional(t.Date()),
    completed_at: t.Optional(t.Date()),
    duration_ms: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    script_path: t.Optional(t.String()),
    script_hash: t.Optional(t.String()),
    args: t.Optional(t.Object({}, { description: 'Full job arguments without size restrictions' })),
    result: t.Optional(t.Object({}, { description: 'Full job result without size restrictions' })),
    logs: t.Optional(t.String({ description: 'Complete job logs from v2_job table' })),
    raw_code: t.Optional(t.String()),
    raw_lock: t.Optional(t.String()),
    canceled_by: t.Optional(t.String()),
    canceled_reason: t.Optional(t.String()),
    job_kind: t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
    trigger: t.Optional(
      t.String({ description: 'Trigger path for the job (replaces schedule_path)' }),
    ),
    trigger_kind: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    ),
    permissioned_as: t.String(),
    permissioned_as_email: t.Optional(t.String()),
    flow_status: t.Optional(t.Object({}, { description: 'Flow status from v2_job_status table' })),
    workflow_as_code_status: t.Optional(t.Object({})),
    raw_flow: t.Optional(t.Object({})),
    is_flow_step: t.Optional(t.Boolean()),
    language: t.Optional(ScriptLangSchema),
    is_skipped: t.Optional(t.Boolean()),
    email: t.String(),
    visible_to_owner: t.Boolean(),
    mem_peak: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    tag: t.Optional(t.String()),
    priority: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    labels: t.Optional(t.Array(t.String())),
    same_worker: t.Optional(t.Boolean()),
    flow_step_id: t.Optional(t.String()),
    flow_innermost_root_job: t.Optional(t.String({ format: 'uuid' })),
    concurrent_limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    concurrency_time_window_s: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    timeout: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    cache_ttl: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    self_wait_time_ms: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    aggregate_wait_time_ms: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    preprocessed: t.Optional(t.Boolean()),
    worker: t.Optional(t.String()),
    status: t.Optional(t.String({ description: 'Actual job status from database' })),
  },
  { description: 'Completed job with full data for export/import operations' },
)

export const ExportableQueuedJobSchema = t.Object(
  {
    id: t.String({ format: 'uuid' }),
    parent_job: t.Optional(t.String({ format: 'uuid' })),
    created_by: t.String(),
    created_at: t.Date(),
    started_at: t.Optional(t.Date()),
    scheduled_for: t.Optional(t.Date()),
    script_path: t.Optional(t.String()),
    script_hash: t.Optional(t.String()),
    args: t.Optional(t.Object({}, { description: 'Full job arguments without size restrictions' })),
    logs: t.Optional(t.String({ description: 'Complete job logs from v2_job table' })),
    raw_code: t.Optional(t.String()),
    raw_lock: t.Optional(t.String()),
    canceled_by: t.Optional(t.String()),
    canceled_reason: t.Optional(t.String()),
    job_kind: t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
    trigger: t.Optional(
      t.String({ description: 'Trigger path for the job (replaces schedule_path)' }),
    ),
    trigger_kind: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    ),
    permissioned_as: t.String(),
    permissioned_as_email: t.Optional(t.String()),
    flow_status: t.Optional(t.Object({}, { description: 'Flow status from v2_job_status table' })),
    workflow_as_code_status: t.Optional(t.Object({})),
    raw_flow: t.Optional(t.Object({})),
    is_flow_step: t.Optional(t.Boolean()),
    language: t.Optional(ScriptLangSchema),
    email: t.String(),
    visible_to_owner: t.Boolean(),
    mem_peak: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    tag: t.Optional(t.String()),
    priority: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    labels: t.Optional(t.Array(t.String())),
    same_worker: t.Optional(t.Boolean()),
    flow_step_id: t.Optional(t.String()),
    flow_innermost_root_job: t.Optional(t.String({ format: 'uuid' })),
    concurrent_limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    concurrency_time_window_s: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    timeout: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    cache_ttl: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    self_wait_time_ms: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    aggregate_wait_time_ms: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    preprocessed: t.Optional(t.Boolean()),
    suspend: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    suspend_until: t.Optional(t.Date()),
  },
  { description: 'Queued job with full data for export/import operations' },
)

export const ObscuredJobSchema = t.Object({
  typ: t.Optional(t.String()),
  started_at: t.Optional(t.Date()),
  duration_ms: t.Optional(t.Number()),
})

export const JobSchema = t.Union([
  t.Intersect([CompletedJobSchema, t.Object({ type: t.Optional(t.Literal('CompletedJob')) })]),
  t.Intersect([QueuedJobSchema, t.Object({ type: t.Optional(t.Literal('QueuedJob')) })]),
])

export const UserSourceSchema = t.Object({
  source: t.UnionEnum(['domain', 'instance_group', 'manual'], {
    description: 'How the user was added to the workspace',
    default: undefined,
  }),
  domain: t.Optional(
    t.String({ description: "The domain used for auto-invite (when source is 'domain')" }),
  ),
  group: t.Optional(
    t.String({ description: "The instance group name (when source is 'instance_group')" }),
  ),
})

export const UserSchema = t.Object({
  email: t.String(),
  username: t.String(),
  is_admin: t.Boolean(),
  name: t.Optional(t.String()),
  is_super_admin: t.Boolean(),
  created_at: t.Date(),
  operator: t.Boolean(),
  role: t.Optional(
    t.String({
      description:
        "The member's workspace role by name (`developer`, `operator` or a custom role). Admin is the separate `is_admin` flag.",
    }),
  ),
  disabled: t.Boolean(),
  groups: t.Optional(t.Array(t.String())),
  folders: t.Array(t.String()),
  folders_read: t.Array(t.String()),
  folders_owners: t.Array(t.String()),
  added_via: t.Optional(t.Union([UserSourceSchema, t.Null()])),
  is_service_account: t.Optional(t.Boolean()),
  non_member: t.Optional(
    t.Boolean({
      description:
        'True when this is a superadmin viewing a workspace they are not a member of (is_admin/role reflect the superadmin fallback, not an actual membership).',
    }),
  ),
})

export const UserUsageSchema = t.Object({
  email: t.Optional(t.String()),
  executions: t.Optional(t.Number()),
})

export const LoginSchema = t.Object({
  email: t.String(),
  password: t.String(),
  totp_code: t.Optional(
    t.String({
      description:
        'Current code of the account\'s authenticator app, or one of its recovery codes. Required once the account has two-factor authentication enabled; the login answers "Two-factor code required" when it is missing and the password is correct.\n',
    }),
  ),
})

export const PasswordResetResponseSchema = t.Object({ message: t.String() })

export const EditWorkspaceUserSchema = t.Object({
  is_admin: t.Optional(t.Boolean()),
  operator: t.Optional(
    t.Boolean({
      description: 'Legacy role selector, true for the `operator` role and false for `developer`.',
    }),
  ),
  role: t.Optional(
    t.String({
      description:
        "The member's workspace role, one of the workspace's roles. Wins over `operator`.",
    }),
  ),
  disabled: t.Optional(t.Boolean()),
})

export const OffboardAffectedPathsSchema = t.Object({
  scripts: t.Optional(t.Array(t.String())),
  flows: t.Optional(t.Array(t.String())),
  apps: t.Optional(t.Array(t.String())),
  resources: t.Optional(t.Array(t.String())),
  variables: t.Optional(t.Array(t.String())),
  schedules: t.Optional(t.Array(t.String())),
  triggers: t.Optional(t.Record(t.String(), t.Array(t.String()))),
})

export const OffboardTokenInfoSchema = t.Object({
  label: t.String(),
  scopes: t.Array(t.String()),
  expiration: t.Optional(t.String()),
})

export const OffboardPreviewSchema = t.Object({
  owned: OffboardAffectedPathsSchema,
  executing_on_behalf: OffboardAffectedPathsSchema,
  referencing: OffboardAffectedPathsSchema,
  tokens: t.Array(OffboardTokenInfoSchema, {
    description: 'Tokens owned by this user (will be deleted)',
  }),
  http_triggers: t.Integer({
    maximum: 9007199254740991,
    description: "HTTP triggers under the user's path (webhook URLs will change)",
  }),
  email_triggers: t.Integer({
    maximum: 9007199254740991,
    description: "Email triggers under the user's path (email addresses will change)",
  }),
})

export const OffboardRequestSchema = t.Object({
  reassign_to: t.String({ description: "Target for reassignment: 'u/{username}' or 'f/{folder}'" }),
  new_on_behalf_of_user: t.Optional(
    t.String({
      description:
        'Required when reassign_to is a folder. The username whose identity will be used as permissioned_as for schedules and triggers.',
    }),
  ),
  delete_user: t.Optional(
    t.Boolean({ description: 'Whether to also remove the user from the workspace', default: true }),
  ),
})

export const OffboardPathConflictSchema = t.Object({
  workspace_id: t.String(),
  kind: t.String({
    description:
      'Item kind, as its table name (script, flow, app, resource, variable, schedule, eval_dataset, http_trigger, ...)',
  }),
  source_path: t.String({ description: "The offboarded user's item, under u/{username}/" }),
  target_path: t.String({ description: 'The existing item at the reassignment target' }),
})

export const OffboardSummarySchema = t.Object({
  scripts_reassigned: t.Integer({ maximum: 9007199254740991 }),
  flows_reassigned: t.Integer({ maximum: 9007199254740991 }),
  apps_reassigned: t.Integer({ maximum: 9007199254740991 }),
  resources_reassigned: t.Integer({ maximum: 9007199254740991 }),
  variables_reassigned: t.Integer({ maximum: 9007199254740991 }),
  schedules_reassigned: t.Integer({ maximum: 9007199254740991 }),
  triggers_reassigned: t.Integer({ maximum: 9007199254740991 }),
  drafts_deleted: t.Integer({ maximum: 9007199254740991 }),
})

export const OffboardResponseSchema = t.Object({
  conflicts: t.Optional(
    t.Array(t.String(), {
      description: 'List of path conflicts that block the offboarding. Empty on success.',
    }),
  ),
  conflict_items: t.Optional(
    t.Array(OffboardPathConflictSchema, {
      description: 'The same conflicts as `conflicts`, structured. Empty on success.',
    }),
  ),
  summary: t.Optional(OffboardSummarySchema),
})

export const WorkspaceOffboardPreviewSchema = t.Object({
  workspace_id: t.String(),
  username: t.String(),
  preview: OffboardPreviewSchema,
})

export const GlobalOffboardPreviewSchema = t.Object({
  workspaces: t.Array(WorkspaceOffboardPreviewSchema),
})

export const WorkspaceReassignmentSchema = t.Object({
  reassign_to: t.String({ description: "Target: 'u/{username}' or 'f/{folder}'" }),
  new_on_behalf_of_user: t.Optional(
    t.String({
      description: 'Required when reassign_to is a folder. Username to use as permissioned_as.',
    }),
  ),
})

export const GlobalOffboardRequestSchema = t.Object({
  reassignments: t.Optional(
    t.Record(t.String(), WorkspaceReassignmentSchema, {
      description: 'Map of workspace_id to reassignment config',
    }),
  ),
  delete_user: t.Optional(
    t.Boolean({ description: 'Whether to also remove the user from the instance', default: true }),
  ),
})

export const TokenRiskSchema = t.UnionEnum(
  ['superadmin', 'admin', 'all_workspaces', 'never_expires', 'unused'],
  {
    description:
      'superadmin / admin: minted with those rights (and the owner still an admin where the token reaches), not narrowed by scopes or read-only mode. all_workspaces: not bound to a workspace. never_expires: no expiration. unused: not used in over 90 days.\n',
    default: undefined,
  },
)

export const TruncatedTokenSchema = t.Object({
  label: t.Optional(t.String()),
  expiration: t.Optional(t.Date()),
  token_prefix: t.String(),
  created_at: t.Date(),
  last_used_at: t.Date(),
  scopes: t.Optional(t.Array(t.String())),
  email: t.Optional(t.String()),
  workspace_id: t.Optional(t.String()),
  read_only: t.Boolean(),
  allowed_ips: t.Optional(
    t.Array(t.String(), {
      description:
        'IPs or CIDRs the token may be used from; absent when it may be used from anywhere.',
    }),
  ),
  admin: t.Optional(
    t.Boolean({
      description:
        'The token carries workspace admin rights: it was minted with them and its owner is an\nadmin of the workspace it is bound to (any workspace when unbound). Set by /users/tokens/list.\n',
    }),
  ),
  super_admin: t.Optional(
    t.Boolean({
      description:
        'The token carries superadmin rights: it was minted with them (a session always is) and\nits owner is a superadmin. Set by /users/tokens/list.\n',
    }),
  ),
  risks: t.Array(TokenRiskSchema, {
    description:
      'what a token review flags on this token; empty for a token the server manages on its own',
  }),
})

export const TokenRiskCountsSchema = t.Object({
  superadmin: t.Integer({ maximum: 9007199254740991 }),
  admin: t.Integer({ maximum: 9007199254740991 }),
  all_workspaces: t.Integer({ maximum: 9007199254740991 }),
  never_expires: t.Integer({ maximum: 9007199254740991 }),
  unused: t.Integer({ maximum: 9007199254740991 }),
})

export const TokenForReviewSchema = t.Object({
  email: t.Optional(t.String()),
  label: t.Optional(t.String()),
  expiration: t.Optional(t.Date()),
  token_prefix: t.String(),
  created_at: t.Date(),
  last_used_at: t.Date(),
  scopes: t.Optional(t.Array(t.String())),
  workspace_id: t.Optional(t.String()),
  read_only: t.Boolean(),
  risks: t.Array(TokenRiskSchema),
})

export const ExternalJwtTokenSchema = t.Object({
  jwt_hash: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  email: t.String(),
  username: t.String(),
  is_admin: t.Boolean(),
  is_operator: t.Boolean(),
  workspace_id: t.Optional(t.String()),
  label: t.Optional(t.String()),
  scopes: t.Optional(t.Array(t.String())),
  last_used_at: t.Date(),
})

export const GuestUsageSchema = t.Object(
  {
    available: t.Boolean(),
    guest_count: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    window_days: t.Integer({ maximum: 9007199254740991 }),
    free_allowance: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    metered: t.Boolean(),
    billable_guests: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    guest_seats: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  },
  {
    description:
      'Guests are free up to `free_allowance` distinct emails over the trailing `window_days`. Past that an Enterprise plan meters them (`metered`, four guests to one seat: `billable_guests`, `guest_seats`); every other plan and build admits no new email until the count drops. `available` is whether this deployment can have guests at all: false on the shared cloud, where guest access requires a self-hosted or dedicated deployment, and every other field is then moot.',
  },
)

export const GuestActivitySchema = t.Object({
  email: t.String(),
  workspaces: t.Array(t.String()),
  first_seen: t.Date(),
  last_seen: t.Date(),
})

export const GuestListSchema = t.Object({
  usage: GuestUsageSchema,
  guests: t.Array(GuestActivitySchema),
})

export const NewTokenSchema = t.Object({
  label: t.Optional(t.String()),
  expiration: t.Optional(t.Date()),
  scopes: t.Optional(t.Array(t.String())),
  workspace_id: t.Optional(
    t.String({
      description:
        'Bind the token to this workspace: it is then refused on every other workspace and\non instance-level endpoints. Omit for a token that reaches every workspace.\n',
    }),
  ),
  read_only: t.Optional(
    t.Boolean({
      description:
        'If true, the token is restricted to read-only HTTP methods\n(GET/HEAD/OPTIONS). Mutating endpoints and job-run actions are\nrejected with 403, regardless of the scopes attached.\n',
    }),
  ),
  super_admin: t.Optional(
    t.Boolean({
      description:
        "Carry the owner's superadmin rights: admin in every workspace, including ones\nthey are not a member of, and the superadmin endpoints. Defaults to false, and\nis ignored when the owner or the calling token does not hold them.\n",
    }),
  ),
  admin: t.Optional(
    t.Boolean({
      description:
        "Carry the owner's workspace admin rights in the workspaces the token reaches.\nDefaults to false: the token then acts as a regular member. Ignored when the\ncalling token does not hold them.\n",
    }),
  ),
  allowed_ips: t.Optional(
    t.Array(t.String(), {
      description:
        'IPs or CIDRs (IPv4 or IPv6) the token may be used from; omit to allow any.\nA request from elsewhere is refused as unauthenticated. A token that is itself\nrestricted can only create tokens within its own networks, and creates one\nrestricted to them when this is omitted.\n',
    }),
  ),
})

export const NewTokenImpersonateSchema = t.Object({
  label: t.Optional(t.String()),
  expiration: t.Optional(t.Date()),
  impersonate_email: t.String(),
  workspace_id: t.Optional(
    t.String({
      description:
        'Bind the token to this workspace; omit for a token that reaches every workspace.',
    }),
  ),
  super_admin: t.Optional(
    t.Boolean({
      description: "Carry the impersonated account's superadmin rights. Defaults to false.",
    }),
  ),
  admin: t.Optional(
    t.Boolean({
      description: "Carry the impersonated account's workspace admin rights. Defaults to false.",
    }),
  ),
  allowed_ips: t.Optional(
    t.Array(t.String(), {
      description: 'IPs or CIDRs the token may be used from; omit to allow any.',
    }),
  ),
})

export const ListableVariableSchema = t.Object({
  workspace_id: t.String(),
  path: t.String(),
  value: t.Optional(t.String()),
  is_secret: t.Boolean(),
  description: t.Optional(t.String()),
  account: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  is_oauth: t.Optional(t.Boolean()),
  extra_perms: t.Record(t.String(), t.Boolean()),
  is_expired: t.Optional(t.Boolean()),
  refresh_error: t.Optional(t.String()),
  is_linked: t.Optional(t.Boolean()),
  is_refreshed: t.Optional(t.Boolean()),
  expires_at: t.Optional(t.Date()),
  value_valid_until: t.Optional(t.Union([t.Date(), t.Null()])),
  labels: t.Optional(t.Array(t.String())),
  inherited_labels: t.Optional(
    t.Array(t.String(), {
      description:
        'Labels inherited from the parent folder, computed at read time. Read-only — edit them on the folder.\n',
    }),
  ),
  ws_specific: t.Optional(t.Boolean()),
  edited_at: t.Optional(t.Date()),
  edited_by: t.Optional(t.String()),
  draft_only: t.Optional(
    t.Boolean({
      description:
        'True when this row is a per-user draft with no deployed\nvariable at the same path. Frontend renders a "Draft" badge.\n',
    }),
  ),
  is_draft: t.Optional(
    t.Boolean({
      description:
        'True when the authed user has a per-user draft at this path\n(over a deployed row or a synthesized draft-only row).\nFrontend appends a `*` to the displayed name.\n',
    }),
  ),
})

export const ContextualVariableSchema = t.Object({
  name: t.String(),
  value: t.String(),
  description: t.String(),
  is_custom: t.Boolean(),
})

export const CreateVariableSchema = t.Object({
  path: t.String({ description: 'The path to the variable' }),
  value: t.String({
    description:
      "The value of the variable. For a secret, `$external:vault://<path>#<key>` stores a reference to an existing secret in the instance's external HashiCorp Vault (path as `vault kv get` takes it) instead of a value; without `#<key>` it reads the whole secret as a JSON object of its fields. It is resolved on each read, only under the path prefixes a superadmin allowed for the workspace, and is returned as-is when the secret is not decrypted.\n",
  }),
  is_secret: t.Boolean({ description: 'Whether the variable is a secret' }),
  description: t.String({ description: 'The description of the variable' }),
  account: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Ignored. A variable is linked to an OAuth account only when `createAccount` creates both.',
      deprecated: true,
    }),
  ),
  is_oauth: t.Optional(t.Boolean({ description: 'Whether the variable is an OAuth variable' })),
  expires_at: t.Optional(
    t.Date({
      description:
        "When to garbage-collect the variable. Used for ephemeral secrets; the variable is deleted once this is reached. Not the value's expiry — see value_valid_until.\n",
    }),
  ),
  value_valid_until: t.Optional(
    t.Date({
      description:
        "When the value stored in this variable stops working. Triggers the workspace's variable expiration handler ahead of it, by the handler's `notify_before_secs` (1 day by default); never causes the variable to be deleted.\n",
    }),
  ),
  labels: t.Optional(t.Array(t.String())),
  ws_specific: t.Optional(t.Boolean()),
})

export const EditVariableSchema = t.Object({
  path: t.Optional(t.String({ description: 'The path to the variable' })),
  value: t.Optional(
    t.String({
      description:
        'The new value of the variable. Accepts an `$external:vault://<path>[#<key>]` reference for a secret, as in CreateVariable.',
    }),
  ),
  is_secret: t.Optional(t.Boolean({ description: 'Whether the variable is a secret' })),
  description: t.Optional(t.String({ description: 'The new description of the variable' })),
  value_valid_until: t.Optional(
    t.Union([
      t.Date({
        description:
          "When the value stored in this variable stops working. Omit to leave it unchanged; send null to clear it. Changing it re-arms the workspace's variable expiration handler.\n",
      }),
      t.Null(),
    ]),
  ),
  unlink_account: t.Optional(
    t.Boolean({
      description:
        'Detach the OAuth account the variable refreshes through, deleting it when no other variable uses it.',
    }),
  ),
  labels: t.Optional(t.Array(t.String())),
  ws_specific: t.Optional(t.Boolean()),
})

export const ClientIpTrustViewSchema = t.Object({
  networks: t.Array(t.String()),
  hosts: t.Array(t.Object({ name: t.String(), addresses: t.Array(t.String()) })),
  cloudflare: t.Boolean(),
})

export const ClientIpDiagnosticsSchema = t.Object({
  peer: t.Optional(t.Union([t.String(), t.Null()])),
  forwarding_header: t.Optional(t.Union([t.String(), t.Null()])),
  client_ip: t.Optional(
    t.Union([
      t.String({ description: 'as audit entries and the login rate limit record it' }),
      t.Null(),
    ]),
  ),
  enforced_client_ip: t.Optional(
    t.Union([t.String({ description: 'as token IP allowlists see it' }), t.Null()]),
  ),
  trusted_proxies_set: t.Boolean(),
  private_ranges_trusted: t.Boolean({
    description:
      'a whole private range is trusted, so any host on the private network can name its own client address',
  }),
  client_ip_header: t.Optional(t.Union([t.String(), t.Null()])),
  enforced: ClientIpTrustViewSchema,
  attributed: t.Optional(t.Union([ClientIpTrustViewSchema, t.Null()])),
  configuration: t.Object(
    {
      trusted_proxies: t.Object({
        value: t.Optional(t.Union([t.String(), t.Null()])),
        from_env: t.Boolean(),
      }),
      trust_cloudflare: t.Object({ value: t.Boolean(), from_env: t.Boolean() }),
      client_ip_header: t.Object({
        value: t.Optional(t.Union([t.String(), t.Null()])),
        from_env: t.Boolean(),
      }),
    },
    {
      description:
        'what the trust is built from; a value whose environment variable is set cannot be changed from the settings',
    },
  ),
  forwarders: t.Array(
    t.Object({
      peer: t.String(),
      attributed_only: t.Boolean({
        description:
          'a Cloudflare edge, believed by audit entries and the login rate limit, never by token IP allowlists',
      }),
      last_seen: t.Date(),
      requests: t.Integer({ maximum: 9007199254740991 }),
    }),
  ),
})

export const AuditLogSchema = t.Object({
  workspace_id: t.String(),
  id: t.Integer({ maximum: 9007199254740991 }),
  timestamp: t.Date(),
  username: t.String(),
  operation: t.UnionEnum(
    [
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
    ],
    { default: undefined },
  ),
  action_kind: t.UnionEnum(['Created', 'Updated', 'Delete', 'Execute'], { default: undefined }),
  resource: t.Optional(t.String()),
  parameters: t.Optional(t.Object({})),
  span: t.Optional(t.String()),
  client_ip: t.Optional(
    t.String({
      description:
        'Address of the client that made the request. Forwarding headers are believed only from the proxies listed in the TRUSTED_PROXIES environment variable, or, when it is unset, from loopback and the private ranges, where a reverse proxy usually sits. Any host that reaches the server directly from a private address can then name any address here; peer_ip and forwarded_for tell such an entry apart. Absent on entries no request stands behind.',
    }),
  ),
  user_agent: t.Optional(t.String({ description: 'User-Agent header of the request.' })),
  peer_ip: t.Optional(
    t.String({
      description:
        'Address the connection itself came from, when it is not client_ip (the proxy that forwarded the request).',
    }),
  ),
  forwarded_for: t.Optional(
    t.String({
      description:
        'The forwarding header as the request carried it (CLIENT_IP_HEADER when set, else X-Forwarded-For), whether or not its sender was trusted.',
    }),
  ),
})

export const TrashItemSchema = t.Object({
  id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  workspace_id: t.String(),
  item_kind: t.String({
    description:
      'script, flow, app, schedule, variable, resource, or a trigger kind such as http_trigger',
  }),
  item_path: t.String(),
  deleted_by: t.String(),
  deleted_at: t.Date(),
  expires_at: t.Date({ description: 'when the item is permanently deleted unless restored first' }),
})

export const TrashItemWithDataSchema = t.Intersect([
  TrashItemSchema,
  t.Object({
    item_data: t.Object(
      {},
      {
        description:
          "the deleted rows as they were stored; the shape depends on the kind, and a secret variable's value stays encrypted\n",
      },
    ),
  }),
])

export const MainArgSignatureSchema = t.Object({
  type: t.UnionEnum(['Valid', 'Invalid'], { default: undefined }),
  error: t.String(),
  star_args: t.Boolean(),
  star_kwargs: t.Optional(t.Boolean()),
  args: t.Array(
    t.Object({
      name: t.String(),
      typ: t.Union([
        t.UnionEnum(
          ['float', 'int', 'bool', 'email', 'unknown', 'bytes', 'dict', 'datetime', 'sql'],
          { default: undefined },
        ),
        t.Object({ resource: t.Union([t.String(), t.Null()]) }),
        t.Object({ str: t.Union([t.Array(t.String()), t.Null()]) }),
        t.Object({
          object: t.Object({
            name: t.Optional(t.String()),
            props: t.Optional(
              t.Array(
                t.Object({
                  key: t.String(),
                  typ: t.Union([
                    t.UnionEnum(
                      [
                        'float',
                        'int',
                        'bool',
                        'email',
                        'unknown',
                        'bytes',
                        'dict',
                        'datetime',
                        'sql',
                      ],
                      { default: undefined },
                    ),
                    t.Object({ str: t.Unknown() }),
                  ]),
                }),
              ),
            ),
          }),
        }),
        t.Object({
          list: t.Union([
            t.Union([
              t.UnionEnum(
                ['float', 'int', 'bool', 'email', 'unknown', 'bytes', 'dict', 'datetime', 'sql'],
                { default: undefined },
              ),
              t.Object({ str: t.Unknown() }),
            ]),
            t.Null(),
          ]),
        }),
      ]),
      has_default: t.Optional(t.Boolean()),
      default: t.Optional(t.Unknown()),
    }),
  ),
  auto_kind: t.Union([t.String(), t.Null()]),
  has_preprocessor: t.Union([t.Boolean(), t.Null()]),
})

export const RecentRunStatusSchema = t.UnionEnum(
  ['success', 'failure', 'resolved', 'canceled', 'running', 'suspended'],
  {
    description:
      'a failure someone or something marked as handled is `resolved`, not `failure`; a run waiting for an approval is `suspended`, not `running`\n',
    default: undefined,
  },
)

export const RecentRunHiddenItemSchema = t.Object({
  kind: t.UnionEnum(['script', 'flow', 'agent'], { default: undefined }),
  path: t.String(),
  summary: t.Optional(t.String()),
})

export const RecentRunItemRefsSchema = t.Object({
  items: t.Array(
    t.Object({
      kind: t.UnionEnum(['script', 'flow', 'agent'], { default: undefined }),
      path: t.String(),
    }),
  ),
})

export const PreviewSchema = t.Object({
  content: t.Optional(t.String({ description: 'The code to run' })),
  path: t.Optional(t.String({ description: 'The path to the script' })),
  script_hash: t.Optional(t.String({ description: 'The hash of the script' })),
  args: ScriptArgsSchema,
  language: t.Optional(ScriptLangSchema),
  tag: t.Optional(t.String()),
  kind: t.Optional(t.UnionEnum(['code', 'identity', 'http'], { default: undefined })),
  dedicated_worker: t.Optional(t.Boolean()),
  lock: t.Optional(t.String()),
  flow_path: t.Optional(t.String()),
  modules: t.Optional(
    t.Union([
      t.Record(t.String(), ScriptModuleSchema, {
        description: 'Additional script modules keyed by relative file path',
      }),
      t.Null(),
    ]),
  ),
  temp_script_refs: t.Optional(
    t.Union([
      t.Record(t.String(), t.String(), {
        description:
          'Map of relative-import script path -> temp storage hash so the preview job resolves those imports from not-yet-deployed local content instead of the deployed script',
      }),
      t.Null(),
    ]),
  ),
  on_behalf_of: t.Optional(
    t.Union([
      t.String({
        description:
          'Run the preview as this identity (an email, `u/<username>` or `g/<group>`) instead of the caller. Naming anyone other than yourself requires being an admin or a member of wm_deployers.',
      }),
      t.Null(),
    ]),
  ),
  viewer_data_access: t.Optional(
    t.Union([
      t.Boolean({
        description:
          "Data table and object storage access as the caller rather than as the job's identity, as a full-code app's inline runnable flagged viewer_data_access does for its viewer.",
      }),
      t.Null(),
    ]),
  ),
})

export const PreviewInlineSchema = t.Object({
  content: t.String({ description: 'The code to run' }),
  args: ScriptArgsSchema,
  language: ScriptLangSchema,
})

export const InlineScriptArgsSchema = t.Object({ args: t.Optional(ScriptArgsSchema) })

export const WorkflowTaskSchema = t.Object({ args: ScriptArgsSchema })

export const WorkflowStatusRecordSchema = t.Record(t.String(), WorkflowStatusSchema)

export const CreateResourceSchema = t.Object({
  path: t.String({ description: 'The path to the resource' }),
  value: t.Unknown(),
  description: t.Optional(t.String({ description: 'The description of the resource' })),
  resource_type: t.String({ description: 'The resource_type associated with the resource' }),
  labels: t.Optional(t.Array(t.String())),
  ws_specific: t.Optional(t.Boolean()),
  preserve_on_behalf_of: t.Optional(
    t.Boolean({
      description:
        "ai_agent only. Keep the identity `value.on_behalf_of` names (`u/<username>`, `g/<group>`) rather than the caller's own. Honoured for admins and members of wm_deployers; otherwise every write of an agent sets it to the caller.",
    }),
  ),
})

export const EditResourceSchema = t.Object({
  path: t.Optional(t.String({ description: 'The path to the resource' })),
  description: t.Optional(t.String({ description: 'The new description of the resource' })),
  value: t.Optional(t.Unknown()),
  resource_type: t.Optional(
    t.String({ description: 'The new resource_type to be associated with the resource' }),
  ),
  labels: t.Optional(t.Array(t.String())),
  ws_specific: t.Optional(t.Boolean()),
  preserve_on_behalf_of: t.Optional(
    t.Boolean({
      description:
        "ai_agent only. Keep the identity `value.on_behalf_of` names (`u/<username>`, `g/<group>`) rather than the caller's own. Honoured for admins and members of wm_deployers; otherwise every write of an agent sets it to the caller.",
    }),
  ),
})

export const ResourceSchema = t.Object({
  workspace_id: t.Optional(t.String()),
  path: t.String(),
  description: t.Optional(t.String()),
  resource_type: t.String(),
  value: t.Optional(t.Unknown()),
  is_oauth: t.Boolean(),
  extra_perms: t.Optional(t.Record(t.String(), t.Boolean())),
  created_by: t.Optional(t.String()),
  edited_at: t.Optional(t.Date()),
  labels: t.Optional(t.Array(t.String())),
  inherited_labels: t.Optional(
    t.Array(t.String(), {
      description:
        'Labels inherited from the parent folder, computed at read time. Read-only — edit them on the folder.\n',
    }),
  ),
  ws_specific: t.Optional(t.Boolean()),
})

export const ResourceVersionSchema = t.Object({
  id: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description:
      'How this version is addressed. Unique across every resource, so it says nothing about how many times this one has been saved.',
  }),
  version: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description:
      'Which version of this resource it is, counted from its first. What a version is called.',
  }),
  created_at: t.Date(),
  created_by: t.Optional(t.String()),
})

export const ListableResourceSchema = t.Object({
  workspace_id: t.Optional(t.String()),
  path: t.String(),
  description: t.Optional(t.String()),
  resource_type: t.String(),
  value: t.Optional(t.Unknown()),
  is_oauth: t.Boolean(),
  extra_perms: t.Optional(t.Record(t.String(), t.Boolean())),
  is_expired: t.Optional(t.Boolean()),
  refresh_error: t.Optional(t.String()),
  is_linked: t.Boolean(),
  is_refreshed: t.Boolean(),
  account: t.Optional(t.Number()),
  scopes: t.Optional(
    t.Array(t.String(), { description: 'OAuth scopes the linked account was connected with' }),
  ),
  client: t.Optional(
    t.String({ description: 'OAuth client the linked account refreshes through' }),
  ),
  is_workspace_integration: t.Optional(
    t.Boolean({
      description: "The linked account was connected through the workspace's own OAuth app",
    }),
  ),
  created_by: t.Optional(t.String()),
  edited_at: t.Optional(t.Date()),
  labels: t.Optional(t.Array(t.String())),
  inherited_labels: t.Optional(
    t.Array(t.String(), {
      description:
        'Labels inherited from the parent folder, computed at read time. Read-only — edit them on the folder.\n',
    }),
  ),
  ws_specific: t.Optional(t.Boolean()),
  draft_only: t.Optional(
    t.Boolean({
      description:
        'True when this row is a per-user draft with no deployed\nresource at the same path. Frontend renders a "Draft" badge.\n',
    }),
  ),
  is_draft: t.Optional(
    t.Boolean({
      description:
        'True when the authed user has a per-user draft at this path\n(over a deployed row or a synthesized draft-only row).\nFrontend appends a `*` to the displayed name.\n',
    }),
  ),
  agent_memory: t.Optional(t.Unknown()),
  draft_path: t.Optional(
    t.String({
      description:
        'On a draft-only row, the path its editor has staged when it\ndiffers from the storage path (e.g. a never-deployed item parked at\n`u/{user}/draft_{uuid}`).\n',
    }),
  ),
  grant_type: t.Optional(
    t.String({
      description:
        'The grant of the linked OAuth account: `client_credentials`\nconnects as the app, `authorization_code` as the user who\nconnected it.\n',
    }),
  ),
})

export const ResourceTypeSchema = t.Object({
  workspace_id: t.Optional(t.String()),
  name: t.String(),
  schema: t.Optional(t.Unknown()),
  description: t.Optional(t.String()),
  created_by: t.Optional(t.String()),
  edited_at: t.Optional(t.Date()),
  format_extension: t.Optional(t.String()),
  is_fileset: t.Optional(t.Boolean()),
  display_name: t.Optional(
    t.String({
      description:
        'The name the product goes by, e.g. "Google Sheets" for gsheets. Absent where nobody named the type.',
    }),
  ),
})

export const EditResourceTypeSchema = t.Object({
  schema: t.Optional(t.Unknown()),
  description: t.Optional(t.String()),
  is_fileset: t.Optional(t.Boolean()),
  format_extension: t.Optional(
    t.Union([
      t.String({
        description:
          'File extension for a type whose value is one file rather than a set of fields. Omit to leave it unchanged; send null to clear it.',
      }),
      t.Null(),
    ]),
  ),
  display_name: t.Optional(
    t.Union([
      t.String({
        description:
          'The name the product goes by. Omit to leave it unchanged; send null to clear it.',
      }),
      t.Null(),
    ]),
  ),
})

export const TriggerHistoryEntrySchema = t.Object({
  id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  trigger_kind: t.String({ description: "'schedule' or a trigger type (http, kafka, ...)" }),
  path: t.String(),
  operation: t.UnionEnum(['create', 'update', 'delete', 'enable', 'disable', 'suspend'], {
    default: undefined,
  }),
  source: t.UnionEnum(['ui', 'cli', 'api', 'worker'], {
    description:
      'The kind of client the change came from. `worker` means the server disabled the trigger on its own after a failure.',
    default: undefined,
  }),
  username: t.Optional(
    t.Union([t.String({ description: 'Unset when the server acted on its own.' }), t.Null()]),
  ),
  created_at: t.Date(),
  changes: t.Optional(
    t.Union([
      t.Object(
        {},
        {
          description:
            '{field: {old, new}} for the fields that actually changed. Unset for a delete.',
        },
      ),
      t.Null(),
    ]),
  ),
})

export const ScheduleSchema = t.Object({
  path: t.String({
    description:
      'The unique Windmill path for this schedule. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`.',
  }),
  edited_by: t.String({ description: 'Username of the last person who edited this schedule' }),
  edited_at: t.Date({ description: 'Timestamp of the last edit' }),
  schedule: t.String({
    description:
      "Cron expression with 6 fields (seconds, minutes, hours, day of month, month, day of week). Example '0 0 12 * * *' for daily at noon",
  }),
  timezone: t.String({
    description: "IANA timezone for the schedule (e.g., 'UTC', 'Europe/Paris', 'America/New_York')",
  }),
  enabled: t.Boolean({
    description: 'Whether the schedule is currently active and will trigger jobs',
  }),
  script_path: t.String({ description: 'Path to the script or flow to execute when triggered' }),
  is_flow: t.Boolean({
    description: 'True if script_path points to a flow, false if it points to a script',
  }),
  args: t.Optional(ScriptArgsSchema),
  extra_perms: t.Record(t.String(), t.Boolean(), {
    description: 'Additional permissions for this schedule',
  }),
  email: t.String({
    description: 'Email of the user who owns this schedule, used for permissioned_as',
  }),
  permissioned_as: t.String({
    description: "The user or group this schedule runs as (e.g., 'u/admin' or 'g/mygroup')",
  }),
  error: t.Optional(
    t.Union([
      t.String({ description: 'Last error message if the schedule failed to trigger' }),
      t.Null(),
    ]),
  ),
  on_failure: t.Optional(
    t.Union([
      t.String({ description: 'Path to a script or flow to run when the scheduled job fails' }),
      t.Null(),
    ]),
  ),
  on_failure_times: t.Optional(
    t.Union([
      t.Number({
        description:
          'Number of consecutive failures before the on_failure handler is triggered (default 1)',
      }),
      t.Null(),
    ]),
  ),
  on_failure_exact: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'If true, trigger on_failure handler only on exactly N failures, not on every failure after N',
      }),
      t.Null(),
    ]),
  ),
  on_failure_extra_args: t.Optional(ScriptArgsSchema),
  on_recovery: t.Optional(
    t.Union([
      t.String({
        description: 'Path to a script or flow to run when the schedule recovers after failures',
      }),
      t.Null(),
    ]),
  ),
  on_recovery_times: t.Optional(
    t.Union([
      t.Number({
        description:
          'Number of consecutive successes before the on_recovery handler is triggered (default 1)',
      }),
      t.Null(),
    ]),
  ),
  on_recovery_extra_args: t.Optional(ScriptArgsSchema),
  on_success: t.Optional(
    t.Union([
      t.String({ description: 'Path to a script or flow to run after each successful execution' }),
      t.Null(),
    ]),
  ),
  on_success_extra_args: t.Optional(ScriptArgsSchema),
  ws_error_handler_muted: t.Optional(
    t.Boolean({
      description:
        "If true, the workspace-level error handler will not be triggered for this schedule's failures",
    }),
  ),
  retry: t.Optional(RetrySchema),
  summary: t.Optional(
    t.Union([
      t.String({ description: 'Short summary describing the purpose of this schedule' }),
      t.Null(),
    ]),
  ),
  description: t.Optional(
    t.Union([
      t.String({ description: 'Detailed description of what this schedule does' }),
      t.Null(),
    ]),
  ),
  no_flow_overlap: t.Optional(
    t.Boolean({
      description:
        "If true, skip this schedule's execution if the previous run is still in progress (prevents concurrent runs)",
    }),
  ),
  tag: t.Optional(
    t.Union([
      t.String({ description: 'Worker tag to route jobs to specific worker groups' }),
      t.Null(),
    ]),
  ),
  paused_until: t.Optional(
    t.Union([
      t.Date({
        description:
          'ISO 8601 datetime until which the schedule is paused. Schedule resumes automatically after this time',
      }),
      t.Null(),
    ]),
  ),
  cron_version: t.Optional(
    t.Union([
      t.String({
        description: "Cron parser version. Use 'v2' for extended syntax with additional features",
      }),
      t.Null(),
    ]),
  ),
  dynamic_skip: t.Optional(
    t.Union([
      t.String({
        description:
          'Path to a script that validates scheduled datetimes. Receives scheduled_for datetime and returns boolean to skip (true) or run (false)',
      }),
      t.Null(),
    ]),
  ),
  labels: t.Optional(t.Array(t.String(), { default: [] })),
  draft_only: t.Optional(
    t.Boolean({
      description:
        'True when this row is a per-user draft with no deployed\nschedule at the same path. Frontend renders a "Draft" badge.\n',
    }),
  ),
  is_draft: t.Optional(
    t.Boolean({
      description:
        'True when the authed user has a per-user draft at this path\n(over a deployed row or a synthesized draft-only row).\nFrontend appends a `*` to the displayed name.\n',
    }),
  ),
  inherited_labels: t.Optional(
    t.Array(t.String(), {
      description:
        'Labels inherited from the parent folder, computed at read time. Read-only — edit them on the folder.\n',
    }),
  ),
})

export const ScheduleWJobsSchema = t.Intersect([
  ScheduleSchema,
  t.Object({
    jobs: t.Optional(
      t.Array(t.Object({ id: t.String(), success: t.Boolean(), duration_ms: t.Number() })),
    ),
    late_run_streak: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'runs in a row, up to the latest, that started or finished after the next occurrence was due, so that occurrence was missed',
      }),
    ),
    missed_occurrences: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'occurrences missed by the latest streak of late runs, kept after it ends; a lower bound once a single late run misses 1000',
      }),
    ),
    last_missed_at: t.Optional(
      t.Date({
        description:
          'latest missed occurrence, kept after the schedule runs on time again; past 1000 misses in one late run, when the miss was detected, at most one period later',
      }),
    ),
  }),
])

export const ErrorHandlerSchema = t.UnionEnum(
  ['custom', 'slack', 'teams', 'email', 'instance_alerts'],
  { default: undefined },
)

export const NewScheduleSchema = t.Object({
  path: t.String({
    description:
      'The unique Windmill path for this schedule. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`.',
  }),
  schedule: t.String({
    description:
      "Cron expression with 6 fields (seconds, minutes, hours, day of month, month, day of week). Example '0 0 12 * * *' for daily at noon",
  }),
  timezone: t.String({
    description: "IANA timezone for the schedule (e.g., 'UTC', 'Europe/Paris', 'America/New_York')",
  }),
  script_path: t.String({ description: 'Path to the script or flow to execute when triggered' }),
  is_flow: t.Boolean({
    description: 'True if script_path points to a flow, false if it points to a script',
  }),
  args: ScriptArgsSchema,
  enabled: t.Optional(
    t.Boolean({ description: 'Whether the schedule is currently active and will trigger jobs' }),
  ),
  on_failure: t.Optional(
    t.Union([
      t.String({ description: 'Path to a script or flow to run when the scheduled job fails' }),
      t.Null(),
    ]),
  ),
  on_failure_times: t.Optional(
    t.Union([
      t.Number({
        description:
          'Number of consecutive failures before the on_failure handler is triggered (default 1)',
      }),
      t.Null(),
    ]),
  ),
  on_failure_exact: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'If true, trigger on_failure handler only on exactly N failures, not on every failure after N',
      }),
      t.Null(),
    ]),
  ),
  on_failure_extra_args: t.Optional(ScriptArgsSchema),
  on_recovery: t.Optional(
    t.Union([
      t.String({
        description: 'Path to a script or flow to run when the schedule recovers after failures',
      }),
      t.Null(),
    ]),
  ),
  on_recovery_times: t.Optional(
    t.Union([
      t.Number({
        description:
          'Number of consecutive successes before the on_recovery handler is triggered (default 1)',
      }),
      t.Null(),
    ]),
  ),
  on_recovery_extra_args: t.Optional(ScriptArgsSchema),
  on_success: t.Optional(
    t.Union([
      t.String({ description: 'Path to a script or flow to run after each successful execution' }),
      t.Null(),
    ]),
  ),
  on_success_extra_args: t.Optional(ScriptArgsSchema),
  ws_error_handler_muted: t.Optional(
    t.Boolean({
      description:
        "If true, the workspace-level error handler will not be triggered for this schedule's failures",
    }),
  ),
  retry: t.Optional(RetrySchema),
  no_flow_overlap: t.Optional(
    t.Boolean({
      description:
        "If true, skip this schedule's execution if the previous run is still in progress (prevents concurrent runs)",
    }),
  ),
  summary: t.Optional(
    t.Union([
      t.String({ description: 'Short summary describing the purpose of this schedule' }),
      t.Null(),
    ]),
  ),
  description: t.Optional(
    t.Union([
      t.String({ description: 'Detailed description of what this schedule does' }),
      t.Null(),
    ]),
  ),
  tag: t.Optional(
    t.Union([
      t.String({ description: 'Worker tag to route jobs to specific worker groups' }),
      t.Null(),
    ]),
  ),
  paused_until: t.Optional(
    t.Union([
      t.Date({
        description:
          'ISO 8601 datetime until which the schedule is paused. Schedule resumes automatically after this time',
      }),
      t.Null(),
    ]),
  ),
  cron_version: t.Optional(
    t.Union([
      t.String({
        description: "Cron parser version. Use 'v2' for extended syntax with additional features",
      }),
      t.Null(),
    ]),
  ),
  dynamic_skip: t.Optional(
    t.Union([
      t.String({
        description:
          'Path to a script that validates scheduled datetimes. Receives scheduled_for datetime and returns boolean to skip (true) or run (false)',
      }),
      t.Null(),
    ]),
  ),
  permissioned_as: t.Optional(
    t.String({
      description:
        'The user or group this schedule runs as. Used during deployment to preserve the original schedule owner.',
    }),
  ),
  preserve_permissioned_as: t.Optional(
    t.Boolean({
      description:
        "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
    }),
  ),
  labels: t.Optional(t.Array(t.String())),
})

export const EditScheduleSchema = t.Object({
  schedule: t.String({
    description:
      "Cron expression with 6 fields (seconds, minutes, hours, day of month, month, day of week). Example '0 0 12 * * *' for daily at noon",
  }),
  timezone: t.String({
    description: "IANA timezone for the schedule (e.g., 'UTC', 'Europe/Paris', 'America/New_York')",
  }),
  args: ScriptArgsSchema,
  on_failure: t.Optional(
    t.Union([
      t.String({ description: 'Path to a script or flow to run when the scheduled job fails' }),
      t.Null(),
    ]),
  ),
  on_failure_times: t.Optional(
    t.Union([
      t.Number({
        description:
          'Number of consecutive failures before the on_failure handler is triggered (default 1)',
      }),
      t.Null(),
    ]),
  ),
  on_failure_exact: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'If true, trigger on_failure handler only on exactly N failures, not on every failure after N',
      }),
      t.Null(),
    ]),
  ),
  on_failure_extra_args: t.Optional(ScriptArgsSchema),
  on_recovery: t.Optional(
    t.Union([
      t.String({
        description: 'Path to a script or flow to run when the schedule recovers after failures',
      }),
      t.Null(),
    ]),
  ),
  on_recovery_times: t.Optional(
    t.Union([
      t.Number({
        description:
          'Number of consecutive successes before the on_recovery handler is triggered (default 1)',
      }),
      t.Null(),
    ]),
  ),
  on_recovery_extra_args: t.Optional(ScriptArgsSchema),
  on_success: t.Optional(
    t.Union([
      t.String({ description: 'Path to a script or flow to run after each successful execution' }),
      t.Null(),
    ]),
  ),
  on_success_extra_args: t.Optional(ScriptArgsSchema),
  ws_error_handler_muted: t.Optional(
    t.Boolean({
      description:
        "If true, the workspace-level error handler will not be triggered for this schedule's failures",
    }),
  ),
  retry: t.Optional(RetrySchema),
  no_flow_overlap: t.Optional(
    t.Boolean({
      description:
        "If true, skip this schedule's execution if the previous run is still in progress (prevents concurrent runs)",
    }),
  ),
  summary: t.Optional(
    t.Union([
      t.String({ description: 'Short summary describing the purpose of this schedule' }),
      t.Null(),
    ]),
  ),
  description: t.Optional(
    t.Union([
      t.String({ description: 'Detailed description of what this schedule does' }),
      t.Null(),
    ]),
  ),
  tag: t.Optional(
    t.Union([
      t.String({ description: 'Worker tag to route jobs to specific worker groups' }),
      t.Null(),
    ]),
  ),
  paused_until: t.Optional(
    t.Union([
      t.Date({
        description:
          'ISO 8601 datetime until which the schedule is paused. Schedule resumes automatically after this time',
      }),
      t.Null(),
    ]),
  ),
  cron_version: t.Optional(
    t.Union([
      t.String({
        description: "Cron parser version. Use 'v2' for extended syntax with additional features",
      }),
      t.Null(),
    ]),
  ),
  dynamic_skip: t.Optional(
    t.Union([
      t.String({
        description:
          'Path to a script that validates scheduled datetimes. Receives scheduled_for datetime and returns boolean to skip (true) or run (false)',
      }),
      t.Null(),
    ]),
  ),
  permissioned_as: t.Optional(
    t.Union([
      t.String({
        description:
          "The user or group this schedule runs as (e.g., 'u/admin' or 'g/mygroup'). Only admins and wm_deployers can set this via preserve_permissioned_as.",
      }),
      t.Null(),
    ]),
  ),
  preserve_permissioned_as: t.Optional(
    t.Union([
      t.Boolean({
        description:
          "If true and user is admin/wm_deployers, preserve the provided permissioned_as instead of using the deploying user's identity",
      }),
      t.Null(),
    ]),
  ),
  labels: t.Optional(t.Array(t.String())),
})

export const TriggerModeSchema = t.UnionEnum(['enabled', 'disabled', 'suspended'], {
  description: 'job trigger mode',
  default: undefined,
})

export const TriggerExtraPropertySchema = t.Object({
  path: t.String({
    description:
      'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
  }),
  script_path: t.String({ description: 'Path to the script or flow to execute when triggered' }),
  permissioned_as: t.String({
    description: 'The user or group this trigger runs as (permissioned_as)',
  }),
  extra_perms: t.Record(t.String(), t.Boolean(), {
    description: 'Additional permissions for this trigger',
  }),
  workspace_id: t.String({ description: 'The workspace this trigger belongs to' }),
  edited_by: t.String({ description: 'Username of the last person who edited this trigger' }),
  edited_at: t.Date({ description: 'Timestamp of the last edit' }),
  is_flow: t.Boolean({
    description: 'True if script_path points to a flow, false if it points to a script',
  }),
  mode: TriggerModeSchema,
  labels: t.Optional(t.Array(t.String(), { default: [] })),
  draft_only: t.Optional(
    t.Boolean({
      description:
        'True when this row is a per-user draft with no deployed\ntrigger at the same path. Set by list endpoints when\n`include_draft_only=true` synthesizes the row from the\ndraft. Frontend renders a "Draft" badge.\n',
    }),
  ),
  is_draft: t.Optional(
    t.Boolean({
      description:
        'True when the authed user has a per-user draft at this path\n(over a deployed row or a synthesized draft-only row).\nFrontend appends a `*` to the displayed name.\n',
    }),
  ),
})

export const AuthenticationMethodSchema = t.UnionEnum(
  ['none', 'windmill', 'api_key', 'basic_http', 'custom_script', 'signature'],
  { default: undefined },
)

export const RunnableKindSchema = t.UnionEnum(['script', 'flow'], { default: undefined })

export const OpenapiSpecFormatSchema = t.UnionEnum(['yaml', 'json'], { default: undefined })

export const OpenapiHttpRouteFiltersSchema = t.Object({
  folder_regex: t.String(),
  path_regex: t.String(),
  route_path_regex: t.String(),
})

export const WebhookFiltersSchema = t.Object({
  user_or_folder_regex: t.UnionEnum(['*', 'u', 'f'], { default: undefined }),
  user_or_folder_regex_value: t.String(),
  path: t.String(),
  runnable_kind: RunnableKindSchema,
})

export const OpenapiV3InfoSchema = t.Object({
  title: t.String(),
  version: t.String(),
  description: t.Optional(t.String()),
  terms_of_service: t.Optional(t.String()),
  contact: t.Optional(
    t.Object({
      name: t.Optional(t.String()),
      url: t.Optional(t.String()),
      email: t.Optional(t.String()),
    }),
  ),
  license: t.Optional(
    t.Object({ name: t.String(), identifier: t.Optional(t.String()), url: t.Optional(t.String()) }),
  ),
})

export const GenerateOpenapiSpecSchema = t.Object({
  info: t.Optional(OpenapiV3InfoSchema),
  url: t.Optional(t.String()),
  openapi_spec_format: t.Optional(OpenapiSpecFormatSchema),
  http_route_filters: t.Optional(t.Array(OpenapiHttpRouteFiltersSchema)),
  webhook_filters: t.Optional(t.Array(WebhookFiltersSchema)),
})

export const HttpMethodSchema = t.UnionEnum(['get', 'post', 'put', 'delete', 'patch'], {
  default: undefined,
})

export const HttpRequestTypeSchema = t.UnionEnum(['sync', 'async', 'sync_sse'], {
  default: undefined,
})

export const HttpTriggerSchema = TriggerExtraPropertySchema

export const NewHttpTriggerSchema = t.Object({
  path: t.String({
    description:
      'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
  }),
  script_path: t.String({ description: 'Path to the script or flow to execute when triggered' }),
  route_path: t.String({
    description:
      "The URL route path that will trigger this endpoint (e.g., 'api/myendpoint'). Must NOT start with a /.",
  }),
  workspaced_route: t.Optional(
    t.Boolean({ description: 'If true, the route includes the workspace ID in the path' }),
  ),
  summary: t.Optional(
    t.Union([
      t.String({ description: 'Short summary describing the purpose of this trigger' }),
      t.Null(),
    ]),
  ),
  description: t.Optional(
    t.Union([
      t.String({ description: 'Detailed description of what this trigger does' }),
      t.Null(),
    ]),
  ),
  static_asset_config: t.Optional(
    t.Union([
      t.Object(
        {
          s3: t.String({ description: 'S3 bucket path for static assets' }),
          storage: t.Optional(t.String({ description: 'Storage path for static assets' })),
          filename: t.Optional(t.String({ description: 'Filename for the static asset' })),
        },
        {
          description:
            'Configuration for serving static assets (s3 bucket, storage path, filename)',
        },
      ),
      t.Null(),
    ]),
  ),
  is_flow: t.Boolean({
    description: 'True if script_path points to a flow, false if it points to a script',
  }),
  http_method: HttpMethodSchema,
  authentication_resource_path: t.Optional(
    t.Union([
      t.String({
        description:
          'Path to the resource containing authentication configuration (for api_key, basic_http, custom_script, signature methods)',
      }),
      t.Null(),
    ]),
  ),
  is_async: t.Optional(t.Boolean({ description: 'Deprecated, use request_type instead' })),
  request_type: t.Optional(HttpRequestTypeSchema),
  authentication_method: AuthenticationMethodSchema,
  is_static_website: t.Boolean({
    description: 'If true, serves static files from S3/storage instead of running a script',
  }),
  wrap_body: t.Optional(
    t.Boolean({ description: "If true, wraps the request body in a 'body' parameter" }),
  ),
  mode: t.Optional(TriggerModeSchema),
  raw_string: t.Optional(
    t.Boolean({
      description: 'If true, passes the request body as a raw string instead of parsing as JSON',
    }),
  ),
  allowed_origins: t.Optional(
    t.Union([
      t.Array(t.String({ maxLength: 256 }), {
        maxItems: 100,
        description:
          "Origins allowed to call this route cross-origin, matched against the request's Origin header (ignoring case) and echoed back on a match. When set, the list governs both the preflight and the response, overriding any Access-Control-Allow-Origin the runnable returns via wm_headers. Use ['*'] to opt out of any restriction, including the http_route_default_allowed_origins instance setting. An empty list is not a configuration and resolves exactly as null does. When null, the instance setting applies, or Access-Control-Allow-Origin: * if it is unset. Ignored on a static website, which has no authentication of its own and so hands out public files: restricting which browsers may read them protects nothing while breaking cross-origin webfonts and fetches. A single-file static asset is not exempt, since it can carry an authentication_method.",
      }),
      t.Null(),
    ]),
  ),
  error_handler_path: t.Optional(
    t.String({
      description:
        'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
    }),
  ),
  error_handler_args: t.Optional(ScriptArgsSchema),
  retry: t.Optional(RetrySchema),
  permissioned_as: t.Optional(
    t.String({
      description:
        'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
    }),
  ),
  preserve_permissioned_as: t.Optional(
    t.Boolean({
      description:
        "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
    }),
  ),
  labels: t.Optional(t.Array(t.String())),
})

export const EditHttpTriggerSchema = t.Object({
  path: t.String({
    description:
      'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
  }),
  script_path: t.String({ description: 'Path to the script or flow to execute when triggered' }),
  route_path: t.Optional(
    t.String({
      description:
        "The URL route path that will trigger this endpoint (e.g., 'api/myendpoint'). Must NOT start with a /.",
    }),
  ),
  summary: t.Optional(
    t.Union([
      t.String({ description: 'Short summary describing the purpose of this trigger' }),
      t.Null(),
    ]),
  ),
  description: t.Optional(
    t.Union([
      t.String({ description: 'Detailed description of what this trigger does' }),
      t.Null(),
    ]),
  ),
  workspaced_route: t.Optional(
    t.Boolean({ description: 'If true, the route includes the workspace ID in the path' }),
  ),
  static_asset_config: t.Optional(
    t.Union([
      t.Object(
        {
          s3: t.String({ description: 'S3 bucket path for static assets' }),
          storage: t.Optional(t.String({ description: 'Storage path for static assets' })),
          filename: t.Optional(t.String({ description: 'Filename for the static asset' })),
        },
        {
          description:
            'Configuration for serving static assets (s3 bucket, storage path, filename)',
        },
      ),
      t.Null(),
    ]),
  ),
  authentication_resource_path: t.Optional(
    t.Union([
      t.String({
        description:
          'Path to the resource containing authentication configuration (for api_key, basic_http, custom_script, signature methods)',
      }),
      t.Null(),
    ]),
  ),
  is_flow: t.Boolean({
    description: 'True if script_path points to a flow, false if it points to a script',
  }),
  http_method: HttpMethodSchema,
  is_async: t.Optional(t.Boolean({ description: 'Deprecated, use request_type instead' })),
  request_type: t.Optional(HttpRequestTypeSchema),
  authentication_method: AuthenticationMethodSchema,
  is_static_website: t.Boolean({
    description: 'If true, serves static files from S3/storage instead of running a script',
  }),
  wrap_body: t.Optional(
    t.Boolean({ description: "If true, wraps the request body in a 'body' parameter" }),
  ),
  raw_string: t.Optional(
    t.Boolean({
      description: 'If true, passes the request body as a raw string instead of parsing as JSON',
    }),
  ),
  allowed_origins: t.Optional(
    t.Union([
      t.Array(t.String({ maxLength: 256 }), {
        maxItems: 100,
        description:
          "Origins allowed to call this route cross-origin, matched against the request's Origin header (ignoring case) and echoed back on a match. When set, the list governs both the preflight and the response, overriding any Access-Control-Allow-Origin the runnable returns via wm_headers. Use ['*'] to opt out of any restriction, including the http_route_default_allowed_origins instance setting. An empty list is not a configuration and resolves exactly as null does. When null, the instance setting applies, or Access-Control-Allow-Origin: * if it is unset. Ignored on a static website, which has no authentication of its own and so hands out public files: restricting which browsers may read them protects nothing while breaking cross-origin webfonts and fetches. A single-file static asset is not exempt, since it can carry an authentication_method.",
      }),
      t.Null(),
    ]),
  ),
  error_handler_path: t.Optional(
    t.String({
      description:
        'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
    }),
  ),
  error_handler_args: t.Optional(ScriptArgsSchema),
  retry: t.Optional(RetrySchema),
  permissioned_as: t.Optional(
    t.String({
      description:
        'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
    }),
  ),
  preserve_permissioned_as: t.Optional(
    t.Boolean({
      description:
        "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
    }),
  ),
  labels: t.Optional(t.Array(t.String())),
})

export const TriggersCountSchema = t.Object({
  primary_schedule: t.Optional(t.Object({ schedule: t.Optional(t.String()) })),
  schedule_count: t.Optional(t.Number()),
  http_routes_count: t.Optional(t.Number()),
  webhook_count: t.Optional(t.Number()),
  email_count: t.Optional(t.Number()),
  default_email_count: t.Optional(t.Number()),
  websocket_count: t.Optional(t.Number()),
  postgres_count: t.Optional(t.Number()),
  kafka_count: t.Optional(t.Number()),
  nats_count: t.Optional(t.Number()),
  mqtt_count: t.Optional(t.Number()),
  amqp_count: t.Optional(t.Number()),
  gcp_count: t.Optional(t.Number()),
  azure_count: t.Optional(t.Number()),
  sqs_count: t.Optional(t.Number()),
  nextcloud_count: t.Optional(t.Number()),
  google_count: t.Optional(t.Number()),
  github_count: t.Optional(t.Number()),
})

export const WebsocketHeartbeatSchema = t.Object({
  interval_secs: t.Integer({
    minimum: 1,
    maximum: 9007199254740991,
    description: 'Interval in seconds between heartbeat messages',
  }),
  message: t.String({
    description:
      'Message to send as heartbeat. Use {{state}} as a placeholder for a value extracted from incoming messages (see state_field).',
  }),
  state_field: t.Optional(
    t.String({
      description:
        'Optional. Top-level JSON field to extract from incoming messages. The extracted value replaces {{state}} in the heartbeat message.',
    }),
  ),
})

export const TriggerFilterSchema = t.Recursive((Self) =>
  t.Union(
    [
      t.Object({ key: t.String(), value: t.Unknown() }),
      t.Object({
        path: t.String({
          description: 'Dotted path into nested objects, e.g. `a.b.c`. Does not traverse arrays.',
        }),
        value: t.Unknown(),
      }),
      t.Object({ any_of: t.Array(Self) }),
      t.Object({ all_of: t.Array(Self) }),
      t.Object({ none_of: t.Array(Self) }),
    ],
    {
      description:
        'Either a leaf filter, matching a field of the message (parsed as JSON) against a value by equality (or superset, when the value is an object or array) — addressed by `key` for a top-level field or `path` for a dotted path into nested objects — or a group nesting sub-filters under a boolean operator (`none_of` matches when none of its sub-filters do).\n',
    },
  ),
)

export const WebsocketTriggerInitialMessageSchema = t.Union([
  t.Object({ raw_message: t.String() }),
  t.Object({
    runnable_result: t.Object({ path: t.String(), args: ScriptArgsSchema, is_flow: t.Boolean() }),
  }),
])

export const WebsocketTriggerSchema = TriggerExtraPropertySchema

export const NewWebsocketTriggerSchema = t.Object({
  path: t.String({
    description:
      'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
  }),
  script_path: t.String({
    description: 'Path to the script or flow to execute when a message is received',
  }),
  is_flow: t.Boolean({
    description: 'True if script_path points to a flow, false if it points to a script',
  }),
  url: t.String({
    description: 'The WebSocket URL to connect to (can be a static URL or computed by a runnable)',
  }),
  mode: t.Optional(TriggerModeSchema),
  filters: t.Array(TriggerFilterSchema, {
    description:
      'Filters to match incoming messages (only matching messages trigger the script). Each entry is either a leaf `{key, value}` (top-level field) or `{path, value}` (dotted path into nested objects), or a group `{any_of: [...]}` / `{all_of: [...]}` / `{none_of: [...]}` nesting more entries. Entries at the top level are combined with `filter_logic`.',
  }),
  filter_logic: t.Optional(
    t.UnionEnum(['and', 'or'], {
      description:
        "Logic to apply when evaluating the top-level filters. 'and' requires all of them to match, 'or' requires any of them to match. Nested `any_of`/`all_of`/`none_of` groups carry their own logic.",
      default: 'and',
    }),
  ),
  run_on_filter_error: t.Optional(
    t.Boolean({
      description:
        'Whether a message the filters cannot read (not UTF-8, or not JSON) still runs the target, as if the trigger had no filters. A preprocessor then finds the reason in `event.filter_error`. When false, such a message is skipped.',
      default: false,
    }),
  ),
  initial_messages: t.Optional(
    t.Union([
      t.Array(WebsocketTriggerInitialMessageSchema, {
        description:
          'Messages to send immediately after connecting (can be raw strings or computed by runnables)',
      }),
      t.Null(),
    ]),
  ),
  url_runnable_args: t.Optional(ScriptArgsSchema),
  can_return_message: t.Boolean({
    description: 'If true, the script can return a message to send back through the WebSocket',
  }),
  can_return_error_result: t.Boolean({
    description: 'If true, error results are sent back through the WebSocket',
  }),
  heartbeat: t.Optional(WebsocketHeartbeatSchema),
  error_handler_path: t.Optional(
    t.String({
      description:
        'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
    }),
  ),
  error_handler_args: t.Optional(ScriptArgsSchema),
  retry: t.Optional(RetrySchema),
  permissioned_as: t.Optional(
    t.String({
      description:
        'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
    }),
  ),
  preserve_permissioned_as: t.Optional(
    t.Boolean({
      description:
        "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
    }),
  ),
  labels: t.Optional(t.Array(t.String())),
})

export const EditWebsocketTriggerSchema = t.Object({
  url: t.String({
    description: 'The WebSocket URL to connect to (can be a static URL or computed by a runnable)',
  }),
  path: t.String({
    description:
      'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
  }),
  script_path: t.String({
    description: 'Path to the script or flow to execute when a message is received',
  }),
  is_flow: t.Boolean({
    description: 'True if script_path points to a flow, false if it points to a script',
  }),
  filters: t.Array(TriggerFilterSchema, {
    description:
      'Filters to match incoming messages (only matching messages trigger the script). Each entry is either a leaf `{key, value}` (top-level field) or `{path, value}` (dotted path into nested objects), or a group `{any_of: [...]}` / `{all_of: [...]}` / `{none_of: [...]}` nesting more entries. Entries at the top level are combined with `filter_logic`.',
  }),
  filter_logic: t.Optional(
    t.UnionEnum(['and', 'or'], {
      description:
        "Logic to apply when evaluating the top-level filters. 'and' requires all of them to match, 'or' requires any of them to match. Nested `any_of`/`all_of`/`none_of` groups carry their own logic.",
      default: 'and',
    }),
  ),
  run_on_filter_error: t.Optional(
    t.Boolean({
      description:
        'Whether a message the filters cannot read (not UTF-8, or not JSON) still runs the target, as if the trigger had no filters. A preprocessor then finds the reason in `event.filter_error`. When false, such a message is skipped.',
      default: false,
    }),
  ),
  initial_messages: t.Optional(
    t.Union([
      t.Array(WebsocketTriggerInitialMessageSchema, {
        description:
          'Messages to send immediately after connecting (can be raw strings or computed by runnables)',
      }),
      t.Null(),
    ]),
  ),
  url_runnable_args: t.Optional(ScriptArgsSchema),
  can_return_message: t.Boolean({
    description: 'If true, the script can return a message to send back through the WebSocket',
  }),
  can_return_error_result: t.Boolean({
    description: 'If true, error results are sent back through the WebSocket',
  }),
  heartbeat: t.Optional(WebsocketHeartbeatSchema),
  error_handler_path: t.Optional(
    t.String({
      description:
        'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
    }),
  ),
  error_handler_args: t.Optional(ScriptArgsSchema),
  retry: t.Optional(RetrySchema),
  permissioned_as: t.Optional(
    t.String({
      description:
        'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
    }),
  ),
  preserve_permissioned_as: t.Optional(
    t.Boolean({
      description:
        "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
    }),
  ),
  labels: t.Optional(t.Array(t.String())),
})

export const MqttQoSSchema = t.UnionEnum(['qos0', 'qos1', 'qos2'], { default: undefined })

export const MqttV3ConfigSchema = t.Object({ clean_session: t.Optional(t.Boolean()) })

export const MqttV5ConfigSchema = t.Object({
  clean_start: t.Optional(t.Boolean()),
  topic_alias_maximum: t.Optional(t.Number()),
  session_expiry_interval: t.Optional(t.Number()),
})

export const MqttSubscribeTopicSchema = t.Object({ qos: MqttQoSSchema, topic: t.String() })

export const MqttClientVersionSchema = t.UnionEnum(['v3', 'v5'], { default: undefined })

export const MqttTriggerSchema = TriggerExtraPropertySchema

export const NewMqttTriggerSchema = t.Object({
  mqtt_resource_path: t.String({
    description: 'Path to the MQTT resource containing broker connection configuration',
  }),
  subscribe_topics: t.Array(MqttSubscribeTopicSchema, {
    description: 'Array of MQTT topics to subscribe to, each with topic name and QoS level',
  }),
  client_id: t.Optional(
    t.Union([t.String({ description: 'MQTT client ID for this connection' }), t.Null()]),
  ),
  v3_config: t.Optional(MqttV3ConfigSchema),
  v5_config: t.Optional(MqttV5ConfigSchema),
  client_version: t.Optional(MqttClientVersionSchema),
  path: t.String({
    description:
      'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
  }),
  script_path: t.String({
    description: 'Path to the script or flow to execute when a message is received',
  }),
  is_flow: t.Boolean({
    description: 'True if script_path points to a flow, false if it points to a script',
  }),
  mode: t.Optional(TriggerModeSchema),
  error_handler_path: t.Optional(
    t.String({
      description:
        'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
    }),
  ),
  error_handler_args: t.Optional(ScriptArgsSchema),
  retry: t.Optional(RetrySchema),
  permissioned_as: t.Optional(
    t.String({
      description:
        'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
    }),
  ),
  preserve_permissioned_as: t.Optional(
    t.Boolean({
      description:
        "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
    }),
  ),
  labels: t.Optional(t.Array(t.String())),
})

export const EditMqttTriggerSchema = t.Object({
  mqtt_resource_path: t.String({
    description: 'Path to the MQTT resource containing broker connection configuration',
  }),
  subscribe_topics: t.Array(MqttSubscribeTopicSchema, {
    description: 'Array of MQTT topics to subscribe to, each with topic name and QoS level',
  }),
  client_id: t.Optional(
    t.Union([t.String({ description: 'MQTT client ID for this connection' }), t.Null()]),
  ),
  v3_config: t.Optional(MqttV3ConfigSchema),
  v5_config: t.Optional(MqttV5ConfigSchema),
  client_version: t.Optional(MqttClientVersionSchema),
  path: t.String({
    description:
      'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
  }),
  script_path: t.String({
    description: 'Path to the script or flow to execute when a message is received',
  }),
  is_flow: t.Boolean({
    description: 'True if script_path points to a flow, false if it points to a script',
  }),
  mode: t.Optional(TriggerModeSchema),
  error_handler_path: t.Optional(
    t.String({
      description:
        'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
    }),
  ),
  error_handler_args: t.Optional(ScriptArgsSchema),
  retry: t.Optional(RetrySchema),
  permissioned_as: t.Optional(
    t.String({
      description:
        'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
    }),
  ),
  preserve_permissioned_as: t.Optional(
    t.Boolean({
      description:
        "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
    }),
  ),
  labels: t.Optional(t.Array(t.String())),
})

export const AmqpExchangeSchema = t.Object({
  exchange_name: t.String({ description: 'Name of the exchange to bind the consumed queue to' }),
  routing_keys: t.Optional(
    t.Array(t.String(), { description: 'Routing keys used to bind the queue to the exchange' }),
  ),
})

export const AmqpOptionsSchema = t.Object({
  declare_queue: t.Optional(
    t.Boolean({
      description:
        'Declare the queue (durable) before consuming; when false the queue is declared passively and must already exist',
    }),
  ),
  prefetch_count: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: 1,
      maximum: 65535,
      description:
        'Maximum number of unacknowledged messages the broker delivers at once (1-65535)',
    }),
  ),
})

export const AmqpTriggerSchema = TriggerExtraPropertySchema

export const NewAmqpTriggerSchema = t.Object({
  amqp_resource_path: t.String({
    description: 'Path to the AMQP resource containing broker connection configuration',
  }),
  queue_name: t.String({ description: 'Name of the queue to consume messages from' }),
  exchange: t.Optional(AmqpExchangeSchema),
  options: t.Optional(AmqpOptionsSchema),
  path: t.String({
    description:
      'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`.',
  }),
  script_path: t.String({
    description: 'Path to the script or flow to execute when a message is received',
  }),
  is_flow: t.Boolean({
    description: 'True if script_path points to a flow, false if it points to a script',
  }),
  mode: t.Optional(TriggerModeSchema),
  error_handler_path: t.Optional(
    t.String({
      description:
        'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
    }),
  ),
  error_handler_args: t.Optional(ScriptArgsSchema),
  retry: t.Optional(RetrySchema),
  permissioned_as: t.Optional(
    t.String({
      description:
        'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
    }),
  ),
  preserve_permissioned_as: t.Optional(
    t.Boolean({
      description:
        "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
    }),
  ),
  labels: t.Optional(t.Array(t.String())),
})

export const EditAmqpTriggerSchema = t.Object({
  amqp_resource_path: t.String({
    description: 'Path to the AMQP resource containing broker connection configuration',
  }),
  queue_name: t.String({ description: 'Name of the queue to consume messages from' }),
  exchange: t.Optional(AmqpExchangeSchema),
  options: t.Optional(AmqpOptionsSchema),
  path: t.String({
    description:
      'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`.',
  }),
  script_path: t.String({
    description: 'Path to the script or flow to execute when a message is received',
  }),
  is_flow: t.Boolean({
    description: 'True if script_path points to a flow, false if it points to a script',
  }),
  mode: t.Optional(TriggerModeSchema),
  error_handler_path: t.Optional(
    t.String({
      description:
        'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
    }),
  ),
  error_handler_args: t.Optional(ScriptArgsSchema),
  retry: t.Optional(RetrySchema),
  permissioned_as: t.Optional(
    t.String({
      description:
        'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
    }),
  ),
  preserve_permissioned_as: t.Optional(
    t.Boolean({
      description:
        "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
    }),
  ),
  labels: t.Optional(t.Array(t.String())),
})

export const DeliveryTypeSchema = t.UnionEnum(['push', 'pull'], {
  description:
    "Delivery mode for messages. 'push' for HTTP push delivery where messages are sent to a webhook endpoint, 'pull' for polling where the trigger actively fetches messages.",
  default: undefined,
})

export const PushConfigSchema = t.Object(
  {
    audience: t.Optional(
      t.String({ description: 'The audience claim for OIDC tokens used in push authentication.' }),
    ),
    authenticate: t.Boolean({
      description: 'If true, push messages will include OIDC authentication tokens.',
    }),
  },
  { description: 'Configuration for push delivery mode.' },
)

export const SubscriptionModeSchema = t.UnionEnum(['existing', 'create_update'], {
  description:
    "The mode of subscription. 'existing' means using an existing GCP subscription, while 'create_update' involves creating or updating a new subscription.",
  default: undefined,
})

export const GcpTriggerSchema = TriggerExtraPropertySchema

export const GcpTriggerDataSchema = t.Object(
  {
    gcp_resource_path: t.Optional(
      t.String({
        description:
          "Path to the GCP resource containing service account credentials for authentication. Omit to authenticate with the instance's application default credentials, which only workspace admins may select.",
      }),
    ),
    project_id: t.Optional(
      t.String({
        description:
          'GCP project the client operates in. Defaults to the project of the credentials. Topics and subscriptions given as fully qualified names are reached whatever it is.',
      }),
    ),
    subscription_mode: SubscriptionModeSchema,
    topic_id: t.String({
      description:
        'Google Cloud Pub/Sub topic ID to subscribe to. Accepts a bare ID or a fully qualified name (projects/<project>/topics/<id>).',
    }),
    subscription_id: t.Optional(
      t.String({
        description:
          'Google Cloud Pub/Sub subscription ID. Accepts a bare ID or a fully qualified name (projects/<project>/subscriptions/<id>).',
      }),
    ),
    base_endpoint: t.Optional(t.String({ description: 'Base URL for push delivery endpoint.' })),
    delivery_type: t.Optional(DeliveryTypeSchema),
    delivery_config: t.Optional(PushConfigSchema),
    path: t.String({
      description:
        'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
    }),
    script_path: t.String({
      description: 'Path to the script or flow to execute when a message is received.',
    }),
    is_flow: t.Boolean({
      description: 'True if script_path points to a flow, false if it points to a script.',
    }),
    mode: t.Optional(TriggerModeSchema),
    auto_acknowledge_msg: t.Optional(
      t.Boolean({ description: 'If true, automatically acknowledge messages after processing.' }),
    ),
    ack_deadline: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 10,
        maximum: 600,
        description:
          "Time in seconds within which the message must be acknowledged. If not provided, defaults to the subscription's acknowledgment deadline (600 seconds).",
      }),
    ),
    error_handler_path: t.Optional(
      t.String({ description: 'Path to a script or flow to run when the triggered job fails.' }),
    ),
    error_handler_args: t.Optional(ScriptArgsSchema),
    retry: t.Optional(RetrySchema),
    permissioned_as: t.Optional(
      t.String({
        description:
          'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
      }),
    ),
    preserve_permissioned_as: t.Optional(
      t.Boolean({
        description:
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
      }),
    ),
    labels: t.Optional(t.Array(t.String())),
  },
  { description: 'Data for creating or updating a Google Cloud Pub/Sub trigger.' },
)

export const GetAllTopicSubscriptionSchema = t.Object({
  topic_id: t.String(),
  project_id: t.Optional(t.String()),
})

export const DeleteGcpSubscriptionSchema = t.Object({
  subscription_id: t.String(),
  project_id: t.Optional(t.String()),
})

export const AzureModeSchema = t.UnionEnum(['basic_push', 'namespace_push', 'namespace_pull'], {
  description: 'Azure Event Grid trigger mode.',
  default: undefined,
})

export const AzureArmResourceSchema = t.Object(
  { id: t.String(), name: t.String(), location: t.Optional(t.String()), type: t.String() },
  { description: 'An ARM resource the service principal can see.' },
)

export const AzureDeleteSubscriptionSchema = t.Object({
  azure_mode: AzureModeSchema,
  scope_resource_id: t.String(),
  topic_name: t.Optional(t.Union([t.String(), t.Null()])),
  subscription_name: t.String(),
})

export const AzureTriggerSchema = TriggerExtraPropertySchema

export const AzureTriggerDataSchema = t.Object(
  {
    azure_resource_path: t.String(),
    azure_mode: AzureModeSchema,
    scope_resource_id: t.String(),
    topic_name: t.Optional(t.Union([t.String(), t.Null()])),
    subscription_name: t.String(),
    base_endpoint: t.Optional(
      t.String({ description: 'Base URL for push delivery endpoints (push modes only).' }),
    ),
    event_type_filters: t.Optional(t.Array(t.String())),
    path: t.String({
      description:
        'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
    }),
    script_path: t.String(),
    is_flow: t.Boolean(),
    mode: t.Optional(TriggerModeSchema),
    error_handler_path: t.Optional(t.String()),
    error_handler_args: t.Optional(ScriptArgsSchema),
    retry: t.Optional(RetrySchema),
    permissioned_as: t.Optional(t.String()),
    preserve_permissioned_as: t.Optional(t.Boolean()),
    labels: t.Optional(t.Array(t.String())),
  },
  { description: 'Data for creating or updating an Azure Event Grid trigger.' },
)

export const TestAzureConnectionSchema = t.Object({ azure_resource_path: t.String() })

export const AzureListTopicsSchema = t.Object({ scope_resource_id: t.String() })

export const AzureListSubscriptionsSchema = t.Object({
  scope_resource_id: t.String(),
  topic_name: t.String(),
})

export const AwsAuthResourceTypeSchema = t.UnionEnum(['oidc', 'credentials'], {
  default: undefined,
})

export const SqsTriggerSchema = TriggerExtraPropertySchema

export const LoggedWizardStatusSchema = t.UnionEnum(['OK', 'SKIP', 'FAIL'], { default: undefined })

export const CustomInstanceDbLogsSchema = t.Object({
  super_admin: t.Optional(LoggedWizardStatusSchema),
  database_credentials: t.Optional(LoggedWizardStatusSchema),
  valid_dbname: t.Optional(LoggedWizardStatusSchema),
  created_database: t.Optional(LoggedWizardStatusSchema),
  db_connect: t.Optional(LoggedWizardStatusSchema),
  grant_permissions: t.Optional(LoggedWizardStatusSchema),
  replication_user: t.Optional(LoggedWizardStatusSchema),
  replication_user_error: t.Optional(t.String()),
  user_connect: t.Optional(LoggedWizardStatusSchema),
})

export const CustomInstanceDbTagSchema = t.UnionEnum(['ducklake', 'datatable'], {
  default: undefined,
})

export const ExternalInstancePgSetupStepSchema = t.Object({
  name: t.String(),
  status: t.UnionEnum(['ok', 'warning', 'error'], { default: undefined }),
  message: t.String(),
})

export const ExternalInstancePgSetupReportSchema = t.Object({
  success: t.Boolean({ description: 'no step failed; warnings leave it true' }),
  finished_at: t.Date(),
  steps: t.Array(ExternalInstancePgSetupStepSchema),
})

export const ExternalInstancePgStatusSchema = t.Object({
  configured: t.Boolean(),
  database_count: t.Integer({ maximum: 9007199254740991 }),
  last_setup: t.Optional(ExternalInstancePgSetupReportSchema),
})

export const DatatableRoleClusterSchema = t.UnionEnum(['instance', 'external_instance'], {
  description:
    "The Windmill-managed Postgres cluster a data table role is a login on: Windmill's own (behind `instance` data tables) or the external instance cluster (behind `external_instance` ones). Defaults to `instance`.",
  default: undefined,
})

export const InstanceDatatableRoleSchema = t.Object({
  id: t.String(),
  name: t.String(),
  enabled: t.Boolean(),
  cluster: DatatableRoleClusterSchema,
  in_use: t.Optional(
    t.Boolean({
      description:
        "Whether any data table, in any workspace, lets someone connect as this role. Only set in a data table's available_roles.",
    }),
  ),
})

export const DatatableRoleTenantsSchema = t.Object({
  id: t.String(),
  name: t.Optional(t.String()),
  tenants: t.Array(t.String()),
})

export const DatatablePermissionsSchema = t.Object({
  supported: t.Boolean({
    description:
      "Whether this data table can be put under roles at all. Only one on a database Windmill manages can: a role is a login on that database's cluster.",
  }),
  cluster: t.Optional(DatatableRoleClusterSchema),
  permissioned: t.Boolean(),
  default_role: t.String({
    description: 'A role id, `admin`, or `$none` when the data table has no default role.',
  }),
  roles: t.Array(DatatableRoleTenantsSchema),
  governing_workspace_id: t.Optional(t.String()),
  clone_of: t.Optional(
    t.Object(
      { workspace_id: t.String(), datatable: t.String() },
      { description: 'for a clone, the data table whose roles it takes' },
    ),
  ),
  editable: t.Boolean(),
  available_roles: t.Array(InstanceDatatableRoleSchema),
  ungoverned_reachers: t.Optional(
    t.Array(t.Object({ workspace_id: t.String(), datatable: t.String() })),
  ),
})

export const AclTargetDatabaseSchema = t.Object({ kind: t.Literal('database') })

export const AclTargetSchemaSchema = t.Object({ kind: t.Literal('schema'), schema: t.String() })

export const AclTargetTableSchema = t.Object({
  kind: t.Literal('table'),
  schema: t.String(),
  table: t.String(),
})

export const AclTargetSchema = t.Union(
  [AclTargetDatabaseSchema, AclTargetSchemaSchema, AclTargetTableSchema],
  { description: 'what access is read or changed on' },
)

export const AclChangeSetOwnerSchema = t.Object(
  {
    type: t.Literal('set_owner'),
    role: t.String({ description: 'a data table role of the instance, or admin' }),
  },
  {
    description:
      "hands the target to role — for a schema, with everything already in it but an extension's members, which stay with the extension",
  },
)

export const AclGrantScopeSchema = t.UnionEnum(
  [
    'target',
    'all_tables',
    'all_sequences',
    'all_functions',
    'future_tables',
    'future_sequences',
    'future_functions',
  ],
  { default: undefined },
)

export const AclChangeGrantSchema = t.Object({
  type: t.Literal('grant'),
  role: t.String({ description: 'a data table role of the instance, or admin' }),
  privileges: t.Array(t.String()),
  scope: AclGrantScopeSchema,
})

export const AclObjectSchema = t.Object({
  name: t.String(),
  kind: t.String({
    description:
      "TABLE, SEQUENCE, FUNCTION, PROCEDURE or TYPE — what the object is. A revoke turns it into the keyword it takes, ROUTINE for both routine kinds; a type's grants are read only.",
  }),
  args: t.Optional(
    t.String({
      description:
        'identity arguments of a routine, which is what tells two of the same name apart',
    }),
  ),
})

export const AclChangeRevokeSchema = t.Object({
  type: t.Literal('revoke'),
  role: t.String({ description: 'a data table role of the instance, other than admin' }),
  privileges: t.Array(t.String()),
  scope: AclGrantScopeSchema,
  objects: t.Optional(
    t.Array(AclObjectSchema, {
      description:
        'objects inside the target the revoke covers, empty for the target itself. Only with the target scope; a revoke on all objects of a kind is refused, since it cannot say which grants it takes back.',
    }),
  ),
})

export const AclChangeSchema = t.Union(
  [AclChangeSetOwnerSchema, AclChangeGrantSchema, AclChangeRevokeSchema],
  { description: 'one change to plan or apply' },
)

export const AclChangeRequestSchema = t.Object({
  target: AclTargetSchema,
  change: AclChangeSchema,
  statements: t.Optional(
    t.Array(t.String(), {
      description:
        'The statements the plan showed. Required to apply, which plans again and refuses if the result differs.',
    }),
  ),
})

export const AclPlanSchema = t.Object({
  statements: t.Array(t.String()),
  warnings: t.Array(t.String()),
})

export const AclSourceSchema = t.Object({
  role: t.String(),
  privileges: t.Array(t.String(), {
    description:
      "what role gave of the grant's privileges. A revoke is held back only by a source out of reach that gave some of what it takes back.",
  }),
  reachable: t.Boolean({
    description:
      "whether the data table's connection can take back what role gave. On an object that is the owner, when the connection acts for the owner, and otherwise the connection itself; for a default privilege, a creating role the connection acts for. What a source out of reach gave is not revocable from here; privileges only other sources gave still are.",
  }),
})

export const AclGrantSchema = t.Object({
  grantee: t.String(),
  privileges: t.Array(t.String()),
  object: t.Optional(AclObjectSchema),
  future: t.Optional(
    t.String({
      description:
        "set for a default privilege, naming the kind of object it covers (TABLES, SEQUENCES, FUNCTIONS, TYPES, or SCHEMAS). On a schema, the defaults set in that schema; on the database, the ones set database-wide, which apply in every schema and which no schema's own defaults take back.",
    }),
  ),
  sources: t.Array(AclSourceSchema, {
    description:
      "the roles the grant comes from, each once — who granted it, or for a default privilege the role whose future objects it covers. A revoke of some of the grant's privileges takes them back from every source that gave them.",
  }),
})

export const DatatableAclInfoSchema = t.Object({
  owner: t.String(),
  roles: t.Array(t.String(), {
    description: 'the roles a change may name; empty unless the caller may change anything',
  }),
  editable: t.Boolean({ description: 'whether the caller may plan and apply changes' }),
  clone: t.Boolean({
    description: 'whether this is a clone, whose grants stay as they were copied',
  }),
  supports_maintain: t.Boolean({
    description: 'whether the server is Postgres 17+, which added the MAINTAIN table privilege',
  }),
  dbname: t.String({ description: 'the database the target lives in' }),
  grants: t.Array(AclGrantSchema),
  children: t.Array(t.String(), { description: "a database's schemas, or a schema's tables" }),
})

export const CustomInstanceDbSchema = t.Object({
  logs: CustomInstanceDbLogsSchema,
  success: t.Boolean({
    example: true,
    description: 'Whether the operation completed successfully',
  }),
  error: t.Optional(
    t.Union([
      t.String({
        example: 'Connection timeout',
        description: 'Error message if the operation failed',
      }),
      t.Null(),
    ]),
  ),
  tag: t.Optional(CustomInstanceDbTagSchema),
  used_by_workspaces: t.Optional(
    t.Array(t.String(), {
      description:
        "Workspaces that reference this database through a ducklake catalog or a datatable database of the kind being listed — 'instance' for the instance databases endpoint, 'external_instance' for the external cluster one. Computed at request time, not persisted, and only returned to superadmins.",
    }),
  ),
  workspace_id: t.Optional(
    t.String({
      description:
        'The workspace a member created this database for as a fork copy. Only that workspace can import into it or point a fork at it.',
    }),
  ),
})

export const NewSqsTriggerSchema = t.Object({
  queue_url: t.String({ description: 'The full URL of the AWS SQS queue to poll for messages' }),
  aws_auth_resource_type: AwsAuthResourceTypeSchema,
  aws_resource_path: t.String({
    description: 'Path to the AWS resource containing credentials or OIDC configuration',
  }),
  message_attributes: t.Optional(
    t.Union([
      t.Array(t.String(), {
        description: 'Array of SQS message attribute names to include with each message',
      }),
      t.Null(),
    ]),
  ),
  path: t.String({
    description:
      'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
  }),
  script_path: t.String({
    description: 'Path to the script or flow to execute when a message is received',
  }),
  is_flow: t.Boolean({
    description: 'True if script_path points to a flow, false if it points to a script',
  }),
  mode: t.Optional(TriggerModeSchema),
  error_handler_path: t.Optional(
    t.String({
      description:
        'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
    }),
  ),
  error_handler_args: t.Optional(ScriptArgsSchema),
  retry: t.Optional(RetrySchema),
  permissioned_as: t.Optional(
    t.String({
      description:
        'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
    }),
  ),
  preserve_permissioned_as: t.Optional(
    t.Boolean({
      description:
        "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
    }),
  ),
  labels: t.Optional(t.Array(t.String())),
})

export const EditSqsTriggerSchema = t.Object({
  queue_url: t.String({ description: 'The full URL of the AWS SQS queue to poll for messages' }),
  aws_auth_resource_type: AwsAuthResourceTypeSchema,
  aws_resource_path: t.String({
    description: 'Path to the AWS resource containing credentials or OIDC configuration',
  }),
  message_attributes: t.Optional(
    t.Union([
      t.Array(t.String(), {
        description: 'Array of SQS message attribute names to include with each message',
      }),
      t.Null(),
    ]),
  ),
  path: t.String({
    description:
      'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
  }),
  script_path: t.String({
    description: 'Path to the script or flow to execute when a message is received',
  }),
  is_flow: t.Boolean({
    description: 'True if script_path points to a flow, false if it points to a script',
  }),
  mode: t.Optional(TriggerModeSchema),
  error_handler_path: t.Optional(
    t.String({
      description:
        'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
    }),
  ),
  error_handler_args: t.Optional(ScriptArgsSchema),
  retry: t.Optional(RetrySchema),
  permissioned_as: t.Optional(
    t.String({
      description:
        'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
    }),
  ),
  preserve_permissioned_as: t.Optional(
    t.Boolean({
      description:
        "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
    }),
  ),
  labels: t.Optional(t.Array(t.String())),
})

export const SlotSchema = t.Object({ name: t.Optional(t.String()) })

export const SlotListSchema = t.Object({
  slot_name: t.Optional(t.String()),
  active: t.Optional(t.Boolean()),
})

export const TableToTrackSchema = t.Array(
  t.Object({
    table_name: t.String(),
    columns_name: t.Optional(t.Array(t.String())),
    where_clause: t.Optional(t.String()),
  }),
)

export const RelationsSchema = t.Object({
  schema_name: t.String(),
  table_to_track: TableToTrackSchema,
})

export const PublicationDataSchema = t.Object({
  table_to_track: t.Optional(t.Array(RelationsSchema)),
  transaction_to_track: t.Array(t.String()),
})

export const LanguageSchema = t.Literal('Typescript')

export const TemplateScriptSchema = t.Object({
  postgres_resource_path: t.String(),
  relations: t.Array(RelationsSchema),
  language: LanguageSchema,
})

export const PostgresTriggerSchema = TriggerExtraPropertySchema

export const NewPostgresTriggerSchema = t.Object({
  replication_slot_name: t.Optional(
    t.String({ description: 'Name of the PostgreSQL logical replication slot to use' }),
  ),
  publication_name: t.Optional(
    t.String({
      description: 'Name of the PostgreSQL publication to subscribe to for change data capture',
    }),
  ),
  path: t.String({
    description:
      'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
  }),
  script_path: t.String({
    description: 'Path to the script or flow to execute when database changes are detected',
  }),
  is_flow: t.Boolean({
    description: 'True if script_path points to a flow, false if it points to a script',
  }),
  mode: t.Optional(TriggerModeSchema),
  postgres_resource_path: t.String({
    description: 'Path to the PostgreSQL resource containing connection configuration',
  }),
  publication: t.Optional(PublicationDataSchema),
  error_handler_path: t.Optional(
    t.String({
      description:
        'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
    }),
  ),
  error_handler_args: t.Optional(ScriptArgsSchema),
  retry: t.Optional(RetrySchema),
  permissioned_as: t.Optional(
    t.String({
      description:
        'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
    }),
  ),
  preserve_permissioned_as: t.Optional(
    t.Boolean({
      description:
        "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
    }),
  ),
  labels: t.Optional(t.Array(t.String())),
})

export const EditPostgresTriggerSchema = t.Object({
  replication_slot_name: t.String({
    description: 'Name of the PostgreSQL logical replication slot to use',
  }),
  publication_name: t.String({
    description: 'Name of the PostgreSQL publication to subscribe to for change data capture',
  }),
  path: t.String({
    description:
      'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
  }),
  script_path: t.String({
    description: 'Path to the script or flow to execute when database changes are detected',
  }),
  is_flow: t.Boolean({
    description: 'True if script_path points to a flow, false if it points to a script',
  }),
  mode: t.Optional(TriggerModeSchema),
  postgres_resource_path: t.String({
    description: 'Path to the PostgreSQL resource containing connection configuration',
  }),
  publication: t.Optional(PublicationDataSchema),
  error_handler_path: t.Optional(
    t.String({
      description:
        'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
    }),
  ),
  error_handler_args: t.Optional(ScriptArgsSchema),
  retry: t.Optional(RetrySchema),
  permissioned_as: t.Optional(
    t.String({
      description:
        'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
    }),
  ),
  preserve_permissioned_as: t.Optional(
    t.Boolean({
      description:
        "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
    }),
  ),
  labels: t.Optional(t.Array(t.String())),
})

export const KafkaTriggerSchema = TriggerExtraPropertySchema

export const NewKafkaTriggerSchema = t.Object({
  path: t.String({
    description:
      'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
  }),
  script_path: t.String({
    description: 'Path to the script or flow to execute when a message is received',
  }),
  is_flow: t.Boolean({
    description: 'True if script_path points to a flow, false if it points to a script',
  }),
  kafka_resource_path: t.String({
    description: 'Path to the Kafka resource containing connection configuration',
  }),
  group_id: t.String({ description: 'Kafka consumer group ID for this trigger' }),
  topics: t.Array(t.String(), { description: 'Array of Kafka topic names to subscribe to' }),
  filters: t.Array(TriggerFilterSchema, {
    description:
      'Filters to match incoming messages (only matching messages trigger the script). Each entry is either a leaf `{key, value}` (top-level field) or `{path, value}` (dotted path into nested objects), or a group `{any_of: [...]}` / `{all_of: [...]}` / `{none_of: [...]}` nesting more entries. Entries at the top level are combined with `filter_logic`.',
  }),
  filter_logic: t.Optional(
    t.UnionEnum(['and', 'or'], {
      description:
        "Logic to apply when evaluating the top-level filters. 'and' requires all of them to match, 'or' requires any of them to match. Nested `any_of`/`all_of`/`none_of` groups carry their own logic.",
      default: 'and',
    }),
  ),
  run_on_filter_error: t.Optional(
    t.Boolean({
      description:
        'Whether a message the filters cannot read (not UTF-8, or not JSON) still runs the target, as if the trigger had no filters. A preprocessor then finds the reason in `event.filter_error`. When false, such a message is skipped.',
      default: false,
    }),
  ),
  auto_offset_reset: t.Optional(
    t.UnionEnum(['latest', 'earliest'], {
      description: 'Initial offset behavior when consumer group has no committed offset.',
      default: 'latest',
    }),
  ),
  auto_commit: t.Optional(
    t.Boolean({
      description:
        'When true (default), offsets are committed automatically after receiving each message. When false, you must manually commit offsets using the commit_offsets endpoint.',
      default: true,
    }),
  ),
  mode: t.Optional(TriggerModeSchema),
  error_handler_path: t.Optional(
    t.String({
      description:
        'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
    }),
  ),
  error_handler_args: t.Optional(ScriptArgsSchema),
  retry: t.Optional(RetrySchema),
  permissioned_as: t.Optional(
    t.String({
      description:
        'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
    }),
  ),
  preserve_permissioned_as: t.Optional(
    t.Boolean({
      description:
        "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
    }),
  ),
  labels: t.Optional(t.Array(t.String())),
})

export const EditKafkaTriggerSchema = t.Object({
  kafka_resource_path: t.String({
    description: 'Path to the Kafka resource containing connection configuration',
  }),
  group_id: t.String({ description: 'Kafka consumer group ID for this trigger' }),
  topics: t.Array(t.String(), { description: 'Array of Kafka topic names to subscribe to' }),
  filters: t.Array(TriggerFilterSchema, {
    description:
      'Filters to match incoming messages (only matching messages trigger the script). Each entry is either a leaf `{key, value}` (top-level field) or `{path, value}` (dotted path into nested objects), or a group `{any_of: [...]}` / `{all_of: [...]}` / `{none_of: [...]}` nesting more entries. Entries at the top level are combined with `filter_logic`.',
  }),
  filter_logic: t.Optional(
    t.UnionEnum(['and', 'or'], {
      description:
        "Logic to apply when evaluating the top-level filters. 'and' requires all of them to match, 'or' requires any of them to match. Nested `any_of`/`all_of`/`none_of` groups carry their own logic.",
      default: 'and',
    }),
  ),
  run_on_filter_error: t.Optional(
    t.Boolean({
      description:
        'Whether a message the filters cannot read (not UTF-8, or not JSON) still runs the target, as if the trigger had no filters. A preprocessor then finds the reason in `event.filter_error`. When false, such a message is skipped.',
      default: false,
    }),
  ),
  auto_offset_reset: t.Optional(
    t.UnionEnum(['latest', 'earliest'], {
      description: 'Initial offset behavior when consumer group has no committed offset.',
      default: 'latest',
    }),
  ),
  auto_commit: t.Optional(
    t.Boolean({
      description:
        'When true (default), offsets are committed automatically after receiving each message. When false, you must manually commit offsets using the commit_offsets endpoint.',
      default: true,
    }),
  ),
  path: t.String({
    description:
      'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
  }),
  script_path: t.String({
    description: 'Path to the script or flow to execute when a message is received',
  }),
  is_flow: t.Boolean({
    description: 'True if script_path points to a flow, false if it points to a script',
  }),
  error_handler_path: t.Optional(
    t.String({
      description:
        'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
    }),
  ),
  error_handler_args: t.Optional(ScriptArgsSchema),
  retry: t.Optional(RetrySchema),
  permissioned_as: t.Optional(
    t.String({
      description:
        'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
    }),
  ),
  preserve_permissioned_as: t.Optional(
    t.Boolean({
      description:
        "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
    }),
  ),
  labels: t.Optional(t.Array(t.String())),
})

export const NatsTriggerSchema = TriggerExtraPropertySchema

export const NewNatsTriggerSchema = t.Object({
  path: t.String({
    description:
      'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
  }),
  script_path: t.String({
    description: 'Path to the script or flow to execute when a message is received',
  }),
  is_flow: t.Boolean({
    description: 'True if script_path points to a flow, false if it points to a script',
  }),
  nats_resource_path: t.String({
    description: 'Path to the NATS resource containing connection configuration',
  }),
  use_jetstream: t.Boolean({
    description: 'If true, uses NATS JetStream for durable message delivery',
  }),
  stream_name: t.Optional(
    t.Union([
      t.String({ description: 'JetStream stream name (required when use_jetstream is true)' }),
      t.Null(),
    ]),
  ),
  consumer_name: t.Optional(
    t.Union([
      t.String({ description: 'JetStream consumer name (required when use_jetstream is true)' }),
      t.Null(),
    ]),
  ),
  subjects: t.Array(t.String(), { description: 'Array of NATS subjects to subscribe to' }),
  mode: t.Optional(TriggerModeSchema),
  error_handler_path: t.Optional(
    t.String({
      description:
        'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
    }),
  ),
  error_handler_args: t.Optional(ScriptArgsSchema),
  retry: t.Optional(RetrySchema),
  permissioned_as: t.Optional(
    t.String({
      description:
        'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
    }),
  ),
  preserve_permissioned_as: t.Optional(
    t.Boolean({
      description:
        "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
    }),
  ),
  labels: t.Optional(t.Array(t.String())),
})

export const EditNatsTriggerSchema = t.Object({
  nats_resource_path: t.String({
    description: 'Path to the NATS resource containing connection configuration',
  }),
  use_jetstream: t.Boolean({
    description: 'If true, uses NATS JetStream for durable message delivery',
  }),
  stream_name: t.Optional(
    t.Union([
      t.String({ description: 'JetStream stream name (required when use_jetstream is true)' }),
      t.Null(),
    ]),
  ),
  consumer_name: t.Optional(
    t.Union([
      t.String({ description: 'JetStream consumer name (required when use_jetstream is true)' }),
      t.Null(),
    ]),
  ),
  subjects: t.Array(t.String(), { description: 'Array of NATS subjects to subscribe to' }),
  path: t.String({
    description:
      'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
  }),
  script_path: t.String({
    description: 'Path to the script or flow to execute when a message is received',
  }),
  is_flow: t.Boolean({
    description: 'True if script_path points to a flow, false if it points to a script',
  }),
  error_handler_path: t.Optional(
    t.String({
      description:
        'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
    }),
  ),
  error_handler_args: t.Optional(ScriptArgsSchema),
  retry: t.Optional(RetrySchema),
  permissioned_as: t.Optional(
    t.String({
      description:
        'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
    }),
  ),
  preserve_permissioned_as: t.Optional(
    t.Boolean({
      description:
        "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
    }),
  ),
  labels: t.Optional(t.Array(t.String())),
})

export const EmailTriggerSchema = TriggerExtraPropertySchema

export const NewEmailTriggerSchema = t.Object({
  path: t.String(),
  script_path: t.String(),
  local_part: t.String(),
  workspaced_local_part: t.Optional(t.Boolean()),
  is_flow: t.Boolean(),
  error_handler_path: t.Optional(t.String()),
  error_handler_args: t.Optional(ScriptArgsSchema),
  retry: t.Optional(RetrySchema),
  mode: t.Optional(TriggerModeSchema),
  permissioned_as: t.Optional(
    t.String({
      description:
        'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
    }),
  ),
  preserve_permissioned_as: t.Optional(
    t.Boolean({
      description:
        "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
    }),
  ),
  labels: t.Optional(t.Array(t.String())),
})

export const EditEmailTriggerSchema = t.Object({
  path: t.String(),
  script_path: t.String(),
  local_part: t.Optional(t.String()),
  workspaced_local_part: t.Optional(t.Boolean()),
  is_flow: t.Boolean(),
  error_handler_path: t.Optional(t.String()),
  error_handler_args: t.Optional(ScriptArgsSchema),
  retry: t.Optional(RetrySchema),
  permissioned_as: t.Optional(
    t.String({
      description:
        'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
    }),
  ),
  preserve_permissioned_as: t.Optional(
    t.Boolean({
      description:
        "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
    }),
  ),
  labels: t.Optional(t.Array(t.String())),
})

export const AccessReasonSchema = t.Object({
  type: t.UnionEnum(['own', 'group_path', 'user', 'group', 'folder'], { default: undefined }),
  group: t.Optional(t.String()),
  folder: t.Optional(t.String()),
  write: t.Optional(t.Boolean()),
})

export const PrincipalAccessSchema = t.Object({
  principal: t.String(),
  is_admin: t.Boolean(),
  groups: t.Array(t.String()),
  folders: t.Array(
    t.Object({
      name: t.String(),
      write: t.Boolean(),
      owner: t.Boolean(),
      via: t.Array(t.String(), {
        description: 'the `u/<user>` or `g/<group>` grants on the folder that reach the principal',
      }),
    }),
  ),
  items: t.Array(
    t.Object({
      kind: t.String(),
      path: t.String(),
      write: t.Boolean(),
      reasons: t.Array(AccessReasonSchema),
    }),
  ),
})

export const GroupSchema = t.Object({
  name: t.String(),
  summary: t.Optional(t.String()),
  members: t.Optional(t.Array(t.String())),
  extra_perms: t.Optional(t.Record(t.String(), t.Boolean())),
})

export const InstanceGroupSchema = t.Object({
  name: t.String(),
  summary: t.Optional(t.String()),
  emails: t.Optional(t.Array(t.String())),
  instance_role: t.Optional(
    t.Union([t.UnionEnum(['superadmin', 'devops'], { default: undefined }), t.Null()]),
  ),
  external_id: t.Optional(
    t.Union([
      t.String({
        description:
          'IdP group this group is linked to; its membership then follows the SSO groups claim',
      }),
      t.Null(),
    ]),
  ),
  scim_managed: t.Optional(
    t.Boolean({ description: 'Provisioned by SCIM, which then owns external_id' }),
  ),
})

export const WorkspaceInfoSchema = t.Object({
  workspace_id: t.Optional(t.String()),
  workspace_name: t.Optional(t.String()),
  role: t.Optional(t.String()),
})

export const InstanceGroupWithWorkspacesSchema = t.Object({
  name: t.String(),
  summary: t.Optional(t.String()),
  emails: t.Optional(t.Array(t.String())),
  instance_role: t.Optional(
    t.Union([t.UnionEnum(['superadmin', 'devops'], { default: undefined }), t.Null()]),
  ),
  external_id: t.Optional(
    t.Union([
      t.String({
        description:
          'IdP group this group is linked to; its membership then follows the SSO groups claim',
      }),
      t.Null(),
    ]),
  ),
  scim_managed: t.Optional(
    t.Boolean({ description: 'Provisioned by SCIM, which then owns external_id' }),
  ),
  workspaces: t.Optional(t.Array(WorkspaceInfoSchema)),
})

export const FolderDefaultPermissionedAsSchema = t.Array(
  t.Object({
    path_glob: t.String({
      description:
        'Glob pattern evaluated against the item path *relative* to the folder root (e.g. "jobs/**" matches every item whose full path is `f/<folder>/jobs/...`). Supports `*`, `**`, `?`, `[abc]`, `{a,b}`.\n',
    }),
    permissioned_as: t.String({
      description:
        'Target identity the matched item should be permissioned as. Must be `u/<username>`, `g/<groupname>`, or an email that exists in this workspace.\n',
    }),
  }),
  {
    description:
      'Ordered list of rules applied at create-time when admins or `wm_deployers` members deploy items in this folder. The first rule whose `path_glob` matches the item path (relative to the folder root) wins, and its `permissioned_as` is used as the default.\n',
  },
)

export const FolderSchema = t.Object({
  name: t.String(),
  display_name: t.Optional(t.String()),
  owners: t.Array(t.String()),
  extra_perms: t.Record(t.String(), t.Boolean()),
  summary: t.Optional(t.String()),
  created_by: t.Optional(t.String()),
  edited_at: t.Optional(t.Date()),
  default_permissioned_as: t.Optional(FolderDefaultPermissionedAsSchema),
  labels: t.Optional(
    t.Array(t.String(), {
      description:
        'Labels set on the folder. Items inside the folder inherit them, exposed as `inherited_labels` on scripts and flows and stamped into job labels at run time.\n',
    }),
  ),
})

export const RunnableStatsSchema = t.Object(
  {
    workspace_id: t.String(),
    runnable_path: t.String({
      description:
        'path of the script or flow step; `<adhoc>` gathers previews and other runs without a stable path',
    }),
    worker_group: t.String(),
    job_count: t.Integer({ maximum: 9007199254740991 }),
    total_duration_ms: t.Integer({ maximum: 9007199254740991 }),
    max_memory_peak: t.Integer({
      maximum: 9007199254740991,
      description: 'highest peak memory of a job, in kB',
    }),
    sum_memory_peak: t.Integer({
      maximum: 9007199254740991,
      description: 'sum of the peak memory of the jobs that have one, in kB',
    }),
    memory_sample_count: t.Integer({
      maximum: 9007199254740991,
      description: 'number of jobs that have a peak memory reading',
    }),
    total_cpu_ms: t.Integer({ maximum: 9007199254740991 }),
  },
  {
    description:
      "Resource usage of the jobs of one runnable on one worker group. Memory and CPU are only known for jobs run as a subprocess; memory is the peak of the job's main process.\n",
  },
)

export const WorkerJobCountsSchema = t.Object({
  executed: t.Integer({ maximum: 9007199254740991 }),
  failed: t.Integer({ maximum: 9007199254740991 }),
})

export const WorkerPingSchema = t.Object({
  worker: t.String(),
  worker_instance: t.String(),
  last_ping: t.Optional(t.Number()),
  started_at: t.Date(),
  ip: t.String(),
  jobs_executed: t.Integer({ maximum: 9007199254740991 }),
  custom_tags: t.Optional(t.Array(t.String())),
  worker_group: t.String(),
  wm_version: t.String(),
  last_job_id: t.Optional(t.String()),
  last_job_workspace_id: t.Optional(t.String()),
  occupancy_rate: t.Optional(t.Number()),
  occupancy_rate_15s: t.Optional(t.Number()),
  occupancy_rate_5m: t.Optional(t.Number()),
  occupancy_rate_30m: t.Optional(t.Number()),
  memory: t.Optional(t.Number()),
  vcpus: t.Optional(t.Number()),
  memory_usage: t.Optional(t.Number()),
  wm_memory_usage: t.Optional(t.Number()),
  job_isolation: t.Optional(t.String()),
  native_mode: t.Optional(t.Boolean()),
  draining: t.Optional(
    t.Boolean({
      description: 'the worker received its shutdown signal and exits once its current job is done',
    }),
  ),
  job_stats: t.Optional(
    t.Object(
      {
        total: WorkerJobCountsSchema,
        last_24h: WorkerJobCountsSchema,
        last_100: WorkerJobCountsSchema,
      },
      {
        description:
          "script and flow-step jobs this worker ran and how many of them failed, over its whole life, the last 24 hours and its last 100 jobs. A flow's own outcome is not counted, since its failure is that of a step already counted on the worker that ran it. Canceled jobs count as executed, not failed.",
      },
    ),
  ),
})

export const OperatorSettingsSchema = t.Union([
  t.Object({
    runs: t.Boolean({ description: 'Whether operators can view runs' }),
    schedules: t.Boolean({ description: 'Whether operators can view schedules' }),
    resources: t.Boolean({ description: 'Whether operators can view resources' }),
    variables: t.Boolean({ description: 'Whether operators can view variables' }),
    assets: t.Boolean({ description: 'Whether operators can view assets' }),
    audit_logs: t.Boolean({ description: 'Whether operators can view audit logs' }),
    triggers: t.Boolean({ description: 'Whether operators can view triggers' }),
    groups: t.Boolean({ description: 'Whether operators can view groups page' }),
    folders: t.Boolean({ description: 'Whether operators can view folders page' }),
    workers: t.Boolean({ description: 'Whether operators can view workers page' }),
    builder_flows: t.Optional(
      t.Boolean({
        description:
          'Whether operators can compose flows out of existing runnables (consumes a full seat). Omitting the field leaves the stored value unchanged.',
      }),
    ),
    builder_apps: t.Optional(
      t.Boolean({
        description:
          'Whether operators can compose full-code apps out of existing runnables (consumes a full seat). Omitting the field leaves the stored value unchanged.',
      }),
    ),
    manage_schedules: t.Optional(
      t.Boolean({
        description:
          'Whether operators can create, edit and delete schedules. Granted unless withdrawn; omitting the field leaves the stored value unchanged.',
      }),
    ),
    manage_triggers: t.Optional(
      t.Boolean({
        description:
          'Whether operators can create, edit and delete triggers. Granted unless withdrawn; omitting the field leaves the stored value unchanged.',
      }),
    ),
  }),
  t.Null(),
])

export const AuthorLevelSchema = t.UnionEnum(['none', 'compose', 'full'], {
  description:
    "How much of a kind of runnable a role may author. `compose` assembles already-deployed runnables with no code of one's own.",
  default: undefined,
})

export const RoleVisibilitySchema = t.Object(
  {
    runs: t.Boolean(),
    schedules: t.Boolean(),
    resources: t.Boolean(),
    variables: t.Boolean(),
    assets: t.Boolean(),
    triggers: t.Boolean(),
    audit_logs: t.Boolean(),
    groups: t.Boolean(),
    folders: t.Boolean(),
    workers: t.Boolean(),
  },
  { description: 'Pages a role sees. Not enforced.' },
)

export const RoleCapabilitiesSchema = t.Object({
  code: t.Boolean({
    description:
      "Author scripts and run code of one's own (previews, dependency jobs, dynamic selects, resolving jobs, data table migrations). Required by `full` flows or apps. Previews also need `run`.",
  }),
  flows: AuthorLevelSchema,
  apps: AuthorLevelSchema,
  manage_schedules: t.Boolean(),
  manage_triggers: t.Boolean(),
  run: t.Boolean({
    description:
      'Start runs of scripts, flows and AI agents (by path, hash or version, restarts, previews, MCP run tools). Without it a role is view-only. Schedules and triggers keep their own rights; resuming a suspended step is not a run.',
  }),
  fork: t.Boolean({ description: 'Fork the workspace.' }),
  visibility: RoleVisibilitySchema,
})

export const UserWorkspaceListSchema = t.Object({
  email: t.String(),
  workspaces: t.Array(
    t.Object({
      id: t.String(),
      name: t.String(),
      username: t.String(),
      color: t.String(),
      operator_settings: t.Optional(OperatorSettingsSchema),
      parent_workspace_id: t.Optional(t.Union([t.String(), t.Null()])),
      is_dev_workspace: t.Boolean(),
      dev_workspace_label: t.Optional(
        t.Union([
          t.String({
            description:
              "Environment label of the dev workspace, e.g. 'dev' or 'staging'; null defaults to 'dev'",
          }),
          t.Null(),
        ]),
      ),
      created_by: t.Optional(t.Union([t.String(), t.Null()])),
      disabled: t.Boolean(),
      is_service_account: t.Optional(
        t.Boolean({ description: 'Whether this membership is a service account.' }),
      ),
      role: t.String({ description: "The member's workspace role." }),
      capabilities: RoleCapabilitiesSchema,
    }),
  ),
})

export const WorkspaceWebhookEventTypeSchema = t.UnionEnum(
  [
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
  ],
  { description: 'the `type` of a workspace webhook message', default: undefined },
)

export const CreateWorkspaceSchema = t.Object({
  id: t.String(),
  name: t.String(),
  username: t.Optional(t.String()),
  color: t.Optional(t.String()),
  error_handler_fallback_to_instance_alerts: t.Optional(
    t.Boolean({
      description:
        'Report failed jobs to the instance critical alert channels when no workspace error handler is set. Not available on cloud or on fork workspaces.',
      default: false,
    }),
  ),
})

export const CreateWorkspaceForkSchema = t.Object({
  id: t.String(),
  name: t.String(),
  color: t.Optional(t.String()),
  forked_datatables: t.Optional(
    t.Array(
      t.Object({
        name: t.String({ description: 'Datatable name' }),
        new_dbname: t.String({ description: 'New database name for the fork' }),
        fork_behavior: t.Optional(
          t.UnionEnum(['schema_only', 'schema_and_data'], {
            description:
              'What the fork request copies into `new_dbname`, which it creates — with the owners and grants of a data table under roles. This server refuses an entry without it; servers predating it expect `new_dbname` created and filled beforehand.',
            default: undefined,
          }),
        ),
      }),
    ),
  ),
  shared_ducklakes: t.Optional(
    t.Array(t.String(), {
      description:
        "Lake names the fork SHARES with the parent (reads and writes the parent's lake directly). Every lake not listed gets the default isolated fork namespace with read-defer to the parent.",
    }),
  ),
  shared_storages: t.Optional(
    t.Array(t.String(), {
      description:
        "Workspace storages the fork SHARES with the parent (`_default_` for the primary one): it reads and writes the parent's objects directly. Every storage not listed is isolated: the fork writes under its own prefix and reads through to the parent's objects.",
    }),
  ),
  is_dev_workspace: t.Optional(
    t.Boolean({
      description:
        'Create the fork as a persistent dev workspace (id not required to carry the wm-fork- prefix; at most one per parent)',
    }),
  ),
  lock_prod_deploy: t.Optional(
    t.Boolean({
      description:
        'When creating a dev workspace, lock the parent (prod) against direct deployment',
    }),
  ),
  lock_prod_forking: t.Optional(
    t.Boolean({ description: 'When creating a dev workspace, prevent forking the parent (prod)' }),
  ),
  copy_members: t.Optional(
    t.Boolean({
      description:
        "Copy the parent's members (users + group memberships) into the fork so the team can work in it",
    }),
  ),
  dev_workspace_label: t.Optional(
    t.UnionEnum(['dev', 'qa', 'test', 'uat', 'staging', 'demo', 'sandbox', 'preprod'], {
      description:
        "Environment label for the dev workspace: its badge text and the branch it deploys to. Ignored for non-dev forks. Omitted defaults to 'dev'",
      default: undefined,
    }),
  ),
})

export const WorkspaceSchema = t.Object({
  id: t.String(),
  name: t.String(),
  owner: t.String(),
  domain: t.Optional(t.String()),
  color: t.Optional(t.String()),
  parent_workspace_id: t.Optional(t.Union([t.String(), t.Null()])),
  deleted: t.Optional(t.Boolean({ description: 'Archived (soft-deleted) workspace' })),
  is_dev_workspace: t.Optional(t.Boolean()),
  dev_workspace_label: t.Optional(
    t.Union([
      t.String({
        description:
          "Environment label of the dev workspace, e.g. 'dev' or 'staging'; null defaults to 'dev'",
      }),
      t.Null(),
    ]),
  ),
})

export const DependencyMapSchema = t.Object({
  workspace_id: t.Optional(t.Union([t.String(), t.Null()])),
  importer_path: t.Optional(t.Union([t.String(), t.Null()])),
  importer_kind: t.Optional(t.Union([t.String(), t.Null()])),
  imported_path: t.Optional(t.Union([t.String(), t.Null()])),
  importer_node_id: t.Optional(t.Union([t.String(), t.Null()])),
})

export const DependencyDependentSchema = t.Object({
  importer_path: t.String(),
  importer_kind: t.UnionEnum(['script', 'flow', 'app'], { default: undefined }),
  importer_node_ids: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
})

export const DependentsAmountSchema = t.Object({
  imported_path: t.String(),
  count: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
})

export const WorkspaceInviteSchema = t.Object({
  workspace_id: t.String(),
  email: t.String(),
  is_admin: t.Boolean(),
  operator: t.Boolean(),
  role: t.String({ description: 'The workspace role the invite grants.' }),
  parent_workspace_id: t.Optional(t.Union([t.String(), t.Null()])),
})

export const GlobalUserInfoSchema = t.Object({
  email: t.String(),
  login_type: t.UnionEnum(['password', 'github', 'service_account', 'pending_oauth'], {
    default: undefined,
  }),
  super_admin: t.Boolean(),
  devops: t.Optional(t.Boolean()),
  verified: t.Boolean(),
  name: t.Optional(t.String()),
  company: t.Optional(t.String()),
  username: t.Optional(t.String()),
  operator_only: t.Optional(t.Boolean()),
  is_workspace_admin: t.Optional(
    t.Boolean({
      description:
        'Populated only for service accounts. True if the service account has workspace admin in its (single) workspace.',
    }),
  ),
  first_time_user: t.Boolean(),
  role_source: t.UnionEnum(['manual', 'instance_group', 'service_account'], { default: undefined }),
  disabled: t.Boolean(),
  workspace_id: t.Optional(t.String()),
})

export const ExtraPermsSchema = t.Record(t.String(), t.Boolean())

export const FlowMetadataSchema = t.Object({
  workspace_id: t.Optional(t.String()),
  path: t.String(),
  edited_by: t.String(),
  edited_at: t.Date(),
  archived: t.Boolean(),
  extra_perms: ExtraPermsSchema,
  starred: t.Optional(t.Boolean()),
  draft_only: t.Optional(t.Boolean()),
  tag: t.Optional(t.String()),
  ws_error_handler_muted: t.Optional(t.Boolean()),
  priority: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  dedicated_worker: t.Optional(t.Boolean()),
  timeout: t.Optional(t.Number()),
  visible_to_runner_only: t.Optional(t.Boolean()),
  on_behalf_of_email: t.Optional(t.String()),
  on_behalf_of: t.Optional(
    t.String({
      description:
        'Authorization identity the runnable runs as: u/{username}, g/{group}, or a bare email when the username is itself email-shaped. The only stored half of the identity; on_behalf_of_email is derived from it.',
    }),
  ),
  labels: t.Optional(t.Array(t.String(), { default: [] })),
  job_token_scopes: t.Optional(
    t.Union([
      t.Array(t.String(), {
        description:
          'Scopes the token of every job of this runnable is restricted to (domain:action[:resource], e.g. oidc:write). Jobs it starts, flow steps and AI agent tools inherit the restriction. Unset, the job token carries the full permissions of the identity the job runs as; an empty list leaves it no API access beyond its own job.',
      }),
      t.Null(),
    ]),
  ),
  inherited_labels: t.Optional(
    t.Array(t.String(), {
      description:
        'Labels inherited from the parent folder, computed at read time. Read-only — edit them on the folder.\n',
    }),
  ),
})

export const FlowSchema = t.Intersect([
  OpenFlowSchema,
  FlowMetadataSchema,
  t.Object({ lock_error_logs: t.Optional(t.String()), version_id: t.Optional(t.Number()) }),
])

export const OpenFlowWPathSchema = t.Intersect([
  OpenFlowSchema,
  t.Object({
    path: t.String(),
    tag: t.Optional(t.String()),
    ws_error_handler_muted: t.Optional(t.Boolean()),
    priority: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    dedicated_worker: t.Optional(t.Boolean()),
    timeout: t.Optional(t.Number()),
    visible_to_runner_only: t.Optional(t.Boolean()),
    on_behalf_of_email: t.Optional(t.String()),
    on_behalf_of: t.Optional(
      t.String({
        description:
          'Authorization identity to run as: u/{username}, g/{group}, or a bare email when the username is itself email-shaped. Supply this or on_behalf_of_email; when only the address is given it is resolved to the account it names, and an address naming nobody is rejected. A pair that disagrees is rejected.',
      }),
    ),
    preserve_on_behalf_of: t.Optional(
      t.Boolean({
        description:
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original on_behalf_of_email / on_behalf_of pair instead of overwriting it with the caller's own identity.",
      }),
    ),
    labels: t.Optional(t.Array(t.String())),
    job_token_scopes: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description:
            'Scopes the token of every job of this runnable is restricted to (domain:action[:resource], e.g. oidc:write). Jobs it starts, flow steps and AI agent tools inherit the restriction. Unset, the job token carries the full permissions of the identity the job runs as; an empty list leaves it no API access beyond its own job. Omitting the field keeps the deployed value; null clears it.',
        }),
        t.Null(),
      ]),
    ),
  }),
])

export const EditFlowSchema = t.Intersect([
  OpenFlowSchema,
  t.Object({
    path: t.Optional(t.String()),
    tag: t.Optional(t.String()),
    ws_error_handler_muted: t.Optional(t.Boolean()),
    priority: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    dedicated_worker: t.Optional(t.Boolean()),
    timeout: t.Optional(t.Number()),
    visible_to_runner_only: t.Optional(t.Boolean()),
    on_behalf_of_email: t.Optional(t.String()),
    on_behalf_of: t.Optional(
      t.String({
        description:
          'Authorization identity to run as: u/{username}, g/{group}, or a bare email when the username is itself email-shaped. Supply this or on_behalf_of_email; when only the address is given it is resolved to the account it names, and an address naming nobody is rejected. A pair that disagrees is rejected.',
      }),
    ),
    preserve_on_behalf_of: t.Optional(
      t.Boolean({
        description:
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original on_behalf_of_email / on_behalf_of pair instead of overwriting it with the caller's own identity.",
      }),
    ),
    labels: t.Optional(t.Array(t.String())),
    job_token_scopes: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description:
            'Scopes the token of every job of this runnable is restricted to (domain:action[:resource], e.g. oidc:write). Jobs it starts, flow steps and AI agent tools inherit the restriction. Unset, the job token carries the full permissions of the identity the job runs as; an empty list leaves it no API access beyond its own job. Omitting the field keeps the deployed value; null clears it.',
        }),
        t.Null(),
      ]),
    ),
  }),
])

export const RestartedFromSchema = t.Recursive((Self) =>
  t.Object({
    flow_job_id: t.Optional(t.String({ format: 'uuid' })),
    step_id: t.Optional(t.String()),
    branch_or_iteration_n: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          '0-based iteration index for ForLoop / branch index for BranchAll. Iterations 0..n-1 are preserved; iteration n is restarted.',
      }),
    ),
    flow_version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    branch_chosen: t.Optional(
      t.Object(
        {
          type: t.Optional(t.UnionEnum(['default', 'branch'], { default: undefined })),
          branch: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        },
        {
          description:
            'For BranchOne nested restart — the branch that was originally chosen, used to lock branch evaluation.',
        },
      ),
    ),
    nested: t.Optional(Self),
    failed_only: t.Optional(
      t.Boolean({
        description:
          'For a parallel for-loop or branch-all at `step_id`, keep the iterations (branches) that succeeded and rerun only the others.',
      }),
    ),
    from_failed_step: t.Optional(
      t.Boolean({
        description:
          'With `failed_only`, resume each failed iteration (branch) at the step where it failed rather than rerunning it from its first step.',
      }),
    ),
  }),
)

export const FlowPreviewSchema = t.Object({
  value: FlowValueSchema,
  path: t.Optional(t.String()),
  args: ScriptArgsSchema,
  tag: t.Optional(t.String()),
  restarted_from: t.Optional(RestartedFromSchema),
  temp_script_refs: t.Optional(
    t.Union([
      t.Record(t.String(), t.String(), {
        description:
          'Map of relative-import script path -> temp storage hash, propagated to each flow step so inline-script relative imports resolve from not-yet-deployed local content instead of the deployed script',
      }),
      t.Null(),
    ]),
  ),
  on_behalf_of: t.Optional(
    t.Union([
      t.String({
        description:
          'Run the preview as this identity (an email, `u/<username>` or `g/<group>`) instead of the caller. Naming anyone other than yourself requires being an admin or a member of wm_deployers.',
      }),
      t.Null(),
    ]),
  ),
})

export const PolicySchema = t.Object({
  triggerables: t.Optional(t.Record(t.String(), t.Object({}))),
  triggerables_v2: t.Optional(t.Record(t.String(), t.Object({}))),
  s3_inputs: t.Optional(t.Array(t.Object({}))),
  allowed_s3_keys: t.Optional(
    t.Array(t.Object({ s3_path: t.Optional(t.String()), resource: t.Optional(t.String()) })),
  ),
  execution_mode: t.Optional(
    t.UnionEnum(['viewer', 'publisher', 'guest', 'anonymous'], {
      description:
        "Who may open the app, and who its runnables execute as. Optional, and what omitting it means depends on the operation: creating an app defaults it to `publisher` (runs on behalf of the app's publisher and requires an authenticated viewer), while updating one keeps the mode the app is already deployed under. Neither `anonymous`, which makes the app publicly executable, nor `guest`, which opens it to anyone the identity provider authenticates, is ever assumed. Widening an app to `guest` is gated by the `RestrictGuestAppDeployment` protection rule",
      default: undefined,
    }),
  ),
  on_behalf_of: t.Optional(
    t.String({
      description:
        "The user or group the app runs as in anonymous or publisher mode (e.g. 'u/admin' or 'g/mygroup'). The authority for the app's identity.",
    }),
  ),
  on_behalf_of_email: t.Optional(
    t.String({
      description:
        'Address of `on_behalf_of`, written through from it on every save and returned as stored. Optional; when absent it is derived from `on_behalf_of`. Sending it is optional too; it must name the same account as `on_behalf_of`, and a pair that disagrees is rejected.',
    }),
  ),
  sandbox: t.Optional(
    t.Boolean({
      description:
        "Publisher opt-in to app sandbox isolation (alpha). When true the app is isolated from each viewer's Windmill session. When false/absent the app runs same-origin with the session of viewers who are members of the app's workspace; anonymous viewers and everyone else always get the isolated render.\n",
    }),
  ),
  frontend_sdk_scopes: t.Optional(
    t.Array(t.String(), {
      description:
        "Raw apps: author-declared scopes for the frontend SDK token. Takes effect only when `sandbox` is also true — an unsandboxed bundle runs with the viewer's own session, so no token is advertised or minted for it and this list stays inert. On a sandboxed app a non-empty list lets viewers mint (after consenting) a short-lived token carrying their own identity restricted to these scopes, handed to the app bundle so `windmill-client` calls run as the viewer. Must be a subset of the server's curated allowlist (jobs:run, jobs:read, users:read, resources:read, variables:read, flow_conversations:read, flow_conversations:write). Every such token can call whoami without consent, whether `users:read` is declared or not.\n",
    }),
  ),
})

export const ListableAppSchema = t.Object({
  id: t.Integer({ maximum: 9007199254740991 }),
  workspace_id: t.String(),
  path: t.String(),
  summary: t.String(),
  version: t.Integer({ maximum: 9007199254740991 }),
  extra_perms: t.Record(t.String(), t.Boolean()),
  starred: t.Optional(t.Boolean()),
  edited_at: t.Date(),
  execution_mode: t.UnionEnum(['viewer', 'publisher', 'guest', 'anonymous'], {
    default: undefined,
  }),
  raw_app: t.Optional(t.Boolean()),
  labels: t.Optional(t.Array(t.String(), { default: [] })),
  is_draft: t.Optional(
    t.Boolean({
      description:
        'True when the authed user has a draft for this app — either no\ndeployed row exists at this path (draft-only) or the user has\nsaved a per-user draft on top of the deployed row.\n',
    }),
  ),
  draft_only: t.Optional(
    t.Boolean({
      description: 'No deployed counterpart exists at this path — the draft is the whole item.',
    }),
  ),
  draft_path: t.Optional(
    t.String({
      description:
        "User-typed path the editor has staged but not yet deployed.\nSourced from the draft JSON's `draft_path` field (the editor\nonly writes it when the typed path differs from the deployed\none). Lets the home list render the meaningful name instead of\nthe autogenerated `u/{user}/draft_{uuid}` URL path. Omitted\nwhen unchanged.\n",
    }),
  ),
  draft_users: t.Optional(
    t.Array(t.Object({ username: t.Optional(t.Union([t.String(), t.Null()])) }), {
      description:
        "Workspace users (including the authed user, and the legacy\nNULL-email row if any) who have a per-user draft at this\npath. Drives the home page's user-avatar circles inside the\nDraft badge. Omitted when no drafts exist.\n",
    }),
  ),
  inherited_labels: t.Optional(
    t.Array(t.String(), {
      description:
        'Labels inherited from the parent folder, computed at read time. Read-only — edit them on the folder.\n',
    }),
  ),
})

export const ScopeDefinitionSchema = t.Object({
  value: t.String(),
  label: t.String(),
  description: t.Optional(t.Union([t.String(), t.Null()])),
  requires_resource_path: t.Boolean(),
})

export const TokenAdminRelianceSchema = t.Object({
  workspace_id: t.String(),
  username: t.String({ description: "the caller's username in the workspace" }),
  folders: t.Array(t.String(), {
    description:
      'folders within the scopes the caller cannot read, or write to when `folders_write` (first 50)',
  }),
  folders_total: t.Integer({ maximum: 9007199254740991 }),
  folders_write: t.Boolean({
    description:
      'the folders are ones the caller cannot write to (the token can change items),\nrather than ones they cannot read\n',
  }),
  other_users_items: t.Integer({
    maximum: 9007199254740991,
    description: "items under other users' paths not shared with the caller",
  }),
  assets: t.Array(
    t.Object({
      runnable_kind: t.String(),
      runnable_path: t.String(),
      kind: t.String(),
      path: t.String(),
    }),
    { description: 'resources the runnables named by the scopes reference' },
  ),
  admin_only: t.Array(t.String(), { description: 'admin-only actions the scopes allow' }),
})

export const TokenWorkspaceAccessSchema = t.Object({
  workspace_id: t.String(),
  usable: t.Boolean({ description: 'whether the token is accepted in this workspace at all' }),
  is_admin: t.Optional(t.Boolean()),
  is_operator: t.Optional(t.Boolean()),
  groups: t.Optional(t.Array(t.String())),
  folders: t.Optional(
    t.Array(t.Object({ name: t.String(), write: t.Boolean(), owner: t.Boolean() })),
  ),
})

export const TokenRouteCheckSchema = t.Object({
  method: t.String(),
  path: t.String(),
  allowed: t.Boolean(),
  reason: t.Optional(
    t.String({ description: 'why the route layer refuses the token, when it does' }),
  ),
})

export const TokenIntrospectionSchema = t.Object({
  kind: t.UnionEnum(['session', 'api_token', 'jwt', 'external', 'superadmin_secret'], {
    default: undefined,
  }),
  email: t.String(),
  username: t.String(),
  label: t.Optional(t.String()),
  token_prefix: t.Optional(t.String()),
  created_at: t.Optional(t.Date()),
  expiration: t.Optional(t.Date()),
  workspace_id: t.Optional(
    t.String({
      description: 'the one workspace the token is bound to; absent when it is not bound',
    }),
  ),
  workspace_ids: t.Optional(
    t.Array(t.String(), {
      description: 'the workspaces a signed token is bound to, when it names several',
    }),
  ),
  scopes: t.Optional(t.Array(t.String(), { description: 'absent when the token is unrestricted' })),
  read_only: t.Boolean(),
  admin_withheld: t.Boolean({
    description:
      "the token does not carry its owner's workspace admin rights; the rights it does hold\nin a workspace are in `workspace`\n",
  }),
  super_admin: t.Boolean({
    description:
      'whether the token reaches superadmin routes: its owner is a superadmin, and it is\nneither a job token nor one that withholds those rights\n',
  }),
  allowed_ips: t.Optional(t.Array(t.String())),
  job_id: t.Optional(t.String({ format: 'uuid' })),
  workspace: t.Optional(TokenWorkspaceAccessSchema),
  route: t.Optional(TokenRouteCheckSchema),
})

export const ScopeDomainSchema = t.Object({
  name: t.String(),
  description: t.Optional(t.Union([t.String(), t.Null()])),
  scopes: t.Array(ScopeDefinitionSchema),
})

export const ListableRawAppSchema = t.Object({
  workspace_id: t.String(),
  path: t.String(),
  summary: t.String(),
  extra_perms: t.Record(t.String(), t.Boolean()),
  starred: t.Optional(t.Boolean()),
  version: t.Number(),
  edited_at: t.Date(),
  labels: t.Optional(t.Array(t.String(), { default: [] })),
  inherited_labels: t.Optional(
    t.Array(t.String(), {
      description:
        'Labels inherited from the parent folder, computed at read time. Read-only — edit them on the folder.\n',
    }),
  ),
})

export const AppWithLastVersionSchema = t.Object({
  id: t.Integer({ maximum: 9007199254740991 }),
  workspace_id: t.String(),
  path: t.String(),
  summary: t.String(),
  versions: t.Array(t.Integer({ maximum: 9007199254740991 })),
  created_by: t.String(),
  created_at: t.Date(),
  value: t.Unknown(),
  policy: PolicySchema,
  execution_mode: t.UnionEnum(['viewer', 'publisher', 'anonymous'], { default: undefined }),
  extra_perms: t.Record(t.String(), t.Boolean()),
  custom_path: t.Optional(t.String()),
  raw_app: t.Boolean(),
  bundle_secret: t.Optional(t.String()),
  labels: t.Optional(t.Array(t.String(), { default: [] })),
})

export const AppDeployedSchema = t.Object(
  {
    path: t.String({
      description: 'Where the app now lives, which differs from the request path on a rename.',
    }),
    version: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  },
  {
    description:
      'What a deploy of an existing app answers with. `version` is the one this call wrote, which is what an editor pins as the fork base of the draft it starts next: reading the head back afterwards cannot tell it from a deploy that landed beside it. A metadata-only update writes none and reports the head it kept.',
  },
)

export const AppHistorySchema = t.Object({
  version: t.Integer({ maximum: 9007199254740991 }),
  deployment_msg: t.Optional(t.String()),
  created_at: t.Optional(t.Date()),
  created_by: t.Optional(t.String()),
})

export const EmbedTokenResponseSchema = t.Object({
  token: t.Optional(
    t.Union([
      t.String({
        description:
          'Scoped token for the app. For sandboxed low-code apps this is the embed token handed to the opaque iframe. For a raw app it is the viewer-scoped frontend SDK token, returned only when the app is sandboxed, its policy declares frontend_sdk_scopes, and the request carries sdk_consent=true. Absent for anonymous viewers and whenever no token is needed.\n',
      }),
      t.Null(),
    ]),
  ),
  expiration: t.Optional(
    t.Union([t.Date({ description: 'Expiration of the embed token.' }), t.Null()]),
  ),
  raw_app: t.Boolean({
    description:
      'Raw apps render single-iframe and skip the opaque-viewer indirection and the embed token entirely. A sandboxed one may still carry a token here: the viewer-scoped frontend SDK token, which is a different credential from the low-code embed token.\n',
  }),
  sandbox: t.Boolean({
    description:
      "Whether the viewer must render the app isolated, because the publisher opted in or because the viewer is not a member of the app's workspace. When false the viewer runs the app same-origin with its full session.",
  }),
  app_path: t.Optional(
    t.Union([
      t.String({
        description:
          "The resolved app path; the embedder uses it to scope the app's backing localStorage per app.",
      }),
      t.Null(),
    ]),
  ),
  workspace_id: t.Optional(
    t.Union([
      t.String({
        description:
          "The resolved workspace; pairs with app_path so apps at the same path in different workspaces don't share a localStorage store.",
      }),
      t.Null(),
    ]),
  ),
  sdk_scopes: t.Optional(
    t.Union([
      t.Array(t.String(), {
        description:
          'Sandboxed raw apps: scopes the app policy declares for the frontend SDK token. Null when the app is unsandboxed, however the policy reads. The viewer renders these in the permission prompt; token stays absent until the endpoint is re-called with sdk_consent=true.\n',
      }),
      t.Null(),
    ]),
  ),
  viewer_email: t.Optional(
    t.Union([
      t.String({
        description:
          'The caller\'s own email, returned alongside sdk_scopes so the viewer can key its stored "do not ask again" per person.\n',
      }),
      t.Null(),
    ]),
  ),
})

export const FlowVersionSchema = t.Object({
  id: t.Integer({ maximum: 9007199254740991 }),
  created_at: t.Date(),
  deployment_msg: t.Optional(t.String()),
  created_by: t.Optional(t.String()),
})

export const SlackTokenSchema = t.Object({
  access_token: t.String(),
  team: t.Optional(t.Object({ id: t.String(), name: t.String() })),
})

export const TokenResponseSchema = t.Object({
  access_token: t.String(),
  expires_in: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  refresh_token: t.Optional(t.String()),
  scope: t.Optional(t.Array(t.String())),
  grant_type: t.Optional(t.String()),
  resource_fields: t.Optional(
    t.Record(t.String(), t.Unknown(), {
      description:
        "Resource fields the provider's `connect_fields` picked on connect (Salesforce's instance_url, Docusign's account_id and base_uri, QuickBooks' realmId), for the connect dialog to prefill.\n",
    }),
  ),
})

export const HubScriptKindSchema = t.UnionEnum(['script', 'failure', 'trigger', 'approval'], {
  default: undefined,
})

export const PolarsClientKwargsSchema = t.Object({ region_name: t.String() })

export const DbtWarehousesSchema = t.Record(
  t.String(),
  t.Object({ resource_path: t.String(), target: t.Optional(t.String()) }),
  {
    description:
      'Warehouses a dbt project may run against, by name. `main` is the one a project gets when its descriptor names none. Each entry points at a resource; it never holds credentials.',
  },
)

export const DbtWarehouseConnectionSchema = t.Object({
  value: t.Unknown(),
  target: t.Optional(t.String()),
  resource_type: t.Optional(
    t.String({
      description:
        'decides whether the value is translated into a profiles.yml target or already is one',
    }),
  ),
})

export const S3PermissionRuleSchema = t.Object({ pattern: t.String(), allow: t.String() })

export const LargeFileStorageSchema = t.Object({
  type: t.Optional(
    t.UnionEnum(
      ['S3Storage', 'AzureBlobStorage', 'AzureWorkloadIdentity', 'S3AwsOidc', 'GoogleCloudStorage'],
      { default: undefined },
    ),
  ),
  s3_resource_path: t.Optional(t.String()),
  azure_blob_resource_path: t.Optional(t.String()),
  gcs_resource_path: t.Optional(t.String()),
  public_resource: t.Optional(t.Boolean()),
  advanced_permissions: t.Optional(t.Array(S3PermissionRuleSchema)),
  secondary_storage: t.Optional(
    t.Record(
      t.String(),
      t.Object({
        type: t.Optional(
          t.UnionEnum(
            [
              'S3Storage',
              'AzureBlobStorage',
              'AzureWorkloadIdentity',
              'S3AwsOidc',
              'GoogleCloudStorage',
            ],
            { default: undefined },
          ),
        ),
        s3_resource_path: t.Optional(t.String()),
        azure_blob_resource_path: t.Optional(t.String()),
        gcs_resource_path: t.Optional(t.String()),
        public_resource: t.Optional(t.Boolean()),
      }),
    ),
  ),
})

export const DucklakeSettingsSchema = t.Object({
  ducklakes: t.Record(
    t.String(),
    t.Object({
      catalog: t.Object({
        resource_type: t.UnionEnum(['postgresql', 'mysql', 'instance', 'external_instance'], {
          default: undefined,
        }),
        resource_path: t.Optional(t.String()),
      }),
      storage: t.Object({ storage: t.Optional(t.String()), path: t.String() }),
      extra_args: t.Optional(t.String()),
      fork_behavior: t.Optional(
        t.UnionEnum(['isolated', 'shared'], {
          description:
            'Fork workspaces only - how this lake behaves in the fork, stamped at fork creation. Absent = isolated (fork-scoped namespace + read-defer to parent).',
          default: undefined,
        }),
      ),
      maintenance: t.Optional(
        t.Object(
          {
            enabled: t.Boolean(),
            schedule: t.Optional(
              t.String({
                description:
                  'cron cadence (v2, UTC); defaults to daily at 03h with a per-lake minute offset',
              }),
            ),
            retention_days: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description:
                  'snapshot retention window in days (default 7); time-travel older than this stops working',
              }),
            ),
            compaction: t.Optional(
              t.Boolean({ description: 'merge adjacent small parquet files (default true)' }),
            ),
            orphan_cleanup: t.Optional(
              t.Boolean({
                description:
                  'delete orphaned files older than max(retention, 1 day) (default true)',
              }),
            ),
          },
          {
            description:
              'Scheduled maintenance (enterprise) - snapshot expiry, adjacent-file compaction and orphaned-file cleanup, run as a managed per-lake schedule',
          },
        ),
      ),
    }),
  ),
})

export const DataTableSettingsSchema = t.Object({
  datatables: t.Record(
    t.String(),
    t.Object({
      database: t.Optional(
        t.Object(
          {
            resource_type: t.UnionEnum(['postgresql', 'instance', 'external_instance'], {
              default: undefined,
            }),
            resource_path: t.Optional(t.String()),
          },
          {
            description:
              "Set on an entry that owns its database. Absent on a fork's entry, which points at another workspace's data table instead.",
          },
        ),
      ),
      reference: t.Optional(
        t.Object(
          { workspace_id: t.String(), datatable: t.String() },
          {
            description:
              'The workspace and data table that govern this one. Server-owned: written by fork creation, and carried across a settings save whatever the request says.',
          },
        ),
      ),
      governed_by: t.Optional(
        t.Object(
          { workspace_id: t.String(), datatable: t.String() },
          {
            description:
              'On a clone, the data table it was copied from, whose roles it takes. Server-owned like `reference`.',
          },
        ),
      ),
      migrations_enabled: t.Optional(
        t.Boolean({
          description: 'Whether the SQL migrations feature is opted in for this data table',
        }),
      ),
      forked_from: t.Optional(
        t.Object(
          { schema: t.Optional(t.Object({}, { description: 'Schema snapshot at fork time' })) },
          { description: 'Fork origin info with schema snapshot' },
        ),
      ),
    }),
  ),
})

export const DatatableMigrationSchema = t.Object({
  datatable: t.String(),
  timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  name: t.String(),
  code_up: t.String(),
  code_down: t.Optional(t.String()),
})

export const DatatableMigrationWithStatusSchema = t.Object({
  timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  name: t.String(),
  code_up: t.String(),
  code_down: t.Optional(t.String()),
  status: t.UnionEnum(['ran', 'not_run', 'unknown'], { default: undefined }),
  schemas: t.Optional(
    t.Array(t.String(), {
      description:
        'the schemas its `-- schemas` annotation declares; absent when it applies to the whole database',
    }),
  ),
  blocked_by: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'when not run, the earliest pending migration that must be applied first; when run, the latest applied migration that must be rolled back first',
    }),
  ),
})

export const DataTableSchemaSchema = t.Object({
  datatable_name: t.String(),
  schemas: t.Record(
    t.String(),
    t.Record(
      t.String(),
      t.Record(
        t.String(),
        t.String({ description: "Compact type: 'type[?][=default]' where ? means nullable" }),
        { description: 'Columns in this table' },
      ),
      { description: 'Tables in this schema' },
    ),
    {
      description:
        "Hierarchical schema: schema_name -> table_name -> column_name -> compact_type (e.g. 'int4', 'text?', 'int4?=0')",
    },
  ),
  error: t.Optional(t.String()),
})

export const DataTableTablesSchema = t.Object({
  datatable_name: t.String(),
  schemas: t.Record(t.String(), t.Array(t.String()), {
    description: 'Hierarchical metadata: schema_name -> table_names',
  }),
  error: t.Optional(t.String()),
  instance: t.Boolean({
    description:
      'on the instance database, the only kind that can be under roles or have its access edited',
  }),
  permissioned: t.Boolean(),
  usable_roles: t.Array(t.String(), {
    description: 'the roles the caller may connect as, by name; empty when not under roles',
  }),
  default_role: t.String(),
  can_create_schema: t.Boolean({
    description: 'whether the role the listing connected as may create schemas',
  }),
  creatable_schemas: t.Array(t.String(), {
    description: 'the schemas the role the listing connected as may create in',
  }),
  migrations_enabled: t.Boolean({
    description:
      'whether its schema is kept as versioned migrations, which a change made with plain SQL would bypass',
  }),
})

export const DataTableTableSchemaSchema = t.Object({
  datatable_name: t.String(),
  schema_name: t.String(),
  table_name: t.String(),
  columns: t.Record(
    t.String(),
    t.String({ description: "Compact type: 'type[?][=default]' where ? means nullable" }),
    { description: 'Columns in this table: column_name -> compact_type' },
  ),
})

export const DynamicInputDataSchema = t.Object({
  entrypoint_function: t.String({
    description: 'Name of the function to execute for dynamic select',
  }),
  args: t.Optional(t.Object({}, { description: 'Arguments to pass to the function' })),
  runnable_ref: t.Union([
    t.Object({
      source: t.Literal('deployed'),
      path: t.String({ description: 'Path to the deployed script or flow' }),
      runnable_kind: RunnableKindSchema,
    }),
    t.Object({
      source: t.Literal('inline'),
      code: t.String({ description: 'Code content for inline execution' }),
      language: t.Optional(ScriptLangSchema),
    }),
  ]),
})

export const WindmillLargeFileSchema = t.Object({ s3: t.String() })

export const StorageFolderSchema = t.Object({
  prefix: t.String({ description: "Full key prefix of the folder, ending with '/'" }),
  name: t.String({ description: "Last path segment, without the trailing '/'" }),
})

export const StorageFileSchema = t.Object({
  key: t.String(),
  name: t.String(),
  size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  last_modified: t.Optional(t.String()),
})

export const WindmillFileMetadataSchema = t.Object({
  mime_type: t.Optional(t.String()),
  size_in_bytes: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  last_modified: t.Optional(t.Date()),
  expires: t.Optional(t.Date()),
  version_id: t.Optional(t.String()),
})

export const WindmillFilePreviewSchema = t.Object({
  msg: t.Optional(t.String()),
  content: t.Optional(t.String()),
  content_type: t.UnionEnum(['RawText', 'Csv', 'Parquet', 'Unknown'], { default: undefined }),
})

export const S3ResourceSchema = t.Object({
  bucket: t.String(),
  region: t.String(),
  endPoint: t.String(),
  useSSL: t.Boolean(),
  accessKey: t.Optional(t.String()),
  secretKey: t.Optional(t.String()),
  pathStyle: t.Boolean(),
})

export const AutoPullModeSchema = t.UnionEnum(['auto', 'webhook', 'polling'], {
  default: undefined,
})

export const AutoPullStatusSchema = t.Object({
  synced_sha: t.Optional(t.String()),
  at: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  job_id: t.Optional(t.String({ format: 'uuid' })),
  success: t.Boolean(),
  error: t.Optional(t.String()),
})

export const AutoPullSettingsSchema = t.Object({
  enabled: t.Boolean(),
  mode: t.Optional(AutoPullModeSchema),
  poll_interval_s: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  sync_forks: t.Optional(t.Boolean()),
  webhook_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  webhook_secret: t.Optional(t.String()),
  webhook_url: t.Optional(t.String()),
  webhook_error: t.Optional(t.String()),
  webhook_verified_id: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The webhook_id a delivery from the host last arrived for. Polling relaxes to about every 10 minutes only while it matches webhook_id. Set by the server.',
    }),
  ),
  last_synced_sha: t.Optional(t.Record(t.String(), t.String())),
  last_pull_status: t.Optional(AutoPullStatusSchema),
  enabled_by: t.Optional(
    t.String({
      description:
        'Email of the admin automatic pulls apply changes as. Set by the server when the settings are saved.',
    }),
  ),
})

export const GitCredentialStatusSchema = t.Object(
  {
    provider: t.Literal('gitlab'),
    token_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    expires_at: t.Optional(t.Date({ description: 'absent for a non-expiring token' })),
    scopes: t.Optional(t.Array(t.String())),
    rotatable: t.Boolean({ description: 'whether this workspace renews the credential itself' }),
    checked_at: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    error: t.Optional(t.String()),
  },
  { description: "server-owned, what the repo's own credential reports about itself" },
)

export const GitRepositorySettingsSchema = t.Object({
  script_path: t.Optional(t.String()),
  git_repo_resource_path: t.String(),
  use_individual_branch: t.Optional(t.Boolean()),
  group_by_folder: t.Optional(t.Boolean()),
  collapsed: t.Optional(t.Boolean()),
  settings: t.Optional(
    t.Object({
      include_path: t.Optional(t.Array(t.String())),
      include_type: t.Optional(t.Array(GitSyncObjectTypeSchema)),
      exclude_path: t.Optional(t.Array(t.String())),
      extra_include_path: t.Optional(t.Array(t.String())),
    }),
  ),
  exclude_types_override: t.Optional(t.Array(GitSyncObjectTypeSchema)),
  auto_pull: t.Optional(AutoPullSettingsSchema),
  promotion_open_prs: t.Optional(t.Boolean()),
  fork_open_prs: t.Optional(t.Boolean()),
  ai_review_prs: t.Optional(
    t.Boolean({
      description: "review every pull request against the tracked branch with the workspace's AI",
    }),
  ),
  open_pr_error: t.Optional(
    t.String({
      description: 'server-owned, last failure opening a PR for a deploy branch of this repo',
    }),
  ),
  credential: t.Optional(GitCredentialStatusSchema),
})

export const WorkspaceGitSyncSettingsSchema = t.Object({
  repositories: t.Optional(t.Array(GitRepositorySettingsSchema)),
})

export const WorkspaceDeployUISettingsSchema = t.Object({
  include_path: t.Optional(t.Array(t.String())),
  include_type: t.Optional(t.Array(GitSyncObjectTypeSchema)),
})

export const RemoteDeployTargetSchema = t.Object({
  base_url: t.String({ description: 'root URL of the remote Windmill instance, without /api' }),
  workspace_id: t.String({ description: 'workspace on the remote instance that deploys land in' }),
})

export const RemoteDeployConnectionSchema = t.Object({
  remote_email: t.String({ description: 'identity the stored token has on the remote instance' }),
  proxy_key: t.String({
    description:
      'goes in every proxy URL, `/w/{workspace}/remote_deploy/proxy/{proxy_key}/{route}`',
  }),
  connected_at: t.Date(),
})

export const RemoteDeployStatusSchema = t.Object({
  target: t.Optional(RemoteDeployTargetSchema),
  connection: t.Optional(RemoteDeployConnectionSchema),
})

export const WorkspaceDefaultScriptsSchema = t.Object({
  order: t.Optional(t.Array(t.String())),
  hidden: t.Optional(t.Array(t.String())),
  default_script_content: t.Optional(t.Record(t.String(), t.String())),
})

export const GitlabProjectSchema = t.Object(
  {
    path_with_namespace: t.String({
      description: "nested group path plus project name, which is also GitLab's project id",
    }),
    http_url_to_repo: t.String(),
    default_branch: t.Optional(t.String()),
  },
  { description: 'a GitLab project a token can sync, as the resource form needs it' },
)

export const MetricMetadataSchema = t.Object({ id: t.String(), name: t.Optional(t.String()) })

export const ScalarMetricSchema = t.Object({ metric_id: t.Optional(t.String()), value: t.Number() })

export const MetricDataPointSchema = t.Object({ timestamp: t.Date(), value: t.Number() })

export const TimeseriesMetricSchema = t.Object({
  metric_id: t.Optional(t.String()),
  values: t.Array(MetricDataPointSchema),
})

export const RawScriptForDependenciesSchema = t.Object({
  raw_code: t.String(),
  path: t.String(),
  language: ScriptLangSchema,
})

export const ConcurrencyGroupSchema = t.Object({
  concurrency_key: t.String(),
  total_running: t.Number(),
})

export const ExtendedJobsSchema = t.Object({
  jobs: t.Array(JobSchema),
  obscured_jobs: t.Array(ObscuredJobSchema),
  omitted_obscured_jobs: t.Optional(
    t.Boolean({
      description: 'Obscured jobs omitted for security because of too specific filtering',
    }),
  ),
})

export const ExportedUserSchema = t.Object({
  email: t.String(),
  password_hash: t.Optional(t.String()),
  super_admin: t.Boolean(),
  verified: t.Boolean(),
  name: t.Optional(t.String()),
  company: t.Optional(t.String()),
  first_time_user: t.Boolean(),
  username: t.Optional(t.String()),
})

export const GlobalSettingSchema = t.Object({ name: t.String(), value: t.Unknown() })

export const InstanceConfigSchema = t.Object(
  {
    global_settings: t.Optional(
      t.Object(
        {},
        {
          description:
            'Global settings keyed by setting name. Known fields include base_url, license_key, retention_period_secs, smtp_settings, otel, etc. Unknown fields are preserved as-is.\n',
        },
      ),
    ),
    worker_configs: t.Optional(
      t.Record(t.String(), t.Object({}), {
        description:
          'Worker group configurations keyed by group name (e.g. "default", "gpu"). Each value contains worker_tags, init_bash, autoscaling, etc.\n',
      }),
    ),
  },
  {
    description:
      'Unified instance configuration combining global settings and worker group configs',
  },
)

export const ConfigSchema = t.Object({ name: t.String(), config: t.Optional(t.Object({})) })

export const ExportedInstanceGroupSchema = t.Object({
  name: t.String(),
  summary: t.Optional(t.String()),
  emails: t.Optional(t.Array(t.String())),
  id: t.Optional(t.String()),
  scim_display_name: t.Optional(t.String()),
  external_id: t.Optional(t.String()),
  instance_role: t.Optional(
    t.Union([t.UnionEnum(['superadmin', 'devops'], { default: undefined }), t.Null()]),
  ),
})

export const JobSearchHitSchema = t.Object({ dancer: t.Optional(t.String()) })

export const LogSearchHitSchema = t.Object({
  ts: t.Date({ description: 'timestamp of the log line itself, not of the file containing it' }),
  host: t.String(),
  level: t.UnionEnum(['TRACE', 'DEBUG', 'INFO', 'WARN', 'ERROR'], { default: undefined }),
  target: t.Optional(
    t.Union([t.String({ description: 'the tracing target that emitted the line' }), t.Null()]),
  ),
  message: t.String(),
  file_path: t.String({ description: 'the log file the line came from' }),
  line_no: t.Integer({
    maximum: 9007199254740991,
    description: 'offset of the line within its file',
  }),
})

export const AutoscalingEventSchema = t.Object({
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  worker_group: t.Optional(t.String()),
  event_type: t.Optional(t.String()),
  desired_workers: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  reason: t.Optional(t.String()),
  applied_at: t.Optional(t.Date()),
})

export const AutoscalingDecisionSchema = t.Object({
  recorded_at: t.Date(),
  worker_count: t.Integer({ maximum: 9007199254740991 }),
  occupancy_rate_15s: t.Optional(t.Union([t.Number(), t.Null()])),
  occupancy_rate_5m: t.Optional(t.Union([t.Number(), t.Null()])),
  occupancy_rate_30m: t.Optional(t.Union([t.Number(), t.Null()])),
  jobs_waiting: t.Record(t.String(), t.Integer({ maximum: 9007199254740991 })),
  decision: t.String(),
})

export const AutoscalingDiagnosticsSchema = t.Object({
  recording_until: t.Optional(t.Union([t.Date(), t.Null()])),
  recording_started_by: t.Optional(t.Union([t.String(), t.Null()])),
  decision_count: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  decisions: t.Array(AutoscalingDecisionSchema),
})

export const CriticalAlertSchema = t.Object({
  id: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Unique identifier for the alert' }),
  ),
  alert_type: t.Optional(t.String({ description: 'Type of alert (e.g., critical_error)' })),
  message: t.Optional(t.String({ description: 'The message content of the alert' })),
  created_at: t.Optional(t.Date({ description: 'Time when the alert was created' })),
  acknowledged: t.Optional(
    t.Union([
      t.Boolean({
        description: 'Acknowledgment status of the alert, can be true, false, or null if not set',
      }),
      t.Null(),
    ]),
  ),
  workspace_id: t.Optional(
    t.Union([
      t.String({ description: 'Workspace id if the alert is in the scope of a workspace' }),
      t.Null(),
    ]),
  ),
})

export const CaptureTriggerKindSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const CaptureSchema = t.Object({
  trigger_kind: CaptureTriggerKindSchema,
  main_args: t.Unknown(),
  preprocessor_args: t.Unknown(),
  id: t.Integer({ maximum: 9007199254740991 }),
  created_at: t.Date(),
})

export const CaptureConfigSchema = t.Object({
  trigger_config: t.Optional(t.Unknown()),
  trigger_kind: CaptureTriggerKindSchema,
  error: t.Optional(t.String()),
  last_server_ping: t.Optional(t.Date()),
})

export const RoleCapabilitiesPatchSchema = t.Object(
  {
    code: t.Optional(t.Boolean()),
    flows: t.Optional(AuthorLevelSchema),
    apps: t.Optional(AuthorLevelSchema),
    manage_schedules: t.Optional(t.Boolean()),
    manage_triggers: t.Optional(t.Boolean()),
    run: t.Optional(t.Boolean()),
    fork: t.Optional(t.Boolean()),
    visibility: t.Optional(t.Record(t.String(), t.Boolean())),
  },
  { description: 'A partial RoleCapabilities; an unset key falls through to the layer below.' },
)

export const RoleDefinitionSchema = t.Object(
  {
    name: t.String(),
    label: t.Optional(t.String()),
    capabilities: t.Optional(RoleCapabilitiesPatchSchema),
  },
  { description: 'One entry of the `workspace_roles` instance setting.' },
)

export const RoleOverrideSchema = t.Object({
  label: t.Optional(t.String()),
  capabilities: t.Optional(RoleCapabilitiesPatchSchema),
})

export const RoleOverridesSchema = t.Record(t.String(), RoleOverrideSchema, {
  description:
    "A workspace's overrides keyed by role name; a name the instance does not define adds a workspace-only role (EE).",
})

export const EffectiveRoleSchema = t.Object({
  name: t.String(),
  label: t.String(),
  capabilities: RoleCapabilitiesSchema,
  source: t.UnionEnum(['instance', 'workspace'], { default: undefined }),
  overridden: t.Boolean(),
})

export const WorkspaceRolesSchema = t.Object({
  roles: t.Array(EffectiveRoleSchema),
  overrides: RoleOverridesSchema,
  custom_roles_enabled: t.Boolean({
    description: 'Whether this workspace may add roles of its own.',
  }),
  my_role: t.Optional(t.Union([t.String(), t.Null()])),
  my_capabilities: RoleCapabilitiesSchema,
})

export const DeployEventKindSchema = t.UnionEnum(['write', 'delete', 'rename_from'], {
  description:
    'What a deploy event did to the path it is recorded against: `write` (the path holds an item\nafter the event), `delete` (it does not), or `rename_from` (the path was vacated by a rename\nto another path). Create and update are not distinguished. Omitted when no such event has\nbeen recorded for that side, which counts as no evidence.\n',
  default: undefined,
})

export const DeployEventOriginSchema = t.UnionEnum(['authored', 'sync'], {
  description:
    'Who caused a deploy event: `authored` (written in that workspace by the requester) or `sync`\n(applied there by a git-sync pull or a workspace-to-workspace deploy). Only an authored\nremoval is evidence that the workspace dropped the item on purpose. Omitted when no such\nevent has been recorded for that side.\n',
  default: undefined,
})

export const WorkspaceItemDiffSchema = t.Object({
  kind: t.UnionEnum(
    [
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
    ],
    { description: 'Type of the item', default: undefined },
  ),
  path: t.String({ description: 'Path of the item in the workspace' }),
  ahead: t.Integer({
    maximum: 9007199254740991,
    description: 'Number of versions source is ahead of target',
  }),
  behind: t.Integer({
    maximum: 9007199254740991,
    description: 'Number of versions source is behind target',
  }),
  has_changes: t.Boolean({ description: 'Whether the item has any differences' }),
  exists_in_source: t.Boolean({ description: 'If the item exists in the source workspace' }),
  exists_in_fork: t.Boolean({ description: 'If the item exists in the fork workspace' }),
  fork_last_event_kind: t.Optional(DeployEventKindSchema),
  fork_last_event_origin: t.Optional(DeployEventOriginSchema),
  source_last_event_kind: t.Optional(DeployEventKindSchema),
  source_last_event_origin: t.Optional(DeployEventOriginSchema),
})

export const CompareSummarySchema = t.Object({
  total_diffs: t.Integer({
    maximum: 9007199254740991,
    description: 'Total number of items with differences',
  }),
  total_ahead: t.Integer({
    maximum: 9007199254740991,
    description: 'Total number of ahead changes',
  }),
  total_behind: t.Integer({
    maximum: 9007199254740991,
    description: 'Total number of behind changes',
  }),
  scripts_changed: t.Integer({
    maximum: 9007199254740991,
    description: 'Number of scripts with differences',
  }),
  flows_changed: t.Integer({
    maximum: 9007199254740991,
    description: 'Number of flows with differences',
  }),
  apps_changed: t.Integer({
    maximum: 9007199254740991,
    description: 'Number of apps with differences',
  }),
  resources_changed: t.Integer({
    maximum: 9007199254740991,
    description: 'Number of resources with differences',
  }),
  variables_changed: t.Integer({
    maximum: 9007199254740991,
    description: 'Number of variables with differences',
  }),
  resource_types_changed: t.Integer({
    maximum: 9007199254740991,
    description: 'Number of resource types with differences',
  }),
  folders_changed: t.Integer({
    maximum: 9007199254740991,
    description: 'Number of folders with differences',
  }),
  schedules_changed: t.Integer({
    maximum: 9007199254740991,
    description: 'Number of schedules with differences',
  }),
  triggers_changed: t.Integer({
    maximum: 9007199254740991,
    description: 'Number of triggers with differences (sum across all trigger kinds)',
  }),
  datatable_migrations_changed: t.Integer({
    maximum: 9007199254740991,
    description: 'Number of data table migrations with differences',
  }),
  conflicts: t.Integer({
    maximum: 9007199254740991,
    description: 'Number of items that are both ahead and behind (conflicts)',
  }),
})

export const HiddenItemSchema = t.Object({
  kind: t.String({ description: 'Type of the hidden item' }),
  path: t.String({ description: 'Path of the hidden item' }),
})

export const HiddenItemsSummarySchema = t.Object({
  total: t.Integer({
    maximum: 9007199254740991,
    description: 'Total number of hidden items on this side',
  }),
  by_kind: t.Record(t.String(), t.Integer({ maximum: 9007199254740991 }), {
    description: 'Count of hidden items keyed by item kind (always populated)',
  }),
  items: t.Array(HiddenItemSchema, {
    description:
      'Kind and path of each hidden item; only populated when the caller is an admin of the relevant side (empty otherwise)',
  }),
})

export const WorkspaceComparisonSchema = t.Object({
  all_ahead_items_visible: t.Boolean({
    description: 'All items with changes ahead are visible by the user of the request.',
  }),
  all_behind_items_visible: t.Boolean({
    description: 'All items with changes behind are visible by the user of the request.',
  }),
  skipped_comparison: t.Boolean({
    description:
      'Whether the comparison was skipped. This happens with old forks that where not being kept track of',
  }),
  diffs: t.Array(WorkspaceItemDiffSchema, {
    description: 'List of differences found between workspaces',
  }),
  summary: CompareSummarySchema,
  hidden_ahead: HiddenItemsSummarySchema,
  hidden_behind: HiddenItemsSummarySchema,
  full_scan_at: t.Optional(
    t.Date({
      description:
        'For a pair outside the fork lineage, when its candidate set was last seeded by an explicit full scan. Absent when the pair has never been scanned (an empty `diffs` then says nothing about whether the workspaces agree) or when the pair is a lineage pair, which the tally keeps current.',
    }),
  ),
})

export const ChannelInfoSchema = t.Object({
  channel_id: t.String({
    example: '19:channel123@thread.tacv2',
    description: 'The unique identifier of the channel',
  }),
  channel_name: t.String({ example: 'General', description: 'The display name of the channel' }),
  tenant_id: t.String({
    example: '12345678-1234-1234-1234-123456789012',
    description: 'The Microsoft Teams tenant identifier',
  }),
  service_url: t.String({
    example: 'https://smba.trafficmanager.net/amer/12345678-1234-1234-1234-123456789012/',
    description: 'The service URL for the channel',
  }),
})

export const TeamInfoSchema = t.Object({
  team_id: t.String({
    example: '19:abc123def456@thread.tacv2',
    description: 'The unique identifier of the Microsoft Teams team',
  }),
  team_name: t.String({
    example: 'Engineering Team',
    description: 'The display name of the Microsoft Teams team',
  }),
  channels: t.Array(ChannelInfoSchema, { description: 'List of channels within the team' }),
})

export const GithubInstallationsSchema = t.Array(
  t.Object({
    workspace_id: t.Optional(t.String()),
    installation_id: t.Number(),
    account_id: t.String(),
    repositories: t.Array(t.Object({ name: t.String(), url: t.String() })),
    total_count: t.Number({
      description: 'Total number of repositories available for this installation',
    }),
    per_page: t.Number({ description: 'Number of repositories loaded per page' }),
    error: t.Optional(t.String({ description: 'Error message if token retrieval failed' })),
    github_base_url: t.Optional(
      t.Union([
        t.String({
          description: 'Set for self-managed (GHES) installs. Cloud installs omit this field.',
        }),
        t.Null(),
      ]),
    ),
    provisioned_by_admin: t.Optional(
      t.Boolean({
        description:
          'True when the installation was assigned by the instance super-admin from instance settings. Workspace admins cannot remove these.',
      }),
    ),
  }),
)

export const WorkspaceGithubInstallationSchema = t.Object({
  account_id: t.String(),
  installation_id: t.Number(),
})

export const S3ObjectSchema = t.Object({
  s3: t.String(),
  filename: t.Optional(t.String()),
  storage: t.Optional(t.String()),
  presigned: t.Optional(t.String()),
})

export const TeamsChannelSchema = t.Object({
  team_id: t.String({ minLength: 1, description: 'Microsoft Teams team ID' }),
  team_name: t.String({ minLength: 1, description: 'Microsoft Teams team name' }),
  channel_id: t.String({ minLength: 1, description: 'Microsoft Teams channel ID' }),
  channel_name: t.String({ minLength: 1, description: 'Microsoft Teams channel name' }),
})

export const AssetProgressSchema = t.Object({
  asset_kind: AssetKindSchema,
  asset_path: t.String(),
  status: t.UnionEnum(['running', 'materialized', 'failed'], { default: undefined }),
  row_count: t.Optional(
    t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
  ),
  error: t.Optional(t.Union([t.String(), t.Null()])),
})

export const MaterializedPartitionSchema = t.Object({
  asset_kind: AssetKindSchema,
  asset_path: t.String(),
  partition: t.String(),
  status: t.UnionEnum(['running', 'materialized', 'failed'], { default: undefined }),
  snapshot_id: t.Optional(
    t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
  ),
  row_count: t.Optional(
    t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
  ),
  job_id: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
  materialized_at: t.Date(),
  error: t.Optional(t.Union([t.String(), t.Null()])),
})

export const PartitionsInRangeSchema = t.Object({
  producer_path: t.String({
    description:
      'the pipeline script that materializes the asset (managed `// materialize` target, or a partitioned writer using the SDK helpers) — the runnable a backfill launches',
  }),
  partition_kind: t.UnionEnum(['daily', 'hourly', 'weekly', 'monthly', 'dynamic'], {
    default: undefined,
  }),
  partitions: t.Array(
    t.Object({
      partition: t.String(),
      status: t.UnionEnum(['missing', 'running', 'materialized', 'failed'], { default: undefined }),
    }),
  ),
})

export const AssetSchemaVersionSchema = t.Object({
  version: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  columns: t.Array(t.Object({ name: t.String(), type: t.String() })),
  snapshot_id: t.Optional(
    t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
  ),
  job_id: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
  captured_at: t.Date(),
})

export const AssetSchema = t.Object({ path: t.String(), kind: AssetKindSchema })

export const DataMetricSchema = t.Object(
  {
    script_path: t.String({
      description: 'The declaring script, and the path reads are authorized against',
    }),
    table_path: t.String({
      description:
        'Canonical scheme-less DuckLake path, `<lake>/<schema>.<table>` (schema defaults to `main`)',
    }),
    kind: t.UnionEnum(['measure', 'dimension'], { default: undefined }),
    name: t.String(),
    expr: t.String(),
    filter: t.Optional(
      t.String({ description: "Row predicate from a measure's trailing `where`" }),
    ),
  },
  {
    description:
      "One `// measure` or `// dimension` declaration, as catalogued from the\nscript that materializes the table. `expr` and `filter` are the author's\nown SQL: a reader renders a measure as `expr` plus, when `filter` is set,\na trailing `FILTER (WHERE filter)`.\n",
  },
)

export const ContractWarningSchema = t.Object(
  {
    kind: t.UnionEnum(
      [
        'missing_column',
        'missing_lineage_source',
        'missing_relationship_column',
        'relationship_type_mismatch',
        'missing_measure_column',
        'missing_dimension_column',
        'non_aggregate_measure',
        'suppressed',
      ],
      { default: undefined },
    ),
    asset_path: t.String(),
    column: t.Optional(t.String()),
    expected_type: t.Optional(t.String()),
    found_type: t.Optional(t.String()),
    schema_version: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    captured_at: t.Optional(t.Date()),
    message: t.String(),
  },
  {
    description:
      "One save-time schema-contract warning: a consumer reference that does\nnot match the referenced asset's latest captured schema.\n`schema_version`/`captured_at` identify the capture the check ran\nagainst (as-of the producer's last run, not its latest save).\n",
  },
)

export const VolumeSchema = t.Object({
  name: t.String(),
  size_bytes: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  file_count: t.Integer({ maximum: 9007199254740991 }),
  created_at: t.Date(),
  created_by: t.String(),
  updated_at: t.Optional(t.Union([t.Date(), t.Null()])),
  last_used_at: t.Optional(t.Union([t.Date(), t.Null()])),
  extra_perms: t.Optional(t.Object({})),
})

export const ProtectionRuleKindSchema = t.UnionEnum(
  [
    'DisableDirectDeployment',
    'DisableWorkspaceForking',
    'RestrictDeployToDeployers',
    'RestrictAnonymousAppDeployment',
    'RestrictPublicRunSharing',
    'RestrictGuestAppDeployment',
    'RequireIsolatedForks',
    'RequireSso',
  ],
  { default: undefined },
)

export const ProtectionRulesSchema = t.Array(ProtectionRuleKindSchema, {
  description: 'Configuration of protection restrictions',
})

export const RuleBypasserGroupsSchema = t.Array(t.String(), {
  description: 'Groups that can bypass this ruleset',
})

export const RuleBypasserUsersSchema = t.Array(t.String(), {
  description: 'Users that can bypass this ruleset',
})

export const ForkRoleMappingSchema = t.Record(t.String(), t.String(), {
  description:
    'Role a member of this workspace gets in a fork of it, keyed by the role it holds here. Unmapped roles carry over unchanged; where two rulesets map the same role, the first by name wins. On update, omitting it leaves the stored mapping unchanged.',
})

export const ProtectionRulesetSchema = t.Object(
  {
    name: t.String({
      example: 'Production Protection',
      description: 'Unique name for the protection rule',
    }),
    workspace_id: t.Optional(t.String()),
    rules: ProtectionRulesSchema,
    bypass_groups: RuleBypasserGroupsSchema,
    bypass_users: RuleBypasserUsersSchema,
    fork_role_mapping: t.Optional(ForkRoleMappingSchema),
  },
  { description: 'A workspace protection rule defining restrictions and bypass permissions' },
)

export const GuestEntrySchema = t.Object(
  { workspace_id: t.String(), app_path: t.String() },
  { description: 'What a signed-out visitor needs to start a guest sign-in.' },
)

export const DeploymentRequestEligibleDeployerSchema = t.Object({
  username: t.String(),
  email: t.String(),
  is_admin: t.Boolean(),
})

export const DeploymentRequestAssigneeSchema = t.Object({ username: t.String(), email: t.String() })

export const DeploymentRequestCommentSchema = t.Object({
  id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  parent_id: t.Optional(
    t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
  ),
  author: t.String(),
  author_email: t.String(),
  body: t.String(),
  anchor_kind: t.Optional(t.Union([t.String(), t.Null()])),
  anchor_path: t.Optional(t.Union([t.String(), t.Null()])),
  obsolete: t.Boolean(),
  created_at: t.Date(),
})

export const DeploymentRequestSchema = t.Object({
  id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  source_workspace_id: t.String(),
  fork_workspace_id: t.String(),
  requested_by: t.String(),
  requested_by_email: t.String(),
  requested_at: t.Date(),
  assignees: t.Array(DeploymentRequestAssigneeSchema),
  comments: t.Array(DeploymentRequestCommentSchema),
})

export const QuotaInfoSchema = t.Object({
  used: t.Integer({ maximum: 9007199254740991 }),
  limit: t.Integer({ maximum: 9007199254740991 }),
  prunable: t.Integer({ maximum: 9007199254740991 }),
})

export const NativeServiceNameSchema = t.UnionEnum(['nextcloud', 'google', 'github'], {
  default: undefined,
})

export const NativeTriggerSchema = t.Object(
  {
    external_id: t.String({ description: 'The unique identifier from the external service' }),
    workspace_id: t.String({ description: 'The workspace this trigger belongs to' }),
    service_name: NativeServiceNameSchema,
    script_path: t.String({ description: 'The path to the script or flow that will be triggered' }),
    is_flow: t.Boolean({
      description: 'Whether the trigger targets a flow (true) or a script (false)',
    }),
    service_config: t.Object(
      {},
      { description: 'Configuration for the trigger including event_type and service_config' },
    ),
    error: t.Optional(
      t.Union([
        t.String({ description: 'Error message if the trigger is in an error state' }),
        t.Null(),
      ]),
    ),
    summary: t.Optional(
      t.Union([t.String({ description: 'Short summary to be displayed when listed' }), t.Null()]),
    ),
    enabled: t.Boolean({ description: 'Whether the trigger starts a job when it fires' }),
    connection_path: t.Optional(
      t.Union([
        t.String({
          description: 'Path of the connection the trigger acts through on the external service',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'A native trigger stored in Windmill' },
)

export const NativeTriggerWithExternalSchema = t.Object(
  {
    external_id: t.String({ description: 'The unique identifier from the external service' }),
    workspace_id: t.String({ description: 'The workspace this trigger belongs to' }),
    service_name: NativeServiceNameSchema,
    script_path: t.String({ description: 'The path to the script or flow that will be triggered' }),
    is_flow: t.Boolean({
      description: 'Whether the trigger targets a flow (true) or a script (false)',
    }),
    service_config: t.Object(
      {},
      { description: 'Configuration for the trigger including event_type and service_config' },
    ),
    error: t.Optional(
      t.Union([
        t.String({ description: 'Error message if the trigger is in an error state' }),
        t.Null(),
      ]),
    ),
    summary: t.Optional(
      t.Union([t.String({ description: 'Short summary to be displayed when listed' }), t.Null()]),
    ),
    enabled: t.Boolean({ description: 'Whether the trigger starts a job when it fires' }),
    connection_path: t.Optional(
      t.Union([
        t.String({
          description: 'Path of the connection the trigger acts through on the external service',
        }),
        t.Null(),
      ]),
    ),
    external_data: t.Union([
      t.Object(
        {},
        {
          description:
            'Configuration data from the external service. Null when the service has no such API, or when it could not be read — see external_error.',
        },
      ),
      t.Null(),
    ]),
    external_error: t.Optional(
      t.Union([
        t.String({
          description:
            'Why the external service configuration could not be read. When set, external_data is null and the configuration Windmill stored is returned instead.',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'Full trigger response containing both Windmill data and external service data' },
)

export const WorkspaceOAuthConfigSchema = t.Object({
  client_id: t.String({ description: 'The OAuth client ID for the workspace' }),
  client_secret: t.String({ description: 'The OAuth client secret for the workspace' }),
  base_url: t.String({ format: 'uri', description: 'The base URL of the workspace' }),
  redirect_uri: t.Optional(
    t.String({
      format: 'uri',
      description:
        'The redirect URI registered on the OAuth app. Absent for an app saved before it was stored, which uses the workspace settings page.',
    }),
  ),
})

export const WorkspaceIntegrationsSchema = t.Object({
  service_name: NativeServiceNameSchema,
  oauth_data: t.Optional(WorkspaceOAuthConfigSchema),
})

export const WebhookRequestTypeSchema = t.UnionEnum(['async', 'sync'], {
  description: 'The type of webhook request (define possible values here)',
  default: undefined,
})

export const WebhookEventSchema = t.Object({
  type: t.Literal('webhook'),
  request_type: WebhookRequestTypeSchema,
})

export const NativeTriggerDataSchema = t.Object(
  {
    script_path: t.String({ description: 'The path to the script or flow that will be triggered' }),
    is_flow: t.Boolean({
      description: 'Whether the trigger targets a flow (true) or a script (false)',
    }),
    service_config: t.Object(
      {},
      { description: 'Service-specific configuration (e.g., event types, filters)' },
    ),
    summary: t.Optional(
      t.Union([t.String({ description: 'Short summary to be displayed when listed' }), t.Null()]),
    ),
    enabled: t.Optional(
      t.Boolean({
        description:
          "Whether the trigger starts a job when it fires. Honoured on create only, so a trigger can be registered already paused; an update ignores it and setenabled is the only way to change an existing trigger's state. Defaults to true.",
      }),
    ),
    connection_path: t.Optional(
      t.Union([
        t.String({
          description:
            "Path of the connection the trigger acts through. Honoured on create only; an update keeps the trigger's connection. When omitted on create, the caller's only usable connection for the service is used.",
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'Data for creating or updating a native trigger' },
)

export const NativeTriggerConnectionSchema = t.Object(
  {
    path: t.String({ description: 'Path of the resource and variable holding the connection' }),
    owner: t.Optional(
      t.Union([
        t.String({
          description:
            'Username of whoever connected the account, when the caller can read its resource',
        }),
        t.Null(),
      ]),
    ),
    workspace: t.Boolean({
      description: 'Whether this is the workspace connection, which every member may use',
    }),
    scopes: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description: 'Scopes the account was connected with; absent when unknown',
        }),
        t.Null(),
      ]),
    ),
    missing_scopes: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description:
            "Scopes the service's triggers need that the account lacks; absent when unknown",
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'An account connected for native triggers, stored as an OAuth resource' },
)

export const CreateTriggerResponseSchema = t.Object(
  {
    external_id: t.String({
      description: 'The external ID of the created trigger from the external service',
    }),
  },
  { description: 'Response returned when a native trigger is created' },
)

export const SyncResultSchema = t.Object({
  already_in_sync: t.Boolean(),
  added_count: t.Integer({ maximum: 9007199254740991 }),
  added_triggers: t.Array(t.String()),
  total_external: t.Integer({ maximum: 9007199254740991 }),
  total_windmill: t.Integer({ maximum: 9007199254740991 }),
})

export const NextCloudEventTypeSchema = t.Object({
  id: t.String(),
  name: t.String(),
  description: t.Optional(t.String()),
  category: t.Optional(t.String()),
  path: t.String(),
})

export const GoogleCalendarEntrySchema = t.Object({
  id: t.String(),
  summary: t.String(),
  primary: t.Optional(t.Boolean({ default: false })),
})

export const GoogleDriveFileSchema = t.Object({
  id: t.String(),
  name: t.String(),
  mime_type: t.String(),
  is_folder: t.Optional(t.Boolean({ default: false })),
})

export const GoogleDriveFilesResponseSchema = t.Object({
  files: t.Array(GoogleDriveFileSchema),
  next_page_token: t.Optional(t.String()),
})

export const SharedDriveEntrySchema = t.Object({ id: t.String(), name: t.String() })

export const GithubRepoEntrySchema = t.Object({
  full_name: t.String(),
  name: t.String(),
  owner: t.String(),
  private: t.Boolean(),
})

export const HubProjectSlugSchema = t.String({
  pattern: '^[a-z0-9][a-z0-9-]*[a-z0-9]$',
  minLength: 3,
  maxLength: 50,
  description:
    'hub project slug (3-50 chars, lowercase alphanumeric and hyphens, no leading/trailing hyphen)',
})

export const PublishDraftBodySchema = t.Object({
  slug: HubProjectSlugSchema,
  name: t.String(),
  summary: t.String(),
  readme: t.Optional(t.String()),
})

export const PublishScriptBodySchema = t.Object({
  summary: t.String(),
  app: t.String(),
  description: t.Optional(t.String()),
  kind: t.Optional(t.String()),
  content: t.String(),
  language: t.String(),
  schema: t.Optional(t.Object({})),
  lockfile: t.Optional(t.String()),
  path: t.Optional(t.String()),
  source_path: t.Optional(t.String()),
  project_slug: HubProjectSlugSchema,
})

export const PublishFlowInnerSchema = t.Object({
  summary: t.String(),
  description: t.Optional(t.String()),
  value: t.Object({}),
  schema: t.Optional(t.Object({})),
})

export const PublishFlowBodySchema = t.Object({
  flow: PublishFlowInnerSchema,
  apps: t.Array(t.String()),
  path: t.Optional(t.String()),
  source_path: t.Optional(t.String()),
  project_slug: HubProjectSlugSchema,
})

export const PublishAppBodySchema = t.Object({
  app: t.Object({}),
  apps: t.Array(t.String()),
  description: t.Optional(t.String()),
  summary: t.String(),
  path: t.Optional(t.String()),
  source_path: t.Optional(t.String()),
  project_slug: HubProjectSlugSchema,
})

export const PublishRawAppBodySchema = t.Object({
  raw: t.String(),
  apps: t.Array(t.String()),
  description: t.Optional(t.String()),
  summary: t.String(),
  path: t.Optional(t.String()),
  source_path: t.Optional(t.String()),
  project_slug: HubProjectSlugSchema,
})

export const RecordingBodySchema = t.Object({
  recording: t.Optional(t.Object({})),
  project_slug: HubProjectSlugSchema,
})

export const PipelineRecordingBodySchema = t.Object({ recording: t.Optional(t.Object({})) })

export const ProjectLogoBodySchema = t.Object({
  logo: t.Union([
    t.Object(
      {
        b64: t.String({ description: 'base64-encoded image bytes (decoded size max 512KB)' }),
        mime: t.UnionEnum(['image/png', 'image/svg+xml'], { default: undefined }),
      },
      { description: "the logo to set, or null to clear the project's current logo" },
    ),
    t.Null(),
  ]),
})

export const PublishResourceTypeBodySchema = t.Object({
  name: t.String(),
  schema: t.Optional(t.Object({})),
  description: t.Optional(t.String()),
  project_slug: HubProjectSlugSchema,
})

export const PublishResourceBodySchema = t.Object({ path: t.String(), resource_type: t.String() })

export const PublishResourcesBodySchema = t.Object({
  resources: t.Array(PublishResourceBodySchema),
  project_slug: HubProjectSlugSchema,
})

export const PublishTriggerBodySchema = t.Object({
  path: t.String(),
  kind: t.String(),
  summary: t.Optional(t.Union([t.String(), t.Null()])),
  description: t.Optional(t.Union([t.String(), t.Null()])),
  config: t.Object({}),
  script_ask_id: t.Optional(
    t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
  ),
  flow_id: t.Optional(
    t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
  ),
})

export const PublishTriggersBodySchema = t.Object({
  triggers: t.Array(PublishTriggerBodySchema),
  project_slug: HubProjectSlugSchema,
})

export const PublishMigrationBodySchema = t.Object(
  {
    datatable_name: t.String(),
    sql: t.String(),
    sql_down: t.Optional(t.String({ description: 'defaults to an empty string when omitted' })),
    enabled: t.Boolean(),
  },
  { description: 'one best-effort data table migration attached to a project (per data table)' },
)

export const PublishMigrationsBodySchema = t.Object({
  migrations: t.Array(PublishMigrationBodySchema),
  project_slug: HubProjectSlugSchema,
})
