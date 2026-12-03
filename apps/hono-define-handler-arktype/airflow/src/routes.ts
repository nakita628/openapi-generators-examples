import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const AppBuilderMenuItemResponseSchema = type({
  name: 'string',
  href: 'string',
  'category?': 'string | null',
  '+': 'delete',
}).describe('Serializer for AppBuilder Menu Item responses.')

export type AppBuilderMenuItemResponse = typeof AppBuilderMenuItemResponseSchema.infer

export const AppBuilderViewResponseSchema = type({
  'name?': 'string | null',
  'category?': 'string | null',
  'view?': 'string | null',
  'label?': 'string | null',
  '+': 'delete',
}).describe('Serializer for AppBuilder View responses.')

export type AppBuilderViewResponse = typeof AppBuilderViewResponseSchema.infer

export const AssetAliasResponseSchema = type({
  id: 'number.integer',
  name: 'string',
  group: 'string',
}).describe('Asset alias serializer for responses.')

export type AssetAliasResponse = typeof AssetAliasResponseSchema.infer

export const AssetAliasCollectionResponseSchema = type({
  asset_aliases: type(AssetAliasResponseSchema).array(),
  total_entries: 'number.integer',
}).describe('Asset alias collection response.')

export type AssetAliasCollectionResponse = typeof AssetAliasCollectionResponseSchema.infer

export const JsonValueSchema = type('unknown')

export type JsonValue = typeof JsonValueSchema.infer

export const DagScheduleAssetReferenceSchema = type({
  dag_id: 'string',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'team_name?': 'string | null',
}).describe('Dag schedule reference serializer for assets.')

export type DagScheduleAssetReference = typeof DagScheduleAssetReferenceSchema.infer

export const TaskOutletAssetReferenceSchema = type({
  dag_id: 'string',
  task_id: 'string',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'team_name?': 'string | null',
}).describe('Task outlet reference serializer for assets.')

export type TaskOutletAssetReference = typeof TaskOutletAssetReferenceSchema.infer

export const TaskInletAssetReferenceSchema = type({
  dag_id: 'string',
  task_id: 'string',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).describe('Task inlet reference serializer for assets.')

export type TaskInletAssetReference = typeof TaskInletAssetReferenceSchema.infer

export const TriggerStatusSchema = type("'pending' | 'running' | 'failing' | 'orphaned'").describe(
  "How a trigger is doing, worked out the same way for every kind from its row and its triggerer's heartbeat.",
)

export type TriggerStatus = typeof TriggerStatusSchema.infer

export const AssetWatcherResponseSchema = type({
  name: 'string',
  trigger_id: type('number.integer').describe(
    "The watcher's trigger; `GET /triggers/{trigger_id}` has its state.",
  ),
  created_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  status: TriggerStatusSchema.describe("Status of the watcher's trigger, as in `GET /triggers`."),
}).describe('Asset watcher serializer for responses.')

export type AssetWatcherResponse = typeof AssetWatcherResponseSchema.infer

export const LastAssetEventResponseSchema = type({
  'id?': 'number.integer >= 0 | null',
  'timestamp?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
}).describe('Last asset event response serializer.')

export type LastAssetEventResponse = typeof LastAssetEventResponseSchema.infer

export const AssetResponseSchema = type({
  id: 'number.integer',
  name: 'string',
  uri: 'string',
  group: 'string',
  'extra?': type(type({ '[string]': JsonValueSchema })).or('null'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  scheduled_dags: type(DagScheduleAssetReferenceSchema).array(),
  producing_tasks: type(TaskOutletAssetReferenceSchema).array(),
  consuming_tasks: type(TaskInletAssetReferenceSchema).array(),
  aliases: type(AssetAliasResponseSchema).array(),
  watchers: type(AssetWatcherResponseSchema).array(),
  'last_asset_event?': type(LastAssetEventResponseSchema).or('null'),
}).describe('Asset serializer for responses.')

export type AssetResponse = typeof AssetResponseSchema.infer

export const AssetCollectionResponseSchema = type({
  assets: type(AssetResponseSchema).array(),
  total_entries: 'number.integer',
}).describe('Asset collection response.')

export type AssetCollectionResponse = typeof AssetCollectionResponseSchema.infer

export const AssetEventAccessControlSchema = type({
  'consumer_teams?': 'string[] | null',
  'allow_global?': 'boolean',
  '+': 'reject',
}).describe('Access control settings for asset event consumer team filtering.')

export type AssetEventAccessControl = typeof AssetEventAccessControlSchema.infer

export const DagRunAssetReferenceSchema = type({
  run_id: 'string',
  dag_id: 'string',
  logical_date: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  start_date: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  end_date: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  state: 'string',
  data_interval_start: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  data_interval_end: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  partition_key: 'string | null',
  triggering: type('boolean').describe(
    "Whether this asset event triggered the referenced dag run. Only a run's most recent consumed asset event triggers it; earlier consumed events are included in the run but did not trigger it.",
  ),
}).describe('DagRun serializer for asset responses.')

export type DagRunAssetReference = typeof DagRunAssetReferenceSchema.infer

export const AssetEventResponseSchema = type({
  id: 'number.integer',
  asset_id: 'number.integer',
  'uri?': 'string | null',
  'name?': 'string | null',
  'group?': 'string | null',
  'extra?': type(type({ '[string]': JsonValueSchema })).or('null'),
  'source_task_id?': 'string | null',
  'source_dag_id?': 'string | null',
  'source_run_id?': 'string | null',
  source_map_index: 'number.integer',
  'source_task_instance_id?': 'string.uuid | null',
  'source_region_id?': 'string.uuid | null',
  'source_region_index?': 'number.integer | null',
  created_dagruns: type(DagRunAssetReferenceSchema).array(),
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'partition_key?': 'string | null',
}).describe('Asset event serializer for responses.')

export type AssetEventResponse = typeof AssetEventResponseSchema.infer

export const AssetEventCollectionResponseSchema = type({
  asset_events: type(AssetEventResponseSchema).array(),
  total_entries: 'number.integer',
}).describe('Asset event collection response.')

export type AssetEventCollectionResponse = typeof AssetEventCollectionResponseSchema.infer

export const AssetExpressionAliasInfoSchema = type({ name: 'string', group: 'string' }).describe(
  'Body of an ``alias`` leaf node.',
)

export type AssetExpressionAliasInfo = typeof AssetExpressionAliasInfoSchema.infer

export const AssetExpressionAliasSchema = type({ alias: AssetExpressionAliasInfoSchema }).describe(
  'An asset alias leaf: ``{"alias": {"name": ..., "group": ...}}``.',
)

export type AssetExpressionAlias = typeof AssetExpressionAliasSchema.infer

export const AssetExpressionAssetInfoSchema = type({
  uri: 'string | null',
  name: 'string | null',
  group: 'string',
  'id?': 'number.integer | null',
  'hidden?': 'boolean',
}).describe(
  'Body of an ``asset`` leaf node.\n\n``id`` is injected by ``DagModelOperation.update_dag_asset_expression`` when the expression is\npersisted; ``BaseAsset.as_expression()`` itself only emits ``uri``/``name``/``group``. It is left\noptional so a row persisted before id-enrichment (or migrated from the pre-3.0 dataset format)\ndegrades gracefully instead of failing response validation.\n\nA leaf the caller is not authorized to read is served with ``hidden`` set and ``uri``, ``name``\nand ``id`` blanked (see ``airflow.api_fastapi.common.asset_expression``), so the shape of the\nschedule stays visible without revealing which asset it waits on.',
)

export type AssetExpressionAssetInfo = typeof AssetExpressionAssetInfoSchema.infer

export const AssetExpressionAssetSchema = type({ asset: AssetExpressionAssetInfoSchema }).describe(
  'An asset leaf: ``{"asset": {"uri": ..., "name": ..., "group": ...}}``.',
)

export type AssetExpressionAsset = typeof AssetExpressionAssetSchema.infer

export const AssetExpressionRefSchema = type({
  asset_ref: type({ '[string]': 'string' }),
}).describe(
  'An unresolved asset reference leaf: ``{"asset_ref": {"name": ...}}`` or ``{"asset_ref": {"uri": ...}}``.',
)

export type AssetExpressionRef = typeof AssetExpressionRefSchema.infer

export const AssetExpressionAllSchema = scope({
  AssetExpressionAssetSchema: AssetExpressionAssetSchema,
  AssetExpressionAliasSchema: AssetExpressionAliasSchema,
  AssetExpressionRefSchema: AssetExpressionRefSchema,
  AssetExpressionAnySchema: [
    {
      any: [
        'AssetExpressionAssetSchema | AssetExpressionAliasSchema | AssetExpressionRefSchema | AssetExpressionAnySchema | AssetExpressionAllSchema',
        '[]',
      ],
    },
    '@',
    'An "or" node: ``{"any": [...]}`` -- satisfied when any child is satisfied.',
  ],
  AssetExpressionAllSchema: [
    {
      all: [
        'AssetExpressionAssetSchema | AssetExpressionAliasSchema | AssetExpressionRefSchema | AssetExpressionAnySchema | AssetExpressionAllSchema',
        '[]',
      ],
    },
    '@',
    'An "and" node: ``{"all": [...]}`` -- satisfied when all children are satisfied.',
  ],
}).export().AssetExpressionAllSchema

export type AssetExpressionAll = typeof AssetExpressionAllSchema.infer

export const AssetExpressionAnySchema = scope({
  AssetExpressionAssetSchema: AssetExpressionAssetSchema,
  AssetExpressionAliasSchema: AssetExpressionAliasSchema,
  AssetExpressionRefSchema: AssetExpressionRefSchema,
  AssetExpressionAnySchema: [
    {
      any: [
        'AssetExpressionAssetSchema | AssetExpressionAliasSchema | AssetExpressionRefSchema | AssetExpressionAnySchema | AssetExpressionAllSchema',
        '[]',
      ],
    },
    '@',
    'An "or" node: ``{"any": [...]}`` -- satisfied when any child is satisfied.',
  ],
  AssetExpressionAllSchema: [
    {
      all: [
        'AssetExpressionAssetSchema | AssetExpressionAliasSchema | AssetExpressionRefSchema | AssetExpressionAnySchema | AssetExpressionAllSchema',
        '[]',
      ],
    },
    '@',
    'An "and" node: ``{"all": [...]}`` -- satisfied when all children are satisfied.',
  ],
}).export().AssetExpressionAnySchema

export type AssetExpressionAny = typeof AssetExpressionAnySchema.infer

export const AssetStateStoreBodySchema = type({ value: JsonValueSchema, '+': 'reject' }).describe(
  'Request body for setting an asset state store value.',
)

export type AssetStateStoreBody = typeof AssetStateStoreBodySchema.infer

export const AssetStateStoreWriterKindSchema = type("'task' | 'watcher' | 'api'").describe(
  'Identifies what kind of writer last updated an asset state store entry.\n\n``TASK`` — written by a task via the execution API.\n``WATCHER`` — written by a ``BaseEventTrigger`` (no task instance).\n``API`` — written directly through the Core API (e.g. manual admin write).',
)

export type AssetStateStoreWriterKind = typeof AssetStateStoreWriterKindSchema.infer

export const AssetStateStoreLastUpdatedBySchema = type({
  kind: AssetStateStoreWriterKindSchema,
  'dag_id?': 'string | null',
  'run_id?': 'string | null',
  'task_id?': 'string | null',
  'map_index?': 'number.integer | null',
  'task_instance_id?': 'string.uuid | null',
  'region_id?': 'string.uuid',
  'region_index?': 'number.integer',
  'try_number?': 'number.integer | null',
}).describe('Writer info for the last write to an asset state store entry.')

export type AssetStateStoreLastUpdatedBy = typeof AssetStateStoreLastUpdatedBySchema.infer

export const AssetStateStoreResponseSchema = type({
  key: 'string',
  value: JsonValueSchema,
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'last_updated_by?': type(AssetStateStoreLastUpdatedBySchema).or('null'),
}).describe('A single asset state store key/value pair with metadata.')

export type AssetStateStoreResponse = typeof AssetStateStoreResponseSchema.infer

export const AssetStateStoreCollectionResponseSchema = type({
  asset_state_store: type(AssetStateStoreResponseSchema).array(),
  total_entries: 'number.integer',
}).describe('All asset state store entries for an asset.')

export type AssetStateStoreCollectionResponse = typeof AssetStateStoreCollectionResponseSchema.infer

export const AsyncConnectionTestResponseSchema = type({
  token: 'string',
  connection_id: 'string',
  state: 'string',
  'result_message?': 'string | null',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).describe('Response returned when polling for the status of an enqueued connection test.')

export type AsyncConnectionTestResponse = typeof AsyncConnectionTestResponseSchema.infer

export const ReprocessBehaviorSchema = type("'failed' | 'completed' | 'none'").describe(
  'Internal enum for setting reprocess behavior in a backfill.\n\n:meta private:',
)

export type ReprocessBehavior = typeof ReprocessBehaviorSchema.infer

export const BackfillResponseSchema = type({
  id: 'number.integer >= 0',
  dag_id: 'string',
  from_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  to_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  dag_run_conf: 'unknown | null',
  is_paused: 'boolean',
  reprocess_behavior: ReprocessBehaviorSchema,
  max_active_runs: 'number.integer',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  completed_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  dag_display_name: 'string',
}).describe('Base serializer for Backfill.')

export type BackfillResponse = typeof BackfillResponseSchema.infer

export const BackfillCollectionResponseSchema = type({
  backfills: type(BackfillResponseSchema).array(),
  total_entries: 'number.integer',
}).describe('Backfill Collection serializer for responses.')

export type BackfillCollectionResponse = typeof BackfillCollectionResponseSchema.infer

export const DagRunStateSchema = type("'queued' | 'running' | 'success' | 'failed'").describe(
  'All possible states that a DagRun can be in.\n\nThese are "shared" with TaskInstanceState in some parts of the code,\nso please ensure that their values always match the ones with the\nsame name in TaskInstanceState.',
)

export type DagRunState = typeof DagRunStateSchema.infer

export const BackfillDagRunResponseSchema = type({
  id: 'number.integer >= 0',
  backfill_id: 'number.integer >= 0',
  dag_id: 'string',
  'dag_run_id?': 'string | null',
  logical_date: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  partition_key: 'string | null',
  sort_ordinal: 'number.integer',
  exception_reason: 'string | null',
  'dag_run_state?': type(DagRunStateSchema).or('null'),
}).describe('Serializer for a single BackfillDagRun entry with joined DagRun state.')

export type BackfillDagRunResponse = typeof BackfillDagRunResponseSchema.infer

export const BackfillDagRunCollectionResponseSchema = type({
  backfill_dag_runs: type(BackfillDagRunResponseSchema).array(),
  total_entries: 'number.integer',
}).describe('BackfillDagRun Collection serializer for responses.')

export type BackfillDagRunCollectionResponse = typeof BackfillDagRunCollectionResponseSchema.infer

export const BackfillPostBodySchema = type({
  dag_id: 'string',
  from_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  to_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'run_backwards?': 'boolean',
  'dag_run_conf?': 'unknown | null',
  'reprocess_behavior?': ReprocessBehaviorSchema,
  'max_active_runs?': 'number.integer >= 1',
  'run_on_latest_version?': type('boolean | null').describe(
    'Run on the latest bundle version of the Dag for each backfilled run. If not specified, falls back to the DAG-level ``rerun_with_latest_version`` parameter, then the ``[core] rerun_with_latest_version`` config option, and finally ``True`` (the historical default for backfills).',
  ),
  'drain_dag?': type('boolean').describe(
    'Drain the Dag together with the backfill. Draining changes the whole Dag: unfinished runs can start or resume except those held by paused backfills. No scheduled runs are created, and the Dag pauses once all unfinished runs finish. Paused backfills must be resumed for draining to complete. Requires the same permission as pausing the Dag. Ignored by the dry-run endpoint.',
  ),
  '+': 'reject',
}).describe('Object used for create backfill request.')

export type BackfillPostBody = typeof BackfillPostBodySchema.infer

export const HealthStatusSchema = type("'healthy' | 'unhealthy'").describe(
  'Aggregate health of a component: whether it has at least one live instance.',
)

export type HealthStatus = typeof HealthStatusSchema.infer

export const BaseInfoResponseSchema = type({
  status: type(HealthStatusSchema).or('null'),
}).describe('Base info serializer for responses.')

export type BaseInfoResponse = typeof BaseInfoResponseSchema.infer

export const BulkActionNotOnExistenceSchema = type("'fail' | 'skip'").describe(
  'Bulk Action to be taken if the entity does not exist.',
)

export type BulkActionNotOnExistence = typeof BulkActionNotOnExistenceSchema.infer

export const BulkActionOnExistenceSchema = type("'fail' | 'skip' | 'overwrite'").describe(
  'Bulk Action to be taken if the entity already exists or not.',
)

export type BulkActionOnExistence = typeof BulkActionOnExistenceSchema.infer

export const BulkActionResponseSchema = type({
  'success?': type('string[]').describe(
    'A list of unique id/key representing successful operations.',
  ),
  'errors?': type('unknown[]').describe(
    'A list of errors encountered during the operation, each containing details about the issue.',
  ),
}).describe(
  'Serializer for individual bulk action responses.\n\nRepresents the outcome of a single bulk operation (create, update, or delete).\nThe response includes a list of successful keys and any errors encountered during the operation.\nThis structure helps users understand which key actions succeeded and which failed.',
)

export type BulkActionResponse = typeof BulkActionResponseSchema.infer

export const DagSchedulingStateSchema = type("'active' | 'draining' | 'paused'").describe(
  'States controlling whether a Dag can create and schedule work.',
)

export type DagSchedulingState = typeof DagSchedulingStateSchema.infer

export const BulkDAGBodySchema = type({
  'is_paused?': 'boolean | null',
  'scheduling_state?': type(DagSchedulingStateSchema).or('null'),
  dag_id: 'string',
  '+': 'reject',
}).describe('Request body for bulk update of Dags.')

export type BulkDAGBody = typeof BulkDAGBodySchema.infer

export const BulkCreateActionBulkDAGBodySchema = type({
  action: type("'create'").describe('The action to be performed on the entities.'),
  entities: type(BulkDAGBodySchema).array().describe('A list of entities to be created.'),
  'action_on_existence?': BulkActionOnExistenceSchema,
  '+': 'reject',
})

export type BulkCreateActionBulkDAGBody = typeof BulkCreateActionBulkDAGBodySchema.infer

export const BulkUpdateActionBulkDAGBodySchema = type({
  action: type("'update'").describe('The action to be performed on the entities.'),
  entities: type(BulkDAGBodySchema).array().describe('A list of entities to be updated.'),
  'update_mask?': type('string[] | null').describe(
    'A list of field names to update for each entity.Only these fields will be applied from the request body to the database model.Any extra fields provided will be ignored.',
  ),
  'action_on_non_existence?': BulkActionNotOnExistenceSchema,
  '+': 'reject',
})

export type BulkUpdateActionBulkDAGBody = typeof BulkUpdateActionBulkDAGBodySchema.infer

export const BulkDeleteActionBulkDAGBodySchema = type({
  action: type("'delete'").describe('The action to be performed on the entities.'),
  entities: type(type('string').or(BulkDAGBodySchema))
    .array()
    .describe('A list of entity id/key or entity objects to be deleted.'),
  'action_on_non_existence?': BulkActionNotOnExistenceSchema,
  '+': 'reject',
})

export type BulkDeleteActionBulkDAGBody = typeof BulkDeleteActionBulkDAGBodySchema.infer

export const BulkBodyBulkDAGBodySchema = type({
  actions: type(
    type(type(BulkCreateActionBulkDAGBodySchema).or(BulkUpdateActionBulkDAGBodySchema)).or(
      BulkDeleteActionBulkDAGBodySchema,
    ),
  ).array(),
  '+': 'reject',
})

export type BulkBodyBulkDAGBody = typeof BulkBodyBulkDAGBodySchema.infer

export const DagRunMutableStatesSchema = type("'queued' | 'success' | 'failed'").describe(
  'Dag Run states from which the run may be mutated (patched, deleted).',
)

export type DagRunMutableStates = typeof DagRunMutableStatesSchema.infer

export const BulkDAGRunBodySchema = type({
  dag_run_id: 'string',
  'dag_id?': 'string | null',
  'state?': type(DagRunMutableStatesSchema).or('null'),
  'note?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
    ),
  ).or('null'),
  '+': 'reject',
}).describe('Request body for bulk operations on Dag Runs.')

export type BulkDAGRunBody = typeof BulkDAGRunBodySchema.infer

export const BulkCreateActionBulkDAGRunBodySchema = type({
  action: type("'create'").describe('The action to be performed on the entities.'),
  entities: type(BulkDAGRunBodySchema).array().describe('A list of entities to be created.'),
  'action_on_existence?': BulkActionOnExistenceSchema,
  '+': 'reject',
})

export type BulkCreateActionBulkDAGRunBody = typeof BulkCreateActionBulkDAGRunBodySchema.infer

export const BulkUpdateActionBulkDAGRunBodySchema = type({
  action: type("'update'").describe('The action to be performed on the entities.'),
  entities: type(BulkDAGRunBodySchema).array().describe('A list of entities to be updated.'),
  'update_mask?': type('string[] | null').describe(
    'A list of field names to update for each entity.Only these fields will be applied from the request body to the database model.Any extra fields provided will be ignored.',
  ),
  'action_on_non_existence?': BulkActionNotOnExistenceSchema,
  '+': 'reject',
})

export type BulkUpdateActionBulkDAGRunBody = typeof BulkUpdateActionBulkDAGRunBodySchema.infer

export const BulkDeleteActionBulkDAGRunBodySchema = type({
  action: type("'delete'").describe('The action to be performed on the entities.'),
  entities: type(type('string').or(BulkDAGRunBodySchema))
    .array()
    .describe('A list of entity id/key or entity objects to be deleted.'),
  'action_on_non_existence?': BulkActionNotOnExistenceSchema,
  '+': 'reject',
})

export type BulkDeleteActionBulkDAGRunBody = typeof BulkDeleteActionBulkDAGRunBodySchema.infer

export const BulkBodyBulkDAGRunBodySchema = type({
  actions: type(
    type(type(BulkCreateActionBulkDAGRunBodySchema).or(BulkUpdateActionBulkDAGRunBodySchema)).or(
      BulkDeleteActionBulkDAGRunBodySchema,
    ),
  ).array(),
  '+': 'reject',
})

export type BulkBodyBulkDAGRunBody = typeof BulkBodyBulkDAGRunBodySchema.infer

export const TaskInstanceStateSchema = type(
  "'removed' | 'scheduled' | 'queued' | 'running' | 'success' | 'restarting' | 'failed' | 'up_for_retry' | 'up_for_reschedule' | 'upstream_failed' | 'skipped' | 'deferred' | 'awaiting_input'",
).describe(
  'All possible states that a Task Instance can be in.\n\nNote that None is also allowed, so always use this in a type hint with Optional.',
)

export type TaskInstanceState = typeof TaskInstanceStateSchema.infer

export const BulkTaskInstanceBodySchema = type({
  'new_state?': type(TaskInstanceStateSchema).or('null'),
  'region_id?': 'string.uuid | null',
  'region_index?': 'number.integer | null',
  'note?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
    ),
  ).or('null'),
  'include_upstream?': 'boolean',
  'include_downstream?': 'boolean',
  'include_future?': 'boolean',
  'include_past?': 'boolean',
  task_id: 'string',
  'map_index?': 'number.integer | null',
  'dag_id?': 'string | null',
  'dag_run_id?': 'string | null',
  '+': 'reject',
}).describe('Request body for bulk update, and delete task instances.')

export type BulkTaskInstanceBody = typeof BulkTaskInstanceBodySchema.infer

export const BulkCreateActionBulkTaskInstanceBodySchema = type({
  action: type("'create'").describe('The action to be performed on the entities.'),
  entities: type(BulkTaskInstanceBodySchema).array().describe('A list of entities to be created.'),
  'action_on_existence?': BulkActionOnExistenceSchema,
  '+': 'reject',
})

export type BulkCreateActionBulkTaskInstanceBody =
  typeof BulkCreateActionBulkTaskInstanceBodySchema.infer

export const BulkUpdateActionBulkTaskInstanceBodySchema = type({
  action: type("'update'").describe('The action to be performed on the entities.'),
  entities: type(BulkTaskInstanceBodySchema).array().describe('A list of entities to be updated.'),
  'update_mask?': type('string[] | null').describe(
    'A list of field names to update for each entity.Only these fields will be applied from the request body to the database model.Any extra fields provided will be ignored.',
  ),
  'action_on_non_existence?': BulkActionNotOnExistenceSchema,
  '+': 'reject',
})

export type BulkUpdateActionBulkTaskInstanceBody =
  typeof BulkUpdateActionBulkTaskInstanceBodySchema.infer

export const BulkDeleteActionBulkTaskInstanceBodySchema = type({
  action: type("'delete'").describe('The action to be performed on the entities.'),
  entities: type(type('string').or(BulkTaskInstanceBodySchema))
    .array()
    .describe('A list of entity id/key or entity objects to be deleted.'),
  'action_on_non_existence?': BulkActionNotOnExistenceSchema,
  '+': 'reject',
})

export type BulkDeleteActionBulkTaskInstanceBody =
  typeof BulkDeleteActionBulkTaskInstanceBodySchema.infer

export const BulkBodyBulkTaskInstanceBodySchema = type({
  actions: type(
    type(
      type(BulkCreateActionBulkTaskInstanceBodySchema).or(
        BulkUpdateActionBulkTaskInstanceBodySchema,
      ),
    ).or(BulkDeleteActionBulkTaskInstanceBodySchema),
  ).array(),
  '+': 'reject',
})

export type BulkBodyBulkTaskInstanceBody = typeof BulkBodyBulkTaskInstanceBodySchema.infer

export const ConnectionBodySchema = type({
  connection_id: type('string')
    .and(/^[\w.-]+$/)
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters')),
  conn_type: 'string',
  'description?': 'string | null',
  'host?': 'string | null',
  'login?': 'string | null',
  'schema?': 'string | null',
  'port?': 'number.integer | null',
  'password?': 'string | null',
  'extra?': 'string | null',
  'team_name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  ).or('null'),
  '+': 'reject',
}).describe('Connection Serializer for requests body.')

export type ConnectionBody = typeof ConnectionBodySchema.infer

export const BulkCreateActionConnectionBodySchema = type({
  action: type("'create'").describe('The action to be performed on the entities.'),
  entities: type(ConnectionBodySchema).array().describe('A list of entities to be created.'),
  'action_on_existence?': BulkActionOnExistenceSchema,
  '+': 'reject',
})

export type BulkCreateActionConnectionBody = typeof BulkCreateActionConnectionBodySchema.infer

export const BulkUpdateActionConnectionBodySchema = type({
  action: type("'update'").describe('The action to be performed on the entities.'),
  entities: type(ConnectionBodySchema).array().describe('A list of entities to be updated.'),
  'update_mask?': type('string[] | null').describe(
    'A list of field names to update for each entity.Only these fields will be applied from the request body to the database model.Any extra fields provided will be ignored.',
  ),
  'action_on_non_existence?': BulkActionNotOnExistenceSchema,
  '+': 'reject',
})

export type BulkUpdateActionConnectionBody = typeof BulkUpdateActionConnectionBodySchema.infer

export const BulkDeleteActionConnectionBodySchema = type({
  action: type("'delete'").describe('The action to be performed on the entities.'),
  entities: type(type('string').or(ConnectionBodySchema))
    .array()
    .describe('A list of entity id/key or entity objects to be deleted.'),
  'action_on_non_existence?': BulkActionNotOnExistenceSchema,
  '+': 'reject',
})

export type BulkDeleteActionConnectionBody = typeof BulkDeleteActionConnectionBodySchema.infer

export const BulkBodyConnectionBodySchema = type({
  actions: type(
    type(type(BulkCreateActionConnectionBodySchema).or(BulkUpdateActionConnectionBodySchema)).or(
      BulkDeleteActionConnectionBodySchema,
    ),
  ).array(),
  '+': 'reject',
})

export type BulkBodyConnectionBody = typeof BulkBodyConnectionBodySchema.infer

export const PoolBodySchema = type({
  name: type('string')
    .and(/\S/)
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  slots: type('number.integer >= -1').describe('Number of slots. Use -1 for unlimited.'),
  'description?': 'string | null',
  'include_deferred?': 'boolean',
  'team_name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  ).or('null'),
  '+': 'reject',
}).describe('Pool serializer for post bodies.')

export type PoolBody = typeof PoolBodySchema.infer

export const BulkCreateActionPoolBodySchema = type({
  action: type("'create'").describe('The action to be performed on the entities.'),
  entities: type(PoolBodySchema).array().describe('A list of entities to be created.'),
  'action_on_existence?': BulkActionOnExistenceSchema,
  '+': 'reject',
})

export type BulkCreateActionPoolBody = typeof BulkCreateActionPoolBodySchema.infer

export const BulkUpdateActionPoolBodySchema = type({
  action: type("'update'").describe('The action to be performed on the entities.'),
  entities: type(PoolBodySchema).array().describe('A list of entities to be updated.'),
  'update_mask?': type('string[] | null').describe(
    'A list of field names to update for each entity.Only these fields will be applied from the request body to the database model.Any extra fields provided will be ignored.',
  ),
  'action_on_non_existence?': BulkActionNotOnExistenceSchema,
  '+': 'reject',
})

export type BulkUpdateActionPoolBody = typeof BulkUpdateActionPoolBodySchema.infer

export const BulkDeleteActionPoolBodySchema = type({
  action: type("'delete'").describe('The action to be performed on the entities.'),
  entities: type(type('string').or(PoolBodySchema))
    .array()
    .describe('A list of entity id/key or entity objects to be deleted.'),
  'action_on_non_existence?': BulkActionNotOnExistenceSchema,
  '+': 'reject',
})

export type BulkDeleteActionPoolBody = typeof BulkDeleteActionPoolBodySchema.infer

export const BulkBodyPoolBodySchema = type({
  actions: type(
    type(type(BulkCreateActionPoolBodySchema).or(BulkUpdateActionPoolBodySchema)).or(
      BulkDeleteActionPoolBodySchema,
    ),
  ).array(),
  '+': 'reject',
})

export type BulkBodyPoolBody = typeof BulkBodyPoolBodySchema.infer

export const VariableBodySchema = type({
  key: type('string')
    .and(/\S/)
    .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
  value: JsonValueSchema,
  'description?': 'string | null',
  'team_name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  ).or('null'),
  '+': 'reject',
}).describe('Variable serializer for bodies.')

export type VariableBody = typeof VariableBodySchema.infer

export const BulkCreateActionVariableBodySchema = type({
  action: type("'create'").describe('The action to be performed on the entities.'),
  entities: type(VariableBodySchema).array().describe('A list of entities to be created.'),
  'action_on_existence?': BulkActionOnExistenceSchema,
  '+': 'reject',
})

export type BulkCreateActionVariableBody = typeof BulkCreateActionVariableBodySchema.infer

export const BulkUpdateActionVariableBodySchema = type({
  action: type("'update'").describe('The action to be performed on the entities.'),
  entities: type(VariableBodySchema).array().describe('A list of entities to be updated.'),
  'update_mask?': type('string[] | null').describe(
    'A list of field names to update for each entity.Only these fields will be applied from the request body to the database model.Any extra fields provided will be ignored.',
  ),
  'action_on_non_existence?': BulkActionNotOnExistenceSchema,
  '+': 'reject',
})

export type BulkUpdateActionVariableBody = typeof BulkUpdateActionVariableBodySchema.infer

export const BulkDeleteActionVariableBodySchema = type({
  action: type("'delete'").describe('The action to be performed on the entities.'),
  entities: type(type('string').or(VariableBodySchema))
    .array()
    .describe('A list of entity id/key or entity objects to be deleted.'),
  'action_on_non_existence?': BulkActionNotOnExistenceSchema,
  '+': 'reject',
})

export type BulkDeleteActionVariableBody = typeof BulkDeleteActionVariableBodySchema.infer

export const BulkBodyVariableBodySchema = type({
  actions: type(
    type(type(BulkCreateActionVariableBodySchema).or(BulkUpdateActionVariableBodySchema)).or(
      BulkDeleteActionVariableBodySchema,
    ),
  ).array(),
  '+': 'reject',
})

export type BulkBodyVariableBody = typeof BulkBodyVariableBodySchema.infer

export const BulkDAGRunClearBodySchema = type({
  'partition_key?': type('string | null').describe(
    'Select runs by exact partition key match. Mutually exclusive with the other partition selectors.',
  ),
  'partition_date_start?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      "Inclusive start of the partition date window. The value is interpreted in the Dag's timetable timezone. Mutually exclusive with the other partition selectors.",
    ),
  'partition_date_end?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      "Inclusive end of the partition date window. The value is interpreted in the Dag's timetable timezone. Mutually exclusive with the other partition selectors.",
    ),
  'dry_run?': 'boolean',
  'only_failed?': 'boolean',
  'only_new?': type('boolean').describe(
    'Only queue newly added tasks in the latest Dag version without clearing existing tasks.',
  ),
  'run_on_latest_version?': type('boolean | null').describe(
    '(Experimental) Run on the latest bundle version of the Dag after clearing. If not specified, falls back to the DAG-level ``rerun_with_latest_version`` parameter, then the ``[core] rerun_with_latest_version`` config option, and finally ``False``.',
  ),
  'keep_task_state?': type('boolean').describe(
    'Keep the task state store entries of the cleared task instances so the next attempt resumes from them. By default they are discarded, so the task starts over.',
  ),
  'note?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
    ),
  ).or('null'),
  'dag_runs?': type(BulkDAGRunBodySchema).array(),
  '+': 'reject',
}).describe('Request body for the bulk clear Dag Runs endpoint.')

export type BulkDAGRunClearBody = typeof BulkDAGRunClearBodySchema.infer

export const BulkResponseSchema = type({
  'create?': type(BulkActionResponseSchema)
    .or('null')
    .describe('Details of the bulk create operation, including successful keys and errors.'),
  'update?': type(BulkActionResponseSchema)
    .or('null')
    .describe('Details of the bulk update operation, including successful keys and errors.'),
  'delete?': type(BulkActionResponseSchema)
    .or('null')
    .describe('Details of the bulk delete operation, including successful keys and errors.'),
}).describe(
  'Serializer for responses to bulk entity operations.\n\nThis represents the results of create, update, and delete actions performed on entity in bulk.\nEach action (if requested) is represented as a field containing details about successful keys and any encountered errors.\nFields are populated in the response only if the respective action was part of the request, else are set None.',
)

export type BulkResponse = typeof BulkResponseSchema.infer

export const CallbackStateSchema = type(
  "'scheduled' | 'pending' | 'queued' | 'running' | 'success' | 'failed'",
).describe('All possible states of callbacks.')

export type CallbackState = typeof CallbackStateSchema.infer

export const ClearPartitionsBodySchema = type({
  'partition_key?': type('string | null').describe(
    'Select runs by exact partition key match. Mutually exclusive with the other partition selectors.',
  ),
  'partition_date_start?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      "Inclusive start of the partition date window. The value is interpreted in the Dag's timetable timezone. Mutually exclusive with the other partition selectors.",
    ),
  'partition_date_end?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      "Inclusive end of the partition date window. The value is interpreted in the Dag's timetable timezone. Mutually exclusive with the other partition selectors.",
    ),
  'run_id?': type('string | null').describe(
    'Select runs by exact run_id. Mutually exclusive with ``partition_key`` and partition date window.',
  ),
  'clear_task_instances?': type('boolean').describe(
    'Also clear task instances on the matched runs.',
  ),
  'dry_run?': type('boolean').describe('If True, compute counts without writing any changes.'),
  '+': 'reject',
}).describe(
  'Request body for the clearPartitions endpoint (column-reset: set partition fields to None).',
)

export type ClearPartitionsBody = typeof ClearPartitionsBodySchema.infer

export const ClearPartitionsResponseSchema = type({
  dag_runs_cleared: 'number.integer',
  task_instances_cleared: 'number.integer',
  dry_run: 'boolean',
}).describe('Response for the clearPartitions endpoint.')

export type ClearPartitionsResponse = typeof ClearPartitionsResponseSchema.infer

export const LoopIterationResponseSchema = type({
  loop_id: 'string',
  iteration: type('number.integer >= 1').describe(
    'Position in the enclosing loop, counting from one.',
  ),
}).describe("A task execution's position in an enclosing loop.")

export type LoopIterationResponse = typeof LoopIterationResponseSchema.infer

export const TriggerResponseSchema = type({
  id: 'number.integer',
  classpath: 'string',
  kwargs: 'string',
  created_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  queue: 'string | null',
  triggerer_id: 'number.integer | null',
}).describe('Trigger serializer for responses.')

export type TriggerResponse = typeof TriggerResponseSchema.infer

export const JobResponseSchema = type({
  id: 'number.integer',
  dag_id: 'string | null',
  state: 'string | null',
  job_type: 'string | null',
  start_date: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  end_date: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  latest_heartbeat: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  executor_class: 'string | null',
  hostname: 'string | null',
  unixname: 'string | null',
  'team_names?': 'string[]',
  'bundle_names?': 'string[] | null',
  'dag_display_name?': 'string | null',
}).describe('Job serializer for responses.')

export type JobResponse = typeof JobResponseSchema.infer

export const DagVersionResponseSchema = type({
  id: 'string.uuid',
  version_number: 'number.integer',
  dag_id: 'string',
  bundle_name: 'string | null',
  bundle_version: 'string | null',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  dag_display_name: 'string',
  bundle_url: 'string | null',
}).describe('Dag Version serializer for responses.')

export type DagVersionResponse = typeof DagVersionResponseSchema.infer

export const TaskInstanceResponseSchema = type({
  id: 'string.uuid',
  task_id: 'string',
  dag_id: 'string',
  dag_run_id: 'string',
  map_index: 'number.integer',
  'region_id?': 'string.uuid',
  'region_index?': 'number.integer',
  in_loop: 'boolean',
  'loop_iteration?': type(LoopIterationResponseSchema).or('null'),
  logical_date: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  run_after: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  start_date: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  end_date: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  duration: 'number | null',
  state: type(TaskInstanceStateSchema).or('null'),
  try_number: 'number.integer',
  max_tries: 'number.integer',
  task_display_name: 'string',
  dag_display_name: 'string',
  hostname: 'string | null',
  unixname: 'string | null',
  pool: 'string',
  pool_slots: 'number.integer',
  queue: 'string | null',
  priority_weight: 'number.integer | null',
  operator: 'string | null',
  operator_name: 'string | null',
  queued_when: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  scheduled_when: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  pid: 'number.integer | null',
  executor: 'string | null',
  executor_config: 'string',
  note: 'string | null',
  rendered_map_index: 'string | null',
  'rendered_fields?': 'unknown',
  trigger: type(TriggerResponseSchema).or('null'),
  triggerer_job: type(JobResponseSchema).or('null'),
  dag_version: type(DagVersionResponseSchema).or('null'),
  'team_name?': 'string | null',
  'state_reason?': type('string | null').describe(
    'The reason the task instance reached its current state, as recorded by a retry policy. May describe a previous attempt: a task waiting to be retried still carries the reason its last attempt ended. It is cleared when the task is cleared and when the next attempt is scheduled or deferred.',
  ),
  'retry_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'When a task instance waiting to be retried becomes due. Only set in the up_for_retry state.',
    ),
}).describe('TaskInstance serializer for responses.')

export type TaskInstanceResponse = typeof TaskInstanceResponseSchema.infer

export const NewTaskResponseSchema = type({
  task_id: 'string',
  task_display_name: 'string',
}).describe("Lightweight response for new tasks that don't have TaskInstances yet.")

export type NewTaskResponse = typeof NewTaskResponseSchema.infer

export const ClearTaskInstanceCollectionResponseSchema = type({
  task_instances: type(type(TaskInstanceResponseSchema).or(NewTaskResponseSchema)).array(),
  total_entries: 'number.integer',
}).describe(
  'Response for clear dag run dry run, which may contain new tasks without full TaskInstance data.',
)

export type ClearTaskInstanceCollectionResponse =
  typeof ClearTaskInstanceCollectionResponseSchema.infer

export const ClearTaskInstancesBodySchema = type({
  'dry_run?': 'boolean',
  'start_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'end_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'only_failed?': 'boolean',
  'only_running?': 'boolean',
  'reset_dag_runs?': 'boolean',
  'task_ids?': type(type(type('string').or(type(['string', 'number.integer']))).array())
    .or('null')
    .describe(
      'A list of `task_id` or [`task_id`, `map_index`]. If only the `task_id` is provided for a mapped task, all of its map indices will be targeted.',
    ),
  'task_group_id?': type('string | null').describe(
    "Clear every task in this task group. Mutually exclusive with `task_ids`. The group's tasks are resolved on the server from the dag structure, so all of them are targeted regardless of how many there are.",
  ),
  'task_instance_ids?': type(type('string.uuid[]').and(type('unknown[] >= 1')))
    .or('null')
    .describe(
      'Exact current executions in one DAG run. Mutually exclusive with task_ids and task_group_id.',
    ),
  'whole_expansion_ids?': type('string.uuid[]').describe(
    'Selected execution IDs whose entire mapped expansion should be cleared.',
  ),
  'include_later_loop_iterations?': type('boolean').describe(
    'Clear later iterations when the selection includes a loop gate.',
  ),
  'dag_run_id?': 'string | null',
  'include_upstream?': 'boolean',
  'include_downstream?': 'boolean',
  'include_dependent_dags?': type('boolean | null').describe(
    'Also clear the tasks in other Dags that the cleared tasks recorded as external clear targets (for example through ``ExternalTaskMarker``), with their downstream tasks. If not specified, follows ``include_downstream``.',
  ),
  'include_future?': 'boolean',
  'include_past?': 'boolean',
  'run_on_latest_version?': type('boolean | null').describe(
    '(Experimental) Run on the latest bundle version of the dag after clearing the task instances. If not specified, falls back to the DAG-level ``rerun_with_latest_version`` parameter, then the ``[core] rerun_with_latest_version`` config option, and finally ``False`` (the historical default for clear/rerun).',
  ),
  'prevent_running_task?': 'boolean',
  'keep_task_state?': type('boolean').describe(
    'Keep the task state store entries of the cleared task instances so the next attempt resumes from them. By default they are discarded, so the task starts over.',
  ),
  'note?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
    ),
  ).or('null'),
  '+': 'reject',
}).describe('Request body for Clear Task Instances endpoint.')

export type ClearTaskInstancesBody = typeof ClearTaskInstancesBodySchema.infer

export const CliLoginMetadataResponseSchema = type({
  grant_types_supported: 'string[]',
  code_challenge_methods_supported: 'string[]',
  authorization_endpoint: 'string | null',
  device_authorization_endpoint: 'string | null',
  token_endpoint: 'string | null',
}).describe('Login methods the auth manager offers to command-line clients, named as in RFC 8414.')

export type CliLoginMetadataResponse = typeof CliLoginMetadataResponseSchema.infer

export const ConfigOptionSchema = type({
  key: 'string',
  value: type('string').or(type(['string', 'string'])),
}).describe('Config option.')

export type ConfigOption = typeof ConfigOptionSchema.infer

export const ConfigSectionSchema = type({
  name: 'string',
  options: type(ConfigOptionSchema).array(),
}).describe('Config Section Schema.')

export type ConfigSection = typeof ConfigSectionSchema.infer

export const ConfigSchema = type({ sections: type(ConfigSectionSchema).array() }).describe(
  'List of config sections with their options.',
)

export type Config = typeof ConfigSchema.infer

export const ConnectionResponseSchema = type({
  connection_id: 'string',
  conn_type: 'string',
  description: 'string | null',
  host: 'string | null',
  login: 'string | null',
  schema: 'string | null',
  port: 'number.integer | null',
  password: 'string | null',
  extra: 'string | null',
  team_name: 'string | null',
}).describe('Connection serializer for responses.')

export type ConnectionResponse = typeof ConnectionResponseSchema.infer

export const ConnectionCollectionResponseSchema = type({
  connections: type(ConnectionResponseSchema).array(),
  total_entries: 'number.integer',
}).describe('Connection Collection serializer for responses.')

export type ConnectionCollectionResponse = typeof ConnectionCollectionResponseSchema.infer

export const ConnectionTestQueuedResponseSchema = type({
  token: 'string',
  connection_id: 'string',
  state: 'string',
}).describe('Response returned when a connection test has been enqueued for worker execution.')

export type ConnectionTestQueuedResponse = typeof ConnectionTestQueuedResponseSchema.infer

export const ConnectionTestRequestBodySchema = type({
  connection_id: type('string')
    .and(/^[\w.-]+$/)
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters')),
  conn_type: 'string',
  'description?': 'string | null',
  'host?': 'string | null',
  'login?': 'string | null',
  'schema?': 'string | null',
  'port?': 'number.integer | null',
  'password?': 'string | null',
  'extra?': 'string | null',
  'team_name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  ).or('null'),
  'commit_on_success?': type('boolean').describe(
    'If True, save or update the connection in the connection table when the test succeeds.',
  ),
  'executor?': type('string | null').describe('Executor name to dispatch the connection test to.'),
  'queue?': type('string | null').describe(
    'Worker queue to route the connection test to (executor-dependent).',
  ),
  '+': 'reject',
}).describe(
  'Request body for enqueueing a connection test on a worker.\n\nInherits ``connection_id`` pattern, ``extra`` JSON validation, and\n``team_name`` handling from ``ConnectionBody`` so tested connections share\nthe same input contract as persisted ones.',
)

export type ConnectionTestRequestBody = typeof ConnectionTestRequestBodySchema.infer

export const ConnectionTestResponseSchema = type({ status: 'boolean', message: 'string' }).describe(
  'Connection Test serializer for synchronous test responses.',
)

export type ConnectionTestResponse = typeof ConnectionTestResponseSchema.infer

export const CreateAssetEventsBodySchema = type({
  asset_id: 'number.integer',
  'partition_key?': type(
    type('string')
      .and(/\S/)
      .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
  ).or('null'),
  'extra?': 'unknown',
  'access_control?': type(AssetEventAccessControlSchema).or('null'),
  '+': 'reject',
}).describe('Create asset events request.')

export type CreateAssetEventsBody = typeof CreateAssetEventsBodySchema.infer

export const DagTagResponseSchema = type({
  name: 'string',
  dag_id: 'string',
  dag_display_name: 'string',
}).describe('Dag Tag serializer for responses.')

export type DagTagResponse = typeof DagTagResponseSchema.infer

export const DagRunTypeSchema = type(
  "'backfill' | 'scheduled' | 'manual' | 'operator_triggered' | 'asset_triggered' | 'asset_materialization'",
).describe('Class with DagRun types.')

export type DagRunType = typeof DagRunTypeSchema.infer

export const DAGResponseSchema = type({
  dag_id: 'string',
  dag_display_name: 'string',
  is_paused: 'boolean',
  'scheduling_state?': DagSchedulingStateSchema,
  is_stale: 'boolean',
  last_parsed_time: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  last_parse_duration: 'number | null',
  last_expired: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  bundle_name: 'string | null',
  bundle_version: 'string | null',
  relative_fileloc: 'string | null',
  fileloc: 'string | null',
  description: 'string | null',
  timetable_summary: 'string | null',
  timetable_description: 'string | null',
  timetable_partitioned: 'boolean',
  timetable_periodic: 'boolean',
  tags: type(DagTagResponseSchema).array(),
  max_active_tasks: 'number.integer',
  max_active_runs: 'number.integer | null',
  max_consecutive_failed_dag_runs: 'number.integer',
  has_task_concurrency_limits: 'boolean',
  has_import_errors: 'boolean',
  next_dagrun_logical_date: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  next_dagrun_data_interval_start: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  next_dagrun_data_interval_end: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  next_dagrun_run_after: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  allowed_run_types: type(type(DagRunTypeSchema).array()).or('null'),
  owners: 'string[]',
  is_backfillable: type('boolean').describe("Whether this Dag's schedule supports backfilling."),
  file_token: type('string').describe('Return file token.'),
}).describe('Dag serializer for responses.')

export type DAGResponse = typeof DAGResponseSchema.infer

export const DAGCollectionResponseSchema = type({
  dags: type(DAGResponseSchema).array(),
  total_entries: 'number.integer',
}).describe('Dag Collection serializer for responses.')

export type DAGCollectionResponse = typeof DAGCollectionResponseSchema.infer

export const DAGDetailsResponseSchema = type({
  dag_id: 'string',
  dag_display_name: 'string',
  is_paused: 'boolean',
  'scheduling_state?': DagSchedulingStateSchema,
  is_stale: 'boolean',
  last_parsed_time: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  last_parse_duration: 'number | null',
  last_expired: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  bundle_name: 'string | null',
  bundle_version: 'string | null',
  relative_fileloc: 'string | null',
  fileloc: 'string | null',
  description: 'string | null',
  timetable_summary: 'string | null',
  timetable_description: 'string | null',
  timetable_partitioned: 'boolean',
  timetable_periodic: 'boolean',
  tags: type(DagTagResponseSchema).array(),
  max_active_tasks: 'number.integer',
  max_active_runs: 'number.integer | null',
  max_consecutive_failed_dag_runs: 'number.integer',
  has_task_concurrency_limits: 'boolean',
  has_import_errors: 'boolean',
  next_dagrun_logical_date: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  next_dagrun_data_interval_start: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  next_dagrun_data_interval_end: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  next_dagrun_run_after: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  allowed_run_types: type(type(DagRunTypeSchema).array()).or('null'),
  owners: 'string[]',
  catchup: 'boolean',
  dag_run_timeout: type(
    type(
      /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
    ),
  ).or('null'),
  asset_expression: type(
    type(
      type(
        type(type(AssetExpressionAssetSchema).or(AssetExpressionAliasSchema)).or(
          AssetExpressionRefSchema,
        ),
      ).or(AssetExpressionAnySchema),
    ).or(AssetExpressionAllSchema),
  ).or('null'),
  doc_md: 'string | null',
  start_date: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  end_date: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  is_paused_upon_creation: 'boolean | null',
  params: 'unknown | null',
  render_template_as_native_obj: 'boolean',
  template_search_path: 'string[] | null',
  timezone: 'string | null',
  last_parsed: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  default_args: 'unknown | null',
  'rerun_with_latest_version?': 'boolean | null',
  'owner_links?': type(type({ '[string]': 'string' })).or('null'),
  'is_favorite?': 'boolean',
  'active_runs_count?': 'number.integer',
  'team_name?': 'string | null',
  latest_dag_version: type(DagVersionResponseSchema).or('null'),
  is_backfillable: type('boolean').describe("Whether this Dag's schedule supports backfilling."),
  file_token: type('string').describe('Return file token.'),
  concurrency: type('number.integer').describe(
    'Return max_active_tasks as concurrency.\n\nDeprecated: Use max_active_tasks instead.',
  ),
}).describe('Specific serializer for Dag Details responses.')

export type DAGDetailsResponse = typeof DAGDetailsResponseSchema.infer

export const DAGPatchBodySchema = type({
  'is_paused?': 'boolean | null',
  'scheduling_state?': type(DagSchedulingStateSchema).or('null'),
  '+': 'reject',
}).describe('Dag Serializer for updatable bodies.')

export type DAGPatchBody = typeof DAGPatchBodySchema.infer

export const DAGRunClearBodySchema = type({
  'dry_run?': 'boolean',
  'only_failed?': 'boolean',
  'only_new?': type('boolean').describe(
    'Only queue newly added tasks in the latest Dag version without clearing existing tasks.',
  ),
  'run_on_latest_version?': type('boolean | null').describe(
    '(Experimental) Run on the latest bundle version of the Dag after clearing. If not specified, falls back to the DAG-level ``rerun_with_latest_version`` parameter, then the ``[core] rerun_with_latest_version`` config option, and finally ``False``.',
  ),
  'keep_task_state?': type('boolean').describe(
    'Keep the task state store entries of the cleared task instances so the next attempt resumes from them. By default they are discarded, so the task starts over.',
  ),
  'note?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
    ),
  ).or('null'),
  '+': 'reject',
}).describe('Dag Run serializer for clear endpoint body.')

export type DAGRunClearBody = typeof DAGRunClearBodySchema.infer

export const DagRunTriggeredByTypeSchema = type(
  "'cli' | 'operator' | 'rest_api' | 'ui' | 'test' | 'timetable' | 'asset' | 'backfill'",
).describe('Class with TriggeredBy types for DagRun.')

export type DagRunTriggeredByType = typeof DagRunTriggeredByTypeSchema.infer

export const DAGRunResponseSchema = type({
  dag_run_id: 'string',
  dag_id: 'string',
  logical_date: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  queued_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  start_date: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  end_date: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  duration: 'number | null',
  data_interval_start: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  data_interval_end: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  run_after: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  last_scheduling_decision: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  run_type: DagRunTypeSchema,
  state: DagRunStateSchema,
  triggered_by: type(DagRunTriggeredByTypeSchema).or('null'),
  triggering_user_name: 'string | null',
  conf: 'unknown | null',
  note: 'string | null',
  dag_versions: type(DagVersionResponseSchema).array(),
  bundle_version: 'string | null',
  dag_display_name: 'string',
  partition_key: 'string | null',
  partition_date: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'team_name?': 'string | null',
}).describe('Dag Run serializer for responses.')

export type DAGRunResponse = typeof DAGRunResponseSchema.infer

export const DAGRunCollectionResponseSchema = type({
  dag_runs: type(DAGRunResponseSchema).array(),
  'total_entries?': type('number.integer | null').describe(
    'Number of matching items. For offset pagination this is the exact total. For cursor pagination it is capped at ``total_entries_limit``; a value equal to that limit means at least that many items match.',
  ),
  'total_entries_limit?': type('number.integer | null').describe(
    'Cap applied to ``total_entries`` under cursor pagination. ``null`` for offset pagination, where ``total_entries`` is exact.',
  ),
  'next_cursor?': type('string | null').describe(
    'Token pointing to the next page. Populated for cursor pagination, ``null`` when using offset pagination or when there is no next page.',
  ),
  'previous_cursor?': type('string | null').describe(
    'Token pointing to the previous page. Populated for cursor pagination, ``null`` when using offset pagination or when on the first page.',
  ),
}).describe(
  'Dag Run collection response supporting both offset and cursor pagination.\n\nA single flat model is used instead of a discriminated union\n(``Annotated[Offset | Cursor, Field(discriminator=...)]``) because\nthe OpenAPI ``oneOf`` + ``discriminator`` construct is not handled\ncorrectly by ``@hey-api/openapi-ts`` / ``@7nohe/openapi-react-query-codegen``:\nreturn types degrade to ``unknown`` in JSDoc and can produce\nincorrect TypeScript types (see hey-api/openapi-ts#1613, #3270).',
)

export type DAGRunCollectionResponse = typeof DAGRunCollectionResponseSchema.infer

export const DAGRunPatchBodySchema = type({
  'state?': type(DagRunMutableStatesSchema).or('null'),
  'note?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
    ),
  ).or('null'),
  '+': 'reject',
}).describe('Dag Run Serializer for PATCH requests.')

export type DAGRunPatchBody = typeof DAGRunPatchBodySchema.infer

export const DAGRunsBatchBodySchema = type({
  'order_by?': 'string | null',
  'page_offset?': 'number.integer >= 0',
  'page_limit?': 'number.integer >= 0',
  'dag_ids?': 'string[] | null',
  'states?': type(type(type(DagRunStateSchema).or('null')).array()).or('null'),
  'run_after_gte?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'run_after_gt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'run_after_lte?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'run_after_lt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'logical_date_gte?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'logical_date_gt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'logical_date_lte?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'logical_date_lt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'start_date_gte?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'start_date_gt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'start_date_lte?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'start_date_lt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'end_date_gte?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'end_date_gt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'end_date_lte?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'end_date_lt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'duration_gte?': 'number | null',
  'duration_gt?': 'number | null',
  'duration_lte?': 'number | null',
  'duration_lt?': 'number | null',
  'conf_contains?': 'string | null',
  '+': 'reject',
}).describe('List Dag Runs body for batch endpoint.')

export type DAGRunsBatchBody = typeof DAGRunsBatchBodySchema.infer

export const DAGSourceResponseSchema = type({
  content: 'string | null',
  dag_id: 'string',
  version_number: 'number.integer | null',
  dag_display_name: 'string',
  'language?': 'string | null',
}).describe('Dag Source serializer for responses.')

export type DAGSourceResponse = typeof DAGSourceResponseSchema.infer

export const DAGTagCollectionResponseSchema = type({
  tags: 'string[]',
  total_entries: 'number.integer',
}).describe('Dag Tags Collection serializer for responses.')

export type DAGTagCollectionResponse = typeof DAGTagCollectionResponseSchema.infer

export const DAGVersionCollectionResponseSchema = type({
  dag_versions: type(DagVersionResponseSchema).array(),
  total_entries: 'number.integer',
}).describe('Dag Version Collection serializer for responses.')

export type DAGVersionCollectionResponse = typeof DAGVersionCollectionResponseSchema.infer

export const DagWarningTypeSchema = type(
  "'asset conflict' | 'asset partition pending' | 'duplicate dag id' | 'non-existent pool' | 'runtime varying value' | 'task group cycle'",
).describe(
  'Enum for DAG warning types.\n\nThis is the set of allowable values for the ``warning_type`` field\nin the DagWarning model.',
)

export type DagWarningType = typeof DagWarningTypeSchema.infer

export const DAGWarningResponseSchema = type({
  dag_id: 'string',
  warning_type: type(DagWarningTypeSchema).or(
    type('string')
      .and(/^[a-z][a-z0-9_]*:[a-z0-9_.\-]+$/)
      .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  ),
  message: 'string',
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  dag_display_name: 'string',
}).describe('Dag Warning serializer for responses.')

export type DAGWarningResponse = typeof DAGWarningResponseSchema.infer

export const DAGWarningCollectionResponseSchema = type({
  dag_warnings: type(DAGWarningResponseSchema).array(),
  total_entries: 'number.integer',
}).describe('Dag warning collection serializer for responses.')

export type DAGWarningCollectionResponse = typeof DAGWarningCollectionResponseSchema.infer

export const DagBundleResponseSchema = type({
  name: 'string',
  active: type('boolean | null').describe(
    "Whether the bundle is still present in this deployment's configuration.",
  ),
  version: type('string | null').describe(
    'The latest version Airflow has seen for the bundle. Null when the bundle does not support versioning, or when no Dag processor has refreshed it successfully yet.',
  ),
  last_refreshed: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'When a Dag processor last successfully refreshed the bundle. It advances even when the version did not change, and a failed refresh leaves it untouched.',
    ),
  bundle_url: type('string | null').describe(
    'A link to view the bundle at ``version``. Null when the bundle has no URL template, when the template needs a version and the bundle has not been refreshed yet, or when the template cannot be rendered.',
  ),
  team_name: type('string | null').describe(
    'The team owning the bundle, in a multi-team deployment.',
  ),
  import_error_count: type('number.integer').describe(
    'Number of Dag import errors recorded against the bundle. Reading the errors themselves is authorized separately, through ``GET /importErrors``.',
  ),
}).describe('Dag bundle serializer for responses.')

export type DagBundleResponse = typeof DagBundleResponseSchema.infer

export const DagBundleCollectionResponseSchema = type({
  dag_bundles: type(DagBundleResponseSchema).array(),
  total_entries: 'number.integer',
}).describe('Dag bundle collection response.')

export type DagBundleCollectionResponse = typeof DagBundleCollectionResponseSchema.infer

export const DagBundleDetailResponseSchema = type({
  name: 'string',
  active: type('boolean | null').describe(
    "Whether the bundle is still present in this deployment's configuration.",
  ),
  version: type('string | null').describe(
    'The latest version Airflow has seen for the bundle. Null when the bundle does not support versioning, or when no Dag processor has refreshed it successfully yet.',
  ),
  last_refreshed: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'When a Dag processor last successfully refreshed the bundle. It advances even when the version did not change, and a failed refresh leaves it untouched.',
    ),
  bundle_url: type('string | null').describe(
    'A link to view the bundle at ``version``. Null when the bundle has no URL template, when the template needs a version and the bundle has not been refreshed yet, or when the template cannot be rendered.',
  ),
  team_name: type('string | null').describe(
    'The team owning the bundle, in a multi-team deployment.',
  ),
  import_error_count: type('number.integer').describe(
    'Number of Dag import errors recorded against the bundle. Reading the errors themselves is authorized separately, through ``GET /importErrors``.',
  ),
  dag_count: type('number.integer').describe(
    'Number of live Dags recorded against the bundle, including Dags the caller may not read.',
  ),
}).describe('Dag bundle serializer for the single-bundle response.')

export type DagBundleDetailResponse = typeof DagBundleDetailResponseSchema.infer

export const DagBundleFileResponseSchema = type({
  relative_fileloc: 'string',
  dag_count: type('number.integer').describe(
    'Number of live Dags the file defines, including Dags the caller may not read.',
  ),
  last_parsed_time: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When the file was last parsed, or null if it has never parsed successfully.'),
  last_parse_duration: type('number | null').describe(
    'How long the last successful parse of the file took, in seconds.',
  ),
  import_error_count: type('number.integer').describe(
    'Number of import errors recorded against the file, which is at most one. Reading the error itself is authorized separately, through ``GET /importErrors``.',
  ),
  can_read_import_error: type('boolean').describe(
    "Whether the caller may read the file's import error through ``GET /importErrors``, possibly with its stack trace redacted. Always false when the file has no error.",
  ),
}).describe('A file in a Dag bundle, as the Dag processor last saw it.')

export type DagBundleFileResponse = typeof DagBundleFileResponseSchema.infer

export const DagBundleFileCollectionResponseSchema = type({
  dag_bundle_files: type(DagBundleFileResponseSchema).array(),
  total_entries: 'number.integer',
}).describe('Dag bundle file collection response.')

export type DagBundleFileCollectionResponse = typeof DagBundleFileCollectionResponseSchema.infer

export const DetailedHealthStatusSchema = type("'healthy' | 'degraded' | 'down'").describe(
  "How much of a component's work has a live instance covering it.",
)

export type DetailedHealthStatus = typeof DetailedHealthStatusSchema.infer

export const DagProcessorInstanceInfoResponseSchema = type({
  hostname: 'string | null',
  latest_dag_processor_heartbeat: 'string | null',
  bundle_names: 'string[] | null',
}).describe('Dag processor instance info serializer for responses.')

export type DagProcessorInstanceInfoResponse = typeof DagProcessorInstanceInfoResponseSchema.infer

export const DagProcessorInfoResponseSchema = type({
  status: type(HealthStatusSchema).or('null'),
  latest_dag_processor_heartbeat: 'string | null',
  detailed_status: type(DetailedHealthStatusSchema).or('null'),
  'instances?': type(type(DagProcessorInstanceInfoResponseSchema).array()).or('null'),
}).describe('DagProcessor info serializer for responses.')

export type DagProcessorInfoResponse = typeof DagProcessorInfoResponseSchema.infer

export const DagStatsStateResponseSchema = type({
  state: DagRunStateSchema,
  count: 'number.integer',
}).describe('DagStatsState serializer for responses.')

export type DagStatsStateResponse = typeof DagStatsStateResponseSchema.infer

export const DagStatsResponseSchema = type({
  dag_id: 'string',
  dag_display_name: 'string',
  stats: type(DagStatsStateResponseSchema).array(),
}).describe('Dag Stats serializer for responses.')

export type DagStatsResponse = typeof DagStatsResponseSchema.infer

export const DagStatsCollectionResponseSchema = type({
  dags: type(DagStatsResponseSchema).array(),
  total_entries: 'number.integer',
}).describe('Dag Stats Collection serializer for responses.')

export type DagStatsCollectionResponse = typeof DagStatsCollectionResponseSchema.infer

export const DagVersionDiffCategorySchema = type(
  "'asset' | 'authorization' | 'callback' | 'deadline' | 'dependency' | 'metadata' | 'param' | 'provenance' | 'schedule' | 'task' | 'unknown'",
).describe('What part of a Dag a difference belongs to. Mirrors ``DiffCategory``.')

export type DagVersionDiffCategory = typeof DagVersionDiffCategorySchema.infer

export const DagVersionDiffOperationSchema = type("'added' | 'removed' | 'changed'").describe(
  'How a difference presents at its path.',
)

export type DagVersionDiffOperation = typeof DagVersionDiffOperationSchema.infer

export const DagVersionDiffImpactSchema = type(
  "'authorization' | 'execution' | 'metadata' | 'provenance' | 'unknown'",
).describe('What a difference affects. Mirrors ``DiffImpact``.')

export type DagVersionDiffImpact = typeof DagVersionDiffImpactSchema.infer

export const DagVersionDiffChangeResponseSchema = type({
  path: 'string',
  operation: DagVersionDiffOperationSchema,
  category: DagVersionDiffCategorySchema,
  impact: DagVersionDiffImpactSchema,
  occurrence_count: type('number.integer').describe(
    'How many underlying changes this record stands for. Always 1 when values are disclosed, since each change is then its own record; a redacted record merges every change sharing its path and operation.',
  ),
  'before_digest?': type('string | null').describe(
    'SHA-256 over the canonical JSON of `before_value`. Present only when values are disclosed, and null when the change has no before side.',
  ),
  'after_digest?': type('string | null').describe(
    'SHA-256 over the canonical JSON of `after_value`. Present only when values are disclosed, and null when the change has no after side.',
  ),
  'before_value?': type('unknown').describe(
    'The value this path held in the base version. Present only when values are disclosed, and omitted entirely when the change has no before side — which is how an absent side is told apart from a stored null.',
  ),
  'after_value?': type('unknown').describe(
    'The value this path holds in the target version. Present only when values are disclosed, and omitted entirely when the change has no after side — which is how an absent side is told apart from a stored null.',
  ),
}).describe('One structural difference between two stored Dag versions.')

export type DagVersionDiffChangeResponse = typeof DagVersionDiffChangeResponseSchema.infer

export const DagVersionDiffModeSchema = type("'observed_state' | 'unavailable'").describe(
  'Whether a comparison could be made at all.',
)

export type DagVersionDiffMode = typeof DagVersionDiffModeSchema.infer

export const DagVersionDiffSerializerVersionsSchema = type({
  base: 'number.integer | null',
  target: 'number.integer | null',
}).describe(
  'Which Dag serializer format each compared version was stored under.\n\nUnrelated to ``diff_schema_version``, which versions this payload rather than the\nserialized Dags it describes.',
)

export type DagVersionDiffSerializerVersions = typeof DagVersionDiffSerializerVersionsSchema.infer

export const DagVersionDiffValuesStatusSchema = type("'available' | 'unavailable'").describe(
  'Whether values were disclosed. Mirrors ``ValuesStatus``.',
)

export type DagVersionDiffValuesStatus = typeof DagVersionDiffValuesStatusSchema.infer

export const DagVersionDiffResponseSchema = type({
  diff_schema_version: type('number.integer').describe(
    'Wire format of this payload. Incremented when its shape changes.',
  ),
  base_version_number: 'number.integer',
  target_version_number: 'number.integer',
  serializer_versions: DagVersionDiffSerializerVersionsSchema,
  mode: DagVersionDiffModeSchema,
  'unavailable_reason?': type('string | null').describe(
    'Why no comparison could be made. Populated only when `mode` is `unavailable`.',
  ),
  values_status: DagVersionDiffValuesStatusSchema,
  truncated: type('boolean').describe(
    'Whether a change at a path not already in `changes` was dropped to stay within `max_changes`. Paths that are absent are absent, not unchanged.',
  ),
  total_changes: type('number.integer').describe(
    'Underlying changes across every disclosed path, not the number of records. Exact when `truncated` is false; a lower bound when it is true, because the changes at dropped paths are not counted.',
  ),
  changes: type(DagVersionDiffChangeResponseSchema).array(),
}).describe('Observed-state difference between two stored Dag versions.')

export type DagVersionDiffResponse = typeof DagVersionDiffResponseSchema.infer

export const DryRunBackfillResponseSchema = type({
  logical_date: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  partition_key: 'string | null',
  partition_date: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
}).describe('Backfill serializer for responses in dry-run mode.')

export type DryRunBackfillResponse = typeof DryRunBackfillResponseSchema.infer

export const DryRunBackfillCollectionResponseSchema = type({
  backfills: type(DryRunBackfillResponseSchema).array(),
  total_entries: 'number.integer',
}).describe('Backfill collection serializer for responses in dry-run mode.')

export type DryRunBackfillCollectionResponse = typeof DryRunBackfillCollectionResponseSchema.infer

export const EventLogResponseSchema = type({
  event_log_id: 'number.integer',
  when: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'task_instance_id?': 'string.uuid | null',
  dag_id: 'string | null',
  task_id: 'string | null',
  run_id: 'string | null',
  map_index: 'number.integer | null',
  try_number: 'number.integer | null',
  event: 'string',
  logical_date: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  owner: 'string | null',
  owner_display_name: 'string | null',
  extra: 'string | null',
  'dag_display_name?': 'string | null',
  'task_display_name?': 'string | null',
  'team_name?': 'string | null',
}).describe('Event Log Response.')

export type EventLogResponse = typeof EventLogResponseSchema.infer

export const EventLogCollectionResponseSchema = type({
  event_logs: type(EventLogResponseSchema).array(),
  total_entries: type('number.integer').describe(
    'Number of matching items. For offset pagination this is the exact total. For cursor pagination it is capped at ``total_entries_limit``; a value equal to that limit means at least that many items match.',
  ),
  'total_entries_limit?': type('number.integer | null').describe(
    'Cap applied to ``total_entries`` under cursor pagination. ``null`` for offset pagination, where ``total_entries`` is exact.',
  ),
  'next_cursor?': type('string | null').describe(
    'Token pointing to the next page. Populated for cursor pagination, ``null`` when using offset pagination or when there is no next page.',
  ),
  'previous_cursor?': type('string | null').describe(
    'Token pointing to the previous page. Populated for cursor pagination, ``null`` when using offset pagination or when on the first page.',
  ),
}).describe('Event Log collection response supporting both offset and cursor pagination.')

export type EventLogCollectionResponse = typeof EventLogCollectionResponseSchema.infer

export const HealthCheckResultSchema = type("'healthy' | 'unhealthy' | 'unknown'").describe(
  'Explicit outcome of a component\'s own last health check.\n\nSeparate from whether the Job row itself is alive: a row can be alive (recent heartbeat) while\nthis stays UNKNOWN because the check hasn\'t completed yet, raised, or was never implemented.\nCollapsing all of that into "no heartbeat means unhealthy" makes a real failure indistinguishable\nfrom "never checked" or "check is hanging", which is why this is a value of its own rather than\nbeing inferred from heartbeat recency.',
)

export type HealthCheckResult = typeof HealthCheckResultSchema.infer

export const ExecutorInstanceInfoResponseSchema = type({
  hostname: 'string | null',
  executor: 'string | null',
  latest_executor_heartbeat: 'string | null',
  team_names: 'string[]',
  health_check_result: type(HealthCheckResultSchema).or('null'),
}).describe('Executor instance info serializer for responses.')

export type ExecutorInstanceInfoResponse = typeof ExecutorInstanceInfoResponseSchema.infer

export const ExecutorInfoResponseSchema = type({
  status: type(HealthStatusSchema).or('null'),
  latest_executor_heartbeat: 'string | null',
  detailed_status: type(DetailedHealthStatusSchema).or('null'),
  'instances?': type(type(ExecutorInstanceInfoResponseSchema).array()).or('null'),
}).describe('Executor info serializer for responses.')

export type ExecutorInfoResponse = typeof ExecutorInfoResponseSchema.infer

export const ExternalLogUrlResponseSchema = type({ url: 'string' }).describe(
  'Response for the external log URL endpoint.',
)

export type ExternalLogUrlResponse = typeof ExternalLogUrlResponseSchema.infer

export const PluginAppliesToResponseSchema = type({ '[string]': 'string[]' }).describe(
  'Serializer for the optional scoping criteria of a UI plugin.\n\nAn open map of dotted field path to the values that path may take -- not a closed set of\ncriteria. ``{"state": ["failed"], "dag.tags.name": ["ml"]}`` scopes to failed entities of\nml-tagged Dags. An unqualified path is rooted at the entity the ``destination`` is about;\na path may instead name a related record (``dag``, ``dag_run``, ``task``, ``task_instance``)\nas its first segment. Matching is equality against the listed values, OR within a path and\nAND across paths, and is evaluated client-side.',
)

export type PluginAppliesToResponse = typeof PluginAppliesToResponseSchema.infer

export const ExternalViewResponseSchema = type({
  name: 'string',
  'icon?': 'string | null',
  'icon_dark_mode?': 'string | null',
  'url_route?': 'string | null',
  'category?': 'string | null',
  'nav_top_level?': 'boolean | null',
  'applies_to?': type(PluginAppliesToResponseSchema).or('null'),
  'show_icon_with_label?': 'boolean | null',
  href: 'string',
  'destination?': "'nav' | 'dag' | 'dag_run' | 'task' | 'task_instance' | 'asset' | 'base'",
  '+': 'delete',
}).describe('Serializer for External View Plugin responses.')

export type ExternalViewResponse = typeof ExternalViewResponseSchema.infer

export const ExtraLinkCollectionResponseSchema = type({
  extra_links: type({ '[string]': 'string | null' }),
  total_entries: 'number.integer',
}).describe('Extra Links Response.')

export type ExtraLinkCollectionResponse = typeof ExtraLinkCollectionResponseSchema.infer

export const FastAPIAppResponseSchema = type({
  app: 'string',
  url_prefix: 'string',
  name: 'string',
  '+': 'delete',
}).describe('Serializer for Plugin FastAPI App responses.')

export type FastAPIAppResponse = typeof FastAPIAppResponseSchema.infer

export const FastAPIRootMiddlewareResponseSchema = type({
  middleware: 'string',
  name: 'string',
  '+': 'delete',
}).describe('Serializer for Plugin FastAPI root middleware responses.')

export type FastAPIRootMiddlewareResponse = typeof FastAPIRootMiddlewareResponseSchema.infer

export const HITLUserSchema = type({ id: 'string', name: 'string' }).describe(
  'Schema for a Human-in-the-loop users.',
)

export type HITLUser = typeof HITLUserSchema.infer

export const HITLDetailSchema = type({
  options: type('string[]').and(type('unknown[] >= 1')),
  subject: 'string',
  'body?': 'string | null',
  'defaults?': 'string[] | null',
  'multiple?': 'boolean',
  'params?': 'unknown',
  'assigned_users?': type(HITLUserSchema).array(),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'responded_by_user?': type(HITLUserSchema).or('null'),
  'responded_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'chosen_options?': 'string[] | null',
  'params_input?': 'unknown',
  'response_received?': 'boolean',
  task_instance: TaskInstanceResponseSchema,
}).describe('Schema for Human-in-the-loop detail.')

export type HITLDetail = typeof HITLDetailSchema.infer

export const HITLDetailCollectionSchema = type({
  hitl_details: type(HITLDetailSchema).array(),
  total_entries: 'number.integer',
}).describe('Schema for a collection of Human-in-the-loop details.')

export type HITLDetailCollection = typeof HITLDetailCollectionSchema.infer

export const TaskInstanceHistoryResponseSchema = type({
  id: 'string.uuid',
  task_id: 'string',
  dag_id: 'string',
  dag_run_id: 'string',
  map_index: 'number.integer',
  'region_id?': 'string.uuid',
  'region_index?': 'number.integer',
  'loop_iteration?': type(LoopIterationResponseSchema).or('null'),
  start_date: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  end_date: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  duration: 'number | null',
  state: type(TaskInstanceStateSchema).or('null'),
  try_number: 'number.integer',
  max_tries: 'number.integer',
  task_display_name: 'string',
  dag_display_name: 'string',
  hostname: 'string | null',
  unixname: 'string | null',
  pool: 'string',
  pool_slots: 'number.integer',
  queue: 'string | null',
  priority_weight: 'number.integer | null',
  operator: 'string | null',
  operator_name: 'string | null',
  queued_when: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  scheduled_when: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  pid: 'number.integer | null',
  executor: 'string | null',
  executor_config: 'string',
  dag_version: type(DagVersionResponseSchema).or('null'),
  'note?': 'string | null',
  'state_reason?': type('string | null').describe(
    'The reason this try ended, as recorded by a retry policy.',
  ),
  'retry_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'When a task instance waiting to be retried becomes due. Only set in the up_for_retry state.',
    ),
}).describe('TaskInstanceHistory serializer for responses.')

export type TaskInstanceHistoryResponse = typeof TaskInstanceHistoryResponseSchema.infer

export const HITLDetailHistorySchema = type({
  options: type('string[]').and(type('unknown[] >= 1')),
  subject: 'string',
  'body?': 'string | null',
  'defaults?': 'string[] | null',
  'multiple?': 'boolean',
  'params?': 'unknown',
  'assigned_users?': type(HITLUserSchema).array(),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'responded_by_user?': type(HITLUserSchema).or('null'),
  'responded_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'chosen_options?': 'string[] | null',
  'params_input?': 'unknown',
  'response_received?': 'boolean',
  task_instance: TaskInstanceHistoryResponseSchema,
}).describe('Schema for Human-in-the-loop detail history.')

export type HITLDetailHistory = typeof HITLDetailHistorySchema.infer

export const HITLDetailResponseSchema = type({
  responded_by: HITLUserSchema,
  responded_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  chosen_options: type('string[]').and(type('unknown[] >= 1')),
  'params_input?': 'unknown',
}).describe('Response of updating a Human-in-the-loop detail.')

export type HITLDetailResponse = typeof HITLDetailResponseSchema.infer

export const HTTPExceptionResponseSchema = type({ detail: 'string | unknown' }).describe(
  'HTTPException Model used for error response.',
)

export type HTTPExceptionResponse = typeof HTTPExceptionResponseSchema.infer

export const ValidationErrorSchema = type({
  loc: type('string | number.integer').array(),
  msg: 'string',
  type: 'string',
  'input?': 'unknown',
  'ctx?': type({}),
})

export type ValidationError = typeof ValidationErrorSchema.infer

export const HTTPValidationErrorSchema = type({ 'detail?': type(ValidationErrorSchema).array() })

export type HTTPValidationError = typeof HTTPValidationErrorSchema.infer

export const SchedulerInstanceInfoResponseSchema = type({
  hostname: 'string | null',
  latest_scheduler_heartbeat: 'string | null',
}).describe('Scheduler instance info serializer for responses.')

export type SchedulerInstanceInfoResponse = typeof SchedulerInstanceInfoResponseSchema.infer

export const SchedulerInfoResponseSchema = type({
  status: type(HealthStatusSchema).or('null'),
  latest_scheduler_heartbeat: 'string | null',
  detailed_status: type(DetailedHealthStatusSchema).or('null'),
  'instances?': type(type(SchedulerInstanceInfoResponseSchema).array()).or('null'),
}).describe('Scheduler info serializer for responses.')

export type SchedulerInfoResponse = typeof SchedulerInfoResponseSchema.infer

export const TriggererInstanceInfoResponseSchema = type({
  hostname: 'string | null',
  latest_triggerer_heartbeat: 'string | null',
  team_names: 'string[]',
}).describe('Triggerer instance info serializer for responses.')

export type TriggererInstanceInfoResponse = typeof TriggererInstanceInfoResponseSchema.infer

export const TriggererInfoResponseSchema = type({
  status: type(HealthStatusSchema).or('null'),
  latest_triggerer_heartbeat: 'string | null',
  detailed_status: type(DetailedHealthStatusSchema).or('null'),
  'instances?': type(type(TriggererInstanceInfoResponseSchema).array()).or('null'),
}).describe('Triggerer info serializer for responses.')

export type TriggererInfoResponse = typeof TriggererInfoResponseSchema.infer

export const HealthInfoResponseSchema = type({
  metadatabase: BaseInfoResponseSchema,
  scheduler: SchedulerInfoResponseSchema,
  triggerer: TriggererInfoResponseSchema,
  'dag_processor?': type(DagProcessorInfoResponseSchema).or('null'),
  'executor?': type(ExecutorInfoResponseSchema).or('null'),
}).describe('Health serializer for responses.')

export type HealthInfoResponse = typeof HealthInfoResponseSchema.infer

export const ImportErrorResponseSchema = type({
  import_error_id: 'number.integer',
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  filename: 'string',
  source_reference: 'string | null',
  bundle_name: 'string | null',
  stack_trace: 'string',
  file_token: type('string').describe(
    'Return a signed token identifying the file, used to request its reparse.',
  ),
}).describe('Import Error Response.')

export type ImportErrorResponse = typeof ImportErrorResponseSchema.infer

export const ImportErrorCollectionResponseSchema = type({
  import_errors: type(ImportErrorResponseSchema).array(),
  total_entries: 'number.integer',
}).describe('Import Error Collection Response.')

export type ImportErrorCollectionResponse = typeof ImportErrorCollectionResponseSchema.infer

export const JobCollectionResponseSchema = type({
  jobs: type(JobResponseSchema).array(),
  total_entries: 'number.integer',
}).describe('Job Collection Response.')

export type JobCollectionResponse = typeof JobCollectionResponseSchema.infer

export const MaterializeAssetBodySchema = type({
  'dag_run_id?': 'string | null',
  'data_interval_start?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'data_interval_end?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'logical_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'run_after?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'conf?': 'unknown | null',
  'note?': 'string | null',
  'partition_key?': 'string | null',
  'bundle_version?': 'string | null',
  'drain_dag?': type('boolean').describe(
    'Drain the Dag together with this run. Draining changes the whole Dag: unfinished runs can start or resume except those held by paused backfills. No scheduled runs are created, and the Dag pauses once all unfinished runs finish. Paused backfills must be resumed for draining to complete. Requires the same permission as pausing the Dag.',
  ),
  '+': 'reject',
}).describe('Materialize asset request.')

export type MaterializeAssetBody = typeof MaterializeAssetBodySchema.infer

export const PatchTaskInstanceBodySchema = type({
  'new_state?': type(TaskInstanceStateSchema).or('null'),
  'region_id?': 'string.uuid | null',
  'region_index?': 'number.integer | null',
  'note?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
    ),
  ).or('null'),
  'include_upstream?': 'boolean',
  'include_downstream?': 'boolean',
  'include_future?': 'boolean',
  'include_past?': 'boolean',
  '+': 'reject',
}).describe('Request body for patching task instance state.')

export type PatchTaskInstanceBody = typeof PatchTaskInstanceBodySchema.infer

export const ReactAppResponseSchema = type({
  name: 'string',
  'icon?': 'string | null',
  'icon_dark_mode?': 'string | null',
  'url_route?': 'string | null',
  'category?': 'string | null',
  'nav_top_level?': 'boolean | null',
  'applies_to?': type(PluginAppliesToResponseSchema).or('null'),
  'show_icon_with_label?': 'boolean | null',
  bundle_url: 'string',
  'destination?':
    "'nav' | 'dag' | 'dag_run' | 'task' | 'task_instance' | 'asset' | 'base' | 'dashboard' | 'dag_overview' | 'task_overview'",
  '+': 'delete',
}).describe('Serializer for React App Plugin responses.')

export type ReactAppResponse = typeof ReactAppResponseSchema.infer

export const PluginLinkActionResponseSchema = type({
  name: 'string',
  destination: "'dag' | 'dag_run' | 'task_instance'",
  'icon?': 'string | null',
  'icon_dark_mode?': 'string | null',
  'applies_to?': type(PluginAppliesToResponseSchema).or('null'),
  action_type: "'link'",
  href: 'string',
  '+': 'delete',
}).describe('Serializer for a UI action that opens a URL.')

export type PluginLinkActionResponse = typeof PluginLinkActionResponseSchema.infer

export const PluginReactActionResponseSchema = type({
  name: 'string',
  destination: "'dag' | 'dag_run' | 'task_instance'",
  'icon?': 'string | null',
  'icon_dark_mode?': 'string | null',
  'applies_to?': type(PluginAppliesToResponseSchema).or('null'),
  action_type: "'react'",
  bundle_url: 'string',
  '+': 'delete',
}).describe('Serializer for a UI action that mounts a React component behind a button.')

export type PluginReactActionResponse = typeof PluginReactActionResponseSchema.infer

export const PluginResponseSchema = type({
  name: 'string',
  'team_name?': 'string | null',
  macros: 'string[]',
  flask_blueprints: 'string[]',
  fastapi_apps: type(FastAPIAppResponseSchema).array(),
  fastapi_root_middlewares: type(FastAPIRootMiddlewareResponseSchema).array(),
  external_views: type(ExternalViewResponseSchema)
    .array()
    .describe(
      "Aggregate all external views. Both 'external_views' and 'appbuilder_menu_items' are included here.",
    ),
  react_apps: type(ReactAppResponseSchema).array(),
  'ui_actions?': type(
    type(type(PluginLinkActionResponseSchema).and({ action_type: "'link'" })).or(
      type(PluginReactActionResponseSchema).and({ action_type: "'react'" }),
    ),
  )
    .array()
    .describe(
      'User-defined actions rendered on Dag, Dag Run, and Task Instance table rows and header cards.',
    ),
  appbuilder_views: type(AppBuilderViewResponseSchema).array(),
  appbuilder_menu_items: type(AppBuilderMenuItemResponseSchema).array(),
  global_operator_extra_links: 'string[]',
  operator_extra_links: 'string[]',
  source: 'string',
  listeners: 'string[]',
  timetables: 'string[]',
}).describe('Plugin serializer.')

export type PluginResponse = typeof PluginResponseSchema.infer

export const PluginCollectionResponseSchema = type({
  plugins: type(PluginResponseSchema).array(),
  total_entries: 'number.integer',
}).describe('Plugin Collection serializer.')

export type PluginCollectionResponse = typeof PluginCollectionResponseSchema.infer

export const PluginImportErrorResponseSchema = type({ source: 'string', error: 'string' }).describe(
  'Plugin Import Error serializer for responses.',
)

export type PluginImportErrorResponse = typeof PluginImportErrorResponseSchema.infer

export const PluginImportErrorCollectionResponseSchema = type({
  import_errors: type(PluginImportErrorResponseSchema).array(),
  total_entries: 'number.integer',
}).describe('Plugin Import Error Collection serializer.')

export type PluginImportErrorCollectionResponse =
  typeof PluginImportErrorCollectionResponseSchema.infer

export const PoolResponseSchema = type({
  name: 'string',
  slots: type('number.integer >= -1').describe('Number of slots. Use -1 for unlimited.'),
  'description?': 'string | null',
  include_deferred: 'boolean',
  occupied_slots: 'number.integer',
  running_slots: 'number.integer',
  queued_slots: 'number.integer',
  scheduled_slots: 'number.integer',
  open_slots: 'number.integer',
  deferred_slots: 'number.integer',
  team_name: 'string | null',
}).describe('Pool serializer for responses.')

export type PoolResponse = typeof PoolResponseSchema.infer

export const PoolCollectionResponseSchema = type({
  pools: type(PoolResponseSchema).array(),
  total_entries: 'number.integer',
}).describe('Pool Collection serializer for responses.')

export type PoolCollectionResponse = typeof PoolCollectionResponseSchema.infer

export const PoolPatchBodySchema = type({
  'pool?': 'string | null',
  'slots?': type(
    type('number.integer >= -1').describe('Number of slots. Use -1 for unlimited.'),
  ).or('null'),
  'description?': 'string | null',
  'include_deferred?': 'boolean | null',
  'team_name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  ).or('null'),
  '+': 'reject',
}).describe('Pool serializer for patch bodies.')

export type PoolPatchBody = typeof PoolPatchBodySchema.infer

export const ProviderAssetUriInfoSchema = type({
  schemes: 'string[]',
  'handler?': 'string | null',
  'factory?': 'string | null',
  'to_openlineage_converter?': 'string | null',
}).describe('Asset URI scheme handling provided by a provider.')

export type ProviderAssetUriInfo = typeof ProviderAssetUriInfoSchema.infer

export const ProviderResponseSchema = type({
  package_name: 'string',
  description: 'string',
  version: 'string',
  documentation_url: 'string | null',
}).describe('Provider serializer for responses.')

export type ProviderResponse = typeof ProviderResponseSchema.infer

export const ProviderCollectionResponseSchema = type({
  providers: type(ProviderResponseSchema).array(),
  total_entries: 'number.integer',
}).describe('Provider Collection serializer for responses.')

export type ProviderCollectionResponse = typeof ProviderCollectionResponseSchema.infer

export const ProviderConfigOptionInfoSchema = type({
  'description?': 'string | null',
  'version_added?': 'string | null',
  'type?': 'string | null',
  'example?': 'string | number.integer | number | null',
  'default?': 'string | number.integer | number | null',
  'sensitive?': 'boolean | null',
  'is_template?': 'boolean | null',
  'see_also?': 'string | null',
}).describe('Configuration option contributed by a provider.')

export type ProviderConfigOptionInfo = typeof ProviderConfigOptionInfoSchema.infer

export const ProviderConfigSectionInfoSchema = type({
  'description?': 'string | null',
  'options?': type({ '[string]': ProviderConfigOptionInfoSchema }),
}).describe('Configuration section contributed by a provider.')

export type ProviderConfigSectionInfo = typeof ProviderConfigSectionInfoSchema.infer

export const ProviderConnectionFieldInfoSchema = type({
  label: 'string',
  'description?': 'string | null',
  schema: 'unknown',
}).describe('Custom connection field a connection type stores in ``Connection.extra``.')

export type ProviderConnectionFieldInfo = typeof ProviderConnectionFieldInfoSchema.infer

export const ProviderConnectionUiFieldBehaviourInfoSchema = type({
  'hidden_fields?': 'string[] | null',
  'relabeling?': type(type({ '[string]': 'string' })).or('null'),
  'placeholders?': type(type({ '[string]': 'string' })).or('null'),
}).describe('Customizations a connection type applies to the standard connection form fields.')

export type ProviderConnectionUiFieldBehaviourInfo =
  typeof ProviderConnectionUiFieldBehaviourInfoSchema.infer

export const ProviderConnectionTypeInfoSchema = type({
  connection_type: 'string',
  hook_class_name: 'string',
  'hook_name?': 'string | null',
  'ui_field_behaviour?': type(ProviderConnectionUiFieldBehaviourInfoSchema).or('null'),
  'conn_fields?': type(type({ '[string]': ProviderConnectionFieldInfoSchema })).or('null'),
  'external_services?': 'string[] | null',
}).describe('Connection type provided by a provider.')

export type ProviderConnectionTypeInfo = typeof ProviderConnectionTypeInfoSchema.infer

export const ProviderIntegrationInfoSchema = type({
  integration_name: 'string',
  'external_doc_url?': 'string | null',
  'how_to_guide?': 'string[] | null',
  'logo?': 'string | null',
  'tags?': 'string[] | null',
}).describe('Integration provided by a provider.')

export type ProviderIntegrationInfo = typeof ProviderIntegrationInfoSchema.infer

export const ProviderIntegrationModulesInfoSchema = type({
  integration_name: 'string',
  python_modules: 'string[]',
}).describe('Python modules an integration contributes for one kind of functionality.')

export type ProviderIntegrationModulesInfo = typeof ProviderIntegrationModulesInfoSchema.infer

export const ProviderDialectInfoSchema = type({
  'dialect_type?': 'string | null',
  'dialect_class_name?': 'string | null',
}).describe('SQL dialect provided by a provider.')

export type ProviderDialectInfo = typeof ProviderDialectInfoSchema.infer

export const ProviderObjectStorageProviderInfoSchema = type({
  'storage_type?': 'string | null',
  'provider_class_name?': 'string | null',
}).describe('DataFusion object storage provider provided by a provider.')

export type ProviderObjectStorageProviderInfo = typeof ProviderObjectStorageProviderInfoSchema.infer

export const ProviderTransferInfoSchema = type({
  source_integration_name: 'string',
  target_integration_name: 'string',
  python_module: 'string',
  'how_to_guide?': 'string | null',
}).describe('Transfer operator provided by a provider.')

export type ProviderTransferInfo = typeof ProviderTransferInfoSchema.infer

export const ProviderRemoteLoggingInfoSchema = type({
  classpath: 'string',
  scheme: 'string',
}).describe('Remote logging IO handler provided by a provider.')

export type ProviderRemoteLoggingInfo = typeof ProviderRemoteLoggingInfoSchema.infer

export const ProviderTaskDecoratorInfoSchema = type({
  'name?': 'string | null',
  'class_name?': 'string | null',
}).describe('TaskFlow decorator provided by a provider.')

export type ProviderTaskDecoratorInfo = typeof ProviderTaskDecoratorInfoSchema.infer

export const ProviderPluginInfoSchema = type({
  'name?': 'string | null',
  'plugin_class?': 'string | null',
}).describe('Plugin provided by a provider.')

export type ProviderPluginInfo = typeof ProviderPluginInfoSchema.infer

export const ProviderInfoResponseSchema = type({
  'package_name?': 'string | null',
  'name?': 'string | null',
  'description?': 'string | null',
  'documentation_url?': 'string | null',
  'filesystems?': 'string[] | null',
  'integrations?': type(type(ProviderIntegrationInfoSchema).array()).or('null'),
  'operators?': type(type(ProviderIntegrationModulesInfoSchema).array()).or('null'),
  'sensors?': type(type(ProviderIntegrationModulesInfoSchema).array()).or('null'),
  'hooks?': type(type(ProviderIntegrationModulesInfoSchema).array()).or('null'),
  'triggers?': type(type(ProviderIntegrationModulesInfoSchema).array()).or('null'),
  'bundles?': type(type(ProviderIntegrationModulesInfoSchema).array()).or('null'),
  'asset_uris?': type(type(ProviderAssetUriInfoSchema).array()).or('null'),
  'dialects?': type(type(ProviderDialectInfoSchema).array()).or('null'),
  'object_storage_providers?': type(type(ProviderObjectStorageProviderInfoSchema).array()).or(
    'null',
  ),
  'transfers?': type(type(ProviderTransferInfoSchema).array()).or('null'),
  'connection_types?': type(type(ProviderConnectionTypeInfoSchema).array()).or('null'),
  'extra_links?': 'string[] | null',
  'secrets_backends?': 'string[] | null',
  'email_backends?': 'string[] | null',
  'logging?': 'string[] | null',
  'remote_logging?': type(type(ProviderRemoteLoggingInfoSchema).array()).or('null'),
  'auth_backends?': 'string[] | null',
  'auth_managers?': 'string[] | null',
  'notifications?': 'string[] | null',
  'executors?': 'string[] | null',
  'db_managers?': 'string[] | null',
  'cli?': 'string[] | null',
  'config?': type(type({ '[string]': ProviderConfigSectionInfoSchema })).or('null'),
  'task_decorators?': type(type(ProviderTaskDecoratorInfoSchema).array()).or('null'),
  'plugins?': type(type(ProviderPluginInfoSchema).array()).or('null'),
  'queues?': 'string[] | null',
}).describe('Typed provider metadata (from ``provider.yaml``) exposed by the API.')

export type ProviderInfoResponse = typeof ProviderInfoResponseSchema.infer

export const ProviderDetailsResponseSchema = type({
  package_name: 'string',
  description: 'string',
  version: 'string',
  documentation_url: 'string | null',
  provider_info: ProviderInfoResponseSchema,
}).describe('Detailed provider serializer for responses.')

export type ProviderDetailsResponse = typeof ProviderDetailsResponseSchema.infer

export const QueuedEventResponseSchema = type({
  dag_id: 'string',
  asset_id: 'number.integer',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  dag_display_name: 'string',
}).describe('Queued Event serializer for responses..')

export type QueuedEventResponse = typeof QueuedEventResponseSchema.infer

export const QueuedEventCollectionResponseSchema = type({
  queued_events: type(QueuedEventResponseSchema).array(),
  total_entries: 'number.integer',
}).describe('Queued Event Collection serializer for responses.')

export type QueuedEventCollectionResponse = typeof QueuedEventCollectionResponseSchema.infer

export const StructuredLogMessageSchema = type({
  'timestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  event: 'string',
  '+': 'delete',
}).describe('An individual log message.')

export type StructuredLogMessage = typeof StructuredLogMessageSchema.infer

export const TimeDeltaSchema = type({
  '__type?': 'string',
  days: 'number.integer',
  seconds: 'number.integer',
  microseconds: 'number.integer',
}).describe('TimeDelta can be used to interact with datetime.timedelta objects.')

export type TimeDelta = typeof TimeDeltaSchema.infer

export const TaskResponseSchema = type({
  task_id: 'string | null',
  task_display_name: 'string | null',
  owner: 'string | null',
  start_date: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  end_date: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  trigger_rule: 'string | null',
  depends_on_past: 'boolean',
  wait_for_downstream: 'boolean',
  retries: 'number | null',
  queue: 'string | null',
  pool: 'string | null',
  pool_slots: 'number | null',
  execution_timeout: type(TimeDeltaSchema).or('null'),
  retry_delay: type(TimeDeltaSchema).or('null'),
  retry_exponential_backoff: 'number',
  priority_weight: 'number | null',
  weight_rule: 'string | null',
  ui_color: 'string | null',
  ui_fgcolor: 'string | null',
  template_fields: 'string[] | null',
  downstream_task_ids: 'string[] | null',
  doc_md: 'string | null',
  operator_name: 'string | null',
  params: 'unknown | null',
  class_ref: 'unknown | null',
  is_mapped: 'boolean | null',
  extra_links: type('string[]').describe('Extract and return extra_links.'),
}).describe('Task serializer for responses.')

export type TaskResponse = typeof TaskResponseSchema.infer

export const TaskCollectionResponseSchema = type({
  tasks: type(TaskResponseSchema).array(),
  total_entries: 'number.integer',
}).describe('Task collection serializer for responses.')

export type TaskCollectionResponse = typeof TaskCollectionResponseSchema.infer

export const TaskDependencyResponseSchema = type({ name: 'string', reason: 'string' }).describe(
  'Task Dependency serializer for responses.',
)

export type TaskDependencyResponse = typeof TaskDependencyResponseSchema.infer

export const TaskDependencyCollectionResponseSchema = type({
  dependencies: type(TaskDependencyResponseSchema).array(),
}).describe('Task scheduling dependencies collection serializer for responses.')

export type TaskDependencyCollectionResponse = typeof TaskDependencyCollectionResponseSchema.infer

export const TaskInstanceCollectionResponseSchema = type({
  task_instances: type(TaskInstanceResponseSchema).array(),
  'total_entries?': type('number.integer | null').describe(
    'Number of matching items. For offset pagination this is the exact total. For cursor pagination it is capped at ``total_entries_limit``; a value equal to that limit means at least that many items match.',
  ),
  'total_entries_limit?': type('number.integer | null').describe(
    'Cap applied to ``total_entries`` under cursor pagination. ``null`` for offset pagination, where ``total_entries`` is exact.',
  ),
  'next_cursor?': type('string | null').describe(
    'Token pointing to the next page. Populated for cursor pagination, ``null`` when using offset pagination or when there is no next page.',
  ),
  'previous_cursor?': type('string | null').describe(
    'Token pointing to the previous page. Populated for cursor pagination, ``null`` when using offset pagination or when on the first page.',
  ),
}).describe(
  'Task instance collection response supporting both offset and cursor pagination.\n\nA single flat model is used instead of a discriminated union\n(``Annotated[Offset | Cursor, Field(discriminator=...)]``) because\nthe OpenAPI ``oneOf`` + ``discriminator`` construct is not handled\ncorrectly by ``@hey-api/openapi-ts`` / ``@7nohe/openapi-react-query-codegen``:\nreturn types degrade to ``unknown`` in JSDoc and can produce\nincorrect TypeScript types (see hey-api/openapi-ts#1613, #3270).',
)

export type TaskInstanceCollectionResponse = typeof TaskInstanceCollectionResponseSchema.infer

export const TaskInstanceHistoryCollectionResponseSchema = type({
  task_instances: type(TaskInstanceHistoryResponseSchema).array(),
  total_entries: 'number.integer',
}).describe('TaskInstanceHistory Collection serializer for responses.')

export type TaskInstanceHistoryCollectionResponse =
  typeof TaskInstanceHistoryCollectionResponseSchema.infer

export const TaskInstancesBatchBodySchema = type({
  'dag_ids?': 'string[] | null',
  'dag_run_ids?': 'string[] | null',
  'task_ids?': 'string[] | null',
  'state?': type(type(type(TaskInstanceStateSchema).or('null')).array()).or('null'),
  'run_after_gte?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'run_after_gt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'run_after_lte?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'run_after_lt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'logical_date_gte?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'logical_date_gt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'logical_date_lte?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'logical_date_lt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'start_date_gte?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'start_date_gt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'start_date_lte?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'start_date_lt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'end_date_gte?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'end_date_gt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'end_date_lte?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'end_date_lt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'duration_gte?': 'number | null',
  'duration_gt?': 'number | null',
  'duration_lte?': 'number | null',
  'duration_lt?': 'number | null',
  'pool?': 'string[] | null',
  'queue?': 'string[] | null',
  'executor?': 'string[] | null',
  'page_offset?': 'number.integer >= 0',
  'page_limit?': 'number.integer >= 0',
  'order_by?': 'string | null',
  '+': 'reject',
}).describe('Task Instance body for get batch.')

export type TaskInstancesBatchBody = typeof TaskInstancesBatchBodySchema.infer

export const TaskInstancesLogResponseSchema = type({
  content: type(type(StructuredLogMessageSchema).array()).or('string[]'),
  continuation_token: 'string | null',
}).describe('Log serializer for responses.')

export type TaskInstancesLogResponse = typeof TaskInstancesLogResponseSchema.infer

export const TaskStateStoreBodySchema = type({
  value: JsonValueSchema,
  'expires_at?': type(
    type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or("'default'"),
  ).or('null'),
  '+': 'reject',
}).describe(
  'Request body for setting a task state store value.\n\n``expires_at`` controls expiry:\n\n- ``"default"``: apply the configured ``[state_store] default_retention_days``.\n- ``null``: never expire.\n- aware datetime: expire at that time.',
)

export type TaskStateStoreBody = typeof TaskStateStoreBodySchema.infer

export const TaskStateStoreResponseSchema = type({
  key: 'string',
  value: JsonValueSchema,
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  expires_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
}).describe('A single task state store key/value pair with metadata.')

export type TaskStateStoreResponse = typeof TaskStateStoreResponseSchema.infer

export const TaskStateStoreCollectionResponseSchema = type({
  task_state_store: type(TaskStateStoreResponseSchema).array(),
  total_entries: 'number.integer',
}).describe('All task state store entries for a task instance.')

export type TaskStateStoreCollectionResponse = typeof TaskStateStoreCollectionResponseSchema.infer

export const TaskStateStorePatchBodySchema = type({
  value: JsonValueSchema,
  '+': 'reject',
}).describe('Request body for patching only the value of an existing task state store key.')

export type TaskStateStorePatchBody = typeof TaskStateStorePatchBodySchema.infer

export const TriggerAssetWatcherReferenceResponseSchema = type({
  asset_id: 'number.integer',
  asset_name: 'string',
  asset_uri: 'string',
  watcher_name: 'string',
  scheduled_dag_ids: type('string[]').describe(
    "The Dags scheduled on the asset (directly or by an asset name or URI reference), which the watcher's events run; only those the caller can read.",
  ),
}).describe('An asset watcher a trigger serves.')

export type TriggerAssetWatcherReferenceResponse =
  typeof TriggerAssetWatcherReferenceResponseSchema.infer

export const TriggerCallbackReferenceResponseSchema = type({
  id: 'string',
  dag_id: 'string | null',
  dag_run_id: 'string | null',
  state: type(CallbackStateSchema).or('null'),
}).describe('The callback a trigger runs.')

export type TriggerCallbackReferenceResponse = typeof TriggerCallbackReferenceResponseSchema.infer

export const TriggerKindSchema = type("'task' | 'callback' | 'asset_watcher'").describe(
  'What a trigger runs for, worked out from what it is used by rather than stored.',
)

export type TriggerKind = typeof TriggerKindSchema.infer

export const TriggerTaskInstanceReferenceResponseSchema = type({
  dag_id: 'string',
  dag_run_id: 'string',
  task_id: 'string',
  map_index: 'number.integer',
  try_number: 'number.integer',
  state: type(TaskInstanceStateSchema).or('null'),
}).describe('The task instance a trigger runs for.')

export type TriggerTaskInstanceReferenceResponse =
  typeof TriggerTaskInstanceReferenceResponseSchema.infer

export const TriggerDetailResponseSchema = type({
  id: 'number.integer',
  kind: TriggerKindSchema.describe(
    'What the trigger runs for: a deferred `task`, a `callback` or an `asset_watcher`.',
  ),
  classpath: 'string',
  created_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  queue: 'string | null',
  team_name: 'string | null',
  status: TriggerStatusSchema.describe(
    '`pending`: not picked up by a triggerer yet. `running`: on a live triggerer and not failed since it last recovered. `failing`: on a live triggerer and failed since it last recovered, that is `consecutive_failures` is above 0; it recovers when it fires an event or stays up for two minutes. `orphaned`: its triggerer stopped sending heartbeats; another triggerer will take it.',
  ),
  triggerer_hostname: type('string | null').describe(
    'Host of the triggerer the trigger is assigned to; whether it is alive is the `orphaned` status.',
  ),
  consecutive_failures: type('number.integer').describe(
    'Failures since the trigger last recovered.',
  ),
  first_failed_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When the current run of failures started.'),
  last_failed_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  last_error: type('string | null').describe(
    "Exception type and message of the last failure, with secrets masked. It is kept after a recovery; the traceback is in the trigger's logs.",
  ),
  last_event_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When the trigger last fired an event.'),
  dag_id: type('string | null').describe(
    'The Dag of the task instance or callback the trigger runs for.',
  ),
  task_instance: type(TriggerTaskInstanceReferenceResponseSchema).or('null'),
  callback: type(TriggerCallbackReferenceResponseSchema).or('null'),
  asset_watchers: type(TriggerAssetWatcherReferenceResponseSchema)
    .array()
    .describe('The watchers the trigger serves, on the assets the caller can read.'),
}).describe('A trigger, who it runs for, and how it is doing; never its kwargs.')

export type TriggerDetailResponse = typeof TriggerDetailResponseSchema.infer

export const TriggerCollectionResponseSchema = type({
  triggers: type(TriggerDetailResponseSchema).array(),
  total_entries: 'number.integer',
}).describe('Trigger collection response.')

export type TriggerCollectionResponse = typeof TriggerCollectionResponseSchema.infer

export const TriggerDAGRunPostBodySchema = type({
  'dag_run_id?': 'string | null',
  'data_interval_start?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'data_interval_end?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  logical_date: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'run_after?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'conf?': 'unknown | null',
  'note?': 'string | null',
  'partition_key?': 'string | null',
  'bundle_version?': 'string | null',
  'drain_dag?': type('boolean').describe(
    'Drain the Dag together with this run. Draining changes the whole Dag: unfinished runs can start or resume except those held by paused backfills. No scheduled runs are created, and the Dag pauses once all unfinished runs finish. Paused backfills must be resumed for draining to complete. Requires the same permission as pausing the Dag.',
  ),
  '+': 'reject',
}).describe('Trigger Dag Run Serializer for POST body.')

export type TriggerDAGRunPostBody = typeof TriggerDAGRunPostBodySchema.infer

export const UpdateHITLDetailPayloadSchema = type({
  chosen_options: type('string[]').and(type('unknown[] >= 1')),
  'params_input?': 'unknown',
  'request_created_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The ``created_at`` of the request this response answers, exactly as the GET endpoint returned it. When the task has since replaced its request (it asked again after a resume, retry or clear), the response is refused with 409 instead of answering a request the user did not see. Leave it out to answer whatever request is waiting.',
    ),
}).describe('Schema for updating the content of a Human-in-the-loop detail.')

export type UpdateHITLDetailPayload = typeof UpdateHITLDetailPayloadSchema.infer

export const VariableResponseSchema = type({
  key: 'string',
  'value?': 'string | null',
  description: 'string | null',
  is_encrypted: 'boolean',
  team_name: 'string | null',
}).describe('Variable serializer for responses.')

export type VariableResponse = typeof VariableResponseSchema.infer

export const VariableCollectionResponseSchema = type({
  variables: type(VariableResponseSchema).array(),
  total_entries: 'number.integer',
}).describe('Variable Collection serializer for responses.')

export type VariableCollectionResponse = typeof VariableCollectionResponseSchema.infer

export const VersionInfoSchema = type({ version: 'string', git_version: 'string | null' }).describe(
  'Version information serializer for responses.',
)

export type VersionInfo = typeof VersionInfoSchema.infer

export const XComResponseSchema = type({
  key: 'string',
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  logical_date: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  map_index: 'number.integer',
  'region_id?': 'string.uuid',
  'region_index?': 'number.integer',
  task_id: 'string',
  dag_id: 'string',
  run_id: 'string',
  dag_display_name: 'string',
  task_display_name: 'string',
  run_after: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'team_name?': 'string | null',
}).describe('Serializer for a xcom item.')

export type XComResponse = typeof XComResponseSchema.infer

export const XComCollectionResponseSchema = type({
  xcom_entries: type(XComResponseSchema).array(),
  total_entries: 'number.integer',
}).describe('XCom Collection serializer for responses.')

export type XComCollectionResponse = typeof XComCollectionResponseSchema.infer

export const XComCreateBodySchema = type({
  key: 'string',
  value: 'unknown',
  'map_index?': 'number.integer',
  'region_id?': 'string.uuid | null',
  'region_index?': 'number.integer >= -1 | null',
  '+': 'reject',
}).describe('Payload serializer for creating an XCom entry.')

export type XComCreateBody = typeof XComCreateBodySchema.infer

export const XComResponseNativeSchema = type({
  key: 'string',
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  logical_date: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  map_index: 'number.integer',
  'region_id?': 'string.uuid',
  'region_index?': 'number.integer',
  task_id: 'string',
  dag_id: 'string',
  run_id: 'string',
  dag_display_name: 'string',
  task_display_name: 'string',
  run_after: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'team_name?': 'string | null',
  value: 'unknown',
}).describe('XCom response serializer with native return type.')

export type XComResponseNative = typeof XComResponseNativeSchema.infer

export const XComResponseStringSchema = type({
  key: 'string',
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  logical_date: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  map_index: 'number.integer',
  'region_id?': 'string.uuid',
  'region_index?': 'number.integer',
  task_id: 'string',
  dag_id: 'string',
  run_id: 'string',
  dag_display_name: 'string',
  task_display_name: 'string',
  run_after: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'team_name?': 'string | null',
  value: 'string | null',
}).describe('XCom response serializer with string return type.')

export type XComResponseString = typeof XComResponseStringSchema.infer

export const XComUpdateBodySchema = type({
  value: 'unknown',
  'map_index?': 'number.integer',
  'region_id?': 'string.uuid | null',
  'region_index?': 'number.integer >= -1 | null',
  '+': 'reject',
}).describe('Payload serializer for updating an XCom entry.')

export type XComUpdateBody = typeof XComUpdateBodySchema.infer

export const OAuth2PasswordBearerSecurityScheme = {
  type: 'oauth2',
  description:
    'To authenticate Airflow API requests, clients must include a JWT (JSON Web Token) in the Authorization header of each request. This token is used to verify the identity of the client and ensure that they have the appropriate permissions to access the requested resources. You can use the endpoint ``POST /auth/token`` in order to generate a JWT token. Upon successful authentication, the server will issue a JWT token that contains the necessary information (such as user identity and scope) to authenticate subsequent requests. To learn more about Airflow public API authentication, please read https://airflow.apache.org/docs/apache-airflow/stable/security/api.html.',
  flows: { password: { scopes: {}, tokenUrl: '/auth/token' } },
}
export const HTTPBearerSecurityScheme = { type: 'http', scheme: 'bearer' }

export const getApiV2AssetsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'name_pattern?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        ),
      'name_prefix_pattern?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        ),
      'uri?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe(
          'Exact-match filter on the full asset URI. Compiles to an indexed equality comparison (``uri = ...``). Repeat the parameter (``?uri=a&uri=b``) to match multiple assets.',
        ),
      'uri_pattern?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `uri_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        ),
      'uri_prefix_pattern?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        ),
      'dag_ids?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'trigger_id?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data, ctx) => {
              for (const branch of [
                type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                }),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            })
            .describe("Return only the assets this trigger's watchers watch."),
        ).or('null'),
      ),
      'only_active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'order_by?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe(
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, name, uri, created_at, updated_at`',
        ),
    })['~standard'],
  },
  response: { '~standard': AssetCollectionResponseSchema['~standard'] },
})

export const getApiV2AssetsAliasesHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'name_pattern?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        ),
      'name_prefix_pattern?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        ),
      'order_by?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe(
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, name`',
        ),
    })['~standard'],
  },
  response: { '~standard': AssetAliasCollectionResponseSchema['~standard'] },
})

export const getApiV2AssetsAliasesAssetAliasIdHandler = defineHandler({
  param: {
    '~standard': type({
      asset_alias_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getApiV2AssetsEventsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'order_by?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe(
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `source_task_id, source_dag_id, source_run_id, source_map_index, timestamp`',
        ),
      'asset_id?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'trigger_id?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data, ctx) => {
              for (const branch of [
                type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                }),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            })
            .describe("Return only the events of the assets this trigger's watchers watch."),
        ).or('null'),
      ),
      'source_dag_id?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'source_task_id?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'source_task_instance_id?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string.uuid'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'source_run_id?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'source_map_index?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'partition_key?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'partition_key_regexp_pattern?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter results by matching this regular expression against the field value.'),
      'name_pattern?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        ),
      'name_prefix_pattern?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        ),
      'extra?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe(
          'Filter by JSON key-value pairs. Repeat for multiple conditions (AND logic). Format: key=value (e.g. extra=region=us&extra=env=prod).',
        ),
      'timestamp_gte?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'timestamp_gt?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'timestamp_lte?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'timestamp_lt?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
    })['~standard'],
  },
  response: { '~standard': AssetEventCollectionResponseSchema['~standard'] },
})

export const postApiV2AssetsEventsHandler = defineHandler({
  json: { '~standard': CreateAssetEventsBodySchema['~standard'] },
  response: { '~standard': AssetEventResponseSchema['~standard'] },
})

export const postApiV2AssetsAssetIdMaterializeHandler = defineHandler({
  param: {
    '~standard': type({
      asset_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': MaterializeAssetBodySchema['~standard'] },
  response: { '~standard': DAGRunResponseSchema['~standard'] },
})

export const getApiV2AssetsAssetIdQueuedEventsHandler = defineHandler({
  param: {
    '~standard': type({
      asset_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'before?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
    })['~standard'],
  },
  response: { '~standard': QueuedEventCollectionResponseSchema['~standard'] },
})

export const deleteApiV2AssetsAssetIdQueuedEventsHandler = defineHandler({
  param: {
    '~standard': type({
      asset_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'before?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'partition_key?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Delete queued events of partitioned assets emitted for this partition key whose Dag run has not been created yet, instead of queued events of non-partitioned assets. The key is matched against the partition key the asset event was emitted for, not against the partition keys of the Dag runs the event feeds; a partition mapper can make them differ.',
        ),
    })['~standard'],
  },
})

export const getApiV2AssetsAssetIdHandler = defineHandler({
  param: {
    '~standard': type({
      asset_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': AssetResponseSchema['~standard'] },
})

export const getApiV2DagsDagIdAssetsQueuedEventsHandler = defineHandler({
  param: { '~standard': type({ dag_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'before?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
    })['~standard'],
  },
  response: { '~standard': QueuedEventCollectionResponseSchema['~standard'] },
})

export const deleteApiV2DagsDagIdAssetsQueuedEventsHandler = defineHandler({
  param: { '~standard': type({ dag_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'before?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'partition_key?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Delete queued events of partitioned assets emitted for this partition key whose Dag run has not been created yet, instead of queued events of non-partitioned assets. The key is matched against the partition key the asset event was emitted for, not against the partition keys of the Dag runs the event feeds; a partition mapper can make them differ.',
        ),
    })['~standard'],
  },
})

export const getApiV2DagsDagIdAssetsAssetIdQueuedEventsHandler = defineHandler({
  param: {
    '~standard': type({
      dag_id: 'string',
      asset_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'before?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
    })['~standard'],
  },
  response: { '~standard': QueuedEventResponseSchema['~standard'] },
})

export const deleteApiV2DagsDagIdAssetsAssetIdQueuedEventsHandler = defineHandler({
  param: {
    '~standard': type({
      dag_id: 'string',
      asset_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'before?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'partition_key?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Delete queued events of partitioned assets emitted for this partition key whose Dag run has not been created yet, instead of queued events of non-partitioned assets. The key is matched against the partition key the asset event was emitted for, not against the partition keys of the Dag runs the event feeds; a partition mapper can make them differ.',
        ),
    })['~standard'],
  },
})

export const getApiV2BackfillsHandler = defineHandler({
  query: {
    '~standard': type({
      dag_id: 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'order_by?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe(
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id`',
        ),
    })['~standard'],
  },
  response: { '~standard': BackfillCollectionResponseSchema['~standard'] },
})

export const postApiV2BackfillsHandler = defineHandler({
  json: { '~standard': BackfillPostBodySchema['~standard'] },
  response: { '~standard': BackfillResponseSchema['~standard'] },
})

export const getApiV2BackfillsBackfillIdHandler = defineHandler({
  param: {
    '~standard': type({
      backfill_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    })['~standard'],
  },
  response: { '~standard': BackfillResponseSchema['~standard'] },
})

export const getApiV2BackfillsBackfillIdDagRunsHandler = defineHandler({
  param: {
    '~standard': type({
      backfill_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'order_by?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe(
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, sort_ordinal`',
        ),
    })['~standard'],
  },
  response: { '~standard': BackfillDagRunCollectionResponseSchema['~standard'] },
})

export const putApiV2BackfillsBackfillIdPauseHandler = defineHandler({
  param: {
    '~standard': type({
      backfill_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    })['~standard'],
  },
  response: { '~standard': BackfillResponseSchema['~standard'] },
})

export const putApiV2BackfillsBackfillIdUnpauseHandler = defineHandler({
  param: {
    '~standard': type({
      backfill_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    })['~standard'],
  },
  response: { '~standard': BackfillResponseSchema['~standard'] },
})

export const putApiV2BackfillsBackfillIdCancelHandler = defineHandler({
  param: {
    '~standard': type({
      backfill_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    })['~standard'],
  },
  response: { '~standard': BackfillResponseSchema['~standard'] },
})

export const postApiV2BackfillsDryRunHandler = defineHandler({
  json: { '~standard': BackfillPostBodySchema['~standard'] },
  response: { '~standard': DryRunBackfillCollectionResponseSchema['~standard'] },
})

export const getApiV2ConnectionsConnectionIdHandler = defineHandler({
  param: { '~standard': type({ connection_id: 'string' })['~standard'] },
  response: { '~standard': ConnectionResponseSchema['~standard'] },
})

export const deleteApiV2ConnectionsConnectionIdHandler = defineHandler({
  param: { '~standard': type({ connection_id: 'string' })['~standard'] },
})

export const patchApiV2ConnectionsConnectionIdHandler = defineHandler({
  param: { '~standard': type({ connection_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'update_mask?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
    })['~standard'],
  },
  json: { '~standard': ConnectionBodySchema['~standard'] },
  response: { '~standard': ConnectionResponseSchema['~standard'] },
})

export const getApiV2ConnectionsEnqueueTestHandler = defineHandler({
  header: { '~standard': type({ 'airflow-connection-test-token': 'string' })['~standard'] },
  response: { '~standard': AsyncConnectionTestResponseSchema['~standard'] },
})

export const postApiV2ConnectionsEnqueueTestHandler = defineHandler({
  json: { '~standard': ConnectionTestRequestBodySchema['~standard'] },
  response: { '~standard': ConnectionTestQueuedResponseSchema['~standard'] },
})

export const getApiV2ConnectionsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'order_by?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe(
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `conn_id, conn_type, description, host, port, id, team_name, connection_id`',
        ),
      'connection_id_pattern?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `connection_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        ),
      'connection_id_prefix_pattern?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        ),
    })['~standard'],
  },
  response: { '~standard': ConnectionCollectionResponseSchema['~standard'] },
})

export const postApiV2ConnectionsHandler = defineHandler({
  json: { '~standard': ConnectionBodySchema['~standard'] },
  response: { '~standard': ConnectionResponseSchema['~standard'] },
})

export const patchApiV2ConnectionsHandler = defineHandler({
  json: { '~standard': BulkBodyConnectionBodySchema['~standard'] },
  response: { '~standard': BulkResponseSchema['~standard'] },
})

export const postApiV2ConnectionsTestHandler = defineHandler({
  json: { '~standard': ConnectionBodySchema['~standard'] },
  response: { '~standard': ConnectionTestResponseSchema['~standard'] },
})

export const postApiV2ConnectionsDefaultsHandler = defineHandler({})

export const getApiV2DagsDagIdDagRunsDagRunIdHandler = defineHandler({
  param: { '~standard': type({ dag_id: 'string', dag_run_id: 'string' })['~standard'] },
  response: { '~standard': DAGRunResponseSchema['~standard'] },
})

export const deleteApiV2DagsDagIdDagRunsDagRunIdHandler = defineHandler({
  param: { '~standard': type({ dag_id: 'string', dag_run_id: 'string' })['~standard'] },
})

export const patchApiV2DagsDagIdDagRunsDagRunIdHandler = defineHandler({
  param: { '~standard': type({ dag_id: 'string', dag_run_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'update_mask?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
    })['~standard'],
  },
  json: { '~standard': DAGRunPatchBodySchema['~standard'] },
  response: { '~standard': DAGRunResponseSchema['~standard'] },
})

export const getApiV2DagsDagIdDagRunsHandler = defineHandler({
  param: { '~standard': type({ dag_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'partition_date_gte?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          "Inclusive lower bound of the partition_date window, interpreted as a local calendar day in the Dag's timetable timezone. Runs from the start of this day onwards match.",
        ),
      'partition_date_lte?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          "Inclusive upper bound of the partition_date window, interpreted as a local calendar day in the Dag's timetable timezone. The whole day is included: runs up to the end of this day match.",
        ),
      'cursor?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Cursor for keyset-based pagination. Pass an empty string for the first page, then use ``next_cursor`` from the response. When ``cursor`` is provided, ``offset`` is ignored.',
        ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'run_after_gte?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'run_after_gt?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'run_after_lte?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'run_after_lt?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'logical_date_gte?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'logical_date_gt?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'logical_date_lte?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'logical_date_lt?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'start_date_gte?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'start_date_gt?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'start_date_lte?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'start_date_lt?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'end_date_gte?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'end_date_gt?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'end_date_lte?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'end_date_lt?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'duration_gte?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'duration_gt?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'duration_lte?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'duration_lt?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'updated_at_gte?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'updated_at_gt?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'updated_at_lte?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'updated_at_lt?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'conf_contains?': 'string',
      'run_type?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'state?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'dag_version?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ).array(),
      ),
      'bundle_version?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'teams?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'tags?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'tags_match_mode?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type("'any' | 'all'"),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'order_by?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe(
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, state, dag_id, run_id, logical_date, partition_date, run_after, start_date, end_date, updated_at, conf, duration, dag_run_id`',
        ),
      'run_id_pattern?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `run_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        ),
      'run_id_prefix_pattern?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        ),
      'triggering_user_name_pattern?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `triggering_user_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        ),
      'triggering_user_name_prefix_pattern?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        ),
      'dag_id_pattern?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `dag_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        ),
      'dag_id_prefix_pattern?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        ),
      'partition_key_pattern?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Case-insensitive substring match (SQL `ILIKE`). Here `|` is matched literally, not as OR. Slower than `partition_key_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        ),
      'partition_key_prefix_pattern?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Case-sensitive, index-friendly prefix match. Here `|` is matched literally, not as OR. See "Filtering with pattern parameters".',
        ),
      'consuming_asset_pattern?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Case-insensitive substring match against the consuming asset name or URI. Unlike the wildcard `*_pattern` parameters, `%` and `_` are matched literally, `|` is not an OR separator, and `~` does not match everything.',
        ),
    })['~standard'],
  },
  response: { '~standard': DAGRunCollectionResponseSchema['~standard'] },
})

export const postApiV2DagsDagIdDagRunsHandler = defineHandler({
  param: { '~standard': type({ dag_id: 'unknown' })['~standard'] },
  json: { '~standard': TriggerDAGRunPostBodySchema['~standard'] },
  response: { '~standard': DAGRunResponseSchema['~standard'] },
})

export const patchApiV2DagsDagIdDagRunsHandler = defineHandler({
  param: { '~standard': type({ dag_id: 'string' })['~standard'] },
  json: { '~standard': BulkBodyBulkDAGRunBodySchema['~standard'] },
  response: { '~standard': BulkResponseSchema['~standard'] },
})

export const getApiV2DagsDagIdDagRunsDagRunIdUpstreamAssetEventsHandler = defineHandler({
  param: { '~standard': type({ dag_id: 'string', dag_run_id: 'string' })['~standard'] },
  response: { '~standard': AssetEventCollectionResponseSchema['~standard'] },
})

export const postApiV2DagsDagIdDagRunsDagRunIdClearHandler = defineHandler({
  param: { '~standard': type({ dag_id: 'string', dag_run_id: 'string' })['~standard'] },
  json: { '~standard': DAGRunClearBodySchema['~standard'] },
  response: {
    '~standard': type(ClearTaskInstanceCollectionResponseSchema).or(DAGRunResponseSchema)[
      '~standard'
    ],
  },
})

export const getApiV2DagsDagIdDagRunsDagRunIdWaitHandler = defineHandler({
  param: { '~standard': type({ dag_id: 'string', dag_run_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      interval: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number > 0')
        .describe('Seconds to wait between dag run state checks'),
      'result?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data, ctx) => {
              for (const branch of [
                type('unknown')
                  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                  .to('string[]'),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            })
            .describe(
              'Collect result XCom from task. Can be set multiple times. If unset, return value of the return task as specified in the dag (in present) is returned by default.',
            ),
        ).or('null'),
      ),
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const postApiV2DagsDagIdDagRunsListHandler = defineHandler({
  param: { '~standard': type({ dag_id: "'~'" })['~standard'] },
  json: { '~standard': DAGRunsBatchBodySchema['~standard'] },
  response: { '~standard': DAGRunCollectionResponseSchema['~standard'] },
})

export const postApiV2DagsDagIdClearDagRunsHandler = defineHandler({
  param: { '~standard': type({ dag_id: 'string' })['~standard'] },
  json: { '~standard': BulkDAGRunClearBodySchema['~standard'] },
  response: {
    '~standard': type(ClearTaskInstanceCollectionResponseSchema).or(DAGRunCollectionResponseSchema)[
      '~standard'
    ],
  },
})

export const postApiV2DagsDagIdClearPartitionsHandler = defineHandler({
  param: { '~standard': type({ dag_id: 'string' })['~standard'] },
  json: { '~standard': ClearPartitionsBodySchema['~standard'] },
  response: { '~standard': ClearPartitionsResponseSchema['~standard'] },
})

export const getApiV2DagSourcesDagIdHandler = defineHandler({
  param: { '~standard': type({ dag_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'version_number?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'accept?': "'application/json' | 'text/plain' | '*/*'" })['~standard'],
  },
  response: { '~standard': DAGSourceResponseSchema['~standard'] },
})

export const getApiV2DagBundlesHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'order_by?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe(
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `name, version, last_refreshed, active`',
        ),
    })['~standard'],
  },
  response: { '~standard': DagBundleCollectionResponseSchema['~standard'] },
})

export const getApiV2DagBundlesBundleNameHandler = defineHandler({
  param: { '~standard': type({ bundle_name: 'string' })['~standard'] },
  response: { '~standard': DagBundleDetailResponseSchema['~standard'] },
})

export const getApiV2DagBundlesBundleNameFilesHandler = defineHandler({
  param: { '~standard': type({ bundle_name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    })['~standard'],
  },
  response: { '~standard': DagBundleFileCollectionResponseSchema['~standard'] },
})

export const getApiV2DagStatsHandler = defineHandler({
  query: {
    '~standard': type({
      'dag_ids?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': DagStatsCollectionResponseSchema['~standard'] },
})

export const getApiV2ConfigHandler = defineHandler({
  query: {
    '~standard': type({
      'section?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'accept?': "'application/json' | 'text/plain' | '*/*'" })['~standard'],
  },
  response: { '~standard': ConfigSchema['~standard'] },
})

export const getApiV2ConfigSectionSectionOptionOptionHandler = defineHandler({
  param: { '~standard': type({ section: 'string', option: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'accept?': "'application/json' | 'text/plain' | '*/*'" })['~standard'],
  },
  response: { '~standard': ConfigSchema['~standard'] },
})

export const getApiV2DagWarningsHandler = defineHandler({
  query: {
    '~standard': type({
      'dag_id?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'warning_type?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          DagWarningTypeSchema,
          type('string')
            .and(/^[a-z][a-z0-9_]*:[a-z0-9_.\-]+$/)
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'order_by?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe(
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `dag_id, warning_type, message, timestamp`',
        ),
    })['~standard'],
  },
  response: { '~standard': DAGWarningCollectionResponseSchema['~standard'] },
})

export const getApiV2DagsHandler = defineHandler({
  query: {
    '~standard': type({
      'is_scheduled?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data, ctx) => {
              for (const branch of [
                type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                  /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                ),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            })
            .describe('Filter Dags by whether their timetable can create scheduled runs.'),
        ).or('null'),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'tags?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'tags_match_mode?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type("'any' | 'all'"),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'owners?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'dag_id_pattern?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `dag_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        ),
      'dag_id_prefix_pattern?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        ),
      'dag_display_name_pattern?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `dag_display_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        ),
      'dag_display_name_prefix_pattern?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        ),
      'exclude_stale?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'paused?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'has_import_errors?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data, ctx) => {
              for (const branch of [
                type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                  /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                ),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            })
            .describe(
              'Filter Dags by having import errors. Only Dags that have been successfully loaded before will be returned.',
            ),
        ).or('null'),
      ),
      'last_dag_run_state?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              DagRunStateSchema,
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'bundle_name?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'bundle_version?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'has_asset_schedule?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data, ctx) => {
              for (const branch of [
                type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                  /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                ),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            })
            .describe('Filter Dags with asset-based scheduling'),
        ).or('null'),
      ),
      'asset_dependency?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter Dags by asset dependency (name or URI)'),
      'dag_run_start_date_gte?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'dag_run_start_date_gt?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'dag_run_start_date_lte?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'dag_run_start_date_lt?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'dag_run_end_date_gte?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'dag_run_end_date_gt?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'dag_run_end_date_lte?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'dag_run_end_date_lt?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'dag_run_state?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'order_by?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe(
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `dag_id, dag_display_name, next_dagrun, last_run_state, last_run_start_date`',
        ),
      'is_favorite?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'timetable_type?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': DAGCollectionResponseSchema['~standard'] },
})

export const patchApiV2DagsHandler = defineHandler({
  query: {
    '~standard': type({
      'update_mask?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'tags?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'tags_match_mode?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type("'any' | 'all'"),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'owners?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'dag_id_pattern?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `dag_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        ),
      'dag_id_prefix_pattern?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        ),
      'exclude_stale?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'paused?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
    })['~standard'],
  },
  json: { '~standard': DAGPatchBodySchema['~standard'] },
  response: { '~standard': DAGCollectionResponseSchema['~standard'] },
})

export const getApiV2DagsDagIdHandler = defineHandler({
  param: { '~standard': type({ dag_id: 'string' })['~standard'] },
  response: { '~standard': DAGResponseSchema['~standard'] },
})

export const deleteApiV2DagsDagIdHandler = defineHandler({
  param: { '~standard': type({ dag_id: 'string' })['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const patchApiV2DagsDagIdHandler = defineHandler({
  param: { '~standard': type({ dag_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'update_mask?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
    })['~standard'],
  },
  json: { '~standard': DAGPatchBodySchema['~standard'] },
  response: { '~standard': DAGResponseSchema['~standard'] },
})

export const getApiV2DagsDagIdDetailsHandler = defineHandler({
  param: { '~standard': type({ dag_id: 'string' })['~standard'] },
  response: { '~standard': DAGDetailsResponseSchema['~standard'] },
})

export const patchApiV2DagsBulkHandler = defineHandler({
  json: { '~standard': BulkBodyBulkDAGBodySchema['~standard'] },
  response: { '~standard': BulkResponseSchema['~standard'] },
})

export const postApiV2DagsDagIdFavoriteHandler = defineHandler({
  param: { '~standard': type({ dag_id: 'string' })['~standard'] },
})

export const postApiV2DagsDagIdUnfavoriteHandler = defineHandler({
  param: { '~standard': type({ dag_id: 'string' })['~standard'] },
})

export const getApiV2EventLogsEventLogIdHandler = defineHandler({
  param: {
    '~standard': type({
      event_log_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': EventLogResponseSchema['~standard'] },
})

export const getApiV2EventLogsHandler = defineHandler({
  query: {
    '~standard': type({
      'region_id?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string.uuid'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'region_index?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= -1'),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'cursor?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Cursor for keyset-based pagination. Pass an empty string for the first page, then use ``next_cursor`` from the response. When ``cursor`` is provided, ``offset`` is ignored.',
        ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'order_by?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe(
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, dttm, dag_id, task_id, run_id, event, logical_date, owner, owner_display_name, extra, when, event_log_id`',
        ),
      'dag_id?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'task_id?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'task_instance_id?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string.uuid'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'run_id?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'map_index?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'try_number?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'owner?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'event?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'excluded_events?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'included_events?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'before?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'after?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'dag_id_pattern?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `dag_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        ),
      'task_id_pattern?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `task_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        ),
      'run_id_pattern?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `run_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        ),
      'owner_pattern?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `owner_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        ),
      'owner_display_name_pattern?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `owner_display_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        ),
      'event_pattern?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `event_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        ),
      'dag_id_prefix_pattern?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        ),
      'task_id_prefix_pattern?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        ),
      'run_id_prefix_pattern?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        ),
      'owner_prefix_pattern?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        ),
      'owner_display_name_prefix_pattern?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        ),
      'event_prefix_pattern?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        ),
      'teams?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': EventLogCollectionResponseSchema['~standard'] },
})

export const getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLinksHandler = defineHandler({
  param: {
    '~standard': type({ dag_id: 'string', dag_run_id: 'string', task_id: 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      'map_index?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'region_id?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string.uuid'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'region_index?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= -1'),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'try_number?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
    })['~standard'],
  },
  response: { '~standard': ExtraLinkCollectionResponseSchema['~standard'] },
})

export const getApiV2ImportErrorsImportErrorIdHandler = defineHandler({
  param: {
    '~standard': type({
      import_error_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': ImportErrorResponseSchema['~standard'] },
})

export const getApiV2ImportErrorsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'order_by?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe(
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, timestamp, filename, source_reference, bundle_name, stacktrace, import_error_id`',
        ),
      'filename_pattern?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `filename_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        ),
      'filename_prefix_pattern?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        ),
      'filename?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Exact filename match. Returns only the import error for this specific file path.',
        ),
      'bundle_name?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Exact bundle name match. Returns only import errors from this specific bundle.'),
    })['~standard'],
  },
  response: { '~standard': ImportErrorCollectionResponseSchema['~standard'] },
})

export const getApiV2JobsHandler = defineHandler({
  query: {
    '~standard': type({
      'start_date_gte?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'start_date_gt?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'start_date_lte?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'start_date_lt?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'end_date_gte?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'end_date_gt?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'end_date_lte?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'end_date_lt?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'order_by?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe(
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, dag_id, state, job_type, start_date, end_date, latest_heartbeat, executor_class, hostname, unixname`',
        ),
      'job_state?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'dag_id?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'job_type?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'hostname?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'executor_class?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'teams?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'is_alive?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
    })['~standard'],
  },
  response: { '~standard': JobCollectionResponseSchema['~standard'] },
})

export const getApiV2PluginsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    })['~standard'],
  },
  response: { '~standard': PluginCollectionResponseSchema['~standard'] },
})

export const getApiV2PluginsImportErrorsHandler = defineHandler({
  response: { '~standard': PluginImportErrorCollectionResponseSchema['~standard'] },
})

export const getApiV2PoolsPoolNameHandler = defineHandler({
  param: { '~standard': type({ pool_name: 'string' })['~standard'] },
  response: { '~standard': PoolResponseSchema['~standard'] },
})

export const deleteApiV2PoolsPoolNameHandler = defineHandler({
  param: { '~standard': type({ pool_name: 'string' })['~standard'] },
})

export const patchApiV2PoolsPoolNameHandler = defineHandler({
  param: { '~standard': type({ pool_name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'update_mask?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
    })['~standard'],
  },
  json: { '~standard': PoolPatchBodySchema['~standard'] },
  response: { '~standard': PoolResponseSchema['~standard'] },
})

export const getApiV2PoolsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'order_by?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe(
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, pool, name`',
        ),
      'pool_name_pattern?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `pool_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        ),
      'pool_name_prefix_pattern?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        ),
    })['~standard'],
  },
  response: { '~standard': PoolCollectionResponseSchema['~standard'] },
})

export const postApiV2PoolsHandler = defineHandler({
  json: { '~standard': PoolBodySchema['~standard'] },
  response: { '~standard': PoolResponseSchema['~standard'] },
})

export const patchApiV2PoolsHandler = defineHandler({
  json: { '~standard': BulkBodyPoolBodySchema['~standard'] },
  response: { '~standard': BulkResponseSchema['~standard'] },
})

export const getApiV2ProvidersHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    })['~standard'],
  },
  response: { '~standard': ProviderCollectionResponseSchema['~standard'] },
})

export const getApiV2ProvidersProviderNameHandler = defineHandler({
  param: { '~standard': type({ provider_name: 'string' })['~standard'] },
  response: { '~standard': ProviderDetailsResponseSchema['~standard'] },
})

export const getApiV2AssetsAssetIdStateStoreHandler = defineHandler({
  param: {
    '~standard': type({
      asset_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    })['~standard'],
  },
  response: { '~standard': AssetStateStoreCollectionResponseSchema['~standard'] },
})

export const deleteApiV2AssetsAssetIdStateStoreHandler = defineHandler({
  param: {
    '~standard': type({
      asset_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getApiV2AssetsAssetIdStateStoreKeyHandler = defineHandler({
  param: {
    '~standard': type({
      key: 'string',
      asset_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': AssetStateStoreResponseSchema['~standard'] },
})

export const putApiV2AssetsAssetIdStateStoreKeyHandler = defineHandler({
  param: {
    '~standard': type({
      key: 'string',
      asset_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': AssetStateStoreBodySchema['~standard'] },
})

export const deleteApiV2AssetsAssetIdStateStoreKeyHandler = defineHandler({
  param: {
    '~standard': type({
      key: 'string',
      asset_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreHandler = defineHandler({
  param: {
    '~standard': type({ dag_id: 'string', dag_run_id: 'string', task_id: 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      'map_index?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'region_id?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string.uuid'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'region_index?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= -1'),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'include_reserved?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Include keys starting with ``__airflow_``, which Airflow writes.'),
    })['~standard'],
  },
  response: { '~standard': TaskStateStoreCollectionResponseSchema['~standard'] },
})

export const deleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreHandler =
  defineHandler({
    param: {
      '~standard': type({ dag_id: 'string', dag_run_id: 'string', task_id: 'string' })['~standard'],
    },
    query: {
      '~standard': type({
        'map_index?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -1'),
        'region_id?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string.uuid'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'region_index?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -1'),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
          ).or('null'),
        ),
        'all_map_indices?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      })['~standard'],
    },
  })

export const getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKeyHandler =
  defineHandler({
    param: {
      '~standard': type({
        key: 'string',
        dag_id: 'string',
        dag_run_id: 'string',
        task_id: 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({
        'map_index?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'region_id?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string.uuid'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'region_index?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -1'),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
          ).or('null'),
        ),
      })['~standard'],
    },
    response: { '~standard': TaskStateStoreResponseSchema['~standard'] },
  })

export const putApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKeyHandler =
  defineHandler({
    param: {
      '~standard': type({
        key: 'string',
        dag_id: 'string',
        dag_run_id: 'string',
        task_id: 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({
        'map_index?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'region_id?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string.uuid'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'region_index?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -1'),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
          ).or('null'),
        ),
      })['~standard'],
    },
    json: { '~standard': TaskStateStoreBodySchema['~standard'] },
  })

export const deleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKeyHandler =
  defineHandler({
    param: {
      '~standard': type({
        key: 'string',
        dag_id: 'string',
        dag_run_id: 'string',
        task_id: 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({
        'map_index?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'region_id?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string.uuid'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'region_index?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -1'),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
          ).or('null'),
        ),
      })['~standard'],
    },
  })

export const patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKeyHandler =
  defineHandler({
    param: {
      '~standard': type({
        key: 'string',
        dag_id: 'string',
        dag_run_id: 'string',
        task_id: 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({
        'map_index?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'region_id?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string.uuid'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'region_index?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -1'),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
          ).or('null'),
        ),
      })['~standard'],
    },
    json: { '~standard': TaskStateStorePatchBodySchema['~standard'] },
    response: { '~standard': type('unknown')['~standard'] },
  })

export const getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKeyHandler =
  defineHandler({
    param: {
      '~standard': type({
        dag_id: 'string',
        task_id: 'string',
        dag_run_id: 'string',
        xcom_key: 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({
        'map_index?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'region_id?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string.uuid'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'region_index?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -1'),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
          ).or('null'),
        ),
        'deserialize?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'stringify?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      })['~standard'],
    },
    response: {
      '~standard': type(XComResponseNativeSchema).or(XComResponseStringSchema)['~standard'],
    },
  })

export const deleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKeyHandler =
  defineHandler({
    param: {
      '~standard': type({
        dag_id: 'string',
        task_id: 'string',
        dag_run_id: 'string',
        xcom_key: 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({
        'map_index?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'region_id?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string.uuid'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'region_index?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -1'),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
          ).or('null'),
        ),
      })['~standard'],
    },
  })

export const patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKeyHandler =
  defineHandler({
    param: {
      '~standard': type({
        dag_id: 'string',
        task_id: 'string',
        dag_run_id: 'string',
        xcom_key: 'string',
      })['~standard'],
    },
    json: { '~standard': XComUpdateBodySchema['~standard'] },
    response: { '~standard': XComResponseNativeSchema['~standard'] },
  })

export const getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesHandler = defineHandler({
  param: {
    '~standard': type({ dag_id: 'string', dag_run_id: 'string', task_id: 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      'xcom_key?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'map_index?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= -1'),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'region_id?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string.uuid'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'region_index?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= -1'),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'exclude_internal_keys?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Leave out XComs whose keys Airflow reserves for itself, such as loop decision reasons and cross-Dag clear targets.',
        ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'xcom_key_pattern?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `xcom_key_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        ),
      'xcom_key_prefix_pattern?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        ),
      'dag_display_name_pattern?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `dag_display_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        ),
      'dag_display_name_prefix_pattern?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        ),
      'run_id_pattern?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `run_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        ),
      'run_id_prefix_pattern?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        ),
      'task_id_pattern?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `task_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        ),
      'task_id_prefix_pattern?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        ),
      'map_index_filter?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'logical_date_gte?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'logical_date_gt?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'logical_date_lte?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'logical_date_lt?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'run_after_gte?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'run_after_gt?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'run_after_lte?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'run_after_lt?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'teams?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'order_by?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe(
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `key, dag_id, run_id, task_id, map_index, region_id, region_index, timestamp, run_after`',
        ),
    })['~standard'],
  },
  response: { '~standard': XComCollectionResponseSchema['~standard'] },
})

export const postApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesHandler = defineHandler(
  {
    param: {
      '~standard': type({ dag_id: 'string', task_id: 'string', dag_run_id: 'string' })['~standard'],
    },
    json: { '~standard': XComCreateBodySchema['~standard'] },
    response: { '~standard': XComResponseNativeSchema['~standard'] },
  },
)

export const getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdHandler = defineHandler({
  param: {
    '~standard': type({ dag_id: 'string', dag_run_id: 'string', task_id: 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      'region_id?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string.uuid'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'region_index?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= -1'),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
    })['~standard'],
  },
  response: { '~standard': TaskInstanceResponseSchema['~standard'] },
})

export const deleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdHandler = defineHandler({
  param: {
    '~standard': type({ dag_id: 'string', dag_run_id: 'string', task_id: 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      'map_index?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'region_id?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string.uuid'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'region_index?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= -1'),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdHandler = defineHandler({
  param: {
    '~standard': type({ dag_id: 'string', dag_run_id: 'string', task_id: 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      'map_index?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'update_mask?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'region_id?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string.uuid'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'region_index?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
    })['~standard'],
  },
  json: { '~standard': PatchTaskInstanceBodySchema['~standard'] },
  response: { '~standard': TaskInstanceCollectionResponseSchema['~standard'] },
})

export const getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdListMappedHandler = defineHandler({
  param: {
    '~standard': type({ dag_id: 'string', dag_run_id: 'string', task_id: 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      'region_id?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string.uuid'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'region_index?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= -1'),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'run_after_gte?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'run_after_gt?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'run_after_lte?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'run_after_lt?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'logical_date_gte?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'logical_date_gt?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'logical_date_lte?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'logical_date_lt?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'start_date_gte?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'start_date_gt?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'start_date_lte?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'start_date_lt?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'end_date_gte?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'end_date_gt?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'end_date_lte?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'end_date_lt?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'updated_at_gte?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'updated_at_gt?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'updated_at_lte?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'updated_at_lt?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'duration_gte?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'duration_gt?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'duration_lte?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'duration_lt?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'state?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'pool?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'pool_name_pattern?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `pool_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        ),
      'pool_name_prefix_pattern?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        ),
      'queue?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'queue_name_pattern?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `queue_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        ),
      'queue_name_prefix_pattern?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        ),
      'executor?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'version_number?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ).array(),
      ),
      'try_number?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ).array(),
      ),
      'operator?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'operator_name_pattern?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `operator_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        ),
      'operator_name_prefix_pattern?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        ),
      'map_index?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ).array(),
      ),
      'rendered_map_index_pattern?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `rendered_map_index_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        ),
      'rendered_map_index_prefix_pattern?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'order_by?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe(
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, state, duration, start_date, end_date, map_index, try_number, logical_date, run_after, data_interval_start, data_interval_end, rendered_map_index, operator`',
        ),
    })['~standard'],
  },
  response: { '~standard': TaskInstanceCollectionResponseSchema['~standard'] },
})

export const getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexDependenciesHandler =
  defineHandler({
    param: {
      '~standard': type({
        dag_id: 'string',
        dag_run_id: 'string',
        task_id: 'string',
        map_index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    query: {
      '~standard': type({
        'region_id?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string.uuid'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'region_index?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -1'),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
          ).or('null'),
        ),
      })['~standard'],
    },
    response: { '~standard': TaskDependencyCollectionResponseSchema['~standard'] },
  })

export const getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdDependenciesHandler = defineHandler(
  {
    param: {
      '~standard': type({ dag_id: 'string', dag_run_id: 'string', task_id: 'string' })['~standard'],
    },
    query: {
      '~standard': type({
        'map_index?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'region_id?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string.uuid'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'region_index?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -1'),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
          ).or('null'),
        ),
      })['~standard'],
    },
    response: { '~standard': TaskDependencyCollectionResponseSchema['~standard'] },
  },
)

export const getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdTriesHandler = defineHandler({
  param: {
    '~standard': type({ dag_id: 'string', dag_run_id: 'string', task_id: 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      'map_index?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'region_id?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string.uuid'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'region_index?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= -1'),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
    })['~standard'],
  },
  response: { '~standard': TaskInstanceHistoryCollectionResponseSchema['~standard'] },
})

export const getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexTriesHandler =
  defineHandler({
    param: {
      '~standard': type({
        dag_id: 'string',
        dag_run_id: 'string',
        task_id: 'string',
        map_index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    query: {
      '~standard': type({
        'region_id?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string.uuid'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'region_index?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -1'),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
          ).or('null'),
        ),
      })['~standard'],
    },
    response: { '~standard': TaskInstanceHistoryCollectionResponseSchema['~standard'] },
  })

export const getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHandler = defineHandler({
  param: {
    '~standard': type({
      dag_id: 'string',
      dag_run_id: 'string',
      task_id: 'string',
      map_index: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'region_id?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string.uuid'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'region_index?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= -1'),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
    })['~standard'],
  },
  response: { '~standard': TaskInstanceResponseSchema['~standard'] },
})

export const patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHandler = defineHandler({
  param: {
    '~standard': type({
      dag_id: 'string',
      dag_run_id: 'string',
      task_id: 'string',
      map_index: type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'update_mask?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'region_id?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string.uuid'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'region_index?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
    })['~standard'],
  },
  json: { '~standard': PatchTaskInstanceBodySchema['~standard'] },
  response: { '~standard': TaskInstanceCollectionResponseSchema['~standard'] },
})

export const getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesHandler = defineHandler({
  param: { '~standard': type({ dag_id: 'string', dag_run_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'region_id?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string.uuid'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'region_index?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= -1'),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'loop_id?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Task group id of a loop; matches every instance it produced.'),
      'iteration?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data, ctx) => {
              for (const branch of [
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= 1'),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            })
            .describe(
              'Narrow ``loop_id`` to a single pass of that loop. Iterations count from one.',
            ),
        ).or('null'),
      ),
      'cursor?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Cursor for keyset-based pagination. Pass an empty string for the first page, then use ``next_cursor`` from the response. When ``cursor`` is provided, ``offset`` is ignored.',
        ),
      'task_id?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'run_after_gte?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'run_after_gt?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'run_after_lte?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'run_after_lt?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'logical_date_gte?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'logical_date_gt?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'logical_date_lte?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'logical_date_lt?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'start_date_gte?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'start_date_gt?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'start_date_lte?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'start_date_lt?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'end_date_gte?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'end_date_gt?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'end_date_lte?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'end_date_lt?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'updated_at_gte?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'updated_at_gt?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'updated_at_lte?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'updated_at_lt?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'duration_gte?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'duration_gt?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'duration_lte?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'duration_lt?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'task_display_name_pattern?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `task_display_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        ),
      'task_display_name_prefix_pattern?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Case-sensitive prefix match on task display name (`_task_display_property_value` else `task_id`). Index-friendly alternative to `task_display_name_pattern`; on large databases combine with `dag_id_prefix_pattern` (or a specific Dag in the path) so composite indexes apply. See "Filtering with pattern parameters".',
        ),
      'task_group_id?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Filter by exact task group ID. Returns all tasks within the specified task group.',
        ),
      'dag_id_pattern?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `dag_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        ),
      'dag_id_prefix_pattern?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        ),
      'run_id_pattern?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `run_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        ),
      'run_id_prefix_pattern?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        ),
      'state?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'pool?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'pool_name_pattern?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `pool_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        ),
      'pool_name_prefix_pattern?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        ),
      'queue?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'queue_name_pattern?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `queue_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        ),
      'queue_name_prefix_pattern?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        ),
      'executor?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'version_number?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ).array(),
      ),
      'teams?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'try_number?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ).array(),
      ),
      'operator?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'operator_name_pattern?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `operator_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        ),
      'operator_name_prefix_pattern?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        ),
      'map_index?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ).array(),
      ),
      'rendered_map_index_pattern?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `rendered_map_index_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        ),
      'rendered_map_index_prefix_pattern?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'order_by?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe(
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, state, duration, start_date, end_date, map_index, try_number, logical_date, run_after, data_interval_start, data_interval_end, rendered_map_index, operator`',
        ),
    })['~standard'],
  },
  response: { '~standard': TaskInstanceCollectionResponseSchema['~standard'] },
})

export const patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesHandler = defineHandler({
  param: { '~standard': type({ dag_id: 'string', dag_run_id: 'string' })['~standard'] },
  json: { '~standard': BulkBodyBulkTaskInstanceBodySchema['~standard'] },
  response: { '~standard': BulkResponseSchema['~standard'] },
})

export const postApiV2DagsDagIdDagRunsDagRunIdTaskInstancesListHandler = defineHandler({
  param: { '~standard': type({ dag_id: "'~'", dag_run_id: "'~'" })['~standard'] },
  json: { '~standard': TaskInstancesBatchBodySchema['~standard'] },
  response: { '~standard': TaskInstanceCollectionResponseSchema['~standard'] },
})

export const getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdTriesTaskTryNumberHandler =
  defineHandler({
    param: {
      '~standard': type({
        dag_id: 'string',
        dag_run_id: 'string',
        task_id: 'string',
        task_try_number: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    query: {
      '~standard': type({
        'map_index?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'region_id?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string.uuid'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'region_index?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -1'),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
          ).or('null'),
        ),
      })['~standard'],
    },
    response: { '~standard': TaskInstanceHistoryResponseSchema['~standard'] },
  })

export const getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexTriesTaskTryNumberHandler =
  defineHandler({
    param: {
      '~standard': type({
        dag_id: 'string',
        dag_run_id: 'string',
        task_id: 'string',
        task_try_number: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        map_index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    query: {
      '~standard': type({
        'region_id?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string.uuid'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'region_index?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -1'),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
          ).or('null'),
        ),
      })['~standard'],
    },
    response: { '~standard': TaskInstanceHistoryResponseSchema['~standard'] },
  })

export const postApiV2DagsDagIdClearTaskInstancesHandler = defineHandler({
  param: { '~standard': type({ dag_id: 'string' })['~standard'] },
  json: { '~standard': ClearTaskInstancesBodySchema['~standard'] },
  response: { '~standard': TaskInstanceCollectionResponseSchema['~standard'] },
})

export const patchApiV2DagsDagIdDagRunsDagRunIdTaskGroupInstancesGroupIdHandler = defineHandler({
  param: {
    '~standard': type({ dag_id: 'string', dag_run_id: 'string', group_id: 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      'update_mask?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'region_id?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string.uuid'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'region_index?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
    })['~standard'],
  },
  json: { '~standard': PatchTaskInstanceBodySchema['~standard'] },
  response: { '~standard': TaskInstanceCollectionResponseSchema['~standard'] },
})

export const patchApiV2DagsDagIdDagRunsDagRunIdTaskGroupInstancesGroupIdDryRunHandler =
  defineHandler({
    param: {
      '~standard': type({ dag_id: 'string', dag_run_id: 'string', group_id: 'string' })[
        '~standard'
      ],
    },
    query: {
      '~standard': type({
        'region_id?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string.uuid'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'region_index?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                }),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
          ).or('null'),
        ),
      })['~standard'],
    },
    json: { '~standard': PatchTaskInstanceBodySchema['~standard'] },
    response: { '~standard': TaskInstanceCollectionResponseSchema['~standard'] },
  })

export const patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexDryRunHandler =
  defineHandler({
    param: {
      '~standard': type({
        dag_id: 'string',
        dag_run_id: 'string',
        task_id: 'string',
        map_index: type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                }),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
          ).or('null'),
        ),
      })['~standard'],
    },
    query: {
      '~standard': type({
        'update_mask?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type('unknown')
                  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                  .to('string[]'),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
          ).or('null'),
        ),
        'region_id?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string.uuid'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'region_index?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                }),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
          ).or('null'),
        ),
      })['~standard'],
    },
    json: { '~standard': PatchTaskInstanceBodySchema['~standard'] },
    response: { '~standard': TaskInstanceCollectionResponseSchema['~standard'] },
  })

export const patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdDryRunHandler = defineHandler({
  param: {
    '~standard': type({ dag_id: 'string', dag_run_id: 'string', task_id: 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      'map_index?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'update_mask?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'region_id?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string.uuid'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'region_index?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
    })['~standard'],
  },
  json: { '~standard': PatchTaskInstanceBodySchema['~standard'] },
  response: { '~standard': TaskInstanceCollectionResponseSchema['~standard'] },
})

export const getApiV2DagsDagIdTasksHandler = defineHandler({
  param: { '~standard': type({ dag_id: 'string' })['~standard'] },
  query: { '~standard': type({ 'order_by?': 'string' })['~standard'] },
  response: { '~standard': TaskCollectionResponseSchema['~standard'] },
})

export const getApiV2DagsDagIdTasksTaskIdHandler = defineHandler({
  param: { '~standard': type({ dag_id: 'string', task_id: 'unknown' })['~standard'] },
  query: {
    '~standard': type({
      'version_number?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
    })['~standard'],
  },
  response: { '~standard': TaskResponseSchema['~standard'] },
})

export const getApiV2TriggersHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'order_by?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe(
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, created_date, consecutive_failures, last_failed_at, last_event_at`',
        ),
      'kind?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(TriggerKindSchema).array(),
        )
        .describe('Return only triggers of these kinds.'),
      'status?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(TriggerStatusSchema).array(),
        )
        .describe('Return only triggers with one of these statuses.'),
      'triggerer_hostname?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Return only the triggers assigned to the triggerer on this host.'),
      'dag_id?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe("Return only the triggers of this Dag's task instances and callbacks."),
      'asset_id?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data, ctx) => {
              for (const branch of [
                type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                }),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            })
            .describe("Return only the triggers of this asset's watchers."),
        ).or('null'),
      ),
      'scheduled_dag_id?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Return only the triggers of watchers on assets this Dag is scheduled on, directly or by an asset name or URI reference.',
        ),
      'teams?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe('Return only the triggers of these teams.'),
    })['~standard'],
  },
  response: { '~standard': TriggerCollectionResponseSchema['~standard'] },
})

export const getApiV2TriggersTriggerIdHandler = defineHandler({
  param: {
    '~standard': type({
      trigger_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': TriggerDetailResponseSchema['~standard'] },
})

export const getApiV2VariablesVariableKeyHandler = defineHandler({
  param: { '~standard': type({ variable_key: 'string' })['~standard'] },
  response: { '~standard': VariableResponseSchema['~standard'] },
})

export const deleteApiV2VariablesVariableKeyHandler = defineHandler({
  param: { '~standard': type({ variable_key: 'string' })['~standard'] },
})

export const patchApiV2VariablesVariableKeyHandler = defineHandler({
  param: { '~standard': type({ variable_key: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'update_mask?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
    })['~standard'],
  },
  json: { '~standard': VariableBodySchema['~standard'] },
  response: { '~standard': VariableResponseSchema['~standard'] },
})

export const getApiV2VariablesHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'order_by?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe(
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `key, id, _val, description, is_encrypted, team_name`',
        ),
      'variable_key_pattern?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `variable_key_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        ),
      'variable_key_prefix_pattern?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        ),
    })['~standard'],
  },
  response: { '~standard': VariableCollectionResponseSchema['~standard'] },
})

export const postApiV2VariablesHandler = defineHandler({
  json: { '~standard': VariableBodySchema['~standard'] },
  response: { '~standard': VariableResponseSchema['~standard'] },
})

export const patchApiV2VariablesHandler = defineHandler({
  json: { '~standard': BulkBodyVariableBodySchema['~standard'] },
  response: { '~standard': BulkResponseSchema['~standard'] },
})

export const getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLogsTryNumberHandler =
  defineHandler({
    param: {
      '~standard': type({
        dag_id: 'string',
        dag_run_id: 'string',
        task_id: 'string',
        try_number: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      })['~standard'],
    },
    query: {
      '~standard': type({
        'full_content?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'token?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'map_index?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'region_id?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string.uuid'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'region_index?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -1'),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
          ).or('null'),
        ),
      })['~standard'],
    },
    header: {
      '~standard': type({ 'accept?': "'application/json' | 'application/x-ndjson' | '*/*'" })[
        '~standard'
      ],
    },
    response: { '~standard': TaskInstancesLogResponseSchema['~standard'] },
  })

export const getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdExternalLogUrlTryNumberHandler =
  defineHandler({
    param: {
      '~standard': type({
        dag_id: 'string',
        dag_run_id: 'string',
        task_id: 'string',
        try_number: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer > 0'),
      })['~standard'],
    },
    query: {
      '~standard': type({
        'map_index?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'region_id?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string.uuid'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'region_index?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -1'),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
          ).or('null'),
        ),
      })['~standard'],
    },
    response: { '~standard': ExternalLogUrlResponseSchema['~standard'] },
  })

export const putApiV2ParseDagFileFileTokenHandler = defineHandler({
  param: { '~standard': type({ file_token: 'string' })['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getApiV2DagTagsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'order_by?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe(
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `name`',
        ),
      'tag_name_pattern?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `tag_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        ),
      'tag_name_prefix_pattern?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        ),
    })['~standard'],
  },
  response: { '~standard': DAGTagCollectionResponseSchema['~standard'] },
})

export const getApiV2DagsDagIdDagVersionsDiffHandler = defineHandler({
  param: { '~standard': type({ dag_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      base_version_number: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer > 0')
        .describe('Version to compare from.'),
      target_version_number: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer > 0')
        .describe('Version to compare to.'),
      'max_changes?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer > 0 & number.integer <= 5000')
        .describe(
          'Largest number of records `changes` may hold. A repeat of a path already recorded does not count towards it, and `truncated` says whether the bound dropped anything.',
        ),
    })['~standard'],
  },
  response: { '~standard': DagVersionDiffResponseSchema['~standard'] },
})

export const getApiV2DagsDagIdDagVersionsVersionNumberHandler = defineHandler({
  param: {
    '~standard': type({
      dag_id: 'string',
      version_number: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': DagVersionResponseSchema['~standard'] },
})

export const getApiV2DagsDagIdDagVersionsHandler = defineHandler({
  param: { '~standard': type({ dag_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'version_number?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'bundle_name?': 'string',
      'bundle_version?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'order_by?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe(
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, version_number, bundle_name, bundle_version`',
        ),
    })['~standard'],
  },
  response: { '~standard': DAGVersionCollectionResponseSchema['~standard'] },
})

export const getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHitlDetailsHandler =
  defineHandler({
    param: {
      '~standard': type({
        dag_id: 'string',
        dag_run_id: 'string',
        task_id: 'string',
        map_index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    query: {
      '~standard': type({
        'region_id?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string.uuid'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'region_index?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                }),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
          ).or('null'),
        ),
      })['~standard'],
    },
    response: { '~standard': HITLDetailSchema['~standard'] },
  })

export const patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHitlDetailsHandler =
  defineHandler({
    param: {
      '~standard': type({
        dag_id: 'string',
        dag_run_id: 'string',
        task_id: 'string',
        map_index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    query: {
      '~standard': type({
        'region_id?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string.uuid'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'region_index?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                }),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
          ).or('null'),
        ),
      })['~standard'],
    },
    json: { '~standard': UpdateHITLDetailPayloadSchema['~standard'] },
    response: { '~standard': HITLDetailResponseSchema['~standard'] },
  })

export const getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHitlDetailsTriesTryNumberHandler =
  defineHandler({
    param: {
      '~standard': type({
        dag_id: 'string',
        dag_run_id: 'string',
        task_id: 'string',
        map_index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        try_number: type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                }),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
          ).or('null'),
        ),
      })['~standard'],
    },
    query: {
      '~standard': type({
        'region_id?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string.uuid'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'region_index?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                }),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
          ).or('null'),
        ),
      })['~standard'],
    },
    response: { '~standard': HITLDetailHistorySchema['~standard'] },
  })

export const getApiV2DagsDagIdDagRunsDagRunIdHitlDetailsHandler = defineHandler({
  param: { '~standard': type({ dag_id: 'string', dag_run_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'region_id?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string.uuid'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'region_index?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= -1'),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'order_by?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe(
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `ti_id, subject, responded_at, created_at, responded_by_user_id, responded_by_user_name, dag_id, run_id, task_display_name, run_after, rendered_map_index, task_instance_operator, task_instance_state`',
        ),
      'dag_id_pattern?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `dag_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        ),
      'dag_id_prefix_pattern?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        ),
      'task_id?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'task_id_pattern?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `task_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        ),
      'task_id_prefix_pattern?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        ),
      'map_index?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'state?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'teams?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'response_received?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'responded_by_user_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'responded_by_user_name?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'subject_search?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `subject_search` on large tables — see "Filtering with pattern parameters".',
        ),
      'body_search?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `body_search` on large tables — see "Filtering with pattern parameters".',
        ),
      'created_at_gte?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'created_at_gt?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'created_at_lte?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'created_at_lt?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
    })['~standard'],
  },
  response: { '~standard': HITLDetailCollectionSchema['~standard'] },
})

export const getApiV2MonitorHealthHandler = defineHandler({
  response: { '~standard': HealthInfoResponseSchema['~standard'] },
})

export const getApiV2VersionHandler = defineHandler({
  response: { '~standard': VersionInfoSchema['~standard'] },
})

export const getApiV2AuthLoginHandler = defineHandler({
  query: {
    '~standard': type({
      'next?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getApiV2AuthCliMetadataHandler = defineHandler({
  response: { '~standard': CliLoginMetadataResponseSchema['~standard'] },
})

export const getApiV2AuthLogoutHandler = defineHandler({
  response: { '~standard': type('unknown')['~standard'] },
})
