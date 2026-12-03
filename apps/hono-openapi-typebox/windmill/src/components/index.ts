import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const AssetKindSchema = Type.Union(
  [
    Type.Literal('s3object'),
    Type.Literal('resource'),
    Type.Literal('ducklake'),
    Type.Literal('datatable'),
    Type.Literal('volume'),
    Type.Literal('dbt'),
  ],
  { ref: 'AssetKind' },
)

export type AssetKind = Static<typeof AssetKindSchema>

export const DbtAssetProvenanceSchema = Type.Object(
  {
    unique_id: Type.String({
      description: "dbt's own node id, e.g. `model.jaffle_shop.customers`.",
    }),
    resource_type: Type.Union([
      Type.Literal('model'),
      Type.Literal('snapshot'),
      Type.Literal('seed'),
      Type.Literal('source'),
    ]),
    materialized: Type.Optional(
      Type.String({ description: "dbt's own word (`table`, `view`, `incremental`, `snapshot`)." }),
    ),
    materialize_strategy: Type.Optional(
      Type.String({
        description:
          'The Windmill write strategy it maps to, absent for `view` and `ephemeral`, which have none.',
      }),
    ),
    tags: Type.Optional(Type.Array(Type.String())),
    description: Type.Optional(Type.String()),
    data_tests: Type.Optional(
      Type.Array(
        Type.Object({
          kind: Type.String({
            description:
              "One of the four generic tests, or a package test's namespaced name (`dbt_utils.accepted_range`).",
          }),
          column: Type.Optional(Type.String()),
          args: Type.Optional(Type.Any()),
          severity: Type.Optional(
            Type.String({
              description: "Lowercased. dbt's severity decides whether a failure fails the run.",
            }),
          ),
        }),
      ),
    ),
    columns: Type.Optional(
      Type.Any({
        description:
          'Declared column metadata (name -> description) — what `manifest.json` carries, which is only the columns an author wrote down. Omitted when the caller cannot read the script.',
      }),
    ),
    column_schema: Type.Optional(
      Type.Array(
        Type.Object({
          name: Type.String(),
          type: Type.Optional(
            Type.String({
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
    freshness: Type.Optional(
      Type.Any({ description: "A source's declared freshness policy, for the staleness chip." }),
    ),
    raw_code: Type.Optional(
      Type.String({
        description:
          "The model's SQL as written, at the deploy this graph belongs to. Omitted when the caller cannot read the script.",
      }),
    ),
    original_file_path: Type.Optional(
      Type.String({
        description: 'Its path inside the dbt project, e.g. `models/staging/stg_orders.sql`.',
      }),
    ),
  },
  {
    ref: 'DbtAssetProvenance',
    description:
      'What dbt says about the model, snapshot, seed or source that produces (or, for a source, is read at) this relation. A dbt project is one runnable node with many model assets, so per-model metadata belongs here rather than on the script.',
  },
)

export type DbtAssetProvenance = Static<typeof DbtAssetProvenanceSchema>

export const AssetUsageKindSchema = Type.Union(
  [Type.Literal('script'), Type.Literal('flow'), Type.Literal('job')],
  { ref: 'AssetUsageKind' },
)

export type AssetUsageKind = Static<typeof AssetUsageKindSchema>

export const AssetUsageAccessTypeSchema = Type.Union([
  Type.Union([Type.Literal('r'), Type.Literal('w'), Type.Literal('rw')], {
    ref: 'AssetUsageAccessType',
  }),
  Type.Null(),
])

export type AssetUsageAccessType = Static<typeof AssetUsageAccessTypeSchema>

export const AssetGraphSchema = Type.Object(
  {
    assets: Type.Array(
      Type.Object({
        kind: AssetKindSchema,
        path: Type.String(),
        fork_materialization: Type.Optional(
          Type.Union([Type.Literal('fork'), Type.Literal('deferred')], {
            description:
              "Fork workspaces only — 'fork' when this ducklake asset was materialized in the fork itself, 'deferred' when reads fall back to the parent workspace's current table via a defer view. Omitted otherwise.",
          }),
        ),
        dbt: Type.Optional(DbtAssetProvenanceSchema),
      }),
    ),
    runnables: Type.Array(
      Type.Object({
        path: Type.String(),
        usage_kind: AssetUsageKindSchema,
        in_pipeline: Type.Optional(
          Type.Boolean({
            description:
              'True iff the script is a pipeline member (deployed with `// pipeline`). Omitted when false.',
          }),
        ),
        macros: Type.Optional(
          Type.Array(
            Type.Object({
              name: Type.String(),
              params: Type.String({ description: 'verbatim parameter list' }),
              is_table: Type.Boolean(),
            }),
            {
              description:
                'Macros this script provides to the workspace registry (deployed `// macros` library). Omitted when empty.',
            },
          ),
        ),
        dbt: Type.Optional(
          Type.Object(
            { model_count: Type.Integer() },
            {
              description:
                'Set on a `dbt` script, which owns a whole project rather than a single output. Omitted otherwise.',
            },
          ),
        ),
      }),
    ),
    edges: Type.Array(
      Type.Object({
        runnable_path: Type.String(),
        runnable_kind: AssetUsageKindSchema,
        asset_kind: AssetKindSchema,
        asset_path: Type.String(),
        access_type: Type.Optional(AssetUsageAccessTypeSchema),
      }),
    ),
    triggers: Type.Array(
      Type.Union([
        Type.Object(
          {
            trigger_kind: Type.Literal('asset'),
            asset_kind: AssetKindSchema,
            asset_path: Type.String(),
            runnable_kind: AssetUsageKindSchema,
            runnable_path: Type.String(),
          },
          { description: 'Asset trigger edge (`// on <asset>`)' },
        ),
        Type.Object(
          {
            trigger_kind: Type.Union([
              Type.Literal('schedule'),
              Type.Literal('email'),
              Type.Literal('kafka'),
              Type.Literal('mqtt'),
              Type.Literal('nats'),
              Type.Literal('postgres'),
              Type.Literal('sqs'),
              Type.Literal('gcp'),
            ]),
            path: Type.String(),
            runnable_kind: AssetUsageKindSchema,
            runnable_path: Type.String(),
          },
          {
            description:
              "Native trigger edge (schedule, email, kafka, ...). `path` is the trigger row's path.",
          },
        ),
      ]),
    ),
    macro_edges: Type.Optional(
      Type.Array(
        Type.Object({
          lib_path: Type.String(),
          consumer_path: Type.String(),
          macro_names: Type.Array(Type.String()),
          via_use: Type.Boolean(),
        }),
        {
          description:
            'Macro-library → consumer edges (deploy-recorded call detection plus `// use`). Omitted when empty.',
        },
      ),
    ),
    test_edges: Type.Optional(
      Type.Array(
        Type.Object({
          producer_kind: AssetUsageKindSchema,
          producer_path: Type.String(),
          runnable_kind: AssetUsageKindSchema,
          runnable_path: Type.String(),
          asset_kind: AssetKindSchema,
          asset_path: Type.String(),
        }),
        {
          description:
            'Ordering-only "must-run-after" edges — a `// data_test relationships` (or custom test reading a pipeline asset) requires the referenced asset\'s producer to run before the tested script. Not a data-consumption edge; fed into the cascade topo-sort so cold runs order correctly. Omitted when empty.',
        },
      ),
    ),
    dbt_edges: Type.Optional(
      Type.Array(Type.Object({ from_asset_path: Type.String(), to_asset_path: Type.String() }), {
        description:
          "`ref()` lineage BETWEEN two dbt models, in the terms the canvas draws — the relations, not dbt's node ids. Without it every model hangs off the one dbt runnable and the project reads as a flat fan-out. Omitted when empty.",
      }),
    ),
    dbt_snapshot_job: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          "The job whose own snapshot the dbt half was resolved from, when one was asked for and found. A run page polls the graph while its job runs, because a dynamic descriptor's snapshot is written mid-run, and this is what tells it to stop. Omitted when the answer came from the version's deployed graph.",
      }),
    ),
    dbt_graph_ingested_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the dbt half on screen was parsed, for a graph pinned to a job. What the dbt editor labels its provenance with — "parsed from the editor at 14:32" against "as of last deploy" — since the two are drawn identically and the ambiguity would otherwise just move into the editor. Omitted for the unpinned workspace graph, which spans every project and so has no one time.',
      }),
    ),
  },
  { ref: 'AssetGraph' },
)

export type AssetGraph = Static<typeof AssetGraphSchema>

export const DbtColumnLineageSchema = Type.Object(
  {
    edges: Type.Array(
      Type.Object({
        from_asset_path: Type.String(),
        from_column: Type.String(),
        to_asset_path: Type.String(),
        to_column: Type.String(),
        kind: Type.String({
          description:
            "dbt's own word for how the value travelled — `copy` (passthrough) or `mod` (transformed). Not an enum: the engine treats the set as open.",
        }),
      }),
    ),
    truncated: Type.Boolean({
      description:
        'The component reaches further than `edges`, which holds the part nearest the asked-for relations. A trace that stops short is otherwise indistinguishable from one that ends.',
    }),
  },
  {
    ref: 'DbtColumnLineage',
    description:
      "The direct column-to-column lineage the asked-for relations' columns sit in — the connected component around them — in the terms the canvas draws: relations and columns, never dbt's node ids.",
  },
)

export type DbtColumnLineage = Static<typeof DbtColumnLineageSchema>

export const UserDraftOverlaySchema = Type.Object(
  {
    is_draft: Type.Boolean(),
    draft_saved_at: Type.Optional(Type.String({ format: 'date-time' })),
    draft_base: Type.Optional(
      Type.String({
        description:
          'The deployed version the draft forked from, as text whatever the\nkind (script hash, flow version id, app version id). Compare to the\ndeployed head to tell a draft that is behind. Absent when there is\nno draft or it was never forked from a deploy.\n',
      }),
    ),
    no_deployed: Type.Optional(Type.Boolean()),
    draft: Type.Optional(Type.Any()),
    other_drafts_users: Type.Optional(
      Type.Array(
        Type.Object({
          username: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Workspace username of the draft owner. `null` represents\nthe legacy workspace-level (NULL-email) row. Emails never\nleave the server.\n',
              }),
              Type.Null(),
            ]),
          ),
          draft_saved_at: Type.String({
            format: 'date-time',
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
    ref: 'UserDraftOverlay',
    description:
      'Overlay fields added to every "get by path" response that accepts\nthe `get_draft` query parameter. The deployed payload is sent\nuntouched in the response body; the authed user\'s saved draft\nfor this path — whatever shape the editor wrote — is attached\nas the sibling `draft` field when `get_draft=true` and a draft\nexists. The frontend pairs the two to present diff / reset /\ndiscard UI; the server never merges them.\n\nWhen `no_deployed=true` there is no deployed row at this path —\nthe response body is a best-effort stand-in synthesized from\nthe draft, and only `draft` is canonical. Callers should disable\n"diff vs deployed" UI in that case.\n',
  },
)

export type UserDraftOverlay = Static<typeof UserDraftOverlaySchema>

export const UserDraftItemKindSchema = Type.Union(
  [
    Type.Literal('script'),
    Type.Literal('flow'),
    Type.Literal('app'),
    Type.Literal('raw_app'),
    Type.Literal('resource'),
    Type.Literal('variable'),
    Type.Literal('trigger_schedule'),
    Type.Literal('trigger_webhook'),
    Type.Literal('trigger_default_email'),
    Type.Literal('trigger_email'),
    Type.Literal('trigger_http'),
    Type.Literal('trigger_websocket'),
    Type.Literal('trigger_postgres'),
    Type.Literal('trigger_kafka'),
    Type.Literal('trigger_nats'),
    Type.Literal('trigger_mqtt'),
    Type.Literal('trigger_amqp'),
    Type.Literal('trigger_sqs'),
    Type.Literal('trigger_gcp'),
    Type.Literal('trigger_azure'),
    Type.Literal('trigger_poll'),
    Type.Literal('trigger_cli'),
    Type.Literal('trigger_nextcloud'),
    Type.Literal('trigger_google'),
    Type.Literal('trigger_github'),
    Type.Literal('data_pipeline'),
  ],
  {
    ref: 'UserDraftItemKind',
    description:
      'Closed set of item kinds a user can autosave as a draft. Mirrors the\nPostgres `DRAFT_KIND` enum and the backend `UserDraftItemKind`.\n',
  },
)

export type UserDraftItemKind = Static<typeof UserDraftItemKindSchema>

export const DraftItemRefSchema = Type.Object(
  { kind: UserDraftItemKindSchema, path: Type.String() },
  { ref: 'DraftItemRef' },
)

export type DraftItemRef = Static<typeof DraftItemRefSchema>

export const StaticTransformSchema = Type.Object(
  {
    value: Type.Optional(
      Type.Any({
        description: "The static value. For resources, use format '$res:path/to/resource'",
      }),
    ),
    type: Type.Literal('static'),
  },
  {
    ref: 'StaticTransform',
    description:
      "Static value passed directly to the step. Use for hardcoded values or resource references like '$res:path/to/resource'",
  },
)

export type StaticTransform = Static<typeof StaticTransformSchema>

export const JavascriptTransformSchema = Type.Object(
  {
    expr: Type.String({
      description:
        'JavaScript expression returning the value. Available variables - results (object with all previous step results), flow_input (flow inputs), flow_input.iter (in loops)',
    }),
    type: Type.Literal('javascript'),
  },
  {
    ref: 'JavascriptTransform',
    description:
      "JavaScript expression evaluated at runtime. Can reference previous step results via 'results.step_id' or flow inputs via 'flow_input.property'. Inside for loops, use 'flow_input.iter.value' for the current iteration value (in while loops it equals 'flow_input.iter.index')",
  },
)

export type JavascriptTransform = Static<typeof JavascriptTransformSchema>

export const AiTransformSchema = Type.Object(
  { type: Type.Literal('ai') },
  {
    ref: 'AiTransform',
    description:
      'Value resolved by the AI runtime for this input. The AI engine decides how to satisfy the parameter.',
  },
)

export type AiTransform = Static<typeof AiTransformSchema>

export const InputTransformSchema = Type.Union(
  [
    Type.Intersect([StaticTransformSchema, Type.Object({ type: Type.Literal('static') })]),
    Type.Intersect([JavascriptTransformSchema, Type.Object({ type: Type.Literal('javascript') })]),
    Type.Intersect([AiTransformSchema, Type.Object({ type: Type.Literal('ai') })]),
  ],
  {
    ref: 'InputTransform',
    description:
      'Maps input parameters for a step. Can be a static value or a JavaScript expression that references previous results or flow inputs',
  },
)

export type InputTransform = Static<typeof InputTransformSchema>

export const RawScriptSchema = Type.Object(
  {
    input_transforms: Type.Record(Type.String(), InputTransformSchema, {
      description:
        "Map of parameter names to their values (static or JavaScript expressions). These become the script's input arguments",
    }),
    content: Type.String({
      description: "The script source code. Should export a 'main' function",
    }),
    language: Type.Union(
      [
        Type.Literal('deno'),
        Type.Literal('bun'),
        Type.Literal('bunnative'),
        Type.Literal('python3'),
        Type.Literal('go'),
        Type.Literal('bash'),
        Type.Literal('powershell'),
        Type.Literal('postgresql'),
        Type.Literal('mysql'),
        Type.Literal('bigquery'),
        Type.Literal('snowflake'),
        Type.Literal('mssql'),
        Type.Literal('oracledb'),
        Type.Literal('graphql'),
        Type.Literal('nativets'),
        Type.Literal('php'),
        Type.Literal('rust'),
        Type.Literal('ansible'),
        Type.Literal('csharp'),
        Type.Literal('nu'),
        Type.Literal('java'),
        Type.Literal('ruby'),
        Type.Literal('rlang'),
        Type.Literal('duckdb'),
      ],
      { description: 'Programming language for this script' },
    ),
    path: Type.Optional(Type.String({ description: 'Optional path for saving this script' })),
    lock: Type.Optional(Type.String({ description: 'Lock file content for dependencies' })),
    type: Type.Literal('rawscript'),
    tag: Type.Optional(Type.String({ description: 'Worker group tag for execution routing' })),
    concurrent_limit: Type.Optional(
      Type.Number({ description: 'Maximum concurrent executions of this script' }),
    ),
    concurrency_time_window_s: Type.Optional(
      Type.Number({ description: 'Time window for concurrent_limit' }),
    ),
    on_concurrency_limit: Type.Optional(
      Type.Union([Type.Literal('queue'), Type.Literal('fail')], {
        description:
          'What a run of this step does when its concurrency limit is reached. `queue` (default) re-queues it to a later slot, `fail` ends it immediately as failed.',
      }),
    ),
    custom_concurrency_key: Type.Optional(
      Type.String({ description: 'Custom key for grouping concurrent executions' }),
    ),
    is_trigger: Type.Optional(
      Type.Boolean({ description: 'If true, this script is a trigger that can start the flow' }),
    ),
    assets: Type.Optional(
      Type.Array(
        Type.Object({
          path: Type.String({ description: 'Path to the asset' }),
          kind: Type.Union(
            [
              Type.Literal('s3object'),
              Type.Literal('resource'),
              Type.Literal('ducklake'),
              Type.Literal('datatable'),
              Type.Literal('volume'),
              Type.Literal('dbt'),
            ],
            { description: 'Type of asset' },
          ),
          access_type: Type.Optional(
            Type.Union([
              Type.Union([Type.Literal('r'), Type.Literal('w'), Type.Literal('rw')], {
                description: 'Access level for this asset',
              }),
              Type.Null(),
            ]),
          ),
          alt_access_type: Type.Optional(
            Type.Union([
              Type.Union([Type.Literal('r'), Type.Literal('w'), Type.Literal('rw')], {
                description: 'Alternative access level',
              }),
              Type.Null(),
            ]),
          ),
        }),
        { description: 'External resources this script accesses (S3 objects, resources, etc.)' },
      ),
    ),
  },
  {
    ref: 'RawScript',
    description:
      "Inline script with code defined directly in the flow. Use 'bun' as default language if unspecified. The script receives arguments from input_transforms",
  },
)

export type RawScript = Static<typeof RawScriptSchema>

export const PathScriptSchema = Type.Object(
  {
    input_transforms: Type.Record(Type.String(), InputTransformSchema, {
      description:
        "Map of parameter names to their values (static or JavaScript expressions). These become the script's input arguments",
    }),
    path: Type.String({
      description: "Path to the script in the workspace (e.g., 'f/scripts/send_email')",
    }),
    hash: Type.Optional(
      Type.String({ description: 'Optional specific version hash of the script to use' }),
    ),
    type: Type.Literal('script'),
    tag_override: Type.Optional(
      Type.String({ description: "Override the script's default worker group tag" }),
    ),
    is_trigger: Type.Optional(
      Type.Boolean({ description: 'If true, this script is a trigger that can start the flow' }),
    ),
  },
  {
    ref: 'PathScript',
    description:
      'Reference to an existing script by path. Use this when calling a previously saved script instead of writing inline code',
  },
)

export type PathScript = Static<typeof PathScriptSchema>

export const PathFlowSchema = Type.Object(
  {
    input_transforms: Type.Record(Type.String(), InputTransformSchema, {
      description:
        "Map of parameter names to their values (static or JavaScript expressions). These become the subflow's input arguments",
    }),
    path: Type.String({
      description: "Path to the flow in the workspace (e.g., 'f/flows/process_user')",
    }),
    tag_override: Type.Optional(
      Type.String({
        description:
          "Override the subflow's worker group tag. Its steps run on this tag unless the subflow sets preserve_step_tags",
      }),
    ),
    type: Type.Literal('flow'),
  },
  {
    ref: 'PathFlow',
    description:
      'Reference to an existing flow by path. Use this to call another flow as a subflow',
  },
)

export type PathFlow = Static<typeof PathFlowSchema>

export const IdentitySchema = Type.Object(
  {
    type: Type.Literal('identity'),
    flow: Type.Optional(
      Type.Boolean({ description: 'If true, marks this as a flow identity (special handling)' }),
    ),
  },
  {
    ref: 'Identity',
    description:
      'Pass-through module that returns its input unchanged. Useful for flow structure or as a placeholder',
  },
)

export type Identity = Static<typeof IdentitySchema>

export const ProviderConfigSchema = Type.Object(
  {
    kind: Type.Union(
      [
        Type.Literal('openai'),
        Type.Literal('azure_openai'),
        Type.Literal('azure_foundry'),
        Type.Literal('anthropic'),
        Type.Literal('mistral'),
        Type.Literal('deepseek'),
        Type.Literal('googleai'),
        Type.Literal('groq'),
        Type.Literal('openrouter'),
        Type.Literal('togetherai'),
        Type.Literal('customai'),
        Type.Literal('aws_bedrock'),
        Type.Literal('typesafe'),
        Type.Literal('cloudflare'),
      ],
      { description: 'Supported AI provider types' },
    ),
    resource: Type.String({
      description:
        "Resource reference in format '$res:{resource_path}' pointing to provider credentials",
    }),
    model: Type.String({
      description: "Model identifier (e.g., 'gpt-4', 'claude-3-opus-20240229', 'gemini-pro')",
    }),
    reasoning_effort: Type.Optional(
      Type.String({
        description:
          "Provider-native reasoning effort token (e.g. 'low', 'high', 'none') for models that support extended thinking. Optional; unset leaves the provider default.",
      }),
    ),
  },
  {
    ref: 'ProviderConfig',
    description: 'Complete AI provider configuration with resource reference and model selection',
  },
)

export type ProviderConfig = Static<typeof ProviderConfigSchema>

export const ProviderTransformSchema = Type.Union(
  [
    Type.Object(
      { value: ProviderConfigSchema, type: Type.Literal('static') },
      { description: 'Static provider configuration passed directly to the AI agent' },
    ),
    Type.Intersect([JavascriptTransformSchema, Type.Object({ type: Type.Literal('javascript') })]),
    Type.Intersect([AiTransformSchema, Type.Object({ type: Type.Literal('ai') })]),
  ],
  {
    ref: 'ProviderTransform',
    description:
      'Provider configuration - can be static (ProviderConfig), JavaScript expression, or AI-determined',
  },
)

export type ProviderTransform = Static<typeof ProviderTransformSchema>

export const MemoryConfigSchema = Type.Union(
  [
    Type.Object({ kind: Type.Literal('off') }, { description: 'No conversation memory/context' }),
    Type.Object(
      {
        kind: Type.Literal('window'),
        context_length: Type.Integer({
          description: 'Number of most recent messages to load and store. 0 turns memory off.',
        }),
      },
      {
        description:
          "Keeps the most recent messages of the memory named by the run's memory id (or the step's\n`memory_id`). Without a memory id the agent runs without memory.\n",
      },
    ),
    Type.Object(
      {
        kind: Type.Literal('compaction'),
        context_window: Type.Optional(
          Type.Integer({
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
    Type.Object(
      {
        kind: Type.Literal('auto'),
        context_length: Type.Optional(
          Type.Integer({ description: 'Maximum number of messages to retain in context' }),
        ),
        memory_id: Type.Optional(
          Type.String({ description: 'Identifier for persistent memory across agent invocations' }),
        ),
      },
      {
        description:
          "Deprecated, still read as it was written: the run's memory id, else the `memory_id` here.\nThe step's own `memory_id` is not read while this kind is set; switch the kind to `window`\nto use it. Without a `context_length`, or with 0, it is `off` and reads `previous_messages`.\n",
        deprecated: true,
      },
    ),
    Type.Object(
      {
        kind: Type.Literal('manual'),
        messages: Type.Array(
          Type.Object(
            {
              role: Type.Union([
                Type.Literal('user'),
                Type.Literal('assistant'),
                Type.Literal('system'),
              ]),
              content: Type.String(),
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
    ref: 'MemoryConfig',
    description:
      'Managed memory, stored by Windmill and replayed with each request. The memory is named by a memory id, see `memory_id`. While it is off, a step can supply its history in `previous_messages`.',
  },
)

export type MemoryConfig = Static<typeof MemoryConfigSchema>

export const AiDecisionSchema = Type.Object(
  {
    input_transforms: Type.Object(
      {
        provider: ProviderTransformSchema,
        state: InputTransformSchema,
        questions: InputTransformSchema,
      },
      { description: 'Input parameters for the decision mapped to their values' },
    ),
    type: Type.Literal('aidecision'),
    tag: Type.Optional(
      Type.String({
        description:
          "Worker group tag for execution routing. If not set, the step runs on the flow's tag (default `flow`)",
      }),
    ),
  },
  {
    ref: 'AiDecision',
    description:
      "AI decision step: one call to a decision model (TypeSafe's Jev, Cloudflare's\nJev-compatible Clef, or OpenAI's or Gemini's Decisions API) that answers typed questions about a\nstate with calibrated probabilities, instead of generating text.\nPrefer it over an AI agent to classify, route, score or check something: it is fast,\ncheap and its answers are structured. Its result is { output: { <question name>: answer },\nmodel, usage }, so a later step reads e.g. results.<id>.output.intent.choice. To route on\nthe answers, follow it with a branchone whose branch exprs read\nresults.<id>.output.<question>.choice. Usable as an AI agent tool, where the calling agent\nsupplies the state.\n",
  },
)

export type AiDecision = Static<typeof AiDecisionSchema>

export const StopAfterIfSchema = Type.Object(
  {
    skip_if_stopped: Type.Optional(
      Type.Boolean({
        description: 'If true, following steps are skipped when this condition triggers',
      }),
    ),
    expr: Type.String({
      description:
        "JavaScript expression evaluated after the module runs. Can use 'result' (step's result) or 'flow_input'. Return true to stop",
    }),
    error_message: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Custom error message when stopping with an error. Mutually exclusive with skip_if_stopped. If set to a non-empty string, the flow stops with this error. If empty string, a default error message is used. If null or omitted, no error is raised.',
        }),
        Type.Null(),
      ]),
    ),
    error_include_result: Type.Optional(
      Type.Boolean({
        description:
          "When stopping with an error (error_message set), embed the stopping step's own result inside the raised error object (as error.result) instead of discarding it. The top-level result stays { error }. Defaults to false.",
      }),
    ),
  },
  { ref: 'StopAfterIf', description: 'Early termination condition for a module' },
)

export type StopAfterIf = Static<typeof StopAfterIfSchema>

export const RetrySchema = Type.Object(
  {
    constant: Type.Optional(
      Type.Object(
        {
          attempts: Type.Optional(Type.Integer({ description: 'Number of retry attempts' })),
          seconds: Type.Optional(Type.Integer({ description: 'Seconds to wait between retries' })),
        },
        { description: 'Retry with constant delay between attempts' },
      ),
    ),
    exponential: Type.Optional(
      Type.Object(
        {
          attempts: Type.Optional(Type.Integer({ description: 'Number of retry attempts' })),
          multiplier: Type.Optional(
            Type.Integer({ description: 'Multiplier for exponential backoff' }),
          ),
          seconds: Type.Optional(
            Type.Integer({
              minimum: 1,
              description:
                'Base of the exponential (seconds); the n-th retry waits multiplier × seconds^n, where n counts constant retries too',
            }),
          ),
          random_factor: Type.Optional(
            Type.Integer({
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
    retry_if: Type.Optional(
      Type.Object(
        {
          expr: Type.String({
            description:
              "JavaScript expression that returns true to retry. Has access to 'result' and 'error' variables",
          }),
        },
        { description: 'Conditional retry based on error or result' },
      ),
    ),
  },
  { ref: 'Retry', description: 'Retry configuration for failed module executions' },
)

export type Retry = Static<typeof RetrySchema>

export const FlowModuleSchema = Type.Cyclic(
  {
    BranchAllSchema: Type.Object(
      {
        branches: Type.Array(
          Type.Object({
            summary: Type.Optional(
              Type.String({ description: "Short description of this branch's purpose" }),
            ),
            skip_failure: Type.Optional(
              Type.Boolean({
                description: "If true, failure in this branch doesn't fail the entire flow",
              }),
            ),
            modules: Type.Array(Type.Ref('FlowModuleSchema'), {
              description: 'Steps to execute in this branch',
            }),
          }),
          {
            description: 'Array of branches that all execute (either in parallel or sequentially)',
          },
        ),
        type: Type.Literal('branchall'),
        parallel: Type.Optional(
          Type.Boolean({
            description:
              'If true, all branches execute concurrently. If false, they execute sequentially',
          }),
        ),
        parallelism: Type.Optional(InputTransformSchema),
      },
      {
        description:
          'Parallel branching where all branches execute simultaneously. Unlike BranchOne, all branches run regardless of conditions. Useful for executing independent tasks concurrently',
      },
    ),
    BranchOneSchema: Type.Object(
      {
        branches: Type.Array(
          Type.Object({
            summary: Type.Optional(
              Type.String({ description: 'Short description of this branch condition' }),
            ),
            expr: Type.String({
              description:
                "JavaScript expression that returns boolean. Can use 'results.step_id' or 'flow_input'. First true expr wins",
            }),
            modules: Type.Array(Type.Ref('FlowModuleSchema'), {
              description: "Steps to execute if this branch's expr is true",
            }),
          }),
          {
            description:
              'Array of branches to evaluate in order. The first branch with expr evaluating to true executes',
          },
        ),
        default: Type.Array(Type.Ref('FlowModuleSchema'), {
          description: 'Steps to execute if no branch expressions match',
        }),
        type: Type.Literal('branchone'),
      },
      {
        description:
          'Conditional branching where only the first matching branch executes. Branches are evaluated in order, and the first one with a true expression runs. If no branches match, the default branch executes',
      },
    ),
    ForloopFlowSchema: Type.Object(
      {
        modules: Type.Array(Type.Ref('FlowModuleSchema'), {
          description:
            "Steps to execute for each iteration. These can reference the iteration value via 'flow_input.iter.value'",
        }),
        iterator: InputTransformSchema,
        skip_failures: Type.Boolean({
          description:
            "If true, iteration failures don't stop the loop. Failed iterations return null",
        }),
        failure_threshold: Type.Optional(InputTransformSchema),
        type: Type.Literal('forloopflow'),
        parallel: Type.Optional(
          Type.Boolean({
            description:
              'If true, iterations run concurrently (faster for I/O-bound operations). Use with parallelism to control concurrency',
          }),
        ),
        parallelism: Type.Optional(InputTransformSchema),
        squash: Type.Optional(Type.Boolean()),
        iteration_label: Type.Optional(InputTransformSchema),
      },
      {
        description:
          "Executes nested modules in a loop over an iterator. Inside the loop, use 'flow_input.iter.value' to access the current iteration value, and 'flow_input.iter.index' for the index. Supports parallel execution for better performance on I/O-bound operations",
      },
    ),
    WhileloopFlowSchema: Type.Object(
      {
        modules: Type.Array(Type.Ref('FlowModuleSchema'), {
          description: 'Steps to execute in each iteration',
        }),
        skip_failures: Type.Boolean({
          description:
            "If true, iteration failures don't stop the loop. Failed iterations return null",
        }),
        type: Type.Literal('whileloopflow'),
        parallel: Type.Optional(
          Type.Boolean({
            description: 'If true, iterations run concurrently (use with caution in while loops)',
          }),
        ),
        parallelism: Type.Optional(InputTransformSchema),
        squash: Type.Optional(Type.Boolean()),
        max_iterations: Type.Optional(
          Type.Integer({
            minimum: 1,
            description:
              "Maximum number of iterations. Checked after each iteration; when reached and stop_after_if did not stop the loop, the loop fails with an error named 'LoopExhausted'",
          }),
        ),
        max_duration_secs: Type.Optional(
          Type.Integer({
            minimum: 1,
            description:
              "Maximum wall-clock seconds since the first iteration started, checked after each iteration. A running iteration is not interrupted, so the loop can exceed the limit by up to one iteration; the timeout of the body's steps caps an iteration. When reached and stop_after_if did not stop the loop, the loop fails with an error named 'LoopExhausted'",
          }),
        ),
        failure_threshold: Type.Optional(InputTransformSchema),
      },
      {
        description:
          "Executes nested modules repeatedly until stopped. The implicit iterator is the iteration counter, so 'flow_input.iter.value' equals 'flow_input.iter.index' (0, 1, 2, ...) and never carries state. To carry state across iterations, a step reads its own previous-iteration result via 'results.<its_own_id>' with a first-iteration fallback - the loop's stop_after_if must then be on that inner step (a plain single-step body with stop_after_if on the loop module does not resolve 'results' across iterations and never terminates); plain counters can instead be derived from 'flow_input.iter.index', which works in every configuration. stop_after_if is evaluated after each iteration - on the loop module 'result' is the last iteration's result",
      },
    ),
    FlowModuleValueSchema: Type.Union(
      [
        Type.Intersect([RawScriptSchema, Type.Object({ type: Type.Literal('rawscript') })]),
        Type.Intersect([PathScriptSchema, Type.Object({ type: Type.Literal('script') })]),
        Type.Intersect([PathFlowSchema, Type.Object({ type: Type.Literal('flow') })]),
        Type.Intersect([
          Type.Ref('ForloopFlowSchema'),
          Type.Object({ type: Type.Literal('forloopflow') }),
        ]),
        Type.Intersect([
          Type.Ref('WhileloopFlowSchema'),
          Type.Object({ type: Type.Literal('whileloopflow') }),
        ]),
        Type.Intersect([
          Type.Ref('BranchOneSchema'),
          Type.Object({ type: Type.Literal('branchone') }),
        ]),
        Type.Intersect([
          Type.Ref('BranchAllSchema'),
          Type.Object({ type: Type.Literal('branchall') }),
        ]),
        Type.Intersect([IdentitySchema, Type.Object({ type: Type.Literal('identity') })]),
        Type.Intersect([Type.Ref('AiAgentSchema'), Type.Object({ type: Type.Literal('aiagent') })]),
        Type.Intersect([AiDecisionSchema, Type.Object({ type: Type.Literal('aidecision') })]),
      ],
      {
        description:
          'The actual implementation of a flow step. Can be a script (inline or referenced), subflow, loop, branch, or special module type',
      },
    ),
    AiAgentSchema: Type.Object(
      {
        input_transforms: Type.Object(
          {
            provider: Type.Optional(ProviderTransformSchema),
            output_type: Type.Optional(InputTransformSchema),
            user_message: Type.Optional(InputTransformSchema),
            system_prompt: Type.Optional(InputTransformSchema),
            streaming: Type.Optional(InputTransformSchema),
            memory: Type.Optional(
              Type.Union(
                [
                  Type.Object(
                    { value: MemoryConfigSchema, type: Type.Literal('static') },
                    { description: 'Static memory configuration passed directly to the AI agent' },
                  ),
                  Type.Intersect([
                    JavascriptTransformSchema,
                    Type.Object({ type: Type.Literal('javascript') }),
                  ]),
                  Type.Intersect([AiTransformSchema, Type.Object({ type: Type.Literal('ai') })]),
                ],
                {
                  description:
                    'Memory configuration - can be static (MemoryConfig), JavaScript expression, or AI-determined',
                },
              ),
            ),
            memory_id: Type.Optional(InputTransformSchema),
            previous_messages: Type.Optional(InputTransformSchema),
            output_schema: Type.Optional(InputTransformSchema),
            user_attachments: Type.Optional(InputTransformSchema),
            enabled_tools: Type.Optional(InputTransformSchema),
            max_completion_tokens: Type.Optional(InputTransformSchema),
            temperature: Type.Optional(InputTransformSchema),
            max_iterations: Type.Optional(InputTransformSchema),
            model: Type.Optional(InputTransformSchema),
            reasoning_effort: Type.Optional(InputTransformSchema),
          },
          { description: 'Input parameters for the AI agent mapped to their values' },
        ),
        tools: Type.Optional(
          Type.Array(
            Type.Object(
              {
                id: Type.String({
                  description:
                    "Unique identifier for this tool. Cannot contain spaces - use underscores instead (e.g., 'get_user_data' not 'get user data')",
                }),
                summary: Type.Optional(
                  Type.String({
                    description:
                      "The name the AI agent calls this tool by, not a human label. On a flowmodule tool it must match ^[a-zA-Z0-9_]+$ - letters, numbers and underscores only (e.g. 'search_documentation', not 'Search documentation') - and always be set; on an mcp, websearch or question tool it is a plain label. Put the human-readable explanation in 'description'.",
                  }),
                ),
                description: Type.Optional(
                  Type.String({
                    description:
                      'Free-text description of the tool given to the AI to decide when and how to call it. Overrides the description auto-derived from the underlying script.',
                  }),
                ),
                job_token_scopes: Type.Optional(
                  Type.Union([
                    Type.Array(Type.String(), {
                      description:
                        "Scopes the token of this tool's jobs is restricted to, on top of the agent step's own restriction: a tool can only narrow it.",
                    }),
                    Type.Null(),
                  ]),
                ),
                requires_approval: Type.Optional(
                  Type.Boolean({
                    description:
                      "Flowmodule and mcp tools only. Each call waits for a person to approve or reject it from the flow's run page or chat, without the agent holding a worker. Calls in the same turn that do not require approval run right away. A rejected call, or one nobody answers within 30 minutes, is reported to the AI as not run.",
                  }),
                ),
                background: Type.Optional(
                  Type.Boolean({
                    description:
                      "Flowmodule tools only. The agent is answered as soon as the tool's job starts and keeps working; the job's result reaches it in a later message. If the agent finishes its answer first, it stops without holding a worker until the job is done, then continues with the result.",
                  }),
                ),
                background_after_secs: Type.Optional(
                  Type.Integer({
                    minimum: 1,
                    description:
                      "Flowmodule tools only, with background unset. The agent waits up to this many seconds for the tool's job and gets its result as usual; a job still running then continues as a background one, its result reaching the agent in a later message.",
                  }),
                ),
                value: Type.Union(
                  [
                    Type.Intersect(
                      [
                        Type.Object({ tool_type: Type.Literal('flowmodule') }),
                        Type.Ref('FlowModuleValueSchema'),
                      ],
                      {
                        description:
                          'A tool implemented as a flow module (script, flow, etc.). The AI can call this like any other flow module',
                      },
                    ),
                    Type.Object(
                      {
                        tool_type: Type.Literal('mcp'),
                        resource_path: Type.String({
                          description: 'Path to the MCP resource/server configuration',
                        }),
                        include_tools: Type.Optional(
                          Type.Array(Type.String(), {
                            description:
                              'Whitelist of specific tools to include from this MCP server',
                          }),
                        ),
                        exclude_tools: Type.Optional(
                          Type.Array(Type.String(), {
                            description: 'Blacklist of tools to exclude from this MCP server',
                          }),
                        ),
                      },
                      {
                        description:
                          'Reference to an external MCP (Model Context Protocol) tool. The AI can call tools from MCP servers',
                      },
                    ),
                    Type.Object(
                      { tool_type: Type.Literal('websearch') },
                      {
                        description:
                          'A tool implemented as a websearch tool. The AI can call this like any other websearch tool',
                      },
                    ),
                    Type.Object(
                      {
                        tool_type: Type.Literal('question'),
                        timeout: Type.Optional(
                          Type.Integer({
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
        type: Type.Literal('aiagent'),
        tag: Type.Optional(
          Type.String({
            description:
              "Worker group tag for execution routing. If not set, the AI agent step runs on the flow's tag (default `flow`)",
          }),
        ),
        omit_output_from_conversation: Type.Optional(
          Type.Boolean({
            description:
              'If true, this AI agent step does not persist its assistant or tool messages to the flow conversation when chat mode is enabled.',
            default: false,
          }),
        ),
        agent: Type.Optional(
          Type.String({
            description:
              "Path of a reusable `ai_agent` resource (hybrid linking). When set, the agent brain\nconfig (provider/model/system prompt/etc.) and tool set are resolved at runtime from\nthat resource; the module's input_transforms then only carry the flow-local inputs\n(user_message, user_attachments, enabled_tools and the history inputs memory_id and previous_messages)\nand, optionally, the `model` and `reasoning_effort` overrides of what the agent saved.\n",
          }),
        ),
        tool_inputs: Type.Optional(
          Type.Record(Type.String(), Type.Record(Type.String(), InputTransformSchema), {
            description:
              "Host-local wiring for an agent's tool inputs, keyed by tool id then input key. Binds the\nreferenced agent's tools to this flow's context (flow_input/results) without mutating the\nshared resource; overlaid onto the tools' input_transforms at runtime — including when\n`agent` is unset, since a step forked for editing keeps these overrides until it is saved\nback or unlinked.\n",
          }),
        ),
        parallel: Type.Optional(
          Type.Boolean({
            description: 'If true, the agent can execute multiple tool calls in parallel',
          }),
        ),
      },
      {
        description:
          'AI agent step that can use tools to accomplish tasks. The agent receives inputs and can call any of its configured tools to complete the task',
      },
    ),
    FlowModuleSchema: Type.Object(
      {
        id: Type.String({
          description:
            "Unique identifier for this step. Used to reference results via 'results.step_id'. Must be a valid identifier (alphanumeric, underscore, hyphen)",
        }),
        value: Type.Ref('FlowModuleValueSchema'),
        stop_after_if: Type.Optional(StopAfterIfSchema),
        stop_after_all_iters_if: Type.Optional(StopAfterIfSchema),
        skip_if: Type.Optional(
          Type.Object(
            {
              expr: Type.String({
                description:
                  "JavaScript expression that returns true to skip. Can use 'flow_input' or 'results.<step_id>'",
              }),
            },
            {
              description: 'Conditionally skip this step based on previous results or flow inputs',
            },
          ),
        ),
        sleep: Type.Optional(InputTransformSchema),
        cache_ttl: Type.Optional(
          Type.Number({ description: "Cache duration in seconds for this step's results" }),
        ),
        cache_ignore_s3_path: Type.Optional(Type.Boolean()),
        timeout: Type.Optional(InputTransformSchema),
        delete_after_secs: Type.Optional(
          Type.Integer({
            description:
              "If set, delete the step's args, result and logs after this many seconds following job completion",
          }),
        ),
        summary: Type.Optional(
          Type.String({ description: 'Short description of what this step does' }),
        ),
        mock: Type.Optional(
          Type.Object(
            {
              enabled: Type.Optional(
                Type.Boolean({ description: 'If true, return mock value instead of executing' }),
              ),
              return_value: Type.Optional(Type.Any({ description: 'Value to return when mocked' })),
              preview_only: Type.Optional(
                Type.Boolean({
                  description:
                    'If true, the mock applies only to runs started as a flow preview (from the editor, and every job under it, subflows included). Absent or false, it applies to every run.',
                }),
              ),
            },
            { description: 'Mock configuration for testing without executing the actual step' },
          ),
        ),
        suspend: Type.Optional(
          Type.Object(
            {
              required_events: Type.Optional(
                Type.Integer({ description: 'Number of approvals required before continuing' }),
              ),
              timeout: Type.Optional(
                Type.Integer({
                  description: 'Timeout in seconds before auto-continuing or canceling',
                }),
              ),
              resume_form: Type.Optional(
                Type.Object(
                  {
                    schema: Type.Optional(
                      Type.Object({}, { description: 'JSON Schema for the resume form' }),
                    ),
                  },
                  { description: 'Form schema for collecting input when resuming' },
                ),
              ),
              user_auth_required: Type.Optional(
                Type.Boolean({ description: 'If true, only authenticated users can approve' }),
              ),
              user_groups_required: Type.Optional(InputTransformSchema),
              self_approval_disabled: Type.Optional(
                Type.Boolean({
                  description: 'If true, the user who started the flow cannot approve',
                }),
              ),
              hide_cancel: Type.Optional(
                Type.Boolean({
                  description: 'If true, hide the cancel button on the approval form',
                }),
              ),
              continue_on_disapprove_timeout: Type.Optional(
                Type.Boolean({
                  description: 'If true, continue flow on timeout instead of canceling',
                }),
              ),
              skin: Type.Optional(
                Type.Union([Type.Literal('detailed'), Type.Literal('minimal')], {
                  description:
                    "How the approval request is presented, on the approval page and in Slack/Teams approval messages. 'detailed' (used when unset) shows the flow details (arguments, graph, approvers); 'minimal' shows only the request: the step description, form and approve/reject actions",
                }),
              ),
              show_on_home: Type.Optional(
                Type.Boolean({
                  description:
                    'If true, a run waiting on this step is listed on the Home page of each user who can approve it. Leave unset when the approval request is sent through another channel (Slack, Discord, email), so it does not sit there unanswered',
                }),
              ),
            },
            { description: 'Configuration for approval/resume steps that wait for user input' },
          ),
        ),
        priority: Type.Optional(
          Type.Number({
            description: 'Execution priority for this step (higher numbers run first)',
          }),
        ),
        continue_on_error: Type.Optional(
          Type.Boolean({ description: 'If true, flow continues even if this step fails' }),
        ),
        job_token_scopes: Type.Optional(
          Type.Union([
            Type.Array(Type.String(), {
              description:
                "Scopes the token of this step's jobs is restricted to (domain:action[:resource], e.g. oidc:write), on top of the flow's own restriction: a step can only narrow it. Applies to everything the step runs (loop and branch bodies, AI agent tools).",
            }),
            Type.Null(),
          ]),
        ),
        retry: Type.Optional(RetrySchema),
        debouncing: Type.Optional(
          Type.Object(
            {
              debounce_delay_s: Type.Optional(
                Type.Integer({
                  description:
                    "Delay in seconds to debounce this step's executions across flow runs",
                }),
              ),
              debounce_key: Type.Optional(
                Type.String({
                  description:
                    'Expression to group debounced executions. Supports $workspace and $args[name]. Default: $workspace/flow/<flow_path>-<step_id>',
                }),
              ),
              debounce_args_to_accumulate: Type.Optional(
                Type.Array(Type.String(), {
                  description: 'Array-type arguments to accumulate across debounced executions',
                }),
              ),
              max_total_debouncing_time: Type.Optional(
                Type.Integer({
                  description: 'Maximum total time in seconds before forced execution',
                }),
              ),
              max_total_debounces_amount: Type.Optional(
                Type.Integer({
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
  },
  'FlowModuleSchema',
  { ref: 'FlowModule' },
)

export type FlowModule = Static<typeof FlowModuleSchema>

export const FlowModuleValueSchema = Type.Cyclic(
  {
    FlowModuleSchema: Type.Object(
      {
        id: Type.String({
          description:
            "Unique identifier for this step. Used to reference results via 'results.step_id'. Must be a valid identifier (alphanumeric, underscore, hyphen)",
        }),
        value: Type.Ref('FlowModuleValueSchema'),
        stop_after_if: Type.Optional(StopAfterIfSchema),
        stop_after_all_iters_if: Type.Optional(StopAfterIfSchema),
        skip_if: Type.Optional(
          Type.Object(
            {
              expr: Type.String({
                description:
                  "JavaScript expression that returns true to skip. Can use 'flow_input' or 'results.<step_id>'",
              }),
            },
            {
              description: 'Conditionally skip this step based on previous results or flow inputs',
            },
          ),
        ),
        sleep: Type.Optional(InputTransformSchema),
        cache_ttl: Type.Optional(
          Type.Number({ description: "Cache duration in seconds for this step's results" }),
        ),
        cache_ignore_s3_path: Type.Optional(Type.Boolean()),
        timeout: Type.Optional(InputTransformSchema),
        delete_after_secs: Type.Optional(
          Type.Integer({
            description:
              "If set, delete the step's args, result and logs after this many seconds following job completion",
          }),
        ),
        summary: Type.Optional(
          Type.String({ description: 'Short description of what this step does' }),
        ),
        mock: Type.Optional(
          Type.Object(
            {
              enabled: Type.Optional(
                Type.Boolean({ description: 'If true, return mock value instead of executing' }),
              ),
              return_value: Type.Optional(Type.Any({ description: 'Value to return when mocked' })),
              preview_only: Type.Optional(
                Type.Boolean({
                  description:
                    'If true, the mock applies only to runs started as a flow preview (from the editor, and every job under it, subflows included). Absent or false, it applies to every run.',
                }),
              ),
            },
            { description: 'Mock configuration for testing without executing the actual step' },
          ),
        ),
        suspend: Type.Optional(
          Type.Object(
            {
              required_events: Type.Optional(
                Type.Integer({ description: 'Number of approvals required before continuing' }),
              ),
              timeout: Type.Optional(
                Type.Integer({
                  description: 'Timeout in seconds before auto-continuing or canceling',
                }),
              ),
              resume_form: Type.Optional(
                Type.Object(
                  {
                    schema: Type.Optional(
                      Type.Object({}, { description: 'JSON Schema for the resume form' }),
                    ),
                  },
                  { description: 'Form schema for collecting input when resuming' },
                ),
              ),
              user_auth_required: Type.Optional(
                Type.Boolean({ description: 'If true, only authenticated users can approve' }),
              ),
              user_groups_required: Type.Optional(InputTransformSchema),
              self_approval_disabled: Type.Optional(
                Type.Boolean({
                  description: 'If true, the user who started the flow cannot approve',
                }),
              ),
              hide_cancel: Type.Optional(
                Type.Boolean({
                  description: 'If true, hide the cancel button on the approval form',
                }),
              ),
              continue_on_disapprove_timeout: Type.Optional(
                Type.Boolean({
                  description: 'If true, continue flow on timeout instead of canceling',
                }),
              ),
              skin: Type.Optional(
                Type.Union([Type.Literal('detailed'), Type.Literal('minimal')], {
                  description:
                    "How the approval request is presented, on the approval page and in Slack/Teams approval messages. 'detailed' (used when unset) shows the flow details (arguments, graph, approvers); 'minimal' shows only the request: the step description, form and approve/reject actions",
                }),
              ),
              show_on_home: Type.Optional(
                Type.Boolean({
                  description:
                    'If true, a run waiting on this step is listed on the Home page of each user who can approve it. Leave unset when the approval request is sent through another channel (Slack, Discord, email), so it does not sit there unanswered',
                }),
              ),
            },
            { description: 'Configuration for approval/resume steps that wait for user input' },
          ),
        ),
        priority: Type.Optional(
          Type.Number({
            description: 'Execution priority for this step (higher numbers run first)',
          }),
        ),
        continue_on_error: Type.Optional(
          Type.Boolean({ description: 'If true, flow continues even if this step fails' }),
        ),
        job_token_scopes: Type.Optional(
          Type.Union([
            Type.Array(Type.String(), {
              description:
                "Scopes the token of this step's jobs is restricted to (domain:action[:resource], e.g. oidc:write), on top of the flow's own restriction: a step can only narrow it. Applies to everything the step runs (loop and branch bodies, AI agent tools).",
            }),
            Type.Null(),
          ]),
        ),
        retry: Type.Optional(RetrySchema),
        debouncing: Type.Optional(
          Type.Object(
            {
              debounce_delay_s: Type.Optional(
                Type.Integer({
                  description:
                    "Delay in seconds to debounce this step's executions across flow runs",
                }),
              ),
              debounce_key: Type.Optional(
                Type.String({
                  description:
                    'Expression to group debounced executions. Supports $workspace and $args[name]. Default: $workspace/flow/<flow_path>-<step_id>',
                }),
              ),
              debounce_args_to_accumulate: Type.Optional(
                Type.Array(Type.String(), {
                  description: 'Array-type arguments to accumulate across debounced executions',
                }),
              ),
              max_total_debouncing_time: Type.Optional(
                Type.Integer({
                  description: 'Maximum total time in seconds before forced execution',
                }),
              ),
              max_total_debounces_amount: Type.Optional(
                Type.Integer({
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
    BranchAllSchema: Type.Object(
      {
        branches: Type.Array(
          Type.Object({
            summary: Type.Optional(
              Type.String({ description: "Short description of this branch's purpose" }),
            ),
            skip_failure: Type.Optional(
              Type.Boolean({
                description: "If true, failure in this branch doesn't fail the entire flow",
              }),
            ),
            modules: Type.Array(Type.Ref('FlowModuleSchema'), {
              description: 'Steps to execute in this branch',
            }),
          }),
          {
            description: 'Array of branches that all execute (either in parallel or sequentially)',
          },
        ),
        type: Type.Literal('branchall'),
        parallel: Type.Optional(
          Type.Boolean({
            description:
              'If true, all branches execute concurrently. If false, they execute sequentially',
          }),
        ),
        parallelism: Type.Optional(InputTransformSchema),
      },
      {
        description:
          'Parallel branching where all branches execute simultaneously. Unlike BranchOne, all branches run regardless of conditions. Useful for executing independent tasks concurrently',
      },
    ),
    BranchOneSchema: Type.Object(
      {
        branches: Type.Array(
          Type.Object({
            summary: Type.Optional(
              Type.String({ description: 'Short description of this branch condition' }),
            ),
            expr: Type.String({
              description:
                "JavaScript expression that returns boolean. Can use 'results.step_id' or 'flow_input'. First true expr wins",
            }),
            modules: Type.Array(Type.Ref('FlowModuleSchema'), {
              description: "Steps to execute if this branch's expr is true",
            }),
          }),
          {
            description:
              'Array of branches to evaluate in order. The first branch with expr evaluating to true executes',
          },
        ),
        default: Type.Array(Type.Ref('FlowModuleSchema'), {
          description: 'Steps to execute if no branch expressions match',
        }),
        type: Type.Literal('branchone'),
      },
      {
        description:
          'Conditional branching where only the first matching branch executes. Branches are evaluated in order, and the first one with a true expression runs. If no branches match, the default branch executes',
      },
    ),
    ForloopFlowSchema: Type.Object(
      {
        modules: Type.Array(Type.Ref('FlowModuleSchema'), {
          description:
            "Steps to execute for each iteration. These can reference the iteration value via 'flow_input.iter.value'",
        }),
        iterator: InputTransformSchema,
        skip_failures: Type.Boolean({
          description:
            "If true, iteration failures don't stop the loop. Failed iterations return null",
        }),
        failure_threshold: Type.Optional(InputTransformSchema),
        type: Type.Literal('forloopflow'),
        parallel: Type.Optional(
          Type.Boolean({
            description:
              'If true, iterations run concurrently (faster for I/O-bound operations). Use with parallelism to control concurrency',
          }),
        ),
        parallelism: Type.Optional(InputTransformSchema),
        squash: Type.Optional(Type.Boolean()),
        iteration_label: Type.Optional(InputTransformSchema),
      },
      {
        description:
          "Executes nested modules in a loop over an iterator. Inside the loop, use 'flow_input.iter.value' to access the current iteration value, and 'flow_input.iter.index' for the index. Supports parallel execution for better performance on I/O-bound operations",
      },
    ),
    WhileloopFlowSchema: Type.Object(
      {
        modules: Type.Array(Type.Ref('FlowModuleSchema'), {
          description: 'Steps to execute in each iteration',
        }),
        skip_failures: Type.Boolean({
          description:
            "If true, iteration failures don't stop the loop. Failed iterations return null",
        }),
        type: Type.Literal('whileloopflow'),
        parallel: Type.Optional(
          Type.Boolean({
            description: 'If true, iterations run concurrently (use with caution in while loops)',
          }),
        ),
        parallelism: Type.Optional(InputTransformSchema),
        squash: Type.Optional(Type.Boolean()),
        max_iterations: Type.Optional(
          Type.Integer({
            minimum: 1,
            description:
              "Maximum number of iterations. Checked after each iteration; when reached and stop_after_if did not stop the loop, the loop fails with an error named 'LoopExhausted'",
          }),
        ),
        max_duration_secs: Type.Optional(
          Type.Integer({
            minimum: 1,
            description:
              "Maximum wall-clock seconds since the first iteration started, checked after each iteration. A running iteration is not interrupted, so the loop can exceed the limit by up to one iteration; the timeout of the body's steps caps an iteration. When reached and stop_after_if did not stop the loop, the loop fails with an error named 'LoopExhausted'",
          }),
        ),
        failure_threshold: Type.Optional(InputTransformSchema),
      },
      {
        description:
          "Executes nested modules repeatedly until stopped. The implicit iterator is the iteration counter, so 'flow_input.iter.value' equals 'flow_input.iter.index' (0, 1, 2, ...) and never carries state. To carry state across iterations, a step reads its own previous-iteration result via 'results.<its_own_id>' with a first-iteration fallback - the loop's stop_after_if must then be on that inner step (a plain single-step body with stop_after_if on the loop module does not resolve 'results' across iterations and never terminates); plain counters can instead be derived from 'flow_input.iter.index', which works in every configuration. stop_after_if is evaluated after each iteration - on the loop module 'result' is the last iteration's result",
      },
    ),
    AiAgentSchema: Type.Object(
      {
        input_transforms: Type.Object(
          {
            provider: Type.Optional(ProviderTransformSchema),
            output_type: Type.Optional(InputTransformSchema),
            user_message: Type.Optional(InputTransformSchema),
            system_prompt: Type.Optional(InputTransformSchema),
            streaming: Type.Optional(InputTransformSchema),
            memory: Type.Optional(
              Type.Union(
                [
                  Type.Object(
                    { value: MemoryConfigSchema, type: Type.Literal('static') },
                    { description: 'Static memory configuration passed directly to the AI agent' },
                  ),
                  Type.Intersect([
                    JavascriptTransformSchema,
                    Type.Object({ type: Type.Literal('javascript') }),
                  ]),
                  Type.Intersect([AiTransformSchema, Type.Object({ type: Type.Literal('ai') })]),
                ],
                {
                  description:
                    'Memory configuration - can be static (MemoryConfig), JavaScript expression, or AI-determined',
                },
              ),
            ),
            memory_id: Type.Optional(InputTransformSchema),
            previous_messages: Type.Optional(InputTransformSchema),
            output_schema: Type.Optional(InputTransformSchema),
            user_attachments: Type.Optional(InputTransformSchema),
            enabled_tools: Type.Optional(InputTransformSchema),
            max_completion_tokens: Type.Optional(InputTransformSchema),
            temperature: Type.Optional(InputTransformSchema),
            max_iterations: Type.Optional(InputTransformSchema),
            model: Type.Optional(InputTransformSchema),
            reasoning_effort: Type.Optional(InputTransformSchema),
          },
          { description: 'Input parameters for the AI agent mapped to their values' },
        ),
        tools: Type.Optional(
          Type.Array(
            Type.Object(
              {
                id: Type.String({
                  description:
                    "Unique identifier for this tool. Cannot contain spaces - use underscores instead (e.g., 'get_user_data' not 'get user data')",
                }),
                summary: Type.Optional(
                  Type.String({
                    description:
                      "The name the AI agent calls this tool by, not a human label. On a flowmodule tool it must match ^[a-zA-Z0-9_]+$ - letters, numbers and underscores only (e.g. 'search_documentation', not 'Search documentation') - and always be set; on an mcp, websearch or question tool it is a plain label. Put the human-readable explanation in 'description'.",
                  }),
                ),
                description: Type.Optional(
                  Type.String({
                    description:
                      'Free-text description of the tool given to the AI to decide when and how to call it. Overrides the description auto-derived from the underlying script.',
                  }),
                ),
                job_token_scopes: Type.Optional(
                  Type.Union([
                    Type.Array(Type.String(), {
                      description:
                        "Scopes the token of this tool's jobs is restricted to, on top of the agent step's own restriction: a tool can only narrow it.",
                    }),
                    Type.Null(),
                  ]),
                ),
                requires_approval: Type.Optional(
                  Type.Boolean({
                    description:
                      "Flowmodule and mcp tools only. Each call waits for a person to approve or reject it from the flow's run page or chat, without the agent holding a worker. Calls in the same turn that do not require approval run right away. A rejected call, or one nobody answers within 30 minutes, is reported to the AI as not run.",
                  }),
                ),
                background: Type.Optional(
                  Type.Boolean({
                    description:
                      "Flowmodule tools only. The agent is answered as soon as the tool's job starts and keeps working; the job's result reaches it in a later message. If the agent finishes its answer first, it stops without holding a worker until the job is done, then continues with the result.",
                  }),
                ),
                background_after_secs: Type.Optional(
                  Type.Integer({
                    minimum: 1,
                    description:
                      "Flowmodule tools only, with background unset. The agent waits up to this many seconds for the tool's job and gets its result as usual; a job still running then continues as a background one, its result reaching the agent in a later message.",
                  }),
                ),
                value: Type.Union(
                  [
                    Type.Intersect(
                      [
                        Type.Object({ tool_type: Type.Literal('flowmodule') }),
                        Type.Ref('FlowModuleValueSchema'),
                      ],
                      {
                        description:
                          'A tool implemented as a flow module (script, flow, etc.). The AI can call this like any other flow module',
                      },
                    ),
                    Type.Object(
                      {
                        tool_type: Type.Literal('mcp'),
                        resource_path: Type.String({
                          description: 'Path to the MCP resource/server configuration',
                        }),
                        include_tools: Type.Optional(
                          Type.Array(Type.String(), {
                            description:
                              'Whitelist of specific tools to include from this MCP server',
                          }),
                        ),
                        exclude_tools: Type.Optional(
                          Type.Array(Type.String(), {
                            description: 'Blacklist of tools to exclude from this MCP server',
                          }),
                        ),
                      },
                      {
                        description:
                          'Reference to an external MCP (Model Context Protocol) tool. The AI can call tools from MCP servers',
                      },
                    ),
                    Type.Object(
                      { tool_type: Type.Literal('websearch') },
                      {
                        description:
                          'A tool implemented as a websearch tool. The AI can call this like any other websearch tool',
                      },
                    ),
                    Type.Object(
                      {
                        tool_type: Type.Literal('question'),
                        timeout: Type.Optional(
                          Type.Integer({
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
        type: Type.Literal('aiagent'),
        tag: Type.Optional(
          Type.String({
            description:
              "Worker group tag for execution routing. If not set, the AI agent step runs on the flow's tag (default `flow`)",
          }),
        ),
        omit_output_from_conversation: Type.Optional(
          Type.Boolean({
            description:
              'If true, this AI agent step does not persist its assistant or tool messages to the flow conversation when chat mode is enabled.',
            default: false,
          }),
        ),
        agent: Type.Optional(
          Type.String({
            description:
              "Path of a reusable `ai_agent` resource (hybrid linking). When set, the agent brain\nconfig (provider/model/system prompt/etc.) and tool set are resolved at runtime from\nthat resource; the module's input_transforms then only carry the flow-local inputs\n(user_message, user_attachments, enabled_tools and the history inputs memory_id and previous_messages)\nand, optionally, the `model` and `reasoning_effort` overrides of what the agent saved.\n",
          }),
        ),
        tool_inputs: Type.Optional(
          Type.Record(Type.String(), Type.Record(Type.String(), InputTransformSchema), {
            description:
              "Host-local wiring for an agent's tool inputs, keyed by tool id then input key. Binds the\nreferenced agent's tools to this flow's context (flow_input/results) without mutating the\nshared resource; overlaid onto the tools' input_transforms at runtime — including when\n`agent` is unset, since a step forked for editing keeps these overrides until it is saved\nback or unlinked.\n",
          }),
        ),
        parallel: Type.Optional(
          Type.Boolean({
            description: 'If true, the agent can execute multiple tool calls in parallel',
          }),
        ),
      },
      {
        description:
          'AI agent step that can use tools to accomplish tasks. The agent receives inputs and can call any of its configured tools to complete the task',
      },
    ),
    FlowModuleValueSchema: Type.Union(
      [
        Type.Intersect([RawScriptSchema, Type.Object({ type: Type.Literal('rawscript') })]),
        Type.Intersect([PathScriptSchema, Type.Object({ type: Type.Literal('script') })]),
        Type.Intersect([PathFlowSchema, Type.Object({ type: Type.Literal('flow') })]),
        Type.Intersect([
          Type.Ref('ForloopFlowSchema'),
          Type.Object({ type: Type.Literal('forloopflow') }),
        ]),
        Type.Intersect([
          Type.Ref('WhileloopFlowSchema'),
          Type.Object({ type: Type.Literal('whileloopflow') }),
        ]),
        Type.Intersect([
          Type.Ref('BranchOneSchema'),
          Type.Object({ type: Type.Literal('branchone') }),
        ]),
        Type.Intersect([
          Type.Ref('BranchAllSchema'),
          Type.Object({ type: Type.Literal('branchall') }),
        ]),
        Type.Intersect([IdentitySchema, Type.Object({ type: Type.Literal('identity') })]),
        Type.Intersect([Type.Ref('AiAgentSchema'), Type.Object({ type: Type.Literal('aiagent') })]),
        Type.Intersect([AiDecisionSchema, Type.Object({ type: Type.Literal('aidecision') })]),
      ],
      {
        description:
          'The actual implementation of a flow step. Can be a script (inline or referenced), subflow, loop, branch, or special module type',
      },
    ),
  },
  'FlowModuleValueSchema',
  { ref: 'FlowModuleValue' },
)

export type FlowModuleValue = Static<typeof FlowModuleValueSchema>

export const ForloopFlowSchema = Type.Cyclic(
  {
    FlowModuleSchema: Type.Object(
      {
        id: Type.String({
          description:
            "Unique identifier for this step. Used to reference results via 'results.step_id'. Must be a valid identifier (alphanumeric, underscore, hyphen)",
        }),
        value: Type.Ref('FlowModuleValueSchema'),
        stop_after_if: Type.Optional(StopAfterIfSchema),
        stop_after_all_iters_if: Type.Optional(StopAfterIfSchema),
        skip_if: Type.Optional(
          Type.Object(
            {
              expr: Type.String({
                description:
                  "JavaScript expression that returns true to skip. Can use 'flow_input' or 'results.<step_id>'",
              }),
            },
            {
              description: 'Conditionally skip this step based on previous results or flow inputs',
            },
          ),
        ),
        sleep: Type.Optional(InputTransformSchema),
        cache_ttl: Type.Optional(
          Type.Number({ description: "Cache duration in seconds for this step's results" }),
        ),
        cache_ignore_s3_path: Type.Optional(Type.Boolean()),
        timeout: Type.Optional(InputTransformSchema),
        delete_after_secs: Type.Optional(
          Type.Integer({
            description:
              "If set, delete the step's args, result and logs after this many seconds following job completion",
          }),
        ),
        summary: Type.Optional(
          Type.String({ description: 'Short description of what this step does' }),
        ),
        mock: Type.Optional(
          Type.Object(
            {
              enabled: Type.Optional(
                Type.Boolean({ description: 'If true, return mock value instead of executing' }),
              ),
              return_value: Type.Optional(Type.Any({ description: 'Value to return when mocked' })),
              preview_only: Type.Optional(
                Type.Boolean({
                  description:
                    'If true, the mock applies only to runs started as a flow preview (from the editor, and every job under it, subflows included). Absent or false, it applies to every run.',
                }),
              ),
            },
            { description: 'Mock configuration for testing without executing the actual step' },
          ),
        ),
        suspend: Type.Optional(
          Type.Object(
            {
              required_events: Type.Optional(
                Type.Integer({ description: 'Number of approvals required before continuing' }),
              ),
              timeout: Type.Optional(
                Type.Integer({
                  description: 'Timeout in seconds before auto-continuing or canceling',
                }),
              ),
              resume_form: Type.Optional(
                Type.Object(
                  {
                    schema: Type.Optional(
                      Type.Object({}, { description: 'JSON Schema for the resume form' }),
                    ),
                  },
                  { description: 'Form schema for collecting input when resuming' },
                ),
              ),
              user_auth_required: Type.Optional(
                Type.Boolean({ description: 'If true, only authenticated users can approve' }),
              ),
              user_groups_required: Type.Optional(InputTransformSchema),
              self_approval_disabled: Type.Optional(
                Type.Boolean({
                  description: 'If true, the user who started the flow cannot approve',
                }),
              ),
              hide_cancel: Type.Optional(
                Type.Boolean({
                  description: 'If true, hide the cancel button on the approval form',
                }),
              ),
              continue_on_disapprove_timeout: Type.Optional(
                Type.Boolean({
                  description: 'If true, continue flow on timeout instead of canceling',
                }),
              ),
              skin: Type.Optional(
                Type.Union([Type.Literal('detailed'), Type.Literal('minimal')], {
                  description:
                    "How the approval request is presented, on the approval page and in Slack/Teams approval messages. 'detailed' (used when unset) shows the flow details (arguments, graph, approvers); 'minimal' shows only the request: the step description, form and approve/reject actions",
                }),
              ),
              show_on_home: Type.Optional(
                Type.Boolean({
                  description:
                    'If true, a run waiting on this step is listed on the Home page of each user who can approve it. Leave unset when the approval request is sent through another channel (Slack, Discord, email), so it does not sit there unanswered',
                }),
              ),
            },
            { description: 'Configuration for approval/resume steps that wait for user input' },
          ),
        ),
        priority: Type.Optional(
          Type.Number({
            description: 'Execution priority for this step (higher numbers run first)',
          }),
        ),
        continue_on_error: Type.Optional(
          Type.Boolean({ description: 'If true, flow continues even if this step fails' }),
        ),
        job_token_scopes: Type.Optional(
          Type.Union([
            Type.Array(Type.String(), {
              description:
                "Scopes the token of this step's jobs is restricted to (domain:action[:resource], e.g. oidc:write), on top of the flow's own restriction: a step can only narrow it. Applies to everything the step runs (loop and branch bodies, AI agent tools).",
            }),
            Type.Null(),
          ]),
        ),
        retry: Type.Optional(RetrySchema),
        debouncing: Type.Optional(
          Type.Object(
            {
              debounce_delay_s: Type.Optional(
                Type.Integer({
                  description:
                    "Delay in seconds to debounce this step's executions across flow runs",
                }),
              ),
              debounce_key: Type.Optional(
                Type.String({
                  description:
                    'Expression to group debounced executions. Supports $workspace and $args[name]. Default: $workspace/flow/<flow_path>-<step_id>',
                }),
              ),
              debounce_args_to_accumulate: Type.Optional(
                Type.Array(Type.String(), {
                  description: 'Array-type arguments to accumulate across debounced executions',
                }),
              ),
              max_total_debouncing_time: Type.Optional(
                Type.Integer({
                  description: 'Maximum total time in seconds before forced execution',
                }),
              ),
              max_total_debounces_amount: Type.Optional(
                Type.Integer({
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
    BranchAllSchema: Type.Object(
      {
        branches: Type.Array(
          Type.Object({
            summary: Type.Optional(
              Type.String({ description: "Short description of this branch's purpose" }),
            ),
            skip_failure: Type.Optional(
              Type.Boolean({
                description: "If true, failure in this branch doesn't fail the entire flow",
              }),
            ),
            modules: Type.Array(Type.Ref('FlowModuleSchema'), {
              description: 'Steps to execute in this branch',
            }),
          }),
          {
            description: 'Array of branches that all execute (either in parallel or sequentially)',
          },
        ),
        type: Type.Literal('branchall'),
        parallel: Type.Optional(
          Type.Boolean({
            description:
              'If true, all branches execute concurrently. If false, they execute sequentially',
          }),
        ),
        parallelism: Type.Optional(InputTransformSchema),
      },
      {
        description:
          'Parallel branching where all branches execute simultaneously. Unlike BranchOne, all branches run regardless of conditions. Useful for executing independent tasks concurrently',
      },
    ),
    BranchOneSchema: Type.Object(
      {
        branches: Type.Array(
          Type.Object({
            summary: Type.Optional(
              Type.String({ description: 'Short description of this branch condition' }),
            ),
            expr: Type.String({
              description:
                "JavaScript expression that returns boolean. Can use 'results.step_id' or 'flow_input'. First true expr wins",
            }),
            modules: Type.Array(Type.Ref('FlowModuleSchema'), {
              description: "Steps to execute if this branch's expr is true",
            }),
          }),
          {
            description:
              'Array of branches to evaluate in order. The first branch with expr evaluating to true executes',
          },
        ),
        default: Type.Array(Type.Ref('FlowModuleSchema'), {
          description: 'Steps to execute if no branch expressions match',
        }),
        type: Type.Literal('branchone'),
      },
      {
        description:
          'Conditional branching where only the first matching branch executes. Branches are evaluated in order, and the first one with a true expression runs. If no branches match, the default branch executes',
      },
    ),
    WhileloopFlowSchema: Type.Object(
      {
        modules: Type.Array(Type.Ref('FlowModuleSchema'), {
          description: 'Steps to execute in each iteration',
        }),
        skip_failures: Type.Boolean({
          description:
            "If true, iteration failures don't stop the loop. Failed iterations return null",
        }),
        type: Type.Literal('whileloopflow'),
        parallel: Type.Optional(
          Type.Boolean({
            description: 'If true, iterations run concurrently (use with caution in while loops)',
          }),
        ),
        parallelism: Type.Optional(InputTransformSchema),
        squash: Type.Optional(Type.Boolean()),
        max_iterations: Type.Optional(
          Type.Integer({
            minimum: 1,
            description:
              "Maximum number of iterations. Checked after each iteration; when reached and stop_after_if did not stop the loop, the loop fails with an error named 'LoopExhausted'",
          }),
        ),
        max_duration_secs: Type.Optional(
          Type.Integer({
            minimum: 1,
            description:
              "Maximum wall-clock seconds since the first iteration started, checked after each iteration. A running iteration is not interrupted, so the loop can exceed the limit by up to one iteration; the timeout of the body's steps caps an iteration. When reached and stop_after_if did not stop the loop, the loop fails with an error named 'LoopExhausted'",
          }),
        ),
        failure_threshold: Type.Optional(InputTransformSchema),
      },
      {
        description:
          "Executes nested modules repeatedly until stopped. The implicit iterator is the iteration counter, so 'flow_input.iter.value' equals 'flow_input.iter.index' (0, 1, 2, ...) and never carries state. To carry state across iterations, a step reads its own previous-iteration result via 'results.<its_own_id>' with a first-iteration fallback - the loop's stop_after_if must then be on that inner step (a plain single-step body with stop_after_if on the loop module does not resolve 'results' across iterations and never terminates); plain counters can instead be derived from 'flow_input.iter.index', which works in every configuration. stop_after_if is evaluated after each iteration - on the loop module 'result' is the last iteration's result",
      },
    ),
    FlowModuleValueSchema: Type.Union(
      [
        Type.Intersect([RawScriptSchema, Type.Object({ type: Type.Literal('rawscript') })]),
        Type.Intersect([PathScriptSchema, Type.Object({ type: Type.Literal('script') })]),
        Type.Intersect([PathFlowSchema, Type.Object({ type: Type.Literal('flow') })]),
        Type.Intersect([
          Type.Ref('ForloopFlowSchema'),
          Type.Object({ type: Type.Literal('forloopflow') }),
        ]),
        Type.Intersect([
          Type.Ref('WhileloopFlowSchema'),
          Type.Object({ type: Type.Literal('whileloopflow') }),
        ]),
        Type.Intersect([
          Type.Ref('BranchOneSchema'),
          Type.Object({ type: Type.Literal('branchone') }),
        ]),
        Type.Intersect([
          Type.Ref('BranchAllSchema'),
          Type.Object({ type: Type.Literal('branchall') }),
        ]),
        Type.Intersect([IdentitySchema, Type.Object({ type: Type.Literal('identity') })]),
        Type.Intersect([Type.Ref('AiAgentSchema'), Type.Object({ type: Type.Literal('aiagent') })]),
        Type.Intersect([AiDecisionSchema, Type.Object({ type: Type.Literal('aidecision') })]),
      ],
      {
        description:
          'The actual implementation of a flow step. Can be a script (inline or referenced), subflow, loop, branch, or special module type',
      },
    ),
    AiAgentSchema: Type.Object(
      {
        input_transforms: Type.Object(
          {
            provider: Type.Optional(ProviderTransformSchema),
            output_type: Type.Optional(InputTransformSchema),
            user_message: Type.Optional(InputTransformSchema),
            system_prompt: Type.Optional(InputTransformSchema),
            streaming: Type.Optional(InputTransformSchema),
            memory: Type.Optional(
              Type.Union(
                [
                  Type.Object(
                    { value: MemoryConfigSchema, type: Type.Literal('static') },
                    { description: 'Static memory configuration passed directly to the AI agent' },
                  ),
                  Type.Intersect([
                    JavascriptTransformSchema,
                    Type.Object({ type: Type.Literal('javascript') }),
                  ]),
                  Type.Intersect([AiTransformSchema, Type.Object({ type: Type.Literal('ai') })]),
                ],
                {
                  description:
                    'Memory configuration - can be static (MemoryConfig), JavaScript expression, or AI-determined',
                },
              ),
            ),
            memory_id: Type.Optional(InputTransformSchema),
            previous_messages: Type.Optional(InputTransformSchema),
            output_schema: Type.Optional(InputTransformSchema),
            user_attachments: Type.Optional(InputTransformSchema),
            enabled_tools: Type.Optional(InputTransformSchema),
            max_completion_tokens: Type.Optional(InputTransformSchema),
            temperature: Type.Optional(InputTransformSchema),
            max_iterations: Type.Optional(InputTransformSchema),
            model: Type.Optional(InputTransformSchema),
            reasoning_effort: Type.Optional(InputTransformSchema),
          },
          { description: 'Input parameters for the AI agent mapped to their values' },
        ),
        tools: Type.Optional(
          Type.Array(
            Type.Object(
              {
                id: Type.String({
                  description:
                    "Unique identifier for this tool. Cannot contain spaces - use underscores instead (e.g., 'get_user_data' not 'get user data')",
                }),
                summary: Type.Optional(
                  Type.String({
                    description:
                      "The name the AI agent calls this tool by, not a human label. On a flowmodule tool it must match ^[a-zA-Z0-9_]+$ - letters, numbers and underscores only (e.g. 'search_documentation', not 'Search documentation') - and always be set; on an mcp, websearch or question tool it is a plain label. Put the human-readable explanation in 'description'.",
                  }),
                ),
                description: Type.Optional(
                  Type.String({
                    description:
                      'Free-text description of the tool given to the AI to decide when and how to call it. Overrides the description auto-derived from the underlying script.',
                  }),
                ),
                job_token_scopes: Type.Optional(
                  Type.Union([
                    Type.Array(Type.String(), {
                      description:
                        "Scopes the token of this tool's jobs is restricted to, on top of the agent step's own restriction: a tool can only narrow it.",
                    }),
                    Type.Null(),
                  ]),
                ),
                requires_approval: Type.Optional(
                  Type.Boolean({
                    description:
                      "Flowmodule and mcp tools only. Each call waits for a person to approve or reject it from the flow's run page or chat, without the agent holding a worker. Calls in the same turn that do not require approval run right away. A rejected call, or one nobody answers within 30 minutes, is reported to the AI as not run.",
                  }),
                ),
                background: Type.Optional(
                  Type.Boolean({
                    description:
                      "Flowmodule tools only. The agent is answered as soon as the tool's job starts and keeps working; the job's result reaches it in a later message. If the agent finishes its answer first, it stops without holding a worker until the job is done, then continues with the result.",
                  }),
                ),
                background_after_secs: Type.Optional(
                  Type.Integer({
                    minimum: 1,
                    description:
                      "Flowmodule tools only, with background unset. The agent waits up to this many seconds for the tool's job and gets its result as usual; a job still running then continues as a background one, its result reaching the agent in a later message.",
                  }),
                ),
                value: Type.Union(
                  [
                    Type.Intersect(
                      [
                        Type.Object({ tool_type: Type.Literal('flowmodule') }),
                        Type.Ref('FlowModuleValueSchema'),
                      ],
                      {
                        description:
                          'A tool implemented as a flow module (script, flow, etc.). The AI can call this like any other flow module',
                      },
                    ),
                    Type.Object(
                      {
                        tool_type: Type.Literal('mcp'),
                        resource_path: Type.String({
                          description: 'Path to the MCP resource/server configuration',
                        }),
                        include_tools: Type.Optional(
                          Type.Array(Type.String(), {
                            description:
                              'Whitelist of specific tools to include from this MCP server',
                          }),
                        ),
                        exclude_tools: Type.Optional(
                          Type.Array(Type.String(), {
                            description: 'Blacklist of tools to exclude from this MCP server',
                          }),
                        ),
                      },
                      {
                        description:
                          'Reference to an external MCP (Model Context Protocol) tool. The AI can call tools from MCP servers',
                      },
                    ),
                    Type.Object(
                      { tool_type: Type.Literal('websearch') },
                      {
                        description:
                          'A tool implemented as a websearch tool. The AI can call this like any other websearch tool',
                      },
                    ),
                    Type.Object(
                      {
                        tool_type: Type.Literal('question'),
                        timeout: Type.Optional(
                          Type.Integer({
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
        type: Type.Literal('aiagent'),
        tag: Type.Optional(
          Type.String({
            description:
              "Worker group tag for execution routing. If not set, the AI agent step runs on the flow's tag (default `flow`)",
          }),
        ),
        omit_output_from_conversation: Type.Optional(
          Type.Boolean({
            description:
              'If true, this AI agent step does not persist its assistant or tool messages to the flow conversation when chat mode is enabled.',
            default: false,
          }),
        ),
        agent: Type.Optional(
          Type.String({
            description:
              "Path of a reusable `ai_agent` resource (hybrid linking). When set, the agent brain\nconfig (provider/model/system prompt/etc.) and tool set are resolved at runtime from\nthat resource; the module's input_transforms then only carry the flow-local inputs\n(user_message, user_attachments, enabled_tools and the history inputs memory_id and previous_messages)\nand, optionally, the `model` and `reasoning_effort` overrides of what the agent saved.\n",
          }),
        ),
        tool_inputs: Type.Optional(
          Type.Record(Type.String(), Type.Record(Type.String(), InputTransformSchema), {
            description:
              "Host-local wiring for an agent's tool inputs, keyed by tool id then input key. Binds the\nreferenced agent's tools to this flow's context (flow_input/results) without mutating the\nshared resource; overlaid onto the tools' input_transforms at runtime — including when\n`agent` is unset, since a step forked for editing keeps these overrides until it is saved\nback or unlinked.\n",
          }),
        ),
        parallel: Type.Optional(
          Type.Boolean({
            description: 'If true, the agent can execute multiple tool calls in parallel',
          }),
        ),
      },
      {
        description:
          'AI agent step that can use tools to accomplish tasks. The agent receives inputs and can call any of its configured tools to complete the task',
      },
    ),
    ForloopFlowSchema: Type.Object(
      {
        modules: Type.Array(Type.Ref('FlowModuleSchema'), {
          description:
            "Steps to execute for each iteration. These can reference the iteration value via 'flow_input.iter.value'",
        }),
        iterator: InputTransformSchema,
        skip_failures: Type.Boolean({
          description:
            "If true, iteration failures don't stop the loop. Failed iterations return null",
        }),
        failure_threshold: Type.Optional(InputTransformSchema),
        type: Type.Literal('forloopflow'),
        parallel: Type.Optional(
          Type.Boolean({
            description:
              'If true, iterations run concurrently (faster for I/O-bound operations). Use with parallelism to control concurrency',
          }),
        ),
        parallelism: Type.Optional(InputTransformSchema),
        squash: Type.Optional(Type.Boolean()),
        iteration_label: Type.Optional(InputTransformSchema),
      },
      {
        description:
          "Executes nested modules in a loop over an iterator. Inside the loop, use 'flow_input.iter.value' to access the current iteration value, and 'flow_input.iter.index' for the index. Supports parallel execution for better performance on I/O-bound operations",
      },
    ),
  },
  'ForloopFlowSchema',
  { ref: 'ForloopFlow' },
)

export type ForloopFlow = Static<typeof ForloopFlowSchema>

export const WhileloopFlowSchema = Type.Cyclic(
  {
    FlowModuleSchema: Type.Object(
      {
        id: Type.String({
          description:
            "Unique identifier for this step. Used to reference results via 'results.step_id'. Must be a valid identifier (alphanumeric, underscore, hyphen)",
        }),
        value: Type.Ref('FlowModuleValueSchema'),
        stop_after_if: Type.Optional(StopAfterIfSchema),
        stop_after_all_iters_if: Type.Optional(StopAfterIfSchema),
        skip_if: Type.Optional(
          Type.Object(
            {
              expr: Type.String({
                description:
                  "JavaScript expression that returns true to skip. Can use 'flow_input' or 'results.<step_id>'",
              }),
            },
            {
              description: 'Conditionally skip this step based on previous results or flow inputs',
            },
          ),
        ),
        sleep: Type.Optional(InputTransformSchema),
        cache_ttl: Type.Optional(
          Type.Number({ description: "Cache duration in seconds for this step's results" }),
        ),
        cache_ignore_s3_path: Type.Optional(Type.Boolean()),
        timeout: Type.Optional(InputTransformSchema),
        delete_after_secs: Type.Optional(
          Type.Integer({
            description:
              "If set, delete the step's args, result and logs after this many seconds following job completion",
          }),
        ),
        summary: Type.Optional(
          Type.String({ description: 'Short description of what this step does' }),
        ),
        mock: Type.Optional(
          Type.Object(
            {
              enabled: Type.Optional(
                Type.Boolean({ description: 'If true, return mock value instead of executing' }),
              ),
              return_value: Type.Optional(Type.Any({ description: 'Value to return when mocked' })),
              preview_only: Type.Optional(
                Type.Boolean({
                  description:
                    'If true, the mock applies only to runs started as a flow preview (from the editor, and every job under it, subflows included). Absent or false, it applies to every run.',
                }),
              ),
            },
            { description: 'Mock configuration for testing without executing the actual step' },
          ),
        ),
        suspend: Type.Optional(
          Type.Object(
            {
              required_events: Type.Optional(
                Type.Integer({ description: 'Number of approvals required before continuing' }),
              ),
              timeout: Type.Optional(
                Type.Integer({
                  description: 'Timeout in seconds before auto-continuing or canceling',
                }),
              ),
              resume_form: Type.Optional(
                Type.Object(
                  {
                    schema: Type.Optional(
                      Type.Object({}, { description: 'JSON Schema for the resume form' }),
                    ),
                  },
                  { description: 'Form schema for collecting input when resuming' },
                ),
              ),
              user_auth_required: Type.Optional(
                Type.Boolean({ description: 'If true, only authenticated users can approve' }),
              ),
              user_groups_required: Type.Optional(InputTransformSchema),
              self_approval_disabled: Type.Optional(
                Type.Boolean({
                  description: 'If true, the user who started the flow cannot approve',
                }),
              ),
              hide_cancel: Type.Optional(
                Type.Boolean({
                  description: 'If true, hide the cancel button on the approval form',
                }),
              ),
              continue_on_disapprove_timeout: Type.Optional(
                Type.Boolean({
                  description: 'If true, continue flow on timeout instead of canceling',
                }),
              ),
              skin: Type.Optional(
                Type.Union([Type.Literal('detailed'), Type.Literal('minimal')], {
                  description:
                    "How the approval request is presented, on the approval page and in Slack/Teams approval messages. 'detailed' (used when unset) shows the flow details (arguments, graph, approvers); 'minimal' shows only the request: the step description, form and approve/reject actions",
                }),
              ),
              show_on_home: Type.Optional(
                Type.Boolean({
                  description:
                    'If true, a run waiting on this step is listed on the Home page of each user who can approve it. Leave unset when the approval request is sent through another channel (Slack, Discord, email), so it does not sit there unanswered',
                }),
              ),
            },
            { description: 'Configuration for approval/resume steps that wait for user input' },
          ),
        ),
        priority: Type.Optional(
          Type.Number({
            description: 'Execution priority for this step (higher numbers run first)',
          }),
        ),
        continue_on_error: Type.Optional(
          Type.Boolean({ description: 'If true, flow continues even if this step fails' }),
        ),
        job_token_scopes: Type.Optional(
          Type.Union([
            Type.Array(Type.String(), {
              description:
                "Scopes the token of this step's jobs is restricted to (domain:action[:resource], e.g. oidc:write), on top of the flow's own restriction: a step can only narrow it. Applies to everything the step runs (loop and branch bodies, AI agent tools).",
            }),
            Type.Null(),
          ]),
        ),
        retry: Type.Optional(RetrySchema),
        debouncing: Type.Optional(
          Type.Object(
            {
              debounce_delay_s: Type.Optional(
                Type.Integer({
                  description:
                    "Delay in seconds to debounce this step's executions across flow runs",
                }),
              ),
              debounce_key: Type.Optional(
                Type.String({
                  description:
                    'Expression to group debounced executions. Supports $workspace and $args[name]. Default: $workspace/flow/<flow_path>-<step_id>',
                }),
              ),
              debounce_args_to_accumulate: Type.Optional(
                Type.Array(Type.String(), {
                  description: 'Array-type arguments to accumulate across debounced executions',
                }),
              ),
              max_total_debouncing_time: Type.Optional(
                Type.Integer({
                  description: 'Maximum total time in seconds before forced execution',
                }),
              ),
              max_total_debounces_amount: Type.Optional(
                Type.Integer({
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
    BranchAllSchema: Type.Object(
      {
        branches: Type.Array(
          Type.Object({
            summary: Type.Optional(
              Type.String({ description: "Short description of this branch's purpose" }),
            ),
            skip_failure: Type.Optional(
              Type.Boolean({
                description: "If true, failure in this branch doesn't fail the entire flow",
              }),
            ),
            modules: Type.Array(Type.Ref('FlowModuleSchema'), {
              description: 'Steps to execute in this branch',
            }),
          }),
          {
            description: 'Array of branches that all execute (either in parallel or sequentially)',
          },
        ),
        type: Type.Literal('branchall'),
        parallel: Type.Optional(
          Type.Boolean({
            description:
              'If true, all branches execute concurrently. If false, they execute sequentially',
          }),
        ),
        parallelism: Type.Optional(InputTransformSchema),
      },
      {
        description:
          'Parallel branching where all branches execute simultaneously. Unlike BranchOne, all branches run regardless of conditions. Useful for executing independent tasks concurrently',
      },
    ),
    BranchOneSchema: Type.Object(
      {
        branches: Type.Array(
          Type.Object({
            summary: Type.Optional(
              Type.String({ description: 'Short description of this branch condition' }),
            ),
            expr: Type.String({
              description:
                "JavaScript expression that returns boolean. Can use 'results.step_id' or 'flow_input'. First true expr wins",
            }),
            modules: Type.Array(Type.Ref('FlowModuleSchema'), {
              description: "Steps to execute if this branch's expr is true",
            }),
          }),
          {
            description:
              'Array of branches to evaluate in order. The first branch with expr evaluating to true executes',
          },
        ),
        default: Type.Array(Type.Ref('FlowModuleSchema'), {
          description: 'Steps to execute if no branch expressions match',
        }),
        type: Type.Literal('branchone'),
      },
      {
        description:
          'Conditional branching where only the first matching branch executes. Branches are evaluated in order, and the first one with a true expression runs. If no branches match, the default branch executes',
      },
    ),
    ForloopFlowSchema: Type.Object(
      {
        modules: Type.Array(Type.Ref('FlowModuleSchema'), {
          description:
            "Steps to execute for each iteration. These can reference the iteration value via 'flow_input.iter.value'",
        }),
        iterator: InputTransformSchema,
        skip_failures: Type.Boolean({
          description:
            "If true, iteration failures don't stop the loop. Failed iterations return null",
        }),
        failure_threshold: Type.Optional(InputTransformSchema),
        type: Type.Literal('forloopflow'),
        parallel: Type.Optional(
          Type.Boolean({
            description:
              'If true, iterations run concurrently (faster for I/O-bound operations). Use with parallelism to control concurrency',
          }),
        ),
        parallelism: Type.Optional(InputTransformSchema),
        squash: Type.Optional(Type.Boolean()),
        iteration_label: Type.Optional(InputTransformSchema),
      },
      {
        description:
          "Executes nested modules in a loop over an iterator. Inside the loop, use 'flow_input.iter.value' to access the current iteration value, and 'flow_input.iter.index' for the index. Supports parallel execution for better performance on I/O-bound operations",
      },
    ),
    FlowModuleValueSchema: Type.Union(
      [
        Type.Intersect([RawScriptSchema, Type.Object({ type: Type.Literal('rawscript') })]),
        Type.Intersect([PathScriptSchema, Type.Object({ type: Type.Literal('script') })]),
        Type.Intersect([PathFlowSchema, Type.Object({ type: Type.Literal('flow') })]),
        Type.Intersect([
          Type.Ref('ForloopFlowSchema'),
          Type.Object({ type: Type.Literal('forloopflow') }),
        ]),
        Type.Intersect([
          Type.Ref('WhileloopFlowSchema'),
          Type.Object({ type: Type.Literal('whileloopflow') }),
        ]),
        Type.Intersect([
          Type.Ref('BranchOneSchema'),
          Type.Object({ type: Type.Literal('branchone') }),
        ]),
        Type.Intersect([
          Type.Ref('BranchAllSchema'),
          Type.Object({ type: Type.Literal('branchall') }),
        ]),
        Type.Intersect([IdentitySchema, Type.Object({ type: Type.Literal('identity') })]),
        Type.Intersect([Type.Ref('AiAgentSchema'), Type.Object({ type: Type.Literal('aiagent') })]),
        Type.Intersect([AiDecisionSchema, Type.Object({ type: Type.Literal('aidecision') })]),
      ],
      {
        description:
          'The actual implementation of a flow step. Can be a script (inline or referenced), subflow, loop, branch, or special module type',
      },
    ),
    AiAgentSchema: Type.Object(
      {
        input_transforms: Type.Object(
          {
            provider: Type.Optional(ProviderTransformSchema),
            output_type: Type.Optional(InputTransformSchema),
            user_message: Type.Optional(InputTransformSchema),
            system_prompt: Type.Optional(InputTransformSchema),
            streaming: Type.Optional(InputTransformSchema),
            memory: Type.Optional(
              Type.Union(
                [
                  Type.Object(
                    { value: MemoryConfigSchema, type: Type.Literal('static') },
                    { description: 'Static memory configuration passed directly to the AI agent' },
                  ),
                  Type.Intersect([
                    JavascriptTransformSchema,
                    Type.Object({ type: Type.Literal('javascript') }),
                  ]),
                  Type.Intersect([AiTransformSchema, Type.Object({ type: Type.Literal('ai') })]),
                ],
                {
                  description:
                    'Memory configuration - can be static (MemoryConfig), JavaScript expression, or AI-determined',
                },
              ),
            ),
            memory_id: Type.Optional(InputTransformSchema),
            previous_messages: Type.Optional(InputTransformSchema),
            output_schema: Type.Optional(InputTransformSchema),
            user_attachments: Type.Optional(InputTransformSchema),
            enabled_tools: Type.Optional(InputTransformSchema),
            max_completion_tokens: Type.Optional(InputTransformSchema),
            temperature: Type.Optional(InputTransformSchema),
            max_iterations: Type.Optional(InputTransformSchema),
            model: Type.Optional(InputTransformSchema),
            reasoning_effort: Type.Optional(InputTransformSchema),
          },
          { description: 'Input parameters for the AI agent mapped to their values' },
        ),
        tools: Type.Optional(
          Type.Array(
            Type.Object(
              {
                id: Type.String({
                  description:
                    "Unique identifier for this tool. Cannot contain spaces - use underscores instead (e.g., 'get_user_data' not 'get user data')",
                }),
                summary: Type.Optional(
                  Type.String({
                    description:
                      "The name the AI agent calls this tool by, not a human label. On a flowmodule tool it must match ^[a-zA-Z0-9_]+$ - letters, numbers and underscores only (e.g. 'search_documentation', not 'Search documentation') - and always be set; on an mcp, websearch or question tool it is a plain label. Put the human-readable explanation in 'description'.",
                  }),
                ),
                description: Type.Optional(
                  Type.String({
                    description:
                      'Free-text description of the tool given to the AI to decide when and how to call it. Overrides the description auto-derived from the underlying script.',
                  }),
                ),
                job_token_scopes: Type.Optional(
                  Type.Union([
                    Type.Array(Type.String(), {
                      description:
                        "Scopes the token of this tool's jobs is restricted to, on top of the agent step's own restriction: a tool can only narrow it.",
                    }),
                    Type.Null(),
                  ]),
                ),
                requires_approval: Type.Optional(
                  Type.Boolean({
                    description:
                      "Flowmodule and mcp tools only. Each call waits for a person to approve or reject it from the flow's run page or chat, without the agent holding a worker. Calls in the same turn that do not require approval run right away. A rejected call, or one nobody answers within 30 minutes, is reported to the AI as not run.",
                  }),
                ),
                background: Type.Optional(
                  Type.Boolean({
                    description:
                      "Flowmodule tools only. The agent is answered as soon as the tool's job starts and keeps working; the job's result reaches it in a later message. If the agent finishes its answer first, it stops without holding a worker until the job is done, then continues with the result.",
                  }),
                ),
                background_after_secs: Type.Optional(
                  Type.Integer({
                    minimum: 1,
                    description:
                      "Flowmodule tools only, with background unset. The agent waits up to this many seconds for the tool's job and gets its result as usual; a job still running then continues as a background one, its result reaching the agent in a later message.",
                  }),
                ),
                value: Type.Union(
                  [
                    Type.Intersect(
                      [
                        Type.Object({ tool_type: Type.Literal('flowmodule') }),
                        Type.Ref('FlowModuleValueSchema'),
                      ],
                      {
                        description:
                          'A tool implemented as a flow module (script, flow, etc.). The AI can call this like any other flow module',
                      },
                    ),
                    Type.Object(
                      {
                        tool_type: Type.Literal('mcp'),
                        resource_path: Type.String({
                          description: 'Path to the MCP resource/server configuration',
                        }),
                        include_tools: Type.Optional(
                          Type.Array(Type.String(), {
                            description:
                              'Whitelist of specific tools to include from this MCP server',
                          }),
                        ),
                        exclude_tools: Type.Optional(
                          Type.Array(Type.String(), {
                            description: 'Blacklist of tools to exclude from this MCP server',
                          }),
                        ),
                      },
                      {
                        description:
                          'Reference to an external MCP (Model Context Protocol) tool. The AI can call tools from MCP servers',
                      },
                    ),
                    Type.Object(
                      { tool_type: Type.Literal('websearch') },
                      {
                        description:
                          'A tool implemented as a websearch tool. The AI can call this like any other websearch tool',
                      },
                    ),
                    Type.Object(
                      {
                        tool_type: Type.Literal('question'),
                        timeout: Type.Optional(
                          Type.Integer({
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
        type: Type.Literal('aiagent'),
        tag: Type.Optional(
          Type.String({
            description:
              "Worker group tag for execution routing. If not set, the AI agent step runs on the flow's tag (default `flow`)",
          }),
        ),
        omit_output_from_conversation: Type.Optional(
          Type.Boolean({
            description:
              'If true, this AI agent step does not persist its assistant or tool messages to the flow conversation when chat mode is enabled.',
            default: false,
          }),
        ),
        agent: Type.Optional(
          Type.String({
            description:
              "Path of a reusable `ai_agent` resource (hybrid linking). When set, the agent brain\nconfig (provider/model/system prompt/etc.) and tool set are resolved at runtime from\nthat resource; the module's input_transforms then only carry the flow-local inputs\n(user_message, user_attachments, enabled_tools and the history inputs memory_id and previous_messages)\nand, optionally, the `model` and `reasoning_effort` overrides of what the agent saved.\n",
          }),
        ),
        tool_inputs: Type.Optional(
          Type.Record(Type.String(), Type.Record(Type.String(), InputTransformSchema), {
            description:
              "Host-local wiring for an agent's tool inputs, keyed by tool id then input key. Binds the\nreferenced agent's tools to this flow's context (flow_input/results) without mutating the\nshared resource; overlaid onto the tools' input_transforms at runtime — including when\n`agent` is unset, since a step forked for editing keeps these overrides until it is saved\nback or unlinked.\n",
          }),
        ),
        parallel: Type.Optional(
          Type.Boolean({
            description: 'If true, the agent can execute multiple tool calls in parallel',
          }),
        ),
      },
      {
        description:
          'AI agent step that can use tools to accomplish tasks. The agent receives inputs and can call any of its configured tools to complete the task',
      },
    ),
    WhileloopFlowSchema: Type.Object(
      {
        modules: Type.Array(Type.Ref('FlowModuleSchema'), {
          description: 'Steps to execute in each iteration',
        }),
        skip_failures: Type.Boolean({
          description:
            "If true, iteration failures don't stop the loop. Failed iterations return null",
        }),
        type: Type.Literal('whileloopflow'),
        parallel: Type.Optional(
          Type.Boolean({
            description: 'If true, iterations run concurrently (use with caution in while loops)',
          }),
        ),
        parallelism: Type.Optional(InputTransformSchema),
        squash: Type.Optional(Type.Boolean()),
        max_iterations: Type.Optional(
          Type.Integer({
            minimum: 1,
            description:
              "Maximum number of iterations. Checked after each iteration; when reached and stop_after_if did not stop the loop, the loop fails with an error named 'LoopExhausted'",
          }),
        ),
        max_duration_secs: Type.Optional(
          Type.Integer({
            minimum: 1,
            description:
              "Maximum wall-clock seconds since the first iteration started, checked after each iteration. A running iteration is not interrupted, so the loop can exceed the limit by up to one iteration; the timeout of the body's steps caps an iteration. When reached and stop_after_if did not stop the loop, the loop fails with an error named 'LoopExhausted'",
          }),
        ),
        failure_threshold: Type.Optional(InputTransformSchema),
      },
      {
        description:
          "Executes nested modules repeatedly until stopped. The implicit iterator is the iteration counter, so 'flow_input.iter.value' equals 'flow_input.iter.index' (0, 1, 2, ...) and never carries state. To carry state across iterations, a step reads its own previous-iteration result via 'results.<its_own_id>' with a first-iteration fallback - the loop's stop_after_if must then be on that inner step (a plain single-step body with stop_after_if on the loop module does not resolve 'results' across iterations and never terminates); plain counters can instead be derived from 'flow_input.iter.index', which works in every configuration. stop_after_if is evaluated after each iteration - on the loop module 'result' is the last iteration's result",
      },
    ),
  },
  'WhileloopFlowSchema',
  { ref: 'WhileloopFlow' },
)

export type WhileloopFlow = Static<typeof WhileloopFlowSchema>

export const BranchOneSchema = Type.Cyclic(
  {
    FlowModuleSchema: Type.Object(
      {
        id: Type.String({
          description:
            "Unique identifier for this step. Used to reference results via 'results.step_id'. Must be a valid identifier (alphanumeric, underscore, hyphen)",
        }),
        value: Type.Ref('FlowModuleValueSchema'),
        stop_after_if: Type.Optional(StopAfterIfSchema),
        stop_after_all_iters_if: Type.Optional(StopAfterIfSchema),
        skip_if: Type.Optional(
          Type.Object(
            {
              expr: Type.String({
                description:
                  "JavaScript expression that returns true to skip. Can use 'flow_input' or 'results.<step_id>'",
              }),
            },
            {
              description: 'Conditionally skip this step based on previous results or flow inputs',
            },
          ),
        ),
        sleep: Type.Optional(InputTransformSchema),
        cache_ttl: Type.Optional(
          Type.Number({ description: "Cache duration in seconds for this step's results" }),
        ),
        cache_ignore_s3_path: Type.Optional(Type.Boolean()),
        timeout: Type.Optional(InputTransformSchema),
        delete_after_secs: Type.Optional(
          Type.Integer({
            description:
              "If set, delete the step's args, result and logs after this many seconds following job completion",
          }),
        ),
        summary: Type.Optional(
          Type.String({ description: 'Short description of what this step does' }),
        ),
        mock: Type.Optional(
          Type.Object(
            {
              enabled: Type.Optional(
                Type.Boolean({ description: 'If true, return mock value instead of executing' }),
              ),
              return_value: Type.Optional(Type.Any({ description: 'Value to return when mocked' })),
              preview_only: Type.Optional(
                Type.Boolean({
                  description:
                    'If true, the mock applies only to runs started as a flow preview (from the editor, and every job under it, subflows included). Absent or false, it applies to every run.',
                }),
              ),
            },
            { description: 'Mock configuration for testing without executing the actual step' },
          ),
        ),
        suspend: Type.Optional(
          Type.Object(
            {
              required_events: Type.Optional(
                Type.Integer({ description: 'Number of approvals required before continuing' }),
              ),
              timeout: Type.Optional(
                Type.Integer({
                  description: 'Timeout in seconds before auto-continuing or canceling',
                }),
              ),
              resume_form: Type.Optional(
                Type.Object(
                  {
                    schema: Type.Optional(
                      Type.Object({}, { description: 'JSON Schema for the resume form' }),
                    ),
                  },
                  { description: 'Form schema for collecting input when resuming' },
                ),
              ),
              user_auth_required: Type.Optional(
                Type.Boolean({ description: 'If true, only authenticated users can approve' }),
              ),
              user_groups_required: Type.Optional(InputTransformSchema),
              self_approval_disabled: Type.Optional(
                Type.Boolean({
                  description: 'If true, the user who started the flow cannot approve',
                }),
              ),
              hide_cancel: Type.Optional(
                Type.Boolean({
                  description: 'If true, hide the cancel button on the approval form',
                }),
              ),
              continue_on_disapprove_timeout: Type.Optional(
                Type.Boolean({
                  description: 'If true, continue flow on timeout instead of canceling',
                }),
              ),
              skin: Type.Optional(
                Type.Union([Type.Literal('detailed'), Type.Literal('minimal')], {
                  description:
                    "How the approval request is presented, on the approval page and in Slack/Teams approval messages. 'detailed' (used when unset) shows the flow details (arguments, graph, approvers); 'minimal' shows only the request: the step description, form and approve/reject actions",
                }),
              ),
              show_on_home: Type.Optional(
                Type.Boolean({
                  description:
                    'If true, a run waiting on this step is listed on the Home page of each user who can approve it. Leave unset when the approval request is sent through another channel (Slack, Discord, email), so it does not sit there unanswered',
                }),
              ),
            },
            { description: 'Configuration for approval/resume steps that wait for user input' },
          ),
        ),
        priority: Type.Optional(
          Type.Number({
            description: 'Execution priority for this step (higher numbers run first)',
          }),
        ),
        continue_on_error: Type.Optional(
          Type.Boolean({ description: 'If true, flow continues even if this step fails' }),
        ),
        job_token_scopes: Type.Optional(
          Type.Union([
            Type.Array(Type.String(), {
              description:
                "Scopes the token of this step's jobs is restricted to (domain:action[:resource], e.g. oidc:write), on top of the flow's own restriction: a step can only narrow it. Applies to everything the step runs (loop and branch bodies, AI agent tools).",
            }),
            Type.Null(),
          ]),
        ),
        retry: Type.Optional(RetrySchema),
        debouncing: Type.Optional(
          Type.Object(
            {
              debounce_delay_s: Type.Optional(
                Type.Integer({
                  description:
                    "Delay in seconds to debounce this step's executions across flow runs",
                }),
              ),
              debounce_key: Type.Optional(
                Type.String({
                  description:
                    'Expression to group debounced executions. Supports $workspace and $args[name]. Default: $workspace/flow/<flow_path>-<step_id>',
                }),
              ),
              debounce_args_to_accumulate: Type.Optional(
                Type.Array(Type.String(), {
                  description: 'Array-type arguments to accumulate across debounced executions',
                }),
              ),
              max_total_debouncing_time: Type.Optional(
                Type.Integer({
                  description: 'Maximum total time in seconds before forced execution',
                }),
              ),
              max_total_debounces_amount: Type.Optional(
                Type.Integer({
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
    BranchAllSchema: Type.Object(
      {
        branches: Type.Array(
          Type.Object({
            summary: Type.Optional(
              Type.String({ description: "Short description of this branch's purpose" }),
            ),
            skip_failure: Type.Optional(
              Type.Boolean({
                description: "If true, failure in this branch doesn't fail the entire flow",
              }),
            ),
            modules: Type.Array(Type.Ref('FlowModuleSchema'), {
              description: 'Steps to execute in this branch',
            }),
          }),
          {
            description: 'Array of branches that all execute (either in parallel or sequentially)',
          },
        ),
        type: Type.Literal('branchall'),
        parallel: Type.Optional(
          Type.Boolean({
            description:
              'If true, all branches execute concurrently. If false, they execute sequentially',
          }),
        ),
        parallelism: Type.Optional(InputTransformSchema),
      },
      {
        description:
          'Parallel branching where all branches execute simultaneously. Unlike BranchOne, all branches run regardless of conditions. Useful for executing independent tasks concurrently',
      },
    ),
    ForloopFlowSchema: Type.Object(
      {
        modules: Type.Array(Type.Ref('FlowModuleSchema'), {
          description:
            "Steps to execute for each iteration. These can reference the iteration value via 'flow_input.iter.value'",
        }),
        iterator: InputTransformSchema,
        skip_failures: Type.Boolean({
          description:
            "If true, iteration failures don't stop the loop. Failed iterations return null",
        }),
        failure_threshold: Type.Optional(InputTransformSchema),
        type: Type.Literal('forloopflow'),
        parallel: Type.Optional(
          Type.Boolean({
            description:
              'If true, iterations run concurrently (faster for I/O-bound operations). Use with parallelism to control concurrency',
          }),
        ),
        parallelism: Type.Optional(InputTransformSchema),
        squash: Type.Optional(Type.Boolean()),
        iteration_label: Type.Optional(InputTransformSchema),
      },
      {
        description:
          "Executes nested modules in a loop over an iterator. Inside the loop, use 'flow_input.iter.value' to access the current iteration value, and 'flow_input.iter.index' for the index. Supports parallel execution for better performance on I/O-bound operations",
      },
    ),
    WhileloopFlowSchema: Type.Object(
      {
        modules: Type.Array(Type.Ref('FlowModuleSchema'), {
          description: 'Steps to execute in each iteration',
        }),
        skip_failures: Type.Boolean({
          description:
            "If true, iteration failures don't stop the loop. Failed iterations return null",
        }),
        type: Type.Literal('whileloopflow'),
        parallel: Type.Optional(
          Type.Boolean({
            description: 'If true, iterations run concurrently (use with caution in while loops)',
          }),
        ),
        parallelism: Type.Optional(InputTransformSchema),
        squash: Type.Optional(Type.Boolean()),
        max_iterations: Type.Optional(
          Type.Integer({
            minimum: 1,
            description:
              "Maximum number of iterations. Checked after each iteration; when reached and stop_after_if did not stop the loop, the loop fails with an error named 'LoopExhausted'",
          }),
        ),
        max_duration_secs: Type.Optional(
          Type.Integer({
            minimum: 1,
            description:
              "Maximum wall-clock seconds since the first iteration started, checked after each iteration. A running iteration is not interrupted, so the loop can exceed the limit by up to one iteration; the timeout of the body's steps caps an iteration. When reached and stop_after_if did not stop the loop, the loop fails with an error named 'LoopExhausted'",
          }),
        ),
        failure_threshold: Type.Optional(InputTransformSchema),
      },
      {
        description:
          "Executes nested modules repeatedly until stopped. The implicit iterator is the iteration counter, so 'flow_input.iter.value' equals 'flow_input.iter.index' (0, 1, 2, ...) and never carries state. To carry state across iterations, a step reads its own previous-iteration result via 'results.<its_own_id>' with a first-iteration fallback - the loop's stop_after_if must then be on that inner step (a plain single-step body with stop_after_if on the loop module does not resolve 'results' across iterations and never terminates); plain counters can instead be derived from 'flow_input.iter.index', which works in every configuration. stop_after_if is evaluated after each iteration - on the loop module 'result' is the last iteration's result",
      },
    ),
    FlowModuleValueSchema: Type.Union(
      [
        Type.Intersect([RawScriptSchema, Type.Object({ type: Type.Literal('rawscript') })]),
        Type.Intersect([PathScriptSchema, Type.Object({ type: Type.Literal('script') })]),
        Type.Intersect([PathFlowSchema, Type.Object({ type: Type.Literal('flow') })]),
        Type.Intersect([
          Type.Ref('ForloopFlowSchema'),
          Type.Object({ type: Type.Literal('forloopflow') }),
        ]),
        Type.Intersect([
          Type.Ref('WhileloopFlowSchema'),
          Type.Object({ type: Type.Literal('whileloopflow') }),
        ]),
        Type.Intersect([
          Type.Ref('BranchOneSchema'),
          Type.Object({ type: Type.Literal('branchone') }),
        ]),
        Type.Intersect([
          Type.Ref('BranchAllSchema'),
          Type.Object({ type: Type.Literal('branchall') }),
        ]),
        Type.Intersect([IdentitySchema, Type.Object({ type: Type.Literal('identity') })]),
        Type.Intersect([Type.Ref('AiAgentSchema'), Type.Object({ type: Type.Literal('aiagent') })]),
        Type.Intersect([AiDecisionSchema, Type.Object({ type: Type.Literal('aidecision') })]),
      ],
      {
        description:
          'The actual implementation of a flow step. Can be a script (inline or referenced), subflow, loop, branch, or special module type',
      },
    ),
    AiAgentSchema: Type.Object(
      {
        input_transforms: Type.Object(
          {
            provider: Type.Optional(ProviderTransformSchema),
            output_type: Type.Optional(InputTransformSchema),
            user_message: Type.Optional(InputTransformSchema),
            system_prompt: Type.Optional(InputTransformSchema),
            streaming: Type.Optional(InputTransformSchema),
            memory: Type.Optional(
              Type.Union(
                [
                  Type.Object(
                    { value: MemoryConfigSchema, type: Type.Literal('static') },
                    { description: 'Static memory configuration passed directly to the AI agent' },
                  ),
                  Type.Intersect([
                    JavascriptTransformSchema,
                    Type.Object({ type: Type.Literal('javascript') }),
                  ]),
                  Type.Intersect([AiTransformSchema, Type.Object({ type: Type.Literal('ai') })]),
                ],
                {
                  description:
                    'Memory configuration - can be static (MemoryConfig), JavaScript expression, or AI-determined',
                },
              ),
            ),
            memory_id: Type.Optional(InputTransformSchema),
            previous_messages: Type.Optional(InputTransformSchema),
            output_schema: Type.Optional(InputTransformSchema),
            user_attachments: Type.Optional(InputTransformSchema),
            enabled_tools: Type.Optional(InputTransformSchema),
            max_completion_tokens: Type.Optional(InputTransformSchema),
            temperature: Type.Optional(InputTransformSchema),
            max_iterations: Type.Optional(InputTransformSchema),
            model: Type.Optional(InputTransformSchema),
            reasoning_effort: Type.Optional(InputTransformSchema),
          },
          { description: 'Input parameters for the AI agent mapped to their values' },
        ),
        tools: Type.Optional(
          Type.Array(
            Type.Object(
              {
                id: Type.String({
                  description:
                    "Unique identifier for this tool. Cannot contain spaces - use underscores instead (e.g., 'get_user_data' not 'get user data')",
                }),
                summary: Type.Optional(
                  Type.String({
                    description:
                      "The name the AI agent calls this tool by, not a human label. On a flowmodule tool it must match ^[a-zA-Z0-9_]+$ - letters, numbers and underscores only (e.g. 'search_documentation', not 'Search documentation') - and always be set; on an mcp, websearch or question tool it is a plain label. Put the human-readable explanation in 'description'.",
                  }),
                ),
                description: Type.Optional(
                  Type.String({
                    description:
                      'Free-text description of the tool given to the AI to decide when and how to call it. Overrides the description auto-derived from the underlying script.',
                  }),
                ),
                job_token_scopes: Type.Optional(
                  Type.Union([
                    Type.Array(Type.String(), {
                      description:
                        "Scopes the token of this tool's jobs is restricted to, on top of the agent step's own restriction: a tool can only narrow it.",
                    }),
                    Type.Null(),
                  ]),
                ),
                requires_approval: Type.Optional(
                  Type.Boolean({
                    description:
                      "Flowmodule and mcp tools only. Each call waits for a person to approve or reject it from the flow's run page or chat, without the agent holding a worker. Calls in the same turn that do not require approval run right away. A rejected call, or one nobody answers within 30 minutes, is reported to the AI as not run.",
                  }),
                ),
                background: Type.Optional(
                  Type.Boolean({
                    description:
                      "Flowmodule tools only. The agent is answered as soon as the tool's job starts and keeps working; the job's result reaches it in a later message. If the agent finishes its answer first, it stops without holding a worker until the job is done, then continues with the result.",
                  }),
                ),
                background_after_secs: Type.Optional(
                  Type.Integer({
                    minimum: 1,
                    description:
                      "Flowmodule tools only, with background unset. The agent waits up to this many seconds for the tool's job and gets its result as usual; a job still running then continues as a background one, its result reaching the agent in a later message.",
                  }),
                ),
                value: Type.Union(
                  [
                    Type.Intersect(
                      [
                        Type.Object({ tool_type: Type.Literal('flowmodule') }),
                        Type.Ref('FlowModuleValueSchema'),
                      ],
                      {
                        description:
                          'A tool implemented as a flow module (script, flow, etc.). The AI can call this like any other flow module',
                      },
                    ),
                    Type.Object(
                      {
                        tool_type: Type.Literal('mcp'),
                        resource_path: Type.String({
                          description: 'Path to the MCP resource/server configuration',
                        }),
                        include_tools: Type.Optional(
                          Type.Array(Type.String(), {
                            description:
                              'Whitelist of specific tools to include from this MCP server',
                          }),
                        ),
                        exclude_tools: Type.Optional(
                          Type.Array(Type.String(), {
                            description: 'Blacklist of tools to exclude from this MCP server',
                          }),
                        ),
                      },
                      {
                        description:
                          'Reference to an external MCP (Model Context Protocol) tool. The AI can call tools from MCP servers',
                      },
                    ),
                    Type.Object(
                      { tool_type: Type.Literal('websearch') },
                      {
                        description:
                          'A tool implemented as a websearch tool. The AI can call this like any other websearch tool',
                      },
                    ),
                    Type.Object(
                      {
                        tool_type: Type.Literal('question'),
                        timeout: Type.Optional(
                          Type.Integer({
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
        type: Type.Literal('aiagent'),
        tag: Type.Optional(
          Type.String({
            description:
              "Worker group tag for execution routing. If not set, the AI agent step runs on the flow's tag (default `flow`)",
          }),
        ),
        omit_output_from_conversation: Type.Optional(
          Type.Boolean({
            description:
              'If true, this AI agent step does not persist its assistant or tool messages to the flow conversation when chat mode is enabled.',
            default: false,
          }),
        ),
        agent: Type.Optional(
          Type.String({
            description:
              "Path of a reusable `ai_agent` resource (hybrid linking). When set, the agent brain\nconfig (provider/model/system prompt/etc.) and tool set are resolved at runtime from\nthat resource; the module's input_transforms then only carry the flow-local inputs\n(user_message, user_attachments, enabled_tools and the history inputs memory_id and previous_messages)\nand, optionally, the `model` and `reasoning_effort` overrides of what the agent saved.\n",
          }),
        ),
        tool_inputs: Type.Optional(
          Type.Record(Type.String(), Type.Record(Type.String(), InputTransformSchema), {
            description:
              "Host-local wiring for an agent's tool inputs, keyed by tool id then input key. Binds the\nreferenced agent's tools to this flow's context (flow_input/results) without mutating the\nshared resource; overlaid onto the tools' input_transforms at runtime — including when\n`agent` is unset, since a step forked for editing keeps these overrides until it is saved\nback or unlinked.\n",
          }),
        ),
        parallel: Type.Optional(
          Type.Boolean({
            description: 'If true, the agent can execute multiple tool calls in parallel',
          }),
        ),
      },
      {
        description:
          'AI agent step that can use tools to accomplish tasks. The agent receives inputs and can call any of its configured tools to complete the task',
      },
    ),
    BranchOneSchema: Type.Object(
      {
        branches: Type.Array(
          Type.Object({
            summary: Type.Optional(
              Type.String({ description: 'Short description of this branch condition' }),
            ),
            expr: Type.String({
              description:
                "JavaScript expression that returns boolean. Can use 'results.step_id' or 'flow_input'. First true expr wins",
            }),
            modules: Type.Array(Type.Ref('FlowModuleSchema'), {
              description: "Steps to execute if this branch's expr is true",
            }),
          }),
          {
            description:
              'Array of branches to evaluate in order. The first branch with expr evaluating to true executes',
          },
        ),
        default: Type.Array(Type.Ref('FlowModuleSchema'), {
          description: 'Steps to execute if no branch expressions match',
        }),
        type: Type.Literal('branchone'),
      },
      {
        description:
          'Conditional branching where only the first matching branch executes. Branches are evaluated in order, and the first one with a true expression runs. If no branches match, the default branch executes',
      },
    ),
  },
  'BranchOneSchema',
  { ref: 'BranchOne' },
)

export type BranchOne = Static<typeof BranchOneSchema>

export const BranchAllSchema = Type.Cyclic(
  {
    FlowModuleSchema: Type.Object(
      {
        id: Type.String({
          description:
            "Unique identifier for this step. Used to reference results via 'results.step_id'. Must be a valid identifier (alphanumeric, underscore, hyphen)",
        }),
        value: Type.Ref('FlowModuleValueSchema'),
        stop_after_if: Type.Optional(StopAfterIfSchema),
        stop_after_all_iters_if: Type.Optional(StopAfterIfSchema),
        skip_if: Type.Optional(
          Type.Object(
            {
              expr: Type.String({
                description:
                  "JavaScript expression that returns true to skip. Can use 'flow_input' or 'results.<step_id>'",
              }),
            },
            {
              description: 'Conditionally skip this step based on previous results or flow inputs',
            },
          ),
        ),
        sleep: Type.Optional(InputTransformSchema),
        cache_ttl: Type.Optional(
          Type.Number({ description: "Cache duration in seconds for this step's results" }),
        ),
        cache_ignore_s3_path: Type.Optional(Type.Boolean()),
        timeout: Type.Optional(InputTransformSchema),
        delete_after_secs: Type.Optional(
          Type.Integer({
            description:
              "If set, delete the step's args, result and logs after this many seconds following job completion",
          }),
        ),
        summary: Type.Optional(
          Type.String({ description: 'Short description of what this step does' }),
        ),
        mock: Type.Optional(
          Type.Object(
            {
              enabled: Type.Optional(
                Type.Boolean({ description: 'If true, return mock value instead of executing' }),
              ),
              return_value: Type.Optional(Type.Any({ description: 'Value to return when mocked' })),
              preview_only: Type.Optional(
                Type.Boolean({
                  description:
                    'If true, the mock applies only to runs started as a flow preview (from the editor, and every job under it, subflows included). Absent or false, it applies to every run.',
                }),
              ),
            },
            { description: 'Mock configuration for testing without executing the actual step' },
          ),
        ),
        suspend: Type.Optional(
          Type.Object(
            {
              required_events: Type.Optional(
                Type.Integer({ description: 'Number of approvals required before continuing' }),
              ),
              timeout: Type.Optional(
                Type.Integer({
                  description: 'Timeout in seconds before auto-continuing or canceling',
                }),
              ),
              resume_form: Type.Optional(
                Type.Object(
                  {
                    schema: Type.Optional(
                      Type.Object({}, { description: 'JSON Schema for the resume form' }),
                    ),
                  },
                  { description: 'Form schema for collecting input when resuming' },
                ),
              ),
              user_auth_required: Type.Optional(
                Type.Boolean({ description: 'If true, only authenticated users can approve' }),
              ),
              user_groups_required: Type.Optional(InputTransformSchema),
              self_approval_disabled: Type.Optional(
                Type.Boolean({
                  description: 'If true, the user who started the flow cannot approve',
                }),
              ),
              hide_cancel: Type.Optional(
                Type.Boolean({
                  description: 'If true, hide the cancel button on the approval form',
                }),
              ),
              continue_on_disapprove_timeout: Type.Optional(
                Type.Boolean({
                  description: 'If true, continue flow on timeout instead of canceling',
                }),
              ),
              skin: Type.Optional(
                Type.Union([Type.Literal('detailed'), Type.Literal('minimal')], {
                  description:
                    "How the approval request is presented, on the approval page and in Slack/Teams approval messages. 'detailed' (used when unset) shows the flow details (arguments, graph, approvers); 'minimal' shows only the request: the step description, form and approve/reject actions",
                }),
              ),
              show_on_home: Type.Optional(
                Type.Boolean({
                  description:
                    'If true, a run waiting on this step is listed on the Home page of each user who can approve it. Leave unset when the approval request is sent through another channel (Slack, Discord, email), so it does not sit there unanswered',
                }),
              ),
            },
            { description: 'Configuration for approval/resume steps that wait for user input' },
          ),
        ),
        priority: Type.Optional(
          Type.Number({
            description: 'Execution priority for this step (higher numbers run first)',
          }),
        ),
        continue_on_error: Type.Optional(
          Type.Boolean({ description: 'If true, flow continues even if this step fails' }),
        ),
        job_token_scopes: Type.Optional(
          Type.Union([
            Type.Array(Type.String(), {
              description:
                "Scopes the token of this step's jobs is restricted to (domain:action[:resource], e.g. oidc:write), on top of the flow's own restriction: a step can only narrow it. Applies to everything the step runs (loop and branch bodies, AI agent tools).",
            }),
            Type.Null(),
          ]),
        ),
        retry: Type.Optional(RetrySchema),
        debouncing: Type.Optional(
          Type.Object(
            {
              debounce_delay_s: Type.Optional(
                Type.Integer({
                  description:
                    "Delay in seconds to debounce this step's executions across flow runs",
                }),
              ),
              debounce_key: Type.Optional(
                Type.String({
                  description:
                    'Expression to group debounced executions. Supports $workspace and $args[name]. Default: $workspace/flow/<flow_path>-<step_id>',
                }),
              ),
              debounce_args_to_accumulate: Type.Optional(
                Type.Array(Type.String(), {
                  description: 'Array-type arguments to accumulate across debounced executions',
                }),
              ),
              max_total_debouncing_time: Type.Optional(
                Type.Integer({
                  description: 'Maximum total time in seconds before forced execution',
                }),
              ),
              max_total_debounces_amount: Type.Optional(
                Type.Integer({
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
    BranchOneSchema: Type.Object(
      {
        branches: Type.Array(
          Type.Object({
            summary: Type.Optional(
              Type.String({ description: 'Short description of this branch condition' }),
            ),
            expr: Type.String({
              description:
                "JavaScript expression that returns boolean. Can use 'results.step_id' or 'flow_input'. First true expr wins",
            }),
            modules: Type.Array(Type.Ref('FlowModuleSchema'), {
              description: "Steps to execute if this branch's expr is true",
            }),
          }),
          {
            description:
              'Array of branches to evaluate in order. The first branch with expr evaluating to true executes',
          },
        ),
        default: Type.Array(Type.Ref('FlowModuleSchema'), {
          description: 'Steps to execute if no branch expressions match',
        }),
        type: Type.Literal('branchone'),
      },
      {
        description:
          'Conditional branching where only the first matching branch executes. Branches are evaluated in order, and the first one with a true expression runs. If no branches match, the default branch executes',
      },
    ),
    ForloopFlowSchema: Type.Object(
      {
        modules: Type.Array(Type.Ref('FlowModuleSchema'), {
          description:
            "Steps to execute for each iteration. These can reference the iteration value via 'flow_input.iter.value'",
        }),
        iterator: InputTransformSchema,
        skip_failures: Type.Boolean({
          description:
            "If true, iteration failures don't stop the loop. Failed iterations return null",
        }),
        failure_threshold: Type.Optional(InputTransformSchema),
        type: Type.Literal('forloopflow'),
        parallel: Type.Optional(
          Type.Boolean({
            description:
              'If true, iterations run concurrently (faster for I/O-bound operations). Use with parallelism to control concurrency',
          }),
        ),
        parallelism: Type.Optional(InputTransformSchema),
        squash: Type.Optional(Type.Boolean()),
        iteration_label: Type.Optional(InputTransformSchema),
      },
      {
        description:
          "Executes nested modules in a loop over an iterator. Inside the loop, use 'flow_input.iter.value' to access the current iteration value, and 'flow_input.iter.index' for the index. Supports parallel execution for better performance on I/O-bound operations",
      },
    ),
    WhileloopFlowSchema: Type.Object(
      {
        modules: Type.Array(Type.Ref('FlowModuleSchema'), {
          description: 'Steps to execute in each iteration',
        }),
        skip_failures: Type.Boolean({
          description:
            "If true, iteration failures don't stop the loop. Failed iterations return null",
        }),
        type: Type.Literal('whileloopflow'),
        parallel: Type.Optional(
          Type.Boolean({
            description: 'If true, iterations run concurrently (use with caution in while loops)',
          }),
        ),
        parallelism: Type.Optional(InputTransformSchema),
        squash: Type.Optional(Type.Boolean()),
        max_iterations: Type.Optional(
          Type.Integer({
            minimum: 1,
            description:
              "Maximum number of iterations. Checked after each iteration; when reached and stop_after_if did not stop the loop, the loop fails with an error named 'LoopExhausted'",
          }),
        ),
        max_duration_secs: Type.Optional(
          Type.Integer({
            minimum: 1,
            description:
              "Maximum wall-clock seconds since the first iteration started, checked after each iteration. A running iteration is not interrupted, so the loop can exceed the limit by up to one iteration; the timeout of the body's steps caps an iteration. When reached and stop_after_if did not stop the loop, the loop fails with an error named 'LoopExhausted'",
          }),
        ),
        failure_threshold: Type.Optional(InputTransformSchema),
      },
      {
        description:
          "Executes nested modules repeatedly until stopped. The implicit iterator is the iteration counter, so 'flow_input.iter.value' equals 'flow_input.iter.index' (0, 1, 2, ...) and never carries state. To carry state across iterations, a step reads its own previous-iteration result via 'results.<its_own_id>' with a first-iteration fallback - the loop's stop_after_if must then be on that inner step (a plain single-step body with stop_after_if on the loop module does not resolve 'results' across iterations and never terminates); plain counters can instead be derived from 'flow_input.iter.index', which works in every configuration. stop_after_if is evaluated after each iteration - on the loop module 'result' is the last iteration's result",
      },
    ),
    FlowModuleValueSchema: Type.Union(
      [
        Type.Intersect([RawScriptSchema, Type.Object({ type: Type.Literal('rawscript') })]),
        Type.Intersect([PathScriptSchema, Type.Object({ type: Type.Literal('script') })]),
        Type.Intersect([PathFlowSchema, Type.Object({ type: Type.Literal('flow') })]),
        Type.Intersect([
          Type.Ref('ForloopFlowSchema'),
          Type.Object({ type: Type.Literal('forloopflow') }),
        ]),
        Type.Intersect([
          Type.Ref('WhileloopFlowSchema'),
          Type.Object({ type: Type.Literal('whileloopflow') }),
        ]),
        Type.Intersect([
          Type.Ref('BranchOneSchema'),
          Type.Object({ type: Type.Literal('branchone') }),
        ]),
        Type.Intersect([
          Type.Ref('BranchAllSchema'),
          Type.Object({ type: Type.Literal('branchall') }),
        ]),
        Type.Intersect([IdentitySchema, Type.Object({ type: Type.Literal('identity') })]),
        Type.Intersect([Type.Ref('AiAgentSchema'), Type.Object({ type: Type.Literal('aiagent') })]),
        Type.Intersect([AiDecisionSchema, Type.Object({ type: Type.Literal('aidecision') })]),
      ],
      {
        description:
          'The actual implementation of a flow step. Can be a script (inline or referenced), subflow, loop, branch, or special module type',
      },
    ),
    AiAgentSchema: Type.Object(
      {
        input_transforms: Type.Object(
          {
            provider: Type.Optional(ProviderTransformSchema),
            output_type: Type.Optional(InputTransformSchema),
            user_message: Type.Optional(InputTransformSchema),
            system_prompt: Type.Optional(InputTransformSchema),
            streaming: Type.Optional(InputTransformSchema),
            memory: Type.Optional(
              Type.Union(
                [
                  Type.Object(
                    { value: MemoryConfigSchema, type: Type.Literal('static') },
                    { description: 'Static memory configuration passed directly to the AI agent' },
                  ),
                  Type.Intersect([
                    JavascriptTransformSchema,
                    Type.Object({ type: Type.Literal('javascript') }),
                  ]),
                  Type.Intersect([AiTransformSchema, Type.Object({ type: Type.Literal('ai') })]),
                ],
                {
                  description:
                    'Memory configuration - can be static (MemoryConfig), JavaScript expression, or AI-determined',
                },
              ),
            ),
            memory_id: Type.Optional(InputTransformSchema),
            previous_messages: Type.Optional(InputTransformSchema),
            output_schema: Type.Optional(InputTransformSchema),
            user_attachments: Type.Optional(InputTransformSchema),
            enabled_tools: Type.Optional(InputTransformSchema),
            max_completion_tokens: Type.Optional(InputTransformSchema),
            temperature: Type.Optional(InputTransformSchema),
            max_iterations: Type.Optional(InputTransformSchema),
            model: Type.Optional(InputTransformSchema),
            reasoning_effort: Type.Optional(InputTransformSchema),
          },
          { description: 'Input parameters for the AI agent mapped to their values' },
        ),
        tools: Type.Optional(
          Type.Array(
            Type.Object(
              {
                id: Type.String({
                  description:
                    "Unique identifier for this tool. Cannot contain spaces - use underscores instead (e.g., 'get_user_data' not 'get user data')",
                }),
                summary: Type.Optional(
                  Type.String({
                    description:
                      "The name the AI agent calls this tool by, not a human label. On a flowmodule tool it must match ^[a-zA-Z0-9_]+$ - letters, numbers and underscores only (e.g. 'search_documentation', not 'Search documentation') - and always be set; on an mcp, websearch or question tool it is a plain label. Put the human-readable explanation in 'description'.",
                  }),
                ),
                description: Type.Optional(
                  Type.String({
                    description:
                      'Free-text description of the tool given to the AI to decide when and how to call it. Overrides the description auto-derived from the underlying script.',
                  }),
                ),
                job_token_scopes: Type.Optional(
                  Type.Union([
                    Type.Array(Type.String(), {
                      description:
                        "Scopes the token of this tool's jobs is restricted to, on top of the agent step's own restriction: a tool can only narrow it.",
                    }),
                    Type.Null(),
                  ]),
                ),
                requires_approval: Type.Optional(
                  Type.Boolean({
                    description:
                      "Flowmodule and mcp tools only. Each call waits for a person to approve or reject it from the flow's run page or chat, without the agent holding a worker. Calls in the same turn that do not require approval run right away. A rejected call, or one nobody answers within 30 minutes, is reported to the AI as not run.",
                  }),
                ),
                background: Type.Optional(
                  Type.Boolean({
                    description:
                      "Flowmodule tools only. The agent is answered as soon as the tool's job starts and keeps working; the job's result reaches it in a later message. If the agent finishes its answer first, it stops without holding a worker until the job is done, then continues with the result.",
                  }),
                ),
                background_after_secs: Type.Optional(
                  Type.Integer({
                    minimum: 1,
                    description:
                      "Flowmodule tools only, with background unset. The agent waits up to this many seconds for the tool's job and gets its result as usual; a job still running then continues as a background one, its result reaching the agent in a later message.",
                  }),
                ),
                value: Type.Union(
                  [
                    Type.Intersect(
                      [
                        Type.Object({ tool_type: Type.Literal('flowmodule') }),
                        Type.Ref('FlowModuleValueSchema'),
                      ],
                      {
                        description:
                          'A tool implemented as a flow module (script, flow, etc.). The AI can call this like any other flow module',
                      },
                    ),
                    Type.Object(
                      {
                        tool_type: Type.Literal('mcp'),
                        resource_path: Type.String({
                          description: 'Path to the MCP resource/server configuration',
                        }),
                        include_tools: Type.Optional(
                          Type.Array(Type.String(), {
                            description:
                              'Whitelist of specific tools to include from this MCP server',
                          }),
                        ),
                        exclude_tools: Type.Optional(
                          Type.Array(Type.String(), {
                            description: 'Blacklist of tools to exclude from this MCP server',
                          }),
                        ),
                      },
                      {
                        description:
                          'Reference to an external MCP (Model Context Protocol) tool. The AI can call tools from MCP servers',
                      },
                    ),
                    Type.Object(
                      { tool_type: Type.Literal('websearch') },
                      {
                        description:
                          'A tool implemented as a websearch tool. The AI can call this like any other websearch tool',
                      },
                    ),
                    Type.Object(
                      {
                        tool_type: Type.Literal('question'),
                        timeout: Type.Optional(
                          Type.Integer({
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
        type: Type.Literal('aiagent'),
        tag: Type.Optional(
          Type.String({
            description:
              "Worker group tag for execution routing. If not set, the AI agent step runs on the flow's tag (default `flow`)",
          }),
        ),
        omit_output_from_conversation: Type.Optional(
          Type.Boolean({
            description:
              'If true, this AI agent step does not persist its assistant or tool messages to the flow conversation when chat mode is enabled.',
            default: false,
          }),
        ),
        agent: Type.Optional(
          Type.String({
            description:
              "Path of a reusable `ai_agent` resource (hybrid linking). When set, the agent brain\nconfig (provider/model/system prompt/etc.) and tool set are resolved at runtime from\nthat resource; the module's input_transforms then only carry the flow-local inputs\n(user_message, user_attachments, enabled_tools and the history inputs memory_id and previous_messages)\nand, optionally, the `model` and `reasoning_effort` overrides of what the agent saved.\n",
          }),
        ),
        tool_inputs: Type.Optional(
          Type.Record(Type.String(), Type.Record(Type.String(), InputTransformSchema), {
            description:
              "Host-local wiring for an agent's tool inputs, keyed by tool id then input key. Binds the\nreferenced agent's tools to this flow's context (flow_input/results) without mutating the\nshared resource; overlaid onto the tools' input_transforms at runtime — including when\n`agent` is unset, since a step forked for editing keeps these overrides until it is saved\nback or unlinked.\n",
          }),
        ),
        parallel: Type.Optional(
          Type.Boolean({
            description: 'If true, the agent can execute multiple tool calls in parallel',
          }),
        ),
      },
      {
        description:
          'AI agent step that can use tools to accomplish tasks. The agent receives inputs and can call any of its configured tools to complete the task',
      },
    ),
    BranchAllSchema: Type.Object(
      {
        branches: Type.Array(
          Type.Object({
            summary: Type.Optional(
              Type.String({ description: "Short description of this branch's purpose" }),
            ),
            skip_failure: Type.Optional(
              Type.Boolean({
                description: "If true, failure in this branch doesn't fail the entire flow",
              }),
            ),
            modules: Type.Array(Type.Ref('FlowModuleSchema'), {
              description: 'Steps to execute in this branch',
            }),
          }),
          {
            description: 'Array of branches that all execute (either in parallel or sequentially)',
          },
        ),
        type: Type.Literal('branchall'),
        parallel: Type.Optional(
          Type.Boolean({
            description:
              'If true, all branches execute concurrently. If false, they execute sequentially',
          }),
        ),
        parallelism: Type.Optional(InputTransformSchema),
      },
      {
        description:
          'Parallel branching where all branches execute simultaneously. Unlike BranchOne, all branches run regardless of conditions. Useful for executing independent tasks concurrently',
      },
    ),
  },
  'BranchAllSchema',
  { ref: 'BranchAll' },
)

export type BranchAll = Static<typeof BranchAllSchema>

export const AiAgentSchema = Type.Cyclic(
  {
    FlowModuleSchema: Type.Object(
      {
        id: Type.String({
          description:
            "Unique identifier for this step. Used to reference results via 'results.step_id'. Must be a valid identifier (alphanumeric, underscore, hyphen)",
        }),
        value: Type.Ref('FlowModuleValueSchema'),
        stop_after_if: Type.Optional(StopAfterIfSchema),
        stop_after_all_iters_if: Type.Optional(StopAfterIfSchema),
        skip_if: Type.Optional(
          Type.Object(
            {
              expr: Type.String({
                description:
                  "JavaScript expression that returns true to skip. Can use 'flow_input' or 'results.<step_id>'",
              }),
            },
            {
              description: 'Conditionally skip this step based on previous results or flow inputs',
            },
          ),
        ),
        sleep: Type.Optional(InputTransformSchema),
        cache_ttl: Type.Optional(
          Type.Number({ description: "Cache duration in seconds for this step's results" }),
        ),
        cache_ignore_s3_path: Type.Optional(Type.Boolean()),
        timeout: Type.Optional(InputTransformSchema),
        delete_after_secs: Type.Optional(
          Type.Integer({
            description:
              "If set, delete the step's args, result and logs after this many seconds following job completion",
          }),
        ),
        summary: Type.Optional(
          Type.String({ description: 'Short description of what this step does' }),
        ),
        mock: Type.Optional(
          Type.Object(
            {
              enabled: Type.Optional(
                Type.Boolean({ description: 'If true, return mock value instead of executing' }),
              ),
              return_value: Type.Optional(Type.Any({ description: 'Value to return when mocked' })),
              preview_only: Type.Optional(
                Type.Boolean({
                  description:
                    'If true, the mock applies only to runs started as a flow preview (from the editor, and every job under it, subflows included). Absent or false, it applies to every run.',
                }),
              ),
            },
            { description: 'Mock configuration for testing without executing the actual step' },
          ),
        ),
        suspend: Type.Optional(
          Type.Object(
            {
              required_events: Type.Optional(
                Type.Integer({ description: 'Number of approvals required before continuing' }),
              ),
              timeout: Type.Optional(
                Type.Integer({
                  description: 'Timeout in seconds before auto-continuing or canceling',
                }),
              ),
              resume_form: Type.Optional(
                Type.Object(
                  {
                    schema: Type.Optional(
                      Type.Object({}, { description: 'JSON Schema for the resume form' }),
                    ),
                  },
                  { description: 'Form schema for collecting input when resuming' },
                ),
              ),
              user_auth_required: Type.Optional(
                Type.Boolean({ description: 'If true, only authenticated users can approve' }),
              ),
              user_groups_required: Type.Optional(InputTransformSchema),
              self_approval_disabled: Type.Optional(
                Type.Boolean({
                  description: 'If true, the user who started the flow cannot approve',
                }),
              ),
              hide_cancel: Type.Optional(
                Type.Boolean({
                  description: 'If true, hide the cancel button on the approval form',
                }),
              ),
              continue_on_disapprove_timeout: Type.Optional(
                Type.Boolean({
                  description: 'If true, continue flow on timeout instead of canceling',
                }),
              ),
              skin: Type.Optional(
                Type.Union([Type.Literal('detailed'), Type.Literal('minimal')], {
                  description:
                    "How the approval request is presented, on the approval page and in Slack/Teams approval messages. 'detailed' (used when unset) shows the flow details (arguments, graph, approvers); 'minimal' shows only the request: the step description, form and approve/reject actions",
                }),
              ),
              show_on_home: Type.Optional(
                Type.Boolean({
                  description:
                    'If true, a run waiting on this step is listed on the Home page of each user who can approve it. Leave unset when the approval request is sent through another channel (Slack, Discord, email), so it does not sit there unanswered',
                }),
              ),
            },
            { description: 'Configuration for approval/resume steps that wait for user input' },
          ),
        ),
        priority: Type.Optional(
          Type.Number({
            description: 'Execution priority for this step (higher numbers run first)',
          }),
        ),
        continue_on_error: Type.Optional(
          Type.Boolean({ description: 'If true, flow continues even if this step fails' }),
        ),
        job_token_scopes: Type.Optional(
          Type.Union([
            Type.Array(Type.String(), {
              description:
                "Scopes the token of this step's jobs is restricted to (domain:action[:resource], e.g. oidc:write), on top of the flow's own restriction: a step can only narrow it. Applies to everything the step runs (loop and branch bodies, AI agent tools).",
            }),
            Type.Null(),
          ]),
        ),
        retry: Type.Optional(RetrySchema),
        debouncing: Type.Optional(
          Type.Object(
            {
              debounce_delay_s: Type.Optional(
                Type.Integer({
                  description:
                    "Delay in seconds to debounce this step's executions across flow runs",
                }),
              ),
              debounce_key: Type.Optional(
                Type.String({
                  description:
                    'Expression to group debounced executions. Supports $workspace and $args[name]. Default: $workspace/flow/<flow_path>-<step_id>',
                }),
              ),
              debounce_args_to_accumulate: Type.Optional(
                Type.Array(Type.String(), {
                  description: 'Array-type arguments to accumulate across debounced executions',
                }),
              ),
              max_total_debouncing_time: Type.Optional(
                Type.Integer({
                  description: 'Maximum total time in seconds before forced execution',
                }),
              ),
              max_total_debounces_amount: Type.Optional(
                Type.Integer({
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
    BranchAllSchema: Type.Object(
      {
        branches: Type.Array(
          Type.Object({
            summary: Type.Optional(
              Type.String({ description: "Short description of this branch's purpose" }),
            ),
            skip_failure: Type.Optional(
              Type.Boolean({
                description: "If true, failure in this branch doesn't fail the entire flow",
              }),
            ),
            modules: Type.Array(Type.Ref('FlowModuleSchema'), {
              description: 'Steps to execute in this branch',
            }),
          }),
          {
            description: 'Array of branches that all execute (either in parallel or sequentially)',
          },
        ),
        type: Type.Literal('branchall'),
        parallel: Type.Optional(
          Type.Boolean({
            description:
              'If true, all branches execute concurrently. If false, they execute sequentially',
          }),
        ),
        parallelism: Type.Optional(InputTransformSchema),
      },
      {
        description:
          'Parallel branching where all branches execute simultaneously. Unlike BranchOne, all branches run regardless of conditions. Useful for executing independent tasks concurrently',
      },
    ),
    BranchOneSchema: Type.Object(
      {
        branches: Type.Array(
          Type.Object({
            summary: Type.Optional(
              Type.String({ description: 'Short description of this branch condition' }),
            ),
            expr: Type.String({
              description:
                "JavaScript expression that returns boolean. Can use 'results.step_id' or 'flow_input'. First true expr wins",
            }),
            modules: Type.Array(Type.Ref('FlowModuleSchema'), {
              description: "Steps to execute if this branch's expr is true",
            }),
          }),
          {
            description:
              'Array of branches to evaluate in order. The first branch with expr evaluating to true executes',
          },
        ),
        default: Type.Array(Type.Ref('FlowModuleSchema'), {
          description: 'Steps to execute if no branch expressions match',
        }),
        type: Type.Literal('branchone'),
      },
      {
        description:
          'Conditional branching where only the first matching branch executes. Branches are evaluated in order, and the first one with a true expression runs. If no branches match, the default branch executes',
      },
    ),
    ForloopFlowSchema: Type.Object(
      {
        modules: Type.Array(Type.Ref('FlowModuleSchema'), {
          description:
            "Steps to execute for each iteration. These can reference the iteration value via 'flow_input.iter.value'",
        }),
        iterator: InputTransformSchema,
        skip_failures: Type.Boolean({
          description:
            "If true, iteration failures don't stop the loop. Failed iterations return null",
        }),
        failure_threshold: Type.Optional(InputTransformSchema),
        type: Type.Literal('forloopflow'),
        parallel: Type.Optional(
          Type.Boolean({
            description:
              'If true, iterations run concurrently (faster for I/O-bound operations). Use with parallelism to control concurrency',
          }),
        ),
        parallelism: Type.Optional(InputTransformSchema),
        squash: Type.Optional(Type.Boolean()),
        iteration_label: Type.Optional(InputTransformSchema),
      },
      {
        description:
          "Executes nested modules in a loop over an iterator. Inside the loop, use 'flow_input.iter.value' to access the current iteration value, and 'flow_input.iter.index' for the index. Supports parallel execution for better performance on I/O-bound operations",
      },
    ),
    WhileloopFlowSchema: Type.Object(
      {
        modules: Type.Array(Type.Ref('FlowModuleSchema'), {
          description: 'Steps to execute in each iteration',
        }),
        skip_failures: Type.Boolean({
          description:
            "If true, iteration failures don't stop the loop. Failed iterations return null",
        }),
        type: Type.Literal('whileloopflow'),
        parallel: Type.Optional(
          Type.Boolean({
            description: 'If true, iterations run concurrently (use with caution in while loops)',
          }),
        ),
        parallelism: Type.Optional(InputTransformSchema),
        squash: Type.Optional(Type.Boolean()),
        max_iterations: Type.Optional(
          Type.Integer({
            minimum: 1,
            description:
              "Maximum number of iterations. Checked after each iteration; when reached and stop_after_if did not stop the loop, the loop fails with an error named 'LoopExhausted'",
          }),
        ),
        max_duration_secs: Type.Optional(
          Type.Integer({
            minimum: 1,
            description:
              "Maximum wall-clock seconds since the first iteration started, checked after each iteration. A running iteration is not interrupted, so the loop can exceed the limit by up to one iteration; the timeout of the body's steps caps an iteration. When reached and stop_after_if did not stop the loop, the loop fails with an error named 'LoopExhausted'",
          }),
        ),
        failure_threshold: Type.Optional(InputTransformSchema),
      },
      {
        description:
          "Executes nested modules repeatedly until stopped. The implicit iterator is the iteration counter, so 'flow_input.iter.value' equals 'flow_input.iter.index' (0, 1, 2, ...) and never carries state. To carry state across iterations, a step reads its own previous-iteration result via 'results.<its_own_id>' with a first-iteration fallback - the loop's stop_after_if must then be on that inner step (a plain single-step body with stop_after_if on the loop module does not resolve 'results' across iterations and never terminates); plain counters can instead be derived from 'flow_input.iter.index', which works in every configuration. stop_after_if is evaluated after each iteration - on the loop module 'result' is the last iteration's result",
      },
    ),
    FlowModuleValueSchema: Type.Union(
      [
        Type.Intersect([RawScriptSchema, Type.Object({ type: Type.Literal('rawscript') })]),
        Type.Intersect([PathScriptSchema, Type.Object({ type: Type.Literal('script') })]),
        Type.Intersect([PathFlowSchema, Type.Object({ type: Type.Literal('flow') })]),
        Type.Intersect([
          Type.Ref('ForloopFlowSchema'),
          Type.Object({ type: Type.Literal('forloopflow') }),
        ]),
        Type.Intersect([
          Type.Ref('WhileloopFlowSchema'),
          Type.Object({ type: Type.Literal('whileloopflow') }),
        ]),
        Type.Intersect([
          Type.Ref('BranchOneSchema'),
          Type.Object({ type: Type.Literal('branchone') }),
        ]),
        Type.Intersect([
          Type.Ref('BranchAllSchema'),
          Type.Object({ type: Type.Literal('branchall') }),
        ]),
        Type.Intersect([IdentitySchema, Type.Object({ type: Type.Literal('identity') })]),
        Type.Intersect([Type.Ref('AiAgentSchema'), Type.Object({ type: Type.Literal('aiagent') })]),
        Type.Intersect([AiDecisionSchema, Type.Object({ type: Type.Literal('aidecision') })]),
      ],
      {
        description:
          'The actual implementation of a flow step. Can be a script (inline or referenced), subflow, loop, branch, or special module type',
      },
    ),
    AiAgentSchema: Type.Object(
      {
        input_transforms: Type.Object(
          {
            provider: Type.Optional(ProviderTransformSchema),
            output_type: Type.Optional(InputTransformSchema),
            user_message: Type.Optional(InputTransformSchema),
            system_prompt: Type.Optional(InputTransformSchema),
            streaming: Type.Optional(InputTransformSchema),
            memory: Type.Optional(
              Type.Union(
                [
                  Type.Object(
                    { value: MemoryConfigSchema, type: Type.Literal('static') },
                    { description: 'Static memory configuration passed directly to the AI agent' },
                  ),
                  Type.Intersect([
                    JavascriptTransformSchema,
                    Type.Object({ type: Type.Literal('javascript') }),
                  ]),
                  Type.Intersect([AiTransformSchema, Type.Object({ type: Type.Literal('ai') })]),
                ],
                {
                  description:
                    'Memory configuration - can be static (MemoryConfig), JavaScript expression, or AI-determined',
                },
              ),
            ),
            memory_id: Type.Optional(InputTransformSchema),
            previous_messages: Type.Optional(InputTransformSchema),
            output_schema: Type.Optional(InputTransformSchema),
            user_attachments: Type.Optional(InputTransformSchema),
            enabled_tools: Type.Optional(InputTransformSchema),
            max_completion_tokens: Type.Optional(InputTransformSchema),
            temperature: Type.Optional(InputTransformSchema),
            max_iterations: Type.Optional(InputTransformSchema),
            model: Type.Optional(InputTransformSchema),
            reasoning_effort: Type.Optional(InputTransformSchema),
          },
          { description: 'Input parameters for the AI agent mapped to their values' },
        ),
        tools: Type.Optional(
          Type.Array(
            Type.Object(
              {
                id: Type.String({
                  description:
                    "Unique identifier for this tool. Cannot contain spaces - use underscores instead (e.g., 'get_user_data' not 'get user data')",
                }),
                summary: Type.Optional(
                  Type.String({
                    description:
                      "The name the AI agent calls this tool by, not a human label. On a flowmodule tool it must match ^[a-zA-Z0-9_]+$ - letters, numbers and underscores only (e.g. 'search_documentation', not 'Search documentation') - and always be set; on an mcp, websearch or question tool it is a plain label. Put the human-readable explanation in 'description'.",
                  }),
                ),
                description: Type.Optional(
                  Type.String({
                    description:
                      'Free-text description of the tool given to the AI to decide when and how to call it. Overrides the description auto-derived from the underlying script.',
                  }),
                ),
                job_token_scopes: Type.Optional(
                  Type.Union([
                    Type.Array(Type.String(), {
                      description:
                        "Scopes the token of this tool's jobs is restricted to, on top of the agent step's own restriction: a tool can only narrow it.",
                    }),
                    Type.Null(),
                  ]),
                ),
                requires_approval: Type.Optional(
                  Type.Boolean({
                    description:
                      "Flowmodule and mcp tools only. Each call waits for a person to approve or reject it from the flow's run page or chat, without the agent holding a worker. Calls in the same turn that do not require approval run right away. A rejected call, or one nobody answers within 30 minutes, is reported to the AI as not run.",
                  }),
                ),
                background: Type.Optional(
                  Type.Boolean({
                    description:
                      "Flowmodule tools only. The agent is answered as soon as the tool's job starts and keeps working; the job's result reaches it in a later message. If the agent finishes its answer first, it stops without holding a worker until the job is done, then continues with the result.",
                  }),
                ),
                background_after_secs: Type.Optional(
                  Type.Integer({
                    minimum: 1,
                    description:
                      "Flowmodule tools only, with background unset. The agent waits up to this many seconds for the tool's job and gets its result as usual; a job still running then continues as a background one, its result reaching the agent in a later message.",
                  }),
                ),
                value: Type.Union(
                  [
                    Type.Intersect(
                      [
                        Type.Object({ tool_type: Type.Literal('flowmodule') }),
                        Type.Ref('FlowModuleValueSchema'),
                      ],
                      {
                        description:
                          'A tool implemented as a flow module (script, flow, etc.). The AI can call this like any other flow module',
                      },
                    ),
                    Type.Object(
                      {
                        tool_type: Type.Literal('mcp'),
                        resource_path: Type.String({
                          description: 'Path to the MCP resource/server configuration',
                        }),
                        include_tools: Type.Optional(
                          Type.Array(Type.String(), {
                            description:
                              'Whitelist of specific tools to include from this MCP server',
                          }),
                        ),
                        exclude_tools: Type.Optional(
                          Type.Array(Type.String(), {
                            description: 'Blacklist of tools to exclude from this MCP server',
                          }),
                        ),
                      },
                      {
                        description:
                          'Reference to an external MCP (Model Context Protocol) tool. The AI can call tools from MCP servers',
                      },
                    ),
                    Type.Object(
                      { tool_type: Type.Literal('websearch') },
                      {
                        description:
                          'A tool implemented as a websearch tool. The AI can call this like any other websearch tool',
                      },
                    ),
                    Type.Object(
                      {
                        tool_type: Type.Literal('question'),
                        timeout: Type.Optional(
                          Type.Integer({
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
        type: Type.Literal('aiagent'),
        tag: Type.Optional(
          Type.String({
            description:
              "Worker group tag for execution routing. If not set, the AI agent step runs on the flow's tag (default `flow`)",
          }),
        ),
        omit_output_from_conversation: Type.Optional(
          Type.Boolean({
            description:
              'If true, this AI agent step does not persist its assistant or tool messages to the flow conversation when chat mode is enabled.',
            default: false,
          }),
        ),
        agent: Type.Optional(
          Type.String({
            description:
              "Path of a reusable `ai_agent` resource (hybrid linking). When set, the agent brain\nconfig (provider/model/system prompt/etc.) and tool set are resolved at runtime from\nthat resource; the module's input_transforms then only carry the flow-local inputs\n(user_message, user_attachments, enabled_tools and the history inputs memory_id and previous_messages)\nand, optionally, the `model` and `reasoning_effort` overrides of what the agent saved.\n",
          }),
        ),
        tool_inputs: Type.Optional(
          Type.Record(Type.String(), Type.Record(Type.String(), InputTransformSchema), {
            description:
              "Host-local wiring for an agent's tool inputs, keyed by tool id then input key. Binds the\nreferenced agent's tools to this flow's context (flow_input/results) without mutating the\nshared resource; overlaid onto the tools' input_transforms at runtime — including when\n`agent` is unset, since a step forked for editing keeps these overrides until it is saved\nback or unlinked.\n",
          }),
        ),
        parallel: Type.Optional(
          Type.Boolean({
            description: 'If true, the agent can execute multiple tool calls in parallel',
          }),
        ),
      },
      {
        description:
          'AI agent step that can use tools to accomplish tasks. The agent receives inputs and can call any of its configured tools to complete the task',
      },
    ),
  },
  'AiAgentSchema',
  { ref: 'AiAgent' },
)

export type AiAgent = Static<typeof AiAgentSchema>

export const FlowNoteSchema = Type.Object(
  {
    id: Type.String({ description: 'Unique identifier for the note' }),
    text: Type.String({ description: 'Content of the note' }),
    position: Type.Optional(
      Type.Object(
        {
          x: Type.Number({ description: 'X coordinate' }),
          y: Type.Number({ description: 'Y coordinate' }),
        },
        { description: 'Position of the note in the flow editor' },
      ),
    ),
    size: Type.Optional(
      Type.Object(
        {
          width: Type.Number({ description: 'Width in pixels' }),
          height: Type.Number({ description: 'Height in pixels' }),
        },
        { description: 'Size of the note in the flow editor' },
      ),
    ),
    color: Type.String({
      description:
        'Color of the note, one of: yellow, blue, green, purple, pink, orange, red, cyan, lime, gray. Any other value renders unstyled.',
    }),
    type: Type.Union([Type.Literal('free'), Type.Literal('group')], {
      description:
        "Type of note - 'free' for standalone notes. 'group' notes are deprecated; segment a flow with FlowValue.groups instead.",
    }),
    locked: Type.Optional(
      Type.Boolean({
        description: 'Whether the note is locked and cannot be edited or moved',
        default: false,
      }),
    ),
    contained_node_ids: Type.Optional(
      Type.Array(Type.String(), {
        description: 'For group notes, the IDs of nodes contained within this group',
      }),
    ),
  },
  {
    ref: 'FlowNote',
    description: 'A sticky note attached to a flow for documentation and annotation',
  },
)

export type FlowNote = Static<typeof FlowNoteSchema>

export const FlowValueSchema = Type.Object(
  {
    modules: Type.Array(FlowModuleSchema, {
      description:
        'Array of steps that execute in sequence. Each step can be a script, subflow, loop, or branch',
    }),
    failure_module: Type.Optional(FlowModuleSchema),
    preprocessor_module: Type.Optional(FlowModuleSchema),
    same_worker: Type.Optional(
      Type.Boolean({
        description: 'If true, all steps run on the same worker for better performance',
      }),
    ),
    preserve_step_tags: Type.Optional(
      Type.Boolean({
        description:
          'If true and the flow runs on a custom worker tag, steps that declare their own non-empty tag run on it instead of inheriting the flow tag. Steps without their own tag still inherit the flow tag.',
      }),
    ),
    concurrent_limit: Type.Optional(
      Type.Number({ description: 'Maximum number of concurrent executions of this flow' }),
    ),
    concurrency_key: Type.Optional(
      Type.String({ description: 'Expression to group concurrent executions (e.g., by user ID)' }),
    ),
    concurrency_time_window_s: Type.Optional(
      Type.Number({ description: 'Time window in seconds for concurrent_limit' }),
    ),
    on_concurrency_limit: Type.Optional(
      Type.Union([Type.Literal('queue'), Type.Literal('fail')], {
        description:
          'What a run of this flow does when its concurrency limit is reached. `queue` (default) re-queues it to a later slot, `fail` ends it immediately as failed, like any failed step.',
      }),
    ),
    debounce_delay_s: Type.Optional(
      Type.Integer({ description: 'Delay in seconds to debounce flow executions' }),
    ),
    debounce_key: Type.Optional(
      Type.String({ description: 'Expression to group debounced executions' }),
    ),
    debounce_args_to_accumulate: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Arguments to accumulate across debounced executions',
      }),
    ),
    max_total_debouncing_time: Type.Optional(
      Type.Integer({ description: 'Maximum total time in seconds that a job can be debounced' }),
    ),
    max_total_debounces_amount: Type.Optional(
      Type.Integer({ description: 'Maximum number of times a job can be debounced' }),
    ),
    skip_expr: Type.Optional(
      Type.String({ description: 'JavaScript expression to conditionally skip the entire flow' }),
    ),
    cache_ttl: Type.Optional(
      Type.Number({ description: 'Cache duration in seconds for flow results' }),
    ),
    cache_ignore_s3_path: Type.Optional(Type.Boolean()),
    delete_after_secs: Type.Optional(
      Type.Integer({
        description:
          "If set, delete the flow job's args, result and logs after this many seconds following job completion",
      }),
    ),
    timeout: Type.Optional(
      Type.Integer({
        description:
          'Wall-clock limit in seconds for the whole flow run, counted from its start and including time spent sleeping or suspended at an approval. It also applies when the flow is called as a subflow step, unless that step sets its own timeout, which replaces it. It is checked periodically, so a run can go a few seconds past it. When it expires, the running steps are cancelled, the failure module runs if there is one, and the flow ends cancelled with a timeout error. A calling flow sees the subflow step fail with that error.',
      }),
    ),
    flow_env: Type.Optional(
      Type.Record(Type.String(), Type.Any(), {
        description:
          "Environment variables available to all steps. Values can be strings, JSON values, or special references: '$var:path' (workspace variable) or '$res:path' (resource).",
      }),
    ),
    priority: Type.Optional(
      Type.Number({ description: 'Execution priority (higher numbers run first)' }),
    ),
    early_return: Type.Optional(
      Type.String({
        description:
          "Id of the step whose result a sync webhook returns as soon as that step completes, while the rest of the flow keeps running. When the step does not run, or fails while the flow has a failure module, the flow's final result is returned instead.",
      }),
    ),
    chat_input_enabled: Type.Optional(
      Type.Boolean({ description: 'Whether this flow accepts chat-style input' }),
    ),
    notes: Type.Optional(
      Type.Array(FlowNoteSchema, { description: 'Sticky notes attached to the flow' }),
    ),
    groups: Type.Optional(
      Type.Array(
        Type.Object(
          {
            summary: Type.Optional(Type.String({ description: 'Display name for this group' })),
            note: Type.Optional(
              Type.String({ description: 'Markdown note shown below the group header' }),
            ),
            autocollapse: Type.Optional(
              Type.Boolean({
                description:
                  'If true, this group is collapsed by default in the flow editor. UI hint only.',
                default: false,
              }),
            ),
            start_id: Type.String({
              description: 'ID of the first flow module in this group (topological entry point)',
            }),
            end_id: Type.String({
              description: 'ID of the last flow module in this group (topological exit point)',
            }),
            color: Type.Optional(
              Type.String({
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
    ref: 'FlowValue',
    description: 'The flow structure containing modules and optional preprocessor/failure handlers',
  },
)

export type FlowValue = Static<typeof FlowValueSchema>

export const OpenFlowSchema = Type.Object(
  {
    summary: Type.String({ description: 'Short description of what this flow does' }),
    description: Type.Optional(
      Type.String({ description: 'Detailed documentation for this flow' }),
    ),
    value: FlowValueSchema,
    schema: Type.Optional(
      Type.Object(
        {},
        {
          description:
            "JSON Schema for flow inputs. Use this to define input parameters, their types, defaults, and validation. For resource inputs, set type to 'object' and format to 'resource-<type>' (e.g., 'resource-stripe')",
        },
      ),
    ),
    on_behalf_of_email: Type.Optional(
      Type.String({
        description:
          'Address of the account the flow runs on behalf of. Derived from on_behalf_of on read; accepted on write, where it is resolved to the account it names.',
      }),
    ),
    on_behalf_of: Type.Optional(
      Type.String({
        description:
          'The flow runs with the permissions of this identity: u/{username}, g/{group}, or a bare email when the username is itself email-shaped. The only stored half of the identity; on_behalf_of_email is derived from it. Omit it when writing and it is resolved from that address instead.',
      }),
    ),
  },
  {
    ref: 'OpenFlow',
    description:
      'Top-level flow definition containing metadata, configuration, and the flow structure',
  },
)

export type OpenFlow = Static<typeof OpenFlowSchema>

export const FlowStatusModuleSchema = Type.Object(
  {
    type: Type.Union([
      Type.Literal('WaitingForPriorSteps'),
      Type.Literal('WaitingForEvents'),
      Type.Literal('WaitingForExecutor'),
      Type.Literal('InProgress'),
      Type.Literal('Success'),
      Type.Literal('Failure'),
    ]),
    id: Type.Optional(Type.String()),
    job: Type.Optional(Type.String({ format: 'uuid' })),
    count: Type.Optional(Type.Integer()),
    progress: Type.Optional(Type.Integer()),
    iterator: Type.Optional(
      Type.Object({
        index: Type.Optional(Type.Integer()),
        itered: Type.Optional(Type.Array(Type.Any())),
        itered_len: Type.Optional(Type.Integer()),
        args: Type.Optional(Type.Any()),
      }),
    ),
    flow_jobs: Type.Optional(Type.Array(Type.String())),
    flow_jobs_success: Type.Optional(Type.Array(Type.Boolean())),
    flow_jobs_labels: Type.Optional(
      Type.Array(Type.Union([Type.String(), Type.Null()]), {
        description:
          "For a for-loop step whose iteration_label is set, each iteration's label, aligned with flow_jobs. An entry is null when its label evaluated to nothing",
      }),
    ),
    flow_jobs_duration: Type.Optional(
      Type.Object({
        started_at: Type.Optional(Type.Array(Type.String())),
        duration_ms: Type.Optional(Type.Array(Type.Integer())),
      }),
    ),
    branch_chosen: Type.Optional(
      Type.Object({
        type: Type.Union([Type.Literal('branch'), Type.Literal('default')]),
        branch: Type.Optional(Type.Integer()),
      }),
    ),
    branchall: Type.Optional(Type.Object({ branch: Type.Integer(), len: Type.Integer() })),
    approvers: Type.Optional(
      Type.Array(
        Type.Object({
          resume_id: Type.Integer(),
          approver: Type.String(),
          approved_at: Type.Optional(
            Type.String({
              format: 'date-time',
              description: 'absent for approvals recorded before it was kept',
            }),
          ),
          approved: Type.Optional(
            Type.Boolean({
              description:
                'false for a rejection the flow continued past; absent for approvals recorded before it was kept\n',
            }),
          ),
        }),
      ),
    ),
    failed_retries: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    skipped: Type.Optional(Type.Boolean()),
    agent_actions: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Object({
            job_id: Type.String({ format: 'uuid' }),
            function_name: Type.String(),
            type: Type.Literal('tool_call'),
            module_id: Type.String(),
          }),
          Type.Object({
            call_id: Type.String({ format: 'uuid' }),
            function_name: Type.String(),
            resource_path: Type.String(),
            type: Type.Literal('mcp_tool_call'),
            arguments: Type.Optional(Type.Object({})),
          }),
          Type.Object({ type: Type.Literal('web_search') }),
          Type.Object({
            type: Type.Literal('approval'),
            call_id: Type.String(),
            calls: Type.Array(Type.Object({ function_name: Type.String(), arguments: Type.Any() })),
            expires_at: Type.String({ format: 'date-time' }),
          }),
          Type.Object({
            type: Type.Literal('question'),
            call_id: Type.String(),
            question: Type.String(),
            choices: Type.Optional(
              Type.Array(Type.String(), {
                description: 'answers the model proposes; a free-text answer is always possible',
              }),
            ),
            multi_select: Type.Optional(
              Type.Boolean({ description: 'whether several choices can be picked together' }),
            ),
            expires_at: Type.String({ format: 'date-time' }),
          }),
          Type.Object({ type: Type.Literal('message'), content: Type.Unknown() }),
        ]),
      ),
    ),
    agent_actions_success: Type.Optional(
      Type.Array(Type.Union([Type.Boolean(), Type.Null()]), {
        description:
          'The outcome of each agent action, by position. null while a background tool call is still running.',
      }),
    ),
  },
  { ref: 'FlowStatusModule' },
)

export type FlowStatusModule = Static<typeof FlowStatusModuleSchema>

export const FlowStatusSchema = Type.Object(
  {
    step: Type.Integer(),
    modules: Type.Array(FlowStatusModuleSchema),
    user_states: Type.Optional(Type.Any()),
    preprocessor_module: Type.Optional(FlowStatusModuleSchema),
    failure_module: Type.Intersect([
      FlowStatusModuleSchema,
      Type.Object({ parent_module: Type.Optional(Type.String()) }),
    ]),
    retry: Type.Optional(
      Type.Object({
        fail_count: Type.Optional(Type.Integer()),
        failed_jobs: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
      }),
    ),
    continued_on_error: Type.Optional(
      Type.Array(Type.Object({ id: Type.String(), job: Type.String({ format: 'uuid' }) }), {
        description:
          'On a root flow, the steps at any depth that failed and that the flow went past because of continue_on_error (at most 100).',
      }),
    ),
    test_subflows: Type.Optional(
      Type.Record(Type.String(), Type.Object({}), {
        description:
          "In a flow test run, deployed subflow path -> the flow value with the test's step overrides applied, run in place of the deployed subflow.",
      }),
    ),
  },
  { ref: 'FlowStatus' },
)

export type FlowStatus = Static<typeof FlowStatusSchema>

export const CiTestResultSchema = Type.Object(
  {
    test_script_path: Type.String(),
    job_id: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    status: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    started_at: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
  },
  { ref: 'CiTestResult' },
)

export type CiTestResult = Static<typeof CiTestResultSchema>

export const HealthStatusResponseSchema = Type.Object(
  {
    status: Type.Union(
      [Type.Literal('healthy'), Type.Literal('degraded'), Type.Literal('unhealthy')],
      { description: 'Overall health status' },
    ),
    checked_at: Type.String({
      format: 'date-time',
      description: 'Timestamp when the health check was actually performed (not cache return time)',
    }),
    database_healthy: Type.Boolean({ description: 'Whether the database is reachable' }),
    workers_alive: Type.Integer({
      description: 'Number of workers that pinged within last 5 minutes',
    }),
  },
  { ref: 'HealthStatusResponse', description: 'Health status response (cached with 5s TTL)' },
)

export type HealthStatusResponse = Static<typeof HealthStatusResponseSchema>

export const PoolStatsSchema = Type.Object(
  {
    size: Type.Integer({ description: 'Current number of connections in the pool' }),
    idle: Type.Integer({ description: 'Number of idle connections' }),
    max_connections: Type.Integer({ description: 'Maximum number of connections allowed' }),
  },
  { ref: 'PoolStats', description: 'Database connection pool statistics' },
)

export type PoolStats = Static<typeof PoolStatsSchema>

export const DatabaseHealthSchema = Type.Object(
  {
    healthy: Type.Boolean({ description: 'Whether the database is reachable' }),
    latency_ms: Type.Integer({ description: 'Database query latency in milliseconds' }),
    pool: PoolStatsSchema,
  },
  { ref: 'DatabaseHealth', description: 'Database health status' },
)

export type DatabaseHealth = Static<typeof DatabaseHealthSchema>

export const WorkersHealthSchema = Type.Object(
  {
    healthy: Type.Boolean({ description: 'Whether any workers are active' }),
    active_count: Type.Integer({
      description: 'Number of active workers (pinged in last 5 minutes)',
    }),
    worker_groups: Type.Array(Type.String(), { description: 'List of active worker groups' }),
    min_version: Type.String({ description: 'Minimum required worker version' }),
    versions: Type.Array(Type.String(), { description: 'List of active worker versions' }),
  },
  { ref: 'WorkersHealth', description: 'Workers health status' },
)

export type WorkersHealth = Static<typeof WorkersHealthSchema>

export const QueueHealthSchema = Type.Object(
  {
    pending_jobs: Type.Integer({ description: 'Number of pending jobs in the queue' }),
    running_jobs: Type.Integer({ description: 'Number of currently running jobs' }),
  },
  { ref: 'QueueHealth', description: 'Job queue status' },
)

export type QueueHealth = Static<typeof QueueHealthSchema>

export const ReadinessHealthSchema = Type.Object(
  { healthy: Type.Boolean({ description: 'Whether the server is ready to accept requests' }) },
  { ref: 'ReadinessHealth', description: 'Server readiness status' },
)

export type ReadinessHealth = Static<typeof ReadinessHealthSchema>

export const HealthChecksSchema = Type.Object(
  {
    database: DatabaseHealthSchema,
    workers: Type.Optional(Type.Union([WorkersHealthSchema, Type.Null()])),
    queue: Type.Optional(Type.Union([QueueHealthSchema, Type.Null()])),
    readiness: ReadinessHealthSchema,
  },
  { ref: 'HealthChecks', description: 'Detailed health checks' },
)

export type HealthChecks = Static<typeof HealthChecksSchema>

export const DetailedHealthResponseSchema = Type.Object(
  {
    status: Type.Union(
      [Type.Literal('healthy'), Type.Literal('degraded'), Type.Literal('unhealthy')],
      { description: 'Overall health status' },
    ),
    checked_at: Type.String({
      format: 'date-time',
      description: 'Timestamp when the health check was performed',
    }),
    version: Type.String({ description: 'Server version (e.g., "EE 1.615.3")' }),
    checks: HealthChecksSchema,
  },
  {
    ref: 'DetailedHealthResponse',
    description: 'Detailed health status response (always fresh, no caching)',
  },
)

export type DetailedHealthResponse = Static<typeof DetailedHealthResponseSchema>

export const AutoInviteConfigSchema = Type.Object(
  {
    enabled: Type.Optional(Type.Boolean({ default: false })),
    domain: Type.Optional(Type.String()),
    operator: Type.Optional(
      Type.Boolean({
        description:
          'If true, auto-invited users are added as operators. If false, they are added as developers.',
        default: false,
      }),
    ),
    mode: Type.Optional(
      Type.Union([Type.Literal('invite'), Type.Literal('add')], { default: 'invite' }),
    ),
    instance_groups: Type.Optional(Type.Array(Type.String())),
    instance_groups_roles: Type.Optional(Type.Record(Type.String(), Type.String())),
  },
  {
    ref: 'AutoInviteConfig',
    description: 'Configuration for auto-inviting users to the workspace',
  },
)

export type AutoInviteConfig = Static<typeof AutoInviteConfigSchema>

export const ScriptArgsSchema = Type.Any({
  ref: 'ScriptArgs',
  description: 'The arguments to pass to the script or flow',
})

export type ScriptArgs = Static<typeof ScriptArgsSchema>

export const ErrorHandlerConfigSchema = Type.Object(
  {
    path: Type.Optional(Type.String({ description: 'Path to the error handler script or flow' })),
    extra_args: Type.Optional(ScriptArgsSchema),
    muted_on_cancel: Type.Optional(Type.Boolean({ default: false })),
    muted_on_user_path: Type.Optional(Type.Boolean({ default: false })),
    muted_on_ui_runs: Type.Optional(
      Type.Boolean({
        description:
          'Skip jobs started from the UI, whose trigger kind is `ui`. Stored only when true.',
        default: false,
      }),
    ),
  },
  { ref: 'ErrorHandlerConfig', description: 'Configuration for the workspace error handler' },
)

export type ErrorHandlerConfig = Static<typeof ErrorHandlerConfigSchema>

export const SuccessHandlerConfigSchema = Type.Object(
  {
    path: Type.Optional(Type.String({ description: 'Path to the success handler script or flow' })),
    extra_args: Type.Optional(ScriptArgsSchema),
  },
  { ref: 'SuccessHandlerConfig', description: 'Configuration for the workspace success handler' },
)

export type SuccessHandlerConfig = Static<typeof SuccessHandlerConfigSchema>

export const EditErrorHandlerNewSchema = Type.Object(
  {
    path: Type.Optional(Type.String({ description: 'Path to the error handler script or flow' })),
    extra_args: Type.Optional(ScriptArgsSchema),
    muted_on_cancel: Type.Optional(Type.Boolean({ default: false })),
    muted_on_user_path: Type.Optional(Type.Boolean({ default: false })),
    muted_on_ui_runs: Type.Optional(
      Type.Boolean({
        description:
          'Skip jobs started from the UI, whose trigger kind is `ui`. Omit to leave the stored value untouched.',
      }),
    ),
    fallback_to_instance_alerts: Type.Optional(
      Type.Boolean({
        description:
          'Report failed jobs to the instance critical alert channels when no workspace error handler is set. Omit to leave the stored value untouched.',
      }),
    ),
  },
  { ref: 'EditErrorHandlerNew', description: 'New grouped format for editing error handler' },
)

export type EditErrorHandlerNew = Static<typeof EditErrorHandlerNewSchema>

export const EditErrorHandlerLegacySchema = Type.Object(
  {
    error_handler: Type.Optional(
      Type.String({ description: 'Path to the error handler script or flow' }),
    ),
    error_handler_extra_args: Type.Optional(ScriptArgsSchema),
    error_handler_muted_on_cancel: Type.Optional(Type.Boolean({ default: false })),
  },
  {
    ref: 'EditErrorHandlerLegacy',
    description: 'Legacy flat format for editing error handler (deprecated, use new format)',
  },
)

export type EditErrorHandlerLegacy = Static<typeof EditErrorHandlerLegacySchema>

export const EditErrorHandlerSchema = Type.Union(
  [EditErrorHandlerNewSchema, EditErrorHandlerLegacySchema],
  {
    ref: 'EditErrorHandler',
    description:
      'Request body for editing the workspace error handler. Accepts both new grouped format and legacy flat format for backward compatibility.',
  },
)

export type EditErrorHandler = Static<typeof EditErrorHandlerSchema>

export const EditVariableExpirationHandlerSchema = Type.Object(
  {
    path: Type.Optional(
      Type.Union([
        Type.String({ description: 'Path to the variable expiration handler script or flow' }),
        Type.Null(),
      ]),
    ),
    extra_args: Type.Optional(ScriptArgsSchema),
    muted_on_user_path: Type.Optional(
      Type.Boolean({ description: 'Do not run the handler for variables on a personal (u/) path' }),
    ),
    notify_before_secs: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          "How long before a variable's value expires the handler runs. 1 day when omitted.",
      }),
    ),
    remind_every_secs: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Run the handler again at this interval until the value expires. No reminders when omitted or 0.',
      }),
    ),
  },
  {
    ref: 'EditVariableExpirationHandler',
    description:
      'Request body for editing the workspace variable expiration handler. Omit `path` (or send null) to unset the handler.\n',
  },
)

export type EditVariableExpirationHandler = Static<typeof EditVariableExpirationHandlerSchema>

export const VariableExpirationHandlerConfigSchema = Type.Object(
  {
    path: Type.Optional(Type.String()),
    extra_args: Type.Optional(ScriptArgsSchema),
    muted_on_user_path: Type.Optional(Type.Boolean()),
    notify_before_secs: Type.Optional(Type.Integer()),
    remind_every_secs: Type.Optional(Type.Integer()),
  },
  {
    ref: 'VariableExpirationHandlerConfig',
    description: 'Workspace variable expiration handler configuration',
  },
)

export type VariableExpirationHandlerConfig = Static<typeof VariableExpirationHandlerConfigSchema>

export const EditSuccessHandlerNewSchema = Type.Object(
  {
    path: Type.Optional(Type.String({ description: 'Path to the success handler script or flow' })),
    extra_args: Type.Optional(ScriptArgsSchema),
  },
  { ref: 'EditSuccessHandlerNew', description: 'New grouped format for editing success handler' },
)

export type EditSuccessHandlerNew = Static<typeof EditSuccessHandlerNewSchema>

export const EditSuccessHandlerLegacySchema = Type.Object(
  {
    success_handler: Type.Optional(
      Type.String({ description: 'Path to the success handler script or flow' }),
    ),
    success_handler_extra_args: Type.Optional(ScriptArgsSchema),
  },
  {
    ref: 'EditSuccessHandlerLegacy',
    description: 'Legacy flat format for editing success handler (deprecated, use new format)',
  },
)

export type EditSuccessHandlerLegacy = Static<typeof EditSuccessHandlerLegacySchema>

export const EditSuccessHandlerSchema = Type.Union(
  [EditSuccessHandlerNewSchema, EditSuccessHandlerLegacySchema],
  {
    ref: 'EditSuccessHandler',
    description:
      'Request body for editing the workspace success handler. Accepts both new grouped format and legacy flat format for backward compatibility.',
  },
)

export type EditSuccessHandler = Static<typeof EditSuccessHandlerSchema>

export const VaultSettingsSchema = Type.Object(
  {
    address: Type.String({
      description: 'HashiCorp Vault server address (e.g., https://vault.company.com:8200)',
    }),
    mount_path: Type.Optional(
      Type.String({
        description:
          "KV v2 secrets engine mount path (e.g., windmill). Empty to test the connection used for `$external:vault://` references, which checks only that Vault accepts Windmill's token.",
      }),
    ),
    kv_secret_path_prefix: Type.Optional(
      Type.String({
        description:
          'Optional path prefix inserted between the KV data/metadata segment and the workspace id (e.g., "apps/windmill"). When set, secrets are stored at `<mount>/data/<prefix>/<workspace>/<secret>`, allowing a Vault policy scoped to exactly `<mount>/data/<prefix>/*`.',
      }),
    ),
    jwt_role: Type.Optional(
      Type.String({
        description:
          'Vault JWT auth role name for Windmill (optional, if not provided token auth is used)',
      }),
    ),
    jwt_mount_path: Type.Optional(
      Type.String({
        description:
          'Mount path for the JWT auth method in Vault (optional, defaults to "jwt"). Set this when the JWT auth method is mounted at a non-default path, e.g. via `vault auth enable -path=<mount> jwt`.',
      }),
    ),
    approle_role_id: Type.Optional(
      Type.String({
        description:
          'AppRole role_id (optional). When set and no static token is given, Windmill logs in with AppRole.',
      }),
    ),
    approle_secret_id: Type.Optional(
      Type.String({
        description:
          'AppRole secret_id (optional). When empty, the `VAULT_APPROLE_SECRET_ID` environment variable of servers and workers is used; when that is unset too, no secret_id is sent (a role with `bind_secret_id=false`).',
      }),
    ),
    approle_mount_path: Type.Optional(
      Type.String({
        description: 'Mount path of the AppRole auth method (optional, defaults to "approle").',
      }),
    ),
    namespace: Type.Optional(Type.String({ description: 'Vault Enterprise namespace (optional)' })),
    token: Type.Optional(
      Type.String({
        description:
          'Static Vault token for testing/development (optional, if provided this is used instead of JWT authentication)',
      }),
    ),
    skip_ssl_verify: Type.Optional(
      Type.Boolean({
        description:
          'Skip TLS certificate verification when connecting to Vault. Only use for self-signed certificates in development environments.',
      }),
    ),
  },
  { ref: 'VaultSettings' },
)

export type VaultSettings = Static<typeof VaultSettingsSchema>

export const AzureKeyVaultSettingsSchema = Type.Object(
  {
    vault_url: Type.String({
      description: 'Azure Key Vault URL (e.g., https://myvault.vault.azure.net)',
    }),
    tenant_id: Type.String({ description: 'Azure AD tenant ID' }),
    client_id: Type.String({ description: 'Azure AD application (client) ID' }),
    client_secret: Type.Optional(
      Type.String({
        description:
          'Azure AD client secret. Optional — when omitted, the integration falls back to Azure Workload Identity Federation, exchanging the Kubernetes-projected service-account JWT at AZURE_FEDERATED_TOKEN_FILE for an access token (no long-lived secret stored).',
      }),
    ),
    token: Type.Optional(
      Type.String({
        description:
          'Static Bearer token for testing/development (optional, if provided this is used instead of OAuth2 authentication)',
      }),
    ),
  },
  { ref: 'AzureKeyVaultSettings' },
)

export type AzureKeyVaultSettings = Static<typeof AzureKeyVaultSettingsSchema>

export const AwsSecretsManagerSettingsSchema = Type.Object(
  {
    region: Type.String({ description: 'AWS region (e.g., us-east-1)' }),
    access_key_id: Type.Optional(
      Type.String({
        description: 'AWS Access Key ID (optional, uses default credential chain if not provided)',
      }),
    ),
    secret_access_key: Type.Optional(
      Type.String({ description: 'AWS Secret Access Key (optional)' }),
    ),
    endpoint_url: Type.Optional(
      Type.String({ description: 'Custom endpoint URL for testing (e.g., LocalStack)' }),
    ),
    prefix: Type.Optional(
      Type.String({ description: 'Prefix for secret names (e.g., windmill/)' }),
    ),
  },
  { ref: 'AwsSecretsManagerSettings' },
)

export type AwsSecretsManagerSettings = Static<typeof AwsSecretsManagerSettingsSchema>

export const HttpStoreAuthSchema = Type.Object(
  {
    type: Type.Union([
      Type.Literal('None'),
      Type.Literal('StaticHeader'),
      Type.Literal('BearerTokenFile'),
      Type.Literal('ClientCertificate'),
    ]),
    header_name: Type.Optional(
      Type.String({ description: 'StaticHeader and BearerTokenFile (default Authorization)' }),
    ),
    header_value: Type.Optional(Type.String({ description: 'StaticHeader' })),
    token_path: Type.Optional(Type.String({ description: 'BearerTokenFile' })),
    prefix: Type.Optional(Type.String({ description: 'BearerTokenFile (default "Bearer ")' })),
    cert_path: Type.Optional(
      Type.String({
        description: 'ClientCertificate, PEM certificate optionally followed by its chain',
      }),
    ),
    key_path: Type.Optional(Type.String({ description: 'ClientCertificate, PEM private key' })),
    reload_interval_secs: Type.Optional(
      Type.Integer({
        description: 'BearerTokenFile (default 60) and ClientCertificate (default 300)',
      }),
    ),
  },
  { ref: 'HttpStoreAuth' },
)

export type HttpStoreAuth = Static<typeof HttpStoreAuthSchema>

export const HttpStoreSettingsSchema = Type.Object(
  {
    base_url: Type.String({ description: 'Scheme, host and optional path prefix of the store' }),
    read: Type.Object({
      path: Type.String({
        description:
          'Path template appended to base_url. {workspace} and {path} must each appear here or in a query value.',
      }),
      query: Type.Optional(
        Type.Record(Type.String(), Type.String(), {
          description: 'Query parameters; values may use {workspace} and {path}',
        }),
      ),
      value_pointer: Type.Optional(
        Type.String({
          description: 'JSON pointer to the value in the response; empty means the whole body',
        }),
      ),
      value_encoding: Type.Optional(Type.Union([Type.Literal('plain'), Type.Literal('base64')])),
    }),
    path_encoding: Type.Optional(
      Type.Union([Type.Literal('url'), Type.Literal('double_dash'), Type.Literal('raw')], {
        description: 'How a variable path becomes a store key (default url)',
      }),
    ),
    extra_headers: Type.Optional(Type.Record(Type.String(), Type.String())),
    auth: HttpStoreAuthSchema,
    ca_bundle_path: Type.Optional(
      Type.String({
        description: 'PEM bundle of additional CA certificates trusted for the store',
      }),
    ),
    timeout_secs: Type.Optional(Type.Integer()),
    skip_ssl_verify: Type.Optional(Type.Boolean()),
  },
  {
    ref: 'HttpStoreSettings',
    description:
      'Read-only secret backend for any secret store with an HTTP API. A secret variable saved with an empty value references the store key derived from its workspace and path.',
  },
)

export type HttpStoreSettings = Static<typeof HttpStoreSettingsSchema>

export const SecretMigrationFailureSchema = Type.Object(
  {
    workspace_id: Type.String({ description: 'Workspace ID where the secret is located' }),
    path: Type.String({ description: 'Path of the secret that failed to migrate' }),
    error: Type.String({ description: 'Error message' }),
  },
  { ref: 'SecretMigrationFailure' },
)

export type SecretMigrationFailure = Static<typeof SecretMigrationFailureSchema>

export const SecretMigrationReportSchema = Type.Object(
  {
    total_secrets: Type.Integer({ description: 'Total number of secrets found' }),
    migrated_count: Type.Integer({ description: 'Number of secrets successfully migrated' }),
    failed_count: Type.Integer({ description: 'Number of secrets that failed to migrate' }),
    failures: Type.Array(SecretMigrationFailureSchema, {
      description: 'Details of any failures encountered during migration',
    }),
  },
  { ref: 'SecretMigrationReport' },
)

export type SecretMigrationReport = Static<typeof SecretMigrationReportSchema>

export const JwksResponseSchema = Type.Object(
  { keys: Type.Array(Type.Any(), { description: 'Array of JSON Web Keys for JWT verification' }) },
  { ref: 'JwksResponse' },
)

export type JwksResponse = Static<typeof JwksResponseSchema>

export const AgentDraftSchema = Type.Object(
  {
    input_transforms: Type.Optional(
      Type.Any({
        description:
          "The agent's input transforms: provider, system prompt, output type and the rest. The message and attachments come from the case and override anything named here.\n",
      }),
    ),
    tools: Type.Optional(Type.Array(Type.Any())),
  },
  {
    ref: 'AgentDraft',
    description:
      "The brain and tools of an agent, as the flow editor holds them. Carried by the request and present exactly when the subject kind is `agent_draft` — the edits exist only in the editor — where it is the whole definition of what ran: the run goes through the same unlinked branch of the agent executor the editor's own test uses.\n",
  },
)

export type AgentDraft = Static<typeof AgentDraftSchema>

export const EvalSubjectSchema = Type.Object(
  {
    kind: Type.Union(
      [Type.Literal('agent'), Type.Literal('agent_draft'), Type.Literal('agent_version')],
      {
        description:
          "`agent` runs the ai_agent resource as it is deployed when the run opens, `agent_draft` the caller's unsaved edits of it as the editor holds them (carried in `draft`), and `agent_version` one past version named by `version`. The first and last are read server-side; all three are inlined into the run, so every case of a run executes one configuration: a deploy part-way through changes what the next run measures, never this one.\n",
      },
    ),
    path: Type.String({ description: 'Path of the ai_agent resource.' }),
    version: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            "The agent's per-path version number when the run opened: how many times the resource had been saved, not a resource_version row id. For `agent` and `agent_draft` it names the configuration the run read and every case executed. For `agent_version` it is the request's own, says which version to inline, and is required.\n",
        }),
        Type.Null(),
      ]),
    ),
    draft: Type.Optional(AgentDraftSchema),
    draft_hash: Type.Optional(
      Type.String({
        description:
          "Hash of the configuration a draft run executed, stamped server-side. A draft moves without the version moving, so this is what dates a run of one. It is also what recognises a draft run whose configuration was later deployed: when it matches the agent as deployed, the run's kind and version are rewritten to that version, once, and the hash is kept as what the resolution rests on.\n",
      }),
    ),
  },
  { ref: 'EvalSubject', description: 'What an eval run is executed against.' },
)

export type EvalSubject = Static<typeof EvalSubjectSchema>

export const ScorerSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    name: Type.Optional(
      Type.String({ description: 'Column header. Defaults to the last segment of the path.' }),
    ),
    pass_if: Type.Optional(
      Type.Number({
        description:
          'A score at or above this counts as a pass, and the column reports a pass rate beside its mean. Applied when results are read rather than when they are produced, so moving the line re-reads every score already recorded instead of invalidating them.\n',
      }),
    ),
    kind: Type.Union([Type.Literal('script'), Type.Literal('agent')]),
    path: Type.String({ description: 'The script, or the ai_agent resource used as a judge.' }),
  },
  {
    ref: 'Scorer',
    description:
      'A scorer is a column of the results table, and it is always a runnable: an ai_agent resource sent the run to grade, or a script handed the run as an argument. `id` is assigned when the scorer is added to a dataset and never reused: it is what makes a column the same column across experiments when the scorer is renamed, and a delta is only ever computed between two scores carrying the same id. A scorer sent without an id is given one.\n',
  },
)

export type Scorer = Static<typeof ScorerSchema>

export const EvalDatasetSchema = Type.Object(
  {
    path: Type.String({ maxLength: 255 }),
    summary: Type.Optional(Type.String({ maxLength: 1000 })),
    scorers: Type.Optional(
      Type.Array(ScorerSchema, {
        description: 'The columns of the results table, in display order.',
      }),
    ),
    created_at: Type.String({ format: 'date-time' }),
    created_by: Type.String(),
    edited_at: Type.String({ format: 'date-time' }),
    edited_by: Type.String(),
  },
  { ref: 'EvalDataset' },
)

export type EvalDataset = Static<typeof EvalDatasetSchema>

export const EvalCaseInputSchema = Type.Object(
  {
    user_message: Type.Optional(Type.String()),
    user_attachments: Type.Optional(Type.Array(Type.Object({}))),
  },
  { ref: 'EvalCaseInput', description: 'The inputs a standalone run feeds the agent.' },
)

export type EvalCaseInput = Static<typeof EvalCaseInputSchema>

export const NewEvalCaseSchema = Type.Object(
  {
    input: Type.Optional(EvalCaseInputSchema),
    expected: Type.Optional(
      Type.Any({ description: 'Reference output a scorer compares a rerun against.' }),
    ),
  },
  { ref: 'NewEvalCase' },
)

export type NewEvalCase = Static<typeof NewEvalCaseSchema>

export const SaveEvalCaseSchema = Type.Intersect(
  [
    Type.Object({
      id: Type.Optional(
        Type.String({
          format: 'uuid',
          description: 'Absent for a case the dataset does not hold yet.',
        }),
      ),
    }),
    NewEvalCaseSchema,
  ],
  { ref: 'SaveEvalCase' },
)

export type SaveEvalCase = Static<typeof SaveEvalCaseSchema>

export const EvalCaseSchema = Type.Intersect(
  [
    Type.Object({
      id: Type.String({ format: 'uuid' }),
      created_at: Type.String({ format: 'date-time' }),
      created_by: Type.String(),
    }),
    NewEvalCaseSchema,
  ],
  { ref: 'EvalCase' },
)

export type EvalCase = Static<typeof EvalCaseSchema>

export const ExperimentScoreSchema = Type.Object(
  {
    scorer_id: Type.String(),
    name: Type.String({
      description:
        "What the column is called in the dataset that ran it, resolved server-side because a list of runs spanning datasets cannot hold every dataset's scorers to look it up.\n",
    }),
    kind: Type.Union([Type.Literal('agent'), Type.Literal('script')]),
    mean: Type.Optional(Type.Number()),
    pass_rate: Type.Optional(
      Type.Number({
        description:
          "The share of scored cells at or above the column's threshold, for a column that has one. Absent where the column has no threshold and the mean is the whole headline.\n",
      }),
    ),
    scored: Type.Integer(),
    failed: Type.Integer({
      description:
        "How many of the run's cells the column failed on. A column that failed on all of them has no number to report and is still one of the columns that ran.\n",
    }),
  },
  {
    ref: 'ExperimentScore',
    description:
      "One scorer's headline for one run: the two numbers a column reports, over that run's cells.",
  },
)

export type ExperimentScore = Static<typeof ExperimentScoreSchema>

export const EvalExperimentSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid' }),
    dataset: Type.String(),
    subject: EvalSubjectSchema,
    run_number: Type.Integer({
      description:
        "This agent's nth run of this dataset, allocated once and never reused. What a run is called. Numbered per agent rather than per subject kind: runs of what is deployed and runs of its draft are the same agent's history.\n",
    }),
    run_job_id: Type.String({
      format: 'uuid',
      description: 'The flow executing the run: one job holding every case and its scores.\n',
    }),
    case_count: Type.Integer(),
    scores: Type.Optional(
      Type.Array(ExperimentScoreSchema, {
        description:
          'What the run scored, one entry per scorer that produced a number. Carried on the run itself so a list of runs can say what each one scored without reading every cell of every one of them. Empty on a run whose scores have not been read yet.\n',
      }),
    ),
    running: Type.Optional(
      Type.Boolean({
        description:
          'Whether the flow executing this run is still going. What makes a list of runs worth watching rather than worth reloading.\n',
      }),
    ),
    created_at: Type.String({ format: 'date-time' }),
    created_by: Type.String(),
  },
  {
    ref: 'EvalExperiment',
    description:
      'One run of a dataset: written once when the dataset is run, and only ever read afterwards. The case set it executed is returned by the results endpoint, not here: a listing would otherwise send the whole dataset back once per experiment.',
  },
)

export type EvalExperiment = Static<typeof EvalExperimentSchema>

export const CellScoreSchema = Type.Object(
  {
    scorer_id: Type.String(),
    score: Type.Optional(Type.Number()),
    reason: Type.Optional(Type.String()),
    checks: Type.Optional(Type.Any()),
    error: Type.Optional(Type.String()),
    not_applicable: Type.Optional(
      Type.Boolean({
        description:
          "The scorer read this case and had nothing to measure on it. Left out of the column's mean and pass rate rather than counted as a zero.\n",
      }),
    ),
    pending: Type.Boolean({ description: 'A scoring job is still running for this cell.' }),
    passed: Type.Optional(
      Type.Boolean({
        description:
          "Which side of the scorer's `pass_if` threshold the score fell on. Absent when the column has no threshold, or has no score yet.\n",
      }),
    ),
    baseline: Type.Optional(
      Type.Number({ description: "The same scorer's number on the baseline experiment." }),
    ),
    definition_changed: Type.Boolean({
      description:
        "The baseline's score came from a different definition of this scorer, so the delta is a change of scorer as much as a change of agent.\n",
    }),
  },
  {
    ref: 'CellScore',
    description: "One scorer's verdict on one run, and how it compares with the baseline.",
  },
)

export type CellScore = Static<typeof CellScoreSchema>

export const ExperimentRowSchema = Type.Object(
  {
    case_id: Type.String({ format: 'uuid' }),
    input: EvalCaseInputSchema,
    expected: Type.Optional(Type.Any()),
    job_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'The iteration that ran this case. Absent between a run being recorded and its flow reaching this case, which reads as a case still to run.\n',
      }),
    ),
    status: Type.Union(
      [
        Type.Literal('running'),
        Type.Literal('success'),
        Type.Literal('failure'),
        Type.Literal('canceled'),
        Type.Literal('skipped'),
        Type.Literal('unavailable'),
      ],
      {
        description:
          "The case's status; `running` until its iteration completes, and `unavailable` for a case whose job was retained away before anything read what it produced.\n",
      },
    ),
    output: Type.Optional(
      Type.String({
        description: "The agent's answer. The full trajectory stays reachable through job_id.",
      }),
    ),
    subject_version: Type.Optional(
      Type.Integer({
        description:
          'The agent version this cell ran against. Cells of one experiment can differ, which the table says rather than averaging two versions silently.\n',
      }),
    ),
    subject_draft_hash: Type.Optional(
      Type.String({
        description:
          'For a run of unsaved edits, the hash of the configuration this cell ran. Edits move without a version changing, so this is what identifies what ran, and what recognises a run whose edits were later saved as a run of that version.\n',
      }),
    ),
    scores: Type.Array(CellScoreSchema, {
      description: 'One entry per scorer of the dataset, in column order.',
    }),
  },
  { ref: 'ExperimentRow' },
)

export type ExperimentRow = Static<typeof ExperimentRowSchema>

export const ScorerMeanSchema = Type.Object(
  {
    scorer_id: Type.String(),
    mean: Type.Optional(Type.Number()),
    baseline_mean: Type.Optional(Type.Number()),
    pass_rate: Type.Optional(
      Type.Number({
        description:
          "The share of scored cells that passed, for a column with a threshold. Reported beside the mean rather than instead of it: a pass rate says how many cases are good enough, a mean says by how much, and neither answers the other's question.\n",
      }),
    ),
    baseline_pass_rate: Type.Optional(Type.Number()),
    scored: Type.Integer(),
    missing_in_baseline: Type.Integer({
      description:
        'Cells the baseline has no score for, so a column the baseline never ran shows as unscored rather than as a spurious difference.',
    }),
    definition_changed: Type.Boolean(),
  },
  {
    ref: 'ScorerMean',
    description:
      "A column's summary. There is no single number for a dataset: averaging a judge with an exact match would invent one.\n",
  },
)

export type ScorerMean = Static<typeof ScorerMeanSchema>

export const SlackAgentChannelSchema = Type.Object(
  {
    channel_id: Type.String(),
    channel_name: Type.String(),
    agent_path: Type.String(),
    is_default: Type.Boolean({
      description: 'whether the agent answers bot mentions in the channel that name no agent',
    }),
  },
  { ref: 'SlackAgentChannel' },
)

export type SlackAgentChannel = Static<typeof SlackAgentChannelSchema>

export const FlowConversationSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid', description: 'Unique identifier for the conversation' }),
    workspace_id: Type.String({ description: 'The workspace ID where the conversation belongs' }),
    flow_path: Type.String({ description: 'Path of the flow this conversation is for' }),
    title: Type.Optional(
      Type.Union([
        Type.String({ description: 'Optional title for the conversation' }),
        Type.Null(),
      ]),
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'When the conversation was created',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'When the conversation was last updated',
    }),
    created_by: Type.String({ description: 'Username who created the conversation' }),
    is_test: Type.Boolean({
      description: "Started from the flow editor's test panel rather than a deployed run",
    }),
    running_turn: Type.Optional(
      Type.Union([
        Type.Object(
          {
            job_id: Type.String({ format: 'uuid', description: 'The flow run of the turn' }),
            user_seq: Type.Integer({
              description: 'created_seq of the user message that started the turn',
            }),
          },
          {
            description:
              'The turn the conversation is still answering, set by the list endpoint: its newest user message, while the flow run it started is queued or running. A run into this conversation is refused with 409 until the turn ends.',
          },
        ),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'FlowConversation' },
)

export type FlowConversation = Static<typeof FlowConversationSchema>

export const FlowConversationMessageSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid', description: 'Unique identifier for the message' }),
    conversation_id: Type.String({
      format: 'uuid',
      description: 'The conversation this message belongs to',
    }),
    message_type: Type.Union(
      [
        Type.Literal('user'),
        Type.Literal('assistant'),
        Type.Literal('system'),
        Type.Literal('tool'),
      ],
      { description: 'Type of the message' },
    ),
    content: Type.String({ description: 'The message content' }),
    job_id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Associated job ID if this message came from a flow run',
        }),
        Type.Null(),
      ]),
    ),
    created_at: Type.String({ format: 'date-time', description: 'When the message was created' }),
    created_seq: Type.Integer({
      description: 'Monotonic cursor assigned when the message is inserted',
    }),
    step_name: Type.Optional(
      Type.String({ description: 'The step name that produced that message' }),
    ),
    success: Type.Optional(Type.Boolean({ description: 'Whether the message is a success' })),
    tool_arguments: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "On a tool row, the arguments the model wrote for the call. For a script, flow or AI agent tool these exclude the inputs its step wires in, which only the tool's job holds. Null for a provider-native web search, whose query the provider does not return.",
        }),
        Type.Null(),
      ]),
    ),
    tool_result: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "On a tool row, the text the model got back from the call, or what the call failed with — the row's own text names the tool rather than the reason. For a provider-native web search, its citations.",
        }),
        Type.Null(),
      ]),
    ),
    reasoning: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "On an answer, the thinking that produced it; on a tool row, the thinking that led to the call. Each round's thinking is on one row. The agent job's result keeps the turn's thinking as a single string.",
        }),
        Type.Null(),
      ]),
    ),
    attachments: Type.Optional(
      Type.Union([
        Type.Array(
          Type.Object({
            input: Type.String({ description: 'The flow input that held the file' }),
            s3: Type.String({ description: "The file's key in object storage" }),
            storage: Type.Optional(
              Type.String({
                description: 'The secondary storage holding the file, absent for the primary one',
              }),
            ),
            filename: Type.Optional(Type.String()),
          }),
          {
            description:
              'The files a user message carried, as object-storage references: every flow input other than user_message that held one or a list of them, at most 20. Never file bytes or a presigned URL.',
          },
        ),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'FlowConversationMessage' },
)

export type FlowConversationMessage = Static<typeof FlowConversationMessageSchema>

export const EndpointToolSchema = Type.Object(
  {
    name: Type.String({ description: 'The tool name/operation ID' }),
    description: Type.String({ description: 'Short description of the tool' }),
    instructions: Type.String({ description: 'Detailed instructions for using the tool' }),
    path: Type.String({ description: 'API endpoint path' }),
    method: Type.String({ description: 'HTTP method (GET, POST, etc.)' }),
    path_params_schema: Type.Optional(
      Type.Union([
        Type.Object({}, { description: 'JSON schema for path parameters' }),
        Type.Null(),
      ]),
    ),
    query_params_schema: Type.Optional(
      Type.Union([
        Type.Object({}, { description: 'JSON schema for query parameters' }),
        Type.Null(),
      ]),
    ),
    body_schema: Type.Optional(
      Type.Union([Type.Object({}, { description: 'JSON schema for request body' }), Type.Null()]),
    ),
  },
  { ref: 'EndpointTool' },
)

export type EndpointTool = Static<typeof EndpointToolSchema>

export const AIProviderSchema = Type.Union(
  [
    Type.Literal('openai'),
    Type.Literal('azure_openai'),
    Type.Literal('azure_foundry'),
    Type.Literal('anthropic'),
    Type.Literal('mistral'),
    Type.Literal('deepseek'),
    Type.Literal('googleai'),
    Type.Literal('groq'),
    Type.Literal('openrouter'),
    Type.Literal('togetherai'),
    Type.Literal('aws_bedrock'),
    Type.Literal('customai'),
    Type.Literal('typesafe'),
    Type.Literal('cloudflare'),
  ],
  { ref: 'AIProvider' },
)

export type AIProvider = Static<typeof AIProviderSchema>

export const GitSyncObjectTypeSchema = Type.Union(
  [
    Type.Literal('script'),
    Type.Literal('flow'),
    Type.Literal('app'),
    Type.Literal('folder'),
    Type.Literal('resource'),
    Type.Literal('variable'),
    Type.Literal('secret'),
    Type.Literal('resourcetype'),
    Type.Literal('schedule'),
    Type.Literal('user'),
    Type.Literal('group'),
    Type.Literal('trigger'),
    Type.Literal('settings'),
    Type.Literal('key'),
    Type.Literal('workspacedependencies'),
    Type.Literal('datatablemigration'),
  ],
  { ref: 'GitSyncObjectType' },
)

export type GitSyncObjectType = Static<typeof GitSyncObjectTypeSchema>

export const AIProviderModelSchema = Type.Object(
  { model: Type.String(), provider: AIProviderSchema },
  { ref: 'AIProviderModel' },
)

export type AIProviderModel = Static<typeof AIProviderModelSchema>

export const AIProviderConfigSchema = Type.Object(
  {
    resource_path: Type.String(),
    models: Type.Array(Type.String()),
    web_search_enabled: Type.Optional(Type.Boolean()),
  },
  { ref: 'AIProviderConfig' },
)

export type AIProviderConfig = Static<typeof AIProviderConfigSchema>

export const FreeTierInfoSchema = Type.Object(
  {
    exhausted: Type.Boolean({
      description:
        'The one-time grant is spent; no provider is served and the user must add their own API key.',
    }),
    used_ratio: Type.Number({ description: 'Fraction of the grant consumed, 0 to 1.' }),
  },
  {
    ref: 'FreeTierInfo',
    description:
      "Read-only. Present when the workspace has no AI provider of its own and is running on Windmill's free tier. Ignored on write.",
  },
)

export type FreeTierInfo = Static<typeof FreeTierInfoSchema>

export const ModelPriceOverrideSchema = Type.Object(
  {
    input: Type.Number({ minimum: 0, maximum: 1000 }),
    output: Type.Number({ minimum: 0, maximum: 1000 }),
    cache_read: Type.Optional(Type.Number({ minimum: 0, maximum: 1000 })),
    cache_write: Type.Optional(Type.Number({ minimum: 0, maximum: 1000 })),
  },
  {
    ref: 'ModelPriceOverride',
    description: 'negotiated rates in USD per million tokens, keyed `provider:model`',
  },
)

export type ModelPriceOverride = Static<typeof ModelPriceOverrideSchema>

export const AIWebSearchConfigSchema = Type.Object(
  {
    provider: Type.Union([
      Type.Literal('exa'),
      Type.Literal('tavily'),
      Type.Literal('linkup'),
      Type.Literal('deepseek'),
    ]),
    resource_path: Type.String(),
  },
  {
    ref: 'AIWebSearchConfig',
    description:
      "The search API the AI chat searches the web and reads pages through when the model's provider has no built-in web search. Read from the workspace's own settings like `copilot_disabled`.",
  },
)

export type AIWebSearchConfig = Static<typeof AIWebSearchConfigSchema>

export const AIConfigSchema = Type.Object(
  {
    providers: Type.Optional(Type.Record(Type.String(), AIProviderConfigSchema)),
    default_model: Type.Optional(AIProviderModelSchema),
    metadata_model: Type.Optional(AIProviderModelSchema),
    code_completion_model: Type.Optional(AIProviderModelSchema),
    custom_prompts: Type.Optional(Type.Record(Type.String(), Type.String())),
    max_tokens_per_model: Type.Optional(
      Type.Record(Type.String(), Type.Integer({ minimum: 1, maximum: 2000000 })),
    ),
    free_tier: Type.Optional(FreeTierInfoSchema),
    model_pricing: Type.Optional(Type.Record(Type.String(), ModelPriceOverrideSchema)),
    context_window_per_model: Type.Optional(
      Type.Record(Type.String(), Type.Integer({ minimum: 1024, maximum: 10000000 }), {
        description:
          'Context window in tokens per `provider:model`, overriding the built-in table the AI chat uses to decide when to compact its history.',
      }),
    ),
    copilot_disabled: Type.Optional(
      Type.Boolean({
        description:
          "Hides the Windmill AI assistant (chat, sessions, code generation, completion, fixes) from the workspace UI. Read from the workspace's own settings even when the providers served fall back to the instance config. AI agent steps and the AI sandbox in flows are unaffected.",
      }),
    ),
    sessions_storage_disabled: Type.Optional(
      Type.Boolean({
        description:
          "Stops browsers from backing their AI sessions up to the workspace's object storage. Read from the workspace's own settings like `copilot_disabled`.",
      }),
    ),
    sessions_retention_days: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 3650,
        description:
          "The server deletes the backup of a session no push has reached for this many days. Unset keeps backups until the user deletes the session. Read from the workspace's own settings like `copilot_disabled`.",
      }),
    ),
    web_search: Type.Optional(AIWebSearchConfigSchema),
  },
  { ref: 'AIConfig' },
)

export type AIConfig = Static<typeof AIConfigSchema>

export const AISessionBackupListingSchema = Type.Object(
  {
    id: Type.String(),
    updated_at: Type.String({ format: 'date-time' }),
    epoch: Type.Integer({
      description:
        "the session's move count when this copy was pushed; of a session two workspaces list, the copy with the higher one is the later",
    }),
  },
  { ref: 'AISessionBackupListing' },
)

export type AISessionBackupListing = Static<typeof AISessionBackupListingSchema>

export const AISessionBackupImageSchema = Type.Object(
  { chat_id: Type.String(), id: Type.String(), data_url: Type.String() },
  { ref: 'AISessionBackupImage' },
)

export type AISessionBackupImage = Static<typeof AISessionBackupImageSchema>

export const AISessionBackupChatSchema = Type.Object(
  { id: Type.String(), record: Type.Any() },
  { ref: 'AISessionBackupChat' },
)

export type AISessionBackupChat = Static<typeof AISessionBackupChatSchema>

export const AISessionBackupCursorSchema = Type.Object(
  { id: Type.String(), images: Type.Boolean(), after: Type.String() },
  {
    ref: 'AISessionBackupCursor',
    description:
      'where a pull of a session that did not fit one answer whole picks up; the rest of the session follows a pull naming that session alone with this as `resume`',
  },
)

export type AISessionBackupCursor = Static<typeof AISessionBackupCursorSchema>

export const AISessionBackupSchema = Type.Object(
  {
    id: Type.String(),
    head: Type.Any(),
    chats: Type.Array(AISessionBackupChatSchema),
    images: Type.Array(AISessionBackupImageSchema),
    artifacts: Type.Optional(Type.Any()),
    next: Type.Optional(AISessionBackupCursorSchema),
    listing: Type.String({
      description:
        "a fingerprint of the session's listing; pages of one session whose fingerprints differ do not belong together",
    }),
    moved: Type.Optional(
      Type.Boolean({
        description:
          'the backup kept changing while this page was read, so it may mix two versions; the browser starts the session over',
      }),
    ),
  },
  { ref: 'AISessionBackup' },
)

export type AISessionBackup = Static<typeof AISessionBackupSchema>

export const AISessionBackupPushSchema = Type.Object(
  {
    id: Type.String(),
    head: Type.Optional(Type.Any()),
    chats: Type.Optional(Type.Array(AISessionBackupChatSchema)),
    images: Type.Optional(Type.Array(AISessionBackupImageSchema)),
    artifacts: Type.Optional(Type.Any()),
    delete_chats: Type.Optional(Type.Array(Type.String())),
    delete_images: Type.Optional(
      Type.Array(Type.Object({ chat_id: Type.String(), id: Type.String() })),
    ),
    partial: Type.Optional(
      Type.Boolean({
        description:
          'more parts of this session follow, in this push or a later one; the session is not listed on this one. Such a part names its push (`push`), or it is refused',
      }),
    ),
    whole: Type.Optional(
      Type.Boolean({
        description:
          'a part of a push of the session whole; the head is on the part that opens it, which replaces whatever the storage holds of the session, and every piece the browser has is on one of them. An incremental part instead rides on a session the storage lists and is refused with needs_whole when it lists none',
      }),
    ),
    push: Type.Optional(
      Type.String({
        description:
          'a push split over several parts names itself on each with a token the browser draws; the part that opens it unlists the session and the last part lists it again, and a later part is written only while that token is the one there (refused with needs_whole otherwise)',
      }),
    ),
    opens: Type.Optional(Type.Boolean({ description: 'this part opens the push named by `push`' })),
    epoch: Type.Optional(
      Type.Integer({
        description:
          "the session's move count (its record's `moves`), kept with the marker that lists the session; an incremental part rides on the marker of the same count",
      }),
    ),
  },
  { ref: 'AISessionBackupPush' },
)

export type AISessionBackupPush = Static<typeof AISessionBackupPushSchema>

export const AITokenUsageEventSchema = Type.Object(
  {
    provider: AIProviderSchema,
    model: Type.String(),
    session_id: Type.Optional(Type.String()),
    input_tokens: Type.Optional(Type.Integer()),
    cache_read_tokens: Type.Optional(Type.Integer()),
    cache_write_tokens: Type.Optional(Type.Integer()),
    output_tokens: Type.Optional(Type.Integer()),
    reported_cost_nano_usd: Type.Optional(
      Type.Integer({ description: 'only set by providers that bill back an exact figure' }),
    ),
    requests: Type.Optional(Type.Integer()),
  },
  { ref: 'AITokenUsageEvent' },
)

export type AITokenUsageEvent = Static<typeof AITokenUsageEventSchema>

export const AITokenUsageBucketSchema = Type.Object(
  {
    key: Type.String({
      description: "the grouped dimension's value; empty when grouping by model",
    }),
    provider: Type.String(),
    model: Type.String(),
    input_tokens: Type.Integer(),
    cache_read_tokens: Type.Integer(),
    cache_write_tokens: Type.Integer(),
    output_tokens: Type.Integer(),
    reported_cost_nano_usd: Type.Optional(Type.Integer()),
    requests: Type.Integer(),
  },
  { ref: 'AITokenUsageBucket' },
)

export type AITokenUsageBucket = Static<typeof AITokenUsageBucketSchema>

export const SharedAiArtifactInfoSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid' }),
    name: Type.String(),
    kind: Type.Union([Type.Literal('md'), Type.Literal('html')]),
    version: Type.Integer(),
    created_by: Type.String(),
    shared_at: Type.String({ format: 'date-time' }),
    expires_at: Type.String({ format: 'date-time' }),
  },
  { ref: 'SharedAiArtifactInfo' },
)

export type SharedAiArtifactInfo = Static<typeof SharedAiArtifactInfoSchema>

export const SharedAiSessionInfoSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid' }),
    name: Type.String(),
    is_public: Type.Boolean(),
    message_count: Type.Integer(),
    created_by: Type.String(),
    shared_at: Type.String({ format: 'date-time' }),
  },
  { ref: 'SharedAiSessionInfo' },
)

export type SharedAiSessionInfo = Static<typeof SharedAiSessionInfoSchema>

export const InstanceAIProviderSummarySchema = Type.Object(
  { provider: AIProviderSchema, models: Type.Array(Type.String()) },
  { ref: 'InstanceAIProviderSummary' },
)

export type InstanceAIProviderSummary = Static<typeof InstanceAIProviderSummarySchema>

export const InstanceAISummarySchema = Type.Object(
  {
    providers: Type.Array(InstanceAIProviderSummarySchema),
    default_model: Type.Optional(AIProviderModelSchema),
    metadata_model: Type.Optional(AIProviderModelSchema),
    code_completion_model: Type.Optional(AIProviderModelSchema),
  },
  { ref: 'InstanceAISummary' },
)

export type InstanceAISummary = Static<typeof InstanceAISummarySchema>

export const AlertSchema = Type.Object(
  {
    name: Type.String(),
    tags_to_monitor: Type.Array(Type.String()),
    jobs_num_threshold: Type.Integer(),
    alert_cooldown_seconds: Type.Integer(),
    alert_time_threshold_seconds: Type.Integer(),
  },
  { ref: 'Alert' },
)

export type Alert = Static<typeof AlertSchema>

export const ConfigsSchema = Type.Union([
  Type.Object({ alerts: Type.Optional(Type.Array(AlertSchema)) }, { ref: 'Configs' }),
  Type.Null(),
])

export type Configs = Static<typeof ConfigsSchema>

export const ScriptLangSchema = Type.Union(
  [
    Type.Literal('python3'),
    Type.Literal('deno'),
    Type.Literal('go'),
    Type.Literal('bash'),
    Type.Literal('powershell'),
    Type.Literal('postgresql'),
    Type.Literal('mysql'),
    Type.Literal('bigquery'),
    Type.Literal('snowflake'),
    Type.Literal('mssql'),
    Type.Literal('oracledb'),
    Type.Literal('graphql'),
    Type.Literal('nativets'),
    Type.Literal('bun'),
    Type.Literal('php'),
    Type.Literal('rust'),
    Type.Literal('ansible'),
    Type.Literal('csharp'),
    Type.Literal('nu'),
    Type.Literal('java'),
    Type.Literal('ruby'),
    Type.Literal('rlang'),
    Type.Literal('duckdb'),
    Type.Literal('bunnative'),
    Type.Literal('dbt'),
  ],
  { ref: 'ScriptLang' },
)

export type ScriptLang = Static<typeof ScriptLangSchema>

export const WorkspaceDependenciesSchema = Type.Object(
  {
    id: Type.Integer(),
    archived: Type.Boolean(),
    name: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    content: Type.String(),
    language: ScriptLangSchema,
    workspace_id: Type.String(),
    created_at: Type.String({ format: 'date-time' }),
  },
  { ref: 'WorkspaceDependencies' },
)

export type WorkspaceDependencies = Static<typeof WorkspaceDependenciesSchema>

export const NewWorkspaceDependenciesSchema = Type.Object(
  {
    workspace_id: Type.String({ description: 'must equal the workspace in the request path' }),
    language: ScriptLangSchema,
    name: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    content: Type.String(),
  },
  { ref: 'NewWorkspaceDependencies' },
)

export type NewWorkspaceDependencies = Static<typeof NewWorkspaceDependenciesSchema>

export const RunnableItemSchema = Type.Object(
  {
    type: Type.Union([
      Type.Literal('script'),
      Type.Literal('flow'),
      Type.Literal('app'),
      Type.Literal('agent'),
    ]),
    path: Type.String(),
    summary: Type.Optional(Type.String()),
    workspace_id: Type.Optional(Type.String()),
    extra_perms: Type.Optional(Type.Record(Type.String(), Type.Boolean())),
    starred: Type.Optional(Type.Boolean()),
    archived: Type.Optional(Type.Boolean()),
    is_draft: Type.Optional(Type.Boolean()),
    draft_only: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    draft_path: Type.Optional(Type.String()),
    draft_users: Type.Optional(Type.Array(Type.Object({}))),
    labels: Type.Optional(Type.Array(Type.String())),
    inherited_labels: Type.Optional(Type.Array(Type.String())),
    ws_error_handler_muted: Type.Optional(Type.Boolean()),
    edited_at: Type.Optional(Type.String({ format: 'date-time' })),
    hash: Type.Optional(
      Type.String({ description: 'script version hash as a 16-char hex string' }),
    ),
    language: Type.Optional(Type.String()),
    kind: Type.Optional(Type.String()),
    auto_kind: Type.Optional(Type.String()),
    use_codebase: Type.Optional(Type.Boolean()),
    has_deploy_errors: Type.Optional(Type.Boolean()),
    chat_input_enabled: Type.Optional(
      Type.Boolean({
        description:
          "flow-only. `chat_input_enabled` of the flow's value, projected so the list can mark flows that open as a chat. Omitted when the value has no such field.",
      }),
    ),
    raw_app: Type.Optional(Type.Boolean()),
    execution_mode: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    version: Type.Optional(Type.Integer()),
    agent_memory: Type.Optional(
      Type.Any({ description: "agent-only. The agent's `memory` setting." }),
    ),
    ws_specific: Type.Optional(
      Type.Boolean({
        description:
          'agent-only. Whether the agent is workspace-specific, which keeps it out of deploys to other workspaces.',
      }),
    ),
  },
  {
    ref: 'RunnableItem',
    description:
      "A row in the merged runnables listing. `type` is the discriminator;\nkind-specific fields (hash/language/kind for scripts, execution_mode/\nversion for apps, agent_memory/ws_specific for agents) are present only\nfor that kind. An agent is an `ai_agent` resource whose description is\nreported as `summary`. `edited_at` is the unified last-updated time (a\nscript's created_at, a flow/app/agent's edit time).\n",
  },
)

export type RunnableItem = Static<typeof RunnableItemSchema>

export const ListableScriptSchema = Type.Object(
  {
    hash: Type.String(),
    path: Type.String(),
    summary: Type.String(),
    description: Type.Optional(Type.String()),
    created_at: Type.String({ format: 'date-time' }),
    archived: Type.Boolean(),
    extra_perms: Type.Record(Type.String(), Type.Boolean()),
    language: ScriptLangSchema,
    kind: Type.Union([
      Type.Literal('script'),
      Type.Literal('failure'),
      Type.Literal('trigger'),
      Type.Literal('approval'),
      Type.Literal('preprocessor'),
    ]),
    starred: Type.Boolean(),
    tag: Type.Union([Type.String(), Type.Null()]),
    draft_only: Type.Optional(
      Type.Boolean({
        description:
          'True on rows built from a draft that was never deployed. Omitted\non deployed rows.\n',
      }),
    ),
    has_deploy_errors: Type.Boolean(),
    ws_error_handler_muted: Type.Union([Type.Boolean(), Type.Null()]),
    auto_kind: Type.Optional(Type.String()),
    use_codebase: Type.Optional(Type.Boolean({ description: 'Omitted when false.' })),
    deployment_msg: Type.Optional(
      Type.String({ description: 'Only returned with `with_deployment_msg=true`.' }),
    ),
    labels: Type.Optional(Type.Array(Type.String())),
    inherited_labels: Type.Optional(Type.Array(Type.String())),
    is_draft: Type.Optional(
      Type.Boolean({
        description:
          'True when the authed user has a draft for this\nscript — either no deployed row exists at this\npath (draft-only) or the user saved a per-user\ndraft on top of the deployed row. Omitted when false.\n',
      }),
    ),
    draft_path: Type.Optional(
      Type.String({
        description:
          'User-typed path the editor has staged but not\nyet deployed. Surfaced for draft-only rows so\nthe home list can render the meaningful name\ninstead of the autogenerated\n`u/{user}/draft_{uuid}` URL path. Omitted\nwhen unchanged.\n',
      }),
    ),
    draft_users: Type.Optional(
      Type.Array(
        Type.Object({ username: Type.Optional(Type.Union([Type.String(), Type.Null()])) }),
        {
          description:
            "Workspace users (including the authed user, and\nthe legacy NULL-email row if any) who have a\nper-user draft at this path. Drives the home\npage's user-avatar circles inside the Draft\nbadge. Omitted when no drafts exist.\n",
        },
      ),
    ),
  },
  {
    ref: 'ListableScript',
    description:
      "A script as returned by the list endpoint: the deployed row's summary\nfields, without its content, lock or schema.\n",
  },
)

export type ListableScript = Static<typeof ListableScriptSchema>

export const ScriptModuleSchema = Type.Object(
  {
    content: Type.String({ description: 'The source code content of this module' }),
    language: ScriptLangSchema,
    lock: Type.Optional(
      Type.Union([
        Type.String({ description: "Lock file content for this module's dependencies" }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ScriptModule', description: 'An additional module file associated with a script' },
)

export type ScriptModule = Static<typeof ScriptModuleSchema>

export const ScriptSchema = Type.Object(
  {
    workspace_id: Type.Optional(Type.String()),
    hash: Type.String(),
    path: Type.String(),
    parent_hashes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The first element is the direct parent of the script, the second is the parent of the first, etc\n',
      }),
    ),
    summary: Type.String(),
    description: Type.String(),
    content: Type.String(),
    created_by: Type.String(),
    created_at: Type.String({ format: 'date-time' }),
    archived: Type.Boolean(),
    schema: Type.Optional(Type.Object({})),
    deleted: Type.Boolean(),
    is_template: Type.Boolean(),
    extra_perms: Type.Record(Type.String(), Type.Boolean()),
    lock: Type.Optional(Type.String()),
    lock_error_logs: Type.Optional(Type.String()),
    language: ScriptLangSchema,
    kind: Type.Union([
      Type.Literal('script'),
      Type.Literal('failure'),
      Type.Literal('trigger'),
      Type.Literal('command'),
      Type.Literal('approval'),
      Type.Literal('preprocessor'),
    ]),
    starred: Type.Boolean(),
    tag: Type.Optional(Type.String()),
    draft_only: Type.Optional(Type.Boolean()),
    envs: Type.Optional(Type.Array(Type.String())),
    concurrent_limit: Type.Optional(Type.Integer()),
    concurrency_time_window_s: Type.Optional(Type.Integer()),
    on_concurrency_limit: Type.Optional(
      Type.Union([Type.Literal('queue'), Type.Literal('fail')], {
        description:
          'What a run does when its concurrency limit is reached when a worker picks it up. `queue` (default) re-queues it to a later slot, `fail` ends it immediately as failed.',
      }),
    ),
    concurrency_key: Type.Optional(Type.String()),
    debounce_key: Type.Optional(Type.String()),
    debounce_delay_s: Type.Optional(Type.Integer()),
    debounce_args_to_accumulate: Type.Optional(Type.Array(Type.String())),
    max_total_debouncing_time: Type.Optional(Type.Integer()),
    max_total_debounces_amount: Type.Optional(Type.Integer()),
    cache_ttl: Type.Optional(Type.Number()),
    cache_ignore_s3_path: Type.Optional(Type.Boolean()),
    dedicated_worker: Type.Optional(Type.Boolean()),
    ws_error_handler_muted: Type.Optional(Type.Boolean()),
    priority: Type.Optional(Type.Integer()),
    restart_unless_cancelled: Type.Optional(Type.Boolean()),
    timeout: Type.Optional(Type.Integer()),
    delete_after_secs: Type.Optional(
      Type.Integer({
        description:
          "If set, delete the job's args, result and logs after this many seconds following job completion",
      }),
    ),
    visible_to_runner_only: Type.Optional(Type.Boolean()),
    auto_kind: Type.Optional(Type.String()),
    codebase: Type.Optional(Type.String()),
    has_preprocessor: Type.Boolean(),
    on_behalf_of_email: Type.Optional(Type.String()),
    on_behalf_of: Type.Optional(
      Type.String({
        description:
          'Authorization identity the runnable runs as: u/{username}, g/{group}, or a bare email when the username is itself email-shaped. The only stored half of the identity; on_behalf_of_email is derived from it.',
      }),
    ),
    modules: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), ScriptModuleSchema, {
          description: 'Additional script modules keyed by relative file path',
        }),
        Type.Null(),
      ]),
    ),
    labels: Type.Optional(Type.Array(Type.String(), { default: [] })),
    job_token_scopes: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description:
            'Scopes the token of every job of this runnable is restricted to (domain:action[:resource], e.g. oidc:write). Jobs it starts, flow steps and AI agent tools inherit the restriction. Unset, the job token carries the full permissions of the identity the job runs as; an empty list leaves it no API access beyond its own job.',
        }),
        Type.Null(),
      ]),
    ),
    inherited_labels: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Labels inherited from the parent folder, computed at read time. Read-only — edit them on the folder.\n',
      }),
    ),
  },
  { ref: 'Script' },
)

export type Script = Static<typeof ScriptSchema>

export const NewScriptSchema = Type.Object(
  {
    path: Type.String(),
    parent_hash: Type.Optional(
      Type.String({
        description:
          "The hash of the version this one supersedes: deploying with it archives that version and chains the new one onto its history, and a `path` differing from the superseded version's moves the script there.",
      }),
    ),
    auto_parent: Type.Optional(
      Type.Boolean({
        description:
          'When true, the backend resolves the parent to the current deployed head for this path within the transaction (ignoring parent_hash), instead of failing with a "lineage must be linear" error when the supplied parent_hash is stale.',
      }),
    ),
    summary: Type.String(),
    description: Type.Optional(Type.String()),
    content: Type.String(),
    schema: Type.Optional(
      Type.Object(
        {},
        {
          description:
            "JSON Schema of the arguments of `main`, which is what a run form and an MCP tool offer. Omitted (or `{}`), it is inferred from `content` for TypeScript, Python, Go, Bash, PowerShell, SQL, GraphQL and Ansible scripts. For other languages, or code that does not parse, a new script gets none. A new version of an existing script also keeps what the previous version's schema says about each argument, or that whole schema when nothing can be inferred. A dbt script always takes its schema from its descriptor, whatever is sent.",
        },
      ),
    ),
    is_template: Type.Optional(Type.Boolean()),
    lock: Type.Optional(Type.String()),
    language: ScriptLangSchema,
    kind: Type.Optional(
      Type.Union([
        Type.Literal('script'),
        Type.Literal('failure'),
        Type.Literal('trigger'),
        Type.Literal('command'),
        Type.Literal('approval'),
        Type.Literal('preprocessor'),
      ]),
    ),
    tag: Type.Optional(Type.String()),
    envs: Type.Optional(Type.Array(Type.String())),
    concurrent_limit: Type.Optional(Type.Integer()),
    concurrency_time_window_s: Type.Optional(Type.Integer()),
    on_concurrency_limit: Type.Optional(
      Type.Union([Type.Literal('queue'), Type.Literal('fail')], {
        description:
          'What a run does when its concurrency limit is reached when a worker picks it up. `queue` (default) re-queues it to a later slot, `fail` ends it immediately as failed.',
      }),
    ),
    cache_ttl: Type.Optional(Type.Number()),
    cache_ignore_s3_path: Type.Optional(Type.Boolean()),
    dedicated_worker: Type.Optional(Type.Boolean()),
    ws_error_handler_muted: Type.Optional(Type.Boolean()),
    priority: Type.Optional(Type.Integer()),
    restart_unless_cancelled: Type.Optional(Type.Boolean()),
    timeout: Type.Optional(Type.Integer()),
    delete_after_secs: Type.Optional(
      Type.Integer({
        description:
          "If set, delete the job's args, result and logs after this many seconds following job completion",
      }),
    ),
    deployment_message: Type.Optional(Type.String()),
    concurrency_key: Type.Optional(Type.String()),
    debounce_key: Type.Optional(Type.String()),
    debounce_delay_s: Type.Optional(Type.Integer()),
    debounce_args_to_accumulate: Type.Optional(Type.Array(Type.String())),
    max_total_debouncing_time: Type.Optional(Type.Integer()),
    max_total_debounces_amount: Type.Optional(Type.Integer()),
    visible_to_runner_only: Type.Optional(Type.Boolean()),
    auto_kind: Type.Optional(Type.String()),
    codebase: Type.Optional(Type.String()),
    has_preprocessor: Type.Optional(Type.Boolean()),
    on_behalf_of_email: Type.Optional(Type.String()),
    on_behalf_of: Type.Optional(
      Type.String({
        description:
          'Authorization identity to run as: u/{username}, g/{group}, or a bare email when the username is itself email-shaped. Supply this or on_behalf_of_email; when only the address is given it is resolved to the account it names, and an address naming nobody is rejected. A pair that disagrees is rejected.',
      }),
    ),
    preserve_on_behalf_of: Type.Optional(
      Type.Boolean({
        description:
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original on_behalf_of_email / on_behalf_of pair instead of overwriting it with the caller's own identity.",
      }),
    ),
    assets: Type.Optional(
      Type.Array(
        Type.Object({
          path: Type.String(),
          kind: AssetKindSchema,
          access_type: Type.Optional(
            Type.Union([Type.Literal('r'), Type.Literal('w'), Type.Literal('rw')]),
          ),
          alt_access_type: Type.Optional(
            Type.Union([Type.Literal('r'), Type.Literal('w'), Type.Literal('rw')]),
          ),
        }),
      ),
    ),
    modules: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), ScriptModuleSchema, {
          description: 'Additional script modules keyed by relative file path',
        }),
        Type.Null(),
      ]),
    ),
    labels: Type.Optional(Type.Array(Type.String())),
    job_token_scopes: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description:
            'Scopes the token of every job of this runnable is restricted to (domain:action[:resource], e.g. oidc:write). Jobs it starts, flow steps and AI agent tools inherit the restriction. Unset, the job token carries the full permissions of the identity the job runs as; an empty list leaves it no API access beyond its own job. Omitting the field keeps the deployed value; null clears it.',
        }),
        Type.Null(),
      ]),
    ),
    skip_draft_deletion: Type.Optional(
      Type.Boolean({
        description:
          'When true (set by the CLI / git sync), deploying this script does not delete an existing user draft at the same path.',
      }),
    ),
  },
  { ref: 'NewScript' },
)

export type NewScript = Static<typeof NewScriptSchema>

export const ScriptHistorySchema = Type.Object(
  {
    script_hash: Type.String(),
    deployment_msg: Type.Optional(Type.String()),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    created_by: Type.Optional(Type.String()),
  },
  { ref: 'ScriptHistory' },
)

export type ScriptHistory = Static<typeof ScriptHistorySchema>

export const InputSchema = Type.Object(
  {
    id: Type.String(),
    name: Type.String(),
    created_by: Type.String(),
    created_at: Type.String({ format: 'date-time' }),
    is_public: Type.Boolean(),
    success: Type.Optional(Type.Boolean()),
    args: Type.Unknown(),
  },
  { ref: 'Input' },
)

export type Input = Static<typeof InputSchema>

export const CreateInputSchema = Type.Object(
  { name: Type.String(), args: Type.Object({}), created_by: Type.Unknown() },
  { ref: 'CreateInput' },
)

export type CreateInput = Static<typeof CreateInputSchema>

export const UpdateInputSchema = Type.Object(
  { id: Type.String(), name: Type.String(), is_public: Type.Boolean() },
  { ref: 'UpdateInput' },
)

export type UpdateInput = Static<typeof UpdateInputSchema>

export const RunnableTypeSchema = Type.Union(
  [Type.Literal('ScriptHash'), Type.Literal('ScriptPath'), Type.Literal('FlowPath')],
  { ref: 'RunnableType' },
)

export type RunnableType = Static<typeof RunnableTypeSchema>

export const WorkflowStatusSchema = Type.Object(
  {
    scheduled_for: Type.Optional(Type.String({ format: 'date-time' })),
    started_at: Type.Optional(Type.String({ format: 'date-time' })),
    duration_ms: Type.Optional(Type.Number()),
    name: Type.Optional(Type.String()),
  },
  { ref: 'WorkflowStatus' },
)

export type WorkflowStatus = Static<typeof WorkflowStatusSchema>

export const JobTriggerKindSchema = Type.Union(
  [
    Type.Literal('webhook'),
    Type.Literal('default_email'),
    Type.Literal('email'),
    Type.Literal('schedule'),
    Type.Literal('http'),
    Type.Literal('websocket'),
    Type.Literal('postgres'),
    Type.Literal('kafka'),
    Type.Literal('nats'),
    Type.Literal('mqtt'),
    Type.Literal('amqp'),
    Type.Literal('sqs'),
    Type.Literal('gcp'),
    Type.Literal('azure'),
    Type.Literal('google'),
    Type.Literal('github'),
    Type.Literal('asset'),
    Type.Literal('freshness'),
    Type.Literal('app'),
    Type.Literal('ui'),
  ],
  { ref: 'JobTriggerKind', description: 'job trigger kind (schedule, http, websocket...)' },
)

export type JobTriggerKind = Static<typeof JobTriggerKindSchema>

export const QueuedJobSchema = Type.Object(
  {
    workspace_id: Type.Optional(Type.String()),
    id: Type.String({ format: 'uuid' }),
    parent_job: Type.Optional(Type.String({ format: 'uuid' })),
    created_by: Type.Optional(Type.String()),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    started_at: Type.Optional(Type.String({ format: 'date-time' })),
    scheduled_for: Type.Optional(Type.String({ format: 'date-time' })),
    running: Type.Boolean(),
    script_path: Type.Optional(Type.String()),
    script_hash: Type.Optional(Type.String()),
    args: Type.Optional(ScriptArgsSchema),
    logs: Type.Optional(Type.String()),
    raw_code: Type.Optional(Type.String()),
    canceled: Type.Boolean(),
    canceled_by: Type.Optional(Type.String()),
    canceled_reason: Type.Optional(Type.String()),
    last_ping: Type.Optional(Type.String({ format: 'date-time' })),
    job_kind: Type.Union([
      Type.Literal('script'),
      Type.Literal('preview'),
      Type.Literal('dependencies'),
      Type.Literal('flowdependencies'),
      Type.Literal('appdependencies'),
      Type.Literal('flow'),
      Type.Literal('flowpreview'),
      Type.Literal('script_hub'),
      Type.Literal('identity'),
      Type.Literal('deploymentcallback'),
      Type.Literal('singlestepflow'),
      Type.Literal('flowscript'),
      Type.Literal('flownode'),
      Type.Literal('appscript'),
      Type.Literal('aiagent'),
      Type.Literal('unassigned_script'),
      Type.Literal('unassigned_flow'),
      Type.Literal('unassigned_singlestepflow'),
    ]),
    schedule_path: Type.Optional(Type.String()),
    permissioned_as: Type.String({
      description:
        'The user (u/userfoo) or group (g/groupfoo) whom\nthe execution of this script will be permissioned_as and by extension its DT_TOKEN.\n',
    }),
    flow_status: Type.Optional(FlowStatusSchema),
    workflow_as_code_status: Type.Optional(WorkflowStatusSchema),
    raw_flow: Type.Optional(FlowValueSchema),
    is_flow_step: Type.Boolean(),
    language: Type.Optional(ScriptLangSchema),
    email: Type.String(),
    visible_to_owner: Type.Boolean(),
    mem_peak: Type.Optional(Type.Integer()),
    tag: Type.String(),
    priority: Type.Optional(Type.Integer()),
    self_wait_time_ms: Type.Optional(Type.Number()),
    aggregate_wait_time_ms: Type.Optional(Type.Number()),
    suspend: Type.Optional(Type.Number()),
    preprocessed: Type.Optional(Type.Boolean()),
    is_retry: Type.Optional(Type.Boolean()),
    trigger_kind: Type.Optional(JobTriggerKindSchema),
    trigger_path: Type.Optional(
      Type.String({
        description: 'Path of the trigger, schedule or app that started the job, if any',
      }),
    ),
    worker: Type.Optional(Type.String()),
  },
  { ref: 'QueuedJob' },
)

export type QueuedJob = Static<typeof QueuedJobSchema>

export const CompletedJobSchema = Type.Object(
  {
    workspace_id: Type.Optional(Type.String()),
    id: Type.String({ format: 'uuid' }),
    parent_job: Type.Optional(Type.String({ format: 'uuid' })),
    created_by: Type.String(),
    created_at: Type.String({ format: 'date-time' }),
    started_at: Type.String({ format: 'date-time' }),
    completed_at: Type.Optional(Type.String({ format: 'date-time' })),
    duration_ms: Type.Integer(),
    success: Type.Boolean(),
    script_path: Type.Optional(Type.String()),
    script_hash: Type.Optional(Type.String()),
    args: Type.Optional(ScriptArgsSchema),
    result: Type.Optional(
      Type.Any({
        description:
          "For large results, this may be the placeholder string 'WINDMILL_TOO_BIG'.\nUse the completed job result endpoint to retrieve the full result.\n",
      }),
    ),
    logs: Type.Optional(Type.String()),
    deleted: Type.Optional(Type.Boolean()),
    raw_code: Type.Optional(Type.String()),
    canceled: Type.Boolean(),
    canceled_by: Type.Optional(Type.String()),
    canceled_reason: Type.Optional(Type.String()),
    job_kind: Type.Union([
      Type.Literal('script'),
      Type.Literal('preview'),
      Type.Literal('dependencies'),
      Type.Literal('flow'),
      Type.Literal('flowdependencies'),
      Type.Literal('appdependencies'),
      Type.Literal('flowpreview'),
      Type.Literal('script_hub'),
      Type.Literal('identity'),
      Type.Literal('deploymentcallback'),
      Type.Literal('singlestepflow'),
      Type.Literal('flowscript'),
      Type.Literal('flownode'),
      Type.Literal('appscript'),
      Type.Literal('aiagent'),
      Type.Literal('unassigned_script'),
      Type.Literal('unassigned_flow'),
      Type.Literal('unassigned_singlestepflow'),
    ]),
    schedule_path: Type.Optional(Type.String()),
    permissioned_as: Type.String({
      description:
        'The user (u/userfoo) or group (g/groupfoo) whom\nthe execution of this script will be permissioned_as and by extension its DT_TOKEN.\n',
    }),
    flow_status: Type.Optional(FlowStatusSchema),
    workflow_as_code_status: Type.Optional(WorkflowStatusSchema),
    raw_flow: Type.Optional(FlowValueSchema),
    is_flow_step: Type.Boolean(),
    language: Type.Optional(ScriptLangSchema),
    is_skipped: Type.Boolean(),
    email: Type.String(),
    visible_to_owner: Type.Boolean(),
    mem_peak: Type.Optional(Type.Integer()),
    tag: Type.String(),
    priority: Type.Optional(Type.Integer()),
    labels: Type.Optional(Type.Array(Type.String())),
    self_wait_time_ms: Type.Optional(Type.Number()),
    aggregate_wait_time_ms: Type.Optional(Type.Number()),
    preprocessed: Type.Optional(Type.Boolean()),
    is_retry: Type.Optional(Type.Boolean()),
    resolved: Type.Optional(
      Type.Boolean({
        description: 'whether this failed or canceled run has been marked as handled',
      }),
    ),
    resolved_by: Type.Optional(
      Type.String({
        description:
          'who resolved the failure. Enterprise-only, so also absent for a manual resolution outside enterprise; use resolved_automatically to tell the two apart',
      }),
    ),
    resolved_at: Type.Optional(Type.String({ format: 'date-time' })),
    resolution_note: Type.Optional(Type.String()),
    resolved_automatically: Type.Optional(
      Type.Boolean({
        description:
          'true when a succeeding retry resolved this rather than a person. Explicit rather than inferred from an absent resolved_by, which is also absent for a manual resolution outside enterprise',
      }),
    ),
    trigger_kind: Type.Optional(JobTriggerKindSchema),
    trigger_path: Type.Optional(
      Type.String({
        description: 'Path of the trigger, schedule or app that started the job, if any',
      }),
    ),
    worker: Type.Optional(Type.String()),
  },
  { ref: 'CompletedJob' },
)

export type CompletedJob = Static<typeof CompletedJobSchema>

export const ExportableCompletedJobSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid' }),
    parent_job: Type.Optional(Type.String({ format: 'uuid' })),
    created_by: Type.String(),
    created_at: Type.String({ format: 'date-time' }),
    started_at: Type.Optional(Type.String({ format: 'date-time' })),
    completed_at: Type.Optional(Type.String({ format: 'date-time' })),
    duration_ms: Type.Optional(Type.Integer()),
    script_path: Type.Optional(Type.String()),
    script_hash: Type.Optional(Type.String()),
    args: Type.Optional(
      Type.Object({}, { description: 'Full job arguments without size restrictions' }),
    ),
    result: Type.Optional(
      Type.Object({}, { description: 'Full job result without size restrictions' }),
    ),
    logs: Type.Optional(Type.String({ description: 'Complete job logs from v2_job table' })),
    raw_code: Type.Optional(Type.String()),
    raw_lock: Type.Optional(Type.String()),
    canceled_by: Type.Optional(Type.String()),
    canceled_reason: Type.Optional(Type.String()),
    job_kind: Type.Union([
      Type.Literal('script'),
      Type.Literal('preview'),
      Type.Literal('dependencies'),
      Type.Literal('flow'),
      Type.Literal('flowdependencies'),
      Type.Literal('appdependencies'),
      Type.Literal('flowpreview'),
      Type.Literal('script_hub'),
      Type.Literal('identity'),
      Type.Literal('deploymentcallback'),
      Type.Literal('singlestepflow'),
      Type.Literal('flowscript'),
      Type.Literal('flownode'),
      Type.Literal('appscript'),
      Type.Literal('aiagent'),
      Type.Literal('unassigned_script'),
      Type.Literal('unassigned_flow'),
      Type.Literal('unassigned_singlestepflow'),
    ]),
    trigger: Type.Optional(
      Type.String({ description: 'Trigger path for the job (replaces schedule_path)' }),
    ),
    trigger_kind: Type.Optional(
      Type.Union([
        Type.Literal('webhook'),
        Type.Literal('http'),
        Type.Literal('websocket'),
        Type.Literal('kafka'),
        Type.Literal('email'),
        Type.Literal('nats'),
        Type.Literal('schedule'),
        Type.Literal('app'),
        Type.Literal('ui'),
        Type.Literal('postgres'),
        Type.Literal('sqs'),
        Type.Literal('gcp'),
      ]),
    ),
    permissioned_as: Type.String(),
    permissioned_as_email: Type.Optional(Type.String()),
    flow_status: Type.Optional(
      Type.Object({}, { description: 'Flow status from v2_job_status table' }),
    ),
    workflow_as_code_status: Type.Optional(Type.Object({})),
    raw_flow: Type.Optional(Type.Object({})),
    is_flow_step: Type.Optional(Type.Boolean()),
    language: Type.Optional(ScriptLangSchema),
    is_skipped: Type.Optional(Type.Boolean()),
    email: Type.String(),
    visible_to_owner: Type.Boolean(),
    mem_peak: Type.Optional(Type.Integer()),
    tag: Type.Optional(Type.String()),
    priority: Type.Optional(Type.Integer()),
    labels: Type.Optional(Type.Array(Type.String())),
    same_worker: Type.Optional(Type.Boolean()),
    flow_step_id: Type.Optional(Type.String()),
    flow_innermost_root_job: Type.Optional(Type.String({ format: 'uuid' })),
    concurrent_limit: Type.Optional(Type.Integer()),
    concurrency_time_window_s: Type.Optional(Type.Integer()),
    timeout: Type.Optional(Type.Integer()),
    cache_ttl: Type.Optional(Type.Integer()),
    self_wait_time_ms: Type.Optional(Type.Integer()),
    aggregate_wait_time_ms: Type.Optional(Type.Integer()),
    preprocessed: Type.Optional(Type.Boolean()),
    worker: Type.Optional(Type.String()),
    status: Type.Optional(Type.String({ description: 'Actual job status from database' })),
  },
  {
    ref: 'ExportableCompletedJob',
    description: 'Completed job with full data for export/import operations',
  },
)

export type ExportableCompletedJob = Static<typeof ExportableCompletedJobSchema>

export const ExportableQueuedJobSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid' }),
    parent_job: Type.Optional(Type.String({ format: 'uuid' })),
    created_by: Type.String(),
    created_at: Type.String({ format: 'date-time' }),
    started_at: Type.Optional(Type.String({ format: 'date-time' })),
    scheduled_for: Type.Optional(Type.String({ format: 'date-time' })),
    script_path: Type.Optional(Type.String()),
    script_hash: Type.Optional(Type.String()),
    args: Type.Optional(
      Type.Object({}, { description: 'Full job arguments without size restrictions' }),
    ),
    logs: Type.Optional(Type.String({ description: 'Complete job logs from v2_job table' })),
    raw_code: Type.Optional(Type.String()),
    raw_lock: Type.Optional(Type.String()),
    canceled_by: Type.Optional(Type.String()),
    canceled_reason: Type.Optional(Type.String()),
    job_kind: Type.Union([
      Type.Literal('script'),
      Type.Literal('preview'),
      Type.Literal('dependencies'),
      Type.Literal('flowdependencies'),
      Type.Literal('appdependencies'),
      Type.Literal('flow'),
      Type.Literal('flowpreview'),
      Type.Literal('script_hub'),
      Type.Literal('identity'),
      Type.Literal('deploymentcallback'),
      Type.Literal('singlestepflow'),
      Type.Literal('flowscript'),
      Type.Literal('flownode'),
      Type.Literal('appscript'),
      Type.Literal('aiagent'),
      Type.Literal('unassigned_script'),
      Type.Literal('unassigned_flow'),
      Type.Literal('unassigned_singlestepflow'),
    ]),
    trigger: Type.Optional(
      Type.String({ description: 'Trigger path for the job (replaces schedule_path)' }),
    ),
    trigger_kind: Type.Optional(
      Type.Union([
        Type.Literal('webhook'),
        Type.Literal('http'),
        Type.Literal('websocket'),
        Type.Literal('kafka'),
        Type.Literal('email'),
        Type.Literal('nats'),
        Type.Literal('schedule'),
        Type.Literal('app'),
        Type.Literal('ui'),
        Type.Literal('postgres'),
        Type.Literal('sqs'),
        Type.Literal('gcp'),
      ]),
    ),
    permissioned_as: Type.String(),
    permissioned_as_email: Type.Optional(Type.String()),
    flow_status: Type.Optional(
      Type.Object({}, { description: 'Flow status from v2_job_status table' }),
    ),
    workflow_as_code_status: Type.Optional(Type.Object({})),
    raw_flow: Type.Optional(Type.Object({})),
    is_flow_step: Type.Optional(Type.Boolean()),
    language: Type.Optional(ScriptLangSchema),
    email: Type.String(),
    visible_to_owner: Type.Boolean(),
    mem_peak: Type.Optional(Type.Integer()),
    tag: Type.Optional(Type.String()),
    priority: Type.Optional(Type.Integer()),
    labels: Type.Optional(Type.Array(Type.String())),
    same_worker: Type.Optional(Type.Boolean()),
    flow_step_id: Type.Optional(Type.String()),
    flow_innermost_root_job: Type.Optional(Type.String({ format: 'uuid' })),
    concurrent_limit: Type.Optional(Type.Integer()),
    concurrency_time_window_s: Type.Optional(Type.Integer()),
    timeout: Type.Optional(Type.Integer()),
    cache_ttl: Type.Optional(Type.Integer()),
    self_wait_time_ms: Type.Optional(Type.Integer()),
    aggregate_wait_time_ms: Type.Optional(Type.Integer()),
    preprocessed: Type.Optional(Type.Boolean()),
    suspend: Type.Optional(Type.Integer()),
    suspend_until: Type.Optional(Type.String({ format: 'date-time' })),
  },
  {
    ref: 'ExportableQueuedJob',
    description: 'Queued job with full data for export/import operations',
  },
)

export type ExportableQueuedJob = Static<typeof ExportableQueuedJobSchema>

export const ObscuredJobSchema = Type.Object(
  {
    typ: Type.Optional(Type.String()),
    started_at: Type.Optional(Type.String({ format: 'date-time' })),
    duration_ms: Type.Optional(Type.Number()),
  },
  { ref: 'ObscuredJob' },
)

export type ObscuredJob = Static<typeof ObscuredJobSchema>

export const JobSchema = Type.Union(
  [
    Type.Intersect([
      CompletedJobSchema,
      Type.Object({ type: Type.Optional(Type.Literal('CompletedJob')) }),
    ]),
    Type.Intersect([
      QueuedJobSchema,
      Type.Object({ type: Type.Optional(Type.Literal('QueuedJob')) }),
    ]),
  ],
  { ref: 'Job' },
)

export type Job = Static<typeof JobSchema>

export const UserSourceSchema = Type.Object(
  {
    source: Type.Union(
      [Type.Literal('domain'), Type.Literal('instance_group'), Type.Literal('manual')],
      { description: 'How the user was added to the workspace' },
    ),
    domain: Type.Optional(
      Type.String({ description: "The domain used for auto-invite (when source is 'domain')" }),
    ),
    group: Type.Optional(
      Type.String({ description: "The instance group name (when source is 'instance_group')" }),
    ),
  },
  { ref: 'UserSource' },
)

export type UserSource = Static<typeof UserSourceSchema>

export const UserSchema = Type.Object(
  {
    email: Type.String(),
    username: Type.String(),
    is_admin: Type.Boolean(),
    name: Type.Optional(Type.String()),
    is_super_admin: Type.Boolean(),
    created_at: Type.String({ format: 'date-time' }),
    operator: Type.Boolean(),
    role: Type.Optional(
      Type.String({
        description:
          "The member's workspace role by name (`developer`, `operator` or a custom role). Admin is the separate `is_admin` flag.",
      }),
    ),
    disabled: Type.Boolean(),
    groups: Type.Optional(Type.Array(Type.String())),
    folders: Type.Array(Type.String()),
    folders_read: Type.Array(Type.String()),
    folders_owners: Type.Array(Type.String()),
    added_via: Type.Optional(Type.Union([UserSourceSchema, Type.Null()])),
    is_service_account: Type.Optional(Type.Boolean()),
    non_member: Type.Optional(
      Type.Boolean({
        description:
          'True when this is a superadmin viewing a workspace they are not a member of (is_admin/role reflect the superadmin fallback, not an actual membership).',
      }),
    ),
  },
  { ref: 'User' },
)

export type User = Static<typeof UserSchema>

export const UserUsageSchema = Type.Object(
  { email: Type.Optional(Type.String()), executions: Type.Optional(Type.Number()) },
  { ref: 'UserUsage' },
)

export type UserUsage = Static<typeof UserUsageSchema>

export const LoginSchema = Type.Object(
  {
    email: Type.String(),
    password: Type.String(),
    totp_code: Type.Optional(
      Type.String({
        description:
          'Current code of the account\'s authenticator app, or one of its recovery codes. Required once the account has two-factor authentication enabled; the login answers "Two-factor code required" when it is missing and the password is correct.\n',
      }),
    ),
  },
  { ref: 'Login' },
)

export type Login = Static<typeof LoginSchema>

export const PasswordResetResponseSchema = Type.Object(
  { message: Type.String() },
  { ref: 'PasswordResetResponse' },
)

export type PasswordResetResponse = Static<typeof PasswordResetResponseSchema>

export const EditWorkspaceUserSchema = Type.Object(
  {
    is_admin: Type.Optional(Type.Boolean()),
    operator: Type.Optional(
      Type.Boolean({
        description:
          'Legacy role selector, true for the `operator` role and false for `developer`.',
      }),
    ),
    role: Type.Optional(
      Type.String({
        description:
          "The member's workspace role, one of the workspace's roles. Wins over `operator`.",
      }),
    ),
    disabled: Type.Optional(Type.Boolean()),
  },
  { ref: 'EditWorkspaceUser' },
)

export type EditWorkspaceUser = Static<typeof EditWorkspaceUserSchema>

export const OffboardAffectedPathsSchema = Type.Object(
  {
    scripts: Type.Optional(Type.Array(Type.String())),
    flows: Type.Optional(Type.Array(Type.String())),
    apps: Type.Optional(Type.Array(Type.String())),
    resources: Type.Optional(Type.Array(Type.String())),
    variables: Type.Optional(Type.Array(Type.String())),
    schedules: Type.Optional(Type.Array(Type.String())),
    triggers: Type.Optional(Type.Record(Type.String(), Type.Array(Type.String()))),
  },
  { ref: 'OffboardAffectedPaths' },
)

export type OffboardAffectedPaths = Static<typeof OffboardAffectedPathsSchema>

export const OffboardTokenInfoSchema = Type.Object(
  {
    label: Type.String(),
    scopes: Type.Array(Type.String()),
    expiration: Type.Optional(Type.String()),
  },
  { ref: 'OffboardTokenInfo' },
)

export type OffboardTokenInfo = Static<typeof OffboardTokenInfoSchema>

export const OffboardPreviewSchema = Type.Object(
  {
    owned: OffboardAffectedPathsSchema,
    executing_on_behalf: OffboardAffectedPathsSchema,
    referencing: OffboardAffectedPathsSchema,
    tokens: Type.Array(OffboardTokenInfoSchema, {
      description: 'Tokens owned by this user (will be deleted)',
    }),
    http_triggers: Type.Integer({
      description: "HTTP triggers under the user's path (webhook URLs will change)",
    }),
    email_triggers: Type.Integer({
      description: "Email triggers under the user's path (email addresses will change)",
    }),
  },
  { ref: 'OffboardPreview' },
)

export type OffboardPreview = Static<typeof OffboardPreviewSchema>

export const OffboardRequestSchema = Type.Object(
  {
    reassign_to: Type.String({
      description: "Target for reassignment: 'u/{username}' or 'f/{folder}'",
    }),
    new_on_behalf_of_user: Type.Optional(
      Type.String({
        description:
          'Required when reassign_to is a folder. The username whose identity will be used as permissioned_as for schedules and triggers.',
      }),
    ),
    delete_user: Type.Optional(
      Type.Boolean({
        description: 'Whether to also remove the user from the workspace',
        default: true,
      }),
    ),
  },
  { ref: 'OffboardRequest' },
)

export type OffboardRequest = Static<typeof OffboardRequestSchema>

export const OffboardPathConflictSchema = Type.Object(
  {
    workspace_id: Type.String(),
    kind: Type.String({
      description:
        'Item kind, as its table name (script, flow, app, resource, variable, schedule, eval_dataset, http_trigger, ...)',
    }),
    source_path: Type.String({ description: "The offboarded user's item, under u/{username}/" }),
    target_path: Type.String({ description: 'The existing item at the reassignment target' }),
  },
  { ref: 'OffboardPathConflict' },
)

export type OffboardPathConflict = Static<typeof OffboardPathConflictSchema>

export const OffboardSummarySchema = Type.Object(
  {
    scripts_reassigned: Type.Integer(),
    flows_reassigned: Type.Integer(),
    apps_reassigned: Type.Integer(),
    resources_reassigned: Type.Integer(),
    variables_reassigned: Type.Integer(),
    schedules_reassigned: Type.Integer(),
    triggers_reassigned: Type.Integer(),
    drafts_deleted: Type.Integer(),
  },
  { ref: 'OffboardSummary' },
)

export type OffboardSummary = Static<typeof OffboardSummarySchema>

export const OffboardResponseSchema = Type.Object(
  {
    conflicts: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of path conflicts that block the offboarding. Empty on success.',
      }),
    ),
    conflict_items: Type.Optional(
      Type.Array(OffboardPathConflictSchema, {
        description: 'The same conflicts as `conflicts`, structured. Empty on success.',
      }),
    ),
    summary: Type.Optional(OffboardSummarySchema),
  },
  { ref: 'OffboardResponse' },
)

export type OffboardResponse = Static<typeof OffboardResponseSchema>

export const WorkspaceOffboardPreviewSchema = Type.Object(
  { workspace_id: Type.String(), username: Type.String(), preview: OffboardPreviewSchema },
  { ref: 'WorkspaceOffboardPreview' },
)

export type WorkspaceOffboardPreview = Static<typeof WorkspaceOffboardPreviewSchema>

export const GlobalOffboardPreviewSchema = Type.Object(
  { workspaces: Type.Array(WorkspaceOffboardPreviewSchema) },
  { ref: 'GlobalOffboardPreview' },
)

export type GlobalOffboardPreview = Static<typeof GlobalOffboardPreviewSchema>

export const WorkspaceReassignmentSchema = Type.Object(
  {
    reassign_to: Type.String({ description: "Target: 'u/{username}' or 'f/{folder}'" }),
    new_on_behalf_of_user: Type.Optional(
      Type.String({
        description: 'Required when reassign_to is a folder. Username to use as permissioned_as.',
      }),
    ),
  },
  { ref: 'WorkspaceReassignment' },
)

export type WorkspaceReassignment = Static<typeof WorkspaceReassignmentSchema>

export const GlobalOffboardRequestSchema = Type.Object(
  {
    reassignments: Type.Optional(
      Type.Record(Type.String(), WorkspaceReassignmentSchema, {
        description: 'Map of workspace_id to reassignment config',
      }),
    ),
    delete_user: Type.Optional(
      Type.Boolean({
        description: 'Whether to also remove the user from the instance',
        default: true,
      }),
    ),
  },
  { ref: 'GlobalOffboardRequest' },
)

export type GlobalOffboardRequest = Static<typeof GlobalOffboardRequestSchema>

export const TokenRiskSchema = Type.Union(
  [
    Type.Literal('superadmin'),
    Type.Literal('admin'),
    Type.Literal('all_workspaces'),
    Type.Literal('never_expires'),
    Type.Literal('unused'),
  ],
  {
    ref: 'TokenRisk',
    description:
      'superadmin / admin: minted with those rights (and the owner still an admin where the token reaches), not narrowed by scopes or read-only mode. all_workspaces: not bound to a workspace. never_expires: no expiration. unused: not used in over 90 days.\n',
  },
)

export type TokenRisk = Static<typeof TokenRiskSchema>

export const TruncatedTokenSchema = Type.Object(
  {
    label: Type.Optional(Type.String()),
    expiration: Type.Optional(Type.String({ format: 'date-time' })),
    token_prefix: Type.String(),
    created_at: Type.String({ format: 'date-time' }),
    last_used_at: Type.String({ format: 'date-time' }),
    scopes: Type.Optional(Type.Array(Type.String())),
    email: Type.Optional(Type.String()),
    workspace_id: Type.Optional(Type.String()),
    read_only: Type.Boolean(),
    allowed_ips: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'IPs or CIDRs the token may be used from; absent when it may be used from anywhere.',
      }),
    ),
    admin: Type.Optional(
      Type.Boolean({
        description:
          'The token carries workspace admin rights: it was minted with them and its owner is an\nadmin of the workspace it is bound to (any workspace when unbound). Set by /users/tokens/list.\n',
      }),
    ),
    super_admin: Type.Optional(
      Type.Boolean({
        description:
          'The token carries superadmin rights: it was minted with them (a session always is) and\nits owner is a superadmin. Set by /users/tokens/list.\n',
      }),
    ),
    risks: Type.Array(TokenRiskSchema, {
      description:
        'what a token review flags on this token; empty for a token the server manages on its own',
    }),
  },
  { ref: 'TruncatedToken' },
)

export type TruncatedToken = Static<typeof TruncatedTokenSchema>

export const TokenRiskCountsSchema = Type.Object(
  {
    superadmin: Type.Integer(),
    admin: Type.Integer(),
    all_workspaces: Type.Integer(),
    never_expires: Type.Integer(),
    unused: Type.Integer(),
  },
  { ref: 'TokenRiskCounts' },
)

export type TokenRiskCounts = Static<typeof TokenRiskCountsSchema>

export const TokenForReviewSchema = Type.Object(
  {
    email: Type.Optional(Type.String()),
    label: Type.Optional(Type.String()),
    expiration: Type.Optional(Type.String({ format: 'date-time' })),
    token_prefix: Type.String(),
    created_at: Type.String({ format: 'date-time' }),
    last_used_at: Type.String({ format: 'date-time' }),
    scopes: Type.Optional(Type.Array(Type.String())),
    workspace_id: Type.Optional(Type.String()),
    read_only: Type.Boolean(),
    risks: Type.Array(TokenRiskSchema),
  },
  { ref: 'TokenForReview' },
)

export type TokenForReview = Static<typeof TokenForReviewSchema>

export const ExternalJwtTokenSchema = Type.Object(
  {
    jwt_hash: Type.Integer(),
    email: Type.String(),
    username: Type.String(),
    is_admin: Type.Boolean(),
    is_operator: Type.Boolean(),
    workspace_id: Type.Optional(Type.String()),
    label: Type.Optional(Type.String()),
    scopes: Type.Optional(Type.Array(Type.String())),
    last_used_at: Type.String({ format: 'date-time' }),
  },
  { ref: 'ExternalJwtToken' },
)

export type ExternalJwtToken = Static<typeof ExternalJwtTokenSchema>

export const GuestUsageSchema = Type.Object(
  {
    available: Type.Boolean(),
    guest_count: Type.Integer(),
    window_days: Type.Integer(),
    free_allowance: Type.Integer(),
    metered: Type.Boolean(),
    billable_guests: Type.Integer(),
    guest_seats: Type.Integer(),
  },
  {
    ref: 'GuestUsage',
    description:
      'Guests are free up to `free_allowance` distinct emails over the trailing `window_days`. Past that an Enterprise plan meters them (`metered`, four guests to one seat: `billable_guests`, `guest_seats`); every other plan and build admits no new email until the count drops. `available` is whether this deployment can have guests at all: false on the shared cloud, where guest access requires a self-hosted or dedicated deployment, and every other field is then moot.',
  },
)

export type GuestUsage = Static<typeof GuestUsageSchema>

export const GuestActivitySchema = Type.Object(
  {
    email: Type.String(),
    workspaces: Type.Array(Type.String()),
    first_seen: Type.String({ format: 'date' }),
    last_seen: Type.String({ format: 'date' }),
  },
  { ref: 'GuestActivity' },
)

export type GuestActivity = Static<typeof GuestActivitySchema>

export const GuestListSchema = Type.Object(
  { usage: GuestUsageSchema, guests: Type.Array(GuestActivitySchema) },
  { ref: 'GuestList' },
)

export type GuestList = Static<typeof GuestListSchema>

export const NewTokenSchema = Type.Object(
  {
    label: Type.Optional(Type.String()),
    expiration: Type.Optional(Type.String({ format: 'date-time' })),
    scopes: Type.Optional(Type.Array(Type.String())),
    workspace_id: Type.Optional(
      Type.String({
        description:
          'Bind the token to this workspace: it is then refused on every other workspace and\non instance-level endpoints. Omit for a token that reaches every workspace.\n',
      }),
    ),
    read_only: Type.Optional(
      Type.Boolean({
        description:
          'If true, the token is restricted to read-only HTTP methods\n(GET/HEAD/OPTIONS). Mutating endpoints and job-run actions are\nrejected with 403, regardless of the scopes attached.\n',
      }),
    ),
    super_admin: Type.Optional(
      Type.Boolean({
        description:
          "Carry the owner's superadmin rights: admin in every workspace, including ones\nthey are not a member of, and the superadmin endpoints. Defaults to false, and\nis ignored when the owner or the calling token does not hold them.\n",
      }),
    ),
    admin: Type.Optional(
      Type.Boolean({
        description:
          "Carry the owner's workspace admin rights in the workspaces the token reaches.\nDefaults to false: the token then acts as a regular member. Ignored when the\ncalling token does not hold them.\n",
      }),
    ),
    allowed_ips: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'IPs or CIDRs (IPv4 or IPv6) the token may be used from; omit to allow any.\nA request from elsewhere is refused as unauthenticated. A token that is itself\nrestricted can only create tokens within its own networks, and creates one\nrestricted to them when this is omitted.\n',
      }),
    ),
  },
  { ref: 'NewToken' },
)

export type NewToken = Static<typeof NewTokenSchema>

export const NewTokenImpersonateSchema = Type.Object(
  {
    label: Type.Optional(Type.String()),
    expiration: Type.Optional(Type.String({ format: 'date-time' })),
    impersonate_email: Type.String(),
    workspace_id: Type.Optional(
      Type.String({
        description:
          'Bind the token to this workspace; omit for a token that reaches every workspace.',
      }),
    ),
    super_admin: Type.Optional(
      Type.Boolean({
        description: "Carry the impersonated account's superadmin rights. Defaults to false.",
      }),
    ),
    admin: Type.Optional(
      Type.Boolean({
        description: "Carry the impersonated account's workspace admin rights. Defaults to false.",
      }),
    ),
    allowed_ips: Type.Optional(
      Type.Array(Type.String(), {
        description: 'IPs or CIDRs the token may be used from; omit to allow any.',
      }),
    ),
  },
  { ref: 'NewTokenImpersonate' },
)

export type NewTokenImpersonate = Static<typeof NewTokenImpersonateSchema>

export const ListableVariableSchema = Type.Object(
  {
    workspace_id: Type.String(),
    path: Type.String(),
    value: Type.Optional(Type.String()),
    is_secret: Type.Boolean(),
    description: Type.Optional(Type.String()),
    account: Type.Optional(Type.Integer()),
    is_oauth: Type.Optional(Type.Boolean()),
    extra_perms: Type.Record(Type.String(), Type.Boolean()),
    is_expired: Type.Optional(Type.Boolean()),
    refresh_error: Type.Optional(Type.String()),
    is_linked: Type.Optional(Type.Boolean()),
    is_refreshed: Type.Optional(Type.Boolean()),
    expires_at: Type.Optional(Type.String({ format: 'date-time' })),
    value_valid_until: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
    labels: Type.Optional(Type.Array(Type.String())),
    inherited_labels: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Labels inherited from the parent folder, computed at read time. Read-only — edit them on the folder.\n',
      }),
    ),
    ws_specific: Type.Optional(Type.Boolean()),
    edited_at: Type.Optional(Type.String({ format: 'date-time' })),
    edited_by: Type.Optional(Type.String()),
    draft_only: Type.Optional(
      Type.Boolean({
        description:
          'True when this row is a per-user draft with no deployed\nvariable at the same path. Frontend renders a "Draft" badge.\n',
      }),
    ),
    is_draft: Type.Optional(
      Type.Boolean({
        description:
          'True when the authed user has a per-user draft at this path\n(over a deployed row or a synthesized draft-only row).\nFrontend appends a `*` to the displayed name.\n',
      }),
    ),
  },
  { ref: 'ListableVariable' },
)

export type ListableVariable = Static<typeof ListableVariableSchema>

export const ContextualVariableSchema = Type.Object(
  {
    name: Type.String(),
    value: Type.String(),
    description: Type.String(),
    is_custom: Type.Boolean(),
  },
  { ref: 'ContextualVariable' },
)

export type ContextualVariable = Static<typeof ContextualVariableSchema>

export const CreateVariableSchema = Type.Object(
  {
    path: Type.String({ description: 'The path to the variable' }),
    value: Type.String({
      description:
        "The value of the variable. For a secret, `$external:vault://<path>#<key>` stores a reference to an existing secret in the instance's external HashiCorp Vault (path as `vault kv get` takes it) instead of a value; without `#<key>` it reads the whole secret as a JSON object of its fields. It is resolved on each read, only under the path prefixes a superadmin allowed for the workspace, and is returned as-is when the secret is not decrypted.\n",
    }),
    is_secret: Type.Boolean({ description: 'Whether the variable is a secret' }),
    description: Type.String({ description: 'The description of the variable' }),
    account: Type.Optional(
      Type.Integer({
        description:
          'Ignored. A variable is linked to an OAuth account only when `createAccount` creates both.',
        deprecated: true,
      }),
    ),
    is_oauth: Type.Optional(
      Type.Boolean({ description: 'Whether the variable is an OAuth variable' }),
    ),
    expires_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          "When to garbage-collect the variable. Used for ephemeral secrets; the variable is deleted once this is reached. Not the value's expiry — see value_valid_until.\n",
      }),
    ),
    value_valid_until: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          "When the value stored in this variable stops working. Triggers the workspace's variable expiration handler ahead of it, by the handler's `notify_before_secs` (1 day by default); never causes the variable to be deleted.\n",
      }),
    ),
    labels: Type.Optional(Type.Array(Type.String())),
    ws_specific: Type.Optional(Type.Boolean()),
  },
  { ref: 'CreateVariable' },
)

export type CreateVariable = Static<typeof CreateVariableSchema>

export const EditVariableSchema = Type.Object(
  {
    path: Type.Optional(Type.String({ description: 'The path to the variable' })),
    value: Type.Optional(
      Type.String({
        description:
          'The new value of the variable. Accepts an `$external:vault://<path>[#<key>]` reference for a secret, as in CreateVariable.',
      }),
    ),
    is_secret: Type.Optional(Type.Boolean({ description: 'Whether the variable is a secret' })),
    description: Type.Optional(Type.String({ description: 'The new description of the variable' })),
    value_valid_until: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            "When the value stored in this variable stops working. Omit to leave it unchanged; send null to clear it. Changing it re-arms the workspace's variable expiration handler.\n",
        }),
        Type.Null(),
      ]),
    ),
    unlink_account: Type.Optional(
      Type.Boolean({
        description:
          'Detach the OAuth account the variable refreshes through, deleting it when no other variable uses it.',
      }),
    ),
    labels: Type.Optional(Type.Array(Type.String())),
    ws_specific: Type.Optional(Type.Boolean()),
  },
  { ref: 'EditVariable' },
)

export type EditVariable = Static<typeof EditVariableSchema>

export const ClientIpTrustViewSchema = Type.Object(
  {
    networks: Type.Array(Type.String()),
    hosts: Type.Array(Type.Object({ name: Type.String(), addresses: Type.Array(Type.String()) })),
    cloudflare: Type.Boolean(),
  },
  { ref: 'ClientIpTrustView' },
)

export type ClientIpTrustView = Static<typeof ClientIpTrustViewSchema>

export const ClientIpDiagnosticsSchema = Type.Object(
  {
    peer: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    forwarding_header: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    client_ip: Type.Optional(
      Type.Union([
        Type.String({ description: 'as audit entries and the login rate limit record it' }),
        Type.Null(),
      ]),
    ),
    enforced_client_ip: Type.Optional(
      Type.Union([Type.String({ description: 'as token IP allowlists see it' }), Type.Null()]),
    ),
    trusted_proxies_set: Type.Boolean(),
    private_ranges_trusted: Type.Boolean({
      description:
        'a whole private range is trusted, so any host on the private network can name its own client address',
    }),
    client_ip_header: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    enforced: ClientIpTrustViewSchema,
    attributed: Type.Optional(Type.Union([ClientIpTrustViewSchema, Type.Null()])),
    configuration: Type.Object(
      {
        trusted_proxies: Type.Object({
          value: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          from_env: Type.Boolean(),
        }),
        trust_cloudflare: Type.Object({ value: Type.Boolean(), from_env: Type.Boolean() }),
        client_ip_header: Type.Object({
          value: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          from_env: Type.Boolean(),
        }),
      },
      {
        description:
          'what the trust is built from; a value whose environment variable is set cannot be changed from the settings',
      },
    ),
    forwarders: Type.Array(
      Type.Object({
        peer: Type.String(),
        attributed_only: Type.Boolean({
          description:
            'a Cloudflare edge, believed by audit entries and the login rate limit, never by token IP allowlists',
        }),
        last_seen: Type.String({ format: 'date-time' }),
        requests: Type.Integer(),
      }),
    ),
  },
  { ref: 'ClientIpDiagnostics' },
)

export type ClientIpDiagnostics = Static<typeof ClientIpDiagnosticsSchema>

export const AuditLogSchema = Type.Object(
  {
    workspace_id: Type.String(),
    id: Type.Integer(),
    timestamp: Type.String({ format: 'date-time' }),
    username: Type.String(),
    operation: Type.Union([
      Type.Literal('jobs.run'),
      Type.Literal('jobs.run.script'),
      Type.Literal('jobs.run.preview'),
      Type.Literal('jobs.run.flow'),
      Type.Literal('jobs.run.flow_preview'),
      Type.Literal('jobs.run.script_hub'),
      Type.Literal('jobs.run.dependencies'),
      Type.Literal('jobs.run.identity'),
      Type.Literal('jobs.run.noop'),
      Type.Literal('jobs.flow_dependencies'),
      Type.Literal('jobs'),
      Type.Literal('jobs.cancel'),
      Type.Literal('jobs.force_cancel'),
      Type.Literal('jobs.run_now'),
      Type.Literal('jobs.disapproval'),
      Type.Literal('jobs.delete'),
      Type.Literal('account.delete'),
      Type.Literal('ai.request'),
      Type.Literal('resources.create'),
      Type.Literal('resources.update'),
      Type.Literal('resources.delete'),
      Type.Literal('resource_types.create'),
      Type.Literal('resource_types.update'),
      Type.Literal('resource_types.delete'),
      Type.Literal('resource_types.sync'),
      Type.Literal('schedule.create'),
      Type.Literal('schedule.setenabled'),
      Type.Literal('schedule.edit'),
      Type.Literal('schedule.delete'),
      Type.Literal('scripts.create'),
      Type.Literal('scripts.update'),
      Type.Literal('scripts.archive'),
      Type.Literal('scripts.delete'),
      Type.Literal('users.create'),
      Type.Literal('users.delete'),
      Type.Literal('users.update'),
      Type.Literal('users.login'),
      Type.Literal('users.login_failure'),
      Type.Literal('users.logout'),
      Type.Literal('users.accept_invite'),
      Type.Literal('users.decline_invite'),
      Type.Literal('users.token.create'),
      Type.Literal('users.token.delete'),
      Type.Literal('users.add_to_workspace'),
      Type.Literal('users.add_global'),
      Type.Literal('users.setpassword'),
      Type.Literal('users.impersonate'),
      Type.Literal('users.leave_workspace'),
      Type.Literal('oauth.login'),
      Type.Literal('oauth.login_failure'),
      Type.Literal('oauth.signup'),
      Type.Literal('variables.create'),
      Type.Literal('variables.delete'),
      Type.Literal('variables.update'),
      Type.Literal('flows.create'),
      Type.Literal('flows.update'),
      Type.Literal('flows.delete'),
      Type.Literal('flows.archive'),
      Type.Literal('apps.create'),
      Type.Literal('apps.update'),
      Type.Literal('apps.delete'),
      Type.Literal('folder.create'),
      Type.Literal('folder.update'),
      Type.Literal('folder.delete'),
      Type.Literal('folder.add_owner'),
      Type.Literal('folder.remove_owner'),
      Type.Literal('group.create'),
      Type.Literal('group.delete'),
      Type.Literal('group.edit'),
      Type.Literal('group.adduser'),
      Type.Literal('group.removeuser'),
      Type.Literal('igroup.create'),
      Type.Literal('igroup.delete'),
      Type.Literal('igroup.adduser'),
      Type.Literal('igroup.removeuser'),
      Type.Literal('instance_groups.jit_adduser'),
      Type.Literal('instance_groups.jit_removeuser'),
      Type.Literal('variables.decrypt_secret'),
      Type.Literal('workspaces.read_encryption_key'),
      Type.Literal('workspaces.edit_command_script'),
      Type.Literal('workspaces.edit_deploy_to'),
      Type.Literal('workspaces.edit_auto_invite_domain'),
      Type.Literal('workspaces.edit_webhook'),
      Type.Literal('workspaces.edit_copilot_config'),
      Type.Literal('workspaces.edit_error_handler'),
      Type.Literal('workspaces.edit_variable_expiration_handler'),
      Type.Literal('workspaces.create'),
      Type.Literal('workspaces.update'),
      Type.Literal('workspaces.archive'),
      Type.Literal('workspaces.unarchive'),
      Type.Literal('workspaces.delete'),
    ]),
    action_kind: Type.Union([
      Type.Literal('Created'),
      Type.Literal('Updated'),
      Type.Literal('Delete'),
      Type.Literal('Execute'),
    ]),
    resource: Type.Optional(Type.String()),
    parameters: Type.Optional(Type.Object({})),
    span: Type.Optional(Type.String()),
    client_ip: Type.Optional(
      Type.String({
        description:
          'Address of the client that made the request. Forwarding headers are believed only from the proxies listed in the TRUSTED_PROXIES environment variable, or, when it is unset, from loopback and the private ranges, where a reverse proxy usually sits. Any host that reaches the server directly from a private address can then name any address here; peer_ip and forwarded_for tell such an entry apart. Absent on entries no request stands behind.',
      }),
    ),
    user_agent: Type.Optional(Type.String({ description: 'User-Agent header of the request.' })),
    peer_ip: Type.Optional(
      Type.String({
        description:
          'Address the connection itself came from, when it is not client_ip (the proxy that forwarded the request).',
      }),
    ),
    forwarded_for: Type.Optional(
      Type.String({
        description:
          'The forwarding header as the request carried it (CLIENT_IP_HEADER when set, else X-Forwarded-For), whether or not its sender was trusted.',
      }),
    ),
  },
  { ref: 'AuditLog' },
)

export type AuditLog = Static<typeof AuditLogSchema>

export const TrashItemSchema = Type.Object(
  {
    id: Type.Integer(),
    workspace_id: Type.String(),
    item_kind: Type.String({
      description:
        'script, flow, app, schedule, variable, resource, or a trigger kind such as http_trigger',
    }),
    item_path: Type.String(),
    deleted_by: Type.String(),
    deleted_at: Type.String({ format: 'date-time' }),
    expires_at: Type.String({
      format: 'date-time',
      description: 'when the item is permanently deleted unless restored first',
    }),
  },
  { ref: 'TrashItem' },
)

export type TrashItem = Static<typeof TrashItemSchema>

export const TrashItemWithDataSchema = Type.Intersect(
  [
    TrashItemSchema,
    Type.Object({
      item_data: Type.Any({
        description:
          "the deleted rows as they were stored; the shape depends on the kind, and a secret variable's value stays encrypted\n",
      }),
    }),
  ],
  { ref: 'TrashItemWithData' },
)

export type TrashItemWithData = Static<typeof TrashItemWithDataSchema>

export const MainArgSignatureSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('Valid'), Type.Literal('Invalid')]),
    error: Type.String(),
    star_args: Type.Boolean(),
    star_kwargs: Type.Optional(Type.Boolean()),
    args: Type.Array(
      Type.Object({
        name: Type.String(),
        typ: Type.Union([
          Type.Union([
            Type.Literal('float'),
            Type.Literal('int'),
            Type.Literal('bool'),
            Type.Literal('email'),
            Type.Literal('unknown'),
            Type.Literal('bytes'),
            Type.Literal('dict'),
            Type.Literal('datetime'),
            Type.Literal('sql'),
          ]),
          Type.Object({ resource: Type.Union([Type.String(), Type.Null()]) }),
          Type.Object({ str: Type.Union([Type.Array(Type.String()), Type.Null()]) }),
          Type.Object({
            object: Type.Object({
              name: Type.Optional(Type.String()),
              props: Type.Optional(
                Type.Array(
                  Type.Object({
                    key: Type.String(),
                    typ: Type.Union([
                      Type.Union([
                        Type.Literal('float'),
                        Type.Literal('int'),
                        Type.Literal('bool'),
                        Type.Literal('email'),
                        Type.Literal('unknown'),
                        Type.Literal('bytes'),
                        Type.Literal('dict'),
                        Type.Literal('datetime'),
                        Type.Literal('sql'),
                      ]),
                      Type.Object({ str: Type.Any() }),
                    ]),
                  }),
                ),
              ),
            }),
          }),
          Type.Object({
            list: Type.Union([
              Type.Union([
                Type.Union([
                  Type.Literal('float'),
                  Type.Literal('int'),
                  Type.Literal('bool'),
                  Type.Literal('email'),
                  Type.Literal('unknown'),
                  Type.Literal('bytes'),
                  Type.Literal('dict'),
                  Type.Literal('datetime'),
                  Type.Literal('sql'),
                ]),
                Type.Object({ str: Type.Any() }),
              ]),
              Type.Null(),
            ]),
          }),
        ]),
        has_default: Type.Optional(Type.Boolean()),
        default: Type.Optional(Type.Any()),
      }),
    ),
    auto_kind: Type.Union([Type.String(), Type.Null()]),
    has_preprocessor: Type.Union([Type.Boolean(), Type.Null()]),
    start_kwargs: Type.Unknown(),
  },
  { ref: 'MainArgSignature' },
)

export type MainArgSignature = Static<typeof MainArgSignatureSchema>

export const RecentRunStatusSchema = Type.Union(
  [
    Type.Literal('success'),
    Type.Literal('failure'),
    Type.Literal('resolved'),
    Type.Literal('canceled'),
    Type.Literal('running'),
    Type.Literal('suspended'),
  ],
  {
    ref: 'RecentRunStatus',
    description:
      'a failure someone or something marked as handled is `resolved`, not `failure`; a run waiting for an approval is `suspended`, not `running`\n',
  },
)

export type RecentRunStatus = Static<typeof RecentRunStatusSchema>

export const RecentRunHiddenItemSchema = Type.Object(
  {
    kind: Type.Union([Type.Literal('script'), Type.Literal('flow'), Type.Literal('agent')]),
    path: Type.String(),
    summary: Type.Optional(Type.String()),
  },
  { ref: 'RecentRunHiddenItem' },
)

export type RecentRunHiddenItem = Static<typeof RecentRunHiddenItemSchema>

export const RecentRunItemRefsSchema = Type.Object(
  {
    items: Type.Array(
      Type.Object({
        kind: Type.Union([Type.Literal('script'), Type.Literal('flow'), Type.Literal('agent')]),
        path: Type.String(),
      }),
    ),
  },
  { ref: 'RecentRunItemRefs' },
)

export type RecentRunItemRefs = Static<typeof RecentRunItemRefsSchema>

export const PreviewSchema = Type.Object(
  {
    content: Type.Optional(Type.String({ description: 'The code to run' })),
    path: Type.Optional(Type.String({ description: 'The path to the script' })),
    script_hash: Type.Optional(Type.String({ description: 'The hash of the script' })),
    args: ScriptArgsSchema,
    language: Type.Optional(ScriptLangSchema),
    tag: Type.Optional(Type.String()),
    kind: Type.Optional(
      Type.Union([Type.Literal('code'), Type.Literal('identity'), Type.Literal('http')]),
    ),
    dedicated_worker: Type.Optional(Type.Boolean()),
    lock: Type.Optional(Type.String()),
    flow_path: Type.Optional(Type.String()),
    modules: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), ScriptModuleSchema, {
          description: 'Additional script modules keyed by relative file path',
        }),
        Type.Null(),
      ]),
    ),
    temp_script_refs: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.String(), {
          description:
            'Map of relative-import script path -> temp storage hash so the preview job resolves those imports from not-yet-deployed local content instead of the deployed script',
        }),
        Type.Null(),
      ]),
    ),
    on_behalf_of: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Run the preview as this identity (an email, `u/<username>` or `g/<group>`) instead of the caller. Naming anyone other than yourself requires being an admin or a member of wm_deployers.',
        }),
        Type.Null(),
      ]),
    ),
    viewer_data_access: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            "Data table and object storage access as the caller rather than as the job's identity, as a full-code app's inline runnable flagged viewer_data_access does for its viewer.",
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'Preview' },
)

export type Preview = Static<typeof PreviewSchema>

export const PreviewInlineSchema = Type.Object(
  {
    content: Type.String({ description: 'The code to run' }),
    args: ScriptArgsSchema,
    language: ScriptLangSchema,
  },
  { ref: 'PreviewInline' },
)

export type PreviewInline = Static<typeof PreviewInlineSchema>

export const InlineScriptArgsSchema = Type.Object(
  { args: Type.Optional(ScriptArgsSchema) },
  { ref: 'InlineScriptArgs' },
)

export type InlineScriptArgs = Static<typeof InlineScriptArgsSchema>

export const WorkflowTaskSchema = Type.Object({ args: ScriptArgsSchema }, { ref: 'WorkflowTask' })

export type WorkflowTask = Static<typeof WorkflowTaskSchema>

export const WorkflowStatusRecordSchema = Type.Record(Type.String(), WorkflowStatusSchema, {
  ref: 'WorkflowStatusRecord',
})

export type WorkflowStatusRecord = Static<typeof WorkflowStatusRecordSchema>

export const CreateResourceSchema = Type.Object(
  {
    path: Type.String({ description: 'The path to the resource' }),
    value: Type.Any(),
    description: Type.Optional(Type.String({ description: 'The description of the resource' })),
    resource_type: Type.String({ description: 'The resource_type associated with the resource' }),
    labels: Type.Optional(Type.Array(Type.String())),
    ws_specific: Type.Optional(Type.Boolean()),
    preserve_on_behalf_of: Type.Optional(
      Type.Boolean({
        description:
          "ai_agent only. Keep the identity `value.on_behalf_of` names (`u/<username>`, `g/<group>`) rather than the caller's own. Honoured for admins and members of wm_deployers; otherwise every write of an agent sets it to the caller.",
      }),
    ),
  },
  { ref: 'CreateResource' },
)

export type CreateResource = Static<typeof CreateResourceSchema>

export const EditResourceSchema = Type.Object(
  {
    path: Type.Optional(Type.String({ description: 'The path to the resource' })),
    description: Type.Optional(Type.String({ description: 'The new description of the resource' })),
    value: Type.Optional(Type.Any()),
    resource_type: Type.Optional(
      Type.String({ description: 'The new resource_type to be associated with the resource' }),
    ),
    labels: Type.Optional(Type.Array(Type.String())),
    ws_specific: Type.Optional(Type.Boolean()),
    preserve_on_behalf_of: Type.Optional(
      Type.Boolean({
        description:
          "ai_agent only. Keep the identity `value.on_behalf_of` names (`u/<username>`, `g/<group>`) rather than the caller's own. Honoured for admins and members of wm_deployers; otherwise every write of an agent sets it to the caller.",
      }),
    ),
  },
  { ref: 'EditResource' },
)

export type EditResource = Static<typeof EditResourceSchema>

export const ResourceSchema = Type.Object(
  {
    workspace_id: Type.Optional(Type.String()),
    path: Type.String(),
    description: Type.Optional(Type.String()),
    resource_type: Type.String(),
    value: Type.Optional(Type.Any()),
    is_oauth: Type.Boolean(),
    extra_perms: Type.Optional(Type.Record(Type.String(), Type.Boolean())),
    created_by: Type.Optional(Type.String()),
    edited_at: Type.Optional(Type.String({ format: 'date-time' })),
    labels: Type.Optional(Type.Array(Type.String())),
    inherited_labels: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Labels inherited from the parent folder, computed at read time. Read-only — edit them on the folder.\n',
      }),
    ),
    ws_specific: Type.Optional(Type.Boolean()),
  },
  { ref: 'Resource' },
)

export type Resource = Static<typeof ResourceSchema>

export const ResourceVersionSchema = Type.Object(
  {
    id: Type.Integer({
      description:
        'How this version is addressed. Unique across every resource, so it says nothing about how many times this one has been saved.',
    }),
    version: Type.Integer({
      description:
        'Which version of this resource it is, counted from its first. What a version is called.',
    }),
    created_at: Type.String({ format: 'date-time' }),
    created_by: Type.Optional(Type.String()),
  },
  { ref: 'ResourceVersion' },
)

export type ResourceVersion = Static<typeof ResourceVersionSchema>

export const ListableResourceSchema = Type.Object(
  {
    workspace_id: Type.Optional(Type.String()),
    path: Type.String(),
    description: Type.Optional(Type.String()),
    resource_type: Type.String(),
    value: Type.Optional(Type.Any()),
    is_oauth: Type.Boolean(),
    extra_perms: Type.Optional(Type.Record(Type.String(), Type.Boolean())),
    is_expired: Type.Optional(Type.Boolean()),
    refresh_error: Type.Optional(Type.String()),
    is_linked: Type.Boolean(),
    is_refreshed: Type.Boolean(),
    account: Type.Optional(Type.Number()),
    scopes: Type.Optional(
      Type.Array(Type.String(), {
        description: 'OAuth scopes the linked account was connected with',
      }),
    ),
    client: Type.Optional(
      Type.String({ description: 'OAuth client the linked account refreshes through' }),
    ),
    is_workspace_integration: Type.Optional(
      Type.Boolean({
        description: "The linked account was connected through the workspace's own OAuth app",
      }),
    ),
    created_by: Type.Optional(Type.String()),
    edited_at: Type.Optional(Type.String({ format: 'date-time' })),
    labels: Type.Optional(Type.Array(Type.String())),
    inherited_labels: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Labels inherited from the parent folder, computed at read time. Read-only — edit them on the folder.\n',
      }),
    ),
    ws_specific: Type.Optional(Type.Boolean()),
    draft_only: Type.Optional(
      Type.Boolean({
        description:
          'True when this row is a per-user draft with no deployed\nresource at the same path. Frontend renders a "Draft" badge.\n',
      }),
    ),
    is_draft: Type.Optional(
      Type.Boolean({
        description:
          'True when the authed user has a per-user draft at this path\n(over a deployed row or a synthesized draft-only row).\nFrontend appends a `*` to the displayed name.\n',
      }),
    ),
    agent_memory: Type.Optional(
      Type.Any({
        description:
          'For an `ai_agent` resource only, its `memory` setting: the one part\nof the value a listing returns, since it decides whether the agent\nkeeps a conversation.\n',
      }),
    ),
    draft_path: Type.Optional(
      Type.String({
        description:
          'On a draft-only row, the path its editor has staged when it\ndiffers from the storage path (e.g. a never-deployed item parked at\n`u/{user}/draft_{uuid}`).\n',
      }),
    ),
    grant_type: Type.Optional(
      Type.String({
        description:
          'The grant of the linked OAuth account: `client_credentials`\nconnects as the app, `authorization_code` as the user who\nconnected it.\n',
      }),
    ),
  },
  { ref: 'ListableResource' },
)

export type ListableResource = Static<typeof ListableResourceSchema>

export const ResourceTypeSchema = Type.Object(
  {
    workspace_id: Type.Optional(Type.String()),
    name: Type.String(),
    schema: Type.Optional(Type.Any()),
    description: Type.Optional(Type.String()),
    created_by: Type.Optional(Type.String()),
    edited_at: Type.Optional(Type.String({ format: 'date-time' })),
    format_extension: Type.Optional(Type.String()),
    is_fileset: Type.Optional(Type.Boolean()),
    display_name: Type.Optional(
      Type.String({
        description:
          'The name the product goes by, e.g. "Google Sheets" for gsheets. Absent where nobody named the type.',
      }),
    ),
  },
  { ref: 'ResourceType' },
)

export type ResourceType = Static<typeof ResourceTypeSchema>

export const EditResourceTypeSchema = Type.Object(
  {
    schema: Type.Optional(Type.Any()),
    description: Type.Optional(Type.String()),
    is_fileset: Type.Optional(Type.Boolean()),
    format_extension: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'File extension for a type whose value is one file rather than a set of fields. Omit to leave it unchanged; send null to clear it.',
        }),
        Type.Null(),
      ]),
    ),
    display_name: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The name the product goes by. Omit to leave it unchanged; send null to clear it.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'EditResourceType' },
)

export type EditResourceType = Static<typeof EditResourceTypeSchema>

export const TriggerHistoryEntrySchema = Type.Object(
  {
    id: Type.Integer(),
    trigger_kind: Type.String({ description: "'schedule' or a trigger type (http, kafka, ...)" }),
    path: Type.String(),
    operation: Type.Union([
      Type.Literal('create'),
      Type.Literal('update'),
      Type.Literal('delete'),
      Type.Literal('enable'),
      Type.Literal('disable'),
      Type.Literal('suspend'),
    ]),
    source: Type.Union(
      [Type.Literal('ui'), Type.Literal('cli'), Type.Literal('api'), Type.Literal('worker')],
      {
        description:
          'The kind of client the change came from. `worker` means the server disabled the trigger on its own after a failure.',
      },
    ),
    username: Type.Optional(
      Type.Union([
        Type.String({ description: 'Unset when the server acted on its own.' }),
        Type.Null(),
      ]),
    ),
    created_at: Type.String({ format: 'date-time' }),
    changes: Type.Optional(
      Type.Union([
        Type.Any({
          description:
            '{field: {old, new}} for the fields that actually changed. Unset for a delete.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'TriggerHistoryEntry' },
)

export type TriggerHistoryEntry = Static<typeof TriggerHistoryEntrySchema>

export const ScheduleSchema = Type.Object(
  {
    path: Type.String({
      description:
        'The unique Windmill path for this schedule. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`.',
    }),
    edited_by: Type.String({ description: 'Username of the last person who edited this schedule' }),
    edited_at: Type.String({ format: 'date-time', description: 'Timestamp of the last edit' }),
    schedule: Type.String({
      description:
        "Cron expression with 6 fields (seconds, minutes, hours, day of month, month, day of week). Example '0 0 12 * * *' for daily at noon",
    }),
    timezone: Type.String({
      description:
        "IANA timezone for the schedule (e.g., 'UTC', 'Europe/Paris', 'America/New_York')",
    }),
    enabled: Type.Boolean({
      description: 'Whether the schedule is currently active and will trigger jobs',
    }),
    script_path: Type.String({
      description: 'Path to the script or flow to execute when triggered',
    }),
    is_flow: Type.Boolean({
      description: 'True if script_path points to a flow, false if it points to a script',
    }),
    args: Type.Optional(Type.Union([ScriptArgsSchema, Type.Null()])),
    extra_perms: Type.Record(Type.String(), Type.Boolean(), {
      description: 'Additional permissions for this schedule',
    }),
    email: Type.String({
      description: 'Email of the user who owns this schedule, used for permissioned_as',
    }),
    permissioned_as: Type.String({
      description: "The user or group this schedule runs as (e.g., 'u/admin' or 'g/mygroup')",
    }),
    error: Type.Optional(
      Type.Union([
        Type.String({ description: 'Last error message if the schedule failed to trigger' }),
        Type.Null(),
      ]),
    ),
    on_failure: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Path to a script or flow to run when the scheduled job fails',
        }),
        Type.Null(),
      ]),
    ),
    on_failure_times: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'Number of consecutive failures before the on_failure handler is triggered (default 1)',
        }),
        Type.Null(),
      ]),
    ),
    on_failure_exact: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'If true, trigger on_failure handler only on exactly N failures, not on every failure after N',
        }),
        Type.Null(),
      ]),
    ),
    on_failure_extra_args: Type.Optional(Type.Union([ScriptArgsSchema, Type.Null()])),
    on_recovery: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Path to a script or flow to run when the schedule recovers after failures',
        }),
        Type.Null(),
      ]),
    ),
    on_recovery_times: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'Number of consecutive successes before the on_recovery handler is triggered (default 1)',
        }),
        Type.Null(),
      ]),
    ),
    on_recovery_extra_args: Type.Optional(Type.Union([ScriptArgsSchema, Type.Null()])),
    on_success: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Path to a script or flow to run after each successful execution',
        }),
        Type.Null(),
      ]),
    ),
    on_success_extra_args: Type.Optional(Type.Union([ScriptArgsSchema, Type.Null()])),
    ws_error_handler_muted: Type.Optional(
      Type.Boolean({
        description:
          "If true, the workspace-level error handler will not be triggered for this schedule's failures",
      }),
    ),
    retry: Type.Optional(Type.Union([RetrySchema, Type.Null()])),
    summary: Type.Optional(
      Type.Union([
        Type.String({ description: 'Short summary describing the purpose of this schedule' }),
        Type.Null(),
      ]),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({ description: 'Detailed description of what this schedule does' }),
        Type.Null(),
      ]),
    ),
    no_flow_overlap: Type.Optional(
      Type.Boolean({
        description:
          "If true, skip this schedule's execution if the previous run is still in progress (prevents concurrent runs)",
      }),
    ),
    tag: Type.Optional(
      Type.Union([
        Type.String({ description: 'Worker tag to route jobs to specific worker groups' }),
        Type.Null(),
      ]),
    ),
    paused_until: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'ISO 8601 datetime until which the schedule is paused. Schedule resumes automatically after this time',
        }),
        Type.Null(),
      ]),
    ),
    cron_version: Type.Optional(
      Type.Union([
        Type.String({
          description: "Cron parser version. Use 'v2' for extended syntax with additional features",
        }),
        Type.Null(),
      ]),
    ),
    dynamic_skip: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Path to a script that validates scheduled datetimes. Receives scheduled_for datetime and returns boolean to skip (true) or run (false)',
        }),
        Type.Null(),
      ]),
    ),
    labels: Type.Optional(Type.Array(Type.String(), { default: [] })),
    draft_only: Type.Optional(
      Type.Boolean({
        description:
          'True when this row is a per-user draft with no deployed\nschedule at the same path. Frontend renders a "Draft" badge.\n',
      }),
    ),
    is_draft: Type.Optional(
      Type.Boolean({
        description:
          'True when the authed user has a per-user draft at this path\n(over a deployed row or a synthesized draft-only row).\nFrontend appends a `*` to the displayed name.\n',
      }),
    ),
    inherited_labels: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Labels inherited from the parent folder, computed at read time. Read-only — edit them on the folder.\n',
      }),
    ),
  },
  { ref: 'Schedule' },
)

export type Schedule = Static<typeof ScheduleSchema>

export const ScheduleWJobsSchema = Type.Intersect(
  [
    ScheduleSchema,
    Type.Object({
      jobs: Type.Optional(
        Type.Array(
          Type.Object({ id: Type.String(), success: Type.Boolean(), duration_ms: Type.Number() }),
        ),
      ),
      late_run_streak: Type.Optional(
        Type.Integer({
          description:
            'runs in a row, up to the latest, that started or finished after the next occurrence was due, so that occurrence was missed',
        }),
      ),
      missed_occurrences: Type.Optional(
        Type.Integer({
          description:
            'occurrences missed by the latest streak of late runs, kept after it ends; a lower bound once a single late run misses 1000',
        }),
      ),
      last_missed_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description:
            'latest missed occurrence, kept after the schedule runs on time again; past 1000 misses in one late run, when the miss was detected, at most one period later',
        }),
      ),
    }),
  ],
  { ref: 'ScheduleWJobs' },
)

export type ScheduleWJobs = Static<typeof ScheduleWJobsSchema>

export const ErrorHandlerSchema = Type.Union(
  [
    Type.Literal('custom'),
    Type.Literal('slack'),
    Type.Literal('teams'),
    Type.Literal('email'),
    Type.Literal('instance_alerts'),
  ],
  { ref: 'ErrorHandler' },
)

export type ErrorHandler = Static<typeof ErrorHandlerSchema>

export const NewScheduleSchema = Type.Object(
  {
    path: Type.String({
      description:
        'The unique Windmill path for this schedule. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`.',
    }),
    schedule: Type.String({
      description:
        "Cron expression with 6 fields (seconds, minutes, hours, day of month, month, day of week). Example '0 0 12 * * *' for daily at noon",
    }),
    timezone: Type.String({
      description:
        "IANA timezone for the schedule (e.g., 'UTC', 'Europe/Paris', 'America/New_York')",
    }),
    script_path: Type.String({
      description: 'Path to the script or flow to execute when triggered',
    }),
    is_flow: Type.Boolean({
      description: 'True if script_path points to a flow, false if it points to a script',
    }),
    args: Type.Union([ScriptArgsSchema, Type.Null()]),
    enabled: Type.Optional(
      Type.Boolean({
        description: 'Whether the schedule is currently active and will trigger jobs',
      }),
    ),
    on_failure: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Path to a script or flow to run when the scheduled job fails',
        }),
        Type.Null(),
      ]),
    ),
    on_failure_times: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'Number of consecutive failures before the on_failure handler is triggered (default 1)',
        }),
        Type.Null(),
      ]),
    ),
    on_failure_exact: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'If true, trigger on_failure handler only on exactly N failures, not on every failure after N',
        }),
        Type.Null(),
      ]),
    ),
    on_failure_extra_args: Type.Optional(Type.Union([ScriptArgsSchema, Type.Null()])),
    on_recovery: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Path to a script or flow to run when the schedule recovers after failures',
        }),
        Type.Null(),
      ]),
    ),
    on_recovery_times: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'Number of consecutive successes before the on_recovery handler is triggered (default 1)',
        }),
        Type.Null(),
      ]),
    ),
    on_recovery_extra_args: Type.Optional(Type.Union([ScriptArgsSchema, Type.Null()])),
    on_success: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Path to a script or flow to run after each successful execution',
        }),
        Type.Null(),
      ]),
    ),
    on_success_extra_args: Type.Optional(Type.Union([ScriptArgsSchema, Type.Null()])),
    ws_error_handler_muted: Type.Optional(
      Type.Boolean({
        description:
          "If true, the workspace-level error handler will not be triggered for this schedule's failures",
      }),
    ),
    retry: Type.Optional(Type.Union([RetrySchema, Type.Null()])),
    no_flow_overlap: Type.Optional(
      Type.Boolean({
        description:
          "If true, skip this schedule's execution if the previous run is still in progress (prevents concurrent runs)",
      }),
    ),
    summary: Type.Optional(
      Type.Union([
        Type.String({ description: 'Short summary describing the purpose of this schedule' }),
        Type.Null(),
      ]),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({ description: 'Detailed description of what this schedule does' }),
        Type.Null(),
      ]),
    ),
    tag: Type.Optional(
      Type.Union([
        Type.String({ description: 'Worker tag to route jobs to specific worker groups' }),
        Type.Null(),
      ]),
    ),
    paused_until: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'ISO 8601 datetime until which the schedule is paused. Schedule resumes automatically after this time',
        }),
        Type.Null(),
      ]),
    ),
    cron_version: Type.Optional(
      Type.Union([
        Type.String({
          description: "Cron parser version. Use 'v2' for extended syntax with additional features",
        }),
        Type.Null(),
      ]),
    ),
    dynamic_skip: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Path to a script that validates scheduled datetimes. Receives scheduled_for datetime and returns boolean to skip (true) or run (false)',
        }),
        Type.Null(),
      ]),
    ),
    permissioned_as: Type.Optional(
      Type.String({
        description:
          'The user or group this schedule runs as. Used during deployment to preserve the original schedule owner.',
      }),
    ),
    preserve_permissioned_as: Type.Optional(
      Type.Boolean({
        description:
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
      }),
    ),
    labels: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'NewSchedule' },
)

export type NewSchedule = Static<typeof NewScheduleSchema>

export const EditScheduleSchema = Type.Object(
  {
    schedule: Type.String({
      description:
        "Cron expression with 6 fields (seconds, minutes, hours, day of month, month, day of week). Example '0 0 12 * * *' for daily at noon",
    }),
    timezone: Type.String({
      description:
        "IANA timezone for the schedule (e.g., 'UTC', 'Europe/Paris', 'America/New_York')",
    }),
    args: Type.Union([ScriptArgsSchema, Type.Null()]),
    on_failure: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Path to a script or flow to run when the scheduled job fails',
        }),
        Type.Null(),
      ]),
    ),
    on_failure_times: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'Number of consecutive failures before the on_failure handler is triggered (default 1)',
        }),
        Type.Null(),
      ]),
    ),
    on_failure_exact: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'If true, trigger on_failure handler only on exactly N failures, not on every failure after N',
        }),
        Type.Null(),
      ]),
    ),
    on_failure_extra_args: Type.Optional(Type.Union([ScriptArgsSchema, Type.Null()])),
    on_recovery: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Path to a script or flow to run when the schedule recovers after failures',
        }),
        Type.Null(),
      ]),
    ),
    on_recovery_times: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'Number of consecutive successes before the on_recovery handler is triggered (default 1)',
        }),
        Type.Null(),
      ]),
    ),
    on_recovery_extra_args: Type.Optional(Type.Union([ScriptArgsSchema, Type.Null()])),
    on_success: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Path to a script or flow to run after each successful execution',
        }),
        Type.Null(),
      ]),
    ),
    on_success_extra_args: Type.Optional(Type.Union([ScriptArgsSchema, Type.Null()])),
    ws_error_handler_muted: Type.Optional(
      Type.Boolean({
        description:
          "If true, the workspace-level error handler will not be triggered for this schedule's failures",
      }),
    ),
    retry: Type.Optional(Type.Union([RetrySchema, Type.Null()])),
    no_flow_overlap: Type.Optional(
      Type.Boolean({
        description:
          "If true, skip this schedule's execution if the previous run is still in progress (prevents concurrent runs)",
      }),
    ),
    summary: Type.Optional(
      Type.Union([
        Type.String({ description: 'Short summary describing the purpose of this schedule' }),
        Type.Null(),
      ]),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({ description: 'Detailed description of what this schedule does' }),
        Type.Null(),
      ]),
    ),
    tag: Type.Optional(
      Type.Union([
        Type.String({ description: 'Worker tag to route jobs to specific worker groups' }),
        Type.Null(),
      ]),
    ),
    paused_until: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'ISO 8601 datetime until which the schedule is paused. Schedule resumes automatically after this time',
        }),
        Type.Null(),
      ]),
    ),
    cron_version: Type.Optional(
      Type.Union([
        Type.String({
          description: "Cron parser version. Use 'v2' for extended syntax with additional features",
        }),
        Type.Null(),
      ]),
    ),
    dynamic_skip: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Path to a script that validates scheduled datetimes. Receives scheduled_for datetime and returns boolean to skip (true) or run (false)',
        }),
        Type.Null(),
      ]),
    ),
    permissioned_as: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "The user or group this schedule runs as (e.g., 'u/admin' or 'g/mygroup'). Only admins and wm_deployers can set this via preserve_permissioned_as.",
        }),
        Type.Null(),
      ]),
    ),
    preserve_permissioned_as: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            "If true and user is admin/wm_deployers, preserve the provided permissioned_as instead of using the deploying user's identity",
        }),
        Type.Null(),
      ]),
    ),
    labels: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'EditSchedule' },
)

export type EditSchedule = Static<typeof EditScheduleSchema>

export const TriggerModeSchema = Type.Union(
  [Type.Literal('enabled'), Type.Literal('disabled'), Type.Literal('suspended')],
  { ref: 'TriggerMode', description: 'job trigger mode' },
)

export type TriggerMode = Static<typeof TriggerModeSchema>

export const TriggerExtraPropertySchema = Type.Object(
  {
    path: Type.String({
      description:
        'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
    }),
    script_path: Type.String({
      description: 'Path to the script or flow to execute when triggered',
    }),
    permissioned_as: Type.String({
      description: 'The user or group this trigger runs as (permissioned_as)',
    }),
    extra_perms: Type.Record(Type.String(), Type.Boolean(), {
      description: 'Additional permissions for this trigger',
    }),
    workspace_id: Type.String({ description: 'The workspace this trigger belongs to' }),
    edited_by: Type.String({ description: 'Username of the last person who edited this trigger' }),
    edited_at: Type.String({ format: 'date-time', description: 'Timestamp of the last edit' }),
    is_flow: Type.Boolean({
      description: 'True if script_path points to a flow, false if it points to a script',
    }),
    mode: TriggerModeSchema,
    labels: Type.Optional(Type.Array(Type.String(), { default: [] })),
    draft_only: Type.Optional(
      Type.Boolean({
        description:
          'True when this row is a per-user draft with no deployed\ntrigger at the same path. Set by list endpoints when\n`include_draft_only=true` synthesizes the row from the\ndraft. Frontend renders a "Draft" badge.\n',
      }),
    ),
    is_draft: Type.Optional(
      Type.Boolean({
        description:
          'True when the authed user has a per-user draft at this path\n(over a deployed row or a synthesized draft-only row).\nFrontend appends a `*` to the displayed name.\n',
      }),
    ),
  },
  { ref: 'TriggerExtraProperty' },
)

export type TriggerExtraProperty = Static<typeof TriggerExtraPropertySchema>

export const AuthenticationMethodSchema = Type.Union(
  [
    Type.Literal('none'),
    Type.Literal('windmill'),
    Type.Literal('api_key'),
    Type.Literal('basic_http'),
    Type.Literal('custom_script'),
    Type.Literal('signature'),
  ],
  { ref: 'AuthenticationMethod' },
)

export type AuthenticationMethod = Static<typeof AuthenticationMethodSchema>

export const RunnableKindSchema = Type.Union([Type.Literal('script'), Type.Literal('flow')], {
  ref: 'RunnableKind',
})

export type RunnableKind = Static<typeof RunnableKindSchema>

export const OpenapiSpecFormatSchema = Type.Union([Type.Literal('yaml'), Type.Literal('json')], {
  ref: 'OpenapiSpecFormat',
})

export type OpenapiSpecFormat = Static<typeof OpenapiSpecFormatSchema>

export const OpenapiHttpRouteFiltersSchema = Type.Object(
  { folder_regex: Type.String(), path_regex: Type.String(), route_path_regex: Type.String() },
  { ref: 'OpenapiHttpRouteFilters' },
)

export type OpenapiHttpRouteFilters = Static<typeof OpenapiHttpRouteFiltersSchema>

export const WebhookFiltersSchema = Type.Object(
  {
    user_or_folder_regex: Type.Union([Type.Literal('*'), Type.Literal('u'), Type.Literal('f')]),
    user_or_folder_regex_value: Type.String(),
    path: Type.String(),
    runnable_kind: RunnableKindSchema,
  },
  { ref: 'WebhookFilters' },
)

export type WebhookFilters = Static<typeof WebhookFiltersSchema>

export const OpenapiV3InfoSchema = Type.Object(
  {
    title: Type.String(),
    version: Type.String(),
    description: Type.Optional(Type.String()),
    terms_of_service: Type.Optional(Type.String()),
    contact: Type.Optional(
      Type.Object({
        name: Type.Optional(Type.String()),
        url: Type.Optional(Type.String()),
        email: Type.Optional(Type.String()),
      }),
    ),
    license: Type.Optional(
      Type.Object({
        name: Type.String(),
        identifier: Type.Optional(Type.String()),
        url: Type.Optional(Type.String()),
      }),
    ),
  },
  { ref: 'OpenapiV3Info' },
)

export type OpenapiV3Info = Static<typeof OpenapiV3InfoSchema>

export const GenerateOpenapiSpecSchema = Type.Object(
  {
    info: Type.Optional(OpenapiV3InfoSchema),
    url: Type.Optional(Type.String()),
    openapi_spec_format: Type.Optional(OpenapiSpecFormatSchema),
    http_route_filters: Type.Optional(Type.Array(OpenapiHttpRouteFiltersSchema)),
    webhook_filters: Type.Optional(Type.Array(WebhookFiltersSchema)),
  },
  { ref: 'GenerateOpenapiSpec' },
)

export type GenerateOpenapiSpec = Static<typeof GenerateOpenapiSpecSchema>

export const HttpMethodSchema = Type.Union(
  [
    Type.Literal('get'),
    Type.Literal('post'),
    Type.Literal('put'),
    Type.Literal('delete'),
    Type.Literal('patch'),
  ],
  { ref: 'HttpMethod' },
)

export type HttpMethod = Static<typeof HttpMethodSchema>

export const HttpRequestTypeSchema = Type.Union(
  [Type.Literal('sync'), Type.Literal('async'), Type.Literal('sync_sse')],
  { ref: 'HttpRequestType' },
)

export type HttpRequestType = Static<typeof HttpRequestTypeSchema>

export const HttpTriggerSchema = TriggerExtraPropertySchema

export type HttpTrigger = Static<typeof HttpTriggerSchema>

export const NewHttpTriggerSchema = Type.Object(
  {
    path: Type.String({
      description:
        'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
    }),
    script_path: Type.String({
      description: 'Path to the script or flow to execute when triggered',
    }),
    route_path: Type.String({
      description:
        "The URL route path that will trigger this endpoint (e.g., 'api/myendpoint'). Must NOT start with a /.",
    }),
    workspaced_route: Type.Optional(
      Type.Boolean({ description: 'If true, the route includes the workspace ID in the path' }),
    ),
    summary: Type.Optional(
      Type.Union([
        Type.String({ description: 'Short summary describing the purpose of this trigger' }),
        Type.Null(),
      ]),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({ description: 'Detailed description of what this trigger does' }),
        Type.Null(),
      ]),
    ),
    static_asset_config: Type.Optional(
      Type.Union([
        Type.Object(
          {
            s3: Type.String({ description: 'S3 bucket path for static assets' }),
            storage: Type.Optional(Type.String({ description: 'Storage path for static assets' })),
            filename: Type.Optional(Type.String({ description: 'Filename for the static asset' })),
          },
          {
            description:
              'Configuration for serving static assets (s3 bucket, storage path, filename)',
          },
        ),
        Type.Null(),
      ]),
    ),
    is_flow: Type.Boolean({
      description: 'True if script_path points to a flow, false if it points to a script',
    }),
    http_method: HttpMethodSchema,
    authentication_resource_path: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Path to the resource containing authentication configuration (for api_key, basic_http, custom_script, signature methods)',
        }),
        Type.Null(),
      ]),
    ),
    is_async: Type.Optional(Type.Boolean({ description: 'Deprecated, use request_type instead' })),
    request_type: Type.Optional(HttpRequestTypeSchema),
    authentication_method: AuthenticationMethodSchema,
    is_static_website: Type.Boolean({
      description: 'If true, serves static files from S3/storage instead of running a script',
    }),
    wrap_body: Type.Optional(
      Type.Boolean({ description: "If true, wraps the request body in a 'body' parameter" }),
    ),
    mode: Type.Optional(TriggerModeSchema),
    raw_string: Type.Optional(
      Type.Boolean({
        description: 'If true, passes the request body as a raw string instead of parsing as JSON',
      }),
    ),
    allowed_origins: Type.Optional(
      Type.Union([
        Type.Array(Type.String({ maxLength: 256 }), {
          maxItems: 100,
          description:
            "Origins allowed to call this route cross-origin, matched against the request's Origin header (ignoring case) and echoed back on a match. When set, the list governs both the preflight and the response, overriding any Access-Control-Allow-Origin the runnable returns via wm_headers. Use ['*'] to opt out of any restriction, including the http_route_default_allowed_origins instance setting. An empty list is not a configuration and resolves exactly as null does. When null, the instance setting applies, or Access-Control-Allow-Origin: * if it is unset. Ignored on a static website, which has no authentication of its own and so hands out public files: restricting which browsers may read them protects nothing while breaking cross-origin webfonts and fetches. A single-file static asset is not exempt, since it can carry an authentication_method.",
        }),
        Type.Null(),
      ]),
    ),
    error_handler_path: Type.Optional(
      Type.String({
        description:
          'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
      }),
    ),
    error_handler_args: Type.Optional(ScriptArgsSchema),
    retry: Type.Optional(RetrySchema),
    permissioned_as: Type.Optional(
      Type.String({
        description:
          'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
      }),
    ),
    preserve_permissioned_as: Type.Optional(
      Type.Boolean({
        description:
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
      }),
    ),
    labels: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'NewHttpTrigger' },
)

export type NewHttpTrigger = Static<typeof NewHttpTriggerSchema>

export const EditHttpTriggerSchema = Type.Object(
  {
    path: Type.String({
      description:
        'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
    }),
    script_path: Type.String({
      description: 'Path to the script or flow to execute when triggered',
    }),
    route_path: Type.Optional(
      Type.String({
        description:
          "The URL route path that will trigger this endpoint (e.g., 'api/myendpoint'). Must NOT start with a /.",
      }),
    ),
    summary: Type.Optional(
      Type.Union([
        Type.String({ description: 'Short summary describing the purpose of this trigger' }),
        Type.Null(),
      ]),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({ description: 'Detailed description of what this trigger does' }),
        Type.Null(),
      ]),
    ),
    workspaced_route: Type.Optional(
      Type.Boolean({ description: 'If true, the route includes the workspace ID in the path' }),
    ),
    static_asset_config: Type.Optional(
      Type.Union([
        Type.Object(
          {
            s3: Type.String({ description: 'S3 bucket path for static assets' }),
            storage: Type.Optional(Type.String({ description: 'Storage path for static assets' })),
            filename: Type.Optional(Type.String({ description: 'Filename for the static asset' })),
          },
          {
            description:
              'Configuration for serving static assets (s3 bucket, storage path, filename)',
          },
        ),
        Type.Null(),
      ]),
    ),
    authentication_resource_path: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Path to the resource containing authentication configuration (for api_key, basic_http, custom_script, signature methods)',
        }),
        Type.Null(),
      ]),
    ),
    is_flow: Type.Boolean({
      description: 'True if script_path points to a flow, false if it points to a script',
    }),
    http_method: HttpMethodSchema,
    is_async: Type.Optional(Type.Boolean({ description: 'Deprecated, use request_type instead' })),
    request_type: Type.Optional(HttpRequestTypeSchema),
    authentication_method: AuthenticationMethodSchema,
    is_static_website: Type.Boolean({
      description: 'If true, serves static files from S3/storage instead of running a script',
    }),
    wrap_body: Type.Optional(
      Type.Boolean({ description: "If true, wraps the request body in a 'body' parameter" }),
    ),
    raw_string: Type.Optional(
      Type.Boolean({
        description: 'If true, passes the request body as a raw string instead of parsing as JSON',
      }),
    ),
    allowed_origins: Type.Optional(
      Type.Union([
        Type.Array(Type.String({ maxLength: 256 }), {
          maxItems: 100,
          description:
            "Origins allowed to call this route cross-origin, matched against the request's Origin header (ignoring case) and echoed back on a match. When set, the list governs both the preflight and the response, overriding any Access-Control-Allow-Origin the runnable returns via wm_headers. Use ['*'] to opt out of any restriction, including the http_route_default_allowed_origins instance setting. An empty list is not a configuration and resolves exactly as null does. When null, the instance setting applies, or Access-Control-Allow-Origin: * if it is unset. Ignored on a static website, which has no authentication of its own and so hands out public files: restricting which browsers may read them protects nothing while breaking cross-origin webfonts and fetches. A single-file static asset is not exempt, since it can carry an authentication_method.",
        }),
        Type.Null(),
      ]),
    ),
    error_handler_path: Type.Optional(
      Type.String({
        description:
          'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
      }),
    ),
    error_handler_args: Type.Optional(ScriptArgsSchema),
    retry: Type.Optional(RetrySchema),
    permissioned_as: Type.Optional(
      Type.String({
        description:
          'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
      }),
    ),
    preserve_permissioned_as: Type.Optional(
      Type.Boolean({
        description:
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
      }),
    ),
    labels: Type.Optional(Type.Array(Type.String())),
    kind: Type.Unknown(),
  },
  { ref: 'EditHttpTrigger' },
)

export type EditHttpTrigger = Static<typeof EditHttpTriggerSchema>

export const TriggersCountSchema = Type.Object(
  {
    primary_schedule: Type.Optional(Type.Object({ schedule: Type.Optional(Type.String()) })),
    schedule_count: Type.Optional(Type.Number()),
    http_routes_count: Type.Optional(Type.Number()),
    webhook_count: Type.Optional(Type.Number()),
    email_count: Type.Optional(Type.Number()),
    default_email_count: Type.Optional(Type.Number()),
    websocket_count: Type.Optional(Type.Number()),
    postgres_count: Type.Optional(Type.Number()),
    kafka_count: Type.Optional(Type.Number()),
    nats_count: Type.Optional(Type.Number()),
    mqtt_count: Type.Optional(Type.Number()),
    amqp_count: Type.Optional(Type.Number()),
    gcp_count: Type.Optional(Type.Number()),
    azure_count: Type.Optional(Type.Number()),
    sqs_count: Type.Optional(Type.Number()),
    nextcloud_count: Type.Optional(Type.Number()),
    google_count: Type.Optional(Type.Number()),
    github_count: Type.Optional(Type.Number()),
  },
  { ref: 'TriggersCount' },
)

export type TriggersCount = Static<typeof TriggersCountSchema>

export const WebsocketHeartbeatSchema = Type.Object(
  {
    interval_secs: Type.Integer({
      minimum: 1,
      description: 'Interval in seconds between heartbeat messages',
    }),
    message: Type.String({
      description:
        'Message to send as heartbeat. Use {{state}} as a placeholder for a value extracted from incoming messages (see state_field).',
    }),
    state_field: Type.Optional(
      Type.String({
        description:
          'Optional. Top-level JSON field to extract from incoming messages. The extracted value replaces {{state}} in the heartbeat message.',
      }),
    ),
  },
  { ref: 'WebsocketHeartbeat' },
)

export type WebsocketHeartbeat = Static<typeof WebsocketHeartbeatSchema>

export const TriggerFilterSchema = Type.Cyclic(
  {
    TriggerFilterSchema: Type.Union(
      [
        Type.Object({ key: Type.String(), value: Type.Any() }),
        Type.Object({
          path: Type.String({
            description: 'Dotted path into nested objects, e.g. `a.b.c`. Does not traverse arrays.',
          }),
          value: Type.Any(),
        }),
        Type.Object({ any_of: Type.Array(Type.Ref('TriggerFilterSchema')) }),
        Type.Object({ all_of: Type.Array(Type.Ref('TriggerFilterSchema')) }),
        Type.Object({ none_of: Type.Array(Type.Ref('TriggerFilterSchema')) }),
      ],
      {
        description:
          'Either a leaf filter, matching a field of the message (parsed as JSON) against a value by equality (or superset, when the value is an object or array) — addressed by `key` for a top-level field or `path` for a dotted path into nested objects — or a group nesting sub-filters under a boolean operator (`none_of` matches when none of its sub-filters do).\n',
      },
    ),
  },
  'TriggerFilterSchema',
  { ref: 'TriggerFilter' },
)

export type TriggerFilter = Static<typeof TriggerFilterSchema>

export const WebsocketTriggerInitialMessageSchema = Type.Union(
  [
    Type.Object({ raw_message: Type.String() }),
    Type.Object({
      runnable_result: Type.Object({
        path: Type.String(),
        args: ScriptArgsSchema,
        is_flow: Type.Boolean(),
      }),
    }),
  ],
  { ref: 'WebsocketTriggerInitialMessage' },
)

export type WebsocketTriggerInitialMessage = Static<typeof WebsocketTriggerInitialMessageSchema>

export const WebsocketTriggerSchema = TriggerExtraPropertySchema

export type WebsocketTrigger = Static<typeof WebsocketTriggerSchema>

export const NewWebsocketTriggerSchema = Type.Object(
  {
    path: Type.String({
      description:
        'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
    }),
    script_path: Type.String({
      description: 'Path to the script or flow to execute when a message is received',
    }),
    is_flow: Type.Boolean({
      description: 'True if script_path points to a flow, false if it points to a script',
    }),
    url: Type.String({
      description:
        'The WebSocket URL to connect to (can be a static URL or computed by a runnable)',
    }),
    mode: Type.Optional(TriggerModeSchema),
    filters: Type.Array(TriggerFilterSchema, {
      description:
        'Filters to match incoming messages (only matching messages trigger the script). Each entry is either a leaf `{key, value}` (top-level field) or `{path, value}` (dotted path into nested objects), or a group `{any_of: [...]}` / `{all_of: [...]}` / `{none_of: [...]}` nesting more entries. Entries at the top level are combined with `filter_logic`.',
    }),
    filter_logic: Type.Optional(
      Type.Union([Type.Literal('and'), Type.Literal('or')], {
        description:
          "Logic to apply when evaluating the top-level filters. 'and' requires all of them to match, 'or' requires any of them to match. Nested `any_of`/`all_of`/`none_of` groups carry their own logic.",
        default: 'and',
      }),
    ),
    run_on_filter_error: Type.Optional(
      Type.Boolean({
        description:
          'Whether a message the filters cannot read (not UTF-8, or not JSON) still runs the target, as if the trigger had no filters. A preprocessor then finds the reason in `event.filter_error`. When false, such a message is skipped.',
        default: false,
      }),
    ),
    initial_messages: Type.Optional(
      Type.Union([
        Type.Array(WebsocketTriggerInitialMessageSchema, {
          description:
            'Messages to send immediately after connecting (can be raw strings or computed by runnables)',
        }),
        Type.Null(),
      ]),
    ),
    url_runnable_args: Type.Optional(Type.Union([ScriptArgsSchema, Type.Null()])),
    can_return_message: Type.Boolean({
      description: 'If true, the script can return a message to send back through the WebSocket',
    }),
    can_return_error_result: Type.Boolean({
      description: 'If true, error results are sent back through the WebSocket',
    }),
    heartbeat: Type.Optional(Type.Union([WebsocketHeartbeatSchema, Type.Null()])),
    error_handler_path: Type.Optional(
      Type.String({
        description:
          'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
      }),
    ),
    error_handler_args: Type.Optional(ScriptArgsSchema),
    retry: Type.Optional(RetrySchema),
    permissioned_as: Type.Optional(
      Type.String({
        description:
          'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
      }),
    ),
    preserve_permissioned_as: Type.Optional(
      Type.Boolean({
        description:
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
      }),
    ),
    labels: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'NewWebsocketTrigger' },
)

export type NewWebsocketTrigger = Static<typeof NewWebsocketTriggerSchema>

export const EditWebsocketTriggerSchema = Type.Object(
  {
    url: Type.String({
      description:
        'The WebSocket URL to connect to (can be a static URL or computed by a runnable)',
    }),
    path: Type.String({
      description:
        'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
    }),
    script_path: Type.String({
      description: 'Path to the script or flow to execute when a message is received',
    }),
    is_flow: Type.Boolean({
      description: 'True if script_path points to a flow, false if it points to a script',
    }),
    filters: Type.Array(TriggerFilterSchema, {
      description:
        'Filters to match incoming messages (only matching messages trigger the script). Each entry is either a leaf `{key, value}` (top-level field) or `{path, value}` (dotted path into nested objects), or a group `{any_of: [...]}` / `{all_of: [...]}` / `{none_of: [...]}` nesting more entries. Entries at the top level are combined with `filter_logic`.',
    }),
    filter_logic: Type.Optional(
      Type.Union([Type.Literal('and'), Type.Literal('or')], {
        description:
          "Logic to apply when evaluating the top-level filters. 'and' requires all of them to match, 'or' requires any of them to match. Nested `any_of`/`all_of`/`none_of` groups carry their own logic.",
        default: 'and',
      }),
    ),
    run_on_filter_error: Type.Optional(
      Type.Boolean({
        description:
          'Whether a message the filters cannot read (not UTF-8, or not JSON) still runs the target, as if the trigger had no filters. A preprocessor then finds the reason in `event.filter_error`. When false, such a message is skipped.',
        default: false,
      }),
    ),
    initial_messages: Type.Optional(
      Type.Union([
        Type.Array(WebsocketTriggerInitialMessageSchema, {
          description:
            'Messages to send immediately after connecting (can be raw strings or computed by runnables)',
        }),
        Type.Null(),
      ]),
    ),
    url_runnable_args: Type.Optional(Type.Union([ScriptArgsSchema, Type.Null()])),
    can_return_message: Type.Boolean({
      description: 'If true, the script can return a message to send back through the WebSocket',
    }),
    can_return_error_result: Type.Boolean({
      description: 'If true, error results are sent back through the WebSocket',
    }),
    heartbeat: Type.Optional(Type.Union([WebsocketHeartbeatSchema, Type.Null()])),
    error_handler_path: Type.Optional(
      Type.String({
        description:
          'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
      }),
    ),
    error_handler_args: Type.Optional(ScriptArgsSchema),
    retry: Type.Optional(RetrySchema),
    permissioned_as: Type.Optional(
      Type.String({
        description:
          'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
      }),
    ),
    preserve_permissioned_as: Type.Optional(
      Type.Boolean({
        description:
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
      }),
    ),
    labels: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'EditWebsocketTrigger' },
)

export type EditWebsocketTrigger = Static<typeof EditWebsocketTriggerSchema>

export const MqttQoSSchema = Type.Union(
  [Type.Literal('qos0'), Type.Literal('qos1'), Type.Literal('qos2')],
  { ref: 'MqttQoS' },
)

export type MqttQoS = Static<typeof MqttQoSSchema>

export const MqttV3ConfigSchema = Type.Object(
  { clean_session: Type.Optional(Type.Boolean()) },
  { ref: 'MqttV3Config' },
)

export type MqttV3Config = Static<typeof MqttV3ConfigSchema>

export const MqttV5ConfigSchema = Type.Object(
  {
    clean_start: Type.Optional(Type.Boolean()),
    topic_alias_maximum: Type.Optional(Type.Number()),
    session_expiry_interval: Type.Optional(Type.Number()),
  },
  { ref: 'MqttV5Config' },
)

export type MqttV5Config = Static<typeof MqttV5ConfigSchema>

export const MqttSubscribeTopicSchema = Type.Object(
  { qos: MqttQoSSchema, topic: Type.String() },
  { ref: 'MqttSubscribeTopic' },
)

export type MqttSubscribeTopic = Static<typeof MqttSubscribeTopicSchema>

export const MqttClientVersionSchema = Type.Union([Type.Literal('v3'), Type.Literal('v5')], {
  ref: 'MqttClientVersion',
})

export type MqttClientVersion = Static<typeof MqttClientVersionSchema>

export const MqttTriggerSchema = TriggerExtraPropertySchema

export type MqttTrigger = Static<typeof MqttTriggerSchema>

export const NewMqttTriggerSchema = Type.Object(
  {
    mqtt_resource_path: Type.String({
      description: 'Path to the MQTT resource containing broker connection configuration',
    }),
    subscribe_topics: Type.Array(MqttSubscribeTopicSchema, {
      description: 'Array of MQTT topics to subscribe to, each with topic name and QoS level',
    }),
    client_id: Type.Optional(
      Type.Union([Type.String({ description: 'MQTT client ID for this connection' }), Type.Null()]),
    ),
    v3_config: Type.Optional(Type.Union([MqttV3ConfigSchema, Type.Null()])),
    v5_config: Type.Optional(Type.Union([MqttV5ConfigSchema, Type.Null()])),
    client_version: Type.Optional(Type.Union([MqttClientVersionSchema, Type.Null()])),
    path: Type.String({
      description:
        'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
    }),
    script_path: Type.String({
      description: 'Path to the script or flow to execute when a message is received',
    }),
    is_flow: Type.Boolean({
      description: 'True if script_path points to a flow, false if it points to a script',
    }),
    mode: Type.Optional(TriggerModeSchema),
    error_handler_path: Type.Optional(
      Type.String({
        description:
          'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
      }),
    ),
    error_handler_args: Type.Optional(ScriptArgsSchema),
    retry: Type.Optional(RetrySchema),
    permissioned_as: Type.Optional(
      Type.String({
        description:
          'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
      }),
    ),
    preserve_permissioned_as: Type.Optional(
      Type.Boolean({
        description:
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
      }),
    ),
    labels: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'NewMqttTrigger' },
)

export type NewMqttTrigger = Static<typeof NewMqttTriggerSchema>

export const EditMqttTriggerSchema = Type.Object(
  {
    mqtt_resource_path: Type.String({
      description: 'Path to the MQTT resource containing broker connection configuration',
    }),
    subscribe_topics: Type.Array(MqttSubscribeTopicSchema, {
      description: 'Array of MQTT topics to subscribe to, each with topic name and QoS level',
    }),
    client_id: Type.Optional(
      Type.Union([Type.String({ description: 'MQTT client ID for this connection' }), Type.Null()]),
    ),
    v3_config: Type.Optional(Type.Union([MqttV3ConfigSchema, Type.Null()])),
    v5_config: Type.Optional(Type.Union([MqttV5ConfigSchema, Type.Null()])),
    client_version: Type.Optional(Type.Union([MqttClientVersionSchema, Type.Null()])),
    path: Type.String({
      description:
        'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
    }),
    script_path: Type.String({
      description: 'Path to the script or flow to execute when a message is received',
    }),
    is_flow: Type.Boolean({
      description: 'True if script_path points to a flow, false if it points to a script',
    }),
    mode: Type.Optional(TriggerModeSchema),
    error_handler_path: Type.Optional(
      Type.String({
        description:
          'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
      }),
    ),
    error_handler_args: Type.Optional(ScriptArgsSchema),
    retry: Type.Optional(RetrySchema),
    permissioned_as: Type.Optional(
      Type.String({
        description:
          'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
      }),
    ),
    preserve_permissioned_as: Type.Optional(
      Type.Boolean({
        description:
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
      }),
    ),
    labels: Type.Optional(Type.Array(Type.String())),
    enabled: Type.Unknown(),
  },
  { ref: 'EditMqttTrigger' },
)

export type EditMqttTrigger = Static<typeof EditMqttTriggerSchema>

export const AmqpExchangeSchema = Type.Object(
  {
    exchange_name: Type.String({
      description: 'Name of the exchange to bind the consumed queue to',
    }),
    routing_keys: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Routing keys used to bind the queue to the exchange',
      }),
    ),
  },
  { ref: 'AmqpExchange' },
)

export type AmqpExchange = Static<typeof AmqpExchangeSchema>

export const AmqpOptionsSchema = Type.Object(
  {
    declare_queue: Type.Optional(
      Type.Boolean({
        description:
          'Declare the queue (durable) before consuming; when false the queue is declared passively and must already exist',
      }),
    ),
    prefetch_count: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 65535,
        description:
          'Maximum number of unacknowledged messages the broker delivers at once (1-65535)',
      }),
    ),
  },
  { ref: 'AmqpOptions' },
)

export type AmqpOptions = Static<typeof AmqpOptionsSchema>

export const AmqpTriggerSchema = TriggerExtraPropertySchema

export type AmqpTrigger = Static<typeof AmqpTriggerSchema>

export const NewAmqpTriggerSchema = Type.Object(
  {
    amqp_resource_path: Type.String({
      description: 'Path to the AMQP resource containing broker connection configuration',
    }),
    queue_name: Type.String({ description: 'Name of the queue to consume messages from' }),
    exchange: Type.Optional(Type.Union([AmqpExchangeSchema, Type.Null()])),
    options: Type.Optional(Type.Union([AmqpOptionsSchema, Type.Null()])),
    path: Type.String({
      description:
        'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`.',
    }),
    script_path: Type.String({
      description: 'Path to the script or flow to execute when a message is received',
    }),
    is_flow: Type.Boolean({
      description: 'True if script_path points to a flow, false if it points to a script',
    }),
    mode: Type.Optional(TriggerModeSchema),
    error_handler_path: Type.Optional(
      Type.String({
        description:
          'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
      }),
    ),
    error_handler_args: Type.Optional(ScriptArgsSchema),
    retry: Type.Optional(RetrySchema),
    permissioned_as: Type.Optional(
      Type.String({
        description:
          'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
      }),
    ),
    preserve_permissioned_as: Type.Optional(
      Type.Boolean({
        description:
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
      }),
    ),
    labels: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'NewAmqpTrigger' },
)

export type NewAmqpTrigger = Static<typeof NewAmqpTriggerSchema>

export const EditAmqpTriggerSchema = Type.Object(
  {
    amqp_resource_path: Type.String({
      description: 'Path to the AMQP resource containing broker connection configuration',
    }),
    queue_name: Type.String({ description: 'Name of the queue to consume messages from' }),
    exchange: Type.Optional(Type.Union([AmqpExchangeSchema, Type.Null()])),
    options: Type.Optional(Type.Union([AmqpOptionsSchema, Type.Null()])),
    path: Type.String({
      description:
        'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`.',
    }),
    script_path: Type.String({
      description: 'Path to the script or flow to execute when a message is received',
    }),
    is_flow: Type.Boolean({
      description: 'True if script_path points to a flow, false if it points to a script',
    }),
    mode: Type.Optional(TriggerModeSchema),
    error_handler_path: Type.Optional(
      Type.String({
        description:
          'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
      }),
    ),
    error_handler_args: Type.Optional(ScriptArgsSchema),
    retry: Type.Optional(RetrySchema),
    permissioned_as: Type.Optional(
      Type.String({
        description:
          'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
      }),
    ),
    preserve_permissioned_as: Type.Optional(
      Type.Boolean({
        description:
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
      }),
    ),
    labels: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'EditAmqpTrigger' },
)

export type EditAmqpTrigger = Static<typeof EditAmqpTriggerSchema>

export const DeliveryTypeSchema = Type.Union([Type.Literal('push'), Type.Literal('pull')], {
  ref: 'DeliveryType',
  description:
    "Delivery mode for messages. 'push' for HTTP push delivery where messages are sent to a webhook endpoint, 'pull' for polling where the trigger actively fetches messages.",
})

export type DeliveryType = Static<typeof DeliveryTypeSchema>

export const PushConfigSchema = Type.Object(
  {
    audience: Type.Optional(
      Type.String({
        description: 'The audience claim for OIDC tokens used in push authentication.',
      }),
    ),
    authenticate: Type.Boolean({
      description: 'If true, push messages will include OIDC authentication tokens.',
    }),
    base_endpoint: Type.Unknown(),
  },
  { ref: 'PushConfig', description: 'Configuration for push delivery mode.' },
)

export type PushConfig = Static<typeof PushConfigSchema>

export const SubscriptionModeSchema = Type.Union(
  [Type.Literal('existing'), Type.Literal('create_update')],
  {
    ref: 'SubscriptionMode',
    description:
      "The mode of subscription. 'existing' means using an existing GCP subscription, while 'create_update' involves creating or updating a new subscription.",
  },
)

export type SubscriptionMode = Static<typeof SubscriptionModeSchema>

export const GcpTriggerSchema = TriggerExtraPropertySchema

export type GcpTrigger = Static<typeof GcpTriggerSchema>

export const GcpTriggerDataSchema = Type.Object(
  {
    gcp_resource_path: Type.Optional(
      Type.String({
        description:
          "Path to the GCP resource containing service account credentials for authentication. Omit to authenticate with the instance's application default credentials, which only workspace admins may select.",
      }),
    ),
    project_id: Type.Optional(
      Type.String({
        description:
          'GCP project the client operates in. Defaults to the project of the credentials. Topics and subscriptions given as fully qualified names are reached whatever it is.',
      }),
    ),
    subscription_mode: SubscriptionModeSchema,
    topic_id: Type.String({
      description:
        'Google Cloud Pub/Sub topic ID to subscribe to. Accepts a bare ID or a fully qualified name (projects/<project>/topics/<id>).',
    }),
    subscription_id: Type.Optional(
      Type.String({
        description:
          'Google Cloud Pub/Sub subscription ID. Accepts a bare ID or a fully qualified name (projects/<project>/subscriptions/<id>).',
      }),
    ),
    base_endpoint: Type.Optional(
      Type.String({ description: 'Base URL for push delivery endpoint.' }),
    ),
    delivery_type: Type.Optional(DeliveryTypeSchema),
    delivery_config: Type.Optional(Type.Union([PushConfigSchema, Type.Null()])),
    path: Type.String({
      description:
        'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
    }),
    script_path: Type.String({
      description: 'Path to the script or flow to execute when a message is received.',
    }),
    is_flow: Type.Boolean({
      description: 'True if script_path points to a flow, false if it points to a script.',
    }),
    mode: Type.Optional(TriggerModeSchema),
    auto_acknowledge_msg: Type.Optional(
      Type.Boolean({
        description: 'If true, automatically acknowledge messages after processing.',
      }),
    ),
    ack_deadline: Type.Optional(
      Type.Integer({
        minimum: 10,
        maximum: 600,
        description:
          "Time in seconds within which the message must be acknowledged. If not provided, defaults to the subscription's acknowledgment deadline (600 seconds).",
      }),
    ),
    error_handler_path: Type.Optional(
      Type.String({ description: 'Path to a script or flow to run when the triggered job fails.' }),
    ),
    error_handler_args: Type.Optional(ScriptArgsSchema),
    retry: Type.Optional(RetrySchema),
    permissioned_as: Type.Optional(
      Type.String({
        description:
          'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
      }),
    ),
    preserve_permissioned_as: Type.Optional(
      Type.Boolean({
        description:
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
      }),
    ),
    labels: Type.Optional(Type.Array(Type.String())),
  },
  {
    ref: 'GcpTriggerData',
    description: 'Data for creating or updating a Google Cloud Pub/Sub trigger.',
  },
)

export type GcpTriggerData = Static<typeof GcpTriggerDataSchema>

export const GetAllTopicSubscriptionSchema = Type.Object(
  { topic_id: Type.String(), project_id: Type.Optional(Type.String()) },
  { ref: 'GetAllTopicSubscription' },
)

export type GetAllTopicSubscription = Static<typeof GetAllTopicSubscriptionSchema>

export const DeleteGcpSubscriptionSchema = Type.Object(
  { subscription_id: Type.String(), project_id: Type.Optional(Type.String()) },
  { ref: 'DeleteGcpSubscription' },
)

export type DeleteGcpSubscription = Static<typeof DeleteGcpSubscriptionSchema>

export const AzureModeSchema = Type.Union(
  [Type.Literal('basic_push'), Type.Literal('namespace_push'), Type.Literal('namespace_pull')],
  { ref: 'AzureMode', description: 'Azure Event Grid trigger mode.' },
)

export type AzureMode = Static<typeof AzureModeSchema>

export const AzureArmResourceSchema = Type.Object(
  {
    id: Type.String(),
    name: Type.String(),
    location: Type.Optional(Type.String()),
    type: Type.String(),
  },
  { ref: 'AzureArmResource', description: 'An ARM resource the service principal can see.' },
)

export type AzureArmResource = Static<typeof AzureArmResourceSchema>

export const AzureDeleteSubscriptionSchema = Type.Object(
  {
    azure_mode: AzureModeSchema,
    scope_resource_id: Type.String(),
    topic_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    subscription_name: Type.String(),
  },
  { ref: 'AzureDeleteSubscription' },
)

export type AzureDeleteSubscription = Static<typeof AzureDeleteSubscriptionSchema>

export const AzureTriggerSchema = TriggerExtraPropertySchema

export type AzureTrigger = Static<typeof AzureTriggerSchema>

export const AzureTriggerDataSchema = Type.Object(
  {
    azure_resource_path: Type.String(),
    azure_mode: AzureModeSchema,
    scope_resource_id: Type.String(),
    topic_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    subscription_name: Type.String(),
    base_endpoint: Type.Optional(
      Type.String({ description: 'Base URL for push delivery endpoints (push modes only).' }),
    ),
    event_type_filters: Type.Optional(Type.Array(Type.String())),
    path: Type.String({
      description:
        'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
    }),
    script_path: Type.String(),
    is_flow: Type.Boolean(),
    mode: Type.Optional(TriggerModeSchema),
    error_handler_path: Type.Optional(Type.String()),
    error_handler_args: Type.Optional(ScriptArgsSchema),
    retry: Type.Optional(RetrySchema),
    permissioned_as: Type.Optional(Type.String()),
    preserve_permissioned_as: Type.Optional(Type.Boolean()),
    labels: Type.Optional(Type.Array(Type.String())),
  },
  {
    ref: 'AzureTriggerData',
    description: 'Data for creating or updating an Azure Event Grid trigger.',
  },
)

export type AzureTriggerData = Static<typeof AzureTriggerDataSchema>

export const TestAzureConnectionSchema = Type.Object(
  { azure_resource_path: Type.String() },
  { ref: 'TestAzureConnection' },
)

export type TestAzureConnection = Static<typeof TestAzureConnectionSchema>

export const AzureListTopicsSchema = Type.Object(
  { scope_resource_id: Type.String() },
  { ref: 'AzureListTopics' },
)

export type AzureListTopics = Static<typeof AzureListTopicsSchema>

export const AzureListSubscriptionsSchema = Type.Object(
  { scope_resource_id: Type.String(), topic_name: Type.String() },
  { ref: 'AzureListSubscriptions' },
)

export type AzureListSubscriptions = Static<typeof AzureListSubscriptionsSchema>

export const AwsAuthResourceTypeSchema = Type.Union(
  [Type.Literal('oidc'), Type.Literal('credentials')],
  { ref: 'AwsAuthResourceType' },
)

export type AwsAuthResourceType = Static<typeof AwsAuthResourceTypeSchema>

export const SqsTriggerSchema = TriggerExtraPropertySchema

export type SqsTrigger = Static<typeof SqsTriggerSchema>

export const LoggedWizardStatusSchema = Type.Union(
  [Type.Literal('OK'), Type.Literal('SKIP'), Type.Literal('FAIL')],
  { ref: 'LoggedWizardStatus' },
)

export type LoggedWizardStatus = Static<typeof LoggedWizardStatusSchema>

export const CustomInstanceDbLogsSchema = Type.Object(
  {
    super_admin: Type.Optional(LoggedWizardStatusSchema),
    database_credentials: Type.Optional(LoggedWizardStatusSchema),
    valid_dbname: Type.Optional(LoggedWizardStatusSchema),
    created_database: Type.Optional(LoggedWizardStatusSchema),
    db_connect: Type.Optional(LoggedWizardStatusSchema),
    grant_permissions: Type.Optional(LoggedWizardStatusSchema),
    replication_user: Type.Optional(LoggedWizardStatusSchema),
    replication_user_error: Type.Optional(Type.String()),
    user_connect: Type.Optional(LoggedWizardStatusSchema),
  },
  { ref: 'CustomInstanceDbLogs' },
)

export type CustomInstanceDbLogs = Static<typeof CustomInstanceDbLogsSchema>

export const CustomInstanceDbTagSchema = Type.Union(
  [Type.Literal('ducklake'), Type.Literal('datatable')],
  { ref: 'CustomInstanceDbTag' },
)

export type CustomInstanceDbTag = Static<typeof CustomInstanceDbTagSchema>

export const ExternalInstancePgSetupStepSchema = Type.Object(
  {
    name: Type.String(),
    status: Type.Union([Type.Literal('ok'), Type.Literal('warning'), Type.Literal('error')]),
    message: Type.String(),
  },
  { ref: 'ExternalInstancePgSetupStep' },
)

export type ExternalInstancePgSetupStep = Static<typeof ExternalInstancePgSetupStepSchema>

export const ExternalInstancePgSetupReportSchema = Type.Object(
  {
    success: Type.Boolean({ description: 'no step failed; warnings leave it true' }),
    finished_at: Type.String({ format: 'date-time' }),
    steps: Type.Array(ExternalInstancePgSetupStepSchema),
  },
  { ref: 'ExternalInstancePgSetupReport' },
)

export type ExternalInstancePgSetupReport = Static<typeof ExternalInstancePgSetupReportSchema>

export const ExternalInstancePgStatusSchema = Type.Object(
  {
    configured: Type.Boolean(),
    database_count: Type.Integer(),
    last_setup: Type.Optional(ExternalInstancePgSetupReportSchema),
  },
  { ref: 'ExternalInstancePgStatus' },
)

export type ExternalInstancePgStatus = Static<typeof ExternalInstancePgStatusSchema>

export const DatatableRoleClusterSchema = Type.Union(
  [Type.Literal('instance'), Type.Literal('external_instance')],
  {
    ref: 'DatatableRoleCluster',
    description:
      "The Windmill-managed Postgres cluster a data table role is a login on: Windmill's own (behind `instance` data tables) or the external instance cluster (behind `external_instance` ones). Defaults to `instance`.",
  },
)

export type DatatableRoleCluster = Static<typeof DatatableRoleClusterSchema>

export const InstanceDatatableRoleSchema = Type.Object(
  {
    id: Type.String(),
    name: Type.String(),
    enabled: Type.Boolean(),
    cluster: DatatableRoleClusterSchema,
    in_use: Type.Optional(
      Type.Boolean({
        description:
          "Whether any data table, in any workspace, lets someone connect as this role. Only set in a data table's available_roles.",
      }),
    ),
  },
  { ref: 'InstanceDatatableRole' },
)

export type InstanceDatatableRole = Static<typeof InstanceDatatableRoleSchema>

export const DatatableRoleTenantsSchema = Type.Object(
  { id: Type.String(), name: Type.Optional(Type.String()), tenants: Type.Array(Type.String()) },
  { ref: 'DatatableRoleTenants' },
)

export type DatatableRoleTenants = Static<typeof DatatableRoleTenantsSchema>

export const DatatablePermissionsSchema = Type.Object(
  {
    supported: Type.Boolean({
      description:
        "Whether this data table can be put under roles at all. Only one on a database Windmill manages can: a role is a login on that database's cluster.",
    }),
    cluster: Type.Optional(DatatableRoleClusterSchema),
    permissioned: Type.Boolean(),
    default_role: Type.String({
      description: 'A role id, `admin`, or `$none` when the data table has no default role.',
    }),
    roles: Type.Array(DatatableRoleTenantsSchema),
    governing_workspace_id: Type.Optional(Type.String()),
    clone_of: Type.Optional(
      Type.Object(
        { workspace_id: Type.String(), datatable: Type.String() },
        { description: 'for a clone, the data table whose roles it takes' },
      ),
    ),
    editable: Type.Boolean(),
    available_roles: Type.Array(InstanceDatatableRoleSchema),
    ungoverned_reachers: Type.Optional(
      Type.Array(Type.Object({ workspace_id: Type.String(), datatable: Type.String() })),
    ),
  },
  { ref: 'DatatablePermissions' },
)

export type DatatablePermissions = Static<typeof DatatablePermissionsSchema>

export const AclTargetDatabaseSchema = Type.Object(
  { kind: Type.Literal('database') },
  { ref: 'AclTargetDatabase' },
)

export type AclTargetDatabase = Static<typeof AclTargetDatabaseSchema>

export const AclTargetSchemaSchema = Type.Object(
  { kind: Type.Literal('schema'), schema: Type.String() },
  { ref: 'AclTargetSchema' },
)

export type AclTargetSchema = Static<typeof AclTargetSchemaSchema>

export const AclTargetTableSchema = Type.Object(
  { kind: Type.Literal('table'), schema: Type.String(), table: Type.String() },
  { ref: 'AclTargetTable' },
)

export type AclTargetTable = Static<typeof AclTargetTableSchema>

export const AclTargetSchema = Type.Union(
  [
    Type.Intersect([AclTargetDatabaseSchema, Type.Object({ kind: Type.Literal('database') })]),
    Type.Intersect([AclTargetSchemaSchema, Type.Object({ kind: Type.Literal('schema') })]),
    Type.Intersect([AclTargetTableSchema, Type.Object({ kind: Type.Literal('table') })]),
  ],
  { ref: 'AclTarget', description: 'what access is read or changed on' },
)

export type AclTarget = Static<typeof AclTargetSchema>

export const AclChangeSetOwnerSchema = Type.Object(
  {
    type: Type.Literal('set_owner'),
    role: Type.String({ description: 'a data table role of the instance, or admin' }),
  },
  {
    ref: 'AclChangeSetOwner',
    description:
      "hands the target to role — for a schema, with everything already in it but an extension's members, which stay with the extension",
  },
)

export type AclChangeSetOwner = Static<typeof AclChangeSetOwnerSchema>

export const AclGrantScopeSchema = Type.Union(
  [
    Type.Literal('target'),
    Type.Literal('all_tables'),
    Type.Literal('all_sequences'),
    Type.Literal('all_functions'),
    Type.Literal('future_tables'),
    Type.Literal('future_sequences'),
    Type.Literal('future_functions'),
  ],
  { ref: 'AclGrantScope' },
)

export type AclGrantScope = Static<typeof AclGrantScopeSchema>

export const AclChangeGrantSchema = Type.Object(
  {
    type: Type.Literal('grant'),
    role: Type.String({ description: 'a data table role of the instance, or admin' }),
    privileges: Type.Array(Type.String()),
    scope: AclGrantScopeSchema,
  },
  { ref: 'AclChangeGrant' },
)

export type AclChangeGrant = Static<typeof AclChangeGrantSchema>

export const AclObjectSchema = Type.Object(
  {
    name: Type.String(),
    kind: Type.String({
      description:
        "TABLE, SEQUENCE, FUNCTION, PROCEDURE or TYPE — what the object is. A revoke turns it into the keyword it takes, ROUTINE for both routine kinds; a type's grants are read only.",
    }),
    args: Type.Optional(
      Type.String({
        description:
          'identity arguments of a routine, which is what tells two of the same name apart',
      }),
    ),
  },
  { ref: 'AclObject' },
)

export type AclObject = Static<typeof AclObjectSchema>

export const AclChangeRevokeSchema = Type.Object(
  {
    type: Type.Literal('revoke'),
    role: Type.String({ description: 'a data table role of the instance, other than admin' }),
    privileges: Type.Array(Type.String()),
    scope: AclGrantScopeSchema,
    objects: Type.Optional(
      Type.Array(AclObjectSchema, {
        description:
          'objects inside the target the revoke covers, empty for the target itself. Only with the target scope; a revoke on all objects of a kind is refused, since it cannot say which grants it takes back.',
      }),
    ),
  },
  { ref: 'AclChangeRevoke' },
)

export type AclChangeRevoke = Static<typeof AclChangeRevokeSchema>

export const AclChangeSchema = Type.Union(
  [
    Type.Intersect([AclChangeSetOwnerSchema, Type.Object({ type: Type.Literal('set_owner') })]),
    Type.Intersect([AclChangeGrantSchema, Type.Object({ type: Type.Literal('grant') })]),
    Type.Intersect([AclChangeRevokeSchema, Type.Object({ type: Type.Literal('revoke') })]),
  ],
  { ref: 'AclChange', description: 'one change to plan or apply' },
)

export type AclChange = Static<typeof AclChangeSchema>

export const AclChangeRequestSchema = Type.Object(
  {
    target: AclTargetSchema,
    change: AclChangeSchema,
    statements: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The statements the plan showed. Required to apply, which plans again and refuses if the result differs.',
      }),
    ),
  },
  { ref: 'AclChangeRequest' },
)

export type AclChangeRequest = Static<typeof AclChangeRequestSchema>

export const AclPlanSchema = Type.Object(
  { statements: Type.Array(Type.String()), warnings: Type.Array(Type.String()) },
  { ref: 'AclPlan' },
)

export type AclPlan = Static<typeof AclPlanSchema>

export const AclSourceSchema = Type.Object(
  {
    role: Type.String(),
    privileges: Type.Array(Type.String(), {
      description:
        "what role gave of the grant's privileges. A revoke is held back only by a source out of reach that gave some of what it takes back.",
    }),
    reachable: Type.Boolean({
      description:
        "whether the data table's connection can take back what role gave. On an object that is the owner, when the connection acts for the owner, and otherwise the connection itself; for a default privilege, a creating role the connection acts for. What a source out of reach gave is not revocable from here; privileges only other sources gave still are.",
    }),
  },
  { ref: 'AclSource' },
)

export type AclSource = Static<typeof AclSourceSchema>

export const AclGrantSchema = Type.Object(
  {
    grantee: Type.String(),
    privileges: Type.Array(Type.String()),
    object: Type.Optional(AclObjectSchema),
    future: Type.Optional(
      Type.String({
        description:
          "set for a default privilege, naming the kind of object it covers (TABLES, SEQUENCES, FUNCTIONS, TYPES, or SCHEMAS). On a schema, the defaults set in that schema; on the database, the ones set database-wide, which apply in every schema and which no schema's own defaults take back.",
      }),
    ),
    sources: Type.Array(AclSourceSchema, {
      description:
        "the roles the grant comes from, each once — who granted it, or for a default privilege the role whose future objects it covers. A revoke of some of the grant's privileges takes them back from every source that gave them.",
    }),
  },
  { ref: 'AclGrant' },
)

export type AclGrant = Static<typeof AclGrantSchema>

export const DatatableAclInfoSchema = Type.Object(
  {
    owner: Type.String(),
    roles: Type.Array(Type.String(), {
      description: 'the roles a change may name; empty unless the caller may change anything',
    }),
    editable: Type.Boolean({ description: 'whether the caller may plan and apply changes' }),
    clone: Type.Boolean({
      description: 'whether this is a clone, whose grants stay as they were copied',
    }),
    supports_maintain: Type.Boolean({
      description: 'whether the server is Postgres 17+, which added the MAINTAIN table privilege',
    }),
    dbname: Type.String({ description: 'the database the target lives in' }),
    grants: Type.Array(AclGrantSchema),
    children: Type.Array(Type.String(), {
      description: "a database's schemas, or a schema's tables",
    }),
  },
  { ref: 'DatatableAclInfo' },
)

export type DatatableAclInfo = Static<typeof DatatableAclInfoSchema>

export const CustomInstanceDbSchema = Type.Object(
  {
    logs: CustomInstanceDbLogsSchema,
    success: Type.Boolean({
      description: 'Whether the operation completed successfully',
      examples: [true],
    }),
    error: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Error message if the operation failed',
          examples: ['Connection timeout'],
        }),
        Type.Null(),
      ]),
    ),
    tag: Type.Optional(CustomInstanceDbTagSchema),
    used_by_workspaces: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "Workspaces that reference this database through a ducklake catalog or a datatable database of the kind being listed — 'instance' for the instance databases endpoint, 'external_instance' for the external cluster one. Computed at request time, not persisted, and only returned to superadmins.",
      }),
    ),
    workspace_id: Type.Optional(
      Type.String({
        description:
          'The workspace a member created this database for as a fork copy. Only that workspace can import into it or point a fork at it.',
      }),
    ),
  },
  { ref: 'CustomInstanceDb' },
)

export type CustomInstanceDb = Static<typeof CustomInstanceDbSchema>

export const NewSqsTriggerSchema = Type.Object(
  {
    queue_url: Type.String({
      description: 'The full URL of the AWS SQS queue to poll for messages',
    }),
    aws_auth_resource_type: AwsAuthResourceTypeSchema,
    aws_resource_path: Type.String({
      description: 'Path to the AWS resource containing credentials or OIDC configuration',
    }),
    message_attributes: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description: 'Array of SQS message attribute names to include with each message',
        }),
        Type.Null(),
      ]),
    ),
    path: Type.String({
      description:
        'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
    }),
    script_path: Type.String({
      description: 'Path to the script or flow to execute when a message is received',
    }),
    is_flow: Type.Boolean({
      description: 'True if script_path points to a flow, false if it points to a script',
    }),
    mode: Type.Optional(TriggerModeSchema),
    error_handler_path: Type.Optional(
      Type.String({
        description:
          'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
      }),
    ),
    error_handler_args: Type.Optional(ScriptArgsSchema),
    retry: Type.Optional(RetrySchema),
    permissioned_as: Type.Optional(
      Type.String({
        description:
          'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
      }),
    ),
    preserve_permissioned_as: Type.Optional(
      Type.Boolean({
        description:
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
      }),
    ),
    labels: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'NewSqsTrigger' },
)

export type NewSqsTrigger = Static<typeof NewSqsTriggerSchema>

export const EditSqsTriggerSchema = Type.Object(
  {
    queue_url: Type.String({
      description: 'The full URL of the AWS SQS queue to poll for messages',
    }),
    aws_auth_resource_type: AwsAuthResourceTypeSchema,
    aws_resource_path: Type.String({
      description: 'Path to the AWS resource containing credentials or OIDC configuration',
    }),
    message_attributes: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description: 'Array of SQS message attribute names to include with each message',
        }),
        Type.Null(),
      ]),
    ),
    path: Type.String({
      description:
        'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
    }),
    script_path: Type.String({
      description: 'Path to the script or flow to execute when a message is received',
    }),
    is_flow: Type.Boolean({
      description: 'True if script_path points to a flow, false if it points to a script',
    }),
    mode: Type.Optional(TriggerModeSchema),
    error_handler_path: Type.Optional(
      Type.String({
        description:
          'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
      }),
    ),
    error_handler_args: Type.Optional(ScriptArgsSchema),
    retry: Type.Optional(RetrySchema),
    permissioned_as: Type.Optional(
      Type.String({
        description:
          'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
      }),
    ),
    preserve_permissioned_as: Type.Optional(
      Type.Boolean({
        description:
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
      }),
    ),
    labels: Type.Optional(Type.Array(Type.String())),
    enabled: Type.Unknown(),
  },
  { ref: 'EditSqsTrigger' },
)

export type EditSqsTrigger = Static<typeof EditSqsTriggerSchema>

export const SlotSchema = Type.Object({ name: Type.Optional(Type.String()) }, { ref: 'Slot' })

export type Slot = Static<typeof SlotSchema>

export const SlotListSchema = Type.Object(
  { slot_name: Type.Optional(Type.String()), active: Type.Optional(Type.Boolean()) },
  { ref: 'SlotList' },
)

export type SlotList = Static<typeof SlotListSchema>

export const TableToTrackSchema = Type.Array(
  Type.Object({
    table_name: Type.String(),
    columns_name: Type.Optional(Type.Array(Type.String())),
    where_clause: Type.Optional(Type.String()),
  }),
  { ref: 'TableToTrack' },
)

export type TableToTrack = Static<typeof TableToTrackSchema>

export const RelationsSchema = Type.Object(
  { schema_name: Type.String(), table_to_track: TableToTrackSchema },
  { ref: 'Relations' },
)

export type Relations = Static<typeof RelationsSchema>

export const PublicationDataSchema = Type.Object(
  {
    table_to_track: Type.Optional(Type.Array(RelationsSchema)),
    transaction_to_track: Type.Array(Type.String()),
  },
  { ref: 'PublicationData' },
)

export type PublicationData = Static<typeof PublicationDataSchema>

export const LanguageSchema = Type.Literal('Typescript', { ref: 'Language' })

export type Language = Static<typeof LanguageSchema>

export const TemplateScriptSchema = Type.Object(
  {
    postgres_resource_path: Type.String(),
    relations: Type.Array(RelationsSchema),
    language: LanguageSchema,
  },
  { ref: 'TemplateScript' },
)

export type TemplateScript = Static<typeof TemplateScriptSchema>

export const PostgresTriggerSchema = TriggerExtraPropertySchema

export type PostgresTrigger = Static<typeof PostgresTriggerSchema>

export const NewPostgresTriggerSchema = Type.Object(
  {
    replication_slot_name: Type.Optional(
      Type.String({ description: 'Name of the PostgreSQL logical replication slot to use' }),
    ),
    publication_name: Type.Optional(
      Type.String({
        description: 'Name of the PostgreSQL publication to subscribe to for change data capture',
      }),
    ),
    path: Type.String({
      description:
        'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
    }),
    script_path: Type.String({
      description: 'Path to the script or flow to execute when database changes are detected',
    }),
    is_flow: Type.Boolean({
      description: 'True if script_path points to a flow, false if it points to a script',
    }),
    mode: Type.Optional(TriggerModeSchema),
    postgres_resource_path: Type.String({
      description: 'Path to the PostgreSQL resource containing connection configuration',
    }),
    publication: Type.Optional(PublicationDataSchema),
    error_handler_path: Type.Optional(
      Type.String({
        description:
          'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
      }),
    ),
    error_handler_args: Type.Optional(ScriptArgsSchema),
    retry: Type.Optional(RetrySchema),
    permissioned_as: Type.Optional(
      Type.String({
        description:
          'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
      }),
    ),
    preserve_permissioned_as: Type.Optional(
      Type.Boolean({
        description:
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
      }),
    ),
    labels: Type.Optional(Type.Array(Type.String())),
    enabled: Type.Unknown(),
  },
  { ref: 'NewPostgresTrigger' },
)

export type NewPostgresTrigger = Static<typeof NewPostgresTriggerSchema>

export const EditPostgresTriggerSchema = Type.Object(
  {
    replication_slot_name: Type.String({
      description: 'Name of the PostgreSQL logical replication slot to use',
    }),
    publication_name: Type.String({
      description: 'Name of the PostgreSQL publication to subscribe to for change data capture',
    }),
    path: Type.String({
      description:
        'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
    }),
    script_path: Type.String({
      description: 'Path to the script or flow to execute when database changes are detected',
    }),
    is_flow: Type.Boolean({
      description: 'True if script_path points to a flow, false if it points to a script',
    }),
    mode: Type.Optional(TriggerModeSchema),
    postgres_resource_path: Type.String({
      description: 'Path to the PostgreSQL resource containing connection configuration',
    }),
    publication: Type.Optional(PublicationDataSchema),
    error_handler_path: Type.Optional(
      Type.String({
        description:
          'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
      }),
    ),
    error_handler_args: Type.Optional(ScriptArgsSchema),
    retry: Type.Optional(RetrySchema),
    permissioned_as: Type.Optional(
      Type.String({
        description:
          'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
      }),
    ),
    preserve_permissioned_as: Type.Optional(
      Type.Boolean({
        description:
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
      }),
    ),
    labels: Type.Optional(Type.Array(Type.String())),
    enabled: Type.Unknown(),
  },
  { ref: 'EditPostgresTrigger' },
)

export type EditPostgresTrigger = Static<typeof EditPostgresTriggerSchema>

export const KafkaTriggerSchema = TriggerExtraPropertySchema

export type KafkaTrigger = Static<typeof KafkaTriggerSchema>

export const NewKafkaTriggerSchema = Type.Object(
  {
    path: Type.String({
      description:
        'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
    }),
    script_path: Type.String({
      description: 'Path to the script or flow to execute when a message is received',
    }),
    is_flow: Type.Boolean({
      description: 'True if script_path points to a flow, false if it points to a script',
    }),
    kafka_resource_path: Type.String({
      description: 'Path to the Kafka resource containing connection configuration',
    }),
    group_id: Type.String({ description: 'Kafka consumer group ID for this trigger' }),
    topics: Type.Array(Type.String(), {
      description: 'Array of Kafka topic names to subscribe to',
    }),
    filters: Type.Array(TriggerFilterSchema, {
      description:
        'Filters to match incoming messages (only matching messages trigger the script). Each entry is either a leaf `{key, value}` (top-level field) or `{path, value}` (dotted path into nested objects), or a group `{any_of: [...]}` / `{all_of: [...]}` / `{none_of: [...]}` nesting more entries. Entries at the top level are combined with `filter_logic`.',
    }),
    filter_logic: Type.Optional(
      Type.Union([Type.Literal('and'), Type.Literal('or')], {
        description:
          "Logic to apply when evaluating the top-level filters. 'and' requires all of them to match, 'or' requires any of them to match. Nested `any_of`/`all_of`/`none_of` groups carry their own logic.",
        default: 'and',
      }),
    ),
    run_on_filter_error: Type.Optional(
      Type.Boolean({
        description:
          'Whether a message the filters cannot read (not UTF-8, or not JSON) still runs the target, as if the trigger had no filters. A preprocessor then finds the reason in `event.filter_error`. When false, such a message is skipped.',
        default: false,
      }),
    ),
    auto_offset_reset: Type.Optional(
      Type.Union([Type.Literal('latest'), Type.Literal('earliest')], {
        description: 'Initial offset behavior when consumer group has no committed offset.',
        default: 'latest',
      }),
    ),
    auto_commit: Type.Optional(
      Type.Boolean({
        description:
          'When true (default), offsets are committed automatically after receiving each message. When false, you must manually commit offsets using the commit_offsets endpoint.',
        default: true,
      }),
    ),
    mode: Type.Optional(TriggerModeSchema),
    error_handler_path: Type.Optional(
      Type.String({
        description:
          'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
      }),
    ),
    error_handler_args: Type.Optional(ScriptArgsSchema),
    retry: Type.Optional(RetrySchema),
    permissioned_as: Type.Optional(
      Type.String({
        description:
          'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
      }),
    ),
    preserve_permissioned_as: Type.Optional(
      Type.Boolean({
        description:
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
      }),
    ),
    labels: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'NewKafkaTrigger' },
)

export type NewKafkaTrigger = Static<typeof NewKafkaTriggerSchema>

export const EditKafkaTriggerSchema = Type.Object(
  {
    kafka_resource_path: Type.String({
      description: 'Path to the Kafka resource containing connection configuration',
    }),
    group_id: Type.String({ description: 'Kafka consumer group ID for this trigger' }),
    topics: Type.Array(Type.String(), {
      description: 'Array of Kafka topic names to subscribe to',
    }),
    filters: Type.Array(TriggerFilterSchema, {
      description:
        'Filters to match incoming messages (only matching messages trigger the script). Each entry is either a leaf `{key, value}` (top-level field) or `{path, value}` (dotted path into nested objects), or a group `{any_of: [...]}` / `{all_of: [...]}` / `{none_of: [...]}` nesting more entries. Entries at the top level are combined with `filter_logic`.',
    }),
    filter_logic: Type.Optional(
      Type.Union([Type.Literal('and'), Type.Literal('or')], {
        description:
          "Logic to apply when evaluating the top-level filters. 'and' requires all of them to match, 'or' requires any of them to match. Nested `any_of`/`all_of`/`none_of` groups carry their own logic.",
        default: 'and',
      }),
    ),
    run_on_filter_error: Type.Optional(
      Type.Boolean({
        description:
          'Whether a message the filters cannot read (not UTF-8, or not JSON) still runs the target, as if the trigger had no filters. A preprocessor then finds the reason in `event.filter_error`. When false, such a message is skipped.',
        default: false,
      }),
    ),
    auto_offset_reset: Type.Optional(
      Type.Union([Type.Literal('latest'), Type.Literal('earliest')], {
        description: 'Initial offset behavior when consumer group has no committed offset.',
        default: 'latest',
      }),
    ),
    auto_commit: Type.Optional(
      Type.Boolean({
        description:
          'When true (default), offsets are committed automatically after receiving each message. When false, you must manually commit offsets using the commit_offsets endpoint.',
        default: true,
      }),
    ),
    path: Type.String({
      description:
        'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
    }),
    script_path: Type.String({
      description: 'Path to the script or flow to execute when a message is received',
    }),
    is_flow: Type.Boolean({
      description: 'True if script_path points to a flow, false if it points to a script',
    }),
    error_handler_path: Type.Optional(
      Type.String({
        description:
          'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
      }),
    ),
    error_handler_args: Type.Optional(ScriptArgsSchema),
    retry: Type.Optional(RetrySchema),
    permissioned_as: Type.Optional(
      Type.String({
        description:
          'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
      }),
    ),
    preserve_permissioned_as: Type.Optional(
      Type.Boolean({
        description:
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
      }),
    ),
    labels: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'EditKafkaTrigger' },
)

export type EditKafkaTrigger = Static<typeof EditKafkaTriggerSchema>

export const NatsTriggerSchema = TriggerExtraPropertySchema

export type NatsTrigger = Static<typeof NatsTriggerSchema>

export const NewNatsTriggerSchema = Type.Object(
  {
    path: Type.String({
      description:
        'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
    }),
    script_path: Type.String({
      description: 'Path to the script or flow to execute when a message is received',
    }),
    is_flow: Type.Boolean({
      description: 'True if script_path points to a flow, false if it points to a script',
    }),
    nats_resource_path: Type.String({
      description: 'Path to the NATS resource containing connection configuration',
    }),
    use_jetstream: Type.Boolean({
      description: 'If true, uses NATS JetStream for durable message delivery',
    }),
    stream_name: Type.Optional(
      Type.Union([
        Type.String({ description: 'JetStream stream name (required when use_jetstream is true)' }),
        Type.Null(),
      ]),
    ),
    consumer_name: Type.Optional(
      Type.Union([
        Type.String({
          description: 'JetStream consumer name (required when use_jetstream is true)',
        }),
        Type.Null(),
      ]),
    ),
    subjects: Type.Array(Type.String(), { description: 'Array of NATS subjects to subscribe to' }),
    mode: Type.Optional(TriggerModeSchema),
    error_handler_path: Type.Optional(
      Type.String({
        description:
          'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
      }),
    ),
    error_handler_args: Type.Optional(ScriptArgsSchema),
    retry: Type.Optional(RetrySchema),
    permissioned_as: Type.Optional(
      Type.String({
        description:
          'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
      }),
    ),
    preserve_permissioned_as: Type.Optional(
      Type.Boolean({
        description:
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
      }),
    ),
    labels: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'NewNatsTrigger' },
)

export type NewNatsTrigger = Static<typeof NewNatsTriggerSchema>

export const EditNatsTriggerSchema = Type.Object(
  {
    nats_resource_path: Type.String({
      description: 'Path to the NATS resource containing connection configuration',
    }),
    use_jetstream: Type.Boolean({
      description: 'If true, uses NATS JetStream for durable message delivery',
    }),
    stream_name: Type.Optional(
      Type.Union([
        Type.String({ description: 'JetStream stream name (required when use_jetstream is true)' }),
        Type.Null(),
      ]),
    ),
    consumer_name: Type.Optional(
      Type.Union([
        Type.String({
          description: 'JetStream consumer name (required when use_jetstream is true)',
        }),
        Type.Null(),
      ]),
    ),
    subjects: Type.Array(Type.String(), { description: 'Array of NATS subjects to subscribe to' }),
    path: Type.String({
      description:
        'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
    }),
    script_path: Type.String({
      description: 'Path to the script or flow to execute when a message is received',
    }),
    is_flow: Type.Boolean({
      description: 'True if script_path points to a flow, false if it points to a script',
    }),
    error_handler_path: Type.Optional(
      Type.String({
        description:
          'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
      }),
    ),
    error_handler_args: Type.Optional(ScriptArgsSchema),
    retry: Type.Optional(RetrySchema),
    permissioned_as: Type.Optional(
      Type.String({
        description:
          'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
      }),
    ),
    preserve_permissioned_as: Type.Optional(
      Type.Boolean({
        description:
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
      }),
    ),
    labels: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'EditNatsTrigger' },
)

export type EditNatsTrigger = Static<typeof EditNatsTriggerSchema>

export const EmailTriggerSchema = TriggerExtraPropertySchema

export type EmailTrigger = Static<typeof EmailTriggerSchema>

export const NewEmailTriggerSchema = Type.Object(
  {
    path: Type.String(),
    script_path: Type.String(),
    local_part: Type.String(),
    workspaced_local_part: Type.Optional(Type.Boolean()),
    is_flow: Type.Boolean(),
    error_handler_path: Type.Optional(Type.String()),
    error_handler_args: Type.Optional(ScriptArgsSchema),
    retry: Type.Optional(RetrySchema),
    mode: Type.Optional(TriggerModeSchema),
    permissioned_as: Type.Optional(
      Type.String({
        description:
          'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
      }),
    ),
    preserve_permissioned_as: Type.Optional(
      Type.Boolean({
        description:
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
      }),
    ),
    labels: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'NewEmailTrigger' },
)

export type NewEmailTrigger = Static<typeof NewEmailTriggerSchema>

export const EditEmailTriggerSchema = Type.Object(
  {
    path: Type.String(),
    script_path: Type.String(),
    local_part: Type.Optional(Type.String()),
    workspaced_local_part: Type.Optional(Type.Boolean()),
    is_flow: Type.Boolean(),
    error_handler_path: Type.Optional(Type.String()),
    error_handler_args: Type.Optional(ScriptArgsSchema),
    retry: Type.Optional(RetrySchema),
    permissioned_as: Type.Optional(
      Type.String({
        description:
          'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
      }),
    ),
    preserve_permissioned_as: Type.Optional(
      Type.Boolean({
        description:
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
      }),
    ),
    labels: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'EditEmailTrigger' },
)

export type EditEmailTrigger = Static<typeof EditEmailTriggerSchema>

export const AccessReasonSchema = Type.Object(
  {
    type: Type.Union([
      Type.Literal('own'),
      Type.Literal('group_path'),
      Type.Literal('user'),
      Type.Literal('group'),
      Type.Literal('folder'),
    ]),
    group: Type.Optional(Type.String()),
    folder: Type.Optional(Type.String()),
    write: Type.Optional(Type.Boolean()),
  },
  { ref: 'AccessReason' },
)

export type AccessReason = Static<typeof AccessReasonSchema>

export const PrincipalAccessSchema = Type.Object(
  {
    principal: Type.String(),
    is_admin: Type.Boolean(),
    groups: Type.Array(Type.String()),
    folders: Type.Array(
      Type.Object({
        name: Type.String(),
        write: Type.Boolean(),
        owner: Type.Boolean(),
        via: Type.Array(Type.String(), {
          description:
            'the `u/<user>` or `g/<group>` grants on the folder that reach the principal',
        }),
      }),
    ),
    items: Type.Array(
      Type.Object({
        kind: Type.String(),
        path: Type.String(),
        write: Type.Boolean(),
        reasons: Type.Array(AccessReasonSchema),
      }),
    ),
  },
  { ref: 'PrincipalAccess' },
)

export type PrincipalAccess = Static<typeof PrincipalAccessSchema>

export const GroupSchema = Type.Object(
  {
    name: Type.String(),
    summary: Type.Optional(Type.String()),
    members: Type.Optional(Type.Array(Type.String())),
    extra_perms: Type.Optional(Type.Record(Type.String(), Type.Boolean())),
  },
  { ref: 'Group' },
)

export type Group = Static<typeof GroupSchema>

export const InstanceGroupSchema = Type.Object(
  {
    name: Type.String(),
    summary: Type.Optional(Type.String()),
    emails: Type.Optional(Type.Array(Type.String())),
    instance_role: Type.Optional(
      Type.Union([Type.Union([Type.Literal('superadmin'), Type.Literal('devops')]), Type.Null()]),
    ),
    external_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'IdP group this group is linked to; its membership then follows the SSO groups claim',
        }),
        Type.Null(),
      ]),
    ),
    scim_managed: Type.Optional(
      Type.Boolean({ description: 'Provisioned by SCIM, which then owns external_id' }),
    ),
  },
  { ref: 'InstanceGroup' },
)

export type InstanceGroup = Static<typeof InstanceGroupSchema>

export const WorkspaceInfoSchema = Type.Object(
  {
    workspace_id: Type.Optional(Type.String()),
    workspace_name: Type.Optional(Type.String()),
    role: Type.Optional(Type.String()),
    name: Type.Unknown(),
  },
  { ref: 'WorkspaceInfo' },
)

export type WorkspaceInfo = Static<typeof WorkspaceInfoSchema>

export const InstanceGroupWithWorkspacesSchema = Type.Object(
  {
    name: Type.String(),
    summary: Type.Optional(Type.String()),
    emails: Type.Optional(Type.Array(Type.String())),
    instance_role: Type.Optional(
      Type.Union([Type.Union([Type.Literal('superadmin'), Type.Literal('devops')]), Type.Null()]),
    ),
    external_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'IdP group this group is linked to; its membership then follows the SSO groups claim',
        }),
        Type.Null(),
      ]),
    ),
    scim_managed: Type.Optional(
      Type.Boolean({ description: 'Provisioned by SCIM, which then owns external_id' }),
    ),
    workspaces: Type.Optional(Type.Array(WorkspaceInfoSchema)),
  },
  { ref: 'InstanceGroupWithWorkspaces' },
)

export type InstanceGroupWithWorkspaces = Static<typeof InstanceGroupWithWorkspacesSchema>

export const FolderDefaultPermissionedAsSchema = Type.Array(
  Type.Object({
    path_glob: Type.String({
      description:
        'Glob pattern evaluated against the item path *relative* to the folder root (e.g. "jobs/**" matches every item whose full path is `f/<folder>/jobs/...`). Supports `*`, `**`, `?`, `[abc]`, `{a,b}`.\n',
    }),
    permissioned_as: Type.String({
      description:
        'Target identity the matched item should be permissioned as. Must be `u/<username>`, `g/<groupname>`, or an email that exists in this workspace.\n',
    }),
  }),
  {
    ref: 'FolderDefaultPermissionedAs',
    description:
      'Ordered list of rules applied at create-time when admins or `wm_deployers` members deploy items in this folder. The first rule whose `path_glob` matches the item path (relative to the folder root) wins, and its `permissioned_as` is used as the default.\n',
  },
)

export type FolderDefaultPermissionedAs = Static<typeof FolderDefaultPermissionedAsSchema>

export const FolderSchema = Type.Object(
  {
    name: Type.String(),
    display_name: Type.Optional(Type.String()),
    owners: Type.Array(Type.String()),
    extra_perms: Type.Record(Type.String(), Type.Boolean()),
    summary: Type.Optional(Type.String()),
    created_by: Type.Optional(Type.String()),
    edited_at: Type.Optional(Type.String({ format: 'date-time' })),
    default_permissioned_as: Type.Optional(FolderDefaultPermissionedAsSchema),
    labels: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Labels set on the folder. Items inside the folder inherit them, exposed as `inherited_labels` on scripts and flows and stamped into job labels at run time.\n',
      }),
    ),
  },
  { ref: 'Folder' },
)

export type Folder = Static<typeof FolderSchema>

export const RunnableStatsSchema = Type.Object(
  {
    workspace_id: Type.String(),
    runnable_path: Type.String({
      description:
        'path of the script or flow step; `<adhoc>` gathers previews and other runs without a stable path',
    }),
    worker_group: Type.String(),
    job_count: Type.Integer(),
    total_duration_ms: Type.Integer(),
    max_memory_peak: Type.Integer({ description: 'highest peak memory of a job, in kB' }),
    sum_memory_peak: Type.Integer({
      description: 'sum of the peak memory of the jobs that have one, in kB',
    }),
    memory_sample_count: Type.Integer({
      description: 'number of jobs that have a peak memory reading',
    }),
    total_cpu_ms: Type.Integer(),
  },
  {
    ref: 'RunnableStats',
    description:
      "Resource usage of the jobs of one runnable on one worker group. Memory and CPU are only known for jobs run as a subprocess; memory is the peak of the job's main process.\n",
  },
)

export type RunnableStats = Static<typeof RunnableStatsSchema>

export const WorkerJobCountsSchema = Type.Object(
  { executed: Type.Integer(), failed: Type.Integer() },
  { ref: 'WorkerJobCounts' },
)

export type WorkerJobCounts = Static<typeof WorkerJobCountsSchema>

export const WorkerPingSchema = Type.Object(
  {
    worker: Type.String(),
    worker_instance: Type.String(),
    last_ping: Type.Optional(Type.Number()),
    started_at: Type.String({ format: 'date-time' }),
    ip: Type.String(),
    jobs_executed: Type.Integer(),
    custom_tags: Type.Optional(Type.Array(Type.String())),
    worker_group: Type.String(),
    wm_version: Type.String(),
    last_job_id: Type.Optional(Type.String()),
    last_job_workspace_id: Type.Optional(Type.String()),
    occupancy_rate: Type.Optional(Type.Number()),
    occupancy_rate_15s: Type.Optional(Type.Number()),
    occupancy_rate_5m: Type.Optional(Type.Number()),
    occupancy_rate_30m: Type.Optional(Type.Number()),
    memory: Type.Optional(Type.Number()),
    vcpus: Type.Optional(Type.Number()),
    memory_usage: Type.Optional(Type.Number()),
    wm_memory_usage: Type.Optional(Type.Number()),
    job_isolation: Type.Optional(Type.String()),
    native_mode: Type.Optional(Type.Boolean()),
    draining: Type.Optional(
      Type.Boolean({
        description:
          'the worker received its shutdown signal and exits once its current job is done',
      }),
    ),
    job_stats: Type.Optional(
      Type.Object(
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
    ping_at: Type.Unknown(),
  },
  { ref: 'WorkerPing' },
)

export type WorkerPing = Static<typeof WorkerPingSchema>

export const OperatorSettingsSchema = Type.Union([
  Type.Object(
    {
      runs: Type.Boolean({ description: 'Whether operators can view runs' }),
      schedules: Type.Boolean({ description: 'Whether operators can view schedules' }),
      resources: Type.Boolean({ description: 'Whether operators can view resources' }),
      variables: Type.Boolean({ description: 'Whether operators can view variables' }),
      assets: Type.Boolean({ description: 'Whether operators can view assets' }),
      audit_logs: Type.Boolean({ description: 'Whether operators can view audit logs' }),
      triggers: Type.Boolean({ description: 'Whether operators can view triggers' }),
      groups: Type.Boolean({ description: 'Whether operators can view groups page' }),
      folders: Type.Boolean({ description: 'Whether operators can view folders page' }),
      workers: Type.Boolean({ description: 'Whether operators can view workers page' }),
      builder_flows: Type.Optional(
        Type.Boolean({
          description:
            'Whether operators can compose flows out of existing runnables (consumes a full seat). Omitting the field leaves the stored value unchanged.',
        }),
      ),
      builder_apps: Type.Optional(
        Type.Boolean({
          description:
            'Whether operators can compose full-code apps out of existing runnables (consumes a full seat). Omitting the field leaves the stored value unchanged.',
        }),
      ),
      manage_schedules: Type.Optional(
        Type.Boolean({
          description:
            'Whether operators can create, edit and delete schedules. Granted unless withdrawn; omitting the field leaves the stored value unchanged.',
        }),
      ),
      manage_triggers: Type.Optional(
        Type.Boolean({
          description:
            'Whether operators can create, edit and delete triggers. Granted unless withdrawn; omitting the field leaves the stored value unchanged.',
        }),
      ),
    },
    { ref: 'OperatorSettings' },
  ),
  Type.Null(),
])

export type OperatorSettings = Static<typeof OperatorSettingsSchema>

export const AuthorLevelSchema = Type.Union(
  [Type.Literal('none'), Type.Literal('compose'), Type.Literal('full')],
  {
    ref: 'AuthorLevel',
    description:
      "How much of a kind of runnable a role may author. `compose` assembles already-deployed runnables with no code of one's own.",
  },
)

export type AuthorLevel = Static<typeof AuthorLevelSchema>

export const RoleVisibilitySchema = Type.Object(
  {
    runs: Type.Boolean(),
    schedules: Type.Boolean(),
    resources: Type.Boolean(),
    variables: Type.Boolean(),
    assets: Type.Boolean(),
    triggers: Type.Boolean(),
    audit_logs: Type.Boolean(),
    groups: Type.Boolean(),
    folders: Type.Boolean(),
    workers: Type.Boolean(),
  },
  { ref: 'RoleVisibility', description: 'Pages a role sees. Not enforced.' },
)

export type RoleVisibility = Static<typeof RoleVisibilitySchema>

export const RoleCapabilitiesSchema = Type.Object(
  {
    code: Type.Boolean({
      description:
        "Author scripts and run code of one's own (previews, dependency jobs, dynamic selects, resolving jobs, data table migrations). Required by `full` flows or apps. Previews also need `run`.",
    }),
    flows: AuthorLevelSchema,
    apps: AuthorLevelSchema,
    manage_schedules: Type.Boolean(),
    manage_triggers: Type.Boolean(),
    run: Type.Boolean({
      description:
        'Start runs of scripts, flows and AI agents (by path, hash or version, restarts, previews, MCP run tools). Without it a role is view-only. Schedules and triggers keep their own rights; resuming a suspended step is not a run.',
    }),
    fork: Type.Boolean({ description: 'Fork the workspace.' }),
    visibility: RoleVisibilitySchema,
  },
  { ref: 'RoleCapabilities' },
)

export type RoleCapabilities = Static<typeof RoleCapabilitiesSchema>

export const UserWorkspaceListSchema = Type.Object(
  {
    email: Type.String(),
    workspaces: Type.Array(
      Type.Object({
        id: Type.String(),
        name: Type.String(),
        username: Type.String(),
        color: Type.String(),
        operator_settings: Type.Optional(OperatorSettingsSchema),
        parent_workspace_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        is_dev_workspace: Type.Boolean(),
        dev_workspace_label: Type.Optional(
          Type.Union([
            Type.String({
              description:
                "Environment label of the dev workspace, e.g. 'dev' or 'staging'; null defaults to 'dev'",
            }),
            Type.Null(),
          ]),
        ),
        created_by: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        disabled: Type.Boolean(),
        is_service_account: Type.Optional(
          Type.Boolean({ description: 'Whether this membership is a service account.' }),
        ),
        role: Type.String({ description: "The member's workspace role." }),
        capabilities: RoleCapabilitiesSchema,
      }),
    ),
  },
  { ref: 'UserWorkspaceList' },
)

export type UserWorkspaceList = Static<typeof UserWorkspaceListSchema>

export const WorkspaceWebhookEventTypeSchema = Type.Union(
  [
    Type.Literal('CreateApp'),
    Type.Literal('DeleteApp'),
    Type.Literal('UpdateApp'),
    Type.Literal('CreateFlow'),
    Type.Literal('UpdateFlow'),
    Type.Literal('ArchiveFlow'),
    Type.Literal('DeleteFlow'),
    Type.Literal('CreateFolder'),
    Type.Literal('UpdateFolder'),
    Type.Literal('DeleteFolder'),
    Type.Literal('DeleteResource'),
    Type.Literal('CreateResource'),
    Type.Literal('UpdateResource'),
    Type.Literal('CreateResourceType'),
    Type.Literal('DeleteResourceType'),
    Type.Literal('UpdateResourceType'),
    Type.Literal('CreateScript'),
    Type.Literal('UpdateScript'),
    Type.Literal('DeleteScript'),
    Type.Literal('DeleteScriptPath'),
    Type.Literal('CreateVariable'),
    Type.Literal('UpdateVariable'),
    Type.Literal('DeleteVariable'),
    Type.Literal('TokenExpiringSoon'),
    Type.Literal('TokenExpired'),
  ],
  { ref: 'WorkspaceWebhookEventType', description: 'the `type` of a workspace webhook message' },
)

export type WorkspaceWebhookEventType = Static<typeof WorkspaceWebhookEventTypeSchema>

export const CreateWorkspaceSchema = Type.Object(
  {
    id: Type.String(),
    name: Type.String(),
    username: Type.Optional(Type.String()),
    color: Type.Optional(Type.String()),
    error_handler_fallback_to_instance_alerts: Type.Optional(
      Type.Boolean({
        description:
          'Report failed jobs to the instance critical alert channels when no workspace error handler is set. Not available on cloud or on fork workspaces.',
        default: false,
      }),
    ),
  },
  { ref: 'CreateWorkspace' },
)

export type CreateWorkspace = Static<typeof CreateWorkspaceSchema>

export const CreateWorkspaceForkSchema = Type.Object(
  {
    id: Type.String(),
    name: Type.String(),
    color: Type.Optional(Type.String()),
    forked_datatables: Type.Optional(
      Type.Array(
        Type.Object({
          name: Type.String({ description: 'Datatable name' }),
          new_dbname: Type.String({ description: 'New database name for the fork' }),
          fork_behavior: Type.Optional(
            Type.Union([Type.Literal('schema_only'), Type.Literal('schema_and_data')], {
              description:
                'What the fork request copies into `new_dbname`, which it creates — with the owners and grants of a data table under roles. This server refuses an entry without it; servers predating it expect `new_dbname` created and filled beforehand.',
            }),
          ),
        }),
      ),
    ),
    shared_ducklakes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "Lake names the fork SHARES with the parent (reads and writes the parent's lake directly). Every lake not listed gets the default isolated fork namespace with read-defer to the parent.",
      }),
    ),
    shared_storages: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "Workspace storages the fork SHARES with the parent (`_default_` for the primary one): it reads and writes the parent's objects directly. Every storage not listed is isolated: the fork writes under its own prefix and reads through to the parent's objects.",
      }),
    ),
    is_dev_workspace: Type.Optional(
      Type.Boolean({
        description:
          'Create the fork as a persistent dev workspace (id not required to carry the wm-fork- prefix; at most one per parent)',
      }),
    ),
    lock_prod_deploy: Type.Optional(
      Type.Boolean({
        description:
          'When creating a dev workspace, lock the parent (prod) against direct deployment',
      }),
    ),
    lock_prod_forking: Type.Optional(
      Type.Boolean({
        description: 'When creating a dev workspace, prevent forking the parent (prod)',
      }),
    ),
    copy_members: Type.Optional(
      Type.Boolean({
        description:
          "Copy the parent's members (users + group memberships) into the fork so the team can work in it",
      }),
    ),
    dev_workspace_label: Type.Optional(
      Type.Union(
        [
          Type.Literal('dev'),
          Type.Literal('qa'),
          Type.Literal('test'),
          Type.Literal('uat'),
          Type.Literal('staging'),
          Type.Literal('demo'),
          Type.Literal('sandbox'),
          Type.Literal('preprod'),
        ],
        {
          description:
            "Environment label for the dev workspace: its badge text and the branch it deploys to. Ignored for non-dev forks. Omitted defaults to 'dev'",
        },
      ),
    ),
    parent_workspace_id: Type.Unknown(),
  },
  { ref: 'CreateWorkspaceFork' },
)

export type CreateWorkspaceFork = Static<typeof CreateWorkspaceForkSchema>

export const WorkspaceSchema = Type.Object(
  {
    id: Type.String(),
    name: Type.String(),
    owner: Type.String(),
    domain: Type.Optional(Type.String()),
    color: Type.Optional(Type.String()),
    parent_workspace_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    deleted: Type.Optional(Type.Boolean({ description: 'Archived (soft-deleted) workspace' })),
    is_dev_workspace: Type.Optional(Type.Boolean()),
    dev_workspace_label: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "Environment label of the dev workspace, e.g. 'dev' or 'staging'; null defaults to 'dev'",
        }),
        Type.Null(),
      ]),
    ),
    created_at: Type.Unknown(),
  },
  { ref: 'Workspace' },
)

export type Workspace = Static<typeof WorkspaceSchema>

export const DependencyMapSchema = Type.Object(
  {
    workspace_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    importer_path: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    importer_kind: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    imported_path: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    importer_node_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'DependencyMap' },
)

export type DependencyMap = Static<typeof DependencyMapSchema>

export const DependencyDependentSchema = Type.Object(
  {
    importer_path: Type.String(),
    importer_kind: Type.Union([Type.Literal('script'), Type.Literal('flow'), Type.Literal('app')]),
    importer_node_ids: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
  },
  { ref: 'DependencyDependent' },
)

export type DependencyDependent = Static<typeof DependencyDependentSchema>

export const DependentsAmountSchema = Type.Object(
  { imported_path: Type.String(), count: Type.Integer() },
  { ref: 'DependentsAmount' },
)

export type DependentsAmount = Static<typeof DependentsAmountSchema>

export const WorkspaceInviteSchema = Type.Object(
  {
    workspace_id: Type.String(),
    email: Type.String(),
    is_admin: Type.Boolean(),
    operator: Type.Boolean(),
    role: Type.String({ description: 'The workspace role the invite grants.' }),
    parent_workspace_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'WorkspaceInvite' },
)

export type WorkspaceInvite = Static<typeof WorkspaceInviteSchema>

export const GlobalUserInfoSchema = Type.Object(
  {
    email: Type.String(),
    login_type: Type.Union([
      Type.Literal('password'),
      Type.Literal('github'),
      Type.Literal('service_account'),
      Type.Literal('pending_oauth'),
    ]),
    super_admin: Type.Boolean(),
    devops: Type.Optional(Type.Boolean()),
    verified: Type.Boolean(),
    name: Type.Optional(Type.String()),
    company: Type.Optional(Type.String()),
    username: Type.Optional(Type.String()),
    operator_only: Type.Optional(Type.Boolean()),
    is_workspace_admin: Type.Optional(
      Type.Boolean({
        description:
          'Populated only for service accounts. True if the service account has workspace admin in its (single) workspace.',
      }),
    ),
    first_time_user: Type.Boolean(),
    role_source: Type.Union([
      Type.Literal('manual'),
      Type.Literal('instance_group'),
      Type.Literal('service_account'),
    ]),
    disabled: Type.Boolean(),
    workspace_id: Type.Optional(Type.String()),
  },
  { ref: 'GlobalUserInfo' },
)

export type GlobalUserInfo = Static<typeof GlobalUserInfoSchema>

export const ExtraPermsSchema = Type.Record(Type.String(), Type.Boolean(), { ref: 'ExtraPerms' })

export type ExtraPerms = Static<typeof ExtraPermsSchema>

export const FlowMetadataSchema = Type.Object(
  {
    workspace_id: Type.Optional(Type.String()),
    path: Type.String(),
    edited_by: Type.String(),
    edited_at: Type.String({ format: 'date-time' }),
    archived: Type.Boolean(),
    extra_perms: ExtraPermsSchema,
    starred: Type.Optional(Type.Boolean()),
    draft_only: Type.Optional(Type.Boolean()),
    tag: Type.Optional(Type.String()),
    ws_error_handler_muted: Type.Optional(Type.Boolean()),
    priority: Type.Optional(Type.Integer()),
    dedicated_worker: Type.Optional(Type.Boolean()),
    timeout: Type.Optional(Type.Number()),
    visible_to_runner_only: Type.Optional(Type.Boolean()),
    on_behalf_of_email: Type.Optional(Type.String()),
    on_behalf_of: Type.Optional(
      Type.String({
        description:
          'Authorization identity the runnable runs as: u/{username}, g/{group}, or a bare email when the username is itself email-shaped. The only stored half of the identity; on_behalf_of_email is derived from it.',
      }),
    ),
    labels: Type.Optional(Type.Array(Type.String(), { default: [] })),
    job_token_scopes: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description:
            'Scopes the token of every job of this runnable is restricted to (domain:action[:resource], e.g. oidc:write). Jobs it starts, flow steps and AI agent tools inherit the restriction. Unset, the job token carries the full permissions of the identity the job runs as; an empty list leaves it no API access beyond its own job.',
        }),
        Type.Null(),
      ]),
    ),
    inherited_labels: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Labels inherited from the parent folder, computed at read time. Read-only — edit them on the folder.\n',
      }),
    ),
  },
  { ref: 'FlowMetadata' },
)

export type FlowMetadata = Static<typeof FlowMetadataSchema>

export const FlowSchema = Type.Intersect(
  [
    OpenFlowSchema,
    FlowMetadataSchema,
    Type.Object({
      lock_error_logs: Type.Optional(Type.String()),
      version_id: Type.Optional(Type.Number()),
    }),
  ],
  { ref: 'Flow' },
)

export type Flow = Static<typeof FlowSchema>

export const OpenFlowWPathSchema = Type.Intersect(
  [
    OpenFlowSchema,
    Type.Object({
      path: Type.String(),
      tag: Type.Optional(Type.String()),
      ws_error_handler_muted: Type.Optional(Type.Boolean()),
      priority: Type.Optional(Type.Integer()),
      dedicated_worker: Type.Optional(Type.Boolean()),
      timeout: Type.Optional(Type.Number()),
      visible_to_runner_only: Type.Optional(Type.Boolean()),
      on_behalf_of_email: Type.Optional(Type.String()),
      on_behalf_of: Type.Optional(
        Type.String({
          description:
            'Authorization identity to run as: u/{username}, g/{group}, or a bare email when the username is itself email-shaped. Supply this or on_behalf_of_email; when only the address is given it is resolved to the account it names, and an address naming nobody is rejected. A pair that disagrees is rejected.',
        }),
      ),
      preserve_on_behalf_of: Type.Optional(
        Type.Boolean({
          description:
            "When true and the caller is a member of the 'wm_deployers' group, preserves the original on_behalf_of_email / on_behalf_of pair instead of overwriting it with the caller's own identity.",
        }),
      ),
      labels: Type.Optional(Type.Array(Type.String())),
      job_token_scopes: Type.Optional(
        Type.Union([
          Type.Array(Type.String(), {
            description:
              'Scopes the token of every job of this runnable is restricted to (domain:action[:resource], e.g. oidc:write). Jobs it starts, flow steps and AI agent tools inherit the restriction. Unset, the job token carries the full permissions of the identity the job runs as; an empty list leaves it no API access beyond its own job. Omitting the field keeps the deployed value; null clears it.',
          }),
          Type.Null(),
        ]),
      ),
    }),
  ],
  { ref: 'OpenFlowWPath' },
)

export type OpenFlowWPath = Static<typeof OpenFlowWPathSchema>

export const EditFlowSchema = Type.Intersect(
  [
    OpenFlowSchema,
    Type.Object({
      path: Type.Optional(Type.String()),
      tag: Type.Optional(Type.String()),
      ws_error_handler_muted: Type.Optional(Type.Boolean()),
      priority: Type.Optional(Type.Integer()),
      dedicated_worker: Type.Optional(Type.Boolean()),
      timeout: Type.Optional(Type.Number()),
      visible_to_runner_only: Type.Optional(Type.Boolean()),
      on_behalf_of_email: Type.Optional(Type.String()),
      on_behalf_of: Type.Optional(
        Type.String({
          description:
            'Authorization identity to run as: u/{username}, g/{group}, or a bare email when the username is itself email-shaped. Supply this or on_behalf_of_email; when only the address is given it is resolved to the account it names, and an address naming nobody is rejected. A pair that disagrees is rejected.',
        }),
      ),
      preserve_on_behalf_of: Type.Optional(
        Type.Boolean({
          description:
            "When true and the caller is a member of the 'wm_deployers' group, preserves the original on_behalf_of_email / on_behalf_of pair instead of overwriting it with the caller's own identity.",
        }),
      ),
      labels: Type.Optional(Type.Array(Type.String())),
      job_token_scopes: Type.Optional(
        Type.Union([
          Type.Array(Type.String(), {
            description:
              'Scopes the token of every job of this runnable is restricted to (domain:action[:resource], e.g. oidc:write). Jobs it starts, flow steps and AI agent tools inherit the restriction. Unset, the job token carries the full permissions of the identity the job runs as; an empty list leaves it no API access beyond its own job. Omitting the field keeps the deployed value; null clears it.',
          }),
          Type.Null(),
        ]),
      ),
    }),
  ],
  { ref: 'EditFlow' },
)

export type EditFlow = Static<typeof EditFlowSchema>

export const RestartedFromSchema = Type.Cyclic(
  {
    RestartedFromSchema: Type.Object({
      flow_job_id: Type.Optional(Type.String({ format: 'uuid' })),
      step_id: Type.Optional(Type.String()),
      branch_or_iteration_n: Type.Optional(
        Type.Integer({
          description:
            '0-based iteration index for ForLoop / branch index for BranchAll. Iterations 0..n-1 are preserved; iteration n is restarted.',
        }),
      ),
      flow_version: Type.Optional(Type.Integer()),
      branch_chosen: Type.Optional(
        Type.Object(
          {
            type: Type.Optional(Type.Union([Type.Literal('default'), Type.Literal('branch')])),
            branch: Type.Optional(Type.Integer()),
          },
          {
            description:
              'For BranchOne nested restart — the branch that was originally chosen, used to lock branch evaluation.',
          },
        ),
      ),
      nested: Type.Optional(
        Type.Ref('RestartedFromSchema', {
          description:
            'When set, the worker spawns the child for `step_id` as a `RestartedFlow` against `nested.flow_job_id` instead of fresh-launching it.',
        }),
      ),
      failed_only: Type.Optional(
        Type.Boolean({
          description:
            'For a parallel for-loop or branch-all at `step_id`, keep the iterations (branches) that succeeded and rerun only the others.',
        }),
      ),
      from_failed_step: Type.Optional(
        Type.Boolean({
          description:
            'With `failed_only`, resume each failed iteration (branch) at the step where it failed rather than rerunning it from its first step.',
        }),
      ),
    }),
  },
  'RestartedFromSchema',
  { ref: 'RestartedFrom' },
)

export type RestartedFrom = Static<typeof RestartedFromSchema>

export const FlowPreviewSchema = Type.Object(
  {
    value: FlowValueSchema,
    path: Type.Optional(Type.String()),
    args: ScriptArgsSchema,
    tag: Type.Optional(Type.String()),
    restarted_from: Type.Optional(RestartedFromSchema),
    temp_script_refs: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.String(), {
          description:
            'Map of relative-import script path -> temp storage hash, propagated to each flow step so inline-script relative imports resolve from not-yet-deployed local content instead of the deployed script',
        }),
        Type.Null(),
      ]),
    ),
    on_behalf_of: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Run the preview as this identity (an email, `u/<username>` or `g/<group>`) instead of the caller. Naming anyone other than yourself requires being an admin or a member of wm_deployers.',
        }),
        Type.Null(),
      ]),
    ),
    content: Type.Unknown(),
  },
  { ref: 'FlowPreview' },
)

export type FlowPreview = Static<typeof FlowPreviewSchema>

export const PolicySchema = Type.Object(
  {
    triggerables: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    triggerables_v2: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    s3_inputs: Type.Optional(Type.Array(Type.Object({}))),
    allowed_s3_keys: Type.Optional(
      Type.Array(
        Type.Object({
          s3_path: Type.Optional(Type.String()),
          resource: Type.Optional(Type.String()),
        }),
      ),
    ),
    execution_mode: Type.Optional(
      Type.Union(
        [
          Type.Literal('viewer'),
          Type.Literal('publisher'),
          Type.Literal('guest'),
          Type.Literal('anonymous'),
        ],
        {
          description:
            "Who may open the app, and who its runnables execute as. Optional, and what omitting it means depends on the operation: creating an app defaults it to `publisher` (runs on behalf of the app's publisher and requires an authenticated viewer), while updating one keeps the mode the app is already deployed under. Neither `anonymous`, which makes the app publicly executable, nor `guest`, which opens it to anyone the identity provider authenticates, is ever assumed. Widening an app to `guest` is gated by the `RestrictGuestAppDeployment` protection rule",
        },
      ),
    ),
    on_behalf_of: Type.Optional(
      Type.String({
        description:
          "The user or group the app runs as in anonymous or publisher mode (e.g. 'u/admin' or 'g/mygroup'). The authority for the app's identity.",
      }),
    ),
    on_behalf_of_email: Type.Optional(
      Type.String({
        description:
          'Address of `on_behalf_of`, written through from it on every save and returned as stored. Optional; when absent it is derived from `on_behalf_of`. Sending it is optional too; it must name the same account as `on_behalf_of`, and a pair that disagrees is rejected.',
      }),
    ),
    sandbox: Type.Optional(
      Type.Boolean({
        description:
          "Publisher opt-in to app sandbox isolation (alpha). When true the app is isolated from each viewer's Windmill session. When false/absent the app runs same-origin with the session of viewers who are members of the app's workspace; anonymous viewers and everyone else always get the isolated render.\n",
      }),
    ),
    frontend_sdk_scopes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "Raw apps: author-declared scopes for the frontend SDK token. Takes effect only when `sandbox` is also true — an unsandboxed bundle runs with the viewer's own session, so no token is advertised or minted for it and this list stays inert. On a sandboxed app a non-empty list lets viewers mint (after consenting) a short-lived token carrying their own identity restricted to these scopes, handed to the app bundle so `windmill-client` calls run as the viewer. Must be a subset of the server's curated allowlist (jobs:run, jobs:read, users:read, resources:read, variables:read, flow_conversations:read, flow_conversations:write). Every such token can call whoami without consent, whether `users:read` is declared or not.\n",
      }),
    ),
  },
  { ref: 'Policy' },
)

export type Policy = Static<typeof PolicySchema>

export const ListableAppSchema = Type.Object(
  {
    id: Type.Integer(),
    workspace_id: Type.String(),
    path: Type.String(),
    summary: Type.String(),
    version: Type.Integer(),
    extra_perms: Type.Record(Type.String(), Type.Boolean()),
    starred: Type.Optional(Type.Boolean()),
    edited_at: Type.String({ format: 'date-time' }),
    execution_mode: Type.Union([
      Type.Literal('viewer'),
      Type.Literal('publisher'),
      Type.Literal('guest'),
      Type.Literal('anonymous'),
    ]),
    raw_app: Type.Optional(Type.Boolean()),
    labels: Type.Optional(Type.Array(Type.String(), { default: [] })),
    is_draft: Type.Optional(
      Type.Boolean({
        description:
          'True when the authed user has a draft for this app — either no\ndeployed row exists at this path (draft-only) or the user has\nsaved a per-user draft on top of the deployed row.\n',
      }),
    ),
    draft_only: Type.Optional(
      Type.Boolean({
        description: 'No deployed counterpart exists at this path — the draft is the whole item.',
      }),
    ),
    draft_path: Type.Optional(
      Type.String({
        description:
          "User-typed path the editor has staged but not yet deployed.\nSourced from the draft JSON's `draft_path` field (the editor\nonly writes it when the typed path differs from the deployed\none). Lets the home list render the meaningful name instead of\nthe autogenerated `u/{user}/draft_{uuid}` URL path. Omitted\nwhen unchanged.\n",
      }),
    ),
    draft_users: Type.Optional(
      Type.Array(
        Type.Object({ username: Type.Optional(Type.Union([Type.String(), Type.Null()])) }),
        {
          description:
            "Workspace users (including the authed user, and the legacy\nNULL-email row if any) who have a per-user draft at this\npath. Drives the home page's user-avatar circles inside the\nDraft badge. Omitted when no drafts exist.\n",
        },
      ),
    ),
    inherited_labels: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Labels inherited from the parent folder, computed at read time. Read-only — edit them on the folder.\n',
      }),
    ),
  },
  { ref: 'ListableApp' },
)

export type ListableApp = Static<typeof ListableAppSchema>

export const ScopeDefinitionSchema = Type.Object(
  {
    value: Type.String(),
    label: Type.String(),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    requires_resource_path: Type.Boolean(),
  },
  { ref: 'ScopeDefinition' },
)

export type ScopeDefinition = Static<typeof ScopeDefinitionSchema>

export const TokenAdminRelianceSchema = Type.Object(
  {
    workspace_id: Type.String(),
    username: Type.String({ description: "the caller's username in the workspace" }),
    folders: Type.Array(Type.String(), {
      description:
        'folders within the scopes the caller cannot read, or write to when `folders_write` (first 50)',
    }),
    folders_total: Type.Integer(),
    folders_write: Type.Boolean({
      description:
        'the folders are ones the caller cannot write to (the token can change items),\nrather than ones they cannot read\n',
    }),
    other_users_items: Type.Integer({
      description: "items under other users' paths not shared with the caller",
    }),
    assets: Type.Array(
      Type.Object({
        runnable_kind: Type.String(),
        runnable_path: Type.String(),
        kind: Type.String(),
        path: Type.String(),
      }),
      { description: 'resources the runnables named by the scopes reference' },
    ),
    admin_only: Type.Array(Type.String(), { description: 'admin-only actions the scopes allow' }),
  },
  { ref: 'TokenAdminReliance' },
)

export type TokenAdminReliance = Static<typeof TokenAdminRelianceSchema>

export const TokenWorkspaceAccessSchema = Type.Object(
  {
    workspace_id: Type.String(),
    usable: Type.Boolean({ description: 'whether the token is accepted in this workspace at all' }),
    is_admin: Type.Optional(Type.Boolean()),
    is_operator: Type.Optional(Type.Boolean()),
    groups: Type.Optional(Type.Array(Type.String())),
    folders: Type.Optional(
      Type.Array(
        Type.Object({ name: Type.String(), write: Type.Boolean(), owner: Type.Boolean() }),
      ),
    ),
  },
  { ref: 'TokenWorkspaceAccess' },
)

export type TokenWorkspaceAccess = Static<typeof TokenWorkspaceAccessSchema>

export const TokenRouteCheckSchema = Type.Object(
  {
    method: Type.String(),
    path: Type.String(),
    allowed: Type.Boolean(),
    reason: Type.Optional(
      Type.String({ description: 'why the route layer refuses the token, when it does' }),
    ),
  },
  { ref: 'TokenRouteCheck' },
)

export type TokenRouteCheck = Static<typeof TokenRouteCheckSchema>

export const TokenIntrospectionSchema = Type.Object(
  {
    kind: Type.Union([
      Type.Literal('session'),
      Type.Literal('api_token'),
      Type.Literal('jwt'),
      Type.Literal('external'),
      Type.Literal('superadmin_secret'),
    ]),
    email: Type.String(),
    username: Type.String(),
    label: Type.Optional(Type.String()),
    token_prefix: Type.Optional(Type.String()),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    expiration: Type.Optional(Type.String({ format: 'date-time' })),
    workspace_id: Type.Optional(
      Type.String({
        description: 'the one workspace the token is bound to; absent when it is not bound',
      }),
    ),
    workspace_ids: Type.Optional(
      Type.Array(Type.String(), {
        description: 'the workspaces a signed token is bound to, when it names several',
      }),
    ),
    scopes: Type.Optional(
      Type.Array(Type.String(), { description: 'absent when the token is unrestricted' }),
    ),
    read_only: Type.Boolean(),
    admin_withheld: Type.Boolean({
      description:
        "the token does not carry its owner's workspace admin rights; the rights it does hold\nin a workspace are in `workspace`\n",
    }),
    super_admin: Type.Boolean({
      description:
        'whether the token reaches superadmin routes: its owner is a superadmin, and it is\nneither a job token nor one that withholds those rights\n',
    }),
    allowed_ips: Type.Optional(Type.Array(Type.String())),
    job_id: Type.Optional(Type.String({ format: 'uuid' })),
    workspace: Type.Optional(TokenWorkspaceAccessSchema),
    route: Type.Optional(TokenRouteCheckSchema),
  },
  { ref: 'TokenIntrospection' },
)

export type TokenIntrospection = Static<typeof TokenIntrospectionSchema>

export const ScopeDomainSchema = Type.Object(
  {
    name: Type.String(),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    scopes: Type.Array(ScopeDefinitionSchema),
  },
  { ref: 'ScopeDomain' },
)

export type ScopeDomain = Static<typeof ScopeDomainSchema>

export const ListableRawAppSchema = Type.Object(
  {
    workspace_id: Type.String(),
    path: Type.String(),
    summary: Type.String(),
    extra_perms: Type.Record(Type.String(), Type.Boolean()),
    starred: Type.Optional(Type.Boolean()),
    version: Type.Number(),
    edited_at: Type.String({ format: 'date-time' }),
    labels: Type.Optional(Type.Array(Type.String(), { default: [] })),
    inherited_labels: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Labels inherited from the parent folder, computed at read time. Read-only — edit them on the folder.\n',
      }),
    ),
  },
  { ref: 'ListableRawApp' },
)

export type ListableRawApp = Static<typeof ListableRawAppSchema>

export const AppWithLastVersionSchema = Type.Object(
  {
    id: Type.Integer(),
    workspace_id: Type.String(),
    path: Type.String(),
    summary: Type.String(),
    versions: Type.Array(Type.Integer()),
    created_by: Type.String(),
    created_at: Type.String({ format: 'date-time' }),
    value: Type.Any(),
    policy: PolicySchema,
    execution_mode: Type.Union([
      Type.Literal('viewer'),
      Type.Literal('publisher'),
      Type.Literal('anonymous'),
    ]),
    extra_perms: Type.Record(Type.String(), Type.Boolean()),
    custom_path: Type.Optional(Type.String()),
    raw_app: Type.Boolean(),
    bundle_secret: Type.Optional(Type.String()),
    labels: Type.Optional(Type.Array(Type.String(), { default: [] })),
  },
  { ref: 'AppWithLastVersion' },
)

export type AppWithLastVersion = Static<typeof AppWithLastVersionSchema>

export const AppDeployedSchema = Type.Object(
  {
    path: Type.String({
      description: 'Where the app now lives, which differs from the request path on a rename.',
    }),
    version: Type.Integer(),
  },
  {
    ref: 'AppDeployed',
    description:
      'What a deploy of an existing app answers with. `version` is the one this call wrote, which is what an editor pins as the fork base of the draft it starts next: reading the head back afterwards cannot tell it from a deploy that landed beside it. A metadata-only update writes none and reports the head it kept.',
  },
)

export type AppDeployed = Static<typeof AppDeployedSchema>

export const AppHistorySchema = Type.Object(
  {
    version: Type.Integer(),
    deployment_msg: Type.Optional(Type.String()),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    created_by: Type.Optional(Type.String()),
  },
  { ref: 'AppHistory' },
)

export type AppHistory = Static<typeof AppHistorySchema>

export const EmbedTokenResponseSchema = Type.Object(
  {
    token: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Scoped token for the app. For sandboxed low-code apps this is the embed token handed to the opaque iframe. For a raw app it is the viewer-scoped frontend SDK token, returned only when the app is sandboxed, its policy declares frontend_sdk_scopes, and the request carries sdk_consent=true. Absent for anonymous viewers and whenever no token is needed.\n',
        }),
        Type.Null(),
      ]),
    ),
    expiration: Type.Optional(
      Type.Union([
        Type.String({ format: 'date-time', description: 'Expiration of the embed token.' }),
        Type.Null(),
      ]),
    ),
    raw_app: Type.Boolean({
      description:
        'Raw apps render single-iframe and skip the opaque-viewer indirection and the embed token entirely. A sandboxed one may still carry a token here: the viewer-scoped frontend SDK token, which is a different credential from the low-code embed token.\n',
    }),
    sandbox: Type.Boolean({
      description:
        "Whether the viewer must render the app isolated, because the publisher opted in or because the viewer is not a member of the app's workspace. When false the viewer runs the app same-origin with its full session.",
    }),
    app_path: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "The resolved app path; the embedder uses it to scope the app's backing localStorage per app.",
        }),
        Type.Null(),
      ]),
    ),
    workspace_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "The resolved workspace; pairs with app_path so apps at the same path in different workspaces don't share a localStorage store.",
        }),
        Type.Null(),
      ]),
    ),
    sdk_scopes: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description:
            'Sandboxed raw apps: scopes the app policy declares for the frontend SDK token. Null when the app is unsandboxed, however the policy reads. The viewer renders these in the permission prompt; token stays absent until the endpoint is re-called with sdk_consent=true.\n',
        }),
        Type.Null(),
      ]),
    ),
    viewer_email: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The caller\'s own email, returned alongside sdk_scopes so the viewer can key its stored "do not ask again" per person.\n',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'EmbedTokenResponse' },
)

export type EmbedTokenResponse = Static<typeof EmbedTokenResponseSchema>

export const FlowVersionSchema = Type.Object(
  {
    id: Type.Integer(),
    created_at: Type.String({ format: 'date-time' }),
    deployment_msg: Type.Optional(Type.String()),
    created_by: Type.Optional(Type.String()),
  },
  { ref: 'FlowVersion' },
)

export type FlowVersion = Static<typeof FlowVersionSchema>

export const SlackTokenSchema = Type.Object(
  {
    access_token: Type.String(),
    team: Type.Optional(Type.Object({ id: Type.String(), name: Type.String() })),
  },
  { ref: 'SlackToken' },
)

export type SlackToken = Static<typeof SlackTokenSchema>

export const TokenResponseSchema = Type.Object(
  {
    access_token: Type.String(),
    expires_in: Type.Optional(Type.Integer()),
    refresh_token: Type.Optional(Type.String()),
    scope: Type.Optional(Type.Array(Type.String())),
    grant_type: Type.Optional(Type.String()),
    resource_fields: Type.Optional(
      Type.Record(Type.String(), Type.Any(), {
        description:
          "Resource fields the provider's `connect_fields` picked on connect (Salesforce's instance_url, Docusign's account_id and base_uri, QuickBooks' realmId), for the connect dialog to prefill.\n",
      }),
    ),
  },
  { ref: 'TokenResponse' },
)

export type TokenResponse = Static<typeof TokenResponseSchema>

export const HubScriptKindSchema = Type.Union(
  [
    Type.Literal('script'),
    Type.Literal('failure'),
    Type.Literal('trigger'),
    Type.Literal('approval'),
  ],
  { ref: 'HubScriptKind' },
)

export type HubScriptKind = Static<typeof HubScriptKindSchema>

export const PolarsClientKwargsSchema = Type.Object(
  { region_name: Type.String() },
  { ref: 'PolarsClientKwargs' },
)

export type PolarsClientKwargs = Static<typeof PolarsClientKwargsSchema>

export const DbtWarehousesSchema = Type.Record(
  Type.String(),
  Type.Object({ resource_path: Type.String(), target: Type.Optional(Type.String()) }),
  {
    ref: 'DbtWarehouses',
    description:
      'Warehouses a dbt project may run against, by name. `main` is the one a project gets when its descriptor names none. Each entry points at a resource; it never holds credentials.',
  },
)

export type DbtWarehouses = Static<typeof DbtWarehousesSchema>

export const DbtWarehouseConnectionSchema = Type.Object(
  {
    value: Type.Any({ description: 'the resolved resource, rendered into profiles.yml' }),
    target: Type.Optional(Type.String()),
    resource_type: Type.Optional(
      Type.String({
        description:
          'decides whether the value is translated into a profiles.yml target or already is one',
      }),
    ),
  },
  { ref: 'DbtWarehouseConnection' },
)

export type DbtWarehouseConnection = Static<typeof DbtWarehouseConnectionSchema>

export const S3PermissionRuleSchema = Type.Object(
  { pattern: Type.String(), allow: Type.String() },
  { ref: 'S3PermissionRule' },
)

export type S3PermissionRule = Static<typeof S3PermissionRuleSchema>

export const LargeFileStorageSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union([
        Type.Literal('S3Storage'),
        Type.Literal('AzureBlobStorage'),
        Type.Literal('AzureWorkloadIdentity'),
        Type.Literal('S3AwsOidc'),
        Type.Literal('GoogleCloudStorage'),
      ]),
    ),
    s3_resource_path: Type.Optional(Type.String()),
    azure_blob_resource_path: Type.Optional(Type.String()),
    gcs_resource_path: Type.Optional(Type.String()),
    public_resource: Type.Optional(Type.Boolean()),
    advanced_permissions: Type.Optional(Type.Array(S3PermissionRuleSchema)),
    secondary_storage: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Object({
          type: Type.Optional(
            Type.Union([
              Type.Literal('S3Storage'),
              Type.Literal('AzureBlobStorage'),
              Type.Literal('AzureWorkloadIdentity'),
              Type.Literal('S3AwsOidc'),
              Type.Literal('GoogleCloudStorage'),
            ]),
          ),
          s3_resource_path: Type.Optional(Type.String()),
          azure_blob_resource_path: Type.Optional(Type.String()),
          gcs_resource_path: Type.Optional(Type.String()),
          public_resource: Type.Optional(Type.Boolean()),
        }),
      ),
    ),
  },
  { ref: 'LargeFileStorage' },
)

export type LargeFileStorage = Static<typeof LargeFileStorageSchema>

export const DucklakeSettingsSchema = Type.Object(
  {
    ducklakes: Type.Record(
      Type.String(),
      Type.Object({
        catalog: Type.Object({
          resource_type: Type.Union([
            Type.Literal('postgresql'),
            Type.Literal('mysql'),
            Type.Literal('instance'),
            Type.Literal('external_instance'),
          ]),
          resource_path: Type.Optional(Type.String()),
        }),
        storage: Type.Object({ storage: Type.Optional(Type.String()), path: Type.String() }),
        extra_args: Type.Optional(Type.String()),
        fork_behavior: Type.Optional(
          Type.Union([Type.Literal('isolated'), Type.Literal('shared')], {
            description:
              'Fork workspaces only - how this lake behaves in the fork, stamped at fork creation. Absent = isolated (fork-scoped namespace + read-defer to parent).',
          }),
        ),
        maintenance: Type.Optional(
          Type.Object(
            {
              enabled: Type.Boolean(),
              schedule: Type.Optional(
                Type.String({
                  description:
                    'cron cadence (v2, UTC); defaults to daily at 03h with a per-lake minute offset',
                }),
              ),
              retention_days: Type.Optional(
                Type.Integer({
                  description:
                    'snapshot retention window in days (default 7); time-travel older than this stops working',
                }),
              ),
              compaction: Type.Optional(
                Type.Boolean({ description: 'merge adjacent small parquet files (default true)' }),
              ),
              orphan_cleanup: Type.Optional(
                Type.Boolean({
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
  },
  { ref: 'DucklakeSettings' },
)

export type DucklakeSettings = Static<typeof DucklakeSettingsSchema>

export const DataTableSettingsSchema = Type.Object(
  {
    datatables: Type.Record(
      Type.String(),
      Type.Object({
        database: Type.Optional(
          Type.Object(
            {
              resource_type: Type.Union([
                Type.Literal('postgresql'),
                Type.Literal('instance'),
                Type.Literal('external_instance'),
              ]),
              resource_path: Type.Optional(Type.String()),
            },
            {
              description:
                "Set on an entry that owns its database. Absent on a fork's entry, which points at another workspace's data table instead.",
            },
          ),
        ),
        reference: Type.Optional(
          Type.Object(
            { workspace_id: Type.String(), datatable: Type.String() },
            {
              description:
                'The workspace and data table that govern this one. Server-owned: written by fork creation, and carried across a settings save whatever the request says.',
            },
          ),
        ),
        governed_by: Type.Optional(
          Type.Object(
            { workspace_id: Type.String(), datatable: Type.String() },
            {
              description:
                'On a clone, the data table it was copied from, whose roles it takes. Server-owned like `reference`.',
            },
          ),
        ),
        migrations_enabled: Type.Optional(
          Type.Boolean({
            description: 'Whether the SQL migrations feature is opted in for this data table',
          }),
        ),
        forked_from: Type.Optional(
          Type.Object(
            { schema: Type.Optional(Type.Any({ description: 'Schema snapshot at fork time' })) },
            { description: 'Fork origin info with schema snapshot' },
          ),
        ),
      }),
    ),
  },
  { ref: 'DataTableSettings' },
)

export type DataTableSettings = Static<typeof DataTableSettingsSchema>

export const DatatableMigrationSchema = Type.Object(
  {
    datatable: Type.String(),
    timestamp: Type.Integer(),
    name: Type.String(),
    code_up: Type.String(),
    code_down: Type.Optional(Type.String()),
  },
  { ref: 'DatatableMigration' },
)

export type DatatableMigration = Static<typeof DatatableMigrationSchema>

export const DatatableMigrationWithStatusSchema = Type.Object(
  {
    timestamp: Type.Integer(),
    name: Type.String(),
    code_up: Type.String(),
    code_down: Type.Optional(Type.String()),
    status: Type.Union([Type.Literal('ran'), Type.Literal('not_run'), Type.Literal('unknown')]),
    schemas: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'the schemas its `-- schemas` annotation declares; absent when it applies to the whole database',
      }),
    ),
    blocked_by: Type.Optional(
      Type.Integer({
        description:
          'when not run, the earliest pending migration that must be applied first; when run, the latest applied migration that must be rolled back first',
      }),
    ),
  },
  { ref: 'DatatableMigrationWithStatus' },
)

export type DatatableMigrationWithStatus = Static<typeof DatatableMigrationWithStatusSchema>

export const DataTableSchemaSchema = Type.Object(
  {
    datatable_name: Type.String(),
    schemas: Type.Record(
      Type.String(),
      Type.Record(
        Type.String(),
        Type.Record(
          Type.String(),
          Type.String({ description: "Compact type: 'type[?][=default]' where ? means nullable" }),
          { description: 'Columns in this table' },
        ),
        { description: 'Tables in this schema' },
      ),
      {
        description:
          "Hierarchical schema: schema_name -> table_name -> column_name -> compact_type (e.g. 'int4', 'text?', 'int4?=0')",
      },
    ),
    error: Type.Optional(Type.String()),
  },
  { ref: 'DataTableSchema' },
)

export type DataTableSchema = Static<typeof DataTableSchemaSchema>

export const DataTableTablesSchema = Type.Object(
  {
    datatable_name: Type.String(),
    schemas: Type.Record(Type.String(), Type.Array(Type.String()), {
      description: 'Hierarchical metadata: schema_name -> table_names',
    }),
    error: Type.Optional(Type.String()),
    instance: Type.Boolean({
      description:
        'on the instance database, the only kind that can be under roles or have its access edited',
    }),
    permissioned: Type.Boolean(),
    usable_roles: Type.Array(Type.String(), {
      description: 'the roles the caller may connect as, by name; empty when not under roles',
    }),
    default_role: Type.String(),
    can_create_schema: Type.Boolean({
      description: 'whether the role the listing connected as may create schemas',
    }),
    creatable_schemas: Type.Array(Type.String(), {
      description: 'the schemas the role the listing connected as may create in',
    }),
    migrations_enabled: Type.Boolean({
      description:
        'whether its schema is kept as versioned migrations, which a change made with plain SQL would bypass',
    }),
  },
  { ref: 'DataTableTables' },
)

export type DataTableTables = Static<typeof DataTableTablesSchema>

export const DataTableTableSchemaSchema = Type.Object(
  {
    datatable_name: Type.String(),
    schema_name: Type.String(),
    table_name: Type.String(),
    columns: Type.Record(
      Type.String(),
      Type.String({ description: "Compact type: 'type[?][=default]' where ? means nullable" }),
      { description: 'Columns in this table: column_name -> compact_type' },
    ),
  },
  { ref: 'DataTableTableSchema' },
)

export type DataTableTableSchema = Static<typeof DataTableTableSchemaSchema>

export const DynamicInputDataSchema = Type.Object(
  {
    entrypoint_function: Type.String({
      description: 'Name of the function to execute for dynamic select',
    }),
    args: Type.Optional(Type.Object({}, { description: 'Arguments to pass to the function' })),
    runnable_ref: Type.Union([
      Type.Object({
        source: Type.Literal('deployed'),
        path: Type.String({ description: 'Path to the deployed script or flow' }),
        runnable_kind: RunnableKindSchema,
      }),
      Type.Object({
        source: Type.Literal('inline'),
        code: Type.String({ description: 'Code content for inline execution' }),
        language: Type.Optional(ScriptLangSchema),
      }),
    ]),
  },
  { ref: 'DynamicInputData' },
)

export type DynamicInputData = Static<typeof DynamicInputDataSchema>

export const WindmillLargeFileSchema = Type.Object(
  { s3: Type.String() },
  { ref: 'WindmillLargeFile' },
)

export type WindmillLargeFile = Static<typeof WindmillLargeFileSchema>

export const StorageFolderSchema = Type.Object(
  {
    prefix: Type.String({ description: "Full key prefix of the folder, ending with '/'" }),
    name: Type.String({ description: "Last path segment, without the trailing '/'" }),
  },
  { ref: 'StorageFolder' },
)

export type StorageFolder = Static<typeof StorageFolderSchema>

export const StorageFileSchema = Type.Object(
  {
    key: Type.String(),
    name: Type.String(),
    size: Type.Optional(Type.Integer()),
    last_modified: Type.Optional(Type.String()),
  },
  { ref: 'StorageFile' },
)

export type StorageFile = Static<typeof StorageFileSchema>

export const WindmillFileMetadataSchema = Type.Object(
  {
    mime_type: Type.Optional(Type.String()),
    size_in_bytes: Type.Optional(Type.Integer()),
    last_modified: Type.Optional(Type.String({ format: 'date-time' })),
    expires: Type.Optional(Type.String({ format: 'date-time' })),
    version_id: Type.Optional(Type.String()),
  },
  { ref: 'WindmillFileMetadata' },
)

export type WindmillFileMetadata = Static<typeof WindmillFileMetadataSchema>

export const WindmillFilePreviewSchema = Type.Object(
  {
    msg: Type.Optional(Type.String()),
    content: Type.Optional(Type.String()),
    content_type: Type.Union([
      Type.Literal('RawText'),
      Type.Literal('Csv'),
      Type.Literal('Parquet'),
      Type.Literal('Unknown'),
    ]),
  },
  { ref: 'WindmillFilePreview' },
)

export type WindmillFilePreview = Static<typeof WindmillFilePreviewSchema>

export const S3ResourceSchema = Type.Object(
  {
    bucket: Type.String(),
    region: Type.String(),
    endPoint: Type.String(),
    useSSL: Type.Boolean(),
    accessKey: Type.Optional(Type.String()),
    secretKey: Type.Optional(Type.String()),
    pathStyle: Type.Boolean(),
  },
  { ref: 'S3Resource' },
)

export type S3Resource = Static<typeof S3ResourceSchema>

export const AutoPullModeSchema = Type.Union(
  [Type.Literal('auto'), Type.Literal('webhook'), Type.Literal('polling')],
  { ref: 'AutoPullMode' },
)

export type AutoPullMode = Static<typeof AutoPullModeSchema>

export const AutoPullStatusSchema = Type.Object(
  {
    synced_sha: Type.Optional(Type.String()),
    at: Type.Integer(),
    job_id: Type.Optional(Type.String({ format: 'uuid' })),
    success: Type.Boolean(),
    error: Type.Optional(Type.String()),
  },
  { ref: 'AutoPullStatus' },
)

export type AutoPullStatus = Static<typeof AutoPullStatusSchema>

export const AutoPullSettingsSchema = Type.Object(
  {
    enabled: Type.Boolean(),
    mode: Type.Optional(AutoPullModeSchema),
    poll_interval_s: Type.Optional(Type.Integer()),
    sync_forks: Type.Optional(Type.Boolean()),
    webhook_id: Type.Optional(Type.Integer()),
    webhook_secret: Type.Optional(Type.String()),
    webhook_url: Type.Optional(Type.String()),
    webhook_error: Type.Optional(Type.String()),
    webhook_verified_id: Type.Optional(
      Type.Integer({
        description:
          'The webhook_id a delivery from the host last arrived for. Polling relaxes to about every 10 minutes only while it matches webhook_id. Set by the server.',
      }),
    ),
    last_synced_sha: Type.Optional(Type.Record(Type.String(), Type.String())),
    last_pull_status: Type.Optional(AutoPullStatusSchema),
    enabled_by: Type.Optional(
      Type.String({
        description:
          'Email of the admin automatic pulls apply changes as. Set by the server when the settings are saved.',
      }),
    ),
  },
  { ref: 'AutoPullSettings' },
)

export type AutoPullSettings = Static<typeof AutoPullSettingsSchema>

export const GitCredentialStatusSchema = Type.Object(
  {
    provider: Type.Literal('gitlab'),
    token_id: Type.Optional(Type.Integer()),
    expires_at: Type.Optional(
      Type.String({ format: 'date', description: 'absent for a non-expiring token' }),
    ),
    scopes: Type.Optional(Type.Array(Type.String())),
    rotatable: Type.Boolean({ description: 'whether this workspace renews the credential itself' }),
    checked_at: Type.Integer(),
    error: Type.Optional(Type.String()),
  },
  {
    ref: 'GitCredentialStatus',
    description: "server-owned, what the repo's own credential reports about itself",
  },
)

export type GitCredentialStatus = Static<typeof GitCredentialStatusSchema>

export const GitRepositorySettingsSchema = Type.Object(
  {
    script_path: Type.Optional(Type.String()),
    git_repo_resource_path: Type.String(),
    use_individual_branch: Type.Optional(Type.Boolean()),
    group_by_folder: Type.Optional(Type.Boolean()),
    collapsed: Type.Optional(Type.Boolean()),
    settings: Type.Optional(
      Type.Object({
        include_path: Type.Optional(Type.Array(Type.String())),
        include_type: Type.Optional(Type.Array(GitSyncObjectTypeSchema)),
        exclude_path: Type.Optional(Type.Array(Type.String())),
        extra_include_path: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    exclude_types_override: Type.Optional(Type.Array(GitSyncObjectTypeSchema)),
    auto_pull: Type.Optional(AutoPullSettingsSchema),
    promotion_open_prs: Type.Optional(Type.Boolean()),
    fork_open_prs: Type.Optional(Type.Boolean()),
    ai_review_prs: Type.Optional(
      Type.Boolean({
        description: "review every pull request against the tracked branch with the workspace's AI",
      }),
    ),
    open_pr_error: Type.Optional(
      Type.String({
        description: 'server-owned, last failure opening a PR for a deploy branch of this repo',
      }),
    ),
    credential: Type.Optional(GitCredentialStatusSchema),
  },
  { ref: 'GitRepositorySettings' },
)

export type GitRepositorySettings = Static<typeof GitRepositorySettingsSchema>

export const WorkspaceGitSyncSettingsSchema = Type.Object(
  { repositories: Type.Optional(Type.Array(GitRepositorySettingsSchema)) },
  { ref: 'WorkspaceGitSyncSettings' },
)

export type WorkspaceGitSyncSettings = Static<typeof WorkspaceGitSyncSettingsSchema>

export const WorkspaceDeployUISettingsSchema = Type.Object(
  {
    include_path: Type.Optional(Type.Array(Type.String())),
    include_type: Type.Optional(Type.Array(GitSyncObjectTypeSchema)),
  },
  { ref: 'WorkspaceDeployUISettings' },
)

export type WorkspaceDeployUISettings = Static<typeof WorkspaceDeployUISettingsSchema>

export const RemoteDeployTargetSchema = Type.Object(
  {
    base_url: Type.String({
      description: 'root URL of the remote Windmill instance, without /api',
    }),
    workspace_id: Type.String({
      description: 'workspace on the remote instance that deploys land in',
    }),
  },
  { ref: 'RemoteDeployTarget' },
)

export type RemoteDeployTarget = Static<typeof RemoteDeployTargetSchema>

export const RemoteDeployConnectionSchema = Type.Object(
  {
    remote_email: Type.String({
      description: 'identity the stored token has on the remote instance',
    }),
    proxy_key: Type.String({
      description:
        'goes in every proxy URL, `/w/{workspace}/remote_deploy/proxy/{proxy_key}/{route}`',
    }),
    connected_at: Type.String({ format: 'date-time' }),
  },
  { ref: 'RemoteDeployConnection' },
)

export type RemoteDeployConnection = Static<typeof RemoteDeployConnectionSchema>

export const RemoteDeployStatusSchema = Type.Object(
  {
    target: Type.Optional(RemoteDeployTargetSchema),
    connection: Type.Optional(RemoteDeployConnectionSchema),
  },
  { ref: 'RemoteDeployStatus' },
)

export type RemoteDeployStatus = Static<typeof RemoteDeployStatusSchema>

export const WorkspaceDefaultScriptsSchema = Type.Object(
  {
    order: Type.Optional(Type.Array(Type.String())),
    hidden: Type.Optional(Type.Array(Type.String())),
    default_script_content: Type.Optional(Type.Record(Type.String(), Type.String())),
  },
  { ref: 'WorkspaceDefaultScripts' },
)

export type WorkspaceDefaultScripts = Static<typeof WorkspaceDefaultScriptsSchema>

export const GitlabProjectSchema = Type.Object(
  {
    path_with_namespace: Type.String({
      description: "nested group path plus project name, which is also GitLab's project id",
    }),
    http_url_to_repo: Type.String(),
    default_branch: Type.Optional(Type.String()),
  },
  {
    ref: 'GitlabProject',
    description: 'a GitLab project a token can sync, as the resource form needs it',
  },
)

export type GitlabProject = Static<typeof GitlabProjectSchema>

export const MetricMetadataSchema = Type.Object(
  { id: Type.String(), name: Type.Optional(Type.String()) },
  { ref: 'MetricMetadata' },
)

export type MetricMetadata = Static<typeof MetricMetadataSchema>

export const ScalarMetricSchema = Type.Object(
  { metric_id: Type.Optional(Type.String()), value: Type.Number(), id: Type.Unknown() },
  { ref: 'ScalarMetric' },
)

export type ScalarMetric = Static<typeof ScalarMetricSchema>

export const MetricDataPointSchema = Type.Object(
  { timestamp: Type.String({ format: 'date-time' }), value: Type.Number() },
  { ref: 'MetricDataPoint' },
)

export type MetricDataPoint = Static<typeof MetricDataPointSchema>

export const TimeseriesMetricSchema = Type.Object(
  {
    metric_id: Type.Optional(Type.String()),
    values: Type.Array(MetricDataPointSchema),
    id: Type.Unknown(),
  },
  { ref: 'TimeseriesMetric' },
)

export type TimeseriesMetric = Static<typeof TimeseriesMetricSchema>

export const RawScriptForDependenciesSchema = Type.Object(
  { raw_code: Type.String(), path: Type.String(), language: ScriptLangSchema },
  { ref: 'RawScriptForDependencies' },
)

export type RawScriptForDependencies = Static<typeof RawScriptForDependenciesSchema>

export const ConcurrencyGroupSchema = Type.Object(
  { concurrency_key: Type.String(), total_running: Type.Number() },
  { ref: 'ConcurrencyGroup' },
)

export type ConcurrencyGroup = Static<typeof ConcurrencyGroupSchema>

export const ExtendedJobsSchema = Type.Object(
  {
    jobs: Type.Array(JobSchema),
    obscured_jobs: Type.Array(ObscuredJobSchema),
    omitted_obscured_jobs: Type.Optional(
      Type.Boolean({
        description: 'Obscured jobs omitted for security because of too specific filtering',
      }),
    ),
  },
  { ref: 'ExtendedJobs' },
)

export type ExtendedJobs = Static<typeof ExtendedJobsSchema>

export const ExportedUserSchema = Type.Object(
  {
    email: Type.String(),
    password_hash: Type.Optional(Type.String()),
    super_admin: Type.Boolean(),
    verified: Type.Boolean(),
    name: Type.Optional(Type.String()),
    company: Type.Optional(Type.String()),
    first_time_user: Type.Boolean(),
    username: Type.Optional(Type.String()),
  },
  { ref: 'ExportedUser' },
)

export type ExportedUser = Static<typeof ExportedUserSchema>

export const GlobalSettingSchema = Type.Object(
  { name: Type.String(), value: Type.Any() },
  { ref: 'GlobalSetting' },
)

export type GlobalSetting = Static<typeof GlobalSettingSchema>

export const InstanceConfigSchema = Type.Object(
  {
    global_settings: Type.Optional(
      Type.Any({
        description:
          'Global settings keyed by setting name. Known fields include base_url, license_key, retention_period_secs, smtp_settings, otel, etc. Unknown fields are preserved as-is.\n',
      }),
    ),
    worker_configs: Type.Optional(
      Type.Record(Type.String(), Type.Any(), {
        description:
          'Worker group configurations keyed by group name (e.g. "default", "gpu"). Each value contains worker_tags, init_bash, autoscaling, etc.\n',
      }),
    ),
  },
  {
    ref: 'InstanceConfig',
    description:
      'Unified instance configuration combining global settings and worker group configs',
  },
)

export type InstanceConfig = Static<typeof InstanceConfigSchema>

export const ConfigSchema = Type.Object(
  { name: Type.String(), config: Type.Optional(Type.Object({})) },
  { ref: 'Config' },
)

export type Config = Static<typeof ConfigSchema>

export const ExportedInstanceGroupSchema = Type.Object(
  {
    name: Type.String(),
    summary: Type.Optional(Type.String()),
    emails: Type.Optional(Type.Array(Type.String())),
    id: Type.Optional(Type.String()),
    scim_display_name: Type.Optional(Type.String()),
    external_id: Type.Optional(Type.String()),
    instance_role: Type.Optional(
      Type.Union([Type.Union([Type.Literal('superadmin'), Type.Literal('devops')]), Type.Null()]),
    ),
  },
  { ref: 'ExportedInstanceGroup' },
)

export type ExportedInstanceGroup = Static<typeof ExportedInstanceGroupSchema>

export const JobSearchHitSchema = Type.Object(
  { dancer: Type.Optional(Type.String()) },
  { ref: 'JobSearchHit' },
)

export type JobSearchHit = Static<typeof JobSearchHitSchema>

export const LogSearchHitSchema = Type.Object(
  {
    ts: Type.String({
      format: 'date-time',
      description: 'timestamp of the log line itself, not of the file containing it',
    }),
    host: Type.String(),
    level: Type.Union([
      Type.Literal('TRACE'),
      Type.Literal('DEBUG'),
      Type.Literal('INFO'),
      Type.Literal('WARN'),
      Type.Literal('ERROR'),
    ]),
    target: Type.Optional(
      Type.Union([
        Type.String({ description: 'the tracing target that emitted the line' }),
        Type.Null(),
      ]),
    ),
    message: Type.String(),
    file_path: Type.String({ description: 'the log file the line came from' }),
    line_no: Type.Integer({ description: 'offset of the line within its file' }),
  },
  { ref: 'LogSearchHit' },
)

export type LogSearchHit = Static<typeof LogSearchHitSchema>

export const AutoscalingEventSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    worker_group: Type.Optional(Type.String()),
    event_type: Type.Optional(Type.String()),
    desired_workers: Type.Optional(Type.Integer()),
    reason: Type.Optional(Type.String()),
    applied_at: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'AutoscalingEvent' },
)

export type AutoscalingEvent = Static<typeof AutoscalingEventSchema>

export const AutoscalingDecisionSchema = Type.Object(
  {
    recorded_at: Type.String({ format: 'date-time' }),
    worker_count: Type.Integer(),
    occupancy_rate_15s: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    occupancy_rate_5m: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    occupancy_rate_30m: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    jobs_waiting: Type.Record(Type.String(), Type.Integer()),
    decision: Type.String(),
  },
  { ref: 'AutoscalingDecision' },
)

export type AutoscalingDecision = Static<typeof AutoscalingDecisionSchema>

export const AutoscalingDiagnosticsSchema = Type.Object(
  {
    recording_until: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    recording_started_by: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    decision_count: Type.Integer(),
    decisions: Type.Array(AutoscalingDecisionSchema),
  },
  { ref: 'AutoscalingDiagnostics' },
)

export type AutoscalingDiagnostics = Static<typeof AutoscalingDiagnosticsSchema>

export const CriticalAlertSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ description: 'Unique identifier for the alert' })),
    alert_type: Type.Optional(Type.String({ description: 'Type of alert (e.g., critical_error)' })),
    message: Type.Optional(Type.String({ description: 'The message content of the alert' })),
    created_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'Time when the alert was created' }),
    ),
    acknowledged: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: 'Acknowledgment status of the alert, can be true, false, or null if not set',
        }),
        Type.Null(),
      ]),
    ),
    workspace_id: Type.Optional(
      Type.Union([
        Type.String({ description: 'Workspace id if the alert is in the scope of a workspace' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'CriticalAlert' },
)

export type CriticalAlert = Static<typeof CriticalAlertSchema>

export const CaptureTriggerKindSchema = Type.Union(
  [
    Type.Literal('webhook'),
    Type.Literal('http'),
    Type.Literal('websocket'),
    Type.Literal('kafka'),
    Type.Literal('default_email'),
    Type.Literal('nats'),
    Type.Literal('postgres'),
    Type.Literal('sqs'),
    Type.Literal('mqtt'),
    Type.Literal('amqp'),
    Type.Literal('gcp'),
    Type.Literal('azure'),
    Type.Literal('email'),
  ],
  { ref: 'CaptureTriggerKind' },
)

export type CaptureTriggerKind = Static<typeof CaptureTriggerKindSchema>

export const CaptureSchema = Type.Object(
  {
    trigger_kind: CaptureTriggerKindSchema,
    main_args: Type.Any(),
    preprocessor_args: Type.Any(),
    id: Type.Integer(),
    created_at: Type.String({ format: 'date-time' }),
  },
  { ref: 'Capture' },
)

export type Capture = Static<typeof CaptureSchema>

export const CaptureConfigSchema = Type.Object(
  {
    trigger_config: Type.Optional(Type.Any()),
    trigger_kind: CaptureTriggerKindSchema,
    error: Type.Optional(Type.String()),
    last_server_ping: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'CaptureConfig' },
)

export type CaptureConfig = Static<typeof CaptureConfigSchema>

export const RoleCapabilitiesPatchSchema = Type.Object(
  {
    code: Type.Optional(Type.Boolean()),
    flows: Type.Optional(AuthorLevelSchema),
    apps: Type.Optional(AuthorLevelSchema),
    manage_schedules: Type.Optional(Type.Boolean()),
    manage_triggers: Type.Optional(Type.Boolean()),
    run: Type.Optional(Type.Boolean()),
    fork: Type.Optional(Type.Boolean()),
    visibility: Type.Optional(Type.Record(Type.String(), Type.Boolean())),
  },
  {
    ref: 'RoleCapabilitiesPatch',
    description: 'A partial RoleCapabilities; an unset key falls through to the layer below.',
  },
)

export type RoleCapabilitiesPatch = Static<typeof RoleCapabilitiesPatchSchema>

export const RoleDefinitionSchema = Type.Object(
  {
    name: Type.String(),
    label: Type.Optional(Type.String()),
    capabilities: Type.Optional(RoleCapabilitiesPatchSchema),
  },
  { ref: 'RoleDefinition', description: 'One entry of the `workspace_roles` instance setting.' },
)

export type RoleDefinition = Static<typeof RoleDefinitionSchema>

export const RoleOverrideSchema = Type.Object(
  { label: Type.Optional(Type.String()), capabilities: Type.Optional(RoleCapabilitiesPatchSchema) },
  { ref: 'RoleOverride' },
)

export type RoleOverride = Static<typeof RoleOverrideSchema>

export const RoleOverridesSchema = Type.Record(Type.String(), RoleOverrideSchema, {
  ref: 'RoleOverrides',
  description:
    "A workspace's overrides keyed by role name; a name the instance does not define adds a workspace-only role (EE).",
})

export type RoleOverrides = Static<typeof RoleOverridesSchema>

export const EffectiveRoleSchema = Type.Object(
  {
    name: Type.String(),
    label: Type.String(),
    capabilities: RoleCapabilitiesSchema,
    source: Type.Union([Type.Literal('instance'), Type.Literal('workspace')]),
    overridden: Type.Boolean(),
  },
  { ref: 'EffectiveRole' },
)

export type EffectiveRole = Static<typeof EffectiveRoleSchema>

export const WorkspaceRolesSchema = Type.Object(
  {
    roles: Type.Array(EffectiveRoleSchema),
    overrides: RoleOverridesSchema,
    custom_roles_enabled: Type.Boolean({
      description: 'Whether this workspace may add roles of its own.',
    }),
    my_role: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    my_capabilities: RoleCapabilitiesSchema,
  },
  { ref: 'WorkspaceRoles' },
)

export type WorkspaceRoles = Static<typeof WorkspaceRolesSchema>

export const DeployEventKindSchema = Type.Union(
  [Type.Literal('write'), Type.Literal('delete'), Type.Literal('rename_from')],
  {
    ref: 'DeployEventKind',
    description:
      'What a deploy event did to the path it is recorded against: `write` (the path holds an item\nafter the event), `delete` (it does not), or `rename_from` (the path was vacated by a rename\nto another path). Create and update are not distinguished. Omitted when no such event has\nbeen recorded for that side, which counts as no evidence.\n',
  },
)

export type DeployEventKind = Static<typeof DeployEventKindSchema>

export const DeployEventOriginSchema = Type.Union(
  [Type.Literal('authored'), Type.Literal('sync')],
  {
    ref: 'DeployEventOrigin',
    description:
      'Who caused a deploy event: `authored` (written in that workspace by the requester) or `sync`\n(applied there by a git-sync pull or a workspace-to-workspace deploy). Only an authored\nremoval is evidence that the workspace dropped the item on purpose. Omitted when no such\nevent has been recorded for that side.\n',
  },
)

export type DeployEventOrigin = Static<typeof DeployEventOriginSchema>

export const WorkspaceItemDiffSchema = Type.Object(
  {
    kind: Type.Union(
      [
        Type.Literal('script'),
        Type.Literal('flow'),
        Type.Literal('app'),
        Type.Literal('raw_app'),
        Type.Literal('resource'),
        Type.Literal('variable'),
        Type.Literal('resource_type'),
        Type.Literal('folder'),
        Type.Literal('schedule'),
        Type.Literal('http_trigger'),
        Type.Literal('websocket_trigger'),
        Type.Literal('kafka_trigger'),
        Type.Literal('nats_trigger'),
        Type.Literal('postgres_trigger'),
        Type.Literal('mqtt_trigger'),
        Type.Literal('amqp_trigger'),
        Type.Literal('sqs_trigger'),
        Type.Literal('gcp_trigger'),
        Type.Literal('azure_trigger'),
        Type.Literal('email_trigger'),
      ],
      { description: 'Type of the item' },
    ),
    path: Type.String({ description: 'Path of the item in the workspace' }),
    ahead: Type.Integer({ description: 'Number of versions source is ahead of target' }),
    behind: Type.Integer({ description: 'Number of versions source is behind target' }),
    has_changes: Type.Boolean({ description: 'Whether the item has any differences' }),
    exists_in_source: Type.Boolean({ description: 'If the item exists in the source workspace' }),
    exists_in_fork: Type.Boolean({ description: 'If the item exists in the fork workspace' }),
    fork_last_event_kind: Type.Optional(DeployEventKindSchema),
    fork_last_event_origin: Type.Optional(DeployEventOriginSchema),
    source_last_event_kind: Type.Optional(DeployEventKindSchema),
    source_last_event_origin: Type.Optional(DeployEventOriginSchema),
  },
  { ref: 'WorkspaceItemDiff' },
)

export type WorkspaceItemDiff = Static<typeof WorkspaceItemDiffSchema>

export const CompareSummarySchema = Type.Object(
  {
    total_diffs: Type.Integer({ description: 'Total number of items with differences' }),
    total_ahead: Type.Integer({ description: 'Total number of ahead changes' }),
    total_behind: Type.Integer({ description: 'Total number of behind changes' }),
    scripts_changed: Type.Integer({ description: 'Number of scripts with differences' }),
    flows_changed: Type.Integer({ description: 'Number of flows with differences' }),
    apps_changed: Type.Integer({ description: 'Number of apps with differences' }),
    resources_changed: Type.Integer({ description: 'Number of resources with differences' }),
    variables_changed: Type.Integer({ description: 'Number of variables with differences' }),
    resource_types_changed: Type.Integer({
      description: 'Number of resource types with differences',
    }),
    folders_changed: Type.Integer({ description: 'Number of folders with differences' }),
    schedules_changed: Type.Integer({ description: 'Number of schedules with differences' }),
    triggers_changed: Type.Integer({
      description: 'Number of triggers with differences (sum across all trigger kinds)',
    }),
    datatable_migrations_changed: Type.Integer({
      description: 'Number of data table migrations with differences',
    }),
    conflicts: Type.Integer({
      description: 'Number of items that are both ahead and behind (conflicts)',
    }),
  },
  { ref: 'CompareSummary' },
)

export type CompareSummary = Static<typeof CompareSummarySchema>

export const HiddenItemSchema = Type.Object(
  {
    kind: Type.String({ description: 'Type of the hidden item' }),
    path: Type.String({ description: 'Path of the hidden item' }),
  },
  { ref: 'HiddenItem' },
)

export type HiddenItem = Static<typeof HiddenItemSchema>

export const HiddenItemsSummarySchema = Type.Object(
  {
    total: Type.Integer({ description: 'Total number of hidden items on this side' }),
    by_kind: Type.Record(Type.String(), Type.Integer(), {
      description: 'Count of hidden items keyed by item kind (always populated)',
    }),
    items: Type.Array(HiddenItemSchema, {
      description:
        'Kind and path of each hidden item; only populated when the caller is an admin of the relevant side (empty otherwise)',
    }),
  },
  { ref: 'HiddenItemsSummary' },
)

export type HiddenItemsSummary = Static<typeof HiddenItemsSummarySchema>

export const WorkspaceComparisonSchema = Type.Object(
  {
    all_ahead_items_visible: Type.Boolean({
      description: 'All items with changes ahead are visible by the user of the request.',
    }),
    all_behind_items_visible: Type.Boolean({
      description: 'All items with changes behind are visible by the user of the request.',
    }),
    skipped_comparison: Type.Boolean({
      description:
        'Whether the comparison was skipped. This happens with old forks that where not being kept track of',
    }),
    diffs: Type.Array(WorkspaceItemDiffSchema, {
      description: 'List of differences found between workspaces',
    }),
    summary: CompareSummarySchema,
    hidden_ahead: HiddenItemsSummarySchema,
    hidden_behind: HiddenItemsSummarySchema,
    full_scan_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'For a pair outside the fork lineage, when its candidate set was last seeded by an explicit full scan. Absent when the pair has never been scanned (an empty `diffs` then says nothing about whether the workspaces agree) or when the pair is a lineage pair, which the tally keeps current.',
      }),
    ),
  },
  { ref: 'WorkspaceComparison' },
)

export type WorkspaceComparison = Static<typeof WorkspaceComparisonSchema>

export const ChannelInfoSchema = Type.Object(
  {
    channel_id: Type.String({
      description: 'The unique identifier of the channel',
      examples: ['19:channel123@thread.tacv2'],
    }),
    channel_name: Type.String({
      description: 'The display name of the channel',
      examples: ['General'],
    }),
    tenant_id: Type.String({
      description: 'The Microsoft Teams tenant identifier',
      examples: ['12345678-1234-1234-1234-123456789012'],
    }),
    service_url: Type.String({
      description: 'The service URL for the channel',
      examples: ['https://smba.trafficmanager.net/amer/12345678-1234-1234-1234-123456789012/'],
    }),
  },
  { ref: 'ChannelInfo' },
)

export type ChannelInfo = Static<typeof ChannelInfoSchema>

export const TeamInfoSchema = Type.Object(
  {
    team_id: Type.String({
      description: 'The unique identifier of the Microsoft Teams team',
      examples: ['19:abc123def456@thread.tacv2'],
    }),
    team_name: Type.String({
      description: 'The display name of the Microsoft Teams team',
      examples: ['Engineering Team'],
    }),
    channels: Type.Array(ChannelInfoSchema, { description: 'List of channels within the team' }),
  },
  { ref: 'TeamInfo' },
)

export type TeamInfo = Static<typeof TeamInfoSchema>

export const GithubInstallationsSchema = Type.Array(
  Type.Object({
    workspace_id: Type.Optional(Type.String()),
    installation_id: Type.Number(),
    account_id: Type.String(),
    repositories: Type.Array(Type.Object({ name: Type.String(), url: Type.String() })),
    total_count: Type.Number({
      description: 'Total number of repositories available for this installation',
    }),
    per_page: Type.Number({ description: 'Number of repositories loaded per page' }),
    error: Type.Optional(Type.String({ description: 'Error message if token retrieval failed' })),
    github_base_url: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Set for self-managed (GHES) installs. Cloud installs omit this field.',
        }),
        Type.Null(),
      ]),
    ),
    provisioned_by_admin: Type.Optional(
      Type.Boolean({
        description:
          'True when the installation was assigned by the instance super-admin from instance settings. Workspace admins cannot remove these.',
      }),
    ),
  }),
  { ref: 'GithubInstallations' },
)

export type GithubInstallations = Static<typeof GithubInstallationsSchema>

export const WorkspaceGithubInstallationSchema = Type.Object(
  { account_id: Type.String(), installation_id: Type.Number() },
  { ref: 'WorkspaceGithubInstallation' },
)

export type WorkspaceGithubInstallation = Static<typeof WorkspaceGithubInstallationSchema>

export const S3ObjectSchema = Type.Object(
  {
    s3: Type.String(),
    filename: Type.Optional(Type.String()),
    storage: Type.Optional(Type.String()),
    presigned: Type.Optional(Type.String()),
  },
  { ref: 'S3Object' },
)

export type S3Object = Static<typeof S3ObjectSchema>

export const TeamsChannelSchema = Type.Object(
  {
    team_id: Type.String({ minLength: 1, description: 'Microsoft Teams team ID' }),
    team_name: Type.String({ minLength: 1, description: 'Microsoft Teams team name' }),
    channel_id: Type.String({ minLength: 1, description: 'Microsoft Teams channel ID' }),
    channel_name: Type.String({ minLength: 1, description: 'Microsoft Teams channel name' }),
  },
  { ref: 'TeamsChannel' },
)

export type TeamsChannel = Static<typeof TeamsChannelSchema>

export const AssetProgressSchema = Type.Object(
  {
    asset_kind: AssetKindSchema,
    asset_path: Type.String(),
    status: Type.Union([
      Type.Literal('running'),
      Type.Literal('materialized'),
      Type.Literal('failed'),
    ]),
    row_count: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    error: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'AssetProgress' },
)

export type AssetProgress = Static<typeof AssetProgressSchema>

export const MaterializedPartitionSchema = Type.Object(
  {
    asset_kind: AssetKindSchema,
    asset_path: Type.String(),
    partition: Type.String(),
    status: Type.Union([
      Type.Literal('running'),
      Type.Literal('materialized'),
      Type.Literal('failed'),
    ]),
    snapshot_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    row_count: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    job_id: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    materialized_at: Type.String({ format: 'date-time' }),
    error: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'MaterializedPartition' },
)

export type MaterializedPartition = Static<typeof MaterializedPartitionSchema>

export const PartitionsInRangeSchema = Type.Object(
  {
    producer_path: Type.String({
      description:
        'the pipeline script that materializes the asset (managed `// materialize` target, or a partitioned writer using the SDK helpers) — the runnable a backfill launches',
    }),
    partition_kind: Type.Union([
      Type.Literal('daily'),
      Type.Literal('hourly'),
      Type.Literal('weekly'),
      Type.Literal('monthly'),
      Type.Literal('dynamic'),
    ]),
    partitions: Type.Array(
      Type.Object({
        partition: Type.String(),
        status: Type.Union([
          Type.Literal('missing'),
          Type.Literal('running'),
          Type.Literal('materialized'),
          Type.Literal('failed'),
        ]),
      }),
    ),
  },
  { ref: 'PartitionsInRange' },
)

export type PartitionsInRange = Static<typeof PartitionsInRangeSchema>

export const AssetSchemaVersionSchema = Type.Object(
  {
    version: Type.Integer(),
    columns: Type.Array(Type.Object({ name: Type.String(), type: Type.String() })),
    snapshot_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    job_id: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    captured_at: Type.String({ format: 'date-time' }),
  },
  { ref: 'AssetSchemaVersion' },
)

export type AssetSchemaVersion = Static<typeof AssetSchemaVersionSchema>

export const AssetSchema = Type.Object(
  { path: Type.String(), kind: AssetKindSchema },
  { ref: 'Asset' },
)

export type Asset = Static<typeof AssetSchema>

export const DataMetricSchema = Type.Object(
  {
    script_path: Type.String({
      description: 'The declaring script, and the path reads are authorized against',
    }),
    table_path: Type.String({
      description:
        'Canonical scheme-less DuckLake path, `<lake>/<schema>.<table>` (schema defaults to `main`)',
    }),
    kind: Type.Union([Type.Literal('measure'), Type.Literal('dimension')]),
    name: Type.String(),
    expr: Type.String(),
    filter: Type.Optional(
      Type.String({ description: "Row predicate from a measure's trailing `where`" }),
    ),
  },
  {
    ref: 'DataMetric',
    description:
      "One `// measure` or `// dimension` declaration, as catalogued from the\nscript that materializes the table. `expr` and `filter` are the author's\nown SQL: a reader renders a measure as `expr` plus, when `filter` is set,\na trailing `FILTER (WHERE filter)`.\n",
  },
)

export type DataMetric = Static<typeof DataMetricSchema>

export const ContractWarningSchema = Type.Object(
  {
    kind: Type.Union([
      Type.Literal('missing_column'),
      Type.Literal('missing_lineage_source'),
      Type.Literal('missing_relationship_column'),
      Type.Literal('relationship_type_mismatch'),
      Type.Literal('missing_measure_column'),
      Type.Literal('missing_dimension_column'),
      Type.Literal('non_aggregate_measure'),
      Type.Literal('suppressed'),
    ]),
    asset_path: Type.String(),
    column: Type.Optional(Type.String()),
    expected_type: Type.Optional(Type.String()),
    found_type: Type.Optional(Type.String()),
    schema_version: Type.Optional(Type.Integer()),
    captured_at: Type.Optional(Type.String({ format: 'date-time' })),
    message: Type.String(),
  },
  {
    ref: 'ContractWarning',
    description:
      "One save-time schema-contract warning: a consumer reference that does\nnot match the referenced asset's latest captured schema.\n`schema_version`/`captured_at` identify the capture the check ran\nagainst (as-of the producer's last run, not its latest save).\n",
  },
)

export type ContractWarning = Static<typeof ContractWarningSchema>

export const VolumeSchema = Type.Object(
  {
    name: Type.String(),
    size_bytes: Type.Integer(),
    file_count: Type.Integer(),
    created_at: Type.String({ format: 'date-time' }),
    created_by: Type.String(),
    updated_at: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    last_used_at: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    extra_perms: Type.Optional(Type.Any()),
  },
  { ref: 'Volume' },
)

export type Volume = Static<typeof VolumeSchema>

export const ProtectionRuleKindSchema = Type.Union(
  [
    Type.Literal('DisableDirectDeployment'),
    Type.Literal('DisableWorkspaceForking'),
    Type.Literal('RestrictDeployToDeployers'),
    Type.Literal('RestrictAnonymousAppDeployment'),
    Type.Literal('RestrictPublicRunSharing'),
    Type.Literal('RestrictGuestAppDeployment'),
    Type.Literal('RequireIsolatedForks'),
    Type.Literal('RequireSso'),
  ],
  { ref: 'ProtectionRuleKind' },
)

export type ProtectionRuleKind = Static<typeof ProtectionRuleKindSchema>

export const ProtectionRulesSchema = Type.Array(ProtectionRuleKindSchema, {
  ref: 'ProtectionRules',
  description: 'Configuration of protection restrictions',
})

export type ProtectionRules = Static<typeof ProtectionRulesSchema>

export const RuleBypasserGroupsSchema = Type.Array(Type.String(), {
  ref: 'RuleBypasserGroups',
  description: 'Groups that can bypass this ruleset',
})

export type RuleBypasserGroups = Static<typeof RuleBypasserGroupsSchema>

export const RuleBypasserUsersSchema = Type.Array(Type.String(), {
  ref: 'RuleBypasserUsers',
  description: 'Users that can bypass this ruleset',
})

export type RuleBypasserUsers = Static<typeof RuleBypasserUsersSchema>

export const ForkRoleMappingSchema = Type.Record(Type.String(), Type.String(), {
  ref: 'ForkRoleMapping',
  description:
    'Role a member of this workspace gets in a fork of it, keyed by the role it holds here. Unmapped roles carry over unchanged; where two rulesets map the same role, the first by name wins. On update, omitting it leaves the stored mapping unchanged.',
})

export type ForkRoleMapping = Static<typeof ForkRoleMappingSchema>

export const ProtectionRulesetSchema = Type.Object(
  {
    name: Type.String({
      description: 'Unique name for the protection rule',
      examples: ['Production Protection'],
    }),
    workspace_id: Type.Optional(Type.String()),
    rules: ProtectionRulesSchema,
    bypass_groups: RuleBypasserGroupsSchema,
    bypass_users: RuleBypasserUsersSchema,
    fork_role_mapping: Type.Optional(ForkRoleMappingSchema),
  },
  {
    ref: 'ProtectionRuleset',
    description: 'A workspace protection rule defining restrictions and bypass permissions',
  },
)

export type ProtectionRuleset = Static<typeof ProtectionRulesetSchema>

export const GuestEntrySchema = Type.Object(
  { workspace_id: Type.String(), app_path: Type.String() },
  { ref: 'GuestEntry', description: 'What a signed-out visitor needs to start a guest sign-in.' },
)

export type GuestEntry = Static<typeof GuestEntrySchema>

export const DeploymentRequestEligibleDeployerSchema = Type.Object(
  { username: Type.String(), email: Type.String(), is_admin: Type.Boolean() },
  { ref: 'DeploymentRequestEligibleDeployer' },
)

export type DeploymentRequestEligibleDeployer = Static<
  typeof DeploymentRequestEligibleDeployerSchema
>

export const DeploymentRequestAssigneeSchema = Type.Object(
  { username: Type.String(), email: Type.String() },
  { ref: 'DeploymentRequestAssignee' },
)

export type DeploymentRequestAssignee = Static<typeof DeploymentRequestAssigneeSchema>

export const DeploymentRequestCommentSchema = Type.Object(
  {
    id: Type.Integer(),
    parent_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    author: Type.String(),
    author_email: Type.String(),
    body: Type.String(),
    anchor_kind: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    anchor_path: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    obsolete: Type.Boolean(),
    created_at: Type.String({ format: 'date-time' }),
  },
  { ref: 'DeploymentRequestComment' },
)

export type DeploymentRequestComment = Static<typeof DeploymentRequestCommentSchema>

export const DeploymentRequestSchema = Type.Object(
  {
    id: Type.Integer(),
    source_workspace_id: Type.String(),
    fork_workspace_id: Type.String(),
    requested_by: Type.String(),
    requested_by_email: Type.String(),
    requested_at: Type.String({ format: 'date-time' }),
    assignees: Type.Array(DeploymentRequestAssigneeSchema),
    comments: Type.Array(DeploymentRequestCommentSchema),
  },
  { ref: 'DeploymentRequest' },
)

export type DeploymentRequest = Static<typeof DeploymentRequestSchema>

export const QuotaInfoSchema = Type.Object(
  { used: Type.Integer(), limit: Type.Integer(), prunable: Type.Integer() },
  { ref: 'QuotaInfo' },
)

export type QuotaInfo = Static<typeof QuotaInfoSchema>

export const NativeServiceNameSchema = Type.Union(
  [Type.Literal('nextcloud'), Type.Literal('google'), Type.Literal('github')],
  { ref: 'NativeServiceName' },
)

export type NativeServiceName = Static<typeof NativeServiceNameSchema>

export const NativeTriggerSchema = Type.Object(
  {
    external_id: Type.String({ description: 'The unique identifier from the external service' }),
    workspace_id: Type.String({ description: 'The workspace this trigger belongs to' }),
    service_name: NativeServiceNameSchema,
    script_path: Type.String({
      description: 'The path to the script or flow that will be triggered',
    }),
    is_flow: Type.Boolean({
      description: 'Whether the trigger targets a flow (true) or a script (false)',
    }),
    service_config: Type.Any({
      description: 'Configuration for the trigger including event_type and service_config',
    }),
    error: Type.Optional(
      Type.Union([
        Type.String({ description: 'Error message if the trigger is in an error state' }),
        Type.Null(),
      ]),
    ),
    summary: Type.Optional(
      Type.Union([
        Type.String({ description: 'Short summary to be displayed when listed' }),
        Type.Null(),
      ]),
    ),
    enabled: Type.Boolean({ description: 'Whether the trigger starts a job when it fires' }),
    connection_path: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Path of the connection the trigger acts through on the external service',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'NativeTrigger', description: 'A native trigger stored in Windmill' },
)

export type NativeTrigger = Static<typeof NativeTriggerSchema>

export const NativeTriggerWithExternalSchema = Type.Object(
  {
    external_id: Type.String({ description: 'The unique identifier from the external service' }),
    workspace_id: Type.String({ description: 'The workspace this trigger belongs to' }),
    service_name: NativeServiceNameSchema,
    script_path: Type.String({
      description: 'The path to the script or flow that will be triggered',
    }),
    is_flow: Type.Boolean({
      description: 'Whether the trigger targets a flow (true) or a script (false)',
    }),
    service_config: Type.Any({
      description: 'Configuration for the trigger including event_type and service_config',
    }),
    error: Type.Optional(
      Type.Union([
        Type.String({ description: 'Error message if the trigger is in an error state' }),
        Type.Null(),
      ]),
    ),
    summary: Type.Optional(
      Type.Union([
        Type.String({ description: 'Short summary to be displayed when listed' }),
        Type.Null(),
      ]),
    ),
    enabled: Type.Boolean({ description: 'Whether the trigger starts a job when it fires' }),
    connection_path: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Path of the connection the trigger acts through on the external service',
        }),
        Type.Null(),
      ]),
    ),
    external_data: Type.Union([
      Type.Any({
        description:
          'Configuration data from the external service. Null when the service has no such API, or when it could not be read — see external_error.',
      }),
      Type.Null(),
    ]),
    external_error: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Why the external service configuration could not be read. When set, external_data is null and the configuration Windmill stored is returned instead.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'NativeTriggerWithExternal',
    description: 'Full trigger response containing both Windmill data and external service data',
  },
)

export type NativeTriggerWithExternal = Static<typeof NativeTriggerWithExternalSchema>

export const WorkspaceOAuthConfigSchema = Type.Object(
  {
    client_id: Type.String({ description: 'The OAuth client ID for the workspace' }),
    client_secret: Type.String({ description: 'The OAuth client secret for the workspace' }),
    base_url: Type.String({ format: 'uri', description: 'The base URL of the workspace' }),
    redirect_uri: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'The redirect URI registered on the OAuth app. Absent for an app saved before it was stored, which uses the workspace settings page.',
      }),
    ),
  },
  { ref: 'WorkspaceOAuthConfig' },
)

export type WorkspaceOAuthConfig = Static<typeof WorkspaceOAuthConfigSchema>

export const WorkspaceIntegrationsSchema = Type.Object(
  {
    service_name: NativeServiceNameSchema,
    oauth_data: Type.Optional(Type.Union([WorkspaceOAuthConfigSchema, Type.Null()])),
  },
  { ref: 'WorkspaceIntegrations' },
)

export type WorkspaceIntegrations = Static<typeof WorkspaceIntegrationsSchema>

export const WebhookRequestTypeSchema = Type.Union([Type.Literal('async'), Type.Literal('sync')], {
  ref: 'WebhookRequestType',
  description: 'The type of webhook request (define possible values here)',
})

export type WebhookRequestType = Static<typeof WebhookRequestTypeSchema>

export const WebhookEventSchema = Type.Object(
  { type: Type.Literal('webhook'), request_type: WebhookRequestTypeSchema },
  { ref: 'WebhookEvent' },
)

export type WebhookEvent = Static<typeof WebhookEventSchema>

export const NativeTriggerDataSchema = Type.Object(
  {
    script_path: Type.String({
      description: 'The path to the script or flow that will be triggered',
    }),
    is_flow: Type.Boolean({
      description: 'Whether the trigger targets a flow (true) or a script (false)',
    }),
    service_config: Type.Any({
      description: 'Service-specific configuration (e.g., event types, filters)',
    }),
    summary: Type.Optional(
      Type.Union([
        Type.String({ description: 'Short summary to be displayed when listed' }),
        Type.Null(),
      ]),
    ),
    enabled: Type.Optional(
      Type.Boolean({
        description:
          "Whether the trigger starts a job when it fires. Honoured on create only, so a trigger can be registered already paused; an update ignores it and setenabled is the only way to change an existing trigger's state. Defaults to true.",
      }),
    ),
    connection_path: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "Path of the connection the trigger acts through. Honoured on create only; an update keeps the trigger's connection. When omitted on create, the caller's only usable connection for the service is used.",
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'NativeTriggerData', description: 'Data for creating or updating a native trigger' },
)

export type NativeTriggerData = Static<typeof NativeTriggerDataSchema>

export const NativeTriggerConnectionSchema = Type.Object(
  {
    path: Type.String({ description: 'Path of the resource and variable holding the connection' }),
    owner: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Username of whoever connected the account, when the caller can read its resource',
        }),
        Type.Null(),
      ]),
    ),
    workspace: Type.Boolean({
      description: 'Whether this is the workspace connection, which every member may use',
    }),
    scopes: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description: 'Scopes the account was connected with; absent when unknown',
        }),
        Type.Null(),
      ]),
    ),
    missing_scopes: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description:
            "Scopes the service's triggers need that the account lacks; absent when unknown",
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'NativeTriggerConnection',
    description: 'An account connected for native triggers, stored as an OAuth resource',
  },
)

export type NativeTriggerConnection = Static<typeof NativeTriggerConnectionSchema>

export const CreateTriggerResponseSchema = Type.Object(
  {
    external_id: Type.String({
      description: 'The external ID of the created trigger from the external service',
    }),
  },
  {
    ref: 'CreateTriggerResponse',
    description: 'Response returned when a native trigger is created',
  },
)

export type CreateTriggerResponse = Static<typeof CreateTriggerResponseSchema>

export const SyncResultSchema = Type.Object(
  {
    already_in_sync: Type.Boolean(),
    added_count: Type.Integer(),
    added_triggers: Type.Array(Type.String()),
    total_external: Type.Integer(),
    total_windmill: Type.Integer(),
  },
  { ref: 'SyncResult' },
)

export type SyncResult = Static<typeof SyncResultSchema>

export const NextCloudEventTypeSchema = Type.Object(
  {
    id: Type.String(),
    name: Type.String(),
    description: Type.Optional(Type.String()),
    category: Type.Optional(Type.String()),
    path: Type.String(),
  },
  { ref: 'NextCloudEventType' },
)

export type NextCloudEventType = Static<typeof NextCloudEventTypeSchema>

export const GoogleCalendarEntrySchema = Type.Object(
  {
    id: Type.String(),
    summary: Type.String(),
    primary: Type.Optional(Type.Boolean({ default: false })),
  },
  { ref: 'GoogleCalendarEntry' },
)

export type GoogleCalendarEntry = Static<typeof GoogleCalendarEntrySchema>

export const GoogleDriveFileSchema = Type.Object(
  {
    id: Type.String(),
    name: Type.String(),
    mime_type: Type.String(),
    is_folder: Type.Optional(Type.Boolean({ default: false })),
  },
  { ref: 'GoogleDriveFile' },
)

export type GoogleDriveFile = Static<typeof GoogleDriveFileSchema>

export const GoogleDriveFilesResponseSchema = Type.Object(
  { files: Type.Array(GoogleDriveFileSchema), next_page_token: Type.Optional(Type.String()) },
  { ref: 'GoogleDriveFilesResponse' },
)

export type GoogleDriveFilesResponse = Static<typeof GoogleDriveFilesResponseSchema>

export const SharedDriveEntrySchema = Type.Object(
  { id: Type.String(), name: Type.String() },
  { ref: 'SharedDriveEntry' },
)

export type SharedDriveEntry = Static<typeof SharedDriveEntrySchema>

export const GithubRepoEntrySchema = Type.Object(
  { full_name: Type.String(), name: Type.String(), owner: Type.String(), private: Type.Boolean() },
  { ref: 'GithubRepoEntry' },
)

export type GithubRepoEntry = Static<typeof GithubRepoEntrySchema>

export const HubProjectSlugSchema = Type.String({
  ref: 'HubProjectSlug',
  pattern: '^[a-z0-9][a-z0-9-]*[a-z0-9]$',
  minLength: 3,
  maxLength: 50,
  description:
    'hub project slug (3-50 chars, lowercase alphanumeric and hyphens, no leading/trailing hyphen)',
})

export type HubProjectSlug = Static<typeof HubProjectSlugSchema>

export const PublishDraftBodySchema = Type.Object(
  {
    slug: HubProjectSlugSchema,
    name: Type.String(),
    summary: Type.String(),
    readme: Type.Optional(Type.String()),
  },
  { ref: 'PublishDraftBody' },
)

export type PublishDraftBody = Static<typeof PublishDraftBodySchema>

export const PublishScriptBodySchema = Type.Object(
  {
    summary: Type.String(),
    app: Type.String(),
    description: Type.Optional(Type.String()),
    kind: Type.Optional(Type.String()),
    content: Type.String(),
    language: Type.String(),
    schema: Type.Optional(Type.Object({})),
    lockfile: Type.Optional(Type.String()),
    path: Type.Optional(Type.String()),
    source_path: Type.Optional(Type.String()),
    project_slug: HubProjectSlugSchema,
  },
  { ref: 'PublishScriptBody' },
)

export type PublishScriptBody = Static<typeof PublishScriptBodySchema>

export const PublishFlowInnerSchema = Type.Object(
  {
    summary: Type.String(),
    description: Type.Optional(Type.String()),
    value: Type.Object({}),
    schema: Type.Optional(Type.Object({})),
  },
  { ref: 'PublishFlowInner' },
)

export type PublishFlowInner = Static<typeof PublishFlowInnerSchema>

export const PublishFlowBodySchema = Type.Object(
  {
    flow: PublishFlowInnerSchema,
    apps: Type.Array(Type.String()),
    path: Type.Optional(Type.String()),
    source_path: Type.Optional(Type.String()),
    project_slug: HubProjectSlugSchema,
  },
  { ref: 'PublishFlowBody' },
)

export type PublishFlowBody = Static<typeof PublishFlowBodySchema>

export const PublishAppBodySchema = Type.Object(
  {
    app: Type.Object({}),
    apps: Type.Array(Type.String()),
    description: Type.Optional(Type.String()),
    summary: Type.String(),
    path: Type.Optional(Type.String()),
    source_path: Type.Optional(Type.String()),
    project_slug: HubProjectSlugSchema,
  },
  { ref: 'PublishAppBody' },
)

export type PublishAppBody = Static<typeof PublishAppBodySchema>

export const PublishRawAppBodySchema = Type.Object(
  {
    raw: Type.String(),
    apps: Type.Array(Type.String()),
    description: Type.Optional(Type.String()),
    summary: Type.String(),
    path: Type.Optional(Type.String()),
    source_path: Type.Optional(Type.String()),
    project_slug: HubProjectSlugSchema,
  },
  { ref: 'PublishRawAppBody' },
)

export type PublishRawAppBody = Static<typeof PublishRawAppBodySchema>

export const RecordingBodySchema = Type.Object(
  { recording: Type.Optional(Type.Object({})), project_slug: HubProjectSlugSchema },
  { ref: 'RecordingBody' },
)

export type RecordingBody = Static<typeof RecordingBodySchema>

export const PipelineRecordingBodySchema = Type.Object(
  { recording: Type.Optional(Type.Object({})) },
  { ref: 'PipelineRecordingBody' },
)

export type PipelineRecordingBody = Static<typeof PipelineRecordingBodySchema>

export const ProjectLogoBodySchema = Type.Object(
  {
    logo: Type.Union([
      Type.Object(
        {
          b64: Type.String({ description: 'base64-encoded image bytes (decoded size max 512KB)' }),
          mime: Type.Union([Type.Literal('image/png'), Type.Literal('image/svg+xml')]),
        },
        { description: "the logo to set, or null to clear the project's current logo" },
      ),
      Type.Null(),
    ]),
  },
  { ref: 'ProjectLogoBody' },
)

export type ProjectLogoBody = Static<typeof ProjectLogoBodySchema>

export const PublishResourceTypeBodySchema = Type.Object(
  {
    name: Type.String(),
    schema: Type.Optional(Type.Object({})),
    description: Type.Optional(Type.String()),
    project_slug: HubProjectSlugSchema,
  },
  { ref: 'PublishResourceTypeBody' },
)

export type PublishResourceTypeBody = Static<typeof PublishResourceTypeBodySchema>

export const PublishResourceBodySchema = Type.Object(
  { path: Type.String(), resource_type: Type.String() },
  { ref: 'PublishResourceBody' },
)

export type PublishResourceBody = Static<typeof PublishResourceBodySchema>

export const PublishResourcesBodySchema = Type.Object(
  { resources: Type.Array(PublishResourceBodySchema), project_slug: HubProjectSlugSchema },
  { ref: 'PublishResourcesBody' },
)

export type PublishResourcesBody = Static<typeof PublishResourcesBodySchema>

export const PublishTriggerBodySchema = Type.Object(
  {
    path: Type.String(),
    kind: Type.String(),
    summary: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    config: Type.Object({}),
    script_ask_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    flow_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'PublishTriggerBody' },
)

export type PublishTriggerBody = Static<typeof PublishTriggerBodySchema>

export const PublishTriggersBodySchema = Type.Object(
  { triggers: Type.Array(PublishTriggerBodySchema), project_slug: HubProjectSlugSchema },
  { ref: 'PublishTriggersBody' },
)

export type PublishTriggersBody = Static<typeof PublishTriggersBodySchema>

export const PublishMigrationBodySchema = Type.Object(
  {
    datatable_name: Type.String(),
    sql: Type.String(),
    sql_down: Type.Optional(
      Type.String({ description: 'defaults to an empty string when omitted' }),
    ),
    enabled: Type.Boolean(),
  },
  {
    ref: 'PublishMigrationBody',
    description: 'one best-effort data table migration attached to a project (per data table)',
  },
)

export type PublishMigrationBody = Static<typeof PublishMigrationBodySchema>

export const PublishMigrationsBodySchema = Type.Object(
  { migrations: Type.Array(PublishMigrationBodySchema), project_slug: HubProjectSlugSchema },
  { ref: 'PublishMigrationsBody' },
)

export type PublishMigrationsBody = Static<typeof PublishMigrationsBodySchema>

export const GetDraftParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const IncludeDraftOnlyParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const IdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const DangerouslyRevealSecretsParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const WorkspaceIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const SkipCiTestsParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const TablePreviewS3ResourcePathParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TablePreviewCsvHasHeaderParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const TablePreviewFiltersParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const HubPublishFolderParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PublicationNameParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const VersionIdParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
        (value) => Number.isFinite(Number(value)),
        () => 'must be a finite number',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const TokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AccountIdParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const ClientNameParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ScriptPathParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ScriptHashParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const JobIdParamsSchema = resolver(toStandardSchemaV1(Type.String({ format: 'uuid' })))
export const PathParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const GcpProjectIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const S3SigParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const S3ExpParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const CustomPathParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const SdkConsentParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const PathIdParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const PathVersionParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const NameParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PageParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const PerPageParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const JobTriggerKindParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OrderDescParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const CreatedByParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const LabelParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const WorkerParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ParentJobParamsSchema = resolver(toStandardSchemaV1(Type.String({ format: 'uuid' })))
export const WorkerTagParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const CacheTtlParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const RunRetryParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const NewJobIdParamsSchema = resolver(toStandardSchemaV1(Type.String({ format: 'uuid' })))
export const IncludeHeaderParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const QueueLimitParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const SkipPreprocessorParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const PayloadParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ScriptStartPathParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const SchedulePathParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TriggerPathParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ScriptExactPathParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ScriptExactHashParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const CreatedBeforeParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date-time' })),
)
export const CreatedAfterParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date-time' })),
)
export const StartedBeforeParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date-time' })),
)
export const StartedAfterParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date-time' })),
)
export const BeforeParamsSchema = resolver(toStandardSchemaV1(Type.String({ format: 'date-time' })))
export const CompletedBeforeParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date-time' })),
)
export const CompletedAfterParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date-time' })),
)
export const CreatedAfterQueueParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date-time' })),
)
export const CreatedBeforeQueueParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date-time' })),
)
export const SuccessParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const ScheduledForBeforeNowParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const SuspendedParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const RunningParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const AllowWildcardsParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const ArgsFilterParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TagParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ResultFilterParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AfterParamsSchema = resolver(toStandardSchemaV1(Type.String({ format: 'date-time' })))
export const UsernameParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OperationParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ResourceNameParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ActionKindParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([
      Type.Literal('Create'),
      Type.Literal('Update'),
      Type.Literal('Delete'),
      Type.Literal('Execute'),
    ]),
  ),
)
export const JobKindsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const RunnableIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const RunnableTypeQueryParamsSchema = resolver(toStandardSchemaV1(RunnableTypeSchema))
export const InputIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const GetStartedParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const ConcurrencyIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const RunnableKindParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('script'), Type.Literal('flow')])),
)

export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
export const CookieAuthSecurityScheme = { type: 'apiKey', in: 'cookie', name: 'token' }
