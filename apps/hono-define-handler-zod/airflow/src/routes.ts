import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AppBuilderMenuItemResponseSchema = z
  .looseObject({
    name: z.string(),
    href: z.string(),
    category: z.union([z.string(), z.null()]).exactOptional(),
  })
  .meta({ description: 'Serializer for AppBuilder Menu Item responses.' })

export type AppBuilderMenuItemResponse = z.infer<typeof AppBuilderMenuItemResponseSchema>

export const AppBuilderViewResponseSchema = z
  .looseObject({
    name: z.union([z.string(), z.null()]).exactOptional(),
    category: z.union([z.string(), z.null()]).exactOptional(),
    view: z.union([z.string(), z.null()]).exactOptional(),
    label: z.union([z.string(), z.null()]).exactOptional(),
  })
  .meta({ description: 'Serializer for AppBuilder View responses.' })

export type AppBuilderViewResponse = z.infer<typeof AppBuilderViewResponseSchema>

export const AssetAliasResponseSchema = z
  .object({ id: z.int(), name: z.string(), group: z.string() })
  .meta({ description: 'Asset alias serializer for responses.' })

export type AssetAliasResponse = z.infer<typeof AssetAliasResponseSchema>

export const AssetAliasCollectionResponseSchema = z
  .object({ asset_aliases: z.array(AssetAliasResponseSchema), total_entries: z.int() })
  .meta({ description: 'Asset alias collection response.' })

export type AssetAliasCollectionResponse = z.infer<typeof AssetAliasCollectionResponseSchema>

export const JsonValueSchema = z.any()

export type JsonValue = z.infer<typeof JsonValueSchema>

export const DagScheduleAssetReferenceSchema = z
  .object({
    dag_id: z.string(),
    created_at: z.iso.datetime({ offset: true }),
    updated_at: z.iso.datetime({ offset: true }),
    team_name: z.union([z.string(), z.null()]).exactOptional(),
  })
  .meta({ description: 'Dag schedule reference serializer for assets.' })

export type DagScheduleAssetReference = z.infer<typeof DagScheduleAssetReferenceSchema>

export const TaskOutletAssetReferenceSchema = z
  .object({
    dag_id: z.string(),
    task_id: z.string(),
    created_at: z.iso.datetime({ offset: true }),
    updated_at: z.iso.datetime({ offset: true }),
    team_name: z.union([z.string(), z.null()]).exactOptional(),
  })
  .meta({ description: 'Task outlet reference serializer for assets.' })

export type TaskOutletAssetReference = z.infer<typeof TaskOutletAssetReferenceSchema>

export const TaskInletAssetReferenceSchema = z
  .object({
    dag_id: z.string(),
    task_id: z.string(),
    created_at: z.iso.datetime({ offset: true }),
    updated_at: z.iso.datetime({ offset: true }),
  })
  .meta({ description: 'Task inlet reference serializer for assets.' })

export type TaskInletAssetReference = z.infer<typeof TaskInletAssetReferenceSchema>

export const TriggerStatusSchema = z
  .enum(['pending', 'running', 'failing', 'orphaned'])
  .meta({
    description:
      "How a trigger is doing, worked out the same way for every kind from its row and its triggerer's heartbeat.",
  })

export type TriggerStatus = z.infer<typeof TriggerStatusSchema>

export const AssetWatcherResponseSchema = z
  .object({
    name: z.string(),
    trigger_id: z
      .int()
      .meta({ description: "The watcher's trigger; `GET /triggers/{trigger_id}` has its state." }),
    created_date: z.iso.datetime({ offset: true }),
    status: TriggerStatusSchema.meta({
      description: "Status of the watcher's trigger, as in `GET /triggers`.",
    }),
  })
  .meta({ description: 'Asset watcher serializer for responses.' })

export type AssetWatcherResponse = z.infer<typeof AssetWatcherResponseSchema>

export const LastAssetEventResponseSchema = z
  .object({
    id: z.union([z.int().min(0), z.null()]).exactOptional(),
    timestamp: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
  })
  .meta({ description: 'Last asset event response serializer.' })

export type LastAssetEventResponse = z.infer<typeof LastAssetEventResponseSchema>

export const AssetResponseSchema = z
  .object({
    id: z.int(),
    name: z.string(),
    uri: z.string(),
    group: z.string(),
    extra: z.union([z.record(z.string(), JsonValueSchema), z.null()]).exactOptional(),
    created_at: z.iso.datetime({ offset: true }),
    updated_at: z.iso.datetime({ offset: true }),
    scheduled_dags: z.array(DagScheduleAssetReferenceSchema),
    producing_tasks: z.array(TaskOutletAssetReferenceSchema),
    consuming_tasks: z.array(TaskInletAssetReferenceSchema),
    aliases: z.array(AssetAliasResponseSchema),
    watchers: z.array(AssetWatcherResponseSchema),
    last_asset_event: z.union([LastAssetEventResponseSchema, z.null()]).exactOptional(),
  })
  .meta({ description: 'Asset serializer for responses.' })

export type AssetResponse = z.infer<typeof AssetResponseSchema>

export const AssetCollectionResponseSchema = z
  .object({ assets: z.array(AssetResponseSchema), total_entries: z.int() })
  .meta({ description: 'Asset collection response.' })

export type AssetCollectionResponse = z.infer<typeof AssetCollectionResponseSchema>

export const AssetEventAccessControlSchema = z
  .strictObject({
    consumer_teams: z.union([z.array(z.string()), z.null()]).exactOptional(),
    allow_global: z.boolean().default(true).exactOptional(),
  })
  .meta({ description: 'Access control settings for asset event consumer team filtering.' })

export type AssetEventAccessControl = z.infer<typeof AssetEventAccessControlSchema>

export const DagRunAssetReferenceSchema = z
  .object({
    run_id: z.string(),
    dag_id: z.string(),
    logical_date: z.union([z.iso.datetime({ offset: true }), z.null()]),
    start_date: z.union([z.iso.datetime({ offset: true }), z.null()]),
    end_date: z.union([z.iso.datetime({ offset: true }), z.null()]),
    state: z.string(),
    data_interval_start: z.union([z.iso.datetime({ offset: true }), z.null()]),
    data_interval_end: z.union([z.iso.datetime({ offset: true }), z.null()]),
    partition_key: z.union([z.string(), z.null()]),
    triggering: z
      .boolean()
      .meta({
        description:
          "Whether this asset event triggered the referenced dag run. Only a run's most recent consumed asset event triggers it; earlier consumed events are included in the run but did not trigger it.",
      }),
  })
  .meta({ description: 'DagRun serializer for asset responses.' })

export type DagRunAssetReference = z.infer<typeof DagRunAssetReferenceSchema>

export const AssetEventResponseSchema = z
  .object({
    id: z.int(),
    asset_id: z.int(),
    uri: z.union([z.string(), z.null()]).exactOptional(),
    name: z.union([z.string(), z.null()]).exactOptional(),
    group: z.union([z.string(), z.null()]).exactOptional(),
    extra: z.union([z.record(z.string(), JsonValueSchema), z.null()]).exactOptional(),
    source_task_id: z.union([z.string(), z.null()]).exactOptional(),
    source_dag_id: z.union([z.string(), z.null()]).exactOptional(),
    source_run_id: z.union([z.string(), z.null()]).exactOptional(),
    source_map_index: z.int(),
    source_task_instance_id: z.union([z.uuid(), z.null()]).exactOptional(),
    source_region_id: z.union([z.uuid(), z.null()]).exactOptional(),
    source_region_index: z.union([z.int(), z.null()]).exactOptional(),
    created_dagruns: z.array(DagRunAssetReferenceSchema),
    timestamp: z.iso.datetime({ offset: true }),
    partition_key: z.union([z.string(), z.null()]).exactOptional(),
  })
  .meta({ description: 'Asset event serializer for responses.' })

export type AssetEventResponse = z.infer<typeof AssetEventResponseSchema>

export const AssetEventCollectionResponseSchema = z
  .object({ asset_events: z.array(AssetEventResponseSchema), total_entries: z.int() })
  .meta({ description: 'Asset event collection response.' })

export type AssetEventCollectionResponse = z.infer<typeof AssetEventCollectionResponseSchema>

export const AssetExpressionAliasInfoSchema = z
  .object({ name: z.string(), group: z.string() })
  .meta({ description: 'Body of an ``alias`` leaf node.' })

export type AssetExpressionAliasInfo = z.infer<typeof AssetExpressionAliasInfoSchema>

export const AssetExpressionAliasSchema = z
  .object({ alias: AssetExpressionAliasInfoSchema })
  .meta({ description: 'An asset alias leaf: ``{"alias": {"name": ..., "group": ...}}``.' })

export type AssetExpressionAlias = z.infer<typeof AssetExpressionAliasSchema>

export const AssetExpressionAssetInfoSchema = z
  .object({
    uri: z.union([z.string(), z.null()]),
    name: z.union([z.string(), z.null()]),
    group: z.string(),
    id: z.union([z.int(), z.null()]).exactOptional(),
    hidden: z.boolean().default(false).exactOptional(),
  })
  .meta({
    description:
      'Body of an ``asset`` leaf node.\n\n``id`` is injected by ``DagModelOperation.update_dag_asset_expression`` when the expression is\npersisted; ``BaseAsset.as_expression()`` itself only emits ``uri``/``name``/``group``. It is left\noptional so a row persisted before id-enrichment (or migrated from the pre-3.0 dataset format)\ndegrades gracefully instead of failing response validation.\n\nA leaf the caller is not authorized to read is served with ``hidden`` set and ``uri``, ``name``\nand ``id`` blanked (see ``airflow.api_fastapi.common.asset_expression``), so the shape of the\nschedule stays visible without revealing which asset it waits on.',
  })

export type AssetExpressionAssetInfo = z.infer<typeof AssetExpressionAssetInfoSchema>

export const AssetExpressionAssetSchema = z
  .object({ asset: AssetExpressionAssetInfoSchema })
  .meta({ description: 'An asset leaf: ``{"asset": {"uri": ..., "name": ..., "group": ...}}``.' })

export type AssetExpressionAsset = z.infer<typeof AssetExpressionAssetSchema>

export const AssetExpressionRefSchema = z
  .object({ asset_ref: z.record(z.string(), z.string()) })
  .meta({
    description:
      'An unresolved asset reference leaf: ``{"asset_ref": {"name": ...}}`` or ``{"asset_ref": {"uri": ...}}``.',
  })

export type AssetExpressionRef = z.infer<typeof AssetExpressionRefSchema>

type AssetExpressionAllType = {
  all: (
    | z.infer<typeof AssetExpressionAssetSchema>
    | z.infer<typeof AssetExpressionAliasSchema>
    | z.infer<typeof AssetExpressionRefSchema>
    | z.infer<typeof AssetExpressionAnySchema>
    | AssetExpressionAllType
  )[]
}

export const AssetExpressionAllSchema: z.ZodType<AssetExpressionAllType> = z
  .object({
    all: z.array(
      z.xor([
        AssetExpressionAssetSchema,
        AssetExpressionAliasSchema,
        AssetExpressionRefSchema,
        z.lazy(() => AssetExpressionAnySchema),
        z.lazy(() => AssetExpressionAllSchema),
      ]),
    ),
  })
  .meta({
    description: 'An "and" node: ``{"all": [...]}`` -- satisfied when all children are satisfied.',
  })

export type AssetExpressionAll = z.infer<typeof AssetExpressionAllSchema>

type AssetExpressionAnyType = {
  any: (
    | z.infer<typeof AssetExpressionAssetSchema>
    | z.infer<typeof AssetExpressionAliasSchema>
    | z.infer<typeof AssetExpressionRefSchema>
    | AssetExpressionAnyType
    | z.infer<typeof AssetExpressionAllSchema>
  )[]
}

export const AssetExpressionAnySchema: z.ZodType<AssetExpressionAnyType> = z
  .object({
    any: z.array(
      z.xor([
        AssetExpressionAssetSchema,
        AssetExpressionAliasSchema,
        AssetExpressionRefSchema,
        z.lazy(() => AssetExpressionAnySchema),
        z.lazy(() => AssetExpressionAllSchema),
      ]),
    ),
  })
  .meta({
    description: 'An "or" node: ``{"any": [...]}`` -- satisfied when any child is satisfied.',
  })

export type AssetExpressionAny = z.infer<typeof AssetExpressionAnySchema>

export const AssetStateStoreBodySchema = z
  .strictObject({ value: JsonValueSchema })
  .meta({ description: 'Request body for setting an asset state store value.' })

export type AssetStateStoreBody = z.infer<typeof AssetStateStoreBodySchema>

export const AssetStateStoreWriterKindSchema = z
  .enum(['task', 'watcher', 'api'])
  .meta({
    description:
      'Identifies what kind of writer last updated an asset state store entry.\n\n``TASK`` — written by a task via the execution API.\n``WATCHER`` — written by a ``BaseEventTrigger`` (no task instance).\n``API`` — written directly through the Core API (e.g. manual admin write).',
  })

export type AssetStateStoreWriterKind = z.infer<typeof AssetStateStoreWriterKindSchema>

export const AssetStateStoreLastUpdatedBySchema = z
  .object({
    kind: AssetStateStoreWriterKindSchema,
    dag_id: z.union([z.string(), z.null()]).exactOptional(),
    run_id: z.union([z.string(), z.null()]).exactOptional(),
    task_id: z.union([z.string(), z.null()]).exactOptional(),
    map_index: z.union([z.int(), z.null()]).exactOptional(),
    task_instance_id: z.union([z.uuid(), z.null()]).exactOptional(),
    region_id: z.uuid().exactOptional(),
    region_index: z.int().exactOptional(),
    try_number: z.union([z.int(), z.null()]).exactOptional(),
  })
  .meta({ description: 'Writer info for the last write to an asset state store entry.' })

export type AssetStateStoreLastUpdatedBy = z.infer<typeof AssetStateStoreLastUpdatedBySchema>

export const AssetStateStoreResponseSchema = z
  .object({
    key: z.string(),
    value: JsonValueSchema,
    updated_at: z.iso.datetime({ offset: true }),
    last_updated_by: z.union([AssetStateStoreLastUpdatedBySchema, z.null()]).exactOptional(),
  })
  .meta({ description: 'A single asset state store key/value pair with metadata.' })

export type AssetStateStoreResponse = z.infer<typeof AssetStateStoreResponseSchema>

export const AssetStateStoreCollectionResponseSchema = z
  .object({ asset_state_store: z.array(AssetStateStoreResponseSchema), total_entries: z.int() })
  .meta({ description: 'All asset state store entries for an asset.' })

export type AssetStateStoreCollectionResponse = z.infer<
  typeof AssetStateStoreCollectionResponseSchema
>

export const AsyncConnectionTestResponseSchema = z
  .object({
    token: z.string(),
    connection_id: z.string(),
    state: z.string(),
    result_message: z.union([z.string(), z.null()]).exactOptional(),
    created_at: z.iso.datetime({ offset: true }),
  })
  .meta({
    description: 'Response returned when polling for the status of an enqueued connection test.',
  })

export type AsyncConnectionTestResponse = z.infer<typeof AsyncConnectionTestResponseSchema>

export const ReprocessBehaviorSchema = z
  .enum(['failed', 'completed', 'none'])
  .meta({
    description: 'Internal enum for setting reprocess behavior in a backfill.\n\n:meta private:',
  })

export type ReprocessBehavior = z.infer<typeof ReprocessBehaviorSchema>

export const BackfillResponseSchema = z
  .object({
    id: z.int().min(0),
    dag_id: z.string(),
    from_date: z.iso.datetime({ offset: true }),
    to_date: z.iso.datetime({ offset: true }),
    dag_run_conf: z.union([z.any(), z.null()]),
    is_paused: z.boolean(),
    reprocess_behavior: ReprocessBehaviorSchema,
    max_active_runs: z.int(),
    created_at: z.iso.datetime({ offset: true }),
    completed_at: z.union([z.iso.datetime({ offset: true }), z.null()]),
    updated_at: z.iso.datetime({ offset: true }),
    dag_display_name: z.string(),
  })
  .meta({ description: 'Base serializer for Backfill.' })

export type BackfillResponse = z.infer<typeof BackfillResponseSchema>

export const BackfillCollectionResponseSchema = z
  .object({ backfills: z.array(BackfillResponseSchema), total_entries: z.int() })
  .meta({ description: 'Backfill Collection serializer for responses.' })

export type BackfillCollectionResponse = z.infer<typeof BackfillCollectionResponseSchema>

export const DagRunStateSchema = z
  .enum(['queued', 'running', 'success', 'failed'])
  .meta({
    description:
      'All possible states that a DagRun can be in.\n\nThese are "shared" with TaskInstanceState in some parts of the code,\nso please ensure that their values always match the ones with the\nsame name in TaskInstanceState.',
  })

export type DagRunState = z.infer<typeof DagRunStateSchema>

export const BackfillDagRunResponseSchema = z
  .object({
    id: z.int().min(0),
    backfill_id: z.int().min(0),
    dag_id: z.string(),
    dag_run_id: z.union([z.string(), z.null()]).exactOptional(),
    logical_date: z.union([z.iso.datetime({ offset: true }), z.null()]),
    partition_key: z.union([z.string(), z.null()]),
    sort_ordinal: z.int(),
    exception_reason: z.union([z.string(), z.null()]),
    dag_run_state: z.union([DagRunStateSchema, z.null()]).exactOptional(),
  })
  .meta({ description: 'Serializer for a single BackfillDagRun entry with joined DagRun state.' })

export type BackfillDagRunResponse = z.infer<typeof BackfillDagRunResponseSchema>

export const BackfillDagRunCollectionResponseSchema = z
  .object({ backfill_dag_runs: z.array(BackfillDagRunResponseSchema), total_entries: z.int() })
  .meta({ description: 'BackfillDagRun Collection serializer for responses.' })

export type BackfillDagRunCollectionResponse = z.infer<
  typeof BackfillDagRunCollectionResponseSchema
>

export const BackfillPostBodySchema = z
  .strictObject({
    dag_id: z.string(),
    from_date: z.iso.datetime({ offset: true }),
    to_date: z.iso.datetime({ offset: true }),
    run_backwards: z.boolean().default(false).exactOptional(),
    dag_run_conf: z.union([z.any(), z.null()]).exactOptional(),
    reprocess_behavior: ReprocessBehaviorSchema.default('none').exactOptional(),
    max_active_runs: z.int().min(1).default(10).exactOptional(),
    run_on_latest_version: z
      .union([z.boolean(), z.null()])
      .meta({
        description:
          'Run on the latest bundle version of the Dag for each backfilled run. If not specified, falls back to the DAG-level ``rerun_with_latest_version`` parameter, then the ``[core] rerun_with_latest_version`` config option, and finally ``True`` (the historical default for backfills).',
      })
      .exactOptional(),
    drain_dag: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Drain the Dag together with the backfill. Draining changes the whole Dag: unfinished runs can start or resume except those held by paused backfills. No scheduled runs are created, and the Dag pauses once all unfinished runs finish. Paused backfills must be resumed for draining to complete. Requires the same permission as pausing the Dag. Ignored by the dry-run endpoint.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Object used for create backfill request.' })

export type BackfillPostBody = z.infer<typeof BackfillPostBodySchema>

export const HealthStatusSchema = z
  .enum(['healthy', 'unhealthy'])
  .meta({
    description: 'Aggregate health of a component: whether it has at least one live instance.',
  })

export type HealthStatus = z.infer<typeof HealthStatusSchema>

export const BaseInfoResponseSchema = z
  .object({ status: z.union([HealthStatusSchema, z.null()]) })
  .meta({ description: 'Base info serializer for responses.' })

export type BaseInfoResponse = z.infer<typeof BaseInfoResponseSchema>

export const BulkActionNotOnExistenceSchema = z
  .enum(['fail', 'skip'])
  .meta({ description: 'Bulk Action to be taken if the entity does not exist.' })

export type BulkActionNotOnExistence = z.infer<typeof BulkActionNotOnExistenceSchema>

export const BulkActionOnExistenceSchema = z
  .enum(['fail', 'skip', 'overwrite'])
  .meta({ description: 'Bulk Action to be taken if the entity already exists or not.' })

export type BulkActionOnExistence = z.infer<typeof BulkActionOnExistenceSchema>

export const BulkActionResponseSchema = z
  .object({
    success: z
      .array(z.string())
      .default([])
      .meta({ description: 'A list of unique id/key representing successful operations.' })
      .exactOptional(),
    errors: z
      .array(z.any())
      .default([])
      .meta({
        description:
          'A list of errors encountered during the operation, each containing details about the issue.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Serializer for individual bulk action responses.\n\nRepresents the outcome of a single bulk operation (create, update, or delete).\nThe response includes a list of successful keys and any errors encountered during the operation.\nThis structure helps users understand which key actions succeeded and which failed.',
  })

export type BulkActionResponse = z.infer<typeof BulkActionResponseSchema>

export const DagSchedulingStateSchema = z
  .enum(['active', 'draining', 'paused'])
  .meta({ description: 'States controlling whether a Dag can create and schedule work.' })

export type DagSchedulingState = z.infer<typeof DagSchedulingStateSchema>

export const BulkDAGBodySchema = z
  .strictObject({
    is_paused: z.union([z.boolean(), z.null()]).exactOptional(),
    scheduling_state: z.union([DagSchedulingStateSchema, z.null()]).exactOptional(),
    dag_id: z.string(),
  })
  .meta({ description: 'Request body for bulk update of Dags.' })

export type BulkDAGBody = z.infer<typeof BulkDAGBodySchema>

export const BulkCreateActionBulkDAGBodySchema = z.strictObject({
  action: z.literal('create').meta({ description: 'The action to be performed on the entities.' }),
  entities: z.array(BulkDAGBodySchema).meta({ description: 'A list of entities to be created.' }),
  action_on_existence: BulkActionOnExistenceSchema.default('fail').exactOptional(),
})

export type BulkCreateActionBulkDAGBody = z.infer<typeof BulkCreateActionBulkDAGBodySchema>

export const BulkUpdateActionBulkDAGBodySchema = z.strictObject({
  action: z.literal('update').meta({ description: 'The action to be performed on the entities.' }),
  entities: z.array(BulkDAGBodySchema).meta({ description: 'A list of entities to be updated.' }),
  update_mask: z
    .union([z.array(z.string()), z.null()])
    .meta({
      description:
        'A list of field names to update for each entity.Only these fields will be applied from the request body to the database model.Any extra fields provided will be ignored.',
    })
    .exactOptional(),
  action_on_non_existence: BulkActionNotOnExistenceSchema.default('fail').exactOptional(),
})

export type BulkUpdateActionBulkDAGBody = z.infer<typeof BulkUpdateActionBulkDAGBodySchema>

export const BulkDeleteActionBulkDAGBodySchema = z.strictObject({
  action: z.literal('delete').meta({ description: 'The action to be performed on the entities.' }),
  entities: z
    .array(z.union([z.string(), BulkDAGBodySchema]))
    .meta({ description: 'A list of entity id/key or entity objects to be deleted.' }),
  action_on_non_existence: BulkActionNotOnExistenceSchema.default('fail').exactOptional(),
})

export type BulkDeleteActionBulkDAGBody = z.infer<typeof BulkDeleteActionBulkDAGBodySchema>

export const BulkBodyBulkDAGBodySchema = z.strictObject({
  actions: z.array(
    z.xor([
      BulkCreateActionBulkDAGBodySchema,
      BulkUpdateActionBulkDAGBodySchema,
      BulkDeleteActionBulkDAGBodySchema,
    ]),
  ),
})

export type BulkBodyBulkDAGBody = z.infer<typeof BulkBodyBulkDAGBodySchema>

export const DagRunMutableStatesSchema = z
  .enum(['queued', 'success', 'failed'])
  .meta({ description: 'Dag Run states from which the run may be mutated (patched, deleted).' })

export type DagRunMutableStates = z.infer<typeof DagRunMutableStatesSchema>

export const BulkDAGRunBodySchema = z
  .strictObject({
    dag_run_id: z.string(),
    dag_id: z.union([z.string(), z.null()]).exactOptional(),
    state: z.union([DagRunMutableStatesSchema, z.null()]).exactOptional(),
    note: z.union([z.string().max(1000), z.null()]).exactOptional(),
  })
  .meta({ description: 'Request body for bulk operations on Dag Runs.' })

export type BulkDAGRunBody = z.infer<typeof BulkDAGRunBodySchema>

export const BulkCreateActionBulkDAGRunBodySchema = z.strictObject({
  action: z.literal('create').meta({ description: 'The action to be performed on the entities.' }),
  entities: z
    .array(BulkDAGRunBodySchema)
    .meta({ description: 'A list of entities to be created.' }),
  action_on_existence: BulkActionOnExistenceSchema.default('fail').exactOptional(),
})

export type BulkCreateActionBulkDAGRunBody = z.infer<typeof BulkCreateActionBulkDAGRunBodySchema>

export const BulkUpdateActionBulkDAGRunBodySchema = z.strictObject({
  action: z.literal('update').meta({ description: 'The action to be performed on the entities.' }),
  entities: z
    .array(BulkDAGRunBodySchema)
    .meta({ description: 'A list of entities to be updated.' }),
  update_mask: z
    .union([z.array(z.string()), z.null()])
    .meta({
      description:
        'A list of field names to update for each entity.Only these fields will be applied from the request body to the database model.Any extra fields provided will be ignored.',
    })
    .exactOptional(),
  action_on_non_existence: BulkActionNotOnExistenceSchema.default('fail').exactOptional(),
})

export type BulkUpdateActionBulkDAGRunBody = z.infer<typeof BulkUpdateActionBulkDAGRunBodySchema>

export const BulkDeleteActionBulkDAGRunBodySchema = z.strictObject({
  action: z.literal('delete').meta({ description: 'The action to be performed on the entities.' }),
  entities: z
    .array(z.union([z.string(), BulkDAGRunBodySchema]))
    .meta({ description: 'A list of entity id/key or entity objects to be deleted.' }),
  action_on_non_existence: BulkActionNotOnExistenceSchema.default('fail').exactOptional(),
})

export type BulkDeleteActionBulkDAGRunBody = z.infer<typeof BulkDeleteActionBulkDAGRunBodySchema>

export const BulkBodyBulkDAGRunBodySchema = z.strictObject({
  actions: z.array(
    z.xor([
      BulkCreateActionBulkDAGRunBodySchema,
      BulkUpdateActionBulkDAGRunBodySchema,
      BulkDeleteActionBulkDAGRunBodySchema,
    ]),
  ),
})

export type BulkBodyBulkDAGRunBody = z.infer<typeof BulkBodyBulkDAGRunBodySchema>

export const TaskInstanceStateSchema = z
  .enum([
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
  ])
  .meta({
    description:
      'All possible states that a Task Instance can be in.\n\nNote that None is also allowed, so always use this in a type hint with Optional.',
  })

export type TaskInstanceState = z.infer<typeof TaskInstanceStateSchema>

export const BulkTaskInstanceBodySchema = z
  .strictObject({
    new_state: z.union([TaskInstanceStateSchema, z.null()]).exactOptional(),
    region_id: z.union([z.uuid(), z.null()]).exactOptional(),
    region_index: z.union([z.int(), z.null()]).exactOptional(),
    note: z.union([z.string().max(1000), z.null()]).exactOptional(),
    include_upstream: z.boolean().default(false).exactOptional(),
    include_downstream: z.boolean().default(false).exactOptional(),
    include_future: z.boolean().default(false).exactOptional(),
    include_past: z.boolean().default(false).exactOptional(),
    task_id: z.string(),
    map_index: z.union([z.int(), z.null()]).exactOptional(),
    dag_id: z.union([z.string(), z.null()]).exactOptional(),
    dag_run_id: z.union([z.string(), z.null()]).exactOptional(),
  })
  .meta({ description: 'Request body for bulk update, and delete task instances.' })

export type BulkTaskInstanceBody = z.infer<typeof BulkTaskInstanceBodySchema>

export const BulkCreateActionBulkTaskInstanceBodySchema = z.strictObject({
  action: z.literal('create').meta({ description: 'The action to be performed on the entities.' }),
  entities: z
    .array(BulkTaskInstanceBodySchema)
    .meta({ description: 'A list of entities to be created.' }),
  action_on_existence: BulkActionOnExistenceSchema.default('fail').exactOptional(),
})

export type BulkCreateActionBulkTaskInstanceBody = z.infer<
  typeof BulkCreateActionBulkTaskInstanceBodySchema
>

export const BulkUpdateActionBulkTaskInstanceBodySchema = z.strictObject({
  action: z.literal('update').meta({ description: 'The action to be performed on the entities.' }),
  entities: z
    .array(BulkTaskInstanceBodySchema)
    .meta({ description: 'A list of entities to be updated.' }),
  update_mask: z
    .union([z.array(z.string()), z.null()])
    .meta({
      description:
        'A list of field names to update for each entity.Only these fields will be applied from the request body to the database model.Any extra fields provided will be ignored.',
    })
    .exactOptional(),
  action_on_non_existence: BulkActionNotOnExistenceSchema.default('fail').exactOptional(),
})

export type BulkUpdateActionBulkTaskInstanceBody = z.infer<
  typeof BulkUpdateActionBulkTaskInstanceBodySchema
>

export const BulkDeleteActionBulkTaskInstanceBodySchema = z.strictObject({
  action: z.literal('delete').meta({ description: 'The action to be performed on the entities.' }),
  entities: z
    .array(z.union([z.string(), BulkTaskInstanceBodySchema]))
    .meta({ description: 'A list of entity id/key or entity objects to be deleted.' }),
  action_on_non_existence: BulkActionNotOnExistenceSchema.default('fail').exactOptional(),
})

export type BulkDeleteActionBulkTaskInstanceBody = z.infer<
  typeof BulkDeleteActionBulkTaskInstanceBodySchema
>

export const BulkBodyBulkTaskInstanceBodySchema = z.strictObject({
  actions: z.array(
    z.xor([
      BulkCreateActionBulkTaskInstanceBodySchema,
      BulkUpdateActionBulkTaskInstanceBodySchema,
      BulkDeleteActionBulkTaskInstanceBodySchema,
    ]),
  ),
})

export type BulkBodyBulkTaskInstanceBody = z.infer<typeof BulkBodyBulkTaskInstanceBodySchema>

export const ConnectionBodySchema = z
  .strictObject({
    connection_id: z
      .string()
      .regex(/^[\w.-]+$/)
      .max(200),
    conn_type: z.string(),
    description: z.union([z.string(), z.null()]).exactOptional(),
    host: z.union([z.string(), z.null()]).exactOptional(),
    login: z.union([z.string(), z.null()]).exactOptional(),
    schema: z.union([z.string(), z.null()]).exactOptional(),
    port: z.union([z.int(), z.null()]).exactOptional(),
    password: z.union([z.string(), z.null()]).exactOptional(),
    extra: z.union([z.string(), z.null()]).exactOptional(),
    team_name: z.union([z.string().max(50), z.null()]).exactOptional(),
  })
  .meta({ description: 'Connection Serializer for requests body.' })

export type ConnectionBody = z.infer<typeof ConnectionBodySchema>

export const BulkCreateActionConnectionBodySchema = z.strictObject({
  action: z.literal('create').meta({ description: 'The action to be performed on the entities.' }),
  entities: z
    .array(ConnectionBodySchema)
    .meta({ description: 'A list of entities to be created.' }),
  action_on_existence: BulkActionOnExistenceSchema.default('fail').exactOptional(),
})

export type BulkCreateActionConnectionBody = z.infer<typeof BulkCreateActionConnectionBodySchema>

export const BulkUpdateActionConnectionBodySchema = z.strictObject({
  action: z.literal('update').meta({ description: 'The action to be performed on the entities.' }),
  entities: z
    .array(ConnectionBodySchema)
    .meta({ description: 'A list of entities to be updated.' }),
  update_mask: z
    .union([z.array(z.string()), z.null()])
    .meta({
      description:
        'A list of field names to update for each entity.Only these fields will be applied from the request body to the database model.Any extra fields provided will be ignored.',
    })
    .exactOptional(),
  action_on_non_existence: BulkActionNotOnExistenceSchema.default('fail').exactOptional(),
})

export type BulkUpdateActionConnectionBody = z.infer<typeof BulkUpdateActionConnectionBodySchema>

export const BulkDeleteActionConnectionBodySchema = z.strictObject({
  action: z.literal('delete').meta({ description: 'The action to be performed on the entities.' }),
  entities: z
    .array(z.union([z.string(), ConnectionBodySchema]))
    .meta({ description: 'A list of entity id/key or entity objects to be deleted.' }),
  action_on_non_existence: BulkActionNotOnExistenceSchema.default('fail').exactOptional(),
})

export type BulkDeleteActionConnectionBody = z.infer<typeof BulkDeleteActionConnectionBodySchema>

export const BulkBodyConnectionBodySchema = z.strictObject({
  actions: z.array(
    z.xor([
      BulkCreateActionConnectionBodySchema,
      BulkUpdateActionConnectionBodySchema,
      BulkDeleteActionConnectionBodySchema,
    ]),
  ),
})

export type BulkBodyConnectionBody = z.infer<typeof BulkBodyConnectionBodySchema>

export const PoolBodySchema = z
  .strictObject({
    name: z.string().regex(/\S/).max(256),
    slots: z.int().min(-1).meta({ description: 'Number of slots. Use -1 for unlimited.' }),
    description: z.union([z.string(), z.null()]).exactOptional(),
    include_deferred: z.boolean().default(false).exactOptional(),
    team_name: z.union([z.string().max(50), z.null()]).exactOptional(),
  })
  .meta({ description: 'Pool serializer for post bodies.' })

export type PoolBody = z.infer<typeof PoolBodySchema>

export const BulkCreateActionPoolBodySchema = z.strictObject({
  action: z.literal('create').meta({ description: 'The action to be performed on the entities.' }),
  entities: z.array(PoolBodySchema).meta({ description: 'A list of entities to be created.' }),
  action_on_existence: BulkActionOnExistenceSchema.default('fail').exactOptional(),
})

export type BulkCreateActionPoolBody = z.infer<typeof BulkCreateActionPoolBodySchema>

export const BulkUpdateActionPoolBodySchema = z.strictObject({
  action: z.literal('update').meta({ description: 'The action to be performed on the entities.' }),
  entities: z.array(PoolBodySchema).meta({ description: 'A list of entities to be updated.' }),
  update_mask: z
    .union([z.array(z.string()), z.null()])
    .meta({
      description:
        'A list of field names to update for each entity.Only these fields will be applied from the request body to the database model.Any extra fields provided will be ignored.',
    })
    .exactOptional(),
  action_on_non_existence: BulkActionNotOnExistenceSchema.default('fail').exactOptional(),
})

export type BulkUpdateActionPoolBody = z.infer<typeof BulkUpdateActionPoolBodySchema>

export const BulkDeleteActionPoolBodySchema = z.strictObject({
  action: z.literal('delete').meta({ description: 'The action to be performed on the entities.' }),
  entities: z
    .array(z.union([z.string(), PoolBodySchema]))
    .meta({ description: 'A list of entity id/key or entity objects to be deleted.' }),
  action_on_non_existence: BulkActionNotOnExistenceSchema.default('fail').exactOptional(),
})

export type BulkDeleteActionPoolBody = z.infer<typeof BulkDeleteActionPoolBodySchema>

export const BulkBodyPoolBodySchema = z.strictObject({
  actions: z.array(
    z.xor([
      BulkCreateActionPoolBodySchema,
      BulkUpdateActionPoolBodySchema,
      BulkDeleteActionPoolBodySchema,
    ]),
  ),
})

export type BulkBodyPoolBody = z.infer<typeof BulkBodyPoolBodySchema>

export const VariableBodySchema = z
  .strictObject({
    key: z.string().regex(/\S/).max(250),
    value: JsonValueSchema,
    description: z.union([z.string(), z.null()]).exactOptional(),
    team_name: z.union([z.string().max(50), z.null()]).exactOptional(),
  })
  .meta({ description: 'Variable serializer for bodies.' })

export type VariableBody = z.infer<typeof VariableBodySchema>

export const BulkCreateActionVariableBodySchema = z.strictObject({
  action: z.literal('create').meta({ description: 'The action to be performed on the entities.' }),
  entities: z.array(VariableBodySchema).meta({ description: 'A list of entities to be created.' }),
  action_on_existence: BulkActionOnExistenceSchema.default('fail').exactOptional(),
})

export type BulkCreateActionVariableBody = z.infer<typeof BulkCreateActionVariableBodySchema>

export const BulkUpdateActionVariableBodySchema = z.strictObject({
  action: z.literal('update').meta({ description: 'The action to be performed on the entities.' }),
  entities: z.array(VariableBodySchema).meta({ description: 'A list of entities to be updated.' }),
  update_mask: z
    .union([z.array(z.string()), z.null()])
    .meta({
      description:
        'A list of field names to update for each entity.Only these fields will be applied from the request body to the database model.Any extra fields provided will be ignored.',
    })
    .exactOptional(),
  action_on_non_existence: BulkActionNotOnExistenceSchema.default('fail').exactOptional(),
})

export type BulkUpdateActionVariableBody = z.infer<typeof BulkUpdateActionVariableBodySchema>

export const BulkDeleteActionVariableBodySchema = z.strictObject({
  action: z.literal('delete').meta({ description: 'The action to be performed on the entities.' }),
  entities: z
    .array(z.union([z.string(), VariableBodySchema]))
    .meta({ description: 'A list of entity id/key or entity objects to be deleted.' }),
  action_on_non_existence: BulkActionNotOnExistenceSchema.default('fail').exactOptional(),
})

export type BulkDeleteActionVariableBody = z.infer<typeof BulkDeleteActionVariableBodySchema>

export const BulkBodyVariableBodySchema = z.strictObject({
  actions: z.array(
    z.xor([
      BulkCreateActionVariableBodySchema,
      BulkUpdateActionVariableBodySchema,
      BulkDeleteActionVariableBodySchema,
    ]),
  ),
})

export type BulkBodyVariableBody = z.infer<typeof BulkBodyVariableBodySchema>

export const BulkDAGRunClearBodySchema = z
  .strictObject({
    partition_key: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Select runs by exact partition key match. Mutually exclusive with the other partition selectors.',
      })
      .exactOptional(),
    partition_date_start: z
      .union([z.iso.datetime({ offset: true }), z.null()])
      .meta({
        description:
          "Inclusive start of the partition date window. The value is interpreted in the Dag's timetable timezone. Mutually exclusive with the other partition selectors.",
      })
      .exactOptional(),
    partition_date_end: z
      .union([z.iso.datetime({ offset: true }), z.null()])
      .meta({
        description:
          "Inclusive end of the partition date window. The value is interpreted in the Dag's timetable timezone. Mutually exclusive with the other partition selectors.",
      })
      .exactOptional(),
    dry_run: z.boolean().default(true).exactOptional(),
    only_failed: z.boolean().default(false).exactOptional(),
    only_new: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Only queue newly added tasks in the latest Dag version without clearing existing tasks.',
      })
      .exactOptional(),
    run_on_latest_version: z
      .union([z.boolean(), z.null()])
      .meta({
        description:
          '(Experimental) Run on the latest bundle version of the Dag after clearing. If not specified, falls back to the DAG-level ``rerun_with_latest_version`` parameter, then the ``[core] rerun_with_latest_version`` config option, and finally ``False``.',
      })
      .exactOptional(),
    keep_task_state: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Keep the task state store entries of the cleared task instances so the next attempt resumes from them. By default they are discarded, so the task starts over.',
      })
      .exactOptional(),
    note: z.union([z.string().max(1000), z.null()]).exactOptional(),
    dag_runs: z.array(BulkDAGRunBodySchema).exactOptional(),
  })
  .meta({ description: 'Request body for the bulk clear Dag Runs endpoint.' })

export type BulkDAGRunClearBody = z.infer<typeof BulkDAGRunClearBodySchema>

export const BulkResponseSchema = z
  .object({
    create: z
      .union([BulkActionResponseSchema, z.null()])
      .meta({
        description: 'Details of the bulk create operation, including successful keys and errors.',
      })
      .exactOptional(),
    update: z
      .union([BulkActionResponseSchema, z.null()])
      .meta({
        description: 'Details of the bulk update operation, including successful keys and errors.',
      })
      .exactOptional(),
    delete: z
      .union([BulkActionResponseSchema, z.null()])
      .meta({
        description: 'Details of the bulk delete operation, including successful keys and errors.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Serializer for responses to bulk entity operations.\n\nThis represents the results of create, update, and delete actions performed on entity in bulk.\nEach action (if requested) is represented as a field containing details about successful keys and any encountered errors.\nFields are populated in the response only if the respective action was part of the request, else are set None.',
  })

export type BulkResponse = z.infer<typeof BulkResponseSchema>

export const CallbackStateSchema = z
  .enum(['scheduled', 'pending', 'queued', 'running', 'success', 'failed'])
  .meta({ description: 'All possible states of callbacks.' })

export type CallbackState = z.infer<typeof CallbackStateSchema>

export const ClearPartitionsBodySchema = z
  .strictObject({
    partition_key: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Select runs by exact partition key match. Mutually exclusive with the other partition selectors.',
      })
      .exactOptional(),
    partition_date_start: z
      .union([z.iso.datetime({ offset: true }), z.null()])
      .meta({
        description:
          "Inclusive start of the partition date window. The value is interpreted in the Dag's timetable timezone. Mutually exclusive with the other partition selectors.",
      })
      .exactOptional(),
    partition_date_end: z
      .union([z.iso.datetime({ offset: true }), z.null()])
      .meta({
        description:
          "Inclusive end of the partition date window. The value is interpreted in the Dag's timetable timezone. Mutually exclusive with the other partition selectors.",
      })
      .exactOptional(),
    run_id: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Select runs by exact run_id. Mutually exclusive with ``partition_key`` and partition date window.',
      })
      .exactOptional(),
    clear_task_instances: z
      .boolean()
      .default(false)
      .meta({ description: 'Also clear task instances on the matched runs.' })
      .exactOptional(),
    dry_run: z
      .boolean()
      .default(true)
      .meta({ description: 'If True, compute counts without writing any changes.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Request body for the clearPartitions endpoint (column-reset: set partition fields to None).',
  })

export type ClearPartitionsBody = z.infer<typeof ClearPartitionsBodySchema>

export const ClearPartitionsResponseSchema = z
  .object({ dag_runs_cleared: z.int(), task_instances_cleared: z.int(), dry_run: z.boolean() })
  .meta({ description: 'Response for the clearPartitions endpoint.' })

export type ClearPartitionsResponse = z.infer<typeof ClearPartitionsResponseSchema>

export const LoopIterationResponseSchema = z
  .object({
    loop_id: z.string(),
    iteration: z
      .int()
      .min(1)
      .meta({ description: 'Position in the enclosing loop, counting from one.' }),
  })
  .meta({ description: "A task execution's position in an enclosing loop." })

export type LoopIterationResponse = z.infer<typeof LoopIterationResponseSchema>

export const TriggerResponseSchema = z
  .object({
    id: z.int(),
    classpath: z.string(),
    kwargs: z.string().meta({ deprecated: true }),
    created_date: z.iso.datetime({ offset: true }),
    queue: z.union([z.string(), z.null()]),
    triggerer_id: z.union([z.int(), z.null()]),
  })
  .meta({ description: 'Trigger serializer for responses.' })

export type TriggerResponse = z.infer<typeof TriggerResponseSchema>

export const JobResponseSchema = z
  .object({
    id: z.int(),
    dag_id: z.union([z.string(), z.null()]),
    state: z.union([z.string(), z.null()]),
    job_type: z.union([z.string(), z.null()]),
    start_date: z.union([z.iso.datetime({ offset: true }), z.null()]),
    end_date: z.union([z.iso.datetime({ offset: true }), z.null()]),
    latest_heartbeat: z.union([z.iso.datetime({ offset: true }), z.null()]),
    executor_class: z.union([z.string(), z.null()]),
    hostname: z.union([z.string(), z.null()]),
    unixname: z.union([z.string(), z.null()]),
    team_names: z.array(z.string()).exactOptional(),
    bundle_names: z.union([z.array(z.string()), z.null()]).exactOptional(),
    dag_display_name: z.union([z.string(), z.null()]).exactOptional(),
  })
  .meta({ description: 'Job serializer for responses.' })

export type JobResponse = z.infer<typeof JobResponseSchema>

export const DagVersionResponseSchema = z
  .object({
    id: z.uuid(),
    version_number: z.int(),
    dag_id: z.string(),
    bundle_name: z.union([z.string(), z.null()]),
    bundle_version: z.union([z.string(), z.null()]),
    created_at: z.iso.datetime({ offset: true }),
    dag_display_name: z.string(),
    bundle_url: z.union([z.string(), z.null()]),
  })
  .meta({ description: 'Dag Version serializer for responses.' })

export type DagVersionResponse = z.infer<typeof DagVersionResponseSchema>

export const TaskInstanceResponseSchema = z
  .object({
    id: z.uuid(),
    task_id: z.string(),
    dag_id: z.string(),
    dag_run_id: z.string(),
    map_index: z.int(),
    region_id: z.uuid().exactOptional(),
    region_index: z.int().exactOptional(),
    in_loop: z.boolean(),
    loop_iteration: z.union([LoopIterationResponseSchema, z.null()]).exactOptional(),
    logical_date: z.union([z.iso.datetime({ offset: true }), z.null()]),
    run_after: z.iso.datetime({ offset: true }),
    start_date: z.union([z.iso.datetime({ offset: true }), z.null()]),
    end_date: z.union([z.iso.datetime({ offset: true }), z.null()]),
    duration: z.union([z.number(), z.null()]),
    state: z.union([TaskInstanceStateSchema, z.null()]),
    try_number: z.int(),
    max_tries: z.int(),
    task_display_name: z.string(),
    dag_display_name: z.string(),
    hostname: z.union([z.string(), z.null()]),
    unixname: z.union([z.string(), z.null()]),
    pool: z.string(),
    pool_slots: z.int(),
    queue: z.union([z.string(), z.null()]),
    priority_weight: z.union([z.int(), z.null()]),
    operator: z.union([z.string(), z.null()]),
    operator_name: z.union([z.string(), z.null()]),
    queued_when: z.union([z.iso.datetime({ offset: true }), z.null()]),
    scheduled_when: z.union([z.iso.datetime({ offset: true }), z.null()]),
    pid: z.union([z.int(), z.null()]),
    executor: z.union([z.string(), z.null()]),
    executor_config: z.string(),
    note: z.union([z.string(), z.null()]),
    rendered_map_index: z.union([z.string(), z.null()]),
    rendered_fields: z.any().exactOptional(),
    trigger: z.union([TriggerResponseSchema, z.null()]),
    triggerer_job: z.union([JobResponseSchema, z.null()]),
    dag_version: z.union([DagVersionResponseSchema, z.null()]),
    team_name: z.union([z.string(), z.null()]).exactOptional(),
    state_reason: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'The reason the task instance reached its current state, as recorded by a retry policy. May describe a previous attempt: a task waiting to be retried still carries the reason its last attempt ended. It is cleared when the task is cleared and when the next attempt is scheduled or deferred.',
      })
      .exactOptional(),
    retry_at: z
      .union([z.iso.datetime({ offset: true }), z.null()])
      .meta({
        description:
          'When a task instance waiting to be retried becomes due. Only set in the up_for_retry state.',
      })
      .exactOptional(),
  })
  .meta({ description: 'TaskInstance serializer for responses.' })

export type TaskInstanceResponse = z.infer<typeof TaskInstanceResponseSchema>

export const NewTaskResponseSchema = z
  .object({ task_id: z.string(), task_display_name: z.string() })
  .meta({ description: "Lightweight response for new tasks that don't have TaskInstances yet." })

export type NewTaskResponse = z.infer<typeof NewTaskResponseSchema>

export const ClearTaskInstanceCollectionResponseSchema = z
  .object({
    task_instances: z.array(z.xor([TaskInstanceResponseSchema, NewTaskResponseSchema])),
    total_entries: z.int(),
  })
  .meta({
    description:
      'Response for clear dag run dry run, which may contain new tasks without full TaskInstance data.',
  })

export type ClearTaskInstanceCollectionResponse = z.infer<
  typeof ClearTaskInstanceCollectionResponseSchema
>

export const ClearTaskInstancesBodySchema = z
  .strictObject({
    dry_run: z.boolean().default(true).exactOptional(),
    start_date: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
    end_date: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
    only_failed: z.boolean().default(true).exactOptional(),
    only_running: z.boolean().default(false).exactOptional(),
    reset_dag_runs: z.boolean().default(true).exactOptional(),
    task_ids: z
      .union([z.array(z.union([z.string(), z.tuple([z.string(), z.int()])])), z.null()])
      .meta({
        description:
          'A list of `task_id` or [`task_id`, `map_index`]. If only the `task_id` is provided for a mapped task, all of its map indices will be targeted.',
      })
      .exactOptional(),
    task_group_id: z
      .union([z.string(), z.null()])
      .meta({
        description:
          "Clear every task in this task group. Mutually exclusive with `task_ids`. The group's tasks are resolved on the server from the dag structure, so all of them are targeted regardless of how many there are.",
      })
      .exactOptional(),
    task_instance_ids: z
      .union([z.array(z.uuid()).min(1), z.null()])
      .meta({
        description:
          'Exact current executions in one DAG run. Mutually exclusive with task_ids and task_group_id.',
      })
      .exactOptional(),
    whole_expansion_ids: z
      .array(z.uuid())
      .meta({
        description: 'Selected execution IDs whose entire mapped expansion should be cleared.',
      })
      .exactOptional(),
    include_later_loop_iterations: z
      .boolean()
      .default(true)
      .meta({ description: 'Clear later iterations when the selection includes a loop gate.' })
      .exactOptional(),
    dag_run_id: z.union([z.string(), z.null()]).exactOptional(),
    include_upstream: z.boolean().default(false).exactOptional(),
    include_downstream: z.boolean().default(false).exactOptional(),
    include_dependent_dags: z
      .union([z.boolean(), z.null()])
      .meta({
        description:
          'Also clear the tasks in other Dags that the cleared tasks recorded as external clear targets (for example through ``ExternalTaskMarker``), with their downstream tasks. If not specified, follows ``include_downstream``.',
      })
      .exactOptional(),
    include_future: z.boolean().default(false).exactOptional(),
    include_past: z.boolean().default(false).exactOptional(),
    run_on_latest_version: z
      .union([z.boolean(), z.null()])
      .meta({
        description:
          '(Experimental) Run on the latest bundle version of the dag after clearing the task instances. If not specified, falls back to the DAG-level ``rerun_with_latest_version`` parameter, then the ``[core] rerun_with_latest_version`` config option, and finally ``False`` (the historical default for clear/rerun).',
      })
      .exactOptional(),
    prevent_running_task: z.boolean().default(false).exactOptional(),
    keep_task_state: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Keep the task state store entries of the cleared task instances so the next attempt resumes from them. By default they are discarded, so the task starts over.',
      })
      .exactOptional(),
    note: z.union([z.string().max(1000), z.null()]).exactOptional(),
  })
  .meta({ description: 'Request body for Clear Task Instances endpoint.' })

export type ClearTaskInstancesBody = z.infer<typeof ClearTaskInstancesBodySchema>

export const CliLoginMetadataResponseSchema = z
  .object({
    grant_types_supported: z.array(z.string()),
    code_challenge_methods_supported: z.array(z.string()),
    authorization_endpoint: z.union([z.string(), z.null()]),
    device_authorization_endpoint: z.union([z.string(), z.null()]),
    token_endpoint: z.union([z.string(), z.null()]),
  })
  .meta({
    description:
      'Login methods the auth manager offers to command-line clients, named as in RFC 8414.',
  })

export type CliLoginMetadataResponse = z.infer<typeof CliLoginMetadataResponseSchema>

export const ConfigOptionSchema = z
  .object({ key: z.string(), value: z.union([z.string(), z.tuple([z.string(), z.string()])]) })
  .meta({ description: 'Config option.' })

export type ConfigOption = z.infer<typeof ConfigOptionSchema>

export const ConfigSectionSchema = z
  .object({ name: z.string(), options: z.array(ConfigOptionSchema) })
  .meta({ description: 'Config Section Schema.' })

export type ConfigSection = z.infer<typeof ConfigSectionSchema>

export const ConfigSchema = z
  .object({ sections: z.array(ConfigSectionSchema) })
  .meta({ description: 'List of config sections with their options.' })

export type Config = z.infer<typeof ConfigSchema>

export const ConnectionResponseSchema = z
  .object({
    connection_id: z.string(),
    conn_type: z.string(),
    description: z.union([z.string(), z.null()]),
    host: z.union([z.string(), z.null()]),
    login: z.union([z.string(), z.null()]),
    schema: z.union([z.string(), z.null()]),
    port: z.union([z.int(), z.null()]),
    password: z.union([z.string(), z.null()]),
    extra: z.union([z.string(), z.null()]),
    team_name: z.union([z.string(), z.null()]),
  })
  .meta({ description: 'Connection serializer for responses.' })

export type ConnectionResponse = z.infer<typeof ConnectionResponseSchema>

export const ConnectionCollectionResponseSchema = z
  .object({ connections: z.array(ConnectionResponseSchema), total_entries: z.int() })
  .meta({ description: 'Connection Collection serializer for responses.' })

export type ConnectionCollectionResponse = z.infer<typeof ConnectionCollectionResponseSchema>

export const ConnectionTestQueuedResponseSchema = z
  .object({ token: z.string(), connection_id: z.string(), state: z.string() })
  .meta({
    description: 'Response returned when a connection test has been enqueued for worker execution.',
  })

export type ConnectionTestQueuedResponse = z.infer<typeof ConnectionTestQueuedResponseSchema>

export const ConnectionTestRequestBodySchema = z
  .strictObject({
    connection_id: z
      .string()
      .regex(/^[\w.-]+$/)
      .max(200),
    conn_type: z.string(),
    description: z.union([z.string(), z.null()]).exactOptional(),
    host: z.union([z.string(), z.null()]).exactOptional(),
    login: z.union([z.string(), z.null()]).exactOptional(),
    schema: z.union([z.string(), z.null()]).exactOptional(),
    port: z.union([z.int(), z.null()]).exactOptional(),
    password: z.union([z.string(), z.null()]).exactOptional(),
    extra: z.union([z.string(), z.null()]).exactOptional(),
    team_name: z.union([z.string().max(50), z.null()]).exactOptional(),
    commit_on_success: z
      .boolean()
      .default(false)
      .meta({
        description:
          'If True, save or update the connection in the connection table when the test succeeds.',
      })
      .exactOptional(),
    executor: z
      .union([z.string(), z.null()])
      .meta({ description: 'Executor name to dispatch the connection test to.' })
      .exactOptional(),
    queue: z
      .union([z.string(), z.null()])
      .meta({ description: 'Worker queue to route the connection test to (executor-dependent).' })
      .exactOptional(),
  })
  .meta({
    description:
      'Request body for enqueueing a connection test on a worker.\n\nInherits ``connection_id`` pattern, ``extra`` JSON validation, and\n``team_name`` handling from ``ConnectionBody`` so tested connections share\nthe same input contract as persisted ones.',
  })

export type ConnectionTestRequestBody = z.infer<typeof ConnectionTestRequestBodySchema>

export const ConnectionTestResponseSchema = z
  .object({ status: z.boolean(), message: z.string() })
  .meta({ description: 'Connection Test serializer for synchronous test responses.' })

export type ConnectionTestResponse = z.infer<typeof ConnectionTestResponseSchema>

export const CreateAssetEventsBodySchema = z
  .strictObject({
    asset_id: z.int(),
    partition_key: z.union([z.string().regex(/\S/).max(250), z.null()]).exactOptional(),
    extra: z.any().exactOptional(),
    access_control: z.union([AssetEventAccessControlSchema, z.null()]).exactOptional(),
  })
  .meta({ description: 'Create asset events request.' })

export type CreateAssetEventsBody = z.infer<typeof CreateAssetEventsBodySchema>

export const DagTagResponseSchema = z
  .object({ name: z.string(), dag_id: z.string(), dag_display_name: z.string() })
  .meta({ description: 'Dag Tag serializer for responses.' })

export type DagTagResponse = z.infer<typeof DagTagResponseSchema>

export const DagRunTypeSchema = z
  .enum([
    'backfill',
    'scheduled',
    'manual',
    'operator_triggered',
    'asset_triggered',
    'asset_materialization',
  ])
  .meta({ description: 'Class with DagRun types.' })

export type DagRunType = z.infer<typeof DagRunTypeSchema>

export const DAGResponseSchema = z
  .object({
    dag_id: z.string(),
    dag_display_name: z.string(),
    is_paused: z.boolean(),
    scheduling_state: DagSchedulingStateSchema.default('active').exactOptional(),
    is_stale: z.boolean(),
    last_parsed_time: z.union([z.iso.datetime({ offset: true }), z.null()]),
    last_parse_duration: z.union([z.number(), z.null()]),
    last_expired: z.union([z.iso.datetime({ offset: true }), z.null()]),
    bundle_name: z.union([z.string(), z.null()]),
    bundle_version: z.union([z.string(), z.null()]),
    relative_fileloc: z.union([z.string(), z.null()]),
    fileloc: z.union([z.string(), z.null()]),
    description: z.union([z.string(), z.null()]),
    timetable_summary: z.union([z.string(), z.null()]),
    timetable_description: z.union([z.string(), z.null()]),
    timetable_partitioned: z.boolean(),
    timetable_periodic: z.boolean(),
    tags: z.array(DagTagResponseSchema),
    max_active_tasks: z.int(),
    max_active_runs: z.union([z.int(), z.null()]),
    max_consecutive_failed_dag_runs: z.int(),
    has_task_concurrency_limits: z.boolean(),
    has_import_errors: z.boolean(),
    next_dagrun_logical_date: z.union([z.iso.datetime({ offset: true }), z.null()]),
    next_dagrun_data_interval_start: z.union([z.iso.datetime({ offset: true }), z.null()]),
    next_dagrun_data_interval_end: z.union([z.iso.datetime({ offset: true }), z.null()]),
    next_dagrun_run_after: z.union([z.iso.datetime({ offset: true }), z.null()]),
    allowed_run_types: z.union([z.array(DagRunTypeSchema), z.null()]),
    owners: z.array(z.string()),
    is_backfillable: z
      .boolean()
      .meta({ description: "Whether this Dag's schedule supports backfilling.", readOnly: true }),
    file_token: z.string().meta({ description: 'Return file token.', readOnly: true }),
  })
  .meta({ description: 'Dag serializer for responses.' })

export type DAGResponse = z.infer<typeof DAGResponseSchema>

export const DAGCollectionResponseSchema = z
  .object({ dags: z.array(DAGResponseSchema), total_entries: z.int() })
  .meta({ description: 'Dag Collection serializer for responses.' })

export type DAGCollectionResponse = z.infer<typeof DAGCollectionResponseSchema>

export const DAGDetailsResponseSchema = z
  .object({
    dag_id: z.string(),
    dag_display_name: z.string(),
    is_paused: z.boolean(),
    scheduling_state: DagSchedulingStateSchema.default('active').exactOptional(),
    is_stale: z.boolean(),
    last_parsed_time: z.union([z.iso.datetime({ offset: true }), z.null()]),
    last_parse_duration: z.union([z.number(), z.null()]),
    last_expired: z.union([z.iso.datetime({ offset: true }), z.null()]),
    bundle_name: z.union([z.string(), z.null()]),
    bundle_version: z.union([z.string(), z.null()]),
    relative_fileloc: z.union([z.string(), z.null()]),
    fileloc: z.union([z.string(), z.null()]),
    description: z.union([z.string(), z.null()]),
    timetable_summary: z.union([z.string(), z.null()]),
    timetable_description: z.union([z.string(), z.null()]),
    timetable_partitioned: z.boolean(),
    timetable_periodic: z.boolean(),
    tags: z.array(DagTagResponseSchema),
    max_active_tasks: z.int(),
    max_active_runs: z.union([z.int(), z.null()]),
    max_consecutive_failed_dag_runs: z.int(),
    has_task_concurrency_limits: z.boolean(),
    has_import_errors: z.boolean(),
    next_dagrun_logical_date: z.union([z.iso.datetime({ offset: true }), z.null()]),
    next_dagrun_data_interval_start: z.union([z.iso.datetime({ offset: true }), z.null()]),
    next_dagrun_data_interval_end: z.union([z.iso.datetime({ offset: true }), z.null()]),
    next_dagrun_run_after: z.union([z.iso.datetime({ offset: true }), z.null()]),
    allowed_run_types: z.union([z.array(DagRunTypeSchema), z.null()]),
    owners: z.array(z.string()),
    catchup: z.boolean(),
    dag_run_timeout: z.union([z.iso.duration(), z.null()]),
    asset_expression: z.union([
      z.xor([
        AssetExpressionAssetSchema,
        AssetExpressionAliasSchema,
        AssetExpressionRefSchema,
        AssetExpressionAnySchema,
        AssetExpressionAllSchema,
      ]),
      z.null(),
    ]),
    doc_md: z.union([z.string(), z.null()]),
    start_date: z.union([z.iso.datetime({ offset: true }), z.null()]),
    end_date: z.union([z.iso.datetime({ offset: true }), z.null()]),
    is_paused_upon_creation: z.union([z.boolean(), z.null()]),
    params: z.union([z.any(), z.null()]),
    render_template_as_native_obj: z.boolean(),
    template_search_path: z.union([z.array(z.string()), z.null()]),
    timezone: z.union([z.string(), z.null()]),
    last_parsed: z.union([z.iso.datetime({ offset: true }), z.null()]),
    default_args: z.union([z.any(), z.null()]),
    rerun_with_latest_version: z.union([z.boolean(), z.null()]).exactOptional(),
    owner_links: z.union([z.record(z.string(), z.string()), z.null()]).exactOptional(),
    is_favorite: z.boolean().default(false).exactOptional(),
    active_runs_count: z.int().default(0).exactOptional(),
    team_name: z.union([z.string(), z.null()]).exactOptional(),
    latest_dag_version: z.union([DagVersionResponseSchema, z.null()]),
    is_backfillable: z
      .boolean()
      .meta({ description: "Whether this Dag's schedule supports backfilling.", readOnly: true }),
    file_token: z.string().meta({ description: 'Return file token.', readOnly: true }),
    concurrency: z
      .int()
      .meta({
        description:
          'Return max_active_tasks as concurrency.\n\nDeprecated: Use max_active_tasks instead.',
        deprecated: true,
        readOnly: true,
      }),
  })
  .meta({ description: 'Specific serializer for Dag Details responses.' })

export type DAGDetailsResponse = z.infer<typeof DAGDetailsResponseSchema>

export const DAGPatchBodySchema = z
  .strictObject({
    is_paused: z.union([z.boolean(), z.null()]).exactOptional(),
    scheduling_state: z.union([DagSchedulingStateSchema, z.null()]).exactOptional(),
  })
  .meta({ description: 'Dag Serializer for updatable bodies.' })

export type DAGPatchBody = z.infer<typeof DAGPatchBodySchema>

export const DAGRunClearBodySchema = z
  .strictObject({
    dry_run: z.boolean().default(true).exactOptional(),
    only_failed: z.boolean().default(false).exactOptional(),
    only_new: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Only queue newly added tasks in the latest Dag version without clearing existing tasks.',
      })
      .exactOptional(),
    run_on_latest_version: z
      .union([z.boolean(), z.null()])
      .meta({
        description:
          '(Experimental) Run on the latest bundle version of the Dag after clearing. If not specified, falls back to the DAG-level ``rerun_with_latest_version`` parameter, then the ``[core] rerun_with_latest_version`` config option, and finally ``False``.',
      })
      .exactOptional(),
    keep_task_state: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Keep the task state store entries of the cleared task instances so the next attempt resumes from them. By default they are discarded, so the task starts over.',
      })
      .exactOptional(),
    note: z.union([z.string().max(1000), z.null()]).exactOptional(),
  })
  .meta({ description: 'Dag Run serializer for clear endpoint body.' })

export type DAGRunClearBody = z.infer<typeof DAGRunClearBodySchema>

export const DagRunTriggeredByTypeSchema = z
  .enum(['cli', 'operator', 'rest_api', 'ui', 'test', 'timetable', 'asset', 'backfill'])
  .meta({ description: 'Class with TriggeredBy types for DagRun.' })

export type DagRunTriggeredByType = z.infer<typeof DagRunTriggeredByTypeSchema>

export const DAGRunResponseSchema = z
  .object({
    dag_run_id: z.string(),
    dag_id: z.string(),
    logical_date: z.union([z.iso.datetime({ offset: true }), z.null()]),
    queued_at: z.union([z.iso.datetime({ offset: true }), z.null()]),
    start_date: z.union([z.iso.datetime({ offset: true }), z.null()]),
    end_date: z.union([z.iso.datetime({ offset: true }), z.null()]),
    duration: z.union([z.number(), z.null()]),
    data_interval_start: z.union([z.iso.datetime({ offset: true }), z.null()]),
    data_interval_end: z.union([z.iso.datetime({ offset: true }), z.null()]),
    run_after: z.iso.datetime({ offset: true }),
    last_scheduling_decision: z.union([z.iso.datetime({ offset: true }), z.null()]),
    run_type: DagRunTypeSchema,
    state: DagRunStateSchema,
    triggered_by: z.union([DagRunTriggeredByTypeSchema, z.null()]),
    triggering_user_name: z.union([z.string(), z.null()]),
    conf: z.union([z.any(), z.null()]),
    note: z.union([z.string(), z.null()]),
    dag_versions: z.array(DagVersionResponseSchema),
    bundle_version: z.union([z.string(), z.null()]),
    dag_display_name: z.string(),
    partition_key: z.union([z.string(), z.null()]),
    partition_date: z.union([z.iso.datetime({ offset: true }), z.null()]),
    team_name: z.union([z.string(), z.null()]).exactOptional(),
  })
  .meta({ description: 'Dag Run serializer for responses.' })

export type DAGRunResponse = z.infer<typeof DAGRunResponseSchema>

export const DAGRunCollectionResponseSchema = z
  .object({
    dag_runs: z.array(DAGRunResponseSchema),
    total_entries: z
      .union([z.int(), z.null()])
      .meta({
        description:
          'Number of matching items. For offset pagination this is the exact total. For cursor pagination it is capped at ``total_entries_limit``; a value equal to that limit means at least that many items match.',
      })
      .exactOptional(),
    total_entries_limit: z
      .union([z.int(), z.null()])
      .meta({
        description:
          'Cap applied to ``total_entries`` under cursor pagination. ``null`` for offset pagination, where ``total_entries`` is exact.',
      })
      .exactOptional(),
    next_cursor: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Token pointing to the next page. Populated for cursor pagination, ``null`` when using offset pagination or when there is no next page.',
      })
      .exactOptional(),
    previous_cursor: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Token pointing to the previous page. Populated for cursor pagination, ``null`` when using offset pagination or when on the first page.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Dag Run collection response supporting both offset and cursor pagination.\n\nA single flat model is used instead of a discriminated union\n(``Annotated[Offset | Cursor, Field(discriminator=...)]``) because\nthe OpenAPI ``oneOf`` + ``discriminator`` construct is not handled\ncorrectly by ``@hey-api/openapi-ts`` / ``@7nohe/openapi-react-query-codegen``:\nreturn types degrade to ``unknown`` in JSDoc and can produce\nincorrect TypeScript types (see hey-api/openapi-ts#1613, #3270).',
  })

export type DAGRunCollectionResponse = z.infer<typeof DAGRunCollectionResponseSchema>

export const DAGRunPatchBodySchema = z
  .strictObject({
    state: z.union([DagRunMutableStatesSchema, z.null()]).exactOptional(),
    note: z.union([z.string().max(1000), z.null()]).exactOptional(),
  })
  .meta({ description: 'Dag Run Serializer for PATCH requests.' })

export type DAGRunPatchBody = z.infer<typeof DAGRunPatchBodySchema>

export const DAGRunsBatchBodySchema = z
  .strictObject({
    order_by: z.union([z.string(), z.null()]).exactOptional(),
    page_offset: z.int().min(0).default(0).exactOptional(),
    page_limit: z.int().min(0).default(100).exactOptional(),
    dag_ids: z.union([z.array(z.string()), z.null()]).exactOptional(),
    states: z.union([z.array(z.union([DagRunStateSchema, z.null()])), z.null()]).exactOptional(),
    run_after_gte: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
    run_after_gt: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
    run_after_lte: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
    run_after_lt: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
    logical_date_gte: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
    logical_date_gt: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
    logical_date_lte: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
    logical_date_lt: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
    start_date_gte: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
    start_date_gt: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
    start_date_lte: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
    start_date_lt: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
    end_date_gte: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
    end_date_gt: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
    end_date_lte: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
    end_date_lt: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
    duration_gte: z.union([z.number(), z.null()]).exactOptional(),
    duration_gt: z.union([z.number(), z.null()]).exactOptional(),
    duration_lte: z.union([z.number(), z.null()]).exactOptional(),
    duration_lt: z.union([z.number(), z.null()]).exactOptional(),
    conf_contains: z.union([z.string(), z.null()]).exactOptional(),
  })
  .meta({ description: 'List Dag Runs body for batch endpoint.' })

export type DAGRunsBatchBody = z.infer<typeof DAGRunsBatchBodySchema>

export const DAGSourceResponseSchema = z
  .object({
    content: z.union([z.string(), z.null()]),
    dag_id: z.string(),
    version_number: z.union([z.int(), z.null()]),
    dag_display_name: z.string(),
    language: z.union([z.string(), z.null()]).exactOptional(),
  })
  .meta({ description: 'Dag Source serializer for responses.' })

export type DAGSourceResponse = z.infer<typeof DAGSourceResponseSchema>

export const DAGTagCollectionResponseSchema = z
  .object({ tags: z.array(z.string()), total_entries: z.int() })
  .meta({ description: 'Dag Tags Collection serializer for responses.' })

export type DAGTagCollectionResponse = z.infer<typeof DAGTagCollectionResponseSchema>

export const DAGVersionCollectionResponseSchema = z
  .object({ dag_versions: z.array(DagVersionResponseSchema), total_entries: z.int() })
  .meta({ description: 'Dag Version Collection serializer for responses.' })

export type DAGVersionCollectionResponse = z.infer<typeof DAGVersionCollectionResponseSchema>

export const DagWarningTypeSchema = z
  .enum([
    'asset conflict',
    'asset partition pending',
    'duplicate dag id',
    'non-existent pool',
    'runtime varying value',
    'task group cycle',
  ])
  .meta({
    description:
      'Enum for DAG warning types.\n\nThis is the set of allowable values for the ``warning_type`` field\nin the DagWarning model.',
  })

export type DagWarningType = z.infer<typeof DagWarningTypeSchema>

export const DAGWarningResponseSchema = z
  .object({
    dag_id: z.string(),
    warning_type: z.union([
      DagWarningTypeSchema,
      z
        .string()
        .regex(/^[a-z][a-z0-9_]*:[a-z0-9_.\-]+$/)
        .max(50),
    ]),
    message: z.string(),
    timestamp: z.iso.datetime({ offset: true }),
    dag_display_name: z.string(),
  })
  .meta({ description: 'Dag Warning serializer for responses.' })

export type DAGWarningResponse = z.infer<typeof DAGWarningResponseSchema>

export const DAGWarningCollectionResponseSchema = z
  .object({ dag_warnings: z.array(DAGWarningResponseSchema), total_entries: z.int() })
  .meta({ description: 'Dag warning collection serializer for responses.' })

export type DAGWarningCollectionResponse = z.infer<typeof DAGWarningCollectionResponseSchema>

export const DagBundleResponseSchema = z
  .object({
    name: z.string(),
    active: z
      .union([z.boolean(), z.null()])
      .meta({
        description: "Whether the bundle is still present in this deployment's configuration.",
      }),
    version: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'The latest version Airflow has seen for the bundle. Null when the bundle does not support versioning, or when no Dag processor has refreshed it successfully yet.',
      }),
    last_refreshed: z
      .union([z.iso.datetime({ offset: true }), z.null()])
      .meta({
        description:
          'When a Dag processor last successfully refreshed the bundle. It advances even when the version did not change, and a failed refresh leaves it untouched.',
      }),
    bundle_url: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'A link to view the bundle at ``version``. Null when the bundle has no URL template, when the template needs a version and the bundle has not been refreshed yet, or when the template cannot be rendered.',
      }),
    team_name: z
      .union([z.string(), z.null()])
      .meta({ description: 'The team owning the bundle, in a multi-team deployment.' }),
    import_error_count: z
      .int()
      .meta({
        description:
          'Number of Dag import errors recorded against the bundle. Reading the errors themselves is authorized separately, through ``GET /importErrors``.',
      }),
  })
  .meta({ description: 'Dag bundle serializer for responses.' })

export type DagBundleResponse = z.infer<typeof DagBundleResponseSchema>

export const DagBundleCollectionResponseSchema = z
  .object({ dag_bundles: z.array(DagBundleResponseSchema), total_entries: z.int() })
  .meta({ description: 'Dag bundle collection response.' })

export type DagBundleCollectionResponse = z.infer<typeof DagBundleCollectionResponseSchema>

export const DagBundleDetailResponseSchema = z
  .object({
    name: z.string(),
    active: z
      .union([z.boolean(), z.null()])
      .meta({
        description: "Whether the bundle is still present in this deployment's configuration.",
      }),
    version: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'The latest version Airflow has seen for the bundle. Null when the bundle does not support versioning, or when no Dag processor has refreshed it successfully yet.',
      }),
    last_refreshed: z
      .union([z.iso.datetime({ offset: true }), z.null()])
      .meta({
        description:
          'When a Dag processor last successfully refreshed the bundle. It advances even when the version did not change, and a failed refresh leaves it untouched.',
      }),
    bundle_url: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'A link to view the bundle at ``version``. Null when the bundle has no URL template, when the template needs a version and the bundle has not been refreshed yet, or when the template cannot be rendered.',
      }),
    team_name: z
      .union([z.string(), z.null()])
      .meta({ description: 'The team owning the bundle, in a multi-team deployment.' }),
    import_error_count: z
      .int()
      .meta({
        description:
          'Number of Dag import errors recorded against the bundle. Reading the errors themselves is authorized separately, through ``GET /importErrors``.',
      }),
    dag_count: z
      .int()
      .meta({
        description:
          'Number of live Dags recorded against the bundle, including Dags the caller may not read.',
      }),
  })
  .meta({ description: 'Dag bundle serializer for the single-bundle response.' })

export type DagBundleDetailResponse = z.infer<typeof DagBundleDetailResponseSchema>

export const DagBundleFileResponseSchema = z
  .object({
    relative_fileloc: z.string(),
    dag_count: z
      .int()
      .meta({
        description:
          'Number of live Dags the file defines, including Dags the caller may not read.',
      }),
    last_parsed_time: z
      .union([z.iso.datetime({ offset: true }), z.null()])
      .meta({
        description: 'When the file was last parsed, or null if it has never parsed successfully.',
      }),
    last_parse_duration: z
      .union([z.number(), z.null()])
      .meta({ description: 'How long the last successful parse of the file took, in seconds.' }),
    import_error_count: z
      .int()
      .meta({
        description:
          'Number of import errors recorded against the file, which is at most one. Reading the error itself is authorized separately, through ``GET /importErrors``.',
      }),
    can_read_import_error: z
      .boolean()
      .meta({
        description:
          "Whether the caller may read the file's import error through ``GET /importErrors``, possibly with its stack trace redacted. Always false when the file has no error.",
      }),
  })
  .meta({ description: 'A file in a Dag bundle, as the Dag processor last saw it.' })

export type DagBundleFileResponse = z.infer<typeof DagBundleFileResponseSchema>

export const DagBundleFileCollectionResponseSchema = z
  .object({ dag_bundle_files: z.array(DagBundleFileResponseSchema), total_entries: z.int() })
  .meta({ description: 'Dag bundle file collection response.' })

export type DagBundleFileCollectionResponse = z.infer<typeof DagBundleFileCollectionResponseSchema>

export const DetailedHealthStatusSchema = z
  .enum(['healthy', 'degraded', 'down'])
  .meta({ description: "How much of a component's work has a live instance covering it." })

export type DetailedHealthStatus = z.infer<typeof DetailedHealthStatusSchema>

export const DagProcessorInstanceInfoResponseSchema = z
  .object({
    hostname: z.union([z.string(), z.null()]),
    latest_dag_processor_heartbeat: z.union([z.string(), z.null()]),
    bundle_names: z.union([z.array(z.string()), z.null()]),
  })
  .meta({ description: 'Dag processor instance info serializer for responses.' })

export type DagProcessorInstanceInfoResponse = z.infer<
  typeof DagProcessorInstanceInfoResponseSchema
>

export const DagProcessorInfoResponseSchema = z
  .object({
    status: z.union([HealthStatusSchema, z.null()]),
    latest_dag_processor_heartbeat: z.union([z.string(), z.null()]),
    detailed_status: z.union([DetailedHealthStatusSchema, z.null()]),
    instances: z.union([z.array(DagProcessorInstanceInfoResponseSchema), z.null()]).exactOptional(),
  })
  .meta({ description: 'DagProcessor info serializer for responses.' })

export type DagProcessorInfoResponse = z.infer<typeof DagProcessorInfoResponseSchema>

export const DagStatsStateResponseSchema = z
  .object({ state: DagRunStateSchema, count: z.int() })
  .meta({ description: 'DagStatsState serializer for responses.' })

export type DagStatsStateResponse = z.infer<typeof DagStatsStateResponseSchema>

export const DagStatsResponseSchema = z
  .object({
    dag_id: z.string(),
    dag_display_name: z.string(),
    stats: z.array(DagStatsStateResponseSchema),
  })
  .meta({ description: 'Dag Stats serializer for responses.' })

export type DagStatsResponse = z.infer<typeof DagStatsResponseSchema>

export const DagStatsCollectionResponseSchema = z
  .object({ dags: z.array(DagStatsResponseSchema), total_entries: z.int() })
  .meta({ description: 'Dag Stats Collection serializer for responses.' })

export type DagStatsCollectionResponse = z.infer<typeof DagStatsCollectionResponseSchema>

export const DagVersionDiffCategorySchema = z
  .enum([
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
  ])
  .meta({ description: 'What part of a Dag a difference belongs to. Mirrors ``DiffCategory``.' })

export type DagVersionDiffCategory = z.infer<typeof DagVersionDiffCategorySchema>

export const DagVersionDiffOperationSchema = z
  .enum(['added', 'removed', 'changed'])
  .meta({ description: 'How a difference presents at its path.' })

export type DagVersionDiffOperation = z.infer<typeof DagVersionDiffOperationSchema>

export const DagVersionDiffImpactSchema = z
  .enum(['authorization', 'execution', 'metadata', 'provenance', 'unknown'])
  .meta({ description: 'What a difference affects. Mirrors ``DiffImpact``.' })

export type DagVersionDiffImpact = z.infer<typeof DagVersionDiffImpactSchema>

export const DagVersionDiffChangeResponseSchema = z
  .object({
    path: z.string(),
    operation: DagVersionDiffOperationSchema,
    category: DagVersionDiffCategorySchema,
    impact: DagVersionDiffImpactSchema,
    occurrence_count: z
      .int()
      .meta({
        description:
          'How many underlying changes this record stands for. Always 1 when values are disclosed, since each change is then its own record; a redacted record merges every change sharing its path and operation.',
      }),
    before_digest: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'SHA-256 over the canonical JSON of `before_value`. Present only when values are disclosed, and null when the change has no before side.',
      })
      .exactOptional(),
    after_digest: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'SHA-256 over the canonical JSON of `after_value`. Present only when values are disclosed, and null when the change has no after side.',
      })
      .exactOptional(),
    before_value: z
      .any()
      .meta({
        description:
          'The value this path held in the base version. Present only when values are disclosed, and omitted entirely when the change has no before side — which is how an absent side is told apart from a stored null.',
      })
      .exactOptional(),
    after_value: z
      .any()
      .meta({
        description:
          'The value this path holds in the target version. Present only when values are disclosed, and omitted entirely when the change has no after side — which is how an absent side is told apart from a stored null.',
      })
      .exactOptional(),
  })
  .meta({ description: 'One structural difference between two stored Dag versions.' })

export type DagVersionDiffChangeResponse = z.infer<typeof DagVersionDiffChangeResponseSchema>

export const DagVersionDiffModeSchema = z
  .enum(['observed_state', 'unavailable'])
  .meta({ description: 'Whether a comparison could be made at all.' })

export type DagVersionDiffMode = z.infer<typeof DagVersionDiffModeSchema>

export const DagVersionDiffSerializerVersionsSchema = z
  .object({ base: z.union([z.int(), z.null()]), target: z.union([z.int(), z.null()]) })
  .meta({
    description:
      'Which Dag serializer format each compared version was stored under.\n\nUnrelated to ``diff_schema_version``, which versions this payload rather than the\nserialized Dags it describes.',
  })

export type DagVersionDiffSerializerVersions = z.infer<
  typeof DagVersionDiffSerializerVersionsSchema
>

export const DagVersionDiffValuesStatusSchema = z
  .enum(['available', 'unavailable'])
  .meta({ description: 'Whether values were disclosed. Mirrors ``ValuesStatus``.' })

export type DagVersionDiffValuesStatus = z.infer<typeof DagVersionDiffValuesStatusSchema>

export const DagVersionDiffResponseSchema = z
  .object({
    diff_schema_version: z
      .int()
      .meta({ description: 'Wire format of this payload. Incremented when its shape changes.' }),
    base_version_number: z.int(),
    target_version_number: z.int(),
    serializer_versions: DagVersionDiffSerializerVersionsSchema,
    mode: DagVersionDiffModeSchema,
    unavailable_reason: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Why no comparison could be made. Populated only when `mode` is `unavailable`.',
      })
      .exactOptional(),
    values_status: DagVersionDiffValuesStatusSchema,
    truncated: z
      .boolean()
      .meta({
        description:
          'Whether a change at a path not already in `changes` was dropped to stay within `max_changes`. Paths that are absent are absent, not unchanged.',
      }),
    total_changes: z
      .int()
      .meta({
        description:
          'Underlying changes across every disclosed path, not the number of records. Exact when `truncated` is false; a lower bound when it is true, because the changes at dropped paths are not counted.',
      }),
    changes: z.array(DagVersionDiffChangeResponseSchema),
  })
  .meta({ description: 'Observed-state difference between two stored Dag versions.' })

export type DagVersionDiffResponse = z.infer<typeof DagVersionDiffResponseSchema>

export const DryRunBackfillResponseSchema = z
  .object({
    logical_date: z.union([z.iso.datetime({ offset: true }), z.null()]),
    partition_key: z.union([z.string(), z.null()]),
    partition_date: z.union([z.iso.datetime({ offset: true }), z.null()]),
  })
  .meta({ description: 'Backfill serializer for responses in dry-run mode.' })

export type DryRunBackfillResponse = z.infer<typeof DryRunBackfillResponseSchema>

export const DryRunBackfillCollectionResponseSchema = z
  .object({ backfills: z.array(DryRunBackfillResponseSchema), total_entries: z.int() })
  .meta({ description: 'Backfill collection serializer for responses in dry-run mode.' })

export type DryRunBackfillCollectionResponse = z.infer<
  typeof DryRunBackfillCollectionResponseSchema
>

export const EventLogResponseSchema = z
  .object({
    event_log_id: z.int(),
    when: z.iso.datetime({ offset: true }),
    task_instance_id: z.union([z.uuid(), z.null()]).exactOptional(),
    dag_id: z.union([z.string(), z.null()]),
    task_id: z.union([z.string(), z.null()]),
    run_id: z.union([z.string(), z.null()]),
    map_index: z.union([z.int(), z.null()]),
    try_number: z.union([z.int(), z.null()]),
    event: z.string(),
    logical_date: z.union([z.iso.datetime({ offset: true }), z.null()]),
    owner: z.union([z.string(), z.null()]),
    owner_display_name: z.union([z.string(), z.null()]),
    extra: z.union([z.string(), z.null()]),
    dag_display_name: z.union([z.string(), z.null()]).exactOptional(),
    task_display_name: z.union([z.string(), z.null()]).exactOptional(),
    team_name: z.union([z.string(), z.null()]).exactOptional(),
  })
  .meta({ description: 'Event Log Response.' })

export type EventLogResponse = z.infer<typeof EventLogResponseSchema>

export const EventLogCollectionResponseSchema = z
  .object({
    event_logs: z.array(EventLogResponseSchema),
    total_entries: z
      .int()
      .meta({
        description:
          'Number of matching items. For offset pagination this is the exact total. For cursor pagination it is capped at ``total_entries_limit``; a value equal to that limit means at least that many items match.',
      }),
    total_entries_limit: z
      .union([z.int(), z.null()])
      .meta({
        description:
          'Cap applied to ``total_entries`` under cursor pagination. ``null`` for offset pagination, where ``total_entries`` is exact.',
      })
      .exactOptional(),
    next_cursor: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Token pointing to the next page. Populated for cursor pagination, ``null`` when using offset pagination or when there is no next page.',
      })
      .exactOptional(),
    previous_cursor: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Token pointing to the previous page. Populated for cursor pagination, ``null`` when using offset pagination or when on the first page.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Event Log collection response supporting both offset and cursor pagination.',
  })

export type EventLogCollectionResponse = z.infer<typeof EventLogCollectionResponseSchema>

export const HealthCheckResultSchema = z
  .enum(['healthy', 'unhealthy', 'unknown'])
  .meta({
    description:
      'Explicit outcome of a component\'s own last health check.\n\nSeparate from whether the Job row itself is alive: a row can be alive (recent heartbeat) while\nthis stays UNKNOWN because the check hasn\'t completed yet, raised, or was never implemented.\nCollapsing all of that into "no heartbeat means unhealthy" makes a real failure indistinguishable\nfrom "never checked" or "check is hanging", which is why this is a value of its own rather than\nbeing inferred from heartbeat recency.',
  })

export type HealthCheckResult = z.infer<typeof HealthCheckResultSchema>

export const ExecutorInstanceInfoResponseSchema = z
  .object({
    hostname: z.union([z.string(), z.null()]),
    executor: z.union([z.string(), z.null()]),
    latest_executor_heartbeat: z.union([z.string(), z.null()]),
    team_names: z.array(z.string()),
    health_check_result: z.union([HealthCheckResultSchema, z.null()]),
  })
  .meta({ description: 'Executor instance info serializer for responses.' })

export type ExecutorInstanceInfoResponse = z.infer<typeof ExecutorInstanceInfoResponseSchema>

export const ExecutorInfoResponseSchema = z
  .object({
    status: z.union([HealthStatusSchema, z.null()]),
    latest_executor_heartbeat: z.union([z.string(), z.null()]),
    detailed_status: z.union([DetailedHealthStatusSchema, z.null()]),
    instances: z.union([z.array(ExecutorInstanceInfoResponseSchema), z.null()]).exactOptional(),
  })
  .meta({ description: 'Executor info serializer for responses.' })

export type ExecutorInfoResponse = z.infer<typeof ExecutorInfoResponseSchema>

export const ExternalLogUrlResponseSchema = z
  .object({ url: z.string() })
  .meta({ description: 'Response for the external log URL endpoint.' })

export type ExternalLogUrlResponse = z.infer<typeof ExternalLogUrlResponseSchema>

export const PluginAppliesToResponseSchema = z
  .record(z.string(), z.array(z.string()))
  .meta({
    description:
      'Serializer for the optional scoping criteria of a UI plugin.\n\nAn open map of dotted field path to the values that path may take -- not a closed set of\ncriteria. ``{"state": ["failed"], "dag.tags.name": ["ml"]}`` scopes to failed entities of\nml-tagged Dags. An unqualified path is rooted at the entity the ``destination`` is about;\na path may instead name a related record (``dag``, ``dag_run``, ``task``, ``task_instance``)\nas its first segment. Matching is equality against the listed values, OR within a path and\nAND across paths, and is evaluated client-side.',
  })

export type PluginAppliesToResponse = z.infer<typeof PluginAppliesToResponseSchema>

export const ExternalViewResponseSchema = z
  .looseObject({
    name: z.string(),
    icon: z.union([z.string(), z.null()]).exactOptional(),
    icon_dark_mode: z.union([z.string(), z.null()]).exactOptional(),
    url_route: z.union([z.string(), z.null()]).exactOptional(),
    category: z.union([z.string(), z.null()]).exactOptional(),
    nav_top_level: z.union([z.boolean(), z.null()]).default(false).exactOptional(),
    applies_to: z.union([PluginAppliesToResponseSchema, z.null()]).exactOptional(),
    show_icon_with_label: z.union([z.boolean(), z.null()]).default(false).exactOptional(),
    href: z.string(),
    destination: z
      .enum(['nav', 'dag', 'dag_run', 'task', 'task_instance', 'asset', 'base'])
      .default('nav')
      .exactOptional(),
  })
  .meta({ description: 'Serializer for External View Plugin responses.' })

export type ExternalViewResponse = z.infer<typeof ExternalViewResponseSchema>

export const ExtraLinkCollectionResponseSchema = z
  .object({
    extra_links: z.record(z.string(), z.union([z.string(), z.null()])),
    total_entries: z.int(),
  })
  .meta({ description: 'Extra Links Response.' })

export type ExtraLinkCollectionResponse = z.infer<typeof ExtraLinkCollectionResponseSchema>

export const FastAPIAppResponseSchema = z
  .looseObject({ app: z.string(), url_prefix: z.string(), name: z.string() })
  .meta({ description: 'Serializer for Plugin FastAPI App responses.' })

export type FastAPIAppResponse = z.infer<typeof FastAPIAppResponseSchema>

export const FastAPIRootMiddlewareResponseSchema = z
  .looseObject({ middleware: z.string(), name: z.string() })
  .meta({ description: 'Serializer for Plugin FastAPI root middleware responses.' })

export type FastAPIRootMiddlewareResponse = z.infer<typeof FastAPIRootMiddlewareResponseSchema>

export const HITLUserSchema = z
  .object({ id: z.string(), name: z.string() })
  .meta({ description: 'Schema for a Human-in-the-loop users.' })

export type HITLUser = z.infer<typeof HITLUserSchema>

export const HITLDetailSchema = z
  .object({
    options: z.array(z.string()).min(1),
    subject: z.string(),
    body: z.union([z.string(), z.null()]).exactOptional(),
    defaults: z.union([z.array(z.string()), z.null()]).exactOptional(),
    multiple: z.boolean().default(false).exactOptional(),
    params: z.any().exactOptional(),
    assigned_users: z.array(HITLUserSchema).exactOptional(),
    created_at: z.iso.datetime({ offset: true }),
    responded_by_user: z.union([HITLUserSchema, z.null()]).exactOptional(),
    responded_at: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
    chosen_options: z.union([z.array(z.string()), z.null()]).exactOptional(),
    params_input: z.any().exactOptional(),
    response_received: z.boolean().default(false).exactOptional(),
    task_instance: TaskInstanceResponseSchema,
  })
  .meta({ description: 'Schema for Human-in-the-loop detail.' })

export type HITLDetail = z.infer<typeof HITLDetailSchema>

export const HITLDetailCollectionSchema = z
  .object({ hitl_details: z.array(HITLDetailSchema), total_entries: z.int() })
  .meta({ description: 'Schema for a collection of Human-in-the-loop details.' })

export type HITLDetailCollection = z.infer<typeof HITLDetailCollectionSchema>

export const TaskInstanceHistoryResponseSchema = z
  .object({
    id: z.uuid(),
    task_id: z.string(),
    dag_id: z.string(),
    dag_run_id: z.string(),
    map_index: z.int(),
    region_id: z.uuid().exactOptional(),
    region_index: z.int().exactOptional(),
    loop_iteration: z.union([LoopIterationResponseSchema, z.null()]).exactOptional(),
    start_date: z.union([z.iso.datetime({ offset: true }), z.null()]),
    end_date: z.union([z.iso.datetime({ offset: true }), z.null()]),
    duration: z.union([z.number(), z.null()]),
    state: z.union([TaskInstanceStateSchema, z.null()]),
    try_number: z.int(),
    max_tries: z.int(),
    task_display_name: z.string(),
    dag_display_name: z.string(),
    hostname: z.union([z.string(), z.null()]),
    unixname: z.union([z.string(), z.null()]),
    pool: z.string(),
    pool_slots: z.int(),
    queue: z.union([z.string(), z.null()]),
    priority_weight: z.union([z.int(), z.null()]),
    operator: z.union([z.string(), z.null()]),
    operator_name: z.union([z.string(), z.null()]),
    queued_when: z.union([z.iso.datetime({ offset: true }), z.null()]),
    scheduled_when: z.union([z.iso.datetime({ offset: true }), z.null()]),
    pid: z.union([z.int(), z.null()]),
    executor: z.union([z.string(), z.null()]),
    executor_config: z.string(),
    dag_version: z.union([DagVersionResponseSchema, z.null()]),
    note: z.union([z.string(), z.null()]).exactOptional(),
    state_reason: z
      .union([z.string(), z.null()])
      .meta({ description: 'The reason this try ended, as recorded by a retry policy.' })
      .exactOptional(),
    retry_at: z
      .union([z.iso.datetime({ offset: true }), z.null()])
      .meta({
        description:
          'When a task instance waiting to be retried becomes due. Only set in the up_for_retry state.',
      })
      .exactOptional(),
  })
  .meta({ description: 'TaskInstanceHistory serializer for responses.' })

export type TaskInstanceHistoryResponse = z.infer<typeof TaskInstanceHistoryResponseSchema>

export const HITLDetailHistorySchema = z
  .object({
    options: z.array(z.string()).min(1),
    subject: z.string(),
    body: z.union([z.string(), z.null()]).exactOptional(),
    defaults: z.union([z.array(z.string()), z.null()]).exactOptional(),
    multiple: z.boolean().default(false).exactOptional(),
    params: z.any().exactOptional(),
    assigned_users: z.array(HITLUserSchema).exactOptional(),
    created_at: z.iso.datetime({ offset: true }),
    responded_by_user: z.union([HITLUserSchema, z.null()]).exactOptional(),
    responded_at: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
    chosen_options: z.union([z.array(z.string()), z.null()]).exactOptional(),
    params_input: z.any().exactOptional(),
    response_received: z.boolean().default(false).exactOptional(),
    task_instance: TaskInstanceHistoryResponseSchema,
  })
  .meta({ description: 'Schema for Human-in-the-loop detail history.' })

export type HITLDetailHistory = z.infer<typeof HITLDetailHistorySchema>

export const HITLDetailResponseSchema = z
  .object({
    responded_by: HITLUserSchema,
    responded_at: z.iso.datetime({ offset: true }),
    chosen_options: z.array(z.string()).min(1),
    params_input: z.any().exactOptional(),
  })
  .meta({ description: 'Response of updating a Human-in-the-loop detail.' })

export type HITLDetailResponse = z.infer<typeof HITLDetailResponseSchema>

export const HTTPExceptionResponseSchema = z
  .object({ detail: z.union([z.string(), z.any()]) })
  .meta({ description: 'HTTPException Model used for error response.' })

export type HTTPExceptionResponse = z.infer<typeof HTTPExceptionResponseSchema>

export const ValidationErrorSchema = z.object({
  loc: z.array(z.union([z.string(), z.int()])),
  msg: z.string(),
  type: z.string(),
  input: z.any().exactOptional(),
  ctx: z.object({}).exactOptional(),
})

export type ValidationError = z.infer<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = z.object({
  detail: z.array(ValidationErrorSchema).exactOptional(),
})

export type HTTPValidationError = z.infer<typeof HTTPValidationErrorSchema>

export const SchedulerInstanceInfoResponseSchema = z
  .object({
    hostname: z.union([z.string(), z.null()]),
    latest_scheduler_heartbeat: z.union([z.string(), z.null()]),
  })
  .meta({ description: 'Scheduler instance info serializer for responses.' })

export type SchedulerInstanceInfoResponse = z.infer<typeof SchedulerInstanceInfoResponseSchema>

export const SchedulerInfoResponseSchema = z
  .object({
    status: z.union([HealthStatusSchema, z.null()]),
    latest_scheduler_heartbeat: z.union([z.string(), z.null()]),
    detailed_status: z.union([DetailedHealthStatusSchema, z.null()]),
    instances: z.union([z.array(SchedulerInstanceInfoResponseSchema), z.null()]).exactOptional(),
  })
  .meta({ description: 'Scheduler info serializer for responses.' })

export type SchedulerInfoResponse = z.infer<typeof SchedulerInfoResponseSchema>

export const TriggererInstanceInfoResponseSchema = z
  .object({
    hostname: z.union([z.string(), z.null()]),
    latest_triggerer_heartbeat: z.union([z.string(), z.null()]),
    team_names: z.array(z.string()),
  })
  .meta({ description: 'Triggerer instance info serializer for responses.' })

export type TriggererInstanceInfoResponse = z.infer<typeof TriggererInstanceInfoResponseSchema>

export const TriggererInfoResponseSchema = z
  .object({
    status: z.union([HealthStatusSchema, z.null()]),
    latest_triggerer_heartbeat: z.union([z.string(), z.null()]),
    detailed_status: z.union([DetailedHealthStatusSchema, z.null()]),
    instances: z.union([z.array(TriggererInstanceInfoResponseSchema), z.null()]).exactOptional(),
  })
  .meta({ description: 'Triggerer info serializer for responses.' })

export type TriggererInfoResponse = z.infer<typeof TriggererInfoResponseSchema>

export const HealthInfoResponseSchema = z
  .object({
    metadatabase: BaseInfoResponseSchema,
    scheduler: SchedulerInfoResponseSchema,
    triggerer: TriggererInfoResponseSchema,
    dag_processor: z.union([DagProcessorInfoResponseSchema, z.null()]).exactOptional(),
    executor: z.union([ExecutorInfoResponseSchema, z.null()]).exactOptional(),
  })
  .meta({ description: 'Health serializer for responses.' })

export type HealthInfoResponse = z.infer<typeof HealthInfoResponseSchema>

export const ImportErrorResponseSchema = z
  .object({
    import_error_id: z.int(),
    timestamp: z.iso.datetime({ offset: true }),
    filename: z.string(),
    source_reference: z.union([z.string(), z.null()]),
    bundle_name: z.union([z.string(), z.null()]),
    stack_trace: z.string(),
    file_token: z
      .string()
      .meta({
        description: 'Return a signed token identifying the file, used to request its reparse.',
        readOnly: true,
      }),
  })
  .meta({ description: 'Import Error Response.' })

export type ImportErrorResponse = z.infer<typeof ImportErrorResponseSchema>

export const ImportErrorCollectionResponseSchema = z
  .object({ import_errors: z.array(ImportErrorResponseSchema), total_entries: z.int() })
  .meta({ description: 'Import Error Collection Response.' })

export type ImportErrorCollectionResponse = z.infer<typeof ImportErrorCollectionResponseSchema>

export const JobCollectionResponseSchema = z
  .object({ jobs: z.array(JobResponseSchema), total_entries: z.int() })
  .meta({ description: 'Job Collection Response.' })

export type JobCollectionResponse = z.infer<typeof JobCollectionResponseSchema>

export const MaterializeAssetBodySchema = z
  .strictObject({
    dag_run_id: z.union([z.string(), z.null()]).exactOptional(),
    data_interval_start: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
    data_interval_end: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
    logical_date: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
    run_after: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
    conf: z.union([z.any(), z.null()]).exactOptional(),
    note: z.union([z.string(), z.null()]).exactOptional(),
    partition_key: z.union([z.string(), z.null()]).exactOptional(),
    bundle_version: z.union([z.string(), z.null()]).exactOptional(),
    drain_dag: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Drain the Dag together with this run. Draining changes the whole Dag: unfinished runs can start or resume except those held by paused backfills. No scheduled runs are created, and the Dag pauses once all unfinished runs finish. Paused backfills must be resumed for draining to complete. Requires the same permission as pausing the Dag.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Materialize asset request.' })

export type MaterializeAssetBody = z.infer<typeof MaterializeAssetBodySchema>

export const PatchTaskInstanceBodySchema = z
  .strictObject({
    new_state: z.union([TaskInstanceStateSchema, z.null()]).exactOptional(),
    region_id: z.union([z.uuid(), z.null()]).exactOptional(),
    region_index: z.union([z.int(), z.null()]).exactOptional(),
    note: z.union([z.string().max(1000), z.null()]).exactOptional(),
    include_upstream: z.boolean().default(false).exactOptional(),
    include_downstream: z.boolean().default(false).exactOptional(),
    include_future: z.boolean().default(false).exactOptional(),
    include_past: z.boolean().default(false).exactOptional(),
  })
  .meta({ description: 'Request body for patching task instance state.' })

export type PatchTaskInstanceBody = z.infer<typeof PatchTaskInstanceBodySchema>

export const ReactAppResponseSchema = z
  .looseObject({
    name: z.string(),
    icon: z.union([z.string(), z.null()]).exactOptional(),
    icon_dark_mode: z.union([z.string(), z.null()]).exactOptional(),
    url_route: z.union([z.string(), z.null()]).exactOptional(),
    category: z.union([z.string(), z.null()]).exactOptional(),
    nav_top_level: z.union([z.boolean(), z.null()]).default(false).exactOptional(),
    applies_to: z.union([PluginAppliesToResponseSchema, z.null()]).exactOptional(),
    show_icon_with_label: z.union([z.boolean(), z.null()]).default(false).exactOptional(),
    bundle_url: z.string(),
    destination: z
      .enum([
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
      ])
      .default('nav')
      .exactOptional(),
  })
  .meta({ description: 'Serializer for React App Plugin responses.' })

export type ReactAppResponse = z.infer<typeof ReactAppResponseSchema>

export const PluginLinkActionResponseSchema = z
  .looseObject({
    name: z.string(),
    destination: z.enum(['dag', 'dag_run', 'task_instance']),
    icon: z.union([z.string(), z.null()]).exactOptional(),
    icon_dark_mode: z.union([z.string(), z.null()]).exactOptional(),
    applies_to: z.union([PluginAppliesToResponseSchema, z.null()]).exactOptional(),
    action_type: z.literal('link'),
    href: z.string(),
  })
  .meta({ description: 'Serializer for a UI action that opens a URL.' })

export type PluginLinkActionResponse = z.infer<typeof PluginLinkActionResponseSchema>

export const PluginReactActionResponseSchema = z
  .looseObject({
    name: z.string(),
    destination: z.enum(['dag', 'dag_run', 'task_instance']),
    icon: z.union([z.string(), z.null()]).exactOptional(),
    icon_dark_mode: z.union([z.string(), z.null()]).exactOptional(),
    applies_to: z.union([PluginAppliesToResponseSchema, z.null()]).exactOptional(),
    action_type: z.literal('react'),
    bundle_url: z.string(),
  })
  .meta({
    description: 'Serializer for a UI action that mounts a React component behind a button.',
  })

export type PluginReactActionResponse = z.infer<typeof PluginReactActionResponseSchema>

export const PluginResponseSchema = z
  .object({
    name: z.string(),
    team_name: z.union([z.string(), z.null()]).exactOptional(),
    macros: z.array(z.string()),
    flask_blueprints: z.array(z.string()),
    fastapi_apps: z.array(FastAPIAppResponseSchema),
    fastapi_root_middlewares: z.array(FastAPIRootMiddlewareResponseSchema),
    external_views: z
      .array(ExternalViewResponseSchema)
      .meta({
        description:
          "Aggregate all external views. Both 'external_views' and 'appbuilder_menu_items' are included here.",
      }),
    react_apps: z.array(ReactAppResponseSchema),
    ui_actions: z
      .array(
        z.xor([
          z.intersection(
            PluginLinkActionResponseSchema,
            z.object({ action_type: z.literal('link') }),
          ),
          z.intersection(
            PluginReactActionResponseSchema,
            z.object({ action_type: z.literal('react') }),
          ),
        ]),
      )
      .meta({
        description:
          'User-defined actions rendered on Dag, Dag Run, and Task Instance table rows and header cards.',
      })
      .exactOptional(),
    appbuilder_views: z.array(AppBuilderViewResponseSchema),
    appbuilder_menu_items: z.array(AppBuilderMenuItemResponseSchema).meta({ deprecated: true }),
    global_operator_extra_links: z.array(z.string()),
    operator_extra_links: z.array(z.string()),
    source: z.string(),
    listeners: z.array(z.string()),
    timetables: z.array(z.string()),
  })
  .meta({ description: 'Plugin serializer.' })

export type PluginResponse = z.infer<typeof PluginResponseSchema>

export const PluginCollectionResponseSchema = z
  .object({ plugins: z.array(PluginResponseSchema), total_entries: z.int() })
  .meta({ description: 'Plugin Collection serializer.' })

export type PluginCollectionResponse = z.infer<typeof PluginCollectionResponseSchema>

export const PluginImportErrorResponseSchema = z
  .object({ source: z.string(), error: z.string() })
  .meta({ description: 'Plugin Import Error serializer for responses.' })

export type PluginImportErrorResponse = z.infer<typeof PluginImportErrorResponseSchema>

export const PluginImportErrorCollectionResponseSchema = z
  .object({ import_errors: z.array(PluginImportErrorResponseSchema), total_entries: z.int() })
  .meta({ description: 'Plugin Import Error Collection serializer.' })

export type PluginImportErrorCollectionResponse = z.infer<
  typeof PluginImportErrorCollectionResponseSchema
>

export const PoolResponseSchema = z
  .object({
    name: z.string(),
    slots: z.int().min(-1).meta({ description: 'Number of slots. Use -1 for unlimited.' }),
    description: z.union([z.string(), z.null()]).exactOptional(),
    include_deferred: z.boolean(),
    occupied_slots: z.int(),
    running_slots: z.int(),
    queued_slots: z.int(),
    scheduled_slots: z.int(),
    open_slots: z.int(),
    deferred_slots: z.int(),
    team_name: z.union([z.string(), z.null()]),
  })
  .meta({ description: 'Pool serializer for responses.' })

export type PoolResponse = z.infer<typeof PoolResponseSchema>

export const PoolCollectionResponseSchema = z
  .object({ pools: z.array(PoolResponseSchema), total_entries: z.int() })
  .meta({ description: 'Pool Collection serializer for responses.' })

export type PoolCollectionResponse = z.infer<typeof PoolCollectionResponseSchema>

export const PoolPatchBodySchema = z
  .strictObject({
    pool: z.union([z.string(), z.null()]).exactOptional(),
    slots: z
      .union([
        z.int().min(-1).meta({ description: 'Number of slots. Use -1 for unlimited.' }),
        z.null(),
      ])
      .exactOptional(),
    description: z.union([z.string(), z.null()]).exactOptional(),
    include_deferred: z.union([z.boolean(), z.null()]).exactOptional(),
    team_name: z.union([z.string().max(50), z.null()]).exactOptional(),
  })
  .meta({ description: 'Pool serializer for patch bodies.' })

export type PoolPatchBody = z.infer<typeof PoolPatchBodySchema>

export const ProviderAssetUriInfoSchema = z
  .object({
    schemes: z.array(z.string()),
    handler: z.union([z.string(), z.null()]).exactOptional(),
    factory: z.union([z.string(), z.null()]).exactOptional(),
    to_openlineage_converter: z.union([z.string(), z.null()]).exactOptional(),
  })
  .meta({ description: 'Asset URI scheme handling provided by a provider.' })

export type ProviderAssetUriInfo = z.infer<typeof ProviderAssetUriInfoSchema>

export const ProviderResponseSchema = z
  .object({
    package_name: z.string(),
    description: z.string(),
    version: z.string(),
    documentation_url: z.union([z.string(), z.null()]),
  })
  .meta({ description: 'Provider serializer for responses.' })

export type ProviderResponse = z.infer<typeof ProviderResponseSchema>

export const ProviderCollectionResponseSchema = z
  .object({ providers: z.array(ProviderResponseSchema), total_entries: z.int() })
  .meta({ description: 'Provider Collection serializer for responses.' })

export type ProviderCollectionResponse = z.infer<typeof ProviderCollectionResponseSchema>

export const ProviderConfigOptionInfoSchema = z
  .object({
    description: z.union([z.string(), z.null()]).exactOptional(),
    version_added: z.union([z.string(), z.null()]).exactOptional(),
    type: z.union([z.string(), z.null()]).exactOptional(),
    example: z.union([z.string(), z.int(), z.number(), z.null()]).exactOptional(),
    default: z.union([z.string(), z.int(), z.number(), z.null()]).exactOptional(),
    sensitive: z.union([z.boolean(), z.null()]).exactOptional(),
    is_template: z.union([z.boolean(), z.null()]).exactOptional(),
    see_also: z.union([z.string(), z.null()]).exactOptional(),
  })
  .meta({ description: 'Configuration option contributed by a provider.' })

export type ProviderConfigOptionInfo = z.infer<typeof ProviderConfigOptionInfoSchema>

export const ProviderConfigSectionInfoSchema = z
  .object({
    description: z.union([z.string(), z.null()]).exactOptional(),
    options: z.record(z.string(), ProviderConfigOptionInfoSchema).exactOptional(),
  })
  .meta({ description: 'Configuration section contributed by a provider.' })

export type ProviderConfigSectionInfo = z.infer<typeof ProviderConfigSectionInfoSchema>

export const ProviderConnectionFieldInfoSchema = z
  .object({
    label: z.string(),
    description: z.union([z.string(), z.null()]).exactOptional(),
    schema: z.any(),
  })
  .meta({
    description: 'Custom connection field a connection type stores in ``Connection.extra``.',
  })

export type ProviderConnectionFieldInfo = z.infer<typeof ProviderConnectionFieldInfoSchema>

export const ProviderConnectionUiFieldBehaviourInfoSchema = z
  .object({
    hidden_fields: z.union([z.array(z.string()), z.null()]).exactOptional(),
    relabeling: z.union([z.record(z.string(), z.string()), z.null()]).exactOptional(),
    placeholders: z.union([z.record(z.string(), z.string()), z.null()]).exactOptional(),
  })
  .meta({
    description: 'Customizations a connection type applies to the standard connection form fields.',
  })

export type ProviderConnectionUiFieldBehaviourInfo = z.infer<
  typeof ProviderConnectionUiFieldBehaviourInfoSchema
>

export const ProviderConnectionTypeInfoSchema = z
  .object({
    connection_type: z.string(),
    hook_class_name: z.string(),
    hook_name: z.union([z.string(), z.null()]).exactOptional(),
    ui_field_behaviour: z
      .union([ProviderConnectionUiFieldBehaviourInfoSchema, z.null()])
      .exactOptional(),
    conn_fields: z
      .union([z.record(z.string(), ProviderConnectionFieldInfoSchema), z.null()])
      .exactOptional(),
    external_services: z.union([z.array(z.string()), z.null()]).exactOptional(),
  })
  .meta({ description: 'Connection type provided by a provider.' })

export type ProviderConnectionTypeInfo = z.infer<typeof ProviderConnectionTypeInfoSchema>

export const ProviderIntegrationInfoSchema = z
  .object({
    integration_name: z.string(),
    external_doc_url: z.union([z.string(), z.null()]).exactOptional(),
    how_to_guide: z.union([z.array(z.string()), z.null()]).exactOptional(),
    logo: z.union([z.string(), z.null()]).exactOptional(),
    tags: z.union([z.array(z.string()), z.null()]).exactOptional(),
  })
  .meta({ description: 'Integration provided by a provider.' })

export type ProviderIntegrationInfo = z.infer<typeof ProviderIntegrationInfoSchema>

export const ProviderIntegrationModulesInfoSchema = z
  .object({ integration_name: z.string(), python_modules: z.array(z.string()) })
  .meta({ description: 'Python modules an integration contributes for one kind of functionality.' })

export type ProviderIntegrationModulesInfo = z.infer<typeof ProviderIntegrationModulesInfoSchema>

export const ProviderDialectInfoSchema = z
  .object({
    dialect_type: z.union([z.string(), z.null()]).exactOptional(),
    dialect_class_name: z.union([z.string(), z.null()]).exactOptional(),
  })
  .meta({ description: 'SQL dialect provided by a provider.' })

export type ProviderDialectInfo = z.infer<typeof ProviderDialectInfoSchema>

export const ProviderObjectStorageProviderInfoSchema = z
  .object({
    storage_type: z.union([z.string(), z.null()]).exactOptional(),
    provider_class_name: z.union([z.string(), z.null()]).exactOptional(),
  })
  .meta({ description: 'DataFusion object storage provider provided by a provider.' })

export type ProviderObjectStorageProviderInfo = z.infer<
  typeof ProviderObjectStorageProviderInfoSchema
>

export const ProviderTransferInfoSchema = z
  .object({
    source_integration_name: z.string(),
    target_integration_name: z.string(),
    python_module: z.string(),
    how_to_guide: z.union([z.string(), z.null()]).exactOptional(),
  })
  .meta({ description: 'Transfer operator provided by a provider.' })

export type ProviderTransferInfo = z.infer<typeof ProviderTransferInfoSchema>

export const ProviderRemoteLoggingInfoSchema = z
  .object({ classpath: z.string(), scheme: z.string() })
  .meta({ description: 'Remote logging IO handler provided by a provider.' })

export type ProviderRemoteLoggingInfo = z.infer<typeof ProviderRemoteLoggingInfoSchema>

export const ProviderTaskDecoratorInfoSchema = z
  .object({
    name: z.union([z.string(), z.null()]).exactOptional(),
    class_name: z.union([z.string(), z.null()]).exactOptional(),
  })
  .meta({ description: 'TaskFlow decorator provided by a provider.' })

export type ProviderTaskDecoratorInfo = z.infer<typeof ProviderTaskDecoratorInfoSchema>

export const ProviderPluginInfoSchema = z
  .object({
    name: z.union([z.string(), z.null()]).exactOptional(),
    plugin_class: z.union([z.string(), z.null()]).exactOptional(),
  })
  .meta({ description: 'Plugin provided by a provider.' })

export type ProviderPluginInfo = z.infer<typeof ProviderPluginInfoSchema>

export const ProviderInfoResponseSchema = z
  .object({
    package_name: z.union([z.string(), z.null()]).exactOptional(),
    name: z.union([z.string(), z.null()]).exactOptional(),
    description: z.union([z.string(), z.null()]).exactOptional(),
    documentation_url: z.union([z.string(), z.null()]).exactOptional(),
    filesystems: z.union([z.array(z.string()), z.null()]).exactOptional(),
    integrations: z.union([z.array(ProviderIntegrationInfoSchema), z.null()]).exactOptional(),
    operators: z.union([z.array(ProviderIntegrationModulesInfoSchema), z.null()]).exactOptional(),
    sensors: z.union([z.array(ProviderIntegrationModulesInfoSchema), z.null()]).exactOptional(),
    hooks: z.union([z.array(ProviderIntegrationModulesInfoSchema), z.null()]).exactOptional(),
    triggers: z.union([z.array(ProviderIntegrationModulesInfoSchema), z.null()]).exactOptional(),
    bundles: z.union([z.array(ProviderIntegrationModulesInfoSchema), z.null()]).exactOptional(),
    asset_uris: z.union([z.array(ProviderAssetUriInfoSchema), z.null()]).exactOptional(),
    dialects: z.union([z.array(ProviderDialectInfoSchema), z.null()]).exactOptional(),
    object_storage_providers: z
      .union([z.array(ProviderObjectStorageProviderInfoSchema), z.null()])
      .exactOptional(),
    transfers: z.union([z.array(ProviderTransferInfoSchema), z.null()]).exactOptional(),
    connection_types: z
      .union([z.array(ProviderConnectionTypeInfoSchema), z.null()])
      .exactOptional(),
    extra_links: z.union([z.array(z.string()), z.null()]).exactOptional(),
    secrets_backends: z.union([z.array(z.string()), z.null()]).exactOptional(),
    email_backends: z.union([z.array(z.string()), z.null()]).exactOptional(),
    logging: z.union([z.array(z.string()), z.null()]).exactOptional(),
    remote_logging: z.union([z.array(ProviderRemoteLoggingInfoSchema), z.null()]).exactOptional(),
    auth_backends: z.union([z.array(z.string()), z.null()]).exactOptional(),
    auth_managers: z.union([z.array(z.string()), z.null()]).exactOptional(),
    notifications: z.union([z.array(z.string()), z.null()]).exactOptional(),
    executors: z.union([z.array(z.string()), z.null()]).exactOptional(),
    db_managers: z.union([z.array(z.string()), z.null()]).exactOptional(),
    cli: z.union([z.array(z.string()), z.null()]).exactOptional(),
    config: z
      .union([z.record(z.string(), ProviderConfigSectionInfoSchema), z.null()])
      .exactOptional(),
    task_decorators: z.union([z.array(ProviderTaskDecoratorInfoSchema), z.null()]).exactOptional(),
    plugins: z.union([z.array(ProviderPluginInfoSchema), z.null()]).exactOptional(),
    queues: z.union([z.array(z.string()), z.null()]).exactOptional(),
  })
  .meta({ description: 'Typed provider metadata (from ``provider.yaml``) exposed by the API.' })

export type ProviderInfoResponse = z.infer<typeof ProviderInfoResponseSchema>

export const ProviderDetailsResponseSchema = z
  .object({
    package_name: z.string(),
    description: z.string(),
    version: z.string(),
    documentation_url: z.union([z.string(), z.null()]),
    provider_info: ProviderInfoResponseSchema,
  })
  .meta({ description: 'Detailed provider serializer for responses.' })

export type ProviderDetailsResponse = z.infer<typeof ProviderDetailsResponseSchema>

export const QueuedEventResponseSchema = z
  .object({
    dag_id: z.string(),
    asset_id: z.int(),
    created_at: z.iso.datetime({ offset: true }),
    dag_display_name: z.string(),
  })
  .meta({ description: 'Queued Event serializer for responses..' })

export type QueuedEventResponse = z.infer<typeof QueuedEventResponseSchema>

export const QueuedEventCollectionResponseSchema = z
  .object({ queued_events: z.array(QueuedEventResponseSchema), total_entries: z.int() })
  .meta({ description: 'Queued Event Collection serializer for responses.' })

export type QueuedEventCollectionResponse = z.infer<typeof QueuedEventCollectionResponseSchema>

export const StructuredLogMessageSchema = z
  .looseObject({ timestamp: z.iso.datetime({ offset: true }).exactOptional(), event: z.string() })
  .meta({ description: 'An individual log message.' })

export type StructuredLogMessage = z.infer<typeof StructuredLogMessageSchema>

export const TimeDeltaSchema = z
  .object({
    __type: z.string().default('TimeDelta').exactOptional(),
    days: z.int(),
    seconds: z.int(),
    microseconds: z.int(),
  })
  .meta({ description: 'TimeDelta can be used to interact with datetime.timedelta objects.' })

export type TimeDelta = z.infer<typeof TimeDeltaSchema>

export const TaskResponseSchema = z
  .object({
    task_id: z.union([z.string(), z.null()]),
    task_display_name: z.union([z.string(), z.null()]),
    owner: z.union([z.string(), z.null()]),
    start_date: z.union([z.iso.datetime({ offset: true }), z.null()]),
    end_date: z.union([z.iso.datetime({ offset: true }), z.null()]),
    trigger_rule: z.union([z.string(), z.null()]),
    depends_on_past: z.boolean(),
    wait_for_downstream: z.boolean(),
    retries: z.union([z.number(), z.null()]),
    queue: z.union([z.string(), z.null()]),
    pool: z.union([z.string(), z.null()]),
    pool_slots: z.union([z.number(), z.null()]),
    execution_timeout: z.union([TimeDeltaSchema, z.null()]),
    retry_delay: z.union([TimeDeltaSchema, z.null()]),
    retry_exponential_backoff: z.number(),
    priority_weight: z.union([z.number(), z.null()]),
    weight_rule: z.union([z.string(), z.null()]),
    ui_color: z.union([z.string(), z.null()]),
    ui_fgcolor: z.union([z.string(), z.null()]),
    template_fields: z.union([z.array(z.string()), z.null()]),
    downstream_task_ids: z.union([z.array(z.string()), z.null()]),
    doc_md: z.union([z.string(), z.null()]),
    operator_name: z.union([z.string(), z.null()]),
    params: z.union([z.any(), z.null()]),
    class_ref: z.union([z.any(), z.null()]),
    is_mapped: z.union([z.boolean(), z.null()]),
    extra_links: z
      .array(z.string())
      .meta({ description: 'Extract and return extra_links.', readOnly: true }),
  })
  .meta({ description: 'Task serializer for responses.' })

export type TaskResponse = z.infer<typeof TaskResponseSchema>

export const TaskCollectionResponseSchema = z
  .object({ tasks: z.array(TaskResponseSchema), total_entries: z.int() })
  .meta({ description: 'Task collection serializer for responses.' })

export type TaskCollectionResponse = z.infer<typeof TaskCollectionResponseSchema>

export const TaskDependencyResponseSchema = z
  .object({ name: z.string(), reason: z.string() })
  .meta({ description: 'Task Dependency serializer for responses.' })

export type TaskDependencyResponse = z.infer<typeof TaskDependencyResponseSchema>

export const TaskDependencyCollectionResponseSchema = z
  .object({ dependencies: z.array(TaskDependencyResponseSchema) })
  .meta({ description: 'Task scheduling dependencies collection serializer for responses.' })

export type TaskDependencyCollectionResponse = z.infer<
  typeof TaskDependencyCollectionResponseSchema
>

export const TaskInstanceCollectionResponseSchema = z
  .object({
    task_instances: z.array(TaskInstanceResponseSchema),
    total_entries: z
      .union([z.int(), z.null()])
      .meta({
        description:
          'Number of matching items. For offset pagination this is the exact total. For cursor pagination it is capped at ``total_entries_limit``; a value equal to that limit means at least that many items match.',
      })
      .exactOptional(),
    total_entries_limit: z
      .union([z.int(), z.null()])
      .meta({
        description:
          'Cap applied to ``total_entries`` under cursor pagination. ``null`` for offset pagination, where ``total_entries`` is exact.',
      })
      .exactOptional(),
    next_cursor: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Token pointing to the next page. Populated for cursor pagination, ``null`` when using offset pagination or when there is no next page.',
      })
      .exactOptional(),
    previous_cursor: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Token pointing to the previous page. Populated for cursor pagination, ``null`` when using offset pagination or when on the first page.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Task instance collection response supporting both offset and cursor pagination.\n\nA single flat model is used instead of a discriminated union\n(``Annotated[Offset | Cursor, Field(discriminator=...)]``) because\nthe OpenAPI ``oneOf`` + ``discriminator`` construct is not handled\ncorrectly by ``@hey-api/openapi-ts`` / ``@7nohe/openapi-react-query-codegen``:\nreturn types degrade to ``unknown`` in JSDoc and can produce\nincorrect TypeScript types (see hey-api/openapi-ts#1613, #3270).',
  })

export type TaskInstanceCollectionResponse = z.infer<typeof TaskInstanceCollectionResponseSchema>

export const TaskInstanceHistoryCollectionResponseSchema = z
  .object({ task_instances: z.array(TaskInstanceHistoryResponseSchema), total_entries: z.int() })
  .meta({ description: 'TaskInstanceHistory Collection serializer for responses.' })

export type TaskInstanceHistoryCollectionResponse = z.infer<
  typeof TaskInstanceHistoryCollectionResponseSchema
>

export const TaskInstancesBatchBodySchema = z
  .strictObject({
    dag_ids: z.union([z.array(z.string()), z.null()]).exactOptional(),
    dag_run_ids: z.union([z.array(z.string()), z.null()]).exactOptional(),
    task_ids: z.union([z.array(z.string()), z.null()]).exactOptional(),
    state: z
      .union([z.array(z.union([TaskInstanceStateSchema, z.null()])), z.null()])
      .exactOptional(),
    run_after_gte: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
    run_after_gt: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
    run_after_lte: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
    run_after_lt: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
    logical_date_gte: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
    logical_date_gt: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
    logical_date_lte: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
    logical_date_lt: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
    start_date_gte: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
    start_date_gt: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
    start_date_lte: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
    start_date_lt: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
    end_date_gte: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
    end_date_gt: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
    end_date_lte: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
    end_date_lt: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
    duration_gte: z.union([z.number(), z.null()]).exactOptional(),
    duration_gt: z.union([z.number(), z.null()]).exactOptional(),
    duration_lte: z.union([z.number(), z.null()]).exactOptional(),
    duration_lt: z.union([z.number(), z.null()]).exactOptional(),
    pool: z.union([z.array(z.string()), z.null()]).exactOptional(),
    queue: z.union([z.array(z.string()), z.null()]).exactOptional(),
    executor: z.union([z.array(z.string()), z.null()]).exactOptional(),
    page_offset: z.int().min(0).default(0).exactOptional(),
    page_limit: z.int().min(0).default(100).exactOptional(),
    order_by: z.union([z.string(), z.null()]).exactOptional(),
  })
  .meta({ description: 'Task Instance body for get batch.' })

export type TaskInstancesBatchBody = z.infer<typeof TaskInstancesBatchBodySchema>

export const TaskInstancesLogResponseSchema = z
  .object({
    content: z.union([z.array(StructuredLogMessageSchema), z.array(z.string())]),
    continuation_token: z.union([z.string(), z.null()]),
  })
  .meta({ description: 'Log serializer for responses.' })

export type TaskInstancesLogResponse = z.infer<typeof TaskInstancesLogResponseSchema>

export const TaskStateStoreBodySchema = z
  .strictObject({
    value: JsonValueSchema,
    expires_at: z
      .union([z.iso.datetime({ offset: true }), z.literal('default'), z.null()])
      .default('default')
      .exactOptional(),
  })
  .meta({
    description:
      'Request body for setting a task state store value.\n\n``expires_at`` controls expiry:\n\n- ``"default"``: apply the configured ``[state_store] default_retention_days``.\n- ``null``: never expire.\n- aware datetime: expire at that time.',
  })

export type TaskStateStoreBody = z.infer<typeof TaskStateStoreBodySchema>

export const TaskStateStoreResponseSchema = z
  .object({
    key: z.string(),
    value: JsonValueSchema,
    updated_at: z.iso.datetime({ offset: true }),
    expires_at: z.union([z.iso.datetime({ offset: true }), z.null()]),
  })
  .meta({ description: 'A single task state store key/value pair with metadata.' })

export type TaskStateStoreResponse = z.infer<typeof TaskStateStoreResponseSchema>

export const TaskStateStoreCollectionResponseSchema = z
  .object({ task_state_store: z.array(TaskStateStoreResponseSchema), total_entries: z.int() })
  .meta({ description: 'All task state store entries for a task instance.' })

export type TaskStateStoreCollectionResponse = z.infer<
  typeof TaskStateStoreCollectionResponseSchema
>

export const TaskStateStorePatchBodySchema = z
  .strictObject({ value: JsonValueSchema })
  .meta({
    description: 'Request body for patching only the value of an existing task state store key.',
  })

export type TaskStateStorePatchBody = z.infer<typeof TaskStateStorePatchBodySchema>

export const TriggerAssetWatcherReferenceResponseSchema = z
  .object({
    asset_id: z.int(),
    asset_name: z.string(),
    asset_uri: z.string(),
    watcher_name: z.string(),
    scheduled_dag_ids: z
      .array(z.string())
      .meta({
        description:
          "The Dags scheduled on the asset (directly or by an asset name or URI reference), which the watcher's events run; only those the caller can read.",
      }),
  })
  .meta({ description: 'An asset watcher a trigger serves.' })

export type TriggerAssetWatcherReferenceResponse = z.infer<
  typeof TriggerAssetWatcherReferenceResponseSchema
>

export const TriggerCallbackReferenceResponseSchema = z
  .object({
    id: z.string(),
    dag_id: z.union([z.string(), z.null()]),
    dag_run_id: z.union([z.string(), z.null()]),
    state: z.union([CallbackStateSchema, z.null()]),
  })
  .meta({ description: 'The callback a trigger runs.' })

export type TriggerCallbackReferenceResponse = z.infer<
  typeof TriggerCallbackReferenceResponseSchema
>

export const TriggerKindSchema = z
  .enum(['task', 'callback', 'asset_watcher'])
  .meta({
    description: 'What a trigger runs for, worked out from what it is used by rather than stored.',
  })

export type TriggerKind = z.infer<typeof TriggerKindSchema>

export const TriggerTaskInstanceReferenceResponseSchema = z
  .object({
    dag_id: z.string(),
    dag_run_id: z.string(),
    task_id: z.string(),
    map_index: z.int(),
    try_number: z.int(),
    state: z.union([TaskInstanceStateSchema, z.null()]),
  })
  .meta({ description: 'The task instance a trigger runs for.' })

export type TriggerTaskInstanceReferenceResponse = z.infer<
  typeof TriggerTaskInstanceReferenceResponseSchema
>

export const TriggerDetailResponseSchema = z
  .object({
    id: z.int(),
    kind: TriggerKindSchema.meta({
      description:
        'What the trigger runs for: a deferred `task`, a `callback` or an `asset_watcher`.',
    }),
    classpath: z.string(),
    created_date: z.iso.datetime({ offset: true }),
    queue: z.union([z.string(), z.null()]),
    team_name: z.union([z.string(), z.null()]),
    status: TriggerStatusSchema.meta({
      description:
        '`pending`: not picked up by a triggerer yet. `running`: on a live triggerer and not failed since it last recovered. `failing`: on a live triggerer and failed since it last recovered, that is `consecutive_failures` is above 0; it recovers when it fires an event or stays up for two minutes. `orphaned`: its triggerer stopped sending heartbeats; another triggerer will take it.',
    }),
    triggerer_hostname: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Host of the triggerer the trigger is assigned to; whether it is alive is the `orphaned` status.',
      }),
    consecutive_failures: z
      .int()
      .meta({ description: 'Failures since the trigger last recovered.' }),
    first_failed_at: z
      .union([z.iso.datetime({ offset: true }), z.null()])
      .meta({ description: 'When the current run of failures started.' }),
    last_failed_at: z.union([z.iso.datetime({ offset: true }), z.null()]),
    last_error: z
      .union([z.string(), z.null()])
      .meta({
        description:
          "Exception type and message of the last failure, with secrets masked. It is kept after a recovery; the traceback is in the trigger's logs.",
      }),
    last_event_at: z
      .union([z.iso.datetime({ offset: true }), z.null()])
      .meta({ description: 'When the trigger last fired an event.' }),
    dag_id: z
      .union([z.string(), z.null()])
      .meta({ description: 'The Dag of the task instance or callback the trigger runs for.' }),
    task_instance: z.union([TriggerTaskInstanceReferenceResponseSchema, z.null()]),
    callback: z.union([TriggerCallbackReferenceResponseSchema, z.null()]),
    asset_watchers: z
      .array(TriggerAssetWatcherReferenceResponseSchema)
      .meta({ description: 'The watchers the trigger serves, on the assets the caller can read.' }),
  })
  .meta({ description: 'A trigger, who it runs for, and how it is doing; never its kwargs.' })

export type TriggerDetailResponse = z.infer<typeof TriggerDetailResponseSchema>

export const TriggerCollectionResponseSchema = z
  .object({ triggers: z.array(TriggerDetailResponseSchema), total_entries: z.int() })
  .meta({ description: 'Trigger collection response.' })

export type TriggerCollectionResponse = z.infer<typeof TriggerCollectionResponseSchema>

export const TriggerDAGRunPostBodySchema = z
  .strictObject({
    dag_run_id: z.union([z.string(), z.null()]).exactOptional(),
    data_interval_start: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
    data_interval_end: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
    logical_date: z.union([z.iso.datetime({ offset: true }), z.null()]),
    run_after: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
    conf: z.union([z.any(), z.null()]).exactOptional(),
    note: z.union([z.string(), z.null()]).exactOptional(),
    partition_key: z.union([z.string(), z.null()]).exactOptional(),
    bundle_version: z.union([z.string(), z.null()]).exactOptional(),
    drain_dag: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Drain the Dag together with this run. Draining changes the whole Dag: unfinished runs can start or resume except those held by paused backfills. No scheduled runs are created, and the Dag pauses once all unfinished runs finish. Paused backfills must be resumed for draining to complete. Requires the same permission as pausing the Dag.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Trigger Dag Run Serializer for POST body.' })

export type TriggerDAGRunPostBody = z.infer<typeof TriggerDAGRunPostBodySchema>

export const UpdateHITLDetailPayloadSchema = z
  .object({
    chosen_options: z.array(z.string()).min(1),
    params_input: z.any().exactOptional(),
    request_created_at: z
      .union([z.iso.datetime({ offset: true }), z.null()])
      .meta({
        description:
          'The ``created_at`` of the request this response answers, exactly as the GET endpoint returned it. When the task has since replaced its request (it asked again after a resume, retry or clear), the response is refused with 409 instead of answering a request the user did not see. Leave it out to answer whatever request is waiting.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Schema for updating the content of a Human-in-the-loop detail.' })

export type UpdateHITLDetailPayload = z.infer<typeof UpdateHITLDetailPayloadSchema>

export const VariableResponseSchema = z
  .object({
    key: z.string(),
    value: z.union([z.string(), z.null()]).exactOptional(),
    description: z.union([z.string(), z.null()]),
    is_encrypted: z.boolean(),
    team_name: z.union([z.string(), z.null()]),
  })
  .meta({ description: 'Variable serializer for responses.' })

export type VariableResponse = z.infer<typeof VariableResponseSchema>

export const VariableCollectionResponseSchema = z
  .object({ variables: z.array(VariableResponseSchema), total_entries: z.int() })
  .meta({ description: 'Variable Collection serializer for responses.' })

export type VariableCollectionResponse = z.infer<typeof VariableCollectionResponseSchema>

export const VersionInfoSchema = z
  .object({ version: z.string(), git_version: z.union([z.string(), z.null()]) })
  .meta({ description: 'Version information serializer for responses.' })

export type VersionInfo = z.infer<typeof VersionInfoSchema>

export const XComResponseSchema = z
  .object({
    key: z.string(),
    timestamp: z.iso.datetime({ offset: true }),
    logical_date: z.union([z.iso.datetime({ offset: true }), z.null()]),
    map_index: z.int(),
    region_id: z.uuid().exactOptional(),
    region_index: z.int().exactOptional(),
    task_id: z.string(),
    dag_id: z.string(),
    run_id: z.string(),
    dag_display_name: z.string(),
    task_display_name: z.string(),
    run_after: z.iso.datetime({ offset: true }),
    team_name: z.union([z.string(), z.null()]).exactOptional(),
  })
  .meta({ description: 'Serializer for a xcom item.' })

export type XComResponse = z.infer<typeof XComResponseSchema>

export const XComCollectionResponseSchema = z
  .object({ xcom_entries: z.array(XComResponseSchema), total_entries: z.int() })
  .meta({ description: 'XCom Collection serializer for responses.' })

export type XComCollectionResponse = z.infer<typeof XComCollectionResponseSchema>

export const XComCreateBodySchema = z
  .strictObject({
    key: z.string(),
    value: z.any(),
    map_index: z.int().default(-1).exactOptional(),
    region_id: z.union([z.uuid(), z.null()]).exactOptional(),
    region_index: z.union([z.int().min(-1), z.null()]).exactOptional(),
  })
  .meta({ description: 'Payload serializer for creating an XCom entry.' })

export type XComCreateBody = z.infer<typeof XComCreateBodySchema>

export const XComResponseNativeSchema = z
  .object({
    key: z.string(),
    timestamp: z.iso.datetime({ offset: true }),
    logical_date: z.union([z.iso.datetime({ offset: true }), z.null()]),
    map_index: z.int(),
    region_id: z.uuid().exactOptional(),
    region_index: z.int().exactOptional(),
    task_id: z.string(),
    dag_id: z.string(),
    run_id: z.string(),
    dag_display_name: z.string(),
    task_display_name: z.string(),
    run_after: z.iso.datetime({ offset: true }),
    team_name: z.union([z.string(), z.null()]).exactOptional(),
    value: z.any(),
  })
  .meta({ description: 'XCom response serializer with native return type.' })

export type XComResponseNative = z.infer<typeof XComResponseNativeSchema>

export const XComResponseStringSchema = z
  .object({
    key: z.string(),
    timestamp: z.iso.datetime({ offset: true }),
    logical_date: z.union([z.iso.datetime({ offset: true }), z.null()]),
    map_index: z.int(),
    region_id: z.uuid().exactOptional(),
    region_index: z.int().exactOptional(),
    task_id: z.string(),
    dag_id: z.string(),
    run_id: z.string(),
    dag_display_name: z.string(),
    task_display_name: z.string(),
    run_after: z.iso.datetime({ offset: true }),
    team_name: z.union([z.string(), z.null()]).exactOptional(),
    value: z.union([z.string(), z.null()]),
  })
  .meta({ description: 'XCom response serializer with string return type.' })

export type XComResponseString = z.infer<typeof XComResponseStringSchema>

export const XComUpdateBodySchema = z
  .strictObject({
    value: z.any(),
    map_index: z.int().default(-1).exactOptional(),
    region_id: z.union([z.uuid(), z.null()]).exactOptional(),
    region_index: z.union([z.int().min(-1), z.null()]).exactOptional(),
  })
  .meta({ description: 'Payload serializer for updating an XCom entry.' })

export type XComUpdateBody = z.infer<typeof XComUpdateBodySchema>

export const OAuth2PasswordBearerSecurityScheme = {
  type: 'oauth2',
  description:
    'To authenticate Airflow API requests, clients must include a JWT (JSON Web Token) in the Authorization header of each request. This token is used to verify the identity of the client and ensure that they have the appropriate permissions to access the requested resources. You can use the endpoint ``POST /auth/token`` in order to generate a JWT token. Upon successful authentication, the server will issue a JWT token that contains the necessary information (such as user identity and scope) to authenticate subsequent requests. To learn more about Airflow public API authentication, please read https://airflow.apache.org/docs/apache-airflow/stable/security/api.html.',
  flows: { password: { scopes: {}, tokenUrl: '/auth/token' } },
}
export const HTTPBearerSecurityScheme = { type: 'http', scheme: 'bearer' }

export const getApiV2AssetsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(50)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
    name_pattern: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
      })
      .exactOptional(),
    name_prefix_pattern: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
      })
      .exactOptional(),
    uri: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({
        description:
          'Exact-match filter on the full asset URI. Compiles to an indexed equality comparison (``uri = ...``). Repeat the parameter (``?uri=a&uri=b``) to match multiple assets.',
      })
      .exactOptional(),
    uri_pattern: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `uri_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
      })
      .exactOptional(),
    uri_prefix_pattern: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
      })
      .exactOptional(),
    dag_ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    trigger_id: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({ description: "Return only the assets this trigger's watchers watch." })
          .nullable(),
      )
      .exactOptional(),
    only_active: z.stringbool().default(true).exactOptional(),
    order_by: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .default(['id'])
      .meta({
        description:
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, name, uri, created_at, updated_at`',
      })
      .exactOptional(),
  }),
  response: AssetCollectionResponseSchema,
})

export const getApiV2AssetsAliasesHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(50)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
    name_pattern: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
      })
      .exactOptional(),
    name_prefix_pattern: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
      })
      .exactOptional(),
    order_by: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .default(['id'])
      .meta({
        description:
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, name`',
      })
      .exactOptional(),
  }),
  response: AssetAliasCollectionResponseSchema,
})

export const getApiV2AssetsAliasesAssetAliasIdHandler = defineHandler({
  param: z.object({
    asset_alias_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.any(),
})

export const getApiV2AssetsEventsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(50)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
    order_by: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .default(['timestamp'])
      .meta({
        description:
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `source_task_id, source_dag_id, source_run_id, source_map_index, timestamp`',
      })
      .exactOptional(),
    asset_id: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
    trigger_id: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({
            description: "Return only the events of the assets this trigger's watchers watch.",
          })
          .nullable(),
      )
      .exactOptional(),
    source_dag_id: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
    source_task_id: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
    source_task_instance_id: z
      .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
    source_run_id: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
    source_map_index: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
    partition_key: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
    partition_key_regexp_pattern: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description: 'Filter results by matching this regular expression against the field value.',
      })
      .exactOptional(),
    name_pattern: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
      })
      .exactOptional(),
    name_prefix_pattern: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
      })
      .exactOptional(),
    extra: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({
        description:
          'Filter by JSON key-value pairs. Repeat for multiple conditions (AND logic). Format: key=value (e.g. extra=region=us&extra=env=prod).',
      })
      .exactOptional(),
    timestamp_gte: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    timestamp_gt: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    timestamp_lte: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    timestamp_lt: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
  }),
  response: AssetEventCollectionResponseSchema,
})

export const postApiV2AssetsEventsHandler = defineHandler({
  json: CreateAssetEventsBodySchema,
  response: AssetEventResponseSchema,
})

export const postApiV2AssetsAssetIdMaterializeHandler = defineHandler({
  param: z.object({
    asset_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: MaterializeAssetBodySchema,
  response: DAGRunResponseSchema,
})

export const getApiV2AssetsAssetIdQueuedEventsHandler = defineHandler({
  param: z.object({
    asset_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    before: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
  }),
  response: QueuedEventCollectionResponseSchema,
})

export const deleteApiV2AssetsAssetIdQueuedEventsHandler = defineHandler({
  param: z.object({
    asset_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    before: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
    partition_key: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Delete queued events of partitioned assets emitted for this partition key whose Dag run has not been created yet, instead of queued events of non-partitioned assets. The key is matched against the partition key the asset event was emitted for, not against the partition keys of the Dag runs the event feeds; a partition mapper can make them differ.',
      })
      .exactOptional(),
  }),
})

export const getApiV2AssetsAssetIdHandler = defineHandler({
  param: z.object({
    asset_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: AssetResponseSchema,
})

export const getApiV2DagsDagIdAssetsQueuedEventsHandler = defineHandler({
  param: z.object({ dag_id: z.string() }),
  query: z.object({
    before: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
  }),
  response: QueuedEventCollectionResponseSchema,
})

export const deleteApiV2DagsDagIdAssetsQueuedEventsHandler = defineHandler({
  param: z.object({ dag_id: z.string() }),
  query: z.object({
    before: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
    partition_key: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Delete queued events of partitioned assets emitted for this partition key whose Dag run has not been created yet, instead of queued events of non-partitioned assets. The key is matched against the partition key the asset event was emitted for, not against the partition keys of the Dag runs the event feeds; a partition mapper can make them differ.',
      })
      .exactOptional(),
  }),
})

export const getApiV2DagsDagIdAssetsAssetIdQueuedEventsHandler = defineHandler({
  param: z.object({
    dag_id: z.string(),
    asset_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    before: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
  }),
  response: QueuedEventResponseSchema,
})

export const deleteApiV2DagsDagIdAssetsAssetIdQueuedEventsHandler = defineHandler({
  param: z.object({
    dag_id: z.string(),
    asset_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    before: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
    partition_key: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Delete queued events of partitioned assets emitted for this partition key whose Dag run has not been created yet, instead of queued events of non-partitioned assets. The key is matched against the partition key the asset event was emitted for, not against the partition keys of the Dag runs the event feeds; a partition mapper can make them differ.',
      })
      .exactOptional(),
  }),
})

export const getApiV2BackfillsHandler = defineHandler({
  query: z.object({
    dag_id: z.string(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(50)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
    order_by: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .default(['id'])
      .meta({
        description:
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id`',
      })
      .exactOptional(),
  }),
  response: BackfillCollectionResponseSchema,
})

export const postApiV2BackfillsHandler = defineHandler({
  json: BackfillPostBodySchema,
  response: BackfillResponseSchema,
})

export const getApiV2BackfillsBackfillIdHandler = defineHandler({
  param: z.object({
    backfill_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(0),
    ),
  }),
  response: BackfillResponseSchema,
})

export const getApiV2BackfillsBackfillIdDagRunsHandler = defineHandler({
  param: z.object({
    backfill_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(0),
    ),
  }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(50)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
    order_by: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .default(['sort_ordinal'])
      .meta({
        description:
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, sort_ordinal`',
      })
      .exactOptional(),
  }),
  response: BackfillDagRunCollectionResponseSchema,
})

export const putApiV2BackfillsBackfillIdPauseHandler = defineHandler({
  param: z.object({
    backfill_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(0),
    ),
  }),
  response: BackfillResponseSchema,
})

export const putApiV2BackfillsBackfillIdUnpauseHandler = defineHandler({
  param: z.object({
    backfill_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(0),
    ),
  }),
  response: BackfillResponseSchema,
})

export const putApiV2BackfillsBackfillIdCancelHandler = defineHandler({
  param: z.object({
    backfill_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(0),
    ),
  }),
  response: BackfillResponseSchema,
})

export const postApiV2BackfillsDryRunHandler = defineHandler({
  json: BackfillPostBodySchema,
  response: DryRunBackfillCollectionResponseSchema,
})

export const getApiV2ConnectionsConnectionIdHandler = defineHandler({
  param: z.object({ connection_id: z.string() }),
  response: ConnectionResponseSchema,
})

export const deleteApiV2ConnectionsConnectionIdHandler = defineHandler({
  param: z.object({ connection_id: z.string() }),
})

export const patchApiV2ConnectionsConnectionIdHandler = defineHandler({
  param: z.object({ connection_id: z.string() }),
  query: z.object({
    update_mask: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
  }),
  json: ConnectionBodySchema,
  response: ConnectionResponseSchema,
})

export const getApiV2ConnectionsEnqueueTestHandler = defineHandler({
  header: z.object({ 'airflow-connection-test-token': z.string() }),
  response: AsyncConnectionTestResponseSchema,
})

export const postApiV2ConnectionsEnqueueTestHandler = defineHandler({
  json: ConnectionTestRequestBodySchema,
  response: ConnectionTestQueuedResponseSchema,
})

export const getApiV2ConnectionsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(50)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
    order_by: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .default(['id'])
      .meta({
        description:
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `conn_id, conn_type, description, host, port, id, team_name, connection_id`',
      })
      .exactOptional(),
    connection_id_pattern: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `connection_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
      })
      .exactOptional(),
    connection_id_prefix_pattern: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
      })
      .exactOptional(),
  }),
  response: ConnectionCollectionResponseSchema,
})

export const postApiV2ConnectionsHandler = defineHandler({
  json: ConnectionBodySchema,
  response: ConnectionResponseSchema,
})

export const patchApiV2ConnectionsHandler = defineHandler({
  json: BulkBodyConnectionBodySchema,
  response: BulkResponseSchema,
})

export const postApiV2ConnectionsTestHandler = defineHandler({
  json: ConnectionBodySchema,
  response: ConnectionTestResponseSchema,
})

export const postApiV2ConnectionsDefaultsHandler = defineHandler({})

export const getApiV2DagsDagIdDagRunsDagRunIdHandler = defineHandler({
  param: z.object({ dag_id: z.string(), dag_run_id: z.string() }),
  response: DAGRunResponseSchema,
})

export const deleteApiV2DagsDagIdDagRunsDagRunIdHandler = defineHandler({
  param: z.object({ dag_id: z.string(), dag_run_id: z.string() }),
})

export const patchApiV2DagsDagIdDagRunsDagRunIdHandler = defineHandler({
  param: z.object({ dag_id: z.string(), dag_run_id: z.string() }),
  query: z.object({
    update_mask: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
  }),
  json: DAGRunPatchBodySchema,
  response: DAGRunResponseSchema,
})

export const getApiV2DagsDagIdDagRunsHandler = defineHandler({
  param: z.object({ dag_id: z.string() }),
  query: z.object({
    partition_date_gte: z
      .union([z.iso.date(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          "Inclusive lower bound of the partition_date window, interpreted as a local calendar day in the Dag's timetable timezone. Runs from the start of this day onwards match.",
      })
      .exactOptional(),
    partition_date_lte: z
      .union([z.iso.date(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          "Inclusive upper bound of the partition_date window, interpreted as a local calendar day in the Dag's timetable timezone. The whole day is included: runs up to the end of this day match.",
      })
      .exactOptional(),
    cursor: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Cursor for keyset-based pagination. Pass an empty string for the first page, then use ``next_cursor`` from the response. When ``cursor`` is provided, ``offset`` is ignored.',
      })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(50)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
    run_after_gte: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    run_after_gt: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    run_after_lte: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    run_after_lt: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    logical_date_gte: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    logical_date_gt: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    logical_date_lte: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    logical_date_lt: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    start_date_gte: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    start_date_gt: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    start_date_lte: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    start_date_lt: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    end_date_gte: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    end_date_gt: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    end_date_lte: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    end_date_lt: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    duration_gte: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
    duration_gt: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
    duration_lte: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
    duration_lt: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
    updated_at_gte: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    updated_at_gt: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    updated_at_lte: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    updated_at_lt: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    conf_contains: z.string().exactOptional(),
    run_type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    state: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    dag_version: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
        ),
      )
      .exactOptional(),
    bundle_version: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
    teams: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    tags_match_mode: z
      .union([
        z.enum(['any', 'all']),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    order_by: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .default(['id'])
      .meta({
        description:
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, state, dag_id, run_id, logical_date, partition_date, run_after, start_date, end_date, updated_at, conf, duration, dag_run_id`',
      })
      .exactOptional(),
    run_id_pattern: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `run_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
      })
      .exactOptional(),
    run_id_prefix_pattern: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
      })
      .exactOptional(),
    triggering_user_name_pattern: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `triggering_user_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
      })
      .exactOptional(),
    triggering_user_name_prefix_pattern: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
      })
      .exactOptional(),
    dag_id_pattern: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `dag_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
      })
      .exactOptional(),
    dag_id_prefix_pattern: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
      })
      .exactOptional(),
    partition_key_pattern: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Case-insensitive substring match (SQL `ILIKE`). Here `|` is matched literally, not as OR. Slower than `partition_key_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
      })
      .exactOptional(),
    partition_key_prefix_pattern: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Case-sensitive, index-friendly prefix match. Here `|` is matched literally, not as OR. See "Filtering with pattern parameters".',
      })
      .exactOptional(),
    consuming_asset_pattern: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Case-insensitive substring match against the consuming asset name or URI. Unlike the wildcard `*_pattern` parameters, `%` and `_` are matched literally, `|` is not an OR separator, and `~` does not match everything.',
      })
      .exactOptional(),
  }),
  response: DAGRunCollectionResponseSchema,
})

export const postApiV2DagsDagIdDagRunsHandler = defineHandler({
  param: z.object({ dag_id: z.any() }),
  json: TriggerDAGRunPostBodySchema,
  response: DAGRunResponseSchema,
})

export const patchApiV2DagsDagIdDagRunsHandler = defineHandler({
  param: z.object({ dag_id: z.string() }),
  json: BulkBodyBulkDAGRunBodySchema,
  response: BulkResponseSchema,
})

export const getApiV2DagsDagIdDagRunsDagRunIdUpstreamAssetEventsHandler = defineHandler({
  param: z.object({ dag_id: z.string(), dag_run_id: z.string() }),
  response: AssetEventCollectionResponseSchema,
})

export const postApiV2DagsDagIdDagRunsDagRunIdClearHandler = defineHandler({
  param: z.object({ dag_id: z.string(), dag_run_id: z.string() }),
  json: DAGRunClearBodySchema,
  response: z.union([ClearTaskInstanceCollectionResponseSchema, DAGRunResponseSchema]),
})

export const getApiV2DagsDagIdDagRunsDagRunIdWaitHandler = defineHandler({
  param: z.object({ dag_id: z.string(), dag_run_id: z.string() }),
  query: z.object({
    interval: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().gt(0),
      )
      .meta({ description: 'Seconds to wait between dag run state checks' }),
    result: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({
            description:
              'Collect result XCom from task. Can be set multiple times. If unset, return value of the return task as specified in the dag (in present) is returned by default.',
          })
          .nullable(),
      )
      .exactOptional(),
  }),
  response: z.any(),
})

export const postApiV2DagsDagIdDagRunsListHandler = defineHandler({
  param: z.object({ dag_id: z.literal('~') }),
  json: DAGRunsBatchBodySchema,
  response: DAGRunCollectionResponseSchema,
})

export const postApiV2DagsDagIdClearDagRunsHandler = defineHandler({
  param: z.object({ dag_id: z.string() }),
  json: BulkDAGRunClearBodySchema,
  response: z.union([ClearTaskInstanceCollectionResponseSchema, DAGRunCollectionResponseSchema]),
})

export const postApiV2DagsDagIdClearPartitionsHandler = defineHandler({
  param: z.object({ dag_id: z.string() }),
  json: ClearPartitionsBodySchema,
  response: ClearPartitionsResponseSchema,
})

export const getApiV2DagSourcesDagIdHandler = defineHandler({
  param: z.object({ dag_id: z.string() }),
  query: z.object({
    version_number: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
  }),
  header: z.object({
    accept: z.enum(['application/json', 'text/plain', '*/*']).default('*/*').exactOptional(),
  }),
  response: DAGSourceResponseSchema,
})

export const getApiV2DagBundlesHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(50)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
    order_by: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .default(['name'])
      .meta({
        description:
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `name, version, last_refreshed, active`',
      })
      .exactOptional(),
  }),
  response: DagBundleCollectionResponseSchema,
})

export const getApiV2DagBundlesBundleNameHandler = defineHandler({
  param: z.object({ bundle_name: z.string() }),
  response: DagBundleDetailResponseSchema,
})

export const getApiV2DagBundlesBundleNameFilesHandler = defineHandler({
  param: z.object({ bundle_name: z.string() }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(50)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
  }),
  response: DagBundleFileCollectionResponseSchema,
})

export const getApiV2DagStatsHandler = defineHandler({
  query: z.object({
    dag_ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: DagStatsCollectionResponseSchema,
})

export const getApiV2ConfigHandler = defineHandler({
  query: z.object({
    section: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
  }),
  header: z.object({
    accept: z.enum(['application/json', 'text/plain', '*/*']).default('*/*').exactOptional(),
  }),
  response: ConfigSchema,
})

export const getApiV2ConfigSectionSectionOptionOptionHandler = defineHandler({
  param: z.object({ section: z.string(), option: z.string() }),
  header: z.object({
    accept: z.enum(['application/json', 'text/plain', '*/*']).default('*/*').exactOptional(),
  }),
  response: ConfigSchema,
})

export const getApiV2DagWarningsHandler = defineHandler({
  query: z.object({
    dag_id: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
    warning_type: z
      .union([
        DagWarningTypeSchema,
        z
          .string()
          .regex(/^[a-z][a-z0-9_]*:[a-z0-9_.\-]+$/)
          .max(50),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(50)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
    order_by: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .default(['dag_id'])
      .meta({
        description:
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `dag_id, warning_type, message, timestamp`',
      })
      .exactOptional(),
  }),
  response: DAGWarningCollectionResponseSchema,
})

export const getApiV2DagsHandler = defineHandler({
  query: z.object({
    is_scheduled: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([z.stringbool(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description: 'Filter Dags by whether their timetable can create scheduled runs.',
          })
          .nullable(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(50)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
    tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    tags_match_mode: z
      .union([
        z.enum(['any', 'all']),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    owners: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    dag_id_pattern: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `dag_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
      })
      .exactOptional(),
    dag_id_prefix_pattern: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
      })
      .exactOptional(),
    dag_display_name_pattern: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `dag_display_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
      })
      .exactOptional(),
    dag_display_name_prefix_pattern: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
      })
      .exactOptional(),
    exclude_stale: z.stringbool().default(true).exactOptional(),
    paused: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([z.stringbool(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .nullable(),
      )
      .exactOptional(),
    has_import_errors: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([z.stringbool(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Filter Dags by having import errors. Only Dags that have been successfully loaded before will be returned.',
          })
          .nullable(),
      )
      .exactOptional(),
    last_dag_run_state: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            DagRunStateSchema,
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
    bundle_name: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
    bundle_version: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
    has_asset_schedule: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([z.stringbool(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Filter Dags with asset-based scheduling' })
          .nullable(),
      )
      .exactOptional(),
    asset_dependency: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: 'Filter Dags by asset dependency (name or URI)' })
      .exactOptional(),
    dag_run_start_date_gte: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    dag_run_start_date_gt: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    dag_run_start_date_lte: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    dag_run_start_date_lt: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    dag_run_end_date_gte: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    dag_run_end_date_gt: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    dag_run_end_date_lte: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    dag_run_end_date_lt: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    dag_run_state: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    order_by: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .default(['dag_id'])
      .meta({
        description:
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `dag_id, dag_display_name, next_dagrun, last_run_state, last_run_start_date`',
      })
      .exactOptional(),
    is_favorite: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([z.stringbool(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .nullable(),
      )
      .exactOptional(),
    timetable_type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: DAGCollectionResponseSchema,
})

export const patchApiV2DagsHandler = defineHandler({
  query: z.object({
    update_mask: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(50)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
    tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    tags_match_mode: z
      .union([
        z.enum(['any', 'all']),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    owners: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    dag_id_pattern: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `dag_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
      })
      .exactOptional(),
    dag_id_prefix_pattern: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
      })
      .exactOptional(),
    exclude_stale: z.stringbool().default(true).exactOptional(),
    paused: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([z.stringbool(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .nullable(),
      )
      .exactOptional(),
  }),
  json: DAGPatchBodySchema,
  response: DAGCollectionResponseSchema,
})

export const getApiV2DagsDagIdHandler = defineHandler({
  param: z.object({ dag_id: z.string() }),
  response: DAGResponseSchema,
})

export const deleteApiV2DagsDagIdHandler = defineHandler({
  param: z.object({ dag_id: z.string() }),
  response: z.any(),
})

export const patchApiV2DagsDagIdHandler = defineHandler({
  param: z.object({ dag_id: z.string() }),
  query: z.object({
    update_mask: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
  }),
  json: DAGPatchBodySchema,
  response: DAGResponseSchema,
})

export const getApiV2DagsDagIdDetailsHandler = defineHandler({
  param: z.object({ dag_id: z.string() }),
  response: DAGDetailsResponseSchema,
})

export const patchApiV2DagsBulkHandler = defineHandler({
  json: BulkBodyBulkDAGBodySchema,
  response: BulkResponseSchema,
})

export const postApiV2DagsDagIdFavoriteHandler = defineHandler({
  param: z.object({ dag_id: z.string() }),
})

export const postApiV2DagsDagIdUnfavoriteHandler = defineHandler({
  param: z.object({ dag_id: z.string() }),
})

export const getApiV2EventLogsEventLogIdHandler = defineHandler({
  param: z.object({
    event_log_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: EventLogResponseSchema,
})

export const getApiV2EventLogsHandler = defineHandler({
  query: z.object({
    region_id: z
      .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
    region_index: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(-1),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
    cursor: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Cursor for keyset-based pagination. Pass an empty string for the first page, then use ``next_cursor`` from the response. When ``cursor`` is provided, ``offset`` is ignored.',
      })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(50)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
    order_by: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .default(['id'])
      .meta({
        description:
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, dttm, dag_id, task_id, run_id, event, logical_date, owner, owner_display_name, extra, when, event_log_id`',
      })
      .exactOptional(),
    dag_id: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
    task_id: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
    task_instance_id: z
      .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
    run_id: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
    map_index: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
    try_number: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
    owner: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
    event: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
    excluded_events: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
    included_events: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
    before: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    after: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    dag_id_pattern: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `dag_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
      })
      .exactOptional(),
    task_id_pattern: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `task_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
      })
      .exactOptional(),
    run_id_pattern: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `run_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
      })
      .exactOptional(),
    owner_pattern: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `owner_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
      })
      .exactOptional(),
    owner_display_name_pattern: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `owner_display_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
      })
      .exactOptional(),
    event_pattern: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `event_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
      })
      .exactOptional(),
    dag_id_prefix_pattern: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
      })
      .exactOptional(),
    task_id_prefix_pattern: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
      })
      .exactOptional(),
    run_id_prefix_pattern: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
      })
      .exactOptional(),
    owner_prefix_pattern: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
      })
      .exactOptional(),
    owner_display_name_prefix_pattern: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
      })
      .exactOptional(),
    event_prefix_pattern: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
      })
      .exactOptional(),
    teams: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: EventLogCollectionResponseSchema,
})

export const getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLinksHandler = defineHandler({
  param: z.object({ dag_id: z.string(), dag_run_id: z.string(), task_id: z.string() }),
  query: z.object({
    map_index: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(-1)
      .exactOptional(),
    region_id: z
      .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
    region_index: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(-1),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
    try_number: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
  }),
  response: ExtraLinkCollectionResponseSchema,
})

export const getApiV2ImportErrorsImportErrorIdHandler = defineHandler({
  param: z.object({
    import_error_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: ImportErrorResponseSchema,
})

export const getApiV2ImportErrorsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(50)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
    order_by: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .default(['id'])
      .meta({
        description:
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, timestamp, filename, source_reference, bundle_name, stacktrace, import_error_id`',
      })
      .exactOptional(),
    filename_pattern: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `filename_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
      })
      .exactOptional(),
    filename_prefix_pattern: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
      })
      .exactOptional(),
    filename: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Exact filename match. Returns only the import error for this specific file path.',
      })
      .exactOptional(),
    bundle_name: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Exact bundle name match. Returns only import errors from this specific bundle.',
      })
      .exactOptional(),
  }),
  response: ImportErrorCollectionResponseSchema,
})

export const getApiV2JobsHandler = defineHandler({
  query: z.object({
    start_date_gte: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    start_date_gt: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    start_date_lte: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    start_date_lt: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    end_date_gte: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    end_date_gt: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    end_date_lte: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    end_date_lt: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(50)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
    order_by: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .default(['id'])
      .meta({
        description:
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, dag_id, state, job_type, start_date, end_date, latest_heartbeat, executor_class, hostname, unixname`',
      })
      .exactOptional(),
    job_state: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
    dag_id: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
    job_type: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
    hostname: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
    executor_class: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
    teams: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    is_alive: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([z.stringbool(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .nullable(),
      )
      .exactOptional(),
  }),
  response: JobCollectionResponseSchema,
})

export const getApiV2PluginsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(50)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
  }),
  response: PluginCollectionResponseSchema,
})

export const getApiV2PluginsImportErrorsHandler = defineHandler({
  response: PluginImportErrorCollectionResponseSchema,
})

export const getApiV2PoolsPoolNameHandler = defineHandler({
  param: z.object({ pool_name: z.string() }),
  response: PoolResponseSchema,
})

export const deleteApiV2PoolsPoolNameHandler = defineHandler({
  param: z.object({ pool_name: z.string() }),
})

export const patchApiV2PoolsPoolNameHandler = defineHandler({
  param: z.object({ pool_name: z.string() }),
  query: z.object({
    update_mask: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
  }),
  json: PoolPatchBodySchema,
  response: PoolResponseSchema,
})

export const getApiV2PoolsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(50)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
    order_by: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .default(['id'])
      .meta({
        description:
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, pool, name`',
      })
      .exactOptional(),
    pool_name_pattern: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `pool_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
      })
      .exactOptional(),
    pool_name_prefix_pattern: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
      })
      .exactOptional(),
  }),
  response: PoolCollectionResponseSchema,
})

export const postApiV2PoolsHandler = defineHandler({
  json: PoolBodySchema,
  response: PoolResponseSchema,
})

export const patchApiV2PoolsHandler = defineHandler({
  json: BulkBodyPoolBodySchema,
  response: BulkResponseSchema,
})

export const getApiV2ProvidersHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(50)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
  }),
  response: ProviderCollectionResponseSchema,
})

export const getApiV2ProvidersProviderNameHandler = defineHandler({
  param: z.object({ provider_name: z.string() }),
  response: ProviderDetailsResponseSchema,
})

export const getApiV2AssetsAssetIdStateStoreHandler = defineHandler({
  param: z.object({
    asset_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(50)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
  }),
  response: AssetStateStoreCollectionResponseSchema,
})

export const deleteApiV2AssetsAssetIdStateStoreHandler = defineHandler({
  param: z.object({
    asset_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getApiV2AssetsAssetIdStateStoreKeyHandler = defineHandler({
  param: z.object({
    key: z.string(),
    asset_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: AssetStateStoreResponseSchema,
})

export const putApiV2AssetsAssetIdStateStoreKeyHandler = defineHandler({
  param: z.object({
    key: z.string(),
    asset_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: AssetStateStoreBodySchema,
})

export const deleteApiV2AssetsAssetIdStateStoreKeyHandler = defineHandler({
  param: z.object({
    key: z.string(),
    asset_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreHandler = defineHandler({
  param: z.object({ dag_id: z.string(), dag_run_id: z.string(), task_id: z.string() }),
  query: z.object({
    map_index: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(-1)
      .exactOptional(),
    region_id: z
      .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
    region_index: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(-1),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(50)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
    include_reserved: z
      .stringbool()
      .default(false)
      .meta({ description: 'Include keys starting with ``__airflow_``, which Airflow writes.' })
      .exactOptional(),
  }),
  response: TaskStateStoreCollectionResponseSchema,
})

export const deleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreHandler =
  defineHandler({
    param: z.object({ dag_id: z.string(), dag_run_id: z.string(), task_id: z.string() }),
    query: z.object({
      map_index: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(-1),
        )
        .default(-1)
        .exactOptional(),
      region_id: z
        .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
        .exactOptional(),
      region_index: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(-1),
              ),
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .nullable(),
        )
        .exactOptional(),
      all_map_indices: z.stringbool().default(false).exactOptional(),
    }),
  })

export const getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKeyHandler =
  defineHandler({
    param: z.object({
      key: z.string(),
      dag_id: z.string(),
      dag_run_id: z.string(),
      task_id: z.string(),
    }),
    query: z.object({
      map_index: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(-1)
        .exactOptional(),
      region_id: z
        .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
        .exactOptional(),
      region_index: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(-1),
              ),
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .nullable(),
        )
        .exactOptional(),
    }),
    response: TaskStateStoreResponseSchema,
  })

export const putApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKeyHandler =
  defineHandler({
    param: z.object({
      key: z.string(),
      dag_id: z.string(),
      dag_run_id: z.string(),
      task_id: z.string(),
    }),
    query: z.object({
      map_index: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(-1)
        .exactOptional(),
      region_id: z
        .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
        .exactOptional(),
      region_index: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(-1),
              ),
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .nullable(),
        )
        .exactOptional(),
    }),
    json: TaskStateStoreBodySchema,
  })

export const deleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKeyHandler =
  defineHandler({
    param: z.object({
      key: z.string(),
      dag_id: z.string(),
      dag_run_id: z.string(),
      task_id: z.string(),
    }),
    query: z.object({
      map_index: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(-1)
        .exactOptional(),
      region_id: z
        .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
        .exactOptional(),
      region_index: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(-1),
              ),
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .nullable(),
        )
        .exactOptional(),
    }),
  })

export const patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKeyHandler =
  defineHandler({
    param: z.object({
      key: z.string(),
      dag_id: z.string(),
      dag_run_id: z.string(),
      task_id: z.string(),
    }),
    query: z.object({
      map_index: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(-1)
        .exactOptional(),
      region_id: z
        .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
        .exactOptional(),
      region_index: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(-1),
              ),
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .nullable(),
        )
        .exactOptional(),
    }),
    json: TaskStateStorePatchBodySchema,
    response: z.any(),
  })

export const getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKeyHandler =
  defineHandler({
    param: z.object({
      dag_id: z.string(),
      task_id: z.string(),
      dag_run_id: z.string(),
      xcom_key: z.string(),
    }),
    query: z.object({
      map_index: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(-1)
        .exactOptional(),
      region_id: z
        .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
        .exactOptional(),
      region_index: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(-1),
              ),
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .nullable(),
        )
        .exactOptional(),
      deserialize: z.stringbool().default(false).exactOptional(),
      stringify: z.stringbool().default(false).exactOptional(),
    }),
    response: z.union([XComResponseNativeSchema, XComResponseStringSchema]),
  })

export const deleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKeyHandler =
  defineHandler({
    param: z.object({
      dag_id: z.string(),
      task_id: z.string(),
      dag_run_id: z.string(),
      xcom_key: z.string(),
    }),
    query: z.object({
      map_index: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(-1)
        .exactOptional(),
      region_id: z
        .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
        .exactOptional(),
      region_index: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(-1),
              ),
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .nullable(),
        )
        .exactOptional(),
    }),
  })

export const patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKeyHandler =
  defineHandler({
    param: z.object({
      dag_id: z.string(),
      task_id: z.string(),
      dag_run_id: z.string(),
      xcom_key: z.string(),
    }),
    json: XComUpdateBodySchema,
    response: XComResponseNativeSchema,
  })

export const getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesHandler = defineHandler({
  param: z.object({ dag_id: z.string(), dag_run_id: z.string(), task_id: z.string() }),
  query: z.object({
    xcom_key: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
    map_index: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(-1),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
    region_id: z
      .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
    region_index: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(-1),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
    exclude_internal_keys: z
      .stringbool()
      .default(false)
      .meta({
        description:
          'Leave out XComs whose keys Airflow reserves for itself, such as loop decision reasons and cross-Dag clear targets.',
      })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(50)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
    xcom_key_pattern: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `xcom_key_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
      })
      .exactOptional(),
    xcom_key_prefix_pattern: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
      })
      .exactOptional(),
    dag_display_name_pattern: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `dag_display_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
      })
      .exactOptional(),
    dag_display_name_prefix_pattern: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
      })
      .exactOptional(),
    run_id_pattern: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `run_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
      })
      .exactOptional(),
    run_id_prefix_pattern: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
      })
      .exactOptional(),
    task_id_pattern: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `task_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
      })
      .exactOptional(),
    task_id_prefix_pattern: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
      })
      .exactOptional(),
    map_index_filter: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
    logical_date_gte: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    logical_date_gt: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    logical_date_lte: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    logical_date_lt: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    run_after_gte: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    run_after_gt: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    run_after_lte: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    run_after_lt: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    teams: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    order_by: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .default(['dag_id', 'task_id', 'run_id', 'region_id', 'region_index', 'key'])
      .meta({
        description:
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `key, dag_id, run_id, task_id, map_index, region_id, region_index, timestamp, run_after`',
      })
      .exactOptional(),
  }),
  response: XComCollectionResponseSchema,
})

export const postApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesHandler = defineHandler(
  {
    param: z.object({ dag_id: z.string(), task_id: z.string(), dag_run_id: z.string() }),
    json: XComCreateBodySchema,
    response: XComResponseNativeSchema,
  },
)

export const getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdHandler = defineHandler({
  param: z.object({ dag_id: z.string(), dag_run_id: z.string(), task_id: z.string() }),
  query: z.object({
    region_id: z
      .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
    region_index: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(-1),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
  }),
  response: TaskInstanceResponseSchema,
})

export const deleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdHandler = defineHandler({
  param: z.object({ dag_id: z.string(), dag_run_id: z.string(), task_id: z.string() }),
  query: z.object({
    map_index: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(-1)
      .exactOptional(),
    region_id: z
      .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
    region_index: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(-1),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
  }),
  response: z.any(),
})

export const patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdHandler = defineHandler({
  param: z.object({ dag_id: z.string(), dag_run_id: z.string(), task_id: z.string() }),
  query: z.object({
    map_index: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
    update_mask: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
    region_id: z
      .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
    region_index: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
  }),
  json: PatchTaskInstanceBodySchema,
  response: TaskInstanceCollectionResponseSchema,
})

export const getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdListMappedHandler = defineHandler({
  param: z.object({ dag_id: z.string(), dag_run_id: z.string(), task_id: z.string() }),
  query: z.object({
    region_id: z
      .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
    region_index: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(-1),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
    run_after_gte: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    run_after_gt: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    run_after_lte: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    run_after_lt: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    logical_date_gte: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    logical_date_gt: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    logical_date_lte: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    logical_date_lt: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    start_date_gte: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    start_date_gt: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    start_date_lte: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    start_date_lt: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    end_date_gte: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    end_date_gt: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    end_date_lte: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    end_date_lt: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    updated_at_gte: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    updated_at_gt: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    updated_at_lte: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    updated_at_lt: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    duration_gte: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
    duration_gt: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
    duration_lte: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
    duration_lt: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
    state: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    pool: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    pool_name_pattern: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `pool_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
      })
      .exactOptional(),
    pool_name_prefix_pattern: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
      })
      .exactOptional(),
    queue: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    queue_name_pattern: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `queue_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
      })
      .exactOptional(),
    queue_name_prefix_pattern: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
      })
      .exactOptional(),
    executor: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    version_number: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
        ),
      )
      .exactOptional(),
    try_number: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
        ),
      )
      .exactOptional(),
    operator: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    operator_name_pattern: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `operator_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
      })
      .exactOptional(),
    operator_name_prefix_pattern: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
      })
      .exactOptional(),
    map_index: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
        ),
      )
      .exactOptional(),
    rendered_map_index_pattern: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `rendered_map_index_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
      })
      .exactOptional(),
    rendered_map_index_prefix_pattern: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
      })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(50)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
    order_by: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .default(['map_index'])
      .meta({
        description:
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, state, duration, start_date, end_date, map_index, try_number, logical_date, run_after, data_interval_start, data_interval_end, rendered_map_index, operator`',
      })
      .exactOptional(),
  }),
  response: TaskInstanceCollectionResponseSchema,
})

export const getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexDependenciesHandler =
  defineHandler({
    param: z.object({
      dag_id: z.string(),
      dag_run_id: z.string(),
      task_id: z.string(),
      map_index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
    query: z.object({
      region_id: z
        .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
        .exactOptional(),
      region_index: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(-1),
              ),
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .nullable(),
        )
        .exactOptional(),
    }),
    response: TaskDependencyCollectionResponseSchema,
  })

export const getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdDependenciesHandler = defineHandler(
  {
    param: z.object({ dag_id: z.string(), dag_run_id: z.string(), task_id: z.string() }),
    query: z.object({
      map_index: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(-1)
        .exactOptional(),
      region_id: z
        .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
        .exactOptional(),
      region_index: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(-1),
              ),
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .nullable(),
        )
        .exactOptional(),
    }),
    response: TaskDependencyCollectionResponseSchema,
  },
)

export const getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdTriesHandler = defineHandler({
  param: z.object({ dag_id: z.string(), dag_run_id: z.string(), task_id: z.string() }),
  query: z.object({
    map_index: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(-1)
      .exactOptional(),
    region_id: z
      .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
    region_index: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(-1),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
  }),
  response: TaskInstanceHistoryCollectionResponseSchema,
})

export const getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexTriesHandler =
  defineHandler({
    param: z.object({
      dag_id: z.string(),
      dag_run_id: z.string(),
      task_id: z.string(),
      map_index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
    query: z.object({
      region_id: z
        .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
        .exactOptional(),
      region_index: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(-1),
              ),
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .nullable(),
        )
        .exactOptional(),
    }),
    response: TaskInstanceHistoryCollectionResponseSchema,
  })

export const getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHandler = defineHandler({
  param: z.object({
    dag_id: z.string(),
    dag_run_id: z.string(),
    task_id: z.string(),
    map_index: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    region_id: z
      .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
    region_index: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(-1),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
  }),
  response: TaskInstanceResponseSchema,
})

export const patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHandler = defineHandler({
  param: z.object({
    dag_id: z.string(),
    dag_run_id: z.string(),
    task_id: z.string(),
    map_index: z.preprocess(
      (val) => (val === 'null' ? null : val),
      z
        .union([
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
          z.preprocess((val) => (val === 'null' ? null : val), z.null()),
        ])
        .nullable(),
    ),
  }),
  query: z.object({
    update_mask: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
    region_id: z
      .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
    region_index: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
  }),
  json: PatchTaskInstanceBodySchema,
  response: TaskInstanceCollectionResponseSchema,
})

export const getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesHandler = defineHandler({
  param: z.object({ dag_id: z.string(), dag_run_id: z.string() }),
  query: z.object({
    region_id: z
      .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
    region_index: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(-1),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
    loop_id: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: 'Task group id of a loop; matches every instance it produced.' })
      .exactOptional(),
    iteration: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({
            description:
              'Narrow ``loop_id`` to a single pass of that loop. Iterations count from one.',
          })
          .nullable(),
      )
      .exactOptional(),
    cursor: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Cursor for keyset-based pagination. Pass an empty string for the first page, then use ``next_cursor`` from the response. When ``cursor`` is provided, ``offset`` is ignored.',
      })
      .exactOptional(),
    task_id: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
    run_after_gte: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    run_after_gt: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    run_after_lte: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    run_after_lt: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    logical_date_gte: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    logical_date_gt: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    logical_date_lte: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    logical_date_lt: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    start_date_gte: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    start_date_gt: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    start_date_lte: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    start_date_lt: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    end_date_gte: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    end_date_gt: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    end_date_lte: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    end_date_lt: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    updated_at_gte: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    updated_at_gt: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    updated_at_lte: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    updated_at_lt: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    duration_gte: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
    duration_gt: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
    duration_lte: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
    duration_lt: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
    task_display_name_pattern: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `task_display_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
      })
      .exactOptional(),
    task_display_name_prefix_pattern: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Case-sensitive prefix match on task display name (`_task_display_property_value` else `task_id`). Index-friendly alternative to `task_display_name_pattern`; on large databases combine with `dag_id_prefix_pattern` (or a specific Dag in the path) so composite indexes apply. See "Filtering with pattern parameters".',
      })
      .exactOptional(),
    task_group_id: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Filter by exact task group ID. Returns all tasks within the specified task group.',
      })
      .exactOptional(),
    dag_id_pattern: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `dag_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
      })
      .exactOptional(),
    dag_id_prefix_pattern: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
      })
      .exactOptional(),
    run_id_pattern: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `run_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
      })
      .exactOptional(),
    run_id_prefix_pattern: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
      })
      .exactOptional(),
    state: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    pool: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    pool_name_pattern: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `pool_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
      })
      .exactOptional(),
    pool_name_prefix_pattern: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
      })
      .exactOptional(),
    queue: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    queue_name_pattern: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `queue_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
      })
      .exactOptional(),
    queue_name_prefix_pattern: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
      })
      .exactOptional(),
    executor: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    version_number: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
        ),
      )
      .exactOptional(),
    teams: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    try_number: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
        ),
      )
      .exactOptional(),
    operator: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    operator_name_pattern: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `operator_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
      })
      .exactOptional(),
    operator_name_prefix_pattern: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
      })
      .exactOptional(),
    map_index: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
        ),
      )
      .exactOptional(),
    rendered_map_index_pattern: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `rendered_map_index_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
      })
      .exactOptional(),
    rendered_map_index_prefix_pattern: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
      })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(50)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
    order_by: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .default(['map_index'])
      .meta({
        description:
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, state, duration, start_date, end_date, map_index, try_number, logical_date, run_after, data_interval_start, data_interval_end, rendered_map_index, operator`',
      })
      .exactOptional(),
  }),
  response: TaskInstanceCollectionResponseSchema,
})

export const patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesHandler = defineHandler({
  param: z.object({ dag_id: z.string(), dag_run_id: z.string() }),
  json: BulkBodyBulkTaskInstanceBodySchema,
  response: BulkResponseSchema,
})

export const postApiV2DagsDagIdDagRunsDagRunIdTaskInstancesListHandler = defineHandler({
  param: z.object({ dag_id: z.literal('~'), dag_run_id: z.literal('~') }),
  json: TaskInstancesBatchBodySchema,
  response: TaskInstanceCollectionResponseSchema,
})

export const getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdTriesTaskTryNumberHandler =
  defineHandler({
    param: z.object({
      dag_id: z.string(),
      dag_run_id: z.string(),
      task_id: z.string(),
      task_try_number: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
    query: z.object({
      map_index: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(-1)
        .exactOptional(),
      region_id: z
        .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
        .exactOptional(),
      region_index: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(-1),
              ),
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .nullable(),
        )
        .exactOptional(),
    }),
    response: TaskInstanceHistoryResponseSchema,
  })

export const getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexTriesTaskTryNumberHandler =
  defineHandler({
    param: z.object({
      dag_id: z.string(),
      dag_run_id: z.string(),
      task_id: z.string(),
      task_try_number: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      map_index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
    query: z.object({
      region_id: z
        .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
        .exactOptional(),
      region_index: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(-1),
              ),
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .nullable(),
        )
        .exactOptional(),
    }),
    response: TaskInstanceHistoryResponseSchema,
  })

export const postApiV2DagsDagIdClearTaskInstancesHandler = defineHandler({
  param: z.object({ dag_id: z.string() }),
  json: ClearTaskInstancesBodySchema,
  response: TaskInstanceCollectionResponseSchema,
})

export const patchApiV2DagsDagIdDagRunsDagRunIdTaskGroupInstancesGroupIdHandler = defineHandler({
  param: z.object({ dag_id: z.string(), dag_run_id: z.string(), group_id: z.string() }),
  query: z.object({
    update_mask: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
    region_id: z
      .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
    region_index: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
  }),
  json: PatchTaskInstanceBodySchema,
  response: TaskInstanceCollectionResponseSchema,
})

export const patchApiV2DagsDagIdDagRunsDagRunIdTaskGroupInstancesGroupIdDryRunHandler =
  defineHandler({
    param: z.object({ dag_id: z.string(), dag_run_id: z.string(), group_id: z.string() }),
    query: z.object({
      region_id: z
        .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
        .exactOptional(),
      region_index: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .nullable(),
        )
        .exactOptional(),
    }),
    json: PatchTaskInstanceBodySchema,
    response: TaskInstanceCollectionResponseSchema,
  })

export const patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexDryRunHandler =
  defineHandler({
    param: z.object({
      dag_id: z.string(),
      dag_run_id: z.string(),
      task_id: z.string(),
      map_index: z.preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      ),
    }),
    query: z.object({
      update_mask: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              ),
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .nullable(),
        )
        .exactOptional(),
      region_id: z
        .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
        .exactOptional(),
      region_index: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .nullable(),
        )
        .exactOptional(),
    }),
    json: PatchTaskInstanceBodySchema,
    response: TaskInstanceCollectionResponseSchema,
  })

export const patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdDryRunHandler = defineHandler({
  param: z.object({ dag_id: z.string(), dag_run_id: z.string(), task_id: z.string() }),
  query: z.object({
    map_index: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
    update_mask: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
    region_id: z
      .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
    region_index: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
  }),
  json: PatchTaskInstanceBodySchema,
  response: TaskInstanceCollectionResponseSchema,
})

export const getApiV2DagsDagIdTasksHandler = defineHandler({
  param: z.object({ dag_id: z.string() }),
  query: z.object({ order_by: z.string().default('task_id').exactOptional() }),
  response: TaskCollectionResponseSchema,
})

export const getApiV2DagsDagIdTasksTaskIdHandler = defineHandler({
  param: z.object({ dag_id: z.string(), task_id: z.any() }),
  query: z.object({
    version_number: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
  }),
  response: TaskResponseSchema,
})

export const getApiV2TriggersHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(50)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
    order_by: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .default(['id'])
      .meta({
        description:
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, created_date, consecutive_failures, last_failed_at, last_event_at`',
      })
      .exactOptional(),
    kind: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(TriggerKindSchema),
      )
      .meta({ description: 'Return only triggers of these kinds.' })
      .exactOptional(),
    status: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(TriggerStatusSchema),
      )
      .meta({ description: 'Return only triggers with one of these statuses.' })
      .exactOptional(),
    triggerer_hostname: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: 'Return only the triggers assigned to the triggerer on this host.' })
      .exactOptional(),
    dag_id: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({ description: "Return only the triggers of this Dag's task instances and callbacks." })
      .exactOptional(),
    asset_id: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({ description: "Return only the triggers of this asset's watchers." })
          .nullable(),
      )
      .exactOptional(),
    scheduled_dag_id: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Return only the triggers of watchers on assets this Dag is scheduled on, directly or by an asset name or URI reference.',
      })
      .exactOptional(),
    teams: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ description: 'Return only the triggers of these teams.' })
      .exactOptional(),
  }),
  response: TriggerCollectionResponseSchema,
})

export const getApiV2TriggersTriggerIdHandler = defineHandler({
  param: z.object({
    trigger_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: TriggerDetailResponseSchema,
})

export const getApiV2VariablesVariableKeyHandler = defineHandler({
  param: z.object({ variable_key: z.string() }),
  response: VariableResponseSchema,
})

export const deleteApiV2VariablesVariableKeyHandler = defineHandler({
  param: z.object({ variable_key: z.string() }),
})

export const patchApiV2VariablesVariableKeyHandler = defineHandler({
  param: z.object({ variable_key: z.string() }),
  query: z.object({
    update_mask: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
  }),
  json: VariableBodySchema,
  response: VariableResponseSchema,
})

export const getApiV2VariablesHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(50)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
    order_by: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .default(['id'])
      .meta({
        description:
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `key, id, _val, description, is_encrypted, team_name`',
      })
      .exactOptional(),
    variable_key_pattern: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `variable_key_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
      })
      .exactOptional(),
    variable_key_prefix_pattern: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
      })
      .exactOptional(),
  }),
  response: VariableCollectionResponseSchema,
})

export const postApiV2VariablesHandler = defineHandler({
  json: VariableBodySchema,
  response: VariableResponseSchema,
})

export const patchApiV2VariablesHandler = defineHandler({
  json: BulkBodyVariableBodySchema,
  response: BulkResponseSchema,
})

export const getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLogsTryNumberHandler =
  defineHandler({
    param: z.object({
      dag_id: z.string(),
      dag_run_id: z.string(),
      task_id: z.string(),
      try_number: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      ),
    }),
    query: z.object({
      full_content: z.stringbool().default(false).exactOptional(),
      token: z
        .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
        .exactOptional(),
      map_index: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(-1)
        .exactOptional(),
      region_id: z
        .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
        .exactOptional(),
      region_index: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(-1),
              ),
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .nullable(),
        )
        .exactOptional(),
    }),
    header: z.object({
      accept: z
        .enum(['application/json', 'application/x-ndjson', '*/*'])
        .default('*/*')
        .exactOptional(),
    }),
    response: TaskInstancesLogResponseSchema,
  })

export const getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdExternalLogUrlTryNumberHandler =
  defineHandler({
    param: z.object({
      dag_id: z.string(),
      dag_run_id: z.string(),
      task_id: z.string(),
      try_number: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().gt(0),
      ),
    }),
    query: z.object({
      map_index: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(-1)
        .exactOptional(),
      region_id: z
        .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
        .exactOptional(),
      region_index: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(-1),
              ),
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .nullable(),
        )
        .exactOptional(),
    }),
    response: ExternalLogUrlResponseSchema,
  })

export const putApiV2ParseDagFileFileTokenHandler = defineHandler({
  param: z.object({ file_token: z.string() }),
  response: z.any(),
})

export const getApiV2DagTagsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(50)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
    order_by: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .default(['name'])
      .meta({
        description:
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `name`',
      })
      .exactOptional(),
    tag_name_pattern: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `tag_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
      })
      .exactOptional(),
    tag_name_prefix_pattern: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
      })
      .exactOptional(),
  }),
  response: DAGTagCollectionResponseSchema,
})

export const getApiV2DagsDagIdDagVersionsDiffHandler = defineHandler({
  param: z.object({ dag_id: z.string() }),
  query: z.object({
    base_version_number: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().gt(0),
      )
      .meta({ description: 'Version to compare from.' }),
    target_version_number: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().gt(0),
      )
      .meta({ description: 'Version to compare to.' }),
    max_changes: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().gt(0).max(5000),
      )
      .default(500)
      .meta({
        description:
          'Largest number of records `changes` may hold. A repeat of a path already recorded does not count towards it, and `truncated` says whether the bound dropped anything.',
      })
      .exactOptional(),
  }),
  response: DagVersionDiffResponseSchema,
})

export const getApiV2DagsDagIdDagVersionsVersionNumberHandler = defineHandler({
  param: z.object({
    dag_id: z.string(),
    version_number: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: DagVersionResponseSchema,
})

export const getApiV2DagsDagIdDagVersionsHandler = defineHandler({
  param: z.object({ dag_id: z.string() }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(50)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
    version_number: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    bundle_name: z.string().exactOptional(),
    bundle_version: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
    order_by: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .default(['id'])
      .meta({
        description:
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, version_number, bundle_name, bundle_version`',
      })
      .exactOptional(),
  }),
  response: DAGVersionCollectionResponseSchema,
})

export const getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHitlDetailsHandler =
  defineHandler({
    param: z.object({
      dag_id: z.string(),
      dag_run_id: z.string(),
      task_id: z.string(),
      map_index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
    query: z.object({
      region_id: z
        .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
        .exactOptional(),
      region_index: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .nullable(),
        )
        .exactOptional(),
    }),
    response: HITLDetailSchema,
  })

export const patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHitlDetailsHandler =
  defineHandler({
    param: z.object({
      dag_id: z.string(),
      dag_run_id: z.string(),
      task_id: z.string(),
      map_index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
    query: z.object({
      region_id: z
        .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
        .exactOptional(),
      region_index: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .nullable(),
        )
        .exactOptional(),
    }),
    json: UpdateHITLDetailPayloadSchema,
    response: HITLDetailResponseSchema,
  })

export const getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHitlDetailsTriesTryNumberHandler =
  defineHandler({
    param: z.object({
      dag_id: z.string(),
      dag_run_id: z.string(),
      task_id: z.string(),
      map_index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      try_number: z.preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      ),
    }),
    query: z.object({
      region_id: z
        .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
        .exactOptional(),
      region_index: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .nullable(),
        )
        .exactOptional(),
    }),
    response: HITLDetailHistorySchema,
  })

export const getApiV2DagsDagIdDagRunsDagRunIdHitlDetailsHandler = defineHandler({
  param: z.object({ dag_id: z.string(), dag_run_id: z.string() }),
  query: z.object({
    region_id: z
      .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
    region_index: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(-1),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(50)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
    order_by: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .default(['ti_id'])
      .meta({
        description:
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `ti_id, subject, responded_at, created_at, responded_by_user_id, responded_by_user_name, dag_id, run_id, task_display_name, run_after, rendered_map_index, task_instance_operator, task_instance_state`',
      })
      .exactOptional(),
    dag_id_pattern: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `dag_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
      })
      .exactOptional(),
    dag_id_prefix_pattern: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
      })
      .exactOptional(),
    task_id: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
    task_id_pattern: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `task_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
      })
      .exactOptional(),
    task_id_prefix_pattern: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
      })
      .exactOptional(),
    map_index: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .nullable(),
      )
      .exactOptional(),
    state: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    teams: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    response_received: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .union([z.stringbool(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .nullable(),
      )
      .exactOptional(),
    responded_by_user_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    responded_by_user_name: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    subject_search: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `subject_search` on large tables — see "Filtering with pattern parameters".',
      })
      .exactOptional(),
    body_search: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .meta({
        description:
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `body_search` on large tables — see "Filtering with pattern parameters".',
      })
      .exactOptional(),
    created_at_gte: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    created_at_gt: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    created_at_lte: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
    created_at_lt: z
      .union([
        z.iso.datetime({ offset: true }),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .exactOptional(),
  }),
  response: HITLDetailCollectionSchema,
})

export const getApiV2MonitorHealthHandler = defineHandler({ response: HealthInfoResponseSchema })

export const getApiV2VersionHandler = defineHandler({ response: VersionInfoSchema })

export const getApiV2AuthLoginHandler = defineHandler({
  query: z.object({
    next: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
  }),
  response: z.any(),
})

export const getApiV2AuthCliMetadataHandler = defineHandler({
  response: CliLoginMetadataResponseSchema,
})

export const getApiV2AuthLogoutHandler = defineHandler({ response: z.any() })
