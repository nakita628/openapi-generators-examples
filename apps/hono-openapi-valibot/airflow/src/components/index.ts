import * as v from 'valibot'

export const AppBuilderMenuItemResponseSchema = v.pipe(
  v.pipe(
    v.looseObject({
      name: v.string(),
      href: v.string(),
      category: v.optional(v.union([v.string(), v.null()])),
    }),
    v.description('Serializer for AppBuilder Menu Item responses.'),
  ),
  v.metadata({ ref: 'AppBuilderMenuItemResponse' }),
)

export type AppBuilderMenuItemResponse = v.InferOutput<typeof AppBuilderMenuItemResponseSchema>

export const AppBuilderViewResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.looseObject({
        name: v.union([v.string(), v.null()]),
        category: v.union([v.string(), v.null()]),
        view: v.union([v.string(), v.null()]),
        label: v.union([v.string(), v.null()]),
      }),
    ),
    v.description('Serializer for AppBuilder View responses.'),
  ),
  v.metadata({ ref: 'AppBuilderViewResponse' }),
)

export type AppBuilderViewResponse = v.InferOutput<typeof AppBuilderViewResponseSchema>

export const AssetAliasResponseSchema = v.pipe(
  v.pipe(
    v.object({ id: v.pipe(v.number(), v.integer()), name: v.string(), group: v.string() }),
    v.description('Asset alias serializer for responses.'),
  ),
  v.metadata({ ref: 'AssetAliasResponse' }),
)

export type AssetAliasResponse = v.InferOutput<typeof AssetAliasResponseSchema>

export const AssetAliasCollectionResponseSchema = v.pipe(
  v.pipe(
    v.object({
      asset_aliases: v.array(AssetAliasResponseSchema),
      total_entries: v.pipe(v.number(), v.integer()),
    }),
    v.description('Asset alias collection response.'),
  ),
  v.metadata({ ref: 'AssetAliasCollectionResponse' }),
)

export type AssetAliasCollectionResponse = v.InferOutput<typeof AssetAliasCollectionResponseSchema>

export const JsonValueSchema = v.pipe(v.any(), v.metadata({ ref: 'JsonValue' }))

export type JsonValue = v.InferOutput<typeof JsonValueSchema>

export const DagScheduleAssetReferenceSchema = v.pipe(
  v.pipe(
    v.object({
      dag_id: v.string(),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      updated_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      team_name: v.optional(v.union([v.string(), v.null()])),
    }),
    v.description('Dag schedule reference serializer for assets.'),
  ),
  v.metadata({ ref: 'DagScheduleAssetReference' }),
)

export type DagScheduleAssetReference = v.InferOutput<typeof DagScheduleAssetReferenceSchema>

export const TaskOutletAssetReferenceSchema = v.pipe(
  v.pipe(
    v.object({
      dag_id: v.string(),
      task_id: v.string(),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      updated_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      team_name: v.optional(v.union([v.string(), v.null()])),
    }),
    v.description('Task outlet reference serializer for assets.'),
  ),
  v.metadata({ ref: 'TaskOutletAssetReference' }),
)

export type TaskOutletAssetReference = v.InferOutput<typeof TaskOutletAssetReferenceSchema>

export const TaskInletAssetReferenceSchema = v.pipe(
  v.pipe(
    v.object({
      dag_id: v.string(),
      task_id: v.string(),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      updated_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
    v.description('Task inlet reference serializer for assets.'),
  ),
  v.metadata({ ref: 'TaskInletAssetReference' }),
)

export type TaskInletAssetReference = v.InferOutput<typeof TaskInletAssetReferenceSchema>

export const TriggerStatusSchema = v.pipe(
  v.pipe(
    v.picklist(['pending', 'running', 'failing', 'orphaned']),
    v.description(
      "How a trigger is doing, worked out the same way for every kind from its row and its triggerer's heartbeat.",
    ),
  ),
  v.metadata({ ref: 'TriggerStatus' }),
)

export type TriggerStatus = v.InferOutput<typeof TriggerStatusSchema>

export const AssetWatcherResponseSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.string(),
      trigger_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description("The watcher's trigger; `GET /triggers/{trigger_id}` has its state."),
      ),
      created_date: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      status: v.pipe(
        TriggerStatusSchema,
        v.description("Status of the watcher's trigger, as in `GET /triggers`."),
      ),
    }),
    v.description('Asset watcher serializer for responses.'),
  ),
  v.metadata({ ref: 'AssetWatcherResponse' }),
)

export type AssetWatcherResponse = v.InferOutput<typeof AssetWatcherResponseSchema>

export const LastAssetEventResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.union([v.pipe(v.number(), v.integer(), v.minValue(0)), v.null()]),
        timestamp: v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.null(),
        ]),
      }),
    ),
    v.description('Last asset event response serializer.'),
  ),
  v.metadata({ ref: 'LastAssetEventResponse' }),
)

export type LastAssetEventResponse = v.InferOutput<typeof LastAssetEventResponseSchema>

export const AssetResponseSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(v.number(), v.integer()),
      name: v.string(),
      uri: v.string(),
      group: v.string(),
      extra: v.optional(v.union([v.record(v.string(), JsonValueSchema), v.null()])),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      updated_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      scheduled_dags: v.array(DagScheduleAssetReferenceSchema),
      producing_tasks: v.array(TaskOutletAssetReferenceSchema),
      consuming_tasks: v.array(TaskInletAssetReferenceSchema),
      aliases: v.array(AssetAliasResponseSchema),
      watchers: v.array(AssetWatcherResponseSchema),
      last_asset_event: v.optional(v.union([LastAssetEventResponseSchema, v.null()])),
    }),
    v.description('Asset serializer for responses.'),
  ),
  v.metadata({ ref: 'AssetResponse' }),
)

export type AssetResponse = v.InferOutput<typeof AssetResponseSchema>

export const AssetCollectionResponseSchema = v.pipe(
  v.pipe(
    v.object({
      assets: v.array(AssetResponseSchema),
      total_entries: v.pipe(v.number(), v.integer()),
    }),
    v.description('Asset collection response.'),
  ),
  v.metadata({ ref: 'AssetCollectionResponse' }),
)

export type AssetCollectionResponse = v.InferOutput<typeof AssetCollectionResponseSchema>

export const AssetEventAccessControlSchema = v.pipe(
  v.pipe(
    v.strictObject({
      consumer_teams: v.optional(v.union([v.array(v.string()), v.null()])),
      allow_global: v.optional(v.boolean(), true),
    }),
    v.description('Access control settings for asset event consumer team filtering.'),
  ),
  v.metadata({ ref: 'AssetEventAccessControl' }),
)

export type AssetEventAccessControl = v.InferOutput<typeof AssetEventAccessControlSchema>

export const DagRunAssetReferenceSchema = v.pipe(
  v.pipe(
    v.object({
      run_id: v.string(),
      dag_id: v.string(),
      logical_date: v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      start_date: v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      end_date: v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      state: v.string(),
      data_interval_start: v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      data_interval_end: v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      partition_key: v.union([v.string(), v.null()]),
      triggering: v.pipe(
        v.boolean(),
        v.description(
          "Whether this asset event triggered the referenced dag run. Only a run's most recent consumed asset event triggers it; earlier consumed events are included in the run but did not trigger it.",
        ),
      ),
    }),
    v.description('DagRun serializer for asset responses.'),
  ),
  v.metadata({ ref: 'DagRunAssetReference' }),
)

export type DagRunAssetReference = v.InferOutput<typeof DagRunAssetReferenceSchema>

export const AssetEventResponseSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(v.number(), v.integer()),
      asset_id: v.pipe(v.number(), v.integer()),
      uri: v.optional(v.union([v.string(), v.null()])),
      name: v.optional(v.union([v.string(), v.null()])),
      group: v.optional(v.union([v.string(), v.null()])),
      extra: v.optional(v.union([v.record(v.string(), JsonValueSchema), v.null()])),
      source_task_id: v.optional(v.union([v.string(), v.null()])),
      source_dag_id: v.optional(v.union([v.string(), v.null()])),
      source_run_id: v.optional(v.union([v.string(), v.null()])),
      source_map_index: v.pipe(v.number(), v.integer()),
      source_task_instance_id: v.optional(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.null(),
        ]),
      ),
      source_region_id: v.optional(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.null(),
        ]),
      ),
      source_region_index: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
      created_dagruns: v.array(DagRunAssetReferenceSchema),
      timestamp: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      partition_key: v.optional(v.union([v.string(), v.null()])),
    }),
    v.description('Asset event serializer for responses.'),
  ),
  v.metadata({ ref: 'AssetEventResponse' }),
)

export type AssetEventResponse = v.InferOutput<typeof AssetEventResponseSchema>

export const AssetEventCollectionResponseSchema = v.pipe(
  v.pipe(
    v.object({
      asset_events: v.array(AssetEventResponseSchema),
      total_entries: v.pipe(v.number(), v.integer()),
    }),
    v.description('Asset event collection response.'),
  ),
  v.metadata({ ref: 'AssetEventCollectionResponse' }),
)

export type AssetEventCollectionResponse = v.InferOutput<typeof AssetEventCollectionResponseSchema>

export const AssetExpressionAliasInfoSchema = v.pipe(
  v.pipe(
    v.object({ name: v.string(), group: v.string() }),
    v.description('Body of an ``alias`` leaf node.'),
  ),
  v.metadata({ ref: 'AssetExpressionAliasInfo' }),
)

export type AssetExpressionAliasInfo = v.InferOutput<typeof AssetExpressionAliasInfoSchema>

export const AssetExpressionAliasSchema = v.pipe(
  v.pipe(
    v.object({ alias: AssetExpressionAliasInfoSchema }),
    v.description('An asset alias leaf: ``{"alias": {"name": ..., "group": ...}}``.'),
  ),
  v.metadata({ ref: 'AssetExpressionAlias' }),
)

export type AssetExpressionAlias = v.InferOutput<typeof AssetExpressionAliasSchema>

export const AssetExpressionAssetInfoSchema = v.pipe(
  v.pipe(
    v.object({
      uri: v.union([v.string(), v.null()]),
      name: v.union([v.string(), v.null()]),
      group: v.string(),
      id: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
      hidden: v.optional(v.boolean(), false),
    }),
    v.description(
      'Body of an ``asset`` leaf node.\n\n``id`` is injected by ``DagModelOperation.update_dag_asset_expression`` when the expression is\npersisted; ``BaseAsset.as_expression()`` itself only emits ``uri``/``name``/``group``. It is left\noptional so a row persisted before id-enrichment (or migrated from the pre-3.0 dataset format)\ndegrades gracefully instead of failing response validation.\n\nA leaf the caller is not authorized to read is served with ``hidden`` set and ``uri``, ``name``\nand ``id`` blanked (see ``airflow.api_fastapi.common.asset_expression``), so the shape of the\nschedule stays visible without revealing which asset it waits on.',
    ),
  ),
  v.metadata({ ref: 'AssetExpressionAssetInfo' }),
)

export type AssetExpressionAssetInfo = v.InferOutput<typeof AssetExpressionAssetInfoSchema>

export const AssetExpressionAssetSchema = v.pipe(
  v.pipe(
    v.object({ asset: AssetExpressionAssetInfoSchema }),
    v.description('An asset leaf: ``{"asset": {"uri": ..., "name": ..., "group": ...}}``.'),
  ),
  v.metadata({ ref: 'AssetExpressionAsset' }),
)

export type AssetExpressionAsset = v.InferOutput<typeof AssetExpressionAssetSchema>

export const AssetExpressionRefSchema = v.pipe(
  v.pipe(
    v.object({ asset_ref: v.record(v.string(), v.string()) }),
    v.description(
      'An unresolved asset reference leaf: ``{"asset_ref": {"name": ...}}`` or ``{"asset_ref": {"uri": ...}}``.',
    ),
  ),
  v.metadata({ ref: 'AssetExpressionRef' }),
)

export type AssetExpressionRef = v.InferOutput<typeof AssetExpressionRefSchema>

type AssetExpressionAllType = {
  all: (
    | v.InferOutput<typeof AssetExpressionAssetSchema>
    | v.InferOutput<typeof AssetExpressionAliasSchema>
    | v.InferOutput<typeof AssetExpressionRefSchema>
    | v.InferOutput<typeof AssetExpressionAnySchema>
    | AssetExpressionAllType
  )[]
}

export const AssetExpressionAllSchema: v.GenericSchema<AssetExpressionAllType> = v.pipe(
  v.pipe(
    v.object({
      all: v.array(
        v.union([
          AssetExpressionAssetSchema,
          AssetExpressionAliasSchema,
          AssetExpressionRefSchema,
          v.lazy(() => AssetExpressionAnySchema),
          v.lazy(() => AssetExpressionAllSchema),
        ]),
      ),
    }),
    v.description(
      'An "and" node: ``{"all": [...]}`` -- satisfied when all children are satisfied.',
    ),
  ),
  v.metadata({ ref: 'AssetExpressionAll' }),
)

export type AssetExpressionAll = v.InferOutput<typeof AssetExpressionAllSchema>

type AssetExpressionAnyType = {
  any: (
    | v.InferOutput<typeof AssetExpressionAssetSchema>
    | v.InferOutput<typeof AssetExpressionAliasSchema>
    | v.InferOutput<typeof AssetExpressionRefSchema>
    | AssetExpressionAnyType
    | v.InferOutput<typeof AssetExpressionAllSchema>
  )[]
}

export const AssetExpressionAnySchema: v.GenericSchema<AssetExpressionAnyType> = v.pipe(
  v.pipe(
    v.object({
      any: v.array(
        v.union([
          AssetExpressionAssetSchema,
          AssetExpressionAliasSchema,
          AssetExpressionRefSchema,
          v.lazy(() => AssetExpressionAnySchema),
          v.lazy(() => AssetExpressionAllSchema),
        ]),
      ),
    }),
    v.description('An "or" node: ``{"any": [...]}`` -- satisfied when any child is satisfied.'),
  ),
  v.metadata({ ref: 'AssetExpressionAny' }),
)

export type AssetExpressionAny = v.InferOutput<typeof AssetExpressionAnySchema>

export const AssetStateStoreBodySchema = v.pipe(
  v.pipe(
    v.strictObject({ value: JsonValueSchema }),
    v.description('Request body for setting an asset state store value.'),
  ),
  v.metadata({ ref: 'AssetStateStoreBody' }),
)

export type AssetStateStoreBody = v.InferOutput<typeof AssetStateStoreBodySchema>

export const AssetStateStoreWriterKindSchema = v.pipe(
  v.pipe(
    v.picklist(['task', 'watcher', 'api']),
    v.description(
      'Identifies what kind of writer last updated an asset state store entry.\n\n``TASK`` — written by a task via the execution API.\n``WATCHER`` — written by a ``BaseEventTrigger`` (no task instance).\n``API`` — written directly through the Core API (e.g. manual admin write).',
    ),
  ),
  v.metadata({ ref: 'AssetStateStoreWriterKind' }),
)

export type AssetStateStoreWriterKind = v.InferOutput<typeof AssetStateStoreWriterKindSchema>

export const AssetStateStoreLastUpdatedBySchema = v.pipe(
  v.pipe(
    v.object({
      kind: AssetStateStoreWriterKindSchema,
      dag_id: v.optional(v.union([v.string(), v.null()])),
      run_id: v.optional(v.union([v.string(), v.null()])),
      task_id: v.optional(v.union([v.string(), v.null()])),
      map_index: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
      task_instance_id: v.optional(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.null(),
        ]),
      ),
      region_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      region_index: v.optional(v.pipe(v.number(), v.integer())),
      try_number: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
    }),
    v.description('Writer info for the last write to an asset state store entry.'),
  ),
  v.metadata({ ref: 'AssetStateStoreLastUpdatedBy' }),
)

export type AssetStateStoreLastUpdatedBy = v.InferOutput<typeof AssetStateStoreLastUpdatedBySchema>

export const AssetStateStoreResponseSchema = v.pipe(
  v.pipe(
    v.object({
      key: v.string(),
      value: JsonValueSchema,
      updated_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      last_updated_by: v.optional(v.union([AssetStateStoreLastUpdatedBySchema, v.null()])),
    }),
    v.description('A single asset state store key/value pair with metadata.'),
  ),
  v.metadata({ ref: 'AssetStateStoreResponse' }),
)

export type AssetStateStoreResponse = v.InferOutput<typeof AssetStateStoreResponseSchema>

export const AssetStateStoreCollectionResponseSchema = v.pipe(
  v.pipe(
    v.object({
      asset_state_store: v.array(AssetStateStoreResponseSchema),
      total_entries: v.pipe(v.number(), v.integer()),
    }),
    v.description('All asset state store entries for an asset.'),
  ),
  v.metadata({ ref: 'AssetStateStoreCollectionResponse' }),
)

export type AssetStateStoreCollectionResponse = v.InferOutput<
  typeof AssetStateStoreCollectionResponseSchema
>

export const AsyncConnectionTestResponseSchema = v.pipe(
  v.pipe(
    v.object({
      token: v.string(),
      connection_id: v.string(),
      state: v.string(),
      result_message: v.optional(v.union([v.string(), v.null()])),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
    v.description('Response returned when polling for the status of an enqueued connection test.'),
  ),
  v.metadata({ ref: 'AsyncConnectionTestResponse' }),
)

export type AsyncConnectionTestResponse = v.InferOutput<typeof AsyncConnectionTestResponseSchema>

export const ReprocessBehaviorSchema = v.pipe(
  v.pipe(
    v.picklist(['failed', 'completed', 'none']),
    v.description('Internal enum for setting reprocess behavior in a backfill.\n\n:meta private:'),
  ),
  v.metadata({ ref: 'ReprocessBehavior' }),
)

export type ReprocessBehavior = v.InferOutput<typeof ReprocessBehaviorSchema>

export const BackfillResponseSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(v.number(), v.integer(), v.minValue(0)),
      dag_id: v.string(),
      from_date: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      to_date: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      dag_run_conf: v.union([v.any(), v.null()]),
      is_paused: v.boolean(),
      reprocess_behavior: ReprocessBehaviorSchema,
      max_active_runs: v.pipe(v.number(), v.integer()),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      completed_at: v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      updated_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      dag_display_name: v.string(),
    }),
    v.description('Base serializer for Backfill.'),
  ),
  v.metadata({ ref: 'BackfillResponse' }),
)

export type BackfillResponse = v.InferOutput<typeof BackfillResponseSchema>

export const BackfillCollectionResponseSchema = v.pipe(
  v.pipe(
    v.object({
      backfills: v.array(BackfillResponseSchema),
      total_entries: v.pipe(v.number(), v.integer()),
    }),
    v.description('Backfill Collection serializer for responses.'),
  ),
  v.metadata({ ref: 'BackfillCollectionResponse' }),
)

export type BackfillCollectionResponse = v.InferOutput<typeof BackfillCollectionResponseSchema>

export const DagRunStateSchema = v.pipe(
  v.pipe(
    v.picklist(['queued', 'running', 'success', 'failed']),
    v.description(
      'All possible states that a DagRun can be in.\n\nThese are "shared" with TaskInstanceState in some parts of the code,\nso please ensure that their values always match the ones with the\nsame name in TaskInstanceState.',
    ),
  ),
  v.metadata({ ref: 'DagRunState' }),
)

export type DagRunState = v.InferOutput<typeof DagRunStateSchema>

export const BackfillDagRunResponseSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(v.number(), v.integer(), v.minValue(0)),
      backfill_id: v.pipe(v.number(), v.integer(), v.minValue(0)),
      dag_id: v.string(),
      dag_run_id: v.optional(v.union([v.string(), v.null()])),
      logical_date: v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      partition_key: v.union([v.string(), v.null()]),
      sort_ordinal: v.pipe(v.number(), v.integer()),
      exception_reason: v.union([v.string(), v.null()]),
      dag_run_state: v.optional(v.union([DagRunStateSchema, v.null()])),
    }),
    v.description('Serializer for a single BackfillDagRun entry with joined DagRun state.'),
  ),
  v.metadata({ ref: 'BackfillDagRunResponse' }),
)

export type BackfillDagRunResponse = v.InferOutput<typeof BackfillDagRunResponseSchema>

export const BackfillDagRunCollectionResponseSchema = v.pipe(
  v.pipe(
    v.object({
      backfill_dag_runs: v.array(BackfillDagRunResponseSchema),
      total_entries: v.pipe(v.number(), v.integer()),
    }),
    v.description('BackfillDagRun Collection serializer for responses.'),
  ),
  v.metadata({ ref: 'BackfillDagRunCollectionResponse' }),
)

export type BackfillDagRunCollectionResponse = v.InferOutput<
  typeof BackfillDagRunCollectionResponseSchema
>

export const BackfillPostBodySchema = v.pipe(
  v.pipe(
    v.strictObject({
      dag_id: v.string(),
      from_date: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      to_date: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      run_backwards: v.optional(v.boolean(), false),
      dag_run_conf: v.optional(v.union([v.any(), v.null()])),
      reprocess_behavior: v.optional(ReprocessBehaviorSchema, 'none'),
      max_active_runs: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 10),
      run_on_latest_version: v.optional(
        v.pipe(
          v.union([v.boolean(), v.null()]),
          v.description(
            'Run on the latest bundle version of the Dag for each backfilled run. If not specified, falls back to the DAG-level ``rerun_with_latest_version`` parameter, then the ``[core] rerun_with_latest_version`` config option, and finally ``True`` (the historical default for backfills).',
          ),
        ),
      ),
      drain_dag: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Drain the Dag together with the backfill. Draining changes the whole Dag: unfinished runs can start or resume except those held by paused backfills. No scheduled runs are created, and the Dag pauses once all unfinished runs finish. Paused backfills must be resumed for draining to complete. Requires the same permission as pausing the Dag. Ignored by the dry-run endpoint.',
        ),
      ),
    }),
    v.description('Object used for create backfill request.'),
  ),
  v.metadata({ ref: 'BackfillPostBody' }),
)

export type BackfillPostBody = v.InferOutput<typeof BackfillPostBodySchema>

export const HealthStatusSchema = v.pipe(
  v.pipe(
    v.picklist(['healthy', 'unhealthy']),
    v.description('Aggregate health of a component: whether it has at least one live instance.'),
  ),
  v.metadata({ ref: 'HealthStatus' }),
)

export type HealthStatus = v.InferOutput<typeof HealthStatusSchema>

export const BaseInfoResponseSchema = v.pipe(
  v.pipe(
    v.object({ status: v.union([HealthStatusSchema, v.null()]) }),
    v.description('Base info serializer for responses.'),
  ),
  v.metadata({ ref: 'BaseInfoResponse' }),
)

export type BaseInfoResponse = v.InferOutput<typeof BaseInfoResponseSchema>

export const BulkActionNotOnExistenceSchema = v.pipe(
  v.pipe(
    v.picklist(['fail', 'skip']),
    v.description('Bulk Action to be taken if the entity does not exist.'),
  ),
  v.metadata({ ref: 'BulkActionNotOnExistence' }),
)

export type BulkActionNotOnExistence = v.InferOutput<typeof BulkActionNotOnExistenceSchema>

export const BulkActionOnExistenceSchema = v.pipe(
  v.pipe(
    v.picklist(['fail', 'skip', 'overwrite']),
    v.description('Bulk Action to be taken if the entity already exists or not.'),
  ),
  v.metadata({ ref: 'BulkActionOnExistence' }),
)

export type BulkActionOnExistence = v.InferOutput<typeof BulkActionOnExistenceSchema>

export const BulkActionResponseSchema = v.pipe(
  v.pipe(
    v.object({
      success: v.pipe(
        v.optional(v.array(v.string()), []),
        v.description('A list of unique id/key representing successful operations.'),
      ),
      errors: v.pipe(
        v.optional(v.array(v.any()), []),
        v.description(
          'A list of errors encountered during the operation, each containing details about the issue.',
        ),
      ),
    }),
    v.description(
      'Serializer for individual bulk action responses.\n\nRepresents the outcome of a single bulk operation (create, update, or delete).\nThe response includes a list of successful keys and any errors encountered during the operation.\nThis structure helps users understand which key actions succeeded and which failed.',
    ),
  ),
  v.metadata({ ref: 'BulkActionResponse' }),
)

export type BulkActionResponse = v.InferOutput<typeof BulkActionResponseSchema>

export const DagSchedulingStateSchema = v.pipe(
  v.pipe(
    v.picklist(['active', 'draining', 'paused']),
    v.description('States controlling whether a Dag can create and schedule work.'),
  ),
  v.metadata({ ref: 'DagSchedulingState' }),
)

export type DagSchedulingState = v.InferOutput<typeof DagSchedulingStateSchema>

export const BulkDAGBodySchema = v.pipe(
  v.pipe(
    v.strictObject({
      is_paused: v.optional(v.union([v.boolean(), v.null()])),
      scheduling_state: v.optional(v.union([DagSchedulingStateSchema, v.null()])),
      dag_id: v.string(),
    }),
    v.description('Request body for bulk update of Dags.'),
  ),
  v.metadata({ ref: 'BulkDAGBody' }),
)

export type BulkDAGBody = v.InferOutput<typeof BulkDAGBodySchema>

export const BulkCreateActionBulkDAGBodySchema = v.pipe(
  v.strictObject({
    action: v.pipe(
      v.literal('create'),
      v.description('The action to be performed on the entities.'),
    ),
    entities: v.pipe(
      v.array(BulkDAGBodySchema),
      v.description('A list of entities to be created.'),
    ),
    action_on_existence: v.optional(BulkActionOnExistenceSchema, 'fail'),
  }),
  v.metadata({ ref: 'BulkCreateAction_BulkDAGBody_' }),
)

export type BulkCreateActionBulkDAGBody = v.InferOutput<typeof BulkCreateActionBulkDAGBodySchema>

export const BulkUpdateActionBulkDAGBodySchema = v.pipe(
  v.strictObject({
    action: v.pipe(
      v.literal('update'),
      v.description('The action to be performed on the entities.'),
    ),
    entities: v.pipe(
      v.array(BulkDAGBodySchema),
      v.description('A list of entities to be updated.'),
    ),
    update_mask: v.optional(
      v.pipe(
        v.union([v.array(v.string()), v.null()]),
        v.description(
          'A list of field names to update for each entity.Only these fields will be applied from the request body to the database model.Any extra fields provided will be ignored.',
        ),
      ),
    ),
    action_on_non_existence: v.optional(BulkActionNotOnExistenceSchema, 'fail'),
  }),
  v.metadata({ ref: 'BulkUpdateAction_BulkDAGBody_' }),
)

export type BulkUpdateActionBulkDAGBody = v.InferOutput<typeof BulkUpdateActionBulkDAGBodySchema>

export const BulkDeleteActionBulkDAGBodySchema = v.pipe(
  v.strictObject({
    action: v.pipe(
      v.literal('delete'),
      v.description('The action to be performed on the entities.'),
    ),
    entities: v.pipe(
      v.array(v.union([v.string(), BulkDAGBodySchema])),
      v.description('A list of entity id/key or entity objects to be deleted.'),
    ),
    action_on_non_existence: v.optional(BulkActionNotOnExistenceSchema, 'fail'),
  }),
  v.metadata({ ref: 'BulkDeleteAction_BulkDAGBody_' }),
)

export type BulkDeleteActionBulkDAGBody = v.InferOutput<typeof BulkDeleteActionBulkDAGBodySchema>

export const BulkBodyBulkDAGBodySchema = v.pipe(
  v.strictObject({
    actions: v.array(
      v.union([
        BulkCreateActionBulkDAGBodySchema,
        BulkUpdateActionBulkDAGBodySchema,
        BulkDeleteActionBulkDAGBodySchema,
      ]),
    ),
  }),
  v.metadata({ ref: 'BulkBody_BulkDAGBody_' }),
)

export type BulkBodyBulkDAGBody = v.InferOutput<typeof BulkBodyBulkDAGBodySchema>

export const DagRunMutableStatesSchema = v.pipe(
  v.pipe(
    v.picklist(['queued', 'success', 'failed']),
    v.description('Dag Run states from which the run may be mutated (patched, deleted).'),
  ),
  v.metadata({ ref: 'DagRunMutableStates' }),
)

export type DagRunMutableStates = v.InferOutput<typeof DagRunMutableStatesSchema>

export const BulkDAGRunBodySchema = v.pipe(
  v.pipe(
    v.strictObject({
      dag_run_id: v.string(),
      dag_id: v.optional(v.union([v.string(), v.null()])),
      state: v.optional(v.union([DagRunMutableStatesSchema, v.null()])),
      note: v.optional(v.union([v.pipe(v.string(), v.maxCodePoints(1000)), v.null()])),
    }),
    v.description('Request body for bulk operations on Dag Runs.'),
  ),
  v.metadata({ ref: 'BulkDAGRunBody' }),
)

export type BulkDAGRunBody = v.InferOutput<typeof BulkDAGRunBodySchema>

export const BulkCreateActionBulkDAGRunBodySchema = v.pipe(
  v.strictObject({
    action: v.pipe(
      v.literal('create'),
      v.description('The action to be performed on the entities.'),
    ),
    entities: v.pipe(
      v.array(BulkDAGRunBodySchema),
      v.description('A list of entities to be created.'),
    ),
    action_on_existence: v.optional(BulkActionOnExistenceSchema, 'fail'),
  }),
  v.metadata({ ref: 'BulkCreateAction_BulkDAGRunBody_' }),
)

export type BulkCreateActionBulkDAGRunBody = v.InferOutput<
  typeof BulkCreateActionBulkDAGRunBodySchema
>

export const BulkUpdateActionBulkDAGRunBodySchema = v.pipe(
  v.strictObject({
    action: v.pipe(
      v.literal('update'),
      v.description('The action to be performed on the entities.'),
    ),
    entities: v.pipe(
      v.array(BulkDAGRunBodySchema),
      v.description('A list of entities to be updated.'),
    ),
    update_mask: v.optional(
      v.pipe(
        v.union([v.array(v.string()), v.null()]),
        v.description(
          'A list of field names to update for each entity.Only these fields will be applied from the request body to the database model.Any extra fields provided will be ignored.',
        ),
      ),
    ),
    action_on_non_existence: v.optional(BulkActionNotOnExistenceSchema, 'fail'),
  }),
  v.metadata({ ref: 'BulkUpdateAction_BulkDAGRunBody_' }),
)

export type BulkUpdateActionBulkDAGRunBody = v.InferOutput<
  typeof BulkUpdateActionBulkDAGRunBodySchema
>

export const BulkDeleteActionBulkDAGRunBodySchema = v.pipe(
  v.strictObject({
    action: v.pipe(
      v.literal('delete'),
      v.description('The action to be performed on the entities.'),
    ),
    entities: v.pipe(
      v.array(v.union([v.string(), BulkDAGRunBodySchema])),
      v.description('A list of entity id/key or entity objects to be deleted.'),
    ),
    action_on_non_existence: v.optional(BulkActionNotOnExistenceSchema, 'fail'),
  }),
  v.metadata({ ref: 'BulkDeleteAction_BulkDAGRunBody_' }),
)

export type BulkDeleteActionBulkDAGRunBody = v.InferOutput<
  typeof BulkDeleteActionBulkDAGRunBodySchema
>

export const BulkBodyBulkDAGRunBodySchema = v.pipe(
  v.strictObject({
    actions: v.array(
      v.union([
        BulkCreateActionBulkDAGRunBodySchema,
        BulkUpdateActionBulkDAGRunBodySchema,
        BulkDeleteActionBulkDAGRunBodySchema,
      ]),
    ),
  }),
  v.metadata({ ref: 'BulkBody_BulkDAGRunBody_' }),
)

export type BulkBodyBulkDAGRunBody = v.InferOutput<typeof BulkBodyBulkDAGRunBodySchema>

export const TaskInstanceStateSchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description(
      'All possible states that a Task Instance can be in.\n\nNote that None is also allowed, so always use this in a type hint with Optional.',
    ),
  ),
  v.metadata({ ref: 'TaskInstanceState' }),
)

export type TaskInstanceState = v.InferOutput<typeof TaskInstanceStateSchema>

export const BulkTaskInstanceBodySchema = v.pipe(
  v.pipe(
    v.strictObject({
      new_state: v.optional(v.union([TaskInstanceStateSchema, v.null()])),
      region_id: v.optional(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.null(),
        ]),
      ),
      region_index: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
      note: v.optional(v.union([v.pipe(v.string(), v.maxCodePoints(1000)), v.null()])),
      include_upstream: v.optional(v.boolean(), false),
      include_downstream: v.optional(v.boolean(), false),
      include_future: v.optional(v.boolean(), false),
      include_past: v.optional(v.boolean(), false),
      task_id: v.string(),
      map_index: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
      dag_id: v.optional(v.union([v.string(), v.null()])),
      dag_run_id: v.optional(v.union([v.string(), v.null()])),
    }),
    v.description('Request body for bulk update, and delete task instances.'),
  ),
  v.metadata({ ref: 'BulkTaskInstanceBody' }),
)

export type BulkTaskInstanceBody = v.InferOutput<typeof BulkTaskInstanceBodySchema>

export const BulkCreateActionBulkTaskInstanceBodySchema = v.pipe(
  v.strictObject({
    action: v.pipe(
      v.literal('create'),
      v.description('The action to be performed on the entities.'),
    ),
    entities: v.pipe(
      v.array(BulkTaskInstanceBodySchema),
      v.description('A list of entities to be created.'),
    ),
    action_on_existence: v.optional(BulkActionOnExistenceSchema, 'fail'),
  }),
  v.metadata({ ref: 'BulkCreateAction_BulkTaskInstanceBody_' }),
)

export type BulkCreateActionBulkTaskInstanceBody = v.InferOutput<
  typeof BulkCreateActionBulkTaskInstanceBodySchema
>

export const BulkUpdateActionBulkTaskInstanceBodySchema = v.pipe(
  v.strictObject({
    action: v.pipe(
      v.literal('update'),
      v.description('The action to be performed on the entities.'),
    ),
    entities: v.pipe(
      v.array(BulkTaskInstanceBodySchema),
      v.description('A list of entities to be updated.'),
    ),
    update_mask: v.optional(
      v.pipe(
        v.union([v.array(v.string()), v.null()]),
        v.description(
          'A list of field names to update for each entity.Only these fields will be applied from the request body to the database model.Any extra fields provided will be ignored.',
        ),
      ),
    ),
    action_on_non_existence: v.optional(BulkActionNotOnExistenceSchema, 'fail'),
  }),
  v.metadata({ ref: 'BulkUpdateAction_BulkTaskInstanceBody_' }),
)

export type BulkUpdateActionBulkTaskInstanceBody = v.InferOutput<
  typeof BulkUpdateActionBulkTaskInstanceBodySchema
>

export const BulkDeleteActionBulkTaskInstanceBodySchema = v.pipe(
  v.strictObject({
    action: v.pipe(
      v.literal('delete'),
      v.description('The action to be performed on the entities.'),
    ),
    entities: v.pipe(
      v.array(v.union([v.string(), BulkTaskInstanceBodySchema])),
      v.description('A list of entity id/key or entity objects to be deleted.'),
    ),
    action_on_non_existence: v.optional(BulkActionNotOnExistenceSchema, 'fail'),
  }),
  v.metadata({ ref: 'BulkDeleteAction_BulkTaskInstanceBody_' }),
)

export type BulkDeleteActionBulkTaskInstanceBody = v.InferOutput<
  typeof BulkDeleteActionBulkTaskInstanceBodySchema
>

export const BulkBodyBulkTaskInstanceBodySchema = v.pipe(
  v.strictObject({
    actions: v.array(
      v.union([
        BulkCreateActionBulkTaskInstanceBodySchema,
        BulkUpdateActionBulkTaskInstanceBodySchema,
        BulkDeleteActionBulkTaskInstanceBodySchema,
      ]),
    ),
  }),
  v.metadata({ ref: 'BulkBody_BulkTaskInstanceBody_' }),
)

export type BulkBodyBulkTaskInstanceBody = v.InferOutput<typeof BulkBodyBulkTaskInstanceBodySchema>

export const ConnectionBodySchema = v.pipe(
  v.pipe(
    v.strictObject({
      connection_id: v.pipe(v.string(), v.regex(/^[\w.-]+$/), v.maxCodePoints(200)),
      conn_type: v.string(),
      description: v.optional(v.union([v.string(), v.null()])),
      host: v.optional(v.union([v.string(), v.null()])),
      login: v.optional(v.union([v.string(), v.null()])),
      schema: v.optional(v.union([v.string(), v.null()])),
      port: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
      password: v.optional(v.union([v.string(), v.null()])),
      extra: v.optional(v.union([v.string(), v.null()])),
      team_name: v.optional(v.union([v.pipe(v.string(), v.maxCodePoints(50)), v.null()])),
    }),
    v.description('Connection Serializer for requests body.'),
  ),
  v.metadata({ ref: 'ConnectionBody' }),
)

export type ConnectionBody = v.InferOutput<typeof ConnectionBodySchema>

export const BulkCreateActionConnectionBodySchema = v.pipe(
  v.strictObject({
    action: v.pipe(
      v.literal('create'),
      v.description('The action to be performed on the entities.'),
    ),
    entities: v.pipe(
      v.array(ConnectionBodySchema),
      v.description('A list of entities to be created.'),
    ),
    action_on_existence: v.optional(BulkActionOnExistenceSchema, 'fail'),
  }),
  v.metadata({ ref: 'BulkCreateAction_ConnectionBody_' }),
)

export type BulkCreateActionConnectionBody = v.InferOutput<
  typeof BulkCreateActionConnectionBodySchema
>

export const BulkUpdateActionConnectionBodySchema = v.pipe(
  v.strictObject({
    action: v.pipe(
      v.literal('update'),
      v.description('The action to be performed on the entities.'),
    ),
    entities: v.pipe(
      v.array(ConnectionBodySchema),
      v.description('A list of entities to be updated.'),
    ),
    update_mask: v.optional(
      v.pipe(
        v.union([v.array(v.string()), v.null()]),
        v.description(
          'A list of field names to update for each entity.Only these fields will be applied from the request body to the database model.Any extra fields provided will be ignored.',
        ),
      ),
    ),
    action_on_non_existence: v.optional(BulkActionNotOnExistenceSchema, 'fail'),
  }),
  v.metadata({ ref: 'BulkUpdateAction_ConnectionBody_' }),
)

export type BulkUpdateActionConnectionBody = v.InferOutput<
  typeof BulkUpdateActionConnectionBodySchema
>

export const BulkDeleteActionConnectionBodySchema = v.pipe(
  v.strictObject({
    action: v.pipe(
      v.literal('delete'),
      v.description('The action to be performed on the entities.'),
    ),
    entities: v.pipe(
      v.array(v.union([v.string(), ConnectionBodySchema])),
      v.description('A list of entity id/key or entity objects to be deleted.'),
    ),
    action_on_non_existence: v.optional(BulkActionNotOnExistenceSchema, 'fail'),
  }),
  v.metadata({ ref: 'BulkDeleteAction_ConnectionBody_' }),
)

export type BulkDeleteActionConnectionBody = v.InferOutput<
  typeof BulkDeleteActionConnectionBodySchema
>

export const BulkBodyConnectionBodySchema = v.pipe(
  v.strictObject({
    actions: v.array(
      v.union([
        BulkCreateActionConnectionBodySchema,
        BulkUpdateActionConnectionBodySchema,
        BulkDeleteActionConnectionBodySchema,
      ]),
    ),
  }),
  v.metadata({ ref: 'BulkBody_ConnectionBody_' }),
)

export type BulkBodyConnectionBody = v.InferOutput<typeof BulkBodyConnectionBodySchema>

export const PoolBodySchema = v.pipe(
  v.pipe(
    v.strictObject({
      name: v.pipe(v.string(), v.regex(/\S/), v.maxCodePoints(256)),
      slots: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-1)),
        v.description('Number of slots. Use -1 for unlimited.'),
      ),
      description: v.optional(v.union([v.string(), v.null()])),
      include_deferred: v.optional(v.boolean(), false),
      team_name: v.optional(v.union([v.pipe(v.string(), v.maxCodePoints(50)), v.null()])),
    }),
    v.description('Pool serializer for post bodies.'),
  ),
  v.metadata({ ref: 'PoolBody' }),
)

export type PoolBody = v.InferOutput<typeof PoolBodySchema>

export const BulkCreateActionPoolBodySchema = v.pipe(
  v.strictObject({
    action: v.pipe(
      v.literal('create'),
      v.description('The action to be performed on the entities.'),
    ),
    entities: v.pipe(v.array(PoolBodySchema), v.description('A list of entities to be created.')),
    action_on_existence: v.optional(BulkActionOnExistenceSchema, 'fail'),
  }),
  v.metadata({ ref: 'BulkCreateAction_PoolBody_' }),
)

export type BulkCreateActionPoolBody = v.InferOutput<typeof BulkCreateActionPoolBodySchema>

export const BulkUpdateActionPoolBodySchema = v.pipe(
  v.strictObject({
    action: v.pipe(
      v.literal('update'),
      v.description('The action to be performed on the entities.'),
    ),
    entities: v.pipe(v.array(PoolBodySchema), v.description('A list of entities to be updated.')),
    update_mask: v.optional(
      v.pipe(
        v.union([v.array(v.string()), v.null()]),
        v.description(
          'A list of field names to update for each entity.Only these fields will be applied from the request body to the database model.Any extra fields provided will be ignored.',
        ),
      ),
    ),
    action_on_non_existence: v.optional(BulkActionNotOnExistenceSchema, 'fail'),
  }),
  v.metadata({ ref: 'BulkUpdateAction_PoolBody_' }),
)

export type BulkUpdateActionPoolBody = v.InferOutput<typeof BulkUpdateActionPoolBodySchema>

export const BulkDeleteActionPoolBodySchema = v.pipe(
  v.strictObject({
    action: v.pipe(
      v.literal('delete'),
      v.description('The action to be performed on the entities.'),
    ),
    entities: v.pipe(
      v.array(v.union([v.string(), PoolBodySchema])),
      v.description('A list of entity id/key or entity objects to be deleted.'),
    ),
    action_on_non_existence: v.optional(BulkActionNotOnExistenceSchema, 'fail'),
  }),
  v.metadata({ ref: 'BulkDeleteAction_PoolBody_' }),
)

export type BulkDeleteActionPoolBody = v.InferOutput<typeof BulkDeleteActionPoolBodySchema>

export const BulkBodyPoolBodySchema = v.pipe(
  v.strictObject({
    actions: v.array(
      v.union([
        BulkCreateActionPoolBodySchema,
        BulkUpdateActionPoolBodySchema,
        BulkDeleteActionPoolBodySchema,
      ]),
    ),
  }),
  v.metadata({ ref: 'BulkBody_PoolBody_' }),
)

export type BulkBodyPoolBody = v.InferOutput<typeof BulkBodyPoolBodySchema>

export const VariableBodySchema = v.pipe(
  v.pipe(
    v.strictObject({
      key: v.pipe(v.string(), v.regex(/\S/), v.maxCodePoints(250)),
      value: JsonValueSchema,
      description: v.optional(v.union([v.string(), v.null()])),
      team_name: v.optional(v.union([v.pipe(v.string(), v.maxCodePoints(50)), v.null()])),
    }),
    v.description('Variable serializer for bodies.'),
  ),
  v.metadata({ ref: 'VariableBody' }),
)

export type VariableBody = v.InferOutput<typeof VariableBodySchema>

export const BulkCreateActionVariableBodySchema = v.pipe(
  v.strictObject({
    action: v.pipe(
      v.literal('create'),
      v.description('The action to be performed on the entities.'),
    ),
    entities: v.pipe(
      v.array(VariableBodySchema),
      v.description('A list of entities to be created.'),
    ),
    action_on_existence: v.optional(BulkActionOnExistenceSchema, 'fail'),
  }),
  v.metadata({ ref: 'BulkCreateAction_VariableBody_' }),
)

export type BulkCreateActionVariableBody = v.InferOutput<typeof BulkCreateActionVariableBodySchema>

export const BulkUpdateActionVariableBodySchema = v.pipe(
  v.strictObject({
    action: v.pipe(
      v.literal('update'),
      v.description('The action to be performed on the entities.'),
    ),
    entities: v.pipe(
      v.array(VariableBodySchema),
      v.description('A list of entities to be updated.'),
    ),
    update_mask: v.optional(
      v.pipe(
        v.union([v.array(v.string()), v.null()]),
        v.description(
          'A list of field names to update for each entity.Only these fields will be applied from the request body to the database model.Any extra fields provided will be ignored.',
        ),
      ),
    ),
    action_on_non_existence: v.optional(BulkActionNotOnExistenceSchema, 'fail'),
  }),
  v.metadata({ ref: 'BulkUpdateAction_VariableBody_' }),
)

export type BulkUpdateActionVariableBody = v.InferOutput<typeof BulkUpdateActionVariableBodySchema>

export const BulkDeleteActionVariableBodySchema = v.pipe(
  v.strictObject({
    action: v.pipe(
      v.literal('delete'),
      v.description('The action to be performed on the entities.'),
    ),
    entities: v.pipe(
      v.array(v.union([v.string(), VariableBodySchema])),
      v.description('A list of entity id/key or entity objects to be deleted.'),
    ),
    action_on_non_existence: v.optional(BulkActionNotOnExistenceSchema, 'fail'),
  }),
  v.metadata({ ref: 'BulkDeleteAction_VariableBody_' }),
)

export type BulkDeleteActionVariableBody = v.InferOutput<typeof BulkDeleteActionVariableBodySchema>

export const BulkBodyVariableBodySchema = v.pipe(
  v.strictObject({
    actions: v.array(
      v.union([
        BulkCreateActionVariableBodySchema,
        BulkUpdateActionVariableBodySchema,
        BulkDeleteActionVariableBodySchema,
      ]),
    ),
  }),
  v.metadata({ ref: 'BulkBody_VariableBody_' }),
)

export type BulkBodyVariableBody = v.InferOutput<typeof BulkBodyVariableBodySchema>

export const BulkDAGRunClearBodySchema = v.pipe(
  v.pipe(
    v.strictObject({
      partition_key: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            'Select runs by exact partition key match. Mutually exclusive with the other partition selectors.',
          ),
        ),
      ),
      partition_date_start: v.optional(
        v.pipe(
          v.union([
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.null(),
          ]),
          v.description(
            "Inclusive start of the partition date window. The value is interpreted in the Dag's timetable timezone. Mutually exclusive with the other partition selectors.",
          ),
        ),
      ),
      partition_date_end: v.optional(
        v.pipe(
          v.union([
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.null(),
          ]),
          v.description(
            "Inclusive end of the partition date window. The value is interpreted in the Dag's timetable timezone. Mutually exclusive with the other partition selectors.",
          ),
        ),
      ),
      dry_run: v.optional(v.boolean(), true),
      only_failed: v.optional(v.boolean(), false),
      only_new: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Only queue newly added tasks in the latest Dag version without clearing existing tasks.',
        ),
      ),
      run_on_latest_version: v.optional(
        v.pipe(
          v.union([v.boolean(), v.null()]),
          v.description(
            '(Experimental) Run on the latest bundle version of the Dag after clearing. If not specified, falls back to the DAG-level ``rerun_with_latest_version`` parameter, then the ``[core] rerun_with_latest_version`` config option, and finally ``False``.',
          ),
        ),
      ),
      keep_task_state: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Keep the task state store entries of the cleared task instances so the next attempt resumes from them. By default they are discarded, so the task starts over.',
        ),
      ),
      note: v.optional(v.union([v.pipe(v.string(), v.maxCodePoints(1000)), v.null()])),
      dag_runs: v.optional(v.array(BulkDAGRunBodySchema)),
    }),
    v.description('Request body for the bulk clear Dag Runs endpoint.'),
  ),
  v.metadata({ ref: 'BulkDAGRunClearBody' }),
)

export type BulkDAGRunClearBody = v.InferOutput<typeof BulkDAGRunClearBodySchema>

export const BulkResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        create: v.pipe(
          v.union([BulkActionResponseSchema, v.null()]),
          v.description(
            'Details of the bulk create operation, including successful keys and errors.',
          ),
        ),
        update: v.pipe(
          v.union([BulkActionResponseSchema, v.null()]),
          v.description(
            'Details of the bulk update operation, including successful keys and errors.',
          ),
        ),
        delete: v.pipe(
          v.union([BulkActionResponseSchema, v.null()]),
          v.description(
            'Details of the bulk delete operation, including successful keys and errors.',
          ),
        ),
      }),
    ),
    v.description(
      'Serializer for responses to bulk entity operations.\n\nThis represents the results of create, update, and delete actions performed on entity in bulk.\nEach action (if requested) is represented as a field containing details about successful keys and any encountered errors.\nFields are populated in the response only if the respective action was part of the request, else are set None.',
    ),
  ),
  v.metadata({ ref: 'BulkResponse' }),
)

export type BulkResponse = v.InferOutput<typeof BulkResponseSchema>

export const CallbackStateSchema = v.pipe(
  v.pipe(
    v.picklist(['scheduled', 'pending', 'queued', 'running', 'success', 'failed']),
    v.description('All possible states of callbacks.'),
  ),
  v.metadata({ ref: 'CallbackState' }),
)

export type CallbackState = v.InferOutput<typeof CallbackStateSchema>

export const ClearPartitionsBodySchema = v.pipe(
  v.pipe(
    v.strictObject({
      partition_key: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            'Select runs by exact partition key match. Mutually exclusive with the other partition selectors.',
          ),
        ),
      ),
      partition_date_start: v.optional(
        v.pipe(
          v.union([
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.null(),
          ]),
          v.description(
            "Inclusive start of the partition date window. The value is interpreted in the Dag's timetable timezone. Mutually exclusive with the other partition selectors.",
          ),
        ),
      ),
      partition_date_end: v.optional(
        v.pipe(
          v.union([
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.null(),
          ]),
          v.description(
            "Inclusive end of the partition date window. The value is interpreted in the Dag's timetable timezone. Mutually exclusive with the other partition selectors.",
          ),
        ),
      ),
      run_id: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            'Select runs by exact run_id. Mutually exclusive with ``partition_key`` and partition date window.',
          ),
        ),
      ),
      clear_task_instances: v.pipe(
        v.optional(v.boolean(), false),
        v.description('Also clear task instances on the matched runs.'),
      ),
      dry_run: v.pipe(
        v.optional(v.boolean(), true),
        v.description('If True, compute counts without writing any changes.'),
      ),
    }),
    v.description(
      'Request body for the clearPartitions endpoint (column-reset: set partition fields to None).',
    ),
  ),
  v.metadata({ ref: 'ClearPartitionsBody' }),
)

export type ClearPartitionsBody = v.InferOutput<typeof ClearPartitionsBodySchema>

export const ClearPartitionsResponseSchema = v.pipe(
  v.pipe(
    v.object({
      dag_runs_cleared: v.pipe(v.number(), v.integer()),
      task_instances_cleared: v.pipe(v.number(), v.integer()),
      dry_run: v.boolean(),
    }),
    v.description('Response for the clearPartitions endpoint.'),
  ),
  v.metadata({ ref: 'ClearPartitionsResponse' }),
)

export type ClearPartitionsResponse = v.InferOutput<typeof ClearPartitionsResponseSchema>

export const LoopIterationResponseSchema = v.pipe(
  v.pipe(
    v.object({
      loop_id: v.string(),
      iteration: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description('Position in the enclosing loop, counting from one.'),
      ),
    }),
    v.description("A task execution's position in an enclosing loop."),
  ),
  v.metadata({ ref: 'LoopIterationResponse' }),
)

export type LoopIterationResponse = v.InferOutput<typeof LoopIterationResponseSchema>

export const TriggerResponseSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(v.number(), v.integer()),
      classpath: v.string(),
      kwargs: v.pipe(v.string(), v.metadata({ deprecated: true })),
      created_date: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      queue: v.union([v.string(), v.null()]),
      triggerer_id: v.union([v.pipe(v.number(), v.integer()), v.null()]),
    }),
    v.description('Trigger serializer for responses.'),
  ),
  v.metadata({ ref: 'TriggerResponse' }),
)

export type TriggerResponse = v.InferOutput<typeof TriggerResponseSchema>

export const JobResponseSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(v.number(), v.integer()),
      dag_id: v.union([v.string(), v.null()]),
      state: v.union([v.string(), v.null()]),
      job_type: v.union([v.string(), v.null()]),
      start_date: v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      end_date: v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      latest_heartbeat: v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      executor_class: v.union([v.string(), v.null()]),
      hostname: v.union([v.string(), v.null()]),
      unixname: v.union([v.string(), v.null()]),
      team_names: v.optional(v.array(v.string())),
      bundle_names: v.optional(v.union([v.array(v.string()), v.null()])),
      dag_display_name: v.optional(v.union([v.string(), v.null()])),
    }),
    v.description('Job serializer for responses.'),
  ),
  v.metadata({ ref: 'JobResponse' }),
)

export type JobResponse = v.InferOutput<typeof JobResponseSchema>

export const DagVersionResponseSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      version_number: v.pipe(v.number(), v.integer()),
      dag_id: v.string(),
      bundle_name: v.union([v.string(), v.null()]),
      bundle_version: v.union([v.string(), v.null()]),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      dag_display_name: v.string(),
      bundle_url: v.union([v.string(), v.null()]),
    }),
    v.description('Dag Version serializer for responses.'),
  ),
  v.metadata({ ref: 'DagVersionResponse' }),
)

export type DagVersionResponse = v.InferOutput<typeof DagVersionResponseSchema>

export const TaskInstanceResponseSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      task_id: v.string(),
      dag_id: v.string(),
      dag_run_id: v.string(),
      map_index: v.pipe(v.number(), v.integer()),
      region_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      region_index: v.optional(v.pipe(v.number(), v.integer())),
      in_loop: v.boolean(),
      loop_iteration: v.optional(v.union([LoopIterationResponseSchema, v.null()])),
      logical_date: v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      run_after: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      start_date: v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      end_date: v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      duration: v.union([v.number(), v.null()]),
      state: v.union([TaskInstanceStateSchema, v.null()]),
      try_number: v.pipe(v.number(), v.integer()),
      max_tries: v.pipe(v.number(), v.integer()),
      task_display_name: v.string(),
      dag_display_name: v.string(),
      hostname: v.union([v.string(), v.null()]),
      unixname: v.union([v.string(), v.null()]),
      pool: v.string(),
      pool_slots: v.pipe(v.number(), v.integer()),
      queue: v.union([v.string(), v.null()]),
      priority_weight: v.union([v.pipe(v.number(), v.integer()), v.null()]),
      operator: v.union([v.string(), v.null()]),
      operator_name: v.union([v.string(), v.null()]),
      queued_when: v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      scheduled_when: v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      pid: v.union([v.pipe(v.number(), v.integer()), v.null()]),
      executor: v.union([v.string(), v.null()]),
      executor_config: v.string(),
      note: v.union([v.string(), v.null()]),
      rendered_map_index: v.union([v.string(), v.null()]),
      rendered_fields: v.optional(v.any()),
      trigger: v.union([TriggerResponseSchema, v.null()]),
      triggerer_job: v.union([JobResponseSchema, v.null()]),
      dag_version: v.union([DagVersionResponseSchema, v.null()]),
      team_name: v.optional(v.union([v.string(), v.null()])),
      state_reason: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            'The reason the task instance reached its current state, as recorded by a retry policy. May describe a previous attempt: a task waiting to be retried still carries the reason its last attempt ended. It is cleared when the task is cleared and when the next attempt is scheduled or deferred.',
          ),
        ),
      ),
      retry_at: v.optional(
        v.pipe(
          v.union([
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.null(),
          ]),
          v.description(
            'When a task instance waiting to be retried becomes due. Only set in the up_for_retry state.',
          ),
        ),
      ),
    }),
    v.description('TaskInstance serializer for responses.'),
  ),
  v.metadata({ ref: 'TaskInstanceResponse' }),
)

export type TaskInstanceResponse = v.InferOutput<typeof TaskInstanceResponseSchema>

export const NewTaskResponseSchema = v.pipe(
  v.pipe(
    v.object({ task_id: v.string(), task_display_name: v.string() }),
    v.description("Lightweight response for new tasks that don't have TaskInstances yet."),
  ),
  v.metadata({ ref: 'NewTaskResponse' }),
)

export type NewTaskResponse = v.InferOutput<typeof NewTaskResponseSchema>

export const ClearTaskInstanceCollectionResponseSchema = v.pipe(
  v.pipe(
    v.object({
      task_instances: v.array(v.union([TaskInstanceResponseSchema, NewTaskResponseSchema])),
      total_entries: v.pipe(v.number(), v.integer()),
    }),
    v.description(
      'Response for clear dag run dry run, which may contain new tasks without full TaskInstance data.',
    ),
  ),
  v.metadata({ ref: 'ClearTaskInstanceCollectionResponse' }),
)

export type ClearTaskInstanceCollectionResponse = v.InferOutput<
  typeof ClearTaskInstanceCollectionResponseSchema
>

export const ClearTaskInstancesBodySchema = v.pipe(
  v.pipe(
    v.strictObject({
      dry_run: v.optional(v.boolean(), true),
      start_date: v.optional(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.null(),
        ]),
      ),
      end_date: v.optional(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.null(),
        ]),
      ),
      only_failed: v.optional(v.boolean(), true),
      only_running: v.optional(v.boolean(), false),
      reset_dag_runs: v.optional(v.boolean(), true),
      task_ids: v.optional(
        v.pipe(
          v.union([
            v.array(v.union([v.string(), v.tuple([v.string(), v.pipe(v.number(), v.integer())])])),
            v.null(),
          ]),
          v.description(
            'A list of `task_id` or [`task_id`, `map_index`]. If only the `task_id` is provided for a mapped task, all of its map indices will be targeted.',
          ),
        ),
      ),
      task_group_id: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            "Clear every task in this task group. Mutually exclusive with `task_ids`. The group's tasks are resolved on the server from the dag structure, so all of them are targeted regardless of how many there are.",
          ),
        ),
      ),
      task_instance_ids: v.optional(
        v.pipe(
          v.union([
            v.pipe(
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
              ),
              v.minLength(1),
            ),
            v.null(),
          ]),
          v.description(
            'Exact current executions in one DAG run. Mutually exclusive with task_ids and task_group_id.',
          ),
        ),
      ),
      whole_expansion_ids: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Selected execution IDs whose entire mapped expansion should be cleared.'),
        ),
      ),
      include_later_loop_iterations: v.pipe(
        v.optional(v.boolean(), true),
        v.description('Clear later iterations when the selection includes a loop gate.'),
      ),
      dag_run_id: v.optional(v.union([v.string(), v.null()])),
      include_upstream: v.optional(v.boolean(), false),
      include_downstream: v.optional(v.boolean(), false),
      include_dependent_dags: v.optional(
        v.pipe(
          v.union([v.boolean(), v.null()]),
          v.description(
            'Also clear the tasks in other Dags that the cleared tasks recorded as external clear targets (for example through ``ExternalTaskMarker``), with their downstream tasks. If not specified, follows ``include_downstream``.',
          ),
        ),
      ),
      include_future: v.optional(v.boolean(), false),
      include_past: v.optional(v.boolean(), false),
      run_on_latest_version: v.optional(
        v.pipe(
          v.union([v.boolean(), v.null()]),
          v.description(
            '(Experimental) Run on the latest bundle version of the dag after clearing the task instances. If not specified, falls back to the DAG-level ``rerun_with_latest_version`` parameter, then the ``[core] rerun_with_latest_version`` config option, and finally ``False`` (the historical default for clear/rerun).',
          ),
        ),
      ),
      prevent_running_task: v.optional(v.boolean(), false),
      keep_task_state: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Keep the task state store entries of the cleared task instances so the next attempt resumes from them. By default they are discarded, so the task starts over.',
        ),
      ),
      note: v.optional(v.union([v.pipe(v.string(), v.maxCodePoints(1000)), v.null()])),
    }),
    v.description('Request body for Clear Task Instances endpoint.'),
  ),
  v.metadata({ ref: 'ClearTaskInstancesBody' }),
)

export type ClearTaskInstancesBody = v.InferOutput<typeof ClearTaskInstancesBodySchema>

export const CliLoginMetadataResponseSchema = v.pipe(
  v.pipe(
    v.object({
      grant_types_supported: v.array(v.string()),
      code_challenge_methods_supported: v.array(v.string()),
      authorization_endpoint: v.union([v.string(), v.null()]),
      device_authorization_endpoint: v.union([v.string(), v.null()]),
      token_endpoint: v.union([v.string(), v.null()]),
    }),
    v.description(
      'Login methods the auth manager offers to command-line clients, named as in RFC 8414.',
    ),
  ),
  v.metadata({ ref: 'CliLoginMetadataResponse' }),
)

export type CliLoginMetadataResponse = v.InferOutput<typeof CliLoginMetadataResponseSchema>

export const ConfigOptionSchema = v.pipe(
  v.pipe(
    v.object({ key: v.string(), value: v.union([v.string(), v.tuple([v.string(), v.string()])]) }),
    v.description('Config option.'),
  ),
  v.metadata({ ref: 'ConfigOption' }),
)

export type ConfigOption = v.InferOutput<typeof ConfigOptionSchema>

export const ConfigSectionSchema = v.pipe(
  v.pipe(
    v.object({ name: v.string(), options: v.array(ConfigOptionSchema) }),
    v.description('Config Section Schema.'),
  ),
  v.metadata({ ref: 'ConfigSection' }),
)

export type ConfigSection = v.InferOutput<typeof ConfigSectionSchema>

export const ConfigSchema = v.pipe(
  v.pipe(
    v.object({ sections: v.array(ConfigSectionSchema) }),
    v.description('List of config sections with their options.'),
  ),
  v.metadata({ ref: 'Config' }),
)

export type Config = v.InferOutput<typeof ConfigSchema>

export const ConnectionResponseSchema = v.pipe(
  v.pipe(
    v.object({
      connection_id: v.string(),
      conn_type: v.string(),
      description: v.union([v.string(), v.null()]),
      host: v.union([v.string(), v.null()]),
      login: v.union([v.string(), v.null()]),
      schema: v.union([v.string(), v.null()]),
      port: v.union([v.pipe(v.number(), v.integer()), v.null()]),
      password: v.union([v.string(), v.null()]),
      extra: v.union([v.string(), v.null()]),
      team_name: v.union([v.string(), v.null()]),
    }),
    v.description('Connection serializer for responses.'),
  ),
  v.metadata({ ref: 'ConnectionResponse' }),
)

export type ConnectionResponse = v.InferOutput<typeof ConnectionResponseSchema>

export const ConnectionCollectionResponseSchema = v.pipe(
  v.pipe(
    v.object({
      connections: v.array(ConnectionResponseSchema),
      total_entries: v.pipe(v.number(), v.integer()),
    }),
    v.description('Connection Collection serializer for responses.'),
  ),
  v.metadata({ ref: 'ConnectionCollectionResponse' }),
)

export type ConnectionCollectionResponse = v.InferOutput<typeof ConnectionCollectionResponseSchema>

export const ConnectionTestQueuedResponseSchema = v.pipe(
  v.pipe(
    v.object({ token: v.string(), connection_id: v.string(), state: v.string() }),
    v.description(
      'Response returned when a connection test has been enqueued for worker execution.',
    ),
  ),
  v.metadata({ ref: 'ConnectionTestQueuedResponse' }),
)

export type ConnectionTestQueuedResponse = v.InferOutput<typeof ConnectionTestQueuedResponseSchema>

export const ConnectionTestRequestBodySchema = v.pipe(
  v.pipe(
    v.strictObject({
      connection_id: v.pipe(v.string(), v.regex(/^[\w.-]+$/), v.maxCodePoints(200)),
      conn_type: v.string(),
      description: v.optional(v.union([v.string(), v.null()])),
      host: v.optional(v.union([v.string(), v.null()])),
      login: v.optional(v.union([v.string(), v.null()])),
      schema: v.optional(v.union([v.string(), v.null()])),
      port: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
      password: v.optional(v.union([v.string(), v.null()])),
      extra: v.optional(v.union([v.string(), v.null()])),
      team_name: v.optional(v.union([v.pipe(v.string(), v.maxCodePoints(50)), v.null()])),
      commit_on_success: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'If True, save or update the connection in the connection table when the test succeeds.',
        ),
      ),
      executor: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description('Executor name to dispatch the connection test to.'),
        ),
      ),
      queue: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description('Worker queue to route the connection test to (executor-dependent).'),
        ),
      ),
    }),
    v.description(
      'Request body for enqueueing a connection test on a worker.\n\nInherits ``connection_id`` pattern, ``extra`` JSON validation, and\n``team_name`` handling from ``ConnectionBody`` so tested connections share\nthe same input contract as persisted ones.',
    ),
  ),
  v.metadata({ ref: 'ConnectionTestRequestBody' }),
)

export type ConnectionTestRequestBody = v.InferOutput<typeof ConnectionTestRequestBodySchema>

export const ConnectionTestResponseSchema = v.pipe(
  v.pipe(
    v.object({ status: v.boolean(), message: v.string() }),
    v.description('Connection Test serializer for synchronous test responses.'),
  ),
  v.metadata({ ref: 'ConnectionTestResponse' }),
)

export type ConnectionTestResponse = v.InferOutput<typeof ConnectionTestResponseSchema>

export const CreateAssetEventsBodySchema = v.pipe(
  v.pipe(
    v.strictObject({
      asset_id: v.pipe(v.number(), v.integer()),
      partition_key: v.optional(
        v.union([v.pipe(v.string(), v.regex(/\S/), v.maxCodePoints(250)), v.null()]),
      ),
      extra: v.optional(v.any()),
      access_control: v.optional(v.union([AssetEventAccessControlSchema, v.null()])),
    }),
    v.description('Create asset events request.'),
  ),
  v.metadata({ ref: 'CreateAssetEventsBody' }),
)

export type CreateAssetEventsBody = v.InferOutput<typeof CreateAssetEventsBodySchema>

export const DagTagResponseSchema = v.pipe(
  v.pipe(
    v.object({ name: v.string(), dag_id: v.string(), dag_display_name: v.string() }),
    v.description('Dag Tag serializer for responses.'),
  ),
  v.metadata({ ref: 'DagTagResponse' }),
)

export type DagTagResponse = v.InferOutput<typeof DagTagResponseSchema>

export const DagRunTypeSchema = v.pipe(
  v.pipe(
    v.picklist([
      'backfill',
      'scheduled',
      'manual',
      'operator_triggered',
      'asset_triggered',
      'asset_materialization',
    ]),
    v.description('Class with DagRun types.'),
  ),
  v.metadata({ ref: 'DagRunType' }),
)

export type DagRunType = v.InferOutput<typeof DagRunTypeSchema>

export const DAGResponseSchema = v.pipe(
  v.pipe(
    v.object({
      dag_id: v.string(),
      dag_display_name: v.string(),
      is_paused: v.boolean(),
      scheduling_state: v.optional(DagSchedulingStateSchema, 'active'),
      is_stale: v.boolean(),
      last_parsed_time: v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      last_parse_duration: v.union([v.number(), v.null()]),
      last_expired: v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      bundle_name: v.union([v.string(), v.null()]),
      bundle_version: v.union([v.string(), v.null()]),
      relative_fileloc: v.union([v.string(), v.null()]),
      fileloc: v.union([v.string(), v.null()]),
      description: v.union([v.string(), v.null()]),
      timetable_summary: v.union([v.string(), v.null()]),
      timetable_description: v.union([v.string(), v.null()]),
      timetable_partitioned: v.boolean(),
      timetable_periodic: v.boolean(),
      tags: v.array(DagTagResponseSchema),
      max_active_tasks: v.pipe(v.number(), v.integer()),
      max_active_runs: v.union([v.pipe(v.number(), v.integer()), v.null()]),
      max_consecutive_failed_dag_runs: v.pipe(v.number(), v.integer()),
      has_task_concurrency_limits: v.boolean(),
      has_import_errors: v.boolean(),
      next_dagrun_logical_date: v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      next_dagrun_data_interval_start: v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      next_dagrun_data_interval_end: v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      next_dagrun_run_after: v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      allowed_run_types: v.union([v.array(DagRunTypeSchema), v.null()]),
      owners: v.array(v.string()),
      is_backfillable: v.pipe(
        v.boolean(),
        v.description("Whether this Dag's schedule supports backfilling."),
        v.metadata({ readOnly: true }),
      ),
      file_token: v.pipe(
        v.string(),
        v.description('Return file token.'),
        v.metadata({ readOnly: true }),
      ),
    }),
    v.description('Dag serializer for responses.'),
  ),
  v.metadata({ ref: 'DAGResponse' }),
)

export type DAGResponse = v.InferOutput<typeof DAGResponseSchema>

export const DAGCollectionResponseSchema = v.pipe(
  v.pipe(
    v.object({ dags: v.array(DAGResponseSchema), total_entries: v.pipe(v.number(), v.integer()) }),
    v.description('Dag Collection serializer for responses.'),
  ),
  v.metadata({ ref: 'DAGCollectionResponse' }),
)

export type DAGCollectionResponse = v.InferOutput<typeof DAGCollectionResponseSchema>

export const DAGDetailsResponseSchema = v.pipe(
  v.pipe(
    v.object({
      dag_id: v.string(),
      dag_display_name: v.string(),
      is_paused: v.boolean(),
      scheduling_state: v.optional(DagSchedulingStateSchema, 'active'),
      is_stale: v.boolean(),
      last_parsed_time: v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      last_parse_duration: v.union([v.number(), v.null()]),
      last_expired: v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      bundle_name: v.union([v.string(), v.null()]),
      bundle_version: v.union([v.string(), v.null()]),
      relative_fileloc: v.union([v.string(), v.null()]),
      fileloc: v.union([v.string(), v.null()]),
      description: v.union([v.string(), v.null()]),
      timetable_summary: v.union([v.string(), v.null()]),
      timetable_description: v.union([v.string(), v.null()]),
      timetable_partitioned: v.boolean(),
      timetable_periodic: v.boolean(),
      tags: v.array(DagTagResponseSchema),
      max_active_tasks: v.pipe(v.number(), v.integer()),
      max_active_runs: v.union([v.pipe(v.number(), v.integer()), v.null()]),
      max_consecutive_failed_dag_runs: v.pipe(v.number(), v.integer()),
      has_task_concurrency_limits: v.boolean(),
      has_import_errors: v.boolean(),
      next_dagrun_logical_date: v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      next_dagrun_data_interval_start: v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      next_dagrun_data_interval_end: v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      next_dagrun_run_after: v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      allowed_run_types: v.union([v.array(DagRunTypeSchema), v.null()]),
      owners: v.array(v.string()),
      catchup: v.boolean(),
      dag_run_timeout: v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
          ),
        ),
        v.null(),
      ]),
      asset_expression: v.union([
        v.union([
          AssetExpressionAssetSchema,
          AssetExpressionAliasSchema,
          AssetExpressionRefSchema,
          AssetExpressionAnySchema,
          AssetExpressionAllSchema,
        ]),
        v.null(),
      ]),
      doc_md: v.union([v.string(), v.null()]),
      start_date: v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      end_date: v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      is_paused_upon_creation: v.union([v.boolean(), v.null()]),
      params: v.union([v.any(), v.null()]),
      render_template_as_native_obj: v.boolean(),
      template_search_path: v.union([v.array(v.string()), v.null()]),
      timezone: v.union([v.string(), v.null()]),
      last_parsed: v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      default_args: v.union([v.any(), v.null()]),
      rerun_with_latest_version: v.optional(v.union([v.boolean(), v.null()])),
      owner_links: v.optional(v.union([v.record(v.string(), v.string()), v.null()])),
      is_favorite: v.optional(v.boolean(), false),
      active_runs_count: v.optional(v.pipe(v.number(), v.integer()), 0),
      team_name: v.optional(v.union([v.string(), v.null()])),
      latest_dag_version: v.union([DagVersionResponseSchema, v.null()]),
      is_backfillable: v.pipe(
        v.boolean(),
        v.description("Whether this Dag's schedule supports backfilling."),
        v.metadata({ readOnly: true }),
      ),
      file_token: v.pipe(
        v.string(),
        v.description('Return file token.'),
        v.metadata({ readOnly: true }),
      ),
      concurrency: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Return max_active_tasks as concurrency.\n\nDeprecated: Use max_active_tasks instead.',
        ),
        v.metadata({ deprecated: true, readOnly: true }),
      ),
    }),
    v.description('Specific serializer for Dag Details responses.'),
  ),
  v.metadata({ ref: 'DAGDetailsResponse' }),
)

export type DAGDetailsResponse = v.InferOutput<typeof DAGDetailsResponseSchema>

export const DAGPatchBodySchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        is_paused: v.union([v.boolean(), v.null()]),
        scheduling_state: v.union([DagSchedulingStateSchema, v.null()]),
      }),
    ),
    v.description('Dag Serializer for updatable bodies.'),
  ),
  v.metadata({ ref: 'DAGPatchBody' }),
)

export type DAGPatchBody = v.InferOutput<typeof DAGPatchBodySchema>

export const DAGRunClearBodySchema = v.pipe(
  v.pipe(
    v.strictObject({
      dry_run: v.optional(v.boolean(), true),
      only_failed: v.optional(v.boolean(), false),
      only_new: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Only queue newly added tasks in the latest Dag version without clearing existing tasks.',
        ),
      ),
      run_on_latest_version: v.optional(
        v.pipe(
          v.union([v.boolean(), v.null()]),
          v.description(
            '(Experimental) Run on the latest bundle version of the Dag after clearing. If not specified, falls back to the DAG-level ``rerun_with_latest_version`` parameter, then the ``[core] rerun_with_latest_version`` config option, and finally ``False``.',
          ),
        ),
      ),
      keep_task_state: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Keep the task state store entries of the cleared task instances so the next attempt resumes from them. By default they are discarded, so the task starts over.',
        ),
      ),
      note: v.optional(v.union([v.pipe(v.string(), v.maxCodePoints(1000)), v.null()])),
    }),
    v.description('Dag Run serializer for clear endpoint body.'),
  ),
  v.metadata({ ref: 'DAGRunClearBody' }),
)

export type DAGRunClearBody = v.InferOutput<typeof DAGRunClearBodySchema>

export const DagRunTriggeredByTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['cli', 'operator', 'rest_api', 'ui', 'test', 'timetable', 'asset', 'backfill']),
    v.description('Class with TriggeredBy types for DagRun.'),
  ),
  v.metadata({ ref: 'DagRunTriggeredByType' }),
)

export type DagRunTriggeredByType = v.InferOutput<typeof DagRunTriggeredByTypeSchema>

export const DAGRunResponseSchema = v.pipe(
  v.pipe(
    v.object({
      dag_run_id: v.string(),
      dag_id: v.string(),
      logical_date: v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      queued_at: v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      start_date: v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      end_date: v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      duration: v.union([v.number(), v.null()]),
      data_interval_start: v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      data_interval_end: v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      run_after: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      last_scheduling_decision: v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      run_type: DagRunTypeSchema,
      state: DagRunStateSchema,
      triggered_by: v.union([DagRunTriggeredByTypeSchema, v.null()]),
      triggering_user_name: v.union([v.string(), v.null()]),
      conf: v.union([v.any(), v.null()]),
      note: v.union([v.string(), v.null()]),
      dag_versions: v.array(DagVersionResponseSchema),
      bundle_version: v.union([v.string(), v.null()]),
      dag_display_name: v.string(),
      partition_key: v.union([v.string(), v.null()]),
      partition_date: v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      team_name: v.optional(v.union([v.string(), v.null()])),
    }),
    v.description('Dag Run serializer for responses.'),
  ),
  v.metadata({ ref: 'DAGRunResponse' }),
)

export type DAGRunResponse = v.InferOutput<typeof DAGRunResponseSchema>

export const DAGRunCollectionResponseSchema = v.pipe(
  v.pipe(
    v.object({
      dag_runs: v.array(DAGRunResponseSchema),
      total_entries: v.optional(
        v.pipe(
          v.union([v.pipe(v.number(), v.integer()), v.null()]),
          v.description(
            'Number of matching items. For offset pagination this is the exact total. For cursor pagination it is capped at ``total_entries_limit``; a value equal to that limit means at least that many items match.',
          ),
        ),
      ),
      total_entries_limit: v.optional(
        v.pipe(
          v.union([v.pipe(v.number(), v.integer()), v.null()]),
          v.description(
            'Cap applied to ``total_entries`` under cursor pagination. ``null`` for offset pagination, where ``total_entries`` is exact.',
          ),
        ),
      ),
      next_cursor: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            'Token pointing to the next page. Populated for cursor pagination, ``null`` when using offset pagination or when there is no next page.',
          ),
        ),
      ),
      previous_cursor: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            'Token pointing to the previous page. Populated for cursor pagination, ``null`` when using offset pagination or when on the first page.',
          ),
        ),
      ),
    }),
    v.description(
      'Dag Run collection response supporting both offset and cursor pagination.\n\nA single flat model is used instead of a discriminated union\n(``Annotated[Offset | Cursor, Field(discriminator=...)]``) because\nthe OpenAPI ``oneOf`` + ``discriminator`` construct is not handled\ncorrectly by ``@hey-api/openapi-ts`` / ``@7nohe/openapi-react-query-codegen``:\nreturn types degrade to ``unknown`` in JSDoc and can produce\nincorrect TypeScript types (see hey-api/openapi-ts#1613, #3270).',
    ),
  ),
  v.metadata({ ref: 'DAGRunCollectionResponse' }),
)

export type DAGRunCollectionResponse = v.InferOutput<typeof DAGRunCollectionResponseSchema>

export const DAGRunPatchBodySchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        state: v.union([DagRunMutableStatesSchema, v.null()]),
        note: v.union([v.pipe(v.string(), v.maxCodePoints(1000)), v.null()]),
      }),
    ),
    v.description('Dag Run Serializer for PATCH requests.'),
  ),
  v.metadata({ ref: 'DAGRunPatchBody' }),
)

export type DAGRunPatchBody = v.InferOutput<typeof DAGRunPatchBodySchema>

export const DAGRunsBatchBodySchema = v.pipe(
  v.pipe(
    v.strictObject({
      order_by: v.optional(v.union([v.string(), v.null()])),
      page_offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
      page_limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 100),
      dag_ids: v.optional(v.union([v.array(v.string()), v.null()])),
      states: v.optional(v.union([v.array(v.union([DagRunStateSchema, v.null()])), v.null()])),
      run_after_gte: v.optional(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.null(),
        ]),
      ),
      run_after_gt: v.optional(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.null(),
        ]),
      ),
      run_after_lte: v.optional(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.null(),
        ]),
      ),
      run_after_lt: v.optional(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.null(),
        ]),
      ),
      logical_date_gte: v.optional(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.null(),
        ]),
      ),
      logical_date_gt: v.optional(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.null(),
        ]),
      ),
      logical_date_lte: v.optional(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.null(),
        ]),
      ),
      logical_date_lt: v.optional(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.null(),
        ]),
      ),
      start_date_gte: v.optional(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.null(),
        ]),
      ),
      start_date_gt: v.optional(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.null(),
        ]),
      ),
      start_date_lte: v.optional(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.null(),
        ]),
      ),
      start_date_lt: v.optional(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.null(),
        ]),
      ),
      end_date_gte: v.optional(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.null(),
        ]),
      ),
      end_date_gt: v.optional(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.null(),
        ]),
      ),
      end_date_lte: v.optional(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.null(),
        ]),
      ),
      end_date_lt: v.optional(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.null(),
        ]),
      ),
      duration_gte: v.optional(v.union([v.number(), v.null()])),
      duration_gt: v.optional(v.union([v.number(), v.null()])),
      duration_lte: v.optional(v.union([v.number(), v.null()])),
      duration_lt: v.optional(v.union([v.number(), v.null()])),
      conf_contains: v.optional(v.union([v.string(), v.null()])),
    }),
    v.description('List Dag Runs body for batch endpoint.'),
  ),
  v.metadata({ ref: 'DAGRunsBatchBody' }),
)

export type DAGRunsBatchBody = v.InferOutput<typeof DAGRunsBatchBodySchema>

export const DAGSourceResponseSchema = v.pipe(
  v.pipe(
    v.object({
      content: v.union([v.string(), v.null()]),
      dag_id: v.string(),
      version_number: v.union([v.pipe(v.number(), v.integer()), v.null()]),
      dag_display_name: v.string(),
      language: v.optional(v.union([v.string(), v.null()])),
    }),
    v.description('Dag Source serializer for responses.'),
  ),
  v.metadata({ ref: 'DAGSourceResponse' }),
)

export type DAGSourceResponse = v.InferOutput<typeof DAGSourceResponseSchema>

export const DAGTagCollectionResponseSchema = v.pipe(
  v.pipe(
    v.object({ tags: v.array(v.string()), total_entries: v.pipe(v.number(), v.integer()) }),
    v.description('Dag Tags Collection serializer for responses.'),
  ),
  v.metadata({ ref: 'DAGTagCollectionResponse' }),
)

export type DAGTagCollectionResponse = v.InferOutput<typeof DAGTagCollectionResponseSchema>

export const DAGVersionCollectionResponseSchema = v.pipe(
  v.pipe(
    v.object({
      dag_versions: v.array(DagVersionResponseSchema),
      total_entries: v.pipe(v.number(), v.integer()),
    }),
    v.description('Dag Version Collection serializer for responses.'),
  ),
  v.metadata({ ref: 'DAGVersionCollectionResponse' }),
)

export type DAGVersionCollectionResponse = v.InferOutput<typeof DAGVersionCollectionResponseSchema>

export const DagWarningTypeSchema = v.pipe(
  v.pipe(
    v.picklist([
      'asset conflict',
      'asset partition pending',
      'duplicate dag id',
      'non-existent pool',
      'runtime varying value',
      'task group cycle',
    ]),
    v.description(
      'Enum for DAG warning types.\n\nThis is the set of allowable values for the ``warning_type`` field\nin the DagWarning model.',
    ),
  ),
  v.metadata({ ref: 'DagWarningType' }),
)

export type DagWarningType = v.InferOutput<typeof DagWarningTypeSchema>

export const DAGWarningResponseSchema = v.pipe(
  v.pipe(
    v.object({
      dag_id: v.string(),
      warning_type: v.union([
        DagWarningTypeSchema,
        v.pipe(v.string(), v.regex(/^[a-z][a-z0-9_]*:[a-z0-9_.\-]+$/), v.maxCodePoints(50)),
      ]),
      message: v.string(),
      timestamp: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      dag_display_name: v.string(),
    }),
    v.description('Dag Warning serializer for responses.'),
  ),
  v.metadata({ ref: 'DAGWarningResponse' }),
)

export type DAGWarningResponse = v.InferOutput<typeof DAGWarningResponseSchema>

export const DAGWarningCollectionResponseSchema = v.pipe(
  v.pipe(
    v.object({
      dag_warnings: v.array(DAGWarningResponseSchema),
      total_entries: v.pipe(v.number(), v.integer()),
    }),
    v.description('Dag warning collection serializer for responses.'),
  ),
  v.metadata({ ref: 'DAGWarningCollectionResponse' }),
)

export type DAGWarningCollectionResponse = v.InferOutput<typeof DAGWarningCollectionResponseSchema>

export const DagBundleResponseSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.string(),
      active: v.pipe(
        v.union([v.boolean(), v.null()]),
        v.description("Whether the bundle is still present in this deployment's configuration."),
      ),
      version: v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'The latest version Airflow has seen for the bundle. Null when the bundle does not support versioning, or when no Dag processor has refreshed it successfully yet.',
        ),
      ),
      last_refreshed: v.pipe(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.null(),
        ]),
        v.description(
          'When a Dag processor last successfully refreshed the bundle. It advances even when the version did not change, and a failed refresh leaves it untouched.',
        ),
      ),
      bundle_url: v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'A link to view the bundle at ``version``. Null when the bundle has no URL template, when the template needs a version and the bundle has not been refreshed yet, or when the template cannot be rendered.',
        ),
      ),
      team_name: v.pipe(
        v.union([v.string(), v.null()]),
        v.description('The team owning the bundle, in a multi-team deployment.'),
      ),
      import_error_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Number of Dag import errors recorded against the bundle. Reading the errors themselves is authorized separately, through ``GET /importErrors``.',
        ),
      ),
    }),
    v.description('Dag bundle serializer for responses.'),
  ),
  v.metadata({ ref: 'DagBundleResponse' }),
)

export type DagBundleResponse = v.InferOutput<typeof DagBundleResponseSchema>

export const DagBundleCollectionResponseSchema = v.pipe(
  v.pipe(
    v.object({
      dag_bundles: v.array(DagBundleResponseSchema),
      total_entries: v.pipe(v.number(), v.integer()),
    }),
    v.description('Dag bundle collection response.'),
  ),
  v.metadata({ ref: 'DagBundleCollectionResponse' }),
)

export type DagBundleCollectionResponse = v.InferOutput<typeof DagBundleCollectionResponseSchema>

export const DagBundleDetailResponseSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.string(),
      active: v.pipe(
        v.union([v.boolean(), v.null()]),
        v.description("Whether the bundle is still present in this deployment's configuration."),
      ),
      version: v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'The latest version Airflow has seen for the bundle. Null when the bundle does not support versioning, or when no Dag processor has refreshed it successfully yet.',
        ),
      ),
      last_refreshed: v.pipe(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.null(),
        ]),
        v.description(
          'When a Dag processor last successfully refreshed the bundle. It advances even when the version did not change, and a failed refresh leaves it untouched.',
        ),
      ),
      bundle_url: v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'A link to view the bundle at ``version``. Null when the bundle has no URL template, when the template needs a version and the bundle has not been refreshed yet, or when the template cannot be rendered.',
        ),
      ),
      team_name: v.pipe(
        v.union([v.string(), v.null()]),
        v.description('The team owning the bundle, in a multi-team deployment.'),
      ),
      import_error_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Number of Dag import errors recorded against the bundle. Reading the errors themselves is authorized separately, through ``GET /importErrors``.',
        ),
      ),
      dag_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Number of live Dags recorded against the bundle, including Dags the caller may not read.',
        ),
      ),
    }),
    v.description('Dag bundle serializer for the single-bundle response.'),
  ),
  v.metadata({ ref: 'DagBundleDetailResponse' }),
)

export type DagBundleDetailResponse = v.InferOutput<typeof DagBundleDetailResponseSchema>

export const DagBundleFileResponseSchema = v.pipe(
  v.pipe(
    v.object({
      relative_fileloc: v.string(),
      dag_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Number of live Dags the file defines, including Dags the caller may not read.',
        ),
      ),
      last_parsed_time: v.pipe(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.null(),
        ]),
        v.description(
          'When the file was last parsed, or null if it has never parsed successfully.',
        ),
      ),
      last_parse_duration: v.pipe(
        v.union([v.number(), v.null()]),
        v.description('How long the last successful parse of the file took, in seconds.'),
      ),
      import_error_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Number of import errors recorded against the file, which is at most one. Reading the error itself is authorized separately, through ``GET /importErrors``.',
        ),
      ),
      can_read_import_error: v.pipe(
        v.boolean(),
        v.description(
          "Whether the caller may read the file's import error through ``GET /importErrors``, possibly with its stack trace redacted. Always false when the file has no error.",
        ),
      ),
    }),
    v.description('A file in a Dag bundle, as the Dag processor last saw it.'),
  ),
  v.metadata({ ref: 'DagBundleFileResponse' }),
)

export type DagBundleFileResponse = v.InferOutput<typeof DagBundleFileResponseSchema>

export const DagBundleFileCollectionResponseSchema = v.pipe(
  v.pipe(
    v.object({
      dag_bundle_files: v.array(DagBundleFileResponseSchema),
      total_entries: v.pipe(v.number(), v.integer()),
    }),
    v.description('Dag bundle file collection response.'),
  ),
  v.metadata({ ref: 'DagBundleFileCollectionResponse' }),
)

export type DagBundleFileCollectionResponse = v.InferOutput<
  typeof DagBundleFileCollectionResponseSchema
>

export const DetailedHealthStatusSchema = v.pipe(
  v.pipe(
    v.picklist(['healthy', 'degraded', 'down']),
    v.description("How much of a component's work has a live instance covering it."),
  ),
  v.metadata({ ref: 'DetailedHealthStatus' }),
)

export type DetailedHealthStatus = v.InferOutput<typeof DetailedHealthStatusSchema>

export const DagProcessorInstanceInfoResponseSchema = v.pipe(
  v.pipe(
    v.object({
      hostname: v.union([v.string(), v.null()]),
      latest_dag_processor_heartbeat: v.union([v.string(), v.null()]),
      bundle_names: v.union([v.array(v.string()), v.null()]),
    }),
    v.description('Dag processor instance info serializer for responses.'),
  ),
  v.metadata({ ref: 'DagProcessorInstanceInfoResponse' }),
)

export type DagProcessorInstanceInfoResponse = v.InferOutput<
  typeof DagProcessorInstanceInfoResponseSchema
>

export const DagProcessorInfoResponseSchema = v.pipe(
  v.pipe(
    v.object({
      status: v.union([HealthStatusSchema, v.null()]),
      latest_dag_processor_heartbeat: v.union([v.string(), v.null()]),
      detailed_status: v.union([DetailedHealthStatusSchema, v.null()]),
      instances: v.optional(v.union([v.array(DagProcessorInstanceInfoResponseSchema), v.null()])),
    }),
    v.description('DagProcessor info serializer for responses.'),
  ),
  v.metadata({ ref: 'DagProcessorInfoResponse' }),
)

export type DagProcessorInfoResponse = v.InferOutput<typeof DagProcessorInfoResponseSchema>

export const DagStatsStateResponseSchema = v.pipe(
  v.pipe(
    v.object({ state: DagRunStateSchema, count: v.pipe(v.number(), v.integer()) }),
    v.description('DagStatsState serializer for responses.'),
  ),
  v.metadata({ ref: 'DagStatsStateResponse' }),
)

export type DagStatsStateResponse = v.InferOutput<typeof DagStatsStateResponseSchema>

export const DagStatsResponseSchema = v.pipe(
  v.pipe(
    v.object({
      dag_id: v.string(),
      dag_display_name: v.string(),
      stats: v.array(DagStatsStateResponseSchema),
    }),
    v.description('Dag Stats serializer for responses.'),
  ),
  v.metadata({ ref: 'DagStatsResponse' }),
)

export type DagStatsResponse = v.InferOutput<typeof DagStatsResponseSchema>

export const DagStatsCollectionResponseSchema = v.pipe(
  v.pipe(
    v.object({
      dags: v.array(DagStatsResponseSchema),
      total_entries: v.pipe(v.number(), v.integer()),
    }),
    v.description('Dag Stats Collection serializer for responses.'),
  ),
  v.metadata({ ref: 'DagStatsCollectionResponse' }),
)

export type DagStatsCollectionResponse = v.InferOutput<typeof DagStatsCollectionResponseSchema>

export const DagVersionDiffCategorySchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description('What part of a Dag a difference belongs to. Mirrors ``DiffCategory``.'),
  ),
  v.metadata({ ref: 'DagVersionDiffCategory' }),
)

export type DagVersionDiffCategory = v.InferOutput<typeof DagVersionDiffCategorySchema>

export const DagVersionDiffOperationSchema = v.pipe(
  v.pipe(
    v.picklist(['added', 'removed', 'changed']),
    v.description('How a difference presents at its path.'),
  ),
  v.metadata({ ref: 'DagVersionDiffOperation' }),
)

export type DagVersionDiffOperation = v.InferOutput<typeof DagVersionDiffOperationSchema>

export const DagVersionDiffImpactSchema = v.pipe(
  v.pipe(
    v.picklist(['authorization', 'execution', 'metadata', 'provenance', 'unknown']),
    v.description('What a difference affects. Mirrors ``DiffImpact``.'),
  ),
  v.metadata({ ref: 'DagVersionDiffImpact' }),
)

export type DagVersionDiffImpact = v.InferOutput<typeof DagVersionDiffImpactSchema>

export const DagVersionDiffChangeResponseSchema = v.pipe(
  v.pipe(
    v.object({
      path: v.string(),
      operation: DagVersionDiffOperationSchema,
      category: DagVersionDiffCategorySchema,
      impact: DagVersionDiffImpactSchema,
      occurrence_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'How many underlying changes this record stands for. Always 1 when values are disclosed, since each change is then its own record; a redacted record merges every change sharing its path and operation.',
        ),
      ),
      before_digest: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            'SHA-256 over the canonical JSON of `before_value`. Present only when values are disclosed, and null when the change has no before side.',
          ),
        ),
      ),
      after_digest: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            'SHA-256 over the canonical JSON of `after_value`. Present only when values are disclosed, and null when the change has no after side.',
          ),
        ),
      ),
      before_value: v.optional(
        v.pipe(
          v.any(),
          v.description(
            'The value this path held in the base version. Present only when values are disclosed, and omitted entirely when the change has no before side — which is how an absent side is told apart from a stored null.',
          ),
        ),
      ),
      after_value: v.optional(
        v.pipe(
          v.any(),
          v.description(
            'The value this path holds in the target version. Present only when values are disclosed, and omitted entirely when the change has no after side — which is how an absent side is told apart from a stored null.',
          ),
        ),
      ),
    }),
    v.description('One structural difference between two stored Dag versions.'),
  ),
  v.metadata({ ref: 'DagVersionDiffChangeResponse' }),
)

export type DagVersionDiffChangeResponse = v.InferOutput<typeof DagVersionDiffChangeResponseSchema>

export const DagVersionDiffModeSchema = v.pipe(
  v.pipe(
    v.picklist(['observed_state', 'unavailable']),
    v.description('Whether a comparison could be made at all.'),
  ),
  v.metadata({ ref: 'DagVersionDiffMode' }),
)

export type DagVersionDiffMode = v.InferOutput<typeof DagVersionDiffModeSchema>

export const DagVersionDiffSerializerVersionsSchema = v.pipe(
  v.pipe(
    v.object({
      base: v.union([v.pipe(v.number(), v.integer()), v.null()]),
      target: v.union([v.pipe(v.number(), v.integer()), v.null()]),
    }),
    v.description(
      'Which Dag serializer format each compared version was stored under.\n\nUnrelated to ``diff_schema_version``, which versions this payload rather than the\nserialized Dags it describes.',
    ),
  ),
  v.metadata({ ref: 'DagVersionDiffSerializerVersions' }),
)

export type DagVersionDiffSerializerVersions = v.InferOutput<
  typeof DagVersionDiffSerializerVersionsSchema
>

export const DagVersionDiffValuesStatusSchema = v.pipe(
  v.pipe(
    v.picklist(['available', 'unavailable']),
    v.description('Whether values were disclosed. Mirrors ``ValuesStatus``.'),
  ),
  v.metadata({ ref: 'DagVersionDiffValuesStatus' }),
)

export type DagVersionDiffValuesStatus = v.InferOutput<typeof DagVersionDiffValuesStatusSchema>

export const DagVersionDiffResponseSchema = v.pipe(
  v.pipe(
    v.object({
      diff_schema_version: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Wire format of this payload. Incremented when its shape changes.'),
      ),
      base_version_number: v.pipe(v.number(), v.integer()),
      target_version_number: v.pipe(v.number(), v.integer()),
      serializer_versions: DagVersionDiffSerializerVersionsSchema,
      mode: DagVersionDiffModeSchema,
      unavailable_reason: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            'Why no comparison could be made. Populated only when `mode` is `unavailable`.',
          ),
        ),
      ),
      values_status: DagVersionDiffValuesStatusSchema,
      truncated: v.pipe(
        v.boolean(),
        v.description(
          'Whether a change at a path not already in `changes` was dropped to stay within `max_changes`. Paths that are absent are absent, not unchanged.',
        ),
      ),
      total_changes: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Underlying changes across every disclosed path, not the number of records. Exact when `truncated` is false; a lower bound when it is true, because the changes at dropped paths are not counted.',
        ),
      ),
      changes: v.array(DagVersionDiffChangeResponseSchema),
    }),
    v.description('Observed-state difference between two stored Dag versions.'),
  ),
  v.metadata({ ref: 'DagVersionDiffResponse' }),
)

export type DagVersionDiffResponse = v.InferOutput<typeof DagVersionDiffResponseSchema>

export const DryRunBackfillResponseSchema = v.pipe(
  v.pipe(
    v.object({
      logical_date: v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      partition_key: v.union([v.string(), v.null()]),
      partition_date: v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
    }),
    v.description('Backfill serializer for responses in dry-run mode.'),
  ),
  v.metadata({ ref: 'DryRunBackfillResponse' }),
)

export type DryRunBackfillResponse = v.InferOutput<typeof DryRunBackfillResponseSchema>

export const DryRunBackfillCollectionResponseSchema = v.pipe(
  v.pipe(
    v.object({
      backfills: v.array(DryRunBackfillResponseSchema),
      total_entries: v.pipe(v.number(), v.integer()),
    }),
    v.description('Backfill collection serializer for responses in dry-run mode.'),
  ),
  v.metadata({ ref: 'DryRunBackfillCollectionResponse' }),
)

export type DryRunBackfillCollectionResponse = v.InferOutput<
  typeof DryRunBackfillCollectionResponseSchema
>

export const EventLogResponseSchema = v.pipe(
  v.pipe(
    v.object({
      event_log_id: v.pipe(v.number(), v.integer()),
      when: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      task_instance_id: v.optional(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.null(),
        ]),
      ),
      dag_id: v.union([v.string(), v.null()]),
      task_id: v.union([v.string(), v.null()]),
      run_id: v.union([v.string(), v.null()]),
      map_index: v.union([v.pipe(v.number(), v.integer()), v.null()]),
      try_number: v.union([v.pipe(v.number(), v.integer()), v.null()]),
      event: v.string(),
      logical_date: v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      owner: v.union([v.string(), v.null()]),
      owner_display_name: v.union([v.string(), v.null()]),
      extra: v.union([v.string(), v.null()]),
      dag_display_name: v.optional(v.union([v.string(), v.null()])),
      task_display_name: v.optional(v.union([v.string(), v.null()])),
      team_name: v.optional(v.union([v.string(), v.null()])),
    }),
    v.description('Event Log Response.'),
  ),
  v.metadata({ ref: 'EventLogResponse' }),
)

export type EventLogResponse = v.InferOutput<typeof EventLogResponseSchema>

export const EventLogCollectionResponseSchema = v.pipe(
  v.pipe(
    v.object({
      event_logs: v.array(EventLogResponseSchema),
      total_entries: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Number of matching items. For offset pagination this is the exact total. For cursor pagination it is capped at ``total_entries_limit``; a value equal to that limit means at least that many items match.',
        ),
      ),
      total_entries_limit: v.optional(
        v.pipe(
          v.union([v.pipe(v.number(), v.integer()), v.null()]),
          v.description(
            'Cap applied to ``total_entries`` under cursor pagination. ``null`` for offset pagination, where ``total_entries`` is exact.',
          ),
        ),
      ),
      next_cursor: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            'Token pointing to the next page. Populated for cursor pagination, ``null`` when using offset pagination or when there is no next page.',
          ),
        ),
      ),
      previous_cursor: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            'Token pointing to the previous page. Populated for cursor pagination, ``null`` when using offset pagination or when on the first page.',
          ),
        ),
      ),
    }),
    v.description('Event Log collection response supporting both offset and cursor pagination.'),
  ),
  v.metadata({ ref: 'EventLogCollectionResponse' }),
)

export type EventLogCollectionResponse = v.InferOutput<typeof EventLogCollectionResponseSchema>

export const HealthCheckResultSchema = v.pipe(
  v.pipe(
    v.picklist(['healthy', 'unhealthy', 'unknown']),
    v.description(
      'Explicit outcome of a component\'s own last health check.\n\nSeparate from whether the Job row itself is alive: a row can be alive (recent heartbeat) while\nthis stays UNKNOWN because the check hasn\'t completed yet, raised, or was never implemented.\nCollapsing all of that into "no heartbeat means unhealthy" makes a real failure indistinguishable\nfrom "never checked" or "check is hanging", which is why this is a value of its own rather than\nbeing inferred from heartbeat recency.',
    ),
  ),
  v.metadata({ ref: 'HealthCheckResult' }),
)

export type HealthCheckResult = v.InferOutput<typeof HealthCheckResultSchema>

export const ExecutorInstanceInfoResponseSchema = v.pipe(
  v.pipe(
    v.object({
      hostname: v.union([v.string(), v.null()]),
      executor: v.union([v.string(), v.null()]),
      latest_executor_heartbeat: v.union([v.string(), v.null()]),
      team_names: v.array(v.string()),
      health_check_result: v.union([HealthCheckResultSchema, v.null()]),
    }),
    v.description('Executor instance info serializer for responses.'),
  ),
  v.metadata({ ref: 'ExecutorInstanceInfoResponse' }),
)

export type ExecutorInstanceInfoResponse = v.InferOutput<typeof ExecutorInstanceInfoResponseSchema>

export const ExecutorInfoResponseSchema = v.pipe(
  v.pipe(
    v.object({
      status: v.union([HealthStatusSchema, v.null()]),
      latest_executor_heartbeat: v.union([v.string(), v.null()]),
      detailed_status: v.union([DetailedHealthStatusSchema, v.null()]),
      instances: v.optional(v.union([v.array(ExecutorInstanceInfoResponseSchema), v.null()])),
    }),
    v.description('Executor info serializer for responses.'),
  ),
  v.metadata({ ref: 'ExecutorInfoResponse' }),
)

export type ExecutorInfoResponse = v.InferOutput<typeof ExecutorInfoResponseSchema>

export const ExternalLogUrlResponseSchema = v.pipe(
  v.pipe(
    v.object({ url: v.string() }),
    v.description('Response for the external log URL endpoint.'),
  ),
  v.metadata({ ref: 'ExternalLogUrlResponse' }),
)

export type ExternalLogUrlResponse = v.InferOutput<typeof ExternalLogUrlResponseSchema>

export const PluginAppliesToResponseSchema = v.pipe(
  v.pipe(
    v.record(v.string(), v.array(v.string())),
    v.description(
      'Serializer for the optional scoping criteria of a UI plugin.\n\nAn open map of dotted field path to the values that path may take -- not a closed set of\ncriteria. ``{"state": ["failed"], "dag.tags.name": ["ml"]}`` scopes to failed entities of\nml-tagged Dags. An unqualified path is rooted at the entity the ``destination`` is about;\na path may instead name a related record (``dag``, ``dag_run``, ``task``, ``task_instance``)\nas its first segment. Matching is equality against the listed values, OR within a path and\nAND across paths, and is evaluated client-side.',
    ),
  ),
  v.metadata({ ref: 'PluginAppliesToResponse' }),
)

export type PluginAppliesToResponse = v.InferOutput<typeof PluginAppliesToResponseSchema>

export const ExternalViewResponseSchema = v.pipe(
  v.pipe(
    v.looseObject({
      name: v.string(),
      icon: v.optional(v.union([v.string(), v.null()])),
      icon_dark_mode: v.optional(v.union([v.string(), v.null()])),
      url_route: v.optional(v.union([v.string(), v.null()])),
      category: v.optional(v.union([v.string(), v.null()])),
      nav_top_level: v.optional(v.union([v.boolean(), v.null()]), false),
      applies_to: v.optional(v.union([PluginAppliesToResponseSchema, v.null()])),
      show_icon_with_label: v.optional(v.union([v.boolean(), v.null()]), false),
      href: v.string(),
      destination: v.optional(
        v.picklist(['nav', 'dag', 'dag_run', 'task', 'task_instance', 'asset', 'base']),
        'nav',
      ),
    }),
    v.description('Serializer for External View Plugin responses.'),
  ),
  v.metadata({ ref: 'ExternalViewResponse' }),
)

export type ExternalViewResponse = v.InferOutput<typeof ExternalViewResponseSchema>

export const ExtraLinkCollectionResponseSchema = v.pipe(
  v.pipe(
    v.object({
      extra_links: v.record(v.string(), v.union([v.string(), v.null()])),
      total_entries: v.pipe(v.number(), v.integer()),
    }),
    v.description('Extra Links Response.'),
  ),
  v.metadata({ ref: 'ExtraLinkCollectionResponse' }),
)

export type ExtraLinkCollectionResponse = v.InferOutput<typeof ExtraLinkCollectionResponseSchema>

export const FastAPIAppResponseSchema = v.pipe(
  v.pipe(
    v.looseObject({ app: v.string(), url_prefix: v.string(), name: v.string() }),
    v.description('Serializer for Plugin FastAPI App responses.'),
  ),
  v.metadata({ ref: 'FastAPIAppResponse' }),
)

export type FastAPIAppResponse = v.InferOutput<typeof FastAPIAppResponseSchema>

export const FastAPIRootMiddlewareResponseSchema = v.pipe(
  v.pipe(
    v.looseObject({ middleware: v.string(), name: v.string() }),
    v.description('Serializer for Plugin FastAPI root middleware responses.'),
  ),
  v.metadata({ ref: 'FastAPIRootMiddlewareResponse' }),
)

export type FastAPIRootMiddlewareResponse = v.InferOutput<
  typeof FastAPIRootMiddlewareResponseSchema
>

export const HITLUserSchema = v.pipe(
  v.pipe(
    v.object({ id: v.string(), name: v.string() }),
    v.description('Schema for a Human-in-the-loop users.'),
  ),
  v.metadata({ ref: 'HITLUser' }),
)

export type HITLUser = v.InferOutput<typeof HITLUserSchema>

export const HITLDetailSchema = v.pipe(
  v.pipe(
    v.object({
      options: v.pipe(v.array(v.string()), v.minLength(1)),
      subject: v.string(),
      body: v.optional(v.union([v.string(), v.null()])),
      defaults: v.optional(v.union([v.array(v.string()), v.null()])),
      multiple: v.optional(v.boolean(), false),
      params: v.optional(v.any()),
      assigned_users: v.optional(v.array(HITLUserSchema)),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      responded_by_user: v.optional(v.union([HITLUserSchema, v.null()])),
      responded_at: v.optional(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.null(),
        ]),
      ),
      chosen_options: v.optional(v.union([v.array(v.string()), v.null()])),
      params_input: v.optional(v.any()),
      response_received: v.optional(v.boolean(), false),
      task_instance: TaskInstanceResponseSchema,
    }),
    v.description('Schema for Human-in-the-loop detail.'),
  ),
  v.metadata({ ref: 'HITLDetail' }),
)

export type HITLDetail = v.InferOutput<typeof HITLDetailSchema>

export const HITLDetailCollectionSchema = v.pipe(
  v.pipe(
    v.object({
      hitl_details: v.array(HITLDetailSchema),
      total_entries: v.pipe(v.number(), v.integer()),
    }),
    v.description('Schema for a collection of Human-in-the-loop details.'),
  ),
  v.metadata({ ref: 'HITLDetailCollection' }),
)

export type HITLDetailCollection = v.InferOutput<typeof HITLDetailCollectionSchema>

export const TaskInstanceHistoryResponseSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      task_id: v.string(),
      dag_id: v.string(),
      dag_run_id: v.string(),
      map_index: v.pipe(v.number(), v.integer()),
      region_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      region_index: v.optional(v.pipe(v.number(), v.integer())),
      loop_iteration: v.optional(v.union([LoopIterationResponseSchema, v.null()])),
      start_date: v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      end_date: v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      duration: v.union([v.number(), v.null()]),
      state: v.union([TaskInstanceStateSchema, v.null()]),
      try_number: v.pipe(v.number(), v.integer()),
      max_tries: v.pipe(v.number(), v.integer()),
      task_display_name: v.string(),
      dag_display_name: v.string(),
      hostname: v.union([v.string(), v.null()]),
      unixname: v.union([v.string(), v.null()]),
      pool: v.string(),
      pool_slots: v.pipe(v.number(), v.integer()),
      queue: v.union([v.string(), v.null()]),
      priority_weight: v.union([v.pipe(v.number(), v.integer()), v.null()]),
      operator: v.union([v.string(), v.null()]),
      operator_name: v.union([v.string(), v.null()]),
      queued_when: v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      scheduled_when: v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      pid: v.union([v.pipe(v.number(), v.integer()), v.null()]),
      executor: v.union([v.string(), v.null()]),
      executor_config: v.string(),
      dag_version: v.union([DagVersionResponseSchema, v.null()]),
      note: v.optional(v.union([v.string(), v.null()])),
      state_reason: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description('The reason this try ended, as recorded by a retry policy.'),
        ),
      ),
      retry_at: v.optional(
        v.pipe(
          v.union([
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.null(),
          ]),
          v.description(
            'When a task instance waiting to be retried becomes due. Only set in the up_for_retry state.',
          ),
        ),
      ),
    }),
    v.description('TaskInstanceHistory serializer for responses.'),
  ),
  v.metadata({ ref: 'TaskInstanceHistoryResponse' }),
)

export type TaskInstanceHistoryResponse = v.InferOutput<typeof TaskInstanceHistoryResponseSchema>

export const HITLDetailHistorySchema = v.pipe(
  v.pipe(
    v.object({
      options: v.pipe(v.array(v.string()), v.minLength(1)),
      subject: v.string(),
      body: v.optional(v.union([v.string(), v.null()])),
      defaults: v.optional(v.union([v.array(v.string()), v.null()])),
      multiple: v.optional(v.boolean(), false),
      params: v.optional(v.any()),
      assigned_users: v.optional(v.array(HITLUserSchema)),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      responded_by_user: v.optional(v.union([HITLUserSchema, v.null()])),
      responded_at: v.optional(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.null(),
        ]),
      ),
      chosen_options: v.optional(v.union([v.array(v.string()), v.null()])),
      params_input: v.optional(v.any()),
      response_received: v.optional(v.boolean(), false),
      task_instance: TaskInstanceHistoryResponseSchema,
    }),
    v.description('Schema for Human-in-the-loop detail history.'),
  ),
  v.metadata({ ref: 'HITLDetailHistory' }),
)

export type HITLDetailHistory = v.InferOutput<typeof HITLDetailHistorySchema>

export const HITLDetailResponseSchema = v.pipe(
  v.pipe(
    v.object({
      responded_by: HITLUserSchema,
      responded_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      chosen_options: v.pipe(v.array(v.string()), v.minLength(1)),
      params_input: v.optional(v.any()),
    }),
    v.description('Response of updating a Human-in-the-loop detail.'),
  ),
  v.metadata({ ref: 'HITLDetailResponse' }),
)

export type HITLDetailResponse = v.InferOutput<typeof HITLDetailResponseSchema>

export const HTTPExceptionResponseSchema = v.pipe(
  v.pipe(
    v.object({ detail: v.union([v.string(), v.any()]) }),
    v.description('HTTPException Model used for error response.'),
  ),
  v.metadata({ ref: 'HTTPExceptionResponse' }),
)

export type HTTPExceptionResponse = v.InferOutput<typeof HTTPExceptionResponseSchema>

export const ValidationErrorSchema = v.pipe(
  v.object({
    loc: v.array(v.union([v.string(), v.pipe(v.number(), v.integer())])),
    msg: v.string(),
    type: v.string(),
    input: v.optional(v.any()),
    ctx: v.optional(v.object({})),
  }),
  v.metadata({ ref: 'ValidationError' }),
)

export type ValidationError = v.InferOutput<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = v.pipe(
  v.partial(v.object({ detail: v.array(ValidationErrorSchema) })),
  v.metadata({ ref: 'HTTPValidationError' }),
)

export type HTTPValidationError = v.InferOutput<typeof HTTPValidationErrorSchema>

export const SchedulerInstanceInfoResponseSchema = v.pipe(
  v.pipe(
    v.object({
      hostname: v.union([v.string(), v.null()]),
      latest_scheduler_heartbeat: v.union([v.string(), v.null()]),
    }),
    v.description('Scheduler instance info serializer for responses.'),
  ),
  v.metadata({ ref: 'SchedulerInstanceInfoResponse' }),
)

export type SchedulerInstanceInfoResponse = v.InferOutput<
  typeof SchedulerInstanceInfoResponseSchema
>

export const SchedulerInfoResponseSchema = v.pipe(
  v.pipe(
    v.object({
      status: v.union([HealthStatusSchema, v.null()]),
      latest_scheduler_heartbeat: v.union([v.string(), v.null()]),
      detailed_status: v.union([DetailedHealthStatusSchema, v.null()]),
      instances: v.optional(v.union([v.array(SchedulerInstanceInfoResponseSchema), v.null()])),
    }),
    v.description('Scheduler info serializer for responses.'),
  ),
  v.metadata({ ref: 'SchedulerInfoResponse' }),
)

export type SchedulerInfoResponse = v.InferOutput<typeof SchedulerInfoResponseSchema>

export const TriggererInstanceInfoResponseSchema = v.pipe(
  v.pipe(
    v.object({
      hostname: v.union([v.string(), v.null()]),
      latest_triggerer_heartbeat: v.union([v.string(), v.null()]),
      team_names: v.array(v.string()),
    }),
    v.description('Triggerer instance info serializer for responses.'),
  ),
  v.metadata({ ref: 'TriggererInstanceInfoResponse' }),
)

export type TriggererInstanceInfoResponse = v.InferOutput<
  typeof TriggererInstanceInfoResponseSchema
>

export const TriggererInfoResponseSchema = v.pipe(
  v.pipe(
    v.object({
      status: v.union([HealthStatusSchema, v.null()]),
      latest_triggerer_heartbeat: v.union([v.string(), v.null()]),
      detailed_status: v.union([DetailedHealthStatusSchema, v.null()]),
      instances: v.optional(v.union([v.array(TriggererInstanceInfoResponseSchema), v.null()])),
    }),
    v.description('Triggerer info serializer for responses.'),
  ),
  v.metadata({ ref: 'TriggererInfoResponse' }),
)

export type TriggererInfoResponse = v.InferOutput<typeof TriggererInfoResponseSchema>

export const HealthInfoResponseSchema = v.pipe(
  v.pipe(
    v.object({
      metadatabase: BaseInfoResponseSchema,
      scheduler: SchedulerInfoResponseSchema,
      triggerer: TriggererInfoResponseSchema,
      dag_processor: v.optional(v.union([DagProcessorInfoResponseSchema, v.null()])),
      executor: v.optional(v.union([ExecutorInfoResponseSchema, v.null()])),
    }),
    v.description('Health serializer for responses.'),
  ),
  v.metadata({ ref: 'HealthInfoResponse' }),
)

export type HealthInfoResponse = v.InferOutput<typeof HealthInfoResponseSchema>

export const ImportErrorResponseSchema = v.pipe(
  v.pipe(
    v.object({
      import_error_id: v.pipe(v.number(), v.integer()),
      timestamp: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      filename: v.string(),
      source_reference: v.union([v.string(), v.null()]),
      bundle_name: v.union([v.string(), v.null()]),
      stack_trace: v.string(),
      file_token: v.pipe(
        v.string(),
        v.description('Return a signed token identifying the file, used to request its reparse.'),
        v.metadata({ readOnly: true }),
      ),
    }),
    v.description('Import Error Response.'),
  ),
  v.metadata({ ref: 'ImportErrorResponse' }),
)

export type ImportErrorResponse = v.InferOutput<typeof ImportErrorResponseSchema>

export const ImportErrorCollectionResponseSchema = v.pipe(
  v.pipe(
    v.object({
      import_errors: v.array(ImportErrorResponseSchema),
      total_entries: v.pipe(v.number(), v.integer()),
    }),
    v.description('Import Error Collection Response.'),
  ),
  v.metadata({ ref: 'ImportErrorCollectionResponse' }),
)

export type ImportErrorCollectionResponse = v.InferOutput<
  typeof ImportErrorCollectionResponseSchema
>

export const JobCollectionResponseSchema = v.pipe(
  v.pipe(
    v.object({ jobs: v.array(JobResponseSchema), total_entries: v.pipe(v.number(), v.integer()) }),
    v.description('Job Collection Response.'),
  ),
  v.metadata({ ref: 'JobCollectionResponse' }),
)

export type JobCollectionResponse = v.InferOutput<typeof JobCollectionResponseSchema>

export const MaterializeAssetBodySchema = v.pipe(
  v.pipe(
    v.strictObject({
      dag_run_id: v.optional(v.union([v.string(), v.null()])),
      data_interval_start: v.optional(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.null(),
        ]),
      ),
      data_interval_end: v.optional(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.null(),
        ]),
      ),
      logical_date: v.optional(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.null(),
        ]),
      ),
      run_after: v.optional(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.null(),
        ]),
      ),
      conf: v.optional(v.union([v.any(), v.null()])),
      note: v.optional(v.union([v.string(), v.null()])),
      partition_key: v.optional(v.union([v.string(), v.null()])),
      bundle_version: v.optional(v.union([v.string(), v.null()])),
      drain_dag: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Drain the Dag together with this run. Draining changes the whole Dag: unfinished runs can start or resume except those held by paused backfills. No scheduled runs are created, and the Dag pauses once all unfinished runs finish. Paused backfills must be resumed for draining to complete. Requires the same permission as pausing the Dag.',
        ),
      ),
    }),
    v.description('Materialize asset request.'),
  ),
  v.metadata({ ref: 'MaterializeAssetBody' }),
)

export type MaterializeAssetBody = v.InferOutput<typeof MaterializeAssetBodySchema>

export const PatchTaskInstanceBodySchema = v.pipe(
  v.pipe(
    v.strictObject({
      new_state: v.optional(v.union([TaskInstanceStateSchema, v.null()])),
      region_id: v.optional(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.null(),
        ]),
      ),
      region_index: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
      note: v.optional(v.union([v.pipe(v.string(), v.maxCodePoints(1000)), v.null()])),
      include_upstream: v.optional(v.boolean(), false),
      include_downstream: v.optional(v.boolean(), false),
      include_future: v.optional(v.boolean(), false),
      include_past: v.optional(v.boolean(), false),
    }),
    v.description('Request body for patching task instance state.'),
  ),
  v.metadata({ ref: 'PatchTaskInstanceBody' }),
)

export type PatchTaskInstanceBody = v.InferOutput<typeof PatchTaskInstanceBodySchema>

export const ReactAppResponseSchema = v.pipe(
  v.pipe(
    v.looseObject({
      name: v.string(),
      icon: v.optional(v.union([v.string(), v.null()])),
      icon_dark_mode: v.optional(v.union([v.string(), v.null()])),
      url_route: v.optional(v.union([v.string(), v.null()])),
      category: v.optional(v.union([v.string(), v.null()])),
      nav_top_level: v.optional(v.union([v.boolean(), v.null()]), false),
      applies_to: v.optional(v.union([PluginAppliesToResponseSchema, v.null()])),
      show_icon_with_label: v.optional(v.union([v.boolean(), v.null()]), false),
      bundle_url: v.string(),
      destination: v.optional(
        v.picklist([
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
        ]),
        'nav',
      ),
    }),
    v.description('Serializer for React App Plugin responses.'),
  ),
  v.metadata({ ref: 'ReactAppResponse' }),
)

export type ReactAppResponse = v.InferOutput<typeof ReactAppResponseSchema>

export const PluginLinkActionResponseSchema = v.pipe(
  v.pipe(
    v.looseObject({
      name: v.string(),
      destination: v.picklist(['dag', 'dag_run', 'task_instance']),
      icon: v.optional(v.union([v.string(), v.null()])),
      icon_dark_mode: v.optional(v.union([v.string(), v.null()])),
      applies_to: v.optional(v.union([PluginAppliesToResponseSchema, v.null()])),
      action_type: v.literal('link'),
      href: v.string(),
    }),
    v.description('Serializer for a UI action that opens a URL.'),
  ),
  v.metadata({ ref: 'PluginLinkActionResponse' }),
)

export type PluginLinkActionResponse = v.InferOutput<typeof PluginLinkActionResponseSchema>

export const PluginReactActionResponseSchema = v.pipe(
  v.pipe(
    v.looseObject({
      name: v.string(),
      destination: v.picklist(['dag', 'dag_run', 'task_instance']),
      icon: v.optional(v.union([v.string(), v.null()])),
      icon_dark_mode: v.optional(v.union([v.string(), v.null()])),
      applies_to: v.optional(v.union([PluginAppliesToResponseSchema, v.null()])),
      action_type: v.literal('react'),
      bundle_url: v.string(),
    }),
    v.description('Serializer for a UI action that mounts a React component behind a button.'),
  ),
  v.metadata({ ref: 'PluginReactActionResponse' }),
)

export type PluginReactActionResponse = v.InferOutput<typeof PluginReactActionResponseSchema>

export const PluginResponseSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.string(),
      team_name: v.optional(v.union([v.string(), v.null()])),
      macros: v.array(v.string()),
      flask_blueprints: v.array(v.string()),
      fastapi_apps: v.array(FastAPIAppResponseSchema),
      fastapi_root_middlewares: v.array(FastAPIRootMiddlewareResponseSchema),
      external_views: v.pipe(
        v.array(ExternalViewResponseSchema),
        v.description(
          "Aggregate all external views. Both 'external_views' and 'appbuilder_menu_items' are included here.",
        ),
      ),
      react_apps: v.array(ReactAppResponseSchema),
      ui_actions: v.optional(
        v.pipe(
          v.array(
            v.union([
              v.intersect([
                PluginLinkActionResponseSchema,
                v.object({ action_type: v.literal('link') }),
              ]),
              v.intersect([
                PluginReactActionResponseSchema,
                v.object({ action_type: v.literal('react') }),
              ]),
            ]),
          ),
          v.description(
            'User-defined actions rendered on Dag, Dag Run, and Task Instance table rows and header cards.',
          ),
        ),
      ),
      appbuilder_views: v.array(AppBuilderViewResponseSchema),
      appbuilder_menu_items: v.pipe(
        v.array(AppBuilderMenuItemResponseSchema),
        v.metadata({ deprecated: true }),
      ),
      global_operator_extra_links: v.array(v.string()),
      operator_extra_links: v.array(v.string()),
      source: v.string(),
      listeners: v.array(v.string()),
      timetables: v.array(v.string()),
    }),
    v.description('Plugin serializer.'),
  ),
  v.metadata({ ref: 'PluginResponse' }),
)

export type PluginResponse = v.InferOutput<typeof PluginResponseSchema>

export const PluginCollectionResponseSchema = v.pipe(
  v.pipe(
    v.object({
      plugins: v.array(PluginResponseSchema),
      total_entries: v.pipe(v.number(), v.integer()),
    }),
    v.description('Plugin Collection serializer.'),
  ),
  v.metadata({ ref: 'PluginCollectionResponse' }),
)

export type PluginCollectionResponse = v.InferOutput<typeof PluginCollectionResponseSchema>

export const PluginImportErrorResponseSchema = v.pipe(
  v.pipe(
    v.object({ source: v.string(), error: v.string() }),
    v.description('Plugin Import Error serializer for responses.'),
  ),
  v.metadata({ ref: 'PluginImportErrorResponse' }),
)

export type PluginImportErrorResponse = v.InferOutput<typeof PluginImportErrorResponseSchema>

export const PluginImportErrorCollectionResponseSchema = v.pipe(
  v.pipe(
    v.object({
      import_errors: v.array(PluginImportErrorResponseSchema),
      total_entries: v.pipe(v.number(), v.integer()),
    }),
    v.description('Plugin Import Error Collection serializer.'),
  ),
  v.metadata({ ref: 'PluginImportErrorCollectionResponse' }),
)

export type PluginImportErrorCollectionResponse = v.InferOutput<
  typeof PluginImportErrorCollectionResponseSchema
>

export const PoolResponseSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.string(),
      slots: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-1)),
        v.description('Number of slots. Use -1 for unlimited.'),
      ),
      description: v.optional(v.union([v.string(), v.null()])),
      include_deferred: v.boolean(),
      occupied_slots: v.pipe(v.number(), v.integer()),
      running_slots: v.pipe(v.number(), v.integer()),
      queued_slots: v.pipe(v.number(), v.integer()),
      scheduled_slots: v.pipe(v.number(), v.integer()),
      open_slots: v.pipe(v.number(), v.integer()),
      deferred_slots: v.pipe(v.number(), v.integer()),
      team_name: v.union([v.string(), v.null()]),
    }),
    v.description('Pool serializer for responses.'),
  ),
  v.metadata({ ref: 'PoolResponse' }),
)

export type PoolResponse = v.InferOutput<typeof PoolResponseSchema>

export const PoolCollectionResponseSchema = v.pipe(
  v.pipe(
    v.object({
      pools: v.array(PoolResponseSchema),
      total_entries: v.pipe(v.number(), v.integer()),
    }),
    v.description('Pool Collection serializer for responses.'),
  ),
  v.metadata({ ref: 'PoolCollectionResponse' }),
)

export type PoolCollectionResponse = v.InferOutput<typeof PoolCollectionResponseSchema>

export const PoolPatchBodySchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        pool: v.union([v.string(), v.null()]),
        slots: v.union([
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-1)),
            v.description('Number of slots. Use -1 for unlimited.'),
          ),
          v.null(),
        ]),
        description: v.union([v.string(), v.null()]),
        include_deferred: v.union([v.boolean(), v.null()]),
        team_name: v.union([v.pipe(v.string(), v.maxCodePoints(50)), v.null()]),
      }),
    ),
    v.description('Pool serializer for patch bodies.'),
  ),
  v.metadata({ ref: 'PoolPatchBody' }),
)

export type PoolPatchBody = v.InferOutput<typeof PoolPatchBodySchema>

export const ProviderAssetUriInfoSchema = v.pipe(
  v.pipe(
    v.object({
      schemes: v.array(v.string()),
      handler: v.optional(v.union([v.string(), v.null()])),
      factory: v.optional(v.union([v.string(), v.null()])),
      to_openlineage_converter: v.optional(v.union([v.string(), v.null()])),
    }),
    v.description('Asset URI scheme handling provided by a provider.'),
  ),
  v.metadata({ ref: 'ProviderAssetUriInfo' }),
)

export type ProviderAssetUriInfo = v.InferOutput<typeof ProviderAssetUriInfoSchema>

export const ProviderResponseSchema = v.pipe(
  v.pipe(
    v.object({
      package_name: v.string(),
      description: v.string(),
      version: v.string(),
      documentation_url: v.union([v.string(), v.null()]),
    }),
    v.description('Provider serializer for responses.'),
  ),
  v.metadata({ ref: 'ProviderResponse' }),
)

export type ProviderResponse = v.InferOutput<typeof ProviderResponseSchema>

export const ProviderCollectionResponseSchema = v.pipe(
  v.pipe(
    v.object({
      providers: v.array(ProviderResponseSchema),
      total_entries: v.pipe(v.number(), v.integer()),
    }),
    v.description('Provider Collection serializer for responses.'),
  ),
  v.metadata({ ref: 'ProviderCollectionResponse' }),
)

export type ProviderCollectionResponse = v.InferOutput<typeof ProviderCollectionResponseSchema>

export const ProviderConfigOptionInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        description: v.union([v.string(), v.null()]),
        version_added: v.union([v.string(), v.null()]),
        type: v.union([v.string(), v.null()]),
        example: v.union([v.string(), v.pipe(v.number(), v.integer()), v.number(), v.null()]),
        default: v.union([v.string(), v.pipe(v.number(), v.integer()), v.number(), v.null()]),
        sensitive: v.union([v.boolean(), v.null()]),
        is_template: v.union([v.boolean(), v.null()]),
        see_also: v.union([v.string(), v.null()]),
      }),
    ),
    v.description('Configuration option contributed by a provider.'),
  ),
  v.metadata({ ref: 'ProviderConfigOptionInfo' }),
)

export type ProviderConfigOptionInfo = v.InferOutput<typeof ProviderConfigOptionInfoSchema>

export const ProviderConfigSectionInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        description: v.union([v.string(), v.null()]),
        options: v.record(v.string(), ProviderConfigOptionInfoSchema),
      }),
    ),
    v.description('Configuration section contributed by a provider.'),
  ),
  v.metadata({ ref: 'ProviderConfigSectionInfo' }),
)

export type ProviderConfigSectionInfo = v.InferOutput<typeof ProviderConfigSectionInfoSchema>

export const ProviderConnectionFieldInfoSchema = v.pipe(
  v.pipe(
    v.object({
      label: v.string(),
      description: v.optional(v.union([v.string(), v.null()])),
      schema: v.any(),
    }),
    v.description('Custom connection field a connection type stores in ``Connection.extra``.'),
  ),
  v.metadata({ ref: 'ProviderConnectionFieldInfo' }),
)

export type ProviderConnectionFieldInfo = v.InferOutput<typeof ProviderConnectionFieldInfoSchema>

export const ProviderConnectionUiFieldBehaviourInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        hidden_fields: v.union([v.array(v.string()), v.null()]),
        relabeling: v.union([v.record(v.string(), v.string()), v.null()]),
        placeholders: v.union([v.record(v.string(), v.string()), v.null()]),
      }),
    ),
    v.description(
      'Customizations a connection type applies to the standard connection form fields.',
    ),
  ),
  v.metadata({ ref: 'ProviderConnectionUiFieldBehaviourInfo' }),
)

export type ProviderConnectionUiFieldBehaviourInfo = v.InferOutput<
  typeof ProviderConnectionUiFieldBehaviourInfoSchema
>

export const ProviderConnectionTypeInfoSchema = v.pipe(
  v.pipe(
    v.object({
      connection_type: v.string(),
      hook_class_name: v.string(),
      hook_name: v.optional(v.union([v.string(), v.null()])),
      ui_field_behaviour: v.optional(
        v.union([ProviderConnectionUiFieldBehaviourInfoSchema, v.null()]),
      ),
      conn_fields: v.optional(
        v.union([v.record(v.string(), ProviderConnectionFieldInfoSchema), v.null()]),
      ),
      external_services: v.optional(v.union([v.array(v.string()), v.null()])),
    }),
    v.description('Connection type provided by a provider.'),
  ),
  v.metadata({ ref: 'ProviderConnectionTypeInfo' }),
)

export type ProviderConnectionTypeInfo = v.InferOutput<typeof ProviderConnectionTypeInfoSchema>

export const ProviderIntegrationInfoSchema = v.pipe(
  v.pipe(
    v.object({
      integration_name: v.string(),
      external_doc_url: v.optional(v.union([v.string(), v.null()])),
      how_to_guide: v.optional(v.union([v.array(v.string()), v.null()])),
      logo: v.optional(v.union([v.string(), v.null()])),
      tags: v.optional(v.union([v.array(v.string()), v.null()])),
    }),
    v.description('Integration provided by a provider.'),
  ),
  v.metadata({ ref: 'ProviderIntegrationInfo' }),
)

export type ProviderIntegrationInfo = v.InferOutput<typeof ProviderIntegrationInfoSchema>

export const ProviderIntegrationModulesInfoSchema = v.pipe(
  v.pipe(
    v.object({ integration_name: v.string(), python_modules: v.array(v.string()) }),
    v.description('Python modules an integration contributes for one kind of functionality.'),
  ),
  v.metadata({ ref: 'ProviderIntegrationModulesInfo' }),
)

export type ProviderIntegrationModulesInfo = v.InferOutput<
  typeof ProviderIntegrationModulesInfoSchema
>

export const ProviderDialectInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dialect_type: v.union([v.string(), v.null()]),
        dialect_class_name: v.union([v.string(), v.null()]),
      }),
    ),
    v.description('SQL dialect provided by a provider.'),
  ),
  v.metadata({ ref: 'ProviderDialectInfo' }),
)

export type ProviderDialectInfo = v.InferOutput<typeof ProviderDialectInfoSchema>

export const ProviderObjectStorageProviderInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        storage_type: v.union([v.string(), v.null()]),
        provider_class_name: v.union([v.string(), v.null()]),
      }),
    ),
    v.description('DataFusion object storage provider provided by a provider.'),
  ),
  v.metadata({ ref: 'ProviderObjectStorageProviderInfo' }),
)

export type ProviderObjectStorageProviderInfo = v.InferOutput<
  typeof ProviderObjectStorageProviderInfoSchema
>

export const ProviderTransferInfoSchema = v.pipe(
  v.pipe(
    v.object({
      source_integration_name: v.string(),
      target_integration_name: v.string(),
      python_module: v.string(),
      how_to_guide: v.optional(v.union([v.string(), v.null()])),
    }),
    v.description('Transfer operator provided by a provider.'),
  ),
  v.metadata({ ref: 'ProviderTransferInfo' }),
)

export type ProviderTransferInfo = v.InferOutput<typeof ProviderTransferInfoSchema>

export const ProviderRemoteLoggingInfoSchema = v.pipe(
  v.pipe(
    v.object({ classpath: v.string(), scheme: v.string() }),
    v.description('Remote logging IO handler provided by a provider.'),
  ),
  v.metadata({ ref: 'ProviderRemoteLoggingInfo' }),
)

export type ProviderRemoteLoggingInfo = v.InferOutput<typeof ProviderRemoteLoggingInfoSchema>

export const ProviderTaskDecoratorInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.union([v.string(), v.null()]),
        class_name: v.union([v.string(), v.null()]),
      }),
    ),
    v.description('TaskFlow decorator provided by a provider.'),
  ),
  v.metadata({ ref: 'ProviderTaskDecoratorInfo' }),
)

export type ProviderTaskDecoratorInfo = v.InferOutput<typeof ProviderTaskDecoratorInfoSchema>

export const ProviderPluginInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.union([v.string(), v.null()]),
        plugin_class: v.union([v.string(), v.null()]),
      }),
    ),
    v.description('Plugin provided by a provider.'),
  ),
  v.metadata({ ref: 'ProviderPluginInfo' }),
)

export type ProviderPluginInfo = v.InferOutput<typeof ProviderPluginInfoSchema>

export const ProviderInfoResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        package_name: v.union([v.string(), v.null()]),
        name: v.union([v.string(), v.null()]),
        description: v.union([v.string(), v.null()]),
        documentation_url: v.union([v.string(), v.null()]),
        filesystems: v.union([v.array(v.string()), v.null()]),
        integrations: v.union([v.array(ProviderIntegrationInfoSchema), v.null()]),
        operators: v.union([v.array(ProviderIntegrationModulesInfoSchema), v.null()]),
        sensors: v.union([v.array(ProviderIntegrationModulesInfoSchema), v.null()]),
        hooks: v.union([v.array(ProviderIntegrationModulesInfoSchema), v.null()]),
        triggers: v.union([v.array(ProviderIntegrationModulesInfoSchema), v.null()]),
        bundles: v.union([v.array(ProviderIntegrationModulesInfoSchema), v.null()]),
        asset_uris: v.union([v.array(ProviderAssetUriInfoSchema), v.null()]),
        dialects: v.union([v.array(ProviderDialectInfoSchema), v.null()]),
        object_storage_providers: v.union([
          v.array(ProviderObjectStorageProviderInfoSchema),
          v.null(),
        ]),
        transfers: v.union([v.array(ProviderTransferInfoSchema), v.null()]),
        connection_types: v.union([v.array(ProviderConnectionTypeInfoSchema), v.null()]),
        extra_links: v.union([v.array(v.string()), v.null()]),
        secrets_backends: v.union([v.array(v.string()), v.null()]),
        email_backends: v.union([v.array(v.string()), v.null()]),
        logging: v.union([v.array(v.string()), v.null()]),
        remote_logging: v.union([v.array(ProviderRemoteLoggingInfoSchema), v.null()]),
        auth_backends: v.union([v.array(v.string()), v.null()]),
        auth_managers: v.union([v.array(v.string()), v.null()]),
        notifications: v.union([v.array(v.string()), v.null()]),
        executors: v.union([v.array(v.string()), v.null()]),
        db_managers: v.union([v.array(v.string()), v.null()]),
        cli: v.union([v.array(v.string()), v.null()]),
        config: v.union([v.record(v.string(), ProviderConfigSectionInfoSchema), v.null()]),
        task_decorators: v.union([v.array(ProviderTaskDecoratorInfoSchema), v.null()]),
        plugins: v.union([v.array(ProviderPluginInfoSchema), v.null()]),
        queues: v.union([v.array(v.string()), v.null()]),
      }),
    ),
    v.description('Typed provider metadata (from ``provider.yaml``) exposed by the API.'),
  ),
  v.metadata({ ref: 'ProviderInfoResponse' }),
)

export type ProviderInfoResponse = v.InferOutput<typeof ProviderInfoResponseSchema>

export const ProviderDetailsResponseSchema = v.pipe(
  v.pipe(
    v.object({
      package_name: v.string(),
      description: v.string(),
      version: v.string(),
      documentation_url: v.union([v.string(), v.null()]),
      provider_info: ProviderInfoResponseSchema,
    }),
    v.description('Detailed provider serializer for responses.'),
  ),
  v.metadata({ ref: 'ProviderDetailsResponse' }),
)

export type ProviderDetailsResponse = v.InferOutput<typeof ProviderDetailsResponseSchema>

export const QueuedEventResponseSchema = v.pipe(
  v.pipe(
    v.object({
      dag_id: v.string(),
      asset_id: v.pipe(v.number(), v.integer()),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      dag_display_name: v.string(),
    }),
    v.description('Queued Event serializer for responses..'),
  ),
  v.metadata({ ref: 'QueuedEventResponse' }),
)

export type QueuedEventResponse = v.InferOutput<typeof QueuedEventResponseSchema>

export const QueuedEventCollectionResponseSchema = v.pipe(
  v.pipe(
    v.object({
      queued_events: v.array(QueuedEventResponseSchema),
      total_entries: v.pipe(v.number(), v.integer()),
    }),
    v.description('Queued Event Collection serializer for responses.'),
  ),
  v.metadata({ ref: 'QueuedEventCollectionResponse' }),
)

export type QueuedEventCollectionResponse = v.InferOutput<
  typeof QueuedEventCollectionResponseSchema
>

export const StructuredLogMessageSchema = v.pipe(
  v.pipe(
    v.looseObject({
      timestamp: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      event: v.string(),
    }),
    v.description('An individual log message.'),
  ),
  v.metadata({ ref: 'StructuredLogMessage' }),
)

export type StructuredLogMessage = v.InferOutput<typeof StructuredLogMessageSchema>

export const TimeDeltaSchema = v.pipe(
  v.pipe(
    v.object({
      __type: v.optional(v.string(), 'TimeDelta'),
      days: v.pipe(v.number(), v.integer()),
      seconds: v.pipe(v.number(), v.integer()),
      microseconds: v.pipe(v.number(), v.integer()),
    }),
    v.description('TimeDelta can be used to interact with datetime.timedelta objects.'),
  ),
  v.metadata({ ref: 'TimeDelta' }),
)

export type TimeDelta = v.InferOutput<typeof TimeDeltaSchema>

export const TaskResponseSchema = v.pipe(
  v.pipe(
    v.object({
      task_id: v.union([v.string(), v.null()]),
      task_display_name: v.union([v.string(), v.null()]),
      owner: v.union([v.string(), v.null()]),
      start_date: v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      end_date: v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      trigger_rule: v.union([v.string(), v.null()]),
      depends_on_past: v.boolean(),
      wait_for_downstream: v.boolean(),
      retries: v.union([v.number(), v.null()]),
      queue: v.union([v.string(), v.null()]),
      pool: v.union([v.string(), v.null()]),
      pool_slots: v.union([v.number(), v.null()]),
      execution_timeout: v.union([TimeDeltaSchema, v.null()]),
      retry_delay: v.union([TimeDeltaSchema, v.null()]),
      retry_exponential_backoff: v.number(),
      priority_weight: v.union([v.number(), v.null()]),
      weight_rule: v.union([v.string(), v.null()]),
      ui_color: v.union([v.string(), v.null()]),
      ui_fgcolor: v.union([v.string(), v.null()]),
      template_fields: v.union([v.array(v.string()), v.null()]),
      downstream_task_ids: v.union([v.array(v.string()), v.null()]),
      doc_md: v.union([v.string(), v.null()]),
      operator_name: v.union([v.string(), v.null()]),
      params: v.union([v.any(), v.null()]),
      class_ref: v.union([v.any(), v.null()]),
      is_mapped: v.union([v.boolean(), v.null()]),
      extra_links: v.pipe(
        v.array(v.string()),
        v.description('Extract and return extra_links.'),
        v.metadata({ readOnly: true }),
      ),
    }),
    v.description('Task serializer for responses.'),
  ),
  v.metadata({ ref: 'TaskResponse' }),
)

export type TaskResponse = v.InferOutput<typeof TaskResponseSchema>

export const TaskCollectionResponseSchema = v.pipe(
  v.pipe(
    v.object({
      tasks: v.array(TaskResponseSchema),
      total_entries: v.pipe(v.number(), v.integer()),
    }),
    v.description('Task collection serializer for responses.'),
  ),
  v.metadata({ ref: 'TaskCollectionResponse' }),
)

export type TaskCollectionResponse = v.InferOutput<typeof TaskCollectionResponseSchema>

export const TaskDependencyResponseSchema = v.pipe(
  v.pipe(
    v.object({ name: v.string(), reason: v.string() }),
    v.description('Task Dependency serializer for responses.'),
  ),
  v.metadata({ ref: 'TaskDependencyResponse' }),
)

export type TaskDependencyResponse = v.InferOutput<typeof TaskDependencyResponseSchema>

export const TaskDependencyCollectionResponseSchema = v.pipe(
  v.pipe(
    v.object({ dependencies: v.array(TaskDependencyResponseSchema) }),
    v.description('Task scheduling dependencies collection serializer for responses.'),
  ),
  v.metadata({ ref: 'TaskDependencyCollectionResponse' }),
)

export type TaskDependencyCollectionResponse = v.InferOutput<
  typeof TaskDependencyCollectionResponseSchema
>

export const TaskInstanceCollectionResponseSchema = v.pipe(
  v.pipe(
    v.object({
      task_instances: v.array(TaskInstanceResponseSchema),
      total_entries: v.optional(
        v.pipe(
          v.union([v.pipe(v.number(), v.integer()), v.null()]),
          v.description(
            'Number of matching items. For offset pagination this is the exact total. For cursor pagination it is capped at ``total_entries_limit``; a value equal to that limit means at least that many items match.',
          ),
        ),
      ),
      total_entries_limit: v.optional(
        v.pipe(
          v.union([v.pipe(v.number(), v.integer()), v.null()]),
          v.description(
            'Cap applied to ``total_entries`` under cursor pagination. ``null`` for offset pagination, where ``total_entries`` is exact.',
          ),
        ),
      ),
      next_cursor: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            'Token pointing to the next page. Populated for cursor pagination, ``null`` when using offset pagination or when there is no next page.',
          ),
        ),
      ),
      previous_cursor: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            'Token pointing to the previous page. Populated for cursor pagination, ``null`` when using offset pagination or when on the first page.',
          ),
        ),
      ),
    }),
    v.description(
      'Task instance collection response supporting both offset and cursor pagination.\n\nA single flat model is used instead of a discriminated union\n(``Annotated[Offset | Cursor, Field(discriminator=...)]``) because\nthe OpenAPI ``oneOf`` + ``discriminator`` construct is not handled\ncorrectly by ``@hey-api/openapi-ts`` / ``@7nohe/openapi-react-query-codegen``:\nreturn types degrade to ``unknown`` in JSDoc and can produce\nincorrect TypeScript types (see hey-api/openapi-ts#1613, #3270).',
    ),
  ),
  v.metadata({ ref: 'TaskInstanceCollectionResponse' }),
)

export type TaskInstanceCollectionResponse = v.InferOutput<
  typeof TaskInstanceCollectionResponseSchema
>

export const TaskInstanceHistoryCollectionResponseSchema = v.pipe(
  v.pipe(
    v.object({
      task_instances: v.array(TaskInstanceHistoryResponseSchema),
      total_entries: v.pipe(v.number(), v.integer()),
    }),
    v.description('TaskInstanceHistory Collection serializer for responses.'),
  ),
  v.metadata({ ref: 'TaskInstanceHistoryCollectionResponse' }),
)

export type TaskInstanceHistoryCollectionResponse = v.InferOutput<
  typeof TaskInstanceHistoryCollectionResponseSchema
>

export const TaskInstancesBatchBodySchema = v.pipe(
  v.pipe(
    v.strictObject({
      dag_ids: v.optional(v.union([v.array(v.string()), v.null()])),
      dag_run_ids: v.optional(v.union([v.array(v.string()), v.null()])),
      task_ids: v.optional(v.union([v.array(v.string()), v.null()])),
      state: v.optional(v.union([v.array(v.union([TaskInstanceStateSchema, v.null()])), v.null()])),
      run_after_gte: v.optional(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.null(),
        ]),
      ),
      run_after_gt: v.optional(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.null(),
        ]),
      ),
      run_after_lte: v.optional(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.null(),
        ]),
      ),
      run_after_lt: v.optional(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.null(),
        ]),
      ),
      logical_date_gte: v.optional(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.null(),
        ]),
      ),
      logical_date_gt: v.optional(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.null(),
        ]),
      ),
      logical_date_lte: v.optional(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.null(),
        ]),
      ),
      logical_date_lt: v.optional(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.null(),
        ]),
      ),
      start_date_gte: v.optional(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.null(),
        ]),
      ),
      start_date_gt: v.optional(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.null(),
        ]),
      ),
      start_date_lte: v.optional(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.null(),
        ]),
      ),
      start_date_lt: v.optional(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.null(),
        ]),
      ),
      end_date_gte: v.optional(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.null(),
        ]),
      ),
      end_date_gt: v.optional(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.null(),
        ]),
      ),
      end_date_lte: v.optional(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.null(),
        ]),
      ),
      end_date_lt: v.optional(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.null(),
        ]),
      ),
      duration_gte: v.optional(v.union([v.number(), v.null()])),
      duration_gt: v.optional(v.union([v.number(), v.null()])),
      duration_lte: v.optional(v.union([v.number(), v.null()])),
      duration_lt: v.optional(v.union([v.number(), v.null()])),
      pool: v.optional(v.union([v.array(v.string()), v.null()])),
      queue: v.optional(v.union([v.array(v.string()), v.null()])),
      executor: v.optional(v.union([v.array(v.string()), v.null()])),
      page_offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
      page_limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 100),
      order_by: v.optional(v.union([v.string(), v.null()])),
    }),
    v.description('Task Instance body for get batch.'),
  ),
  v.metadata({ ref: 'TaskInstancesBatchBody' }),
)

export type TaskInstancesBatchBody = v.InferOutput<typeof TaskInstancesBatchBodySchema>

export const TaskInstancesLogResponseSchema = v.pipe(
  v.pipe(
    v.object({
      content: v.union([v.array(StructuredLogMessageSchema), v.array(v.string())]),
      continuation_token: v.union([v.string(), v.null()]),
    }),
    v.description('Log serializer for responses.'),
  ),
  v.metadata({ ref: 'TaskInstancesLogResponse' }),
)

export type TaskInstancesLogResponse = v.InferOutput<typeof TaskInstancesLogResponseSchema>

export const TaskStateStoreBodySchema = v.pipe(
  v.pipe(
    v.strictObject({
      value: JsonValueSchema,
      expires_at: v.optional(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.literal('default'),
          v.null(),
        ]),
        'default',
      ),
    }),
    v.description(
      'Request body for setting a task state store value.\n\n``expires_at`` controls expiry:\n\n- ``"default"``: apply the configured ``[state_store] default_retention_days``.\n- ``null``: never expire.\n- aware datetime: expire at that time.',
    ),
  ),
  v.metadata({ ref: 'TaskStateStoreBody' }),
)

export type TaskStateStoreBody = v.InferOutput<typeof TaskStateStoreBodySchema>

export const TaskStateStoreResponseSchema = v.pipe(
  v.pipe(
    v.object({
      key: v.string(),
      value: JsonValueSchema,
      updated_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      expires_at: v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
    }),
    v.description('A single task state store key/value pair with metadata.'),
  ),
  v.metadata({ ref: 'TaskStateStoreResponse' }),
)

export type TaskStateStoreResponse = v.InferOutput<typeof TaskStateStoreResponseSchema>

export const TaskStateStoreCollectionResponseSchema = v.pipe(
  v.pipe(
    v.object({
      task_state_store: v.array(TaskStateStoreResponseSchema),
      total_entries: v.pipe(v.number(), v.integer()),
    }),
    v.description('All task state store entries for a task instance.'),
  ),
  v.metadata({ ref: 'TaskStateStoreCollectionResponse' }),
)

export type TaskStateStoreCollectionResponse = v.InferOutput<
  typeof TaskStateStoreCollectionResponseSchema
>

export const TaskStateStorePatchBodySchema = v.pipe(
  v.pipe(
    v.strictObject({ value: JsonValueSchema }),
    v.description('Request body for patching only the value of an existing task state store key.'),
  ),
  v.metadata({ ref: 'TaskStateStorePatchBody' }),
)

export type TaskStateStorePatchBody = v.InferOutput<typeof TaskStateStorePatchBodySchema>

export const TriggerAssetWatcherReferenceResponseSchema = v.pipe(
  v.pipe(
    v.object({
      asset_id: v.pipe(v.number(), v.integer()),
      asset_name: v.string(),
      asset_uri: v.string(),
      watcher_name: v.string(),
      scheduled_dag_ids: v.pipe(
        v.array(v.string()),
        v.description(
          "The Dags scheduled on the asset (directly or by an asset name or URI reference), which the watcher's events run; only those the caller can read.",
        ),
      ),
    }),
    v.description('An asset watcher a trigger serves.'),
  ),
  v.metadata({ ref: 'TriggerAssetWatcherReferenceResponse' }),
)

export type TriggerAssetWatcherReferenceResponse = v.InferOutput<
  typeof TriggerAssetWatcherReferenceResponseSchema
>

export const TriggerCallbackReferenceResponseSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.string(),
      dag_id: v.union([v.string(), v.null()]),
      dag_run_id: v.union([v.string(), v.null()]),
      state: v.union([CallbackStateSchema, v.null()]),
    }),
    v.description('The callback a trigger runs.'),
  ),
  v.metadata({ ref: 'TriggerCallbackReferenceResponse' }),
)

export type TriggerCallbackReferenceResponse = v.InferOutput<
  typeof TriggerCallbackReferenceResponseSchema
>

export const TriggerKindSchema = v.pipe(
  v.pipe(
    v.picklist(['task', 'callback', 'asset_watcher']),
    v.description(
      'What a trigger runs for, worked out from what it is used by rather than stored.',
    ),
  ),
  v.metadata({ ref: 'TriggerKind' }),
)

export type TriggerKind = v.InferOutput<typeof TriggerKindSchema>

export const TriggerTaskInstanceReferenceResponseSchema = v.pipe(
  v.pipe(
    v.object({
      dag_id: v.string(),
      dag_run_id: v.string(),
      task_id: v.string(),
      map_index: v.pipe(v.number(), v.integer()),
      try_number: v.pipe(v.number(), v.integer()),
      state: v.union([TaskInstanceStateSchema, v.null()]),
    }),
    v.description('The task instance a trigger runs for.'),
  ),
  v.metadata({ ref: 'TriggerTaskInstanceReferenceResponse' }),
)

export type TriggerTaskInstanceReferenceResponse = v.InferOutput<
  typeof TriggerTaskInstanceReferenceResponseSchema
>

export const TriggerDetailResponseSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(v.number(), v.integer()),
      kind: v.pipe(
        TriggerKindSchema,
        v.description(
          'What the trigger runs for: a deferred `task`, a `callback` or an `asset_watcher`.',
        ),
      ),
      classpath: v.string(),
      created_date: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      queue: v.union([v.string(), v.null()]),
      team_name: v.union([v.string(), v.null()]),
      status: v.pipe(
        TriggerStatusSchema,
        v.description(
          '`pending`: not picked up by a triggerer yet. `running`: on a live triggerer and not failed since it last recovered. `failing`: on a live triggerer and failed since it last recovered, that is `consecutive_failures` is above 0; it recovers when it fires an event or stays up for two minutes. `orphaned`: its triggerer stopped sending heartbeats; another triggerer will take it.',
        ),
      ),
      triggerer_hostname: v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Host of the triggerer the trigger is assigned to; whether it is alive is the `orphaned` status.',
        ),
      ),
      consecutive_failures: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Failures since the trigger last recovered.'),
      ),
      first_failed_at: v.pipe(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.null(),
        ]),
        v.description('When the current run of failures started.'),
      ),
      last_failed_at: v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      last_error: v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          "Exception type and message of the last failure, with secrets masked. It is kept after a recovery; the traceback is in the trigger's logs.",
        ),
      ),
      last_event_at: v.pipe(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.null(),
        ]),
        v.description('When the trigger last fired an event.'),
      ),
      dag_id: v.pipe(
        v.union([v.string(), v.null()]),
        v.description('The Dag of the task instance or callback the trigger runs for.'),
      ),
      task_instance: v.union([TriggerTaskInstanceReferenceResponseSchema, v.null()]),
      callback: v.union([TriggerCallbackReferenceResponseSchema, v.null()]),
      asset_watchers: v.pipe(
        v.array(TriggerAssetWatcherReferenceResponseSchema),
        v.description('The watchers the trigger serves, on the assets the caller can read.'),
      ),
    }),
    v.description('A trigger, who it runs for, and how it is doing; never its kwargs.'),
  ),
  v.metadata({ ref: 'TriggerDetailResponse' }),
)

export type TriggerDetailResponse = v.InferOutput<typeof TriggerDetailResponseSchema>

export const TriggerCollectionResponseSchema = v.pipe(
  v.pipe(
    v.object({
      triggers: v.array(TriggerDetailResponseSchema),
      total_entries: v.pipe(v.number(), v.integer()),
    }),
    v.description('Trigger collection response.'),
  ),
  v.metadata({ ref: 'TriggerCollectionResponse' }),
)

export type TriggerCollectionResponse = v.InferOutput<typeof TriggerCollectionResponseSchema>

export const TriggerDAGRunPostBodySchema = v.pipe(
  v.pipe(
    v.strictObject({
      dag_run_id: v.optional(v.union([v.string(), v.null()])),
      data_interval_start: v.optional(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.null(),
        ]),
      ),
      data_interval_end: v.optional(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.null(),
        ]),
      ),
      logical_date: v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      run_after: v.optional(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.null(),
        ]),
      ),
      conf: v.optional(v.union([v.any(), v.null()])),
      note: v.optional(v.union([v.string(), v.null()])),
      partition_key: v.optional(v.union([v.string(), v.null()])),
      bundle_version: v.optional(v.union([v.string(), v.null()])),
      drain_dag: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Drain the Dag together with this run. Draining changes the whole Dag: unfinished runs can start or resume except those held by paused backfills. No scheduled runs are created, and the Dag pauses once all unfinished runs finish. Paused backfills must be resumed for draining to complete. Requires the same permission as pausing the Dag.',
        ),
      ),
    }),
    v.description('Trigger Dag Run Serializer for POST body.'),
  ),
  v.metadata({ ref: 'TriggerDAGRunPostBody' }),
)

export type TriggerDAGRunPostBody = v.InferOutput<typeof TriggerDAGRunPostBodySchema>

export const UpdateHITLDetailPayloadSchema = v.pipe(
  v.pipe(
    v.object({
      chosen_options: v.pipe(v.array(v.string()), v.minLength(1)),
      params_input: v.optional(v.any()),
      request_created_at: v.optional(
        v.pipe(
          v.union([
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.null(),
          ]),
          v.description(
            'The ``created_at`` of the request this response answers, exactly as the GET endpoint returned it. When the task has since replaced its request (it asked again after a resume, retry or clear), the response is refused with 409 instead of answering a request the user did not see. Leave it out to answer whatever request is waiting.',
          ),
        ),
      ),
    }),
    v.description('Schema for updating the content of a Human-in-the-loop detail.'),
  ),
  v.metadata({ ref: 'UpdateHITLDetailPayload' }),
)

export type UpdateHITLDetailPayload = v.InferOutput<typeof UpdateHITLDetailPayloadSchema>

export const VariableResponseSchema = v.pipe(
  v.pipe(
    v.object({
      key: v.string(),
      value: v.optional(v.union([v.string(), v.null()])),
      description: v.union([v.string(), v.null()]),
      is_encrypted: v.boolean(),
      team_name: v.union([v.string(), v.null()]),
    }),
    v.description('Variable serializer for responses.'),
  ),
  v.metadata({ ref: 'VariableResponse' }),
)

export type VariableResponse = v.InferOutput<typeof VariableResponseSchema>

export const VariableCollectionResponseSchema = v.pipe(
  v.pipe(
    v.object({
      variables: v.array(VariableResponseSchema),
      total_entries: v.pipe(v.number(), v.integer()),
    }),
    v.description('Variable Collection serializer for responses.'),
  ),
  v.metadata({ ref: 'VariableCollectionResponse' }),
)

export type VariableCollectionResponse = v.InferOutput<typeof VariableCollectionResponseSchema>

export const VersionInfoSchema = v.pipe(
  v.pipe(
    v.object({ version: v.string(), git_version: v.union([v.string(), v.null()]) }),
    v.description('Version information serializer for responses.'),
  ),
  v.metadata({ ref: 'VersionInfo' }),
)

export type VersionInfo = v.InferOutput<typeof VersionInfoSchema>

export const XComResponseSchema = v.pipe(
  v.pipe(
    v.object({
      key: v.string(),
      timestamp: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      logical_date: v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      map_index: v.pipe(v.number(), v.integer()),
      region_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      region_index: v.optional(v.pipe(v.number(), v.integer())),
      task_id: v.string(),
      dag_id: v.string(),
      run_id: v.string(),
      dag_display_name: v.string(),
      task_display_name: v.string(),
      run_after: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      team_name: v.optional(v.union([v.string(), v.null()])),
    }),
    v.description('Serializer for a xcom item.'),
  ),
  v.metadata({ ref: 'XComResponse' }),
)

export type XComResponse = v.InferOutput<typeof XComResponseSchema>

export const XComCollectionResponseSchema = v.pipe(
  v.pipe(
    v.object({
      xcom_entries: v.array(XComResponseSchema),
      total_entries: v.pipe(v.number(), v.integer()),
    }),
    v.description('XCom Collection serializer for responses.'),
  ),
  v.metadata({ ref: 'XComCollectionResponse' }),
)

export type XComCollectionResponse = v.InferOutput<typeof XComCollectionResponseSchema>

export const XComCreateBodySchema = v.pipe(
  v.pipe(
    v.strictObject({
      key: v.string(),
      value: v.any(),
      map_index: v.optional(v.pipe(v.number(), v.integer()), -1),
      region_id: v.optional(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.null(),
        ]),
      ),
      region_index: v.optional(
        v.union([v.pipe(v.number(), v.integer(), v.minValue(-1)), v.null()]),
      ),
    }),
    v.description('Payload serializer for creating an XCom entry.'),
  ),
  v.metadata({ ref: 'XComCreateBody' }),
)

export type XComCreateBody = v.InferOutput<typeof XComCreateBodySchema>

export const XComResponseNativeSchema = v.pipe(
  v.pipe(
    v.object({
      key: v.string(),
      timestamp: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      logical_date: v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      map_index: v.pipe(v.number(), v.integer()),
      region_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      region_index: v.optional(v.pipe(v.number(), v.integer())),
      task_id: v.string(),
      dag_id: v.string(),
      run_id: v.string(),
      dag_display_name: v.string(),
      task_display_name: v.string(),
      run_after: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      team_name: v.optional(v.union([v.string(), v.null()])),
      value: v.any(),
    }),
    v.description('XCom response serializer with native return type.'),
  ),
  v.metadata({ ref: 'XComResponseNative' }),
)

export type XComResponseNative = v.InferOutput<typeof XComResponseNativeSchema>

export const XComResponseStringSchema = v.pipe(
  v.pipe(
    v.object({
      key: v.string(),
      timestamp: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      logical_date: v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      map_index: v.pipe(v.number(), v.integer()),
      region_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      region_index: v.optional(v.pipe(v.number(), v.integer())),
      task_id: v.string(),
      dag_id: v.string(),
      run_id: v.string(),
      dag_display_name: v.string(),
      task_display_name: v.string(),
      run_after: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      team_name: v.optional(v.union([v.string(), v.null()])),
      value: v.union([v.string(), v.null()]),
    }),
    v.description('XCom response serializer with string return type.'),
  ),
  v.metadata({ ref: 'XComResponseString' }),
)

export type XComResponseString = v.InferOutput<typeof XComResponseStringSchema>

export const XComUpdateBodySchema = v.pipe(
  v.pipe(
    v.strictObject({
      value: v.any(),
      map_index: v.optional(v.pipe(v.number(), v.integer()), -1),
      region_id: v.optional(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.null(),
        ]),
      ),
      region_index: v.optional(
        v.union([v.pipe(v.number(), v.integer(), v.minValue(-1)), v.null()]),
      ),
    }),
    v.description('Payload serializer for updating an XCom entry.'),
  ),
  v.metadata({ ref: 'XComUpdateBody' }),
)

export type XComUpdateBody = v.InferOutput<typeof XComUpdateBodySchema>

export const OAuth2PasswordBearerSecurityScheme = {
  type: 'oauth2',
  description:
    'To authenticate Airflow API requests, clients must include a JWT (JSON Web Token) in the Authorization header of each request. This token is used to verify the identity of the client and ensure that they have the appropriate permissions to access the requested resources. You can use the endpoint ``POST /auth/token`` in order to generate a JWT token. Upon successful authentication, the server will issue a JWT token that contains the necessary information (such as user identity and scope) to authenticate subsequent requests. To learn more about Airflow public API authentication, please read https://airflow.apache.org/docs/apache-airflow/stable/security/api.html.',
  flows: { password: { scopes: {}, tokenUrl: '/auth/token' } },
}
export const HTTPBearerSecurityScheme = { type: 'http', scheme: 'bearer' }
