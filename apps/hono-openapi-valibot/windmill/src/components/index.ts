import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const AssetKindSchema = v.pipe(
  v.picklist(['s3object', 'resource', 'ducklake', 'datatable', 'volume', 'dbt']),
  v.metadata({ ref: 'AssetKind' }),
)

export type AssetKind = v.InferOutput<typeof AssetKindSchema>

export const DbtAssetProvenanceSchema = v.pipe(
  v.pipe(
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
                v.description(
                  "Lowercased. dbt's severity decides whether a failure fails the run.",
                ),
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
  ),
  v.metadata({ ref: 'DbtAssetProvenance' }),
)

export type DbtAssetProvenance = v.InferOutput<typeof DbtAssetProvenanceSchema>

export const AssetUsageKindSchema = v.pipe(
  v.picklist(['script', 'flow', 'job']),
  v.metadata({ ref: 'AssetUsageKind' }),
)

export type AssetUsageKind = v.InferOutput<typeof AssetUsageKindSchema>

export const AssetUsageAccessTypeSchema = v.pipe(
  v.nullable(v.picklist(['r', 'w', 'rw'])),
  v.metadata({ ref: 'AssetUsageAccessType' }),
)

export type AssetUsageAccessType = v.InferOutput<typeof AssetUsageAccessTypeSchema>

export const AssetGraphSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AssetGraph' }),
)

export type AssetGraph = v.InferOutput<typeof AssetGraphSchema>

export const DbtColumnLineageSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'DbtColumnLineage' }),
)

export type DbtColumnLineage = v.InferOutput<typeof DbtColumnLineageSchema>

export const UserDraftOverlaySchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'UserDraftOverlay' }),
)

export type UserDraftOverlay = v.InferOutput<typeof UserDraftOverlaySchema>

export const UserDraftItemKindSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'UserDraftItemKind' }),
)

export type UserDraftItemKind = v.InferOutput<typeof UserDraftItemKindSchema>

export const DraftItemRefSchema = v.pipe(
  v.object({ kind: UserDraftItemKindSchema, path: v.string() }),
  v.metadata({ ref: 'DraftItemRef' }),
)

export type DraftItemRef = v.InferOutput<typeof DraftItemRefSchema>

export const StaticTransformSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'StaticTransform' }),
)

export type StaticTransform = v.InferOutput<typeof StaticTransformSchema>

export const JavascriptTransformSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'JavascriptTransform' }),
)

export type JavascriptTransform = v.InferOutput<typeof JavascriptTransformSchema>

export const AiTransformSchema = v.pipe(
  v.pipe(
    v.object({ type: v.literal('ai') }),
    v.description(
      'Value resolved by the AI runtime for this input. The AI engine decides how to satisfy the parameter.',
    ),
  ),
  v.metadata({ ref: 'AiTransform' }),
)

export type AiTransform = v.InferOutput<typeof AiTransformSchema>

export const InputTransformSchema = v.pipe(
  v.pipe(
    v.union([
      v.intersect([StaticTransformSchema, v.object({ type: v.literal('static') })]),
      v.intersect([JavascriptTransformSchema, v.object({ type: v.literal('javascript') })]),
      v.intersect([AiTransformSchema, v.object({ type: v.literal('ai') })]),
    ]),
    v.description(
      'Maps input parameters for a step. Can be a static value or a JavaScript expression that references previous results or flow inputs',
    ),
  ),
  v.metadata({ ref: 'InputTransform' }),
)

export type InputTransform = v.InferOutput<typeof InputTransformSchema>

export const RawScriptSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'RawScript' }),
)

export type RawScript = v.InferOutput<typeof RawScriptSchema>

export const PathScriptSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'PathScript' }),
)

export type PathScript = v.InferOutput<typeof PathScriptSchema>

export const PathFlowSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'PathFlow' }),
)

export type PathFlow = v.InferOutput<typeof PathFlowSchema>

export const IdentitySchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Identity' }),
)

export type Identity = v.InferOutput<typeof IdentitySchema>

export const ProviderConfigSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ProviderConfig' }),
)

export type ProviderConfig = v.InferOutput<typeof ProviderConfigSchema>

export const ProviderTransformSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ProviderTransform' }),
)

export type ProviderTransform = v.InferOutput<typeof ProviderTransformSchema>

export const MemoryConfigSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'MemoryConfig' }),
)

export type MemoryConfig = v.InferOutput<typeof MemoryConfigSchema>

export const AiDecisionSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'AiDecision' }),
)

export type AiDecision = v.InferOutput<typeof AiDecisionSchema>

export const StopAfterIfSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'StopAfterIf' }),
)

export type StopAfterIf = v.InferOutput<typeof StopAfterIfSchema>

export const RetrySchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Retry' }),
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
  v.pipe(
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
      retry: v.optional(
        v.pipe(RetrySchema, v.description('Retry configuration if this step fails')),
      ),
      debouncing: v.optional(
        v.pipe(
          v.partial(
            v.object({
              debounce_delay_s: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  "Delay in seconds to debounce this step's executions across flow runs",
                ),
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
  ),
  v.metadata({ ref: 'FlowModule' }),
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
  v.pipe(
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
  ),
  v.metadata({ ref: 'FlowModuleValue' }),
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
  v.pipe(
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
  ),
  v.metadata({ ref: 'ForloopFlow' }),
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
  v.pipe(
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
  ),
  v.metadata({ ref: 'WhileloopFlow' }),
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
  v.pipe(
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
  ),
  v.metadata({ ref: 'BranchOne' }),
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
  v.pipe(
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
  ),
  v.metadata({ ref: 'BranchAll' }),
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
  v.pipe(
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
                v.intersect([
                  JavascriptTransformSchema,
                  v.object({ type: v.literal('javascript') }),
                ]),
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
  ),
  v.metadata({ ref: 'AiAgent' }),
)

export type AiAgent = v.InferOutput<typeof AiAgentSchema>

export const FlowNoteSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'FlowNote' }),
)

export type FlowNote = v.InferOutput<typeof FlowNoteSchema>

export const FlowValueSchema = v.pipe(
  v.pipe(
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
                summary: v.optional(
                  v.pipe(v.string(), v.description('Display name for this group')),
                ),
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
                  v.description(
                    'ID of the last flow module in this group (topological exit point)',
                  ),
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
    v.description(
      'The flow structure containing modules and optional preprocessor/failure handlers',
    ),
  ),
  v.metadata({ ref: 'FlowValue' }),
)

export type FlowValue = v.InferOutput<typeof FlowValueSchema>

export const OpenFlowSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'OpenFlow' }),
)

export type OpenFlow = v.InferOutput<typeof OpenFlowSchema>

export const FlowStatusModuleSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'FlowStatusModule' }),
)

export type FlowStatusModule = v.InferOutput<typeof FlowStatusModuleSchema>

export const FlowStatusSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'FlowStatus' }),
)

export type FlowStatus = v.InferOutput<typeof FlowStatusSchema>

export const CiTestResultSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'CiTestResult' }),
)

export type CiTestResult = v.InferOutput<typeof CiTestResultSchema>

export const HealthStatusResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'HealthStatusResponse' }),
)

export type HealthStatusResponse = v.InferOutput<typeof HealthStatusResponseSchema>

export const PoolStatsSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'PoolStats' }),
)

export type PoolStats = v.InferOutput<typeof PoolStatsSchema>

export const DatabaseHealthSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'DatabaseHealth' }),
)

export type DatabaseHealth = v.InferOutput<typeof DatabaseHealthSchema>

export const WorkersHealthSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'WorkersHealth' }),
)

export type WorkersHealth = v.InferOutput<typeof WorkersHealthSchema>

export const QueueHealthSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'QueueHealth' }),
)

export type QueueHealth = v.InferOutput<typeof QueueHealthSchema>

export const ReadinessHealthSchema = v.pipe(
  v.pipe(
    v.object({
      healthy: v.pipe(v.boolean(), v.description('Whether the server is ready to accept requests')),
    }),
    v.description('Server readiness status'),
  ),
  v.metadata({ ref: 'ReadinessHealth' }),
)

export type ReadinessHealth = v.InferOutput<typeof ReadinessHealthSchema>

export const HealthChecksSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'HealthChecks' }),
)

export type HealthChecks = v.InferOutput<typeof HealthChecksSchema>

export const DetailedHealthResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'DetailedHealthResponse' }),
)

export type DetailedHealthResponse = v.InferOutput<typeof DetailedHealthResponseSchema>

export const AutoInviteConfigSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'AutoInviteConfig' }),
)

export type AutoInviteConfig = v.InferOutput<typeof AutoInviteConfigSchema>

export const ScriptArgsSchema = v.pipe(
  v.pipe(v.any(), v.description('The arguments to pass to the script or flow')),
  v.metadata({ ref: 'ScriptArgs' }),
)

export type ScriptArgs = v.InferOutput<typeof ScriptArgsSchema>

export const ErrorHandlerConfigSchema = v.pipe(
  v.pipe(
    v.object({
      path: v.optional(
        v.pipe(v.string(), v.description('Path to the error handler script or flow')),
      ),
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
  ),
  v.metadata({ ref: 'ErrorHandlerConfig' }),
)

export type ErrorHandlerConfig = v.InferOutput<typeof ErrorHandlerConfigSchema>

export const SuccessHandlerConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        path: v.pipe(v.string(), v.description('Path to the success handler script or flow')),
        extra_args: ScriptArgsSchema,
      }),
    ),
    v.description('Configuration for the workspace success handler'),
  ),
  v.metadata({ ref: 'SuccessHandlerConfig' }),
)

export type SuccessHandlerConfig = v.InferOutput<typeof SuccessHandlerConfigSchema>

export const EditErrorHandlerNewSchema = v.pipe(
  v.pipe(
    v.object({
      path: v.optional(
        v.pipe(v.string(), v.description('Path to the error handler script or flow')),
      ),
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
  ),
  v.metadata({ ref: 'EditErrorHandlerNew' }),
)

export type EditErrorHandlerNew = v.InferOutput<typeof EditErrorHandlerNewSchema>

export const EditErrorHandlerLegacySchema = v.pipe(
  v.pipe(
    v.object({
      error_handler: v.optional(
        v.pipe(v.string(), v.description('Path to the error handler script or flow')),
      ),
      error_handler_extra_args: v.optional(ScriptArgsSchema),
      error_handler_muted_on_cancel: v.optional(v.boolean(), false),
    }),
    v.description('Legacy flat format for editing error handler (deprecated, use new format)'),
  ),
  v.metadata({ ref: 'EditErrorHandlerLegacy' }),
)

export type EditErrorHandlerLegacy = v.InferOutput<typeof EditErrorHandlerLegacySchema>

export const EditErrorHandlerSchema = v.pipe(
  v.pipe(
    v.union([EditErrorHandlerNewSchema, EditErrorHandlerLegacySchema]),
    v.description(
      'Request body for editing the workspace error handler. Accepts both new grouped format and legacy flat format for backward compatibility.',
    ),
  ),
  v.metadata({ ref: 'EditErrorHandler' }),
)

export type EditErrorHandler = v.InferOutput<typeof EditErrorHandlerSchema>

export const EditVariableExpirationHandlerSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'EditVariableExpirationHandler' }),
)

export type EditVariableExpirationHandler = v.InferOutput<
  typeof EditVariableExpirationHandlerSchema
>

export const VariableExpirationHandlerConfigSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'VariableExpirationHandlerConfig' }),
)

export type VariableExpirationHandlerConfig = v.InferOutput<
  typeof VariableExpirationHandlerConfigSchema
>

export const EditSuccessHandlerNewSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        path: v.pipe(v.string(), v.description('Path to the success handler script or flow')),
        extra_args: ScriptArgsSchema,
      }),
    ),
    v.description('New grouped format for editing success handler'),
  ),
  v.metadata({ ref: 'EditSuccessHandlerNew' }),
)

export type EditSuccessHandlerNew = v.InferOutput<typeof EditSuccessHandlerNewSchema>

export const EditSuccessHandlerLegacySchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'EditSuccessHandlerLegacy' }),
)

export type EditSuccessHandlerLegacy = v.InferOutput<typeof EditSuccessHandlerLegacySchema>

export const EditSuccessHandlerSchema = v.pipe(
  v.pipe(
    v.union([EditSuccessHandlerNewSchema, EditSuccessHandlerLegacySchema]),
    v.description(
      'Request body for editing the workspace success handler. Accepts both new grouped format and legacy flat format for backward compatibility.',
    ),
  ),
  v.metadata({ ref: 'EditSuccessHandler' }),
)

export type EditSuccessHandler = v.InferOutput<typeof EditSuccessHandlerSchema>

export const VaultSettingsSchema = v.pipe(
  v.object({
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
    namespace: v.optional(
      v.pipe(v.string(), v.description('Vault Enterprise namespace (optional)')),
    ),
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
  }),
  v.metadata({ ref: 'VaultSettings' }),
)

export type VaultSettings = v.InferOutput<typeof VaultSettingsSchema>

export const AzureKeyVaultSettingsSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AzureKeyVaultSettings' }),
)

export type AzureKeyVaultSettings = v.InferOutput<typeof AzureKeyVaultSettingsSchema>

export const AwsSecretsManagerSettingsSchema = v.pipe(
  v.object({
    region: v.pipe(v.string(), v.description('AWS region (e.g., us-east-1)')),
    access_key_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'AWS Access Key ID (optional, uses default credential chain if not provided)',
        ),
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
  }),
  v.metadata({ ref: 'AwsSecretsManagerSettings' }),
)

export type AwsSecretsManagerSettings = v.InferOutput<typeof AwsSecretsManagerSettingsSchema>

export const HttpStoreAuthSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'HttpStoreAuth' }),
)

export type HttpStoreAuth = v.InferOutput<typeof HttpStoreAuthSchema>

export const HttpStoreSettingsSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'HttpStoreSettings' }),
)

export type HttpStoreSettings = v.InferOutput<typeof HttpStoreSettingsSchema>

export const SecretMigrationFailureSchema = v.pipe(
  v.object({
    workspace_id: v.pipe(v.string(), v.description('Workspace ID where the secret is located')),
    path: v.pipe(v.string(), v.description('Path of the secret that failed to migrate')),
    error: v.pipe(v.string(), v.description('Error message')),
  }),
  v.metadata({ ref: 'SecretMigrationFailure' }),
)

export type SecretMigrationFailure = v.InferOutput<typeof SecretMigrationFailureSchema>

export const SecretMigrationReportSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'SecretMigrationReport' }),
)

export type SecretMigrationReport = v.InferOutput<typeof SecretMigrationReportSchema>

export const JwksResponseSchema = v.pipe(
  v.object({
    keys: v.pipe(v.array(v.any()), v.description('Array of JSON Web Keys for JWT verification')),
  }),
  v.metadata({ ref: 'JwksResponse' }),
)

export type JwksResponse = v.InferOutput<typeof JwksResponseSchema>

export const AgentDraftSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'AgentDraft' }),
)

export type AgentDraft = v.InferOutput<typeof AgentDraftSchema>

export const EvalSubjectSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'EvalSubject' }),
)

export type EvalSubject = v.InferOutput<typeof EvalSubjectSchema>

export const ScorerSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.optional(v.string()),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description('Column header. Defaults to the last segment of the path.'),
        ),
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
  ),
  v.metadata({ ref: 'Scorer' }),
)

export type Scorer = v.InferOutput<typeof ScorerSchema>

export const EvalDatasetSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'EvalDataset' }),
)

export type EvalDataset = v.InferOutput<typeof EvalDatasetSchema>

export const EvalCaseInputSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ user_message: v.string(), user_attachments: v.array(v.object({})) })),
    v.description('The inputs a standalone run feeds the agent.'),
  ),
  v.metadata({ ref: 'EvalCaseInput' }),
)

export type EvalCaseInput = v.InferOutput<typeof EvalCaseInputSchema>

export const NewEvalCaseSchema = v.pipe(
  v.partial(
    v.object({
      input: EvalCaseInputSchema,
      expected: v.pipe(
        v.any(),
        v.description('Reference output a scorer compares a rerun against.'),
      ),
    }),
  ),
  v.metadata({ ref: 'NewEvalCase' }),
)

export type NewEvalCase = v.InferOutput<typeof NewEvalCaseSchema>

export const SaveEvalCaseSchema = v.pipe(
  v.intersect([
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
  ]),
  v.metadata({ ref: 'SaveEvalCase' }),
)

export type SaveEvalCase = v.InferOutput<typeof SaveEvalCaseSchema>

export const EvalCaseSchema = v.pipe(
  v.intersect([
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
  ]),
  v.metadata({ ref: 'EvalCase' }),
)

export type EvalCase = v.InferOutput<typeof EvalCaseSchema>

export const ExperimentScoreSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ExperimentScore' }),
)

export type ExperimentScore = v.InferOutput<typeof ExperimentScoreSchema>

export const EvalExperimentSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'EvalExperiment' }),
)

export type EvalExperiment = v.InferOutput<typeof EvalExperimentSchema>

export const CellScoreSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'CellScore' }),
)

export type CellScore = v.InferOutput<typeof CellScoreSchema>

export const ExperimentRowSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ExperimentRow' }),
)

export type ExperimentRow = v.InferOutput<typeof ExperimentRowSchema>

export const ScorerMeanSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ScorerMean' }),
)

export type ScorerMean = v.InferOutput<typeof ScorerMeanSchema>

export const SlackAgentChannelSchema = v.pipe(
  v.object({
    channel_id: v.string(),
    channel_name: v.string(),
    agent_path: v.string(),
    is_default: v.pipe(
      v.boolean(),
      v.description('whether the agent answers bot mentions in the channel that name no agent'),
    ),
  }),
  v.metadata({ ref: 'SlackAgentChannel' }),
)

export type SlackAgentChannel = v.InferOutput<typeof SlackAgentChannelSchema>

export const FlowConversationSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'FlowConversation' }),
)

export type FlowConversation = v.InferOutput<typeof FlowConversationSchema>

export const FlowConversationMessageSchema = v.pipe(
  v.object({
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
                  v.description(
                    'The secondary storage holding the file, absent for the primary one',
                  ),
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
  }),
  v.metadata({ ref: 'FlowConversationMessage' }),
)

export type FlowConversationMessage = v.InferOutput<typeof FlowConversationMessageSchema>

export const EndpointToolSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'EndpointTool' }),
)

export type EndpointTool = v.InferOutput<typeof EndpointToolSchema>

export const AIProviderSchema = v.pipe(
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
    'aws_bedrock',
    'customai',
    'typesafe',
    'cloudflare',
  ]),
  v.metadata({ ref: 'AIProvider' }),
)

export type AIProvider = v.InferOutput<typeof AIProviderSchema>

export const GitSyncObjectTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'GitSyncObjectType' }),
)

export type GitSyncObjectType = v.InferOutput<typeof GitSyncObjectTypeSchema>

export const AIProviderModelSchema = v.pipe(
  v.object({ model: v.string(), provider: AIProviderSchema }),
  v.metadata({ ref: 'AIProviderModel' }),
)

export type AIProviderModel = v.InferOutput<typeof AIProviderModelSchema>

export const AIProviderConfigSchema = v.pipe(
  v.object({
    resource_path: v.string(),
    models: v.array(v.string()),
    web_search_enabled: v.optional(v.boolean()),
  }),
  v.metadata({ ref: 'AIProviderConfig' }),
)

export type AIProviderConfig = v.InferOutput<typeof AIProviderConfigSchema>

export const FreeTierInfoSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'FreeTierInfo' }),
)

export type FreeTierInfo = v.InferOutput<typeof FreeTierInfoSchema>

export const ModelPriceOverrideSchema = v.pipe(
  v.pipe(
    v.object({
      input: v.pipe(v.number(), v.minValue(0), v.maxValue(1000)),
      output: v.pipe(v.number(), v.minValue(0), v.maxValue(1000)),
      cache_read: v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1000))),
      cache_write: v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1000))),
    }),
    v.description('negotiated rates in USD per million tokens, keyed `provider:model`'),
  ),
  v.metadata({ ref: 'ModelPriceOverride' }),
)

export type ModelPriceOverride = v.InferOutput<typeof ModelPriceOverrideSchema>

export const AIWebSearchConfigSchema = v.pipe(
  v.pipe(
    v.object({
      provider: v.picklist(['exa', 'tavily', 'linkup', 'deepseek']),
      resource_path: v.string(),
    }),
    v.description(
      "The search API the AI chat searches the web and reads pages through when the model's provider has no built-in web search. Read from the workspace's own settings like `copilot_disabled`.",
    ),
  ),
  v.metadata({ ref: 'AIWebSearchConfig' }),
)

export type AIWebSearchConfig = v.InferOutput<typeof AIWebSearchConfigSchema>

export const AIConfigSchema = v.pipe(
  v.partial(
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
        v.record(
          v.string(),
          v.pipe(v.number(), v.integer(), v.minValue(1024), v.maxValue(10000000)),
        ),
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
  ),
  v.metadata({ ref: 'AIConfig' }),
)

export type AIConfig = v.InferOutput<typeof AIConfigSchema>

export const AISessionBackupListingSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AISessionBackupListing' }),
)

export type AISessionBackupListing = v.InferOutput<typeof AISessionBackupListingSchema>

export const AISessionBackupImageSchema = v.pipe(
  v.object({ chat_id: v.string(), id: v.string(), data_url: v.string() }),
  v.metadata({ ref: 'AISessionBackupImage' }),
)

export type AISessionBackupImage = v.InferOutput<typeof AISessionBackupImageSchema>

export const AISessionBackupChatSchema = v.pipe(
  v.object({ id: v.string(), record: v.any() }),
  v.metadata({ ref: 'AISessionBackupChat' }),
)

export type AISessionBackupChat = v.InferOutput<typeof AISessionBackupChatSchema>

export const AISessionBackupCursorSchema = v.pipe(
  v.pipe(
    v.object({ id: v.string(), images: v.boolean(), after: v.string() }),
    v.description(
      'where a pull of a session that did not fit one answer whole picks up; the rest of the session follows a pull naming that session alone with this as `resume`',
    ),
  ),
  v.metadata({ ref: 'AISessionBackupCursor' }),
)

export type AISessionBackupCursor = v.InferOutput<typeof AISessionBackupCursorSchema>

export const AISessionBackupSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AISessionBackup' }),
)

export type AISessionBackup = v.InferOutput<typeof AISessionBackupSchema>

export const AISessionBackupPushSchema = v.pipe(
  v.object({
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
    opens: v.optional(
      v.pipe(v.boolean(), v.description('this part opens the push named by `push`')),
    ),
    epoch: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "the session's move count (its record's `moves`), kept with the marker that lists the session; an incremental part rides on the marker of the same count",
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'AISessionBackupPush' }),
)

export type AISessionBackupPush = v.InferOutput<typeof AISessionBackupPushSchema>

export const AITokenUsageEventSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AITokenUsageEvent' }),
)

export type AITokenUsageEvent = v.InferOutput<typeof AITokenUsageEventSchema>

export const AITokenUsageBucketSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AITokenUsageBucket' }),
)

export type AITokenUsageBucket = v.InferOutput<typeof AITokenUsageBucketSchema>

export const SharedAiArtifactInfoSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'SharedAiArtifactInfo' }),
)

export type SharedAiArtifactInfo = v.InferOutput<typeof SharedAiArtifactInfoSchema>

export const SharedAiSessionInfoSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'SharedAiSessionInfo' }),
)

export type SharedAiSessionInfo = v.InferOutput<typeof SharedAiSessionInfoSchema>

export const InstanceAIProviderSummarySchema = v.pipe(
  v.object({ provider: AIProviderSchema, models: v.array(v.string()) }),
  v.metadata({ ref: 'InstanceAIProviderSummary' }),
)

export type InstanceAIProviderSummary = v.InferOutput<typeof InstanceAIProviderSummarySchema>

export const InstanceAISummarySchema = v.pipe(
  v.object({
    providers: v.array(InstanceAIProviderSummarySchema),
    default_model: v.optional(AIProviderModelSchema),
    metadata_model: v.optional(AIProviderModelSchema),
    code_completion_model: v.optional(AIProviderModelSchema),
  }),
  v.metadata({ ref: 'InstanceAISummary' }),
)

export type InstanceAISummary = v.InferOutput<typeof InstanceAISummarySchema>

export const AlertSchema = v.pipe(
  v.object({
    name: v.string(),
    tags_to_monitor: v.array(v.string()),
    jobs_num_threshold: v.pipe(v.number(), v.integer()),
    alert_cooldown_seconds: v.pipe(v.number(), v.integer()),
    alert_time_threshold_seconds: v.pipe(v.number(), v.integer()),
  }),
  v.metadata({ ref: 'Alert' }),
)

export type Alert = v.InferOutput<typeof AlertSchema>

export const ConfigsSchema = v.pipe(
  v.nullable(v.partial(v.object({ alerts: v.array(AlertSchema) }))),
  v.metadata({ ref: 'Configs' }),
)

export type Configs = v.InferOutput<typeof ConfigsSchema>

export const ScriptLangSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'ScriptLang' }),
)

export type ScriptLang = v.InferOutput<typeof ScriptLangSchema>

export const WorkspaceDependenciesSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'WorkspaceDependencies' }),
)

export type WorkspaceDependencies = v.InferOutput<typeof WorkspaceDependenciesSchema>

export const NewWorkspaceDependenciesSchema = v.pipe(
  v.object({
    workspace_id: v.pipe(v.string(), v.description('must equal the workspace in the request path')),
    language: ScriptLangSchema,
    name: v.optional(v.string()),
    description: v.optional(v.string()),
    content: v.string(),
  }),
  v.metadata({ ref: 'NewWorkspaceDependencies' }),
)

export type NewWorkspaceDependencies = v.InferOutput<typeof NewWorkspaceDependenciesSchema>

export const RunnableItemSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'RunnableItem' }),
)

export type RunnableItem = v.InferOutput<typeof RunnableItemSchema>

export const ListableScriptSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ListableScript' }),
)

export type ListableScript = v.InferOutput<typeof ListableScriptSchema>

export const ScriptModuleSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ScriptModule' }),
)

export type ScriptModule = v.InferOutput<typeof ScriptModuleSchema>

export const ScriptSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'Script' }),
)

export type Script = v.InferOutput<typeof ScriptSchema>

export const NewScriptSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'NewScript' }),
)

export type NewScript = v.InferOutput<typeof NewScriptSchema>

export const ScriptHistorySchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ScriptHistory' }),
)

export type ScriptHistory = v.InferOutput<typeof ScriptHistorySchema>

export const InputSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Input' }),
)

export type Input = v.InferOutput<typeof InputSchema>

export const CreateInputSchema = v.pipe(
  v.pipe(
    v.looseObject({ name: v.string(), args: v.object({}) }),
    v.check((input) => ['created_by'].every((key) => key in input)),
  ),
  v.metadata({ ref: 'CreateInput' }),
)

export type CreateInput = v.InferOutput<typeof CreateInputSchema>

export const UpdateInputSchema = v.pipe(
  v.object({ id: v.string(), name: v.string(), is_public: v.boolean() }),
  v.metadata({ ref: 'UpdateInput' }),
)

export type UpdateInput = v.InferOutput<typeof UpdateInputSchema>

export const RunnableTypeSchema = v.pipe(
  v.picklist(['ScriptHash', 'ScriptPath', 'FlowPath']),
  v.metadata({ ref: 'RunnableType' }),
)

export type RunnableType = v.InferOutput<typeof RunnableTypeSchema>

export const WorkflowStatusSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'WorkflowStatus' }),
)

export type WorkflowStatus = v.InferOutput<typeof WorkflowStatusSchema>

export const JobTriggerKindSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'JobTriggerKind' }),
)

export type JobTriggerKind = v.InferOutput<typeof JobTriggerKindSchema>

export const QueuedJobSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'QueuedJob' }),
)

export type QueuedJob = v.InferOutput<typeof QueuedJobSchema>

export const CompletedJobSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'CompletedJob' }),
)

export type CompletedJob = v.InferOutput<typeof CompletedJobSchema>

export const ExportableCompletedJobSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ExportableCompletedJob' }),
)

export type ExportableCompletedJob = v.InferOutput<typeof ExportableCompletedJobSchema>

export const ExportableQueuedJobSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ExportableQueuedJob' }),
)

export type ExportableQueuedJob = v.InferOutput<typeof ExportableQueuedJobSchema>

export const ObscuredJobSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ObscuredJob' }),
)

export type ObscuredJob = v.InferOutput<typeof ObscuredJobSchema>

export const JobSchema = v.pipe(
  v.union([
    v.intersect([CompletedJobSchema, v.partial(v.object({ type: v.literal('CompletedJob') }))]),
    v.intersect([QueuedJobSchema, v.partial(v.object({ type: v.literal('QueuedJob') }))]),
  ]),
  v.metadata({ ref: 'Job' }),
)

export type Job = v.InferOutput<typeof JobSchema>

export const UserSourceSchema = v.pipe(
  v.object({
    source: v.pipe(
      v.picklist(['domain', 'instance_group', 'manual']),
      v.description('How the user was added to the workspace'),
    ),
    domain: v.optional(
      v.pipe(
        v.string(),
        v.description("The domain used for auto-invite (when source is 'domain')"),
      ),
    ),
    group: v.optional(
      v.pipe(
        v.string(),
        v.description("The instance group name (when source is 'instance_group')"),
      ),
    ),
  }),
  v.metadata({ ref: 'UserSource' }),
)

export type UserSource = v.InferOutput<typeof UserSourceSchema>

export const UserSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'User' }),
)

export type User = v.InferOutput<typeof UserSchema>

export const UserUsageSchema = v.pipe(
  v.partial(v.object({ email: v.string(), executions: v.number() })),
  v.metadata({ ref: 'UserUsage' }),
)

export type UserUsage = v.InferOutput<typeof UserUsageSchema>

export const LoginSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'Login' }),
)

export type Login = v.InferOutput<typeof LoginSchema>

export const PasswordResetResponseSchema = v.pipe(
  v.object({ message: v.string() }),
  v.metadata({ ref: 'PasswordResetResponse' }),
)

export type PasswordResetResponse = v.InferOutput<typeof PasswordResetResponseSchema>

export const EditWorkspaceUserSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'EditWorkspaceUser' }),
)

export type EditWorkspaceUser = v.InferOutput<typeof EditWorkspaceUserSchema>

export const OffboardAffectedPathsSchema = v.pipe(
  v.partial(
    v.object({
      scripts: v.array(v.string()),
      flows: v.array(v.string()),
      apps: v.array(v.string()),
      resources: v.array(v.string()),
      variables: v.array(v.string()),
      schedules: v.array(v.string()),
      triggers: v.record(v.string(), v.array(v.string())),
    }),
  ),
  v.metadata({ ref: 'OffboardAffectedPaths' }),
)

export type OffboardAffectedPaths = v.InferOutput<typeof OffboardAffectedPathsSchema>

export const OffboardTokenInfoSchema = v.pipe(
  v.object({ label: v.string(), scopes: v.array(v.string()), expiration: v.optional(v.string()) }),
  v.metadata({ ref: 'OffboardTokenInfo' }),
)

export type OffboardTokenInfo = v.InferOutput<typeof OffboardTokenInfoSchema>

export const OffboardPreviewSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'OffboardPreview' }),
)

export type OffboardPreview = v.InferOutput<typeof OffboardPreviewSchema>

export const OffboardRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'OffboardRequest' }),
)

export type OffboardRequest = v.InferOutput<typeof OffboardRequestSchema>

export const OffboardPathConflictSchema = v.pipe(
  v.object({
    workspace_id: v.string(),
    kind: v.pipe(
      v.string(),
      v.description(
        'Item kind, as its table name (script, flow, app, resource, variable, schedule, eval_dataset, http_trigger, ...)',
      ),
    ),
    source_path: v.pipe(
      v.string(),
      v.description("The offboarded user's item, under u/{username}/"),
    ),
    target_path: v.pipe(v.string(), v.description('The existing item at the reassignment target')),
  }),
  v.metadata({ ref: 'OffboardPathConflict' }),
)

export type OffboardPathConflict = v.InferOutput<typeof OffboardPathConflictSchema>

export const OffboardSummarySchema = v.pipe(
  v.object({
    scripts_reassigned: v.pipe(v.number(), v.integer()),
    flows_reassigned: v.pipe(v.number(), v.integer()),
    apps_reassigned: v.pipe(v.number(), v.integer()),
    resources_reassigned: v.pipe(v.number(), v.integer()),
    variables_reassigned: v.pipe(v.number(), v.integer()),
    schedules_reassigned: v.pipe(v.number(), v.integer()),
    triggers_reassigned: v.pipe(v.number(), v.integer()),
    drafts_deleted: v.pipe(v.number(), v.integer()),
  }),
  v.metadata({ ref: 'OffboardSummary' }),
)

export type OffboardSummary = v.InferOutput<typeof OffboardSummarySchema>

export const OffboardResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'OffboardResponse' }),
)

export type OffboardResponse = v.InferOutput<typeof OffboardResponseSchema>

export const WorkspaceOffboardPreviewSchema = v.pipe(
  v.object({ workspace_id: v.string(), username: v.string(), preview: OffboardPreviewSchema }),
  v.metadata({ ref: 'WorkspaceOffboardPreview' }),
)

export type WorkspaceOffboardPreview = v.InferOutput<typeof WorkspaceOffboardPreviewSchema>

export const GlobalOffboardPreviewSchema = v.pipe(
  v.object({ workspaces: v.array(WorkspaceOffboardPreviewSchema) }),
  v.metadata({ ref: 'GlobalOffboardPreview' }),
)

export type GlobalOffboardPreview = v.InferOutput<typeof GlobalOffboardPreviewSchema>

export const WorkspaceReassignmentSchema = v.pipe(
  v.object({
    reassign_to: v.pipe(v.string(), v.description("Target: 'u/{username}' or 'f/{folder}'")),
    new_on_behalf_of_user: v.optional(
      v.pipe(
        v.string(),
        v.description('Required when reassign_to is a folder. Username to use as permissioned_as.'),
      ),
    ),
  }),
  v.metadata({ ref: 'WorkspaceReassignment' }),
)

export type WorkspaceReassignment = v.InferOutput<typeof WorkspaceReassignmentSchema>

export const GlobalOffboardRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'GlobalOffboardRequest' }),
)

export type GlobalOffboardRequest = v.InferOutput<typeof GlobalOffboardRequestSchema>

export const TokenRiskSchema = v.pipe(
  v.pipe(
    v.picklist(['superadmin', 'admin', 'all_workspaces', 'never_expires', 'unused']),
    v.description(
      'superadmin / admin: minted with those rights (and the owner still an admin where the token reaches), not narrowed by scopes or read-only mode. all_workspaces: not bound to a workspace. never_expires: no expiration. unused: not used in over 90 days.\n',
    ),
  ),
  v.metadata({ ref: 'TokenRisk' }),
)

export type TokenRisk = v.InferOutput<typeof TokenRiskSchema>

export const TruncatedTokenSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'TruncatedToken' }),
)

export type TruncatedToken = v.InferOutput<typeof TruncatedTokenSchema>

export const TokenRiskCountsSchema = v.pipe(
  v.object({
    superadmin: v.pipe(v.number(), v.integer()),
    admin: v.pipe(v.number(), v.integer()),
    all_workspaces: v.pipe(v.number(), v.integer()),
    never_expires: v.pipe(v.number(), v.integer()),
    unused: v.pipe(v.number(), v.integer()),
  }),
  v.metadata({ ref: 'TokenRiskCounts' }),
)

export type TokenRiskCounts = v.InferOutput<typeof TokenRiskCountsSchema>

export const TokenForReviewSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'TokenForReview' }),
)

export type TokenForReview = v.InferOutput<typeof TokenForReviewSchema>

export const ExternalJwtTokenSchema = v.pipe(
  v.object({
    jwt_hash: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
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
  }),
  v.metadata({ ref: 'ExternalJwtToken' }),
)

export type ExternalJwtToken = v.InferOutput<typeof ExternalJwtTokenSchema>

export const GuestUsageSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'GuestUsage' }),
)

export type GuestUsage = v.InferOutput<typeof GuestUsageSchema>

export const GuestActivitySchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'GuestActivity' }),
)

export type GuestActivity = v.InferOutput<typeof GuestActivitySchema>

export const GuestListSchema = v.pipe(
  v.object({ usage: GuestUsageSchema, guests: v.array(GuestActivitySchema) }),
  v.metadata({ ref: 'GuestList' }),
)

export type GuestList = v.InferOutput<typeof GuestListSchema>

export const NewTokenSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'NewToken' }),
)

export type NewToken = v.InferOutput<typeof NewTokenSchema>

export const NewTokenImpersonateSchema = v.pipe(
  v.object({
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
        v.description(
          "Carry the impersonated account's workspace admin rights. Defaults to false.",
        ),
      ),
    ),
    allowed_ips: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('IPs or CIDRs the token may be used from; omit to allow any.'),
      ),
    ),
  }),
  v.metadata({ ref: 'NewTokenImpersonate' }),
)

export type NewTokenImpersonate = v.InferOutput<typeof NewTokenImpersonateSchema>

export const ListableVariableSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ListableVariable' }),
)

export type ListableVariable = v.InferOutput<typeof ListableVariableSchema>

export const ContextualVariableSchema = v.pipe(
  v.object({
    name: v.string(),
    value: v.string(),
    description: v.string(),
    is_custom: v.boolean(),
  }),
  v.metadata({ ref: 'ContextualVariable' }),
)

export type ContextualVariable = v.InferOutput<typeof ContextualVariableSchema>

export const CreateVariableSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'CreateVariable' }),
)

export type CreateVariable = v.InferOutput<typeof CreateVariableSchema>

export const EditVariableSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'EditVariable' }),
)

export type EditVariable = v.InferOutput<typeof EditVariableSchema>

export const ClientIpTrustViewSchema = v.pipe(
  v.object({
    networks: v.array(v.string()),
    hosts: v.array(v.object({ name: v.string(), addresses: v.array(v.string()) })),
    cloudflare: v.boolean(),
  }),
  v.metadata({ ref: 'ClientIpTrustView' }),
)

export type ClientIpTrustView = v.InferOutput<typeof ClientIpTrustViewSchema>

export const ClientIpDiagnosticsSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ClientIpDiagnostics' }),
)

export type ClientIpDiagnostics = v.InferOutput<typeof ClientIpDiagnosticsSchema>

export const AuditLogSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AuditLog' }),
)

export type AuditLog = v.InferOutput<typeof AuditLogSchema>

export const TrashItemSchema = v.pipe(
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
  }),
  v.metadata({ ref: 'TrashItem' }),
)

export type TrashItem = v.InferOutput<typeof TrashItemSchema>

export const TrashItemWithDataSchema = v.pipe(
  v.intersect([
    TrashItemSchema,
    v.object({
      item_data: v.pipe(
        v.any(),
        v.description(
          "the deleted rows as they were stored; the shape depends on the kind, and a secret variable's value stays encrypted\n",
        ),
      ),
    }),
  ]),
  v.metadata({ ref: 'TrashItemWithData' }),
)

export type TrashItemWithData = v.InferOutput<typeof TrashItemWithDataSchema>

export const MainArgSignatureSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'MainArgSignature' }),
)

export type MainArgSignature = v.InferOutput<typeof MainArgSignatureSchema>

export const RecentRunStatusSchema = v.pipe(
  v.pipe(
    v.picklist(['success', 'failure', 'resolved', 'canceled', 'running', 'suspended']),
    v.description(
      'a failure someone or something marked as handled is `resolved`, not `failure`; a run waiting for an approval is `suspended`, not `running`\n',
    ),
  ),
  v.metadata({ ref: 'RecentRunStatus' }),
)

export type RecentRunStatus = v.InferOutput<typeof RecentRunStatusSchema>

export const RecentRunHiddenItemSchema = v.pipe(
  v.object({
    kind: v.picklist(['script', 'flow', 'agent']),
    path: v.string(),
    summary: v.optional(v.string()),
  }),
  v.metadata({ ref: 'RecentRunHiddenItem' }),
)

export type RecentRunHiddenItem = v.InferOutput<typeof RecentRunHiddenItemSchema>

export const RecentRunItemRefsSchema = v.pipe(
  v.object({
    items: v.array(v.object({ kind: v.picklist(['script', 'flow', 'agent']), path: v.string() })),
  }),
  v.metadata({ ref: 'RecentRunItemRefs' }),
)

export type RecentRunItemRefs = v.InferOutput<typeof RecentRunItemRefsSchema>

export const PreviewSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'Preview' }),
)

export type Preview = v.InferOutput<typeof PreviewSchema>

export const PreviewInlineSchema = v.pipe(
  v.object({
    content: v.pipe(v.string(), v.description('The code to run')),
    args: ScriptArgsSchema,
    language: ScriptLangSchema,
  }),
  v.metadata({ ref: 'PreviewInline' }),
)

export type PreviewInline = v.InferOutput<typeof PreviewInlineSchema>

export const InlineScriptArgsSchema = v.pipe(
  v.partial(v.object({ args: ScriptArgsSchema })),
  v.metadata({ ref: 'InlineScriptArgs' }),
)

export type InlineScriptArgs = v.InferOutput<typeof InlineScriptArgsSchema>

export const WorkflowTaskSchema = v.pipe(
  v.object({ args: ScriptArgsSchema }),
  v.metadata({ ref: 'WorkflowTask' }),
)

export type WorkflowTask = v.InferOutput<typeof WorkflowTaskSchema>

export const WorkflowStatusRecordSchema = v.pipe(
  v.record(v.string(), WorkflowStatusSchema),
  v.metadata({ ref: 'WorkflowStatusRecord' }),
)

export type WorkflowStatusRecord = v.InferOutput<typeof WorkflowStatusRecordSchema>

export const CreateResourceSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'CreateResource' }),
)

export type CreateResource = v.InferOutput<typeof CreateResourceSchema>

export const EditResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'EditResource' }),
)

export type EditResource = v.InferOutput<typeof EditResourceSchema>

export const ResourceSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'Resource' }),
)

export type Resource = v.InferOutput<typeof ResourceSchema>

export const ResourceVersionSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ResourceVersion' }),
)

export type ResourceVersion = v.InferOutput<typeof ResourceVersionSchema>

export const ListableResourceSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ListableResource' }),
)

export type ListableResource = v.InferOutput<typeof ListableResourceSchema>

export const ResourceTypeSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ResourceType' }),
)

export type ResourceType = v.InferOutput<typeof ResourceTypeSchema>

export const EditResourceTypeSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'EditResourceType' }),
)

export type EditResourceType = v.InferOutput<typeof EditResourceTypeSchema>

export const TriggerHistoryEntrySchema = v.pipe(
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
  }),
  v.metadata({ ref: 'TriggerHistoryEntry' }),
)

export type TriggerHistoryEntry = v.InferOutput<typeof TriggerHistoryEntrySchema>

export const ScheduleSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'Schedule' }),
)

export type Schedule = v.InferOutput<typeof ScheduleSchema>

export const ScheduleWJobsSchema = v.pipe(
  v.intersect([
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
  ]),
  v.metadata({ ref: 'ScheduleWJobs' }),
)

export type ScheduleWJobs = v.InferOutput<typeof ScheduleWJobsSchema>

export const ErrorHandlerSchema = v.pipe(
  v.picklist(['custom', 'slack', 'teams', 'email', 'instance_alerts']),
  v.metadata({ ref: 'ErrorHandler' }),
)

export type ErrorHandler = v.InferOutput<typeof ErrorHandlerSchema>

export const NewScheduleSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'NewSchedule' }),
)

export type NewSchedule = v.InferOutput<typeof NewScheduleSchema>

export const EditScheduleSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'EditSchedule' }),
)

export type EditSchedule = v.InferOutput<typeof EditScheduleSchema>

export const TriggerModeSchema = v.pipe(
  v.pipe(v.picklist(['enabled', 'disabled', 'suspended']), v.description('job trigger mode')),
  v.metadata({ ref: 'TriggerMode' }),
)

export type TriggerMode = v.InferOutput<typeof TriggerModeSchema>

export const TriggerExtraPropertySchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'TriggerExtraProperty' }),
)

export type TriggerExtraProperty = v.InferOutput<typeof TriggerExtraPropertySchema>

export const AuthenticationMethodSchema = v.pipe(
  v.picklist(['none', 'windmill', 'api_key', 'basic_http', 'custom_script', 'signature']),
  v.metadata({ ref: 'AuthenticationMethod' }),
)

export type AuthenticationMethod = v.InferOutput<typeof AuthenticationMethodSchema>

export const RunnableKindSchema = v.pipe(
  v.picklist(['script', 'flow']),
  v.metadata({ ref: 'RunnableKind' }),
)

export type RunnableKind = v.InferOutput<typeof RunnableKindSchema>

export const OpenapiSpecFormatSchema = v.pipe(
  v.picklist(['yaml', 'json']),
  v.metadata({ ref: 'OpenapiSpecFormat' }),
)

export type OpenapiSpecFormat = v.InferOutput<typeof OpenapiSpecFormatSchema>

export const OpenapiHttpRouteFiltersSchema = v.pipe(
  v.object({ folder_regex: v.string(), path_regex: v.string(), route_path_regex: v.string() }),
  v.metadata({ ref: 'OpenapiHttpRouteFilters' }),
)

export type OpenapiHttpRouteFilters = v.InferOutput<typeof OpenapiHttpRouteFiltersSchema>

export const WebhookFiltersSchema = v.pipe(
  v.object({
    user_or_folder_regex: v.picklist(['*', 'u', 'f']),
    user_or_folder_regex_value: v.string(),
    path: v.string(),
    runnable_kind: RunnableKindSchema,
  }),
  v.metadata({ ref: 'WebhookFilters' }),
)

export type WebhookFilters = v.InferOutput<typeof WebhookFiltersSchema>

export const OpenapiV3InfoSchema = v.pipe(
  v.object({
    title: v.string(),
    version: v.string(),
    description: v.optional(v.string()),
    terms_of_service: v.optional(v.string()),
    contact: v.optional(
      v.partial(v.object({ name: v.string(), url: v.string(), email: v.string() })),
    ),
    license: v.optional(
      v.object({
        name: v.string(),
        identifier: v.optional(v.string()),
        url: v.optional(v.string()),
      }),
    ),
  }),
  v.metadata({ ref: 'OpenapiV3Info' }),
)

export type OpenapiV3Info = v.InferOutput<typeof OpenapiV3InfoSchema>

export const GenerateOpenapiSpecSchema = v.pipe(
  v.partial(
    v.object({
      info: OpenapiV3InfoSchema,
      url: v.string(),
      openapi_spec_format: OpenapiSpecFormatSchema,
      http_route_filters: v.array(OpenapiHttpRouteFiltersSchema),
      webhook_filters: v.array(WebhookFiltersSchema),
    }),
  ),
  v.metadata({ ref: 'GenerateOpenapiSpec' }),
)

export type GenerateOpenapiSpec = v.InferOutput<typeof GenerateOpenapiSpecSchema>

export const HttpMethodSchema = v.pipe(
  v.picklist(['get', 'post', 'put', 'delete', 'patch']),
  v.metadata({ ref: 'HttpMethod' }),
)

export type HttpMethod = v.InferOutput<typeof HttpMethodSchema>

export const HttpRequestTypeSchema = v.pipe(
  v.picklist(['sync', 'async', 'sync_sse']),
  v.metadata({ ref: 'HttpRequestType' }),
)

export type HttpRequestType = v.InferOutput<typeof HttpRequestTypeSchema>

export const HttpTriggerSchema = TriggerExtraPropertySchema

export type HttpTrigger = v.InferOutput<typeof HttpTriggerSchema>

export const NewHttpTriggerSchema = v.pipe(
  v.object({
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
      v.pipe(
        v.boolean(),
        v.description('If true, the route includes the workspace ID in the path'),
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
    mode: v.optional(TriggerModeSchema),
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
  v.metadata({ ref: 'NewHttpTrigger' }),
)

export type NewHttpTrigger = v.InferOutput<typeof NewHttpTriggerSchema>

export const EditHttpTriggerSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'EditHttpTrigger' }),
)

export type EditHttpTrigger = v.InferOutput<typeof EditHttpTriggerSchema>

export const TriggersCountSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'TriggersCount' }),
)

export type TriggersCount = v.InferOutput<typeof TriggersCountSchema>

export const WebsocketHeartbeatSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'WebsocketHeartbeat' }),
)

export type WebsocketHeartbeat = v.InferOutput<typeof WebsocketHeartbeatSchema>

type TriggerFilterType =
  | { key: string; value: { [key: string]: unknown } }
  | { path: string; value: { [key: string]: unknown } }
  | { any_of: TriggerFilterType[] }
  | { all_of: TriggerFilterType[] }
  | { none_of: TriggerFilterType[] }

export const TriggerFilterSchema: v.GenericSchema<TriggerFilterType> = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'TriggerFilter' }),
)

export type TriggerFilter = v.InferOutput<typeof TriggerFilterSchema>

export const WebsocketTriggerInitialMessageSchema = v.pipe(
  v.union([
    v.object({ raw_message: v.string() }),
    v.object({
      runnable_result: v.object({ path: v.string(), args: ScriptArgsSchema, is_flow: v.boolean() }),
    }),
  ]),
  v.metadata({ ref: 'WebsocketTriggerInitialMessage' }),
)

export type WebsocketTriggerInitialMessage = v.InferOutput<
  typeof WebsocketTriggerInitialMessageSchema
>

export const WebsocketTriggerSchema = TriggerExtraPropertySchema

export type WebsocketTrigger = v.InferOutput<typeof WebsocketTriggerSchema>

export const NewWebsocketTriggerSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'NewWebsocketTrigger' }),
)

export type NewWebsocketTrigger = v.InferOutput<typeof NewWebsocketTriggerSchema>

export const EditWebsocketTriggerSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'EditWebsocketTrigger' }),
)

export type EditWebsocketTrigger = v.InferOutput<typeof EditWebsocketTriggerSchema>

export const MqttQoSSchema = v.pipe(
  v.picklist(['qos0', 'qos1', 'qos2']),
  v.metadata({ ref: 'MqttQoS' }),
)

export type MqttQoS = v.InferOutput<typeof MqttQoSSchema>

export const MqttV3ConfigSchema = v.pipe(
  v.partial(v.object({ clean_session: v.boolean() })),
  v.metadata({ ref: 'MqttV3Config' }),
)

export type MqttV3Config = v.InferOutput<typeof MqttV3ConfigSchema>

export const MqttV5ConfigSchema = v.pipe(
  v.partial(
    v.object({
      clean_start: v.boolean(),
      topic_alias_maximum: v.number(),
      session_expiry_interval: v.number(),
    }),
  ),
  v.metadata({ ref: 'MqttV5Config' }),
)

export type MqttV5Config = v.InferOutput<typeof MqttV5ConfigSchema>

export const MqttSubscribeTopicSchema = v.pipe(
  v.object({ qos: MqttQoSSchema, topic: v.string() }),
  v.metadata({ ref: 'MqttSubscribeTopic' }),
)

export type MqttSubscribeTopic = v.InferOutput<typeof MqttSubscribeTopicSchema>

export const MqttClientVersionSchema = v.pipe(
  v.picklist(['v3', 'v5']),
  v.metadata({ ref: 'MqttClientVersion' }),
)

export type MqttClientVersion = v.InferOutput<typeof MqttClientVersionSchema>

export const MqttTriggerSchema = TriggerExtraPropertySchema

export type MqttTrigger = v.InferOutput<typeof MqttTriggerSchema>

export const NewMqttTriggerSchema = v.pipe(
  v.object({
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
  v.metadata({ ref: 'NewMqttTrigger' }),
)

export type NewMqttTrigger = v.InferOutput<typeof NewMqttTriggerSchema>

export const EditMqttTriggerSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'EditMqttTrigger' }),
)

export type EditMqttTrigger = v.InferOutput<typeof EditMqttTriggerSchema>

export const AmqpExchangeSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AmqpExchange' }),
)

export type AmqpExchange = v.InferOutput<typeof AmqpExchangeSchema>

export const AmqpOptionsSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'AmqpOptions' }),
)

export type AmqpOptions = v.InferOutput<typeof AmqpOptionsSchema>

export const AmqpTriggerSchema = TriggerExtraPropertySchema

export type AmqpTrigger = v.InferOutput<typeof AmqpTriggerSchema>

export const NewAmqpTriggerSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'NewAmqpTrigger' }),
)

export type NewAmqpTrigger = v.InferOutput<typeof NewAmqpTriggerSchema>

export const EditAmqpTriggerSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'EditAmqpTrigger' }),
)

export type EditAmqpTrigger = v.InferOutput<typeof EditAmqpTriggerSchema>

export const DeliveryTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['push', 'pull']),
    v.description(
      "Delivery mode for messages. 'push' for HTTP push delivery where messages are sent to a webhook endpoint, 'pull' for polling where the trigger actively fetches messages.",
    ),
  ),
  v.metadata({ ref: 'DeliveryType' }),
)

export type DeliveryType = v.InferOutput<typeof DeliveryTypeSchema>

export const PushConfigSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'PushConfig' }),
)

export type PushConfig = v.InferOutput<typeof PushConfigSchema>

export const SubscriptionModeSchema = v.pipe(
  v.pipe(
    v.picklist(['existing', 'create_update']),
    v.description(
      "The mode of subscription. 'existing' means using an existing GCP subscription, while 'create_update' involves creating or updating a new subscription.",
    ),
  ),
  v.metadata({ ref: 'SubscriptionMode' }),
)

export type SubscriptionMode = v.InferOutput<typeof SubscriptionModeSchema>

export const GcpTriggerSchema = v.pipe(
  v.pipe(
    TriggerExtraPropertySchema,
    v.description(
      'A Google Cloud Pub/Sub trigger that executes a script or flow when messages are received.',
    ),
  ),
  v.metadata({ ref: 'GcpTrigger' }),
)

export type GcpTrigger = v.InferOutput<typeof GcpTriggerSchema>

export const GcpTriggerDataSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'GcpTriggerData' }),
)

export type GcpTriggerData = v.InferOutput<typeof GcpTriggerDataSchema>

export const GetAllTopicSubscriptionSchema = v.pipe(
  v.object({ topic_id: v.string(), project_id: v.optional(v.string()) }),
  v.metadata({ ref: 'GetAllTopicSubscription' }),
)

export type GetAllTopicSubscription = v.InferOutput<typeof GetAllTopicSubscriptionSchema>

export const DeleteGcpSubscriptionSchema = v.pipe(
  v.object({ subscription_id: v.string(), project_id: v.optional(v.string()) }),
  v.metadata({ ref: 'DeleteGcpSubscription' }),
)

export type DeleteGcpSubscription = v.InferOutput<typeof DeleteGcpSubscriptionSchema>

export const AzureModeSchema = v.pipe(
  v.pipe(
    v.picklist(['basic_push', 'namespace_push', 'namespace_pull']),
    v.description('Azure Event Grid trigger mode.'),
  ),
  v.metadata({ ref: 'AzureMode' }),
)

export type AzureMode = v.InferOutput<typeof AzureModeSchema>

export const AzureArmResourceSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.string(),
      name: v.string(),
      location: v.optional(v.string()),
      type: v.string(),
    }),
    v.description('An ARM resource the service principal can see.'),
  ),
  v.metadata({ ref: 'AzureArmResource' }),
)

export type AzureArmResource = v.InferOutput<typeof AzureArmResourceSchema>

export const AzureDeleteSubscriptionSchema = v.pipe(
  v.object({
    azure_mode: AzureModeSchema,
    scope_resource_id: v.string(),
    topic_name: v.optional(v.nullable(v.string())),
    subscription_name: v.string(),
  }),
  v.metadata({ ref: 'AzureDeleteSubscription' }),
)

export type AzureDeleteSubscription = v.InferOutput<typeof AzureDeleteSubscriptionSchema>

export const AzureTriggerSchema = v.pipe(
  v.pipe(
    TriggerExtraPropertySchema,
    v.description('An Azure Event Grid trigger that executes a script or flow when events arrive.'),
  ),
  v.metadata({ ref: 'AzureTrigger' }),
)

export type AzureTrigger = v.InferOutput<typeof AzureTriggerSchema>

export const AzureTriggerDataSchema = v.pipe(
  v.pipe(
    v.object({
      azure_resource_path: v.string(),
      azure_mode: AzureModeSchema,
      scope_resource_id: v.string(),
      topic_name: v.optional(v.nullable(v.string())),
      subscription_name: v.string(),
      base_endpoint: v.optional(
        v.pipe(
          v.string(),
          v.description('Base URL for push delivery endpoints (push modes only).'),
        ),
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
  ),
  v.metadata({ ref: 'AzureTriggerData' }),
)

export type AzureTriggerData = v.InferOutput<typeof AzureTriggerDataSchema>

export const TestAzureConnectionSchema = v.pipe(
  v.object({ azure_resource_path: v.string() }),
  v.metadata({ ref: 'TestAzureConnection' }),
)

export type TestAzureConnection = v.InferOutput<typeof TestAzureConnectionSchema>

export const AzureListTopicsSchema = v.pipe(
  v.object({ scope_resource_id: v.string() }),
  v.metadata({ ref: 'AzureListTopics' }),
)

export type AzureListTopics = v.InferOutput<typeof AzureListTopicsSchema>

export const AzureListSubscriptionsSchema = v.pipe(
  v.object({ scope_resource_id: v.string(), topic_name: v.string() }),
  v.metadata({ ref: 'AzureListSubscriptions' }),
)

export type AzureListSubscriptions = v.InferOutput<typeof AzureListSubscriptionsSchema>

export const AwsAuthResourceTypeSchema = v.pipe(
  v.picklist(['oidc', 'credentials']),
  v.metadata({ ref: 'AwsAuthResourceType' }),
)

export type AwsAuthResourceType = v.InferOutput<typeof AwsAuthResourceTypeSchema>

export const SqsTriggerSchema = TriggerExtraPropertySchema

export type SqsTrigger = v.InferOutput<typeof SqsTriggerSchema>

export const LoggedWizardStatusSchema = v.pipe(
  v.picklist(['OK', 'SKIP', 'FAIL']),
  v.metadata({ ref: 'LoggedWizardStatus' }),
)

export type LoggedWizardStatus = v.InferOutput<typeof LoggedWizardStatusSchema>

export const CustomInstanceDbLogsSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'CustomInstanceDbLogs' }),
)

export type CustomInstanceDbLogs = v.InferOutput<typeof CustomInstanceDbLogsSchema>

export const CustomInstanceDbTagSchema = v.pipe(
  v.picklist(['ducklake', 'datatable']),
  v.metadata({ ref: 'CustomInstanceDbTag' }),
)

export type CustomInstanceDbTag = v.InferOutput<typeof CustomInstanceDbTagSchema>

export const ExternalInstancePgSetupStepSchema = v.pipe(
  v.object({
    name: v.string(),
    status: v.picklist(['ok', 'warning', 'error']),
    message: v.string(),
  }),
  v.metadata({ ref: 'ExternalInstancePgSetupStep' }),
)

export type ExternalInstancePgSetupStep = v.InferOutput<typeof ExternalInstancePgSetupStepSchema>

export const ExternalInstancePgSetupReportSchema = v.pipe(
  v.object({
    success: v.pipe(v.boolean(), v.description('no step failed; warnings leave it true')),
    finished_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    steps: v.array(ExternalInstancePgSetupStepSchema),
  }),
  v.metadata({ ref: 'ExternalInstancePgSetupReport' }),
)

export type ExternalInstancePgSetupReport = v.InferOutput<
  typeof ExternalInstancePgSetupReportSchema
>

export const ExternalInstancePgStatusSchema = v.pipe(
  v.object({
    configured: v.boolean(),
    database_count: v.pipe(v.number(), v.integer()),
    last_setup: v.optional(ExternalInstancePgSetupReportSchema),
  }),
  v.metadata({ ref: 'ExternalInstancePgStatus' }),
)

export type ExternalInstancePgStatus = v.InferOutput<typeof ExternalInstancePgStatusSchema>

export const DatatableRoleClusterSchema = v.pipe(
  v.pipe(
    v.picklist(['instance', 'external_instance']),
    v.description(
      "The Windmill-managed Postgres cluster a data table role is a login on: Windmill's own (behind `instance` data tables) or the external instance cluster (behind `external_instance` ones). Defaults to `instance`.",
    ),
  ),
  v.metadata({ ref: 'DatatableRoleCluster' }),
)

export type DatatableRoleCluster = v.InferOutput<typeof DatatableRoleClusterSchema>

export const InstanceDatatableRoleSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'InstanceDatatableRole' }),
)

export type InstanceDatatableRole = v.InferOutput<typeof InstanceDatatableRoleSchema>

export const DatatableRoleTenantsSchema = v.pipe(
  v.object({ id: v.string(), name: v.optional(v.string()), tenants: v.array(v.string()) }),
  v.metadata({ ref: 'DatatableRoleTenants' }),
)

export type DatatableRoleTenants = v.InferOutput<typeof DatatableRoleTenantsSchema>

export const DatatablePermissionsSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'DatatablePermissions' }),
)

export type DatatablePermissions = v.InferOutput<typeof DatatablePermissionsSchema>

export const AclTargetDatabaseSchema = v.pipe(
  v.object({ kind: v.literal('database') }),
  v.metadata({ ref: 'AclTargetDatabase' }),
)

export type AclTargetDatabase = v.InferOutput<typeof AclTargetDatabaseSchema>

export const AclTargetSchemaSchema = v.pipe(
  v.object({ kind: v.literal('schema'), schema: v.string() }),
  v.metadata({ ref: 'AclTargetSchema' }),
)

export type AclTargetSchema = v.InferOutput<typeof AclTargetSchemaSchema>

export const AclTargetTableSchema = v.pipe(
  v.object({ kind: v.literal('table'), schema: v.string(), table: v.string() }),
  v.metadata({ ref: 'AclTargetTable' }),
)

export type AclTargetTable = v.InferOutput<typeof AclTargetTableSchema>

export const AclTargetSchema = v.pipe(
  v.pipe(
    v.union([
      v.intersect([AclTargetDatabaseSchema, v.object({ kind: v.literal('database') })]),
      v.intersect([AclTargetSchemaSchema, v.object({ kind: v.literal('schema') })]),
      v.intersect([AclTargetTableSchema, v.object({ kind: v.literal('table') })]),
    ]),
    v.description('what access is read or changed on'),
  ),
  v.metadata({ ref: 'AclTarget' }),
)

export type AclTarget = v.InferOutput<typeof AclTargetSchema>

export const AclChangeSetOwnerSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.literal('set_owner'),
      role: v.pipe(v.string(), v.description('a data table role of the instance, or admin')),
    }),
    v.description(
      "hands the target to role — for a schema, with everything already in it but an extension's members, which stay with the extension",
    ),
  ),
  v.metadata({ ref: 'AclChangeSetOwner' }),
)

export type AclChangeSetOwner = v.InferOutput<typeof AclChangeSetOwnerSchema>

export const AclGrantScopeSchema = v.pipe(
  v.picklist([
    'target',
    'all_tables',
    'all_sequences',
    'all_functions',
    'future_tables',
    'future_sequences',
    'future_functions',
  ]),
  v.metadata({ ref: 'AclGrantScope' }),
)

export type AclGrantScope = v.InferOutput<typeof AclGrantScopeSchema>

export const AclChangeGrantSchema = v.pipe(
  v.object({
    type: v.literal('grant'),
    role: v.pipe(v.string(), v.description('a data table role of the instance, or admin')),
    privileges: v.array(v.string()),
    scope: AclGrantScopeSchema,
  }),
  v.metadata({ ref: 'AclChangeGrant' }),
)

export type AclChangeGrant = v.InferOutput<typeof AclChangeGrantSchema>

export const AclObjectSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AclObject' }),
)

export type AclObject = v.InferOutput<typeof AclObjectSchema>

export const AclChangeRevokeSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AclChangeRevoke' }),
)

export type AclChangeRevoke = v.InferOutput<typeof AclChangeRevokeSchema>

export const AclChangeSchema = v.pipe(
  v.pipe(
    v.union([
      v.intersect([AclChangeSetOwnerSchema, v.object({ type: v.literal('set_owner') })]),
      v.intersect([AclChangeGrantSchema, v.object({ type: v.literal('grant') })]),
      v.intersect([AclChangeRevokeSchema, v.object({ type: v.literal('revoke') })]),
    ]),
    v.description('one change to plan or apply'),
  ),
  v.metadata({ ref: 'AclChange' }),
)

export type AclChange = v.InferOutput<typeof AclChangeSchema>

export const AclChangeRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AclChangeRequest' }),
)

export type AclChangeRequest = v.InferOutput<typeof AclChangeRequestSchema>

export const AclPlanSchema = v.pipe(
  v.object({ statements: v.array(v.string()), warnings: v.array(v.string()) }),
  v.metadata({ ref: 'AclPlan' }),
)

export type AclPlan = v.InferOutput<typeof AclPlanSchema>

export const AclSourceSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AclSource' }),
)

export type AclSource = v.InferOutput<typeof AclSourceSchema>

export const AclGrantSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AclGrant' }),
)

export type AclGrant = v.InferOutput<typeof AclGrantSchema>

export const DatatableAclInfoSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'DatatableAclInfo' }),
)

export type DatatableAclInfo = v.InferOutput<typeof DatatableAclInfoSchema>

export const CustomInstanceDbSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'CustomInstanceDb' }),
)

export type CustomInstanceDb = v.InferOutput<typeof CustomInstanceDbSchema>

export const NewSqsTriggerSchema = v.pipe(
  v.object({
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
  v.metadata({ ref: 'NewSqsTrigger' }),
)

export type NewSqsTrigger = v.InferOutput<typeof NewSqsTriggerSchema>

export const EditSqsTriggerSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'EditSqsTrigger' }),
)

export type EditSqsTrigger = v.InferOutput<typeof EditSqsTriggerSchema>

export const SlotSchema = v.pipe(
  v.partial(v.object({ name: v.string() })),
  v.metadata({ ref: 'Slot' }),
)

export type Slot = v.InferOutput<typeof SlotSchema>

export const SlotListSchema = v.pipe(
  v.partial(v.object({ slot_name: v.string(), active: v.boolean() })),
  v.metadata({ ref: 'SlotList' }),
)

export type SlotList = v.InferOutput<typeof SlotListSchema>

export const TableToTrackSchema = v.pipe(
  v.array(
    v.object({
      table_name: v.string(),
      columns_name: v.optional(v.array(v.string())),
      where_clause: v.optional(v.string()),
    }),
  ),
  v.metadata({ ref: 'TableToTrack' }),
)

export type TableToTrack = v.InferOutput<typeof TableToTrackSchema>

export const RelationsSchema = v.pipe(
  v.object({ schema_name: v.string(), table_to_track: TableToTrackSchema }),
  v.metadata({ ref: 'Relations' }),
)

export type Relations = v.InferOutput<typeof RelationsSchema>

export const PublicationDataSchema = v.pipe(
  v.object({
    table_to_track: v.optional(v.array(RelationsSchema)),
    transaction_to_track: v.array(v.string()),
  }),
  v.metadata({ ref: 'PublicationData' }),
)

export type PublicationData = v.InferOutput<typeof PublicationDataSchema>

export const LanguageSchema = v.pipe(v.literal('Typescript'), v.metadata({ ref: 'Language' }))

export type Language = v.InferOutput<typeof LanguageSchema>

export const TemplateScriptSchema = v.pipe(
  v.object({
    postgres_resource_path: v.string(),
    relations: v.array(RelationsSchema),
    language: LanguageSchema,
  }),
  v.metadata({ ref: 'TemplateScript' }),
)

export type TemplateScript = v.InferOutput<typeof TemplateScriptSchema>

export const PostgresTriggerSchema = TriggerExtraPropertySchema

export type PostgresTrigger = v.InferOutput<typeof PostgresTriggerSchema>

export const NewPostgresTriggerSchema = v.pipe(
  v.pipe(
    v.looseObject({
      replication_slot_name: v.optional(
        v.pipe(v.string(), v.description('Name of the PostgreSQL logical replication slot to use')),
      ),
      publication_name: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Name of the PostgreSQL publication to subscribe to for change data capture',
          ),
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
  ),
  v.metadata({ ref: 'NewPostgresTrigger' }),
)

export type NewPostgresTrigger = v.InferOutput<typeof NewPostgresTriggerSchema>

export const EditPostgresTriggerSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'EditPostgresTrigger' }),
)

export type EditPostgresTrigger = v.InferOutput<typeof EditPostgresTriggerSchema>

export const KafkaTriggerSchema = TriggerExtraPropertySchema

export type KafkaTrigger = v.InferOutput<typeof KafkaTriggerSchema>

export const NewKafkaTriggerSchema = v.pipe(
  v.object({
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
    topics: v.pipe(
      v.array(v.string()),
      v.description('Array of Kafka topic names to subscribe to'),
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
  }),
  v.metadata({ ref: 'NewKafkaTrigger' }),
)

export type NewKafkaTrigger = v.InferOutput<typeof NewKafkaTriggerSchema>

export const EditKafkaTriggerSchema = v.pipe(
  v.object({
    kafka_resource_path: v.pipe(
      v.string(),
      v.description('Path to the Kafka resource containing connection configuration'),
    ),
    group_id: v.pipe(v.string(), v.description('Kafka consumer group ID for this trigger')),
    topics: v.pipe(
      v.array(v.string()),
      v.description('Array of Kafka topic names to subscribe to'),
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
  }),
  v.metadata({ ref: 'EditKafkaTrigger' }),
)

export type EditKafkaTrigger = v.InferOutput<typeof EditKafkaTriggerSchema>

export const NatsTriggerSchema = TriggerExtraPropertySchema

export type NatsTrigger = v.InferOutput<typeof NatsTriggerSchema>

export const NewNatsTriggerSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'NewNatsTrigger' }),
)

export type NewNatsTrigger = v.InferOutput<typeof NewNatsTriggerSchema>

export const EditNatsTriggerSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'EditNatsTrigger' }),
)

export type EditNatsTrigger = v.InferOutput<typeof EditNatsTriggerSchema>

export const EmailTriggerSchema = TriggerExtraPropertySchema

export type EmailTrigger = v.InferOutput<typeof EmailTriggerSchema>

export const NewEmailTriggerSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'NewEmailTrigger' }),
)

export type NewEmailTrigger = v.InferOutput<typeof NewEmailTriggerSchema>

export const EditEmailTriggerSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'EditEmailTrigger' }),
)

export type EditEmailTrigger = v.InferOutput<typeof EditEmailTriggerSchema>

export const AccessReasonSchema = v.pipe(
  v.object({
    type: v.picklist(['own', 'group_path', 'user', 'group', 'folder']),
    group: v.optional(v.string()),
    folder: v.optional(v.string()),
    write: v.optional(v.boolean()),
  }),
  v.metadata({ ref: 'AccessReason' }),
)

export type AccessReason = v.InferOutput<typeof AccessReasonSchema>

export const PrincipalAccessSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PrincipalAccess' }),
)

export type PrincipalAccess = v.InferOutput<typeof PrincipalAccessSchema>

export const GroupSchema = v.pipe(
  v.object({
    name: v.string(),
    summary: v.optional(v.string()),
    members: v.optional(v.array(v.string())),
    extra_perms: v.optional(v.record(v.string(), v.boolean())),
  }),
  v.metadata({ ref: 'Group' }),
)

export type Group = v.InferOutput<typeof GroupSchema>

export const InstanceGroupSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'InstanceGroup' }),
)

export type InstanceGroup = v.InferOutput<typeof InstanceGroupSchema>

export const WorkspaceInfoSchema = v.pipe(
  v.pipe(
    v.looseObject({
      workspace_id: v.optional(v.string()),
      workspace_name: v.optional(v.string()),
      role: v.optional(v.string()),
    }),
    v.check((input) => ['name'].every((key) => key in input)),
  ),
  v.metadata({ ref: 'WorkspaceInfo' }),
)

export type WorkspaceInfo = v.InferOutput<typeof WorkspaceInfoSchema>

export const InstanceGroupWithWorkspacesSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'InstanceGroupWithWorkspaces' }),
)

export type InstanceGroupWithWorkspaces = v.InferOutput<typeof InstanceGroupWithWorkspacesSchema>

export const FolderDefaultPermissionedAsSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'FolderDefaultPermissionedAs' }),
)

export type FolderDefaultPermissionedAs = v.InferOutput<typeof FolderDefaultPermissionedAsSchema>

export const FolderSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'Folder' }),
)

export type Folder = v.InferOutput<typeof FolderSchema>

export const RunnableStatsSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'RunnableStats' }),
)

export type RunnableStats = v.InferOutput<typeof RunnableStatsSchema>

export const WorkerJobCountsSchema = v.pipe(
  v.object({ executed: v.pipe(v.number(), v.integer()), failed: v.pipe(v.number(), v.integer()) }),
  v.metadata({ ref: 'WorkerJobCounts' }),
)

export type WorkerJobCounts = v.InferOutput<typeof WorkerJobCountsSchema>

export const WorkerPingSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'WorkerPing' }),
)

export type WorkerPing = v.InferOutput<typeof WorkerPingSchema>

export const OperatorSettingsSchema = v.pipe(
  v.nullable(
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
  ),
  v.metadata({ ref: 'OperatorSettings' }),
)

export type OperatorSettings = v.InferOutput<typeof OperatorSettingsSchema>

export const AuthorLevelSchema = v.pipe(
  v.pipe(
    v.picklist(['none', 'compose', 'full']),
    v.description(
      "How much of a kind of runnable a role may author. `compose` assembles already-deployed runnables with no code of one's own.",
    ),
  ),
  v.metadata({ ref: 'AuthorLevel' }),
)

export type AuthorLevel = v.InferOutput<typeof AuthorLevelSchema>

export const RoleVisibilitySchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'RoleVisibility' }),
)

export type RoleVisibility = v.InferOutput<typeof RoleVisibilitySchema>

export const RoleCapabilitiesSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'RoleCapabilities' }),
)

export type RoleCapabilities = v.InferOutput<typeof RoleCapabilitiesSchema>

export const UserWorkspaceListSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'UserWorkspaceList' }),
)

export type UserWorkspaceList = v.InferOutput<typeof UserWorkspaceListSchema>

export const WorkspaceWebhookEventTypeSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'WorkspaceWebhookEventType' }),
)

export type WorkspaceWebhookEventType = v.InferOutput<typeof WorkspaceWebhookEventTypeSchema>

export const CreateWorkspaceSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'CreateWorkspace' }),
)

export type CreateWorkspace = v.InferOutput<typeof CreateWorkspaceSchema>

export const CreateWorkspaceForkSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'CreateWorkspaceFork' }),
)

export type CreateWorkspaceFork = v.InferOutput<typeof CreateWorkspaceForkSchema>

export const WorkspaceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Workspace' }),
)

export type Workspace = v.InferOutput<typeof WorkspaceSchema>

export const DependencyMapSchema = v.pipe(
  v.partial(
    v.object({
      workspace_id: v.nullable(v.string()),
      importer_path: v.nullable(v.string()),
      importer_kind: v.nullable(v.string()),
      imported_path: v.nullable(v.string()),
      importer_node_id: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'DependencyMap' }),
)

export type DependencyMap = v.InferOutput<typeof DependencyMapSchema>

export const DependencyDependentSchema = v.pipe(
  v.object({
    importer_path: v.string(),
    importer_kind: v.picklist(['script', 'flow', 'app']),
    importer_node_ids: v.optional(v.nullable(v.array(v.string()))),
  }),
  v.metadata({ ref: 'DependencyDependent' }),
)

export type DependencyDependent = v.InferOutput<typeof DependencyDependentSchema>

export const DependentsAmountSchema = v.pipe(
  v.object({
    imported_path: v.string(),
    count: v.pipe(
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
  v.metadata({ ref: 'DependentsAmount' }),
)

export type DependentsAmount = v.InferOutput<typeof DependentsAmountSchema>

export const WorkspaceInviteSchema = v.pipe(
  v.object({
    workspace_id: v.string(),
    email: v.string(),
    is_admin: v.boolean(),
    operator: v.boolean(),
    role: v.pipe(v.string(), v.description('The workspace role the invite grants.')),
    parent_workspace_id: v.optional(v.nullable(v.string())),
  }),
  v.metadata({ ref: 'WorkspaceInvite' }),
)

export type WorkspaceInvite = v.InferOutput<typeof WorkspaceInviteSchema>

export const GlobalUserInfoSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'GlobalUserInfo' }),
)

export type GlobalUserInfo = v.InferOutput<typeof GlobalUserInfoSchema>

export const ExtraPermsSchema = v.pipe(
  v.record(v.string(), v.boolean()),
  v.metadata({ ref: 'ExtraPerms' }),
)

export type ExtraPerms = v.InferOutput<typeof ExtraPermsSchema>

export const FlowMetadataSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'FlowMetadata' }),
)

export type FlowMetadata = v.InferOutput<typeof FlowMetadataSchema>

export const FlowSchema = v.pipe(
  v.intersect([
    OpenFlowSchema,
    FlowMetadataSchema,
    v.partial(v.object({ lock_error_logs: v.string(), version_id: v.number() })),
  ]),
  v.metadata({ ref: 'Flow' }),
)

export type Flow = v.InferOutput<typeof FlowSchema>

export const OpenFlowWPathSchema = v.pipe(
  v.intersect([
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
  ]),
  v.metadata({ ref: 'OpenFlowWPath' }),
)

export type OpenFlowWPath = v.InferOutput<typeof OpenFlowWPathSchema>

export const EditFlowSchema = v.pipe(
  v.intersect([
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
  ]),
  v.metadata({ ref: 'EditFlow' }),
)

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

export const RestartedFromSchema: v.GenericSchema<RestartedFromType> = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'RestartedFrom' }),
)

export type RestartedFrom = v.InferOutput<typeof RestartedFromSchema>

export const FlowPreviewSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'FlowPreview' }),
)

export type FlowPreview = v.InferOutput<typeof FlowPreviewSchema>

export const PolicySchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Policy' }),
)

export type Policy = v.InferOutput<typeof PolicySchema>

export const ListableAppSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ListableApp' }),
)

export type ListableApp = v.InferOutput<typeof ListableAppSchema>

export const ScopeDefinitionSchema = v.pipe(
  v.object({
    value: v.string(),
    label: v.string(),
    description: v.optional(v.nullable(v.string())),
    requires_resource_path: v.boolean(),
  }),
  v.metadata({ ref: 'ScopeDefinition' }),
)

export type ScopeDefinition = v.InferOutput<typeof ScopeDefinitionSchema>

export const TokenAdminRelianceSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'TokenAdminReliance' }),
)

export type TokenAdminReliance = v.InferOutput<typeof TokenAdminRelianceSchema>

export const TokenWorkspaceAccessSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'TokenWorkspaceAccess' }),
)

export type TokenWorkspaceAccess = v.InferOutput<typeof TokenWorkspaceAccessSchema>

export const TokenRouteCheckSchema = v.pipe(
  v.object({
    method: v.string(),
    path: v.string(),
    allowed: v.boolean(),
    reason: v.optional(
      v.pipe(v.string(), v.description('why the route layer refuses the token, when it does')),
    ),
  }),
  v.metadata({ ref: 'TokenRouteCheck' }),
)

export type TokenRouteCheck = v.InferOutput<typeof TokenRouteCheckSchema>

export const TokenIntrospectionSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'TokenIntrospection' }),
)

export type TokenIntrospection = v.InferOutput<typeof TokenIntrospectionSchema>

export const ScopeDomainSchema = v.pipe(
  v.object({
    name: v.string(),
    description: v.optional(v.nullable(v.string())),
    scopes: v.array(ScopeDefinitionSchema),
  }),
  v.metadata({ ref: 'ScopeDomain' }),
)

export type ScopeDomain = v.InferOutput<typeof ScopeDomainSchema>

export const ListableRawAppSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ListableRawApp' }),
)

export type ListableRawApp = v.InferOutput<typeof ListableRawAppSchema>

export const AppWithLastVersionSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppWithLastVersion' }),
)

export type AppWithLastVersion = v.InferOutput<typeof AppWithLastVersionSchema>

export const AppDeployedSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'AppDeployed' }),
)

export type AppDeployed = v.InferOutput<typeof AppDeployedSchema>

export const AppHistorySchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppHistory' }),
)

export type AppHistory = v.InferOutput<typeof AppHistorySchema>

export const EmbedTokenResponseSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'EmbedTokenResponse' }),
)

export type EmbedTokenResponse = v.InferOutput<typeof EmbedTokenResponseSchema>

export const FlowVersionSchema = v.pipe(
  v.object({
    id: v.pipe(v.number(), v.integer()),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    deployment_msg: v.optional(v.string()),
    created_by: v.optional(v.string()),
  }),
  v.metadata({ ref: 'FlowVersion' }),
)

export type FlowVersion = v.InferOutput<typeof FlowVersionSchema>

export const SlackTokenSchema = v.pipe(
  v.object({
    access_token: v.string(),
    team: v.optional(v.object({ id: v.string(), name: v.string() })),
  }),
  v.metadata({ ref: 'SlackToken' }),
)

export type SlackToken = v.InferOutput<typeof SlackTokenSchema>

export const TokenResponseSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'TokenResponse' }),
)

export type TokenResponse = v.InferOutput<typeof TokenResponseSchema>

export const HubScriptKindSchema = v.pipe(
  v.picklist(['script', 'failure', 'trigger', 'approval']),
  v.metadata({ ref: 'HubScriptKind' }),
)

export type HubScriptKind = v.InferOutput<typeof HubScriptKindSchema>

export const PolarsClientKwargsSchema = v.pipe(
  v.object({ region_name: v.string() }),
  v.metadata({ ref: 'PolarsClientKwargs' }),
)

export type PolarsClientKwargs = v.InferOutput<typeof PolarsClientKwargsSchema>

export const DbtWarehousesSchema = v.pipe(
  v.pipe(
    v.record(v.string(), v.object({ resource_path: v.string(), target: v.optional(v.string()) })),
    v.description(
      'Warehouses a dbt project may run against, by name. `main` is the one a project gets when its descriptor names none. Each entry points at a resource; it never holds credentials.',
    ),
  ),
  v.metadata({ ref: 'DbtWarehouses' }),
)

export type DbtWarehouses = v.InferOutput<typeof DbtWarehousesSchema>

export const DbtWarehouseConnectionSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'DbtWarehouseConnection' }),
)

export type DbtWarehouseConnection = v.InferOutput<typeof DbtWarehouseConnectionSchema>

export const S3PermissionRuleSchema = v.pipe(
  v.object({ pattern: v.string(), allow: v.string() }),
  v.metadata({ ref: 'S3PermissionRule' }),
)

export type S3PermissionRule = v.InferOutput<typeof S3PermissionRuleSchema>

export const LargeFileStorageSchema = v.pipe(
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
  ),
  v.metadata({ ref: 'LargeFileStorage' }),
)

export type LargeFileStorage = v.InferOutput<typeof LargeFileStorageSchema>

export const DucklakeSettingsSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'DucklakeSettings' }),
)

export type DucklakeSettings = v.InferOutput<typeof DucklakeSettingsSchema>

export const DataTableSettingsSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'DataTableSettings' }),
)

export type DataTableSettings = v.InferOutput<typeof DataTableSettingsSchema>

export const DatatableMigrationSchema = v.pipe(
  v.object({
    datatable: v.string(),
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
  v.metadata({ ref: 'DatatableMigration' }),
)

export type DatatableMigration = v.InferOutput<typeof DatatableMigrationSchema>

export const DatatableMigrationWithStatusSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'DatatableMigrationWithStatus' }),
)

export type DatatableMigrationWithStatus = v.InferOutput<typeof DatatableMigrationWithStatusSchema>

export const DataTableSchemaSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'DataTableSchema' }),
)

export type DataTableSchema = v.InferOutput<typeof DataTableSchemaSchema>

export const DataTableTablesSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'DataTableTables' }),
)

export type DataTableTables = v.InferOutput<typeof DataTableTablesSchema>

export const DataTableTableSchemaSchema = v.pipe(
  v.object({
    datatable_name: v.string(),
    schema_name: v.string(),
    table_name: v.string(),
    columns: v.pipe(
      v.record(
        v.string(),
        v.pipe(
          v.string(),
          v.description("Compact type: 'type[?][=default]' where ? means nullable"),
        ),
      ),
      v.description('Columns in this table: column_name -> compact_type'),
    ),
  }),
  v.metadata({ ref: 'DataTableTableSchema' }),
)

export type DataTableTableSchema = v.InferOutput<typeof DataTableTableSchemaSchema>

export const DynamicInputDataSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'DynamicInputData' }),
)

export type DynamicInputData = v.InferOutput<typeof DynamicInputDataSchema>

export const WindmillLargeFileSchema = v.pipe(
  v.object({ s3: v.string() }),
  v.metadata({ ref: 'WindmillLargeFile' }),
)

export type WindmillLargeFile = v.InferOutput<typeof WindmillLargeFileSchema>

export const StorageFolderSchema = v.pipe(
  v.object({
    prefix: v.pipe(v.string(), v.description("Full key prefix of the folder, ending with '/'")),
    name: v.pipe(v.string(), v.description("Last path segment, without the trailing '/'")),
  }),
  v.metadata({ ref: 'StorageFolder' }),
)

export type StorageFolder = v.InferOutput<typeof StorageFolderSchema>

export const StorageFileSchema = v.pipe(
  v.object({
    key: v.string(),
    name: v.string(),
    size: v.optional(v.pipe(v.number(), v.integer())),
    last_modified: v.optional(v.string()),
  }),
  v.metadata({ ref: 'StorageFile' }),
)

export type StorageFile = v.InferOutput<typeof StorageFileSchema>

export const WindmillFileMetadataSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'WindmillFileMetadata' }),
)

export type WindmillFileMetadata = v.InferOutput<typeof WindmillFileMetadataSchema>

export const WindmillFilePreviewSchema = v.pipe(
  v.object({
    msg: v.optional(v.string()),
    content: v.optional(v.string()),
    content_type: v.picklist(['RawText', 'Csv', 'Parquet', 'Unknown']),
  }),
  v.metadata({ ref: 'WindmillFilePreview' }),
)

export type WindmillFilePreview = v.InferOutput<typeof WindmillFilePreviewSchema>

export const S3ResourceSchema = v.pipe(
  v.object({
    bucket: v.string(),
    region: v.string(),
    endPoint: v.string(),
    useSSL: v.boolean(),
    accessKey: v.optional(v.string()),
    secretKey: v.optional(v.string()),
    pathStyle: v.boolean(),
  }),
  v.metadata({ ref: 'S3Resource' }),
)

export type S3Resource = v.InferOutput<typeof S3ResourceSchema>

export const AutoPullModeSchema = v.pipe(
  v.picklist(['auto', 'webhook', 'polling']),
  v.metadata({ ref: 'AutoPullMode' }),
)

export type AutoPullMode = v.InferOutput<typeof AutoPullModeSchema>

export const AutoPullStatusSchema = v.pipe(
  v.object({
    synced_sha: v.optional(v.string()),
    at: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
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
  }),
  v.metadata({ ref: 'AutoPullStatus' }),
)

export type AutoPullStatus = v.InferOutput<typeof AutoPullStatusSchema>

export const AutoPullSettingsSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AutoPullSettings' }),
)

export type AutoPullSettings = v.InferOutput<typeof AutoPullSettingsSchema>

export const GitCredentialStatusSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'GitCredentialStatus' }),
)

export type GitCredentialStatus = v.InferOutput<typeof GitCredentialStatusSchema>

export const GitRepositorySettingsSchema = v.pipe(
  v.object({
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
        v.description(
          "review every pull request against the tracked branch with the workspace's AI",
        ),
      ),
    ),
    open_pr_error: v.optional(
      v.pipe(
        v.string(),
        v.description('server-owned, last failure opening a PR for a deploy branch of this repo'),
      ),
    ),
    credential: v.optional(GitCredentialStatusSchema),
  }),
  v.metadata({ ref: 'GitRepositorySettings' }),
)

export type GitRepositorySettings = v.InferOutput<typeof GitRepositorySettingsSchema>

export const WorkspaceGitSyncSettingsSchema = v.pipe(
  v.partial(v.object({ repositories: v.array(GitRepositorySettingsSchema) })),
  v.metadata({ ref: 'WorkspaceGitSyncSettings' }),
)

export type WorkspaceGitSyncSettings = v.InferOutput<typeof WorkspaceGitSyncSettingsSchema>

export const WorkspaceDeployUISettingsSchema = v.pipe(
  v.partial(
    v.object({ include_path: v.array(v.string()), include_type: v.array(GitSyncObjectTypeSchema) }),
  ),
  v.metadata({ ref: 'WorkspaceDeployUISettings' }),
)

export type WorkspaceDeployUISettings = v.InferOutput<typeof WorkspaceDeployUISettingsSchema>

export const RemoteDeployTargetSchema = v.pipe(
  v.object({
    base_url: v.pipe(
      v.string(),
      v.description('root URL of the remote Windmill instance, without /api'),
    ),
    workspace_id: v.pipe(
      v.string(),
      v.description('workspace on the remote instance that deploys land in'),
    ),
  }),
  v.metadata({ ref: 'RemoteDeployTarget' }),
)

export type RemoteDeployTarget = v.InferOutput<typeof RemoteDeployTargetSchema>

export const RemoteDeployConnectionSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'RemoteDeployConnection' }),
)

export type RemoteDeployConnection = v.InferOutput<typeof RemoteDeployConnectionSchema>

export const RemoteDeployStatusSchema = v.pipe(
  v.partial(
    v.object({ target: RemoteDeployTargetSchema, connection: RemoteDeployConnectionSchema }),
  ),
  v.metadata({ ref: 'RemoteDeployStatus' }),
)

export type RemoteDeployStatus = v.InferOutput<typeof RemoteDeployStatusSchema>

export const WorkspaceDefaultScriptsSchema = v.pipe(
  v.partial(
    v.object({
      order: v.array(v.string()),
      hidden: v.array(v.string()),
      default_script_content: v.record(v.string(), v.string()),
    }),
  ),
  v.metadata({ ref: 'WorkspaceDefaultScripts' }),
)

export type WorkspaceDefaultScripts = v.InferOutput<typeof WorkspaceDefaultScriptsSchema>

export const GitlabProjectSchema = v.pipe(
  v.pipe(
    v.object({
      path_with_namespace: v.pipe(
        v.string(),
        v.description("nested group path plus project name, which is also GitLab's project id"),
      ),
      http_url_to_repo: v.string(),
      default_branch: v.optional(v.string()),
    }),
    v.description('a GitLab project a token can sync, as the resource form needs it'),
  ),
  v.metadata({ ref: 'GitlabProject' }),
)

export type GitlabProject = v.InferOutput<typeof GitlabProjectSchema>

export const MetricMetadataSchema = v.pipe(
  v.object({ id: v.string(), name: v.optional(v.string()) }),
  v.metadata({ ref: 'MetricMetadata' }),
)

export type MetricMetadata = v.InferOutput<typeof MetricMetadataSchema>

export const ScalarMetricSchema = v.pipe(
  v.pipe(
    v.looseObject({ metric_id: v.optional(v.string()), value: v.number() }),
    v.check((input) => ['id'].every((key) => key in input)),
  ),
  v.metadata({ ref: 'ScalarMetric' }),
)

export type ScalarMetric = v.InferOutput<typeof ScalarMetricSchema>

export const MetricDataPointSchema = v.pipe(
  v.object({
    timestamp: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    value: v.number(),
  }),
  v.metadata({ ref: 'MetricDataPoint' }),
)

export type MetricDataPoint = v.InferOutput<typeof MetricDataPointSchema>

export const TimeseriesMetricSchema = v.pipe(
  v.pipe(
    v.looseObject({ metric_id: v.optional(v.string()), values: v.array(MetricDataPointSchema) }),
    v.check((input) => ['id'].every((key) => key in input)),
  ),
  v.metadata({ ref: 'TimeseriesMetric' }),
)

export type TimeseriesMetric = v.InferOutput<typeof TimeseriesMetricSchema>

export const RawScriptForDependenciesSchema = v.pipe(
  v.object({ raw_code: v.string(), path: v.string(), language: ScriptLangSchema }),
  v.metadata({ ref: 'RawScriptForDependencies' }),
)

export type RawScriptForDependencies = v.InferOutput<typeof RawScriptForDependenciesSchema>

export const ConcurrencyGroupSchema = v.pipe(
  v.object({ concurrency_key: v.string(), total_running: v.number() }),
  v.metadata({ ref: 'ConcurrencyGroup' }),
)

export type ConcurrencyGroup = v.InferOutput<typeof ConcurrencyGroupSchema>

export const ExtendedJobsSchema = v.pipe(
  v.object({
    jobs: v.array(JobSchema),
    obscured_jobs: v.array(ObscuredJobSchema),
    omitted_obscured_jobs: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Obscured jobs omitted for security because of too specific filtering'),
      ),
    ),
  }),
  v.metadata({ ref: 'ExtendedJobs' }),
)

export type ExtendedJobs = v.InferOutput<typeof ExtendedJobsSchema>

export const ExportedUserSchema = v.pipe(
  v.object({
    email: v.string(),
    password_hash: v.optional(v.string()),
    super_admin: v.boolean(),
    verified: v.boolean(),
    name: v.optional(v.string()),
    company: v.optional(v.string()),
    first_time_user: v.boolean(),
    username: v.optional(v.string()),
  }),
  v.metadata({ ref: 'ExportedUser' }),
)

export type ExportedUser = v.InferOutput<typeof ExportedUserSchema>

export const GlobalSettingSchema = v.pipe(
  v.object({ name: v.string(), value: v.any() }),
  v.metadata({ ref: 'GlobalSetting' }),
)

export type GlobalSetting = v.InferOutput<typeof GlobalSettingSchema>

export const InstanceConfigSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'InstanceConfig' }),
)

export type InstanceConfig = v.InferOutput<typeof InstanceConfigSchema>

export const ConfigSchema = v.pipe(
  v.object({ name: v.string(), config: v.optional(v.object({})) }),
  v.metadata({ ref: 'Config' }),
)

export type Config = v.InferOutput<typeof ConfigSchema>

export const ExportedInstanceGroupSchema = v.pipe(
  v.object({
    name: v.string(),
    summary: v.optional(v.string()),
    emails: v.optional(v.array(v.string())),
    id: v.optional(v.string()),
    scim_display_name: v.optional(v.string()),
    external_id: v.optional(v.string()),
    instance_role: v.optional(v.nullable(v.picklist(['superadmin', 'devops']))),
  }),
  v.metadata({ ref: 'ExportedInstanceGroup' }),
)

export type ExportedInstanceGroup = v.InferOutput<typeof ExportedInstanceGroupSchema>

export const JobSearchHitSchema = v.pipe(
  v.partial(v.object({ dancer: v.string() })),
  v.metadata({ ref: 'JobSearchHit' }),
)

export type JobSearchHit = v.InferOutput<typeof JobSearchHitSchema>

export const LogSearchHitSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'LogSearchHit' }),
)

export type LogSearchHit = v.InferOutput<typeof LogSearchHitSchema>

export const AutoscalingEventSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'AutoscalingEvent' }),
)

export type AutoscalingEvent = v.InferOutput<typeof AutoscalingEventSchema>

export const AutoscalingDecisionSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AutoscalingDecision' }),
)

export type AutoscalingDecision = v.InferOutput<typeof AutoscalingDecisionSchema>

export const AutoscalingDiagnosticsSchema = v.pipe(
  v.object({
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
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    decisions: v.array(AutoscalingDecisionSchema),
  }),
  v.metadata({ ref: 'AutoscalingDiagnostics' }),
)

export type AutoscalingDiagnostics = v.InferOutput<typeof AutoscalingDiagnosticsSchema>

export const CriticalAlertSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'CriticalAlert' }),
)

export type CriticalAlert = v.InferOutput<typeof CriticalAlertSchema>

export const CaptureTriggerKindSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'CaptureTriggerKind' }),
)

export type CaptureTriggerKind = v.InferOutput<typeof CaptureTriggerKindSchema>

export const CaptureSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'Capture' }),
)

export type Capture = v.InferOutput<typeof CaptureSchema>

export const CaptureConfigSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'CaptureConfig' }),
)

export type CaptureConfig = v.InferOutput<typeof CaptureConfigSchema>

export const RoleCapabilitiesPatchSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'RoleCapabilitiesPatch' }),
)

export type RoleCapabilitiesPatch = v.InferOutput<typeof RoleCapabilitiesPatchSchema>

export const RoleDefinitionSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.string(),
      label: v.optional(v.string()),
      capabilities: v.optional(RoleCapabilitiesPatchSchema),
    }),
    v.description('One entry of the `workspace_roles` instance setting.'),
  ),
  v.metadata({ ref: 'RoleDefinition' }),
)

export type RoleDefinition = v.InferOutput<typeof RoleDefinitionSchema>

export const RoleOverrideSchema = v.pipe(
  v.partial(v.object({ label: v.string(), capabilities: RoleCapabilitiesPatchSchema })),
  v.metadata({ ref: 'RoleOverride' }),
)

export type RoleOverride = v.InferOutput<typeof RoleOverrideSchema>

export const RoleOverridesSchema = v.pipe(
  v.pipe(
    v.record(v.string(), RoleOverrideSchema),
    v.description(
      "A workspace's overrides keyed by role name; a name the instance does not define adds a workspace-only role (EE).",
    ),
  ),
  v.metadata({ ref: 'RoleOverrides' }),
)

export type RoleOverrides = v.InferOutput<typeof RoleOverridesSchema>

export const EffectiveRoleSchema = v.pipe(
  v.object({
    name: v.string(),
    label: v.string(),
    capabilities: RoleCapabilitiesSchema,
    source: v.picklist(['instance', 'workspace']),
    overridden: v.boolean(),
  }),
  v.metadata({ ref: 'EffectiveRole' }),
)

export type EffectiveRole = v.InferOutput<typeof EffectiveRoleSchema>

export const WorkspaceRolesSchema = v.pipe(
  v.object({
    roles: v.array(EffectiveRoleSchema),
    overrides: RoleOverridesSchema,
    custom_roles_enabled: v.pipe(
      v.boolean(),
      v.description('Whether this workspace may add roles of its own.'),
    ),
    my_role: v.optional(v.nullable(v.string())),
    my_capabilities: RoleCapabilitiesSchema,
  }),
  v.metadata({ ref: 'WorkspaceRoles' }),
)

export type WorkspaceRoles = v.InferOutput<typeof WorkspaceRolesSchema>

export const DeployEventKindSchema = v.pipe(
  v.pipe(
    v.picklist(['write', 'delete', 'rename_from']),
    v.description(
      'What a deploy event did to the path it is recorded against: `write` (the path holds an item\nafter the event), `delete` (it does not), or `rename_from` (the path was vacated by a rename\nto another path). Create and update are not distinguished. Omitted when no such event has\nbeen recorded for that side, which counts as no evidence.\n',
    ),
  ),
  v.metadata({ ref: 'DeployEventKind' }),
)

export type DeployEventKind = v.InferOutput<typeof DeployEventKindSchema>

export const DeployEventOriginSchema = v.pipe(
  v.pipe(
    v.picklist(['authored', 'sync']),
    v.description(
      'Who caused a deploy event: `authored` (written in that workspace by the requester) or `sync`\n(applied there by a git-sync pull or a workspace-to-workspace deploy). Only an authored\nremoval is evidence that the workspace dropped the item on purpose. Omitted when no such\nevent has been recorded for that side.\n',
    ),
  ),
  v.metadata({ ref: 'DeployEventOrigin' }),
)

export type DeployEventOrigin = v.InferOutput<typeof DeployEventOriginSchema>

export const WorkspaceItemDiffSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'WorkspaceItemDiff' }),
)

export type WorkspaceItemDiff = v.InferOutput<typeof WorkspaceItemDiffSchema>

export const CompareSummarySchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'CompareSummary' }),
)

export type CompareSummary = v.InferOutput<typeof CompareSummarySchema>

export const HiddenItemSchema = v.pipe(
  v.object({
    kind: v.pipe(v.string(), v.description('Type of the hidden item')),
    path: v.pipe(v.string(), v.description('Path of the hidden item')),
  }),
  v.metadata({ ref: 'HiddenItem' }),
)

export type HiddenItem = v.InferOutput<typeof HiddenItemSchema>

export const HiddenItemsSummarySchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'HiddenItemsSummary' }),
)

export type HiddenItemsSummary = v.InferOutput<typeof HiddenItemsSummarySchema>

export const WorkspaceComparisonSchema = v.pipe(
  v.object({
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
      v.description(
        'Behind items excluded from `diffs` because they are not visible to the caller',
      ),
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
  }),
  v.metadata({ ref: 'WorkspaceComparison' }),
)

export type WorkspaceComparison = v.InferOutput<typeof WorkspaceComparisonSchema>

export const ChannelInfoSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ChannelInfo' }),
)

export type ChannelInfo = v.InferOutput<typeof ChannelInfoSchema>

export const TeamInfoSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'TeamInfo' }),
)

export type TeamInfo = v.InferOutput<typeof TeamInfoSchema>

export const GithubInstallationsSchema = v.pipe(
  v.array(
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
      error: v.optional(
        v.pipe(v.string(), v.description('Error message if token retrieval failed')),
      ),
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
  ),
  v.metadata({ ref: 'GithubInstallations' }),
)

export type GithubInstallations = v.InferOutput<typeof GithubInstallationsSchema>

export const WorkspaceGithubInstallationSchema = v.pipe(
  v.object({ account_id: v.string(), installation_id: v.number() }),
  v.metadata({ ref: 'WorkspaceGithubInstallation' }),
)

export type WorkspaceGithubInstallation = v.InferOutput<typeof WorkspaceGithubInstallationSchema>

export const S3ObjectSchema = v.pipe(
  v.object({
    s3: v.string(),
    filename: v.optional(v.string()),
    storage: v.optional(v.string()),
    presigned: v.optional(v.string()),
  }),
  v.metadata({ ref: 'S3Object' }),
)

export type S3Object = v.InferOutput<typeof S3ObjectSchema>

export const TeamsChannelSchema = v.pipe(
  v.object({
    team_id: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Microsoft Teams team ID'),
    ),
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
  }),
  v.metadata({ ref: 'TeamsChannel' }),
)

export type TeamsChannel = v.InferOutput<typeof TeamsChannelSchema>

export const AssetProgressSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AssetProgress' }),
)

export type AssetProgress = v.InferOutput<typeof AssetProgressSchema>

export const MaterializedPartitionSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'MaterializedPartition' }),
)

export type MaterializedPartition = v.InferOutput<typeof MaterializedPartitionSchema>

export const PartitionsInRangeSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PartitionsInRange' }),
)

export type PartitionsInRange = v.InferOutput<typeof PartitionsInRangeSchema>

export const AssetSchemaVersionSchema = v.pipe(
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
  }),
  v.metadata({ ref: 'AssetSchemaVersion' }),
)

export type AssetSchemaVersion = v.InferOutput<typeof AssetSchemaVersionSchema>

export const AssetSchema = v.pipe(
  v.object({ path: v.string(), kind: AssetKindSchema }),
  v.metadata({ ref: 'Asset' }),
)

export type Asset = v.InferOutput<typeof AssetSchema>

export const DataMetricSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'DataMetric' }),
)

export type DataMetric = v.InferOutput<typeof DataMetricSchema>

export const ContractWarningSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ContractWarning' }),
)

export type ContractWarning = v.InferOutput<typeof ContractWarningSchema>

export const VolumeSchema = v.pipe(
  v.object({
    name: v.string(),
    size_bytes: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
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
  }),
  v.metadata({ ref: 'Volume' }),
)

export type Volume = v.InferOutput<typeof VolumeSchema>

export const ProtectionRuleKindSchema = v.pipe(
  v.picklist([
    'DisableDirectDeployment',
    'DisableWorkspaceForking',
    'RestrictDeployToDeployers',
    'RestrictAnonymousAppDeployment',
    'RestrictPublicRunSharing',
    'RestrictGuestAppDeployment',
    'RequireIsolatedForks',
    'RequireSso',
  ]),
  v.metadata({ ref: 'ProtectionRuleKind' }),
)

export type ProtectionRuleKind = v.InferOutput<typeof ProtectionRuleKindSchema>

export const ProtectionRulesSchema = v.pipe(
  v.pipe(
    v.array(ProtectionRuleKindSchema),
    v.description('Configuration of protection restrictions'),
  ),
  v.metadata({ ref: 'ProtectionRules' }),
)

export type ProtectionRules = v.InferOutput<typeof ProtectionRulesSchema>

export const RuleBypasserGroupsSchema = v.pipe(
  v.pipe(v.array(v.string()), v.description('Groups that can bypass this ruleset')),
  v.metadata({ ref: 'RuleBypasserGroups' }),
)

export type RuleBypasserGroups = v.InferOutput<typeof RuleBypasserGroupsSchema>

export const RuleBypasserUsersSchema = v.pipe(
  v.pipe(v.array(v.string()), v.description('Users that can bypass this ruleset')),
  v.metadata({ ref: 'RuleBypasserUsers' }),
)

export type RuleBypasserUsers = v.InferOutput<typeof RuleBypasserUsersSchema>

export const ForkRoleMappingSchema = v.pipe(
  v.pipe(
    v.record(v.string(), v.string()),
    v.description(
      'Role a member of this workspace gets in a fork of it, keyed by the role it holds here. Unmapped roles carry over unchanged; where two rulesets map the same role, the first by name wins. On update, omitting it leaves the stored mapping unchanged.',
    ),
  ),
  v.metadata({ ref: 'ForkRoleMapping' }),
)

export type ForkRoleMapping = v.InferOutput<typeof ForkRoleMappingSchema>

export const ProtectionRulesetSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ProtectionRuleset' }),
)

export type ProtectionRuleset = v.InferOutput<typeof ProtectionRulesetSchema>

export const GuestEntrySchema = v.pipe(
  v.pipe(
    v.object({ workspace_id: v.string(), app_path: v.string() }),
    v.description('What a signed-out visitor needs to start a guest sign-in.'),
  ),
  v.metadata({ ref: 'GuestEntry' }),
)

export type GuestEntry = v.InferOutput<typeof GuestEntrySchema>

export const DeploymentRequestEligibleDeployerSchema = v.pipe(
  v.object({ username: v.string(), email: v.string(), is_admin: v.boolean() }),
  v.metadata({ ref: 'DeploymentRequestEligibleDeployer' }),
)

export type DeploymentRequestEligibleDeployer = v.InferOutput<
  typeof DeploymentRequestEligibleDeployerSchema
>

export const DeploymentRequestAssigneeSchema = v.pipe(
  v.object({ username: v.string(), email: v.string() }),
  v.metadata({ ref: 'DeploymentRequestAssignee' }),
)

export type DeploymentRequestAssignee = v.InferOutput<typeof DeploymentRequestAssigneeSchema>

export const DeploymentRequestCommentSchema = v.pipe(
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
  }),
  v.metadata({ ref: 'DeploymentRequestComment' }),
)

export type DeploymentRequestComment = v.InferOutput<typeof DeploymentRequestCommentSchema>

export const DeploymentRequestSchema = v.pipe(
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
  }),
  v.metadata({ ref: 'DeploymentRequest' }),
)

export type DeploymentRequest = v.InferOutput<typeof DeploymentRequestSchema>

export const QuotaInfoSchema = v.pipe(
  v.object({
    used: v.pipe(v.number(), v.integer()),
    limit: v.pipe(v.number(), v.integer()),
    prunable: v.pipe(v.number(), v.integer()),
  }),
  v.metadata({ ref: 'QuotaInfo' }),
)

export type QuotaInfo = v.InferOutput<typeof QuotaInfoSchema>

export const NativeServiceNameSchema = v.pipe(
  v.picklist(['nextcloud', 'google', 'github']),
  v.metadata({ ref: 'NativeServiceName' }),
)

export type NativeServiceName = v.InferOutput<typeof NativeServiceNameSchema>

export const NativeTriggerSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'NativeTrigger' }),
)

export type NativeTrigger = v.InferOutput<typeof NativeTriggerSchema>

export const NativeTriggerWithExternalSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'NativeTriggerWithExternal' }),
)

export type NativeTriggerWithExternal = v.InferOutput<typeof NativeTriggerWithExternalSchema>

export const WorkspaceOAuthConfigSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'WorkspaceOAuthConfig' }),
)

export type WorkspaceOAuthConfig = v.InferOutput<typeof WorkspaceOAuthConfigSchema>

export const WorkspaceIntegrationsSchema = v.pipe(
  v.object({
    service_name: NativeServiceNameSchema,
    oauth_data: v.optional(v.nullable(WorkspaceOAuthConfigSchema)),
  }),
  v.metadata({ ref: 'WorkspaceIntegrations' }),
)

export type WorkspaceIntegrations = v.InferOutput<typeof WorkspaceIntegrationsSchema>

export const WebhookRequestTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['async', 'sync']),
    v.description('The type of webhook request (define possible values here)'),
  ),
  v.metadata({ ref: 'WebhookRequestType' }),
)

export type WebhookRequestType = v.InferOutput<typeof WebhookRequestTypeSchema>

export const WebhookEventSchema = v.pipe(
  v.object({ type: v.literal('webhook'), request_type: WebhookRequestTypeSchema }),
  v.metadata({ ref: 'WebhookEvent' }),
)

export type WebhookEvent = v.InferOutput<typeof WebhookEventSchema>

export const NativeTriggerDataSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'NativeTriggerData' }),
)

export type NativeTriggerData = v.InferOutput<typeof NativeTriggerDataSchema>

export const NativeTriggerConnectionSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'NativeTriggerConnection' }),
)

export type NativeTriggerConnection = v.InferOutput<typeof NativeTriggerConnectionSchema>

export const CreateTriggerResponseSchema = v.pipe(
  v.pipe(
    v.object({
      external_id: v.pipe(
        v.string(),
        v.description('The external ID of the created trigger from the external service'),
      ),
    }),
    v.description('Response returned when a native trigger is created'),
  ),
  v.metadata({ ref: 'CreateTriggerResponse' }),
)

export type CreateTriggerResponse = v.InferOutput<typeof CreateTriggerResponseSchema>

export const SyncResultSchema = v.pipe(
  v.object({
    already_in_sync: v.boolean(),
    added_count: v.pipe(v.number(), v.integer()),
    added_triggers: v.array(v.string()),
    total_external: v.pipe(v.number(), v.integer()),
    total_windmill: v.pipe(v.number(), v.integer()),
  }),
  v.metadata({ ref: 'SyncResult' }),
)

export type SyncResult = v.InferOutput<typeof SyncResultSchema>

export const NextCloudEventTypeSchema = v.pipe(
  v.object({
    id: v.string(),
    name: v.string(),
    description: v.optional(v.string()),
    category: v.optional(v.string()),
    path: v.string(),
  }),
  v.metadata({ ref: 'NextCloudEventType' }),
)

export type NextCloudEventType = v.InferOutput<typeof NextCloudEventTypeSchema>

export const GoogleCalendarEntrySchema = v.pipe(
  v.object({ id: v.string(), summary: v.string(), primary: v.optional(v.boolean(), false) }),
  v.metadata({ ref: 'GoogleCalendarEntry' }),
)

export type GoogleCalendarEntry = v.InferOutput<typeof GoogleCalendarEntrySchema>

export const GoogleDriveFileSchema = v.pipe(
  v.object({
    id: v.string(),
    name: v.string(),
    mime_type: v.string(),
    is_folder: v.optional(v.boolean(), false),
  }),
  v.metadata({ ref: 'GoogleDriveFile' }),
)

export type GoogleDriveFile = v.InferOutput<typeof GoogleDriveFileSchema>

export const GoogleDriveFilesResponseSchema = v.pipe(
  v.object({ files: v.array(GoogleDriveFileSchema), next_page_token: v.optional(v.string()) }),
  v.metadata({ ref: 'GoogleDriveFilesResponse' }),
)

export type GoogleDriveFilesResponse = v.InferOutput<typeof GoogleDriveFilesResponseSchema>

export const SharedDriveEntrySchema = v.pipe(
  v.object({ id: v.string(), name: v.string() }),
  v.metadata({ ref: 'SharedDriveEntry' }),
)

export type SharedDriveEntry = v.InferOutput<typeof SharedDriveEntrySchema>

export const GithubRepoEntrySchema = v.pipe(
  v.object({ full_name: v.string(), name: v.string(), owner: v.string(), private: v.boolean() }),
  v.metadata({ ref: 'GithubRepoEntry' }),
)

export type GithubRepoEntry = v.InferOutput<typeof GithubRepoEntrySchema>

export const HubProjectSlugSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^[a-z0-9][a-z0-9-]*[a-z0-9]$/),
      v.minCodePoints(3),
      v.maxCodePoints(50),
    ),
    v.description(
      'hub project slug (3-50 chars, lowercase alphanumeric and hyphens, no leading/trailing hyphen)',
    ),
  ),
  v.metadata({ ref: 'HubProjectSlug' }),
)

export type HubProjectSlug = v.InferOutput<typeof HubProjectSlugSchema>

export const PublishDraftBodySchema = v.pipe(
  v.object({
    slug: HubProjectSlugSchema,
    name: v.string(),
    summary: v.string(),
    readme: v.optional(v.string()),
  }),
  v.metadata({ ref: 'PublishDraftBody' }),
)

export type PublishDraftBody = v.InferOutput<typeof PublishDraftBodySchema>

export const PublishScriptBodySchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PublishScriptBody' }),
)

export type PublishScriptBody = v.InferOutput<typeof PublishScriptBodySchema>

export const PublishFlowInnerSchema = v.pipe(
  v.object({
    summary: v.string(),
    description: v.optional(v.string()),
    value: v.object({}),
    schema: v.optional(v.object({})),
  }),
  v.metadata({ ref: 'PublishFlowInner' }),
)

export type PublishFlowInner = v.InferOutput<typeof PublishFlowInnerSchema>

export const PublishFlowBodySchema = v.pipe(
  v.object({
    flow: PublishFlowInnerSchema,
    apps: v.array(v.string()),
    path: v.optional(v.string()),
    source_path: v.optional(v.string()),
    project_slug: HubProjectSlugSchema,
  }),
  v.metadata({ ref: 'PublishFlowBody' }),
)

export type PublishFlowBody = v.InferOutput<typeof PublishFlowBodySchema>

export const PublishAppBodySchema = v.pipe(
  v.object({
    app: v.object({}),
    apps: v.array(v.string()),
    description: v.optional(v.string()),
    summary: v.string(),
    path: v.optional(v.string()),
    source_path: v.optional(v.string()),
    project_slug: HubProjectSlugSchema,
  }),
  v.metadata({ ref: 'PublishAppBody' }),
)

export type PublishAppBody = v.InferOutput<typeof PublishAppBodySchema>

export const PublishRawAppBodySchema = v.pipe(
  v.object({
    raw: v.string(),
    apps: v.array(v.string()),
    description: v.optional(v.string()),
    summary: v.string(),
    path: v.optional(v.string()),
    source_path: v.optional(v.string()),
    project_slug: HubProjectSlugSchema,
  }),
  v.metadata({ ref: 'PublishRawAppBody' }),
)

export type PublishRawAppBody = v.InferOutput<typeof PublishRawAppBodySchema>

export const RecordingBodySchema = v.pipe(
  v.object({ recording: v.optional(v.object({})), project_slug: HubProjectSlugSchema }),
  v.metadata({ ref: 'RecordingBody' }),
)

export type RecordingBody = v.InferOutput<typeof RecordingBodySchema>

export const PipelineRecordingBodySchema = v.pipe(
  v.partial(v.object({ recording: v.object({}) })),
  v.metadata({ ref: 'PipelineRecordingBody' }),
)

export type PipelineRecordingBody = v.InferOutput<typeof PipelineRecordingBodySchema>

export const ProjectLogoBodySchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ProjectLogoBody' }),
)

export type ProjectLogoBody = v.InferOutput<typeof ProjectLogoBodySchema>

export const PublishResourceTypeBodySchema = v.pipe(
  v.object({
    name: v.string(),
    schema: v.optional(v.object({})),
    description: v.optional(v.string()),
    project_slug: HubProjectSlugSchema,
  }),
  v.metadata({ ref: 'PublishResourceTypeBody' }),
)

export type PublishResourceTypeBody = v.InferOutput<typeof PublishResourceTypeBodySchema>

export const PublishResourceBodySchema = v.pipe(
  v.object({ path: v.string(), resource_type: v.string() }),
  v.metadata({ ref: 'PublishResourceBody' }),
)

export type PublishResourceBody = v.InferOutput<typeof PublishResourceBodySchema>

export const PublishResourcesBodySchema = v.pipe(
  v.object({ resources: v.array(PublishResourceBodySchema), project_slug: HubProjectSlugSchema }),
  v.metadata({ ref: 'PublishResourcesBody' }),
)

export type PublishResourcesBody = v.InferOutput<typeof PublishResourcesBodySchema>

export const PublishTriggerBodySchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PublishTriggerBody' }),
)

export type PublishTriggerBody = v.InferOutput<typeof PublishTriggerBodySchema>

export const PublishTriggersBodySchema = v.pipe(
  v.object({ triggers: v.array(PublishTriggerBodySchema), project_slug: HubProjectSlugSchema }),
  v.metadata({ ref: 'PublishTriggersBody' }),
)

export type PublishTriggersBody = v.InferOutput<typeof PublishTriggersBodySchema>

export const PublishMigrationBodySchema = v.pipe(
  v.pipe(
    v.object({
      datatable_name: v.string(),
      sql: v.string(),
      sql_down: v.optional(
        v.pipe(v.string(), v.description('defaults to an empty string when omitted')),
      ),
      enabled: v.boolean(),
    }),
    v.description('one best-effort data table migration attached to a project (per data table)'),
  ),
  v.metadata({ ref: 'PublishMigrationBody' }),
)

export type PublishMigrationBody = v.InferOutput<typeof PublishMigrationBodySchema>

export const PublishMigrationsBodySchema = v.pipe(
  v.object({ migrations: v.array(PublishMigrationBodySchema), project_slug: HubProjectSlugSchema }),
  v.metadata({ ref: 'PublishMigrationsBody' }),
)

export type PublishMigrationsBody = v.InferOutput<typeof PublishMigrationsBodySchema>

export const GetDraftParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const IncludeDraftOnlyParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const IdParamsSchema = resolver(v.string())
export const KeyParamsSchema = resolver(v.string())
export const DangerouslyRevealSecretsParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const WorkspaceIdParamsSchema = resolver(v.string())
export const SkipCiTestsParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const TablePreviewS3ResourcePathParamsSchema = resolver(v.string())
export const TablePreviewCsvHasHeaderParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const TablePreviewFiltersParamsSchema = resolver(v.string())
export const HubPublishFolderParamsSchema = resolver(v.string())
export const PublicationNameParamsSchema = resolver(v.string())
export const VersionIdParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
    v.metadata({ type: 'number' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.finite(),
  ),
)
export const TokenParamsSchema = resolver(v.string())
export const AccountIdParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
  ),
)
export const ClientNameParamsSchema = resolver(v.string())
export const ScriptPathParamsSchema = resolver(v.string())
export const ScriptHashParamsSchema = resolver(v.string())
export const JobIdParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
)
export const PathParamsSchema = resolver(v.string())
export const GcpProjectIdParamsSchema = resolver(v.string())
export const S3SigParamsSchema = resolver(v.string())
export const S3ExpParamsSchema = resolver(v.string())
export const CustomPathParamsSchema = resolver(v.string())
export const SdkConsentParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const PathIdParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
  ),
)
export const PathVersionParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
  ),
)
export const NameParamsSchema = resolver(v.string())
export const PageParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
  ),
)
export const PerPageParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
  ),
)
export const JobTriggerKindParamsSchema = resolver(v.string())
export const OrderDescParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const CreatedByParamsSchema = resolver(v.string())
export const LabelParamsSchema = resolver(v.string())
export const WorkerParamsSchema = resolver(v.string())
export const ParentJobParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
)
export const WorkerTagParamsSchema = resolver(v.string())
export const CacheTtlParamsSchema = resolver(v.string())
export const RunRetryParamsSchema = resolver(v.string())
export const NewJobIdParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
)
export const IncludeHeaderParamsSchema = resolver(v.string())
export const QueueLimitParamsSchema = resolver(v.string())
export const SkipPreprocessorParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const PayloadParamsSchema = resolver(v.string())
export const ScriptStartPathParamsSchema = resolver(v.string())
export const SchedulePathParamsSchema = resolver(v.string())
export const TriggerPathParamsSchema = resolver(v.string())
export const ScriptExactPathParamsSchema = resolver(v.string())
export const ScriptExactHashParamsSchema = resolver(v.string())
export const CreatedBeforeParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
)
export const CreatedAfterParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
)
export const StartedBeforeParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
)
export const StartedAfterParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
)
export const BeforeParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
)
export const CompletedBeforeParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
)
export const CompletedAfterParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
)
export const CreatedAfterQueueParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
)
export const CreatedBeforeQueueParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
)
export const SuccessParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const ScheduledForBeforeNowParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const SuspendedParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const RunningParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const AllowWildcardsParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const ArgsFilterParamsSchema = resolver(v.string())
export const TagParamsSchema = resolver(v.string())
export const ResultFilterParamsSchema = resolver(v.string())
export const AfterParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
)
export const UsernameParamsSchema = resolver(v.string())
export const OperationParamsSchema = resolver(v.string())
export const ResourceNameParamsSchema = resolver(v.string())
export const ActionKindParamsSchema = resolver(
  v.picklist(['Create', 'Update', 'Delete', 'Execute']),
)
export const JobKindsParamsSchema = resolver(v.string())
export const RunnableIdParamsSchema = resolver(v.string())
export const RunnableTypeQueryParamsSchema = resolver(RunnableTypeSchema)
export const InputIdParamsSchema = resolver(v.string())
export const GetStartedParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const ConcurrencyIdParamsSchema = resolver(v.string())
export const RunnableKindParamsSchema = resolver(v.picklist(['script', 'flow']))

export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
export const CookieAuthSecurityScheme = { type: 'apiKey', in: 'cookie', name: 'token' }
