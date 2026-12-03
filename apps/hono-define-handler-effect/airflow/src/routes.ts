import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AppBuilderMenuItemResponseSchema = Schema.Struct({
  name: Schema.String,
  href: Schema.String,
  category: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
}).annotate({ description: 'Serializer for AppBuilder Menu Item responses.' })

export type AppBuilderMenuItemResponse = Schema.Schema.Type<typeof AppBuilderMenuItemResponseSchema>

export const AppBuilderViewResponseSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  category: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  view: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  label: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
}).annotate({ description: 'Serializer for AppBuilder View responses.' })

export type AppBuilderViewResponse = Schema.Schema.Type<typeof AppBuilderViewResponseSchema>

export const AssetAliasResponseSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()),
  name: Schema.String,
  group: Schema.String,
}).annotate({ description: 'Asset alias serializer for responses.' })

export type AssetAliasResponse = Schema.Schema.Type<typeof AssetAliasResponseSchema>

export const AssetAliasCollectionResponseSchema = Schema.Struct({
  asset_aliases: Schema.Array(AssetAliasResponseSchema),
  total_entries: Schema.Number.check(Schema.isInt()),
}).annotate({ description: 'Asset alias collection response.' })

export type AssetAliasCollectionResponse = Schema.Schema.Type<
  typeof AssetAliasCollectionResponseSchema
>

export const JsonValueSchema = Schema.Unknown

export type JsonValue = Schema.Schema.Type<typeof JsonValueSchema>

export const DagScheduleAssetReferenceSchema = Schema.Struct({
  dag_id: Schema.String,
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  team_name: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
}).annotate({ description: 'Dag schedule reference serializer for assets.' })

export type DagScheduleAssetReference = Schema.Schema.Type<typeof DagScheduleAssetReferenceSchema>

export const TaskOutletAssetReferenceSchema = Schema.Struct({
  dag_id: Schema.String,
  task_id: Schema.String,
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  team_name: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
}).annotate({ description: 'Task outlet reference serializer for assets.' })

export type TaskOutletAssetReference = Schema.Schema.Type<typeof TaskOutletAssetReferenceSchema>

export const TaskInletAssetReferenceSchema = Schema.Struct({
  dag_id: Schema.String,
  task_id: Schema.String,
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
}).annotate({ description: 'Task inlet reference serializer for assets.' })

export type TaskInletAssetReference = Schema.Schema.Type<typeof TaskInletAssetReferenceSchema>

export const TriggerStatusSchema = Schema.Literals([
  'pending',
  'running',
  'failing',
  'orphaned',
]).annotate({
  description:
    "How a trigger is doing, worked out the same way for every kind from its row and its triggerer's heartbeat.",
})

export type TriggerStatus = Schema.Schema.Type<typeof TriggerStatusSchema>

export const AssetWatcherResponseSchema = Schema.Struct({
  name: Schema.String,
  trigger_id: Schema.Number.check(Schema.isInt()).annotate({
    description: "The watcher's trigger; `GET /triggers/{trigger_id}` has its state.",
  }),
  created_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  status: TriggerStatusSchema.annotate({
    description: "Status of the watcher's trigger, as in `GET /triggers`.",
  }),
}).annotate({ description: 'Asset watcher serializer for responses.' })

export type AssetWatcherResponse = Schema.Schema.Type<typeof AssetWatcherResponseSchema>

export const LastAssetEventResponseSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Union([
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      Schema.Null,
    ]),
  ),
  timestamp: Schema.optionalKey(
    Schema.Union([
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      Schema.Null,
    ]),
  ),
}).annotate({ description: 'Last asset event response serializer.' })

export type LastAssetEventResponse = Schema.Schema.Type<typeof LastAssetEventResponseSchema>

export const AssetResponseSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()),
  name: Schema.String,
  uri: Schema.String,
  group: Schema.String,
  extra: Schema.optionalKey(
    Schema.Union([Schema.Record(Schema.String, JsonValueSchema), Schema.Null]),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  scheduled_dags: Schema.Array(DagScheduleAssetReferenceSchema),
  producing_tasks: Schema.Array(TaskOutletAssetReferenceSchema),
  consuming_tasks: Schema.Array(TaskInletAssetReferenceSchema),
  aliases: Schema.Array(AssetAliasResponseSchema),
  watchers: Schema.Array(AssetWatcherResponseSchema),
  last_asset_event: Schema.optionalKey(Schema.Union([LastAssetEventResponseSchema, Schema.Null])),
}).annotate({ description: 'Asset serializer for responses.' })

export type AssetResponse = Schema.Schema.Type<typeof AssetResponseSchema>

export const AssetCollectionResponseSchema = Schema.Struct({
  assets: Schema.Array(AssetResponseSchema),
  total_entries: Schema.Number.check(Schema.isInt()),
}).annotate({ description: 'Asset collection response.' })

export type AssetCollectionResponse = Schema.Schema.Type<typeof AssetCollectionResponseSchema>

export const AssetEventAccessControlSchema = Schema.StructWithRest(
  Schema.Struct({
    consumer_teams: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.Null])),
    allow_global: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['consumer_teams', 'allow_global'].includes(key)),
    ),
  )
  .annotate({ description: 'Access control settings for asset event consumer team filtering.' })

export type AssetEventAccessControl = Schema.Schema.Type<typeof AssetEventAccessControlSchema>

export const DagRunAssetReferenceSchema = Schema.Struct({
  run_id: Schema.String,
  dag_id: Schema.String,
  logical_date: Schema.Union([
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    Schema.Null,
  ]),
  start_date: Schema.Union([
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    Schema.Null,
  ]),
  end_date: Schema.Union([
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    Schema.Null,
  ]),
  state: Schema.String,
  data_interval_start: Schema.Union([
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    Schema.Null,
  ]),
  data_interval_end: Schema.Union([
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    Schema.Null,
  ]),
  partition_key: Schema.Union([Schema.String, Schema.Null]),
  triggering: Schema.Boolean.annotate({
    description:
      "Whether this asset event triggered the referenced dag run. Only a run's most recent consumed asset event triggers it; earlier consumed events are included in the run but did not trigger it.",
  }),
}).annotate({ description: 'DagRun serializer for asset responses.' })

export type DagRunAssetReference = Schema.Schema.Type<typeof DagRunAssetReferenceSchema>

export const AssetEventResponseSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()),
  asset_id: Schema.Number.check(Schema.isInt()),
  uri: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  name: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  group: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  extra: Schema.optionalKey(
    Schema.Union([Schema.Record(Schema.String, JsonValueSchema), Schema.Null]),
  ),
  source_task_id: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  source_dag_id: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  source_run_id: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  source_map_index: Schema.Number.check(Schema.isInt()),
  source_task_instance_id: Schema.optionalKey(
    Schema.Union([Schema.String.check(Schema.isUUID()), Schema.Null]),
  ),
  source_region_id: Schema.optionalKey(
    Schema.Union([Schema.String.check(Schema.isUUID()), Schema.Null]),
  ),
  source_region_index: Schema.optionalKey(
    Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]),
  ),
  created_dagruns: Schema.Array(DagRunAssetReferenceSchema),
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  partition_key: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
}).annotate({ description: 'Asset event serializer for responses.' })

export type AssetEventResponse = Schema.Schema.Type<typeof AssetEventResponseSchema>

export const AssetEventCollectionResponseSchema = Schema.Struct({
  asset_events: Schema.Array(AssetEventResponseSchema),
  total_entries: Schema.Number.check(Schema.isInt()),
}).annotate({ description: 'Asset event collection response.' })

export type AssetEventCollectionResponse = Schema.Schema.Type<
  typeof AssetEventCollectionResponseSchema
>

export const AssetExpressionAliasInfoSchema = Schema.Struct({
  name: Schema.String,
  group: Schema.String,
}).annotate({ description: 'Body of an ``alias`` leaf node.' })

export type AssetExpressionAliasInfo = Schema.Schema.Type<typeof AssetExpressionAliasInfoSchema>

export const AssetExpressionAliasSchema = Schema.Struct({
  alias: AssetExpressionAliasInfoSchema,
}).annotate({ description: 'An asset alias leaf: ``{"alias": {"name": ..., "group": ...}}``.' })

export type AssetExpressionAlias = Schema.Schema.Type<typeof AssetExpressionAliasSchema>

export const AssetExpressionAssetInfoSchema = Schema.Struct({
  uri: Schema.Union([Schema.String, Schema.Null]),
  name: Schema.Union([Schema.String, Schema.Null]),
  group: Schema.String,
  id: Schema.optionalKey(Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null])),
  hidden: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
}).annotate({
  description:
    'Body of an ``asset`` leaf node.\n\n``id`` is injected by ``DagModelOperation.update_dag_asset_expression`` when the expression is\npersisted; ``BaseAsset.as_expression()`` itself only emits ``uri``/``name``/``group``. It is left\noptional so a row persisted before id-enrichment (or migrated from the pre-3.0 dataset format)\ndegrades gracefully instead of failing response validation.\n\nA leaf the caller is not authorized to read is served with ``hidden`` set and ``uri``, ``name``\nand ``id`` blanked (see ``airflow.api_fastapi.common.asset_expression``), so the shape of the\nschedule stays visible without revealing which asset it waits on.',
})

export type AssetExpressionAssetInfo = Schema.Schema.Type<typeof AssetExpressionAssetInfoSchema>

export const AssetExpressionAssetSchema = Schema.Struct({
  asset: AssetExpressionAssetInfoSchema,
}).annotate({
  description: 'An asset leaf: ``{"asset": {"uri": ..., "name": ..., "group": ...}}``.',
})

export type AssetExpressionAsset = Schema.Schema.Type<typeof AssetExpressionAssetSchema>

export const AssetExpressionRefSchema = Schema.Struct({
  asset_ref: Schema.Record(Schema.String, Schema.String),
}).annotate({
  description:
    'An unresolved asset reference leaf: ``{"asset_ref": {"name": ...}}`` or ``{"asset_ref": {"uri": ...}}``.',
})

export type AssetExpressionRef = Schema.Schema.Type<typeof AssetExpressionRefSchema>

type AssetExpressionAllType = {
  all: readonly (
    | Schema.Schema.Type<typeof AssetExpressionAssetSchema>
    | Schema.Schema.Type<typeof AssetExpressionAliasSchema>
    | Schema.Schema.Type<typeof AssetExpressionRefSchema>
    | Schema.Schema.Type<typeof AssetExpressionAnySchema>
    | AssetExpressionAllType
  )[]
}

export const AssetExpressionAllSchema: Schema.Codec<AssetExpressionAllType, unknown> =
  Schema.Struct({
    all: Schema.Array(
      Schema.Union([
        AssetExpressionAssetSchema,
        AssetExpressionAliasSchema,
        AssetExpressionRefSchema,
        Schema.suspend(() => AssetExpressionAnySchema),
        Schema.suspend(() => AssetExpressionAllSchema),
      ]),
    ),
  }).annotate({
    description: 'An "and" node: ``{"all": [...]}`` -- satisfied when all children are satisfied.',
  })

export type AssetExpressionAll = Schema.Schema.Type<typeof AssetExpressionAllSchema>

type AssetExpressionAnyType = {
  any: readonly (
    | Schema.Schema.Type<typeof AssetExpressionAssetSchema>
    | Schema.Schema.Type<typeof AssetExpressionAliasSchema>
    | Schema.Schema.Type<typeof AssetExpressionRefSchema>
    | AssetExpressionAnyType
    | Schema.Schema.Type<typeof AssetExpressionAllSchema>
  )[]
}

export const AssetExpressionAnySchema: Schema.Codec<AssetExpressionAnyType, unknown> =
  Schema.Struct({
    any: Schema.Array(
      Schema.Union([
        AssetExpressionAssetSchema,
        AssetExpressionAliasSchema,
        AssetExpressionRefSchema,
        Schema.suspend(() => AssetExpressionAnySchema),
        Schema.suspend(() => AssetExpressionAllSchema),
      ]),
    ),
  }).annotate({
    description: 'An "or" node: ``{"any": [...]}`` -- satisfied when any child is satisfied.',
  })

export type AssetExpressionAny = Schema.Schema.Type<typeof AssetExpressionAnySchema>

export const AssetStateStoreBodySchema = Schema.StructWithRest(
  Schema.Struct({ value: JsonValueSchema }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['value'].includes(key))))
  .annotate({ description: 'Request body for setting an asset state store value.' })

export type AssetStateStoreBody = Schema.Schema.Type<typeof AssetStateStoreBodySchema>

export const AssetStateStoreWriterKindSchema = Schema.Literals(['task', 'watcher', 'api']).annotate(
  {
    description:
      'Identifies what kind of writer last updated an asset state store entry.\n\n``TASK`` — written by a task via the execution API.\n``WATCHER`` — written by a ``BaseEventTrigger`` (no task instance).\n``API`` — written directly through the Core API (e.g. manual admin write).',
  },
)

export type AssetStateStoreWriterKind = Schema.Schema.Type<typeof AssetStateStoreWriterKindSchema>

export const AssetStateStoreLastUpdatedBySchema = Schema.Struct({
  kind: AssetStateStoreWriterKindSchema,
  dag_id: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  run_id: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  task_id: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  map_index: Schema.optionalKey(Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null])),
  task_instance_id: Schema.optionalKey(
    Schema.Union([Schema.String.check(Schema.isUUID()), Schema.Null]),
  ),
  region_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  region_index: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  try_number: Schema.optionalKey(Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null])),
}).annotate({ description: 'Writer info for the last write to an asset state store entry.' })

export type AssetStateStoreLastUpdatedBy = Schema.Schema.Type<
  typeof AssetStateStoreLastUpdatedBySchema
>

export const AssetStateStoreResponseSchema = Schema.Struct({
  key: Schema.String,
  value: JsonValueSchema,
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  last_updated_by: Schema.optionalKey(
    Schema.Union([AssetStateStoreLastUpdatedBySchema, Schema.Null]),
  ),
}).annotate({ description: 'A single asset state store key/value pair with metadata.' })

export type AssetStateStoreResponse = Schema.Schema.Type<typeof AssetStateStoreResponseSchema>

export const AssetStateStoreCollectionResponseSchema = Schema.Struct({
  asset_state_store: Schema.Array(AssetStateStoreResponseSchema),
  total_entries: Schema.Number.check(Schema.isInt()),
}).annotate({ description: 'All asset state store entries for an asset.' })

export type AssetStateStoreCollectionResponse = Schema.Schema.Type<
  typeof AssetStateStoreCollectionResponseSchema
>

export const AsyncConnectionTestResponseSchema = Schema.Struct({
  token: Schema.String,
  connection_id: Schema.String,
  state: Schema.String,
  result_message: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
}).annotate({
  description: 'Response returned when polling for the status of an enqueued connection test.',
})

export type AsyncConnectionTestResponse = Schema.Schema.Type<
  typeof AsyncConnectionTestResponseSchema
>

export const ReprocessBehaviorSchema = Schema.Literals(['failed', 'completed', 'none']).annotate({
  description: 'Internal enum for setting reprocess behavior in a backfill.\n\n:meta private:',
})

export type ReprocessBehavior = Schema.Schema.Type<typeof ReprocessBehaviorSchema>

export const BackfillResponseSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  dag_id: Schema.String,
  from_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  to_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  dag_run_conf: Schema.Union([Schema.Unknown, Schema.Null]),
  is_paused: Schema.Boolean,
  reprocess_behavior: ReprocessBehaviorSchema,
  max_active_runs: Schema.Number.check(Schema.isInt()),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  completed_at: Schema.Union([
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    Schema.Null,
  ]),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  dag_display_name: Schema.String,
}).annotate({ description: 'Base serializer for Backfill.' })

export type BackfillResponse = Schema.Schema.Type<typeof BackfillResponseSchema>

export const BackfillCollectionResponseSchema = Schema.Struct({
  backfills: Schema.Array(BackfillResponseSchema),
  total_entries: Schema.Number.check(Schema.isInt()),
}).annotate({ description: 'Backfill Collection serializer for responses.' })

export type BackfillCollectionResponse = Schema.Schema.Type<typeof BackfillCollectionResponseSchema>

export const DagRunStateSchema = Schema.Literals([
  'queued',
  'running',
  'success',
  'failed',
]).annotate({
  description:
    'All possible states that a DagRun can be in.\n\nThese are "shared" with TaskInstanceState in some parts of the code,\nso please ensure that their values always match the ones with the\nsame name in TaskInstanceState.',
})

export type DagRunState = Schema.Schema.Type<typeof DagRunStateSchema>

export const BackfillDagRunResponseSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  backfill_id: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  dag_id: Schema.String,
  dag_run_id: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  logical_date: Schema.Union([
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    Schema.Null,
  ]),
  partition_key: Schema.Union([Schema.String, Schema.Null]),
  sort_ordinal: Schema.Number.check(Schema.isInt()),
  exception_reason: Schema.Union([Schema.String, Schema.Null]),
  dag_run_state: Schema.optionalKey(Schema.Union([DagRunStateSchema, Schema.Null])),
}).annotate({
  description: 'Serializer for a single BackfillDagRun entry with joined DagRun state.',
})

export type BackfillDagRunResponse = Schema.Schema.Type<typeof BackfillDagRunResponseSchema>

export const BackfillDagRunCollectionResponseSchema = Schema.Struct({
  backfill_dag_runs: Schema.Array(BackfillDagRunResponseSchema),
  total_entries: Schema.Number.check(Schema.isInt()),
}).annotate({ description: 'BackfillDagRun Collection serializer for responses.' })

export type BackfillDagRunCollectionResponse = Schema.Schema.Type<
  typeof BackfillDagRunCollectionResponseSchema
>

export const BackfillPostBodySchema = Schema.StructWithRest(
  Schema.Struct({
    dag_id: Schema.String,
    from_date: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    to_date: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    run_backwards: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
    dag_run_conf: Schema.optionalKey(Schema.Union([Schema.Unknown, Schema.Null])),
    reprocess_behavior: ReprocessBehaviorSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('none')),
    ),
    max_active_runs: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
      Schema.withDecodingDefault(Effect.succeed(10)),
    ),
    run_on_latest_version: Schema.optionalKey(
      Schema.Union([Schema.Boolean, Schema.Null]).annotate({
        description:
          'Run on the latest bundle version of the Dag for each backfilled run. If not specified, falls back to the DAG-level ``rerun_with_latest_version`` parameter, then the ``[core] rerun_with_latest_version`` config option, and finally ``True`` (the historical default for backfills).',
      }),
    ),
    drain_dag: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description:
        'Drain the Dag together with the backfill. Draining changes the whole Dag: unfinished runs can start or resume except those held by paused backfills. No scheduled runs are created, and the Dag pauses once all unfinished runs finish. Paused backfills must be resumed for draining to complete. Requires the same permission as pausing the Dag. Ignored by the dry-run endpoint.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'dag_id',
          'from_date',
          'to_date',
          'run_backwards',
          'dag_run_conf',
          'reprocess_behavior',
          'max_active_runs',
          'run_on_latest_version',
          'drain_dag',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Object used for create backfill request.' })

export type BackfillPostBody = Schema.Schema.Type<typeof BackfillPostBodySchema>

export const HealthStatusSchema = Schema.Literals(['healthy', 'unhealthy']).annotate({
  description: 'Aggregate health of a component: whether it has at least one live instance.',
})

export type HealthStatus = Schema.Schema.Type<typeof HealthStatusSchema>

export const BaseInfoResponseSchema = Schema.Struct({
  status: Schema.Union([HealthStatusSchema, Schema.Null]),
}).annotate({ description: 'Base info serializer for responses.' })

export type BaseInfoResponse = Schema.Schema.Type<typeof BaseInfoResponseSchema>

export const BulkActionNotOnExistenceSchema = Schema.Literals(['fail', 'skip']).annotate({
  description: 'Bulk Action to be taken if the entity does not exist.',
})

export type BulkActionNotOnExistence = Schema.Schema.Type<typeof BulkActionNotOnExistenceSchema>

export const BulkActionOnExistenceSchema = Schema.Literals(['fail', 'skip', 'overwrite']).annotate({
  description: 'Bulk Action to be taken if the entity already exists or not.',
})

export type BulkActionOnExistence = Schema.Schema.Type<typeof BulkActionOnExistenceSchema>

export const BulkActionResponseSchema = Schema.Struct({
  success: Schema.Array(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({ description: 'A list of unique id/key representing successful operations.' }),
  errors: Schema.Array(Schema.Unknown)
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({
      description:
        'A list of errors encountered during the operation, each containing details about the issue.',
    }),
}).annotate({
  description:
    'Serializer for individual bulk action responses.\n\nRepresents the outcome of a single bulk operation (create, update, or delete).\nThe response includes a list of successful keys and any errors encountered during the operation.\nThis structure helps users understand which key actions succeeded and which failed.',
})

export type BulkActionResponse = Schema.Schema.Type<typeof BulkActionResponseSchema>

export const DagSchedulingStateSchema = Schema.Literals(['active', 'draining', 'paused']).annotate({
  description: 'States controlling whether a Dag can create and schedule work.',
})

export type DagSchedulingState = Schema.Schema.Type<typeof DagSchedulingStateSchema>

export const BulkDAGBodySchema = Schema.StructWithRest(
  Schema.Struct({
    is_paused: Schema.optionalKey(Schema.Union([Schema.Boolean, Schema.Null])),
    scheduling_state: Schema.optionalKey(Schema.Union([DagSchedulingStateSchema, Schema.Null])),
    dag_id: Schema.String,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['is_paused', 'scheduling_state', 'dag_id'].includes(key)),
    ),
  )
  .annotate({ description: 'Request body for bulk update of Dags.' })

export type BulkDAGBody = Schema.Schema.Type<typeof BulkDAGBodySchema>

export const BulkCreateActionBulkDAGBodySchema = Schema.StructWithRest(
  Schema.Struct({
    action: Schema.Literal('create').annotate({
      description: 'The action to be performed on the entities.',
    }),
    entities: Schema.Array(BulkDAGBodySchema).annotate({
      description: 'A list of entities to be created.',
    }),
    action_on_existence: BulkActionOnExistenceSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('fail')),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['action', 'entities', 'action_on_existence'].includes(key)),
  ),
)

export type BulkCreateActionBulkDAGBody = Schema.Schema.Type<
  typeof BulkCreateActionBulkDAGBodySchema
>

export const BulkUpdateActionBulkDAGBodySchema = Schema.StructWithRest(
  Schema.Struct({
    action: Schema.Literal('update').annotate({
      description: 'The action to be performed on the entities.',
    }),
    entities: Schema.Array(BulkDAGBodySchema).annotate({
      description: 'A list of entities to be updated.',
    }),
    update_mask: Schema.optionalKey(
      Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
        description:
          'A list of field names to update for each entity.Only these fields will be applied from the request body to the database model.Any extra fields provided will be ignored.',
      }),
    ),
    action_on_non_existence: BulkActionNotOnExistenceSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('fail')),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['action', 'entities', 'update_mask', 'action_on_non_existence'].includes(key),
    ),
  ),
)

export type BulkUpdateActionBulkDAGBody = Schema.Schema.Type<
  typeof BulkUpdateActionBulkDAGBodySchema
>

export const BulkDeleteActionBulkDAGBodySchema = Schema.StructWithRest(
  Schema.Struct({
    action: Schema.Literal('delete').annotate({
      description: 'The action to be performed on the entities.',
    }),
    entities: Schema.Array(Schema.Union([Schema.String, BulkDAGBodySchema])).annotate({
      description: 'A list of entity id/key or entity objects to be deleted.',
    }),
    action_on_non_existence: BulkActionNotOnExistenceSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('fail')),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['action', 'entities', 'action_on_non_existence'].includes(key),
    ),
  ),
)

export type BulkDeleteActionBulkDAGBody = Schema.Schema.Type<
  typeof BulkDeleteActionBulkDAGBodySchema
>

export const BulkBodyBulkDAGBodySchema = Schema.StructWithRest(
  Schema.Struct({
    actions: Schema.Array(
      Schema.Union([
        BulkCreateActionBulkDAGBodySchema,
        BulkUpdateActionBulkDAGBodySchema,
        BulkDeleteActionBulkDAGBodySchema,
      ]),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['actions'].includes(key))))

export type BulkBodyBulkDAGBody = Schema.Schema.Type<typeof BulkBodyBulkDAGBodySchema>

export const DagRunMutableStatesSchema = Schema.Literals(['queued', 'success', 'failed']).annotate({
  description: 'Dag Run states from which the run may be mutated (patched, deleted).',
})

export type DagRunMutableStates = Schema.Schema.Type<typeof DagRunMutableStatesSchema>

export const BulkDAGRunBodySchema = Schema.StructWithRest(
  Schema.Struct({
    dag_run_id: Schema.String,
    dag_id: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    state: Schema.optionalKey(Schema.Union([DagRunMutableStatesSchema, Schema.Null])),
    note: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 1000, {
            expected: 'a string of at most 1000 characters',
          }),
        ),
        Schema.Null,
      ]),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['dag_run_id', 'dag_id', 'state', 'note'].includes(key)),
    ),
  )
  .annotate({ description: 'Request body for bulk operations on Dag Runs.' })

export type BulkDAGRunBody = Schema.Schema.Type<typeof BulkDAGRunBodySchema>

export const BulkCreateActionBulkDAGRunBodySchema = Schema.StructWithRest(
  Schema.Struct({
    action: Schema.Literal('create').annotate({
      description: 'The action to be performed on the entities.',
    }),
    entities: Schema.Array(BulkDAGRunBodySchema).annotate({
      description: 'A list of entities to be created.',
    }),
    action_on_existence: BulkActionOnExistenceSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('fail')),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['action', 'entities', 'action_on_existence'].includes(key)),
  ),
)

export type BulkCreateActionBulkDAGRunBody = Schema.Schema.Type<
  typeof BulkCreateActionBulkDAGRunBodySchema
>

export const BulkUpdateActionBulkDAGRunBodySchema = Schema.StructWithRest(
  Schema.Struct({
    action: Schema.Literal('update').annotate({
      description: 'The action to be performed on the entities.',
    }),
    entities: Schema.Array(BulkDAGRunBodySchema).annotate({
      description: 'A list of entities to be updated.',
    }),
    update_mask: Schema.optionalKey(
      Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
        description:
          'A list of field names to update for each entity.Only these fields will be applied from the request body to the database model.Any extra fields provided will be ignored.',
      }),
    ),
    action_on_non_existence: BulkActionNotOnExistenceSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('fail')),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['action', 'entities', 'update_mask', 'action_on_non_existence'].includes(key),
    ),
  ),
)

export type BulkUpdateActionBulkDAGRunBody = Schema.Schema.Type<
  typeof BulkUpdateActionBulkDAGRunBodySchema
>

export const BulkDeleteActionBulkDAGRunBodySchema = Schema.StructWithRest(
  Schema.Struct({
    action: Schema.Literal('delete').annotate({
      description: 'The action to be performed on the entities.',
    }),
    entities: Schema.Array(Schema.Union([Schema.String, BulkDAGRunBodySchema])).annotate({
      description: 'A list of entity id/key or entity objects to be deleted.',
    }),
    action_on_non_existence: BulkActionNotOnExistenceSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('fail')),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['action', 'entities', 'action_on_non_existence'].includes(key),
    ),
  ),
)

export type BulkDeleteActionBulkDAGRunBody = Schema.Schema.Type<
  typeof BulkDeleteActionBulkDAGRunBodySchema
>

export const BulkBodyBulkDAGRunBodySchema = Schema.StructWithRest(
  Schema.Struct({
    actions: Schema.Array(
      Schema.Union([
        BulkCreateActionBulkDAGRunBodySchema,
        BulkUpdateActionBulkDAGRunBodySchema,
        BulkDeleteActionBulkDAGRunBodySchema,
      ]),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['actions'].includes(key))))

export type BulkBodyBulkDAGRunBody = Schema.Schema.Type<typeof BulkBodyBulkDAGRunBodySchema>

export const TaskInstanceStateSchema = Schema.Literals([
  'removed',
  'scheduled',
  'queued',
  'running',
  'success',
  'restarting',
  'failed',
  'up_for_retry',
  'up_for_reschedule',
  'upstream_failed',
  'skipped',
  'deferred',
  'awaiting_input',
]).annotate({
  description:
    'All possible states that a Task Instance can be in.\n\nNote that None is also allowed, so always use this in a type hint with Optional.',
})

export type TaskInstanceState = Schema.Schema.Type<typeof TaskInstanceStateSchema>

export const BulkTaskInstanceBodySchema = Schema.StructWithRest(
  Schema.Struct({
    new_state: Schema.optionalKey(Schema.Union([TaskInstanceStateSchema, Schema.Null])),
    region_id: Schema.optionalKey(
      Schema.Union([Schema.String.check(Schema.isUUID()), Schema.Null]),
    ),
    region_index: Schema.optionalKey(
      Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]),
    ),
    note: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 1000, {
            expected: 'a string of at most 1000 characters',
          }),
        ),
        Schema.Null,
      ]),
    ),
    include_upstream: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
    include_downstream: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
    include_future: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
    include_past: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
    task_id: Schema.String,
    map_index: Schema.optionalKey(Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null])),
    dag_id: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    dag_run_id: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'new_state',
          'region_id',
          'region_index',
          'note',
          'include_upstream',
          'include_downstream',
          'include_future',
          'include_past',
          'task_id',
          'map_index',
          'dag_id',
          'dag_run_id',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Request body for bulk update, and delete task instances.' })

export type BulkTaskInstanceBody = Schema.Schema.Type<typeof BulkTaskInstanceBodySchema>

export const BulkCreateActionBulkTaskInstanceBodySchema = Schema.StructWithRest(
  Schema.Struct({
    action: Schema.Literal('create').annotate({
      description: 'The action to be performed on the entities.',
    }),
    entities: Schema.Array(BulkTaskInstanceBodySchema).annotate({
      description: 'A list of entities to be created.',
    }),
    action_on_existence: BulkActionOnExistenceSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('fail')),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['action', 'entities', 'action_on_existence'].includes(key)),
  ),
)

export type BulkCreateActionBulkTaskInstanceBody = Schema.Schema.Type<
  typeof BulkCreateActionBulkTaskInstanceBodySchema
>

export const BulkUpdateActionBulkTaskInstanceBodySchema = Schema.StructWithRest(
  Schema.Struct({
    action: Schema.Literal('update').annotate({
      description: 'The action to be performed on the entities.',
    }),
    entities: Schema.Array(BulkTaskInstanceBodySchema).annotate({
      description: 'A list of entities to be updated.',
    }),
    update_mask: Schema.optionalKey(
      Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
        description:
          'A list of field names to update for each entity.Only these fields will be applied from the request body to the database model.Any extra fields provided will be ignored.',
      }),
    ),
    action_on_non_existence: BulkActionNotOnExistenceSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('fail')),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['action', 'entities', 'update_mask', 'action_on_non_existence'].includes(key),
    ),
  ),
)

export type BulkUpdateActionBulkTaskInstanceBody = Schema.Schema.Type<
  typeof BulkUpdateActionBulkTaskInstanceBodySchema
>

export const BulkDeleteActionBulkTaskInstanceBodySchema = Schema.StructWithRest(
  Schema.Struct({
    action: Schema.Literal('delete').annotate({
      description: 'The action to be performed on the entities.',
    }),
    entities: Schema.Array(Schema.Union([Schema.String, BulkTaskInstanceBodySchema])).annotate({
      description: 'A list of entity id/key or entity objects to be deleted.',
    }),
    action_on_non_existence: BulkActionNotOnExistenceSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('fail')),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['action', 'entities', 'action_on_non_existence'].includes(key),
    ),
  ),
)

export type BulkDeleteActionBulkTaskInstanceBody = Schema.Schema.Type<
  typeof BulkDeleteActionBulkTaskInstanceBodySchema
>

export const BulkBodyBulkTaskInstanceBodySchema = Schema.StructWithRest(
  Schema.Struct({
    actions: Schema.Array(
      Schema.Union([
        BulkCreateActionBulkTaskInstanceBodySchema,
        BulkUpdateActionBulkTaskInstanceBodySchema,
        BulkDeleteActionBulkTaskInstanceBodySchema,
      ]),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['actions'].includes(key))))

export type BulkBodyBulkTaskInstanceBody = Schema.Schema.Type<
  typeof BulkBodyBulkTaskInstanceBodySchema
>

export const ConnectionBodySchema = Schema.StructWithRest(
  Schema.Struct({
    connection_id: Schema.String.check(
      Schema.isPattern(/^[\w.-]+$/),
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
    conn_type: Schema.String,
    description: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    host: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    login: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    schema: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    port: Schema.optionalKey(Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null])),
    password: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    extra: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    team_name: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 50, {
            expected: 'a string of at most 50 characters',
          }),
        ),
        Schema.Null,
      ]),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'connection_id',
          'conn_type',
          'description',
          'host',
          'login',
          'schema',
          'port',
          'password',
          'extra',
          'team_name',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Connection Serializer for requests body.' })

export type ConnectionBody = Schema.Schema.Type<typeof ConnectionBodySchema>

export const BulkCreateActionConnectionBodySchema = Schema.StructWithRest(
  Schema.Struct({
    action: Schema.Literal('create').annotate({
      description: 'The action to be performed on the entities.',
    }),
    entities: Schema.Array(ConnectionBodySchema).annotate({
      description: 'A list of entities to be created.',
    }),
    action_on_existence: BulkActionOnExistenceSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('fail')),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['action', 'entities', 'action_on_existence'].includes(key)),
  ),
)

export type BulkCreateActionConnectionBody = Schema.Schema.Type<
  typeof BulkCreateActionConnectionBodySchema
>

export const BulkUpdateActionConnectionBodySchema = Schema.StructWithRest(
  Schema.Struct({
    action: Schema.Literal('update').annotate({
      description: 'The action to be performed on the entities.',
    }),
    entities: Schema.Array(ConnectionBodySchema).annotate({
      description: 'A list of entities to be updated.',
    }),
    update_mask: Schema.optionalKey(
      Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
        description:
          'A list of field names to update for each entity.Only these fields will be applied from the request body to the database model.Any extra fields provided will be ignored.',
      }),
    ),
    action_on_non_existence: BulkActionNotOnExistenceSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('fail')),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['action', 'entities', 'update_mask', 'action_on_non_existence'].includes(key),
    ),
  ),
)

export type BulkUpdateActionConnectionBody = Schema.Schema.Type<
  typeof BulkUpdateActionConnectionBodySchema
>

export const BulkDeleteActionConnectionBodySchema = Schema.StructWithRest(
  Schema.Struct({
    action: Schema.Literal('delete').annotate({
      description: 'The action to be performed on the entities.',
    }),
    entities: Schema.Array(Schema.Union([Schema.String, ConnectionBodySchema])).annotate({
      description: 'A list of entity id/key or entity objects to be deleted.',
    }),
    action_on_non_existence: BulkActionNotOnExistenceSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('fail')),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['action', 'entities', 'action_on_non_existence'].includes(key),
    ),
  ),
)

export type BulkDeleteActionConnectionBody = Schema.Schema.Type<
  typeof BulkDeleteActionConnectionBodySchema
>

export const BulkBodyConnectionBodySchema = Schema.StructWithRest(
  Schema.Struct({
    actions: Schema.Array(
      Schema.Union([
        BulkCreateActionConnectionBodySchema,
        BulkUpdateActionConnectionBodySchema,
        BulkDeleteActionConnectionBodySchema,
      ]),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['actions'].includes(key))))

export type BulkBodyConnectionBody = Schema.Schema.Type<typeof BulkBodyConnectionBodySchema>

export const PoolBodySchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.String.check(
      Schema.isPattern(/\S/),
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ),
    slots: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(-1)).annotate({
      description: 'Number of slots. Use -1 for unlimited.',
    }),
    description: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    include_deferred: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
    team_name: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 50, {
            expected: 'a string of at most 50 characters',
          }),
        ),
        Schema.Null,
      ]),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['name', 'slots', 'description', 'include_deferred', 'team_name'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Pool serializer for post bodies.' })

export type PoolBody = Schema.Schema.Type<typeof PoolBodySchema>

export const BulkCreateActionPoolBodySchema = Schema.StructWithRest(
  Schema.Struct({
    action: Schema.Literal('create').annotate({
      description: 'The action to be performed on the entities.',
    }),
    entities: Schema.Array(PoolBodySchema).annotate({
      description: 'A list of entities to be created.',
    }),
    action_on_existence: BulkActionOnExistenceSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('fail')),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['action', 'entities', 'action_on_existence'].includes(key)),
  ),
)

export type BulkCreateActionPoolBody = Schema.Schema.Type<typeof BulkCreateActionPoolBodySchema>

export const BulkUpdateActionPoolBodySchema = Schema.StructWithRest(
  Schema.Struct({
    action: Schema.Literal('update').annotate({
      description: 'The action to be performed on the entities.',
    }),
    entities: Schema.Array(PoolBodySchema).annotate({
      description: 'A list of entities to be updated.',
    }),
    update_mask: Schema.optionalKey(
      Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
        description:
          'A list of field names to update for each entity.Only these fields will be applied from the request body to the database model.Any extra fields provided will be ignored.',
      }),
    ),
    action_on_non_existence: BulkActionNotOnExistenceSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('fail')),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['action', 'entities', 'update_mask', 'action_on_non_existence'].includes(key),
    ),
  ),
)

export type BulkUpdateActionPoolBody = Schema.Schema.Type<typeof BulkUpdateActionPoolBodySchema>

export const BulkDeleteActionPoolBodySchema = Schema.StructWithRest(
  Schema.Struct({
    action: Schema.Literal('delete').annotate({
      description: 'The action to be performed on the entities.',
    }),
    entities: Schema.Array(Schema.Union([Schema.String, PoolBodySchema])).annotate({
      description: 'A list of entity id/key or entity objects to be deleted.',
    }),
    action_on_non_existence: BulkActionNotOnExistenceSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('fail')),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['action', 'entities', 'action_on_non_existence'].includes(key),
    ),
  ),
)

export type BulkDeleteActionPoolBody = Schema.Schema.Type<typeof BulkDeleteActionPoolBodySchema>

export const BulkBodyPoolBodySchema = Schema.StructWithRest(
  Schema.Struct({
    actions: Schema.Array(
      Schema.Union([
        BulkCreateActionPoolBodySchema,
        BulkUpdateActionPoolBodySchema,
        BulkDeleteActionPoolBodySchema,
      ]),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['actions'].includes(key))))

export type BulkBodyPoolBody = Schema.Schema.Type<typeof BulkBodyPoolBodySchema>

export const VariableBodySchema = Schema.StructWithRest(
  Schema.Struct({
    key: Schema.String.check(
      Schema.isPattern(/\S/),
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ),
    value: JsonValueSchema,
    description: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    team_name: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 50, {
            expected: 'a string of at most 50 characters',
          }),
        ),
        Schema.Null,
      ]),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['key', 'value', 'description', 'team_name'].includes(key)),
    ),
  )
  .annotate({ description: 'Variable serializer for bodies.' })

export type VariableBody = Schema.Schema.Type<typeof VariableBodySchema>

export const BulkCreateActionVariableBodySchema = Schema.StructWithRest(
  Schema.Struct({
    action: Schema.Literal('create').annotate({
      description: 'The action to be performed on the entities.',
    }),
    entities: Schema.Array(VariableBodySchema).annotate({
      description: 'A list of entities to be created.',
    }),
    action_on_existence: BulkActionOnExistenceSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('fail')),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['action', 'entities', 'action_on_existence'].includes(key)),
  ),
)

export type BulkCreateActionVariableBody = Schema.Schema.Type<
  typeof BulkCreateActionVariableBodySchema
>

export const BulkUpdateActionVariableBodySchema = Schema.StructWithRest(
  Schema.Struct({
    action: Schema.Literal('update').annotate({
      description: 'The action to be performed on the entities.',
    }),
    entities: Schema.Array(VariableBodySchema).annotate({
      description: 'A list of entities to be updated.',
    }),
    update_mask: Schema.optionalKey(
      Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
        description:
          'A list of field names to update for each entity.Only these fields will be applied from the request body to the database model.Any extra fields provided will be ignored.',
      }),
    ),
    action_on_non_existence: BulkActionNotOnExistenceSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('fail')),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['action', 'entities', 'update_mask', 'action_on_non_existence'].includes(key),
    ),
  ),
)

export type BulkUpdateActionVariableBody = Schema.Schema.Type<
  typeof BulkUpdateActionVariableBodySchema
>

export const BulkDeleteActionVariableBodySchema = Schema.StructWithRest(
  Schema.Struct({
    action: Schema.Literal('delete').annotate({
      description: 'The action to be performed on the entities.',
    }),
    entities: Schema.Array(Schema.Union([Schema.String, VariableBodySchema])).annotate({
      description: 'A list of entity id/key or entity objects to be deleted.',
    }),
    action_on_non_existence: BulkActionNotOnExistenceSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('fail')),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['action', 'entities', 'action_on_non_existence'].includes(key),
    ),
  ),
)

export type BulkDeleteActionVariableBody = Schema.Schema.Type<
  typeof BulkDeleteActionVariableBodySchema
>

export const BulkBodyVariableBodySchema = Schema.StructWithRest(
  Schema.Struct({
    actions: Schema.Array(
      Schema.Union([
        BulkCreateActionVariableBodySchema,
        BulkUpdateActionVariableBodySchema,
        BulkDeleteActionVariableBodySchema,
      ]),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['actions'].includes(key))))

export type BulkBodyVariableBody = Schema.Schema.Type<typeof BulkBodyVariableBodySchema>

export const BulkDAGRunClearBodySchema = Schema.StructWithRest(
  Schema.Struct({
    partition_key: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          'Select runs by exact partition key match. Mutually exclusive with the other partition selectors.',
      }),
    ),
    partition_date_start: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        Schema.Null,
      ]).annotate({
        description:
          "Inclusive start of the partition date window. The value is interpreted in the Dag's timetable timezone. Mutually exclusive with the other partition selectors.",
      }),
    ),
    partition_date_end: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        Schema.Null,
      ]).annotate({
        description:
          "Inclusive end of the partition date window. The value is interpreted in the Dag's timetable timezone. Mutually exclusive with the other partition selectors.",
      }),
    ),
    dry_run: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
    only_failed: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
    only_new: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description:
        'Only queue newly added tasks in the latest Dag version without clearing existing tasks.',
    }),
    run_on_latest_version: Schema.optionalKey(
      Schema.Union([Schema.Boolean, Schema.Null]).annotate({
        description:
          '(Experimental) Run on the latest bundle version of the Dag after clearing. If not specified, falls back to the DAG-level ``rerun_with_latest_version`` parameter, then the ``[core] rerun_with_latest_version`` config option, and finally ``False``.',
      }),
    ),
    keep_task_state: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({
      description:
        'Keep the task state store entries of the cleared task instances so the next attempt resumes from them. By default they are discarded, so the task starts over.',
    }),
    note: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 1000, {
            expected: 'a string of at most 1000 characters',
          }),
        ),
        Schema.Null,
      ]),
    ),
    dag_runs: Schema.optionalKey(Schema.Array(BulkDAGRunBodySchema)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'partition_key',
          'partition_date_start',
          'partition_date_end',
          'dry_run',
          'only_failed',
          'only_new',
          'run_on_latest_version',
          'keep_task_state',
          'note',
          'dag_runs',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Request body for the bulk clear Dag Runs endpoint.' })

export type BulkDAGRunClearBody = Schema.Schema.Type<typeof BulkDAGRunClearBodySchema>

export const BulkResponseSchema = Schema.Struct({
  create: Schema.optionalKey(
    Schema.Union([BulkActionResponseSchema, Schema.Null]).annotate({
      description: 'Details of the bulk create operation, including successful keys and errors.',
    }),
  ),
  update: Schema.optionalKey(
    Schema.Union([BulkActionResponseSchema, Schema.Null]).annotate({
      description: 'Details of the bulk update operation, including successful keys and errors.',
    }),
  ),
  delete: Schema.optionalKey(
    Schema.Union([BulkActionResponseSchema, Schema.Null]).annotate({
      description: 'Details of the bulk delete operation, including successful keys and errors.',
    }),
  ),
}).annotate({
  description:
    'Serializer for responses to bulk entity operations.\n\nThis represents the results of create, update, and delete actions performed on entity in bulk.\nEach action (if requested) is represented as a field containing details about successful keys and any encountered errors.\nFields are populated in the response only if the respective action was part of the request, else are set None.',
})

export type BulkResponse = Schema.Schema.Type<typeof BulkResponseSchema>

export const CallbackStateSchema = Schema.Literals([
  'scheduled',
  'pending',
  'queued',
  'running',
  'success',
  'failed',
]).annotate({ description: 'All possible states of callbacks.' })

export type CallbackState = Schema.Schema.Type<typeof CallbackStateSchema>

export const ClearPartitionsBodySchema = Schema.StructWithRest(
  Schema.Struct({
    partition_key: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          'Select runs by exact partition key match. Mutually exclusive with the other partition selectors.',
      }),
    ),
    partition_date_start: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        Schema.Null,
      ]).annotate({
        description:
          "Inclusive start of the partition date window. The value is interpreted in the Dag's timetable timezone. Mutually exclusive with the other partition selectors.",
      }),
    ),
    partition_date_end: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        Schema.Null,
      ]).annotate({
        description:
          "Inclusive end of the partition date window. The value is interpreted in the Dag's timetable timezone. Mutually exclusive with the other partition selectors.",
      }),
    ),
    run_id: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          'Select runs by exact run_id. Mutually exclusive with ``partition_key`` and partition date window.',
      }),
    ),
    clear_task_instances: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({ description: 'Also clear task instances on the matched runs.' }),
    dry_run: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
      description: 'If True, compute counts without writing any changes.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'partition_key',
          'partition_date_start',
          'partition_date_end',
          'run_id',
          'clear_task_instances',
          'dry_run',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'Request body for the clearPartitions endpoint (column-reset: set partition fields to None).',
  })

export type ClearPartitionsBody = Schema.Schema.Type<typeof ClearPartitionsBodySchema>

export const ClearPartitionsResponseSchema = Schema.Struct({
  dag_runs_cleared: Schema.Number.check(Schema.isInt()),
  task_instances_cleared: Schema.Number.check(Schema.isInt()),
  dry_run: Schema.Boolean,
}).annotate({ description: 'Response for the clearPartitions endpoint.' })

export type ClearPartitionsResponse = Schema.Schema.Type<typeof ClearPartitionsResponseSchema>

export const LoopIterationResponseSchema = Schema.Struct({
  loop_id: Schema.String,
  iteration: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
    description: 'Position in the enclosing loop, counting from one.',
  }),
}).annotate({ description: "A task execution's position in an enclosing loop." })

export type LoopIterationResponse = Schema.Schema.Type<typeof LoopIterationResponseSchema>

export const TriggerResponseSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()),
  classpath: Schema.String,
  kwargs: Schema.String.annotate({ jsonSchemaDeprecated: true }),
  created_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  queue: Schema.Union([Schema.String, Schema.Null]),
  triggerer_id: Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]),
}).annotate({ description: 'Trigger serializer for responses.' })

export type TriggerResponse = Schema.Schema.Type<typeof TriggerResponseSchema>

export const JobResponseSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()),
  dag_id: Schema.Union([Schema.String, Schema.Null]),
  state: Schema.Union([Schema.String, Schema.Null]),
  job_type: Schema.Union([Schema.String, Schema.Null]),
  start_date: Schema.Union([
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    Schema.Null,
  ]),
  end_date: Schema.Union([
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    Schema.Null,
  ]),
  latest_heartbeat: Schema.Union([
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    Schema.Null,
  ]),
  executor_class: Schema.Union([Schema.String, Schema.Null]),
  hostname: Schema.Union([Schema.String, Schema.Null]),
  unixname: Schema.Union([Schema.String, Schema.Null]),
  team_names: Schema.optionalKey(Schema.Array(Schema.String)),
  bundle_names: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.Null])),
  dag_display_name: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
}).annotate({ description: 'Job serializer for responses.' })

export type JobResponse = Schema.Schema.Type<typeof JobResponseSchema>

export const DagVersionResponseSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()),
  version_number: Schema.Number.check(Schema.isInt()),
  dag_id: Schema.String,
  bundle_name: Schema.Union([Schema.String, Schema.Null]),
  bundle_version: Schema.Union([Schema.String, Schema.Null]),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  dag_display_name: Schema.String,
  bundle_url: Schema.Union([Schema.String, Schema.Null]),
}).annotate({ description: 'Dag Version serializer for responses.' })

export type DagVersionResponse = Schema.Schema.Type<typeof DagVersionResponseSchema>

export const TaskInstanceResponseSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()),
  task_id: Schema.String,
  dag_id: Schema.String,
  dag_run_id: Schema.String,
  map_index: Schema.Number.check(Schema.isInt()),
  region_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  region_index: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  in_loop: Schema.Boolean,
  loop_iteration: Schema.optionalKey(Schema.Union([LoopIterationResponseSchema, Schema.Null])),
  logical_date: Schema.Union([
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    Schema.Null,
  ]),
  run_after: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  start_date: Schema.Union([
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    Schema.Null,
  ]),
  end_date: Schema.Union([
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    Schema.Null,
  ]),
  duration: Schema.Union([Schema.Number, Schema.Null]),
  state: Schema.Union([TaskInstanceStateSchema, Schema.Null]),
  try_number: Schema.Number.check(Schema.isInt()),
  max_tries: Schema.Number.check(Schema.isInt()),
  task_display_name: Schema.String,
  dag_display_name: Schema.String,
  hostname: Schema.Union([Schema.String, Schema.Null]),
  unixname: Schema.Union([Schema.String, Schema.Null]),
  pool: Schema.String,
  pool_slots: Schema.Number.check(Schema.isInt()),
  queue: Schema.Union([Schema.String, Schema.Null]),
  priority_weight: Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]),
  operator: Schema.Union([Schema.String, Schema.Null]),
  operator_name: Schema.Union([Schema.String, Schema.Null]),
  queued_when: Schema.Union([
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    Schema.Null,
  ]),
  scheduled_when: Schema.Union([
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    Schema.Null,
  ]),
  pid: Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]),
  executor: Schema.Union([Schema.String, Schema.Null]),
  executor_config: Schema.String,
  note: Schema.Union([Schema.String, Schema.Null]),
  rendered_map_index: Schema.Union([Schema.String, Schema.Null]),
  rendered_fields: Schema.optionalKey(Schema.Unknown),
  trigger: Schema.Union([TriggerResponseSchema, Schema.Null]),
  triggerer_job: Schema.Union([JobResponseSchema, Schema.Null]),
  dag_version: Schema.Union([DagVersionResponseSchema, Schema.Null]),
  team_name: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  state_reason: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Null]).annotate({
      description:
        'The reason the task instance reached its current state, as recorded by a retry policy. May describe a previous attempt: a task waiting to be retried still carries the reason its last attempt ended. It is cleared when the task is cleared and when the next attempt is scheduled or deferred.',
    }),
  ),
  retry_at: Schema.optionalKey(
    Schema.Union([
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      Schema.Null,
    ]).annotate({
      description:
        'When a task instance waiting to be retried becomes due. Only set in the up_for_retry state.',
    }),
  ),
}).annotate({ description: 'TaskInstance serializer for responses.' })

export type TaskInstanceResponse = Schema.Schema.Type<typeof TaskInstanceResponseSchema>

export const NewTaskResponseSchema = Schema.Struct({
  task_id: Schema.String,
  task_display_name: Schema.String,
}).annotate({
  description: "Lightweight response for new tasks that don't have TaskInstances yet.",
})

export type NewTaskResponse = Schema.Schema.Type<typeof NewTaskResponseSchema>

export const ClearTaskInstanceCollectionResponseSchema = Schema.Struct({
  task_instances: Schema.Array(Schema.Union([TaskInstanceResponseSchema, NewTaskResponseSchema])),
  total_entries: Schema.Number.check(Schema.isInt()),
}).annotate({
  description:
    'Response for clear dag run dry run, which may contain new tasks without full TaskInstance data.',
})

export type ClearTaskInstanceCollectionResponse = Schema.Schema.Type<
  typeof ClearTaskInstanceCollectionResponseSchema
>

export const ClearTaskInstancesBodySchema = Schema.StructWithRest(
  Schema.Struct({
    dry_run: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
    start_date: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        Schema.Null,
      ]),
    ),
    end_date: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        Schema.Null,
      ]),
    ),
    only_failed: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
    only_running: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
    reset_dag_runs: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
    task_ids: Schema.optionalKey(
      Schema.Union([
        Schema.Array(
          Schema.Union([
            Schema.String,
            Schema.Tuple([Schema.String, Schema.Number.check(Schema.isInt())]),
          ]),
        ),
        Schema.Null,
      ]).annotate({
        description:
          'A list of `task_id` or [`task_id`, `map_index`]. If only the `task_id` is provided for a mapped task, all of its map indices will be targeted.',
      }),
    ),
    task_group_id: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Clear every task in this task group. Mutually exclusive with `task_ids`. The group's tasks are resolved on the server from the dag structure, so all of them are targeted regardless of how many there are.",
      }),
    ),
    task_instance_ids: Schema.optionalKey(
      Schema.Union([
        Schema.Array(Schema.String.check(Schema.isUUID())).check(Schema.isMinLength(1)),
        Schema.Null,
      ]).annotate({
        description:
          'Exact current executions in one DAG run. Mutually exclusive with task_ids and task_group_id.',
      }),
    ),
    whole_expansion_ids: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
        description: 'Selected execution IDs whose entire mapped expansion should be cleared.',
      }),
    ),
    include_later_loop_iterations: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(true)),
    ).annotate({ description: 'Clear later iterations when the selection includes a loop gate.' }),
    dag_run_id: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    include_upstream: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
    include_downstream: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
    include_dependent_dags: Schema.optionalKey(
      Schema.Union([Schema.Boolean, Schema.Null]).annotate({
        description:
          'Also clear the tasks in other Dags that the cleared tasks recorded as external clear targets (for example through ``ExternalTaskMarker``), with their downstream tasks. If not specified, follows ``include_downstream``.',
      }),
    ),
    include_future: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
    include_past: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
    run_on_latest_version: Schema.optionalKey(
      Schema.Union([Schema.Boolean, Schema.Null]).annotate({
        description:
          '(Experimental) Run on the latest bundle version of the dag after clearing the task instances. If not specified, falls back to the DAG-level ``rerun_with_latest_version`` parameter, then the ``[core] rerun_with_latest_version`` config option, and finally ``False`` (the historical default for clear/rerun).',
      }),
    ),
    prevent_running_task: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
    keep_task_state: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({
      description:
        'Keep the task state store entries of the cleared task instances so the next attempt resumes from them. By default they are discarded, so the task starts over.',
    }),
    note: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 1000, {
            expected: 'a string of at most 1000 characters',
          }),
        ),
        Schema.Null,
      ]),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'dry_run',
          'start_date',
          'end_date',
          'only_failed',
          'only_running',
          'reset_dag_runs',
          'task_ids',
          'task_group_id',
          'task_instance_ids',
          'whole_expansion_ids',
          'include_later_loop_iterations',
          'dag_run_id',
          'include_upstream',
          'include_downstream',
          'include_dependent_dags',
          'include_future',
          'include_past',
          'run_on_latest_version',
          'prevent_running_task',
          'keep_task_state',
          'note',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Request body for Clear Task Instances endpoint.' })

export type ClearTaskInstancesBody = Schema.Schema.Type<typeof ClearTaskInstancesBodySchema>

export const CliLoginMetadataResponseSchema = Schema.Struct({
  grant_types_supported: Schema.Array(Schema.String),
  code_challenge_methods_supported: Schema.Array(Schema.String),
  authorization_endpoint: Schema.Union([Schema.String, Schema.Null]),
  device_authorization_endpoint: Schema.Union([Schema.String, Schema.Null]),
  token_endpoint: Schema.Union([Schema.String, Schema.Null]),
}).annotate({
  description:
    'Login methods the auth manager offers to command-line clients, named as in RFC 8414.',
})

export type CliLoginMetadataResponse = Schema.Schema.Type<typeof CliLoginMetadataResponseSchema>

export const ConfigOptionSchema = Schema.Struct({
  key: Schema.String,
  value: Schema.Union([Schema.String, Schema.Tuple([Schema.String, Schema.String])]),
}).annotate({ description: 'Config option.' })

export type ConfigOption = Schema.Schema.Type<typeof ConfigOptionSchema>

export const ConfigSectionSchema = Schema.Struct({
  name: Schema.String,
  options: Schema.Array(ConfigOptionSchema),
}).annotate({ description: 'Config Section Schema.' })

export type ConfigSection = Schema.Schema.Type<typeof ConfigSectionSchema>

export const ConfigSchema = Schema.Struct({ sections: Schema.Array(ConfigSectionSchema) }).annotate(
  { description: 'List of config sections with their options.' },
)

export type Config = Schema.Schema.Type<typeof ConfigSchema>

export const ConnectionResponseSchema = Schema.Struct({
  connection_id: Schema.String,
  conn_type: Schema.String,
  description: Schema.Union([Schema.String, Schema.Null]),
  host: Schema.Union([Schema.String, Schema.Null]),
  login: Schema.Union([Schema.String, Schema.Null]),
  schema: Schema.Union([Schema.String, Schema.Null]),
  port: Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]),
  password: Schema.Union([Schema.String, Schema.Null]),
  extra: Schema.Union([Schema.String, Schema.Null]),
  team_name: Schema.Union([Schema.String, Schema.Null]),
}).annotate({ description: 'Connection serializer for responses.' })

export type ConnectionResponse = Schema.Schema.Type<typeof ConnectionResponseSchema>

export const ConnectionCollectionResponseSchema = Schema.Struct({
  connections: Schema.Array(ConnectionResponseSchema),
  total_entries: Schema.Number.check(Schema.isInt()),
}).annotate({ description: 'Connection Collection serializer for responses.' })

export type ConnectionCollectionResponse = Schema.Schema.Type<
  typeof ConnectionCollectionResponseSchema
>

export const ConnectionTestQueuedResponseSchema = Schema.Struct({
  token: Schema.String,
  connection_id: Schema.String,
  state: Schema.String,
}).annotate({
  description: 'Response returned when a connection test has been enqueued for worker execution.',
})

export type ConnectionTestQueuedResponse = Schema.Schema.Type<
  typeof ConnectionTestQueuedResponseSchema
>

export const ConnectionTestRequestBodySchema = Schema.StructWithRest(
  Schema.Struct({
    connection_id: Schema.String.check(
      Schema.isPattern(/^[\w.-]+$/),
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
    conn_type: Schema.String,
    description: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    host: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    login: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    schema: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    port: Schema.optionalKey(Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null])),
    password: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    extra: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    team_name: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 50, {
            expected: 'a string of at most 50 characters',
          }),
        ),
        Schema.Null,
      ]),
    ),
    commit_on_success: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({
      description:
        'If True, save or update the connection in the connection table when the test succeeds.',
    }),
    executor: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: 'Executor name to dispatch the connection test to.',
      }),
    ),
    queue: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: 'Worker queue to route the connection test to (executor-dependent).',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'connection_id',
          'conn_type',
          'description',
          'host',
          'login',
          'schema',
          'port',
          'password',
          'extra',
          'team_name',
          'commit_on_success',
          'executor',
          'queue',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'Request body for enqueueing a connection test on a worker.\n\nInherits ``connection_id`` pattern, ``extra`` JSON validation, and\n``team_name`` handling from ``ConnectionBody`` so tested connections share\nthe same input contract as persisted ones.',
  })

export type ConnectionTestRequestBody = Schema.Schema.Type<typeof ConnectionTestRequestBodySchema>

export const ConnectionTestResponseSchema = Schema.Struct({
  status: Schema.Boolean,
  message: Schema.String,
}).annotate({ description: 'Connection Test serializer for synchronous test responses.' })

export type ConnectionTestResponse = Schema.Schema.Type<typeof ConnectionTestResponseSchema>

export const CreateAssetEventsBodySchema = Schema.StructWithRest(
  Schema.Struct({
    asset_id: Schema.Number.check(Schema.isInt()),
    partition_key: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.isPattern(/\S/),
          Schema.makeFilter((input) => [...input].length <= 250, {
            expected: 'a string of at most 250 characters',
          }),
        ),
        Schema.Null,
      ]),
    ),
    extra: Schema.optionalKey(Schema.Unknown),
    access_control: Schema.optionalKey(Schema.Union([AssetEventAccessControlSchema, Schema.Null])),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['asset_id', 'partition_key', 'extra', 'access_control'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Create asset events request.' })

export type CreateAssetEventsBody = Schema.Schema.Type<typeof CreateAssetEventsBodySchema>

export const DagTagResponseSchema = Schema.Struct({
  name: Schema.String,
  dag_id: Schema.String,
  dag_display_name: Schema.String,
}).annotate({ description: 'Dag Tag serializer for responses.' })

export type DagTagResponse = Schema.Schema.Type<typeof DagTagResponseSchema>

export const DagRunTypeSchema = Schema.Literals([
  'backfill',
  'scheduled',
  'manual',
  'operator_triggered',
  'asset_triggered',
  'asset_materialization',
]).annotate({ description: 'Class with DagRun types.' })

export type DagRunType = Schema.Schema.Type<typeof DagRunTypeSchema>

export const DAGResponseSchema = Schema.Struct({
  dag_id: Schema.String,
  dag_display_name: Schema.String,
  is_paused: Schema.Boolean,
  scheduling_state: DagSchedulingStateSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed('active')),
  ),
  is_stale: Schema.Boolean,
  last_parsed_time: Schema.Union([
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    Schema.Null,
  ]),
  last_parse_duration: Schema.Union([Schema.Number, Schema.Null]),
  last_expired: Schema.Union([
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    Schema.Null,
  ]),
  bundle_name: Schema.Union([Schema.String, Schema.Null]),
  bundle_version: Schema.Union([Schema.String, Schema.Null]),
  relative_fileloc: Schema.Union([Schema.String, Schema.Null]),
  fileloc: Schema.Union([Schema.String, Schema.Null]),
  description: Schema.Union([Schema.String, Schema.Null]),
  timetable_summary: Schema.Union([Schema.String, Schema.Null]),
  timetable_description: Schema.Union([Schema.String, Schema.Null]),
  timetable_partitioned: Schema.Boolean,
  timetable_periodic: Schema.Boolean,
  tags: Schema.Array(DagTagResponseSchema),
  max_active_tasks: Schema.Number.check(Schema.isInt()),
  max_active_runs: Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]),
  max_consecutive_failed_dag_runs: Schema.Number.check(Schema.isInt()),
  has_task_concurrency_limits: Schema.Boolean,
  has_import_errors: Schema.Boolean,
  next_dagrun_logical_date: Schema.Union([
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    Schema.Null,
  ]),
  next_dagrun_data_interval_start: Schema.Union([
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    Schema.Null,
  ]),
  next_dagrun_data_interval_end: Schema.Union([
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    Schema.Null,
  ]),
  next_dagrun_run_after: Schema.Union([
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    Schema.Null,
  ]),
  allowed_run_types: Schema.Union([Schema.Array(DagRunTypeSchema), Schema.Null]),
  owners: Schema.Array(Schema.String),
  is_backfillable: Schema.Boolean.annotate({
    description: "Whether this Dag's schedule supports backfilling.",
    readOnly: true,
  }),
  file_token: Schema.String.annotate({ description: 'Return file token.', readOnly: true }),
}).annotate({ description: 'Dag serializer for responses.' })

export type DAGResponse = Schema.Schema.Type<typeof DAGResponseSchema>

export const DAGCollectionResponseSchema = Schema.Struct({
  dags: Schema.Array(DAGResponseSchema),
  total_entries: Schema.Number.check(Schema.isInt()),
}).annotate({ description: 'Dag Collection serializer for responses.' })

export type DAGCollectionResponse = Schema.Schema.Type<typeof DAGCollectionResponseSchema>

export const DAGDetailsResponseSchema = Schema.Struct({
  dag_id: Schema.String,
  dag_display_name: Schema.String,
  is_paused: Schema.Boolean,
  scheduling_state: DagSchedulingStateSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed('active')),
  ),
  is_stale: Schema.Boolean,
  last_parsed_time: Schema.Union([
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    Schema.Null,
  ]),
  last_parse_duration: Schema.Union([Schema.Number, Schema.Null]),
  last_expired: Schema.Union([
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    Schema.Null,
  ]),
  bundle_name: Schema.Union([Schema.String, Schema.Null]),
  bundle_version: Schema.Union([Schema.String, Schema.Null]),
  relative_fileloc: Schema.Union([Schema.String, Schema.Null]),
  fileloc: Schema.Union([Schema.String, Schema.Null]),
  description: Schema.Union([Schema.String, Schema.Null]),
  timetable_summary: Schema.Union([Schema.String, Schema.Null]),
  timetable_description: Schema.Union([Schema.String, Schema.Null]),
  timetable_partitioned: Schema.Boolean,
  timetable_periodic: Schema.Boolean,
  tags: Schema.Array(DagTagResponseSchema),
  max_active_tasks: Schema.Number.check(Schema.isInt()),
  max_active_runs: Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]),
  max_consecutive_failed_dag_runs: Schema.Number.check(Schema.isInt()),
  has_task_concurrency_limits: Schema.Boolean,
  has_import_errors: Schema.Boolean,
  next_dagrun_logical_date: Schema.Union([
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    Schema.Null,
  ]),
  next_dagrun_data_interval_start: Schema.Union([
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    Schema.Null,
  ]),
  next_dagrun_data_interval_end: Schema.Union([
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    Schema.Null,
  ]),
  next_dagrun_run_after: Schema.Union([
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    Schema.Null,
  ]),
  allowed_run_types: Schema.Union([Schema.Array(DagRunTypeSchema), Schema.Null]),
  owners: Schema.Array(Schema.String),
  catchup: Schema.Boolean,
  dag_run_timeout: Schema.Union([
    Schema.String.check(
      Schema.isPattern(
        /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
      ),
    ),
    Schema.Null,
  ]),
  asset_expression: Schema.Union([
    Schema.Union([
      AssetExpressionAssetSchema,
      AssetExpressionAliasSchema,
      AssetExpressionRefSchema,
      AssetExpressionAnySchema,
      AssetExpressionAllSchema,
    ]),
    Schema.Null,
  ]),
  doc_md: Schema.Union([Schema.String, Schema.Null]),
  start_date: Schema.Union([
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    Schema.Null,
  ]),
  end_date: Schema.Union([
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    Schema.Null,
  ]),
  is_paused_upon_creation: Schema.Union([Schema.Boolean, Schema.Null]),
  params: Schema.Union([Schema.Unknown, Schema.Null]),
  render_template_as_native_obj: Schema.Boolean,
  template_search_path: Schema.Union([Schema.Array(Schema.String), Schema.Null]),
  timezone: Schema.Union([Schema.String, Schema.Null]),
  last_parsed: Schema.Union([
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    Schema.Null,
  ]),
  default_args: Schema.Union([Schema.Unknown, Schema.Null]),
  rerun_with_latest_version: Schema.optionalKey(Schema.Union([Schema.Boolean, Schema.Null])),
  owner_links: Schema.optionalKey(
    Schema.Union([Schema.Record(Schema.String, Schema.String), Schema.Null]),
  ),
  is_favorite: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  active_runs_count: Schema.Number.check(Schema.isInt()).pipe(
    Schema.withDecodingDefault(Effect.succeed(0)),
  ),
  team_name: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  latest_dag_version: Schema.Union([DagVersionResponseSchema, Schema.Null]),
  is_backfillable: Schema.Boolean.annotate({
    description: "Whether this Dag's schedule supports backfilling.",
    readOnly: true,
  }),
  file_token: Schema.String.annotate({ description: 'Return file token.', readOnly: true }),
  concurrency: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'Return max_active_tasks as concurrency.\n\nDeprecated: Use max_active_tasks instead.',
    jsonSchemaDeprecated: true,
    readOnly: true,
  }),
}).annotate({ description: 'Specific serializer for Dag Details responses.' })

export type DAGDetailsResponse = Schema.Schema.Type<typeof DAGDetailsResponseSchema>

export const DAGPatchBodySchema = Schema.StructWithRest(
  Schema.Struct({
    is_paused: Schema.optionalKey(Schema.Union([Schema.Boolean, Schema.Null])),
    scheduling_state: Schema.optionalKey(Schema.Union([DagSchedulingStateSchema, Schema.Null])),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['is_paused', 'scheduling_state'].includes(key)),
    ),
  )
  .annotate({ description: 'Dag Serializer for updatable bodies.' })

export type DAGPatchBody = Schema.Schema.Type<typeof DAGPatchBodySchema>

export const DAGRunClearBodySchema = Schema.StructWithRest(
  Schema.Struct({
    dry_run: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
    only_failed: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
    only_new: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description:
        'Only queue newly added tasks in the latest Dag version without clearing existing tasks.',
    }),
    run_on_latest_version: Schema.optionalKey(
      Schema.Union([Schema.Boolean, Schema.Null]).annotate({
        description:
          '(Experimental) Run on the latest bundle version of the Dag after clearing. If not specified, falls back to the DAG-level ``rerun_with_latest_version`` parameter, then the ``[core] rerun_with_latest_version`` config option, and finally ``False``.',
      }),
    ),
    keep_task_state: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({
      description:
        'Keep the task state store entries of the cleared task instances so the next attempt resumes from them. By default they are discarded, so the task starts over.',
    }),
    note: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 1000, {
            expected: 'a string of at most 1000 characters',
          }),
        ),
        Schema.Null,
      ]),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'dry_run',
          'only_failed',
          'only_new',
          'run_on_latest_version',
          'keep_task_state',
          'note',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Dag Run serializer for clear endpoint body.' })

export type DAGRunClearBody = Schema.Schema.Type<typeof DAGRunClearBodySchema>

export const DagRunTriggeredByTypeSchema = Schema.Literals([
  'cli',
  'operator',
  'rest_api',
  'ui',
  'test',
  'timetable',
  'asset',
  'backfill',
]).annotate({ description: 'Class with TriggeredBy types for DagRun.' })

export type DagRunTriggeredByType = Schema.Schema.Type<typeof DagRunTriggeredByTypeSchema>

export const DAGRunResponseSchema = Schema.Struct({
  dag_run_id: Schema.String,
  dag_id: Schema.String,
  logical_date: Schema.Union([
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    Schema.Null,
  ]),
  queued_at: Schema.Union([
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    Schema.Null,
  ]),
  start_date: Schema.Union([
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    Schema.Null,
  ]),
  end_date: Schema.Union([
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    Schema.Null,
  ]),
  duration: Schema.Union([Schema.Number, Schema.Null]),
  data_interval_start: Schema.Union([
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    Schema.Null,
  ]),
  data_interval_end: Schema.Union([
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    Schema.Null,
  ]),
  run_after: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  last_scheduling_decision: Schema.Union([
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    Schema.Null,
  ]),
  run_type: DagRunTypeSchema,
  state: DagRunStateSchema,
  triggered_by: Schema.Union([DagRunTriggeredByTypeSchema, Schema.Null]),
  triggering_user_name: Schema.Union([Schema.String, Schema.Null]),
  conf: Schema.Union([Schema.Unknown, Schema.Null]),
  note: Schema.Union([Schema.String, Schema.Null]),
  dag_versions: Schema.Array(DagVersionResponseSchema),
  bundle_version: Schema.Union([Schema.String, Schema.Null]),
  dag_display_name: Schema.String,
  partition_key: Schema.Union([Schema.String, Schema.Null]),
  partition_date: Schema.Union([
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    Schema.Null,
  ]),
  team_name: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
}).annotate({ description: 'Dag Run serializer for responses.' })

export type DAGRunResponse = Schema.Schema.Type<typeof DAGRunResponseSchema>

export const DAGRunCollectionResponseSchema = Schema.Struct({
  dag_runs: Schema.Array(DAGRunResponseSchema),
  total_entries: Schema.optionalKey(
    Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
      description:
        'Number of matching items. For offset pagination this is the exact total. For cursor pagination it is capped at ``total_entries_limit``; a value equal to that limit means at least that many items match.',
    }),
  ),
  total_entries_limit: Schema.optionalKey(
    Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
      description:
        'Cap applied to ``total_entries`` under cursor pagination. ``null`` for offset pagination, where ``total_entries`` is exact.',
    }),
  ),
  next_cursor: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Null]).annotate({
      description:
        'Token pointing to the next page. Populated for cursor pagination, ``null`` when using offset pagination or when there is no next page.',
    }),
  ),
  previous_cursor: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Null]).annotate({
      description:
        'Token pointing to the previous page. Populated for cursor pagination, ``null`` when using offset pagination or when on the first page.',
    }),
  ),
}).annotate({
  description:
    'Dag Run collection response supporting both offset and cursor pagination.\n\nA single flat model is used instead of a discriminated union\n(``Annotated[Offset | Cursor, Field(discriminator=...)]``) because\nthe OpenAPI ``oneOf`` + ``discriminator`` construct is not handled\ncorrectly by ``@hey-api/openapi-ts`` / ``@7nohe/openapi-react-query-codegen``:\nreturn types degrade to ``unknown`` in JSDoc and can produce\nincorrect TypeScript types (see hey-api/openapi-ts#1613, #3270).',
})

export type DAGRunCollectionResponse = Schema.Schema.Type<typeof DAGRunCollectionResponseSchema>

export const DAGRunPatchBodySchema = Schema.StructWithRest(
  Schema.Struct({
    state: Schema.optionalKey(Schema.Union([DagRunMutableStatesSchema, Schema.Null])),
    note: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 1000, {
            expected: 'a string of at most 1000 characters',
          }),
        ),
        Schema.Null,
      ]),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['state', 'note'].includes(key)),
    ),
  )
  .annotate({ description: 'Dag Run Serializer for PATCH requests.' })

export type DAGRunPatchBody = Schema.Schema.Type<typeof DAGRunPatchBodySchema>

export const DAGRunsBatchBodySchema = Schema.StructWithRest(
  Schema.Struct({
    order_by: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    page_offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
      Schema.withDecodingDefault(Effect.succeed(0)),
    ),
    page_limit: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
      Schema.withDecodingDefault(Effect.succeed(100)),
    ),
    dag_ids: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.Null])),
    states: Schema.optionalKey(
      Schema.Union([Schema.Array(Schema.Union([DagRunStateSchema, Schema.Null])), Schema.Null]),
    ),
    run_after_gte: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        Schema.Null,
      ]),
    ),
    run_after_gt: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        Schema.Null,
      ]),
    ),
    run_after_lte: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        Schema.Null,
      ]),
    ),
    run_after_lt: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        Schema.Null,
      ]),
    ),
    logical_date_gte: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        Schema.Null,
      ]),
    ),
    logical_date_gt: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        Schema.Null,
      ]),
    ),
    logical_date_lte: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        Schema.Null,
      ]),
    ),
    logical_date_lt: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        Schema.Null,
      ]),
    ),
    start_date_gte: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        Schema.Null,
      ]),
    ),
    start_date_gt: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        Schema.Null,
      ]),
    ),
    start_date_lte: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        Schema.Null,
      ]),
    ),
    start_date_lt: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        Schema.Null,
      ]),
    ),
    end_date_gte: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        Schema.Null,
      ]),
    ),
    end_date_gt: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        Schema.Null,
      ]),
    ),
    end_date_lte: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        Schema.Null,
      ]),
    ),
    end_date_lt: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        Schema.Null,
      ]),
    ),
    duration_gte: Schema.optionalKey(Schema.Union([Schema.Number, Schema.Null])),
    duration_gt: Schema.optionalKey(Schema.Union([Schema.Number, Schema.Null])),
    duration_lte: Schema.optionalKey(Schema.Union([Schema.Number, Schema.Null])),
    duration_lt: Schema.optionalKey(Schema.Union([Schema.Number, Schema.Null])),
    conf_contains: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'order_by',
          'page_offset',
          'page_limit',
          'dag_ids',
          'states',
          'run_after_gte',
          'run_after_gt',
          'run_after_lte',
          'run_after_lt',
          'logical_date_gte',
          'logical_date_gt',
          'logical_date_lte',
          'logical_date_lt',
          'start_date_gte',
          'start_date_gt',
          'start_date_lte',
          'start_date_lt',
          'end_date_gte',
          'end_date_gt',
          'end_date_lte',
          'end_date_lt',
          'duration_gte',
          'duration_gt',
          'duration_lte',
          'duration_lt',
          'conf_contains',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'List Dag Runs body for batch endpoint.' })

export type DAGRunsBatchBody = Schema.Schema.Type<typeof DAGRunsBatchBodySchema>

export const DAGSourceResponseSchema = Schema.Struct({
  content: Schema.Union([Schema.String, Schema.Null]),
  dag_id: Schema.String,
  version_number: Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]),
  dag_display_name: Schema.String,
  language: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
}).annotate({ description: 'Dag Source serializer for responses.' })

export type DAGSourceResponse = Schema.Schema.Type<typeof DAGSourceResponseSchema>

export const DAGTagCollectionResponseSchema = Schema.Struct({
  tags: Schema.Array(Schema.String),
  total_entries: Schema.Number.check(Schema.isInt()),
}).annotate({ description: 'Dag Tags Collection serializer for responses.' })

export type DAGTagCollectionResponse = Schema.Schema.Type<typeof DAGTagCollectionResponseSchema>

export const DAGVersionCollectionResponseSchema = Schema.Struct({
  dag_versions: Schema.Array(DagVersionResponseSchema),
  total_entries: Schema.Number.check(Schema.isInt()),
}).annotate({ description: 'Dag Version Collection serializer for responses.' })

export type DAGVersionCollectionResponse = Schema.Schema.Type<
  typeof DAGVersionCollectionResponseSchema
>

export const DagWarningTypeSchema = Schema.Literals([
  'asset conflict',
  'asset partition pending',
  'duplicate dag id',
  'non-existent pool',
  'runtime varying value',
  'task group cycle',
]).annotate({
  description:
    'Enum for DAG warning types.\n\nThis is the set of allowable values for the ``warning_type`` field\nin the DagWarning model.',
})

export type DagWarningType = Schema.Schema.Type<typeof DagWarningTypeSchema>

export const DAGWarningResponseSchema = Schema.Struct({
  dag_id: Schema.String,
  warning_type: Schema.Union([
    DagWarningTypeSchema,
    Schema.String.check(
      Schema.isPattern(/^[a-z][a-z0-9_]*:[a-z0-9_.\-]+$/),
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ),
  ]),
  message: Schema.String,
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  dag_display_name: Schema.String,
}).annotate({ description: 'Dag Warning serializer for responses.' })

export type DAGWarningResponse = Schema.Schema.Type<typeof DAGWarningResponseSchema>

export const DAGWarningCollectionResponseSchema = Schema.Struct({
  dag_warnings: Schema.Array(DAGWarningResponseSchema),
  total_entries: Schema.Number.check(Schema.isInt()),
}).annotate({ description: 'Dag warning collection serializer for responses.' })

export type DAGWarningCollectionResponse = Schema.Schema.Type<
  typeof DAGWarningCollectionResponseSchema
>

export const DagBundleResponseSchema = Schema.Struct({
  name: Schema.String,
  active: Schema.Union([Schema.Boolean, Schema.Null]).annotate({
    description: "Whether the bundle is still present in this deployment's configuration.",
  }),
  version: Schema.Union([Schema.String, Schema.Null]).annotate({
    description:
      'The latest version Airflow has seen for the bundle. Null when the bundle does not support versioning, or when no Dag processor has refreshed it successfully yet.',
  }),
  last_refreshed: Schema.Union([
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    Schema.Null,
  ]).annotate({
    description:
      'When a Dag processor last successfully refreshed the bundle. It advances even when the version did not change, and a failed refresh leaves it untouched.',
  }),
  bundle_url: Schema.Union([Schema.String, Schema.Null]).annotate({
    description:
      'A link to view the bundle at ``version``. Null when the bundle has no URL template, when the template needs a version and the bundle has not been refreshed yet, or when the template cannot be rendered.',
  }),
  team_name: Schema.Union([Schema.String, Schema.Null]).annotate({
    description: 'The team owning the bundle, in a multi-team deployment.',
  }),
  import_error_count: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'Number of Dag import errors recorded against the bundle. Reading the errors themselves is authorized separately, through ``GET /importErrors``.',
  }),
}).annotate({ description: 'Dag bundle serializer for responses.' })

export type DagBundleResponse = Schema.Schema.Type<typeof DagBundleResponseSchema>

export const DagBundleCollectionResponseSchema = Schema.Struct({
  dag_bundles: Schema.Array(DagBundleResponseSchema),
  total_entries: Schema.Number.check(Schema.isInt()),
}).annotate({ description: 'Dag bundle collection response.' })

export type DagBundleCollectionResponse = Schema.Schema.Type<
  typeof DagBundleCollectionResponseSchema
>

export const DagBundleDetailResponseSchema = Schema.Struct({
  name: Schema.String,
  active: Schema.Union([Schema.Boolean, Schema.Null]).annotate({
    description: "Whether the bundle is still present in this deployment's configuration.",
  }),
  version: Schema.Union([Schema.String, Schema.Null]).annotate({
    description:
      'The latest version Airflow has seen for the bundle. Null when the bundle does not support versioning, or when no Dag processor has refreshed it successfully yet.',
  }),
  last_refreshed: Schema.Union([
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    Schema.Null,
  ]).annotate({
    description:
      'When a Dag processor last successfully refreshed the bundle. It advances even when the version did not change, and a failed refresh leaves it untouched.',
  }),
  bundle_url: Schema.Union([Schema.String, Schema.Null]).annotate({
    description:
      'A link to view the bundle at ``version``. Null when the bundle has no URL template, when the template needs a version and the bundle has not been refreshed yet, or when the template cannot be rendered.',
  }),
  team_name: Schema.Union([Schema.String, Schema.Null]).annotate({
    description: 'The team owning the bundle, in a multi-team deployment.',
  }),
  import_error_count: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'Number of Dag import errors recorded against the bundle. Reading the errors themselves is authorized separately, through ``GET /importErrors``.',
  }),
  dag_count: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'Number of live Dags recorded against the bundle, including Dags the caller may not read.',
  }),
}).annotate({ description: 'Dag bundle serializer for the single-bundle response.' })

export type DagBundleDetailResponse = Schema.Schema.Type<typeof DagBundleDetailResponseSchema>

export const DagBundleFileResponseSchema = Schema.Struct({
  relative_fileloc: Schema.String,
  dag_count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of live Dags the file defines, including Dags the caller may not read.',
  }),
  last_parsed_time: Schema.Union([
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    Schema.Null,
  ]).annotate({
    description: 'When the file was last parsed, or null if it has never parsed successfully.',
  }),
  last_parse_duration: Schema.Union([Schema.Number, Schema.Null]).annotate({
    description: 'How long the last successful parse of the file took, in seconds.',
  }),
  import_error_count: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'Number of import errors recorded against the file, which is at most one. Reading the error itself is authorized separately, through ``GET /importErrors``.',
  }),
  can_read_import_error: Schema.Boolean.annotate({
    description:
      "Whether the caller may read the file's import error through ``GET /importErrors``, possibly with its stack trace redacted. Always false when the file has no error.",
  }),
}).annotate({ description: 'A file in a Dag bundle, as the Dag processor last saw it.' })

export type DagBundleFileResponse = Schema.Schema.Type<typeof DagBundleFileResponseSchema>

export const DagBundleFileCollectionResponseSchema = Schema.Struct({
  dag_bundle_files: Schema.Array(DagBundleFileResponseSchema),
  total_entries: Schema.Number.check(Schema.isInt()),
}).annotate({ description: 'Dag bundle file collection response.' })

export type DagBundleFileCollectionResponse = Schema.Schema.Type<
  typeof DagBundleFileCollectionResponseSchema
>

export const DetailedHealthStatusSchema = Schema.Literals(['healthy', 'degraded', 'down']).annotate(
  { description: "How much of a component's work has a live instance covering it." },
)

export type DetailedHealthStatus = Schema.Schema.Type<typeof DetailedHealthStatusSchema>

export const DagProcessorInstanceInfoResponseSchema = Schema.Struct({
  hostname: Schema.Union([Schema.String, Schema.Null]),
  latest_dag_processor_heartbeat: Schema.Union([Schema.String, Schema.Null]),
  bundle_names: Schema.Union([Schema.Array(Schema.String), Schema.Null]),
}).annotate({ description: 'Dag processor instance info serializer for responses.' })

export type DagProcessorInstanceInfoResponse = Schema.Schema.Type<
  typeof DagProcessorInstanceInfoResponseSchema
>

export const DagProcessorInfoResponseSchema = Schema.Struct({
  status: Schema.Union([HealthStatusSchema, Schema.Null]),
  latest_dag_processor_heartbeat: Schema.Union([Schema.String, Schema.Null]),
  detailed_status: Schema.Union([DetailedHealthStatusSchema, Schema.Null]),
  instances: Schema.optionalKey(
    Schema.Union([Schema.Array(DagProcessorInstanceInfoResponseSchema), Schema.Null]),
  ),
}).annotate({ description: 'DagProcessor info serializer for responses.' })

export type DagProcessorInfoResponse = Schema.Schema.Type<typeof DagProcessorInfoResponseSchema>

export const DagStatsStateResponseSchema = Schema.Struct({
  state: DagRunStateSchema,
  count: Schema.Number.check(Schema.isInt()),
}).annotate({ description: 'DagStatsState serializer for responses.' })

export type DagStatsStateResponse = Schema.Schema.Type<typeof DagStatsStateResponseSchema>

export const DagStatsResponseSchema = Schema.Struct({
  dag_id: Schema.String,
  dag_display_name: Schema.String,
  stats: Schema.Array(DagStatsStateResponseSchema),
}).annotate({ description: 'Dag Stats serializer for responses.' })

export type DagStatsResponse = Schema.Schema.Type<typeof DagStatsResponseSchema>

export const DagStatsCollectionResponseSchema = Schema.Struct({
  dags: Schema.Array(DagStatsResponseSchema),
  total_entries: Schema.Number.check(Schema.isInt()),
}).annotate({ description: 'Dag Stats Collection serializer for responses.' })

export type DagStatsCollectionResponse = Schema.Schema.Type<typeof DagStatsCollectionResponseSchema>

export const DagVersionDiffCategorySchema = Schema.Literals([
  'asset',
  'authorization',
  'callback',
  'deadline',
  'dependency',
  'metadata',
  'param',
  'provenance',
  'schedule',
  'task',
  'unknown',
]).annotate({
  description: 'What part of a Dag a difference belongs to. Mirrors ``DiffCategory``.',
})

export type DagVersionDiffCategory = Schema.Schema.Type<typeof DagVersionDiffCategorySchema>

export const DagVersionDiffOperationSchema = Schema.Literals([
  'added',
  'removed',
  'changed',
]).annotate({ description: 'How a difference presents at its path.' })

export type DagVersionDiffOperation = Schema.Schema.Type<typeof DagVersionDiffOperationSchema>

export const DagVersionDiffImpactSchema = Schema.Literals([
  'authorization',
  'execution',
  'metadata',
  'provenance',
  'unknown',
]).annotate({ description: 'What a difference affects. Mirrors ``DiffImpact``.' })

export type DagVersionDiffImpact = Schema.Schema.Type<typeof DagVersionDiffImpactSchema>

export const DagVersionDiffChangeResponseSchema = Schema.Struct({
  path: Schema.String,
  operation: DagVersionDiffOperationSchema,
  category: DagVersionDiffCategorySchema,
  impact: DagVersionDiffImpactSchema,
  occurrence_count: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'How many underlying changes this record stands for. Always 1 when values are disclosed, since each change is then its own record; a redacted record merges every change sharing its path and operation.',
  }),
  before_digest: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Null]).annotate({
      description:
        'SHA-256 over the canonical JSON of `before_value`. Present only when values are disclosed, and null when the change has no before side.',
    }),
  ),
  after_digest: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Null]).annotate({
      description:
        'SHA-256 over the canonical JSON of `after_value`. Present only when values are disclosed, and null when the change has no after side.',
    }),
  ),
  before_value: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'The value this path held in the base version. Present only when values are disclosed, and omitted entirely when the change has no before side — which is how an absent side is told apart from a stored null.',
    }),
  ),
  after_value: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'The value this path holds in the target version. Present only when values are disclosed, and omitted entirely when the change has no after side — which is how an absent side is told apart from a stored null.',
    }),
  ),
}).annotate({ description: 'One structural difference between two stored Dag versions.' })

export type DagVersionDiffChangeResponse = Schema.Schema.Type<
  typeof DagVersionDiffChangeResponseSchema
>

export const DagVersionDiffModeSchema = Schema.Literals(['observed_state', 'unavailable']).annotate(
  { description: 'Whether a comparison could be made at all.' },
)

export type DagVersionDiffMode = Schema.Schema.Type<typeof DagVersionDiffModeSchema>

export const DagVersionDiffSerializerVersionsSchema = Schema.Struct({
  base: Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]),
  target: Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]),
}).annotate({
  description:
    'Which Dag serializer format each compared version was stored under.\n\nUnrelated to ``diff_schema_version``, which versions this payload rather than the\nserialized Dags it describes.',
})

export type DagVersionDiffSerializerVersions = Schema.Schema.Type<
  typeof DagVersionDiffSerializerVersionsSchema
>

export const DagVersionDiffValuesStatusSchema = Schema.Literals([
  'available',
  'unavailable',
]).annotate({ description: 'Whether values were disclosed. Mirrors ``ValuesStatus``.' })

export type DagVersionDiffValuesStatus = Schema.Schema.Type<typeof DagVersionDiffValuesStatusSchema>

export const DagVersionDiffResponseSchema = Schema.Struct({
  diff_schema_version: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Wire format of this payload. Incremented when its shape changes.',
  }),
  base_version_number: Schema.Number.check(Schema.isInt()),
  target_version_number: Schema.Number.check(Schema.isInt()),
  serializer_versions: DagVersionDiffSerializerVersionsSchema,
  mode: DagVersionDiffModeSchema,
  unavailable_reason: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Null]).annotate({
      description: 'Why no comparison could be made. Populated only when `mode` is `unavailable`.',
    }),
  ),
  values_status: DagVersionDiffValuesStatusSchema,
  truncated: Schema.Boolean.annotate({
    description:
      'Whether a change at a path not already in `changes` was dropped to stay within `max_changes`. Paths that are absent are absent, not unchanged.',
  }),
  total_changes: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'Underlying changes across every disclosed path, not the number of records. Exact when `truncated` is false; a lower bound when it is true, because the changes at dropped paths are not counted.',
  }),
  changes: Schema.Array(DagVersionDiffChangeResponseSchema),
}).annotate({ description: 'Observed-state difference between two stored Dag versions.' })

export type DagVersionDiffResponse = Schema.Schema.Type<typeof DagVersionDiffResponseSchema>

export const DryRunBackfillResponseSchema = Schema.Struct({
  logical_date: Schema.Union([
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    Schema.Null,
  ]),
  partition_key: Schema.Union([Schema.String, Schema.Null]),
  partition_date: Schema.Union([
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    Schema.Null,
  ]),
}).annotate({ description: 'Backfill serializer for responses in dry-run mode.' })

export type DryRunBackfillResponse = Schema.Schema.Type<typeof DryRunBackfillResponseSchema>

export const DryRunBackfillCollectionResponseSchema = Schema.Struct({
  backfills: Schema.Array(DryRunBackfillResponseSchema),
  total_entries: Schema.Number.check(Schema.isInt()),
}).annotate({ description: 'Backfill collection serializer for responses in dry-run mode.' })

export type DryRunBackfillCollectionResponse = Schema.Schema.Type<
  typeof DryRunBackfillCollectionResponseSchema
>

export const EventLogResponseSchema = Schema.Struct({
  event_log_id: Schema.Number.check(Schema.isInt()),
  when: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  task_instance_id: Schema.optionalKey(
    Schema.Union([Schema.String.check(Schema.isUUID()), Schema.Null]),
  ),
  dag_id: Schema.Union([Schema.String, Schema.Null]),
  task_id: Schema.Union([Schema.String, Schema.Null]),
  run_id: Schema.Union([Schema.String, Schema.Null]),
  map_index: Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]),
  try_number: Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]),
  event: Schema.String,
  logical_date: Schema.Union([
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    Schema.Null,
  ]),
  owner: Schema.Union([Schema.String, Schema.Null]),
  owner_display_name: Schema.Union([Schema.String, Schema.Null]),
  extra: Schema.Union([Schema.String, Schema.Null]),
  dag_display_name: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  task_display_name: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  team_name: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
}).annotate({ description: 'Event Log Response.' })

export type EventLogResponse = Schema.Schema.Type<typeof EventLogResponseSchema>

export const EventLogCollectionResponseSchema = Schema.Struct({
  event_logs: Schema.Array(EventLogResponseSchema),
  total_entries: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'Number of matching items. For offset pagination this is the exact total. For cursor pagination it is capped at ``total_entries_limit``; a value equal to that limit means at least that many items match.',
  }),
  total_entries_limit: Schema.optionalKey(
    Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
      description:
        'Cap applied to ``total_entries`` under cursor pagination. ``null`` for offset pagination, where ``total_entries`` is exact.',
    }),
  ),
  next_cursor: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Null]).annotate({
      description:
        'Token pointing to the next page. Populated for cursor pagination, ``null`` when using offset pagination or when there is no next page.',
    }),
  ),
  previous_cursor: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Null]).annotate({
      description:
        'Token pointing to the previous page. Populated for cursor pagination, ``null`` when using offset pagination or when on the first page.',
    }),
  ),
}).annotate({
  description: 'Event Log collection response supporting both offset and cursor pagination.',
})

export type EventLogCollectionResponse = Schema.Schema.Type<typeof EventLogCollectionResponseSchema>

export const HealthCheckResultSchema = Schema.Literals([
  'healthy',
  'unhealthy',
  'unknown',
]).annotate({
  description:
    'Explicit outcome of a component\'s own last health check.\n\nSeparate from whether the Job row itself is alive: a row can be alive (recent heartbeat) while\nthis stays UNKNOWN because the check hasn\'t completed yet, raised, or was never implemented.\nCollapsing all of that into "no heartbeat means unhealthy" makes a real failure indistinguishable\nfrom "never checked" or "check is hanging", which is why this is a value of its own rather than\nbeing inferred from heartbeat recency.',
})

export type HealthCheckResult = Schema.Schema.Type<typeof HealthCheckResultSchema>

export const ExecutorInstanceInfoResponseSchema = Schema.Struct({
  hostname: Schema.Union([Schema.String, Schema.Null]),
  executor: Schema.Union([Schema.String, Schema.Null]),
  latest_executor_heartbeat: Schema.Union([Schema.String, Schema.Null]),
  team_names: Schema.Array(Schema.String),
  health_check_result: Schema.Union([HealthCheckResultSchema, Schema.Null]),
}).annotate({ description: 'Executor instance info serializer for responses.' })

export type ExecutorInstanceInfoResponse = Schema.Schema.Type<
  typeof ExecutorInstanceInfoResponseSchema
>

export const ExecutorInfoResponseSchema = Schema.Struct({
  status: Schema.Union([HealthStatusSchema, Schema.Null]),
  latest_executor_heartbeat: Schema.Union([Schema.String, Schema.Null]),
  detailed_status: Schema.Union([DetailedHealthStatusSchema, Schema.Null]),
  instances: Schema.optionalKey(
    Schema.Union([Schema.Array(ExecutorInstanceInfoResponseSchema), Schema.Null]),
  ),
}).annotate({ description: 'Executor info serializer for responses.' })

export type ExecutorInfoResponse = Schema.Schema.Type<typeof ExecutorInfoResponseSchema>

export const ExternalLogUrlResponseSchema = Schema.Struct({ url: Schema.String }).annotate({
  description: 'Response for the external log URL endpoint.',
})

export type ExternalLogUrlResponse = Schema.Schema.Type<typeof ExternalLogUrlResponseSchema>

export const PluginAppliesToResponseSchema = Schema.Record(
  Schema.String,
  Schema.Array(Schema.String),
).annotate({
  description:
    'Serializer for the optional scoping criteria of a UI plugin.\n\nAn open map of dotted field path to the values that path may take -- not a closed set of\ncriteria. ``{"state": ["failed"], "dag.tags.name": ["ml"]}`` scopes to failed entities of\nml-tagged Dags. An unqualified path is rooted at the entity the ``destination`` is about;\na path may instead name a related record (``dag``, ``dag_run``, ``task``, ``task_instance``)\nas its first segment. Matching is equality against the listed values, OR within a path and\nAND across paths, and is evaluated client-side.',
})

export type PluginAppliesToResponse = Schema.Schema.Type<typeof PluginAppliesToResponseSchema>

export const ExternalViewResponseSchema = Schema.Struct({
  name: Schema.String,
  icon: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  icon_dark_mode: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  url_route: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  category: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  nav_top_level: Schema.Union([Schema.Boolean, Schema.Null]).pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ),
  applies_to: Schema.optionalKey(Schema.Union([PluginAppliesToResponseSchema, Schema.Null])),
  show_icon_with_label: Schema.Union([Schema.Boolean, Schema.Null]).pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ),
  href: Schema.String,
  destination: Schema.Literals([
    'nav',
    'dag',
    'dag_run',
    'task',
    'task_instance',
    'asset',
    'base',
  ]).pipe(Schema.withDecodingDefault(Effect.succeed('nav'))),
}).annotate({ description: 'Serializer for External View Plugin responses.' })

export type ExternalViewResponse = Schema.Schema.Type<typeof ExternalViewResponseSchema>

export const ExtraLinkCollectionResponseSchema = Schema.Struct({
  extra_links: Schema.Record(Schema.String, Schema.Union([Schema.String, Schema.Null])),
  total_entries: Schema.Number.check(Schema.isInt()),
}).annotate({ description: 'Extra Links Response.' })

export type ExtraLinkCollectionResponse = Schema.Schema.Type<
  typeof ExtraLinkCollectionResponseSchema
>

export const FastAPIAppResponseSchema = Schema.Struct({
  app: Schema.String,
  url_prefix: Schema.String,
  name: Schema.String,
}).annotate({ description: 'Serializer for Plugin FastAPI App responses.' })

export type FastAPIAppResponse = Schema.Schema.Type<typeof FastAPIAppResponseSchema>

export const FastAPIRootMiddlewareResponseSchema = Schema.Struct({
  middleware: Schema.String,
  name: Schema.String,
}).annotate({ description: 'Serializer for Plugin FastAPI root middleware responses.' })

export type FastAPIRootMiddlewareResponse = Schema.Schema.Type<
  typeof FastAPIRootMiddlewareResponseSchema
>

export const HITLUserSchema = Schema.Struct({ id: Schema.String, name: Schema.String }).annotate({
  description: 'Schema for a Human-in-the-loop users.',
})

export type HITLUser = Schema.Schema.Type<typeof HITLUserSchema>

export const HITLDetailSchema = Schema.Struct({
  options: Schema.Array(Schema.String).check(Schema.isMinLength(1)),
  subject: Schema.String,
  body: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  defaults: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.Null])),
  multiple: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  params: Schema.optionalKey(Schema.Unknown),
  assigned_users: Schema.optionalKey(Schema.Array(HITLUserSchema)),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  responded_by_user: Schema.optionalKey(Schema.Union([HITLUserSchema, Schema.Null])),
  responded_at: Schema.optionalKey(
    Schema.Union([
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      Schema.Null,
    ]),
  ),
  chosen_options: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.Null])),
  params_input: Schema.optionalKey(Schema.Unknown),
  response_received: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  task_instance: TaskInstanceResponseSchema,
}).annotate({ description: 'Schema for Human-in-the-loop detail.' })

export type HITLDetail = Schema.Schema.Type<typeof HITLDetailSchema>

export const HITLDetailCollectionSchema = Schema.Struct({
  hitl_details: Schema.Array(HITLDetailSchema),
  total_entries: Schema.Number.check(Schema.isInt()),
}).annotate({ description: 'Schema for a collection of Human-in-the-loop details.' })

export type HITLDetailCollection = Schema.Schema.Type<typeof HITLDetailCollectionSchema>

export const TaskInstanceHistoryResponseSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()),
  task_id: Schema.String,
  dag_id: Schema.String,
  dag_run_id: Schema.String,
  map_index: Schema.Number.check(Schema.isInt()),
  region_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  region_index: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  loop_iteration: Schema.optionalKey(Schema.Union([LoopIterationResponseSchema, Schema.Null])),
  start_date: Schema.Union([
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    Schema.Null,
  ]),
  end_date: Schema.Union([
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    Schema.Null,
  ]),
  duration: Schema.Union([Schema.Number, Schema.Null]),
  state: Schema.Union([TaskInstanceStateSchema, Schema.Null]),
  try_number: Schema.Number.check(Schema.isInt()),
  max_tries: Schema.Number.check(Schema.isInt()),
  task_display_name: Schema.String,
  dag_display_name: Schema.String,
  hostname: Schema.Union([Schema.String, Schema.Null]),
  unixname: Schema.Union([Schema.String, Schema.Null]),
  pool: Schema.String,
  pool_slots: Schema.Number.check(Schema.isInt()),
  queue: Schema.Union([Schema.String, Schema.Null]),
  priority_weight: Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]),
  operator: Schema.Union([Schema.String, Schema.Null]),
  operator_name: Schema.Union([Schema.String, Schema.Null]),
  queued_when: Schema.Union([
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    Schema.Null,
  ]),
  scheduled_when: Schema.Union([
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    Schema.Null,
  ]),
  pid: Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]),
  executor: Schema.Union([Schema.String, Schema.Null]),
  executor_config: Schema.String,
  dag_version: Schema.Union([DagVersionResponseSchema, Schema.Null]),
  note: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  state_reason: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Null]).annotate({
      description: 'The reason this try ended, as recorded by a retry policy.',
    }),
  ),
  retry_at: Schema.optionalKey(
    Schema.Union([
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      Schema.Null,
    ]).annotate({
      description:
        'When a task instance waiting to be retried becomes due. Only set in the up_for_retry state.',
    }),
  ),
}).annotate({ description: 'TaskInstanceHistory serializer for responses.' })

export type TaskInstanceHistoryResponse = Schema.Schema.Type<
  typeof TaskInstanceHistoryResponseSchema
>

export const HITLDetailHistorySchema = Schema.Struct({
  options: Schema.Array(Schema.String).check(Schema.isMinLength(1)),
  subject: Schema.String,
  body: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  defaults: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.Null])),
  multiple: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  params: Schema.optionalKey(Schema.Unknown),
  assigned_users: Schema.optionalKey(Schema.Array(HITLUserSchema)),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  responded_by_user: Schema.optionalKey(Schema.Union([HITLUserSchema, Schema.Null])),
  responded_at: Schema.optionalKey(
    Schema.Union([
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      Schema.Null,
    ]),
  ),
  chosen_options: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.Null])),
  params_input: Schema.optionalKey(Schema.Unknown),
  response_received: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  task_instance: TaskInstanceHistoryResponseSchema,
}).annotate({ description: 'Schema for Human-in-the-loop detail history.' })

export type HITLDetailHistory = Schema.Schema.Type<typeof HITLDetailHistorySchema>

export const HITLDetailResponseSchema = Schema.Struct({
  responded_by: HITLUserSchema,
  responded_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  chosen_options: Schema.Array(Schema.String).check(Schema.isMinLength(1)),
  params_input: Schema.optionalKey(Schema.Unknown),
}).annotate({ description: 'Response of updating a Human-in-the-loop detail.' })

export type HITLDetailResponse = Schema.Schema.Type<typeof HITLDetailResponseSchema>

export const HTTPExceptionResponseSchema = Schema.Struct({
  detail: Schema.Union([Schema.String, Schema.Unknown]),
}).annotate({ description: 'HTTPException Model used for error response.' })

export type HTTPExceptionResponse = Schema.Schema.Type<typeof HTTPExceptionResponseSchema>

export const ValidationErrorSchema = Schema.Struct({
  loc: Schema.Array(Schema.Union([Schema.String, Schema.Number.check(Schema.isInt())])),
  msg: Schema.String,
  type: Schema.String,
  input: Schema.optionalKey(Schema.Unknown),
  ctx: Schema.optionalKey(Schema.Struct({})),
})

export type ValidationError = Schema.Schema.Type<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = Schema.Struct({
  detail: Schema.optionalKey(Schema.Array(ValidationErrorSchema)),
})

export type HTTPValidationError = Schema.Schema.Type<typeof HTTPValidationErrorSchema>

export const SchedulerInstanceInfoResponseSchema = Schema.Struct({
  hostname: Schema.Union([Schema.String, Schema.Null]),
  latest_scheduler_heartbeat: Schema.Union([Schema.String, Schema.Null]),
}).annotate({ description: 'Scheduler instance info serializer for responses.' })

export type SchedulerInstanceInfoResponse = Schema.Schema.Type<
  typeof SchedulerInstanceInfoResponseSchema
>

export const SchedulerInfoResponseSchema = Schema.Struct({
  status: Schema.Union([HealthStatusSchema, Schema.Null]),
  latest_scheduler_heartbeat: Schema.Union([Schema.String, Schema.Null]),
  detailed_status: Schema.Union([DetailedHealthStatusSchema, Schema.Null]),
  instances: Schema.optionalKey(
    Schema.Union([Schema.Array(SchedulerInstanceInfoResponseSchema), Schema.Null]),
  ),
}).annotate({ description: 'Scheduler info serializer for responses.' })

export type SchedulerInfoResponse = Schema.Schema.Type<typeof SchedulerInfoResponseSchema>

export const TriggererInstanceInfoResponseSchema = Schema.Struct({
  hostname: Schema.Union([Schema.String, Schema.Null]),
  latest_triggerer_heartbeat: Schema.Union([Schema.String, Schema.Null]),
  team_names: Schema.Array(Schema.String),
}).annotate({ description: 'Triggerer instance info serializer for responses.' })

export type TriggererInstanceInfoResponse = Schema.Schema.Type<
  typeof TriggererInstanceInfoResponseSchema
>

export const TriggererInfoResponseSchema = Schema.Struct({
  status: Schema.Union([HealthStatusSchema, Schema.Null]),
  latest_triggerer_heartbeat: Schema.Union([Schema.String, Schema.Null]),
  detailed_status: Schema.Union([DetailedHealthStatusSchema, Schema.Null]),
  instances: Schema.optionalKey(
    Schema.Union([Schema.Array(TriggererInstanceInfoResponseSchema), Schema.Null]),
  ),
}).annotate({ description: 'Triggerer info serializer for responses.' })

export type TriggererInfoResponse = Schema.Schema.Type<typeof TriggererInfoResponseSchema>

export const HealthInfoResponseSchema = Schema.Struct({
  metadatabase: BaseInfoResponseSchema,
  scheduler: SchedulerInfoResponseSchema,
  triggerer: TriggererInfoResponseSchema,
  dag_processor: Schema.optionalKey(Schema.Union([DagProcessorInfoResponseSchema, Schema.Null])),
  executor: Schema.optionalKey(Schema.Union([ExecutorInfoResponseSchema, Schema.Null])),
}).annotate({ description: 'Health serializer for responses.' })

export type HealthInfoResponse = Schema.Schema.Type<typeof HealthInfoResponseSchema>

export const ImportErrorResponseSchema = Schema.Struct({
  import_error_id: Schema.Number.check(Schema.isInt()),
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  filename: Schema.String,
  source_reference: Schema.Union([Schema.String, Schema.Null]),
  bundle_name: Schema.Union([Schema.String, Schema.Null]),
  stack_trace: Schema.String,
  file_token: Schema.String.annotate({
    description: 'Return a signed token identifying the file, used to request its reparse.',
    readOnly: true,
  }),
}).annotate({ description: 'Import Error Response.' })

export type ImportErrorResponse = Schema.Schema.Type<typeof ImportErrorResponseSchema>

export const ImportErrorCollectionResponseSchema = Schema.Struct({
  import_errors: Schema.Array(ImportErrorResponseSchema),
  total_entries: Schema.Number.check(Schema.isInt()),
}).annotate({ description: 'Import Error Collection Response.' })

export type ImportErrorCollectionResponse = Schema.Schema.Type<
  typeof ImportErrorCollectionResponseSchema
>

export const JobCollectionResponseSchema = Schema.Struct({
  jobs: Schema.Array(JobResponseSchema),
  total_entries: Schema.Number.check(Schema.isInt()),
}).annotate({ description: 'Job Collection Response.' })

export type JobCollectionResponse = Schema.Schema.Type<typeof JobCollectionResponseSchema>

export const MaterializeAssetBodySchema = Schema.StructWithRest(
  Schema.Struct({
    dag_run_id: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    data_interval_start: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        Schema.Null,
      ]),
    ),
    data_interval_end: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        Schema.Null,
      ]),
    ),
    logical_date: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        Schema.Null,
      ]),
    ),
    run_after: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        Schema.Null,
      ]),
    ),
    conf: Schema.optionalKey(Schema.Union([Schema.Unknown, Schema.Null])),
    note: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    partition_key: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    bundle_version: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    drain_dag: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description:
        'Drain the Dag together with this run. Draining changes the whole Dag: unfinished runs can start or resume except those held by paused backfills. No scheduled runs are created, and the Dag pauses once all unfinished runs finish. Paused backfills must be resumed for draining to complete. Requires the same permission as pausing the Dag.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'dag_run_id',
          'data_interval_start',
          'data_interval_end',
          'logical_date',
          'run_after',
          'conf',
          'note',
          'partition_key',
          'bundle_version',
          'drain_dag',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Materialize asset request.' })

export type MaterializeAssetBody = Schema.Schema.Type<typeof MaterializeAssetBodySchema>

export const PatchTaskInstanceBodySchema = Schema.StructWithRest(
  Schema.Struct({
    new_state: Schema.optionalKey(Schema.Union([TaskInstanceStateSchema, Schema.Null])),
    region_id: Schema.optionalKey(
      Schema.Union([Schema.String.check(Schema.isUUID()), Schema.Null]),
    ),
    region_index: Schema.optionalKey(
      Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]),
    ),
    note: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 1000, {
            expected: 'a string of at most 1000 characters',
          }),
        ),
        Schema.Null,
      ]),
    ),
    include_upstream: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
    include_downstream: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
    include_future: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
    include_past: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'new_state',
          'region_id',
          'region_index',
          'note',
          'include_upstream',
          'include_downstream',
          'include_future',
          'include_past',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Request body for patching task instance state.' })

export type PatchTaskInstanceBody = Schema.Schema.Type<typeof PatchTaskInstanceBodySchema>

export const ReactAppResponseSchema = Schema.Struct({
  name: Schema.String,
  icon: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  icon_dark_mode: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  url_route: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  category: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  nav_top_level: Schema.Union([Schema.Boolean, Schema.Null]).pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ),
  applies_to: Schema.optionalKey(Schema.Union([PluginAppliesToResponseSchema, Schema.Null])),
  show_icon_with_label: Schema.Union([Schema.Boolean, Schema.Null]).pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ),
  bundle_url: Schema.String,
  destination: Schema.Literals([
    'nav',
    'dag',
    'dag_run',
    'task',
    'task_instance',
    'asset',
    'base',
    'dashboard',
    'dag_overview',
    'task_overview',
  ]).pipe(Schema.withDecodingDefault(Effect.succeed('nav'))),
}).annotate({ description: 'Serializer for React App Plugin responses.' })

export type ReactAppResponse = Schema.Schema.Type<typeof ReactAppResponseSchema>

export const PluginLinkActionResponseSchema = Schema.Struct({
  name: Schema.String,
  destination: Schema.Literals(['dag', 'dag_run', 'task_instance']),
  icon: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  icon_dark_mode: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  applies_to: Schema.optionalKey(Schema.Union([PluginAppliesToResponseSchema, Schema.Null])),
  action_type: Schema.Literal('link'),
  href: Schema.String,
}).annotate({ description: 'Serializer for a UI action that opens a URL.' })

export type PluginLinkActionResponse = Schema.Schema.Type<typeof PluginLinkActionResponseSchema>

export const PluginReactActionResponseSchema = Schema.Struct({
  name: Schema.String,
  destination: Schema.Literals(['dag', 'dag_run', 'task_instance']),
  icon: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  icon_dark_mode: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  applies_to: Schema.optionalKey(Schema.Union([PluginAppliesToResponseSchema, Schema.Null])),
  action_type: Schema.Literal('react'),
  bundle_url: Schema.String,
}).annotate({
  description: 'Serializer for a UI action that mounts a React component behind a button.',
})

export type PluginReactActionResponse = Schema.Schema.Type<typeof PluginReactActionResponseSchema>

export const PluginResponseSchema = Schema.Struct({
  name: Schema.String,
  team_name: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  macros: Schema.Array(Schema.String),
  flask_blueprints: Schema.Array(Schema.String),
  fastapi_apps: Schema.Array(FastAPIAppResponseSchema),
  fastapi_root_middlewares: Schema.Array(FastAPIRootMiddlewareResponseSchema),
  external_views: Schema.Array(ExternalViewResponseSchema).annotate({
    description:
      "Aggregate all external views. Both 'external_views' and 'appbuilder_menu_items' are included here.",
  }),
  react_apps: Schema.Array(ReactAppResponseSchema),
  ui_actions: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        (() => {
          const M0 = PluginLinkActionResponseSchema
          const M1 = Schema.Struct({ action_type: Schema.Literal('link') })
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
          const M0 = PluginReactActionResponseSchema
          const M1 = Schema.Struct({ action_type: Schema.Literal('react') })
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
      ]),
    ).annotate({
      description:
        'User-defined actions rendered on Dag, Dag Run, and Task Instance table rows and header cards.',
    }),
  ),
  appbuilder_views: Schema.Array(AppBuilderViewResponseSchema),
  appbuilder_menu_items: Schema.Array(AppBuilderMenuItemResponseSchema).annotate({
    jsonSchemaDeprecated: true,
  }),
  global_operator_extra_links: Schema.Array(Schema.String),
  operator_extra_links: Schema.Array(Schema.String),
  source: Schema.String,
  listeners: Schema.Array(Schema.String),
  timetables: Schema.Array(Schema.String),
}).annotate({ description: 'Plugin serializer.' })

export type PluginResponse = Schema.Schema.Type<typeof PluginResponseSchema>

export const PluginCollectionResponseSchema = Schema.Struct({
  plugins: Schema.Array(PluginResponseSchema),
  total_entries: Schema.Number.check(Schema.isInt()),
}).annotate({ description: 'Plugin Collection serializer.' })

export type PluginCollectionResponse = Schema.Schema.Type<typeof PluginCollectionResponseSchema>

export const PluginImportErrorResponseSchema = Schema.Struct({
  source: Schema.String,
  error: Schema.String,
}).annotate({ description: 'Plugin Import Error serializer for responses.' })

export type PluginImportErrorResponse = Schema.Schema.Type<typeof PluginImportErrorResponseSchema>

export const PluginImportErrorCollectionResponseSchema = Schema.Struct({
  import_errors: Schema.Array(PluginImportErrorResponseSchema),
  total_entries: Schema.Number.check(Schema.isInt()),
}).annotate({ description: 'Plugin Import Error Collection serializer.' })

export type PluginImportErrorCollectionResponse = Schema.Schema.Type<
  typeof PluginImportErrorCollectionResponseSchema
>

export const PoolResponseSchema = Schema.Struct({
  name: Schema.String,
  slots: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(-1)).annotate({
    description: 'Number of slots. Use -1 for unlimited.',
  }),
  description: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  include_deferred: Schema.Boolean,
  occupied_slots: Schema.Number.check(Schema.isInt()),
  running_slots: Schema.Number.check(Schema.isInt()),
  queued_slots: Schema.Number.check(Schema.isInt()),
  scheduled_slots: Schema.Number.check(Schema.isInt()),
  open_slots: Schema.Number.check(Schema.isInt()),
  deferred_slots: Schema.Number.check(Schema.isInt()),
  team_name: Schema.Union([Schema.String, Schema.Null]),
}).annotate({ description: 'Pool serializer for responses.' })

export type PoolResponse = Schema.Schema.Type<typeof PoolResponseSchema>

export const PoolCollectionResponseSchema = Schema.Struct({
  pools: Schema.Array(PoolResponseSchema),
  total_entries: Schema.Number.check(Schema.isInt()),
}).annotate({ description: 'Pool Collection serializer for responses.' })

export type PoolCollectionResponse = Schema.Schema.Type<typeof PoolCollectionResponseSchema>

export const PoolPatchBodySchema = Schema.StructWithRest(
  Schema.Struct({
    pool: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    slots: Schema.optionalKey(
      Schema.Union([
        Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(-1)).annotate({
          description: 'Number of slots. Use -1 for unlimited.',
        }),
        Schema.Null,
      ]),
    ),
    description: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    include_deferred: Schema.optionalKey(Schema.Union([Schema.Boolean, Schema.Null])),
    team_name: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 50, {
            expected: 'a string of at most 50 characters',
          }),
        ),
        Schema.Null,
      ]),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['pool', 'slots', 'description', 'include_deferred', 'team_name'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Pool serializer for patch bodies.' })

export type PoolPatchBody = Schema.Schema.Type<typeof PoolPatchBodySchema>

export const ProviderAssetUriInfoSchema = Schema.Struct({
  schemes: Schema.Array(Schema.String),
  handler: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  factory: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  to_openlineage_converter: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
}).annotate({ description: 'Asset URI scheme handling provided by a provider.' })

export type ProviderAssetUriInfo = Schema.Schema.Type<typeof ProviderAssetUriInfoSchema>

export const ProviderResponseSchema = Schema.Struct({
  package_name: Schema.String,
  description: Schema.String,
  version: Schema.String,
  documentation_url: Schema.Union([Schema.String, Schema.Null]),
}).annotate({ description: 'Provider serializer for responses.' })

export type ProviderResponse = Schema.Schema.Type<typeof ProviderResponseSchema>

export const ProviderCollectionResponseSchema = Schema.Struct({
  providers: Schema.Array(ProviderResponseSchema),
  total_entries: Schema.Number.check(Schema.isInt()),
}).annotate({ description: 'Provider Collection serializer for responses.' })

export type ProviderCollectionResponse = Schema.Schema.Type<typeof ProviderCollectionResponseSchema>

export const ProviderConfigOptionInfoSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  version_added: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  type: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  example: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Number.check(Schema.isInt()), Schema.Number, Schema.Null]),
  ),
  default: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Number.check(Schema.isInt()), Schema.Number, Schema.Null]),
  ),
  sensitive: Schema.optionalKey(Schema.Union([Schema.Boolean, Schema.Null])),
  is_template: Schema.optionalKey(Schema.Union([Schema.Boolean, Schema.Null])),
  see_also: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
}).annotate({ description: 'Configuration option contributed by a provider.' })

export type ProviderConfigOptionInfo = Schema.Schema.Type<typeof ProviderConfigOptionInfoSchema>

export const ProviderConfigSectionInfoSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  options: Schema.optionalKey(Schema.Record(Schema.String, ProviderConfigOptionInfoSchema)),
}).annotate({ description: 'Configuration section contributed by a provider.' })

export type ProviderConfigSectionInfo = Schema.Schema.Type<typeof ProviderConfigSectionInfoSchema>

export const ProviderConnectionFieldInfoSchema = Schema.Struct({
  label: Schema.String,
  description: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  schema: Schema.Unknown,
}).annotate({
  description: 'Custom connection field a connection type stores in ``Connection.extra``.',
})

export type ProviderConnectionFieldInfo = Schema.Schema.Type<
  typeof ProviderConnectionFieldInfoSchema
>

export const ProviderConnectionUiFieldBehaviourInfoSchema = Schema.Struct({
  hidden_fields: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.Null])),
  relabeling: Schema.optionalKey(
    Schema.Union([Schema.Record(Schema.String, Schema.String), Schema.Null]),
  ),
  placeholders: Schema.optionalKey(
    Schema.Union([Schema.Record(Schema.String, Schema.String), Schema.Null]),
  ),
}).annotate({
  description: 'Customizations a connection type applies to the standard connection form fields.',
})

export type ProviderConnectionUiFieldBehaviourInfo = Schema.Schema.Type<
  typeof ProviderConnectionUiFieldBehaviourInfoSchema
>

export const ProviderConnectionTypeInfoSchema = Schema.Struct({
  connection_type: Schema.String,
  hook_class_name: Schema.String,
  hook_name: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  ui_field_behaviour: Schema.optionalKey(
    Schema.Union([ProviderConnectionUiFieldBehaviourInfoSchema, Schema.Null]),
  ),
  conn_fields: Schema.optionalKey(
    Schema.Union([Schema.Record(Schema.String, ProviderConnectionFieldInfoSchema), Schema.Null]),
  ),
  external_services: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.Null])),
}).annotate({ description: 'Connection type provided by a provider.' })

export type ProviderConnectionTypeInfo = Schema.Schema.Type<typeof ProviderConnectionTypeInfoSchema>

export const ProviderIntegrationInfoSchema = Schema.Struct({
  integration_name: Schema.String,
  external_doc_url: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  how_to_guide: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.Null])),
  logo: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  tags: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.Null])),
}).annotate({ description: 'Integration provided by a provider.' })

export type ProviderIntegrationInfo = Schema.Schema.Type<typeof ProviderIntegrationInfoSchema>

export const ProviderIntegrationModulesInfoSchema = Schema.Struct({
  integration_name: Schema.String,
  python_modules: Schema.Array(Schema.String),
}).annotate({
  description: 'Python modules an integration contributes for one kind of functionality.',
})

export type ProviderIntegrationModulesInfo = Schema.Schema.Type<
  typeof ProviderIntegrationModulesInfoSchema
>

export const ProviderDialectInfoSchema = Schema.Struct({
  dialect_type: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  dialect_class_name: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
}).annotate({ description: 'SQL dialect provided by a provider.' })

export type ProviderDialectInfo = Schema.Schema.Type<typeof ProviderDialectInfoSchema>

export const ProviderObjectStorageProviderInfoSchema = Schema.Struct({
  storage_type: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  provider_class_name: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
}).annotate({ description: 'DataFusion object storage provider provided by a provider.' })

export type ProviderObjectStorageProviderInfo = Schema.Schema.Type<
  typeof ProviderObjectStorageProviderInfoSchema
>

export const ProviderTransferInfoSchema = Schema.Struct({
  source_integration_name: Schema.String,
  target_integration_name: Schema.String,
  python_module: Schema.String,
  how_to_guide: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
}).annotate({ description: 'Transfer operator provided by a provider.' })

export type ProviderTransferInfo = Schema.Schema.Type<typeof ProviderTransferInfoSchema>

export const ProviderRemoteLoggingInfoSchema = Schema.Struct({
  classpath: Schema.String,
  scheme: Schema.String,
}).annotate({ description: 'Remote logging IO handler provided by a provider.' })

export type ProviderRemoteLoggingInfo = Schema.Schema.Type<typeof ProviderRemoteLoggingInfoSchema>

export const ProviderTaskDecoratorInfoSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  class_name: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
}).annotate({ description: 'TaskFlow decorator provided by a provider.' })

export type ProviderTaskDecoratorInfo = Schema.Schema.Type<typeof ProviderTaskDecoratorInfoSchema>

export const ProviderPluginInfoSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  plugin_class: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
}).annotate({ description: 'Plugin provided by a provider.' })

export type ProviderPluginInfo = Schema.Schema.Type<typeof ProviderPluginInfoSchema>

export const ProviderInfoResponseSchema = Schema.Struct({
  package_name: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  name: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  description: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  documentation_url: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  filesystems: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.Null])),
  integrations: Schema.optionalKey(
    Schema.Union([Schema.Array(ProviderIntegrationInfoSchema), Schema.Null]),
  ),
  operators: Schema.optionalKey(
    Schema.Union([Schema.Array(ProviderIntegrationModulesInfoSchema), Schema.Null]),
  ),
  sensors: Schema.optionalKey(
    Schema.Union([Schema.Array(ProviderIntegrationModulesInfoSchema), Schema.Null]),
  ),
  hooks: Schema.optionalKey(
    Schema.Union([Schema.Array(ProviderIntegrationModulesInfoSchema), Schema.Null]),
  ),
  triggers: Schema.optionalKey(
    Schema.Union([Schema.Array(ProviderIntegrationModulesInfoSchema), Schema.Null]),
  ),
  bundles: Schema.optionalKey(
    Schema.Union([Schema.Array(ProviderIntegrationModulesInfoSchema), Schema.Null]),
  ),
  asset_uris: Schema.optionalKey(
    Schema.Union([Schema.Array(ProviderAssetUriInfoSchema), Schema.Null]),
  ),
  dialects: Schema.optionalKey(
    Schema.Union([Schema.Array(ProviderDialectInfoSchema), Schema.Null]),
  ),
  object_storage_providers: Schema.optionalKey(
    Schema.Union([Schema.Array(ProviderObjectStorageProviderInfoSchema), Schema.Null]),
  ),
  transfers: Schema.optionalKey(
    Schema.Union([Schema.Array(ProviderTransferInfoSchema), Schema.Null]),
  ),
  connection_types: Schema.optionalKey(
    Schema.Union([Schema.Array(ProviderConnectionTypeInfoSchema), Schema.Null]),
  ),
  extra_links: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.Null])),
  secrets_backends: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.Null])),
  email_backends: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.Null])),
  logging: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.Null])),
  remote_logging: Schema.optionalKey(
    Schema.Union([Schema.Array(ProviderRemoteLoggingInfoSchema), Schema.Null]),
  ),
  auth_backends: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.Null])),
  auth_managers: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.Null])),
  notifications: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.Null])),
  executors: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.Null])),
  db_managers: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.Null])),
  cli: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.Null])),
  config: Schema.optionalKey(
    Schema.Union([Schema.Record(Schema.String, ProviderConfigSectionInfoSchema), Schema.Null]),
  ),
  task_decorators: Schema.optionalKey(
    Schema.Union([Schema.Array(ProviderTaskDecoratorInfoSchema), Schema.Null]),
  ),
  plugins: Schema.optionalKey(Schema.Union([Schema.Array(ProviderPluginInfoSchema), Schema.Null])),
  queues: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.Null])),
}).annotate({ description: 'Typed provider metadata (from ``provider.yaml``) exposed by the API.' })

export type ProviderInfoResponse = Schema.Schema.Type<typeof ProviderInfoResponseSchema>

export const ProviderDetailsResponseSchema = Schema.Struct({
  package_name: Schema.String,
  description: Schema.String,
  version: Schema.String,
  documentation_url: Schema.Union([Schema.String, Schema.Null]),
  provider_info: ProviderInfoResponseSchema,
}).annotate({ description: 'Detailed provider serializer for responses.' })

export type ProviderDetailsResponse = Schema.Schema.Type<typeof ProviderDetailsResponseSchema>

export const QueuedEventResponseSchema = Schema.Struct({
  dag_id: Schema.String,
  asset_id: Schema.Number.check(Schema.isInt()),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  dag_display_name: Schema.String,
}).annotate({ description: 'Queued Event serializer for responses..' })

export type QueuedEventResponse = Schema.Schema.Type<typeof QueuedEventResponseSchema>

export const QueuedEventCollectionResponseSchema = Schema.Struct({
  queued_events: Schema.Array(QueuedEventResponseSchema),
  total_entries: Schema.Number.check(Schema.isInt()),
}).annotate({ description: 'Queued Event Collection serializer for responses.' })

export type QueuedEventCollectionResponse = Schema.Schema.Type<
  typeof QueuedEventCollectionResponseSchema
>

export const StructuredLogMessageSchema = Schema.Struct({
  timestamp: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  event: Schema.String,
}).annotate({ description: 'An individual log message.' })

export type StructuredLogMessage = Schema.Schema.Type<typeof StructuredLogMessageSchema>

export const TimeDeltaSchema = Schema.Struct({
  __type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('TimeDelta'))),
  days: Schema.Number.check(Schema.isInt()),
  seconds: Schema.Number.check(Schema.isInt()),
  microseconds: Schema.Number.check(Schema.isInt()),
}).annotate({ description: 'TimeDelta can be used to interact with datetime.timedelta objects.' })

export type TimeDelta = Schema.Schema.Type<typeof TimeDeltaSchema>

export const TaskResponseSchema = Schema.Struct({
  task_id: Schema.Union([Schema.String, Schema.Null]),
  task_display_name: Schema.Union([Schema.String, Schema.Null]),
  owner: Schema.Union([Schema.String, Schema.Null]),
  start_date: Schema.Union([
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    Schema.Null,
  ]),
  end_date: Schema.Union([
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    Schema.Null,
  ]),
  trigger_rule: Schema.Union([Schema.String, Schema.Null]),
  depends_on_past: Schema.Boolean,
  wait_for_downstream: Schema.Boolean,
  retries: Schema.Union([Schema.Number, Schema.Null]),
  queue: Schema.Union([Schema.String, Schema.Null]),
  pool: Schema.Union([Schema.String, Schema.Null]),
  pool_slots: Schema.Union([Schema.Number, Schema.Null]),
  execution_timeout: Schema.Union([TimeDeltaSchema, Schema.Null]),
  retry_delay: Schema.Union([TimeDeltaSchema, Schema.Null]),
  retry_exponential_backoff: Schema.Number,
  priority_weight: Schema.Union([Schema.Number, Schema.Null]),
  weight_rule: Schema.Union([Schema.String, Schema.Null]),
  ui_color: Schema.Union([Schema.String, Schema.Null]),
  ui_fgcolor: Schema.Union([Schema.String, Schema.Null]),
  template_fields: Schema.Union([Schema.Array(Schema.String), Schema.Null]),
  downstream_task_ids: Schema.Union([Schema.Array(Schema.String), Schema.Null]),
  doc_md: Schema.Union([Schema.String, Schema.Null]),
  operator_name: Schema.Union([Schema.String, Schema.Null]),
  params: Schema.Union([Schema.Unknown, Schema.Null]),
  class_ref: Schema.Union([Schema.Unknown, Schema.Null]),
  is_mapped: Schema.Union([Schema.Boolean, Schema.Null]),
  extra_links: Schema.Array(Schema.String).annotate({
    description: 'Extract and return extra_links.',
    readOnly: true,
  }),
}).annotate({ description: 'Task serializer for responses.' })

export type TaskResponse = Schema.Schema.Type<typeof TaskResponseSchema>

export const TaskCollectionResponseSchema = Schema.Struct({
  tasks: Schema.Array(TaskResponseSchema),
  total_entries: Schema.Number.check(Schema.isInt()),
}).annotate({ description: 'Task collection serializer for responses.' })

export type TaskCollectionResponse = Schema.Schema.Type<typeof TaskCollectionResponseSchema>

export const TaskDependencyResponseSchema = Schema.Struct({
  name: Schema.String,
  reason: Schema.String,
}).annotate({ description: 'Task Dependency serializer for responses.' })

export type TaskDependencyResponse = Schema.Schema.Type<typeof TaskDependencyResponseSchema>

export const TaskDependencyCollectionResponseSchema = Schema.Struct({
  dependencies: Schema.Array(TaskDependencyResponseSchema),
}).annotate({ description: 'Task scheduling dependencies collection serializer for responses.' })

export type TaskDependencyCollectionResponse = Schema.Schema.Type<
  typeof TaskDependencyCollectionResponseSchema
>

export const TaskInstanceCollectionResponseSchema = Schema.Struct({
  task_instances: Schema.Array(TaskInstanceResponseSchema),
  total_entries: Schema.optionalKey(
    Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
      description:
        'Number of matching items. For offset pagination this is the exact total. For cursor pagination it is capped at ``total_entries_limit``; a value equal to that limit means at least that many items match.',
    }),
  ),
  total_entries_limit: Schema.optionalKey(
    Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
      description:
        'Cap applied to ``total_entries`` under cursor pagination. ``null`` for offset pagination, where ``total_entries`` is exact.',
    }),
  ),
  next_cursor: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Null]).annotate({
      description:
        'Token pointing to the next page. Populated for cursor pagination, ``null`` when using offset pagination or when there is no next page.',
    }),
  ),
  previous_cursor: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Null]).annotate({
      description:
        'Token pointing to the previous page. Populated for cursor pagination, ``null`` when using offset pagination or when on the first page.',
    }),
  ),
}).annotate({
  description:
    'Task instance collection response supporting both offset and cursor pagination.\n\nA single flat model is used instead of a discriminated union\n(``Annotated[Offset | Cursor, Field(discriminator=...)]``) because\nthe OpenAPI ``oneOf`` + ``discriminator`` construct is not handled\ncorrectly by ``@hey-api/openapi-ts`` / ``@7nohe/openapi-react-query-codegen``:\nreturn types degrade to ``unknown`` in JSDoc and can produce\nincorrect TypeScript types (see hey-api/openapi-ts#1613, #3270).',
})

export type TaskInstanceCollectionResponse = Schema.Schema.Type<
  typeof TaskInstanceCollectionResponseSchema
>

export const TaskInstanceHistoryCollectionResponseSchema = Schema.Struct({
  task_instances: Schema.Array(TaskInstanceHistoryResponseSchema),
  total_entries: Schema.Number.check(Schema.isInt()),
}).annotate({ description: 'TaskInstanceHistory Collection serializer for responses.' })

export type TaskInstanceHistoryCollectionResponse = Schema.Schema.Type<
  typeof TaskInstanceHistoryCollectionResponseSchema
>

export const TaskInstancesBatchBodySchema = Schema.StructWithRest(
  Schema.Struct({
    dag_ids: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.Null])),
    dag_run_ids: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.Null])),
    task_ids: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.Null])),
    state: Schema.optionalKey(
      Schema.Union([
        Schema.Array(Schema.Union([TaskInstanceStateSchema, Schema.Null])),
        Schema.Null,
      ]),
    ),
    run_after_gte: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        Schema.Null,
      ]),
    ),
    run_after_gt: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        Schema.Null,
      ]),
    ),
    run_after_lte: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        Schema.Null,
      ]),
    ),
    run_after_lt: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        Schema.Null,
      ]),
    ),
    logical_date_gte: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        Schema.Null,
      ]),
    ),
    logical_date_gt: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        Schema.Null,
      ]),
    ),
    logical_date_lte: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        Schema.Null,
      ]),
    ),
    logical_date_lt: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        Schema.Null,
      ]),
    ),
    start_date_gte: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        Schema.Null,
      ]),
    ),
    start_date_gt: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        Schema.Null,
      ]),
    ),
    start_date_lte: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        Schema.Null,
      ]),
    ),
    start_date_lt: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        Schema.Null,
      ]),
    ),
    end_date_gte: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        Schema.Null,
      ]),
    ),
    end_date_gt: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        Schema.Null,
      ]),
    ),
    end_date_lte: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        Schema.Null,
      ]),
    ),
    end_date_lt: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        Schema.Null,
      ]),
    ),
    duration_gte: Schema.optionalKey(Schema.Union([Schema.Number, Schema.Null])),
    duration_gt: Schema.optionalKey(Schema.Union([Schema.Number, Schema.Null])),
    duration_lte: Schema.optionalKey(Schema.Union([Schema.Number, Schema.Null])),
    duration_lt: Schema.optionalKey(Schema.Union([Schema.Number, Schema.Null])),
    pool: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.Null])),
    queue: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.Null])),
    executor: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.Null])),
    page_offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
      Schema.withDecodingDefault(Effect.succeed(0)),
    ),
    page_limit: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
      Schema.withDecodingDefault(Effect.succeed(100)),
    ),
    order_by: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'dag_ids',
          'dag_run_ids',
          'task_ids',
          'state',
          'run_after_gte',
          'run_after_gt',
          'run_after_lte',
          'run_after_lt',
          'logical_date_gte',
          'logical_date_gt',
          'logical_date_lte',
          'logical_date_lt',
          'start_date_gte',
          'start_date_gt',
          'start_date_lte',
          'start_date_lt',
          'end_date_gte',
          'end_date_gt',
          'end_date_lte',
          'end_date_lt',
          'duration_gte',
          'duration_gt',
          'duration_lte',
          'duration_lt',
          'pool',
          'queue',
          'executor',
          'page_offset',
          'page_limit',
          'order_by',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Task Instance body for get batch.' })

export type TaskInstancesBatchBody = Schema.Schema.Type<typeof TaskInstancesBatchBodySchema>

export const TaskInstancesLogResponseSchema = Schema.Struct({
  content: Schema.Union([Schema.Array(StructuredLogMessageSchema), Schema.Array(Schema.String)]),
  continuation_token: Schema.Union([Schema.String, Schema.Null]),
}).annotate({ description: 'Log serializer for responses.' })

export type TaskInstancesLogResponse = Schema.Schema.Type<typeof TaskInstancesLogResponseSchema>

export const TaskStateStoreBodySchema = Schema.StructWithRest(
  Schema.Struct({
    value: JsonValueSchema,
    expires_at: Schema.Union([
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      Schema.Literal('default'),
      Schema.Null,
    ]).pipe(Schema.withDecodingDefault(Effect.succeed('default'))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['value', 'expires_at'].includes(key)),
    ),
  )
  .annotate({
    description:
      'Request body for setting a task state store value.\n\n``expires_at`` controls expiry:\n\n- ``"default"``: apply the configured ``[state_store] default_retention_days``.\n- ``null``: never expire.\n- aware datetime: expire at that time.',
  })

export type TaskStateStoreBody = Schema.Schema.Type<typeof TaskStateStoreBodySchema>

export const TaskStateStoreResponseSchema = Schema.Struct({
  key: Schema.String,
  value: JsonValueSchema,
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  expires_at: Schema.Union([
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    Schema.Null,
  ]),
}).annotate({ description: 'A single task state store key/value pair with metadata.' })

export type TaskStateStoreResponse = Schema.Schema.Type<typeof TaskStateStoreResponseSchema>

export const TaskStateStoreCollectionResponseSchema = Schema.Struct({
  task_state_store: Schema.Array(TaskStateStoreResponseSchema),
  total_entries: Schema.Number.check(Schema.isInt()),
}).annotate({ description: 'All task state store entries for a task instance.' })

export type TaskStateStoreCollectionResponse = Schema.Schema.Type<
  typeof TaskStateStoreCollectionResponseSchema
>

export const TaskStateStorePatchBodySchema = Schema.StructWithRest(
  Schema.Struct({ value: JsonValueSchema }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['value'].includes(key))))
  .annotate({
    description: 'Request body for patching only the value of an existing task state store key.',
  })

export type TaskStateStorePatchBody = Schema.Schema.Type<typeof TaskStateStorePatchBodySchema>

export const TriggerAssetWatcherReferenceResponseSchema = Schema.Struct({
  asset_id: Schema.Number.check(Schema.isInt()),
  asset_name: Schema.String,
  asset_uri: Schema.String,
  watcher_name: Schema.String,
  scheduled_dag_ids: Schema.Array(Schema.String).annotate({
    description:
      "The Dags scheduled on the asset (directly or by an asset name or URI reference), which the watcher's events run; only those the caller can read.",
  }),
}).annotate({ description: 'An asset watcher a trigger serves.' })

export type TriggerAssetWatcherReferenceResponse = Schema.Schema.Type<
  typeof TriggerAssetWatcherReferenceResponseSchema
>

export const TriggerCallbackReferenceResponseSchema = Schema.Struct({
  id: Schema.String,
  dag_id: Schema.Union([Schema.String, Schema.Null]),
  dag_run_id: Schema.Union([Schema.String, Schema.Null]),
  state: Schema.Union([CallbackStateSchema, Schema.Null]),
}).annotate({ description: 'The callback a trigger runs.' })

export type TriggerCallbackReferenceResponse = Schema.Schema.Type<
  typeof TriggerCallbackReferenceResponseSchema
>

export const TriggerKindSchema = Schema.Literals(['task', 'callback', 'asset_watcher']).annotate({
  description: 'What a trigger runs for, worked out from what it is used by rather than stored.',
})

export type TriggerKind = Schema.Schema.Type<typeof TriggerKindSchema>

export const TriggerTaskInstanceReferenceResponseSchema = Schema.Struct({
  dag_id: Schema.String,
  dag_run_id: Schema.String,
  task_id: Schema.String,
  map_index: Schema.Number.check(Schema.isInt()),
  try_number: Schema.Number.check(Schema.isInt()),
  state: Schema.Union([TaskInstanceStateSchema, Schema.Null]),
}).annotate({ description: 'The task instance a trigger runs for.' })

export type TriggerTaskInstanceReferenceResponse = Schema.Schema.Type<
  typeof TriggerTaskInstanceReferenceResponseSchema
>

export const TriggerDetailResponseSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()),
  kind: TriggerKindSchema.annotate({
    description:
      'What the trigger runs for: a deferred `task`, a `callback` or an `asset_watcher`.',
  }),
  classpath: Schema.String,
  created_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  queue: Schema.Union([Schema.String, Schema.Null]),
  team_name: Schema.Union([Schema.String, Schema.Null]),
  status: TriggerStatusSchema.annotate({
    description:
      '`pending`: not picked up by a triggerer yet. `running`: on a live triggerer and not failed since it last recovered. `failing`: on a live triggerer and failed since it last recovered, that is `consecutive_failures` is above 0; it recovers when it fires an event or stays up for two minutes. `orphaned`: its triggerer stopped sending heartbeats; another triggerer will take it.',
  }),
  triggerer_hostname: Schema.Union([Schema.String, Schema.Null]).annotate({
    description:
      'Host of the triggerer the trigger is assigned to; whether it is alive is the `orphaned` status.',
  }),
  consecutive_failures: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Failures since the trigger last recovered.',
  }),
  first_failed_at: Schema.Union([
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    Schema.Null,
  ]).annotate({ description: 'When the current run of failures started.' }),
  last_failed_at: Schema.Union([
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    Schema.Null,
  ]),
  last_error: Schema.Union([Schema.String, Schema.Null]).annotate({
    description:
      "Exception type and message of the last failure, with secrets masked. It is kept after a recovery; the traceback is in the trigger's logs.",
  }),
  last_event_at: Schema.Union([
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    Schema.Null,
  ]).annotate({ description: 'When the trigger last fired an event.' }),
  dag_id: Schema.Union([Schema.String, Schema.Null]).annotate({
    description: 'The Dag of the task instance or callback the trigger runs for.',
  }),
  task_instance: Schema.Union([TriggerTaskInstanceReferenceResponseSchema, Schema.Null]),
  callback: Schema.Union([TriggerCallbackReferenceResponseSchema, Schema.Null]),
  asset_watchers: Schema.Array(TriggerAssetWatcherReferenceResponseSchema).annotate({
    description: 'The watchers the trigger serves, on the assets the caller can read.',
  }),
}).annotate({ description: 'A trigger, who it runs for, and how it is doing; never its kwargs.' })

export type TriggerDetailResponse = Schema.Schema.Type<typeof TriggerDetailResponseSchema>

export const TriggerCollectionResponseSchema = Schema.Struct({
  triggers: Schema.Array(TriggerDetailResponseSchema),
  total_entries: Schema.Number.check(Schema.isInt()),
}).annotate({ description: 'Trigger collection response.' })

export type TriggerCollectionResponse = Schema.Schema.Type<typeof TriggerCollectionResponseSchema>

export const TriggerDAGRunPostBodySchema = Schema.StructWithRest(
  Schema.Struct({
    dag_run_id: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    data_interval_start: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        Schema.Null,
      ]),
    ),
    data_interval_end: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        Schema.Null,
      ]),
    ),
    logical_date: Schema.Union([
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      Schema.Null,
    ]),
    run_after: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        Schema.Null,
      ]),
    ),
    conf: Schema.optionalKey(Schema.Union([Schema.Unknown, Schema.Null])),
    note: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    partition_key: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    bundle_version: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    drain_dag: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description:
        'Drain the Dag together with this run. Draining changes the whole Dag: unfinished runs can start or resume except those held by paused backfills. No scheduled runs are created, and the Dag pauses once all unfinished runs finish. Paused backfills must be resumed for draining to complete. Requires the same permission as pausing the Dag.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'dag_run_id',
          'data_interval_start',
          'data_interval_end',
          'logical_date',
          'run_after',
          'conf',
          'note',
          'partition_key',
          'bundle_version',
          'drain_dag',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Trigger Dag Run Serializer for POST body.' })

export type TriggerDAGRunPostBody = Schema.Schema.Type<typeof TriggerDAGRunPostBodySchema>

export const UpdateHITLDetailPayloadSchema = Schema.Struct({
  chosen_options: Schema.Array(Schema.String).check(Schema.isMinLength(1)),
  params_input: Schema.optionalKey(Schema.Unknown),
  request_created_at: Schema.optionalKey(
    Schema.Union([
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      Schema.Null,
    ]).annotate({
      description:
        'The ``created_at`` of the request this response answers, exactly as the GET endpoint returned it. When the task has since replaced its request (it asked again after a resume, retry or clear), the response is refused with 409 instead of answering a request the user did not see. Leave it out to answer whatever request is waiting.',
    }),
  ),
}).annotate({ description: 'Schema for updating the content of a Human-in-the-loop detail.' })

export type UpdateHITLDetailPayload = Schema.Schema.Type<typeof UpdateHITLDetailPayloadSchema>

export const VariableResponseSchema = Schema.Struct({
  key: Schema.String,
  value: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  description: Schema.Union([Schema.String, Schema.Null]),
  is_encrypted: Schema.Boolean,
  team_name: Schema.Union([Schema.String, Schema.Null]),
}).annotate({ description: 'Variable serializer for responses.' })

export type VariableResponse = Schema.Schema.Type<typeof VariableResponseSchema>

export const VariableCollectionResponseSchema = Schema.Struct({
  variables: Schema.Array(VariableResponseSchema),
  total_entries: Schema.Number.check(Schema.isInt()),
}).annotate({ description: 'Variable Collection serializer for responses.' })

export type VariableCollectionResponse = Schema.Schema.Type<typeof VariableCollectionResponseSchema>

export const VersionInfoSchema = Schema.Struct({
  version: Schema.String,
  git_version: Schema.Union([Schema.String, Schema.Null]),
}).annotate({ description: 'Version information serializer for responses.' })

export type VersionInfo = Schema.Schema.Type<typeof VersionInfoSchema>

export const XComResponseSchema = Schema.Struct({
  key: Schema.String,
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  logical_date: Schema.Union([
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    Schema.Null,
  ]),
  map_index: Schema.Number.check(Schema.isInt()),
  region_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  region_index: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  task_id: Schema.String,
  dag_id: Schema.String,
  run_id: Schema.String,
  dag_display_name: Schema.String,
  task_display_name: Schema.String,
  run_after: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  team_name: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
}).annotate({ description: 'Serializer for a xcom item.' })

export type XComResponse = Schema.Schema.Type<typeof XComResponseSchema>

export const XComCollectionResponseSchema = Schema.Struct({
  xcom_entries: Schema.Array(XComResponseSchema),
  total_entries: Schema.Number.check(Schema.isInt()),
}).annotate({ description: 'XCom Collection serializer for responses.' })

export type XComCollectionResponse = Schema.Schema.Type<typeof XComCollectionResponseSchema>

export const XComCreateBodySchema = Schema.StructWithRest(
  Schema.Struct({
    key: Schema.String,
    value: Schema.Unknown,
    map_index: Schema.Number.check(Schema.isInt()).pipe(
      Schema.withDecodingDefault(Effect.succeed(-1)),
    ),
    region_id: Schema.optionalKey(
      Schema.Union([Schema.String.check(Schema.isUUID()), Schema.Null]),
    ),
    region_index: Schema.optionalKey(
      Schema.Union([
        Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(-1)),
        Schema.Null,
      ]),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['key', 'value', 'map_index', 'region_id', 'region_index'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Payload serializer for creating an XCom entry.' })

export type XComCreateBody = Schema.Schema.Type<typeof XComCreateBodySchema>

export const XComResponseNativeSchema = Schema.Struct({
  key: Schema.String,
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  logical_date: Schema.Union([
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    Schema.Null,
  ]),
  map_index: Schema.Number.check(Schema.isInt()),
  region_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  region_index: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  task_id: Schema.String,
  dag_id: Schema.String,
  run_id: Schema.String,
  dag_display_name: Schema.String,
  task_display_name: Schema.String,
  run_after: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  team_name: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  value: Schema.Unknown,
}).annotate({ description: 'XCom response serializer with native return type.' })

export type XComResponseNative = Schema.Schema.Type<typeof XComResponseNativeSchema>

export const XComResponseStringSchema = Schema.Struct({
  key: Schema.String,
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  logical_date: Schema.Union([
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    Schema.Null,
  ]),
  map_index: Schema.Number.check(Schema.isInt()),
  region_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  region_index: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  task_id: Schema.String,
  dag_id: Schema.String,
  run_id: Schema.String,
  dag_display_name: Schema.String,
  task_display_name: Schema.String,
  run_after: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  team_name: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  value: Schema.Union([Schema.String, Schema.Null]),
}).annotate({ description: 'XCom response serializer with string return type.' })

export type XComResponseString = Schema.Schema.Type<typeof XComResponseStringSchema>

export const XComUpdateBodySchema = Schema.StructWithRest(
  Schema.Struct({
    value: Schema.Unknown,
    map_index: Schema.Number.check(Schema.isInt()).pipe(
      Schema.withDecodingDefault(Effect.succeed(-1)),
    ),
    region_id: Schema.optionalKey(
      Schema.Union([Schema.String.check(Schema.isUUID()), Schema.Null]),
    ),
    region_index: Schema.optionalKey(
      Schema.Union([
        Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(-1)),
        Schema.Null,
      ]),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['value', 'map_index', 'region_id', 'region_index'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Payload serializer for updating an XCom entry.' })

export type XComUpdateBody = Schema.Schema.Type<typeof XComUpdateBodySchema>

export const OAuth2PasswordBearerSecurityScheme = {
  type: 'oauth2',
  description:
    'To authenticate Airflow API requests, clients must include a JWT (JSON Web Token) in the Authorization header of each request. This token is used to verify the identity of the client and ensure that they have the appropriate permissions to access the requested resources. You can use the endpoint ``POST /auth/token`` in order to generate a JWT token. Upon successful authentication, the server will issue a JWT token that contains the necessary information (such as user identity and scope) to authenticate subsequent requests. To learn more about Airflow public API authentication, please read https://airflow.apache.org/docs/apache-airflow/stable/security/api.html.',
  flows: { password: { scopes: {}, tokenUrl: '/auth/token' } },
}
export const HTTPBearerSecurityScheme = { type: 'http', scheme: 'bearer' }

export const getApiV2AssetsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      name_pattern: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Case-insensitive substring match (SQL `ILIKE`). Slower than `name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        }),
      ),
      name_prefix_pattern: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        }),
      ),
      uri: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ).annotate({
          description:
            'Exact-match filter on the full asset URI. Compiles to an indexed equality comparison (``uri = ...``). Repeat the parameter (``?uri=a&uri=b``) to match multiple assets.',
        }),
      ),
      uri_pattern: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Case-insensitive substring match (SQL `ILIKE`). Slower than `uri_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        }),
      ),
      uri_prefix_pattern: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        }),
      ),
      dag_ids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      trigger_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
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
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ).annotate({ description: "Return only the assets this trigger's watchers watch." }),
      ),
      only_active: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      order_by: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(['id'])))
        .annotate({
          description:
            'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, name, uri, created_at, updated_at`',
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(AssetCollectionResponseSchema),
})

export const getApiV2AssetsAliasesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      name_pattern: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Case-insensitive substring match (SQL `ILIKE`). Slower than `name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        }),
      ),
      name_prefix_pattern: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        }),
      ),
      order_by: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(['id'])))
        .annotate({
          description:
            'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, name`',
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(AssetAliasCollectionResponseSchema),
})

export const getApiV2AssetsAliasesAssetAliasIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      asset_alias_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getApiV2AssetsEventsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      order_by: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(['timestamp'])))
        .annotate({
          description:
            'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `source_task_id, source_dag_id, source_run_id, source_map_index, timestamp`',
        }),
      asset_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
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
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
      trigger_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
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
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ).annotate({
          description: "Return only the events of the assets this trigger's watchers watch.",
        }),
      ),
      source_dag_id: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      source_task_id: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      source_task_instance_id: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(Schema.isUUID()),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      source_run_id: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      source_map_index: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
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
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
      partition_key: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      partition_key_regexp_pattern: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Filter results by matching this regular expression against the field value.',
        }),
      ),
      name_pattern: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Case-insensitive substring match (SQL `ILIKE`). Slower than `name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        }),
      ),
      name_prefix_pattern: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        }),
      ),
      extra: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ).annotate({
          description:
            'Filter by JSON key-value pairs. Repeat for multiple conditions (AND logic). Format: key=value (e.g. extra=region=us&extra=env=prod).',
        }),
      ),
      timestamp_gte: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      timestamp_gt: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      timestamp_lte: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      timestamp_lt: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AssetEventCollectionResponseSchema),
})

export const postApiV2AssetsEventsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateAssetEventsBodySchema),
  response: Schema.toStandardSchemaV1(AssetEventResponseSchema),
})

export const postApiV2AssetsAssetIdMaterializeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      asset_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(MaterializeAssetBodySchema),
  response: Schema.toStandardSchemaV1(DAGRunResponseSchema),
})

export const getApiV2AssetsAssetIdQueuedEventsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      asset_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      before: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(QueuedEventCollectionResponseSchema),
})

export const deleteApiV2AssetsAssetIdQueuedEventsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      asset_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      before: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      partition_key: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Delete queued events of partitioned assets emitted for this partition key whose Dag run has not been created yet, instead of queued events of non-partitioned assets. The key is matched against the partition key the asset event was emitted for, not against the partition keys of the Dag runs the event feeds; a partition mapper can make them differ.',
        }),
      ),
    }),
  ),
})

export const getApiV2AssetsAssetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      asset_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(AssetResponseSchema),
})

export const getApiV2DagsDagIdAssetsQueuedEventsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ dag_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      before: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(QueuedEventCollectionResponseSchema),
})

export const deleteApiV2DagsDagIdAssetsQueuedEventsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ dag_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      before: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      partition_key: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Delete queued events of partitioned assets emitted for this partition key whose Dag run has not been created yet, instead of queued events of non-partitioned assets. The key is matched against the partition key the asset event was emitted for, not against the partition keys of the Dag runs the event feeds; a partition mapper can make them differ.',
        }),
      ),
    }),
  ),
})

export const getApiV2DagsDagIdAssetsAssetIdQueuedEventsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      dag_id: Schema.String,
      asset_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      before: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(QueuedEventResponseSchema),
})

export const deleteApiV2DagsDagIdAssetsAssetIdQueuedEventsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      dag_id: Schema.String,
      asset_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      before: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      partition_key: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Delete queued events of partitioned assets emitted for this partition key whose Dag run has not been created yet, instead of queued events of non-partitioned assets. The key is matched against the partition key the asset event was emitted for, not against the partition keys of the Dag runs the event feeds; a partition mapper can make them differ.',
        }),
      ),
    }),
  ),
})

export const getApiV2BackfillsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      dag_id: Schema.String,
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      order_by: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(['id'])))
        .annotate({
          description:
            'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id`',
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(BackfillCollectionResponseSchema),
})

export const postApiV2BackfillsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BackfillPostBodySchema),
  response: Schema.toStandardSchemaV1(BackfillResponseSchema),
})

export const getApiV2BackfillsBackfillIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      backfill_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
    }),
  ),
  response: Schema.toStandardSchemaV1(BackfillResponseSchema),
})

export const getApiV2BackfillsBackfillIdDagRunsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      backfill_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      order_by: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(['sort_ordinal'])))
        .annotate({
          description:
            'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, sort_ordinal`',
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(BackfillDagRunCollectionResponseSchema),
})

export const putApiV2BackfillsBackfillIdPauseHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      backfill_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
    }),
  ),
  response: Schema.toStandardSchemaV1(BackfillResponseSchema),
})

export const putApiV2BackfillsBackfillIdUnpauseHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      backfill_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
    }),
  ),
  response: Schema.toStandardSchemaV1(BackfillResponseSchema),
})

export const putApiV2BackfillsBackfillIdCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      backfill_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
    }),
  ),
  response: Schema.toStandardSchemaV1(BackfillResponseSchema),
})

export const postApiV2BackfillsDryRunHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BackfillPostBodySchema),
  response: Schema.toStandardSchemaV1(DryRunBackfillCollectionResponseSchema),
})

export const getApiV2ConnectionsConnectionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ connection_id: Schema.String })),
  response: Schema.toStandardSchemaV1(ConnectionResponseSchema),
})

export const deleteApiV2ConnectionsConnectionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ connection_id: Schema.String })),
})

export const patchApiV2ConnectionsConnectionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ connection_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      update_mask: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.String)),
                ),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ConnectionBodySchema),
  response: Schema.toStandardSchemaV1(ConnectionResponseSchema),
})

export const getApiV2ConnectionsEnqueueTestHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'airflow-connection-test-token': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(AsyncConnectionTestResponseSchema),
})

export const postApiV2ConnectionsEnqueueTestHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ConnectionTestRequestBodySchema),
  response: Schema.toStandardSchemaV1(ConnectionTestQueuedResponseSchema),
})

export const getApiV2ConnectionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      order_by: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(['id'])))
        .annotate({
          description:
            'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `conn_id, conn_type, description, host, port, id, team_name, connection_id`',
        }),
      connection_id_pattern: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Case-insensitive substring match (SQL `ILIKE`). Slower than `connection_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        }),
      ),
      connection_id_prefix_pattern: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ConnectionCollectionResponseSchema),
})

export const postApiV2ConnectionsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ConnectionBodySchema),
  response: Schema.toStandardSchemaV1(ConnectionResponseSchema),
})

export const patchApiV2ConnectionsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BulkBodyConnectionBodySchema),
  response: Schema.toStandardSchemaV1(BulkResponseSchema),
})

export const postApiV2ConnectionsTestHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ConnectionBodySchema),
  response: Schema.toStandardSchemaV1(ConnectionTestResponseSchema),
})

export const postApiV2ConnectionsDefaultsHandler = defineHandler({})

export const getApiV2DagsDagIdDagRunsDagRunIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ dag_id: Schema.String, dag_run_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(DAGRunResponseSchema),
})

export const deleteApiV2DagsDagIdDagRunsDagRunIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ dag_id: Schema.String, dag_run_id: Schema.String }),
  ),
})

export const patchApiV2DagsDagIdDagRunsDagRunIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ dag_id: Schema.String, dag_run_id: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      update_mask: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.String)),
                ),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(DAGRunPatchBodySchema),
  response: Schema.toStandardSchemaV1(DAGRunResponseSchema),
})

export const getApiV2DagsDagIdDagRunsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ dag_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      partition_date_gte: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            "Inclusive lower bound of the partition_date window, interpreted as a local calendar day in the Dag's timetable timezone. Runs from the start of this day onwards match.",
        }),
      ),
      partition_date_lte: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            "Inclusive upper bound of the partition_date window, interpreted as a local calendar day in the Dag's timetable timezone. The whole day is included: runs up to the end of this day match.",
        }),
      ),
      cursor: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Cursor for keyset-based pagination. Pass an empty string for the first page, then use ``next_cursor`` from the response. When ``cursor`` is provided, ``offset`` is ignored.',
        }),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      run_after_gte: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      run_after_gt: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      run_after_lte: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      run_after_lt: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      logical_date_gte: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      logical_date_gt: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      logical_date_lte: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      logical_date_lt: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      start_date_gte: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      start_date_gt: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      start_date_lte: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      start_date_lt: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      end_date_gte: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      end_date_gt: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      end_date_lte: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      end_date_lt: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      duration_gte: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
                Schema.String.check(
                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                ).pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                ),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
      duration_gt: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
                Schema.String.check(
                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                ).pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                ),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
      duration_lte: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
                Schema.String.check(
                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                ).pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                ),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
      duration_lt: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
                Schema.String.check(
                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                ).pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                ),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
      updated_at_gte: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      updated_at_gt: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      updated_at_lte: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      updated_at_lt: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      conf_contains: Schema.optionalKey(Schema.String),
      run_type: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      state: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      dag_version: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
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
          ),
        ),
      ),
      bundle_version: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      teams: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      tags: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      tags_match_mode: Schema.optionalKey(
        Schema.Union([
          Schema.Literals(['any', 'all']),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      order_by: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(['id'])))
        .annotate({
          description:
            'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, state, dag_id, run_id, logical_date, partition_date, run_after, start_date, end_date, updated_at, conf, duration, dag_run_id`',
        }),
      run_id_pattern: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Case-insensitive substring match (SQL `ILIKE`). Slower than `run_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        }),
      ),
      run_id_prefix_pattern: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        }),
      ),
      triggering_user_name_pattern: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Case-insensitive substring match (SQL `ILIKE`). Slower than `triggering_user_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        }),
      ),
      triggering_user_name_prefix_pattern: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        }),
      ),
      dag_id_pattern: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Case-insensitive substring match (SQL `ILIKE`). Slower than `dag_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        }),
      ),
      dag_id_prefix_pattern: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        }),
      ),
      partition_key_pattern: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Case-insensitive substring match (SQL `ILIKE`). Here `|` is matched literally, not as OR. Slower than `partition_key_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        }),
      ),
      partition_key_prefix_pattern: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Case-sensitive, index-friendly prefix match. Here `|` is matched literally, not as OR. See "Filtering with pattern parameters".',
        }),
      ),
      consuming_asset_pattern: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Case-insensitive substring match against the consuming asset name or URI. Unlike the wildcard `*_pattern` parameters, `%` and `_` are matched literally, `|` is not an OR separator, and `~` does not match everything.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(DAGRunCollectionResponseSchema),
})

export const postApiV2DagsDagIdDagRunsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ dag_id: Schema.Unknown })),
  json: Schema.toStandardSchemaV1(TriggerDAGRunPostBodySchema),
  response: Schema.toStandardSchemaV1(DAGRunResponseSchema),
})

export const patchApiV2DagsDagIdDagRunsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ dag_id: Schema.String })),
  json: Schema.toStandardSchemaV1(BulkBodyBulkDAGRunBodySchema),
  response: Schema.toStandardSchemaV1(BulkResponseSchema),
})

export const getApiV2DagsDagIdDagRunsDagRunIdUpstreamAssetEventsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ dag_id: Schema.String, dag_run_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(AssetEventCollectionResponseSchema),
})

export const postApiV2DagsDagIdDagRunsDagRunIdClearHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ dag_id: Schema.String, dag_run_id: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(DAGRunClearBodySchema),
  response: Schema.toStandardSchemaV1(
    Schema.Union([ClearTaskInstanceCollectionResponseSchema, DAGRunResponseSchema]),
  ),
})

export const getApiV2DagsDagIdDagRunsDagRunIdWaitHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ dag_id: Schema.String, dag_run_id: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      interval: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isGreaterThan(0))
        .annotate({ description: 'Seconds to wait between dag run state checks' }),
      result: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.String)),
                ),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ).annotate({
          description:
            'Collect result XCom from task. Can be set multiple times. If unset, return value of the return task as specified in the dag (in present) is returned by default.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const postApiV2DagsDagIdDagRunsListHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ dag_id: Schema.Literal('~') })),
  json: Schema.toStandardSchemaV1(DAGRunsBatchBodySchema),
  response: Schema.toStandardSchemaV1(DAGRunCollectionResponseSchema),
})

export const postApiV2DagsDagIdClearDagRunsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ dag_id: Schema.String })),
  json: Schema.toStandardSchemaV1(BulkDAGRunClearBodySchema),
  response: Schema.toStandardSchemaV1(
    Schema.Union([ClearTaskInstanceCollectionResponseSchema, DAGRunCollectionResponseSchema]),
  ),
})

export const postApiV2DagsDagIdClearPartitionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ dag_id: Schema.String })),
  json: Schema.toStandardSchemaV1(ClearPartitionsBodySchema),
  response: Schema.toStandardSchemaV1(ClearPartitionsResponseSchema),
})

export const getApiV2DagSourcesDagIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ dag_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      version_number: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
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
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.Literals(['application/json', 'text/plain', '*/*']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('*/*')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(DAGSourceResponseSchema),
})

export const getApiV2DagBundlesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      order_by: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(['name'])))
        .annotate({
          description:
            'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `name, version, last_refreshed, active`',
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(DagBundleCollectionResponseSchema),
})

export const getApiV2DagBundlesBundleNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bundle_name: Schema.String })),
  response: Schema.toStandardSchemaV1(DagBundleDetailResponseSchema),
})

export const getApiV2DagBundlesBundleNameFilesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bundle_name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
    }),
  ),
  response: Schema.toStandardSchemaV1(DagBundleFileCollectionResponseSchema),
})

export const getApiV2DagStatsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      dag_ids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(DagStatsCollectionResponseSchema),
})

export const getApiV2ConfigHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      section: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.Literals(['application/json', 'text/plain', '*/*']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('*/*')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ConfigSchema),
})

export const getApiV2ConfigSectionSectionOptionOptionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ section: Schema.String, option: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.Literals(['application/json', 'text/plain', '*/*']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('*/*')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ConfigSchema),
})

export const getApiV2DagWarningsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      dag_id: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      warning_type: Schema.optionalKey(
        Schema.Union([
          DagWarningTypeSchema,
          Schema.String.check(
            Schema.isPattern(/^[a-z][a-z0-9_]*:[a-z0-9_.\-]+$/),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      order_by: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(['dag_id'])))
        .annotate({
          description:
            'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `dag_id, warning_type, message, timestamp`',
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(DAGWarningCollectionResponseSchema),
})

export const getApiV2DagsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      is_scheduled: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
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
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ).annotate({
          description: 'Filter Dags by whether their timetable can create scheduled runs.',
        }),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      tags: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      tags_match_mode: Schema.optionalKey(
        Schema.Union([
          Schema.Literals(['any', 'all']),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      owners: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      dag_id_pattern: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Case-insensitive substring match (SQL `ILIKE`). Slower than `dag_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        }),
      ),
      dag_id_prefix_pattern: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        }),
      ),
      dag_display_name_pattern: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Case-insensitive substring match (SQL `ILIKE`). Slower than `dag_display_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        }),
      ),
      dag_display_name_prefix_pattern: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        }),
      ),
      exclude_stale: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      paused: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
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
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
      has_import_errors: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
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
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ).annotate({
          description:
            'Filter Dags by having import errors. Only Dags that have been successfully loaded before will be returned.',
        }),
      ),
      last_dag_run_state: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
                DagRunStateSchema,
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
      bundle_name: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      bundle_version: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      has_asset_schedule: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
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
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ).annotate({ description: 'Filter Dags with asset-based scheduling' }),
      ),
      asset_dependency: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({ description: 'Filter Dags by asset dependency (name or URI)' }),
      ),
      dag_run_start_date_gte: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      dag_run_start_date_gt: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      dag_run_start_date_lte: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      dag_run_start_date_lt: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      dag_run_end_date_gte: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      dag_run_end_date_gt: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      dag_run_end_date_lte: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      dag_run_end_date_lt: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      dag_run_state: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      order_by: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(['dag_id'])))
        .annotate({
          description:
            'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `dag_id, dag_display_name, next_dagrun, last_run_state, last_run_start_date`',
        }),
      is_favorite: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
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
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
      timetable_type: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(DAGCollectionResponseSchema),
})

export const patchApiV2DagsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      update_mask: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.String)),
                ),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      tags: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      tags_match_mode: Schema.optionalKey(
        Schema.Union([
          Schema.Literals(['any', 'all']),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      owners: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      dag_id_pattern: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Case-insensitive substring match (SQL `ILIKE`). Slower than `dag_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        }),
      ),
      dag_id_prefix_pattern: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        }),
      ),
      exclude_stale: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      paused: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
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
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(DAGPatchBodySchema),
  response: Schema.toStandardSchemaV1(DAGCollectionResponseSchema),
})

export const getApiV2DagsDagIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ dag_id: Schema.String })),
  response: Schema.toStandardSchemaV1(DAGResponseSchema),
})

export const deleteApiV2DagsDagIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ dag_id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const patchApiV2DagsDagIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ dag_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      update_mask: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.String)),
                ),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(DAGPatchBodySchema),
  response: Schema.toStandardSchemaV1(DAGResponseSchema),
})

export const getApiV2DagsDagIdDetailsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ dag_id: Schema.String })),
  response: Schema.toStandardSchemaV1(DAGDetailsResponseSchema),
})

export const patchApiV2DagsBulkHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BulkBodyBulkDAGBodySchema),
  response: Schema.toStandardSchemaV1(BulkResponseSchema),
})

export const postApiV2DagsDagIdFavoriteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ dag_id: Schema.String })),
})

export const postApiV2DagsDagIdUnfavoriteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ dag_id: Schema.String })),
})

export const getApiV2EventLogsEventLogIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      event_log_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(EventLogResponseSchema),
})

export const getApiV2EventLogsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region_id: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(Schema.isUUID()),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      region_index: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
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
                  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(-1)),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
      cursor: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Cursor for keyset-based pagination. Pass an empty string for the first page, then use ``next_cursor`` from the response. When ``cursor`` is provided, ``offset`` is ignored.',
        }),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      order_by: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(['id'])))
        .annotate({
          description:
            'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, dttm, dag_id, task_id, run_id, event, logical_date, owner, owner_display_name, extra, when, event_log_id`',
        }),
      dag_id: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      task_id: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      task_instance_id: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(Schema.isUUID()),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      run_id: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      map_index: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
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
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
      try_number: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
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
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
      owner: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      event: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      excluded_events: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.String)),
                ),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
      included_events: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.String)),
                ),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
      before: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      after: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      dag_id_pattern: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Case-insensitive substring match (SQL `ILIKE`). Slower than `dag_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        }),
      ),
      task_id_pattern: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Case-insensitive substring match (SQL `ILIKE`). Slower than `task_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        }),
      ),
      run_id_pattern: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Case-insensitive substring match (SQL `ILIKE`). Slower than `run_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        }),
      ),
      owner_pattern: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Case-insensitive substring match (SQL `ILIKE`). Slower than `owner_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        }),
      ),
      owner_display_name_pattern: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Case-insensitive substring match (SQL `ILIKE`). Slower than `owner_display_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        }),
      ),
      event_pattern: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Case-insensitive substring match (SQL `ILIKE`). Slower than `event_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        }),
      ),
      dag_id_prefix_pattern: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        }),
      ),
      task_id_prefix_pattern: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        }),
      ),
      run_id_prefix_pattern: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        }),
      ),
      owner_prefix_pattern: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        }),
      ),
      owner_display_name_prefix_pattern: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        }),
      ),
      event_prefix_pattern: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        }),
      ),
      teams: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(EventLogCollectionResponseSchema),
})

export const getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLinksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ dag_id: Schema.String, dag_run_id: Schema.String, task_id: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      map_index: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(-1))),
      region_id: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(Schema.isUUID()),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      region_index: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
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
                  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(-1)),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
      try_number: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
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
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ExtraLinkCollectionResponseSchema),
})

export const getApiV2ImportErrorsImportErrorIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      import_error_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(ImportErrorResponseSchema),
})

export const getApiV2ImportErrorsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      order_by: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(['id'])))
        .annotate({
          description:
            'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, timestamp, filename, source_reference, bundle_name, stacktrace, import_error_id`',
        }),
      filename_pattern: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Case-insensitive substring match (SQL `ILIKE`). Slower than `filename_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        }),
      ),
      filename_prefix_pattern: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        }),
      ),
      filename: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Exact filename match. Returns only the import error for this specific file path.',
        }),
      ),
      bundle_name: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Exact bundle name match. Returns only import errors from this specific bundle.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ImportErrorCollectionResponseSchema),
})

export const getApiV2JobsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start_date_gte: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      start_date_gt: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      start_date_lte: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      start_date_lt: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      end_date_gte: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      end_date_gt: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      end_date_lte: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      end_date_lt: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      order_by: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(['id'])))
        .annotate({
          description:
            'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, dag_id, state, job_type, start_date, end_date, latest_heartbeat, executor_class, hostname, unixname`',
        }),
      job_state: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      dag_id: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      job_type: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      hostname: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      executor_class: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      teams: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      is_alive: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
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
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(JobCollectionResponseSchema),
})

export const getApiV2PluginsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
    }),
  ),
  response: Schema.toStandardSchemaV1(PluginCollectionResponseSchema),
})

export const getApiV2PluginsImportErrorsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PluginImportErrorCollectionResponseSchema),
})

export const getApiV2PoolsPoolNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ pool_name: Schema.String })),
  response: Schema.toStandardSchemaV1(PoolResponseSchema),
})

export const deleteApiV2PoolsPoolNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ pool_name: Schema.String })),
})

export const patchApiV2PoolsPoolNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ pool_name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      update_mask: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.String)),
                ),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(PoolPatchBodySchema),
  response: Schema.toStandardSchemaV1(PoolResponseSchema),
})

export const getApiV2PoolsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      order_by: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(['id'])))
        .annotate({
          description:
            'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, pool, name`',
        }),
      pool_name_pattern: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Case-insensitive substring match (SQL `ILIKE`). Slower than `pool_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        }),
      ),
      pool_name_prefix_pattern: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PoolCollectionResponseSchema),
})

export const postApiV2PoolsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PoolBodySchema),
  response: Schema.toStandardSchemaV1(PoolResponseSchema),
})

export const patchApiV2PoolsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BulkBodyPoolBodySchema),
  response: Schema.toStandardSchemaV1(BulkResponseSchema),
})

export const getApiV2ProvidersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProviderCollectionResponseSchema),
})

export const getApiV2ProvidersProviderNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ provider_name: Schema.String })),
  response: Schema.toStandardSchemaV1(ProviderDetailsResponseSchema),
})

export const getApiV2AssetsAssetIdStateStoreHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      asset_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
    }),
  ),
  response: Schema.toStandardSchemaV1(AssetStateStoreCollectionResponseSchema),
})

export const deleteApiV2AssetsAssetIdStateStoreHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      asset_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const getApiV2AssetsAssetIdStateStoreKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      key: Schema.String,
      asset_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(AssetStateStoreResponseSchema),
})

export const putApiV2AssetsAssetIdStateStoreKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      key: Schema.String,
      asset_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(AssetStateStoreBodySchema),
})

export const deleteApiV2AssetsAssetIdStateStoreKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      key: Schema.String,
      asset_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ dag_id: Schema.String, dag_run_id: Schema.String, task_id: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      map_index: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(-1))),
      region_id: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(Schema.isUUID()),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      region_index: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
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
                  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(-1)),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      include_reserved: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({
          description: 'Include keys starting with ``__airflow_``, which Airflow writes.',
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(TaskStateStoreCollectionResponseSchema),
})

export const deleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ dag_id: Schema.String, dag_run_id: Schema.String, task_id: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        map_index: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(-1))
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(-1))),
        region_id: Schema.optionalKey(
          Schema.Union([
            Schema.String.check(Schema.isUUID()),
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Null),
            ),
          ]),
        ),
        region_index: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.NullOr(
                Schema.Union([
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
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(-1)),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) => (input === 'null' ? null : input),
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(Schema.Null),
                  ),
                ]),
              ),
            ),
          ),
        ),
        all_map_indices: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      }),
    ),
  })

export const getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKeyHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        key: Schema.String,
        dag_id: Schema.String,
        dag_run_id: Schema.String,
        task_id: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        map_index: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(-1))),
        region_id: Schema.optionalKey(
          Schema.Union([
            Schema.String.check(Schema.isUUID()),
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Null),
            ),
          ]),
        ),
        region_index: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.NullOr(
                Schema.Union([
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
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(-1)),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) => (input === 'null' ? null : input),
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(Schema.Null),
                  ),
                ]),
              ),
            ),
          ),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(TaskStateStoreResponseSchema),
  })

export const putApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKeyHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        key: Schema.String,
        dag_id: Schema.String,
        dag_run_id: Schema.String,
        task_id: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        map_index: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(-1))),
        region_id: Schema.optionalKey(
          Schema.Union([
            Schema.String.check(Schema.isUUID()),
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Null),
            ),
          ]),
        ),
        region_index: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.NullOr(
                Schema.Union([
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
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(-1)),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) => (input === 'null' ? null : input),
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(Schema.Null),
                  ),
                ]),
              ),
            ),
          ),
        ),
      }),
    ),
    json: Schema.toStandardSchemaV1(TaskStateStoreBodySchema),
  })

export const deleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKeyHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        key: Schema.String,
        dag_id: Schema.String,
        dag_run_id: Schema.String,
        task_id: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        map_index: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(-1))),
        region_id: Schema.optionalKey(
          Schema.Union([
            Schema.String.check(Schema.isUUID()),
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Null),
            ),
          ]),
        ),
        region_index: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.NullOr(
                Schema.Union([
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
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(-1)),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) => (input === 'null' ? null : input),
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(Schema.Null),
                  ),
                ]),
              ),
            ),
          ),
        ),
      }),
    ),
  })

export const patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKeyHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        key: Schema.String,
        dag_id: Schema.String,
        dag_run_id: Schema.String,
        task_id: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        map_index: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(-1))),
        region_id: Schema.optionalKey(
          Schema.Union([
            Schema.String.check(Schema.isUUID()),
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Null),
            ),
          ]),
        ),
        region_index: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.NullOr(
                Schema.Union([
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
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(-1)),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) => (input === 'null' ? null : input),
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(Schema.Null),
                  ),
                ]),
              ),
            ),
          ),
        ),
      }),
    ),
    json: Schema.toStandardSchemaV1(TaskStateStorePatchBodySchema),
    response: Schema.toStandardSchemaV1(Schema.Unknown),
  })

export const getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKeyHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        dag_id: Schema.String,
        task_id: Schema.String,
        dag_run_id: Schema.String,
        xcom_key: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        map_index: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(-1))),
        region_id: Schema.optionalKey(
          Schema.Union([
            Schema.String.check(Schema.isUUID()),
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Null),
            ),
          ]),
        ),
        region_index: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.NullOr(
                Schema.Union([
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
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(-1)),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) => (input === 'null' ? null : input),
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(Schema.Null),
                  ),
                ]),
              ),
            ),
          ),
        ),
        deserialize: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        stringify: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Union([XComResponseNativeSchema, XComResponseStringSchema]),
    ),
  })

export const deleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKeyHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        dag_id: Schema.String,
        task_id: Schema.String,
        dag_run_id: Schema.String,
        xcom_key: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        map_index: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(-1))),
        region_id: Schema.optionalKey(
          Schema.Union([
            Schema.String.check(Schema.isUUID()),
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Null),
            ),
          ]),
        ),
        region_index: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.NullOr(
                Schema.Union([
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
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(-1)),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) => (input === 'null' ? null : input),
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(Schema.Null),
                  ),
                ]),
              ),
            ),
          ),
        ),
      }),
    ),
  })

export const patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKeyHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        dag_id: Schema.String,
        task_id: Schema.String,
        dag_run_id: Schema.String,
        xcom_key: Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(XComUpdateBodySchema),
    response: Schema.toStandardSchemaV1(XComResponseNativeSchema),
  })

export const getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ dag_id: Schema.String, dag_run_id: Schema.String, task_id: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      xcom_key: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      map_index: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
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
                  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(-1)),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
      region_id: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(Schema.isUUID()),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      region_index: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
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
                  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(-1)),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
      exclude_internal_keys: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({
          description:
            'Leave out XComs whose keys Airflow reserves for itself, such as loop decision reasons and cross-Dag clear targets.',
        }),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      xcom_key_pattern: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Case-insensitive substring match (SQL `ILIKE`). Slower than `xcom_key_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        }),
      ),
      xcom_key_prefix_pattern: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        }),
      ),
      dag_display_name_pattern: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Case-insensitive substring match (SQL `ILIKE`). Slower than `dag_display_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        }),
      ),
      dag_display_name_prefix_pattern: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        }),
      ),
      run_id_pattern: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Case-insensitive substring match (SQL `ILIKE`). Slower than `run_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        }),
      ),
      run_id_prefix_pattern: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        }),
      ),
      task_id_pattern: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Case-insensitive substring match (SQL `ILIKE`). Slower than `task_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        }),
      ),
      task_id_prefix_pattern: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        }),
      ),
      map_index_filter: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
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
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
      logical_date_gte: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      logical_date_gt: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      logical_date_lte: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      logical_date_lt: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      run_after_gte: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      run_after_gt: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      run_after_lte: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      run_after_lt: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      teams: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      order_by: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      )
        .pipe(
          Schema.withDecodingDefaultType(
            Effect.succeed(['dag_id', 'task_id', 'run_id', 'region_id', 'region_index', 'key']),
          ),
        )
        .annotate({
          description:
            'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `key, dag_id, run_id, task_id, map_index, region_id, region_index, timestamp, run_after`',
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(XComCollectionResponseSchema),
})

export const postApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ dag_id: Schema.String, task_id: Schema.String, dag_run_id: Schema.String }),
    ),
    json: Schema.toStandardSchemaV1(XComCreateBodySchema),
    response: Schema.toStandardSchemaV1(XComResponseNativeSchema),
  },
)

export const getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ dag_id: Schema.String, dag_run_id: Schema.String, task_id: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region_id: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(Schema.isUUID()),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      region_index: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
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
                  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(-1)),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TaskInstanceResponseSchema),
})

export const deleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ dag_id: Schema.String, dag_run_id: Schema.String, task_id: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      map_index: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(-1))),
      region_id: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(Schema.isUUID()),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      region_index: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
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
                  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(-1)),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ dag_id: Schema.String, dag_run_id: Schema.String, task_id: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      map_index: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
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
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
      update_mask: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.String)),
                ),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
      region_id: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(Schema.isUUID()),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      region_index: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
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
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(PatchTaskInstanceBodySchema),
  response: Schema.toStandardSchemaV1(TaskInstanceCollectionResponseSchema),
})

export const getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdListMappedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ dag_id: Schema.String, dag_run_id: Schema.String, task_id: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region_id: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(Schema.isUUID()),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      region_index: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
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
                  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(-1)),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
      run_after_gte: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      run_after_gt: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      run_after_lte: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      run_after_lt: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      logical_date_gte: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      logical_date_gt: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      logical_date_lte: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      logical_date_lt: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      start_date_gte: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      start_date_gt: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      start_date_lte: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      start_date_lt: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      end_date_gte: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      end_date_gt: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      end_date_lte: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      end_date_lt: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      updated_at_gte: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      updated_at_gt: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      updated_at_lte: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      updated_at_lt: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      duration_gte: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
                Schema.String.check(
                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                ).pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                ),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
      duration_gt: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
                Schema.String.check(
                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                ).pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                ),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
      duration_lte: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
                Schema.String.check(
                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                ).pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                ),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
      duration_lt: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
                Schema.String.check(
                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                ).pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                ),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
      state: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      pool: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      pool_name_pattern: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Case-insensitive substring match (SQL `ILIKE`). Slower than `pool_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        }),
      ),
      pool_name_prefix_pattern: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        }),
      ),
      queue: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      queue_name_pattern: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Case-insensitive substring match (SQL `ILIKE`). Slower than `queue_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        }),
      ),
      queue_name_prefix_pattern: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        }),
      ),
      executor: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      version_number: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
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
          ),
        ),
      ),
      try_number: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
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
          ),
        ),
      ),
      operator: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      operator_name_pattern: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Case-insensitive substring match (SQL `ILIKE`). Slower than `operator_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        }),
      ),
      operator_name_prefix_pattern: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        }),
      ),
      map_index: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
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
          ),
        ),
      ),
      rendered_map_index_pattern: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Case-insensitive substring match (SQL `ILIKE`). Slower than `rendered_map_index_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        }),
      ),
      rendered_map_index_prefix_pattern: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        }),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      order_by: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(['map_index'])))
        .annotate({
          description:
            'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, state, duration, start_date, end_date, map_index, try_number, logical_date, run_after, data_interval_start, data_interval_end, rendered_map_index, operator`',
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(TaskInstanceCollectionResponseSchema),
})

export const getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexDependenciesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        dag_id: Schema.String,
        dag_run_id: Schema.String,
        task_id: Schema.String,
        map_index: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        region_id: Schema.optionalKey(
          Schema.Union([
            Schema.String.check(Schema.isUUID()),
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Null),
            ),
          ]),
        ),
        region_index: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.NullOr(
                Schema.Union([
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
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(-1)),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) => (input === 'null' ? null : input),
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(Schema.Null),
                  ),
                ]),
              ),
            ),
          ),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(TaskDependencyCollectionResponseSchema),
  })

export const getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdDependenciesHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ dag_id: Schema.String, dag_run_id: Schema.String, task_id: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        map_index: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(-1))),
        region_id: Schema.optionalKey(
          Schema.Union([
            Schema.String.check(Schema.isUUID()),
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Null),
            ),
          ]),
        ),
        region_index: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.NullOr(
                Schema.Union([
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
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(-1)),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) => (input === 'null' ? null : input),
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(Schema.Null),
                  ),
                ]),
              ),
            ),
          ),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(TaskDependencyCollectionResponseSchema),
  },
)

export const getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdTriesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ dag_id: Schema.String, dag_run_id: Schema.String, task_id: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      map_index: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(-1))),
      region_id: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(Schema.isUUID()),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      region_index: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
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
                  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(-1)),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TaskInstanceHistoryCollectionResponseSchema),
})

export const getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexTriesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        dag_id: Schema.String,
        dag_run_id: Schema.String,
        task_id: Schema.String,
        map_index: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        region_id: Schema.optionalKey(
          Schema.Union([
            Schema.String.check(Schema.isUUID()),
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Null),
            ),
          ]),
        ),
        region_index: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.NullOr(
                Schema.Union([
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
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(-1)),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) => (input === 'null' ? null : input),
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(Schema.Null),
                  ),
                ]),
              ),
            ),
          ),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(TaskInstanceHistoryCollectionResponseSchema),
  })

export const getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      dag_id: Schema.String,
      dag_run_id: Schema.String,
      task_id: Schema.String,
      map_index: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region_id: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(Schema.isUUID()),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      region_index: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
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
                  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(-1)),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TaskInstanceResponseSchema),
})

export const patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      dag_id: Schema.String,
      dag_run_id: Schema.String,
      task_id: Schema.String,
      map_index: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === 'null' ? null : input),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.NullOr(
            Schema.Union([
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
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]),
          ),
        ),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      update_mask: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.String)),
                ),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
      region_id: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(Schema.isUUID()),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      region_index: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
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
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(PatchTaskInstanceBodySchema),
  response: Schema.toStandardSchemaV1(TaskInstanceCollectionResponseSchema),
})

export const getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ dag_id: Schema.String, dag_run_id: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region_id: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(Schema.isUUID()),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      region_index: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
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
                  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(-1)),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
      loop_id: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description: 'Task group id of a loop; matches every instance it produced.',
        }),
      ),
      iteration: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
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
                  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ).annotate({
          description:
            'Narrow ``loop_id`` to a single pass of that loop. Iterations count from one.',
        }),
      ),
      cursor: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Cursor for keyset-based pagination. Pass an empty string for the first page, then use ``next_cursor`` from the response. When ``cursor`` is provided, ``offset`` is ignored.',
        }),
      ),
      task_id: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      run_after_gte: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      run_after_gt: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      run_after_lte: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      run_after_lt: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      logical_date_gte: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      logical_date_gt: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      logical_date_lte: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      logical_date_lt: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      start_date_gte: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      start_date_gt: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      start_date_lte: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      start_date_lt: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      end_date_gte: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      end_date_gt: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      end_date_lte: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      end_date_lt: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      updated_at_gte: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      updated_at_gt: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      updated_at_lte: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      updated_at_lt: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      duration_gte: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
                Schema.String.check(
                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                ).pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                ),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
      duration_gt: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
                Schema.String.check(
                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                ).pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                ),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
      duration_lte: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
                Schema.String.check(
                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                ).pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                ),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
      duration_lt: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
                Schema.String.check(
                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                ).pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                ),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
      task_display_name_pattern: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Case-insensitive substring match (SQL `ILIKE`). Slower than `task_display_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        }),
      ),
      task_display_name_prefix_pattern: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Case-sensitive prefix match on task display name (`_task_display_property_value` else `task_id`). Index-friendly alternative to `task_display_name_pattern`; on large databases combine with `dag_id_prefix_pattern` (or a specific Dag in the path) so composite indexes apply. See "Filtering with pattern parameters".',
        }),
      ),
      task_group_id: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Filter by exact task group ID. Returns all tasks within the specified task group.',
        }),
      ),
      dag_id_pattern: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Case-insensitive substring match (SQL `ILIKE`). Slower than `dag_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        }),
      ),
      dag_id_prefix_pattern: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        }),
      ),
      run_id_pattern: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Case-insensitive substring match (SQL `ILIKE`). Slower than `run_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        }),
      ),
      run_id_prefix_pattern: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        }),
      ),
      state: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      pool: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      pool_name_pattern: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Case-insensitive substring match (SQL `ILIKE`). Slower than `pool_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        }),
      ),
      pool_name_prefix_pattern: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        }),
      ),
      queue: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      queue_name_pattern: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Case-insensitive substring match (SQL `ILIKE`). Slower than `queue_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        }),
      ),
      queue_name_prefix_pattern: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        }),
      ),
      executor: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      version_number: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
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
          ),
        ),
      ),
      teams: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      try_number: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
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
          ),
        ),
      ),
      operator: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      operator_name_pattern: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Case-insensitive substring match (SQL `ILIKE`). Slower than `operator_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        }),
      ),
      operator_name_prefix_pattern: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        }),
      ),
      map_index: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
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
          ),
        ),
      ),
      rendered_map_index_pattern: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Case-insensitive substring match (SQL `ILIKE`). Slower than `rendered_map_index_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        }),
      ),
      rendered_map_index_prefix_pattern: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        }),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      order_by: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(['map_index'])))
        .annotate({
          description:
            'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, state, duration, start_date, end_date, map_index, try_number, logical_date, run_after, data_interval_start, data_interval_end, rendered_map_index, operator`',
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(TaskInstanceCollectionResponseSchema),
})

export const patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ dag_id: Schema.String, dag_run_id: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(BulkBodyBulkTaskInstanceBodySchema),
  response: Schema.toStandardSchemaV1(BulkResponseSchema),
})

export const postApiV2DagsDagIdDagRunsDagRunIdTaskInstancesListHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ dag_id: Schema.Literal('~'), dag_run_id: Schema.Literal('~') }),
  ),
  json: Schema.toStandardSchemaV1(TaskInstancesBatchBodySchema),
  response: Schema.toStandardSchemaV1(TaskInstanceCollectionResponseSchema),
})

export const getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdTriesTaskTryNumberHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        dag_id: Schema.String,
        dag_run_id: Schema.String,
        task_id: Schema.String,
        task_try_number: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        map_index: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(-1))),
        region_id: Schema.optionalKey(
          Schema.Union([
            Schema.String.check(Schema.isUUID()),
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Null),
            ),
          ]),
        ),
        region_index: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.NullOr(
                Schema.Union([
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
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(-1)),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) => (input === 'null' ? null : input),
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(Schema.Null),
                  ),
                ]),
              ),
            ),
          ),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(TaskInstanceHistoryResponseSchema),
  })

export const getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexTriesTaskTryNumberHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        dag_id: Schema.String,
        dag_run_id: Schema.String,
        task_id: Schema.String,
        task_try_number: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        map_index: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        region_id: Schema.optionalKey(
          Schema.Union([
            Schema.String.check(Schema.isUUID()),
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Null),
            ),
          ]),
        ),
        region_index: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.NullOr(
                Schema.Union([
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
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(-1)),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) => (input === 'null' ? null : input),
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(Schema.Null),
                  ),
                ]),
              ),
            ),
          ),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(TaskInstanceHistoryResponseSchema),
  })

export const postApiV2DagsDagIdClearTaskInstancesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ dag_id: Schema.String })),
  json: Schema.toStandardSchemaV1(ClearTaskInstancesBodySchema),
  response: Schema.toStandardSchemaV1(TaskInstanceCollectionResponseSchema),
})

export const patchApiV2DagsDagIdDagRunsDagRunIdTaskGroupInstancesGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ dag_id: Schema.String, dag_run_id: Schema.String, group_id: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      update_mask: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.String)),
                ),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
      region_id: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(Schema.isUUID()),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      region_index: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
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
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(PatchTaskInstanceBodySchema),
  response: Schema.toStandardSchemaV1(TaskInstanceCollectionResponseSchema),
})

export const patchApiV2DagsDagIdDagRunsDagRunIdTaskGroupInstancesGroupIdDryRunHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ dag_id: Schema.String, dag_run_id: Schema.String, group_id: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        region_id: Schema.optionalKey(
          Schema.Union([
            Schema.String.check(Schema.isUUID()),
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Null),
            ),
          ]),
        ),
        region_index: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.NullOr(
                Schema.Union([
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
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) => (input === 'null' ? null : input),
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(Schema.Null),
                  ),
                ]),
              ),
            ),
          ),
        ),
      }),
    ),
    json: Schema.toStandardSchemaV1(PatchTaskInstanceBodySchema),
    response: Schema.toStandardSchemaV1(TaskInstanceCollectionResponseSchema),
  })

export const patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexDryRunHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        dag_id: Schema.String,
        dag_run_id: Schema.String,
        task_id: Schema.String,
        map_index: Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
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
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        update_mask: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.NullOr(
                Schema.Union([
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(Schema.Array(Schema.String)),
                  ),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) => (input === 'null' ? null : input),
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(Schema.Null),
                  ),
                ]),
              ),
            ),
          ),
        ),
        region_id: Schema.optionalKey(
          Schema.Union([
            Schema.String.check(Schema.isUUID()),
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Null),
            ),
          ]),
        ),
        region_index: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.NullOr(
                Schema.Union([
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
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) => (input === 'null' ? null : input),
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(Schema.Null),
                  ),
                ]),
              ),
            ),
          ),
        ),
      }),
    ),
    json: Schema.toStandardSchemaV1(PatchTaskInstanceBodySchema),
    response: Schema.toStandardSchemaV1(TaskInstanceCollectionResponseSchema),
  })

export const patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdDryRunHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ dag_id: Schema.String, dag_run_id: Schema.String, task_id: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      map_index: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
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
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
      update_mask: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.String)),
                ),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
      region_id: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(Schema.isUUID()),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      region_index: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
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
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(PatchTaskInstanceBodySchema),
  response: Schema.toStandardSchemaV1(TaskInstanceCollectionResponseSchema),
})

export const getApiV2DagsDagIdTasksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ dag_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      order_by: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('task_id'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(TaskCollectionResponseSchema),
})

export const getApiV2DagsDagIdTasksTaskIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ dag_id: Schema.String, task_id: Schema.Unknown }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      version_number: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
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
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TaskResponseSchema),
})

export const getApiV2TriggersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      order_by: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(['id'])))
        .annotate({
          description:
            'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, created_date, consecutive_failures, last_failed_at, last_event_at`',
        }),
      kind: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(TriggerKindSchema)),
        ).annotate({ description: 'Return only triggers of these kinds.' }),
      ),
      status: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(TriggerStatusSchema)),
        ).annotate({ description: 'Return only triggers with one of these statuses.' }),
      ),
      triggerer_hostname: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description: 'Return only the triggers assigned to the triggerer on this host.',
        }),
      ),
      dag_id: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description: "Return only the triggers of this Dag's task instances and callbacks.",
        }),
      ),
      asset_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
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
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ).annotate({ description: "Return only the triggers of this asset's watchers." }),
      ),
      scheduled_dag_id: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Return only the triggers of watchers on assets this Dag is scheduled on, directly or by an asset name or URI reference.',
        }),
      ),
      teams: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ).annotate({ description: 'Return only the triggers of these teams.' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TriggerCollectionResponseSchema),
})

export const getApiV2TriggersTriggerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      trigger_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(TriggerDetailResponseSchema),
})

export const getApiV2VariablesVariableKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ variable_key: Schema.String })),
  response: Schema.toStandardSchemaV1(VariableResponseSchema),
})

export const deleteApiV2VariablesVariableKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ variable_key: Schema.String })),
})

export const patchApiV2VariablesVariableKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ variable_key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      update_mask: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.String)),
                ),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(VariableBodySchema),
  response: Schema.toStandardSchemaV1(VariableResponseSchema),
})

export const getApiV2VariablesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      order_by: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(['id'])))
        .annotate({
          description:
            'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `key, id, _val, description, is_encrypted, team_name`',
        }),
      variable_key_pattern: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Case-insensitive substring match (SQL `ILIKE`). Slower than `variable_key_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        }),
      ),
      variable_key_prefix_pattern: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(VariableCollectionResponseSchema),
})

export const postApiV2VariablesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(VariableBodySchema),
  response: Schema.toStandardSchemaV1(VariableResponseSchema),
})

export const patchApiV2VariablesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BulkBodyVariableBodySchema),
  response: Schema.toStandardSchemaV1(BulkResponseSchema),
})

export const getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLogsTryNumberHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        dag_id: Schema.String,
        dag_run_id: Schema.String,
        task_id: Schema.String,
        try_number: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        full_content: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        token: Schema.optionalKey(
          Schema.Union([
            Schema.String,
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Null),
            ),
          ]),
        ),
        map_index: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(-1))),
        region_id: Schema.optionalKey(
          Schema.Union([
            Schema.String.check(Schema.isUUID()),
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Null),
            ),
          ]),
        ),
        region_index: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.NullOr(
                Schema.Union([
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
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(-1)),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) => (input === 'null' ? null : input),
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(Schema.Null),
                  ),
                ]),
              ),
            ),
          ),
        ),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        accept: Schema.Literals(['application/json', 'application/x-ndjson', '*/*']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('*/*')),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(TaskInstancesLogResponseSchema),
  })

export const getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdExternalLogUrlTryNumberHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        dag_id: Schema.String,
        dag_run_id: Schema.String,
        task_id: Schema.String,
        try_number: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThan(0)),
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        map_index: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(-1))),
        region_id: Schema.optionalKey(
          Schema.Union([
            Schema.String.check(Schema.isUUID()),
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Null),
            ),
          ]),
        ),
        region_index: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.NullOr(
                Schema.Union([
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
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(-1)),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) => (input === 'null' ? null : input),
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(Schema.Null),
                  ),
                ]),
              ),
            ),
          ),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(ExternalLogUrlResponseSchema),
  })

export const putApiV2ParseDagFileFileTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ file_token: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getApiV2DagTagsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      order_by: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(['name'])))
        .annotate({
          description:
            'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `name`',
        }),
      tag_name_pattern: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Case-insensitive substring match (SQL `ILIKE`). Slower than `tag_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        }),
      ),
      tag_name_prefix_pattern: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(DAGTagCollectionResponseSchema),
})

export const getApiV2DagsDagIdDagVersionsDiffHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ dag_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      base_version_number: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThan(0))
        .annotate({ description: 'Version to compare from.' }),
      target_version_number: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThan(0))
        .annotate({ description: 'Version to compare to.' }),
      max_changes: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThan(0), Schema.isLessThanOrEqualTo(5000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(500)))
        .annotate({
          description:
            'Largest number of records `changes` may hold. A repeat of a path already recorded does not count towards it, and `truncated` says whether the bound dropped anything.',
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(DagVersionDiffResponseSchema),
})

export const getApiV2DagsDagIdDagVersionsVersionNumberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      dag_id: Schema.String,
      version_number: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(DagVersionResponseSchema),
})

export const getApiV2DagsDagIdDagVersionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ dag_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      version_number: Schema.optionalKey(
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
      bundle_name: Schema.optionalKey(Schema.String),
      bundle_version: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      order_by: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(['id'])))
        .annotate({
          description:
            'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, version_number, bundle_name, bundle_version`',
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(DAGVersionCollectionResponseSchema),
})

export const getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHitlDetailsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        dag_id: Schema.String,
        dag_run_id: Schema.String,
        task_id: Schema.String,
        map_index: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        region_id: Schema.optionalKey(
          Schema.Union([
            Schema.String.check(Schema.isUUID()),
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Null),
            ),
          ]),
        ),
        region_index: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.NullOr(
                Schema.Union([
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
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) => (input === 'null' ? null : input),
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(Schema.Null),
                  ),
                ]),
              ),
            ),
          ),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(HITLDetailSchema),
  })

export const patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHitlDetailsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        dag_id: Schema.String,
        dag_run_id: Schema.String,
        task_id: Schema.String,
        map_index: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        region_id: Schema.optionalKey(
          Schema.Union([
            Schema.String.check(Schema.isUUID()),
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Null),
            ),
          ]),
        ),
        region_index: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.NullOr(
                Schema.Union([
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
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) => (input === 'null' ? null : input),
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(Schema.Null),
                  ),
                ]),
              ),
            ),
          ),
        ),
      }),
    ),
    json: Schema.toStandardSchemaV1(UpdateHITLDetailPayloadSchema),
    response: Schema.toStandardSchemaV1(HITLDetailResponseSchema),
  })

export const getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHitlDetailsTriesTryNumberHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        dag_id: Schema.String,
        dag_run_id: Schema.String,
        task_id: Schema.String,
        map_index: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        try_number: Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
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
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        region_id: Schema.optionalKey(
          Schema.Union([
            Schema.String.check(Schema.isUUID()),
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Null),
            ),
          ]),
        ),
        region_index: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.NullOr(
                Schema.Union([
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
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) => (input === 'null' ? null : input),
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(Schema.Null),
                  ),
                ]),
              ),
            ),
          ),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(HITLDetailHistorySchema),
  })

export const getApiV2DagsDagIdDagRunsDagRunIdHitlDetailsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ dag_id: Schema.String, dag_run_id: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region_id: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(Schema.isUUID()),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      region_index: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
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
                  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(-1)),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      order_by: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(['ti_id'])))
        .annotate({
          description:
            'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `ti_id, subject, responded_at, created_at, responded_by_user_id, responded_by_user_name, dag_id, run_id, task_display_name, run_after, rendered_map_index, task_instance_operator, task_instance_state`',
        }),
      dag_id_pattern: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Case-insensitive substring match (SQL `ILIKE`). Slower than `dag_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        }),
      ),
      dag_id_prefix_pattern: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        }),
      ),
      task_id: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      task_id_pattern: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Case-insensitive substring match (SQL `ILIKE`). Slower than `task_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        }),
      ),
      task_id_prefix_pattern: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        }),
      ),
      map_index: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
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
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
      state: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      teams: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      response_received: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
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
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
      responded_by_user_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      responded_by_user_name: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      subject_search: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Case-insensitive substring match (SQL `ILIKE`). Slower than `subject_search` on large tables — see "Filtering with pattern parameters".',
        }),
      ),
      body_search: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]).annotate({
          description:
            'Case-insensitive substring match (SQL `ILIKE`). Slower than `body_search` on large tables — see "Filtering with pattern parameters".',
        }),
      ),
      created_at_gte: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      created_at_gt: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      created_at_lte: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
      created_at_lt: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(HITLDetailCollectionSchema),
})

export const getApiV2MonitorHealthHandler = defineHandler({
  response: Schema.toStandardSchemaV1(HealthInfoResponseSchema),
})

export const getApiV2VersionHandler = defineHandler({
  response: Schema.toStandardSchemaV1(VersionInfoSchema),
})

export const getApiV2AuthLoginHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      next: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Null),
          ),
        ]),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getApiV2AuthCliMetadataHandler = defineHandler({
  response: Schema.toStandardSchemaV1(CliLoginMetadataResponseSchema),
})

export const getApiV2AuthLogoutHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})
