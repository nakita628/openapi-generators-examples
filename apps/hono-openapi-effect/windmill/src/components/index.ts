import { resolver } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AssetKindSchema = Schema.Literals([
  's3object',
  'resource',
  'ducklake',
  'datatable',
  'volume',
  'dbt',
]).annotate({ identifier: 'AssetKind' })

export type AssetKind = Schema.Schema.Type<typeof AssetKindSchema>

export const DbtAssetProvenanceSchema = Schema.Struct({
  unique_id: Schema.String.annotate({
    description: "dbt's own node id, e.g. `model.jaffle_shop.customers`.",
  }),
  resource_type: Schema.Literals(['model', 'snapshot', 'seed', 'source']),
  materialized: Schema.optionalKey(
    Schema.String.annotate({
      description: "dbt's own word (`table`, `view`, `incremental`, `snapshot`).",
    }),
  ),
  materialize_strategy: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Windmill write strategy it maps to, absent for `view` and `ephemeral`, which have none.',
    }),
  ),
  tags: Schema.optionalKey(Schema.Array(Schema.String)),
  description: Schema.optionalKey(Schema.String),
  data_tests: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        kind: Schema.String.annotate({
          description:
            "One of the four generic tests, or a package test's namespaced name (`dbt_utils.accepted_range`).",
        }),
        column: Schema.optionalKey(Schema.String),
        args: Schema.optionalKey(Schema.Unknown),
        severity: Schema.optionalKey(
          Schema.String.annotate({
            description: "Lowercased. dbt's severity decides whether a failure fails the run.",
          }),
        ),
      }),
    ),
  ),
  columns: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'Declared column metadata (name -> description) — what `manifest.json` carries, which is only the columns an author wrote down. Omitted when the caller cannot read the script.',
    }),
  ),
  column_schema: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        name: Schema.String,
        type: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The declared type where `schema.yml` gives one, else the inferred one. Omitted when neither is known.',
          }),
        ),
      }),
    ).annotate({
      description:
        "Every column of the relation, typed and in the order the model produces them, from the engine's static analysis. Present only for a project that opted into it, and gated like `columns` and the model's SQL: a full column list is the shape of what the author wrote.",
    }),
  ),
  freshness: Schema.optionalKey(
    Schema.Unknown.annotate({
      description: "A source's declared freshness policy, for the staleness chip.",
    }),
  ),
  raw_code: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The model's SQL as written, at the deploy this graph belongs to. Omitted when the caller cannot read the script.",
    }),
  ),
  original_file_path: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Its path inside the dbt project, e.g. `models/staging/stg_orders.sql`.',
    }),
  ),
})
  .annotate({
    description:
      'What dbt says about the model, snapshot, seed or source that produces (or, for a source, is read at) this relation. A dbt project is one runnable node with many model assets, so per-model metadata belongs here rather than on the script.',
  })
  .annotate({ identifier: 'DbtAssetProvenance' })

export type DbtAssetProvenance = Schema.Schema.Type<typeof DbtAssetProvenanceSchema>

export const AssetUsageKindSchema = Schema.Literals(['script', 'flow', 'job']).annotate({
  identifier: 'AssetUsageKind',
})

export type AssetUsageKind = Schema.Schema.Type<typeof AssetUsageKindSchema>

export const AssetUsageAccessTypeSchema = Schema.NullOr(Schema.Literals(['r', 'w', 'rw'])).annotate(
  { identifier: 'AssetUsageAccessType' },
)

export type AssetUsageAccessType = Schema.Schema.Type<typeof AssetUsageAccessTypeSchema>

export const AssetGraphSchema = Schema.Struct({
  assets: Schema.Array(
    Schema.Struct({
      kind: AssetKindSchema,
      path: Schema.String,
      fork_materialization: Schema.optionalKey(
        Schema.Literals(['fork', 'deferred']).annotate({
          description:
            "Fork workspaces only — 'fork' when this ducklake asset was materialized in the fork itself, 'deferred' when reads fall back to the parent workspace's current table via a defer view. Omitted otherwise.",
        }),
      ),
      dbt: Schema.optionalKey(DbtAssetProvenanceSchema),
    }),
  ),
  runnables: Schema.Array(
    Schema.Struct({
      path: Schema.String,
      usage_kind: AssetUsageKindSchema,
      in_pipeline: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'True iff the script is a pipeline member (deployed with `// pipeline`). Omitted when false.',
        }),
      ),
      macros: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            name: Schema.String,
            params: Schema.String.annotate({ description: 'verbatim parameter list' }),
            is_table: Schema.Boolean,
          }),
        ).annotate({
          description:
            'Macros this script provides to the workspace registry (deployed `// macros` library). Omitted when empty.',
        }),
      ),
      dbt: Schema.optionalKey(
        Schema.Struct({ model_count: Schema.Number.check(Schema.isInt()) }).annotate({
          description:
            'Set on a `dbt` script, which owns a whole project rather than a single output. Omitted otherwise.',
        }),
      ),
    }),
  ),
  edges: Schema.Array(
    Schema.Struct({
      runnable_path: Schema.String,
      runnable_kind: AssetUsageKindSchema,
      asset_kind: AssetKindSchema,
      asset_path: Schema.String,
      access_type: Schema.optionalKey(AssetUsageAccessTypeSchema),
    }),
  ),
  triggers: Schema.Array(
    Schema.Union([
      Schema.Struct({
        trigger_kind: Schema.Literal('asset'),
        asset_kind: AssetKindSchema,
        asset_path: Schema.String,
        runnable_kind: AssetUsageKindSchema,
        runnable_path: Schema.String,
      }).annotate({ description: 'Asset trigger edge (`// on <asset>`)' }),
      Schema.Struct({
        trigger_kind: Schema.Literals([
          'schedule',
          'email',
          'kafka',
          'mqtt',
          'nats',
          'postgres',
          'sqs',
          'gcp',
        ]),
        path: Schema.String,
        runnable_kind: AssetUsageKindSchema,
        runnable_path: Schema.String,
      }).annotate({
        description:
          "Native trigger edge (schedule, email, kafka, ...). `path` is the trigger row's path.",
      }),
    ]),
  ),
  macro_edges: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        lib_path: Schema.String,
        consumer_path: Schema.String,
        macro_names: Schema.Array(Schema.String),
        via_use: Schema.Boolean,
      }),
    ).annotate({
      description:
        'Macro-library → consumer edges (deploy-recorded call detection plus `// use`). Omitted when empty.',
    }),
  ),
  test_edges: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        producer_kind: AssetUsageKindSchema,
        producer_path: Schema.String,
        runnable_kind: AssetUsageKindSchema,
        runnable_path: Schema.String,
        asset_kind: AssetKindSchema,
        asset_path: Schema.String,
      }),
    ).annotate({
      description:
        'Ordering-only "must-run-after" edges — a `// data_test relationships` (or custom test reading a pipeline asset) requires the referenced asset\'s producer to run before the tested script. Not a data-consumption edge; fed into the cascade topo-sort so cold runs order correctly. Omitted when empty.',
    }),
  ),
  dbt_edges: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({ from_asset_path: Schema.String, to_asset_path: Schema.String }),
    ).annotate({
      description:
        "`ref()` lineage BETWEEN two dbt models, in the terms the canvas draws — the relations, not dbt's node ids. Without it every model hangs off the one dbt runnable and the project reads as a flat fan-out. Omitted when empty.",
    }),
  ),
  dbt_snapshot_job: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        "The job whose own snapshot the dbt half was resolved from, when one was asked for and found. A run page polls the graph while its job runs, because a dynamic descriptor's snapshot is written mid-run, and this is what tells it to stop. Omitted when the answer came from the version's deployed graph.",
    }),
  ),
  dbt_graph_ingested_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'When the dbt half on screen was parsed, for a graph pinned to a job. What the dbt editor labels its provenance with — "parsed from the editor at 14:32" against "as of last deploy" — since the two are drawn identically and the ambiguity would otherwise just move into the editor. Omitted for the unpinned workspace graph, which spans every project and so has no one time.',
    }),
  ),
}).annotate({ identifier: 'AssetGraph' })

export type AssetGraph = Schema.Schema.Type<typeof AssetGraphSchema>

export const DbtColumnLineageSchema = Schema.Struct({
  edges: Schema.Array(
    Schema.Struct({
      from_asset_path: Schema.String,
      from_column: Schema.String,
      to_asset_path: Schema.String,
      to_column: Schema.String,
      kind: Schema.String.annotate({
        description:
          "dbt's own word for how the value travelled — `copy` (passthrough) or `mod` (transformed). Not an enum: the engine treats the set as open.",
      }),
    }),
  ),
  truncated: Schema.Boolean.annotate({
    description:
      'The component reaches further than `edges`, which holds the part nearest the asked-for relations. A trace that stops short is otherwise indistinguishable from one that ends.',
  }),
})
  .annotate({
    description:
      "The direct column-to-column lineage the asked-for relations' columns sit in — the connected component around them — in the terms the canvas draws: relations and columns, never dbt's node ids.",
  })
  .annotate({ identifier: 'DbtColumnLineage' })

export type DbtColumnLineage = Schema.Schema.Type<typeof DbtColumnLineageSchema>

export const UserDraftOverlaySchema = Schema.Struct({
  is_draft: Schema.Boolean,
  draft_saved_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  draft_base: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The deployed version the draft forked from, as text whatever the\nkind (script hash, flow version id, app version id). Compare to the\ndeployed head to tell a draft that is behind. Absent when there is\nno draft or it was never forked from a deploy.\n',
    }),
  ),
  no_deployed: Schema.optionalKey(Schema.Boolean),
  draft: Schema.optionalKey(Schema.Unknown),
  other_drafts_users: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        username: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'Workspace username of the draft owner. `null` represents\nthe legacy workspace-level (NULL-email) row. Emails never\nleave the server.\n',
          }),
        ),
        draft_saved_at: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'When this user\'s draft was last saved (`draft.created_at`),\nsurfaced in the fork modal as "Last updated".\n',
        }),
      }),
    ).annotate({
      description:
        'Other workspace users (and the legacy NULL-email row, if any)\nwith a saved draft at the same path. Populated only on the\nauthed user\'s "get by path" responses for kinds the editor\nsurfaces a fork banner for (script, flow, app, raw_app).\nEmpty / omitted for kinds without that UI.\n',
    }),
  ),
})
  .annotate({
    description:
      'Overlay fields added to every "get by path" response that accepts\nthe `get_draft` query parameter. The deployed payload is sent\nuntouched in the response body; the authed user\'s saved draft\nfor this path — whatever shape the editor wrote — is attached\nas the sibling `draft` field when `get_draft=true` and a draft\nexists. The frontend pairs the two to present diff / reset /\ndiscard UI; the server never merges them.\n\nWhen `no_deployed=true` there is no deployed row at this path —\nthe response body is a best-effort stand-in synthesized from\nthe draft, and only `draft` is canonical. Callers should disable\n"diff vs deployed" UI in that case.\n',
  })
  .annotate({ identifier: 'UserDraftOverlay' })

export type UserDraftOverlay = Schema.Schema.Type<typeof UserDraftOverlaySchema>

export const UserDraftItemKindSchema = Schema.Literals([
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
  .annotate({
    description:
      'Closed set of item kinds a user can autosave as a draft. Mirrors the\nPostgres `DRAFT_KIND` enum and the backend `UserDraftItemKind`.\n',
  })
  .annotate({ identifier: 'UserDraftItemKind' })

export type UserDraftItemKind = Schema.Schema.Type<typeof UserDraftItemKindSchema>

export const DraftItemRefSchema = Schema.Struct({
  kind: UserDraftItemKindSchema,
  path: Schema.String,
}).annotate({ identifier: 'DraftItemRef' })

export type DraftItemRef = Schema.Schema.Type<typeof DraftItemRefSchema>

export const StaticTransformSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.Unknown.annotate({
      description: "The static value. For resources, use format '$res:path/to/resource'",
    }),
  ),
  type: Schema.Literal('static'),
})
  .annotate({
    description:
      "Static value passed directly to the step. Use for hardcoded values or resource references like '$res:path/to/resource'",
  })
  .annotate({ identifier: 'StaticTransform' })

export type StaticTransform = Schema.Schema.Type<typeof StaticTransformSchema>

export const JavascriptTransformSchema = Schema.Struct({
  expr: Schema.String.annotate({
    description:
      'JavaScript expression returning the value. Available variables - results (object with all previous step results), flow_input (flow inputs), flow_input.iter (in loops)',
  }),
  type: Schema.Literal('javascript'),
})
  .annotate({
    description:
      "JavaScript expression evaluated at runtime. Can reference previous step results via 'results.step_id' or flow inputs via 'flow_input.property'. Inside for loops, use 'flow_input.iter.value' for the current iteration value (in while loops it equals 'flow_input.iter.index')",
  })
  .annotate({ identifier: 'JavascriptTransform' })

export type JavascriptTransform = Schema.Schema.Type<typeof JavascriptTransformSchema>

export const AiTransformSchema = Schema.Struct({ type: Schema.Literal('ai') })
  .annotate({
    description:
      'Value resolved by the AI runtime for this input. The AI engine decides how to satisfy the parameter.',
  })
  .annotate({ identifier: 'AiTransform' })

export type AiTransform = Schema.Schema.Type<typeof AiTransformSchema>

export const InputTransformSchema = Schema.Union([
  (() => {
    const M0 = StaticTransformSchema
    const M1 = Schema.Struct({ type: Schema.Literal('static') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = JavascriptTransformSchema
    const M1 = Schema.Struct({ type: Schema.Literal('javascript') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = AiTransformSchema
    const M1 = Schema.Struct({ type: Schema.Literal('ai') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
])
  .annotate({
    description:
      'Maps input parameters for a step. Can be a static value or a JavaScript expression that references previous results or flow inputs',
  })
  .annotate({ identifier: 'InputTransform' })

export type InputTransform = Schema.Schema.Type<typeof InputTransformSchema>

export const RawScriptSchema = Schema.Struct({
  input_transforms: Schema.Record(Schema.String, InputTransformSchema).annotate({
    description:
      "Map of parameter names to their values (static or JavaScript expressions). These become the script's input arguments",
  }),
  content: Schema.String.annotate({
    description: "The script source code. Should export a 'main' function",
  }),
  language: Schema.Literals([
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
  ]).annotate({ description: 'Programming language for this script' }),
  path: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional path for saving this script' }),
  ),
  lock: Schema.optionalKey(
    Schema.String.annotate({ description: 'Lock file content for dependencies' }),
  ),
  type: Schema.Literal('rawscript'),
  tag: Schema.optionalKey(
    Schema.String.annotate({ description: 'Worker group tag for execution routing' }),
  ),
  concurrent_limit: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Maximum concurrent executions of this script' }),
  ),
  concurrency_time_window_s: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Time window for concurrent_limit' }),
  ),
  on_concurrency_limit: Schema.optionalKey(
    Schema.Literals(['queue', 'fail']).annotate({
      description:
        'What a run of this step does when its concurrency limit is reached. `queue` (default) re-queues it to a later slot, `fail` ends it immediately as failed.',
    }),
  ),
  custom_concurrency_key: Schema.optionalKey(
    Schema.String.annotate({ description: 'Custom key for grouping concurrent executions' }),
  ),
  is_trigger: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true, this script is a trigger that can start the flow',
    }),
  ),
  assets: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        path: Schema.String.annotate({ description: 'Path to the asset' }),
        kind: Schema.Literals([
          's3object',
          'resource',
          'ducklake',
          'datatable',
          'volume',
          'dbt',
        ]).annotate({ description: 'Type of asset' }),
        access_type: Schema.optionalKey(
          Schema.NullOr(Schema.Literals(['r', 'w', 'rw'])).annotate({
            description: 'Access level for this asset',
          }),
        ),
        alt_access_type: Schema.optionalKey(
          Schema.NullOr(Schema.Literals(['r', 'w', 'rw'])).annotate({
            description: 'Alternative access level',
          }),
        ),
      }),
    ).annotate({
      description: 'External resources this script accesses (S3 objects, resources, etc.)',
    }),
  ),
})
  .annotate({
    description:
      "Inline script with code defined directly in the flow. Use 'bun' as default language if unspecified. The script receives arguments from input_transforms",
  })
  .annotate({ identifier: 'RawScript' })

export type RawScript = Schema.Schema.Type<typeof RawScriptSchema>

export const PathScriptSchema = Schema.Struct({
  input_transforms: Schema.Record(Schema.String, InputTransformSchema).annotate({
    description:
      "Map of parameter names to their values (static or JavaScript expressions). These become the script's input arguments",
  }),
  path: Schema.String.annotate({
    description: "Path to the script in the workspace (e.g., 'f/scripts/send_email')",
  }),
  hash: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional specific version hash of the script to use' }),
  ),
  type: Schema.Literal('script'),
  tag_override: Schema.optionalKey(
    Schema.String.annotate({ description: "Override the script's default worker group tag" }),
  ),
  is_trigger: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true, this script is a trigger that can start the flow',
    }),
  ),
})
  .annotate({
    description:
      'Reference to an existing script by path. Use this when calling a previously saved script instead of writing inline code',
  })
  .annotate({ identifier: 'PathScript' })

export type PathScript = Schema.Schema.Type<typeof PathScriptSchema>

export const PathFlowSchema = Schema.Struct({
  input_transforms: Schema.Record(Schema.String, InputTransformSchema).annotate({
    description:
      "Map of parameter names to their values (static or JavaScript expressions). These become the subflow's input arguments",
  }),
  path: Schema.String.annotate({
    description: "Path to the flow in the workspace (e.g., 'f/flows/process_user')",
  }),
  tag_override: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Override the subflow's worker group tag. Its steps run on this tag unless the subflow sets preserve_step_tags",
    }),
  ),
  type: Schema.Literal('flow'),
})
  .annotate({
    description:
      'Reference to an existing flow by path. Use this to call another flow as a subflow',
  })
  .annotate({ identifier: 'PathFlow' })

export type PathFlow = Schema.Schema.Type<typeof PathFlowSchema>

export const IdentitySchema = Schema.Struct({
  type: Schema.Literal('identity'),
  flow: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true, marks this as a flow identity (special handling)',
    }),
  ),
})
  .annotate({
    description:
      'Pass-through module that returns its input unchanged. Useful for flow structure or as a placeholder',
  })
  .annotate({ identifier: 'Identity' })

export type Identity = Schema.Schema.Type<typeof IdentitySchema>

export const ProviderConfigSchema = Schema.Struct({
  kind: Schema.Literals([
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
  ]).annotate({ description: 'Supported AI provider types' }),
  resource: Schema.String.annotate({
    description:
      "Resource reference in format '$res:{resource_path}' pointing to provider credentials",
  }),
  model: Schema.String.annotate({
    description: "Model identifier (e.g., 'gpt-4', 'claude-3-opus-20240229', 'gemini-pro')",
  }),
  reasoning_effort: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Provider-native reasoning effort token (e.g. 'low', 'high', 'none') for models that support extended thinking. Optional; unset leaves the provider default.",
    }),
  ),
})
  .annotate({
    description: 'Complete AI provider configuration with resource reference and model selection',
  })
  .annotate({ identifier: 'ProviderConfig' })

export type ProviderConfig = Schema.Schema.Type<typeof ProviderConfigSchema>

export const ProviderTransformSchema = Schema.Union([
  Schema.Struct({ value: ProviderConfigSchema, type: Schema.Literal('static') }).annotate({
    description: 'Static provider configuration passed directly to the AI agent',
  }),
  (() => {
    const M0 = JavascriptTransformSchema
    const M1 = Schema.Struct({ type: Schema.Literal('javascript') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = AiTransformSchema
    const M1 = Schema.Struct({ type: Schema.Literal('ai') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
])
  .annotate({
    description:
      'Provider configuration - can be static (ProviderConfig), JavaScript expression, or AI-determined',
  })
  .annotate({ identifier: 'ProviderTransform' })

export type ProviderTransform = Schema.Schema.Type<typeof ProviderTransformSchema>

export const MemoryConfigSchema = Schema.Union([
  Schema.Struct({ kind: Schema.Literal('off') }).annotate({
    description: 'No conversation memory/context',
  }),
  Schema.Struct({
    kind: Schema.Literal('window'),
    context_length: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of most recent messages to load and store. 0 turns memory off.',
    }),
  }).annotate({
    description:
      "Keeps the most recent messages of the memory named by the run's memory id (or the step's\n`memory_id`). Without a memory id the agent runs without memory.\n",
  }),
  Schema.Struct({
    kind: Schema.Literal('compaction'),
    context_window: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'Overrides the context window looked up from the model, in tokens. Only a model\nWindmill does not know needs one; those fall back to 128000.\n',
      }),
    ),
  }).annotate({
    description:
      "Keeps the whole memory named by the run's memory id (or the step's `memory_id`), replacing\nits older part with a summary as the conversation approaches the model's context window.\nWithout a memory id the agent runs without memory, and compaction bounds the run's own loop.\n",
  }),
  Schema.Struct({
    kind: Schema.Literal('auto'),
    context_length: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Maximum number of messages to retain in context',
      }),
    ),
    memory_id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Identifier for persistent memory across agent invocations',
      }),
    ),
  }).annotate({
    description:
      "Deprecated, still read as it was written: the run's memory id, else the `memory_id` here.\nThe step's own `memory_id` is not read while this kind is set; switch the kind to `window`\nto use it. Without a `context_length`, or with 0, it is `off` and reads `previous_messages`.\n",
    jsonSchemaDeprecated: true,
  }),
  Schema.Struct({
    kind: Schema.Literal('manual'),
    messages: Schema.Array(
      Schema.Struct({
        role: Schema.Literals(['user', 'assistant', 'system']),
        content: Schema.String,
      }).annotate({ description: 'A single message in conversation history' }),
    ),
  }).annotate({
    description:
      'Deprecated, still read as it was written. Move the step to `off` with `previous_messages` instead.',
    jsonSchemaDeprecated: true,
  }),
])
  .annotate({
    description:
      'Managed memory, stored by Windmill and replayed with each request. The memory is named by a memory id, see `memory_id`. While it is off, a step can supply its history in `previous_messages`.',
  })
  .annotate({ identifier: 'MemoryConfig' })

export type MemoryConfig = Schema.Schema.Type<typeof MemoryConfigSchema>

export const AiDecisionSchema = Schema.Struct({
  input_transforms: Schema.Struct({
    provider: ProviderTransformSchema,
    state: InputTransformSchema.annotate({
      description:
        'What the questions are asked about: a string, an object or an array of strings.\nAn object with descriptive keys holding only what the questions need works best.\nExample: { message: flow_input.message, plan: results.a.plan }\n',
    }),
    questions: InputTransformSchema.annotate({
      description:
        "Object mapping each question name to { type, instructions, criteria }, where type is:\n- 'choice': criteria maps each option to its description (up to 255); the answer\n  has choice, probabilities and confidence\n- 'score': criteria is an ordered array of 2 to 10 level descriptions; the answer\n  has score, legend, probabilities and confidence\n- 'noul': yes/no, criteria optionally { true, false } descriptions; the answer has\n  noul, the probability of yes (0 to 1)\nExample: { intent: { type: 'choice', instructions: 'What does the customer want?',\ncriteria: { refund: 'Money back', bug: 'Something is broken' } } }\n",
    }),
  }).annotate({ description: 'Input parameters for the decision mapped to their values' }),
  type: Schema.Literal('aidecision'),
  tag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Worker group tag for execution routing. If not set, the step runs on the flow's tag (default `flow`)",
    }),
  ),
})
  .annotate({
    description:
      "AI decision step: one call to a decision model (TypeSafe's Jev, Cloudflare's\nJev-compatible Clef, or OpenAI's or Gemini's Decisions API) that answers typed questions about a\nstate with calibrated probabilities, instead of generating text.\nPrefer it over an AI agent to classify, route, score or check something: it is fast,\ncheap and its answers are structured. Its result is { output: { <question name>: answer },\nmodel, usage }, so a later step reads e.g. results.<id>.output.intent.choice. To route on\nthe answers, follow it with a branchone whose branch exprs read\nresults.<id>.output.<question>.choice. Usable as an AI agent tool, where the calling agent\nsupplies the state.\n",
  })
  .annotate({ identifier: 'AiDecision' })

export type AiDecision = Schema.Schema.Type<typeof AiDecisionSchema>

export const StopAfterIfSchema = Schema.Struct({
  skip_if_stopped: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true, following steps are skipped when this condition triggers',
    }),
  ),
  expr: Schema.String.annotate({
    description:
      "JavaScript expression evaluated after the module runs. Can use 'result' (step's result) or 'flow_input'. Return true to stop",
  }),
  error_message: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Custom error message when stopping with an error. Mutually exclusive with skip_if_stopped. If set to a non-empty string, the flow stops with this error. If empty string, a default error message is used. If null or omitted, no error is raised.',
    }),
  ),
  error_include_result: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "When stopping with an error (error_message set), embed the stopping step's own result inside the raised error object (as error.result) instead of discarding it. The top-level result stays { error }. Defaults to false.",
    }),
  ),
})
  .annotate({ description: 'Early termination condition for a module' })
  .annotate({ identifier: 'StopAfterIf' })

export type StopAfterIf = Schema.Schema.Type<typeof StopAfterIfSchema>

export const RetrySchema = Schema.Struct({
  constant: Schema.optionalKey(
    Schema.Struct({
      attempts: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of retry attempts' }),
      ),
      seconds: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Seconds to wait between retries',
        }),
      ),
    }).annotate({ description: 'Retry with constant delay between attempts' }),
  ),
  exponential: Schema.optionalKey(
    Schema.Struct({
      attempts: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of retry attempts' }),
      ),
      multiplier: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Multiplier for exponential backoff',
        }),
      ),
      seconds: Schema.optionalKey(
        Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
          description:
            'Base of the exponential (seconds); the n-th retry waits multiplier × seconds^n, where n counts constant retries too',
        }),
      ),
      random_factor: Schema.optionalKey(
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(100),
        ).annotate({ description: 'Random jitter percentage (0-100) to avoid thundering herd' }),
      ),
    }).annotate({
      description: 'Retry with exponential backoff: the n-th retry waits multiplier × seconds^n',
    }),
  ),
  retry_if: Schema.optionalKey(
    Schema.Struct({
      expr: Schema.String.annotate({
        description:
          "JavaScript expression that returns true to retry. Has access to 'result' and 'error' variables",
      }),
    }).annotate({ description: 'Conditional retry based on error or result' }),
  ),
})
  .annotate({ description: 'Retry configuration for failed module executions' })
  .annotate({ identifier: 'Retry' })

export type Retry = Schema.Schema.Type<typeof RetrySchema>

type FlowModuleType = {
  id: string
  value: Schema.Schema.Type<typeof FlowModuleValueSchema>
  stop_after_if?: Schema.Schema.Type<typeof StopAfterIfSchema>
  stop_after_all_iters_if?: Schema.Schema.Type<typeof StopAfterIfSchema>
  skip_if?: { expr: string }
  sleep?: Schema.Schema.Type<typeof InputTransformSchema>
  cache_ttl?: number
  cache_ignore_s3_path?: boolean
  timeout?: Schema.Schema.Type<typeof InputTransformSchema>
  delete_after_secs?: number
  summary?: string
  mock?: { enabled?: boolean; return_value?: { [key: string]: unknown }; preview_only?: boolean }
  suspend?: {
    required_events?: number
    timeout?: number
    resume_form?: { schema?: { [key: string]: unknown } }
    user_auth_required?: boolean
    user_groups_required?: Schema.Schema.Type<typeof InputTransformSchema>
    self_approval_disabled?: boolean
    hide_cancel?: boolean
    continue_on_disapprove_timeout?: boolean
    skin?: 'detailed' | 'minimal'
    show_on_home?: boolean
  }
  priority?: number
  continue_on_error?: boolean
  job_token_scopes?: readonly string[] | null
  retry?: Schema.Schema.Type<typeof RetrySchema>
  debouncing?: {
    debounce_delay_s?: number
    debounce_key?: string
    debounce_args_to_accumulate?: readonly string[]
    max_total_debouncing_time?: number
    max_total_debounces_amount?: number
  }
}

export const FlowModuleSchema: Schema.Codec<FlowModuleType, unknown> = Schema.Struct({
  id: Schema.String.annotate({
    description:
      "Unique identifier for this step. Used to reference results via 'results.step_id'. Must be a valid identifier (alphanumeric, underscore, hyphen)",
  }),
  value: Schema.suspend(() => FlowModuleValueSchema),
  stop_after_if: Schema.optionalKey(
    StopAfterIfSchema.annotate({
      description: 'Early termination condition evaluated after this step completes',
    }),
  ),
  stop_after_all_iters_if: Schema.optionalKey(
    StopAfterIfSchema.annotate({
      description:
        'For loops only - early termination condition evaluated after all iterations complete',
    }),
  ),
  skip_if: Schema.optionalKey(
    Schema.Struct({
      expr: Schema.String.annotate({
        description:
          "JavaScript expression that returns true to skip. Can use 'flow_input' or 'results.<step_id>'",
      }),
    }).annotate({
      description: 'Conditionally skip this step based on previous results or flow inputs',
    }),
  ),
  sleep: Schema.optionalKey(
    InputTransformSchema.annotate({
      description:
        'Delay after this step completes, before the next step starts (in seconds or as expression)',
    }),
  ),
  cache_ttl: Schema.optionalKey(
    Schema.Number.annotate({ description: "Cache duration in seconds for this step's results" }),
  ),
  cache_ignore_s3_path: Schema.optionalKey(Schema.Boolean),
  timeout: Schema.optionalKey(
    InputTransformSchema.annotate({
      description: 'Maximum execution time in seconds (static value or expression)',
    }),
  ),
  delete_after_secs: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "If set, delete the step's args, result and logs after this many seconds following job completion",
    }),
  ),
  summary: Schema.optionalKey(
    Schema.String.annotate({ description: 'Short description of what this step does' }),
  ),
  mock: Schema.optionalKey(
    Schema.Struct({
      enabled: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'If true, return mock value instead of executing' }),
      ),
      return_value: Schema.optionalKey(
        Schema.Unknown.annotate({ description: 'Value to return when mocked' }),
      ),
      preview_only: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If true, the mock applies only to runs started as a flow preview (from the editor, and every job under it, subflows included). Absent or false, it applies to every run.',
        }),
      ),
    }).annotate({
      description: 'Mock configuration for testing without executing the actual step',
    }),
  ),
  suspend: Schema.optionalKey(
    Schema.Struct({
      required_events: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Number of approvals required before continuing',
        }),
      ),
      timeout: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Timeout in seconds before auto-continuing or canceling',
        }),
      ),
      resume_form: Schema.optionalKey(
        Schema.Struct({
          schema: Schema.optionalKey(
            Schema.Struct({}).annotate({ description: 'JSON Schema for the resume form' }),
          ),
        }).annotate({ description: 'Form schema for collecting input when resuming' }),
      ),
      user_auth_required: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'If true, only authenticated users can approve' }),
      ),
      user_groups_required: Schema.optionalKey(
        InputTransformSchema.annotate({
          description: 'Expression or list of groups that can approve',
        }),
      ),
      self_approval_disabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'If true, the user who started the flow cannot approve',
        }),
      ),
      hide_cancel: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'If true, hide the cancel button on the approval form',
        }),
      ),
      continue_on_disapprove_timeout: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'If true, continue flow on timeout instead of canceling',
        }),
      ),
      skin: Schema.optionalKey(
        Schema.Literals(['detailed', 'minimal']).annotate({
          description:
            "How the approval request is presented, on the approval page and in Slack/Teams approval messages. 'detailed' (used when unset) shows the flow details (arguments, graph, approvers); 'minimal' shows only the request: the step description, form and approve/reject actions",
        }),
      ),
      show_on_home: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If true, a run waiting on this step is listed on the Home page of each user who can approve it. Leave unset when the approval request is sent through another channel (Slack, Discord, email), so it does not sit there unanswered',
        }),
      ),
    }).annotate({
      description: 'Configuration for approval/resume steps that wait for user input',
    }),
  ),
  priority: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Execution priority for this step (higher numbers run first)',
    }),
  ),
  continue_on_error: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'If true, flow continues even if this step fails' }),
  ),
  job_token_scopes: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description:
        "Scopes the token of this step's jobs is restricted to (domain:action[:resource], e.g. oidc:write), on top of the flow's own restriction: a step can only narrow it. Applies to everything the step runs (loop and branch bodies, AI agent tools).",
    }),
  ),
  retry: Schema.optionalKey(
    RetrySchema.annotate({ description: 'Retry configuration if this step fails' }),
  ),
  debouncing: Schema.optionalKey(
    Schema.Struct({
      debounce_delay_s: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: "Delay in seconds to debounce this step's executions across flow runs",
        }),
      ),
      debounce_key: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Expression to group debounced executions. Supports $workspace and $args[name]. Default: $workspace/flow/<flow_path>-<step_id>',
        }),
      ),
      debounce_args_to_accumulate: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'Array-type arguments to accumulate across debounced executions',
        }),
      ),
      max_total_debouncing_time: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Maximum total time in seconds before forced execution',
        }),
      ),
      max_total_debounces_amount: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Maximum number of debounces before forced execution',
        }),
      ),
    }).annotate({ description: 'Debounce configuration for this step (EE only)' }),
  ),
})
  .annotate({ description: 'A single step in a flow. Can be a script, subflow, loop, or branch' })
  .annotate({ identifier: 'FlowModule' })

export type FlowModule = Schema.Schema.Type<typeof FlowModuleSchema>

type FlowModuleValueType =
  | Schema.Schema.Type<typeof RawScriptSchema>
  | Schema.Schema.Type<typeof PathScriptSchema>
  | Schema.Schema.Type<typeof PathFlowSchema>
  | Schema.Schema.Type<typeof ForloopFlowSchema>
  | Schema.Schema.Type<typeof WhileloopFlowSchema>
  | Schema.Schema.Type<typeof BranchOneSchema>
  | Schema.Schema.Type<typeof BranchAllSchema>
  | Schema.Schema.Type<typeof IdentitySchema>
  | Schema.Schema.Type<typeof AiAgentSchema>
  | Schema.Schema.Type<typeof AiDecisionSchema>

export const FlowModuleValueSchema: Schema.Codec<FlowModuleValueType, unknown> = Schema.Union([
  (() => {
    const M0 = RawScriptSchema
    const M1 = Schema.Struct({ type: Schema.Literal('rawscript') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = PathScriptSchema
    const M1 = Schema.Struct({ type: Schema.Literal('script') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = PathFlowSchema
    const M1 = Schema.Struct({ type: Schema.Literal('flow') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = Schema.suspend(() => ForloopFlowSchema)
    const M1 = Schema.Struct({ type: Schema.Literal('forloopflow') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = Schema.suspend(() => WhileloopFlowSchema)
    const M1 = Schema.Struct({ type: Schema.Literal('whileloopflow') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = Schema.suspend(() => BranchOneSchema)
    const M1 = Schema.Struct({ type: Schema.Literal('branchone') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = Schema.suspend(() => BranchAllSchema)
    const M1 = Schema.Struct({ type: Schema.Literal('branchall') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = IdentitySchema
    const M1 = Schema.Struct({ type: Schema.Literal('identity') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = Schema.suspend(() => AiAgentSchema)
    const M1 = Schema.Struct({ type: Schema.Literal('aiagent') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = AiDecisionSchema
    const M1 = Schema.Struct({ type: Schema.Literal('aidecision') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
])
  .annotate({
    description:
      'The actual implementation of a flow step. Can be a script (inline or referenced), subflow, loop, branch, or special module type',
  })
  .annotate({ identifier: 'FlowModuleValue' })

export type FlowModuleValue = Schema.Schema.Type<typeof FlowModuleValueSchema>

type ForloopFlowType = {
  modules: readonly Schema.Schema.Type<typeof FlowModuleSchema>[]
  iterator: Schema.Schema.Type<typeof InputTransformSchema>
  skip_failures: boolean
  failure_threshold?: Schema.Schema.Type<typeof InputTransformSchema>
  type: 'forloopflow'
  parallel?: boolean
  parallelism?: Schema.Schema.Type<typeof InputTransformSchema>
  squash?: boolean
  iteration_label?: Schema.Schema.Type<typeof InputTransformSchema>
}

export const ForloopFlowSchema: Schema.Codec<ForloopFlowType, unknown> = Schema.Struct({
  modules: Schema.Array(Schema.suspend(() => FlowModuleSchema)).annotate({
    description:
      "Steps to execute for each iteration. These can reference the iteration value via 'flow_input.iter.value'",
  }),
  iterator: InputTransformSchema.annotate({
    description:
      "JavaScript expression that returns an array to iterate over. Can reference 'results.step_id' or 'flow_input'",
  }),
  skip_failures: Schema.Boolean.annotate({
    description: "If true, iteration failures don't stop the loop. Failed iterations return null",
  }),
  failure_threshold: Schema.optionalKey(
    InputTransformSchema.annotate({
      description:
        "With skip_failures, the loop fails with an error named 'FailureThresholdReached' as soon as this many iterations have failed. Static number or expression (e.g. 'Math.ceil(flow_input.targets.length * 0.1)' for a percentage), evaluated once when the loop starts. A sequential loop stops at the iteration that reaches it. A parallel loop cancels the iterations no worker has picked up yet, including those held back by parallelism, while iterations already picked up finish; set parallelism to bound how many are in flight when the threshold is reached",
    }),
  ),
  type: Schema.Literal('forloopflow'),
  parallel: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, iterations run concurrently (faster for I/O-bound operations). Use with parallelism to control concurrency',
    }),
  ),
  parallelism: Schema.optionalKey(
    InputTransformSchema.annotate({
      description:
        'Maximum number of concurrent iterations when parallel=true. Limits resource usage. Can be static number or expression',
    }),
  ),
  squash: Schema.optionalKey(Schema.Boolean),
  iteration_label: Schema.optionalKey(
    InputTransformSchema.annotate({
      description:
        "Optional expression evaluated once per iteration into the label the run viewers show for it, e.g. 'flow_input.iter.value.name'. It can reference 'flow_input.iter' and 'results'. Purely informational, a failing expression leaves the iteration unlabelled and never fails it. Labels are capped at 100 characters",
    }),
  ),
})
  .annotate({
    description:
      "Executes nested modules in a loop over an iterator. Inside the loop, use 'flow_input.iter.value' to access the current iteration value, and 'flow_input.iter.index' for the index. Supports parallel execution for better performance on I/O-bound operations",
  })
  .annotate({ identifier: 'ForloopFlow' })

export type ForloopFlow = Schema.Schema.Type<typeof ForloopFlowSchema>

type WhileloopFlowType = {
  modules: readonly Schema.Schema.Type<typeof FlowModuleSchema>[]
  skip_failures: boolean
  type: 'whileloopflow'
  parallel?: boolean
  parallelism?: Schema.Schema.Type<typeof InputTransformSchema>
  squash?: boolean
  max_iterations?: number
  max_duration_secs?: number
  failure_threshold?: Schema.Schema.Type<typeof InputTransformSchema>
}

export const WhileloopFlowSchema: Schema.Codec<WhileloopFlowType, unknown> = Schema.Struct({
  modules: Schema.Array(Schema.suspend(() => FlowModuleSchema)).annotate({
    description: 'Steps to execute in each iteration',
  }),
  skip_failures: Schema.Boolean.annotate({
    description: "If true, iteration failures don't stop the loop. Failed iterations return null",
  }),
  type: Schema.Literal('whileloopflow'),
  parallel: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true, iterations run concurrently (use with caution in while loops)',
    }),
  ),
  parallelism: Schema.optionalKey(
    InputTransformSchema.annotate({
      description: 'Maximum number of concurrent iterations when parallel=true',
    }),
  ),
  squash: Schema.optionalKey(Schema.Boolean),
  max_iterations: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description:
        "Maximum number of iterations. Checked after each iteration; when reached and stop_after_if did not stop the loop, the loop fails with an error named 'LoopExhausted'",
    }),
  ),
  max_duration_secs: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description:
        "Maximum wall-clock seconds since the first iteration started, checked after each iteration. A running iteration is not interrupted, so the loop can exceed the limit by up to one iteration; the timeout of the body's steps caps an iteration. When reached and stop_after_if did not stop the loop, the loop fails with an error named 'LoopExhausted'",
    }),
  ),
  failure_threshold: Schema.optionalKey(
    InputTransformSchema.annotate({
      description:
        "With skip_failures, the loop fails with an error named 'FailureThresholdReached' at the iteration that brings the failed iterations to this count. Static number or expression, evaluated once when the loop starts",
    }),
  ),
})
  .annotate({
    description:
      "Executes nested modules repeatedly until stopped. The implicit iterator is the iteration counter, so 'flow_input.iter.value' equals 'flow_input.iter.index' (0, 1, 2, ...) and never carries state. To carry state across iterations, a step reads its own previous-iteration result via 'results.<its_own_id>' with a first-iteration fallback - the loop's stop_after_if must then be on that inner step (a plain single-step body with stop_after_if on the loop module does not resolve 'results' across iterations and never terminates); plain counters can instead be derived from 'flow_input.iter.index', which works in every configuration. stop_after_if is evaluated after each iteration - on the loop module 'result' is the last iteration's result",
  })
  .annotate({ identifier: 'WhileloopFlow' })

export type WhileloopFlow = Schema.Schema.Type<typeof WhileloopFlowSchema>

type BranchOneType = {
  branches: readonly {
    summary?: string
    expr: string
    modules: readonly Schema.Schema.Type<typeof FlowModuleSchema>[]
  }[]
  default: readonly Schema.Schema.Type<typeof FlowModuleSchema>[]
  type: 'branchone'
}

export const BranchOneSchema: Schema.Codec<BranchOneType, unknown> = Schema.Struct({
  branches: Schema.Array(
    Schema.Struct({
      summary: Schema.optionalKey(
        Schema.String.annotate({ description: 'Short description of this branch condition' }),
      ),
      expr: Schema.String.annotate({
        description:
          "JavaScript expression that returns boolean. Can use 'results.step_id' or 'flow_input'. First true expr wins",
      }),
      modules: Schema.Array(Schema.suspend(() => FlowModuleSchema)).annotate({
        description: "Steps to execute if this branch's expr is true",
      }),
    }),
  ).annotate({
    description:
      'Array of branches to evaluate in order. The first branch with expr evaluating to true executes',
  }),
  default: Schema.Array(Schema.suspend(() => FlowModuleSchema)).annotate({
    description: 'Steps to execute if no branch expressions match',
  }),
  type: Schema.Literal('branchone'),
})
  .annotate({
    description:
      'Conditional branching where only the first matching branch executes. Branches are evaluated in order, and the first one with a true expression runs. If no branches match, the default branch executes',
  })
  .annotate({ identifier: 'BranchOne' })

export type BranchOne = Schema.Schema.Type<typeof BranchOneSchema>

type BranchAllType = {
  branches: readonly {
    summary?: string
    skip_failure?: boolean
    modules: readonly Schema.Schema.Type<typeof FlowModuleSchema>[]
  }[]
  type: 'branchall'
  parallel?: boolean
  parallelism?: Schema.Schema.Type<typeof InputTransformSchema>
}

export const BranchAllSchema: Schema.Codec<BranchAllType, unknown> = Schema.Struct({
  branches: Schema.Array(
    Schema.Struct({
      summary: Schema.optionalKey(
        Schema.String.annotate({ description: "Short description of this branch's purpose" }),
      ),
      skip_failure: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: "If true, failure in this branch doesn't fail the entire flow",
        }),
      ),
      modules: Schema.Array(Schema.suspend(() => FlowModuleSchema)).annotate({
        description: 'Steps to execute in this branch',
      }),
    }),
  ).annotate({
    description: 'Array of branches that all execute (either in parallel or sequentially)',
  }),
  type: Schema.Literal('branchall'),
  parallel: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, all branches execute concurrently. If false, they execute sequentially',
    }),
  ),
  parallelism: Schema.optionalKey(
    InputTransformSchema.annotate({
      description:
        'Maximum number of branches running at once when parallel=true. Can be static number or expression',
    }),
  ),
})
  .annotate({
    description:
      'Parallel branching where all branches execute simultaneously. Unlike BranchOne, all branches run regardless of conditions. Useful for executing independent tasks concurrently',
  })
  .annotate({ identifier: 'BranchAll' })

export type BranchAll = Schema.Schema.Type<typeof BranchAllSchema>

type AiAgentType = {
  input_transforms: {
    provider?: Schema.Schema.Type<typeof ProviderTransformSchema>
    output_type?: Schema.Schema.Type<typeof InputTransformSchema>
    user_message?: Schema.Schema.Type<typeof InputTransformSchema>
    system_prompt?: Schema.Schema.Type<typeof InputTransformSchema>
    streaming?: Schema.Schema.Type<typeof InputTransformSchema>
    memory?:
      | { value: Schema.Schema.Type<typeof MemoryConfigSchema>; type: 'static' }
      | Schema.Schema.Type<typeof JavascriptTransformSchema>
      | Schema.Schema.Type<typeof AiTransformSchema>
    memory_id?: Schema.Schema.Type<typeof InputTransformSchema>
    previous_messages?: Schema.Schema.Type<typeof InputTransformSchema>
    output_schema?: Schema.Schema.Type<typeof InputTransformSchema>
    user_attachments?: Schema.Schema.Type<typeof InputTransformSchema>
    enabled_tools?: Schema.Schema.Type<typeof InputTransformSchema>
    max_completion_tokens?: Schema.Schema.Type<typeof InputTransformSchema>
    temperature?: Schema.Schema.Type<typeof InputTransformSchema>
    max_iterations?: Schema.Schema.Type<typeof InputTransformSchema>
    model?: Schema.Schema.Type<typeof InputTransformSchema>
    reasoning_effort?: Schema.Schema.Type<typeof InputTransformSchema>
  }
  tools?: readonly {
    id: string
    summary?: string
    description?: string
    job_token_scopes?: readonly string[] | null
    requires_approval?: boolean
    background?: boolean
    background_after_secs?: number
    value:
      | ({ tool_type: 'flowmodule' } & Schema.Schema.Type<typeof FlowModuleValueSchema>)
      | {
          tool_type: 'mcp'
          resource_path: string
          include_tools?: readonly string[]
          exclude_tools?: readonly string[]
        }
      | { tool_type: 'websearch' }
      | { tool_type: 'question'; timeout?: number }
  }[]
  type: 'aiagent'
  tag?: string
  omit_output_from_conversation?: boolean
  agent?: string
  tool_inputs?: {
    [key: string]: { [key: string]: Schema.Schema.Type<typeof InputTransformSchema> }
  }
  parallel?: boolean
}

export const AiAgentSchema: Schema.Codec<AiAgentType, unknown> = Schema.Struct({
  input_transforms: Schema.Struct({
    provider: Schema.optionalKey(ProviderTransformSchema),
    output_type: Schema.optionalKey(
      InputTransformSchema.annotate({
        description:
          "Output format type.\nValid values: 'text' (default) - plain text response, 'image' - image generation\n",
      }),
    ),
    user_message: Schema.optionalKey(
      InputTransformSchema.annotate({
        description:
          "The user's prompt/message to the AI agent. Supports variable interpolation with\nflow.input syntax. Required unless memory is off and `previous_messages` supplies\nthe prompt; image output always needs it.\n",
      }),
    ),
    system_prompt: Schema.optionalKey(
      InputTransformSchema.annotate({
        description:
          "System instructions that guide the AI's behavior, persona, and response style. Optional.",
      }),
    ),
    streaming: Schema.optionalKey(
      InputTransformSchema.annotate({
        description:
          'Boolean. If true, stream the AI response incrementally.\nStreaming events include: token_delta, reasoning_token_delta, tool_call, tool_call_arguments, tool_execution, tool_result\n',
      }),
    ),
    memory: Schema.optionalKey(
      Schema.Union([
        Schema.Struct({ value: MemoryConfigSchema, type: Schema.Literal('static') }).annotate({
          description: 'Static memory configuration passed directly to the AI agent',
        }),
        (() => {
          const M0 = JavascriptTransformSchema
          const M1 = Schema.Struct({ type: Schema.Literal('javascript') })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
        (() => {
          const M0 = AiTransformSchema
          const M1 = Schema.Struct({ type: Schema.Literal('ai') })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ]).annotate({
        description:
          'Memory configuration - can be static (MemoryConfig), JavaScript expression, or AI-determined',
      }),
    ),
    memory_id: Schema.optionalKey(
      InputTransformSchema.annotate({
        description:
          "String. Names the memory this step reads and writes, overriding the memory id the run\nwas started with (the chat conversation, an app chat session or the `memory_id` run\nparameter). Leave unset to use the run's memory id. A fixed value shares one memory\nacross every run; an expression such as `flow_input.customer_id` keeps one memory per\nkey. When it evaluates to an empty value the agent runs without memory. Read only\nwhile `memory` is `window` or `compaction`: it is ignored when memory is off, and an\nolder `auto` or `manual` memory reads neither history input.\n",
      }),
    ),
    previous_messages: Schema.optionalKey(
      InputTransformSchema.annotate({
        description:
          'Array of MemoryMessage. History supplied by the flow, sent between the system prompt\nand the user message. Read only while `memory` is off or absent: managed memory\nignores it, and an older `auto` or `manual` memory reads neither history input.\n',
      }),
    ),
    output_schema: Schema.optionalKey(
      InputTransformSchema.annotate({
        description:
          "JSON Schema object defining structured output format. Used when you need the AI to return data in a specific shape.\nSupports standard JSON Schema properties: type, properties, required, items, enum, pattern, minLength, maxLength, minimum, maximum, etc.\nExample: { type: 'object', properties: { name: { type: 'string' }, age: { type: 'integer' } }, required: ['name'] }\n",
      }),
    ),
    user_attachments: Schema.optionalKey(
      InputTransformSchema.annotate({
        description:
          "Array of file references (images or PDFs) for the AI agent.\nFormat: Array<{ bucket: string, key: string }> - S3 object references\nExample: [{ bucket: 'my-bucket', key: 'documents/report.pdf' }]\n",
      }),
    ),
    enabled_tools: Schema.optionalKey(
      InputTransformSchema.annotate({
        description:
          "Array of strings naming which of the tools configured in `tools` the agent may call\nthis run. Leaving it unset carries every one of them; an empty array carries none.\nA tool is named as the model is shown it. An entry the model is shown nothing of is\nnamed by what identifies it instead: an MCP server by its resource path, carrying\nevery tool it exposes (which of them stays that entry's include_tools/exclude_tools),\nand a websearch entry by the reserved name '__wm_web_search', whatever summary it carries\n(no tool may take that name).\nExample: ['get_user', 'u/admin/github_mcp', '__wm_web_search']\n",
      }),
    ),
    max_completion_tokens: Schema.optionalKey(
      InputTransformSchema.annotate({
        description:
          'Integer. Maximum number of tokens the AI will generate in its response.\nRange: 1 to 4,294,967,295. Typical values: 256-4096 for most use cases.\n',
      }),
    ),
    temperature: Schema.optionalKey(
      InputTransformSchema.annotate({
        description:
          'Float. Controls randomness/creativity of responses.\nRange: 0.0 to 2.0 (provider-dependent)\n- 0.0 = deterministic, focused responses\n- 0.7 = balanced (common default)\n- 1.0+ = more creative/random\n',
      }),
    ),
    max_iterations: Schema.optionalKey(
      InputTransformSchema.annotate({
        description:
          'Number. Limits how many times the agent can loop through reasoning and tool use.\nRange: 1-1000.\n',
      }),
    ),
    model: Schema.optionalKey(
      InputTransformSchema.annotate({
        description:
          "String. Only on a step linked to a saved agent (see `agent`): replaces the model\nsaved on the agent for this step's runs, on the agent's own provider resource. An\nempty value keeps the saved model. Set it to an expression such as\n`flow_input.model` to choose the model per run.\n",
      }),
    ),
    reasoning_effort: Schema.optionalKey(
      InputTransformSchema.annotate({
        description:
          "String. Only on a step linked to a saved agent (see `agent`): replaces the reasoning\neffort saved on the agent for this step's runs, as a provider-native token (e.g.\n'low', 'high', 'none'). An empty value sends no effort, so the model runs at its\ndefault. Leave the input out to keep the saved effort, which holds only while the\nstep runs the saved model. A step that is not linked sets both inside `provider`.\n",
      }),
    ),
  }).annotate({ description: 'Input parameters for the AI agent mapped to their values' }),
  tools: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.String.annotate({
          description:
            "Unique identifier for this tool. Cannot contain spaces - use underscores instead (e.g., 'get_user_data' not 'get user data')",
        }),
        summary: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "The name the AI agent calls this tool by, not a human label. On a flowmodule tool it must match ^[a-zA-Z0-9_]+$ - letters, numbers and underscores only (e.g. 'search_documentation', not 'Search documentation') - and always be set; on an mcp, websearch or question tool it is a plain label. Put the human-readable explanation in 'description'.",
          }),
        ),
        description: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Free-text description of the tool given to the AI to decide when and how to call it. Overrides the description auto-derived from the underlying script.',
          }),
        ),
        job_token_scopes: Schema.optionalKey(
          Schema.NullOr(Schema.Array(Schema.String)).annotate({
            description:
              "Scopes the token of this tool's jobs is restricted to, on top of the agent step's own restriction: a tool can only narrow it.",
          }),
        ),
        requires_approval: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              "Flowmodule and mcp tools only. Each call waits for a person to approve or reject it from the flow's run page or chat, without the agent holding a worker. Calls in the same turn that do not require approval run right away. A rejected call, or one nobody answers within 30 minutes, is reported to the AI as not run.",
          }),
        ),
        background: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              "Flowmodule tools only. The agent is answered as soon as the tool's job starts and keeps working; the job's result reaches it in a later message. If the agent finishes its answer first, it stops without holding a worker until the job is done, then continues with the result.",
          }),
        ),
        background_after_secs: Schema.optionalKey(
          Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
            description:
              "Flowmodule tools only, with background unset. The agent waits up to this many seconds for the tool's job and gets its result as usual; a job still running then continues as a background one, its result reaching the agent in a later message.",
          }),
        ),
        value: Schema.Union([
          (() => {
            const M0 = Schema.Struct({ tool_type: Schema.Literal('flowmodule') })
            const M1 = Schema.suspend(() => FlowModuleValueSchema)
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })().annotate({
            description:
              'A tool implemented as a flow module (script, flow, etc.). The AI can call this like any other flow module',
          }),
          Schema.Struct({
            tool_type: Schema.Literal('mcp'),
            resource_path: Schema.String.annotate({
              description: 'Path to the MCP resource/server configuration',
            }),
            include_tools: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description: 'Whitelist of specific tools to include from this MCP server',
              }),
            ),
            exclude_tools: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description: 'Blacklist of tools to exclude from this MCP server',
              }),
            ),
          }).annotate({
            description:
              'Reference to an external MCP (Model Context Protocol) tool. The AI can call tools from MCP servers',
          }),
          Schema.Struct({ tool_type: Schema.Literal('websearch') }).annotate({
            description:
              'A tool implemented as a websearch tool. The AI can call this like any other websearch tool',
          }),
          Schema.Struct({
            tool_type: Schema.Literal('question'),
            timeout: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'Seconds to wait for an answer before the question is reported to the AI as timed out. Defaults to 1800.',
              }),
            ),
          }).annotate({
            description:
              "Built-in tool the AI calls as ask_question: the agent stops, releasing its worker, until someone answers from the flow's run page or chat or the question times out, then resumes with the answer as the tool result.",
          }),
        ]).annotate({
          description:
            'The implementation of a tool. Can be a flow module (script/flow) or an MCP tool reference',
        }),
      }).annotate({
        description:
          'A tool available to an AI agent. Can be a flow module or an external MCP (Model Context Protocol) tool',
      }),
    ).annotate({
      description:
        'Array of tools the agent can use. The agent decides which tools to call based on the task',
    }),
  ),
  type: Schema.Literal('aiagent'),
  tag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Worker group tag for execution routing. If not set, the AI agent step runs on the flow's tag (default `flow`)",
    }),
  ),
  omit_output_from_conversation: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'If true, this AI agent step does not persist its assistant or tool messages to the flow conversation when chat mode is enabled.',
  }),
  agent: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Path of a reusable `ai_agent` resource (hybrid linking). When set, the agent brain\nconfig (provider/model/system prompt/etc.) and tool set are resolved at runtime from\nthat resource; the module's input_transforms then only carry the flow-local inputs\n(user_message, user_attachments, enabled_tools and the history inputs memory_id and previous_messages)\nand, optionally, the `model` and `reasoning_effort` overrides of what the agent saved.\n",
    }),
  ),
  tool_inputs: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Record(Schema.String, InputTransformSchema)).annotate({
      description:
        "Host-local wiring for an agent's tool inputs, keyed by tool id then input key. Binds the\nreferenced agent's tools to this flow's context (flow_input/results) without mutating the\nshared resource; overlaid onto the tools' input_transforms at runtime — including when\n`agent` is unset, since a step forked for editing keeps these overrides until it is saved\nback or unlinked.\n",
    }),
  ),
  parallel: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true, the agent can execute multiple tool calls in parallel',
    }),
  ),
})
  .annotate({
    description:
      'AI agent step that can use tools to accomplish tasks. The agent receives inputs and can call any of its configured tools to complete the task',
  })
  .annotate({ identifier: 'AiAgent' })

export type AiAgent = Schema.Schema.Type<typeof AiAgentSchema>

export const FlowNoteSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'Unique identifier for the note' }),
  text: Schema.String.annotate({ description: 'Content of the note' }),
  position: Schema.optionalKey(
    Schema.Struct({
      x: Schema.Number.annotate({ description: 'X coordinate' }),
      y: Schema.Number.annotate({ description: 'Y coordinate' }),
    }).annotate({ description: 'Position of the note in the flow editor' }),
  ),
  size: Schema.optionalKey(
    Schema.Struct({
      width: Schema.Number.annotate({ description: 'Width in pixels' }),
      height: Schema.Number.annotate({ description: 'Height in pixels' }),
    }).annotate({ description: 'Size of the note in the flow editor' }),
  ),
  color: Schema.String.annotate({
    description:
      'Color of the note, one of: yellow, blue, green, purple, pink, orange, red, cyan, lime, gray. Any other value renders unstyled.',
  }),
  type: Schema.Literals(['free', 'group']).annotate({
    description:
      "Type of note - 'free' for standalone notes. 'group' notes are deprecated; segment a flow with FlowValue.groups instead.",
  }),
  locked: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Whether the note is locked and cannot be edited or moved',
  }),
  contained_node_ids: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'For group notes, the IDs of nodes contained within this group',
    }),
  ),
})
  .annotate({ description: 'A sticky note attached to a flow for documentation and annotation' })
  .annotate({ identifier: 'FlowNote' })

export type FlowNote = Schema.Schema.Type<typeof FlowNoteSchema>

export const FlowValueSchema = Schema.Struct({
  modules: Schema.Array(FlowModuleSchema).annotate({
    description:
      'Array of steps that execute in sequence. Each step can be a script, subflow, loop, or branch',
  }),
  failure_module: Schema.optionalKey(
    FlowModuleSchema.annotate({
      description:
        "Special module that executes when the flow fails. Receives error object with message, name, stack, and step_id. Must have id 'failure'. Only supports script/rawscript types",
    }),
  ),
  preprocessor_module: Schema.optionalKey(
    FlowModuleSchema.annotate({
      description:
        "Special module that runs before the first step on external triggers. Must have id 'preprocessor'. Only supports script/rawscript types. Cannot reference other step results",
    }),
  ),
  same_worker: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true, all steps run on the same worker for better performance',
    }),
  ),
  preserve_step_tags: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true and the flow runs on a custom worker tag, steps that declare their own non-empty tag run on it instead of inheriting the flow tag. Steps without their own tag still inherit the flow tag.',
    }),
  ),
  concurrent_limit: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Maximum number of concurrent executions of this flow' }),
  ),
  concurrency_key: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Expression to group concurrent executions (e.g., by user ID)',
    }),
  ),
  concurrency_time_window_s: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Time window in seconds for concurrent_limit' }),
  ),
  on_concurrency_limit: Schema.optionalKey(
    Schema.Literals(['queue', 'fail']).annotate({
      description:
        'What a run of this flow does when its concurrency limit is reached. `queue` (default) re-queues it to a later slot, `fail` ends it immediately as failed, like any failed step.',
    }),
  ),
  debounce_delay_s: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Delay in seconds to debounce flow executions',
    }),
  ),
  debounce_key: Schema.optionalKey(
    Schema.String.annotate({ description: 'Expression to group debounced executions' }),
  ),
  debounce_args_to_accumulate: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Arguments to accumulate across debounced executions',
    }),
  ),
  max_total_debouncing_time: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Maximum total time in seconds that a job can be debounced',
    }),
  ),
  max_total_debounces_amount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Maximum number of times a job can be debounced',
    }),
  ),
  skip_expr: Schema.optionalKey(
    Schema.String.annotate({
      description: 'JavaScript expression to conditionally skip the entire flow',
    }),
  ),
  cache_ttl: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Cache duration in seconds for flow results' }),
  ),
  cache_ignore_s3_path: Schema.optionalKey(Schema.Boolean),
  delete_after_secs: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "If set, delete the flow job's args, result and logs after this many seconds following job completion",
    }),
  ),
  timeout: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Wall-clock limit in seconds for the whole flow run, counted from its start and including time spent sleeping or suspended at an approval. It also applies when the flow is called as a subflow step, unless that step sets its own timeout, which replaces it. It is checked periodically, so a run can go a few seconds past it. When it expires, the running steps are cancelled, the failure module runs if there is one, and the flow ends cancelled with a timeout error. A calling flow sees the subflow step fail with that error.',
    }),
  ),
  flow_env: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Unknown).annotate({
      description:
        "Environment variables available to all steps. Values can be strings, JSON values, or special references: '$var:path' (workspace variable) or '$res:path' (resource).",
    }),
  ),
  priority: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Execution priority (higher numbers run first)' }),
  ),
  early_return: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Id of the step whose result a sync webhook returns as soon as that step completes, while the rest of the flow keeps running. When the step does not run, or fails while the flow has a failure module, the flow's final result is returned instead.",
    }),
  ),
  chat_input_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this flow accepts chat-style input' }),
  ),
  notes: Schema.optionalKey(
    Schema.Array(FlowNoteSchema).annotate({ description: 'Sticky notes attached to the flow' }),
  ),
  groups: Schema.Array(
    Schema.Struct({
      summary: Schema.optionalKey(
        Schema.String.annotate({ description: 'Display name for this group' }),
      ),
      note: Schema.optionalKey(
        Schema.String.annotate({ description: 'Markdown note shown below the group header' }),
      ),
      autocollapse: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
        {
          description:
            'If true, this group is collapsed by default in the flow editor. UI hint only.',
        },
      ),
      start_id: Schema.String.annotate({
        description: 'ID of the first flow module in this group (topological entry point)',
      }),
      end_id: Schema.String.annotate({
        description: 'ID of the last flow module in this group (topological exit point)',
      }),
      color: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Color for the group in the flow editor, one of: yellow, blue, green, purple, pink, orange, red, cyan, lime, gray. Omit it to let the editor pick one.',
        }),
      ),
    }).annotate({
      description:
        'A semantic group of flow modules for organizational purposes. Does not affect execution — modules remain in their original position in the flow. Groups provide naming and collapsibility in the editor. Members are computed dynamically from all nodes on paths between start_id and end_id.',
    }),
  ).annotate({ description: 'Semantic groups of modules for organizational purposes' }),
})
  .annotate({
    description: 'The flow structure containing modules and optional preprocessor/failure handlers',
  })
  .annotate({ identifier: 'FlowValue' })

export type FlowValue = Schema.Schema.Type<typeof FlowValueSchema>

export const OpenFlowSchema = Schema.Struct({
  summary: Schema.String.annotate({ description: 'Short description of what this flow does' }),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Detailed documentation for this flow' }),
  ),
  value: FlowValueSchema,
  schema: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        "JSON Schema for flow inputs. Use this to define input parameters, their types, defaults, and validation. For resource inputs, set type to 'object' and format to 'resource-<type>' (e.g., 'resource-stripe')",
    }),
  ),
  on_behalf_of_email: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Address of the account the flow runs on behalf of. Derived from on_behalf_of on read; accepted on write, where it is resolved to the account it names.',
    }),
  ),
  on_behalf_of: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The flow runs with the permissions of this identity: u/{username}, g/{group}, or a bare email when the username is itself email-shaped. The only stored half of the identity; on_behalf_of_email is derived from it. Omit it when writing and it is resolved from that address instead.',
    }),
  ),
})
  .annotate({
    description:
      'Top-level flow definition containing metadata, configuration, and the flow structure',
  })
  .annotate({ identifier: 'OpenFlow' })

export type OpenFlow = Schema.Schema.Type<typeof OpenFlowSchema>

export const FlowStatusModuleSchema = Schema.Struct({
  type: Schema.Literals([
    'WaitingForPriorSteps',
    'WaitingForEvents',
    'WaitingForExecutor',
    'InProgress',
    'Success',
    'Failure',
  ]),
  id: Schema.optionalKey(Schema.String),
  job: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  progress: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  iterator: Schema.optionalKey(
    Schema.Struct({
      index: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      itered: Schema.optionalKey(Schema.Array(Schema.Unknown)),
      itered_len: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      args: Schema.optionalKey(Schema.Unknown),
    }),
  ),
  flow_jobs: Schema.optionalKey(Schema.Array(Schema.String)),
  flow_jobs_success: Schema.optionalKey(Schema.Array(Schema.Boolean)),
  flow_jobs_labels: Schema.optionalKey(
    Schema.Array(Schema.NullOr(Schema.String)).annotate({
      description:
        "For a for-loop step whose iteration_label is set, each iteration's label, aligned with flow_jobs. An entry is null when its label evaluated to nothing",
    }),
  ),
  flow_jobs_duration: Schema.optionalKey(
    Schema.Struct({
      started_at: Schema.optionalKey(Schema.Array(Schema.String)),
      duration_ms: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
    }),
  ),
  branch_chosen: Schema.optionalKey(
    Schema.Struct({
      type: Schema.Literals(['branch', 'default']),
      branch: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    }),
  ),
  branchall: Schema.optionalKey(
    Schema.Struct({
      branch: Schema.Number.check(Schema.isInt()),
      len: Schema.Number.check(Schema.isInt()),
    }),
  ),
  approvers: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        resume_id: Schema.Number.check(Schema.isInt()),
        approver: Schema.String,
        approved_at: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'absent for approvals recorded before it was kept' }),
        ),
        approved: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'false for a rejection the flow continued past; absent for approvals recorded before it was kept\n',
          }),
        ),
      }),
    ),
  ),
  failed_retries: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
  skipped: Schema.optionalKey(Schema.Boolean),
  agent_actions: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Struct({
          job_id: Schema.String.check(Schema.isUUID()),
          function_name: Schema.String,
          type: Schema.Literal('tool_call'),
          module_id: Schema.String,
        }),
        Schema.Struct({
          call_id: Schema.String.check(Schema.isUUID()),
          function_name: Schema.String,
          resource_path: Schema.String,
          type: Schema.Literal('mcp_tool_call'),
          arguments: Schema.optionalKey(Schema.Struct({})),
        }),
        Schema.Struct({ type: Schema.Literal('web_search') }),
        Schema.Struct({
          type: Schema.Literal('approval'),
          call_id: Schema.String,
          calls: Schema.Array(
            Schema.Struct({ function_name: Schema.String, arguments: Schema.Unknown }),
          ),
          expires_at: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
        Schema.Struct({
          type: Schema.Literal('question'),
          call_id: Schema.String,
          question: Schema.String,
          choices: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'answers the model proposes; a free-text answer is always possible',
            }),
          ),
          multi_select: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'whether several choices can be picked together',
            }),
          ),
          expires_at: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
        Schema.StructWithRest(Schema.Struct({ type: Schema.Literal('message') }), [
          Schema.Record(Schema.String, Schema.Unknown),
        ]).check(Schema.makeFilter((input) => ['content'].every((key) => key in input))),
      ]),
    ),
  ),
  agent_actions_success: Schema.optionalKey(
    Schema.Array(Schema.NullOr(Schema.Boolean)).annotate({
      description:
        'The outcome of each agent action, by position. null while a background tool call is still running.',
    }),
  ),
}).annotate({ identifier: 'FlowStatusModule' })

export type FlowStatusModule = Schema.Schema.Type<typeof FlowStatusModuleSchema>

export const FlowStatusSchema = Schema.Struct({
  step: Schema.Number.check(Schema.isInt()),
  modules: Schema.Array(FlowStatusModuleSchema),
  user_states: Schema.optionalKey(Schema.Unknown),
  preprocessor_module: Schema.optionalKey(FlowStatusModuleSchema),
  failure_module: (() => {
    const M0 = FlowStatusModuleSchema
    const M1 = Schema.Struct({ parent_module: Schema.optionalKey(Schema.String) })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  retry: Schema.optionalKey(
    Schema.Struct({
      fail_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      failed_jobs: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
    }),
  ),
  continued_on_error: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({ id: Schema.String, job: Schema.String.check(Schema.isUUID()) }),
    ).annotate({
      description:
        'On a root flow, the steps at any depth that failed and that the flow went past because of continue_on_error (at most 100).',
    }),
  ),
  test_subflows: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Struct({})).annotate({
      description:
        "In a flow test run, deployed subflow path -> the flow value with the test's step overrides applied, run in place of the deployed subflow.",
    }),
  ),
}).annotate({ identifier: 'FlowStatus' })

export type FlowStatus = Schema.Schema.Type<typeof FlowStatusSchema>

export const CiTestResultSchema = Schema.Struct({
  test_script_path: Schema.String,
  job_id: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  status: Schema.optionalKey(Schema.NullOr(Schema.String)),
  started_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
}).annotate({ identifier: 'CiTestResult' })

export type CiTestResult = Schema.Schema.Type<typeof CiTestResultSchema>

export const HealthStatusResponseSchema = Schema.Struct({
  status: Schema.Literals(['healthy', 'degraded', 'unhealthy']).annotate({
    description: 'Overall health status',
  }),
  checked_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp when the health check was actually performed (not cache return time)',
  }),
  database_healthy: Schema.Boolean.annotate({ description: 'Whether the database is reachable' }),
  workers_alive: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Number of workers that pinged within last 5 minutes' }),
})
  .annotate({ description: 'Health status response (cached with 5s TTL)' })
  .annotate({ identifier: 'HealthStatusResponse' })

export type HealthStatusResponse = Schema.Schema.Type<typeof HealthStatusResponseSchema>

export const PoolStatsSchema = Schema.Struct({
  size: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Current number of connections in the pool',
  }),
  idle: Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of idle connections' }),
  max_connections: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Maximum number of connections allowed',
  }),
})
  .annotate({ description: 'Database connection pool statistics' })
  .annotate({ identifier: 'PoolStats' })

export type PoolStats = Schema.Schema.Type<typeof PoolStatsSchema>

export const DatabaseHealthSchema = Schema.Struct({
  healthy: Schema.Boolean.annotate({ description: 'Whether the database is reachable' }),
  latency_ms: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Database query latency in milliseconds' }),
  pool: PoolStatsSchema,
})
  .annotate({ description: 'Database health status' })
  .annotate({ identifier: 'DatabaseHealth' })

export type DatabaseHealth = Schema.Schema.Type<typeof DatabaseHealthSchema>

export const WorkersHealthSchema = Schema.Struct({
  healthy: Schema.Boolean.annotate({ description: 'Whether any workers are active' }),
  active_count: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Number of active workers (pinged in last 5 minutes)' }),
  worker_groups: Schema.Array(Schema.String).annotate({
    description: 'List of active worker groups',
  }),
  min_version: Schema.String.annotate({ description: 'Minimum required worker version' }),
  versions: Schema.Array(Schema.String).annotate({ description: 'List of active worker versions' }),
})
  .annotate({ description: 'Workers health status' })
  .annotate({ identifier: 'WorkersHealth' })

export type WorkersHealth = Schema.Schema.Type<typeof WorkersHealthSchema>

export const QueueHealthSchema = Schema.Struct({
  pending_jobs: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Number of pending jobs in the queue' }),
  running_jobs: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Number of currently running jobs' }),
})
  .annotate({ description: 'Job queue status' })
  .annotate({ identifier: 'QueueHealth' })

export type QueueHealth = Schema.Schema.Type<typeof QueueHealthSchema>

export const ReadinessHealthSchema = Schema.Struct({
  healthy: Schema.Boolean.annotate({
    description: 'Whether the server is ready to accept requests',
  }),
})
  .annotate({ description: 'Server readiness status' })
  .annotate({ identifier: 'ReadinessHealth' })

export type ReadinessHealth = Schema.Schema.Type<typeof ReadinessHealthSchema>

export const HealthChecksSchema = Schema.Struct({
  database: DatabaseHealthSchema,
  workers: Schema.optionalKey(
    Schema.NullOr(WorkersHealthSchema).annotate({
      description: 'Worker status (null if database is unreachable)',
    }),
  ),
  queue: Schema.optionalKey(
    Schema.NullOr(QueueHealthSchema).annotate({
      description: 'Queue status (null if database is unreachable)',
    }),
  ),
  readiness: ReadinessHealthSchema,
})
  .annotate({ description: 'Detailed health checks' })
  .annotate({ identifier: 'HealthChecks' })

export type HealthChecks = Schema.Schema.Type<typeof HealthChecksSchema>

export const DetailedHealthResponseSchema = Schema.Struct({
  status: Schema.Literals(['healthy', 'degraded', 'unhealthy']).annotate({
    description: 'Overall health status',
  }),
  checked_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Timestamp when the health check was performed' }),
  version: Schema.String.annotate({ description: 'Server version (e.g., "EE 1.615.3")' }),
  checks: HealthChecksSchema,
})
  .annotate({ description: 'Detailed health status response (always fresh, no caching)' })
  .annotate({ identifier: 'DetailedHealthResponse' })

export type DetailedHealthResponse = Schema.Schema.Type<typeof DetailedHealthResponseSchema>

export const AutoInviteConfigSchema = Schema.Struct({
  enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  domain: Schema.optionalKey(Schema.String),
  operator: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'If true, auto-invited users are added as operators. If false, they are added as developers.',
  }),
  mode: Schema.Literals(['invite', 'add']).pipe(
    Schema.withDecodingDefault(Effect.succeed('invite')),
  ),
  instance_groups: Schema.optionalKey(Schema.Array(Schema.String)),
  instance_groups_roles: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
})
  .annotate({ description: 'Configuration for auto-inviting users to the workspace' })
  .annotate({ identifier: 'AutoInviteConfig' })

export type AutoInviteConfig = Schema.Schema.Type<typeof AutoInviteConfigSchema>

export const ScriptArgsSchema = Schema.Unknown.annotate({
  description: 'The arguments to pass to the script or flow',
}).annotate({ identifier: 'ScriptArgs' })

export type ScriptArgs = Schema.Schema.Type<typeof ScriptArgsSchema>

export const ErrorHandlerConfigSchema = Schema.Struct({
  path: Schema.optionalKey(
    Schema.String.annotate({ description: 'Path to the error handler script or flow' }),
  ),
  extra_args: Schema.optionalKey(ScriptArgsSchema),
  muted_on_cancel: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  muted_on_user_path: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  muted_on_ui_runs: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
    {
      description:
        'Skip jobs started from the UI, whose trigger kind is `ui`. Stored only when true.',
    },
  ),
})
  .annotate({ description: 'Configuration for the workspace error handler' })
  .annotate({ identifier: 'ErrorHandlerConfig' })

export type ErrorHandlerConfig = Schema.Schema.Type<typeof ErrorHandlerConfigSchema>

export const SuccessHandlerConfigSchema = Schema.Struct({
  path: Schema.optionalKey(
    Schema.String.annotate({ description: 'Path to the success handler script or flow' }),
  ),
  extra_args: Schema.optionalKey(ScriptArgsSchema),
})
  .annotate({ description: 'Configuration for the workspace success handler' })
  .annotate({ identifier: 'SuccessHandlerConfig' })

export type SuccessHandlerConfig = Schema.Schema.Type<typeof SuccessHandlerConfigSchema>

export const EditErrorHandlerNewSchema = Schema.Struct({
  path: Schema.optionalKey(
    Schema.String.annotate({ description: 'Path to the error handler script or flow' }),
  ),
  extra_args: Schema.optionalKey(ScriptArgsSchema),
  muted_on_cancel: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  muted_on_user_path: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  muted_on_ui_runs: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Skip jobs started from the UI, whose trigger kind is `ui`. Omit to leave the stored value untouched.',
    }),
  ),
  fallback_to_instance_alerts: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Report failed jobs to the instance critical alert channels when no workspace error handler is set. Omit to leave the stored value untouched.',
    }),
  ),
})
  .annotate({ description: 'New grouped format for editing error handler' })
  .annotate({ identifier: 'EditErrorHandlerNew' })

export type EditErrorHandlerNew = Schema.Schema.Type<typeof EditErrorHandlerNewSchema>

export const EditErrorHandlerLegacySchema = Schema.Struct({
  error_handler: Schema.optionalKey(
    Schema.String.annotate({ description: 'Path to the error handler script or flow' }),
  ),
  error_handler_extra_args: Schema.optionalKey(ScriptArgsSchema),
  error_handler_muted_on_cancel: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ),
})
  .annotate({
    description: 'Legacy flat format for editing error handler (deprecated, use new format)',
  })
  .annotate({ identifier: 'EditErrorHandlerLegacy' })

export type EditErrorHandlerLegacy = Schema.Schema.Type<typeof EditErrorHandlerLegacySchema>

export const EditErrorHandlerSchema = Schema.Union([
  EditErrorHandlerNewSchema,
  EditErrorHandlerLegacySchema,
])
  .annotate({
    description:
      'Request body for editing the workspace error handler. Accepts both new grouped format and legacy flat format for backward compatibility.',
  })
  .annotate({ identifier: 'EditErrorHandler' })

export type EditErrorHandler = Schema.Schema.Type<typeof EditErrorHandlerSchema>

export const EditVariableExpirationHandlerSchema = Schema.Struct({
  path: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Path to the variable expiration handler script or flow',
    }),
  ),
  extra_args: Schema.optionalKey(ScriptArgsSchema),
  muted_on_user_path: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Do not run the handler for variables on a personal (u/) path',
    }),
  ),
  notify_before_secs: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description:
        "How long before a variable's value expires the handler runs. 1 day when omitted.",
    }),
  ),
  remind_every_secs: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description:
        'Run the handler again at this interval until the value expires. No reminders when omitted or 0.',
    }),
  ),
})
  .annotate({
    description:
      'Request body for editing the workspace variable expiration handler. Omit `path` (or send null) to unset the handler.\n',
  })
  .annotate({ identifier: 'EditVariableExpirationHandler' })

export type EditVariableExpirationHandler = Schema.Schema.Type<
  typeof EditVariableExpirationHandlerSchema
>

export const VariableExpirationHandlerConfigSchema = Schema.Struct({
  path: Schema.optionalKey(Schema.String),
  extra_args: Schema.optionalKey(ScriptArgsSchema),
  muted_on_user_path: Schema.optionalKey(Schema.Boolean),
  notify_before_secs: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  remind_every_secs: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})
  .annotate({ description: 'Workspace variable expiration handler configuration' })
  .annotate({ identifier: 'VariableExpirationHandlerConfig' })

export type VariableExpirationHandlerConfig = Schema.Schema.Type<
  typeof VariableExpirationHandlerConfigSchema
>

export const EditSuccessHandlerNewSchema = Schema.Struct({
  path: Schema.optionalKey(
    Schema.String.annotate({ description: 'Path to the success handler script or flow' }),
  ),
  extra_args: Schema.optionalKey(ScriptArgsSchema),
})
  .annotate({ description: 'New grouped format for editing success handler' })
  .annotate({ identifier: 'EditSuccessHandlerNew' })

export type EditSuccessHandlerNew = Schema.Schema.Type<typeof EditSuccessHandlerNewSchema>

export const EditSuccessHandlerLegacySchema = Schema.Struct({
  success_handler: Schema.optionalKey(
    Schema.String.annotate({ description: 'Path to the success handler script or flow' }),
  ),
  success_handler_extra_args: Schema.optionalKey(ScriptArgsSchema),
})
  .annotate({
    description: 'Legacy flat format for editing success handler (deprecated, use new format)',
  })
  .annotate({ identifier: 'EditSuccessHandlerLegacy' })

export type EditSuccessHandlerLegacy = Schema.Schema.Type<typeof EditSuccessHandlerLegacySchema>

export const EditSuccessHandlerSchema = Schema.Union([
  EditSuccessHandlerNewSchema,
  EditSuccessHandlerLegacySchema,
])
  .annotate({
    description:
      'Request body for editing the workspace success handler. Accepts both new grouped format and legacy flat format for backward compatibility.',
  })
  .annotate({ identifier: 'EditSuccessHandler' })

export type EditSuccessHandler = Schema.Schema.Type<typeof EditSuccessHandlerSchema>

export const VaultSettingsSchema = Schema.Struct({
  address: Schema.String.annotate({
    description: 'HashiCorp Vault server address (e.g., https://vault.company.com:8200)',
  }),
  mount_path: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "KV v2 secrets engine mount path (e.g., windmill). Empty to test the connection used for `$external:vault://` references, which checks only that Vault accepts Windmill's token.",
    }),
  ),
  kv_secret_path_prefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional path prefix inserted between the KV data/metadata segment and the workspace id (e.g., "apps/windmill"). When set, secrets are stored at `<mount>/data/<prefix>/<workspace>/<secret>`, allowing a Vault policy scoped to exactly `<mount>/data/<prefix>/*`.',
    }),
  ),
  jwt_role: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Vault JWT auth role name for Windmill (optional, if not provided token auth is used)',
    }),
  ),
  jwt_mount_path: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Mount path for the JWT auth method in Vault (optional, defaults to "jwt"). Set this when the JWT auth method is mounted at a non-default path, e.g. via `vault auth enable -path=<mount> jwt`.',
    }),
  ),
  approle_role_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'AppRole role_id (optional). When set and no static token is given, Windmill logs in with AppRole.',
    }),
  ),
  approle_secret_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'AppRole secret_id (optional). When empty, the `VAULT_APPROLE_SECRET_ID` environment variable of servers and workers is used; when that is unset too, no secret_id is sent (a role with `bind_secret_id=false`).',
    }),
  ),
  approle_mount_path: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Mount path of the AppRole auth method (optional, defaults to "approle").',
    }),
  ),
  namespace: Schema.optionalKey(
    Schema.String.annotate({ description: 'Vault Enterprise namespace (optional)' }),
  ),
  token: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Static Vault token for testing/development (optional, if provided this is used instead of JWT authentication)',
    }),
  ),
  skip_ssl_verify: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Skip TLS certificate verification when connecting to Vault. Only use for self-signed certificates in development environments.',
    }),
  ),
}).annotate({ identifier: 'VaultSettings' })

export type VaultSettings = Schema.Schema.Type<typeof VaultSettingsSchema>

export const AzureKeyVaultSettingsSchema = Schema.Struct({
  vault_url: Schema.String.annotate({
    description: 'Azure Key Vault URL (e.g., https://myvault.vault.azure.net)',
  }),
  tenant_id: Schema.String.annotate({ description: 'Azure AD tenant ID' }),
  client_id: Schema.String.annotate({ description: 'Azure AD application (client) ID' }),
  client_secret: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Azure AD client secret. Optional — when omitted, the integration falls back to Azure Workload Identity Federation, exchanging the Kubernetes-projected service-account JWT at AZURE_FEDERATED_TOKEN_FILE for an access token (no long-lived secret stored).',
    }),
  ),
  token: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Static Bearer token for testing/development (optional, if provided this is used instead of OAuth2 authentication)',
    }),
  ),
}).annotate({ identifier: 'AzureKeyVaultSettings' })

export type AzureKeyVaultSettings = Schema.Schema.Type<typeof AzureKeyVaultSettingsSchema>

export const AwsSecretsManagerSettingsSchema = Schema.Struct({
  region: Schema.String.annotate({ description: 'AWS region (e.g., us-east-1)' }),
  access_key_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'AWS Access Key ID (optional, uses default credential chain if not provided)',
    }),
  ),
  secret_access_key: Schema.optionalKey(
    Schema.String.annotate({ description: 'AWS Secret Access Key (optional)' }),
  ),
  endpoint_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'Custom endpoint URL for testing (e.g., LocalStack)' }),
  ),
  prefix: Schema.optionalKey(
    Schema.String.annotate({ description: 'Prefix for secret names (e.g., windmill/)' }),
  ),
}).annotate({ identifier: 'AwsSecretsManagerSettings' })

export type AwsSecretsManagerSettings = Schema.Schema.Type<typeof AwsSecretsManagerSettingsSchema>

export const HttpStoreAuthSchema = Schema.Struct({
  type: Schema.Literals(['None', 'StaticHeader', 'BearerTokenFile', 'ClientCertificate']),
  header_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'StaticHeader and BearerTokenFile (default Authorization)',
    }),
  ),
  header_value: Schema.optionalKey(Schema.String.annotate({ description: 'StaticHeader' })),
  token_path: Schema.optionalKey(Schema.String.annotate({ description: 'BearerTokenFile' })),
  prefix: Schema.optionalKey(
    Schema.String.annotate({ description: 'BearerTokenFile (default "Bearer ")' }),
  ),
  cert_path: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ClientCertificate, PEM certificate optionally followed by its chain',
    }),
  ),
  key_path: Schema.optionalKey(
    Schema.String.annotate({ description: 'ClientCertificate, PEM private key' }),
  ),
  reload_interval_secs: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'BearerTokenFile (default 60) and ClientCertificate (default 300)',
    }),
  ),
}).annotate({ identifier: 'HttpStoreAuth' })

export type HttpStoreAuth = Schema.Schema.Type<typeof HttpStoreAuthSchema>

export const HttpStoreSettingsSchema = Schema.Struct({
  base_url: Schema.String.annotate({
    description: 'Scheme, host and optional path prefix of the store',
  }),
  read: Schema.Struct({
    path: Schema.String.annotate({
      description:
        'Path template appended to base_url. {workspace} and {path} must each appear here or in a query value.',
    }),
    query: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description: 'Query parameters; values may use {workspace} and {path}',
      }),
    ),
    value_pointer: Schema.optionalKey(
      Schema.String.annotate({
        description: 'JSON pointer to the value in the response; empty means the whole body',
      }),
    ),
    value_encoding: Schema.optionalKey(Schema.Literals(['plain', 'base64'])),
  }),
  path_encoding: Schema.optionalKey(
    Schema.Literals(['url', 'double_dash', 'raw']).annotate({
      description: 'How a variable path becomes a store key (default url)',
    }),
  ),
  extra_headers: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  auth: HttpStoreAuthSchema,
  ca_bundle_path: Schema.optionalKey(
    Schema.String.annotate({
      description: 'PEM bundle of additional CA certificates trusted for the store',
    }),
  ),
  timeout_secs: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  skip_ssl_verify: Schema.optionalKey(Schema.Boolean),
})
  .annotate({
    description:
      'Read-only secret backend for any secret store with an HTTP API. A secret variable saved with an empty value references the store key derived from its workspace and path.',
  })
  .annotate({ identifier: 'HttpStoreSettings' })

export type HttpStoreSettings = Schema.Schema.Type<typeof HttpStoreSettingsSchema>

export const SecretMigrationFailureSchema = Schema.Struct({
  workspace_id: Schema.String.annotate({ description: 'Workspace ID where the secret is located' }),
  path: Schema.String.annotate({ description: 'Path of the secret that failed to migrate' }),
  error: Schema.String.annotate({ description: 'Error message' }),
}).annotate({ identifier: 'SecretMigrationFailure' })

export type SecretMigrationFailure = Schema.Schema.Type<typeof SecretMigrationFailureSchema>

export const SecretMigrationReportSchema = Schema.Struct({
  total_secrets: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Total number of secrets found' }),
  migrated_count: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Number of secrets successfully migrated' }),
  failed_count: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Number of secrets that failed to migrate' }),
  failures: Schema.Array(SecretMigrationFailureSchema).annotate({
    description: 'Details of any failures encountered during migration',
  }),
}).annotate({ identifier: 'SecretMigrationReport' })

export type SecretMigrationReport = Schema.Schema.Type<typeof SecretMigrationReportSchema>

export const JwksResponseSchema = Schema.Struct({
  keys: Schema.Array(Schema.Unknown).annotate({
    description: 'Array of JSON Web Keys for JWT verification',
  }),
}).annotate({ identifier: 'JwksResponse' })

export type JwksResponse = Schema.Schema.Type<typeof JwksResponseSchema>

export const AgentDraftSchema = Schema.Struct({
  input_transforms: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        "The agent's input transforms: provider, system prompt, output type and the rest. The message and attachments come from the case and override anything named here.\n",
    }),
  ),
  tools: Schema.optionalKey(Schema.Array(Schema.Unknown)),
})
  .annotate({
    description:
      "The brain and tools of an agent, as the flow editor holds them. Carried by the request and present exactly when the subject kind is `agent_draft` — the edits exist only in the editor — where it is the whole definition of what ran: the run goes through the same unlinked branch of the agent executor the editor's own test uses.\n",
  })
  .annotate({ identifier: 'AgentDraft' })

export type AgentDraft = Schema.Schema.Type<typeof AgentDraftSchema>

export const EvalSubjectSchema = Schema.Struct({
  kind: Schema.Literals(['agent', 'agent_draft', 'agent_version']).annotate({
    description:
      "`agent` runs the ai_agent resource as it is deployed when the run opens, `agent_draft` the caller's unsaved edits of it as the editor holds them (carried in `draft`), and `agent_version` one past version named by `version`. The first and last are read server-side; all three are inlined into the run, so every case of a run executes one configuration: a deploy part-way through changes what the next run measures, never this one.\n",
  }),
  path: Schema.String.annotate({ description: 'Path of the ai_agent resource.' }),
  version: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ).annotate({
      description:
        "The agent's per-path version number when the run opened: how many times the resource had been saved, not a resource_version row id. For `agent` and `agent_draft` it names the configuration the run read and every case executed. For `agent_version` it is the request's own, says which version to inline, and is required.\n",
    }),
  ),
  draft: Schema.optionalKey(AgentDraftSchema),
  draft_hash: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Hash of the configuration a draft run executed, stamped server-side. A draft moves without the version moving, so this is what dates a run of one. It is also what recognises a draft run whose configuration was later deployed: when it matches the agent as deployed, the run's kind and version are rewritten to that version, once, and the hash is kept as what the resolution rests on.\n",
    }),
  ),
})
  .annotate({ description: 'What an eval run is executed against.' })
  .annotate({ identifier: 'EvalSubject' })

export type EvalSubject = Schema.Schema.Type<typeof EvalSubjectSchema>

export const ScorerSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Column header. Defaults to the last segment of the path.',
    }),
  ),
  pass_if: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'A score at or above this counts as a pass, and the column reports a pass rate beside its mean. Applied when results are read rather than when they are produced, so moving the line re-reads every score already recorded instead of invalidating them.\n',
    }),
  ),
  kind: Schema.Literals(['script', 'agent']),
  path: Schema.String.annotate({
    description: 'The script, or the ai_agent resource used as a judge.',
  }),
})
  .annotate({
    description:
      'A scorer is a column of the results table, and it is always a runnable: an ai_agent resource sent the run to grade, or a script handed the run as an argument. `id` is assigned when the scorer is added to a dataset and never reused: it is what makes a column the same column across experiments when the scorer is renamed, and a delta is only ever computed between two scores carrying the same id. A scorer sent without an id is given one.\n',
  })
  .annotate({ identifier: 'Scorer' })

export type Scorer = Schema.Schema.Type<typeof ScorerSchema>

export const EvalDatasetSchema = Schema.Struct({
  path: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
  summary: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1000, {
        expected: 'a string of at most 1000 characters',
      }),
    ),
  ),
  scorers: Schema.optionalKey(
    Schema.Array(ScorerSchema).annotate({
      description: 'The columns of the results table, in display order.',
    }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  created_by: Schema.String,
  edited_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  edited_by: Schema.String,
}).annotate({ identifier: 'EvalDataset' })

export type EvalDataset = Schema.Schema.Type<typeof EvalDatasetSchema>

export const EvalCaseInputSchema = Schema.Struct({
  user_message: Schema.optionalKey(Schema.String),
  user_attachments: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
})
  .annotate({ description: 'The inputs a standalone run feeds the agent.' })
  .annotate({ identifier: 'EvalCaseInput' })

export type EvalCaseInput = Schema.Schema.Type<typeof EvalCaseInputSchema>

export const NewEvalCaseSchema = Schema.Struct({
  input: Schema.optionalKey(EvalCaseInputSchema),
  expected: Schema.optionalKey(
    Schema.Unknown.annotate({ description: 'Reference output a scorer compares a rerun against.' }),
  ),
}).annotate({ identifier: 'NewEvalCase' })

export type NewEvalCase = Schema.Schema.Type<typeof NewEvalCaseSchema>

export const SaveEvalCaseSchema = (() => {
  const M0 = Schema.Struct({
    id: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Absent for a case the dataset does not hold yet.',
      }),
    ),
  })
  const M1 = NewEvalCaseSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'SaveEvalCase' })

export type SaveEvalCase = Schema.Schema.Type<typeof SaveEvalCaseSchema>

export const EvalCaseSchema = (() => {
  const M0 = Schema.Struct({
    id: Schema.String.check(Schema.isUUID()),
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    created_by: Schema.String,
  })
  const M1 = NewEvalCaseSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'EvalCase' })

export type EvalCase = Schema.Schema.Type<typeof EvalCaseSchema>

export const ExperimentScoreSchema = Schema.Struct({
  scorer_id: Schema.String,
  name: Schema.String.annotate({
    description:
      "What the column is called in the dataset that ran it, resolved server-side because a list of runs spanning datasets cannot hold every dataset's scorers to look it up.\n",
  }),
  kind: Schema.Literals(['agent', 'script']),
  mean: Schema.optionalKey(Schema.Number),
  pass_rate: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The share of scored cells at or above the column's threshold, for a column that has one. Absent where the column has no threshold and the mean is the whole headline.\n",
    }),
  ),
  scored: Schema.Number.check(Schema.isInt()),
  failed: Schema.Number.check(Schema.isInt()).annotate({
    description:
      "How many of the run's cells the column failed on. A column that failed on all of them has no number to report and is still one of the columns that ran.\n",
  }),
})
  .annotate({
    description:
      "One scorer's headline for one run: the two numbers a column reports, over that run's cells.",
  })
  .annotate({ identifier: 'ExperimentScore' })

export type ExperimentScore = Schema.Schema.Type<typeof ExperimentScoreSchema>

export const EvalExperimentSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()),
  dataset: Schema.String,
  subject: EvalSubjectSchema,
  run_number: Schema.Number.check(Schema.isInt()).annotate({
    description:
      "This agent's nth run of this dataset, allocated once and never reused. What a run is called. Numbered per agent rather than per subject kind: runs of what is deployed and runs of its draft are the same agent's history.\n",
  }),
  run_job_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The flow executing the run: one job holding every case and its scores.\n',
  }),
  case_count: Schema.Number.check(Schema.isInt()),
  scores: Schema.optionalKey(
    Schema.Array(ExperimentScoreSchema).annotate({
      description:
        'What the run scored, one entry per scorer that produced a number. Carried on the run itself so a list of runs can say what each one scored without reading every cell of every one of them. Empty on a run whose scores have not been read yet.\n',
    }),
  ),
  running: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the flow executing this run is still going. What makes a list of runs worth watching rather than worth reloading.\n',
    }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  created_by: Schema.String,
})
  .annotate({
    description:
      'One run of a dataset: written once when the dataset is run, and only ever read afterwards. The case set it executed is returned by the results endpoint, not here: a listing would otherwise send the whole dataset back once per experiment.',
  })
  .annotate({ identifier: 'EvalExperiment' })

export type EvalExperiment = Schema.Schema.Type<typeof EvalExperimentSchema>

export const CellScoreSchema = Schema.Struct({
  scorer_id: Schema.String,
  score: Schema.optionalKey(Schema.Number),
  reason: Schema.optionalKey(Schema.String),
  checks: Schema.optionalKey(Schema.Unknown),
  error: Schema.optionalKey(Schema.String),
  not_applicable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "The scorer read this case and had nothing to measure on it. Left out of the column's mean and pass rate rather than counted as a zero.\n",
    }),
  ),
  pending: Schema.Boolean.annotate({
    description: 'A scoring job is still running for this cell.',
  }),
  passed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Which side of the scorer's `pass_if` threshold the score fell on. Absent when the column has no threshold, or has no score yet.\n",
    }),
  ),
  baseline: Schema.optionalKey(
    Schema.Number.annotate({ description: "The same scorer's number on the baseline experiment." }),
  ),
  definition_changed: Schema.Boolean.annotate({
    description:
      "The baseline's score came from a different definition of this scorer, so the delta is a change of scorer as much as a change of agent.\n",
  }),
})
  .annotate({
    description: "One scorer's verdict on one run, and how it compares with the baseline.",
  })
  .annotate({ identifier: 'CellScore' })

export type CellScore = Schema.Schema.Type<typeof CellScoreSchema>

export const ExperimentRowSchema = Schema.Struct({
  case_id: Schema.String.check(Schema.isUUID()),
  input: EvalCaseInputSchema,
  expected: Schema.optionalKey(Schema.Unknown),
  job_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'The iteration that ran this case. Absent between a run being recorded and its flow reaching this case, which reads as a case still to run.\n',
    }),
  ),
  status: Schema.Literals([
    'running',
    'success',
    'failure',
    'canceled',
    'skipped',
    'unavailable',
  ]).annotate({
    description:
      "The case's status; `running` until its iteration completes, and `unavailable` for a case whose job was retained away before anything read what it produced.\n",
  }),
  output: Schema.optionalKey(
    Schema.String.annotate({
      description: "The agent's answer. The full trajectory stays reachable through job_id.",
    }),
  ),
  subject_version: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The agent version this cell ran against. Cells of one experiment can differ, which the table says rather than averaging two versions silently.\n',
      }),
  ),
  subject_draft_hash: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'For a run of unsaved edits, the hash of the configuration this cell ran. Edits move without a version changing, so this is what identifies what ran, and what recognises a run whose edits were later saved as a run of that version.\n',
    }),
  ),
  scores: Schema.Array(CellScoreSchema).annotate({
    description: 'One entry per scorer of the dataset, in column order.',
  }),
}).annotate({ identifier: 'ExperimentRow' })

export type ExperimentRow = Schema.Schema.Type<typeof ExperimentRowSchema>

export const ScorerMeanSchema = Schema.Struct({
  scorer_id: Schema.String,
  mean: Schema.optionalKey(Schema.Number),
  baseline_mean: Schema.optionalKey(Schema.Number),
  pass_rate: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The share of scored cells that passed, for a column with a threshold. Reported beside the mean rather than instead of it: a pass rate says how many cases are good enough, a mean says by how much, and neither answers the other's question.\n",
    }),
  ),
  baseline_pass_rate: Schema.optionalKey(Schema.Number),
  scored: Schema.Number.check(Schema.isInt()),
  missing_in_baseline: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'Cells the baseline has no score for, so a column the baseline never ran shows as unscored rather than as a spurious difference.',
  }),
  definition_changed: Schema.Boolean,
})
  .annotate({
    description:
      "A column's summary. There is no single number for a dataset: averaging a judge with an exact match would invent one.\n",
  })
  .annotate({ identifier: 'ScorerMean' })

export type ScorerMean = Schema.Schema.Type<typeof ScorerMeanSchema>

export const SlackAgentChannelSchema = Schema.Struct({
  channel_id: Schema.String,
  channel_name: Schema.String,
  agent_path: Schema.String,
  is_default: Schema.Boolean.annotate({
    description: 'whether the agent answers bot mentions in the channel that name no agent',
  }),
}).annotate({ identifier: 'SlackAgentChannel' })

export type SlackAgentChannel = Schema.Schema.Type<typeof SlackAgentChannelSchema>

export const FlowConversationSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Unique identifier for the conversation',
  }),
  workspace_id: Schema.String.annotate({
    description: 'The workspace ID where the conversation belongs',
  }),
  flow_path: Schema.String.annotate({ description: 'Path of the flow this conversation is for' }),
  title: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Optional title for the conversation' }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'When the conversation was created' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'When the conversation was last updated' }),
  created_by: Schema.String.annotate({ description: 'Username who created the conversation' }),
  is_test: Schema.Boolean.annotate({
    description: "Started from the flow editor's test panel rather than a deployed run",
  }),
  running_turn: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        job_id: Schema.String.check(Schema.isUUID()).annotate({
          description: 'The flow run of the turn',
        }),
        user_seq: Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          )
          .annotate({ description: 'created_seq of the user message that started the turn' }),
      }),
    ).annotate({
      description:
        'The turn the conversation is still answering, set by the list endpoint: its newest user message, while the flow run it started is queued or running. A run into this conversation is refused with 409 until the turn ends.',
    }),
  ),
}).annotate({ identifier: 'FlowConversation' })

export type FlowConversation = Schema.Schema.Type<typeof FlowConversationSchema>

export const FlowConversationMessageSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Unique identifier for the message',
  }),
  conversation_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The conversation this message belongs to',
  }),
  message_type: Schema.Literals(['user', 'assistant', 'system', 'tool']).annotate({
    description: 'Type of the message',
  }),
  content: Schema.String.annotate({ description: 'The message content' }),
  job_id: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'Associated job ID if this message came from a flow run',
    }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'When the message was created' }),
  created_seq: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Monotonic cursor assigned when the message is inserted' }),
  step_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The step name that produced that message' }),
  ),
  success: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the message is a success' }),
  ),
  tool_arguments: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "On a tool row, the arguments the model wrote for the call. For a script, flow or AI agent tool these exclude the inputs its step wires in, which only the tool's job holds. Null for a provider-native web search, whose query the provider does not return.",
    }),
  ),
  tool_result: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "On a tool row, the text the model got back from the call, or what the call failed with — the row's own text names the tool rather than the reason. For a provider-native web search, its citations.",
    }),
  ),
  reasoning: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "On an answer, the thinking that produced it; on a tool row, the thinking that led to the call. Each round's thinking is on one row. The agent job's result keeps the turn's thinking as a single string.",
    }),
  ),
  attachments: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.Struct({
          input: Schema.String.annotate({ description: 'The flow input that held the file' }),
          s3: Schema.String.annotate({ description: "The file's key in object storage" }),
          storage: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The secondary storage holding the file, absent for the primary one',
            }),
          ),
          filename: Schema.optionalKey(Schema.String),
        }),
      ),
    ).annotate({
      description:
        'The files a user message carried, as object-storage references: every flow input other than user_message that held one or a list of them, at most 20. Never file bytes or a presigned URL.',
    }),
  ),
}).annotate({ identifier: 'FlowConversationMessage' })

export type FlowConversationMessage = Schema.Schema.Type<typeof FlowConversationMessageSchema>

export const EndpointToolSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'The tool name/operation ID' }),
  description: Schema.String.annotate({ description: 'Short description of the tool' }),
  instructions: Schema.String.annotate({ description: 'Detailed instructions for using the tool' }),
  path: Schema.String.annotate({ description: 'API endpoint path' }),
  method: Schema.String.annotate({ description: 'HTTP method (GET, POST, etc.)' }),
  path_params_schema: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({ description: 'JSON schema for path parameters' }),
  ),
  query_params_schema: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({ description: 'JSON schema for query parameters' }),
  ),
  body_schema: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({ description: 'JSON schema for request body' }),
  ),
}).annotate({ identifier: 'EndpointTool' })

export type EndpointTool = Schema.Schema.Type<typeof EndpointToolSchema>

export const AIProviderSchema = Schema.Literals([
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
]).annotate({ identifier: 'AIProvider' })

export type AIProvider = Schema.Schema.Type<typeof AIProviderSchema>

export const GitSyncObjectTypeSchema = Schema.Literals([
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
]).annotate({ identifier: 'GitSyncObjectType' })

export type GitSyncObjectType = Schema.Schema.Type<typeof GitSyncObjectTypeSchema>

export const AIProviderModelSchema = Schema.Struct({
  model: Schema.String,
  provider: AIProviderSchema,
}).annotate({ identifier: 'AIProviderModel' })

export type AIProviderModel = Schema.Schema.Type<typeof AIProviderModelSchema>

export const AIProviderConfigSchema = Schema.Struct({
  resource_path: Schema.String,
  models: Schema.Array(Schema.String),
  web_search_enabled: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'AIProviderConfig' })

export type AIProviderConfig = Schema.Schema.Type<typeof AIProviderConfigSchema>

export const FreeTierInfoSchema = Schema.Struct({
  exhausted: Schema.Boolean.annotate({
    description:
      'The one-time grant is spent; no provider is served and the user must add their own API key.',
  }),
  used_ratio: Schema.Number.annotate({ description: 'Fraction of the grant consumed, 0 to 1.' }),
})
  .annotate({
    description:
      "Read-only. Present when the workspace has no AI provider of its own and is running on Windmill's free tier. Ignored on write.",
  })
  .annotate({ identifier: 'FreeTierInfo' })

export type FreeTierInfo = Schema.Schema.Type<typeof FreeTierInfoSchema>

export const ModelPriceOverrideSchema = Schema.Struct({
  input: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1000)),
  output: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1000)),
  cache_read: Schema.optionalKey(
    Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1000)),
  ),
  cache_write: Schema.optionalKey(
    Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1000)),
  ),
})
  .annotate({ description: 'negotiated rates in USD per million tokens, keyed `provider:model`' })
  .annotate({ identifier: 'ModelPriceOverride' })

export type ModelPriceOverride = Schema.Schema.Type<typeof ModelPriceOverrideSchema>

export const AIWebSearchConfigSchema = Schema.Struct({
  provider: Schema.Literals(['exa', 'tavily', 'linkup', 'deepseek']),
  resource_path: Schema.String,
})
  .annotate({
    description:
      "The search API the AI chat searches the web and reads pages through when the model's provider has no built-in web search. Read from the workspace's own settings like `copilot_disabled`.",
  })
  .annotate({ identifier: 'AIWebSearchConfig' })

export type AIWebSearchConfig = Schema.Schema.Type<typeof AIWebSearchConfigSchema>

export const AIConfigSchema = Schema.Struct({
  providers: Schema.optionalKey(Schema.Record(Schema.String, AIProviderConfigSchema)),
  default_model: Schema.optionalKey(AIProviderModelSchema),
  metadata_model: Schema.optionalKey(AIProviderModelSchema),
  code_completion_model: Schema.optionalKey(AIProviderModelSchema),
  custom_prompts: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  max_tokens_per_model: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(2000000),
      ),
    ),
  ),
  free_tier: Schema.optionalKey(FreeTierInfoSchema),
  model_pricing: Schema.optionalKey(Schema.Record(Schema.String, ModelPriceOverrideSchema)),
  context_window_per_model: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1024),
        Schema.isLessThanOrEqualTo(10000000),
      ),
    ).annotate({
      description:
        'Context window in tokens per `provider:model`, overriding the built-in table the AI chat uses to decide when to compact its history.',
    }),
  ),
  copilot_disabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Hides the Windmill AI assistant (chat, sessions, code generation, completion, fixes) from the workspace UI. Read from the workspace's own settings even when the providers served fall back to the instance config. AI agent steps and the AI sandbox in flows are unaffected.",
    }),
  ),
  sessions_storage_disabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Stops browsers from backing their AI sessions up to the workspace's object storage. Read from the workspace's own settings like `copilot_disabled`.",
    }),
  ),
  sessions_retention_days: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(3650),
    ).annotate({
      description:
        "The server deletes the backup of a session no push has reached for this many days. Unset keeps backups until the user deletes the session. Read from the workspace's own settings like `copilot_disabled`.",
    }),
  ),
  web_search: Schema.optionalKey(AIWebSearchConfigSchema),
}).annotate({ identifier: 'AIConfig' })

export type AIConfig = Schema.Schema.Type<typeof AIConfigSchema>

export const AISessionBackupListingSchema = Schema.Struct({
  id: Schema.String,
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  epoch: Schema.Number.check(Schema.isInt()).annotate({
    description:
      "the session's move count when this copy was pushed; of a session two workspaces list, the copy with the higher one is the later",
  }),
}).annotate({ identifier: 'AISessionBackupListing' })

export type AISessionBackupListing = Schema.Schema.Type<typeof AISessionBackupListingSchema>

export const AISessionBackupImageSchema = Schema.Struct({
  chat_id: Schema.String,
  id: Schema.String,
  data_url: Schema.String,
}).annotate({ identifier: 'AISessionBackupImage' })

export type AISessionBackupImage = Schema.Schema.Type<typeof AISessionBackupImageSchema>

export const AISessionBackupChatSchema = Schema.Struct({
  id: Schema.String,
  record: Schema.Unknown,
}).annotate({ identifier: 'AISessionBackupChat' })

export type AISessionBackupChat = Schema.Schema.Type<typeof AISessionBackupChatSchema>

export const AISessionBackupCursorSchema = Schema.Struct({
  id: Schema.String,
  images: Schema.Boolean,
  after: Schema.String,
})
  .annotate({
    description:
      'where a pull of a session that did not fit one answer whole picks up; the rest of the session follows a pull naming that session alone with this as `resume`',
  })
  .annotate({ identifier: 'AISessionBackupCursor' })

export type AISessionBackupCursor = Schema.Schema.Type<typeof AISessionBackupCursorSchema>

export const AISessionBackupSchema = Schema.Struct({
  id: Schema.String,
  head: Schema.Unknown,
  chats: Schema.Array(AISessionBackupChatSchema),
  images: Schema.Array(AISessionBackupImageSchema),
  artifacts: Schema.optionalKey(Schema.Unknown),
  next: Schema.optionalKey(AISessionBackupCursorSchema),
  listing: Schema.String.annotate({
    description:
      "a fingerprint of the session's listing; pages of one session whose fingerprints differ do not belong together",
  }),
  moved: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'the backup kept changing while this page was read, so it may mix two versions; the browser starts the session over',
    }),
  ),
}).annotate({ identifier: 'AISessionBackup' })

export type AISessionBackup = Schema.Schema.Type<typeof AISessionBackupSchema>

export const AISessionBackupPushSchema = Schema.Struct({
  id: Schema.String,
  head: Schema.optionalKey(Schema.Unknown),
  chats: Schema.optionalKey(Schema.Array(AISessionBackupChatSchema)),
  images: Schema.optionalKey(Schema.Array(AISessionBackupImageSchema)),
  artifacts: Schema.optionalKey(Schema.Unknown),
  delete_chats: Schema.optionalKey(Schema.Array(Schema.String)),
  delete_images: Schema.optionalKey(
    Schema.Array(Schema.Struct({ chat_id: Schema.String, id: Schema.String })),
  ),
  partial: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'more parts of this session follow, in this push or a later one; the session is not listed on this one. Such a part names its push (`push`), or it is refused',
    }),
  ),
  whole: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'a part of a push of the session whole; the head is on the part that opens it, which replaces whatever the storage holds of the session, and every piece the browser has is on one of them. An incremental part instead rides on a session the storage lists and is refused with needs_whole when it lists none',
    }),
  ),
  push: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'a push split over several parts names itself on each with a token the browser draws; the part that opens it unlists the session and the last part lists it again, and a later part is written only while that token is the one there (refused with needs_whole otherwise)',
    }),
  ),
  opens: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'this part opens the push named by `push`' }),
  ),
  epoch: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "the session's move count (its record's `moves`), kept with the marker that lists the session; an incremental part rides on the marker of the same count",
    }),
  ),
}).annotate({ identifier: 'AISessionBackupPush' })

export type AISessionBackupPush = Schema.Schema.Type<typeof AISessionBackupPushSchema>

export const AITokenUsageEventSchema = Schema.Struct({
  provider: AIProviderSchema,
  model: Schema.String,
  session_id: Schema.optionalKey(Schema.String),
  input_tokens: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  cache_read_tokens: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  cache_write_tokens: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  output_tokens: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  reported_cost_nano_usd: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'only set by providers that bill back an exact figure',
    }),
  ),
  requests: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'AITokenUsageEvent' })

export type AITokenUsageEvent = Schema.Schema.Type<typeof AITokenUsageEventSchema>

export const AITokenUsageBucketSchema = Schema.Struct({
  key: Schema.String.annotate({
    description: "the grouped dimension's value; empty when grouping by model",
  }),
  provider: Schema.String,
  model: Schema.String,
  input_tokens: Schema.Number.check(Schema.isInt()),
  cache_read_tokens: Schema.Number.check(Schema.isInt()),
  cache_write_tokens: Schema.Number.check(Schema.isInt()),
  output_tokens: Schema.Number.check(Schema.isInt()),
  reported_cost_nano_usd: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  requests: Schema.Number.check(Schema.isInt()),
}).annotate({ identifier: 'AITokenUsageBucket' })

export type AITokenUsageBucket = Schema.Schema.Type<typeof AITokenUsageBucketSchema>

export const SharedAiArtifactInfoSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()),
  name: Schema.String,
  kind: Schema.Literals(['md', 'html']),
  version: Schema.Number.check(Schema.isInt()),
  created_by: Schema.String,
  shared_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  expires_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
}).annotate({ identifier: 'SharedAiArtifactInfo' })

export type SharedAiArtifactInfo = Schema.Schema.Type<typeof SharedAiArtifactInfoSchema>

export const SharedAiSessionInfoSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()),
  name: Schema.String,
  is_public: Schema.Boolean,
  message_count: Schema.Number.check(Schema.isInt()),
  created_by: Schema.String,
  shared_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
}).annotate({ identifier: 'SharedAiSessionInfo' })

export type SharedAiSessionInfo = Schema.Schema.Type<typeof SharedAiSessionInfoSchema>

export const InstanceAIProviderSummarySchema = Schema.Struct({
  provider: AIProviderSchema,
  models: Schema.Array(Schema.String),
}).annotate({ identifier: 'InstanceAIProviderSummary' })

export type InstanceAIProviderSummary = Schema.Schema.Type<typeof InstanceAIProviderSummarySchema>

export const InstanceAISummarySchema = Schema.Struct({
  providers: Schema.Array(InstanceAIProviderSummarySchema),
  default_model: Schema.optionalKey(AIProviderModelSchema),
  metadata_model: Schema.optionalKey(AIProviderModelSchema),
  code_completion_model: Schema.optionalKey(AIProviderModelSchema),
}).annotate({ identifier: 'InstanceAISummary' })

export type InstanceAISummary = Schema.Schema.Type<typeof InstanceAISummarySchema>

export const AlertSchema = Schema.Struct({
  name: Schema.String,
  tags_to_monitor: Schema.Array(Schema.String),
  jobs_num_threshold: Schema.Number.check(Schema.isInt()),
  alert_cooldown_seconds: Schema.Number.check(Schema.isInt()),
  alert_time_threshold_seconds: Schema.Number.check(Schema.isInt()),
}).annotate({ identifier: 'Alert' })

export type Alert = Schema.Schema.Type<typeof AlertSchema>

export const ConfigsSchema = Schema.NullOr(
  Schema.Struct({ alerts: Schema.optionalKey(Schema.Array(AlertSchema)) }),
).annotate({ identifier: 'Configs' })

export type Configs = Schema.Schema.Type<typeof ConfigsSchema>

export const ScriptLangSchema = Schema.Literals([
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
]).annotate({ identifier: 'ScriptLang' })

export type ScriptLang = Schema.Schema.Type<typeof ScriptLangSchema>

export const WorkspaceDependenciesSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()),
  archived: Schema.Boolean,
  name: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  content: Schema.String,
  language: ScriptLangSchema,
  workspace_id: Schema.String,
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
}).annotate({ identifier: 'WorkspaceDependencies' })

export type WorkspaceDependencies = Schema.Schema.Type<typeof WorkspaceDependenciesSchema>

export const NewWorkspaceDependenciesSchema = Schema.Struct({
  workspace_id: Schema.String.annotate({
    description: 'must equal the workspace in the request path',
  }),
  language: ScriptLangSchema,
  name: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  content: Schema.String,
}).annotate({ identifier: 'NewWorkspaceDependencies' })

export type NewWorkspaceDependencies = Schema.Schema.Type<typeof NewWorkspaceDependenciesSchema>

export const RunnableItemSchema = Schema.Struct({
  type: Schema.Literals(['script', 'flow', 'app', 'agent']),
  path: Schema.String,
  summary: Schema.optionalKey(Schema.String),
  workspace_id: Schema.optionalKey(Schema.String),
  extra_perms: Schema.optionalKey(Schema.Record(Schema.String, Schema.Boolean)),
  starred: Schema.optionalKey(Schema.Boolean),
  archived: Schema.optionalKey(Schema.Boolean),
  is_draft: Schema.optionalKey(Schema.Boolean),
  draft_only: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  draft_path: Schema.optionalKey(Schema.String),
  draft_users: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
  labels: Schema.optionalKey(Schema.Array(Schema.String)),
  inherited_labels: Schema.optionalKey(Schema.Array(Schema.String)),
  ws_error_handler_muted: Schema.optionalKey(Schema.Boolean),
  edited_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  hash: Schema.optionalKey(
    Schema.String.annotate({ description: 'script version hash as a 16-char hex string' }),
  ),
  language: Schema.optionalKey(Schema.String),
  kind: Schema.optionalKey(Schema.String),
  auto_kind: Schema.optionalKey(Schema.String),
  use_codebase: Schema.optionalKey(Schema.Boolean),
  has_deploy_errors: Schema.optionalKey(Schema.Boolean),
  chat_input_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "flow-only. `chat_input_enabled` of the flow's value, projected so the list can mark flows that open as a chat. Omitted when the value has no such field.",
    }),
  ),
  raw_app: Schema.optionalKey(Schema.Boolean),
  execution_mode: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  version: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  agent_memory: Schema.optionalKey(
    Schema.Unknown.annotate({ description: "agent-only. The agent's `memory` setting." }),
  ),
  ws_specific: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'agent-only. Whether the agent is workspace-specific, which keeps it out of deploys to other workspaces.',
    }),
  ),
})
  .annotate({
    description:
      "A row in the merged runnables listing. `type` is the discriminator;\nkind-specific fields (hash/language/kind for scripts, execution_mode/\nversion for apps, agent_memory/ws_specific for agents) are present only\nfor that kind. An agent is an `ai_agent` resource whose description is\nreported as `summary`. `edited_at` is the unified last-updated time (a\nscript's created_at, a flow/app/agent's edit time).\n",
  })
  .annotate({ identifier: 'RunnableItem' })

export type RunnableItem = Schema.Schema.Type<typeof RunnableItemSchema>

export const ListableScriptSchema = Schema.Struct({
  hash: Schema.String,
  path: Schema.String,
  summary: Schema.String,
  description: Schema.optionalKey(Schema.String),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  archived: Schema.Boolean,
  extra_perms: Schema.Record(Schema.String, Schema.Boolean),
  language: ScriptLangSchema,
  kind: Schema.Literals(['script', 'failure', 'trigger', 'approval', 'preprocessor']),
  starred: Schema.Boolean,
  tag: Schema.NullOr(Schema.String),
  draft_only: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True on rows built from a draft that was never deployed. Omitted\non deployed rows.\n',
    }),
  ),
  has_deploy_errors: Schema.Boolean,
  ws_error_handler_muted: Schema.NullOr(Schema.Boolean),
  auto_kind: Schema.optionalKey(Schema.String),
  use_codebase: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Omitted when false.' })),
  deployment_msg: Schema.optionalKey(
    Schema.String.annotate({ description: 'Only returned with `with_deployment_msg=true`.' }),
  ),
  labels: Schema.optionalKey(Schema.Array(Schema.String)),
  inherited_labels: Schema.optionalKey(Schema.Array(Schema.String)),
  is_draft: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True when the authed user has a draft for this\nscript — either no deployed row exists at this\npath (draft-only) or the user saved a per-user\ndraft on top of the deployed row. Omitted when false.\n',
    }),
  ),
  draft_path: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'User-typed path the editor has staged but not\nyet deployed. Surfaced for draft-only rows so\nthe home list can render the meaningful name\ninstead of the autogenerated\n`u/{user}/draft_{uuid}` URL path. Omitted\nwhen unchanged.\n',
    }),
  ),
  draft_users: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({ username: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
    ).annotate({
      description:
        "Workspace users (including the authed user, and\nthe legacy NULL-email row if any) who have a\nper-user draft at this path. Drives the home\npage's user-avatar circles inside the Draft\nbadge. Omitted when no drafts exist.\n",
    }),
  ),
})
  .annotate({
    description:
      "A script as returned by the list endpoint: the deployed row's summary\nfields, without its content, lock or schema.\n",
  })
  .annotate({ identifier: 'ListableScript' })

export type ListableScript = Schema.Schema.Type<typeof ListableScriptSchema>

export const ScriptModuleSchema = Schema.Struct({
  content: Schema.String.annotate({ description: 'The source code content of this module' }),
  language: ScriptLangSchema,
  lock: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: "Lock file content for this module's dependencies",
    }),
  ),
})
  .annotate({ description: 'An additional module file associated with a script' })
  .annotate({ identifier: 'ScriptModule' })

export type ScriptModule = Schema.Schema.Type<typeof ScriptModuleSchema>

export const ScriptSchema = Schema.Struct({
  workspace_id: Schema.optionalKey(Schema.String),
  hash: Schema.String,
  path: Schema.String,
  parent_hashes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The first element is the direct parent of the script, the second is the parent of the first, etc\n',
    }),
  ),
  summary: Schema.String,
  description: Schema.String,
  content: Schema.String,
  created_by: Schema.String,
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  archived: Schema.Boolean,
  schema: Schema.optionalKey(Schema.Struct({})),
  deleted: Schema.Boolean,
  is_template: Schema.Boolean,
  extra_perms: Schema.Record(Schema.String, Schema.Boolean),
  lock: Schema.optionalKey(Schema.String),
  lock_error_logs: Schema.optionalKey(Schema.String),
  language: ScriptLangSchema,
  kind: Schema.Literals(['script', 'failure', 'trigger', 'command', 'approval', 'preprocessor']),
  starred: Schema.Boolean,
  tag: Schema.optionalKey(Schema.String),
  draft_only: Schema.optionalKey(Schema.Boolean),
  envs: Schema.optionalKey(Schema.Array(Schema.String)),
  concurrent_limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  concurrency_time_window_s: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  on_concurrency_limit: Schema.optionalKey(
    Schema.Literals(['queue', 'fail']).annotate({
      description:
        'What a run does when its concurrency limit is reached when a worker picks it up. `queue` (default) re-queues it to a later slot, `fail` ends it immediately as failed.',
    }),
  ),
  concurrency_key: Schema.optionalKey(Schema.String),
  debounce_key: Schema.optionalKey(Schema.String),
  debounce_delay_s: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  debounce_args_to_accumulate: Schema.optionalKey(Schema.Array(Schema.String)),
  max_total_debouncing_time: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  max_total_debounces_amount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  cache_ttl: Schema.optionalKey(Schema.Number),
  cache_ignore_s3_path: Schema.optionalKey(Schema.Boolean),
  dedicated_worker: Schema.optionalKey(Schema.Boolean),
  ws_error_handler_muted: Schema.optionalKey(Schema.Boolean),
  priority: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  restart_unless_cancelled: Schema.optionalKey(Schema.Boolean),
  timeout: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  delete_after_secs: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "If set, delete the job's args, result and logs after this many seconds following job completion",
    }),
  ),
  visible_to_runner_only: Schema.optionalKey(Schema.Boolean),
  auto_kind: Schema.optionalKey(Schema.String),
  codebase: Schema.optionalKey(Schema.String),
  has_preprocessor: Schema.Boolean,
  on_behalf_of_email: Schema.optionalKey(Schema.String),
  on_behalf_of: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Authorization identity the runnable runs as: u/{username}, g/{group}, or a bare email when the username is itself email-shaped. The only stored half of the identity; on_behalf_of_email is derived from it.',
    }),
  ),
  modules: Schema.optionalKey(
    Schema.NullOr(Schema.Record(Schema.String, ScriptModuleSchema)).annotate({
      description: 'Additional script modules keyed by relative file path',
    }),
  ),
  labels: Schema.Array(Schema.String).pipe(Schema.withDecodingDefault(Effect.succeed([]))),
  job_token_scopes: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description:
        'Scopes the token of every job of this runnable is restricted to (domain:action[:resource], e.g. oidc:write). Jobs it starts, flow steps and AI agent tools inherit the restriction. Unset, the job token carries the full permissions of the identity the job runs as; an empty list leaves it no API access beyond its own job.',
    }),
  ),
  inherited_labels: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Labels inherited from the parent folder, computed at read time. Read-only — edit them on the folder.\n',
    }),
  ),
}).annotate({ identifier: 'Script' })

export type Script = Schema.Schema.Type<typeof ScriptSchema>

export const NewScriptSchema = Schema.Struct({
  path: Schema.String,
  parent_hash: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The hash of the version this one supersedes: deploying with it archives that version and chains the new one onto its history, and a `path` differing from the superseded version's moves the script there.",
    }),
  ),
  auto_parent: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'When true, the backend resolves the parent to the current deployed head for this path within the transaction (ignoring parent_hash), instead of failing with a "lineage must be linear" error when the supplied parent_hash is stale.',
    }),
  ),
  summary: Schema.String,
  description: Schema.optionalKey(Schema.String),
  content: Schema.String,
  schema: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        "JSON Schema of the arguments of `main`, which is what a run form and an MCP tool offer. Omitted (or `{}`), it is inferred from `content` for TypeScript, Python, Go, Bash, PowerShell, SQL, GraphQL and Ansible scripts. For other languages, or code that does not parse, a new script gets none. A new version of an existing script also keeps what the previous version's schema says about each argument, or that whole schema when nothing can be inferred. A dbt script always takes its schema from its descriptor, whatever is sent.",
    }),
  ),
  is_template: Schema.optionalKey(Schema.Boolean),
  lock: Schema.optionalKey(Schema.String),
  language: ScriptLangSchema,
  kind: Schema.optionalKey(
    Schema.Literals(['script', 'failure', 'trigger', 'command', 'approval', 'preprocessor']),
  ),
  tag: Schema.optionalKey(Schema.String),
  envs: Schema.optionalKey(Schema.Array(Schema.String)),
  concurrent_limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  concurrency_time_window_s: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  on_concurrency_limit: Schema.optionalKey(
    Schema.Literals(['queue', 'fail']).annotate({
      description:
        'What a run does when its concurrency limit is reached when a worker picks it up. `queue` (default) re-queues it to a later slot, `fail` ends it immediately as failed.',
    }),
  ),
  cache_ttl: Schema.optionalKey(Schema.Number),
  cache_ignore_s3_path: Schema.optionalKey(Schema.Boolean),
  dedicated_worker: Schema.optionalKey(Schema.Boolean),
  ws_error_handler_muted: Schema.optionalKey(Schema.Boolean),
  priority: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  restart_unless_cancelled: Schema.optionalKey(Schema.Boolean),
  timeout: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  delete_after_secs: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "If set, delete the job's args, result and logs after this many seconds following job completion",
    }),
  ),
  deployment_message: Schema.optionalKey(Schema.String),
  concurrency_key: Schema.optionalKey(Schema.String),
  debounce_key: Schema.optionalKey(Schema.String),
  debounce_delay_s: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  debounce_args_to_accumulate: Schema.optionalKey(Schema.Array(Schema.String)),
  max_total_debouncing_time: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  max_total_debounces_amount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  visible_to_runner_only: Schema.optionalKey(Schema.Boolean),
  auto_kind: Schema.optionalKey(Schema.String),
  codebase: Schema.optionalKey(Schema.String),
  has_preprocessor: Schema.optionalKey(Schema.Boolean),
  on_behalf_of_email: Schema.optionalKey(Schema.String),
  on_behalf_of: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Authorization identity to run as: u/{username}, g/{group}, or a bare email when the username is itself email-shaped. Supply this or on_behalf_of_email; when only the address is given it is resolved to the account it names, and an address naming nobody is rejected. A pair that disagrees is rejected.',
    }),
  ),
  preserve_on_behalf_of: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "When true and the caller is a member of the 'wm_deployers' group, preserves the original on_behalf_of_email / on_behalf_of pair instead of overwriting it with the caller's own identity.",
    }),
  ),
  assets: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        path: Schema.String,
        kind: AssetKindSchema,
        access_type: Schema.optionalKey(Schema.Literals(['r', 'w', 'rw'])),
        alt_access_type: Schema.optionalKey(Schema.Literals(['r', 'w', 'rw'])),
      }),
    ),
  ),
  modules: Schema.optionalKey(
    Schema.NullOr(Schema.Record(Schema.String, ScriptModuleSchema)).annotate({
      description: 'Additional script modules keyed by relative file path',
    }),
  ),
  labels: Schema.optionalKey(Schema.Array(Schema.String)),
  job_token_scopes: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description:
        'Scopes the token of every job of this runnable is restricted to (domain:action[:resource], e.g. oidc:write). Jobs it starts, flow steps and AI agent tools inherit the restriction. Unset, the job token carries the full permissions of the identity the job runs as; an empty list leaves it no API access beyond its own job. Omitting the field keeps the deployed value; null clears it.',
    }),
  ),
  skip_draft_deletion: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'When true (set by the CLI / git sync), deploying this script does not delete an existing user draft at the same path.',
    }),
  ),
}).annotate({ identifier: 'NewScript' })

export type NewScript = Schema.Schema.Type<typeof NewScriptSchema>

export const ScriptHistorySchema = Schema.Struct({
  script_hash: Schema.String,
  deployment_msg: Schema.optionalKey(Schema.String),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  created_by: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'ScriptHistory' })

export type ScriptHistory = Schema.Schema.Type<typeof ScriptHistorySchema>

export const InputSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    name: Schema.String,
    created_by: Schema.String,
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    is_public: Schema.Boolean,
    success: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => ['args'].every((key) => key in input)))
  .annotate({ identifier: 'Input' })

export type Input = Schema.Schema.Type<typeof InputSchema>

export const CreateInputSchema = Schema.StructWithRest(
  Schema.Struct({ name: Schema.String, args: Schema.Struct({}) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => ['created_by'].every((key) => key in input)))
  .annotate({ identifier: 'CreateInput' })

export type CreateInput = Schema.Schema.Type<typeof CreateInputSchema>

export const UpdateInputSchema = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
  is_public: Schema.Boolean,
}).annotate({ identifier: 'UpdateInput' })

export type UpdateInput = Schema.Schema.Type<typeof UpdateInputSchema>

export const RunnableTypeSchema = Schema.Literals([
  'ScriptHash',
  'ScriptPath',
  'FlowPath',
]).annotate({ identifier: 'RunnableType' })

export type RunnableType = Schema.Schema.Type<typeof RunnableTypeSchema>

export const WorkflowStatusSchema = Schema.Struct({
  scheduled_for: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  started_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  duration_ms: Schema.optionalKey(Schema.Number),
  name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'WorkflowStatus' })

export type WorkflowStatus = Schema.Schema.Type<typeof WorkflowStatusSchema>

export const JobTriggerKindSchema = Schema.Literals([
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
  .annotate({ description: 'job trigger kind (schedule, http, websocket...)' })
  .annotate({ identifier: 'JobTriggerKind' })

export type JobTriggerKind = Schema.Schema.Type<typeof JobTriggerKindSchema>

export const QueuedJobSchema = Schema.Struct({
  workspace_id: Schema.optionalKey(Schema.String),
  id: Schema.String.check(Schema.isUUID()),
  parent_job: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  created_by: Schema.optionalKey(Schema.String),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  started_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  scheduled_for: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  running: Schema.Boolean,
  script_path: Schema.optionalKey(Schema.String),
  script_hash: Schema.optionalKey(Schema.String),
  args: Schema.optionalKey(ScriptArgsSchema),
  logs: Schema.optionalKey(Schema.String),
  raw_code: Schema.optionalKey(Schema.String),
  canceled: Schema.Boolean,
  canceled_by: Schema.optionalKey(Schema.String),
  canceled_reason: Schema.optionalKey(Schema.String),
  last_ping: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  job_kind: Schema.Literals([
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
  schedule_path: Schema.optionalKey(Schema.String),
  permissioned_as: Schema.String.annotate({
    description:
      'The user (u/userfoo) or group (g/groupfoo) whom\nthe execution of this script will be permissioned_as and by extension its DT_TOKEN.\n',
  }),
  flow_status: Schema.optionalKey(FlowStatusSchema),
  workflow_as_code_status: Schema.optionalKey(WorkflowStatusSchema),
  raw_flow: Schema.optionalKey(FlowValueSchema),
  is_flow_step: Schema.Boolean,
  language: Schema.optionalKey(ScriptLangSchema),
  email: Schema.String,
  visible_to_owner: Schema.Boolean,
  mem_peak: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  tag: Schema.String,
  priority: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  self_wait_time_ms: Schema.optionalKey(Schema.Number),
  aggregate_wait_time_ms: Schema.optionalKey(Schema.Number),
  suspend: Schema.optionalKey(Schema.Number),
  preprocessed: Schema.optionalKey(Schema.Boolean),
  is_retry: Schema.optionalKey(Schema.Boolean),
  trigger_kind: Schema.optionalKey(JobTriggerKindSchema),
  trigger_path: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Path of the trigger, schedule or app that started the job, if any',
    }),
  ),
  worker: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'QueuedJob' })

export type QueuedJob = Schema.Schema.Type<typeof QueuedJobSchema>

export const CompletedJobSchema = Schema.Struct({
  workspace_id: Schema.optionalKey(Schema.String),
  id: Schema.String.check(Schema.isUUID()),
  parent_job: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  created_by: Schema.String,
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  started_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  completed_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  duration_ms: Schema.Number.check(Schema.isInt()),
  success: Schema.Boolean,
  script_path: Schema.optionalKey(Schema.String),
  script_hash: Schema.optionalKey(Schema.String),
  args: Schema.optionalKey(ScriptArgsSchema),
  result: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        "For large results, this may be the placeholder string 'WINDMILL_TOO_BIG'.\nUse the completed job result endpoint to retrieve the full result.\n",
    }),
  ),
  logs: Schema.optionalKey(Schema.String),
  deleted: Schema.optionalKey(Schema.Boolean),
  raw_code: Schema.optionalKey(Schema.String),
  canceled: Schema.Boolean,
  canceled_by: Schema.optionalKey(Schema.String),
  canceled_reason: Schema.optionalKey(Schema.String),
  job_kind: Schema.Literals([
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
  schedule_path: Schema.optionalKey(Schema.String),
  permissioned_as: Schema.String.annotate({
    description:
      'The user (u/userfoo) or group (g/groupfoo) whom\nthe execution of this script will be permissioned_as and by extension its DT_TOKEN.\n',
  }),
  flow_status: Schema.optionalKey(FlowStatusSchema),
  workflow_as_code_status: Schema.optionalKey(WorkflowStatusSchema),
  raw_flow: Schema.optionalKey(FlowValueSchema),
  is_flow_step: Schema.Boolean,
  language: Schema.optionalKey(ScriptLangSchema),
  is_skipped: Schema.Boolean,
  email: Schema.String,
  visible_to_owner: Schema.Boolean,
  mem_peak: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  tag: Schema.String,
  priority: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  labels: Schema.optionalKey(Schema.Array(Schema.String)),
  self_wait_time_ms: Schema.optionalKey(Schema.Number),
  aggregate_wait_time_ms: Schema.optionalKey(Schema.Number),
  preprocessed: Schema.optionalKey(Schema.Boolean),
  is_retry: Schema.optionalKey(Schema.Boolean),
  resolved: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'whether this failed or canceled run has been marked as handled',
    }),
  ),
  resolved_by: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'who resolved the failure. Enterprise-only, so also absent for a manual resolution outside enterprise; use resolved_automatically to tell the two apart',
    }),
  ),
  resolved_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  resolution_note: Schema.optionalKey(Schema.String),
  resolved_automatically: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'true when a succeeding retry resolved this rather than a person. Explicit rather than inferred from an absent resolved_by, which is also absent for a manual resolution outside enterprise',
    }),
  ),
  trigger_kind: Schema.optionalKey(JobTriggerKindSchema),
  trigger_path: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Path of the trigger, schedule or app that started the job, if any',
    }),
  ),
  worker: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'CompletedJob' })

export type CompletedJob = Schema.Schema.Type<typeof CompletedJobSchema>

export const ExportableCompletedJobSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()),
  parent_job: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  created_by: Schema.String,
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  started_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  completed_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  duration_ms: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  script_path: Schema.optionalKey(Schema.String),
  script_hash: Schema.optionalKey(Schema.String),
  args: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Full job arguments without size restrictions' }),
  ),
  result: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Full job result without size restrictions' }),
  ),
  logs: Schema.optionalKey(
    Schema.String.annotate({ description: 'Complete job logs from v2_job table' }),
  ),
  raw_code: Schema.optionalKey(Schema.String),
  raw_lock: Schema.optionalKey(Schema.String),
  canceled_by: Schema.optionalKey(Schema.String),
  canceled_reason: Schema.optionalKey(Schema.String),
  job_kind: Schema.Literals([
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
  trigger: Schema.optionalKey(
    Schema.String.annotate({ description: 'Trigger path for the job (replaces schedule_path)' }),
  ),
  trigger_kind: Schema.optionalKey(
    Schema.Literals([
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
  permissioned_as: Schema.String,
  permissioned_as_email: Schema.optionalKey(Schema.String),
  flow_status: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Flow status from v2_job_status table' }),
  ),
  workflow_as_code_status: Schema.optionalKey(Schema.Struct({})),
  raw_flow: Schema.optionalKey(Schema.Struct({})),
  is_flow_step: Schema.optionalKey(Schema.Boolean),
  language: Schema.optionalKey(ScriptLangSchema),
  is_skipped: Schema.optionalKey(Schema.Boolean),
  email: Schema.String,
  visible_to_owner: Schema.Boolean,
  mem_peak: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  tag: Schema.optionalKey(Schema.String),
  priority: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  labels: Schema.optionalKey(Schema.Array(Schema.String)),
  same_worker: Schema.optionalKey(Schema.Boolean),
  flow_step_id: Schema.optionalKey(Schema.String),
  flow_innermost_root_job: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  concurrent_limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  concurrency_time_window_s: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  timeout: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  cache_ttl: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  self_wait_time_ms: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  aggregate_wait_time_ms: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  preprocessed: Schema.optionalKey(Schema.Boolean),
  worker: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(
    Schema.String.annotate({ description: 'Actual job status from database' }),
  ),
})
  .annotate({ description: 'Completed job with full data for export/import operations' })
  .annotate({ identifier: 'ExportableCompletedJob' })

export type ExportableCompletedJob = Schema.Schema.Type<typeof ExportableCompletedJobSchema>

export const ExportableQueuedJobSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()),
  parent_job: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  created_by: Schema.String,
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  started_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  scheduled_for: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  script_path: Schema.optionalKey(Schema.String),
  script_hash: Schema.optionalKey(Schema.String),
  args: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Full job arguments without size restrictions' }),
  ),
  logs: Schema.optionalKey(
    Schema.String.annotate({ description: 'Complete job logs from v2_job table' }),
  ),
  raw_code: Schema.optionalKey(Schema.String),
  raw_lock: Schema.optionalKey(Schema.String),
  canceled_by: Schema.optionalKey(Schema.String),
  canceled_reason: Schema.optionalKey(Schema.String),
  job_kind: Schema.Literals([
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
  trigger: Schema.optionalKey(
    Schema.String.annotate({ description: 'Trigger path for the job (replaces schedule_path)' }),
  ),
  trigger_kind: Schema.optionalKey(
    Schema.Literals([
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
  permissioned_as: Schema.String,
  permissioned_as_email: Schema.optionalKey(Schema.String),
  flow_status: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Flow status from v2_job_status table' }),
  ),
  workflow_as_code_status: Schema.optionalKey(Schema.Struct({})),
  raw_flow: Schema.optionalKey(Schema.Struct({})),
  is_flow_step: Schema.optionalKey(Schema.Boolean),
  language: Schema.optionalKey(ScriptLangSchema),
  email: Schema.String,
  visible_to_owner: Schema.Boolean,
  mem_peak: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  tag: Schema.optionalKey(Schema.String),
  priority: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  labels: Schema.optionalKey(Schema.Array(Schema.String)),
  same_worker: Schema.optionalKey(Schema.Boolean),
  flow_step_id: Schema.optionalKey(Schema.String),
  flow_innermost_root_job: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  concurrent_limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  concurrency_time_window_s: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  timeout: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  cache_ttl: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  self_wait_time_ms: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  aggregate_wait_time_ms: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  preprocessed: Schema.optionalKey(Schema.Boolean),
  suspend: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  suspend_until: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})
  .annotate({ description: 'Queued job with full data for export/import operations' })
  .annotate({ identifier: 'ExportableQueuedJob' })

export type ExportableQueuedJob = Schema.Schema.Type<typeof ExportableQueuedJobSchema>

export const ObscuredJobSchema = Schema.Struct({
  typ: Schema.optionalKey(Schema.String),
  started_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  duration_ms: Schema.optionalKey(Schema.Number),
}).annotate({ identifier: 'ObscuredJob' })

export type ObscuredJob = Schema.Schema.Type<typeof ObscuredJobSchema>

export const JobSchema = Schema.Union([
  (() => {
    const M0 = CompletedJobSchema
    const M1 = Schema.Struct({ type: Schema.optionalKey(Schema.Literal('CompletedJob')) })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = QueuedJobSchema
    const M1 = Schema.Struct({ type: Schema.optionalKey(Schema.Literal('QueuedJob')) })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
]).annotate({ identifier: 'Job' })

export type Job = Schema.Schema.Type<typeof JobSchema>

export const UserSourceSchema = Schema.Struct({
  source: Schema.Literals(['domain', 'instance_group', 'manual']).annotate({
    description: 'How the user was added to the workspace',
  }),
  domain: Schema.optionalKey(
    Schema.String.annotate({
      description: "The domain used for auto-invite (when source is 'domain')",
    }),
  ),
  group: Schema.optionalKey(
    Schema.String.annotate({
      description: "The instance group name (when source is 'instance_group')",
    }),
  ),
}).annotate({ identifier: 'UserSource' })

export type UserSource = Schema.Schema.Type<typeof UserSourceSchema>

export const UserSchema = Schema.Struct({
  email: Schema.String,
  username: Schema.String,
  is_admin: Schema.Boolean,
  name: Schema.optionalKey(Schema.String),
  is_super_admin: Schema.Boolean,
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  operator: Schema.Boolean,
  role: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The member's workspace role by name (`developer`, `operator` or a custom role). Admin is the separate `is_admin` flag.",
    }),
  ),
  disabled: Schema.Boolean,
  groups: Schema.optionalKey(Schema.Array(Schema.String)),
  folders: Schema.Array(Schema.String),
  folders_read: Schema.Array(Schema.String),
  folders_owners: Schema.Array(Schema.String),
  added_via: Schema.optionalKey(Schema.NullOr(UserSourceSchema)),
  is_service_account: Schema.optionalKey(Schema.Boolean),
  non_member: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True when this is a superadmin viewing a workspace they are not a member of (is_admin/role reflect the superadmin fallback, not an actual membership).',
    }),
  ),
}).annotate({ identifier: 'User' })

export type User = Schema.Schema.Type<typeof UserSchema>

export const UserUsageSchema = Schema.Struct({
  email: Schema.optionalKey(Schema.String),
  executions: Schema.optionalKey(Schema.Number),
}).annotate({ identifier: 'UserUsage' })

export type UserUsage = Schema.Schema.Type<typeof UserUsageSchema>

export const LoginSchema = Schema.Struct({
  email: Schema.String,
  password: Schema.String,
  totp_code: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Current code of the account\'s authenticator app, or one of its recovery codes. Required once the account has two-factor authentication enabled; the login answers "Two-factor code required" when it is missing and the password is correct.\n',
    }),
  ),
}).annotate({ identifier: 'Login' })

export type Login = Schema.Schema.Type<typeof LoginSchema>

export const PasswordResetResponseSchema = Schema.Struct({ message: Schema.String }).annotate({
  identifier: 'PasswordResetResponse',
})

export type PasswordResetResponse = Schema.Schema.Type<typeof PasswordResetResponseSchema>

export const EditWorkspaceUserSchema = Schema.Struct({
  is_admin: Schema.optionalKey(Schema.Boolean),
  operator: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Legacy role selector, true for the `operator` role and false for `developer`.',
    }),
  ),
  role: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The member's workspace role, one of the workspace's roles. Wins over `operator`.",
    }),
  ),
  disabled: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'EditWorkspaceUser' })

export type EditWorkspaceUser = Schema.Schema.Type<typeof EditWorkspaceUserSchema>

export const OffboardAffectedPathsSchema = Schema.Struct({
  scripts: Schema.optionalKey(Schema.Array(Schema.String)),
  flows: Schema.optionalKey(Schema.Array(Schema.String)),
  apps: Schema.optionalKey(Schema.Array(Schema.String)),
  resources: Schema.optionalKey(Schema.Array(Schema.String)),
  variables: Schema.optionalKey(Schema.Array(Schema.String)),
  schedules: Schema.optionalKey(Schema.Array(Schema.String)),
  triggers: Schema.optionalKey(Schema.Record(Schema.String, Schema.Array(Schema.String))),
}).annotate({ identifier: 'OffboardAffectedPaths' })

export type OffboardAffectedPaths = Schema.Schema.Type<typeof OffboardAffectedPathsSchema>

export const OffboardTokenInfoSchema = Schema.Struct({
  label: Schema.String,
  scopes: Schema.Array(Schema.String),
  expiration: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'OffboardTokenInfo' })

export type OffboardTokenInfo = Schema.Schema.Type<typeof OffboardTokenInfoSchema>

export const OffboardPreviewSchema = Schema.Struct({
  owned: OffboardAffectedPathsSchema.annotate({
    description: 'Objects under u/{username}/ that will be reassigned',
  }),
  executing_on_behalf: OffboardAffectedPathsSchema.annotate({
    description:
      "Objects not under the user's path but that execute on behalf of this user (permissioned_as/on_behalf_of will be updated)",
  }),
  referencing: OffboardAffectedPathsSchema.annotate({
    description:
      "Scripts/flows/apps/resources whose content or value references this user's paths (may break after reassignment)",
  }),
  tokens: Schema.Array(OffboardTokenInfoSchema).annotate({
    description: 'Tokens owned by this user (will be deleted)',
  }),
  http_triggers: Schema.Number.check(Schema.isInt()).annotate({
    description: "HTTP triggers under the user's path (webhook URLs will change)",
  }),
  email_triggers: Schema.Number.check(Schema.isInt()).annotate({
    description: "Email triggers under the user's path (email addresses will change)",
  }),
}).annotate({ identifier: 'OffboardPreview' })

export type OffboardPreview = Schema.Schema.Type<typeof OffboardPreviewSchema>

export const OffboardRequestSchema = Schema.Struct({
  reassign_to: Schema.String.annotate({
    description: "Target for reassignment: 'u/{username}' or 'f/{folder}'",
  }),
  new_on_behalf_of_user: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required when reassign_to is a folder. The username whose identity will be used as permissioned_as for schedules and triggers.',
    }),
  ),
  delete_user: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'Whether to also remove the user from the workspace',
  }),
}).annotate({ identifier: 'OffboardRequest' })

export type OffboardRequest = Schema.Schema.Type<typeof OffboardRequestSchema>

export const OffboardPathConflictSchema = Schema.Struct({
  workspace_id: Schema.String,
  kind: Schema.String.annotate({
    description:
      'Item kind, as its table name (script, flow, app, resource, variable, schedule, eval_dataset, http_trigger, ...)',
  }),
  source_path: Schema.String.annotate({
    description: "The offboarded user's item, under u/{username}/",
  }),
  target_path: Schema.String.annotate({
    description: 'The existing item at the reassignment target',
  }),
}).annotate({ identifier: 'OffboardPathConflict' })

export type OffboardPathConflict = Schema.Schema.Type<typeof OffboardPathConflictSchema>

export const OffboardSummarySchema = Schema.Struct({
  scripts_reassigned: Schema.Number.check(Schema.isInt()),
  flows_reassigned: Schema.Number.check(Schema.isInt()),
  apps_reassigned: Schema.Number.check(Schema.isInt()),
  resources_reassigned: Schema.Number.check(Schema.isInt()),
  variables_reassigned: Schema.Number.check(Schema.isInt()),
  schedules_reassigned: Schema.Number.check(Schema.isInt()),
  triggers_reassigned: Schema.Number.check(Schema.isInt()),
  drafts_deleted: Schema.Number.check(Schema.isInt()),
}).annotate({ identifier: 'OffboardSummary' })

export type OffboardSummary = Schema.Schema.Type<typeof OffboardSummarySchema>

export const OffboardResponseSchema = Schema.Struct({
  conflicts: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of path conflicts that block the offboarding. Empty on success.',
    }),
  ),
  conflict_items: Schema.optionalKey(
    Schema.Array(OffboardPathConflictSchema).annotate({
      description: 'The same conflicts as `conflicts`, structured. Empty on success.',
    }),
  ),
  summary: Schema.optionalKey(OffboardSummarySchema),
}).annotate({ identifier: 'OffboardResponse' })

export type OffboardResponse = Schema.Schema.Type<typeof OffboardResponseSchema>

export const WorkspaceOffboardPreviewSchema = Schema.Struct({
  workspace_id: Schema.String,
  username: Schema.String,
  preview: OffboardPreviewSchema,
}).annotate({ identifier: 'WorkspaceOffboardPreview' })

export type WorkspaceOffboardPreview = Schema.Schema.Type<typeof WorkspaceOffboardPreviewSchema>

export const GlobalOffboardPreviewSchema = Schema.Struct({
  workspaces: Schema.Array(WorkspaceOffboardPreviewSchema),
}).annotate({ identifier: 'GlobalOffboardPreview' })

export type GlobalOffboardPreview = Schema.Schema.Type<typeof GlobalOffboardPreviewSchema>

export const WorkspaceReassignmentSchema = Schema.Struct({
  reassign_to: Schema.String.annotate({ description: "Target: 'u/{username}' or 'f/{folder}'" }),
  new_on_behalf_of_user: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required when reassign_to is a folder. Username to use as permissioned_as.',
    }),
  ),
}).annotate({ identifier: 'WorkspaceReassignment' })

export type WorkspaceReassignment = Schema.Schema.Type<typeof WorkspaceReassignmentSchema>

export const GlobalOffboardRequestSchema = Schema.Struct({
  reassignments: Schema.optionalKey(
    Schema.Record(Schema.String, WorkspaceReassignmentSchema).annotate({
      description: 'Map of workspace_id to reassignment config',
    }),
  ),
  delete_user: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'Whether to also remove the user from the instance',
  }),
}).annotate({ identifier: 'GlobalOffboardRequest' })

export type GlobalOffboardRequest = Schema.Schema.Type<typeof GlobalOffboardRequestSchema>

export const TokenRiskSchema = Schema.Literals([
  'superadmin',
  'admin',
  'all_workspaces',
  'never_expires',
  'unused',
])
  .annotate({
    description:
      'superadmin / admin: minted with those rights (and the owner still an admin where the token reaches), not narrowed by scopes or read-only mode. all_workspaces: not bound to a workspace. never_expires: no expiration. unused: not used in over 90 days.\n',
  })
  .annotate({ identifier: 'TokenRisk' })

export type TokenRisk = Schema.Schema.Type<typeof TokenRiskSchema>

export const TruncatedTokenSchema = Schema.Struct({
  label: Schema.optionalKey(Schema.String),
  expiration: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  token_prefix: Schema.String,
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  last_used_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  scopes: Schema.optionalKey(Schema.Array(Schema.String)),
  email: Schema.optionalKey(Schema.String),
  workspace_id: Schema.optionalKey(Schema.String),
  read_only: Schema.Boolean,
  allowed_ips: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'IPs or CIDRs the token may be used from; absent when it may be used from anywhere.',
    }),
  ),
  admin: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The token carries workspace admin rights: it was minted with them and its owner is an\nadmin of the workspace it is bound to (any workspace when unbound). Set by /users/tokens/list.\n',
    }),
  ),
  super_admin: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The token carries superadmin rights: it was minted with them (a session always is) and\nits owner is a superadmin. Set by /users/tokens/list.\n',
    }),
  ),
  risks: Schema.Array(TokenRiskSchema).annotate({
    description:
      'what a token review flags on this token; empty for a token the server manages on its own',
  }),
}).annotate({ identifier: 'TruncatedToken' })

export type TruncatedToken = Schema.Schema.Type<typeof TruncatedTokenSchema>

export const TokenRiskCountsSchema = Schema.Struct({
  superadmin: Schema.Number.check(Schema.isInt()),
  admin: Schema.Number.check(Schema.isInt()),
  all_workspaces: Schema.Number.check(Schema.isInt()),
  never_expires: Schema.Number.check(Schema.isInt()),
  unused: Schema.Number.check(Schema.isInt()),
}).annotate({ identifier: 'TokenRiskCounts' })

export type TokenRiskCounts = Schema.Schema.Type<typeof TokenRiskCountsSchema>

export const TokenForReviewSchema = Schema.Struct({
  email: Schema.optionalKey(Schema.String),
  label: Schema.optionalKey(Schema.String),
  expiration: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  token_prefix: Schema.String,
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  last_used_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  scopes: Schema.optionalKey(Schema.Array(Schema.String)),
  workspace_id: Schema.optionalKey(Schema.String),
  read_only: Schema.Boolean,
  risks: Schema.Array(TokenRiskSchema),
}).annotate({ identifier: 'TokenForReview' })

export type TokenForReview = Schema.Schema.Type<typeof TokenForReviewSchema>

export const ExternalJwtTokenSchema = Schema.Struct({
  jwt_hash: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  email: Schema.String,
  username: Schema.String,
  is_admin: Schema.Boolean,
  is_operator: Schema.Boolean,
  workspace_id: Schema.optionalKey(Schema.String),
  label: Schema.optionalKey(Schema.String),
  scopes: Schema.optionalKey(Schema.Array(Schema.String)),
  last_used_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
}).annotate({ identifier: 'ExternalJwtToken' })

export type ExternalJwtToken = Schema.Schema.Type<typeof ExternalJwtTokenSchema>

export const GuestUsageSchema = Schema.Struct({
  available: Schema.Boolean,
  guest_count: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  window_days: Schema.Number.check(Schema.isInt()),
  free_allowance: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  metered: Schema.Boolean,
  billable_guests: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  guest_seats: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
})
  .annotate({
    description:
      'Guests are free up to `free_allowance` distinct emails over the trailing `window_days`. Past that an Enterprise plan meters them (`metered`, four guests to one seat: `billable_guests`, `guest_seats`); every other plan and build admits no new email until the count drops. `available` is whether this deployment can have guests at all: false on the shared cloud, where guest access requires a self-hosted or dedicated deployment, and every other field is then moot.',
  })
  .annotate({ identifier: 'GuestUsage' })

export type GuestUsage = Schema.Schema.Type<typeof GuestUsageSchema>

export const GuestActivitySchema = Schema.Struct({
  email: Schema.String,
  workspaces: Schema.Array(Schema.String),
  first_seen: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  last_seen: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
}).annotate({ identifier: 'GuestActivity' })

export type GuestActivity = Schema.Schema.Type<typeof GuestActivitySchema>

export const GuestListSchema = Schema.Struct({
  usage: GuestUsageSchema,
  guests: Schema.Array(GuestActivitySchema),
}).annotate({ identifier: 'GuestList' })

export type GuestList = Schema.Schema.Type<typeof GuestListSchema>

export const NewTokenSchema = Schema.Struct({
  label: Schema.optionalKey(Schema.String),
  expiration: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  scopes: Schema.optionalKey(Schema.Array(Schema.String)),
  workspace_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Bind the token to this workspace: it is then refused on every other workspace and\non instance-level endpoints. Omit for a token that reaches every workspace.\n',
    }),
  ),
  read_only: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, the token is restricted to read-only HTTP methods\n(GET/HEAD/OPTIONS). Mutating endpoints and job-run actions are\nrejected with 403, regardless of the scopes attached.\n',
    }),
  ),
  super_admin: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Carry the owner's superadmin rights: admin in every workspace, including ones\nthey are not a member of, and the superadmin endpoints. Defaults to false, and\nis ignored when the owner or the calling token does not hold them.\n",
    }),
  ),
  admin: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Carry the owner's workspace admin rights in the workspaces the token reaches.\nDefaults to false: the token then acts as a regular member. Ignored when the\ncalling token does not hold them.\n",
    }),
  ),
  allowed_ips: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'IPs or CIDRs (IPv4 or IPv6) the token may be used from; omit to allow any.\nA request from elsewhere is refused as unauthenticated. A token that is itself\nrestricted can only create tokens within its own networks, and creates one\nrestricted to them when this is omitted.\n',
    }),
  ),
}).annotate({ identifier: 'NewToken' })

export type NewToken = Schema.Schema.Type<typeof NewTokenSchema>

export const NewTokenImpersonateSchema = Schema.Struct({
  label: Schema.optionalKey(Schema.String),
  expiration: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  impersonate_email: Schema.String,
  workspace_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Bind the token to this workspace; omit for a token that reaches every workspace.',
    }),
  ),
  super_admin: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Carry the impersonated account's superadmin rights. Defaults to false.",
    }),
  ),
  admin: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Carry the impersonated account's workspace admin rights. Defaults to false.",
    }),
  ),
  allowed_ips: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'IPs or CIDRs the token may be used from; omit to allow any.',
    }),
  ),
}).annotate({ identifier: 'NewTokenImpersonate' })

export type NewTokenImpersonate = Schema.Schema.Type<typeof NewTokenImpersonateSchema>

export const ListableVariableSchema = Schema.Struct({
  workspace_id: Schema.String,
  path: Schema.String,
  value: Schema.optionalKey(Schema.String),
  is_secret: Schema.Boolean,
  description: Schema.optionalKey(Schema.String),
  account: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  is_oauth: Schema.optionalKey(Schema.Boolean),
  extra_perms: Schema.Record(Schema.String, Schema.Boolean),
  is_expired: Schema.optionalKey(Schema.Boolean),
  refresh_error: Schema.optionalKey(Schema.String),
  is_linked: Schema.optionalKey(Schema.Boolean),
  is_refreshed: Schema.optionalKey(Schema.Boolean),
  expires_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  value_valid_until: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  labels: Schema.optionalKey(Schema.Array(Schema.String)),
  inherited_labels: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Labels inherited from the parent folder, computed at read time. Read-only — edit them on the folder.\n',
    }),
  ),
  ws_specific: Schema.optionalKey(Schema.Boolean),
  edited_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  edited_by: Schema.optionalKey(Schema.String),
  draft_only: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True when this row is a per-user draft with no deployed\nvariable at the same path. Frontend renders a "Draft" badge.\n',
    }),
  ),
  is_draft: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True when the authed user has a per-user draft at this path\n(over a deployed row or a synthesized draft-only row).\nFrontend appends a `*` to the displayed name.\n',
    }),
  ),
}).annotate({ identifier: 'ListableVariable' })

export type ListableVariable = Schema.Schema.Type<typeof ListableVariableSchema>

export const ContextualVariableSchema = Schema.Struct({
  name: Schema.String,
  value: Schema.String,
  description: Schema.String,
  is_custom: Schema.Boolean,
}).annotate({ identifier: 'ContextualVariable' })

export type ContextualVariable = Schema.Schema.Type<typeof ContextualVariableSchema>

export const CreateVariableSchema = Schema.Struct({
  path: Schema.String.annotate({ description: 'The path to the variable' }),
  value: Schema.String.annotate({
    description:
      "The value of the variable. For a secret, `$external:vault://<path>#<key>` stores a reference to an existing secret in the instance's external HashiCorp Vault (path as `vault kv get` takes it) instead of a value; without `#<key>` it reads the whole secret as a JSON object of its fields. It is resolved on each read, only under the path prefixes a superadmin allowed for the workspace, and is returned as-is when the secret is not decrypted.\n",
  }),
  is_secret: Schema.Boolean.annotate({ description: 'Whether the variable is a secret' }),
  description: Schema.String.annotate({ description: 'The description of the variable' }),
  account: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Ignored. A variable is linked to an OAuth account only when `createAccount` creates both.',
      jsonSchemaDeprecated: true,
    }),
  ),
  is_oauth: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the variable is an OAuth variable' }),
  ),
  expires_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        "When to garbage-collect the variable. Used for ephemeral secrets; the variable is deleted once this is reached. Not the value's expiry — see value_valid_until.\n",
    }),
  ),
  value_valid_until: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        "When the value stored in this variable stops working. Triggers the workspace's variable expiration handler ahead of it, by the handler's `notify_before_secs` (1 day by default); never causes the variable to be deleted.\n",
    }),
  ),
  labels: Schema.optionalKey(Schema.Array(Schema.String)),
  ws_specific: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'CreateVariable' })

export type CreateVariable = Schema.Schema.Type<typeof CreateVariableSchema>

export const EditVariableSchema = Schema.Struct({
  path: Schema.optionalKey(Schema.String.annotate({ description: 'The path to the variable' })),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The new value of the variable. Accepts an `$external:vault://<path>[#<key>]` reference for a secret, as in CreateVariable.',
    }),
  ),
  is_secret: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the variable is a secret' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The new description of the variable' }),
  ),
  value_valid_until: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        "When the value stored in this variable stops working. Omit to leave it unchanged; send null to clear it. Changing it re-arms the workspace's variable expiration handler.\n",
    }),
  ),
  unlink_account: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Detach the OAuth account the variable refreshes through, deleting it when no other variable uses it.',
    }),
  ),
  labels: Schema.optionalKey(Schema.Array(Schema.String)),
  ws_specific: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'EditVariable' })

export type EditVariable = Schema.Schema.Type<typeof EditVariableSchema>

export const ClientIpTrustViewSchema = Schema.Struct({
  networks: Schema.Array(Schema.String),
  hosts: Schema.Array(
    Schema.Struct({ name: Schema.String, addresses: Schema.Array(Schema.String) }),
  ),
  cloudflare: Schema.Boolean,
}).annotate({ identifier: 'ClientIpTrustView' })

export type ClientIpTrustView = Schema.Schema.Type<typeof ClientIpTrustViewSchema>

export const ClientIpDiagnosticsSchema = Schema.Struct({
  peer: Schema.optionalKey(Schema.NullOr(Schema.String)),
  forwarding_header: Schema.optionalKey(Schema.NullOr(Schema.String)),
  client_ip: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'as audit entries and the login rate limit record it',
    }),
  ),
  enforced_client_ip: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'as token IP allowlists see it' }),
  ),
  trusted_proxies_set: Schema.Boolean,
  private_ranges_trusted: Schema.Boolean.annotate({
    description:
      'a whole private range is trusted, so any host on the private network can name its own client address',
  }),
  client_ip_header: Schema.optionalKey(Schema.NullOr(Schema.String)),
  enforced: ClientIpTrustViewSchema,
  attributed: Schema.optionalKey(
    Schema.NullOr(ClientIpTrustViewSchema).annotate({
      description: 'absent when it is the enforced view, which it differs from only by Cloudflare',
    }),
  ),
  configuration: Schema.Struct({
    trusted_proxies: Schema.Struct({
      value: Schema.optionalKey(Schema.NullOr(Schema.String)),
      from_env: Schema.Boolean,
    }),
    trust_cloudflare: Schema.Struct({ value: Schema.Boolean, from_env: Schema.Boolean }),
    client_ip_header: Schema.Struct({
      value: Schema.optionalKey(Schema.NullOr(Schema.String)),
      from_env: Schema.Boolean,
    }),
  }).annotate({
    description:
      'what the trust is built from; a value whose environment variable is set cannot be changed from the settings',
  }),
  forwarders: Schema.Array(
    Schema.Struct({
      peer: Schema.String,
      attributed_only: Schema.Boolean.annotate({
        description:
          'a Cloudflare edge, believed by audit entries and the login rate limit, never by token IP allowlists',
      }),
      last_seen: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      requests: Schema.Number.check(Schema.isInt()),
    }),
  ),
}).annotate({ identifier: 'ClientIpDiagnostics' })

export type ClientIpDiagnostics = Schema.Schema.Type<typeof ClientIpDiagnosticsSchema>

export const AuditLogSchema = Schema.Struct({
  workspace_id: Schema.String,
  id: Schema.Number.check(Schema.isInt()),
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  username: Schema.String,
  operation: Schema.Literals([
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
  action_kind: Schema.Literals(['Created', 'Updated', 'Delete', 'Execute']),
  resource: Schema.optionalKey(Schema.String),
  parameters: Schema.optionalKey(Schema.Struct({})),
  span: Schema.optionalKey(Schema.String),
  client_ip: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Address of the client that made the request. Forwarding headers are believed only from the proxies listed in the TRUSTED_PROXIES environment variable, or, when it is unset, from loopback and the private ranges, where a reverse proxy usually sits. Any host that reaches the server directly from a private address can then name any address here; peer_ip and forwarded_for tell such an entry apart. Absent on entries no request stands behind.',
    }),
  ),
  user_agent: Schema.optionalKey(
    Schema.String.annotate({ description: 'User-Agent header of the request.' }),
  ),
  peer_ip: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Address the connection itself came from, when it is not client_ip (the proxy that forwarded the request).',
    }),
  ),
  forwarded_for: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The forwarding header as the request carried it (CLIENT_IP_HEADER when set, else X-Forwarded-For), whether or not its sender was trusted.',
    }),
  ),
}).annotate({ identifier: 'AuditLog' })

export type AuditLog = Schema.Schema.Type<typeof AuditLogSchema>

export const TrashItemSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  workspace_id: Schema.String,
  item_kind: Schema.String.annotate({
    description:
      'script, flow, app, schedule, variable, resource, or a trigger kind such as http_trigger',
  }),
  item_path: Schema.String,
  deleted_by: Schema.String,
  deleted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  expires_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'when the item is permanently deleted unless restored first' }),
}).annotate({ identifier: 'TrashItem' })

export type TrashItem = Schema.Schema.Type<typeof TrashItemSchema>

export const TrashItemWithDataSchema = (() => {
  const M0 = TrashItemSchema
  const M1 = Schema.Struct({
    item_data: Schema.Unknown.annotate({
      description:
        "the deleted rows as they were stored; the shape depends on the kind, and a secret variable's value stays encrypted\n",
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'TrashItemWithData' })

export type TrashItemWithData = Schema.Schema.Type<typeof TrashItemWithDataSchema>

export const MainArgSignatureSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literals(['Valid', 'Invalid']),
    error: Schema.String,
    star_args: Schema.Boolean,
    star_kwargs: Schema.optionalKey(Schema.Boolean),
    args: Schema.Array(
      Schema.Struct({
        name: Schema.String,
        typ: Schema.Union([
          Schema.Literals([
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
          Schema.Struct({ resource: Schema.NullOr(Schema.String) }),
          Schema.Struct({ str: Schema.NullOr(Schema.Array(Schema.String)) }),
          Schema.Struct({
            object: Schema.Struct({
              name: Schema.optionalKey(Schema.String),
              props: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    key: Schema.String,
                    typ: Schema.Union([
                      Schema.Literals([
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
                      Schema.Struct({ str: Schema.Unknown }),
                    ]),
                  }),
                ),
              ),
            }),
          }),
          Schema.Struct({
            list: Schema.NullOr(
              Schema.Union([
                Schema.Literals([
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
                Schema.Struct({ str: Schema.Unknown }),
              ]),
            ),
          }),
        ]),
        has_default: Schema.optionalKey(Schema.Boolean),
        default: Schema.optionalKey(Schema.Unknown),
      }),
    ),
    auto_kind: Schema.NullOr(Schema.String),
    has_preprocessor: Schema.NullOr(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => ['start_kwargs'].every((key) => key in input)))
  .annotate({ identifier: 'MainArgSignature' })

export type MainArgSignature = Schema.Schema.Type<typeof MainArgSignatureSchema>

export const RecentRunStatusSchema = Schema.Literals([
  'success',
  'failure',
  'resolved',
  'canceled',
  'running',
  'suspended',
])
  .annotate({
    description:
      'a failure someone or something marked as handled is `resolved`, not `failure`; a run waiting for an approval is `suspended`, not `running`\n',
  })
  .annotate({ identifier: 'RecentRunStatus' })

export type RecentRunStatus = Schema.Schema.Type<typeof RecentRunStatusSchema>

export const RecentRunHiddenItemSchema = Schema.Struct({
  kind: Schema.Literals(['script', 'flow', 'agent']),
  path: Schema.String,
  summary: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'RecentRunHiddenItem' })

export type RecentRunHiddenItem = Schema.Schema.Type<typeof RecentRunHiddenItemSchema>

export const RecentRunItemRefsSchema = Schema.Struct({
  items: Schema.Array(
    Schema.Struct({ kind: Schema.Literals(['script', 'flow', 'agent']), path: Schema.String }),
  ),
}).annotate({ identifier: 'RecentRunItemRefs' })

export type RecentRunItemRefs = Schema.Schema.Type<typeof RecentRunItemRefsSchema>

export const PreviewSchema = Schema.Struct({
  content: Schema.optionalKey(Schema.String.annotate({ description: 'The code to run' })),
  path: Schema.optionalKey(Schema.String.annotate({ description: 'The path to the script' })),
  script_hash: Schema.optionalKey(
    Schema.String.annotate({ description: 'The hash of the script' }),
  ),
  args: ScriptArgsSchema,
  language: Schema.optionalKey(ScriptLangSchema),
  tag: Schema.optionalKey(Schema.String),
  kind: Schema.optionalKey(Schema.Literals(['code', 'identity', 'http'])),
  dedicated_worker: Schema.optionalKey(Schema.Boolean),
  lock: Schema.optionalKey(Schema.String),
  flow_path: Schema.optionalKey(Schema.String),
  modules: Schema.optionalKey(
    Schema.NullOr(Schema.Record(Schema.String, ScriptModuleSchema)).annotate({
      description: 'Additional script modules keyed by relative file path',
    }),
  ),
  temp_script_refs: Schema.optionalKey(
    Schema.NullOr(Schema.Record(Schema.String, Schema.String)).annotate({
      description:
        'Map of relative-import script path -> temp storage hash so the preview job resolves those imports from not-yet-deployed local content instead of the deployed script',
    }),
  ),
  on_behalf_of: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Run the preview as this identity (an email, `u/<username>` or `g/<group>`) instead of the caller. Naming anyone other than yourself requires being an admin or a member of wm_deployers.',
    }),
  ),
  viewer_data_access: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        "Data table and object storage access as the caller rather than as the job's identity, as a full-code app's inline runnable flagged viewer_data_access does for its viewer.",
    }),
  ),
}).annotate({ identifier: 'Preview' })

export type Preview = Schema.Schema.Type<typeof PreviewSchema>

export const PreviewInlineSchema = Schema.Struct({
  content: Schema.String.annotate({ description: 'The code to run' }),
  args: ScriptArgsSchema,
  language: ScriptLangSchema,
}).annotate({ identifier: 'PreviewInline' })

export type PreviewInline = Schema.Schema.Type<typeof PreviewInlineSchema>

export const InlineScriptArgsSchema = Schema.Struct({
  args: Schema.optionalKey(ScriptArgsSchema),
}).annotate({ identifier: 'InlineScriptArgs' })

export type InlineScriptArgs = Schema.Schema.Type<typeof InlineScriptArgsSchema>

export const WorkflowTaskSchema = Schema.Struct({ args: ScriptArgsSchema }).annotate({
  identifier: 'WorkflowTask',
})

export type WorkflowTask = Schema.Schema.Type<typeof WorkflowTaskSchema>

export const WorkflowStatusRecordSchema = Schema.Record(
  Schema.String,
  WorkflowStatusSchema,
).annotate({ identifier: 'WorkflowStatusRecord' })

export type WorkflowStatusRecord = Schema.Schema.Type<typeof WorkflowStatusRecordSchema>

export const CreateResourceSchema = Schema.Struct({
  path: Schema.String.annotate({ description: 'The path to the resource' }),
  value: Schema.Unknown,
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The description of the resource' }),
  ),
  resource_type: Schema.String.annotate({
    description: 'The resource_type associated with the resource',
  }),
  labels: Schema.optionalKey(Schema.Array(Schema.String)),
  ws_specific: Schema.optionalKey(Schema.Boolean),
  preserve_on_behalf_of: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "ai_agent only. Keep the identity `value.on_behalf_of` names (`u/<username>`, `g/<group>`) rather than the caller's own. Honoured for admins and members of wm_deployers; otherwise every write of an agent sets it to the caller.",
    }),
  ),
}).annotate({ identifier: 'CreateResource' })

export type CreateResource = Schema.Schema.Type<typeof CreateResourceSchema>

export const EditResourceSchema = Schema.Struct({
  path: Schema.optionalKey(Schema.String.annotate({ description: 'The path to the resource' })),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The new description of the resource' }),
  ),
  value: Schema.optionalKey(Schema.Unknown),
  resource_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The new resource_type to be associated with the resource',
    }),
  ),
  labels: Schema.optionalKey(Schema.Array(Schema.String)),
  ws_specific: Schema.optionalKey(Schema.Boolean),
  preserve_on_behalf_of: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "ai_agent only. Keep the identity `value.on_behalf_of` names (`u/<username>`, `g/<group>`) rather than the caller's own. Honoured for admins and members of wm_deployers; otherwise every write of an agent sets it to the caller.",
    }),
  ),
}).annotate({ identifier: 'EditResource' })

export type EditResource = Schema.Schema.Type<typeof EditResourceSchema>

export const ResourceSchema = Schema.Struct({
  workspace_id: Schema.optionalKey(Schema.String),
  path: Schema.String,
  description: Schema.optionalKey(Schema.String),
  resource_type: Schema.String,
  value: Schema.optionalKey(Schema.Unknown),
  is_oauth: Schema.Boolean,
  extra_perms: Schema.optionalKey(Schema.Record(Schema.String, Schema.Boolean)),
  created_by: Schema.optionalKey(Schema.String),
  edited_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  labels: Schema.optionalKey(Schema.Array(Schema.String)),
  inherited_labels: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Labels inherited from the parent folder, computed at read time. Read-only — edit them on the folder.\n',
    }),
  ),
  ws_specific: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'Resource' })

export type Resource = Schema.Schema.Type<typeof ResourceSchema>

export const ResourceVersionSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'How this version is addressed. Unique across every resource, so it says nothing about how many times this one has been saved.',
    }),
  version: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'Which version of this resource it is, counted from its first. What a version is called.',
    }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  created_by: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'ResourceVersion' })

export type ResourceVersion = Schema.Schema.Type<typeof ResourceVersionSchema>

export const ListableResourceSchema = Schema.Struct({
  workspace_id: Schema.optionalKey(Schema.String),
  path: Schema.String,
  description: Schema.optionalKey(Schema.String),
  resource_type: Schema.String,
  value: Schema.optionalKey(Schema.Unknown),
  is_oauth: Schema.Boolean,
  extra_perms: Schema.optionalKey(Schema.Record(Schema.String, Schema.Boolean)),
  is_expired: Schema.optionalKey(Schema.Boolean),
  refresh_error: Schema.optionalKey(Schema.String),
  is_linked: Schema.Boolean,
  is_refreshed: Schema.Boolean,
  account: Schema.optionalKey(Schema.Number),
  scopes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'OAuth scopes the linked account was connected with',
    }),
  ),
  client: Schema.optionalKey(
    Schema.String.annotate({ description: 'OAuth client the linked account refreshes through' }),
  ),
  is_workspace_integration: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "The linked account was connected through the workspace's own OAuth app",
    }),
  ),
  created_by: Schema.optionalKey(Schema.String),
  edited_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  labels: Schema.optionalKey(Schema.Array(Schema.String)),
  inherited_labels: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Labels inherited from the parent folder, computed at read time. Read-only — edit them on the folder.\n',
    }),
  ),
  ws_specific: Schema.optionalKey(Schema.Boolean),
  draft_only: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True when this row is a per-user draft with no deployed\nresource at the same path. Frontend renders a "Draft" badge.\n',
    }),
  ),
  is_draft: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True when the authed user has a per-user draft at this path\n(over a deployed row or a synthesized draft-only row).\nFrontend appends a `*` to the displayed name.\n',
    }),
  ),
  agent_memory: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'For an `ai_agent` resource only, its `memory` setting: the one part\nof the value a listing returns, since it decides whether the agent\nkeeps a conversation.\n',
    }),
  ),
  draft_path: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'On a draft-only row, the path its editor has staged when it\ndiffers from the storage path (e.g. a never-deployed item parked at\n`u/{user}/draft_{uuid}`).\n',
    }),
  ),
  grant_type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The grant of the linked OAuth account: `client_credentials`\nconnects as the app, `authorization_code` as the user who\nconnected it.\n',
    }),
  ),
}).annotate({ identifier: 'ListableResource' })

export type ListableResource = Schema.Schema.Type<typeof ListableResourceSchema>

export const ResourceTypeSchema = Schema.Struct({
  workspace_id: Schema.optionalKey(Schema.String),
  name: Schema.String,
  schema: Schema.optionalKey(Schema.Unknown),
  description: Schema.optionalKey(Schema.String),
  created_by: Schema.optionalKey(Schema.String),
  edited_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  format_extension: Schema.optionalKey(Schema.String),
  is_fileset: Schema.optionalKey(Schema.Boolean),
  display_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name the product goes by, e.g. "Google Sheets" for gsheets. Absent where nobody named the type.',
    }),
  ),
}).annotate({ identifier: 'ResourceType' })

export type ResourceType = Schema.Schema.Type<typeof ResourceTypeSchema>

export const EditResourceTypeSchema = Schema.Struct({
  schema: Schema.optionalKey(Schema.Unknown),
  description: Schema.optionalKey(Schema.String),
  is_fileset: Schema.optionalKey(Schema.Boolean),
  format_extension: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'File extension for a type whose value is one file rather than a set of fields. Omit to leave it unchanged; send null to clear it.',
    }),
  ),
  display_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The name the product goes by. Omit to leave it unchanged; send null to clear it.',
    }),
  ),
}).annotate({ identifier: 'EditResourceType' })

export type EditResourceType = Schema.Schema.Type<typeof EditResourceTypeSchema>

export const TriggerHistoryEntrySchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  trigger_kind: Schema.String.annotate({
    description: "'schedule' or a trigger type (http, kafka, ...)",
  }),
  path: Schema.String,
  operation: Schema.Literals(['create', 'update', 'delete', 'enable', 'disable', 'suspend']),
  source: Schema.Literals(['ui', 'cli', 'api', 'worker']).annotate({
    description:
      'The kind of client the change came from. `worker` means the server disabled the trigger on its own after a failure.',
  }),
  username: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Unset when the server acted on its own.',
    }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  changes: Schema.optionalKey(
    Schema.NullOr(Schema.Unknown).annotate({
      description: '{field: {old, new}} for the fields that actually changed. Unset for a delete.',
    }),
  ),
}).annotate({ identifier: 'TriggerHistoryEntry' })

export type TriggerHistoryEntry = Schema.Schema.Type<typeof TriggerHistoryEntrySchema>

export const ScheduleSchema = Schema.Struct({
  path: Schema.String.annotate({
    description:
      'The unique Windmill path for this schedule. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`.',
  }),
  edited_by: Schema.String.annotate({
    description: 'Username of the last person who edited this schedule',
  }),
  edited_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Timestamp of the last edit' }),
  schedule: Schema.String.annotate({
    description:
      "Cron expression with 6 fields (seconds, minutes, hours, day of month, month, day of week). Example '0 0 12 * * *' for daily at noon",
  }),
  timezone: Schema.String.annotate({
    description: "IANA timezone for the schedule (e.g., 'UTC', 'Europe/Paris', 'America/New_York')",
  }),
  enabled: Schema.Boolean.annotate({
    description: 'Whether the schedule is currently active and will trigger jobs',
  }),
  script_path: Schema.String.annotate({
    description: 'Path to the script or flow to execute when triggered',
  }),
  is_flow: Schema.Boolean.annotate({
    description: 'True if script_path points to a flow, false if it points to a script',
  }),
  args: Schema.optionalKey(Schema.NullOr(ScriptArgsSchema)),
  extra_perms: Schema.Record(Schema.String, Schema.Boolean).annotate({
    description: 'Additional permissions for this schedule',
  }),
  email: Schema.String.annotate({
    description: 'Email of the user who owns this schedule, used for permissioned_as',
  }),
  permissioned_as: Schema.String.annotate({
    description: "The user or group this schedule runs as (e.g., 'u/admin' or 'g/mygroup')",
  }),
  error: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Last error message if the schedule failed to trigger',
    }),
  ),
  on_failure: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Path to a script or flow to run when the scheduled job fails',
    }),
  ),
  on_failure_times: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description:
        'Number of consecutive failures before the on_failure handler is triggered (default 1)',
    }),
  ),
  on_failure_exact: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'If true, trigger on_failure handler only on exactly N failures, not on every failure after N',
    }),
  ),
  on_failure_extra_args: Schema.optionalKey(Schema.NullOr(ScriptArgsSchema)),
  on_recovery: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Path to a script or flow to run when the schedule recovers after failures',
    }),
  ),
  on_recovery_times: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description:
        'Number of consecutive successes before the on_recovery handler is triggered (default 1)',
    }),
  ),
  on_recovery_extra_args: Schema.optionalKey(Schema.NullOr(ScriptArgsSchema)),
  on_success: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Path to a script or flow to run after each successful execution',
    }),
  ),
  on_success_extra_args: Schema.optionalKey(Schema.NullOr(ScriptArgsSchema)),
  ws_error_handler_muted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "If true, the workspace-level error handler will not be triggered for this schedule's failures",
    }),
  ),
  retry: Schema.optionalKey(Schema.NullOr(RetrySchema)),
  summary: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Short summary describing the purpose of this schedule',
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Detailed description of what this schedule does',
    }),
  ),
  no_flow_overlap: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "If true, skip this schedule's execution if the previous run is still in progress (prevents concurrent runs)",
    }),
  ),
  tag: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Worker tag to route jobs to specific worker groups',
    }),
  ),
  paused_until: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'ISO 8601 datetime until which the schedule is paused. Schedule resumes automatically after this time',
    }),
  ),
  cron_version: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: "Cron parser version. Use 'v2' for extended syntax with additional features",
    }),
  ),
  dynamic_skip: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Path to a script that validates scheduled datetimes. Receives scheduled_for datetime and returns boolean to skip (true) or run (false)',
    }),
  ),
  labels: Schema.Array(Schema.String).pipe(Schema.withDecodingDefault(Effect.succeed([]))),
  draft_only: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True when this row is a per-user draft with no deployed\nschedule at the same path. Frontend renders a "Draft" badge.\n',
    }),
  ),
  is_draft: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True when the authed user has a per-user draft at this path\n(over a deployed row or a synthesized draft-only row).\nFrontend appends a `*` to the displayed name.\n',
    }),
  ),
  inherited_labels: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Labels inherited from the parent folder, computed at read time. Read-only — edit them on the folder.\n',
    }),
  ),
}).annotate({ identifier: 'Schedule' })

export type Schedule = Schema.Schema.Type<typeof ScheduleSchema>

export const ScheduleWJobsSchema = (() => {
  const M0 = ScheduleSchema
  const M1 = Schema.Struct({
    jobs: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({ id: Schema.String, success: Schema.Boolean, duration_ms: Schema.Number }),
      ),
    ),
    late_run_streak: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'runs in a row, up to the latest, that started or finished after the next occurrence was due, so that occurrence was missed',
      }),
    ),
    missed_occurrences: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'occurrences missed by the latest streak of late runs, kept after it ends; a lower bound once a single late run misses 1000',
      }),
    ),
    last_missed_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'latest missed occurrence, kept after the schedule runs on time again; past 1000 misses in one late run, when the miss was detected, at most one period later',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'ScheduleWJobs' })

export type ScheduleWJobs = Schema.Schema.Type<typeof ScheduleWJobsSchema>

export const ErrorHandlerSchema = Schema.Literals([
  'custom',
  'slack',
  'teams',
  'email',
  'instance_alerts',
]).annotate({ identifier: 'ErrorHandler' })

export type ErrorHandler = Schema.Schema.Type<typeof ErrorHandlerSchema>

export const NewScheduleSchema = Schema.Struct({
  path: Schema.String.annotate({
    description:
      'The unique Windmill path for this schedule. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`.',
  }),
  schedule: Schema.String.annotate({
    description:
      "Cron expression with 6 fields (seconds, minutes, hours, day of month, month, day of week). Example '0 0 12 * * *' for daily at noon",
  }),
  timezone: Schema.String.annotate({
    description: "IANA timezone for the schedule (e.g., 'UTC', 'Europe/Paris', 'America/New_York')",
  }),
  script_path: Schema.String.annotate({
    description: 'Path to the script or flow to execute when triggered',
  }),
  is_flow: Schema.Boolean.annotate({
    description: 'True if script_path points to a flow, false if it points to a script',
  }),
  args: Schema.NullOr(ScriptArgsSchema),
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the schedule is currently active and will trigger jobs',
    }),
  ),
  on_failure: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Path to a script or flow to run when the scheduled job fails',
    }),
  ),
  on_failure_times: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description:
        'Number of consecutive failures before the on_failure handler is triggered (default 1)',
    }),
  ),
  on_failure_exact: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'If true, trigger on_failure handler only on exactly N failures, not on every failure after N',
    }),
  ),
  on_failure_extra_args: Schema.optionalKey(Schema.NullOr(ScriptArgsSchema)),
  on_recovery: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Path to a script or flow to run when the schedule recovers after failures',
    }),
  ),
  on_recovery_times: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description:
        'Number of consecutive successes before the on_recovery handler is triggered (default 1)',
    }),
  ),
  on_recovery_extra_args: Schema.optionalKey(Schema.NullOr(ScriptArgsSchema)),
  on_success: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Path to a script or flow to run after each successful execution',
    }),
  ),
  on_success_extra_args: Schema.optionalKey(Schema.NullOr(ScriptArgsSchema)),
  ws_error_handler_muted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "If true, the workspace-level error handler will not be triggered for this schedule's failures",
    }),
  ),
  retry: Schema.optionalKey(Schema.NullOr(RetrySchema)),
  no_flow_overlap: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "If true, skip this schedule's execution if the previous run is still in progress (prevents concurrent runs)",
    }),
  ),
  summary: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Short summary describing the purpose of this schedule',
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Detailed description of what this schedule does',
    }),
  ),
  tag: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Worker tag to route jobs to specific worker groups',
    }),
  ),
  paused_until: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'ISO 8601 datetime until which the schedule is paused. Schedule resumes automatically after this time',
    }),
  ),
  cron_version: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: "Cron parser version. Use 'v2' for extended syntax with additional features",
    }),
  ),
  dynamic_skip: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Path to a script that validates scheduled datetimes. Receives scheduled_for datetime and returns boolean to skip (true) or run (false)',
    }),
  ),
  permissioned_as: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The user or group this schedule runs as. Used during deployment to preserve the original schedule owner.',
    }),
  ),
  preserve_permissioned_as: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
    }),
  ),
  labels: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: 'NewSchedule' })

export type NewSchedule = Schema.Schema.Type<typeof NewScheduleSchema>

export const EditScheduleSchema = Schema.Struct({
  schedule: Schema.String.annotate({
    description:
      "Cron expression with 6 fields (seconds, minutes, hours, day of month, month, day of week). Example '0 0 12 * * *' for daily at noon",
  }),
  timezone: Schema.String.annotate({
    description: "IANA timezone for the schedule (e.g., 'UTC', 'Europe/Paris', 'America/New_York')",
  }),
  args: Schema.NullOr(ScriptArgsSchema),
  on_failure: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Path to a script or flow to run when the scheduled job fails',
    }),
  ),
  on_failure_times: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description:
        'Number of consecutive failures before the on_failure handler is triggered (default 1)',
    }),
  ),
  on_failure_exact: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'If true, trigger on_failure handler only on exactly N failures, not on every failure after N',
    }),
  ),
  on_failure_extra_args: Schema.optionalKey(Schema.NullOr(ScriptArgsSchema)),
  on_recovery: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Path to a script or flow to run when the schedule recovers after failures',
    }),
  ),
  on_recovery_times: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description:
        'Number of consecutive successes before the on_recovery handler is triggered (default 1)',
    }),
  ),
  on_recovery_extra_args: Schema.optionalKey(Schema.NullOr(ScriptArgsSchema)),
  on_success: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Path to a script or flow to run after each successful execution',
    }),
  ),
  on_success_extra_args: Schema.optionalKey(Schema.NullOr(ScriptArgsSchema)),
  ws_error_handler_muted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "If true, the workspace-level error handler will not be triggered for this schedule's failures",
    }),
  ),
  retry: Schema.optionalKey(Schema.NullOr(RetrySchema)),
  no_flow_overlap: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "If true, skip this schedule's execution if the previous run is still in progress (prevents concurrent runs)",
    }),
  ),
  summary: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Short summary describing the purpose of this schedule',
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Detailed description of what this schedule does',
    }),
  ),
  tag: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Worker tag to route jobs to specific worker groups',
    }),
  ),
  paused_until: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'ISO 8601 datetime until which the schedule is paused. Schedule resumes automatically after this time',
    }),
  ),
  cron_version: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: "Cron parser version. Use 'v2' for extended syntax with additional features",
    }),
  ),
  dynamic_skip: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Path to a script that validates scheduled datetimes. Receives scheduled_for datetime and returns boolean to skip (true) or run (false)',
    }),
  ),
  permissioned_as: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "The user or group this schedule runs as (e.g., 'u/admin' or 'g/mygroup'). Only admins and wm_deployers can set this via preserve_permissioned_as.",
    }),
  ),
  preserve_permissioned_as: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        "If true and user is admin/wm_deployers, preserve the provided permissioned_as instead of using the deploying user's identity",
    }),
  ),
  labels: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: 'EditSchedule' })

export type EditSchedule = Schema.Schema.Type<typeof EditScheduleSchema>

export const TriggerModeSchema = Schema.Literals(['enabled', 'disabled', 'suspended'])
  .annotate({ description: 'job trigger mode' })
  .annotate({ identifier: 'TriggerMode' })

export type TriggerMode = Schema.Schema.Type<typeof TriggerModeSchema>

export const TriggerExtraPropertySchema = Schema.Struct({
  path: Schema.String.annotate({
    description:
      'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
  }),
  script_path: Schema.String.annotate({
    description: 'Path to the script or flow to execute when triggered',
  }),
  permissioned_as: Schema.String.annotate({
    description: 'The user or group this trigger runs as (permissioned_as)',
  }),
  extra_perms: Schema.Record(Schema.String, Schema.Boolean).annotate({
    description: 'Additional permissions for this trigger',
  }),
  workspace_id: Schema.String.annotate({ description: 'The workspace this trigger belongs to' }),
  edited_by: Schema.String.annotate({
    description: 'Username of the last person who edited this trigger',
  }),
  edited_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Timestamp of the last edit' }),
  is_flow: Schema.Boolean.annotate({
    description: 'True if script_path points to a flow, false if it points to a script',
  }),
  mode: TriggerModeSchema.annotate({ description: 'Trigger mode (enabled/disabled)' }),
  labels: Schema.Array(Schema.String).pipe(Schema.withDecodingDefault(Effect.succeed([]))),
  draft_only: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True when this row is a per-user draft with no deployed\ntrigger at the same path. Set by list endpoints when\n`include_draft_only=true` synthesizes the row from the\ndraft. Frontend renders a "Draft" badge.\n',
    }),
  ),
  is_draft: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True when the authed user has a per-user draft at this path\n(over a deployed row or a synthesized draft-only row).\nFrontend appends a `*` to the displayed name.\n',
    }),
  ),
}).annotate({ identifier: 'TriggerExtraProperty' })

export type TriggerExtraProperty = Schema.Schema.Type<typeof TriggerExtraPropertySchema>

export const AuthenticationMethodSchema = Schema.Literals([
  'none',
  'windmill',
  'api_key',
  'basic_http',
  'custom_script',
  'signature',
]).annotate({ identifier: 'AuthenticationMethod' })

export type AuthenticationMethod = Schema.Schema.Type<typeof AuthenticationMethodSchema>

export const RunnableKindSchema = Schema.Literals(['script', 'flow']).annotate({
  identifier: 'RunnableKind',
})

export type RunnableKind = Schema.Schema.Type<typeof RunnableKindSchema>

export const OpenapiSpecFormatSchema = Schema.Literals(['yaml', 'json']).annotate({
  identifier: 'OpenapiSpecFormat',
})

export type OpenapiSpecFormat = Schema.Schema.Type<typeof OpenapiSpecFormatSchema>

export const OpenapiHttpRouteFiltersSchema = Schema.Struct({
  folder_regex: Schema.String,
  path_regex: Schema.String,
  route_path_regex: Schema.String,
}).annotate({ identifier: 'OpenapiHttpRouteFilters' })

export type OpenapiHttpRouteFilters = Schema.Schema.Type<typeof OpenapiHttpRouteFiltersSchema>

export const WebhookFiltersSchema = Schema.Struct({
  user_or_folder_regex: Schema.Literals(['*', 'u', 'f']),
  user_or_folder_regex_value: Schema.String,
  path: Schema.String,
  runnable_kind: RunnableKindSchema,
}).annotate({ identifier: 'WebhookFilters' })

export type WebhookFilters = Schema.Schema.Type<typeof WebhookFiltersSchema>

export const OpenapiV3InfoSchema = Schema.Struct({
  title: Schema.String,
  version: Schema.String,
  description: Schema.optionalKey(Schema.String),
  terms_of_service: Schema.optionalKey(Schema.String),
  contact: Schema.optionalKey(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String),
      url: Schema.optionalKey(Schema.String),
      email: Schema.optionalKey(Schema.String),
    }),
  ),
  license: Schema.optionalKey(
    Schema.Struct({
      name: Schema.String,
      identifier: Schema.optionalKey(Schema.String),
      url: Schema.optionalKey(Schema.String),
    }),
  ),
}).annotate({ identifier: 'OpenapiV3Info' })

export type OpenapiV3Info = Schema.Schema.Type<typeof OpenapiV3InfoSchema>

export const GenerateOpenapiSpecSchema = Schema.Struct({
  info: Schema.optionalKey(OpenapiV3InfoSchema),
  url: Schema.optionalKey(Schema.String),
  openapi_spec_format: Schema.optionalKey(OpenapiSpecFormatSchema),
  http_route_filters: Schema.optionalKey(Schema.Array(OpenapiHttpRouteFiltersSchema)),
  webhook_filters: Schema.optionalKey(Schema.Array(WebhookFiltersSchema)),
}).annotate({ identifier: 'GenerateOpenapiSpec' })

export type GenerateOpenapiSpec = Schema.Schema.Type<typeof GenerateOpenapiSpecSchema>

export const HttpMethodSchema = Schema.Literals(['get', 'post', 'put', 'delete', 'patch']).annotate(
  { identifier: 'HttpMethod' },
)

export type HttpMethod = Schema.Schema.Type<typeof HttpMethodSchema>

export const HttpRequestTypeSchema = Schema.Literals(['sync', 'async', 'sync_sse']).annotate({
  identifier: 'HttpRequestType',
})

export type HttpRequestType = Schema.Schema.Type<typeof HttpRequestTypeSchema>

export const HttpTriggerSchema = TriggerExtraPropertySchema

export type HttpTrigger = Schema.Schema.Type<typeof HttpTriggerSchema>

export const NewHttpTriggerSchema = Schema.Struct({
  path: Schema.String.annotate({
    description:
      'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
  }),
  script_path: Schema.String.annotate({
    description: 'Path to the script or flow to execute when triggered',
  }),
  route_path: Schema.String.annotate({
    description:
      "The URL route path that will trigger this endpoint (e.g., 'api/myendpoint'). Must NOT start with a /.",
  }),
  workspaced_route: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true, the route includes the workspace ID in the path',
    }),
  ),
  summary: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Short summary describing the purpose of this trigger',
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Detailed description of what this trigger does',
    }),
  ),
  static_asset_config: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        s3: Schema.String.annotate({ description: 'S3 bucket path for static assets' }),
        storage: Schema.optionalKey(
          Schema.String.annotate({ description: 'Storage path for static assets' }),
        ),
        filename: Schema.optionalKey(
          Schema.String.annotate({ description: 'Filename for the static asset' }),
        ),
      }),
    ).annotate({
      description: 'Configuration for serving static assets (s3 bucket, storage path, filename)',
    }),
  ),
  is_flow: Schema.Boolean.annotate({
    description: 'True if script_path points to a flow, false if it points to a script',
  }),
  http_method: HttpMethodSchema.annotate({
    description: 'HTTP method (get, post, put, delete, patch) that triggers this endpoint',
  }),
  authentication_resource_path: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Path to the resource containing authentication configuration (for api_key, basic_http, custom_script, signature methods)',
    }),
  ),
  is_async: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Deprecated, use request_type instead' }),
  ),
  request_type: Schema.optionalKey(
    HttpRequestTypeSchema.annotate({
      description:
        "How the request is handled - 'sync' waits for result, 'async' returns job ID immediately, 'sync_sse' streams results via Server-Sent Events",
    }),
  ),
  authentication_method: AuthenticationMethodSchema.annotate({
    description:
      "How requests are authenticated - 'none' (public), 'windmill' (Windmill token), 'api_key', 'basic_http', 'custom_script', 'signature'",
  }),
  is_static_website: Schema.Boolean.annotate({
    description: 'If true, serves static files from S3/storage instead of running a script',
  }),
  wrap_body: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "If true, wraps the request body in a 'body' parameter",
    }),
  ),
  mode: Schema.optionalKey(TriggerModeSchema),
  raw_string: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true, passes the request body as a raw string instead of parsing as JSON',
    }),
  ),
  allowed_origins: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 256, {
            expected: 'a string of at most 256 characters',
          }),
        ),
      ).check(Schema.isMaxLength(100)),
    ).annotate({
      description:
        "Origins allowed to call this route cross-origin, matched against the request's Origin header (ignoring case) and echoed back on a match. When set, the list governs both the preflight and the response, overriding any Access-Control-Allow-Origin the runnable returns via wm_headers. Use ['*'] to opt out of any restriction, including the http_route_default_allowed_origins instance setting. An empty list is not a configuration and resolves exactly as null does. When null, the instance setting applies, or Access-Control-Allow-Origin: * if it is unset. Ignored on a static website, which has no authentication of its own and so hands out public files: restricting which browsers may read them protects nothing while breaking cross-origin webfonts and fetches. A single-file static asset is not exempt, since it can carry an authentication_method.",
    }),
  ),
  error_handler_path: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
    }),
  ),
  error_handler_args: Schema.optionalKey(
    ScriptArgsSchema.annotate({ description: 'Arguments to pass to the error handler' }),
  ),
  retry: Schema.optionalKey(
    RetrySchema.annotate({ description: 'Retry configuration for failed executions' }),
  ),
  permissioned_as: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
    }),
  ),
  preserve_permissioned_as: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
    }),
  ),
  labels: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: 'NewHttpTrigger' })

export type NewHttpTrigger = Schema.Schema.Type<typeof NewHttpTriggerSchema>

export const EditHttpTriggerSchema = Schema.StructWithRest(
  Schema.Struct({
    path: Schema.String.annotate({
      description:
        'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
    }),
    script_path: Schema.String.annotate({
      description: 'Path to the script or flow to execute when triggered',
    }),
    route_path: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The URL route path that will trigger this endpoint (e.g., 'api/myendpoint'). Must NOT start with a /.",
      }),
    ),
    summary: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Short summary describing the purpose of this trigger',
      }),
    ),
    description: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Detailed description of what this trigger does',
      }),
    ),
    workspaced_route: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'If true, the route includes the workspace ID in the path',
      }),
    ),
    static_asset_config: Schema.optionalKey(
      Schema.NullOr(
        Schema.Struct({
          s3: Schema.String.annotate({ description: 'S3 bucket path for static assets' }),
          storage: Schema.optionalKey(
            Schema.String.annotate({ description: 'Storage path for static assets' }),
          ),
          filename: Schema.optionalKey(
            Schema.String.annotate({ description: 'Filename for the static asset' }),
          ),
        }),
      ).annotate({
        description: 'Configuration for serving static assets (s3 bucket, storage path, filename)',
      }),
    ),
    authentication_resource_path: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'Path to the resource containing authentication configuration (for api_key, basic_http, custom_script, signature methods)',
      }),
    ),
    is_flow: Schema.Boolean.annotate({
      description: 'True if script_path points to a flow, false if it points to a script',
    }),
    http_method: HttpMethodSchema.annotate({
      description: 'HTTP method (get, post, put, delete, patch) that triggers this endpoint',
    }),
    is_async: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Deprecated, use request_type instead' }),
    ),
    request_type: Schema.optionalKey(
      HttpRequestTypeSchema.annotate({
        description:
          "How the request is handled - 'sync' waits for result, 'async' returns job ID immediately, 'sync_sse' streams results via Server-Sent Events",
      }),
    ),
    authentication_method: AuthenticationMethodSchema.annotate({
      description:
        "How requests are authenticated - 'none' (public), 'windmill' (Windmill token), 'api_key', 'basic_http', 'custom_script', 'signature'",
    }),
    is_static_website: Schema.Boolean.annotate({
      description: 'If true, serves static files from S3/storage instead of running a script',
    }),
    wrap_body: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: "If true, wraps the request body in a 'body' parameter",
      }),
    ),
    raw_string: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'If true, passes the request body as a raw string instead of parsing as JSON',
      }),
    ),
    allowed_origins: Schema.optionalKey(
      Schema.NullOr(
        Schema.Array(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ),
        ).check(Schema.isMaxLength(100)),
      ).annotate({
        description:
          "Origins allowed to call this route cross-origin, matched against the request's Origin header (ignoring case) and echoed back on a match. When set, the list governs both the preflight and the response, overriding any Access-Control-Allow-Origin the runnable returns via wm_headers. Use ['*'] to opt out of any restriction, including the http_route_default_allowed_origins instance setting. An empty list is not a configuration and resolves exactly as null does. When null, the instance setting applies, or Access-Control-Allow-Origin: * if it is unset. Ignored on a static website, which has no authentication of its own and so hands out public files: restricting which browsers may read them protects nothing while breaking cross-origin webfonts and fetches. A single-file static asset is not exempt, since it can carry an authentication_method.",
      }),
    ),
    error_handler_path: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
      }),
    ),
    error_handler_args: Schema.optionalKey(
      ScriptArgsSchema.annotate({ description: 'Arguments to pass to the error handler' }),
    ),
    retry: Schema.optionalKey(
      RetrySchema.annotate({ description: 'Retry configuration for failed executions' }),
    ),
    permissioned_as: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
      }),
    ),
    preserve_permissioned_as: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
      }),
    ),
    labels: Schema.optionalKey(Schema.Array(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => ['kind'].every((key) => key in input)))
  .annotate({ identifier: 'EditHttpTrigger' })

export type EditHttpTrigger = Schema.Schema.Type<typeof EditHttpTriggerSchema>

export const TriggersCountSchema = Schema.Struct({
  primary_schedule: Schema.optionalKey(
    Schema.Struct({ schedule: Schema.optionalKey(Schema.String) }),
  ),
  schedule_count: Schema.optionalKey(Schema.Number),
  http_routes_count: Schema.optionalKey(Schema.Number),
  webhook_count: Schema.optionalKey(Schema.Number),
  email_count: Schema.optionalKey(Schema.Number),
  default_email_count: Schema.optionalKey(Schema.Number),
  websocket_count: Schema.optionalKey(Schema.Number),
  postgres_count: Schema.optionalKey(Schema.Number),
  kafka_count: Schema.optionalKey(Schema.Number),
  nats_count: Schema.optionalKey(Schema.Number),
  mqtt_count: Schema.optionalKey(Schema.Number),
  amqp_count: Schema.optionalKey(Schema.Number),
  gcp_count: Schema.optionalKey(Schema.Number),
  azure_count: Schema.optionalKey(Schema.Number),
  sqs_count: Schema.optionalKey(Schema.Number),
  nextcloud_count: Schema.optionalKey(Schema.Number),
  google_count: Schema.optionalKey(Schema.Number),
  github_count: Schema.optionalKey(Schema.Number),
}).annotate({ identifier: 'TriggersCount' })

export type TriggersCount = Schema.Schema.Type<typeof TriggersCountSchema>

export const WebsocketHeartbeatSchema = Schema.Struct({
  interval_secs: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
    description: 'Interval in seconds between heartbeat messages',
  }),
  message: Schema.String.annotate({
    description:
      'Message to send as heartbeat. Use {{state}} as a placeholder for a value extracted from incoming messages (see state_field).',
  }),
  state_field: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Top-level JSON field to extract from incoming messages. The extracted value replaces {{state}} in the heartbeat message.',
    }),
  ),
}).annotate({ identifier: 'WebsocketHeartbeat' })

export type WebsocketHeartbeat = Schema.Schema.Type<typeof WebsocketHeartbeatSchema>

type TriggerFilterType =
  | { key: string; value: { [key: string]: unknown } }
  | { path: string; value: { [key: string]: unknown } }
  | { any_of: readonly TriggerFilterType[] }
  | { all_of: readonly TriggerFilterType[] }
  | { none_of: readonly TriggerFilterType[] }

export const TriggerFilterSchema: Schema.Codec<TriggerFilterType, unknown> = Schema.Union([
  Schema.Struct({ key: Schema.String, value: Schema.Unknown }),
  Schema.Struct({
    path: Schema.String.annotate({
      description: 'Dotted path into nested objects, e.g. `a.b.c`. Does not traverse arrays.',
    }),
    value: Schema.Unknown,
  }),
  Schema.Struct({ any_of: Schema.Array(Schema.suspend(() => TriggerFilterSchema)) }),
  Schema.Struct({ all_of: Schema.Array(Schema.suspend(() => TriggerFilterSchema)) }),
  Schema.Struct({ none_of: Schema.Array(Schema.suspend(() => TriggerFilterSchema)) }),
])
  .annotate({
    description:
      'Either a leaf filter, matching a field of the message (parsed as JSON) against a value by equality (or superset, when the value is an object or array) — addressed by `key` for a top-level field or `path` for a dotted path into nested objects — or a group nesting sub-filters under a boolean operator (`none_of` matches when none of its sub-filters do).\n',
  })
  .annotate({ identifier: 'TriggerFilter' })

export type TriggerFilter = Schema.Schema.Type<typeof TriggerFilterSchema>

export const WebsocketTriggerInitialMessageSchema = Schema.Union([
  Schema.Struct({ raw_message: Schema.String }),
  Schema.Struct({
    runnable_result: Schema.Struct({
      path: Schema.String,
      args: ScriptArgsSchema,
      is_flow: Schema.Boolean,
    }),
  }),
]).annotate({ identifier: 'WebsocketTriggerInitialMessage' })

export type WebsocketTriggerInitialMessage = Schema.Schema.Type<
  typeof WebsocketTriggerInitialMessageSchema
>

export const WebsocketTriggerSchema = TriggerExtraPropertySchema

export type WebsocketTrigger = Schema.Schema.Type<typeof WebsocketTriggerSchema>

export const NewWebsocketTriggerSchema = Schema.Struct({
  path: Schema.String.annotate({
    description:
      'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
  }),
  script_path: Schema.String.annotate({
    description: 'Path to the script or flow to execute when a message is received',
  }),
  is_flow: Schema.Boolean.annotate({
    description: 'True if script_path points to a flow, false if it points to a script',
  }),
  url: Schema.String.annotate({
    description: 'The WebSocket URL to connect to (can be a static URL or computed by a runnable)',
  }),
  mode: Schema.optionalKey(TriggerModeSchema),
  filters: Schema.Array(TriggerFilterSchema).annotate({
    description:
      'Filters to match incoming messages (only matching messages trigger the script). Each entry is either a leaf `{key, value}` (top-level field) or `{path, value}` (dotted path into nested objects), or a group `{any_of: [...]}` / `{all_of: [...]}` / `{none_of: [...]}` nesting more entries. Entries at the top level are combined with `filter_logic`.',
  }),
  filter_logic: Schema.Literals(['and', 'or'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('and')))
    .annotate({
      description:
        "Logic to apply when evaluating the top-level filters. 'and' requires all of them to match, 'or' requires any of them to match. Nested `any_of`/`all_of`/`none_of` groups carry their own logic.",
    }),
  run_on_filter_error: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Whether a message the filters cannot read (not UTF-8, or not JSON) still runs the target, as if the trigger had no filters. A preprocessor then finds the reason in `event.filter_error`. When false, such a message is skipped.',
  }),
  initial_messages: Schema.optionalKey(
    Schema.NullOr(Schema.Array(WebsocketTriggerInitialMessageSchema)).annotate({
      description:
        'Messages to send immediately after connecting (can be raw strings or computed by runnables)',
    }),
  ),
  url_runnable_args: Schema.optionalKey(
    Schema.NullOr(ScriptArgsSchema).annotate({
      description: 'Arguments to pass to the script/flow that computes the WebSocket URL',
    }),
  ),
  can_return_message: Schema.Boolean.annotate({
    description: 'If true, the script can return a message to send back through the WebSocket',
  }),
  can_return_error_result: Schema.Boolean.annotate({
    description: 'If true, error results are sent back through the WebSocket',
  }),
  heartbeat: Schema.optionalKey(
    Schema.NullOr(WebsocketHeartbeatSchema).annotate({
      description: 'Optional periodic heartbeat message configuration',
    }),
  ),
  error_handler_path: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
    }),
  ),
  error_handler_args: Schema.optionalKey(
    ScriptArgsSchema.annotate({ description: 'Arguments to pass to the error handler' }),
  ),
  retry: Schema.optionalKey(
    RetrySchema.annotate({ description: 'Retry configuration for failed executions' }),
  ),
  permissioned_as: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
    }),
  ),
  preserve_permissioned_as: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
    }),
  ),
  labels: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: 'NewWebsocketTrigger' })

export type NewWebsocketTrigger = Schema.Schema.Type<typeof NewWebsocketTriggerSchema>

export const EditWebsocketTriggerSchema = Schema.Struct({
  url: Schema.String.annotate({
    description: 'The WebSocket URL to connect to (can be a static URL or computed by a runnable)',
  }),
  path: Schema.String.annotate({
    description:
      'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
  }),
  script_path: Schema.String.annotate({
    description: 'Path to the script or flow to execute when a message is received',
  }),
  is_flow: Schema.Boolean.annotate({
    description: 'True if script_path points to a flow, false if it points to a script',
  }),
  filters: Schema.Array(TriggerFilterSchema).annotate({
    description:
      'Filters to match incoming messages (only matching messages trigger the script). Each entry is either a leaf `{key, value}` (top-level field) or `{path, value}` (dotted path into nested objects), or a group `{any_of: [...]}` / `{all_of: [...]}` / `{none_of: [...]}` nesting more entries. Entries at the top level are combined with `filter_logic`.',
  }),
  filter_logic: Schema.Literals(['and', 'or'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('and')))
    .annotate({
      description:
        "Logic to apply when evaluating the top-level filters. 'and' requires all of them to match, 'or' requires any of them to match. Nested `any_of`/`all_of`/`none_of` groups carry their own logic.",
    }),
  run_on_filter_error: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Whether a message the filters cannot read (not UTF-8, or not JSON) still runs the target, as if the trigger had no filters. A preprocessor then finds the reason in `event.filter_error`. When false, such a message is skipped.',
  }),
  initial_messages: Schema.optionalKey(
    Schema.NullOr(Schema.Array(WebsocketTriggerInitialMessageSchema)).annotate({
      description:
        'Messages to send immediately after connecting (can be raw strings or computed by runnables)',
    }),
  ),
  url_runnable_args: Schema.optionalKey(
    Schema.NullOr(ScriptArgsSchema).annotate({
      description: 'Arguments to pass to the script/flow that computes the WebSocket URL',
    }),
  ),
  can_return_message: Schema.Boolean.annotate({
    description: 'If true, the script can return a message to send back through the WebSocket',
  }),
  can_return_error_result: Schema.Boolean.annotate({
    description: 'If true, error results are sent back through the WebSocket',
  }),
  heartbeat: Schema.optionalKey(
    Schema.NullOr(WebsocketHeartbeatSchema).annotate({
      description: 'Optional periodic heartbeat message configuration',
    }),
  ),
  error_handler_path: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
    }),
  ),
  error_handler_args: Schema.optionalKey(
    ScriptArgsSchema.annotate({ description: 'Arguments to pass to the error handler' }),
  ),
  retry: Schema.optionalKey(
    RetrySchema.annotate({ description: 'Retry configuration for failed executions' }),
  ),
  permissioned_as: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
    }),
  ),
  preserve_permissioned_as: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
    }),
  ),
  labels: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: 'EditWebsocketTrigger' })

export type EditWebsocketTrigger = Schema.Schema.Type<typeof EditWebsocketTriggerSchema>

export const MqttQoSSchema = Schema.Literals(['qos0', 'qos1', 'qos2']).annotate({
  identifier: 'MqttQoS',
})

export type MqttQoS = Schema.Schema.Type<typeof MqttQoSSchema>

export const MqttV3ConfigSchema = Schema.Struct({
  clean_session: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'MqttV3Config' })

export type MqttV3Config = Schema.Schema.Type<typeof MqttV3ConfigSchema>

export const MqttV5ConfigSchema = Schema.Struct({
  clean_start: Schema.optionalKey(Schema.Boolean),
  topic_alias_maximum: Schema.optionalKey(Schema.Number),
  session_expiry_interval: Schema.optionalKey(Schema.Number),
}).annotate({ identifier: 'MqttV5Config' })

export type MqttV5Config = Schema.Schema.Type<typeof MqttV5ConfigSchema>

export const MqttSubscribeTopicSchema = Schema.Struct({
  qos: MqttQoSSchema,
  topic: Schema.String,
}).annotate({ identifier: 'MqttSubscribeTopic' })

export type MqttSubscribeTopic = Schema.Schema.Type<typeof MqttSubscribeTopicSchema>

export const MqttClientVersionSchema = Schema.Literals(['v3', 'v5']).annotate({
  identifier: 'MqttClientVersion',
})

export type MqttClientVersion = Schema.Schema.Type<typeof MqttClientVersionSchema>

export const MqttTriggerSchema = TriggerExtraPropertySchema

export type MqttTrigger = Schema.Schema.Type<typeof MqttTriggerSchema>

export const NewMqttTriggerSchema = Schema.Struct({
  mqtt_resource_path: Schema.String.annotate({
    description: 'Path to the MQTT resource containing broker connection configuration',
  }),
  subscribe_topics: Schema.Array(MqttSubscribeTopicSchema).annotate({
    description: 'Array of MQTT topics to subscribe to, each with topic name and QoS level',
  }),
  client_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'MQTT client ID for this connection' }),
  ),
  v3_config: Schema.optionalKey(
    Schema.NullOr(MqttV3ConfigSchema).annotate({
      description: 'MQTT v3 specific configuration (clean_session)',
    }),
  ),
  v5_config: Schema.optionalKey(
    Schema.NullOr(MqttV5ConfigSchema).annotate({
      description:
        'MQTT v5 specific configuration (clean_start, topic_alias_maximum, session_expiry_interval)',
    }),
  ),
  client_version: Schema.optionalKey(
    Schema.NullOr(MqttClientVersionSchema).annotate({
      description: "MQTT protocol version ('v3' or 'v5')",
    }),
  ),
  path: Schema.String.annotate({
    description:
      'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
  }),
  script_path: Schema.String.annotate({
    description: 'Path to the script or flow to execute when a message is received',
  }),
  is_flow: Schema.Boolean.annotate({
    description: 'True if script_path points to a flow, false if it points to a script',
  }),
  mode: Schema.optionalKey(TriggerModeSchema),
  error_handler_path: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
    }),
  ),
  error_handler_args: Schema.optionalKey(
    ScriptArgsSchema.annotate({ description: 'Arguments to pass to the error handler' }),
  ),
  retry: Schema.optionalKey(
    RetrySchema.annotate({ description: 'Retry configuration for failed executions' }),
  ),
  permissioned_as: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
    }),
  ),
  preserve_permissioned_as: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
    }),
  ),
  labels: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: 'NewMqttTrigger' })

export type NewMqttTrigger = Schema.Schema.Type<typeof NewMqttTriggerSchema>

export const EditMqttTriggerSchema = Schema.StructWithRest(
  Schema.Struct({
    mqtt_resource_path: Schema.String.annotate({
      description: 'Path to the MQTT resource containing broker connection configuration',
    }),
    subscribe_topics: Schema.Array(MqttSubscribeTopicSchema).annotate({
      description: 'Array of MQTT topics to subscribe to, each with topic name and QoS level',
    }),
    client_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'MQTT client ID for this connection' }),
    ),
    v3_config: Schema.optionalKey(
      Schema.NullOr(MqttV3ConfigSchema).annotate({
        description: 'MQTT v3 specific configuration (clean_session)',
      }),
    ),
    v5_config: Schema.optionalKey(
      Schema.NullOr(MqttV5ConfigSchema).annotate({
        description:
          'MQTT v5 specific configuration (clean_start, topic_alias_maximum, session_expiry_interval)',
      }),
    ),
    client_version: Schema.optionalKey(
      Schema.NullOr(MqttClientVersionSchema).annotate({
        description: "MQTT protocol version ('v3' or 'v5')",
      }),
    ),
    path: Schema.String.annotate({
      description:
        'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
    }),
    script_path: Schema.String.annotate({
      description: 'Path to the script or flow to execute when a message is received',
    }),
    is_flow: Schema.Boolean.annotate({
      description: 'True if script_path points to a flow, false if it points to a script',
    }),
    mode: Schema.optionalKey(TriggerModeSchema),
    error_handler_path: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
      }),
    ),
    error_handler_args: Schema.optionalKey(
      ScriptArgsSchema.annotate({ description: 'Arguments to pass to the error handler' }),
    ),
    retry: Schema.optionalKey(
      RetrySchema.annotate({ description: 'Retry configuration for failed executions' }),
    ),
    permissioned_as: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
      }),
    ),
    preserve_permissioned_as: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
      }),
    ),
    labels: Schema.optionalKey(Schema.Array(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => ['enabled'].every((key) => key in input)))
  .annotate({ identifier: 'EditMqttTrigger' })

export type EditMqttTrigger = Schema.Schema.Type<typeof EditMqttTriggerSchema>

export const AmqpExchangeSchema = Schema.Struct({
  exchange_name: Schema.String.annotate({
    description: 'Name of the exchange to bind the consumed queue to',
  }),
  routing_keys: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Routing keys used to bind the queue to the exchange',
    }),
  ),
}).annotate({ identifier: 'AmqpExchange' })

export type AmqpExchange = Schema.Schema.Type<typeof AmqpExchangeSchema>

export const AmqpOptionsSchema = Schema.Struct({
  declare_queue: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Declare the queue (durable) before consuming; when false the queue is declared passively and must already exist',
    }),
  ),
  prefetch_count: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(65535),
    ).annotate({
      description:
        'Maximum number of unacknowledged messages the broker delivers at once (1-65535)',
    }),
  ),
}).annotate({ identifier: 'AmqpOptions' })

export type AmqpOptions = Schema.Schema.Type<typeof AmqpOptionsSchema>

export const AmqpTriggerSchema = TriggerExtraPropertySchema

export type AmqpTrigger = Schema.Schema.Type<typeof AmqpTriggerSchema>

export const NewAmqpTriggerSchema = Schema.Struct({
  amqp_resource_path: Schema.String.annotate({
    description: 'Path to the AMQP resource containing broker connection configuration',
  }),
  queue_name: Schema.String.annotate({ description: 'Name of the queue to consume messages from' }),
  exchange: Schema.optionalKey(
    Schema.NullOr(AmqpExchangeSchema).annotate({
      description: 'Optional exchange binding for the consumed queue',
    }),
  ),
  options: Schema.optionalKey(
    Schema.NullOr(AmqpOptionsSchema).annotate({
      description: 'Optional consumer options (queue declaration, prefetch)',
    }),
  ),
  path: Schema.String.annotate({
    description:
      'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`.',
  }),
  script_path: Schema.String.annotate({
    description: 'Path to the script or flow to execute when a message is received',
  }),
  is_flow: Schema.Boolean.annotate({
    description: 'True if script_path points to a flow, false if it points to a script',
  }),
  mode: Schema.optionalKey(TriggerModeSchema),
  error_handler_path: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
    }),
  ),
  error_handler_args: Schema.optionalKey(
    ScriptArgsSchema.annotate({ description: 'Arguments to pass to the error handler' }),
  ),
  retry: Schema.optionalKey(
    RetrySchema.annotate({ description: 'Retry configuration for failed executions' }),
  ),
  permissioned_as: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
    }),
  ),
  preserve_permissioned_as: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
    }),
  ),
  labels: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: 'NewAmqpTrigger' })

export type NewAmqpTrigger = Schema.Schema.Type<typeof NewAmqpTriggerSchema>

export const EditAmqpTriggerSchema = Schema.Struct({
  amqp_resource_path: Schema.String.annotate({
    description: 'Path to the AMQP resource containing broker connection configuration',
  }),
  queue_name: Schema.String.annotate({ description: 'Name of the queue to consume messages from' }),
  exchange: Schema.optionalKey(
    Schema.NullOr(AmqpExchangeSchema).annotate({
      description: 'Optional exchange binding for the consumed queue',
    }),
  ),
  options: Schema.optionalKey(
    Schema.NullOr(AmqpOptionsSchema).annotate({
      description: 'Optional consumer options (queue declaration, prefetch)',
    }),
  ),
  path: Schema.String.annotate({
    description:
      'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`.',
  }),
  script_path: Schema.String.annotate({
    description: 'Path to the script or flow to execute when a message is received',
  }),
  is_flow: Schema.Boolean.annotate({
    description: 'True if script_path points to a flow, false if it points to a script',
  }),
  mode: Schema.optionalKey(TriggerModeSchema),
  error_handler_path: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
    }),
  ),
  error_handler_args: Schema.optionalKey(
    ScriptArgsSchema.annotate({ description: 'Arguments to pass to the error handler' }),
  ),
  retry: Schema.optionalKey(
    RetrySchema.annotate({ description: 'Retry configuration for failed executions' }),
  ),
  permissioned_as: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
    }),
  ),
  preserve_permissioned_as: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
    }),
  ),
  labels: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: 'EditAmqpTrigger' })

export type EditAmqpTrigger = Schema.Schema.Type<typeof EditAmqpTriggerSchema>

export const DeliveryTypeSchema = Schema.Literals(['push', 'pull'])
  .annotate({
    description:
      "Delivery mode for messages. 'push' for HTTP push delivery where messages are sent to a webhook endpoint, 'pull' for polling where the trigger actively fetches messages.",
  })
  .annotate({ identifier: 'DeliveryType' })

export type DeliveryType = Schema.Schema.Type<typeof DeliveryTypeSchema>

export const PushConfigSchema = Schema.StructWithRest(
  Schema.Struct({
    audience: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The audience claim for OIDC tokens used in push authentication.',
      }),
    ),
    authenticate: Schema.Boolean.annotate({
      description: 'If true, push messages will include OIDC authentication tokens.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => ['base_endpoint'].every((key) => key in input)))
  .annotate({ description: 'Configuration for push delivery mode.' })
  .annotate({ identifier: 'PushConfig' })

export type PushConfig = Schema.Schema.Type<typeof PushConfigSchema>

export const SubscriptionModeSchema = Schema.Literals(['existing', 'create_update'])
  .annotate({
    description:
      "The mode of subscription. 'existing' means using an existing GCP subscription, while 'create_update' involves creating or updating a new subscription.",
  })
  .annotate({ identifier: 'SubscriptionMode' })

export type SubscriptionMode = Schema.Schema.Type<typeof SubscriptionModeSchema>

export const GcpTriggerSchema = TriggerExtraPropertySchema.annotate({
  description:
    'A Google Cloud Pub/Sub trigger that executes a script or flow when messages are received.',
}).annotate({ identifier: 'GcpTrigger' })

export type GcpTrigger = Schema.Schema.Type<typeof GcpTriggerSchema>

export const GcpTriggerDataSchema = Schema.Struct({
  gcp_resource_path: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Path to the GCP resource containing service account credentials for authentication. Omit to authenticate with the instance's application default credentials, which only workspace admins may select.",
    }),
  ),
  project_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'GCP project the client operates in. Defaults to the project of the credentials. Topics and subscriptions given as fully qualified names are reached whatever it is.',
    }),
  ),
  subscription_mode: SubscriptionModeSchema,
  topic_id: Schema.String.annotate({
    description:
      'Google Cloud Pub/Sub topic ID to subscribe to. Accepts a bare ID or a fully qualified name (projects/<project>/topics/<id>).',
  }),
  subscription_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Google Cloud Pub/Sub subscription ID. Accepts a bare ID or a fully qualified name (projects/<project>/subscriptions/<id>).',
    }),
  ),
  base_endpoint: Schema.optionalKey(
    Schema.String.annotate({ description: 'Base URL for push delivery endpoint.' }),
  ),
  delivery_type: Schema.optionalKey(DeliveryTypeSchema),
  delivery_config: Schema.optionalKey(Schema.NullOr(PushConfigSchema)),
  path: Schema.String.annotate({
    description:
      'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
  }),
  script_path: Schema.String.annotate({
    description: 'Path to the script or flow to execute when a message is received.',
  }),
  is_flow: Schema.Boolean.annotate({
    description: 'True if script_path points to a flow, false if it points to a script.',
  }),
  mode: Schema.optionalKey(TriggerModeSchema),
  auto_acknowledge_msg: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true, automatically acknowledge messages after processing.',
    }),
  ),
  ack_deadline: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(10),
      Schema.isLessThanOrEqualTo(600),
    ).annotate({
      description:
        "Time in seconds within which the message must be acknowledged. If not provided, defaults to the subscription's acknowledgment deadline (600 seconds).",
    }),
  ),
  error_handler_path: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Path to a script or flow to run when the triggered job fails.',
    }),
  ),
  error_handler_args: Schema.optionalKey(
    ScriptArgsSchema.annotate({ description: 'Arguments to pass to the error handler.' }),
  ),
  retry: Schema.optionalKey(
    RetrySchema.annotate({ description: 'Retry configuration for failed executions.' }),
  ),
  permissioned_as: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
    }),
  ),
  preserve_permissioned_as: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
    }),
  ),
  labels: Schema.optionalKey(Schema.Array(Schema.String)),
})
  .annotate({ description: 'Data for creating or updating a Google Cloud Pub/Sub trigger.' })
  .annotate({ identifier: 'GcpTriggerData' })

export type GcpTriggerData = Schema.Schema.Type<typeof GcpTriggerDataSchema>

export const GetAllTopicSubscriptionSchema = Schema.Struct({
  topic_id: Schema.String,
  project_id: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'GetAllTopicSubscription' })

export type GetAllTopicSubscription = Schema.Schema.Type<typeof GetAllTopicSubscriptionSchema>

export const DeleteGcpSubscriptionSchema = Schema.Struct({
  subscription_id: Schema.String,
  project_id: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'DeleteGcpSubscription' })

export type DeleteGcpSubscription = Schema.Schema.Type<typeof DeleteGcpSubscriptionSchema>

export const AzureModeSchema = Schema.Literals(['basic_push', 'namespace_push', 'namespace_pull'])
  .annotate({ description: 'Azure Event Grid trigger mode.' })
  .annotate({ identifier: 'AzureMode' })

export type AzureMode = Schema.Schema.Type<typeof AzureModeSchema>

export const AzureArmResourceSchema = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
  location: Schema.optionalKey(Schema.String),
  type: Schema.String,
})
  .annotate({ description: 'An ARM resource the service principal can see.' })
  .annotate({ identifier: 'AzureArmResource' })

export type AzureArmResource = Schema.Schema.Type<typeof AzureArmResourceSchema>

export const AzureDeleteSubscriptionSchema = Schema.Struct({
  azure_mode: AzureModeSchema,
  scope_resource_id: Schema.String,
  topic_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  subscription_name: Schema.String,
}).annotate({ identifier: 'AzureDeleteSubscription' })

export type AzureDeleteSubscription = Schema.Schema.Type<typeof AzureDeleteSubscriptionSchema>

export const AzureTriggerSchema = TriggerExtraPropertySchema.annotate({
  description: 'An Azure Event Grid trigger that executes a script or flow when events arrive.',
}).annotate({ identifier: 'AzureTrigger' })

export type AzureTrigger = Schema.Schema.Type<typeof AzureTriggerSchema>

export const AzureTriggerDataSchema = Schema.Struct({
  azure_resource_path: Schema.String,
  azure_mode: AzureModeSchema,
  scope_resource_id: Schema.String,
  topic_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  subscription_name: Schema.String,
  base_endpoint: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Base URL for push delivery endpoints (push modes only).',
    }),
  ),
  event_type_filters: Schema.optionalKey(Schema.Array(Schema.String)),
  path: Schema.String.annotate({
    description:
      'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
  }),
  script_path: Schema.String,
  is_flow: Schema.Boolean,
  mode: Schema.optionalKey(TriggerModeSchema),
  error_handler_path: Schema.optionalKey(Schema.String),
  error_handler_args: Schema.optionalKey(ScriptArgsSchema),
  retry: Schema.optionalKey(RetrySchema),
  permissioned_as: Schema.optionalKey(Schema.String),
  preserve_permissioned_as: Schema.optionalKey(Schema.Boolean),
  labels: Schema.optionalKey(Schema.Array(Schema.String)),
})
  .annotate({ description: 'Data for creating or updating an Azure Event Grid trigger.' })
  .annotate({ identifier: 'AzureTriggerData' })

export type AzureTriggerData = Schema.Schema.Type<typeof AzureTriggerDataSchema>

export const TestAzureConnectionSchema = Schema.Struct({
  azure_resource_path: Schema.String,
}).annotate({ identifier: 'TestAzureConnection' })

export type TestAzureConnection = Schema.Schema.Type<typeof TestAzureConnectionSchema>

export const AzureListTopicsSchema = Schema.Struct({ scope_resource_id: Schema.String }).annotate({
  identifier: 'AzureListTopics',
})

export type AzureListTopics = Schema.Schema.Type<typeof AzureListTopicsSchema>

export const AzureListSubscriptionsSchema = Schema.Struct({
  scope_resource_id: Schema.String,
  topic_name: Schema.String,
}).annotate({ identifier: 'AzureListSubscriptions' })

export type AzureListSubscriptions = Schema.Schema.Type<typeof AzureListSubscriptionsSchema>

export const AwsAuthResourceTypeSchema = Schema.Literals(['oidc', 'credentials']).annotate({
  identifier: 'AwsAuthResourceType',
})

export type AwsAuthResourceType = Schema.Schema.Type<typeof AwsAuthResourceTypeSchema>

export const SqsTriggerSchema = TriggerExtraPropertySchema

export type SqsTrigger = Schema.Schema.Type<typeof SqsTriggerSchema>

export const LoggedWizardStatusSchema = Schema.Literals(['OK', 'SKIP', 'FAIL']).annotate({
  identifier: 'LoggedWizardStatus',
})

export type LoggedWizardStatus = Schema.Schema.Type<typeof LoggedWizardStatusSchema>

export const CustomInstanceDbLogsSchema = Schema.Struct({
  super_admin: Schema.optionalKey(LoggedWizardStatusSchema),
  database_credentials: Schema.optionalKey(LoggedWizardStatusSchema),
  valid_dbname: Schema.optionalKey(LoggedWizardStatusSchema),
  created_database: Schema.optionalKey(LoggedWizardStatusSchema),
  db_connect: Schema.optionalKey(LoggedWizardStatusSchema),
  grant_permissions: Schema.optionalKey(LoggedWizardStatusSchema),
  replication_user: Schema.optionalKey(LoggedWizardStatusSchema),
  replication_user_error: Schema.optionalKey(Schema.String),
  user_connect: Schema.optionalKey(LoggedWizardStatusSchema),
}).annotate({ identifier: 'CustomInstanceDbLogs' })

export type CustomInstanceDbLogs = Schema.Schema.Type<typeof CustomInstanceDbLogsSchema>

export const CustomInstanceDbTagSchema = Schema.Literals(['ducklake', 'datatable']).annotate({
  identifier: 'CustomInstanceDbTag',
})

export type CustomInstanceDbTag = Schema.Schema.Type<typeof CustomInstanceDbTagSchema>

export const ExternalInstancePgSetupStepSchema = Schema.Struct({
  name: Schema.String,
  status: Schema.Literals(['ok', 'warning', 'error']),
  message: Schema.String,
}).annotate({ identifier: 'ExternalInstancePgSetupStep' })

export type ExternalInstancePgSetupStep = Schema.Schema.Type<
  typeof ExternalInstancePgSetupStepSchema
>

export const ExternalInstancePgSetupReportSchema = Schema.Struct({
  success: Schema.Boolean.annotate({ description: 'no step failed; warnings leave it true' }),
  finished_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  steps: Schema.Array(ExternalInstancePgSetupStepSchema),
}).annotate({ identifier: 'ExternalInstancePgSetupReport' })

export type ExternalInstancePgSetupReport = Schema.Schema.Type<
  typeof ExternalInstancePgSetupReportSchema
>

export const ExternalInstancePgStatusSchema = Schema.Struct({
  configured: Schema.Boolean,
  database_count: Schema.Number.check(Schema.isInt()),
  last_setup: Schema.optionalKey(ExternalInstancePgSetupReportSchema),
}).annotate({ identifier: 'ExternalInstancePgStatus' })

export type ExternalInstancePgStatus = Schema.Schema.Type<typeof ExternalInstancePgStatusSchema>

export const DatatableRoleClusterSchema = Schema.Literals(['instance', 'external_instance'])
  .annotate({
    description:
      "The Windmill-managed Postgres cluster a data table role is a login on: Windmill's own (behind `instance` data tables) or the external instance cluster (behind `external_instance` ones). Defaults to `instance`.",
  })
  .annotate({ identifier: 'DatatableRoleCluster' })

export type DatatableRoleCluster = Schema.Schema.Type<typeof DatatableRoleClusterSchema>

export const InstanceDatatableRoleSchema = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
  enabled: Schema.Boolean,
  cluster: DatatableRoleClusterSchema,
  in_use: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether any data table, in any workspace, lets someone connect as this role. Only set in a data table's available_roles.",
    }),
  ),
}).annotate({ identifier: 'InstanceDatatableRole' })

export type InstanceDatatableRole = Schema.Schema.Type<typeof InstanceDatatableRoleSchema>

export const DatatableRoleTenantsSchema = Schema.Struct({
  id: Schema.String,
  name: Schema.optionalKey(Schema.String),
  tenants: Schema.Array(Schema.String),
}).annotate({ identifier: 'DatatableRoleTenants' })

export type DatatableRoleTenants = Schema.Schema.Type<typeof DatatableRoleTenantsSchema>

export const DatatablePermissionsSchema = Schema.Struct({
  supported: Schema.Boolean.annotate({
    description:
      "Whether this data table can be put under roles at all. Only one on a database Windmill manages can: a role is a login on that database's cluster.",
  }),
  cluster: Schema.optionalKey(DatatableRoleClusterSchema),
  permissioned: Schema.Boolean,
  default_role: Schema.String.annotate({
    description: 'A role id, `admin`, or `$none` when the data table has no default role.',
  }),
  roles: Schema.Array(DatatableRoleTenantsSchema),
  governing_workspace_id: Schema.optionalKey(Schema.String),
  clone_of: Schema.optionalKey(
    Schema.Struct({ workspace_id: Schema.String, datatable: Schema.String }).annotate({
      description: 'for a clone, the data table whose roles it takes',
    }),
  ),
  editable: Schema.Boolean,
  available_roles: Schema.Array(InstanceDatatableRoleSchema),
  ungoverned_reachers: Schema.optionalKey(
    Schema.Array(Schema.Struct({ workspace_id: Schema.String, datatable: Schema.String })),
  ),
}).annotate({ identifier: 'DatatablePermissions' })

export type DatatablePermissions = Schema.Schema.Type<typeof DatatablePermissionsSchema>

export const AclTargetDatabaseSchema = Schema.Struct({ kind: Schema.Literal('database') }).annotate(
  { identifier: 'AclTargetDatabase' },
)

export type AclTargetDatabase = Schema.Schema.Type<typeof AclTargetDatabaseSchema>

export const AclTargetSchemaSchema = Schema.Struct({
  kind: Schema.Literal('schema'),
  schema: Schema.String,
}).annotate({ identifier: 'AclTargetSchema' })

export type AclTargetSchema = Schema.Schema.Type<typeof AclTargetSchemaSchema>

export const AclTargetTableSchema = Schema.Struct({
  kind: Schema.Literal('table'),
  schema: Schema.String,
  table: Schema.String,
}).annotate({ identifier: 'AclTargetTable' })

export type AclTargetTable = Schema.Schema.Type<typeof AclTargetTableSchema>

export const AclTargetSchema = Schema.Union([
  (() => {
    const M0 = AclTargetDatabaseSchema
    const M1 = Schema.Struct({ kind: Schema.Literal('database') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = AclTargetSchemaSchema
    const M1 = Schema.Struct({ kind: Schema.Literal('schema') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = AclTargetTableSchema
    const M1 = Schema.Struct({ kind: Schema.Literal('table') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
])
  .annotate({ description: 'what access is read or changed on' })
  .annotate({ identifier: 'AclTarget' })

export type AclTarget = Schema.Schema.Type<typeof AclTargetSchema>

export const AclChangeSetOwnerSchema = Schema.Struct({
  type: Schema.Literal('set_owner'),
  role: Schema.String.annotate({ description: 'a data table role of the instance, or admin' }),
})
  .annotate({
    description:
      "hands the target to role — for a schema, with everything already in it but an extension's members, which stay with the extension",
  })
  .annotate({ identifier: 'AclChangeSetOwner' })

export type AclChangeSetOwner = Schema.Schema.Type<typeof AclChangeSetOwnerSchema>

export const AclGrantScopeSchema = Schema.Literals([
  'target',
  'all_tables',
  'all_sequences',
  'all_functions',
  'future_tables',
  'future_sequences',
  'future_functions',
]).annotate({ identifier: 'AclGrantScope' })

export type AclGrantScope = Schema.Schema.Type<typeof AclGrantScopeSchema>

export const AclChangeGrantSchema = Schema.Struct({
  type: Schema.Literal('grant'),
  role: Schema.String.annotate({ description: 'a data table role of the instance, or admin' }),
  privileges: Schema.Array(Schema.String),
  scope: AclGrantScopeSchema,
}).annotate({ identifier: 'AclChangeGrant' })

export type AclChangeGrant = Schema.Schema.Type<typeof AclChangeGrantSchema>

export const AclObjectSchema = Schema.Struct({
  name: Schema.String,
  kind: Schema.String.annotate({
    description:
      "TABLE, SEQUENCE, FUNCTION, PROCEDURE or TYPE — what the object is. A revoke turns it into the keyword it takes, ROUTINE for both routine kinds; a type's grants are read only.",
  }),
  args: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'identity arguments of a routine, which is what tells two of the same name apart',
    }),
  ),
}).annotate({ identifier: 'AclObject' })

export type AclObject = Schema.Schema.Type<typeof AclObjectSchema>

export const AclChangeRevokeSchema = Schema.Struct({
  type: Schema.Literal('revoke'),
  role: Schema.String.annotate({
    description: 'a data table role of the instance, other than admin',
  }),
  privileges: Schema.Array(Schema.String),
  scope: AclGrantScopeSchema,
  objects: Schema.optionalKey(
    Schema.Array(AclObjectSchema).annotate({
      description:
        'objects inside the target the revoke covers, empty for the target itself. Only with the target scope; a revoke on all objects of a kind is refused, since it cannot say which grants it takes back.',
    }),
  ),
}).annotate({ identifier: 'AclChangeRevoke' })

export type AclChangeRevoke = Schema.Schema.Type<typeof AclChangeRevokeSchema>

export const AclChangeSchema = Schema.Union([
  (() => {
    const M0 = AclChangeSetOwnerSchema
    const M1 = Schema.Struct({ type: Schema.Literal('set_owner') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = AclChangeGrantSchema
    const M1 = Schema.Struct({ type: Schema.Literal('grant') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = AclChangeRevokeSchema
    const M1 = Schema.Struct({ type: Schema.Literal('revoke') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
])
  .annotate({ description: 'one change to plan or apply' })
  .annotate({ identifier: 'AclChange' })

export type AclChange = Schema.Schema.Type<typeof AclChangeSchema>

export const AclChangeRequestSchema = Schema.Struct({
  target: AclTargetSchema,
  change: AclChangeSchema,
  statements: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The statements the plan showed. Required to apply, which plans again and refuses if the result differs.',
    }),
  ),
}).annotate({ identifier: 'AclChangeRequest' })

export type AclChangeRequest = Schema.Schema.Type<typeof AclChangeRequestSchema>

export const AclPlanSchema = Schema.Struct({
  statements: Schema.Array(Schema.String),
  warnings: Schema.Array(Schema.String),
}).annotate({ identifier: 'AclPlan' })

export type AclPlan = Schema.Schema.Type<typeof AclPlanSchema>

export const AclSourceSchema = Schema.Struct({
  role: Schema.String,
  privileges: Schema.Array(Schema.String).annotate({
    description:
      "what role gave of the grant's privileges. A revoke is held back only by a source out of reach that gave some of what it takes back.",
  }),
  reachable: Schema.Boolean.annotate({
    description:
      "whether the data table's connection can take back what role gave. On an object that is the owner, when the connection acts for the owner, and otherwise the connection itself; for a default privilege, a creating role the connection acts for. What a source out of reach gave is not revocable from here; privileges only other sources gave still are.",
  }),
}).annotate({ identifier: 'AclSource' })

export type AclSource = Schema.Schema.Type<typeof AclSourceSchema>

export const AclGrantSchema = Schema.Struct({
  grantee: Schema.String,
  privileges: Schema.Array(Schema.String),
  object: Schema.optionalKey(AclObjectSchema),
  future: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "set for a default privilege, naming the kind of object it covers (TABLES, SEQUENCES, FUNCTIONS, TYPES, or SCHEMAS). On a schema, the defaults set in that schema; on the database, the ones set database-wide, which apply in every schema and which no schema's own defaults take back.",
    }),
  ),
  sources: Schema.Array(AclSourceSchema).annotate({
    description:
      "the roles the grant comes from, each once — who granted it, or for a default privilege the role whose future objects it covers. A revoke of some of the grant's privileges takes them back from every source that gave them.",
  }),
}).annotate({ identifier: 'AclGrant' })

export type AclGrant = Schema.Schema.Type<typeof AclGrantSchema>

export const DatatableAclInfoSchema = Schema.Struct({
  owner: Schema.String,
  roles: Schema.Array(Schema.String).annotate({
    description: 'the roles a change may name; empty unless the caller may change anything',
  }),
  editable: Schema.Boolean.annotate({
    description: 'whether the caller may plan and apply changes',
  }),
  clone: Schema.Boolean.annotate({
    description: 'whether this is a clone, whose grants stay as they were copied',
  }),
  supports_maintain: Schema.Boolean.annotate({
    description: 'whether the server is Postgres 17+, which added the MAINTAIN table privilege',
  }),
  dbname: Schema.String.annotate({ description: 'the database the target lives in' }),
  grants: Schema.Array(AclGrantSchema),
  children: Schema.Array(Schema.String).annotate({
    description: "a database's schemas, or a schema's tables",
  }),
}).annotate({ identifier: 'DatatableAclInfo' })

export type DatatableAclInfo = Schema.Schema.Type<typeof DatatableAclInfoSchema>

export const CustomInstanceDbSchema = Schema.Struct({
  logs: CustomInstanceDbLogsSchema,
  success: Schema.Boolean.annotate({
    description: 'Whether the operation completed successfully',
    jsonSchemaExamples: [true],
  }),
  error: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Error message if the operation failed',
      jsonSchemaExamples: ['Connection timeout'],
    }),
  ),
  tag: Schema.optionalKey(CustomInstanceDbTagSchema),
  used_by_workspaces: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "Workspaces that reference this database through a ducklake catalog or a datatable database of the kind being listed — 'instance' for the instance databases endpoint, 'external_instance' for the external cluster one. Computed at request time, not persisted, and only returned to superadmins.",
    }),
  ),
  workspace_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The workspace a member created this database for as a fork copy. Only that workspace can import into it or point a fork at it.',
    }),
  ),
}).annotate({ identifier: 'CustomInstanceDb' })

export type CustomInstanceDb = Schema.Schema.Type<typeof CustomInstanceDbSchema>

export const NewSqsTriggerSchema = Schema.Struct({
  queue_url: Schema.String.annotate({
    description: 'The full URL of the AWS SQS queue to poll for messages',
  }),
  aws_auth_resource_type: AwsAuthResourceTypeSchema.annotate({
    description:
      "Authentication type - 'credentials' for access key/secret, 'oidc' for OpenID Connect",
  }),
  aws_resource_path: Schema.String.annotate({
    description: 'Path to the AWS resource containing credentials or OIDC configuration',
  }),
  message_attributes: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description: 'Array of SQS message attribute names to include with each message',
    }),
  ),
  path: Schema.String.annotate({
    description:
      'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
  }),
  script_path: Schema.String.annotate({
    description: 'Path to the script or flow to execute when a message is received',
  }),
  is_flow: Schema.Boolean.annotate({
    description: 'True if script_path points to a flow, false if it points to a script',
  }),
  mode: Schema.optionalKey(TriggerModeSchema),
  error_handler_path: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
    }),
  ),
  error_handler_args: Schema.optionalKey(
    ScriptArgsSchema.annotate({ description: 'Arguments to pass to the error handler' }),
  ),
  retry: Schema.optionalKey(
    RetrySchema.annotate({ description: 'Retry configuration for failed executions' }),
  ),
  permissioned_as: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
    }),
  ),
  preserve_permissioned_as: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
    }),
  ),
  labels: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: 'NewSqsTrigger' })

export type NewSqsTrigger = Schema.Schema.Type<typeof NewSqsTriggerSchema>

export const EditSqsTriggerSchema = Schema.StructWithRest(
  Schema.Struct({
    queue_url: Schema.String.annotate({
      description: 'The full URL of the AWS SQS queue to poll for messages',
    }),
    aws_auth_resource_type: AwsAuthResourceTypeSchema.annotate({
      description:
        "Authentication type - 'credentials' for access key/secret, 'oidc' for OpenID Connect",
    }),
    aws_resource_path: Schema.String.annotate({
      description: 'Path to the AWS resource containing credentials or OIDC configuration',
    }),
    message_attributes: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description: 'Array of SQS message attribute names to include with each message',
      }),
    ),
    path: Schema.String.annotate({
      description:
        'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
    }),
    script_path: Schema.String.annotate({
      description: 'Path to the script or flow to execute when a message is received',
    }),
    is_flow: Schema.Boolean.annotate({
      description: 'True if script_path points to a flow, false if it points to a script',
    }),
    mode: Schema.optionalKey(TriggerModeSchema),
    error_handler_path: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
      }),
    ),
    error_handler_args: Schema.optionalKey(
      ScriptArgsSchema.annotate({ description: 'Arguments to pass to the error handler' }),
    ),
    retry: Schema.optionalKey(
      RetrySchema.annotate({ description: 'Retry configuration for failed executions' }),
    ),
    permissioned_as: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
      }),
    ),
    preserve_permissioned_as: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
      }),
    ),
    labels: Schema.optionalKey(Schema.Array(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => ['enabled'].every((key) => key in input)))
  .annotate({ identifier: 'EditSqsTrigger' })

export type EditSqsTrigger = Schema.Schema.Type<typeof EditSqsTriggerSchema>

export const SlotSchema = Schema.Struct({ name: Schema.optionalKey(Schema.String) }).annotate({
  identifier: 'Slot',
})

export type Slot = Schema.Schema.Type<typeof SlotSchema>

export const SlotListSchema = Schema.Struct({
  slot_name: Schema.optionalKey(Schema.String),
  active: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'SlotList' })

export type SlotList = Schema.Schema.Type<typeof SlotListSchema>

export const TableToTrackSchema = Schema.Array(
  Schema.Struct({
    table_name: Schema.String,
    columns_name: Schema.optionalKey(Schema.Array(Schema.String)),
    where_clause: Schema.optionalKey(Schema.String),
  }),
).annotate({ identifier: 'TableToTrack' })

export type TableToTrack = Schema.Schema.Type<typeof TableToTrackSchema>

export const RelationsSchema = Schema.Struct({
  schema_name: Schema.String,
  table_to_track: TableToTrackSchema,
}).annotate({ identifier: 'Relations' })

export type Relations = Schema.Schema.Type<typeof RelationsSchema>

export const PublicationDataSchema = Schema.Struct({
  table_to_track: Schema.optionalKey(Schema.Array(RelationsSchema)),
  transaction_to_track: Schema.Array(Schema.String),
}).annotate({ identifier: 'PublicationData' })

export type PublicationData = Schema.Schema.Type<typeof PublicationDataSchema>

export const LanguageSchema = Schema.Literal('Typescript').annotate({ identifier: 'Language' })

export type Language = Schema.Schema.Type<typeof LanguageSchema>

export const TemplateScriptSchema = Schema.Struct({
  postgres_resource_path: Schema.String,
  relations: Schema.Array(RelationsSchema),
  language: LanguageSchema,
}).annotate({ identifier: 'TemplateScript' })

export type TemplateScript = Schema.Schema.Type<typeof TemplateScriptSchema>

export const PostgresTriggerSchema = TriggerExtraPropertySchema

export type PostgresTrigger = Schema.Schema.Type<typeof PostgresTriggerSchema>

export const NewPostgresTriggerSchema = Schema.StructWithRest(
  Schema.Struct({
    replication_slot_name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Name of the PostgreSQL logical replication slot to use',
      }),
    ),
    publication_name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Name of the PostgreSQL publication to subscribe to for change data capture',
      }),
    ),
    path: Schema.String.annotate({
      description:
        'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
    }),
    script_path: Schema.String.annotate({
      description: 'Path to the script or flow to execute when database changes are detected',
    }),
    is_flow: Schema.Boolean.annotate({
      description: 'True if script_path points to a flow, false if it points to a script',
    }),
    mode: Schema.optionalKey(TriggerModeSchema),
    postgres_resource_path: Schema.String.annotate({
      description: 'Path to the PostgreSQL resource containing connection configuration',
    }),
    publication: Schema.optionalKey(
      PublicationDataSchema.annotate({
        description: 'Configuration for creating/managing the publication (tables, operations)',
      }),
    ),
    error_handler_path: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
      }),
    ),
    error_handler_args: Schema.optionalKey(
      ScriptArgsSchema.annotate({ description: 'Arguments to pass to the error handler' }),
    ),
    retry: Schema.optionalKey(
      RetrySchema.annotate({ description: 'Retry configuration for failed executions' }),
    ),
    permissioned_as: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
      }),
    ),
    preserve_permissioned_as: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
      }),
    ),
    labels: Schema.optionalKey(Schema.Array(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => ['enabled'].every((key) => key in input)))
  .annotate({ identifier: 'NewPostgresTrigger' })

export type NewPostgresTrigger = Schema.Schema.Type<typeof NewPostgresTriggerSchema>

export const EditPostgresTriggerSchema = Schema.StructWithRest(
  Schema.Struct({
    replication_slot_name: Schema.String.annotate({
      description: 'Name of the PostgreSQL logical replication slot to use',
    }),
    publication_name: Schema.String.annotate({
      description: 'Name of the PostgreSQL publication to subscribe to for change data capture',
    }),
    path: Schema.String.annotate({
      description:
        'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
    }),
    script_path: Schema.String.annotate({
      description: 'Path to the script or flow to execute when database changes are detected',
    }),
    is_flow: Schema.Boolean.annotate({
      description: 'True if script_path points to a flow, false if it points to a script',
    }),
    mode: Schema.optionalKey(TriggerModeSchema),
    postgres_resource_path: Schema.String.annotate({
      description: 'Path to the PostgreSQL resource containing connection configuration',
    }),
    publication: Schema.optionalKey(
      PublicationDataSchema.annotate({
        description: 'Configuration for creating/managing the publication (tables, operations)',
      }),
    ),
    error_handler_path: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
      }),
    ),
    error_handler_args: Schema.optionalKey(
      ScriptArgsSchema.annotate({ description: 'Arguments to pass to the error handler' }),
    ),
    retry: Schema.optionalKey(
      RetrySchema.annotate({ description: 'Retry configuration for failed executions' }),
    ),
    permissioned_as: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
      }),
    ),
    preserve_permissioned_as: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
      }),
    ),
    labels: Schema.optionalKey(Schema.Array(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => ['enabled'].every((key) => key in input)))
  .annotate({ identifier: 'EditPostgresTrigger' })

export type EditPostgresTrigger = Schema.Schema.Type<typeof EditPostgresTriggerSchema>

export const KafkaTriggerSchema = TriggerExtraPropertySchema

export type KafkaTrigger = Schema.Schema.Type<typeof KafkaTriggerSchema>

export const NewKafkaTriggerSchema = Schema.Struct({
  path: Schema.String.annotate({
    description:
      'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
  }),
  script_path: Schema.String.annotate({
    description: 'Path to the script or flow to execute when a message is received',
  }),
  is_flow: Schema.Boolean.annotate({
    description: 'True if script_path points to a flow, false if it points to a script',
  }),
  kafka_resource_path: Schema.String.annotate({
    description: 'Path to the Kafka resource containing connection configuration',
  }),
  group_id: Schema.String.annotate({ description: 'Kafka consumer group ID for this trigger' }),
  topics: Schema.Array(Schema.String).annotate({
    description: 'Array of Kafka topic names to subscribe to',
  }),
  filters: Schema.Array(TriggerFilterSchema).annotate({
    description:
      'Filters to match incoming messages (only matching messages trigger the script). Each entry is either a leaf `{key, value}` (top-level field) or `{path, value}` (dotted path into nested objects), or a group `{any_of: [...]}` / `{all_of: [...]}` / `{none_of: [...]}` nesting more entries. Entries at the top level are combined with `filter_logic`.',
  }),
  filter_logic: Schema.Literals(['and', 'or'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('and')))
    .annotate({
      description:
        "Logic to apply when evaluating the top-level filters. 'and' requires all of them to match, 'or' requires any of them to match. Nested `any_of`/`all_of`/`none_of` groups carry their own logic.",
    }),
  run_on_filter_error: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Whether a message the filters cannot read (not UTF-8, or not JSON) still runs the target, as if the trigger had no filters. A preprocessor then finds the reason in `event.filter_error`. When false, such a message is skipped.',
  }),
  auto_offset_reset: Schema.Literals(['latest', 'earliest'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('latest')))
    .annotate({
      description: 'Initial offset behavior when consumer group has no committed offset.',
    }),
  auto_commit: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description:
      'When true (default), offsets are committed automatically after receiving each message. When false, you must manually commit offsets using the commit_offsets endpoint.',
  }),
  mode: Schema.optionalKey(TriggerModeSchema),
  error_handler_path: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
    }),
  ),
  error_handler_args: Schema.optionalKey(
    ScriptArgsSchema.annotate({ description: 'Arguments to pass to the error handler' }),
  ),
  retry: Schema.optionalKey(
    RetrySchema.annotate({ description: 'Retry configuration for failed executions' }),
  ),
  permissioned_as: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
    }),
  ),
  preserve_permissioned_as: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
    }),
  ),
  labels: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: 'NewKafkaTrigger' })

export type NewKafkaTrigger = Schema.Schema.Type<typeof NewKafkaTriggerSchema>

export const EditKafkaTriggerSchema = Schema.Struct({
  kafka_resource_path: Schema.String.annotate({
    description: 'Path to the Kafka resource containing connection configuration',
  }),
  group_id: Schema.String.annotate({ description: 'Kafka consumer group ID for this trigger' }),
  topics: Schema.Array(Schema.String).annotate({
    description: 'Array of Kafka topic names to subscribe to',
  }),
  filters: Schema.Array(TriggerFilterSchema).annotate({
    description:
      'Filters to match incoming messages (only matching messages trigger the script). Each entry is either a leaf `{key, value}` (top-level field) or `{path, value}` (dotted path into nested objects), or a group `{any_of: [...]}` / `{all_of: [...]}` / `{none_of: [...]}` nesting more entries. Entries at the top level are combined with `filter_logic`.',
  }),
  filter_logic: Schema.Literals(['and', 'or'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('and')))
    .annotate({
      description:
        "Logic to apply when evaluating the top-level filters. 'and' requires all of them to match, 'or' requires any of them to match. Nested `any_of`/`all_of`/`none_of` groups carry their own logic.",
    }),
  run_on_filter_error: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Whether a message the filters cannot read (not UTF-8, or not JSON) still runs the target, as if the trigger had no filters. A preprocessor then finds the reason in `event.filter_error`. When false, such a message is skipped.',
  }),
  auto_offset_reset: Schema.Literals(['latest', 'earliest'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('latest')))
    .annotate({
      description: 'Initial offset behavior when consumer group has no committed offset.',
    }),
  auto_commit: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description:
      'When true (default), offsets are committed automatically after receiving each message. When false, you must manually commit offsets using the commit_offsets endpoint.',
  }),
  path: Schema.String.annotate({
    description:
      'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
  }),
  script_path: Schema.String.annotate({
    description: 'Path to the script or flow to execute when a message is received',
  }),
  is_flow: Schema.Boolean.annotate({
    description: 'True if script_path points to a flow, false if it points to a script',
  }),
  error_handler_path: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
    }),
  ),
  error_handler_args: Schema.optionalKey(
    ScriptArgsSchema.annotate({ description: 'Arguments to pass to the error handler' }),
  ),
  retry: Schema.optionalKey(
    RetrySchema.annotate({ description: 'Retry configuration for failed executions' }),
  ),
  permissioned_as: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
    }),
  ),
  preserve_permissioned_as: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
    }),
  ),
  labels: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: 'EditKafkaTrigger' })

export type EditKafkaTrigger = Schema.Schema.Type<typeof EditKafkaTriggerSchema>

export const NatsTriggerSchema = TriggerExtraPropertySchema

export type NatsTrigger = Schema.Schema.Type<typeof NatsTriggerSchema>

export const NewNatsTriggerSchema = Schema.Struct({
  path: Schema.String.annotate({
    description:
      'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
  }),
  script_path: Schema.String.annotate({
    description: 'Path to the script or flow to execute when a message is received',
  }),
  is_flow: Schema.Boolean.annotate({
    description: 'True if script_path points to a flow, false if it points to a script',
  }),
  nats_resource_path: Schema.String.annotate({
    description: 'Path to the NATS resource containing connection configuration',
  }),
  use_jetstream: Schema.Boolean.annotate({
    description: 'If true, uses NATS JetStream for durable message delivery',
  }),
  stream_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'JetStream stream name (required when use_jetstream is true)',
    }),
  ),
  consumer_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'JetStream consumer name (required when use_jetstream is true)',
    }),
  ),
  subjects: Schema.Array(Schema.String).annotate({
    description: 'Array of NATS subjects to subscribe to',
  }),
  mode: Schema.optionalKey(TriggerModeSchema),
  error_handler_path: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
    }),
  ),
  error_handler_args: Schema.optionalKey(
    ScriptArgsSchema.annotate({ description: 'Arguments to pass to the error handler' }),
  ),
  retry: Schema.optionalKey(
    RetrySchema.annotate({ description: 'Retry configuration for failed executions' }),
  ),
  permissioned_as: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
    }),
  ),
  preserve_permissioned_as: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
    }),
  ),
  labels: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: 'NewNatsTrigger' })

export type NewNatsTrigger = Schema.Schema.Type<typeof NewNatsTriggerSchema>

export const EditNatsTriggerSchema = Schema.Struct({
  nats_resource_path: Schema.String.annotate({
    description: 'Path to the NATS resource containing connection configuration',
  }),
  use_jetstream: Schema.Boolean.annotate({
    description: 'If true, uses NATS JetStream for durable message delivery',
  }),
  stream_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'JetStream stream name (required when use_jetstream is true)',
    }),
  ),
  consumer_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'JetStream consumer name (required when use_jetstream is true)',
    }),
  ),
  subjects: Schema.Array(Schema.String).annotate({
    description: 'Array of NATS subjects to subscribe to',
  }),
  path: Schema.String.annotate({
    description:
      'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
  }),
  script_path: Schema.String.annotate({
    description: 'Path to the script or flow to execute when a message is received',
  }),
  is_flow: Schema.Boolean.annotate({
    description: 'True if script_path points to a flow, false if it points to a script',
  }),
  error_handler_path: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
    }),
  ),
  error_handler_args: Schema.optionalKey(
    ScriptArgsSchema.annotate({ description: 'Arguments to pass to the error handler' }),
  ),
  retry: Schema.optionalKey(
    RetrySchema.annotate({ description: 'Retry configuration for failed executions' }),
  ),
  permissioned_as: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
    }),
  ),
  preserve_permissioned_as: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
    }),
  ),
  labels: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: 'EditNatsTrigger' })

export type EditNatsTrigger = Schema.Schema.Type<typeof EditNatsTriggerSchema>

export const EmailTriggerSchema = TriggerExtraPropertySchema

export type EmailTrigger = Schema.Schema.Type<typeof EmailTriggerSchema>

export const NewEmailTriggerSchema = Schema.Struct({
  path: Schema.String,
  script_path: Schema.String,
  local_part: Schema.String,
  workspaced_local_part: Schema.optionalKey(Schema.Boolean),
  is_flow: Schema.Boolean,
  error_handler_path: Schema.optionalKey(Schema.String),
  error_handler_args: Schema.optionalKey(ScriptArgsSchema),
  retry: Schema.optionalKey(RetrySchema),
  mode: Schema.optionalKey(TriggerModeSchema),
  permissioned_as: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
    }),
  ),
  preserve_permissioned_as: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
    }),
  ),
  labels: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: 'NewEmailTrigger' })

export type NewEmailTrigger = Schema.Schema.Type<typeof NewEmailTriggerSchema>

export const EditEmailTriggerSchema = Schema.Struct({
  path: Schema.String,
  script_path: Schema.String,
  local_part: Schema.optionalKey(Schema.String),
  workspaced_local_part: Schema.optionalKey(Schema.Boolean),
  is_flow: Schema.Boolean,
  error_handler_path: Schema.optionalKey(Schema.String),
  error_handler_args: Schema.optionalKey(ScriptArgsSchema),
  retry: Schema.optionalKey(RetrySchema),
  permissioned_as: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
    }),
  ),
  preserve_permissioned_as: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
    }),
  ),
  labels: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: 'EditEmailTrigger' })

export type EditEmailTrigger = Schema.Schema.Type<typeof EditEmailTriggerSchema>

export const AccessReasonSchema = Schema.Struct({
  type: Schema.Literals(['own', 'group_path', 'user', 'group', 'folder']),
  group: Schema.optionalKey(Schema.String),
  folder: Schema.optionalKey(Schema.String),
  write: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'AccessReason' })

export type AccessReason = Schema.Schema.Type<typeof AccessReasonSchema>

export const PrincipalAccessSchema = Schema.Struct({
  principal: Schema.String,
  is_admin: Schema.Boolean,
  groups: Schema.Array(Schema.String),
  folders: Schema.Array(
    Schema.Struct({
      name: Schema.String,
      write: Schema.Boolean,
      owner: Schema.Boolean,
      via: Schema.Array(Schema.String).annotate({
        description: 'the `u/<user>` or `g/<group>` grants on the folder that reach the principal',
      }),
    }),
  ),
  items: Schema.Array(
    Schema.Struct({
      kind: Schema.String,
      path: Schema.String,
      write: Schema.Boolean,
      reasons: Schema.Array(AccessReasonSchema),
    }),
  ),
}).annotate({ identifier: 'PrincipalAccess' })

export type PrincipalAccess = Schema.Schema.Type<typeof PrincipalAccessSchema>

export const GroupSchema = Schema.Struct({
  name: Schema.String,
  summary: Schema.optionalKey(Schema.String),
  members: Schema.optionalKey(Schema.Array(Schema.String)),
  extra_perms: Schema.optionalKey(Schema.Record(Schema.String, Schema.Boolean)),
}).annotate({ identifier: 'Group' })

export type Group = Schema.Schema.Type<typeof GroupSchema>

export const InstanceGroupSchema = Schema.Struct({
  name: Schema.String,
  summary: Schema.optionalKey(Schema.String),
  emails: Schema.optionalKey(Schema.Array(Schema.String)),
  instance_role: Schema.optionalKey(Schema.NullOr(Schema.Literals(['superadmin', 'devops']))),
  external_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'IdP group this group is linked to; its membership then follows the SSO groups claim',
    }),
  ),
  scim_managed: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Provisioned by SCIM, which then owns external_id' }),
  ),
}).annotate({ identifier: 'InstanceGroup' })

export type InstanceGroup = Schema.Schema.Type<typeof InstanceGroupSchema>

export const WorkspaceInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    workspace_id: Schema.optionalKey(Schema.String),
    workspace_name: Schema.optionalKey(Schema.String),
    role: Schema.optionalKey(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => ['name'].every((key) => key in input)))
  .annotate({ identifier: 'WorkspaceInfo' })

export type WorkspaceInfo = Schema.Schema.Type<typeof WorkspaceInfoSchema>

export const InstanceGroupWithWorkspacesSchema = Schema.Struct({
  name: Schema.String,
  summary: Schema.optionalKey(Schema.String),
  emails: Schema.optionalKey(Schema.Array(Schema.String)),
  instance_role: Schema.optionalKey(Schema.NullOr(Schema.Literals(['superadmin', 'devops']))),
  external_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'IdP group this group is linked to; its membership then follows the SSO groups claim',
    }),
  ),
  scim_managed: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Provisioned by SCIM, which then owns external_id' }),
  ),
  workspaces: Schema.optionalKey(Schema.Array(WorkspaceInfoSchema)),
}).annotate({ identifier: 'InstanceGroupWithWorkspaces' })

export type InstanceGroupWithWorkspaces = Schema.Schema.Type<
  typeof InstanceGroupWithWorkspacesSchema
>

export const FolderDefaultPermissionedAsSchema = Schema.Array(
  Schema.Struct({
    path_glob: Schema.String.annotate({
      description:
        'Glob pattern evaluated against the item path *relative* to the folder root (e.g. "jobs/**" matches every item whose full path is `f/<folder>/jobs/...`). Supports `*`, `**`, `?`, `[abc]`, `{a,b}`.\n',
    }),
    permissioned_as: Schema.String.annotate({
      description:
        'Target identity the matched item should be permissioned as. Must be `u/<username>`, `g/<groupname>`, or an email that exists in this workspace.\n',
    }),
  }),
)
  .annotate({
    description:
      'Ordered list of rules applied at create-time when admins or `wm_deployers` members deploy items in this folder. The first rule whose `path_glob` matches the item path (relative to the folder root) wins, and its `permissioned_as` is used as the default.\n',
  })
  .annotate({ identifier: 'FolderDefaultPermissionedAs' })

export type FolderDefaultPermissionedAs = Schema.Schema.Type<
  typeof FolderDefaultPermissionedAsSchema
>

export const FolderSchema = Schema.Struct({
  name: Schema.String,
  display_name: Schema.optionalKey(Schema.String),
  owners: Schema.Array(Schema.String),
  extra_perms: Schema.Record(Schema.String, Schema.Boolean),
  summary: Schema.optionalKey(Schema.String),
  created_by: Schema.optionalKey(Schema.String),
  edited_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  default_permissioned_as: Schema.optionalKey(FolderDefaultPermissionedAsSchema),
  labels: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Labels set on the folder. Items inside the folder inherit them, exposed as `inherited_labels` on scripts and flows and stamped into job labels at run time.\n',
    }),
  ),
}).annotate({ identifier: 'Folder' })

export type Folder = Schema.Schema.Type<typeof FolderSchema>

export const RunnableStatsSchema = Schema.Struct({
  workspace_id: Schema.String,
  runnable_path: Schema.String.annotate({
    description:
      'path of the script or flow step; `<adhoc>` gathers previews and other runs without a stable path',
  }),
  worker_group: Schema.String,
  job_count: Schema.Number.check(Schema.isInt()),
  total_duration_ms: Schema.Number.check(Schema.isInt()),
  max_memory_peak: Schema.Number.check(Schema.isInt()).annotate({
    description: 'highest peak memory of a job, in kB',
  }),
  sum_memory_peak: Schema.Number.check(Schema.isInt()).annotate({
    description: 'sum of the peak memory of the jobs that have one, in kB',
  }),
  memory_sample_count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'number of jobs that have a peak memory reading',
  }),
  total_cpu_ms: Schema.Number.check(Schema.isInt()),
})
  .annotate({
    description:
      "Resource usage of the jobs of one runnable on one worker group. Memory and CPU are only known for jobs run as a subprocess; memory is the peak of the job's main process.\n",
  })
  .annotate({ identifier: 'RunnableStats' })

export type RunnableStats = Schema.Schema.Type<typeof RunnableStatsSchema>

export const WorkerJobCountsSchema = Schema.Struct({
  executed: Schema.Number.check(Schema.isInt()),
  failed: Schema.Number.check(Schema.isInt()),
}).annotate({ identifier: 'WorkerJobCounts' })

export type WorkerJobCounts = Schema.Schema.Type<typeof WorkerJobCountsSchema>

export const WorkerPingSchema = Schema.StructWithRest(
  Schema.Struct({
    worker: Schema.String,
    worker_instance: Schema.String,
    last_ping: Schema.optionalKey(Schema.Number),
    started_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    ip: Schema.String,
    jobs_executed: Schema.Number.check(Schema.isInt()),
    custom_tags: Schema.optionalKey(Schema.Array(Schema.String)),
    worker_group: Schema.String,
    wm_version: Schema.String,
    last_job_id: Schema.optionalKey(Schema.String),
    last_job_workspace_id: Schema.optionalKey(Schema.String),
    occupancy_rate: Schema.optionalKey(Schema.Number),
    occupancy_rate_15s: Schema.optionalKey(Schema.Number),
    occupancy_rate_5m: Schema.optionalKey(Schema.Number),
    occupancy_rate_30m: Schema.optionalKey(Schema.Number),
    memory: Schema.optionalKey(Schema.Number),
    vcpus: Schema.optionalKey(Schema.Number),
    memory_usage: Schema.optionalKey(Schema.Number),
    wm_memory_usage: Schema.optionalKey(Schema.Number),
    job_isolation: Schema.optionalKey(Schema.String),
    native_mode: Schema.optionalKey(Schema.Boolean),
    draining: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'the worker received its shutdown signal and exits once its current job is done',
      }),
    ),
    job_stats: Schema.optionalKey(
      Schema.Struct({
        total: WorkerJobCountsSchema,
        last_24h: WorkerJobCountsSchema,
        last_100: WorkerJobCountsSchema,
      }).annotate({
        description:
          "script and flow-step jobs this worker ran and how many of them failed, over its whole life, the last 24 hours and its last 100 jobs. A flow's own outcome is not counted, since its failure is that of a step already counted on the worker that ran it. Canceled jobs count as executed, not failed.",
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => ['ping_at'].every((key) => key in input)))
  .annotate({ identifier: 'WorkerPing' })

export type WorkerPing = Schema.Schema.Type<typeof WorkerPingSchema>

export const OperatorSettingsSchema = Schema.NullOr(
  Schema.Struct({
    runs: Schema.Boolean.annotate({ description: 'Whether operators can view runs' }),
    schedules: Schema.Boolean.annotate({ description: 'Whether operators can view schedules' }),
    resources: Schema.Boolean.annotate({ description: 'Whether operators can view resources' }),
    variables: Schema.Boolean.annotate({ description: 'Whether operators can view variables' }),
    assets: Schema.Boolean.annotate({ description: 'Whether operators can view assets' }),
    audit_logs: Schema.Boolean.annotate({ description: 'Whether operators can view audit logs' }),
    triggers: Schema.Boolean.annotate({ description: 'Whether operators can view triggers' }),
    groups: Schema.Boolean.annotate({ description: 'Whether operators can view groups page' }),
    folders: Schema.Boolean.annotate({ description: 'Whether operators can view folders page' }),
    workers: Schema.Boolean.annotate({ description: 'Whether operators can view workers page' }),
    builder_flows: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Whether operators can compose flows out of existing runnables (consumes a full seat). Omitting the field leaves the stored value unchanged.',
      }),
    ),
    builder_apps: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Whether operators can compose full-code apps out of existing runnables (consumes a full seat). Omitting the field leaves the stored value unchanged.',
      }),
    ),
    manage_schedules: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Whether operators can create, edit and delete schedules. Granted unless withdrawn; omitting the field leaves the stored value unchanged.',
      }),
    ),
    manage_triggers: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Whether operators can create, edit and delete triggers. Granted unless withdrawn; omitting the field leaves the stored value unchanged.',
      }),
    ),
  }),
).annotate({ identifier: 'OperatorSettings' })

export type OperatorSettings = Schema.Schema.Type<typeof OperatorSettingsSchema>

export const AuthorLevelSchema = Schema.Literals(['none', 'compose', 'full'])
  .annotate({
    description:
      "How much of a kind of runnable a role may author. `compose` assembles already-deployed runnables with no code of one's own.",
  })
  .annotate({ identifier: 'AuthorLevel' })

export type AuthorLevel = Schema.Schema.Type<typeof AuthorLevelSchema>

export const RoleVisibilitySchema = Schema.Struct({
  runs: Schema.Boolean,
  schedules: Schema.Boolean,
  resources: Schema.Boolean,
  variables: Schema.Boolean,
  assets: Schema.Boolean,
  triggers: Schema.Boolean,
  audit_logs: Schema.Boolean,
  groups: Schema.Boolean,
  folders: Schema.Boolean,
  workers: Schema.Boolean,
})
  .annotate({ description: 'Pages a role sees. Not enforced.' })
  .annotate({ identifier: 'RoleVisibility' })

export type RoleVisibility = Schema.Schema.Type<typeof RoleVisibilitySchema>

export const RoleCapabilitiesSchema = Schema.Struct({
  code: Schema.Boolean.annotate({
    description:
      "Author scripts and run code of one's own (previews, dependency jobs, dynamic selects, resolving jobs, data table migrations). Required by `full` flows or apps. Previews also need `run`.",
  }),
  flows: AuthorLevelSchema,
  apps: AuthorLevelSchema,
  manage_schedules: Schema.Boolean,
  manage_triggers: Schema.Boolean,
  run: Schema.Boolean.annotate({
    description:
      'Start runs of scripts, flows and AI agents (by path, hash or version, restarts, previews, MCP run tools). Without it a role is view-only. Schedules and triggers keep their own rights; resuming a suspended step is not a run.',
  }),
  fork: Schema.Boolean.annotate({ description: 'Fork the workspace.' }),
  visibility: RoleVisibilitySchema,
}).annotate({ identifier: 'RoleCapabilities' })

export type RoleCapabilities = Schema.Schema.Type<typeof RoleCapabilitiesSchema>

export const UserWorkspaceListSchema = Schema.Struct({
  email: Schema.String,
  workspaces: Schema.Array(
    Schema.Struct({
      id: Schema.String,
      name: Schema.String,
      username: Schema.String,
      color: Schema.String,
      operator_settings: Schema.optionalKey(OperatorSettingsSchema),
      parent_workspace_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
      is_dev_workspace: Schema.Boolean,
      dev_workspace_label: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            "Environment label of the dev workspace, e.g. 'dev' or 'staging'; null defaults to 'dev'",
        }),
      ),
      created_by: Schema.optionalKey(Schema.NullOr(Schema.String)),
      disabled: Schema.Boolean,
      is_service_account: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Whether this membership is a service account.' }),
      ),
      role: Schema.String.annotate({ description: "The member's workspace role." }),
      capabilities: RoleCapabilitiesSchema,
    }),
  ),
}).annotate({ identifier: 'UserWorkspaceList' })

export type UserWorkspaceList = Schema.Schema.Type<typeof UserWorkspaceListSchema>

export const WorkspaceWebhookEventTypeSchema = Schema.Literals([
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
  .annotate({ description: 'the `type` of a workspace webhook message' })
  .annotate({ identifier: 'WorkspaceWebhookEventType' })

export type WorkspaceWebhookEventType = Schema.Schema.Type<typeof WorkspaceWebhookEventTypeSchema>

export const CreateWorkspaceSchema = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
  username: Schema.optionalKey(Schema.String),
  color: Schema.optionalKey(Schema.String),
  error_handler_fallback_to_instance_alerts: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Report failed jobs to the instance critical alert channels when no workspace error handler is set. Not available on cloud or on fork workspaces.',
  }),
}).annotate({ identifier: 'CreateWorkspace' })

export type CreateWorkspace = Schema.Schema.Type<typeof CreateWorkspaceSchema>

export const CreateWorkspaceForkSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    name: Schema.String,
    color: Schema.optionalKey(Schema.String),
    forked_datatables: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          name: Schema.String.annotate({ description: 'Datatable name' }),
          new_dbname: Schema.String.annotate({ description: 'New database name for the fork' }),
          fork_behavior: Schema.optionalKey(
            Schema.Literals(['schema_only', 'schema_and_data']).annotate({
              description:
                'What the fork request copies into `new_dbname`, which it creates — with the owners and grants of a data table under roles. This server refuses an entry without it; servers predating it expect `new_dbname` created and filled beforehand.',
            }),
          ),
        }),
      ),
    ),
    shared_ducklakes: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          "Lake names the fork SHARES with the parent (reads and writes the parent's lake directly). Every lake not listed gets the default isolated fork namespace with read-defer to the parent.",
      }),
    ),
    shared_storages: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          "Workspace storages the fork SHARES with the parent (`_default_` for the primary one): it reads and writes the parent's objects directly. Every storage not listed is isolated: the fork writes under its own prefix and reads through to the parent's objects.",
      }),
    ),
    is_dev_workspace: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Create the fork as a persistent dev workspace (id not required to carry the wm-fork- prefix; at most one per parent)',
      }),
    ),
    lock_prod_deploy: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'When creating a dev workspace, lock the parent (prod) against direct deployment',
      }),
    ),
    lock_prod_forking: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'When creating a dev workspace, prevent forking the parent (prod)',
      }),
    ),
    copy_members: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Copy the parent's members (users + group memberships) into the fork so the team can work in it",
      }),
    ),
    dev_workspace_label: Schema.optionalKey(
      Schema.Literals([
        'dev',
        'qa',
        'test',
        'uat',
        'staging',
        'demo',
        'sandbox',
        'preprod',
      ]).annotate({
        description:
          "Environment label for the dev workspace: its badge text and the branch it deploys to. Ignored for non-dev forks. Omitted defaults to 'dev'",
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => ['parent_workspace_id'].every((key) => key in input)))
  .annotate({ identifier: 'CreateWorkspaceFork' })

export type CreateWorkspaceFork = Schema.Schema.Type<typeof CreateWorkspaceForkSchema>

export const WorkspaceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    name: Schema.String,
    owner: Schema.String,
    domain: Schema.optionalKey(Schema.String),
    color: Schema.optionalKey(Schema.String),
    parent_workspace_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    deleted: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Archived (soft-deleted) workspace' }),
    ),
    is_dev_workspace: Schema.optionalKey(Schema.Boolean),
    dev_workspace_label: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          "Environment label of the dev workspace, e.g. 'dev' or 'staging'; null defaults to 'dev'",
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => ['created_at'].every((key) => key in input)))
  .annotate({ identifier: 'Workspace' })

export type Workspace = Schema.Schema.Type<typeof WorkspaceSchema>

export const DependencyMapSchema = Schema.Struct({
  workspace_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
  importer_path: Schema.optionalKey(Schema.NullOr(Schema.String)),
  importer_kind: Schema.optionalKey(Schema.NullOr(Schema.String)),
  imported_path: Schema.optionalKey(Schema.NullOr(Schema.String)),
  importer_node_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({ identifier: 'DependencyMap' })

export type DependencyMap = Schema.Schema.Type<typeof DependencyMapSchema>

export const DependencyDependentSchema = Schema.Struct({
  importer_path: Schema.String,
  importer_kind: Schema.Literals(['script', 'flow', 'app']),
  importer_node_ids: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
}).annotate({ identifier: 'DependencyDependent' })

export type DependencyDependent = Schema.Schema.Type<typeof DependencyDependentSchema>

export const DependentsAmountSchema = Schema.Struct({
  imported_path: Schema.String,
  count: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
}).annotate({ identifier: 'DependentsAmount' })

export type DependentsAmount = Schema.Schema.Type<typeof DependentsAmountSchema>

export const WorkspaceInviteSchema = Schema.Struct({
  workspace_id: Schema.String,
  email: Schema.String,
  is_admin: Schema.Boolean,
  operator: Schema.Boolean,
  role: Schema.String.annotate({ description: 'The workspace role the invite grants.' }),
  parent_workspace_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({ identifier: 'WorkspaceInvite' })

export type WorkspaceInvite = Schema.Schema.Type<typeof WorkspaceInviteSchema>

export const GlobalUserInfoSchema = Schema.Struct({
  email: Schema.String,
  login_type: Schema.Literals(['password', 'github', 'service_account', 'pending_oauth']),
  super_admin: Schema.Boolean,
  devops: Schema.optionalKey(Schema.Boolean),
  verified: Schema.Boolean,
  name: Schema.optionalKey(Schema.String),
  company: Schema.optionalKey(Schema.String),
  username: Schema.optionalKey(Schema.String),
  operator_only: Schema.optionalKey(Schema.Boolean),
  is_workspace_admin: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Populated only for service accounts. True if the service account has workspace admin in its (single) workspace.',
    }),
  ),
  first_time_user: Schema.Boolean,
  role_source: Schema.Literals(['manual', 'instance_group', 'service_account']),
  disabled: Schema.Boolean,
  workspace_id: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'GlobalUserInfo' })

export type GlobalUserInfo = Schema.Schema.Type<typeof GlobalUserInfoSchema>

export const ExtraPermsSchema = Schema.Record(Schema.String, Schema.Boolean).annotate({
  identifier: 'ExtraPerms',
})

export type ExtraPerms = Schema.Schema.Type<typeof ExtraPermsSchema>

export const FlowMetadataSchema = Schema.Struct({
  workspace_id: Schema.optionalKey(Schema.String),
  path: Schema.String,
  edited_by: Schema.String,
  edited_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  archived: Schema.Boolean,
  extra_perms: ExtraPermsSchema,
  starred: Schema.optionalKey(Schema.Boolean),
  draft_only: Schema.optionalKey(Schema.Boolean),
  tag: Schema.optionalKey(Schema.String),
  ws_error_handler_muted: Schema.optionalKey(Schema.Boolean),
  priority: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  dedicated_worker: Schema.optionalKey(Schema.Boolean),
  timeout: Schema.optionalKey(Schema.Number),
  visible_to_runner_only: Schema.optionalKey(Schema.Boolean),
  on_behalf_of_email: Schema.optionalKey(Schema.String),
  on_behalf_of: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Authorization identity the runnable runs as: u/{username}, g/{group}, or a bare email when the username is itself email-shaped. The only stored half of the identity; on_behalf_of_email is derived from it.',
    }),
  ),
  labels: Schema.Array(Schema.String).pipe(Schema.withDecodingDefault(Effect.succeed([]))),
  job_token_scopes: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description:
        'Scopes the token of every job of this runnable is restricted to (domain:action[:resource], e.g. oidc:write). Jobs it starts, flow steps and AI agent tools inherit the restriction. Unset, the job token carries the full permissions of the identity the job runs as; an empty list leaves it no API access beyond its own job.',
    }),
  ),
  inherited_labels: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Labels inherited from the parent folder, computed at read time. Read-only — edit them on the folder.\n',
    }),
  ),
}).annotate({ identifier: 'FlowMetadata' })

export type FlowMetadata = Schema.Schema.Type<typeof FlowMetadataSchema>

export const FlowSchema = (() => {
  const M0 = OpenFlowSchema
  const M1 = FlowMetadataSchema
  const M2 = Schema.Struct({
    lock_error_logs: Schema.optionalKey(Schema.String),
    version_id: Schema.optionalKey(Schema.Number),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'Flow' })

export type Flow = Schema.Schema.Type<typeof FlowSchema>

export const OpenFlowWPathSchema = (() => {
  const M0 = OpenFlowSchema
  const M1 = Schema.Struct({
    path: Schema.String,
    tag: Schema.optionalKey(Schema.String),
    ws_error_handler_muted: Schema.optionalKey(Schema.Boolean),
    priority: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    dedicated_worker: Schema.optionalKey(Schema.Boolean),
    timeout: Schema.optionalKey(Schema.Number),
    visible_to_runner_only: Schema.optionalKey(Schema.Boolean),
    on_behalf_of_email: Schema.optionalKey(Schema.String),
    on_behalf_of: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Authorization identity to run as: u/{username}, g/{group}, or a bare email when the username is itself email-shaped. Supply this or on_behalf_of_email; when only the address is given it is resolved to the account it names, and an address naming nobody is rejected. A pair that disagrees is rejected.',
      }),
    ),
    preserve_on_behalf_of: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original on_behalf_of_email / on_behalf_of pair instead of overwriting it with the caller's own identity.",
      }),
    ),
    labels: Schema.optionalKey(Schema.Array(Schema.String)),
    job_token_scopes: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description:
          'Scopes the token of every job of this runnable is restricted to (domain:action[:resource], e.g. oidc:write). Jobs it starts, flow steps and AI agent tools inherit the restriction. Unset, the job token carries the full permissions of the identity the job runs as; an empty list leaves it no API access beyond its own job. Omitting the field keeps the deployed value; null clears it.',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'OpenFlowWPath' })

export type OpenFlowWPath = Schema.Schema.Type<typeof OpenFlowWPathSchema>

export const EditFlowSchema = (() => {
  const M0 = OpenFlowSchema
  const M1 = Schema.Struct({
    path: Schema.optionalKey(Schema.String),
    tag: Schema.optionalKey(Schema.String),
    ws_error_handler_muted: Schema.optionalKey(Schema.Boolean),
    priority: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    dedicated_worker: Schema.optionalKey(Schema.Boolean),
    timeout: Schema.optionalKey(Schema.Number),
    visible_to_runner_only: Schema.optionalKey(Schema.Boolean),
    on_behalf_of_email: Schema.optionalKey(Schema.String),
    on_behalf_of: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Authorization identity to run as: u/{username}, g/{group}, or a bare email when the username is itself email-shaped. Supply this or on_behalf_of_email; when only the address is given it is resolved to the account it names, and an address naming nobody is rejected. A pair that disagrees is rejected.',
      }),
    ),
    preserve_on_behalf_of: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original on_behalf_of_email / on_behalf_of pair instead of overwriting it with the caller's own identity.",
      }),
    ),
    labels: Schema.optionalKey(Schema.Array(Schema.String)),
    job_token_scopes: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description:
          'Scopes the token of every job of this runnable is restricted to (domain:action[:resource], e.g. oidc:write). Jobs it starts, flow steps and AI agent tools inherit the restriction. Unset, the job token carries the full permissions of the identity the job runs as; an empty list leaves it no API access beyond its own job. Omitting the field keeps the deployed value; null clears it.',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'EditFlow' })

export type EditFlow = Schema.Schema.Type<typeof EditFlowSchema>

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

export const RestartedFromSchema: Schema.Codec<RestartedFromType, unknown> = Schema.Struct({
  flow_job_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  step_id: Schema.optionalKey(Schema.String),
  branch_or_iteration_n: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        '0-based iteration index for ForLoop / branch index for BranchAll. Iterations 0..n-1 are preserved; iteration n is restarted.',
    }),
  ),
  flow_version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  branch_chosen: Schema.optionalKey(
    Schema.Struct({
      type: Schema.optionalKey(Schema.Literals(['default', 'branch'])),
      branch: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    }).annotate({
      description:
        'For BranchOne nested restart — the branch that was originally chosen, used to lock branch evaluation.',
    }),
  ),
  nested: Schema.optionalKey(
    Schema.suspend(() => RestartedFromSchema).annotate({
      description:
        'When set, the worker spawns the child for `step_id` as a `RestartedFlow` against `nested.flow_job_id` instead of fresh-launching it.',
    }),
  ),
  failed_only: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'For a parallel for-loop or branch-all at `step_id`, keep the iterations (branches) that succeeded and rerun only the others.',
    }),
  ),
  from_failed_step: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'With `failed_only`, resume each failed iteration (branch) at the step where it failed rather than rerunning it from its first step.',
    }),
  ),
}).annotate({ identifier: 'RestartedFrom' })

export type RestartedFrom = Schema.Schema.Type<typeof RestartedFromSchema>

export const FlowPreviewSchema = Schema.StructWithRest(
  Schema.Struct({
    value: FlowValueSchema,
    path: Schema.optionalKey(Schema.String),
    args: ScriptArgsSchema,
    tag: Schema.optionalKey(Schema.String),
    restarted_from: Schema.optionalKey(RestartedFromSchema),
    temp_script_refs: Schema.optionalKey(
      Schema.NullOr(Schema.Record(Schema.String, Schema.String)).annotate({
        description:
          'Map of relative-import script path -> temp storage hash, propagated to each flow step so inline-script relative imports resolve from not-yet-deployed local content instead of the deployed script',
      }),
    ),
    on_behalf_of: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'Run the preview as this identity (an email, `u/<username>` or `g/<group>`) instead of the caller. Naming anyone other than yourself requires being an admin or a member of wm_deployers.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => ['content'].every((key) => key in input)))
  .annotate({ identifier: 'FlowPreview' })

export type FlowPreview = Schema.Schema.Type<typeof FlowPreviewSchema>

export const PolicySchema = Schema.Struct({
  triggerables: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  triggerables_v2: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  s3_inputs: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
  allowed_s3_keys: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        s3_path: Schema.optionalKey(Schema.String),
        resource: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  execution_mode: Schema.optionalKey(
    Schema.Literals(['viewer', 'publisher', 'guest', 'anonymous']).annotate({
      description:
        "Who may open the app, and who its runnables execute as. Optional, and what omitting it means depends on the operation: creating an app defaults it to `publisher` (runs on behalf of the app's publisher and requires an authenticated viewer), while updating one keeps the mode the app is already deployed under. Neither `anonymous`, which makes the app publicly executable, nor `guest`, which opens it to anyone the identity provider authenticates, is ever assumed. Widening an app to `guest` is gated by the `RestrictGuestAppDeployment` protection rule",
    }),
  ),
  on_behalf_of: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The user or group the app runs as in anonymous or publisher mode (e.g. 'u/admin' or 'g/mygroup'). The authority for the app's identity.",
    }),
  ),
  on_behalf_of_email: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Address of `on_behalf_of`, written through from it on every save and returned as stored. Optional; when absent it is derived from `on_behalf_of`. Sending it is optional too; it must name the same account as `on_behalf_of`, and a pair that disagrees is rejected.',
    }),
  ),
  sandbox: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Publisher opt-in to app sandbox isolation (alpha). When true the app is isolated from each viewer's Windmill session. When false/absent the app runs same-origin with the session of viewers who are members of the app's workspace; anonymous viewers and everyone else always get the isolated render.\n",
    }),
  ),
  frontend_sdk_scopes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "Raw apps: author-declared scopes for the frontend SDK token. Takes effect only when `sandbox` is also true — an unsandboxed bundle runs with the viewer's own session, so no token is advertised or minted for it and this list stays inert. On a sandboxed app a non-empty list lets viewers mint (after consenting) a short-lived token carrying their own identity restricted to these scopes, handed to the app bundle so `windmill-client` calls run as the viewer. Must be a subset of the server's curated allowlist (jobs:run, jobs:read, users:read, resources:read, variables:read, flow_conversations:read, flow_conversations:write). Every such token can call whoami without consent, whether `users:read` is declared or not.\n",
    }),
  ),
}).annotate({ identifier: 'Policy' })

export type Policy = Schema.Schema.Type<typeof PolicySchema>

export const ListableAppSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()),
  workspace_id: Schema.String,
  path: Schema.String,
  summary: Schema.String,
  version: Schema.Number.check(Schema.isInt()),
  extra_perms: Schema.Record(Schema.String, Schema.Boolean),
  starred: Schema.optionalKey(Schema.Boolean),
  edited_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  execution_mode: Schema.Literals(['viewer', 'publisher', 'guest', 'anonymous']),
  raw_app: Schema.optionalKey(Schema.Boolean),
  labels: Schema.Array(Schema.String).pipe(Schema.withDecodingDefault(Effect.succeed([]))),
  is_draft: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True when the authed user has a draft for this app — either no\ndeployed row exists at this path (draft-only) or the user has\nsaved a per-user draft on top of the deployed row.\n',
    }),
  ),
  draft_only: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'No deployed counterpart exists at this path — the draft is the whole item.',
    }),
  ),
  draft_path: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "User-typed path the editor has staged but not yet deployed.\nSourced from the draft JSON's `draft_path` field (the editor\nonly writes it when the typed path differs from the deployed\none). Lets the home list render the meaningful name instead of\nthe autogenerated `u/{user}/draft_{uuid}` URL path. Omitted\nwhen unchanged.\n",
    }),
  ),
  draft_users: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({ username: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
    ).annotate({
      description:
        "Workspace users (including the authed user, and the legacy\nNULL-email row if any) who have a per-user draft at this\npath. Drives the home page's user-avatar circles inside the\nDraft badge. Omitted when no drafts exist.\n",
    }),
  ),
  inherited_labels: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Labels inherited from the parent folder, computed at read time. Read-only — edit them on the folder.\n',
    }),
  ),
}).annotate({ identifier: 'ListableApp' })

export type ListableApp = Schema.Schema.Type<typeof ListableAppSchema>

export const ScopeDefinitionSchema = Schema.Struct({
  value: Schema.String,
  label: Schema.String,
  description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  requires_resource_path: Schema.Boolean,
}).annotate({ identifier: 'ScopeDefinition' })

export type ScopeDefinition = Schema.Schema.Type<typeof ScopeDefinitionSchema>

export const TokenAdminRelianceSchema = Schema.Struct({
  workspace_id: Schema.String,
  username: Schema.String.annotate({ description: "the caller's username in the workspace" }),
  folders: Schema.Array(Schema.String).annotate({
    description:
      'folders within the scopes the caller cannot read, or write to when `folders_write` (first 50)',
  }),
  folders_total: Schema.Number.check(Schema.isInt()),
  folders_write: Schema.Boolean.annotate({
    description:
      'the folders are ones the caller cannot write to (the token can change items),\nrather than ones they cannot read\n',
  }),
  other_users_items: Schema.Number.check(Schema.isInt()).annotate({
    description: "items under other users' paths not shared with the caller",
  }),
  assets: Schema.Array(
    Schema.Struct({
      runnable_kind: Schema.String,
      runnable_path: Schema.String,
      kind: Schema.String,
      path: Schema.String,
    }),
  ).annotate({ description: 'resources the runnables named by the scopes reference' }),
  admin_only: Schema.Array(Schema.String).annotate({
    description: 'admin-only actions the scopes allow',
  }),
}).annotate({ identifier: 'TokenAdminReliance' })

export type TokenAdminReliance = Schema.Schema.Type<typeof TokenAdminRelianceSchema>

export const TokenWorkspaceAccessSchema = Schema.Struct({
  workspace_id: Schema.String,
  usable: Schema.Boolean.annotate({
    description: 'whether the token is accepted in this workspace at all',
  }),
  is_admin: Schema.optionalKey(Schema.Boolean),
  is_operator: Schema.optionalKey(Schema.Boolean),
  groups: Schema.optionalKey(Schema.Array(Schema.String)),
  folders: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({ name: Schema.String, write: Schema.Boolean, owner: Schema.Boolean }),
    ),
  ),
}).annotate({ identifier: 'TokenWorkspaceAccess' })

export type TokenWorkspaceAccess = Schema.Schema.Type<typeof TokenWorkspaceAccessSchema>

export const TokenRouteCheckSchema = Schema.Struct({
  method: Schema.String,
  path: Schema.String,
  allowed: Schema.Boolean,
  reason: Schema.optionalKey(
    Schema.String.annotate({ description: 'why the route layer refuses the token, when it does' }),
  ),
}).annotate({ identifier: 'TokenRouteCheck' })

export type TokenRouteCheck = Schema.Schema.Type<typeof TokenRouteCheckSchema>

export const TokenIntrospectionSchema = Schema.Struct({
  kind: Schema.Literals(['session', 'api_token', 'jwt', 'external', 'superadmin_secret']),
  email: Schema.String,
  username: Schema.String,
  label: Schema.optionalKey(Schema.String),
  token_prefix: Schema.optionalKey(Schema.String),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  expiration: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  workspace_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'the one workspace the token is bound to; absent when it is not bound',
    }),
  ),
  workspace_ids: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'the workspaces a signed token is bound to, when it names several',
    }),
  ),
  scopes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'absent when the token is unrestricted' }),
  ),
  read_only: Schema.Boolean,
  admin_withheld: Schema.Boolean.annotate({
    description:
      "the token does not carry its owner's workspace admin rights; the rights it does hold\nin a workspace are in `workspace`\n",
  }),
  super_admin: Schema.Boolean.annotate({
    description:
      'whether the token reaches superadmin routes: its owner is a superadmin, and it is\nneither a job token nor one that withholds those rights\n',
  }),
  allowed_ips: Schema.optionalKey(Schema.Array(Schema.String)),
  job_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  workspace: Schema.optionalKey(TokenWorkspaceAccessSchema),
  route: Schema.optionalKey(TokenRouteCheckSchema),
}).annotate({ identifier: 'TokenIntrospection' })

export type TokenIntrospection = Schema.Schema.Type<typeof TokenIntrospectionSchema>

export const ScopeDomainSchema = Schema.Struct({
  name: Schema.String,
  description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  scopes: Schema.Array(ScopeDefinitionSchema),
}).annotate({ identifier: 'ScopeDomain' })

export type ScopeDomain = Schema.Schema.Type<typeof ScopeDomainSchema>

export const ListableRawAppSchema = Schema.Struct({
  workspace_id: Schema.String,
  path: Schema.String,
  summary: Schema.String,
  extra_perms: Schema.Record(Schema.String, Schema.Boolean),
  starred: Schema.optionalKey(Schema.Boolean),
  version: Schema.Number,
  edited_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  labels: Schema.Array(Schema.String).pipe(Schema.withDecodingDefault(Effect.succeed([]))),
  inherited_labels: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Labels inherited from the parent folder, computed at read time. Read-only — edit them on the folder.\n',
    }),
  ),
}).annotate({ identifier: 'ListableRawApp' })

export type ListableRawApp = Schema.Schema.Type<typeof ListableRawAppSchema>

export const AppWithLastVersionSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()),
  workspace_id: Schema.String,
  path: Schema.String,
  summary: Schema.String,
  versions: Schema.Array(Schema.Number.check(Schema.isInt())),
  created_by: Schema.String,
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  value: Schema.Unknown,
  policy: PolicySchema,
  execution_mode: Schema.Literals(['viewer', 'publisher', 'anonymous']),
  extra_perms: Schema.Record(Schema.String, Schema.Boolean),
  custom_path: Schema.optionalKey(Schema.String),
  raw_app: Schema.Boolean,
  bundle_secret: Schema.optionalKey(Schema.String),
  labels: Schema.Array(Schema.String).pipe(Schema.withDecodingDefault(Effect.succeed([]))),
}).annotate({ identifier: 'AppWithLastVersion' })

export type AppWithLastVersion = Schema.Schema.Type<typeof AppWithLastVersionSchema>

export const AppDeployedSchema = Schema.Struct({
  path: Schema.String.annotate({
    description: 'Where the app now lives, which differs from the request path on a rename.',
  }),
  version: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
})
  .annotate({
    description:
      'What a deploy of an existing app answers with. `version` is the one this call wrote, which is what an editor pins as the fork base of the draft it starts next: reading the head back afterwards cannot tell it from a deploy that landed beside it. A metadata-only update writes none and reports the head it kept.',
  })
  .annotate({ identifier: 'AppDeployed' })

export type AppDeployed = Schema.Schema.Type<typeof AppDeployedSchema>

export const AppHistorySchema = Schema.Struct({
  version: Schema.Number.check(Schema.isInt()),
  deployment_msg: Schema.optionalKey(Schema.String),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  created_by: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'AppHistory' })

export type AppHistory = Schema.Schema.Type<typeof AppHistorySchema>

export const EmbedTokenResponseSchema = Schema.Struct({
  token: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Scoped token for the app. For sandboxed low-code apps this is the embed token handed to the opaque iframe. For a raw app it is the viewer-scoped frontend SDK token, returned only when the app is sandboxed, its policy declares frontend_sdk_scopes, and the request carries sdk_consent=true. Absent for anonymous viewers and whenever no token is needed.\n',
    }),
  ),
  expiration: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'Expiration of the embed token.' }),
  ),
  raw_app: Schema.Boolean.annotate({
    description:
      'Raw apps render single-iframe and skip the opaque-viewer indirection and the embed token entirely. A sandboxed one may still carry a token here: the viewer-scoped frontend SDK token, which is a different credential from the low-code embed token.\n',
  }),
  sandbox: Schema.Boolean.annotate({
    description:
      "Whether the viewer must render the app isolated, because the publisher opted in or because the viewer is not a member of the app's workspace. When false the viewer runs the app same-origin with its full session.",
  }),
  app_path: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "The resolved app path; the embedder uses it to scope the app's backing localStorage per app.",
    }),
  ),
  workspace_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "The resolved workspace; pairs with app_path so apps at the same path in different workspaces don't share a localStorage store.",
    }),
  ),
  sdk_scopes: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description:
        'Sandboxed raw apps: scopes the app policy declares for the frontend SDK token. Null when the app is unsandboxed, however the policy reads. The viewer renders these in the permission prompt; token stays absent until the endpoint is re-called with sdk_consent=true.\n',
    }),
  ),
  viewer_email: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The caller\'s own email, returned alongside sdk_scopes so the viewer can key its stored "do not ask again" per person.\n',
    }),
  ),
}).annotate({ identifier: 'EmbedTokenResponse' })

export type EmbedTokenResponse = Schema.Schema.Type<typeof EmbedTokenResponseSchema>

export const FlowVersionSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  deployment_msg: Schema.optionalKey(Schema.String),
  created_by: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'FlowVersion' })

export type FlowVersion = Schema.Schema.Type<typeof FlowVersionSchema>

export const SlackTokenSchema = Schema.Struct({
  access_token: Schema.String,
  team: Schema.optionalKey(Schema.Struct({ id: Schema.String, name: Schema.String })),
}).annotate({ identifier: 'SlackToken' })

export type SlackToken = Schema.Schema.Type<typeof SlackTokenSchema>

export const TokenResponseSchema = Schema.Struct({
  access_token: Schema.String,
  expires_in: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  refresh_token: Schema.optionalKey(Schema.String),
  scope: Schema.optionalKey(Schema.Array(Schema.String)),
  grant_type: Schema.optionalKey(Schema.String),
  resource_fields: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Unknown).annotate({
      description:
        "Resource fields the provider's `connect_fields` picked on connect (Salesforce's instance_url, Docusign's account_id and base_uri, QuickBooks' realmId), for the connect dialog to prefill.\n",
    }),
  ),
}).annotate({ identifier: 'TokenResponse' })

export type TokenResponse = Schema.Schema.Type<typeof TokenResponseSchema>

export const HubScriptKindSchema = Schema.Literals([
  'script',
  'failure',
  'trigger',
  'approval',
]).annotate({ identifier: 'HubScriptKind' })

export type HubScriptKind = Schema.Schema.Type<typeof HubScriptKindSchema>

export const PolarsClientKwargsSchema = Schema.Struct({ region_name: Schema.String }).annotate({
  identifier: 'PolarsClientKwargs',
})

export type PolarsClientKwargs = Schema.Schema.Type<typeof PolarsClientKwargsSchema>

export const DbtWarehousesSchema = Schema.Record(
  Schema.String,
  Schema.Struct({ resource_path: Schema.String, target: Schema.optionalKey(Schema.String) }),
)
  .annotate({
    description:
      'Warehouses a dbt project may run against, by name. `main` is the one a project gets when its descriptor names none. Each entry points at a resource; it never holds credentials.',
  })
  .annotate({ identifier: 'DbtWarehouses' })

export type DbtWarehouses = Schema.Schema.Type<typeof DbtWarehousesSchema>

export const DbtWarehouseConnectionSchema = Schema.Struct({
  value: Schema.Unknown.annotate({
    description: 'the resolved resource, rendered into profiles.yml',
  }),
  target: Schema.optionalKey(Schema.String),
  resource_type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'decides whether the value is translated into a profiles.yml target or already is one',
    }),
  ),
}).annotate({ identifier: 'DbtWarehouseConnection' })

export type DbtWarehouseConnection = Schema.Schema.Type<typeof DbtWarehouseConnectionSchema>

export const S3PermissionRuleSchema = Schema.Struct({
  pattern: Schema.String,
  allow: Schema.String,
}).annotate({ identifier: 'S3PermissionRule' })

export type S3PermissionRule = Schema.Schema.Type<typeof S3PermissionRuleSchema>

export const LargeFileStorageSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literals([
      'S3Storage',
      'AzureBlobStorage',
      'AzureWorkloadIdentity',
      'S3AwsOidc',
      'GoogleCloudStorage',
    ]),
  ),
  s3_resource_path: Schema.optionalKey(Schema.String),
  azure_blob_resource_path: Schema.optionalKey(Schema.String),
  gcs_resource_path: Schema.optionalKey(Schema.String),
  public_resource: Schema.optionalKey(Schema.Boolean),
  advanced_permissions: Schema.optionalKey(Schema.Array(S3PermissionRuleSchema)),
  secondary_storage: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Struct({
        type: Schema.optionalKey(
          Schema.Literals([
            'S3Storage',
            'AzureBlobStorage',
            'AzureWorkloadIdentity',
            'S3AwsOidc',
            'GoogleCloudStorage',
          ]),
        ),
        s3_resource_path: Schema.optionalKey(Schema.String),
        azure_blob_resource_path: Schema.optionalKey(Schema.String),
        gcs_resource_path: Schema.optionalKey(Schema.String),
        public_resource: Schema.optionalKey(Schema.Boolean),
      }),
    ),
  ),
}).annotate({ identifier: 'LargeFileStorage' })

export type LargeFileStorage = Schema.Schema.Type<typeof LargeFileStorageSchema>

export const DucklakeSettingsSchema = Schema.Struct({
  ducklakes: Schema.Record(
    Schema.String,
    Schema.Struct({
      catalog: Schema.Struct({
        resource_type: Schema.Literals(['postgresql', 'mysql', 'instance', 'external_instance']),
        resource_path: Schema.optionalKey(Schema.String),
      }),
      storage: Schema.Struct({ storage: Schema.optionalKey(Schema.String), path: Schema.String }),
      extra_args: Schema.optionalKey(Schema.String),
      fork_behavior: Schema.optionalKey(
        Schema.Literals(['isolated', 'shared']).annotate({
          description:
            'Fork workspaces only - how this lake behaves in the fork, stamped at fork creation. Absent = isolated (fork-scoped namespace + read-defer to parent).',
        }),
      ),
      maintenance: Schema.optionalKey(
        Schema.Struct({
          enabled: Schema.Boolean,
          schedule: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'cron cadence (v2, UTC); defaults to daily at 03h with a per-lake minute offset',
            }),
          ),
          retention_days: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'snapshot retention window in days (default 7); time-travel older than this stops working',
            }),
          ),
          compaction: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'merge adjacent small parquet files (default true)',
            }),
          ),
          orphan_cleanup: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'delete orphaned files older than max(retention, 1 day) (default true)',
            }),
          ),
        }).annotate({
          description:
            'Scheduled maintenance (enterprise) - snapshot expiry, adjacent-file compaction and orphaned-file cleanup, run as a managed per-lake schedule',
        }),
      ),
    }),
  ),
}).annotate({ identifier: 'DucklakeSettings' })

export type DucklakeSettings = Schema.Schema.Type<typeof DucklakeSettingsSchema>

export const DataTableSettingsSchema = Schema.Struct({
  datatables: Schema.Record(
    Schema.String,
    Schema.Struct({
      database: Schema.optionalKey(
        Schema.Struct({
          resource_type: Schema.Literals(['postgresql', 'instance', 'external_instance']),
          resource_path: Schema.optionalKey(Schema.String),
        }).annotate({
          description:
            "Set on an entry that owns its database. Absent on a fork's entry, which points at another workspace's data table instead.",
        }),
      ),
      reference: Schema.optionalKey(
        Schema.Struct({ workspace_id: Schema.String, datatable: Schema.String }).annotate({
          description:
            'The workspace and data table that govern this one. Server-owned: written by fork creation, and carried across a settings save whatever the request says.',
        }),
      ),
      governed_by: Schema.optionalKey(
        Schema.Struct({ workspace_id: Schema.String, datatable: Schema.String }).annotate({
          description:
            'On a clone, the data table it was copied from, whose roles it takes. Server-owned like `reference`.',
        }),
      ),
      migrations_enabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether the SQL migrations feature is opted in for this data table',
        }),
      ),
      forked_from: Schema.optionalKey(
        Schema.Struct({
          schema: Schema.optionalKey(
            Schema.Unknown.annotate({ description: 'Schema snapshot at fork time' }),
          ),
        }).annotate({ description: 'Fork origin info with schema snapshot' }),
      ),
    }),
  ),
}).annotate({ identifier: 'DataTableSettings' })

export type DataTableSettings = Schema.Schema.Type<typeof DataTableSettingsSchema>

export const DatatableMigrationSchema = Schema.Struct({
  datatable: Schema.String,
  timestamp: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  name: Schema.String,
  code_up: Schema.String,
  code_down: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'DatatableMigration' })

export type DatatableMigration = Schema.Schema.Type<typeof DatatableMigrationSchema>

export const DatatableMigrationWithStatusSchema = Schema.Struct({
  timestamp: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  name: Schema.String,
  code_up: Schema.String,
  code_down: Schema.optionalKey(Schema.String),
  status: Schema.Literals(['ran', 'not_run', 'unknown']),
  schemas: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'the schemas its `-- schemas` annotation declares; absent when it applies to the whole database',
    }),
  ),
  blocked_by: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'when not run, the earliest pending migration that must be applied first; when run, the latest applied migration that must be rolled back first',
      }),
  ),
}).annotate({ identifier: 'DatatableMigrationWithStatus' })

export type DatatableMigrationWithStatus = Schema.Schema.Type<
  typeof DatatableMigrationWithStatusSchema
>

export const DataTableSchemaSchema = Schema.Struct({
  datatable_name: Schema.String,
  schemas: Schema.Record(
    Schema.String,
    Schema.Record(
      Schema.String,
      Schema.Record(
        Schema.String,
        Schema.String.annotate({
          description: "Compact type: 'type[?][=default]' where ? means nullable",
        }),
      ).annotate({ description: 'Columns in this table' }),
    ).annotate({ description: 'Tables in this schema' }),
  ).annotate({
    description:
      "Hierarchical schema: schema_name -> table_name -> column_name -> compact_type (e.g. 'int4', 'text?', 'int4?=0')",
  }),
  error: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'DataTableSchema' })

export type DataTableSchema = Schema.Schema.Type<typeof DataTableSchemaSchema>

export const DataTableTablesSchema = Schema.Struct({
  datatable_name: Schema.String,
  schemas: Schema.Record(Schema.String, Schema.Array(Schema.String)).annotate({
    description: 'Hierarchical metadata: schema_name -> table_names',
  }),
  error: Schema.optionalKey(Schema.String),
  instance: Schema.Boolean.annotate({
    description:
      'on the instance database, the only kind that can be under roles or have its access edited',
  }),
  permissioned: Schema.Boolean,
  usable_roles: Schema.Array(Schema.String).annotate({
    description: 'the roles the caller may connect as, by name; empty when not under roles',
  }),
  default_role: Schema.String,
  can_create_schema: Schema.Boolean.annotate({
    description: 'whether the role the listing connected as may create schemas',
  }),
  creatable_schemas: Schema.Array(Schema.String).annotate({
    description: 'the schemas the role the listing connected as may create in',
  }),
  migrations_enabled: Schema.Boolean.annotate({
    description:
      'whether its schema is kept as versioned migrations, which a change made with plain SQL would bypass',
  }),
}).annotate({ identifier: 'DataTableTables' })

export type DataTableTables = Schema.Schema.Type<typeof DataTableTablesSchema>

export const DataTableTableSchemaSchema = Schema.Struct({
  datatable_name: Schema.String,
  schema_name: Schema.String,
  table_name: Schema.String,
  columns: Schema.Record(
    Schema.String,
    Schema.String.annotate({
      description: "Compact type: 'type[?][=default]' where ? means nullable",
    }),
  ).annotate({ description: 'Columns in this table: column_name -> compact_type' }),
}).annotate({ identifier: 'DataTableTableSchema' })

export type DataTableTableSchema = Schema.Schema.Type<typeof DataTableTableSchemaSchema>

export const DynamicInputDataSchema = Schema.Struct({
  entrypoint_function: Schema.String.annotate({
    description: 'Name of the function to execute for dynamic select',
  }),
  args: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Arguments to pass to the function' }),
  ),
  runnable_ref: Schema.Union([
    Schema.Struct({
      source: Schema.Literal('deployed'),
      path: Schema.String.annotate({ description: 'Path to the deployed script or flow' }),
      runnable_kind: RunnableKindSchema,
    }),
    Schema.Struct({
      source: Schema.Literal('inline'),
      code: Schema.String.annotate({ description: 'Code content for inline execution' }),
      language: Schema.optionalKey(ScriptLangSchema),
    }),
  ]),
}).annotate({ identifier: 'DynamicInputData' })

export type DynamicInputData = Schema.Schema.Type<typeof DynamicInputDataSchema>

export const WindmillLargeFileSchema = Schema.Struct({ s3: Schema.String }).annotate({
  identifier: 'WindmillLargeFile',
})

export type WindmillLargeFile = Schema.Schema.Type<typeof WindmillLargeFileSchema>

export const StorageFolderSchema = Schema.Struct({
  prefix: Schema.String.annotate({ description: "Full key prefix of the folder, ending with '/'" }),
  name: Schema.String.annotate({ description: "Last path segment, without the trailing '/'" }),
}).annotate({ identifier: 'StorageFolder' })

export type StorageFolder = Schema.Schema.Type<typeof StorageFolderSchema>

export const StorageFileSchema = Schema.Struct({
  key: Schema.String,
  name: Schema.String,
  size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  last_modified: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'StorageFile' })

export type StorageFile = Schema.Schema.Type<typeof StorageFileSchema>

export const WindmillFileMetadataSchema = Schema.Struct({
  mime_type: Schema.optionalKey(Schema.String),
  size_in_bytes: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  last_modified: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  expires: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  version_id: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'WindmillFileMetadata' })

export type WindmillFileMetadata = Schema.Schema.Type<typeof WindmillFileMetadataSchema>

export const WindmillFilePreviewSchema = Schema.Struct({
  msg: Schema.optionalKey(Schema.String),
  content: Schema.optionalKey(Schema.String),
  content_type: Schema.Literals(['RawText', 'Csv', 'Parquet', 'Unknown']),
}).annotate({ identifier: 'WindmillFilePreview' })

export type WindmillFilePreview = Schema.Schema.Type<typeof WindmillFilePreviewSchema>

export const S3ResourceSchema = Schema.Struct({
  bucket: Schema.String,
  region: Schema.String,
  endPoint: Schema.String,
  useSSL: Schema.Boolean,
  accessKey: Schema.optionalKey(Schema.String),
  secretKey: Schema.optionalKey(Schema.String),
  pathStyle: Schema.Boolean,
}).annotate({ identifier: 'S3Resource' })

export type S3Resource = Schema.Schema.Type<typeof S3ResourceSchema>

export const AutoPullModeSchema = Schema.Literals(['auto', 'webhook', 'polling']).annotate({
  identifier: 'AutoPullMode',
})

export type AutoPullMode = Schema.Schema.Type<typeof AutoPullModeSchema>

export const AutoPullStatusSchema = Schema.Struct({
  synced_sha: Schema.optionalKey(Schema.String),
  at: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  job_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  success: Schema.Boolean,
  error: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'AutoPullStatus' })

export type AutoPullStatus = Schema.Schema.Type<typeof AutoPullStatusSchema>

export const AutoPullSettingsSchema = Schema.Struct({
  enabled: Schema.Boolean,
  mode: Schema.optionalKey(AutoPullModeSchema),
  poll_interval_s: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  sync_forks: Schema.optionalKey(Schema.Boolean),
  webhook_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  webhook_secret: Schema.optionalKey(Schema.String),
  webhook_url: Schema.optionalKey(Schema.String),
  webhook_error: Schema.optionalKey(Schema.String),
  webhook_verified_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The webhook_id a delivery from the host last arrived for. Polling relaxes to about every 10 minutes only while it matches webhook_id. Set by the server.',
      }),
  ),
  last_synced_sha: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  last_pull_status: Schema.optionalKey(AutoPullStatusSchema),
  enabled_by: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Email of the admin automatic pulls apply changes as. Set by the server when the settings are saved.',
    }),
  ),
}).annotate({ identifier: 'AutoPullSettings' })

export type AutoPullSettings = Schema.Schema.Type<typeof AutoPullSettingsSchema>

export const GitCredentialStatusSchema = Schema.Struct({
  provider: Schema.Literal('gitlab'),
  token_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  expires_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'absent for a non-expiring token' }),
  ),
  scopes: Schema.optionalKey(Schema.Array(Schema.String)),
  rotatable: Schema.Boolean.annotate({
    description: 'whether this workspace renews the credential itself',
  }),
  checked_at: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  error: Schema.optionalKey(Schema.String),
})
  .annotate({ description: "server-owned, what the repo's own credential reports about itself" })
  .annotate({ identifier: 'GitCredentialStatus' })

export type GitCredentialStatus = Schema.Schema.Type<typeof GitCredentialStatusSchema>

export const GitRepositorySettingsSchema = Schema.Struct({
  script_path: Schema.optionalKey(Schema.String),
  git_repo_resource_path: Schema.String,
  use_individual_branch: Schema.optionalKey(Schema.Boolean),
  group_by_folder: Schema.optionalKey(Schema.Boolean),
  collapsed: Schema.optionalKey(Schema.Boolean),
  settings: Schema.optionalKey(
    Schema.Struct({
      include_path: Schema.optionalKey(Schema.Array(Schema.String)),
      include_type: Schema.optionalKey(Schema.Array(GitSyncObjectTypeSchema)),
      exclude_path: Schema.optionalKey(Schema.Array(Schema.String)),
      extra_include_path: Schema.optionalKey(Schema.Array(Schema.String)),
    }),
  ),
  exclude_types_override: Schema.optionalKey(Schema.Array(GitSyncObjectTypeSchema)),
  auto_pull: Schema.optionalKey(AutoPullSettingsSchema),
  promotion_open_prs: Schema.optionalKey(Schema.Boolean),
  fork_open_prs: Schema.optionalKey(Schema.Boolean),
  ai_review_prs: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "review every pull request against the tracked branch with the workspace's AI",
    }),
  ),
  open_pr_error: Schema.optionalKey(
    Schema.String.annotate({
      description: 'server-owned, last failure opening a PR for a deploy branch of this repo',
    }),
  ),
  credential: Schema.optionalKey(GitCredentialStatusSchema),
}).annotate({ identifier: 'GitRepositorySettings' })

export type GitRepositorySettings = Schema.Schema.Type<typeof GitRepositorySettingsSchema>

export const WorkspaceGitSyncSettingsSchema = Schema.Struct({
  repositories: Schema.optionalKey(Schema.Array(GitRepositorySettingsSchema)),
}).annotate({ identifier: 'WorkspaceGitSyncSettings' })

export type WorkspaceGitSyncSettings = Schema.Schema.Type<typeof WorkspaceGitSyncSettingsSchema>

export const WorkspaceDeployUISettingsSchema = Schema.Struct({
  include_path: Schema.optionalKey(Schema.Array(Schema.String)),
  include_type: Schema.optionalKey(Schema.Array(GitSyncObjectTypeSchema)),
}).annotate({ identifier: 'WorkspaceDeployUISettings' })

export type WorkspaceDeployUISettings = Schema.Schema.Type<typeof WorkspaceDeployUISettingsSchema>

export const RemoteDeployTargetSchema = Schema.Struct({
  base_url: Schema.String.annotate({
    description: 'root URL of the remote Windmill instance, without /api',
  }),
  workspace_id: Schema.String.annotate({
    description: 'workspace on the remote instance that deploys land in',
  }),
}).annotate({ identifier: 'RemoteDeployTarget' })

export type RemoteDeployTarget = Schema.Schema.Type<typeof RemoteDeployTargetSchema>

export const RemoteDeployConnectionSchema = Schema.Struct({
  remote_email: Schema.String.annotate({
    description: 'identity the stored token has on the remote instance',
  }),
  proxy_key: Schema.String.annotate({
    description:
      'goes in every proxy URL, `/w/{workspace}/remote_deploy/proxy/{proxy_key}/{route}`',
  }),
  connected_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
}).annotate({ identifier: 'RemoteDeployConnection' })

export type RemoteDeployConnection = Schema.Schema.Type<typeof RemoteDeployConnectionSchema>

export const RemoteDeployStatusSchema = Schema.Struct({
  target: Schema.optionalKey(RemoteDeployTargetSchema),
  connection: Schema.optionalKey(RemoteDeployConnectionSchema),
}).annotate({ identifier: 'RemoteDeployStatus' })

export type RemoteDeployStatus = Schema.Schema.Type<typeof RemoteDeployStatusSchema>

export const WorkspaceDefaultScriptsSchema = Schema.Struct({
  order: Schema.optionalKey(Schema.Array(Schema.String)),
  hidden: Schema.optionalKey(Schema.Array(Schema.String)),
  default_script_content: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
}).annotate({ identifier: 'WorkspaceDefaultScripts' })

export type WorkspaceDefaultScripts = Schema.Schema.Type<typeof WorkspaceDefaultScriptsSchema>

export const GitlabProjectSchema = Schema.Struct({
  path_with_namespace: Schema.String.annotate({
    description: "nested group path plus project name, which is also GitLab's project id",
  }),
  http_url_to_repo: Schema.String,
  default_branch: Schema.optionalKey(Schema.String),
})
  .annotate({ description: 'a GitLab project a token can sync, as the resource form needs it' })
  .annotate({ identifier: 'GitlabProject' })

export type GitlabProject = Schema.Schema.Type<typeof GitlabProjectSchema>

export const MetricMetadataSchema = Schema.Struct({
  id: Schema.String,
  name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'MetricMetadata' })

export type MetricMetadata = Schema.Schema.Type<typeof MetricMetadataSchema>

export const ScalarMetricSchema = Schema.StructWithRest(
  Schema.Struct({ metric_id: Schema.optionalKey(Schema.String), value: Schema.Number }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => ['id'].every((key) => key in input)))
  .annotate({ identifier: 'ScalarMetric' })

export type ScalarMetric = Schema.Schema.Type<typeof ScalarMetricSchema>

export const MetricDataPointSchema = Schema.Struct({
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  value: Schema.Number,
}).annotate({ identifier: 'MetricDataPoint' })

export type MetricDataPoint = Schema.Schema.Type<typeof MetricDataPointSchema>

export const TimeseriesMetricSchema = Schema.StructWithRest(
  Schema.Struct({
    metric_id: Schema.optionalKey(Schema.String),
    values: Schema.Array(MetricDataPointSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => ['id'].every((key) => key in input)))
  .annotate({ identifier: 'TimeseriesMetric' })

export type TimeseriesMetric = Schema.Schema.Type<typeof TimeseriesMetricSchema>

export const RawScriptForDependenciesSchema = Schema.Struct({
  raw_code: Schema.String,
  path: Schema.String,
  language: ScriptLangSchema,
}).annotate({ identifier: 'RawScriptForDependencies' })

export type RawScriptForDependencies = Schema.Schema.Type<typeof RawScriptForDependenciesSchema>

export const ConcurrencyGroupSchema = Schema.Struct({
  concurrency_key: Schema.String,
  total_running: Schema.Number,
}).annotate({ identifier: 'ConcurrencyGroup' })

export type ConcurrencyGroup = Schema.Schema.Type<typeof ConcurrencyGroupSchema>

export const ExtendedJobsSchema = Schema.Struct({
  jobs: Schema.Array(JobSchema),
  obscured_jobs: Schema.Array(ObscuredJobSchema),
  omitted_obscured_jobs: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Obscured jobs omitted for security because of too specific filtering',
    }),
  ),
}).annotate({ identifier: 'ExtendedJobs' })

export type ExtendedJobs = Schema.Schema.Type<typeof ExtendedJobsSchema>

export const ExportedUserSchema = Schema.Struct({
  email: Schema.String,
  password_hash: Schema.optionalKey(Schema.String),
  super_admin: Schema.Boolean,
  verified: Schema.Boolean,
  name: Schema.optionalKey(Schema.String),
  company: Schema.optionalKey(Schema.String),
  first_time_user: Schema.Boolean,
  username: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'ExportedUser' })

export type ExportedUser = Schema.Schema.Type<typeof ExportedUserSchema>

export const GlobalSettingSchema = Schema.Struct({
  name: Schema.String,
  value: Schema.Unknown,
}).annotate({ identifier: 'GlobalSetting' })

export type GlobalSetting = Schema.Schema.Type<typeof GlobalSettingSchema>

export const InstanceConfigSchema = Schema.Struct({
  global_settings: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'Global settings keyed by setting name. Known fields include base_url, license_key, retention_period_secs, smtp_settings, otel, etc. Unknown fields are preserved as-is.\n',
    }),
  ),
  worker_configs: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Unknown).annotate({
      description:
        'Worker group configurations keyed by group name (e.g. "default", "gpu"). Each value contains worker_tags, init_bash, autoscaling, etc.\n',
    }),
  ),
})
  .annotate({
    description:
      'Unified instance configuration combining global settings and worker group configs',
  })
  .annotate({ identifier: 'InstanceConfig' })

export type InstanceConfig = Schema.Schema.Type<typeof InstanceConfigSchema>

export const ConfigSchema = Schema.Struct({
  name: Schema.String,
  config: Schema.optionalKey(Schema.Struct({})),
}).annotate({ identifier: 'Config' })

export type Config = Schema.Schema.Type<typeof ConfigSchema>

export const ExportedInstanceGroupSchema = Schema.Struct({
  name: Schema.String,
  summary: Schema.optionalKey(Schema.String),
  emails: Schema.optionalKey(Schema.Array(Schema.String)),
  id: Schema.optionalKey(Schema.String),
  scim_display_name: Schema.optionalKey(Schema.String),
  external_id: Schema.optionalKey(Schema.String),
  instance_role: Schema.optionalKey(Schema.NullOr(Schema.Literals(['superadmin', 'devops']))),
}).annotate({ identifier: 'ExportedInstanceGroup' })

export type ExportedInstanceGroup = Schema.Schema.Type<typeof ExportedInstanceGroupSchema>

export const JobSearchHitSchema = Schema.Struct({
  dancer: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'JobSearchHit' })

export type JobSearchHit = Schema.Schema.Type<typeof JobSearchHitSchema>

export const LogSearchHitSchema = Schema.Struct({
  ts: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'timestamp of the log line itself, not of the file containing it' }),
  host: Schema.String,
  level: Schema.Literals(['TRACE', 'DEBUG', 'INFO', 'WARN', 'ERROR']),
  target: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'the tracing target that emitted the line',
    }),
  ),
  message: Schema.String,
  file_path: Schema.String.annotate({ description: 'the log file the line came from' }),
  line_no: Schema.Number.check(Schema.isInt()).annotate({
    description: 'offset of the line within its file',
  }),
}).annotate({ identifier: 'LogSearchHit' })

export type LogSearchHit = Schema.Schema.Type<typeof LogSearchHitSchema>

export const AutoscalingEventSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  worker_group: Schema.optionalKey(Schema.String),
  event_type: Schema.optionalKey(Schema.String),
  desired_workers: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  reason: Schema.optionalKey(Schema.String),
  applied_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
}).annotate({ identifier: 'AutoscalingEvent' })

export type AutoscalingEvent = Schema.Schema.Type<typeof AutoscalingEventSchema>

export const AutoscalingDecisionSchema = Schema.Struct({
  recorded_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  worker_count: Schema.Number.check(Schema.isInt()),
  occupancy_rate_15s: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  occupancy_rate_5m: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  occupancy_rate_30m: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  jobs_waiting: Schema.Record(Schema.String, Schema.Number.check(Schema.isInt())),
  decision: Schema.String,
}).annotate({ identifier: 'AutoscalingDecision' })

export type AutoscalingDecision = Schema.Schema.Type<typeof AutoscalingDecisionSchema>

export const AutoscalingDiagnosticsSchema = Schema.Struct({
  recording_until: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  recording_started_by: Schema.optionalKey(Schema.NullOr(Schema.String)),
  decision_count: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  decisions: Schema.Array(AutoscalingDecisionSchema),
}).annotate({ identifier: 'AutoscalingDiagnostics' })

export type AutoscalingDiagnostics = Schema.Schema.Type<typeof AutoscalingDiagnosticsSchema>

export const CriticalAlertSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Unique identifier for the alert',
    }),
  ),
  alert_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Type of alert (e.g., critical_error)' }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'The message content of the alert' }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Time when the alert was created' }),
  ),
  acknowledged: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Acknowledgment status of the alert, can be true, false, or null if not set',
    }),
  ),
  workspace_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Workspace id if the alert is in the scope of a workspace',
    }),
  ),
}).annotate({ identifier: 'CriticalAlert' })

export type CriticalAlert = Schema.Schema.Type<typeof CriticalAlertSchema>

export const CaptureTriggerKindSchema = Schema.Literals([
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
]).annotate({ identifier: 'CaptureTriggerKind' })

export type CaptureTriggerKind = Schema.Schema.Type<typeof CaptureTriggerKindSchema>

export const CaptureSchema = Schema.Struct({
  trigger_kind: CaptureTriggerKindSchema,
  main_args: Schema.Unknown,
  preprocessor_args: Schema.Unknown,
  id: Schema.Number.check(Schema.isInt()),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
}).annotate({ identifier: 'Capture' })

export type Capture = Schema.Schema.Type<typeof CaptureSchema>

export const CaptureConfigSchema = Schema.Struct({
  trigger_config: Schema.optionalKey(Schema.Unknown),
  trigger_kind: CaptureTriggerKindSchema,
  error: Schema.optionalKey(Schema.String),
  last_server_ping: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
}).annotate({ identifier: 'CaptureConfig' })

export type CaptureConfig = Schema.Schema.Type<typeof CaptureConfigSchema>

export const RoleCapabilitiesPatchSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.Boolean),
  flows: Schema.optionalKey(AuthorLevelSchema),
  apps: Schema.optionalKey(AuthorLevelSchema),
  manage_schedules: Schema.optionalKey(Schema.Boolean),
  manage_triggers: Schema.optionalKey(Schema.Boolean),
  run: Schema.optionalKey(Schema.Boolean),
  fork: Schema.optionalKey(Schema.Boolean),
  visibility: Schema.optionalKey(Schema.Record(Schema.String, Schema.Boolean)),
})
  .annotate({
    description: 'A partial RoleCapabilities; an unset key falls through to the layer below.',
  })
  .annotate({ identifier: 'RoleCapabilitiesPatch' })

export type RoleCapabilitiesPatch = Schema.Schema.Type<typeof RoleCapabilitiesPatchSchema>

export const RoleDefinitionSchema = Schema.Struct({
  name: Schema.String,
  label: Schema.optionalKey(Schema.String),
  capabilities: Schema.optionalKey(RoleCapabilitiesPatchSchema),
})
  .annotate({ description: 'One entry of the `workspace_roles` instance setting.' })
  .annotate({ identifier: 'RoleDefinition' })

export type RoleDefinition = Schema.Schema.Type<typeof RoleDefinitionSchema>

export const RoleOverrideSchema = Schema.Struct({
  label: Schema.optionalKey(Schema.String),
  capabilities: Schema.optionalKey(RoleCapabilitiesPatchSchema),
}).annotate({ identifier: 'RoleOverride' })

export type RoleOverride = Schema.Schema.Type<typeof RoleOverrideSchema>

export const RoleOverridesSchema = Schema.Record(Schema.String, RoleOverrideSchema)
  .annotate({
    description:
      "A workspace's overrides keyed by role name; a name the instance does not define adds a workspace-only role (EE).",
  })
  .annotate({ identifier: 'RoleOverrides' })

export type RoleOverrides = Schema.Schema.Type<typeof RoleOverridesSchema>

export const EffectiveRoleSchema = Schema.Struct({
  name: Schema.String,
  label: Schema.String,
  capabilities: RoleCapabilitiesSchema,
  source: Schema.Literals(['instance', 'workspace']),
  overridden: Schema.Boolean,
}).annotate({ identifier: 'EffectiveRole' })

export type EffectiveRole = Schema.Schema.Type<typeof EffectiveRoleSchema>

export const WorkspaceRolesSchema = Schema.Struct({
  roles: Schema.Array(EffectiveRoleSchema),
  overrides: RoleOverridesSchema,
  custom_roles_enabled: Schema.Boolean.annotate({
    description: 'Whether this workspace may add roles of its own.',
  }),
  my_role: Schema.optionalKey(Schema.NullOr(Schema.String)),
  my_capabilities: RoleCapabilitiesSchema,
}).annotate({ identifier: 'WorkspaceRoles' })

export type WorkspaceRoles = Schema.Schema.Type<typeof WorkspaceRolesSchema>

export const DeployEventKindSchema = Schema.Literals(['write', 'delete', 'rename_from'])
  .annotate({
    description:
      'What a deploy event did to the path it is recorded against: `write` (the path holds an item\nafter the event), `delete` (it does not), or `rename_from` (the path was vacated by a rename\nto another path). Create and update are not distinguished. Omitted when no such event has\nbeen recorded for that side, which counts as no evidence.\n',
  })
  .annotate({ identifier: 'DeployEventKind' })

export type DeployEventKind = Schema.Schema.Type<typeof DeployEventKindSchema>

export const DeployEventOriginSchema = Schema.Literals(['authored', 'sync'])
  .annotate({
    description:
      'Who caused a deploy event: `authored` (written in that workspace by the requester) or `sync`\n(applied there by a git-sync pull or a workspace-to-workspace deploy). Only an authored\nremoval is evidence that the workspace dropped the item on purpose. Omitted when no such\nevent has been recorded for that side.\n',
  })
  .annotate({ identifier: 'DeployEventOrigin' })

export type DeployEventOrigin = Schema.Schema.Type<typeof DeployEventOriginSchema>

export const WorkspaceItemDiffSchema = Schema.Struct({
  kind: Schema.Literals([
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
  ]).annotate({ description: 'Type of the item' }),
  path: Schema.String.annotate({ description: 'Path of the item in the workspace' }),
  ahead: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of versions source is ahead of target',
  }),
  behind: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of versions source is behind target',
  }),
  has_changes: Schema.Boolean.annotate({ description: 'Whether the item has any differences' }),
  exists_in_source: Schema.Boolean.annotate({
    description: 'If the item exists in the source workspace',
  }),
  exists_in_fork: Schema.Boolean.annotate({
    description: 'If the item exists in the fork workspace',
  }),
  fork_last_event_kind: Schema.optionalKey(DeployEventKindSchema),
  fork_last_event_origin: Schema.optionalKey(DeployEventOriginSchema),
  source_last_event_kind: Schema.optionalKey(DeployEventKindSchema),
  source_last_event_origin: Schema.optionalKey(DeployEventOriginSchema),
}).annotate({ identifier: 'WorkspaceItemDiff' })

export type WorkspaceItemDiff = Schema.Schema.Type<typeof WorkspaceItemDiffSchema>

export const CompareSummarySchema = Schema.Struct({
  total_diffs: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of items with differences',
  }),
  total_ahead: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of ahead changes',
  }),
  total_behind: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of behind changes',
  }),
  scripts_changed: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of scripts with differences',
  }),
  flows_changed: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of flows with differences',
  }),
  apps_changed: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of apps with differences',
  }),
  resources_changed: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of resources with differences',
  }),
  variables_changed: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of variables with differences',
  }),
  resource_types_changed: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of resource types with differences',
  }),
  folders_changed: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of folders with differences',
  }),
  schedules_changed: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of schedules with differences',
  }),
  triggers_changed: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of triggers with differences (sum across all trigger kinds)',
  }),
  datatable_migrations_changed: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of data table migrations with differences',
  }),
  conflicts: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of items that are both ahead and behind (conflicts)',
  }),
}).annotate({ identifier: 'CompareSummary' })

export type CompareSummary = Schema.Schema.Type<typeof CompareSummarySchema>

export const HiddenItemSchema = Schema.Struct({
  kind: Schema.String.annotate({ description: 'Type of the hidden item' }),
  path: Schema.String.annotate({ description: 'Path of the hidden item' }),
}).annotate({ identifier: 'HiddenItem' })

export type HiddenItem = Schema.Schema.Type<typeof HiddenItemSchema>

export const HiddenItemsSummarySchema = Schema.Struct({
  total: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of hidden items on this side',
  }),
  by_kind: Schema.Record(Schema.String, Schema.Number.check(Schema.isInt())).annotate({
    description: 'Count of hidden items keyed by item kind (always populated)',
  }),
  items: Schema.Array(HiddenItemSchema).annotate({
    description:
      'Kind and path of each hidden item; only populated when the caller is an admin of the relevant side (empty otherwise)',
  }),
}).annotate({ identifier: 'HiddenItemsSummary' })

export type HiddenItemsSummary = Schema.Schema.Type<typeof HiddenItemsSummarySchema>

export const WorkspaceComparisonSchema = Schema.Struct({
  all_ahead_items_visible: Schema.Boolean.annotate({
    description: 'All items with changes ahead are visible by the user of the request.',
  }),
  all_behind_items_visible: Schema.Boolean.annotate({
    description: 'All items with changes behind are visible by the user of the request.',
  }),
  skipped_comparison: Schema.Boolean.annotate({
    description:
      'Whether the comparison was skipped. This happens with old forks that where not being kept track of',
  }),
  diffs: Schema.Array(WorkspaceItemDiffSchema).annotate({
    description: 'List of differences found between workspaces',
  }),
  summary: CompareSummarySchema.annotate({ description: 'Summary statistics of the comparison' }),
  hidden_ahead: HiddenItemsSummarySchema.annotate({
    description: 'Ahead items excluded from `diffs` because they are not visible to the caller',
  }),
  hidden_behind: HiddenItemsSummarySchema.annotate({
    description: 'Behind items excluded from `diffs` because they are not visible to the caller',
  }),
  full_scan_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'For a pair outside the fork lineage, when its candidate set was last seeded by an explicit full scan. Absent when the pair has never been scanned (an empty `diffs` then says nothing about whether the workspaces agree) or when the pair is a lineage pair, which the tally keeps current.',
    }),
  ),
}).annotate({ identifier: 'WorkspaceComparison' })

export type WorkspaceComparison = Schema.Schema.Type<typeof WorkspaceComparisonSchema>

export const ChannelInfoSchema = Schema.Struct({
  channel_id: Schema.String.annotate({
    description: 'The unique identifier of the channel',
    jsonSchemaExamples: ['19:channel123@thread.tacv2'],
  }),
  channel_name: Schema.String.annotate({
    description: 'The display name of the channel',
    jsonSchemaExamples: ['General'],
  }),
  tenant_id: Schema.String.annotate({
    description: 'The Microsoft Teams tenant identifier',
    jsonSchemaExamples: ['12345678-1234-1234-1234-123456789012'],
  }),
  service_url: Schema.String.annotate({
    description: 'The service URL for the channel',
    jsonSchemaExamples: [
      'https://smba.trafficmanager.net/amer/12345678-1234-1234-1234-123456789012/',
    ],
  }),
}).annotate({ identifier: 'ChannelInfo' })

export type ChannelInfo = Schema.Schema.Type<typeof ChannelInfoSchema>

export const TeamInfoSchema = Schema.Struct({
  team_id: Schema.String.annotate({
    description: 'The unique identifier of the Microsoft Teams team',
    jsonSchemaExamples: ['19:abc123def456@thread.tacv2'],
  }),
  team_name: Schema.String.annotate({
    description: 'The display name of the Microsoft Teams team',
    jsonSchemaExamples: ['Engineering Team'],
  }),
  channels: Schema.Array(ChannelInfoSchema).annotate({
    description: 'List of channels within the team',
  }),
}).annotate({ identifier: 'TeamInfo' })

export type TeamInfo = Schema.Schema.Type<typeof TeamInfoSchema>

export const GithubInstallationsSchema = Schema.Array(
  Schema.Struct({
    workspace_id: Schema.optionalKey(Schema.String),
    installation_id: Schema.Number,
    account_id: Schema.String,
    repositories: Schema.Array(Schema.Struct({ name: Schema.String, url: Schema.String })),
    total_count: Schema.Number.annotate({
      description: 'Total number of repositories available for this installation',
    }),
    per_page: Schema.Number.annotate({ description: 'Number of repositories loaded per page' }),
    error: Schema.optionalKey(
      Schema.String.annotate({ description: 'Error message if token retrieval failed' }),
    ),
    github_base_url: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Set for self-managed (GHES) installs. Cloud installs omit this field.',
      }),
    ),
    provisioned_by_admin: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'True when the installation was assigned by the instance super-admin from instance settings. Workspace admins cannot remove these.',
      }),
    ),
  }),
).annotate({ identifier: 'GithubInstallations' })

export type GithubInstallations = Schema.Schema.Type<typeof GithubInstallationsSchema>

export const WorkspaceGithubInstallationSchema = Schema.Struct({
  account_id: Schema.String,
  installation_id: Schema.Number,
}).annotate({ identifier: 'WorkspaceGithubInstallation' })

export type WorkspaceGithubInstallation = Schema.Schema.Type<
  typeof WorkspaceGithubInstallationSchema
>

export const S3ObjectSchema = Schema.Struct({
  s3: Schema.String,
  filename: Schema.optionalKey(Schema.String),
  storage: Schema.optionalKey(Schema.String),
  presigned: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'S3Object' })

export type S3Object = Schema.Schema.Type<typeof S3ObjectSchema>

export const TeamsChannelSchema = Schema.Struct({
  team_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Microsoft Teams team ID' }),
  team_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Microsoft Teams team name' }),
  channel_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Microsoft Teams channel ID' }),
  channel_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Microsoft Teams channel name' }),
}).annotate({ identifier: 'TeamsChannel' })

export type TeamsChannel = Schema.Schema.Type<typeof TeamsChannelSchema>

export const AssetProgressSchema = Schema.Struct({
  asset_kind: AssetKindSchema,
  asset_path: Schema.String,
  status: Schema.Literals(['running', 'materialized', 'failed']),
  row_count: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  ),
  error: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({ identifier: 'AssetProgress' })

export type AssetProgress = Schema.Schema.Type<typeof AssetProgressSchema>

export const MaterializedPartitionSchema = Schema.Struct({
  asset_kind: AssetKindSchema,
  asset_path: Schema.String,
  partition: Schema.String,
  status: Schema.Literals(['running', 'materialized', 'failed']),
  snapshot_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  ),
  row_count: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  ),
  job_id: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  materialized_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  error: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({ identifier: 'MaterializedPartition' })

export type MaterializedPartition = Schema.Schema.Type<typeof MaterializedPartitionSchema>

export const PartitionsInRangeSchema = Schema.Struct({
  producer_path: Schema.String.annotate({
    description:
      'the pipeline script that materializes the asset (managed `// materialize` target, or a partitioned writer using the SDK helpers) — the runnable a backfill launches',
  }),
  partition_kind: Schema.Literals(['daily', 'hourly', 'weekly', 'monthly', 'dynamic']),
  partitions: Schema.Array(
    Schema.Struct({
      partition: Schema.String,
      status: Schema.Literals(['missing', 'running', 'materialized', 'failed']),
    }),
  ),
}).annotate({ identifier: 'PartitionsInRange' })

export type PartitionsInRange = Schema.Schema.Type<typeof PartitionsInRangeSchema>

export const AssetSchemaVersionSchema = Schema.Struct({
  version: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  columns: Schema.Array(Schema.Struct({ name: Schema.String, type: Schema.String })),
  snapshot_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  ),
  job_id: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  captured_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
}).annotate({ identifier: 'AssetSchemaVersion' })

export type AssetSchemaVersion = Schema.Schema.Type<typeof AssetSchemaVersionSchema>

export const AssetSchema = Schema.Struct({ path: Schema.String, kind: AssetKindSchema }).annotate({
  identifier: 'Asset',
})

export type Asset = Schema.Schema.Type<typeof AssetSchema>

export const DataMetricSchema = Schema.Struct({
  script_path: Schema.String.annotate({
    description: 'The declaring script, and the path reads are authorized against',
  }),
  table_path: Schema.String.annotate({
    description:
      'Canonical scheme-less DuckLake path, `<lake>/<schema>.<table>` (schema defaults to `main`)',
  }),
  kind: Schema.Literals(['measure', 'dimension']),
  name: Schema.String,
  expr: Schema.String,
  filter: Schema.optionalKey(
    Schema.String.annotate({ description: "Row predicate from a measure's trailing `where`" }),
  ),
})
  .annotate({
    description:
      "One `// measure` or `// dimension` declaration, as catalogued from the\nscript that materializes the table. `expr` and `filter` are the author's\nown SQL: a reader renders a measure as `expr` plus, when `filter` is set,\na trailing `FILTER (WHERE filter)`.\n",
  })
  .annotate({ identifier: 'DataMetric' })

export type DataMetric = Schema.Schema.Type<typeof DataMetricSchema>

export const ContractWarningSchema = Schema.Struct({
  kind: Schema.Literals([
    'missing_column',
    'missing_lineage_source',
    'missing_relationship_column',
    'relationship_type_mismatch',
    'missing_measure_column',
    'missing_dimension_column',
    'non_aggregate_measure',
    'suppressed',
  ]),
  asset_path: Schema.String,
  column: Schema.optionalKey(Schema.String),
  expected_type: Schema.optionalKey(Schema.String),
  found_type: Schema.optionalKey(Schema.String),
  schema_version: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  captured_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  message: Schema.String,
})
  .annotate({
    description:
      "One save-time schema-contract warning: a consumer reference that does\nnot match the referenced asset's latest captured schema.\n`schema_version`/`captured_at` identify the capture the check ran\nagainst (as-of the producer's last run, not its latest save).\n",
  })
  .annotate({ identifier: 'ContractWarning' })

export type ContractWarning = Schema.Schema.Type<typeof ContractWarningSchema>

export const VolumeSchema = Schema.Struct({
  name: Schema.String,
  size_bytes: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  file_count: Schema.Number.check(Schema.isInt()),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  created_by: Schema.String,
  updated_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  last_used_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  extra_perms: Schema.optionalKey(Schema.Unknown),
}).annotate({ identifier: 'Volume' })

export type Volume = Schema.Schema.Type<typeof VolumeSchema>

export const ProtectionRuleKindSchema = Schema.Literals([
  'DisableDirectDeployment',
  'DisableWorkspaceForking',
  'RestrictDeployToDeployers',
  'RestrictAnonymousAppDeployment',
  'RestrictPublicRunSharing',
  'RestrictGuestAppDeployment',
  'RequireIsolatedForks',
  'RequireSso',
]).annotate({ identifier: 'ProtectionRuleKind' })

export type ProtectionRuleKind = Schema.Schema.Type<typeof ProtectionRuleKindSchema>

export const ProtectionRulesSchema = Schema.Array(ProtectionRuleKindSchema)
  .annotate({ description: 'Configuration of protection restrictions' })
  .annotate({ identifier: 'ProtectionRules' })

export type ProtectionRules = Schema.Schema.Type<typeof ProtectionRulesSchema>

export const RuleBypasserGroupsSchema = Schema.Array(Schema.String)
  .annotate({ description: 'Groups that can bypass this ruleset' })
  .annotate({ identifier: 'RuleBypasserGroups' })

export type RuleBypasserGroups = Schema.Schema.Type<typeof RuleBypasserGroupsSchema>

export const RuleBypasserUsersSchema = Schema.Array(Schema.String)
  .annotate({ description: 'Users that can bypass this ruleset' })
  .annotate({ identifier: 'RuleBypasserUsers' })

export type RuleBypasserUsers = Schema.Schema.Type<typeof RuleBypasserUsersSchema>

export const ForkRoleMappingSchema = Schema.Record(Schema.String, Schema.String)
  .annotate({
    description:
      'Role a member of this workspace gets in a fork of it, keyed by the role it holds here. Unmapped roles carry over unchanged; where two rulesets map the same role, the first by name wins. On update, omitting it leaves the stored mapping unchanged.',
  })
  .annotate({ identifier: 'ForkRoleMapping' })

export type ForkRoleMapping = Schema.Schema.Type<typeof ForkRoleMappingSchema>

export const ProtectionRulesetSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Unique name for the protection rule',
    jsonSchemaExamples: ['Production Protection'],
  }),
  workspace_id: Schema.optionalKey(Schema.String),
  rules: ProtectionRulesSchema,
  bypass_groups: RuleBypasserGroupsSchema,
  bypass_users: RuleBypasserUsersSchema,
  fork_role_mapping: Schema.optionalKey(ForkRoleMappingSchema),
})
  .annotate({
    description: 'A workspace protection rule defining restrictions and bypass permissions',
  })
  .annotate({ identifier: 'ProtectionRuleset' })

export type ProtectionRuleset = Schema.Schema.Type<typeof ProtectionRulesetSchema>

export const GuestEntrySchema = Schema.Struct({
  workspace_id: Schema.String,
  app_path: Schema.String,
})
  .annotate({ description: 'What a signed-out visitor needs to start a guest sign-in.' })
  .annotate({ identifier: 'GuestEntry' })

export type GuestEntry = Schema.Schema.Type<typeof GuestEntrySchema>

export const DeploymentRequestEligibleDeployerSchema = Schema.Struct({
  username: Schema.String,
  email: Schema.String,
  is_admin: Schema.Boolean,
}).annotate({ identifier: 'DeploymentRequestEligibleDeployer' })

export type DeploymentRequestEligibleDeployer = Schema.Schema.Type<
  typeof DeploymentRequestEligibleDeployerSchema
>

export const DeploymentRequestAssigneeSchema = Schema.Struct({
  username: Schema.String,
  email: Schema.String,
}).annotate({ identifier: 'DeploymentRequestAssignee' })

export type DeploymentRequestAssignee = Schema.Schema.Type<typeof DeploymentRequestAssigneeSchema>

export const DeploymentRequestCommentSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  parent_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  ),
  author: Schema.String,
  author_email: Schema.String,
  body: Schema.String,
  anchor_kind: Schema.optionalKey(Schema.NullOr(Schema.String)),
  anchor_path: Schema.optionalKey(Schema.NullOr(Schema.String)),
  obsolete: Schema.Boolean,
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
}).annotate({ identifier: 'DeploymentRequestComment' })

export type DeploymentRequestComment = Schema.Schema.Type<typeof DeploymentRequestCommentSchema>

export const DeploymentRequestSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  source_workspace_id: Schema.String,
  fork_workspace_id: Schema.String,
  requested_by: Schema.String,
  requested_by_email: Schema.String,
  requested_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  assignees: Schema.Array(DeploymentRequestAssigneeSchema),
  comments: Schema.Array(DeploymentRequestCommentSchema),
}).annotate({ identifier: 'DeploymentRequest' })

export type DeploymentRequest = Schema.Schema.Type<typeof DeploymentRequestSchema>

export const QuotaInfoSchema = Schema.Struct({
  used: Schema.Number.check(Schema.isInt()),
  limit: Schema.Number.check(Schema.isInt()),
  prunable: Schema.Number.check(Schema.isInt()),
}).annotate({ identifier: 'QuotaInfo' })

export type QuotaInfo = Schema.Schema.Type<typeof QuotaInfoSchema>

export const NativeServiceNameSchema = Schema.Literals(['nextcloud', 'google', 'github']).annotate({
  identifier: 'NativeServiceName',
})

export type NativeServiceName = Schema.Schema.Type<typeof NativeServiceNameSchema>

export const NativeTriggerSchema = Schema.Struct({
  external_id: Schema.String.annotate({
    description: 'The unique identifier from the external service',
  }),
  workspace_id: Schema.String.annotate({ description: 'The workspace this trigger belongs to' }),
  service_name: NativeServiceNameSchema,
  script_path: Schema.String.annotate({
    description: 'The path to the script or flow that will be triggered',
  }),
  is_flow: Schema.Boolean.annotate({
    description: 'Whether the trigger targets a flow (true) or a script (false)',
  }),
  service_config: Schema.Unknown.annotate({
    description: 'Configuration for the trigger including event_type and service_config',
  }),
  error: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Error message if the trigger is in an error state',
    }),
  ),
  summary: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Short summary to be displayed when listed',
    }),
  ),
  enabled: Schema.Boolean.annotate({
    description: 'Whether the trigger starts a job when it fires',
  }),
  connection_path: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Path of the connection the trigger acts through on the external service',
    }),
  ),
})
  .annotate({ description: 'A native trigger stored in Windmill' })
  .annotate({ identifier: 'NativeTrigger' })

export type NativeTrigger = Schema.Schema.Type<typeof NativeTriggerSchema>

export const NativeTriggerWithExternalSchema = Schema.Struct({
  external_id: Schema.String.annotate({
    description: 'The unique identifier from the external service',
  }),
  workspace_id: Schema.String.annotate({ description: 'The workspace this trigger belongs to' }),
  service_name: NativeServiceNameSchema,
  script_path: Schema.String.annotate({
    description: 'The path to the script or flow that will be triggered',
  }),
  is_flow: Schema.Boolean.annotate({
    description: 'Whether the trigger targets a flow (true) or a script (false)',
  }),
  service_config: Schema.Unknown.annotate({
    description: 'Configuration for the trigger including event_type and service_config',
  }),
  error: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Error message if the trigger is in an error state',
    }),
  ),
  summary: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Short summary to be displayed when listed',
    }),
  ),
  enabled: Schema.Boolean.annotate({
    description: 'Whether the trigger starts a job when it fires',
  }),
  connection_path: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Path of the connection the trigger acts through on the external service',
    }),
  ),
  external_data: Schema.NullOr(Schema.Unknown).annotate({
    description:
      'Configuration data from the external service. Null when the service has no such API, or when it could not be read — see external_error.',
  }),
  external_error: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Why the external service configuration could not be read. When set, external_data is null and the configuration Windmill stored is returned instead.',
    }),
  ),
})
  .annotate({
    description: 'Full trigger response containing both Windmill data and external service data',
  })
  .annotate({ identifier: 'NativeTriggerWithExternal' })

export type NativeTriggerWithExternal = Schema.Schema.Type<typeof NativeTriggerWithExternalSchema>

export const WorkspaceOAuthConfigSchema = Schema.Struct({
  client_id: Schema.String.annotate({ description: 'The OAuth client ID for the workspace' }),
  client_secret: Schema.String.annotate({
    description: 'The OAuth client secret for the workspace',
  }),
  base_url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'The base URL of the workspace',
  }),
  redirect_uri: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'The redirect URI registered on the OAuth app. Absent for an app saved before it was stored, which uses the workspace settings page.',
    }),
  ),
}).annotate({ identifier: 'WorkspaceOAuthConfig' })

export type WorkspaceOAuthConfig = Schema.Schema.Type<typeof WorkspaceOAuthConfigSchema>

export const WorkspaceIntegrationsSchema = Schema.Struct({
  service_name: NativeServiceNameSchema,
  oauth_data: Schema.optionalKey(Schema.NullOr(WorkspaceOAuthConfigSchema)),
}).annotate({ identifier: 'WorkspaceIntegrations' })

export type WorkspaceIntegrations = Schema.Schema.Type<typeof WorkspaceIntegrationsSchema>

export const WebhookRequestTypeSchema = Schema.Literals(['async', 'sync'])
  .annotate({ description: 'The type of webhook request (define possible values here)' })
  .annotate({ identifier: 'WebhookRequestType' })

export type WebhookRequestType = Schema.Schema.Type<typeof WebhookRequestTypeSchema>

export const WebhookEventSchema = Schema.Struct({
  type: Schema.Literal('webhook'),
  request_type: WebhookRequestTypeSchema,
}).annotate({ identifier: 'WebhookEvent' })

export type WebhookEvent = Schema.Schema.Type<typeof WebhookEventSchema>

export const NativeTriggerDataSchema = Schema.Struct({
  script_path: Schema.String.annotate({
    description: 'The path to the script or flow that will be triggered',
  }),
  is_flow: Schema.Boolean.annotate({
    description: 'Whether the trigger targets a flow (true) or a script (false)',
  }),
  service_config: Schema.Unknown.annotate({
    description: 'Service-specific configuration (e.g., event types, filters)',
  }),
  summary: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Short summary to be displayed when listed',
    }),
  ),
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether the trigger starts a job when it fires. Honoured on create only, so a trigger can be registered already paused; an update ignores it and setenabled is the only way to change an existing trigger's state. Defaults to true.",
    }),
  ),
  connection_path: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "Path of the connection the trigger acts through. Honoured on create only; an update keeps the trigger's connection. When omitted on create, the caller's only usable connection for the service is used.",
    }),
  ),
})
  .annotate({ description: 'Data for creating or updating a native trigger' })
  .annotate({ identifier: 'NativeTriggerData' })

export type NativeTriggerData = Schema.Schema.Type<typeof NativeTriggerDataSchema>

export const NativeTriggerConnectionSchema = Schema.Struct({
  path: Schema.String.annotate({
    description: 'Path of the resource and variable holding the connection',
  }),
  owner: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Username of whoever connected the account, when the caller can read its resource',
    }),
  ),
  workspace: Schema.Boolean.annotate({
    description: 'Whether this is the workspace connection, which every member may use',
  }),
  scopes: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description: 'Scopes the account was connected with; absent when unknown',
    }),
  ),
  missing_scopes: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description: "Scopes the service's triggers need that the account lacks; absent when unknown",
    }),
  ),
})
  .annotate({
    description: 'An account connected for native triggers, stored as an OAuth resource',
  })
  .annotate({ identifier: 'NativeTriggerConnection' })

export type NativeTriggerConnection = Schema.Schema.Type<typeof NativeTriggerConnectionSchema>

export const CreateTriggerResponseSchema = Schema.Struct({
  external_id: Schema.String.annotate({
    description: 'The external ID of the created trigger from the external service',
  }),
})
  .annotate({ description: 'Response returned when a native trigger is created' })
  .annotate({ identifier: 'CreateTriggerResponse' })

export type CreateTriggerResponse = Schema.Schema.Type<typeof CreateTriggerResponseSchema>

export const SyncResultSchema = Schema.Struct({
  already_in_sync: Schema.Boolean,
  added_count: Schema.Number.check(Schema.isInt()),
  added_triggers: Schema.Array(Schema.String),
  total_external: Schema.Number.check(Schema.isInt()),
  total_windmill: Schema.Number.check(Schema.isInt()),
}).annotate({ identifier: 'SyncResult' })

export type SyncResult = Schema.Schema.Type<typeof SyncResultSchema>

export const NextCloudEventTypeSchema = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
  description: Schema.optionalKey(Schema.String),
  category: Schema.optionalKey(Schema.String),
  path: Schema.String,
}).annotate({ identifier: 'NextCloudEventType' })

export type NextCloudEventType = Schema.Schema.Type<typeof NextCloudEventTypeSchema>

export const GoogleCalendarEntrySchema = Schema.Struct({
  id: Schema.String,
  summary: Schema.String,
  primary: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
}).annotate({ identifier: 'GoogleCalendarEntry' })

export type GoogleCalendarEntry = Schema.Schema.Type<typeof GoogleCalendarEntrySchema>

export const GoogleDriveFileSchema = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
  mime_type: Schema.String,
  is_folder: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
}).annotate({ identifier: 'GoogleDriveFile' })

export type GoogleDriveFile = Schema.Schema.Type<typeof GoogleDriveFileSchema>

export const GoogleDriveFilesResponseSchema = Schema.Struct({
  files: Schema.Array(GoogleDriveFileSchema),
  next_page_token: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'GoogleDriveFilesResponse' })

export type GoogleDriveFilesResponse = Schema.Schema.Type<typeof GoogleDriveFilesResponseSchema>

export const SharedDriveEntrySchema = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
}).annotate({ identifier: 'SharedDriveEntry' })

export type SharedDriveEntry = Schema.Schema.Type<typeof SharedDriveEntrySchema>

export const GithubRepoEntrySchema = Schema.Struct({
  full_name: Schema.String,
  name: Schema.String,
  owner: Schema.String,
  private: Schema.Boolean,
}).annotate({ identifier: 'GithubRepoEntry' })

export type GithubRepoEntry = Schema.Schema.Type<typeof GithubRepoEntrySchema>

export const HubProjectSlugSchema = Schema.String.check(
  Schema.isPattern(/^[a-z0-9][a-z0-9-]*[a-z0-9]$/),
  Schema.makeFilter((input) => [...input].length >= 3, {
    expected: 'a string of at least 3 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 50, {
    expected: 'a string of at most 50 characters',
  }),
)
  .annotate({
    description:
      'hub project slug (3-50 chars, lowercase alphanumeric and hyphens, no leading/trailing hyphen)',
  })
  .annotate({ identifier: 'HubProjectSlug' })

export type HubProjectSlug = Schema.Schema.Type<typeof HubProjectSlugSchema>

export const PublishDraftBodySchema = Schema.Struct({
  slug: HubProjectSlugSchema,
  name: Schema.String,
  summary: Schema.String,
  readme: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'PublishDraftBody' })

export type PublishDraftBody = Schema.Schema.Type<typeof PublishDraftBodySchema>

export const PublishScriptBodySchema = Schema.Struct({
  summary: Schema.String,
  app: Schema.String,
  description: Schema.optionalKey(Schema.String),
  kind: Schema.optionalKey(Schema.String),
  content: Schema.String,
  language: Schema.String,
  schema: Schema.optionalKey(Schema.Struct({})),
  lockfile: Schema.optionalKey(Schema.String),
  path: Schema.optionalKey(Schema.String),
  source_path: Schema.optionalKey(Schema.String),
  project_slug: HubProjectSlugSchema,
}).annotate({ identifier: 'PublishScriptBody' })

export type PublishScriptBody = Schema.Schema.Type<typeof PublishScriptBodySchema>

export const PublishFlowInnerSchema = Schema.Struct({
  summary: Schema.String,
  description: Schema.optionalKey(Schema.String),
  value: Schema.Struct({}),
  schema: Schema.optionalKey(Schema.Struct({})),
}).annotate({ identifier: 'PublishFlowInner' })

export type PublishFlowInner = Schema.Schema.Type<typeof PublishFlowInnerSchema>

export const PublishFlowBodySchema = Schema.Struct({
  flow: PublishFlowInnerSchema,
  apps: Schema.Array(Schema.String),
  path: Schema.optionalKey(Schema.String),
  source_path: Schema.optionalKey(Schema.String),
  project_slug: HubProjectSlugSchema,
}).annotate({ identifier: 'PublishFlowBody' })

export type PublishFlowBody = Schema.Schema.Type<typeof PublishFlowBodySchema>

export const PublishAppBodySchema = Schema.Struct({
  app: Schema.Struct({}),
  apps: Schema.Array(Schema.String),
  description: Schema.optionalKey(Schema.String),
  summary: Schema.String,
  path: Schema.optionalKey(Schema.String),
  source_path: Schema.optionalKey(Schema.String),
  project_slug: HubProjectSlugSchema,
}).annotate({ identifier: 'PublishAppBody' })

export type PublishAppBody = Schema.Schema.Type<typeof PublishAppBodySchema>

export const PublishRawAppBodySchema = Schema.Struct({
  raw: Schema.String,
  apps: Schema.Array(Schema.String),
  description: Schema.optionalKey(Schema.String),
  summary: Schema.String,
  path: Schema.optionalKey(Schema.String),
  source_path: Schema.optionalKey(Schema.String),
  project_slug: HubProjectSlugSchema,
}).annotate({ identifier: 'PublishRawAppBody' })

export type PublishRawAppBody = Schema.Schema.Type<typeof PublishRawAppBodySchema>

export const RecordingBodySchema = Schema.Struct({
  recording: Schema.optionalKey(Schema.Struct({})),
  project_slug: HubProjectSlugSchema,
}).annotate({ identifier: 'RecordingBody' })

export type RecordingBody = Schema.Schema.Type<typeof RecordingBodySchema>

export const PipelineRecordingBodySchema = Schema.Struct({
  recording: Schema.optionalKey(Schema.Struct({})),
}).annotate({ identifier: 'PipelineRecordingBody' })

export type PipelineRecordingBody = Schema.Schema.Type<typeof PipelineRecordingBodySchema>

export const ProjectLogoBodySchema = Schema.Struct({
  logo: Schema.NullOr(
    Schema.Struct({
      b64: Schema.String.annotate({
        description: 'base64-encoded image bytes (decoded size max 512KB)',
      }),
      mime: Schema.Literals(['image/png', 'image/svg+xml']),
    }),
  ).annotate({ description: "the logo to set, or null to clear the project's current logo" }),
}).annotate({ identifier: 'ProjectLogoBody' })

export type ProjectLogoBody = Schema.Schema.Type<typeof ProjectLogoBodySchema>

export const PublishResourceTypeBodySchema = Schema.Struct({
  name: Schema.String,
  schema: Schema.optionalKey(Schema.Struct({})),
  description: Schema.optionalKey(Schema.String),
  project_slug: HubProjectSlugSchema,
}).annotate({ identifier: 'PublishResourceTypeBody' })

export type PublishResourceTypeBody = Schema.Schema.Type<typeof PublishResourceTypeBodySchema>

export const PublishResourceBodySchema = Schema.Struct({
  path: Schema.String,
  resource_type: Schema.String,
}).annotate({ identifier: 'PublishResourceBody' })

export type PublishResourceBody = Schema.Schema.Type<typeof PublishResourceBodySchema>

export const PublishResourcesBodySchema = Schema.Struct({
  resources: Schema.Array(PublishResourceBodySchema),
  project_slug: HubProjectSlugSchema,
}).annotate({ identifier: 'PublishResourcesBody' })

export type PublishResourcesBody = Schema.Schema.Type<typeof PublishResourcesBodySchema>

export const PublishTriggerBodySchema = Schema.Struct({
  path: Schema.String,
  kind: Schema.String,
  summary: Schema.optionalKey(Schema.NullOr(Schema.String)),
  description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  config: Schema.Struct({}),
  script_ask_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  ),
  flow_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  ),
}).annotate({ identifier: 'PublishTriggerBody' })

export type PublishTriggerBody = Schema.Schema.Type<typeof PublishTriggerBodySchema>

export const PublishTriggersBodySchema = Schema.Struct({
  triggers: Schema.Array(PublishTriggerBodySchema),
  project_slug: HubProjectSlugSchema,
}).annotate({ identifier: 'PublishTriggersBody' })

export type PublishTriggersBody = Schema.Schema.Type<typeof PublishTriggersBodySchema>

export const PublishMigrationBodySchema = Schema.Struct({
  datatable_name: Schema.String,
  sql: Schema.String,
  sql_down: Schema.optionalKey(
    Schema.String.annotate({ description: 'defaults to an empty string when omitted' }),
  ),
  enabled: Schema.Boolean,
})
  .annotate({
    description: 'one best-effort data table migration attached to a project (per data table)',
  })
  .annotate({ identifier: 'PublishMigrationBody' })

export type PublishMigrationBody = Schema.Schema.Type<typeof PublishMigrationBodySchema>

export const PublishMigrationsBodySchema = Schema.Struct({
  migrations: Schema.Array(PublishMigrationBodySchema),
  project_slug: HubProjectSlugSchema,
}).annotate({ identifier: 'PublishMigrationsBody' })

export type PublishMigrationsBody = Schema.Schema.Type<typeof PublishMigrationsBodySchema>

export const GetDraftParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    ).pipe(
      Schema.decodeTo(
        Schema.Boolean,
        SchemaTransformation.transform({
          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
          encode: (output) => (output ? 'true' : 'false'),
        }),
      ),
    ),
  ),
)
export const IncludeDraftOnlyParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    ).pipe(
      Schema.decodeTo(
        Schema.Boolean,
        SchemaTransformation.transform({
          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
          encode: (output) => (output ? 'true' : 'false'),
        }),
      ),
    ),
  ),
)
export const IdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const KeyParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const DangerouslyRevealSecretsParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    ).pipe(
      Schema.decodeTo(
        Schema.Boolean,
        SchemaTransformation.transform({
          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
          encode: (output) => (output ? 'true' : 'false'),
        }),
      ),
    ),
  ),
)
export const WorkspaceIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const SkipCiTestsParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    ).pipe(
      Schema.decodeTo(
        Schema.Boolean,
        SchemaTransformation.transform({
          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
          encode: (output) => (output ? 'true' : 'false'),
        }),
      ),
    ),
  ),
)
export const TablePreviewS3ResourcePathParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String),
)
export const TablePreviewCsvHasHeaderParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    ).pipe(
      Schema.decodeTo(
        Schema.Boolean,
        SchemaTransformation.transform({
          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
          encode: (output) => (output ? 'true' : 'false'),
        }),
      ),
    ),
  ),
)
export const TablePreviewFiltersParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const HubPublishFolderParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const PublicationNameParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const VersionIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
      Schema.decodeTo(
        Schema.Finite,
        SchemaTransformation.transform({
          decode: (input) => Number(input),
          encode: (output) => String(output),
        }),
      ),
    ),
  ),
)
export const TokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const AccountIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .check(Schema.isInt()),
  ),
)
export const ClientNameParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const ScriptPathParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const ScriptHashParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const JobIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.check(Schema.isUUID())),
)
export const PathParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const GcpProjectIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const S3SigParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const S3ExpParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const CustomPathParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const SdkConsentParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    ).pipe(
      Schema.decodeTo(
        Schema.Boolean,
        SchemaTransformation.transform({
          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
          encode: (output) => (output ? 'true' : 'false'),
        }),
      ),
    ),
  ),
)
export const PathIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .check(Schema.isInt()),
  ),
)
export const PathVersionParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .check(Schema.isInt()),
  ),
)
export const NameParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const PageParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .check(Schema.isInt()),
  ),
)
export const PerPageParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .check(Schema.isInt()),
  ),
)
export const JobTriggerKindParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const OrderDescParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    ).pipe(
      Schema.decodeTo(
        Schema.Boolean,
        SchemaTransformation.transform({
          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
          encode: (output) => (output ? 'true' : 'false'),
        }),
      ),
    ),
  ),
)
export const CreatedByParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const LabelParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const WorkerParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const ParentJobParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.check(Schema.isUUID())),
)
export const WorkerTagParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const CacheTtlParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const RunRetryParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const NewJobIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.check(Schema.isUUID())),
)
export const IncludeHeaderParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const QueueLimitParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const SkipPreprocessorParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    ).pipe(
      Schema.decodeTo(
        Schema.Boolean,
        SchemaTransformation.transform({
          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
          encode: (output) => (output ? 'true' : 'false'),
        }),
      ),
    ),
  ),
)
export const PayloadParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const ScriptStartPathParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const SchedulePathParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const TriggerPathParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const ScriptExactPathParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const ScriptExactHashParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const CreatedBeforeParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
)
export const CreatedAfterParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
)
export const StartedBeforeParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
)
export const StartedAfterParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
)
export const BeforeParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
)
export const CompletedBeforeParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
)
export const CompletedAfterParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
)
export const CreatedAfterQueueParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
)
export const CreatedBeforeQueueParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
)
export const SuccessParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    ).pipe(
      Schema.decodeTo(
        Schema.Boolean,
        SchemaTransformation.transform({
          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
          encode: (output) => (output ? 'true' : 'false'),
        }),
      ),
    ),
  ),
)
export const ScheduledForBeforeNowParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    ).pipe(
      Schema.decodeTo(
        Schema.Boolean,
        SchemaTransformation.transform({
          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
          encode: (output) => (output ? 'true' : 'false'),
        }),
      ),
    ),
  ),
)
export const SuspendedParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    ).pipe(
      Schema.decodeTo(
        Schema.Boolean,
        SchemaTransformation.transform({
          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
          encode: (output) => (output ? 'true' : 'false'),
        }),
      ),
    ),
  ),
)
export const RunningParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    ).pipe(
      Schema.decodeTo(
        Schema.Boolean,
        SchemaTransformation.transform({
          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
          encode: (output) => (output ? 'true' : 'false'),
        }),
      ),
    ),
  ),
)
export const AllowWildcardsParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    ).pipe(
      Schema.decodeTo(
        Schema.Boolean,
        SchemaTransformation.transform({
          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
          encode: (output) => (output ? 'true' : 'false'),
        }),
      ),
    ),
  ),
)
export const ArgsFilterParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const TagParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const ResultFilterParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const AfterParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
)
export const UsernameParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const OperationParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const ResourceNameParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const ActionKindParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['Create', 'Update', 'Delete', 'Execute'])),
)
export const JobKindsParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const RunnableIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const RunnableTypeQueryParamsSchema = resolver(Schema.toStandardSchemaV1(RunnableTypeSchema))
export const InputIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const GetStartedParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    ).pipe(
      Schema.decodeTo(
        Schema.Boolean,
        SchemaTransformation.transform({
          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
          encode: (output) => (output ? 'true' : 'false'),
        }),
      ),
    ),
  ),
)
export const ConcurrencyIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const RunnableKindParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['script', 'flow'])),
)

export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
export const CookieAuthSecurityScheme = { type: 'apiKey', in: 'cookie', name: 'token' }
