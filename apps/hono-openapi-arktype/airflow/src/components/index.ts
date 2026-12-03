import { type, scope } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AppBuilderMenuItemResponseSchema = type({
  name: 'string',
  href: 'string',
  'category?': 'string | null',
  '+': 'delete',
})
  .describe('Serializer for AppBuilder Menu Item responses.')
  .configure({ ref: 'AppBuilderMenuItemResponse' })

export type AppBuilderMenuItemResponse = typeof AppBuilderMenuItemResponseSchema.infer

export const AppBuilderViewResponseSchema = type({
  'name?': 'string | null',
  'category?': 'string | null',
  'view?': 'string | null',
  'label?': 'string | null',
  '+': 'delete',
})
  .describe('Serializer for AppBuilder View responses.')
  .configure({ ref: 'AppBuilderViewResponse' })

export type AppBuilderViewResponse = typeof AppBuilderViewResponseSchema.infer

export const AssetAliasResponseSchema = type({
  id: 'number.integer',
  name: 'string',
  group: 'string',
})
  .describe('Asset alias serializer for responses.')
  .configure({ ref: 'AssetAliasResponse' })

export type AssetAliasResponse = typeof AssetAliasResponseSchema.infer

export const AssetAliasCollectionResponseSchema = type({
  asset_aliases: type(AssetAliasResponseSchema).array(),
  total_entries: 'number.integer',
})
  .describe('Asset alias collection response.')
  .configure({ ref: 'AssetAliasCollectionResponse' })

export type AssetAliasCollectionResponse = typeof AssetAliasCollectionResponseSchema.infer

export const JsonValueSchema = type('unknown').configure({ ref: 'JsonValue' })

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
})
  .describe('Dag schedule reference serializer for assets.')
  .configure({ ref: 'DagScheduleAssetReference' })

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
})
  .describe('Task outlet reference serializer for assets.')
  .configure({ ref: 'TaskOutletAssetReference' })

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
})
  .describe('Task inlet reference serializer for assets.')
  .configure({ ref: 'TaskInletAssetReference' })

export type TaskInletAssetReference = typeof TaskInletAssetReferenceSchema.infer

export const TriggerStatusSchema = type("'pending' | 'running' | 'failing' | 'orphaned'")
  .describe(
    "How a trigger is doing, worked out the same way for every kind from its row and its triggerer's heartbeat.",
  )
  .configure({ ref: 'TriggerStatus' })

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
})
  .describe('Asset watcher serializer for responses.')
  .configure({ ref: 'AssetWatcherResponse' })

export type AssetWatcherResponse = typeof AssetWatcherResponseSchema.infer

export const LastAssetEventResponseSchema = type({
  'id?': 'number.integer >= 0 | null',
  'timestamp?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
})
  .describe('Last asset event response serializer.')
  .configure({ ref: 'LastAssetEventResponse' })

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
})
  .describe('Asset serializer for responses.')
  .configure({ ref: 'AssetResponse' })

export type AssetResponse = typeof AssetResponseSchema.infer

export const AssetCollectionResponseSchema = type({
  assets: type(AssetResponseSchema).array(),
  total_entries: 'number.integer',
})
  .describe('Asset collection response.')
  .configure({ ref: 'AssetCollectionResponse' })

export type AssetCollectionResponse = typeof AssetCollectionResponseSchema.infer

export const AssetEventAccessControlSchema = type({
  'consumer_teams?': 'string[] | null',
  'allow_global?': 'boolean',
  '+': 'reject',
})
  .describe('Access control settings for asset event consumer team filtering.')
  .configure({ ref: 'AssetEventAccessControl' })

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
})
  .describe('DagRun serializer for asset responses.')
  .configure({ ref: 'DagRunAssetReference' })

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
})
  .describe('Asset event serializer for responses.')
  .configure({ ref: 'AssetEventResponse' })

export type AssetEventResponse = typeof AssetEventResponseSchema.infer

export const AssetEventCollectionResponseSchema = type({
  asset_events: type(AssetEventResponseSchema).array(),
  total_entries: 'number.integer',
})
  .describe('Asset event collection response.')
  .configure({ ref: 'AssetEventCollectionResponse' })

export type AssetEventCollectionResponse = typeof AssetEventCollectionResponseSchema.infer

export const AssetExpressionAliasInfoSchema = type({ name: 'string', group: 'string' })
  .describe('Body of an ``alias`` leaf node.')
  .configure({ ref: 'AssetExpressionAliasInfo' })

export type AssetExpressionAliasInfo = typeof AssetExpressionAliasInfoSchema.infer

export const AssetExpressionAliasSchema = type({ alias: AssetExpressionAliasInfoSchema })
  .describe('An asset alias leaf: ``{"alias": {"name": ..., "group": ...}}``.')
  .configure({ ref: 'AssetExpressionAlias' })

export type AssetExpressionAlias = typeof AssetExpressionAliasSchema.infer

export const AssetExpressionAssetInfoSchema = type({
  uri: 'string | null',
  name: 'string | null',
  group: 'string',
  'id?': 'number.integer | null',
  'hidden?': 'boolean',
})
  .describe(
    'Body of an ``asset`` leaf node.\n\n``id`` is injected by ``DagModelOperation.update_dag_asset_expression`` when the expression is\npersisted; ``BaseAsset.as_expression()`` itself only emits ``uri``/``name``/``group``. It is left\noptional so a row persisted before id-enrichment (or migrated from the pre-3.0 dataset format)\ndegrades gracefully instead of failing response validation.\n\nA leaf the caller is not authorized to read is served with ``hidden`` set and ``uri``, ``name``\nand ``id`` blanked (see ``airflow.api_fastapi.common.asset_expression``), so the shape of the\nschedule stays visible without revealing which asset it waits on.',
  )
  .configure({ ref: 'AssetExpressionAssetInfo' })

export type AssetExpressionAssetInfo = typeof AssetExpressionAssetInfoSchema.infer

export const AssetExpressionAssetSchema = type({ asset: AssetExpressionAssetInfoSchema })
  .describe('An asset leaf: ``{"asset": {"uri": ..., "name": ..., "group": ...}}``.')
  .configure({ ref: 'AssetExpressionAsset' })

export type AssetExpressionAsset = typeof AssetExpressionAssetSchema.infer

export const AssetExpressionRefSchema = type({ asset_ref: type({ '[string]': 'string' }) })
  .describe(
    'An unresolved asset reference leaf: ``{"asset_ref": {"name": ...}}`` or ``{"asset_ref": {"uri": ...}}``.',
  )
  .configure({ ref: 'AssetExpressionRef' })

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
})
  .export()
  .AssetExpressionAllSchema.configure({ ref: 'AssetExpressionAll' })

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
})
  .export()
  .AssetExpressionAnySchema.configure({ ref: 'AssetExpressionAny' })

export type AssetExpressionAny = typeof AssetExpressionAnySchema.infer

export const AssetStateStoreBodySchema = type({ value: JsonValueSchema, '+': 'reject' })
  .describe('Request body for setting an asset state store value.')
  .configure({ ref: 'AssetStateStoreBody' })

export type AssetStateStoreBody = typeof AssetStateStoreBodySchema.infer

export const AssetStateStoreWriterKindSchema = type("'task' | 'watcher' | 'api'")
  .describe(
    'Identifies what kind of writer last updated an asset state store entry.\n\n``TASK`` — written by a task via the execution API.\n``WATCHER`` — written by a ``BaseEventTrigger`` (no task instance).\n``API`` — written directly through the Core API (e.g. manual admin write).',
  )
  .configure({ ref: 'AssetStateStoreWriterKind' })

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
})
  .describe('Writer info for the last write to an asset state store entry.')
  .configure({ ref: 'AssetStateStoreLastUpdatedBy' })

export type AssetStateStoreLastUpdatedBy = typeof AssetStateStoreLastUpdatedBySchema.infer

export const AssetStateStoreResponseSchema = type({
  key: 'string',
  value: JsonValueSchema,
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'last_updated_by?': type(AssetStateStoreLastUpdatedBySchema).or('null'),
})
  .describe('A single asset state store key/value pair with metadata.')
  .configure({ ref: 'AssetStateStoreResponse' })

export type AssetStateStoreResponse = typeof AssetStateStoreResponseSchema.infer

export const AssetStateStoreCollectionResponseSchema = type({
  asset_state_store: type(AssetStateStoreResponseSchema).array(),
  total_entries: 'number.integer',
})
  .describe('All asset state store entries for an asset.')
  .configure({ ref: 'AssetStateStoreCollectionResponse' })

export type AssetStateStoreCollectionResponse = typeof AssetStateStoreCollectionResponseSchema.infer

export const AsyncConnectionTestResponseSchema = type({
  token: 'string',
  connection_id: 'string',
  state: 'string',
  'result_message?': 'string | null',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})
  .describe('Response returned when polling for the status of an enqueued connection test.')
  .configure({ ref: 'AsyncConnectionTestResponse' })

export type AsyncConnectionTestResponse = typeof AsyncConnectionTestResponseSchema.infer

export const ReprocessBehaviorSchema = type("'failed' | 'completed' | 'none'")
  .describe('Internal enum for setting reprocess behavior in a backfill.\n\n:meta private:')
  .configure({ ref: 'ReprocessBehavior' })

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
})
  .describe('Base serializer for Backfill.')
  .configure({ ref: 'BackfillResponse' })

export type BackfillResponse = typeof BackfillResponseSchema.infer

export const BackfillCollectionResponseSchema = type({
  backfills: type(BackfillResponseSchema).array(),
  total_entries: 'number.integer',
})
  .describe('Backfill Collection serializer for responses.')
  .configure({ ref: 'BackfillCollectionResponse' })

export type BackfillCollectionResponse = typeof BackfillCollectionResponseSchema.infer

export const DagRunStateSchema = type("'queued' | 'running' | 'success' | 'failed'")
  .describe(
    'All possible states that a DagRun can be in.\n\nThese are "shared" with TaskInstanceState in some parts of the code,\nso please ensure that their values always match the ones with the\nsame name in TaskInstanceState.',
  )
  .configure({ ref: 'DagRunState' })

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
})
  .describe('Serializer for a single BackfillDagRun entry with joined DagRun state.')
  .configure({ ref: 'BackfillDagRunResponse' })

export type BackfillDagRunResponse = typeof BackfillDagRunResponseSchema.infer

export const BackfillDagRunCollectionResponseSchema = type({
  backfill_dag_runs: type(BackfillDagRunResponseSchema).array(),
  total_entries: 'number.integer',
})
  .describe('BackfillDagRun Collection serializer for responses.')
  .configure({ ref: 'BackfillDagRunCollectionResponse' })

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
})
  .describe('Object used for create backfill request.')
  .configure({ ref: 'BackfillPostBody' })

export type BackfillPostBody = typeof BackfillPostBodySchema.infer

export const HealthStatusSchema = type("'healthy' | 'unhealthy'")
  .describe('Aggregate health of a component: whether it has at least one live instance.')
  .configure({ ref: 'HealthStatus' })

export type HealthStatus = typeof HealthStatusSchema.infer

export const BaseInfoResponseSchema = type({ status: type(HealthStatusSchema).or('null') })
  .describe('Base info serializer for responses.')
  .configure({ ref: 'BaseInfoResponse' })

export type BaseInfoResponse = typeof BaseInfoResponseSchema.infer

export const BulkActionNotOnExistenceSchema = type("'fail' | 'skip'")
  .describe('Bulk Action to be taken if the entity does not exist.')
  .configure({ ref: 'BulkActionNotOnExistence' })

export type BulkActionNotOnExistence = typeof BulkActionNotOnExistenceSchema.infer

export const BulkActionOnExistenceSchema = type("'fail' | 'skip' | 'overwrite'")
  .describe('Bulk Action to be taken if the entity already exists or not.')
  .configure({ ref: 'BulkActionOnExistence' })

export type BulkActionOnExistence = typeof BulkActionOnExistenceSchema.infer

export const BulkActionResponseSchema = type({
  'success?': type('string[]').describe(
    'A list of unique id/key representing successful operations.',
  ),
  'errors?': type('unknown[]').describe(
    'A list of errors encountered during the operation, each containing details about the issue.',
  ),
})
  .describe(
    'Serializer for individual bulk action responses.\n\nRepresents the outcome of a single bulk operation (create, update, or delete).\nThe response includes a list of successful keys and any errors encountered during the operation.\nThis structure helps users understand which key actions succeeded and which failed.',
  )
  .configure({ ref: 'BulkActionResponse' })

export type BulkActionResponse = typeof BulkActionResponseSchema.infer

export const DagSchedulingStateSchema = type("'active' | 'draining' | 'paused'")
  .describe('States controlling whether a Dag can create and schedule work.')
  .configure({ ref: 'DagSchedulingState' })

export type DagSchedulingState = typeof DagSchedulingStateSchema.infer

export const BulkDAGBodySchema = type({
  'is_paused?': 'boolean | null',
  'scheduling_state?': type(DagSchedulingStateSchema).or('null'),
  dag_id: 'string',
  '+': 'reject',
})
  .describe('Request body for bulk update of Dags.')
  .configure({ ref: 'BulkDAGBody' })

export type BulkDAGBody = typeof BulkDAGBodySchema.infer

export const BulkCreateActionBulkDAGBodySchema = type({
  action: type("'create'").describe('The action to be performed on the entities.'),
  entities: type(BulkDAGBodySchema).array().describe('A list of entities to be created.'),
  'action_on_existence?': BulkActionOnExistenceSchema,
  '+': 'reject',
}).configure({ ref: 'BulkCreateAction_BulkDAGBody_' })

export type BulkCreateActionBulkDAGBody = typeof BulkCreateActionBulkDAGBodySchema.infer

export const BulkUpdateActionBulkDAGBodySchema = type({
  action: type("'update'").describe('The action to be performed on the entities.'),
  entities: type(BulkDAGBodySchema).array().describe('A list of entities to be updated.'),
  'update_mask?': type('string[] | null').describe(
    'A list of field names to update for each entity.Only these fields will be applied from the request body to the database model.Any extra fields provided will be ignored.',
  ),
  'action_on_non_existence?': BulkActionNotOnExistenceSchema,
  '+': 'reject',
}).configure({ ref: 'BulkUpdateAction_BulkDAGBody_' })

export type BulkUpdateActionBulkDAGBody = typeof BulkUpdateActionBulkDAGBodySchema.infer

export const BulkDeleteActionBulkDAGBodySchema = type({
  action: type("'delete'").describe('The action to be performed on the entities.'),
  entities: type(type('string').or(BulkDAGBodySchema))
    .array()
    .describe('A list of entity id/key or entity objects to be deleted.'),
  'action_on_non_existence?': BulkActionNotOnExistenceSchema,
  '+': 'reject',
}).configure({ ref: 'BulkDeleteAction_BulkDAGBody_' })

export type BulkDeleteActionBulkDAGBody = typeof BulkDeleteActionBulkDAGBodySchema.infer

export const BulkBodyBulkDAGBodySchema = type({
  actions: type(
    type(type(BulkCreateActionBulkDAGBodySchema).or(BulkUpdateActionBulkDAGBodySchema)).or(
      BulkDeleteActionBulkDAGBodySchema,
    ),
  ).array(),
  '+': 'reject',
}).configure({ ref: 'BulkBody_BulkDAGBody_' })

export type BulkBodyBulkDAGBody = typeof BulkBodyBulkDAGBodySchema.infer

export const DagRunMutableStatesSchema = type("'queued' | 'success' | 'failed'")
  .describe('Dag Run states from which the run may be mutated (patched, deleted).')
  .configure({ ref: 'DagRunMutableStates' })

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
})
  .describe('Request body for bulk operations on Dag Runs.')
  .configure({ ref: 'BulkDAGRunBody' })

export type BulkDAGRunBody = typeof BulkDAGRunBodySchema.infer

export const BulkCreateActionBulkDAGRunBodySchema = type({
  action: type("'create'").describe('The action to be performed on the entities.'),
  entities: type(BulkDAGRunBodySchema).array().describe('A list of entities to be created.'),
  'action_on_existence?': BulkActionOnExistenceSchema,
  '+': 'reject',
}).configure({ ref: 'BulkCreateAction_BulkDAGRunBody_' })

export type BulkCreateActionBulkDAGRunBody = typeof BulkCreateActionBulkDAGRunBodySchema.infer

export const BulkUpdateActionBulkDAGRunBodySchema = type({
  action: type("'update'").describe('The action to be performed on the entities.'),
  entities: type(BulkDAGRunBodySchema).array().describe('A list of entities to be updated.'),
  'update_mask?': type('string[] | null').describe(
    'A list of field names to update for each entity.Only these fields will be applied from the request body to the database model.Any extra fields provided will be ignored.',
  ),
  'action_on_non_existence?': BulkActionNotOnExistenceSchema,
  '+': 'reject',
}).configure({ ref: 'BulkUpdateAction_BulkDAGRunBody_' })

export type BulkUpdateActionBulkDAGRunBody = typeof BulkUpdateActionBulkDAGRunBodySchema.infer

export const BulkDeleteActionBulkDAGRunBodySchema = type({
  action: type("'delete'").describe('The action to be performed on the entities.'),
  entities: type(type('string').or(BulkDAGRunBodySchema))
    .array()
    .describe('A list of entity id/key or entity objects to be deleted.'),
  'action_on_non_existence?': BulkActionNotOnExistenceSchema,
  '+': 'reject',
}).configure({ ref: 'BulkDeleteAction_BulkDAGRunBody_' })

export type BulkDeleteActionBulkDAGRunBody = typeof BulkDeleteActionBulkDAGRunBodySchema.infer

export const BulkBodyBulkDAGRunBodySchema = type({
  actions: type(
    type(type(BulkCreateActionBulkDAGRunBodySchema).or(BulkUpdateActionBulkDAGRunBodySchema)).or(
      BulkDeleteActionBulkDAGRunBodySchema,
    ),
  ).array(),
  '+': 'reject',
}).configure({ ref: 'BulkBody_BulkDAGRunBody_' })

export type BulkBodyBulkDAGRunBody = typeof BulkBodyBulkDAGRunBodySchema.infer

export const TaskInstanceStateSchema = type(
  "'removed' | 'scheduled' | 'queued' | 'running' | 'success' | 'restarting' | 'failed' | 'up_for_retry' | 'up_for_reschedule' | 'upstream_failed' | 'skipped' | 'deferred' | 'awaiting_input'",
)
  .describe(
    'All possible states that a Task Instance can be in.\n\nNote that None is also allowed, so always use this in a type hint with Optional.',
  )
  .configure({ ref: 'TaskInstanceState' })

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
})
  .describe('Request body for bulk update, and delete task instances.')
  .configure({ ref: 'BulkTaskInstanceBody' })

export type BulkTaskInstanceBody = typeof BulkTaskInstanceBodySchema.infer

export const BulkCreateActionBulkTaskInstanceBodySchema = type({
  action: type("'create'").describe('The action to be performed on the entities.'),
  entities: type(BulkTaskInstanceBodySchema).array().describe('A list of entities to be created.'),
  'action_on_existence?': BulkActionOnExistenceSchema,
  '+': 'reject',
}).configure({ ref: 'BulkCreateAction_BulkTaskInstanceBody_' })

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
}).configure({ ref: 'BulkUpdateAction_BulkTaskInstanceBody_' })

export type BulkUpdateActionBulkTaskInstanceBody =
  typeof BulkUpdateActionBulkTaskInstanceBodySchema.infer

export const BulkDeleteActionBulkTaskInstanceBodySchema = type({
  action: type("'delete'").describe('The action to be performed on the entities.'),
  entities: type(type('string').or(BulkTaskInstanceBodySchema))
    .array()
    .describe('A list of entity id/key or entity objects to be deleted.'),
  'action_on_non_existence?': BulkActionNotOnExistenceSchema,
  '+': 'reject',
}).configure({ ref: 'BulkDeleteAction_BulkTaskInstanceBody_' })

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
}).configure({ ref: 'BulkBody_BulkTaskInstanceBody_' })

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
})
  .describe('Connection Serializer for requests body.')
  .configure({ ref: 'ConnectionBody' })

export type ConnectionBody = typeof ConnectionBodySchema.infer

export const BulkCreateActionConnectionBodySchema = type({
  action: type("'create'").describe('The action to be performed on the entities.'),
  entities: type(ConnectionBodySchema).array().describe('A list of entities to be created.'),
  'action_on_existence?': BulkActionOnExistenceSchema,
  '+': 'reject',
}).configure({ ref: 'BulkCreateAction_ConnectionBody_' })

export type BulkCreateActionConnectionBody = typeof BulkCreateActionConnectionBodySchema.infer

export const BulkUpdateActionConnectionBodySchema = type({
  action: type("'update'").describe('The action to be performed on the entities.'),
  entities: type(ConnectionBodySchema).array().describe('A list of entities to be updated.'),
  'update_mask?': type('string[] | null').describe(
    'A list of field names to update for each entity.Only these fields will be applied from the request body to the database model.Any extra fields provided will be ignored.',
  ),
  'action_on_non_existence?': BulkActionNotOnExistenceSchema,
  '+': 'reject',
}).configure({ ref: 'BulkUpdateAction_ConnectionBody_' })

export type BulkUpdateActionConnectionBody = typeof BulkUpdateActionConnectionBodySchema.infer

export const BulkDeleteActionConnectionBodySchema = type({
  action: type("'delete'").describe('The action to be performed on the entities.'),
  entities: type(type('string').or(ConnectionBodySchema))
    .array()
    .describe('A list of entity id/key or entity objects to be deleted.'),
  'action_on_non_existence?': BulkActionNotOnExistenceSchema,
  '+': 'reject',
}).configure({ ref: 'BulkDeleteAction_ConnectionBody_' })

export type BulkDeleteActionConnectionBody = typeof BulkDeleteActionConnectionBodySchema.infer

export const BulkBodyConnectionBodySchema = type({
  actions: type(
    type(type(BulkCreateActionConnectionBodySchema).or(BulkUpdateActionConnectionBodySchema)).or(
      BulkDeleteActionConnectionBodySchema,
    ),
  ).array(),
  '+': 'reject',
}).configure({ ref: 'BulkBody_ConnectionBody_' })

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
})
  .describe('Pool serializer for post bodies.')
  .configure({ ref: 'PoolBody' })

export type PoolBody = typeof PoolBodySchema.infer

export const BulkCreateActionPoolBodySchema = type({
  action: type("'create'").describe('The action to be performed on the entities.'),
  entities: type(PoolBodySchema).array().describe('A list of entities to be created.'),
  'action_on_existence?': BulkActionOnExistenceSchema,
  '+': 'reject',
}).configure({ ref: 'BulkCreateAction_PoolBody_' })

export type BulkCreateActionPoolBody = typeof BulkCreateActionPoolBodySchema.infer

export const BulkUpdateActionPoolBodySchema = type({
  action: type("'update'").describe('The action to be performed on the entities.'),
  entities: type(PoolBodySchema).array().describe('A list of entities to be updated.'),
  'update_mask?': type('string[] | null').describe(
    'A list of field names to update for each entity.Only these fields will be applied from the request body to the database model.Any extra fields provided will be ignored.',
  ),
  'action_on_non_existence?': BulkActionNotOnExistenceSchema,
  '+': 'reject',
}).configure({ ref: 'BulkUpdateAction_PoolBody_' })

export type BulkUpdateActionPoolBody = typeof BulkUpdateActionPoolBodySchema.infer

export const BulkDeleteActionPoolBodySchema = type({
  action: type("'delete'").describe('The action to be performed on the entities.'),
  entities: type(type('string').or(PoolBodySchema))
    .array()
    .describe('A list of entity id/key or entity objects to be deleted.'),
  'action_on_non_existence?': BulkActionNotOnExistenceSchema,
  '+': 'reject',
}).configure({ ref: 'BulkDeleteAction_PoolBody_' })

export type BulkDeleteActionPoolBody = typeof BulkDeleteActionPoolBodySchema.infer

export const BulkBodyPoolBodySchema = type({
  actions: type(
    type(type(BulkCreateActionPoolBodySchema).or(BulkUpdateActionPoolBodySchema)).or(
      BulkDeleteActionPoolBodySchema,
    ),
  ).array(),
  '+': 'reject',
}).configure({ ref: 'BulkBody_PoolBody_' })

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
})
  .describe('Variable serializer for bodies.')
  .configure({ ref: 'VariableBody' })

export type VariableBody = typeof VariableBodySchema.infer

export const BulkCreateActionVariableBodySchema = type({
  action: type("'create'").describe('The action to be performed on the entities.'),
  entities: type(VariableBodySchema).array().describe('A list of entities to be created.'),
  'action_on_existence?': BulkActionOnExistenceSchema,
  '+': 'reject',
}).configure({ ref: 'BulkCreateAction_VariableBody_' })

export type BulkCreateActionVariableBody = typeof BulkCreateActionVariableBodySchema.infer

export const BulkUpdateActionVariableBodySchema = type({
  action: type("'update'").describe('The action to be performed on the entities.'),
  entities: type(VariableBodySchema).array().describe('A list of entities to be updated.'),
  'update_mask?': type('string[] | null').describe(
    'A list of field names to update for each entity.Only these fields will be applied from the request body to the database model.Any extra fields provided will be ignored.',
  ),
  'action_on_non_existence?': BulkActionNotOnExistenceSchema,
  '+': 'reject',
}).configure({ ref: 'BulkUpdateAction_VariableBody_' })

export type BulkUpdateActionVariableBody = typeof BulkUpdateActionVariableBodySchema.infer

export const BulkDeleteActionVariableBodySchema = type({
  action: type("'delete'").describe('The action to be performed on the entities.'),
  entities: type(type('string').or(VariableBodySchema))
    .array()
    .describe('A list of entity id/key or entity objects to be deleted.'),
  'action_on_non_existence?': BulkActionNotOnExistenceSchema,
  '+': 'reject',
}).configure({ ref: 'BulkDeleteAction_VariableBody_' })

export type BulkDeleteActionVariableBody = typeof BulkDeleteActionVariableBodySchema.infer

export const BulkBodyVariableBodySchema = type({
  actions: type(
    type(type(BulkCreateActionVariableBodySchema).or(BulkUpdateActionVariableBodySchema)).or(
      BulkDeleteActionVariableBodySchema,
    ),
  ).array(),
  '+': 'reject',
}).configure({ ref: 'BulkBody_VariableBody_' })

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
})
  .describe('Request body for the bulk clear Dag Runs endpoint.')
  .configure({ ref: 'BulkDAGRunClearBody' })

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
})
  .describe(
    'Serializer for responses to bulk entity operations.\n\nThis represents the results of create, update, and delete actions performed on entity in bulk.\nEach action (if requested) is represented as a field containing details about successful keys and any encountered errors.\nFields are populated in the response only if the respective action was part of the request, else are set None.',
  )
  .configure({ ref: 'BulkResponse' })

export type BulkResponse = typeof BulkResponseSchema.infer

export const CallbackStateSchema = type(
  "'scheduled' | 'pending' | 'queued' | 'running' | 'success' | 'failed'",
)
  .describe('All possible states of callbacks.')
  .configure({ ref: 'CallbackState' })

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
})
  .describe(
    'Request body for the clearPartitions endpoint (column-reset: set partition fields to None).',
  )
  .configure({ ref: 'ClearPartitionsBody' })

export type ClearPartitionsBody = typeof ClearPartitionsBodySchema.infer

export const ClearPartitionsResponseSchema = type({
  dag_runs_cleared: 'number.integer',
  task_instances_cleared: 'number.integer',
  dry_run: 'boolean',
})
  .describe('Response for the clearPartitions endpoint.')
  .configure({ ref: 'ClearPartitionsResponse' })

export type ClearPartitionsResponse = typeof ClearPartitionsResponseSchema.infer

export const LoopIterationResponseSchema = type({
  loop_id: 'string',
  iteration: type('number.integer >= 1').describe(
    'Position in the enclosing loop, counting from one.',
  ),
})
  .describe("A task execution's position in an enclosing loop.")
  .configure({ ref: 'LoopIterationResponse' })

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
})
  .describe('Trigger serializer for responses.')
  .configure({ ref: 'TriggerResponse' })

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
})
  .describe('Job serializer for responses.')
  .configure({ ref: 'JobResponse' })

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
})
  .describe('Dag Version serializer for responses.')
  .configure({ ref: 'DagVersionResponse' })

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
})
  .describe('TaskInstance serializer for responses.')
  .configure({ ref: 'TaskInstanceResponse' })

export type TaskInstanceResponse = typeof TaskInstanceResponseSchema.infer

export const NewTaskResponseSchema = type({ task_id: 'string', task_display_name: 'string' })
  .describe("Lightweight response for new tasks that don't have TaskInstances yet.")
  .configure({ ref: 'NewTaskResponse' })

export type NewTaskResponse = typeof NewTaskResponseSchema.infer

export const ClearTaskInstanceCollectionResponseSchema = type({
  task_instances: type(type(TaskInstanceResponseSchema).or(NewTaskResponseSchema)).array(),
  total_entries: 'number.integer',
})
  .describe(
    'Response for clear dag run dry run, which may contain new tasks without full TaskInstance data.',
  )
  .configure({ ref: 'ClearTaskInstanceCollectionResponse' })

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
})
  .describe('Request body for Clear Task Instances endpoint.')
  .configure({ ref: 'ClearTaskInstancesBody' })

export type ClearTaskInstancesBody = typeof ClearTaskInstancesBodySchema.infer

export const CliLoginMetadataResponseSchema = type({
  grant_types_supported: 'string[]',
  code_challenge_methods_supported: 'string[]',
  authorization_endpoint: 'string | null',
  device_authorization_endpoint: 'string | null',
  token_endpoint: 'string | null',
})
  .describe('Login methods the auth manager offers to command-line clients, named as in RFC 8414.')
  .configure({ ref: 'CliLoginMetadataResponse' })

export type CliLoginMetadataResponse = typeof CliLoginMetadataResponseSchema.infer

export const ConfigOptionSchema = type({
  key: 'string',
  value: type('string').or(type(['string', 'string'])),
})
  .describe('Config option.')
  .configure({ ref: 'ConfigOption' })

export type ConfigOption = typeof ConfigOptionSchema.infer

export const ConfigSectionSchema = type({
  name: 'string',
  options: type(ConfigOptionSchema).array(),
})
  .describe('Config Section Schema.')
  .configure({ ref: 'ConfigSection' })

export type ConfigSection = typeof ConfigSectionSchema.infer

export const ConfigSchema = type({ sections: type(ConfigSectionSchema).array() })
  .describe('List of config sections with their options.')
  .configure({ ref: 'Config' })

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
})
  .describe('Connection serializer for responses.')
  .configure({ ref: 'ConnectionResponse' })

export type ConnectionResponse = typeof ConnectionResponseSchema.infer

export const ConnectionCollectionResponseSchema = type({
  connections: type(ConnectionResponseSchema).array(),
  total_entries: 'number.integer',
})
  .describe('Connection Collection serializer for responses.')
  .configure({ ref: 'ConnectionCollectionResponse' })

export type ConnectionCollectionResponse = typeof ConnectionCollectionResponseSchema.infer

export const ConnectionTestQueuedResponseSchema = type({
  token: 'string',
  connection_id: 'string',
  state: 'string',
})
  .describe('Response returned when a connection test has been enqueued for worker execution.')
  .configure({ ref: 'ConnectionTestQueuedResponse' })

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
})
  .describe(
    'Request body for enqueueing a connection test on a worker.\n\nInherits ``connection_id`` pattern, ``extra`` JSON validation, and\n``team_name`` handling from ``ConnectionBody`` so tested connections share\nthe same input contract as persisted ones.',
  )
  .configure({ ref: 'ConnectionTestRequestBody' })

export type ConnectionTestRequestBody = typeof ConnectionTestRequestBodySchema.infer

export const ConnectionTestResponseSchema = type({ status: 'boolean', message: 'string' })
  .describe('Connection Test serializer for synchronous test responses.')
  .configure({ ref: 'ConnectionTestResponse' })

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
})
  .describe('Create asset events request.')
  .configure({ ref: 'CreateAssetEventsBody' })

export type CreateAssetEventsBody = typeof CreateAssetEventsBodySchema.infer

export const DagTagResponseSchema = type({
  name: 'string',
  dag_id: 'string',
  dag_display_name: 'string',
})
  .describe('Dag Tag serializer for responses.')
  .configure({ ref: 'DagTagResponse' })

export type DagTagResponse = typeof DagTagResponseSchema.infer

export const DagRunTypeSchema = type(
  "'backfill' | 'scheduled' | 'manual' | 'operator_triggered' | 'asset_triggered' | 'asset_materialization'",
)
  .describe('Class with DagRun types.')
  .configure({ ref: 'DagRunType' })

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
})
  .describe('Dag serializer for responses.')
  .configure({ ref: 'DAGResponse' })

export type DAGResponse = typeof DAGResponseSchema.infer

export const DAGCollectionResponseSchema = type({
  dags: type(DAGResponseSchema).array(),
  total_entries: 'number.integer',
})
  .describe('Dag Collection serializer for responses.')
  .configure({ ref: 'DAGCollectionResponse' })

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
})
  .describe('Specific serializer for Dag Details responses.')
  .configure({ ref: 'DAGDetailsResponse' })

export type DAGDetailsResponse = typeof DAGDetailsResponseSchema.infer

export const DAGPatchBodySchema = type({
  'is_paused?': 'boolean | null',
  'scheduling_state?': type(DagSchedulingStateSchema).or('null'),
  '+': 'reject',
})
  .describe('Dag Serializer for updatable bodies.')
  .configure({ ref: 'DAGPatchBody' })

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
})
  .describe('Dag Run serializer for clear endpoint body.')
  .configure({ ref: 'DAGRunClearBody' })

export type DAGRunClearBody = typeof DAGRunClearBodySchema.infer

export const DagRunTriggeredByTypeSchema = type(
  "'cli' | 'operator' | 'rest_api' | 'ui' | 'test' | 'timetable' | 'asset' | 'backfill'",
)
  .describe('Class with TriggeredBy types for DagRun.')
  .configure({ ref: 'DagRunTriggeredByType' })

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
})
  .describe('Dag Run serializer for responses.')
  .configure({ ref: 'DAGRunResponse' })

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
})
  .describe(
    'Dag Run collection response supporting both offset and cursor pagination.\n\nA single flat model is used instead of a discriminated union\n(``Annotated[Offset | Cursor, Field(discriminator=...)]``) because\nthe OpenAPI ``oneOf`` + ``discriminator`` construct is not handled\ncorrectly by ``@hey-api/openapi-ts`` / ``@7nohe/openapi-react-query-codegen``:\nreturn types degrade to ``unknown`` in JSDoc and can produce\nincorrect TypeScript types (see hey-api/openapi-ts#1613, #3270).',
  )
  .configure({ ref: 'DAGRunCollectionResponse' })

export type DAGRunCollectionResponse = typeof DAGRunCollectionResponseSchema.infer

export const DAGRunPatchBodySchema = type({
  'state?': type(DagRunMutableStatesSchema).or('null'),
  'note?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
    ),
  ).or('null'),
  '+': 'reject',
})
  .describe('Dag Run Serializer for PATCH requests.')
  .configure({ ref: 'DAGRunPatchBody' })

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
})
  .describe('List Dag Runs body for batch endpoint.')
  .configure({ ref: 'DAGRunsBatchBody' })

export type DAGRunsBatchBody = typeof DAGRunsBatchBodySchema.infer

export const DAGSourceResponseSchema = type({
  content: 'string | null',
  dag_id: 'string',
  version_number: 'number.integer | null',
  dag_display_name: 'string',
  'language?': 'string | null',
})
  .describe('Dag Source serializer for responses.')
  .configure({ ref: 'DAGSourceResponse' })

export type DAGSourceResponse = typeof DAGSourceResponseSchema.infer

export const DAGTagCollectionResponseSchema = type({
  tags: 'string[]',
  total_entries: 'number.integer',
})
  .describe('Dag Tags Collection serializer for responses.')
  .configure({ ref: 'DAGTagCollectionResponse' })

export type DAGTagCollectionResponse = typeof DAGTagCollectionResponseSchema.infer

export const DAGVersionCollectionResponseSchema = type({
  dag_versions: type(DagVersionResponseSchema).array(),
  total_entries: 'number.integer',
})
  .describe('Dag Version Collection serializer for responses.')
  .configure({ ref: 'DAGVersionCollectionResponse' })

export type DAGVersionCollectionResponse = typeof DAGVersionCollectionResponseSchema.infer

export const DagWarningTypeSchema = type(
  "'asset conflict' | 'asset partition pending' | 'duplicate dag id' | 'non-existent pool' | 'runtime varying value' | 'task group cycle'",
)
  .describe(
    'Enum for DAG warning types.\n\nThis is the set of allowable values for the ``warning_type`` field\nin the DagWarning model.',
  )
  .configure({ ref: 'DagWarningType' })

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
})
  .describe('Dag Warning serializer for responses.')
  .configure({ ref: 'DAGWarningResponse' })

export type DAGWarningResponse = typeof DAGWarningResponseSchema.infer

export const DAGWarningCollectionResponseSchema = type({
  dag_warnings: type(DAGWarningResponseSchema).array(),
  total_entries: 'number.integer',
})
  .describe('Dag warning collection serializer for responses.')
  .configure({ ref: 'DAGWarningCollectionResponse' })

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
})
  .describe('Dag bundle serializer for responses.')
  .configure({ ref: 'DagBundleResponse' })

export type DagBundleResponse = typeof DagBundleResponseSchema.infer

export const DagBundleCollectionResponseSchema = type({
  dag_bundles: type(DagBundleResponseSchema).array(),
  total_entries: 'number.integer',
})
  .describe('Dag bundle collection response.')
  .configure({ ref: 'DagBundleCollectionResponse' })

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
})
  .describe('Dag bundle serializer for the single-bundle response.')
  .configure({ ref: 'DagBundleDetailResponse' })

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
})
  .describe('A file in a Dag bundle, as the Dag processor last saw it.')
  .configure({ ref: 'DagBundleFileResponse' })

export type DagBundleFileResponse = typeof DagBundleFileResponseSchema.infer

export const DagBundleFileCollectionResponseSchema = type({
  dag_bundle_files: type(DagBundleFileResponseSchema).array(),
  total_entries: 'number.integer',
})
  .describe('Dag bundle file collection response.')
  .configure({ ref: 'DagBundleFileCollectionResponse' })

export type DagBundleFileCollectionResponse = typeof DagBundleFileCollectionResponseSchema.infer

export const DetailedHealthStatusSchema = type("'healthy' | 'degraded' | 'down'")
  .describe("How much of a component's work has a live instance covering it.")
  .configure({ ref: 'DetailedHealthStatus' })

export type DetailedHealthStatus = typeof DetailedHealthStatusSchema.infer

export const DagProcessorInstanceInfoResponseSchema = type({
  hostname: 'string | null',
  latest_dag_processor_heartbeat: 'string | null',
  bundle_names: 'string[] | null',
})
  .describe('Dag processor instance info serializer for responses.')
  .configure({ ref: 'DagProcessorInstanceInfoResponse' })

export type DagProcessorInstanceInfoResponse = typeof DagProcessorInstanceInfoResponseSchema.infer

export const DagProcessorInfoResponseSchema = type({
  status: type(HealthStatusSchema).or('null'),
  latest_dag_processor_heartbeat: 'string | null',
  detailed_status: type(DetailedHealthStatusSchema).or('null'),
  'instances?': type(type(DagProcessorInstanceInfoResponseSchema).array()).or('null'),
})
  .describe('DagProcessor info serializer for responses.')
  .configure({ ref: 'DagProcessorInfoResponse' })

export type DagProcessorInfoResponse = typeof DagProcessorInfoResponseSchema.infer

export const DagStatsStateResponseSchema = type({
  state: DagRunStateSchema,
  count: 'number.integer',
})
  .describe('DagStatsState serializer for responses.')
  .configure({ ref: 'DagStatsStateResponse' })

export type DagStatsStateResponse = typeof DagStatsStateResponseSchema.infer

export const DagStatsResponseSchema = type({
  dag_id: 'string',
  dag_display_name: 'string',
  stats: type(DagStatsStateResponseSchema).array(),
})
  .describe('Dag Stats serializer for responses.')
  .configure({ ref: 'DagStatsResponse' })

export type DagStatsResponse = typeof DagStatsResponseSchema.infer

export const DagStatsCollectionResponseSchema = type({
  dags: type(DagStatsResponseSchema).array(),
  total_entries: 'number.integer',
})
  .describe('Dag Stats Collection serializer for responses.')
  .configure({ ref: 'DagStatsCollectionResponse' })

export type DagStatsCollectionResponse = typeof DagStatsCollectionResponseSchema.infer

export const DagVersionDiffCategorySchema = type(
  "'asset' | 'authorization' | 'callback' | 'deadline' | 'dependency' | 'metadata' | 'param' | 'provenance' | 'schedule' | 'task' | 'unknown'",
)
  .describe('What part of a Dag a difference belongs to. Mirrors ``DiffCategory``.')
  .configure({ ref: 'DagVersionDiffCategory' })

export type DagVersionDiffCategory = typeof DagVersionDiffCategorySchema.infer

export const DagVersionDiffOperationSchema = type("'added' | 'removed' | 'changed'")
  .describe('How a difference presents at its path.')
  .configure({ ref: 'DagVersionDiffOperation' })

export type DagVersionDiffOperation = typeof DagVersionDiffOperationSchema.infer

export const DagVersionDiffImpactSchema = type(
  "'authorization' | 'execution' | 'metadata' | 'provenance' | 'unknown'",
)
  .describe('What a difference affects. Mirrors ``DiffImpact``.')
  .configure({ ref: 'DagVersionDiffImpact' })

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
})
  .describe('One structural difference between two stored Dag versions.')
  .configure({ ref: 'DagVersionDiffChangeResponse' })

export type DagVersionDiffChangeResponse = typeof DagVersionDiffChangeResponseSchema.infer

export const DagVersionDiffModeSchema = type("'observed_state' | 'unavailable'")
  .describe('Whether a comparison could be made at all.')
  .configure({ ref: 'DagVersionDiffMode' })

export type DagVersionDiffMode = typeof DagVersionDiffModeSchema.infer

export const DagVersionDiffSerializerVersionsSchema = type({
  base: 'number.integer | null',
  target: 'number.integer | null',
})
  .describe(
    'Which Dag serializer format each compared version was stored under.\n\nUnrelated to ``diff_schema_version``, which versions this payload rather than the\nserialized Dags it describes.',
  )
  .configure({ ref: 'DagVersionDiffSerializerVersions' })

export type DagVersionDiffSerializerVersions = typeof DagVersionDiffSerializerVersionsSchema.infer

export const DagVersionDiffValuesStatusSchema = type("'available' | 'unavailable'")
  .describe('Whether values were disclosed. Mirrors ``ValuesStatus``.')
  .configure({ ref: 'DagVersionDiffValuesStatus' })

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
})
  .describe('Observed-state difference between two stored Dag versions.')
  .configure({ ref: 'DagVersionDiffResponse' })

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
})
  .describe('Backfill serializer for responses in dry-run mode.')
  .configure({ ref: 'DryRunBackfillResponse' })

export type DryRunBackfillResponse = typeof DryRunBackfillResponseSchema.infer

export const DryRunBackfillCollectionResponseSchema = type({
  backfills: type(DryRunBackfillResponseSchema).array(),
  total_entries: 'number.integer',
})
  .describe('Backfill collection serializer for responses in dry-run mode.')
  .configure({ ref: 'DryRunBackfillCollectionResponse' })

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
})
  .describe('Event Log Response.')
  .configure({ ref: 'EventLogResponse' })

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
})
  .describe('Event Log collection response supporting both offset and cursor pagination.')
  .configure({ ref: 'EventLogCollectionResponse' })

export type EventLogCollectionResponse = typeof EventLogCollectionResponseSchema.infer

export const HealthCheckResultSchema = type("'healthy' | 'unhealthy' | 'unknown'")
  .describe(
    'Explicit outcome of a component\'s own last health check.\n\nSeparate from whether the Job row itself is alive: a row can be alive (recent heartbeat) while\nthis stays UNKNOWN because the check hasn\'t completed yet, raised, or was never implemented.\nCollapsing all of that into "no heartbeat means unhealthy" makes a real failure indistinguishable\nfrom "never checked" or "check is hanging", which is why this is a value of its own rather than\nbeing inferred from heartbeat recency.',
  )
  .configure({ ref: 'HealthCheckResult' })

export type HealthCheckResult = typeof HealthCheckResultSchema.infer

export const ExecutorInstanceInfoResponseSchema = type({
  hostname: 'string | null',
  executor: 'string | null',
  latest_executor_heartbeat: 'string | null',
  team_names: 'string[]',
  health_check_result: type(HealthCheckResultSchema).or('null'),
})
  .describe('Executor instance info serializer for responses.')
  .configure({ ref: 'ExecutorInstanceInfoResponse' })

export type ExecutorInstanceInfoResponse = typeof ExecutorInstanceInfoResponseSchema.infer

export const ExecutorInfoResponseSchema = type({
  status: type(HealthStatusSchema).or('null'),
  latest_executor_heartbeat: 'string | null',
  detailed_status: type(DetailedHealthStatusSchema).or('null'),
  'instances?': type(type(ExecutorInstanceInfoResponseSchema).array()).or('null'),
})
  .describe('Executor info serializer for responses.')
  .configure({ ref: 'ExecutorInfoResponse' })

export type ExecutorInfoResponse = typeof ExecutorInfoResponseSchema.infer

export const ExternalLogUrlResponseSchema = type({ url: 'string' })
  .describe('Response for the external log URL endpoint.')
  .configure({ ref: 'ExternalLogUrlResponse' })

export type ExternalLogUrlResponse = typeof ExternalLogUrlResponseSchema.infer

export const PluginAppliesToResponseSchema = type({ '[string]': 'string[]' })
  .describe(
    'Serializer for the optional scoping criteria of a UI plugin.\n\nAn open map of dotted field path to the values that path may take -- not a closed set of\ncriteria. ``{"state": ["failed"], "dag.tags.name": ["ml"]}`` scopes to failed entities of\nml-tagged Dags. An unqualified path is rooted at the entity the ``destination`` is about;\na path may instead name a related record (``dag``, ``dag_run``, ``task``, ``task_instance``)\nas its first segment. Matching is equality against the listed values, OR within a path and\nAND across paths, and is evaluated client-side.',
  )
  .configure({ ref: 'PluginAppliesToResponse' })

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
})
  .describe('Serializer for External View Plugin responses.')
  .configure({ ref: 'ExternalViewResponse' })

export type ExternalViewResponse = typeof ExternalViewResponseSchema.infer

export const ExtraLinkCollectionResponseSchema = type({
  extra_links: type({ '[string]': 'string | null' }),
  total_entries: 'number.integer',
})
  .describe('Extra Links Response.')
  .configure({ ref: 'ExtraLinkCollectionResponse' })

export type ExtraLinkCollectionResponse = typeof ExtraLinkCollectionResponseSchema.infer

export const FastAPIAppResponseSchema = type({
  app: 'string',
  url_prefix: 'string',
  name: 'string',
  '+': 'delete',
})
  .describe('Serializer for Plugin FastAPI App responses.')
  .configure({ ref: 'FastAPIAppResponse' })

export type FastAPIAppResponse = typeof FastAPIAppResponseSchema.infer

export const FastAPIRootMiddlewareResponseSchema = type({
  middleware: 'string',
  name: 'string',
  '+': 'delete',
})
  .describe('Serializer for Plugin FastAPI root middleware responses.')
  .configure({ ref: 'FastAPIRootMiddlewareResponse' })

export type FastAPIRootMiddlewareResponse = typeof FastAPIRootMiddlewareResponseSchema.infer

export const HITLUserSchema = type({ id: 'string', name: 'string' })
  .describe('Schema for a Human-in-the-loop users.')
  .configure({ ref: 'HITLUser' })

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
})
  .describe('Schema for Human-in-the-loop detail.')
  .configure({ ref: 'HITLDetail' })

export type HITLDetail = typeof HITLDetailSchema.infer

export const HITLDetailCollectionSchema = type({
  hitl_details: type(HITLDetailSchema).array(),
  total_entries: 'number.integer',
})
  .describe('Schema for a collection of Human-in-the-loop details.')
  .configure({ ref: 'HITLDetailCollection' })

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
})
  .describe('TaskInstanceHistory serializer for responses.')
  .configure({ ref: 'TaskInstanceHistoryResponse' })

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
})
  .describe('Schema for Human-in-the-loop detail history.')
  .configure({ ref: 'HITLDetailHistory' })

export type HITLDetailHistory = typeof HITLDetailHistorySchema.infer

export const HITLDetailResponseSchema = type({
  responded_by: HITLUserSchema,
  responded_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  chosen_options: type('string[]').and(type('unknown[] >= 1')),
  'params_input?': 'unknown',
})
  .describe('Response of updating a Human-in-the-loop detail.')
  .configure({ ref: 'HITLDetailResponse' })

export type HITLDetailResponse = typeof HITLDetailResponseSchema.infer

export const HTTPExceptionResponseSchema = type({ detail: 'string | unknown' })
  .describe('HTTPException Model used for error response.')
  .configure({ ref: 'HTTPExceptionResponse' })

export type HTTPExceptionResponse = typeof HTTPExceptionResponseSchema.infer

export const ValidationErrorSchema = type({
  loc: type('string | number.integer').array(),
  msg: 'string',
  type: 'string',
  'input?': 'unknown',
  'ctx?': type({}),
}).configure({ ref: 'ValidationError' })

export type ValidationError = typeof ValidationErrorSchema.infer

export const HTTPValidationErrorSchema = type({
  'detail?': type(ValidationErrorSchema).array(),
}).configure({ ref: 'HTTPValidationError' })

export type HTTPValidationError = typeof HTTPValidationErrorSchema.infer

export const SchedulerInstanceInfoResponseSchema = type({
  hostname: 'string | null',
  latest_scheduler_heartbeat: 'string | null',
})
  .describe('Scheduler instance info serializer for responses.')
  .configure({ ref: 'SchedulerInstanceInfoResponse' })

export type SchedulerInstanceInfoResponse = typeof SchedulerInstanceInfoResponseSchema.infer

export const SchedulerInfoResponseSchema = type({
  status: type(HealthStatusSchema).or('null'),
  latest_scheduler_heartbeat: 'string | null',
  detailed_status: type(DetailedHealthStatusSchema).or('null'),
  'instances?': type(type(SchedulerInstanceInfoResponseSchema).array()).or('null'),
})
  .describe('Scheduler info serializer for responses.')
  .configure({ ref: 'SchedulerInfoResponse' })

export type SchedulerInfoResponse = typeof SchedulerInfoResponseSchema.infer

export const TriggererInstanceInfoResponseSchema = type({
  hostname: 'string | null',
  latest_triggerer_heartbeat: 'string | null',
  team_names: 'string[]',
})
  .describe('Triggerer instance info serializer for responses.')
  .configure({ ref: 'TriggererInstanceInfoResponse' })

export type TriggererInstanceInfoResponse = typeof TriggererInstanceInfoResponseSchema.infer

export const TriggererInfoResponseSchema = type({
  status: type(HealthStatusSchema).or('null'),
  latest_triggerer_heartbeat: 'string | null',
  detailed_status: type(DetailedHealthStatusSchema).or('null'),
  'instances?': type(type(TriggererInstanceInfoResponseSchema).array()).or('null'),
})
  .describe('Triggerer info serializer for responses.')
  .configure({ ref: 'TriggererInfoResponse' })

export type TriggererInfoResponse = typeof TriggererInfoResponseSchema.infer

export const HealthInfoResponseSchema = type({
  metadatabase: BaseInfoResponseSchema,
  scheduler: SchedulerInfoResponseSchema,
  triggerer: TriggererInfoResponseSchema,
  'dag_processor?': type(DagProcessorInfoResponseSchema).or('null'),
  'executor?': type(ExecutorInfoResponseSchema).or('null'),
})
  .describe('Health serializer for responses.')
  .configure({ ref: 'HealthInfoResponse' })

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
})
  .describe('Import Error Response.')
  .configure({ ref: 'ImportErrorResponse' })

export type ImportErrorResponse = typeof ImportErrorResponseSchema.infer

export const ImportErrorCollectionResponseSchema = type({
  import_errors: type(ImportErrorResponseSchema).array(),
  total_entries: 'number.integer',
})
  .describe('Import Error Collection Response.')
  .configure({ ref: 'ImportErrorCollectionResponse' })

export type ImportErrorCollectionResponse = typeof ImportErrorCollectionResponseSchema.infer

export const JobCollectionResponseSchema = type({
  jobs: type(JobResponseSchema).array(),
  total_entries: 'number.integer',
})
  .describe('Job Collection Response.')
  .configure({ ref: 'JobCollectionResponse' })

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
})
  .describe('Materialize asset request.')
  .configure({ ref: 'MaterializeAssetBody' })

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
})
  .describe('Request body for patching task instance state.')
  .configure({ ref: 'PatchTaskInstanceBody' })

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
})
  .describe('Serializer for React App Plugin responses.')
  .configure({ ref: 'ReactAppResponse' })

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
})
  .describe('Serializer for a UI action that opens a URL.')
  .configure({ ref: 'PluginLinkActionResponse' })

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
})
  .describe('Serializer for a UI action that mounts a React component behind a button.')
  .configure({ ref: 'PluginReactActionResponse' })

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
})
  .describe('Plugin serializer.')
  .configure({ ref: 'PluginResponse' })

export type PluginResponse = typeof PluginResponseSchema.infer

export const PluginCollectionResponseSchema = type({
  plugins: type(PluginResponseSchema).array(),
  total_entries: 'number.integer',
})
  .describe('Plugin Collection serializer.')
  .configure({ ref: 'PluginCollectionResponse' })

export type PluginCollectionResponse = typeof PluginCollectionResponseSchema.infer

export const PluginImportErrorResponseSchema = type({ source: 'string', error: 'string' })
  .describe('Plugin Import Error serializer for responses.')
  .configure({ ref: 'PluginImportErrorResponse' })

export type PluginImportErrorResponse = typeof PluginImportErrorResponseSchema.infer

export const PluginImportErrorCollectionResponseSchema = type({
  import_errors: type(PluginImportErrorResponseSchema).array(),
  total_entries: 'number.integer',
})
  .describe('Plugin Import Error Collection serializer.')
  .configure({ ref: 'PluginImportErrorCollectionResponse' })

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
})
  .describe('Pool serializer for responses.')
  .configure({ ref: 'PoolResponse' })

export type PoolResponse = typeof PoolResponseSchema.infer

export const PoolCollectionResponseSchema = type({
  pools: type(PoolResponseSchema).array(),
  total_entries: 'number.integer',
})
  .describe('Pool Collection serializer for responses.')
  .configure({ ref: 'PoolCollectionResponse' })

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
})
  .describe('Pool serializer for patch bodies.')
  .configure({ ref: 'PoolPatchBody' })

export type PoolPatchBody = typeof PoolPatchBodySchema.infer

export const ProviderAssetUriInfoSchema = type({
  schemes: 'string[]',
  'handler?': 'string | null',
  'factory?': 'string | null',
  'to_openlineage_converter?': 'string | null',
})
  .describe('Asset URI scheme handling provided by a provider.')
  .configure({ ref: 'ProviderAssetUriInfo' })

export type ProviderAssetUriInfo = typeof ProviderAssetUriInfoSchema.infer

export const ProviderResponseSchema = type({
  package_name: 'string',
  description: 'string',
  version: 'string',
  documentation_url: 'string | null',
})
  .describe('Provider serializer for responses.')
  .configure({ ref: 'ProviderResponse' })

export type ProviderResponse = typeof ProviderResponseSchema.infer

export const ProviderCollectionResponseSchema = type({
  providers: type(ProviderResponseSchema).array(),
  total_entries: 'number.integer',
})
  .describe('Provider Collection serializer for responses.')
  .configure({ ref: 'ProviderCollectionResponse' })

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
})
  .describe('Configuration option contributed by a provider.')
  .configure({ ref: 'ProviderConfigOptionInfo' })

export type ProviderConfigOptionInfo = typeof ProviderConfigOptionInfoSchema.infer

export const ProviderConfigSectionInfoSchema = type({
  'description?': 'string | null',
  'options?': type({ '[string]': ProviderConfigOptionInfoSchema }),
})
  .describe('Configuration section contributed by a provider.')
  .configure({ ref: 'ProviderConfigSectionInfo' })

export type ProviderConfigSectionInfo = typeof ProviderConfigSectionInfoSchema.infer

export const ProviderConnectionFieldInfoSchema = type({
  label: 'string',
  'description?': 'string | null',
  schema: 'unknown',
})
  .describe('Custom connection field a connection type stores in ``Connection.extra``.')
  .configure({ ref: 'ProviderConnectionFieldInfo' })

export type ProviderConnectionFieldInfo = typeof ProviderConnectionFieldInfoSchema.infer

export const ProviderConnectionUiFieldBehaviourInfoSchema = type({
  'hidden_fields?': 'string[] | null',
  'relabeling?': type(type({ '[string]': 'string' })).or('null'),
  'placeholders?': type(type({ '[string]': 'string' })).or('null'),
})
  .describe('Customizations a connection type applies to the standard connection form fields.')
  .configure({ ref: 'ProviderConnectionUiFieldBehaviourInfo' })

export type ProviderConnectionUiFieldBehaviourInfo =
  typeof ProviderConnectionUiFieldBehaviourInfoSchema.infer

export const ProviderConnectionTypeInfoSchema = type({
  connection_type: 'string',
  hook_class_name: 'string',
  'hook_name?': 'string | null',
  'ui_field_behaviour?': type(ProviderConnectionUiFieldBehaviourInfoSchema).or('null'),
  'conn_fields?': type(type({ '[string]': ProviderConnectionFieldInfoSchema })).or('null'),
  'external_services?': 'string[] | null',
})
  .describe('Connection type provided by a provider.')
  .configure({ ref: 'ProviderConnectionTypeInfo' })

export type ProviderConnectionTypeInfo = typeof ProviderConnectionTypeInfoSchema.infer

export const ProviderIntegrationInfoSchema = type({
  integration_name: 'string',
  'external_doc_url?': 'string | null',
  'how_to_guide?': 'string[] | null',
  'logo?': 'string | null',
  'tags?': 'string[] | null',
})
  .describe('Integration provided by a provider.')
  .configure({ ref: 'ProviderIntegrationInfo' })

export type ProviderIntegrationInfo = typeof ProviderIntegrationInfoSchema.infer

export const ProviderIntegrationModulesInfoSchema = type({
  integration_name: 'string',
  python_modules: 'string[]',
})
  .describe('Python modules an integration contributes for one kind of functionality.')
  .configure({ ref: 'ProviderIntegrationModulesInfo' })

export type ProviderIntegrationModulesInfo = typeof ProviderIntegrationModulesInfoSchema.infer

export const ProviderDialectInfoSchema = type({
  'dialect_type?': 'string | null',
  'dialect_class_name?': 'string | null',
})
  .describe('SQL dialect provided by a provider.')
  .configure({ ref: 'ProviderDialectInfo' })

export type ProviderDialectInfo = typeof ProviderDialectInfoSchema.infer

export const ProviderObjectStorageProviderInfoSchema = type({
  'storage_type?': 'string | null',
  'provider_class_name?': 'string | null',
})
  .describe('DataFusion object storage provider provided by a provider.')
  .configure({ ref: 'ProviderObjectStorageProviderInfo' })

export type ProviderObjectStorageProviderInfo = typeof ProviderObjectStorageProviderInfoSchema.infer

export const ProviderTransferInfoSchema = type({
  source_integration_name: 'string',
  target_integration_name: 'string',
  python_module: 'string',
  'how_to_guide?': 'string | null',
})
  .describe('Transfer operator provided by a provider.')
  .configure({ ref: 'ProviderTransferInfo' })

export type ProviderTransferInfo = typeof ProviderTransferInfoSchema.infer

export const ProviderRemoteLoggingInfoSchema = type({ classpath: 'string', scheme: 'string' })
  .describe('Remote logging IO handler provided by a provider.')
  .configure({ ref: 'ProviderRemoteLoggingInfo' })

export type ProviderRemoteLoggingInfo = typeof ProviderRemoteLoggingInfoSchema.infer

export const ProviderTaskDecoratorInfoSchema = type({
  'name?': 'string | null',
  'class_name?': 'string | null',
})
  .describe('TaskFlow decorator provided by a provider.')
  .configure({ ref: 'ProviderTaskDecoratorInfo' })

export type ProviderTaskDecoratorInfo = typeof ProviderTaskDecoratorInfoSchema.infer

export const ProviderPluginInfoSchema = type({
  'name?': 'string | null',
  'plugin_class?': 'string | null',
})
  .describe('Plugin provided by a provider.')
  .configure({ ref: 'ProviderPluginInfo' })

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
})
  .describe('Typed provider metadata (from ``provider.yaml``) exposed by the API.')
  .configure({ ref: 'ProviderInfoResponse' })

export type ProviderInfoResponse = typeof ProviderInfoResponseSchema.infer

export const ProviderDetailsResponseSchema = type({
  package_name: 'string',
  description: 'string',
  version: 'string',
  documentation_url: 'string | null',
  provider_info: ProviderInfoResponseSchema,
})
  .describe('Detailed provider serializer for responses.')
  .configure({ ref: 'ProviderDetailsResponse' })

export type ProviderDetailsResponse = typeof ProviderDetailsResponseSchema.infer

export const QueuedEventResponseSchema = type({
  dag_id: 'string',
  asset_id: 'number.integer',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  dag_display_name: 'string',
})
  .describe('Queued Event serializer for responses..')
  .configure({ ref: 'QueuedEventResponse' })

export type QueuedEventResponse = typeof QueuedEventResponseSchema.infer

export const QueuedEventCollectionResponseSchema = type({
  queued_events: type(QueuedEventResponseSchema).array(),
  total_entries: 'number.integer',
})
  .describe('Queued Event Collection serializer for responses.')
  .configure({ ref: 'QueuedEventCollectionResponse' })

export type QueuedEventCollectionResponse = typeof QueuedEventCollectionResponseSchema.infer

export const StructuredLogMessageSchema = type({
  'timestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  event: 'string',
  '+': 'delete',
})
  .describe('An individual log message.')
  .configure({ ref: 'StructuredLogMessage' })

export type StructuredLogMessage = typeof StructuredLogMessageSchema.infer

export const TimeDeltaSchema = type({
  '__type?': 'string',
  days: 'number.integer',
  seconds: 'number.integer',
  microseconds: 'number.integer',
})
  .describe('TimeDelta can be used to interact with datetime.timedelta objects.')
  .configure({ ref: 'TimeDelta' })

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
})
  .describe('Task serializer for responses.')
  .configure({ ref: 'TaskResponse' })

export type TaskResponse = typeof TaskResponseSchema.infer

export const TaskCollectionResponseSchema = type({
  tasks: type(TaskResponseSchema).array(),
  total_entries: 'number.integer',
})
  .describe('Task collection serializer for responses.')
  .configure({ ref: 'TaskCollectionResponse' })

export type TaskCollectionResponse = typeof TaskCollectionResponseSchema.infer

export const TaskDependencyResponseSchema = type({ name: 'string', reason: 'string' })
  .describe('Task Dependency serializer for responses.')
  .configure({ ref: 'TaskDependencyResponse' })

export type TaskDependencyResponse = typeof TaskDependencyResponseSchema.infer

export const TaskDependencyCollectionResponseSchema = type({
  dependencies: type(TaskDependencyResponseSchema).array(),
})
  .describe('Task scheduling dependencies collection serializer for responses.')
  .configure({ ref: 'TaskDependencyCollectionResponse' })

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
})
  .describe(
    'Task instance collection response supporting both offset and cursor pagination.\n\nA single flat model is used instead of a discriminated union\n(``Annotated[Offset | Cursor, Field(discriminator=...)]``) because\nthe OpenAPI ``oneOf`` + ``discriminator`` construct is not handled\ncorrectly by ``@hey-api/openapi-ts`` / ``@7nohe/openapi-react-query-codegen``:\nreturn types degrade to ``unknown`` in JSDoc and can produce\nincorrect TypeScript types (see hey-api/openapi-ts#1613, #3270).',
  )
  .configure({ ref: 'TaskInstanceCollectionResponse' })

export type TaskInstanceCollectionResponse = typeof TaskInstanceCollectionResponseSchema.infer

export const TaskInstanceHistoryCollectionResponseSchema = type({
  task_instances: type(TaskInstanceHistoryResponseSchema).array(),
  total_entries: 'number.integer',
})
  .describe('TaskInstanceHistory Collection serializer for responses.')
  .configure({ ref: 'TaskInstanceHistoryCollectionResponse' })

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
})
  .describe('Task Instance body for get batch.')
  .configure({ ref: 'TaskInstancesBatchBody' })

export type TaskInstancesBatchBody = typeof TaskInstancesBatchBodySchema.infer

export const TaskInstancesLogResponseSchema = type({
  content: type(type(StructuredLogMessageSchema).array()).or('string[]'),
  continuation_token: 'string | null',
})
  .describe('Log serializer for responses.')
  .configure({ ref: 'TaskInstancesLogResponse' })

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
})
  .describe(
    'Request body for setting a task state store value.\n\n``expires_at`` controls expiry:\n\n- ``"default"``: apply the configured ``[state_store] default_retention_days``.\n- ``null``: never expire.\n- aware datetime: expire at that time.',
  )
  .configure({ ref: 'TaskStateStoreBody' })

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
})
  .describe('A single task state store key/value pair with metadata.')
  .configure({ ref: 'TaskStateStoreResponse' })

export type TaskStateStoreResponse = typeof TaskStateStoreResponseSchema.infer

export const TaskStateStoreCollectionResponseSchema = type({
  task_state_store: type(TaskStateStoreResponseSchema).array(),
  total_entries: 'number.integer',
})
  .describe('All task state store entries for a task instance.')
  .configure({ ref: 'TaskStateStoreCollectionResponse' })

export type TaskStateStoreCollectionResponse = typeof TaskStateStoreCollectionResponseSchema.infer

export const TaskStateStorePatchBodySchema = type({ value: JsonValueSchema, '+': 'reject' })
  .describe('Request body for patching only the value of an existing task state store key.')
  .configure({ ref: 'TaskStateStorePatchBody' })

export type TaskStateStorePatchBody = typeof TaskStateStorePatchBodySchema.infer

export const TriggerAssetWatcherReferenceResponseSchema = type({
  asset_id: 'number.integer',
  asset_name: 'string',
  asset_uri: 'string',
  watcher_name: 'string',
  scheduled_dag_ids: type('string[]').describe(
    "The Dags scheduled on the asset (directly or by an asset name or URI reference), which the watcher's events run; only those the caller can read.",
  ),
})
  .describe('An asset watcher a trigger serves.')
  .configure({ ref: 'TriggerAssetWatcherReferenceResponse' })

export type TriggerAssetWatcherReferenceResponse =
  typeof TriggerAssetWatcherReferenceResponseSchema.infer

export const TriggerCallbackReferenceResponseSchema = type({
  id: 'string',
  dag_id: 'string | null',
  dag_run_id: 'string | null',
  state: type(CallbackStateSchema).or('null'),
})
  .describe('The callback a trigger runs.')
  .configure({ ref: 'TriggerCallbackReferenceResponse' })

export type TriggerCallbackReferenceResponse = typeof TriggerCallbackReferenceResponseSchema.infer

export const TriggerKindSchema = type("'task' | 'callback' | 'asset_watcher'")
  .describe('What a trigger runs for, worked out from what it is used by rather than stored.')
  .configure({ ref: 'TriggerKind' })

export type TriggerKind = typeof TriggerKindSchema.infer

export const TriggerTaskInstanceReferenceResponseSchema = type({
  dag_id: 'string',
  dag_run_id: 'string',
  task_id: 'string',
  map_index: 'number.integer',
  try_number: 'number.integer',
  state: type(TaskInstanceStateSchema).or('null'),
})
  .describe('The task instance a trigger runs for.')
  .configure({ ref: 'TriggerTaskInstanceReferenceResponse' })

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
})
  .describe('A trigger, who it runs for, and how it is doing; never its kwargs.')
  .configure({ ref: 'TriggerDetailResponse' })

export type TriggerDetailResponse = typeof TriggerDetailResponseSchema.infer

export const TriggerCollectionResponseSchema = type({
  triggers: type(TriggerDetailResponseSchema).array(),
  total_entries: 'number.integer',
})
  .describe('Trigger collection response.')
  .configure({ ref: 'TriggerCollectionResponse' })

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
})
  .describe('Trigger Dag Run Serializer for POST body.')
  .configure({ ref: 'TriggerDAGRunPostBody' })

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
})
  .describe('Schema for updating the content of a Human-in-the-loop detail.')
  .configure({ ref: 'UpdateHITLDetailPayload' })

export type UpdateHITLDetailPayload = typeof UpdateHITLDetailPayloadSchema.infer

export const VariableResponseSchema = type({
  key: 'string',
  'value?': 'string | null',
  description: 'string | null',
  is_encrypted: 'boolean',
  team_name: 'string | null',
})
  .describe('Variable serializer for responses.')
  .configure({ ref: 'VariableResponse' })

export type VariableResponse = typeof VariableResponseSchema.infer

export const VariableCollectionResponseSchema = type({
  variables: type(VariableResponseSchema).array(),
  total_entries: 'number.integer',
})
  .describe('Variable Collection serializer for responses.')
  .configure({ ref: 'VariableCollectionResponse' })

export type VariableCollectionResponse = typeof VariableCollectionResponseSchema.infer

export const VersionInfoSchema = type({ version: 'string', git_version: 'string | null' })
  .describe('Version information serializer for responses.')
  .configure({ ref: 'VersionInfo' })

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
})
  .describe('Serializer for a xcom item.')
  .configure({ ref: 'XComResponse' })

export type XComResponse = typeof XComResponseSchema.infer

export const XComCollectionResponseSchema = type({
  xcom_entries: type(XComResponseSchema).array(),
  total_entries: 'number.integer',
})
  .describe('XCom Collection serializer for responses.')
  .configure({ ref: 'XComCollectionResponse' })

export type XComCollectionResponse = typeof XComCollectionResponseSchema.infer

export const XComCreateBodySchema = type({
  key: 'string',
  value: 'unknown',
  'map_index?': 'number.integer',
  'region_id?': 'string.uuid | null',
  'region_index?': 'number.integer >= -1 | null',
  '+': 'reject',
})
  .describe('Payload serializer for creating an XCom entry.')
  .configure({ ref: 'XComCreateBody' })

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
})
  .describe('XCom response serializer with native return type.')
  .configure({ ref: 'XComResponseNative' })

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
})
  .describe('XCom response serializer with string return type.')
  .configure({ ref: 'XComResponseString' })

export type XComResponseString = typeof XComResponseStringSchema.infer

export const XComUpdateBodySchema = type({
  value: 'unknown',
  'map_index?': 'number.integer',
  'region_id?': 'string.uuid | null',
  'region_index?': 'number.integer >= -1 | null',
  '+': 'reject',
})
  .describe('Payload serializer for updating an XCom entry.')
  .configure({ ref: 'XComUpdateBody' })

export type XComUpdateBody = typeof XComUpdateBodySchema.infer

export const OAuth2PasswordBearerSecurityScheme = {
  type: 'oauth2',
  description:
    'To authenticate Airflow API requests, clients must include a JWT (JSON Web Token) in the Authorization header of each request. This token is used to verify the identity of the client and ensure that they have the appropriate permissions to access the requested resources. You can use the endpoint ``POST /auth/token`` in order to generate a JWT token. Upon successful authentication, the server will issue a JWT token that contains the necessary information (such as user identity and scope) to authenticate subsequent requests. To learn more about Airflow public API authentication, please read https://airflow.apache.org/docs/apache-airflow/stable/security/api.html.',
  flows: { password: { scopes: {}, tokenUrl: '/auth/token' } },
}
export const HTTPBearerSecurityScheme = { type: 'http', scheme: 'bearer' }
