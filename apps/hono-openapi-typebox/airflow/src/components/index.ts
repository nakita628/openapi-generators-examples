import { Type, type Static } from 'typebox'

export const AppBuilderMenuItemResponseSchema = Type.Object(
  {
    name: Type.String(),
    href: Type.String(),
    category: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  {
    ref: 'AppBuilderMenuItemResponse',
    description: 'Serializer for AppBuilder Menu Item responses.',
  },
)

export type AppBuilderMenuItemResponse = Static<typeof AppBuilderMenuItemResponseSchema>

export const AppBuilderViewResponseSchema = Type.Object(
  {
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    category: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    view: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    label: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'AppBuilderViewResponse', description: 'Serializer for AppBuilder View responses.' },
)

export type AppBuilderViewResponse = Static<typeof AppBuilderViewResponseSchema>

export const AssetAliasResponseSchema = Type.Object(
  { id: Type.Integer(), name: Type.String(), group: Type.String() },
  { ref: 'AssetAliasResponse', description: 'Asset alias serializer for responses.' },
)

export type AssetAliasResponse = Static<typeof AssetAliasResponseSchema>

export const AssetAliasCollectionResponseSchema = Type.Object(
  { asset_aliases: Type.Array(AssetAliasResponseSchema), total_entries: Type.Integer() },
  { ref: 'AssetAliasCollectionResponse', description: 'Asset alias collection response.' },
)

export type AssetAliasCollectionResponse = Static<typeof AssetAliasCollectionResponseSchema>

export const JsonValueSchema = Type.Any({ ref: 'JsonValue' })

export type JsonValue = Static<typeof JsonValueSchema>

export const DagScheduleAssetReferenceSchema = Type.Object(
  {
    dag_id: Type.String(),
    created_at: Type.String({ format: 'date-time' }),
    updated_at: Type.String({ format: 'date-time' }),
    team_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  {
    ref: 'DagScheduleAssetReference',
    description: 'Dag schedule reference serializer for assets.',
  },
)

export type DagScheduleAssetReference = Static<typeof DagScheduleAssetReferenceSchema>

export const TaskOutletAssetReferenceSchema = Type.Object(
  {
    dag_id: Type.String(),
    task_id: Type.String(),
    created_at: Type.String({ format: 'date-time' }),
    updated_at: Type.String({ format: 'date-time' }),
    team_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'TaskOutletAssetReference', description: 'Task outlet reference serializer for assets.' },
)

export type TaskOutletAssetReference = Static<typeof TaskOutletAssetReferenceSchema>

export const TaskInletAssetReferenceSchema = Type.Object(
  {
    dag_id: Type.String(),
    task_id: Type.String(),
    created_at: Type.String({ format: 'date-time' }),
    updated_at: Type.String({ format: 'date-time' }),
  },
  { ref: 'TaskInletAssetReference', description: 'Task inlet reference serializer for assets.' },
)

export type TaskInletAssetReference = Static<typeof TaskInletAssetReferenceSchema>

export const TriggerStatusSchema = Type.Union(
  [
    Type.Literal('pending'),
    Type.Literal('running'),
    Type.Literal('failing'),
    Type.Literal('orphaned'),
  ],
  {
    ref: 'TriggerStatus',
    description:
      "How a trigger is doing, worked out the same way for every kind from its row and its triggerer's heartbeat.",
  },
)

export type TriggerStatus = Static<typeof TriggerStatusSchema>

export const AssetWatcherResponseSchema = Type.Object(
  {
    name: Type.String(),
    trigger_id: Type.Integer({
      description: "The watcher's trigger; `GET /triggers/{trigger_id}` has its state.",
    }),
    created_date: Type.String({ format: 'date-time' }),
    status: TriggerStatusSchema,
  },
  { ref: 'AssetWatcherResponse', description: 'Asset watcher serializer for responses.' },
)

export type AssetWatcherResponse = Static<typeof AssetWatcherResponseSchema>

export const LastAssetEventResponseSchema = Type.Object(
  {
    id: Type.Optional(Type.Union([Type.Integer({ minimum: 0 }), Type.Null()])),
    timestamp: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
  },
  { ref: 'LastAssetEventResponse', description: 'Last asset event response serializer.' },
)

export type LastAssetEventResponse = Static<typeof LastAssetEventResponseSchema>

export const AssetResponseSchema = Type.Object(
  {
    id: Type.Integer(),
    name: Type.String(),
    uri: Type.String(),
    group: Type.String(),
    extra: Type.Optional(Type.Union([Type.Record(Type.String(), JsonValueSchema), Type.Null()])),
    created_at: Type.String({ format: 'date-time' }),
    updated_at: Type.String({ format: 'date-time' }),
    scheduled_dags: Type.Array(DagScheduleAssetReferenceSchema),
    producing_tasks: Type.Array(TaskOutletAssetReferenceSchema),
    consuming_tasks: Type.Array(TaskInletAssetReferenceSchema),
    aliases: Type.Array(AssetAliasResponseSchema),
    watchers: Type.Array(AssetWatcherResponseSchema),
    last_asset_event: Type.Optional(Type.Union([LastAssetEventResponseSchema, Type.Null()])),
  },
  { ref: 'AssetResponse', description: 'Asset serializer for responses.' },
)

export type AssetResponse = Static<typeof AssetResponseSchema>

export const AssetCollectionResponseSchema = Type.Object(
  { assets: Type.Array(AssetResponseSchema), total_entries: Type.Integer() },
  { ref: 'AssetCollectionResponse', description: 'Asset collection response.' },
)

export type AssetCollectionResponse = Static<typeof AssetCollectionResponseSchema>

export const AssetEventAccessControlSchema = Type.Object(
  {
    consumer_teams: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    allow_global: Type.Optional(Type.Boolean({ default: true })),
  },
  {
    ref: 'AssetEventAccessControl',
    additionalProperties: false,
    description: 'Access control settings for asset event consumer team filtering.',
  },
)

export type AssetEventAccessControl = Static<typeof AssetEventAccessControlSchema>

export const DagRunAssetReferenceSchema = Type.Object(
  {
    run_id: Type.String(),
    dag_id: Type.String(),
    logical_date: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    start_date: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    end_date: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    state: Type.String(),
    data_interval_start: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    data_interval_end: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    partition_key: Type.Union([Type.String(), Type.Null()]),
    triggering: Type.Boolean({
      description:
        "Whether this asset event triggered the referenced dag run. Only a run's most recent consumed asset event triggers it; earlier consumed events are included in the run but did not trigger it.",
    }),
  },
  { ref: 'DagRunAssetReference', description: 'DagRun serializer for asset responses.' },
)

export type DagRunAssetReference = Static<typeof DagRunAssetReferenceSchema>

export const AssetEventResponseSchema = Type.Object(
  {
    id: Type.Integer(),
    asset_id: Type.Integer(),
    uri: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    group: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    extra: Type.Optional(Type.Union([Type.Record(Type.String(), JsonValueSchema), Type.Null()])),
    source_task_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    source_dag_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    source_run_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    source_map_index: Type.Integer(),
    source_task_instance_id: Type.Optional(
      Type.Union([Type.String({ format: 'uuid' }), Type.Null()]),
    ),
    source_region_id: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    source_region_index: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    created_dagruns: Type.Array(DagRunAssetReferenceSchema),
    timestamp: Type.String({ format: 'date-time' }),
    partition_key: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'AssetEventResponse', description: 'Asset event serializer for responses.' },
)

export type AssetEventResponse = Static<typeof AssetEventResponseSchema>

export const AssetEventCollectionResponseSchema = Type.Object(
  { asset_events: Type.Array(AssetEventResponseSchema), total_entries: Type.Integer() },
  { ref: 'AssetEventCollectionResponse', description: 'Asset event collection response.' },
)

export type AssetEventCollectionResponse = Static<typeof AssetEventCollectionResponseSchema>

export const AssetExpressionAliasInfoSchema = Type.Object(
  { name: Type.String(), group: Type.String() },
  { ref: 'AssetExpressionAliasInfo', description: 'Body of an ``alias`` leaf node.' },
)

export type AssetExpressionAliasInfo = Static<typeof AssetExpressionAliasInfoSchema>

export const AssetExpressionAliasSchema = Type.Object(
  { alias: AssetExpressionAliasInfoSchema },
  {
    ref: 'AssetExpressionAlias',
    description: 'An asset alias leaf: ``{"alias": {"name": ..., "group": ...}}``.',
  },
)

export type AssetExpressionAlias = Static<typeof AssetExpressionAliasSchema>

export const AssetExpressionAssetInfoSchema = Type.Object(
  {
    uri: Type.Union([Type.String(), Type.Null()]),
    name: Type.Union([Type.String(), Type.Null()]),
    group: Type.String(),
    id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    hidden: Type.Optional(Type.Boolean({ default: false })),
  },
  {
    ref: 'AssetExpressionAssetInfo',
    description:
      'Body of an ``asset`` leaf node.\n\n``id`` is injected by ``DagModelOperation.update_dag_asset_expression`` when the expression is\npersisted; ``BaseAsset.as_expression()`` itself only emits ``uri``/``name``/``group``. It is left\noptional so a row persisted before id-enrichment (or migrated from the pre-3.0 dataset format)\ndegrades gracefully instead of failing response validation.\n\nA leaf the caller is not authorized to read is served with ``hidden`` set and ``uri``, ``name``\nand ``id`` blanked (see ``airflow.api_fastapi.common.asset_expression``), so the shape of the\nschedule stays visible without revealing which asset it waits on.',
  },
)

export type AssetExpressionAssetInfo = Static<typeof AssetExpressionAssetInfoSchema>

export const AssetExpressionAssetSchema = Type.Object(
  { asset: AssetExpressionAssetInfoSchema },
  {
    ref: 'AssetExpressionAsset',
    description: 'An asset leaf: ``{"asset": {"uri": ..., "name": ..., "group": ...}}``.',
  },
)

export type AssetExpressionAsset = Static<typeof AssetExpressionAssetSchema>

export const AssetExpressionRefSchema = Type.Object(
  { asset_ref: Type.Record(Type.String(), Type.String()) },
  {
    ref: 'AssetExpressionRef',
    description:
      'An unresolved asset reference leaf: ``{"asset_ref": {"name": ...}}`` or ``{"asset_ref": {"uri": ...}}``.',
  },
)

export type AssetExpressionRef = Static<typeof AssetExpressionRefSchema>

export const AssetExpressionAllSchema = Type.Cyclic(
  {
    AssetExpressionAnySchema: Type.Object(
      {
        any: Type.Array(
          Type.Union([
            AssetExpressionAssetSchema,
            AssetExpressionAliasSchema,
            AssetExpressionRefSchema,
            Type.Ref('AssetExpressionAnySchema'),
            Type.Ref('AssetExpressionAllSchema'),
          ]),
        ),
      },
      { description: 'An "or" node: ``{"any": [...]}`` -- satisfied when any child is satisfied.' },
    ),
    AssetExpressionAllSchema: Type.Object(
      {
        all: Type.Array(
          Type.Union([
            AssetExpressionAssetSchema,
            AssetExpressionAliasSchema,
            AssetExpressionRefSchema,
            Type.Ref('AssetExpressionAnySchema'),
            Type.Ref('AssetExpressionAllSchema'),
          ]),
        ),
      },
      {
        description:
          'An "and" node: ``{"all": [...]}`` -- satisfied when all children are satisfied.',
      },
    ),
  },
  'AssetExpressionAllSchema',
  { ref: 'AssetExpressionAll' },
)

export type AssetExpressionAll = Static<typeof AssetExpressionAllSchema>

export const AssetExpressionAnySchema = Type.Cyclic(
  {
    AssetExpressionAllSchema: Type.Object(
      {
        all: Type.Array(
          Type.Union([
            AssetExpressionAssetSchema,
            AssetExpressionAliasSchema,
            AssetExpressionRefSchema,
            Type.Ref('AssetExpressionAnySchema'),
            Type.Ref('AssetExpressionAllSchema'),
          ]),
        ),
      },
      {
        description:
          'An "and" node: ``{"all": [...]}`` -- satisfied when all children are satisfied.',
      },
    ),
    AssetExpressionAnySchema: Type.Object(
      {
        any: Type.Array(
          Type.Union([
            AssetExpressionAssetSchema,
            AssetExpressionAliasSchema,
            AssetExpressionRefSchema,
            Type.Ref('AssetExpressionAnySchema'),
            Type.Ref('AssetExpressionAllSchema'),
          ]),
        ),
      },
      { description: 'An "or" node: ``{"any": [...]}`` -- satisfied when any child is satisfied.' },
    ),
  },
  'AssetExpressionAnySchema',
  { ref: 'AssetExpressionAny' },
)

export type AssetExpressionAny = Static<typeof AssetExpressionAnySchema>

export const AssetStateStoreBodySchema = Type.Object(
  { value: JsonValueSchema },
  {
    ref: 'AssetStateStoreBody',
    additionalProperties: false,
    description: 'Request body for setting an asset state store value.',
  },
)

export type AssetStateStoreBody = Static<typeof AssetStateStoreBodySchema>

export const AssetStateStoreWriterKindSchema = Type.Union(
  [Type.Literal('task'), Type.Literal('watcher'), Type.Literal('api')],
  {
    ref: 'AssetStateStoreWriterKind',
    description:
      'Identifies what kind of writer last updated an asset state store entry.\n\n``TASK`` — written by a task via the execution API.\n``WATCHER`` — written by a ``BaseEventTrigger`` (no task instance).\n``API`` — written directly through the Core API (e.g. manual admin write).',
  },
)

export type AssetStateStoreWriterKind = Static<typeof AssetStateStoreWriterKindSchema>

export const AssetStateStoreLastUpdatedBySchema = Type.Object(
  {
    kind: AssetStateStoreWriterKindSchema,
    dag_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    run_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    task_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    map_index: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    task_instance_id: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    region_id: Type.Optional(Type.String({ format: 'uuid' })),
    region_index: Type.Optional(Type.Integer()),
    try_number: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  {
    ref: 'AssetStateStoreLastUpdatedBy',
    description: 'Writer info for the last write to an asset state store entry.',
  },
)

export type AssetStateStoreLastUpdatedBy = Static<typeof AssetStateStoreLastUpdatedBySchema>

export const AssetStateStoreResponseSchema = Type.Object(
  {
    key: Type.String(),
    value: JsonValueSchema,
    updated_at: Type.String({ format: 'date-time' }),
    last_updated_by: Type.Optional(Type.Union([AssetStateStoreLastUpdatedBySchema, Type.Null()])),
  },
  {
    ref: 'AssetStateStoreResponse',
    description: 'A single asset state store key/value pair with metadata.',
  },
)

export type AssetStateStoreResponse = Static<typeof AssetStateStoreResponseSchema>

export const AssetStateStoreCollectionResponseSchema = Type.Object(
  { asset_state_store: Type.Array(AssetStateStoreResponseSchema), total_entries: Type.Integer() },
  {
    ref: 'AssetStateStoreCollectionResponse',
    description: 'All asset state store entries for an asset.',
  },
)

export type AssetStateStoreCollectionResponse = Static<
  typeof AssetStateStoreCollectionResponseSchema
>

export const AsyncConnectionTestResponseSchema = Type.Object(
  {
    token: Type.String(),
    connection_id: Type.String(),
    state: Type.String(),
    result_message: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    created_at: Type.String({ format: 'date-time' }),
  },
  {
    ref: 'AsyncConnectionTestResponse',
    description: 'Response returned when polling for the status of an enqueued connection test.',
  },
)

export type AsyncConnectionTestResponse = Static<typeof AsyncConnectionTestResponseSchema>

export const ReprocessBehaviorSchema = Type.Union(
  [Type.Literal('failed'), Type.Literal('completed'), Type.Literal('none')],
  {
    ref: 'ReprocessBehavior',
    description: 'Internal enum for setting reprocess behavior in a backfill.\n\n:meta private:',
  },
)

export type ReprocessBehavior = Static<typeof ReprocessBehaviorSchema>

export const BackfillResponseSchema = Type.Object(
  {
    id: Type.Integer({ minimum: 0 }),
    dag_id: Type.String(),
    from_date: Type.String({ format: 'date-time' }),
    to_date: Type.String({ format: 'date-time' }),
    dag_run_conf: Type.Union([Type.Any(), Type.Null()]),
    is_paused: Type.Boolean(),
    reprocess_behavior: ReprocessBehaviorSchema,
    max_active_runs: Type.Integer(),
    created_at: Type.String({ format: 'date-time' }),
    completed_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    updated_at: Type.String({ format: 'date-time' }),
    dag_display_name: Type.String(),
  },
  { ref: 'BackfillResponse', description: 'Base serializer for Backfill.' },
)

export type BackfillResponse = Static<typeof BackfillResponseSchema>

export const BackfillCollectionResponseSchema = Type.Object(
  { backfills: Type.Array(BackfillResponseSchema), total_entries: Type.Integer() },
  {
    ref: 'BackfillCollectionResponse',
    description: 'Backfill Collection serializer for responses.',
  },
)

export type BackfillCollectionResponse = Static<typeof BackfillCollectionResponseSchema>

export const DagRunStateSchema = Type.Union(
  [
    Type.Literal('queued'),
    Type.Literal('running'),
    Type.Literal('success'),
    Type.Literal('failed'),
  ],
  {
    ref: 'DagRunState',
    description:
      'All possible states that a DagRun can be in.\n\nThese are "shared" with TaskInstanceState in some parts of the code,\nso please ensure that their values always match the ones with the\nsame name in TaskInstanceState.',
  },
)

export type DagRunState = Static<typeof DagRunStateSchema>

export const BackfillDagRunResponseSchema = Type.Object(
  {
    id: Type.Integer({ minimum: 0 }),
    backfill_id: Type.Integer({ minimum: 0 }),
    dag_id: Type.String(),
    dag_run_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    logical_date: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    partition_key: Type.Union([Type.String(), Type.Null()]),
    sort_ordinal: Type.Integer(),
    exception_reason: Type.Union([Type.String(), Type.Null()]),
    dag_run_state: Type.Optional(Type.Union([DagRunStateSchema, Type.Null()])),
  },
  {
    ref: 'BackfillDagRunResponse',
    description: 'Serializer for a single BackfillDagRun entry with joined DagRun state.',
  },
)

export type BackfillDagRunResponse = Static<typeof BackfillDagRunResponseSchema>

export const BackfillDagRunCollectionResponseSchema = Type.Object(
  { backfill_dag_runs: Type.Array(BackfillDagRunResponseSchema), total_entries: Type.Integer() },
  {
    ref: 'BackfillDagRunCollectionResponse',
    description: 'BackfillDagRun Collection serializer for responses.',
  },
)

export type BackfillDagRunCollectionResponse = Static<typeof BackfillDagRunCollectionResponseSchema>

export const BackfillPostBodySchema = Type.Object(
  {
    dag_id: Type.String(),
    from_date: Type.String({ format: 'date-time' }),
    to_date: Type.String({ format: 'date-time' }),
    run_backwards: Type.Optional(Type.Boolean({ default: false })),
    dag_run_conf: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    reprocess_behavior: Type.Optional(
      Type.Intersect([ReprocessBehaviorSchema], { default: 'none' }),
    ),
    max_active_runs: Type.Optional(Type.Integer({ minimum: 1, default: 10 })),
    run_on_latest_version: Type.Optional(
      Type.Union([Type.Boolean(), Type.Null()], {
        description:
          'Run on the latest bundle version of the Dag for each backfilled run. If not specified, falls back to the DAG-level ``rerun_with_latest_version`` parameter, then the ``[core] rerun_with_latest_version`` config option, and finally ``True`` (the historical default for backfills).',
      }),
    ),
    drain_dag: Type.Optional(
      Type.Boolean({
        description:
          'Drain the Dag together with the backfill. Draining changes the whole Dag: unfinished runs can start or resume except those held by paused backfills. No scheduled runs are created, and the Dag pauses once all unfinished runs finish. Paused backfills must be resumed for draining to complete. Requires the same permission as pausing the Dag. Ignored by the dry-run endpoint.',
        default: false,
      }),
    ),
  },
  {
    ref: 'BackfillPostBody',
    additionalProperties: false,
    description: 'Object used for create backfill request.',
  },
)

export type BackfillPostBody = Static<typeof BackfillPostBodySchema>

export const HealthStatusSchema = Type.Union([Type.Literal('healthy'), Type.Literal('unhealthy')], {
  ref: 'HealthStatus',
  description: 'Aggregate health of a component: whether it has at least one live instance.',
})

export type HealthStatus = Static<typeof HealthStatusSchema>

export const BaseInfoResponseSchema = Type.Object(
  { status: Type.Union([HealthStatusSchema, Type.Null()]) },
  { ref: 'BaseInfoResponse', description: 'Base info serializer for responses.' },
)

export type BaseInfoResponse = Static<typeof BaseInfoResponseSchema>

export const BulkActionNotOnExistenceSchema = Type.Union(
  [Type.Literal('fail'), Type.Literal('skip')],
  {
    ref: 'BulkActionNotOnExistence',
    description: 'Bulk Action to be taken if the entity does not exist.',
  },
)

export type BulkActionNotOnExistence = Static<typeof BulkActionNotOnExistenceSchema>

export const BulkActionOnExistenceSchema = Type.Union(
  [Type.Literal('fail'), Type.Literal('skip'), Type.Literal('overwrite')],
  {
    ref: 'BulkActionOnExistence',
    description: 'Bulk Action to be taken if the entity already exists or not.',
  },
)

export type BulkActionOnExistence = Static<typeof BulkActionOnExistenceSchema>

export const BulkActionResponseSchema = Type.Object(
  {
    success: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A list of unique id/key representing successful operations.',
        default: [],
      }),
    ),
    errors: Type.Optional(
      Type.Array(Type.Any(), {
        description:
          'A list of errors encountered during the operation, each containing details about the issue.',
        default: [],
      }),
    ),
  },
  {
    ref: 'BulkActionResponse',
    description:
      'Serializer for individual bulk action responses.\n\nRepresents the outcome of a single bulk operation (create, update, or delete).\nThe response includes a list of successful keys and any errors encountered during the operation.\nThis structure helps users understand which key actions succeeded and which failed.',
  },
)

export type BulkActionResponse = Static<typeof BulkActionResponseSchema>

export const DagSchedulingStateSchema = Type.Union(
  [Type.Literal('active'), Type.Literal('draining'), Type.Literal('paused')],
  {
    ref: 'DagSchedulingState',
    description: 'States controlling whether a Dag can create and schedule work.',
  },
)

export type DagSchedulingState = Static<typeof DagSchedulingStateSchema>

export const BulkDAGBodySchema = Type.Object(
  {
    is_paused: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    scheduling_state: Type.Optional(Type.Union([DagSchedulingStateSchema, Type.Null()])),
    dag_id: Type.String(),
  },
  {
    ref: 'BulkDAGBody',
    additionalProperties: false,
    description: 'Request body for bulk update of Dags.',
  },
)

export type BulkDAGBody = Static<typeof BulkDAGBodySchema>

export const BulkCreateActionBulkDAGBodySchema = Type.Object(
  {
    action: Type.Literal('create', { description: 'The action to be performed on the entities.' }),
    entities: Type.Array(BulkDAGBodySchema, { description: 'A list of entities to be created.' }),
    action_on_existence: Type.Optional(
      Type.Intersect([BulkActionOnExistenceSchema], { default: 'fail' }),
    ),
  },
  { ref: 'BulkCreateAction_BulkDAGBody_', additionalProperties: false },
)

export type BulkCreateActionBulkDAGBody = Static<typeof BulkCreateActionBulkDAGBodySchema>

export const BulkUpdateActionBulkDAGBodySchema = Type.Object(
  {
    action: Type.Literal('update', { description: 'The action to be performed on the entities.' }),
    entities: Type.Array(BulkDAGBodySchema, { description: 'A list of entities to be updated.' }),
    update_mask: Type.Optional(
      Type.Union([Type.Array(Type.String()), Type.Null()], {
        description:
          'A list of field names to update for each entity.Only these fields will be applied from the request body to the database model.Any extra fields provided will be ignored.',
      }),
    ),
    action_on_non_existence: Type.Optional(
      Type.Intersect([BulkActionNotOnExistenceSchema], { default: 'fail' }),
    ),
  },
  { ref: 'BulkUpdateAction_BulkDAGBody_', additionalProperties: false },
)

export type BulkUpdateActionBulkDAGBody = Static<typeof BulkUpdateActionBulkDAGBodySchema>

export const BulkDeleteActionBulkDAGBodySchema = Type.Object(
  {
    action: Type.Literal('delete', { description: 'The action to be performed on the entities.' }),
    entities: Type.Array(Type.Union([Type.String(), BulkDAGBodySchema]), {
      description: 'A list of entity id/key or entity objects to be deleted.',
    }),
    action_on_non_existence: Type.Optional(
      Type.Intersect([BulkActionNotOnExistenceSchema], { default: 'fail' }),
    ),
  },
  { ref: 'BulkDeleteAction_BulkDAGBody_', additionalProperties: false },
)

export type BulkDeleteActionBulkDAGBody = Static<typeof BulkDeleteActionBulkDAGBodySchema>

export const BulkBodyBulkDAGBodySchema = Type.Object(
  {
    actions: Type.Array(
      Type.Union([
        BulkCreateActionBulkDAGBodySchema,
        BulkUpdateActionBulkDAGBodySchema,
        BulkDeleteActionBulkDAGBodySchema,
      ]),
    ),
  },
  { ref: 'BulkBody_BulkDAGBody_', additionalProperties: false },
)

export type BulkBodyBulkDAGBody = Static<typeof BulkBodyBulkDAGBodySchema>

export const DagRunMutableStatesSchema = Type.Union(
  [Type.Literal('queued'), Type.Literal('success'), Type.Literal('failed')],
  {
    ref: 'DagRunMutableStates',
    description: 'Dag Run states from which the run may be mutated (patched, deleted).',
  },
)

export type DagRunMutableStates = Static<typeof DagRunMutableStatesSchema>

export const BulkDAGRunBodySchema = Type.Object(
  {
    dag_run_id: Type.String(),
    dag_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    state: Type.Optional(Type.Union([DagRunMutableStatesSchema, Type.Null()])),
    note: Type.Optional(Type.Union([Type.String({ maxLength: 1000 }), Type.Null()])),
  },
  {
    ref: 'BulkDAGRunBody',
    additionalProperties: false,
    description: 'Request body for bulk operations on Dag Runs.',
  },
)

export type BulkDAGRunBody = Static<typeof BulkDAGRunBodySchema>

export const BulkCreateActionBulkDAGRunBodySchema = Type.Object(
  {
    action: Type.Literal('create', { description: 'The action to be performed on the entities.' }),
    entities: Type.Array(BulkDAGRunBodySchema, {
      description: 'A list of entities to be created.',
    }),
    action_on_existence: Type.Optional(
      Type.Intersect([BulkActionOnExistenceSchema], { default: 'fail' }),
    ),
  },
  { ref: 'BulkCreateAction_BulkDAGRunBody_', additionalProperties: false },
)

export type BulkCreateActionBulkDAGRunBody = Static<typeof BulkCreateActionBulkDAGRunBodySchema>

export const BulkUpdateActionBulkDAGRunBodySchema = Type.Object(
  {
    action: Type.Literal('update', { description: 'The action to be performed on the entities.' }),
    entities: Type.Array(BulkDAGRunBodySchema, {
      description: 'A list of entities to be updated.',
    }),
    update_mask: Type.Optional(
      Type.Union([Type.Array(Type.String()), Type.Null()], {
        description:
          'A list of field names to update for each entity.Only these fields will be applied from the request body to the database model.Any extra fields provided will be ignored.',
      }),
    ),
    action_on_non_existence: Type.Optional(
      Type.Intersect([BulkActionNotOnExistenceSchema], { default: 'fail' }),
    ),
  },
  { ref: 'BulkUpdateAction_BulkDAGRunBody_', additionalProperties: false },
)

export type BulkUpdateActionBulkDAGRunBody = Static<typeof BulkUpdateActionBulkDAGRunBodySchema>

export const BulkDeleteActionBulkDAGRunBodySchema = Type.Object(
  {
    action: Type.Literal('delete', { description: 'The action to be performed on the entities.' }),
    entities: Type.Array(Type.Union([Type.String(), BulkDAGRunBodySchema]), {
      description: 'A list of entity id/key or entity objects to be deleted.',
    }),
    action_on_non_existence: Type.Optional(
      Type.Intersect([BulkActionNotOnExistenceSchema], { default: 'fail' }),
    ),
  },
  { ref: 'BulkDeleteAction_BulkDAGRunBody_', additionalProperties: false },
)

export type BulkDeleteActionBulkDAGRunBody = Static<typeof BulkDeleteActionBulkDAGRunBodySchema>

export const BulkBodyBulkDAGRunBodySchema = Type.Object(
  {
    actions: Type.Array(
      Type.Union([
        BulkCreateActionBulkDAGRunBodySchema,
        BulkUpdateActionBulkDAGRunBodySchema,
        BulkDeleteActionBulkDAGRunBodySchema,
      ]),
    ),
  },
  { ref: 'BulkBody_BulkDAGRunBody_', additionalProperties: false },
)

export type BulkBodyBulkDAGRunBody = Static<typeof BulkBodyBulkDAGRunBodySchema>

export const TaskInstanceStateSchema = Type.Union(
  [
    Type.Literal('removed'),
    Type.Literal('scheduled'),
    Type.Literal('queued'),
    Type.Literal('running'),
    Type.Literal('success'),
    Type.Literal('restarting'),
    Type.Literal('failed'),
    Type.Literal('up_for_retry'),
    Type.Literal('up_for_reschedule'),
    Type.Literal('upstream_failed'),
    Type.Literal('skipped'),
    Type.Literal('deferred'),
    Type.Literal('awaiting_input'),
  ],
  {
    ref: 'TaskInstanceState',
    description:
      'All possible states that a Task Instance can be in.\n\nNote that None is also allowed, so always use this in a type hint with Optional.',
  },
)

export type TaskInstanceState = Static<typeof TaskInstanceStateSchema>

export const BulkTaskInstanceBodySchema = Type.Object(
  {
    new_state: Type.Optional(Type.Union([TaskInstanceStateSchema, Type.Null()])),
    region_id: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    region_index: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    note: Type.Optional(Type.Union([Type.String({ maxLength: 1000 }), Type.Null()])),
    include_upstream: Type.Optional(Type.Boolean({ default: false })),
    include_downstream: Type.Optional(Type.Boolean({ default: false })),
    include_future: Type.Optional(Type.Boolean({ default: false })),
    include_past: Type.Optional(Type.Boolean({ default: false })),
    task_id: Type.String(),
    map_index: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    dag_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    dag_run_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  {
    ref: 'BulkTaskInstanceBody',
    additionalProperties: false,
    description: 'Request body for bulk update, and delete task instances.',
  },
)

export type BulkTaskInstanceBody = Static<typeof BulkTaskInstanceBodySchema>

export const BulkCreateActionBulkTaskInstanceBodySchema = Type.Object(
  {
    action: Type.Literal('create', { description: 'The action to be performed on the entities.' }),
    entities: Type.Array(BulkTaskInstanceBodySchema, {
      description: 'A list of entities to be created.',
    }),
    action_on_existence: Type.Optional(
      Type.Intersect([BulkActionOnExistenceSchema], { default: 'fail' }),
    ),
  },
  { ref: 'BulkCreateAction_BulkTaskInstanceBody_', additionalProperties: false },
)

export type BulkCreateActionBulkTaskInstanceBody = Static<
  typeof BulkCreateActionBulkTaskInstanceBodySchema
>

export const BulkUpdateActionBulkTaskInstanceBodySchema = Type.Object(
  {
    action: Type.Literal('update', { description: 'The action to be performed on the entities.' }),
    entities: Type.Array(BulkTaskInstanceBodySchema, {
      description: 'A list of entities to be updated.',
    }),
    update_mask: Type.Optional(
      Type.Union([Type.Array(Type.String()), Type.Null()], {
        description:
          'A list of field names to update for each entity.Only these fields will be applied from the request body to the database model.Any extra fields provided will be ignored.',
      }),
    ),
    action_on_non_existence: Type.Optional(
      Type.Intersect([BulkActionNotOnExistenceSchema], { default: 'fail' }),
    ),
  },
  { ref: 'BulkUpdateAction_BulkTaskInstanceBody_', additionalProperties: false },
)

export type BulkUpdateActionBulkTaskInstanceBody = Static<
  typeof BulkUpdateActionBulkTaskInstanceBodySchema
>

export const BulkDeleteActionBulkTaskInstanceBodySchema = Type.Object(
  {
    action: Type.Literal('delete', { description: 'The action to be performed on the entities.' }),
    entities: Type.Array(Type.Union([Type.String(), BulkTaskInstanceBodySchema]), {
      description: 'A list of entity id/key or entity objects to be deleted.',
    }),
    action_on_non_existence: Type.Optional(
      Type.Intersect([BulkActionNotOnExistenceSchema], { default: 'fail' }),
    ),
  },
  { ref: 'BulkDeleteAction_BulkTaskInstanceBody_', additionalProperties: false },
)

export type BulkDeleteActionBulkTaskInstanceBody = Static<
  typeof BulkDeleteActionBulkTaskInstanceBodySchema
>

export const BulkBodyBulkTaskInstanceBodySchema = Type.Object(
  {
    actions: Type.Array(
      Type.Union([
        BulkCreateActionBulkTaskInstanceBodySchema,
        BulkUpdateActionBulkTaskInstanceBodySchema,
        BulkDeleteActionBulkTaskInstanceBodySchema,
      ]),
    ),
  },
  { ref: 'BulkBody_BulkTaskInstanceBody_', additionalProperties: false },
)

export type BulkBodyBulkTaskInstanceBody = Static<typeof BulkBodyBulkTaskInstanceBodySchema>

export const ConnectionBodySchema = Type.Object(
  {
    connection_id: Type.String({ pattern: '^[\\w.-]+$', maxLength: 200 }),
    conn_type: Type.String(),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    host: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    login: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    schema: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    port: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    password: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    extra: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    team_name: Type.Optional(Type.Union([Type.String({ maxLength: 50 }), Type.Null()])),
  },
  {
    ref: 'ConnectionBody',
    additionalProperties: false,
    description: 'Connection Serializer for requests body.',
  },
)

export type ConnectionBody = Static<typeof ConnectionBodySchema>

export const BulkCreateActionConnectionBodySchema = Type.Object(
  {
    action: Type.Literal('create', { description: 'The action to be performed on the entities.' }),
    entities: Type.Array(ConnectionBodySchema, {
      description: 'A list of entities to be created.',
    }),
    action_on_existence: Type.Optional(
      Type.Intersect([BulkActionOnExistenceSchema], { default: 'fail' }),
    ),
  },
  { ref: 'BulkCreateAction_ConnectionBody_', additionalProperties: false },
)

export type BulkCreateActionConnectionBody = Static<typeof BulkCreateActionConnectionBodySchema>

export const BulkUpdateActionConnectionBodySchema = Type.Object(
  {
    action: Type.Literal('update', { description: 'The action to be performed on the entities.' }),
    entities: Type.Array(ConnectionBodySchema, {
      description: 'A list of entities to be updated.',
    }),
    update_mask: Type.Optional(
      Type.Union([Type.Array(Type.String()), Type.Null()], {
        description:
          'A list of field names to update for each entity.Only these fields will be applied from the request body to the database model.Any extra fields provided will be ignored.',
      }),
    ),
    action_on_non_existence: Type.Optional(
      Type.Intersect([BulkActionNotOnExistenceSchema], { default: 'fail' }),
    ),
  },
  { ref: 'BulkUpdateAction_ConnectionBody_', additionalProperties: false },
)

export type BulkUpdateActionConnectionBody = Static<typeof BulkUpdateActionConnectionBodySchema>

export const BulkDeleteActionConnectionBodySchema = Type.Object(
  {
    action: Type.Literal('delete', { description: 'The action to be performed on the entities.' }),
    entities: Type.Array(Type.Union([Type.String(), ConnectionBodySchema]), {
      description: 'A list of entity id/key or entity objects to be deleted.',
    }),
    action_on_non_existence: Type.Optional(
      Type.Intersect([BulkActionNotOnExistenceSchema], { default: 'fail' }),
    ),
  },
  { ref: 'BulkDeleteAction_ConnectionBody_', additionalProperties: false },
)

export type BulkDeleteActionConnectionBody = Static<typeof BulkDeleteActionConnectionBodySchema>

export const BulkBodyConnectionBodySchema = Type.Object(
  {
    actions: Type.Array(
      Type.Union([
        BulkCreateActionConnectionBodySchema,
        BulkUpdateActionConnectionBodySchema,
        BulkDeleteActionConnectionBodySchema,
      ]),
    ),
  },
  { ref: 'BulkBody_ConnectionBody_', additionalProperties: false },
)

export type BulkBodyConnectionBody = Static<typeof BulkBodyConnectionBodySchema>

export const PoolBodySchema = Type.Object(
  {
    name: Type.String({ pattern: '\\S', maxLength: 256 }),
    slots: Type.Integer({ minimum: -1, description: 'Number of slots. Use -1 for unlimited.' }),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    include_deferred: Type.Optional(Type.Boolean({ default: false })),
    team_name: Type.Optional(Type.Union([Type.String({ maxLength: 50 }), Type.Null()])),
  },
  { ref: 'PoolBody', additionalProperties: false, description: 'Pool serializer for post bodies.' },
)

export type PoolBody = Static<typeof PoolBodySchema>

export const BulkCreateActionPoolBodySchema = Type.Object(
  {
    action: Type.Literal('create', { description: 'The action to be performed on the entities.' }),
    entities: Type.Array(PoolBodySchema, { description: 'A list of entities to be created.' }),
    action_on_existence: Type.Optional(
      Type.Intersect([BulkActionOnExistenceSchema], { default: 'fail' }),
    ),
  },
  { ref: 'BulkCreateAction_PoolBody_', additionalProperties: false },
)

export type BulkCreateActionPoolBody = Static<typeof BulkCreateActionPoolBodySchema>

export const BulkUpdateActionPoolBodySchema = Type.Object(
  {
    action: Type.Literal('update', { description: 'The action to be performed on the entities.' }),
    entities: Type.Array(PoolBodySchema, { description: 'A list of entities to be updated.' }),
    update_mask: Type.Optional(
      Type.Union([Type.Array(Type.String()), Type.Null()], {
        description:
          'A list of field names to update for each entity.Only these fields will be applied from the request body to the database model.Any extra fields provided will be ignored.',
      }),
    ),
    action_on_non_existence: Type.Optional(
      Type.Intersect([BulkActionNotOnExistenceSchema], { default: 'fail' }),
    ),
  },
  { ref: 'BulkUpdateAction_PoolBody_', additionalProperties: false },
)

export type BulkUpdateActionPoolBody = Static<typeof BulkUpdateActionPoolBodySchema>

export const BulkDeleteActionPoolBodySchema = Type.Object(
  {
    action: Type.Literal('delete', { description: 'The action to be performed on the entities.' }),
    entities: Type.Array(Type.Union([Type.String(), PoolBodySchema]), {
      description: 'A list of entity id/key or entity objects to be deleted.',
    }),
    action_on_non_existence: Type.Optional(
      Type.Intersect([BulkActionNotOnExistenceSchema], { default: 'fail' }),
    ),
  },
  { ref: 'BulkDeleteAction_PoolBody_', additionalProperties: false },
)

export type BulkDeleteActionPoolBody = Static<typeof BulkDeleteActionPoolBodySchema>

export const BulkBodyPoolBodySchema = Type.Object(
  {
    actions: Type.Array(
      Type.Union([
        BulkCreateActionPoolBodySchema,
        BulkUpdateActionPoolBodySchema,
        BulkDeleteActionPoolBodySchema,
      ]),
    ),
  },
  { ref: 'BulkBody_PoolBody_', additionalProperties: false },
)

export type BulkBodyPoolBody = Static<typeof BulkBodyPoolBodySchema>

export const VariableBodySchema = Type.Object(
  {
    key: Type.String({ pattern: '\\S', maxLength: 250 }),
    value: JsonValueSchema,
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    team_name: Type.Optional(Type.Union([Type.String({ maxLength: 50 }), Type.Null()])),
  },
  {
    ref: 'VariableBody',
    additionalProperties: false,
    description: 'Variable serializer for bodies.',
  },
)

export type VariableBody = Static<typeof VariableBodySchema>

export const BulkCreateActionVariableBodySchema = Type.Object(
  {
    action: Type.Literal('create', { description: 'The action to be performed on the entities.' }),
    entities: Type.Array(VariableBodySchema, { description: 'A list of entities to be created.' }),
    action_on_existence: Type.Optional(
      Type.Intersect([BulkActionOnExistenceSchema], { default: 'fail' }),
    ),
  },
  { ref: 'BulkCreateAction_VariableBody_', additionalProperties: false },
)

export type BulkCreateActionVariableBody = Static<typeof BulkCreateActionVariableBodySchema>

export const BulkUpdateActionVariableBodySchema = Type.Object(
  {
    action: Type.Literal('update', { description: 'The action to be performed on the entities.' }),
    entities: Type.Array(VariableBodySchema, { description: 'A list of entities to be updated.' }),
    update_mask: Type.Optional(
      Type.Union([Type.Array(Type.String()), Type.Null()], {
        description:
          'A list of field names to update for each entity.Only these fields will be applied from the request body to the database model.Any extra fields provided will be ignored.',
      }),
    ),
    action_on_non_existence: Type.Optional(
      Type.Intersect([BulkActionNotOnExistenceSchema], { default: 'fail' }),
    ),
  },
  { ref: 'BulkUpdateAction_VariableBody_', additionalProperties: false },
)

export type BulkUpdateActionVariableBody = Static<typeof BulkUpdateActionVariableBodySchema>

export const BulkDeleteActionVariableBodySchema = Type.Object(
  {
    action: Type.Literal('delete', { description: 'The action to be performed on the entities.' }),
    entities: Type.Array(Type.Union([Type.String(), VariableBodySchema]), {
      description: 'A list of entity id/key or entity objects to be deleted.',
    }),
    action_on_non_existence: Type.Optional(
      Type.Intersect([BulkActionNotOnExistenceSchema], { default: 'fail' }),
    ),
  },
  { ref: 'BulkDeleteAction_VariableBody_', additionalProperties: false },
)

export type BulkDeleteActionVariableBody = Static<typeof BulkDeleteActionVariableBodySchema>

export const BulkBodyVariableBodySchema = Type.Object(
  {
    actions: Type.Array(
      Type.Union([
        BulkCreateActionVariableBodySchema,
        BulkUpdateActionVariableBodySchema,
        BulkDeleteActionVariableBodySchema,
      ]),
    ),
  },
  { ref: 'BulkBody_VariableBody_', additionalProperties: false },
)

export type BulkBodyVariableBody = Static<typeof BulkBodyVariableBodySchema>

export const BulkDAGRunClearBodySchema = Type.Object(
  {
    partition_key: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Select runs by exact partition key match. Mutually exclusive with the other partition selectors.',
      }),
    ),
    partition_date_start: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
        description:
          "Inclusive start of the partition date window. The value is interpreted in the Dag's timetable timezone. Mutually exclusive with the other partition selectors.",
      }),
    ),
    partition_date_end: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
        description:
          "Inclusive end of the partition date window. The value is interpreted in the Dag's timetable timezone. Mutually exclusive with the other partition selectors.",
      }),
    ),
    dry_run: Type.Optional(Type.Boolean({ default: true })),
    only_failed: Type.Optional(Type.Boolean({ default: false })),
    only_new: Type.Optional(
      Type.Boolean({
        description:
          'Only queue newly added tasks in the latest Dag version without clearing existing tasks.',
        default: false,
      }),
    ),
    run_on_latest_version: Type.Optional(
      Type.Union([Type.Boolean(), Type.Null()], {
        description:
          '(Experimental) Run on the latest bundle version of the Dag after clearing. If not specified, falls back to the DAG-level ``rerun_with_latest_version`` parameter, then the ``[core] rerun_with_latest_version`` config option, and finally ``False``.',
      }),
    ),
    keep_task_state: Type.Optional(
      Type.Boolean({
        description:
          'Keep the task state store entries of the cleared task instances so the next attempt resumes from them. By default they are discarded, so the task starts over.',
        default: false,
      }),
    ),
    note: Type.Optional(Type.Union([Type.String({ maxLength: 1000 }), Type.Null()])),
    dag_runs: Type.Optional(Type.Array(BulkDAGRunBodySchema)),
  },
  {
    ref: 'BulkDAGRunClearBody',
    additionalProperties: false,
    description: 'Request body for the bulk clear Dag Runs endpoint.',
  },
)

export type BulkDAGRunClearBody = Static<typeof BulkDAGRunClearBodySchema>

export const BulkResponseSchema = Type.Object(
  {
    create: Type.Optional(
      Type.Union([BulkActionResponseSchema, Type.Null()], {
        description: 'Details of the bulk create operation, including successful keys and errors.',
      }),
    ),
    update: Type.Optional(
      Type.Union([BulkActionResponseSchema, Type.Null()], {
        description: 'Details of the bulk update operation, including successful keys and errors.',
      }),
    ),
    delete: Type.Optional(
      Type.Union([BulkActionResponseSchema, Type.Null()], {
        description: 'Details of the bulk delete operation, including successful keys and errors.',
      }),
    ),
  },
  {
    ref: 'BulkResponse',
    description:
      'Serializer for responses to bulk entity operations.\n\nThis represents the results of create, update, and delete actions performed on entity in bulk.\nEach action (if requested) is represented as a field containing details about successful keys and any encountered errors.\nFields are populated in the response only if the respective action was part of the request, else are set None.',
  },
)

export type BulkResponse = Static<typeof BulkResponseSchema>

export const CallbackStateSchema = Type.Union(
  [
    Type.Literal('scheduled'),
    Type.Literal('pending'),
    Type.Literal('queued'),
    Type.Literal('running'),
    Type.Literal('success'),
    Type.Literal('failed'),
  ],
  { ref: 'CallbackState', description: 'All possible states of callbacks.' },
)

export type CallbackState = Static<typeof CallbackStateSchema>

export const ClearPartitionsBodySchema = Type.Object(
  {
    partition_key: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Select runs by exact partition key match. Mutually exclusive with the other partition selectors.',
      }),
    ),
    partition_date_start: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
        description:
          "Inclusive start of the partition date window. The value is interpreted in the Dag's timetable timezone. Mutually exclusive with the other partition selectors.",
      }),
    ),
    partition_date_end: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
        description:
          "Inclusive end of the partition date window. The value is interpreted in the Dag's timetable timezone. Mutually exclusive with the other partition selectors.",
      }),
    ),
    run_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Select runs by exact run_id. Mutually exclusive with ``partition_key`` and partition date window.',
      }),
    ),
    clear_task_instances: Type.Optional(
      Type.Boolean({
        description: 'Also clear task instances on the matched runs.',
        default: false,
      }),
    ),
    dry_run: Type.Optional(
      Type.Boolean({
        description: 'If True, compute counts without writing any changes.',
        default: true,
      }),
    ),
  },
  {
    ref: 'ClearPartitionsBody',
    additionalProperties: false,
    description:
      'Request body for the clearPartitions endpoint (column-reset: set partition fields to None).',
  },
)

export type ClearPartitionsBody = Static<typeof ClearPartitionsBodySchema>

export const ClearPartitionsResponseSchema = Type.Object(
  {
    dag_runs_cleared: Type.Integer(),
    task_instances_cleared: Type.Integer(),
    dry_run: Type.Boolean(),
  },
  { ref: 'ClearPartitionsResponse', description: 'Response for the clearPartitions endpoint.' },
)

export type ClearPartitionsResponse = Static<typeof ClearPartitionsResponseSchema>

export const LoopIterationResponseSchema = Type.Object(
  {
    loop_id: Type.String(),
    iteration: Type.Integer({
      minimum: 1,
      description: 'Position in the enclosing loop, counting from one.',
    }),
  },
  {
    ref: 'LoopIterationResponse',
    description: "A task execution's position in an enclosing loop.",
  },
)

export type LoopIterationResponse = Static<typeof LoopIterationResponseSchema>

export const TriggerResponseSchema = Type.Object(
  {
    id: Type.Integer(),
    classpath: Type.String(),
    kwargs: Type.String({ deprecated: true }),
    created_date: Type.String({ format: 'date-time' }),
    queue: Type.Union([Type.String(), Type.Null()]),
    triggerer_id: Type.Union([Type.Integer(), Type.Null()]),
  },
  { ref: 'TriggerResponse', description: 'Trigger serializer for responses.' },
)

export type TriggerResponse = Static<typeof TriggerResponseSchema>

export const JobResponseSchema = Type.Object(
  {
    id: Type.Integer(),
    dag_id: Type.Union([Type.String(), Type.Null()]),
    state: Type.Union([Type.String(), Type.Null()]),
    job_type: Type.Union([Type.String(), Type.Null()]),
    start_date: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    end_date: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    latest_heartbeat: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    executor_class: Type.Union([Type.String(), Type.Null()]),
    hostname: Type.Union([Type.String(), Type.Null()]),
    unixname: Type.Union([Type.String(), Type.Null()]),
    team_names: Type.Optional(Type.Array(Type.String())),
    bundle_names: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    dag_display_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'JobResponse', description: 'Job serializer for responses.' },
)

export type JobResponse = Static<typeof JobResponseSchema>

export const DagVersionResponseSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid' }),
    version_number: Type.Integer(),
    dag_id: Type.String(),
    bundle_name: Type.Union([Type.String(), Type.Null()]),
    bundle_version: Type.Union([Type.String(), Type.Null()]),
    created_at: Type.String({ format: 'date-time' }),
    dag_display_name: Type.String(),
    bundle_url: Type.Union([Type.String(), Type.Null()]),
  },
  { ref: 'DagVersionResponse', description: 'Dag Version serializer for responses.' },
)

export type DagVersionResponse = Static<typeof DagVersionResponseSchema>

export const TaskInstanceResponseSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid' }),
    task_id: Type.String(),
    dag_id: Type.String(),
    dag_run_id: Type.String(),
    map_index: Type.Integer(),
    region_id: Type.Optional(Type.String({ format: 'uuid' })),
    region_index: Type.Optional(Type.Integer()),
    in_loop: Type.Boolean(),
    loop_iteration: Type.Optional(Type.Union([LoopIterationResponseSchema, Type.Null()])),
    logical_date: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    run_after: Type.String({ format: 'date-time' }),
    start_date: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    end_date: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    duration: Type.Union([Type.Number(), Type.Null()]),
    state: Type.Union([TaskInstanceStateSchema, Type.Null()]),
    try_number: Type.Integer(),
    max_tries: Type.Integer(),
    task_display_name: Type.String(),
    dag_display_name: Type.String(),
    hostname: Type.Union([Type.String(), Type.Null()]),
    unixname: Type.Union([Type.String(), Type.Null()]),
    pool: Type.String(),
    pool_slots: Type.Integer(),
    queue: Type.Union([Type.String(), Type.Null()]),
    priority_weight: Type.Union([Type.Integer(), Type.Null()]),
    operator: Type.Union([Type.String(), Type.Null()]),
    operator_name: Type.Union([Type.String(), Type.Null()]),
    queued_when: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    scheduled_when: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    pid: Type.Union([Type.Integer(), Type.Null()]),
    executor: Type.Union([Type.String(), Type.Null()]),
    executor_config: Type.String(),
    note: Type.Union([Type.String(), Type.Null()]),
    rendered_map_index: Type.Union([Type.String(), Type.Null()]),
    rendered_fields: Type.Optional(Type.Any()),
    trigger: Type.Union([TriggerResponseSchema, Type.Null()]),
    triggerer_job: Type.Union([JobResponseSchema, Type.Null()]),
    dag_version: Type.Union([DagVersionResponseSchema, Type.Null()]),
    team_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    state_reason: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'The reason the task instance reached its current state, as recorded by a retry policy. May describe a previous attempt: a task waiting to be retried still carries the reason its last attempt ended. It is cleared when the task is cleared and when the next attempt is scheduled or deferred.',
      }),
    ),
    retry_at: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
        description:
          'When a task instance waiting to be retried becomes due. Only set in the up_for_retry state.',
      }),
    ),
  },
  { ref: 'TaskInstanceResponse', description: 'TaskInstance serializer for responses.' },
)

export type TaskInstanceResponse = Static<typeof TaskInstanceResponseSchema>

export const NewTaskResponseSchema = Type.Object(
  { task_id: Type.String(), task_display_name: Type.String() },
  {
    ref: 'NewTaskResponse',
    description: "Lightweight response for new tasks that don't have TaskInstances yet.",
  },
)

export type NewTaskResponse = Static<typeof NewTaskResponseSchema>

export const ClearTaskInstanceCollectionResponseSchema = Type.Object(
  {
    task_instances: Type.Array(Type.Union([TaskInstanceResponseSchema, NewTaskResponseSchema])),
    total_entries: Type.Integer(),
  },
  {
    ref: 'ClearTaskInstanceCollectionResponse',
    description:
      'Response for clear dag run dry run, which may contain new tasks without full TaskInstance data.',
  },
)

export type ClearTaskInstanceCollectionResponse = Static<
  typeof ClearTaskInstanceCollectionResponseSchema
>

export const ClearTaskInstancesBodySchema = Type.Object(
  {
    dry_run: Type.Optional(Type.Boolean({ default: true })),
    start_date: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    end_date: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    only_failed: Type.Optional(Type.Boolean({ default: true })),
    only_running: Type.Optional(Type.Boolean({ default: false })),
    reset_dag_runs: Type.Optional(Type.Boolean({ default: true })),
    task_ids: Type.Optional(
      Type.Union(
        [
          Type.Array(Type.Union([Type.String(), Type.Tuple([Type.String(), Type.Integer()])])),
          Type.Null(),
        ],
        {
          description:
            'A list of `task_id` or [`task_id`, `map_index`]. If only the `task_id` is provided for a mapped task, all of its map indices will be targeted.',
        },
      ),
    ),
    task_group_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          "Clear every task in this task group. Mutually exclusive with `task_ids`. The group's tasks are resolved on the server from the dag structure, so all of them are targeted regardless of how many there are.",
      }),
    ),
    task_instance_ids: Type.Optional(
      Type.Union([Type.Array(Type.String({ format: 'uuid' }), { minItems: 1 }), Type.Null()], {
        description:
          'Exact current executions in one DAG run. Mutually exclusive with task_ids and task_group_id.',
      }),
    ),
    whole_expansion_ids: Type.Optional(
      Type.Array(Type.String({ format: 'uuid' }), {
        description: 'Selected execution IDs whose entire mapped expansion should be cleared.',
      }),
    ),
    include_later_loop_iterations: Type.Optional(
      Type.Boolean({
        description: 'Clear later iterations when the selection includes a loop gate.',
        default: true,
      }),
    ),
    dag_run_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    include_upstream: Type.Optional(Type.Boolean({ default: false })),
    include_downstream: Type.Optional(Type.Boolean({ default: false })),
    include_dependent_dags: Type.Optional(
      Type.Union([Type.Boolean(), Type.Null()], {
        description:
          'Also clear the tasks in other Dags that the cleared tasks recorded as external clear targets (for example through ``ExternalTaskMarker``), with their downstream tasks. If not specified, follows ``include_downstream``.',
      }),
    ),
    include_future: Type.Optional(Type.Boolean({ default: false })),
    include_past: Type.Optional(Type.Boolean({ default: false })),
    run_on_latest_version: Type.Optional(
      Type.Union([Type.Boolean(), Type.Null()], {
        description:
          '(Experimental) Run on the latest bundle version of the dag after clearing the task instances. If not specified, falls back to the DAG-level ``rerun_with_latest_version`` parameter, then the ``[core] rerun_with_latest_version`` config option, and finally ``False`` (the historical default for clear/rerun).',
      }),
    ),
    prevent_running_task: Type.Optional(Type.Boolean({ default: false })),
    keep_task_state: Type.Optional(
      Type.Boolean({
        description:
          'Keep the task state store entries of the cleared task instances so the next attempt resumes from them. By default they are discarded, so the task starts over.',
        default: false,
      }),
    ),
    note: Type.Optional(Type.Union([Type.String({ maxLength: 1000 }), Type.Null()])),
  },
  {
    ref: 'ClearTaskInstancesBody',
    additionalProperties: false,
    description: 'Request body for Clear Task Instances endpoint.',
  },
)

export type ClearTaskInstancesBody = Static<typeof ClearTaskInstancesBodySchema>

export const CliLoginMetadataResponseSchema = Type.Object(
  {
    grant_types_supported: Type.Array(Type.String()),
    code_challenge_methods_supported: Type.Array(Type.String()),
    authorization_endpoint: Type.Union([Type.String(), Type.Null()]),
    device_authorization_endpoint: Type.Union([Type.String(), Type.Null()]),
    token_endpoint: Type.Union([Type.String(), Type.Null()]),
  },
  {
    ref: 'CliLoginMetadataResponse',
    description:
      'Login methods the auth manager offers to command-line clients, named as in RFC 8414.',
  },
)

export type CliLoginMetadataResponse = Static<typeof CliLoginMetadataResponseSchema>

export const ConfigOptionSchema = Type.Object(
  {
    key: Type.String(),
    value: Type.Union([Type.String(), Type.Tuple([Type.String(), Type.String()])]),
  },
  { ref: 'ConfigOption', description: 'Config option.' },
)

export type ConfigOption = Static<typeof ConfigOptionSchema>

export const ConfigSectionSchema = Type.Object(
  { name: Type.String(), options: Type.Array(ConfigOptionSchema) },
  { ref: 'ConfigSection', description: 'Config Section Schema.' },
)

export type ConfigSection = Static<typeof ConfigSectionSchema>

export const ConfigSchema = Type.Object(
  { sections: Type.Array(ConfigSectionSchema) },
  { ref: 'Config', description: 'List of config sections with their options.' },
)

export type Config = Static<typeof ConfigSchema>

export const ConnectionResponseSchema = Type.Object(
  {
    connection_id: Type.String(),
    conn_type: Type.String(),
    description: Type.Union([Type.String(), Type.Null()]),
    host: Type.Union([Type.String(), Type.Null()]),
    login: Type.Union([Type.String(), Type.Null()]),
    schema: Type.Union([Type.String(), Type.Null()]),
    port: Type.Union([Type.Integer(), Type.Null()]),
    password: Type.Union([Type.String(), Type.Null()]),
    extra: Type.Union([Type.String(), Type.Null()]),
    team_name: Type.Union([Type.String(), Type.Null()]),
  },
  { ref: 'ConnectionResponse', description: 'Connection serializer for responses.' },
)

export type ConnectionResponse = Static<typeof ConnectionResponseSchema>

export const ConnectionCollectionResponseSchema = Type.Object(
  { connections: Type.Array(ConnectionResponseSchema), total_entries: Type.Integer() },
  {
    ref: 'ConnectionCollectionResponse',
    description: 'Connection Collection serializer for responses.',
  },
)

export type ConnectionCollectionResponse = Static<typeof ConnectionCollectionResponseSchema>

export const ConnectionTestQueuedResponseSchema = Type.Object(
  { token: Type.String(), connection_id: Type.String(), state: Type.String() },
  {
    ref: 'ConnectionTestQueuedResponse',
    description: 'Response returned when a connection test has been enqueued for worker execution.',
  },
)

export type ConnectionTestQueuedResponse = Static<typeof ConnectionTestQueuedResponseSchema>

export const ConnectionTestRequestBodySchema = Type.Object(
  {
    connection_id: Type.String({ pattern: '^[\\w.-]+$', maxLength: 200 }),
    conn_type: Type.String(),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    host: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    login: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    schema: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    port: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    password: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    extra: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    team_name: Type.Optional(Type.Union([Type.String({ maxLength: 50 }), Type.Null()])),
    commit_on_success: Type.Optional(
      Type.Boolean({
        description:
          'If True, save or update the connection in the connection table when the test succeeds.',
        default: false,
      }),
    ),
    executor: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Executor name to dispatch the connection test to.',
      }),
    ),
    queue: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Worker queue to route the connection test to (executor-dependent).',
      }),
    ),
  },
  {
    ref: 'ConnectionTestRequestBody',
    additionalProperties: false,
    description:
      'Request body for enqueueing a connection test on a worker.\n\nInherits ``connection_id`` pattern, ``extra`` JSON validation, and\n``team_name`` handling from ``ConnectionBody`` so tested connections share\nthe same input contract as persisted ones.',
  },
)

export type ConnectionTestRequestBody = Static<typeof ConnectionTestRequestBodySchema>

export const ConnectionTestResponseSchema = Type.Object(
  { status: Type.Boolean(), message: Type.String() },
  {
    ref: 'ConnectionTestResponse',
    description: 'Connection Test serializer for synchronous test responses.',
  },
)

export type ConnectionTestResponse = Static<typeof ConnectionTestResponseSchema>

export const CreateAssetEventsBodySchema = Type.Object(
  {
    asset_id: Type.Integer(),
    partition_key: Type.Optional(
      Type.Union([Type.String({ pattern: '\\S', maxLength: 250 }), Type.Null()]),
    ),
    extra: Type.Optional(Type.Any()),
    access_control: Type.Optional(Type.Union([AssetEventAccessControlSchema, Type.Null()])),
  },
  {
    ref: 'CreateAssetEventsBody',
    additionalProperties: false,
    description: 'Create asset events request.',
  },
)

export type CreateAssetEventsBody = Static<typeof CreateAssetEventsBodySchema>

export const DagTagResponseSchema = Type.Object(
  { name: Type.String(), dag_id: Type.String(), dag_display_name: Type.String() },
  { ref: 'DagTagResponse', description: 'Dag Tag serializer for responses.' },
)

export type DagTagResponse = Static<typeof DagTagResponseSchema>

export const DagRunTypeSchema = Type.Union(
  [
    Type.Literal('backfill'),
    Type.Literal('scheduled'),
    Type.Literal('manual'),
    Type.Literal('operator_triggered'),
    Type.Literal('asset_triggered'),
    Type.Literal('asset_materialization'),
  ],
  { ref: 'DagRunType', description: 'Class with DagRun types.' },
)

export type DagRunType = Static<typeof DagRunTypeSchema>

export const DAGResponseSchema = Type.Object(
  {
    dag_id: Type.String(),
    dag_display_name: Type.String(),
    is_paused: Type.Boolean(),
    scheduling_state: Type.Optional(
      Type.Intersect([DagSchedulingStateSchema], { default: 'active' }),
    ),
    is_stale: Type.Boolean(),
    last_parsed_time: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    last_parse_duration: Type.Union([Type.Number(), Type.Null()]),
    last_expired: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    bundle_name: Type.Union([Type.String(), Type.Null()]),
    bundle_version: Type.Union([Type.String(), Type.Null()]),
    relative_fileloc: Type.Union([Type.String(), Type.Null()]),
    fileloc: Type.Union([Type.String(), Type.Null()]),
    description: Type.Union([Type.String(), Type.Null()]),
    timetable_summary: Type.Union([Type.String(), Type.Null()]),
    timetable_description: Type.Union([Type.String(), Type.Null()]),
    timetable_partitioned: Type.Boolean(),
    timetable_periodic: Type.Boolean(),
    tags: Type.Array(DagTagResponseSchema),
    max_active_tasks: Type.Integer(),
    max_active_runs: Type.Union([Type.Integer(), Type.Null()]),
    max_consecutive_failed_dag_runs: Type.Integer(),
    has_task_concurrency_limits: Type.Boolean(),
    has_import_errors: Type.Boolean(),
    next_dagrun_logical_date: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    next_dagrun_data_interval_start: Type.Union([
      Type.String({ format: 'date-time' }),
      Type.Null(),
    ]),
    next_dagrun_data_interval_end: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    next_dagrun_run_after: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    allowed_run_types: Type.Union([Type.Array(DagRunTypeSchema), Type.Null()]),
    owners: Type.Array(Type.String()),
    is_backfillable: Type.Boolean({
      description: "Whether this Dag's schedule supports backfilling.",
      readOnly: true,
    }),
    file_token: Type.String({ description: 'Return file token.', readOnly: true }),
  },
  { ref: 'DAGResponse', description: 'Dag serializer for responses.' },
)

export type DAGResponse = Static<typeof DAGResponseSchema>

export const DAGCollectionResponseSchema = Type.Object(
  { dags: Type.Array(DAGResponseSchema), total_entries: Type.Integer() },
  { ref: 'DAGCollectionResponse', description: 'Dag Collection serializer for responses.' },
)

export type DAGCollectionResponse = Static<typeof DAGCollectionResponseSchema>

export const DAGDetailsResponseSchema = Type.Object(
  {
    dag_id: Type.String(),
    dag_display_name: Type.String(),
    is_paused: Type.Boolean(),
    scheduling_state: Type.Optional(
      Type.Intersect([DagSchedulingStateSchema], { default: 'active' }),
    ),
    is_stale: Type.Boolean(),
    last_parsed_time: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    last_parse_duration: Type.Union([Type.Number(), Type.Null()]),
    last_expired: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    bundle_name: Type.Union([Type.String(), Type.Null()]),
    bundle_version: Type.Union([Type.String(), Type.Null()]),
    relative_fileloc: Type.Union([Type.String(), Type.Null()]),
    fileloc: Type.Union([Type.String(), Type.Null()]),
    description: Type.Union([Type.String(), Type.Null()]),
    timetable_summary: Type.Union([Type.String(), Type.Null()]),
    timetable_description: Type.Union([Type.String(), Type.Null()]),
    timetable_partitioned: Type.Boolean(),
    timetable_periodic: Type.Boolean(),
    tags: Type.Array(DagTagResponseSchema),
    max_active_tasks: Type.Integer(),
    max_active_runs: Type.Union([Type.Integer(), Type.Null()]),
    max_consecutive_failed_dag_runs: Type.Integer(),
    has_task_concurrency_limits: Type.Boolean(),
    has_import_errors: Type.Boolean(),
    next_dagrun_logical_date: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    next_dagrun_data_interval_start: Type.Union([
      Type.String({ format: 'date-time' }),
      Type.Null(),
    ]),
    next_dagrun_data_interval_end: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    next_dagrun_run_after: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    allowed_run_types: Type.Union([Type.Array(DagRunTypeSchema), Type.Null()]),
    owners: Type.Array(Type.String()),
    catchup: Type.Boolean(),
    dag_run_timeout: Type.Union([Type.String(), Type.Null()]),
    asset_expression: Type.Union([
      Type.Union([
        AssetExpressionAssetSchema,
        AssetExpressionAliasSchema,
        AssetExpressionRefSchema,
        AssetExpressionAnySchema,
        AssetExpressionAllSchema,
      ]),
      Type.Null(),
    ]),
    doc_md: Type.Union([Type.String(), Type.Null()]),
    start_date: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    end_date: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    is_paused_upon_creation: Type.Union([Type.Boolean(), Type.Null()]),
    params: Type.Union([Type.Any(), Type.Null()]),
    render_template_as_native_obj: Type.Boolean(),
    template_search_path: Type.Union([Type.Array(Type.String()), Type.Null()]),
    timezone: Type.Union([Type.String(), Type.Null()]),
    last_parsed: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    default_args: Type.Union([Type.Any(), Type.Null()]),
    rerun_with_latest_version: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    owner_links: Type.Optional(
      Type.Union([Type.Record(Type.String(), Type.String()), Type.Null()]),
    ),
    is_favorite: Type.Optional(Type.Boolean({ default: false })),
    active_runs_count: Type.Optional(Type.Integer({ default: 0 })),
    team_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    latest_dag_version: Type.Union([DagVersionResponseSchema, Type.Null()]),
    is_backfillable: Type.Boolean({
      description: "Whether this Dag's schedule supports backfilling.",
      readOnly: true,
    }),
    file_token: Type.String({ description: 'Return file token.', readOnly: true }),
    concurrency: Type.Integer({
      description:
        'Return max_active_tasks as concurrency.\n\nDeprecated: Use max_active_tasks instead.',
      deprecated: true,
      readOnly: true,
    }),
  },
  { ref: 'DAGDetailsResponse', description: 'Specific serializer for Dag Details responses.' },
)

export type DAGDetailsResponse = Static<typeof DAGDetailsResponseSchema>

export const DAGPatchBodySchema = Type.Object(
  {
    is_paused: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    scheduling_state: Type.Optional(Type.Union([DagSchedulingStateSchema, Type.Null()])),
  },
  {
    ref: 'DAGPatchBody',
    additionalProperties: false,
    description: 'Dag Serializer for updatable bodies.',
  },
)

export type DAGPatchBody = Static<typeof DAGPatchBodySchema>

export const DAGRunClearBodySchema = Type.Object(
  {
    dry_run: Type.Optional(Type.Boolean({ default: true })),
    only_failed: Type.Optional(Type.Boolean({ default: false })),
    only_new: Type.Optional(
      Type.Boolean({
        description:
          'Only queue newly added tasks in the latest Dag version without clearing existing tasks.',
        default: false,
      }),
    ),
    run_on_latest_version: Type.Optional(
      Type.Union([Type.Boolean(), Type.Null()], {
        description:
          '(Experimental) Run on the latest bundle version of the Dag after clearing. If not specified, falls back to the DAG-level ``rerun_with_latest_version`` parameter, then the ``[core] rerun_with_latest_version`` config option, and finally ``False``.',
      }),
    ),
    keep_task_state: Type.Optional(
      Type.Boolean({
        description:
          'Keep the task state store entries of the cleared task instances so the next attempt resumes from them. By default they are discarded, so the task starts over.',
        default: false,
      }),
    ),
    note: Type.Optional(Type.Union([Type.String({ maxLength: 1000 }), Type.Null()])),
  },
  {
    ref: 'DAGRunClearBody',
    additionalProperties: false,
    description: 'Dag Run serializer for clear endpoint body.',
  },
)

export type DAGRunClearBody = Static<typeof DAGRunClearBodySchema>

export const DagRunTriggeredByTypeSchema = Type.Union(
  [
    Type.Literal('cli'),
    Type.Literal('operator'),
    Type.Literal('rest_api'),
    Type.Literal('ui'),
    Type.Literal('test'),
    Type.Literal('timetable'),
    Type.Literal('asset'),
    Type.Literal('backfill'),
  ],
  { ref: 'DagRunTriggeredByType', description: 'Class with TriggeredBy types for DagRun.' },
)

export type DagRunTriggeredByType = Static<typeof DagRunTriggeredByTypeSchema>

export const DAGRunResponseSchema = Type.Object(
  {
    dag_run_id: Type.String(),
    dag_id: Type.String(),
    logical_date: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    queued_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    start_date: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    end_date: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    duration: Type.Union([Type.Number(), Type.Null()]),
    data_interval_start: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    data_interval_end: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    run_after: Type.String({ format: 'date-time' }),
    last_scheduling_decision: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    run_type: DagRunTypeSchema,
    state: DagRunStateSchema,
    triggered_by: Type.Union([DagRunTriggeredByTypeSchema, Type.Null()]),
    triggering_user_name: Type.Union([Type.String(), Type.Null()]),
    conf: Type.Union([Type.Any(), Type.Null()]),
    note: Type.Union([Type.String(), Type.Null()]),
    dag_versions: Type.Array(DagVersionResponseSchema),
    bundle_version: Type.Union([Type.String(), Type.Null()]),
    dag_display_name: Type.String(),
    partition_key: Type.Union([Type.String(), Type.Null()]),
    partition_date: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    team_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'DAGRunResponse', description: 'Dag Run serializer for responses.' },
)

export type DAGRunResponse = Static<typeof DAGRunResponseSchema>

export const DAGRunCollectionResponseSchema = Type.Object(
  {
    dag_runs: Type.Array(DAGRunResponseSchema),
    total_entries: Type.Optional(
      Type.Union([Type.Integer(), Type.Null()], {
        description:
          'Number of matching items. For offset pagination this is the exact total. For cursor pagination it is capped at ``total_entries_limit``; a value equal to that limit means at least that many items match.',
      }),
    ),
    total_entries_limit: Type.Optional(
      Type.Union([Type.Integer(), Type.Null()], {
        description:
          'Cap applied to ``total_entries`` under cursor pagination. ``null`` for offset pagination, where ``total_entries`` is exact.',
      }),
    ),
    next_cursor: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Token pointing to the next page. Populated for cursor pagination, ``null`` when using offset pagination or when there is no next page.',
      }),
    ),
    previous_cursor: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Token pointing to the previous page. Populated for cursor pagination, ``null`` when using offset pagination or when on the first page.',
      }),
    ),
  },
  {
    ref: 'DAGRunCollectionResponse',
    description:
      'Dag Run collection response supporting both offset and cursor pagination.\n\nA single flat model is used instead of a discriminated union\n(``Annotated[Offset | Cursor, Field(discriminator=...)]``) because\nthe OpenAPI ``oneOf`` + ``discriminator`` construct is not handled\ncorrectly by ``@hey-api/openapi-ts`` / ``@7nohe/openapi-react-query-codegen``:\nreturn types degrade to ``unknown`` in JSDoc and can produce\nincorrect TypeScript types (see hey-api/openapi-ts#1613, #3270).',
  },
)

export type DAGRunCollectionResponse = Static<typeof DAGRunCollectionResponseSchema>

export const DAGRunPatchBodySchema = Type.Object(
  {
    state: Type.Optional(Type.Union([DagRunMutableStatesSchema, Type.Null()])),
    note: Type.Optional(Type.Union([Type.String({ maxLength: 1000 }), Type.Null()])),
  },
  {
    ref: 'DAGRunPatchBody',
    additionalProperties: false,
    description: 'Dag Run Serializer for PATCH requests.',
  },
)

export type DAGRunPatchBody = Static<typeof DAGRunPatchBodySchema>

export const DAGRunsBatchBodySchema = Type.Object(
  {
    order_by: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    page_offset: Type.Optional(Type.Integer({ minimum: 0, default: 0 })),
    page_limit: Type.Optional(Type.Integer({ minimum: 0, default: 100 })),
    dag_ids: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    states: Type.Optional(
      Type.Union([Type.Array(Type.Union([DagRunStateSchema, Type.Null()])), Type.Null()]),
    ),
    run_after_gte: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    run_after_gt: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    run_after_lte: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    run_after_lt: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    logical_date_gte: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
    logical_date_gt: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    logical_date_lte: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
    logical_date_lt: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    start_date_gte: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    start_date_gt: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    start_date_lte: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    start_date_lt: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    end_date_gte: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    end_date_gt: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    end_date_lte: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    end_date_lt: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    duration_gte: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    duration_gt: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    duration_lte: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    duration_lt: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    conf_contains: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  {
    ref: 'DAGRunsBatchBody',
    additionalProperties: false,
    description: 'List Dag Runs body for batch endpoint.',
  },
)

export type DAGRunsBatchBody = Static<typeof DAGRunsBatchBodySchema>

export const DAGSourceResponseSchema = Type.Object(
  {
    content: Type.Union([Type.String(), Type.Null()]),
    dag_id: Type.String(),
    version_number: Type.Union([Type.Integer(), Type.Null()]),
    dag_display_name: Type.String(),
    language: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'DAGSourceResponse', description: 'Dag Source serializer for responses.' },
)

export type DAGSourceResponse = Static<typeof DAGSourceResponseSchema>

export const DAGTagCollectionResponseSchema = Type.Object(
  { tags: Type.Array(Type.String()), total_entries: Type.Integer() },
  { ref: 'DAGTagCollectionResponse', description: 'Dag Tags Collection serializer for responses.' },
)

export type DAGTagCollectionResponse = Static<typeof DAGTagCollectionResponseSchema>

export const DAGVersionCollectionResponseSchema = Type.Object(
  { dag_versions: Type.Array(DagVersionResponseSchema), total_entries: Type.Integer() },
  {
    ref: 'DAGVersionCollectionResponse',
    description: 'Dag Version Collection serializer for responses.',
  },
)

export type DAGVersionCollectionResponse = Static<typeof DAGVersionCollectionResponseSchema>

export const DagWarningTypeSchema = Type.Union(
  [
    Type.Literal('asset conflict'),
    Type.Literal('asset partition pending'),
    Type.Literal('duplicate dag id'),
    Type.Literal('non-existent pool'),
    Type.Literal('runtime varying value'),
    Type.Literal('task group cycle'),
  ],
  {
    ref: 'DagWarningType',
    description:
      'Enum for DAG warning types.\n\nThis is the set of allowable values for the ``warning_type`` field\nin the DagWarning model.',
  },
)

export type DagWarningType = Static<typeof DagWarningTypeSchema>

export const DAGWarningResponseSchema = Type.Object(
  {
    dag_id: Type.String(),
    warning_type: Type.Union([
      DagWarningTypeSchema,
      Type.String({ pattern: '^[a-z][a-z0-9_]*:[a-z0-9_.\\-]+$', maxLength: 50 }),
    ]),
    message: Type.String(),
    timestamp: Type.String({ format: 'date-time' }),
    dag_display_name: Type.String(),
  },
  { ref: 'DAGWarningResponse', description: 'Dag Warning serializer for responses.' },
)

export type DAGWarningResponse = Static<typeof DAGWarningResponseSchema>

export const DAGWarningCollectionResponseSchema = Type.Object(
  { dag_warnings: Type.Array(DAGWarningResponseSchema), total_entries: Type.Integer() },
  {
    ref: 'DAGWarningCollectionResponse',
    description: 'Dag warning collection serializer for responses.',
  },
)

export type DAGWarningCollectionResponse = Static<typeof DAGWarningCollectionResponseSchema>

export const DagBundleResponseSchema = Type.Object(
  {
    name: Type.String(),
    active: Type.Union([Type.Boolean(), Type.Null()], {
      description: "Whether the bundle is still present in this deployment's configuration.",
    }),
    version: Type.Union([Type.String(), Type.Null()], {
      description:
        'The latest version Airflow has seen for the bundle. Null when the bundle does not support versioning, or when no Dag processor has refreshed it successfully yet.',
    }),
    last_refreshed: Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
      description:
        'When a Dag processor last successfully refreshed the bundle. It advances even when the version did not change, and a failed refresh leaves it untouched.',
    }),
    bundle_url: Type.Union([Type.String(), Type.Null()], {
      description:
        'A link to view the bundle at ``version``. Null when the bundle has no URL template, when the template needs a version and the bundle has not been refreshed yet, or when the template cannot be rendered.',
    }),
    team_name: Type.Union([Type.String(), Type.Null()], {
      description: 'The team owning the bundle, in a multi-team deployment.',
    }),
    import_error_count: Type.Integer({
      description:
        'Number of Dag import errors recorded against the bundle. Reading the errors themselves is authorized separately, through ``GET /importErrors``.',
    }),
  },
  { ref: 'DagBundleResponse', description: 'Dag bundle serializer for responses.' },
)

export type DagBundleResponse = Static<typeof DagBundleResponseSchema>

export const DagBundleCollectionResponseSchema = Type.Object(
  { dag_bundles: Type.Array(DagBundleResponseSchema), total_entries: Type.Integer() },
  { ref: 'DagBundleCollectionResponse', description: 'Dag bundle collection response.' },
)

export type DagBundleCollectionResponse = Static<typeof DagBundleCollectionResponseSchema>

export const DagBundleDetailResponseSchema = Type.Object(
  {
    name: Type.String(),
    active: Type.Union([Type.Boolean(), Type.Null()], {
      description: "Whether the bundle is still present in this deployment's configuration.",
    }),
    version: Type.Union([Type.String(), Type.Null()], {
      description:
        'The latest version Airflow has seen for the bundle. Null when the bundle does not support versioning, or when no Dag processor has refreshed it successfully yet.',
    }),
    last_refreshed: Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
      description:
        'When a Dag processor last successfully refreshed the bundle. It advances even when the version did not change, and a failed refresh leaves it untouched.',
    }),
    bundle_url: Type.Union([Type.String(), Type.Null()], {
      description:
        'A link to view the bundle at ``version``. Null when the bundle has no URL template, when the template needs a version and the bundle has not been refreshed yet, or when the template cannot be rendered.',
    }),
    team_name: Type.Union([Type.String(), Type.Null()], {
      description: 'The team owning the bundle, in a multi-team deployment.',
    }),
    import_error_count: Type.Integer({
      description:
        'Number of Dag import errors recorded against the bundle. Reading the errors themselves is authorized separately, through ``GET /importErrors``.',
    }),
    dag_count: Type.Integer({
      description:
        'Number of live Dags recorded against the bundle, including Dags the caller may not read.',
    }),
  },
  {
    ref: 'DagBundleDetailResponse',
    description: 'Dag bundle serializer for the single-bundle response.',
  },
)

export type DagBundleDetailResponse = Static<typeof DagBundleDetailResponseSchema>

export const DagBundleFileResponseSchema = Type.Object(
  {
    relative_fileloc: Type.String(),
    dag_count: Type.Integer({
      description: 'Number of live Dags the file defines, including Dags the caller may not read.',
    }),
    last_parsed_time: Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
      description: 'When the file was last parsed, or null if it has never parsed successfully.',
    }),
    last_parse_duration: Type.Union([Type.Number(), Type.Null()], {
      description: 'How long the last successful parse of the file took, in seconds.',
    }),
    import_error_count: Type.Integer({
      description:
        'Number of import errors recorded against the file, which is at most one. Reading the error itself is authorized separately, through ``GET /importErrors``.',
    }),
    can_read_import_error: Type.Boolean({
      description:
        "Whether the caller may read the file's import error through ``GET /importErrors``, possibly with its stack trace redacted. Always false when the file has no error.",
    }),
  },
  {
    ref: 'DagBundleFileResponse',
    description: 'A file in a Dag bundle, as the Dag processor last saw it.',
  },
)

export type DagBundleFileResponse = Static<typeof DagBundleFileResponseSchema>

export const DagBundleFileCollectionResponseSchema = Type.Object(
  { dag_bundle_files: Type.Array(DagBundleFileResponseSchema), total_entries: Type.Integer() },
  { ref: 'DagBundleFileCollectionResponse', description: 'Dag bundle file collection response.' },
)

export type DagBundleFileCollectionResponse = Static<typeof DagBundleFileCollectionResponseSchema>

export const DetailedHealthStatusSchema = Type.Union(
  [Type.Literal('healthy'), Type.Literal('degraded'), Type.Literal('down')],
  {
    ref: 'DetailedHealthStatus',
    description: "How much of a component's work has a live instance covering it.",
  },
)

export type DetailedHealthStatus = Static<typeof DetailedHealthStatusSchema>

export const DagProcessorInstanceInfoResponseSchema = Type.Object(
  {
    hostname: Type.Union([Type.String(), Type.Null()]),
    latest_dag_processor_heartbeat: Type.Union([Type.String(), Type.Null()]),
    bundle_names: Type.Union([Type.Array(Type.String()), Type.Null()]),
  },
  {
    ref: 'DagProcessorInstanceInfoResponse',
    description: 'Dag processor instance info serializer for responses.',
  },
)

export type DagProcessorInstanceInfoResponse = Static<typeof DagProcessorInstanceInfoResponseSchema>

export const DagProcessorInfoResponseSchema = Type.Object(
  {
    status: Type.Union([HealthStatusSchema, Type.Null()]),
    latest_dag_processor_heartbeat: Type.Union([Type.String(), Type.Null()]),
    detailed_status: Type.Union([DetailedHealthStatusSchema, Type.Null()]),
    instances: Type.Optional(
      Type.Union([Type.Array(DagProcessorInstanceInfoResponseSchema), Type.Null()]),
    ),
  },
  { ref: 'DagProcessorInfoResponse', description: 'DagProcessor info serializer for responses.' },
)

export type DagProcessorInfoResponse = Static<typeof DagProcessorInfoResponseSchema>

export const DagStatsStateResponseSchema = Type.Object(
  { state: DagRunStateSchema, count: Type.Integer() },
  { ref: 'DagStatsStateResponse', description: 'DagStatsState serializer for responses.' },
)

export type DagStatsStateResponse = Static<typeof DagStatsStateResponseSchema>

export const DagStatsResponseSchema = Type.Object(
  {
    dag_id: Type.String(),
    dag_display_name: Type.String(),
    stats: Type.Array(DagStatsStateResponseSchema),
  },
  { ref: 'DagStatsResponse', description: 'Dag Stats serializer for responses.' },
)

export type DagStatsResponse = Static<typeof DagStatsResponseSchema>

export const DagStatsCollectionResponseSchema = Type.Object(
  { dags: Type.Array(DagStatsResponseSchema), total_entries: Type.Integer() },
  {
    ref: 'DagStatsCollectionResponse',
    description: 'Dag Stats Collection serializer for responses.',
  },
)

export type DagStatsCollectionResponse = Static<typeof DagStatsCollectionResponseSchema>

export const DagVersionDiffCategorySchema = Type.Union(
  [
    Type.Literal('asset'),
    Type.Literal('authorization'),
    Type.Literal('callback'),
    Type.Literal('deadline'),
    Type.Literal('dependency'),
    Type.Literal('metadata'),
    Type.Literal('param'),
    Type.Literal('provenance'),
    Type.Literal('schedule'),
    Type.Literal('task'),
    Type.Literal('unknown'),
  ],
  {
    ref: 'DagVersionDiffCategory',
    description: 'What part of a Dag a difference belongs to. Mirrors ``DiffCategory``.',
  },
)

export type DagVersionDiffCategory = Static<typeof DagVersionDiffCategorySchema>

export const DagVersionDiffOperationSchema = Type.Union(
  [Type.Literal('added'), Type.Literal('removed'), Type.Literal('changed')],
  { ref: 'DagVersionDiffOperation', description: 'How a difference presents at its path.' },
)

export type DagVersionDiffOperation = Static<typeof DagVersionDiffOperationSchema>

export const DagVersionDiffImpactSchema = Type.Union(
  [
    Type.Literal('authorization'),
    Type.Literal('execution'),
    Type.Literal('metadata'),
    Type.Literal('provenance'),
    Type.Literal('unknown'),
  ],
  {
    ref: 'DagVersionDiffImpact',
    description: 'What a difference affects. Mirrors ``DiffImpact``.',
  },
)

export type DagVersionDiffImpact = Static<typeof DagVersionDiffImpactSchema>

export const DagVersionDiffChangeResponseSchema = Type.Object(
  {
    path: Type.String(),
    operation: DagVersionDiffOperationSchema,
    category: DagVersionDiffCategorySchema,
    impact: DagVersionDiffImpactSchema,
    occurrence_count: Type.Integer({
      description:
        'How many underlying changes this record stands for. Always 1 when values are disclosed, since each change is then its own record; a redacted record merges every change sharing its path and operation.',
    }),
    before_digest: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'SHA-256 over the canonical JSON of `before_value`. Present only when values are disclosed, and null when the change has no before side.',
      }),
    ),
    after_digest: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'SHA-256 over the canonical JSON of `after_value`. Present only when values are disclosed, and null when the change has no after side.',
      }),
    ),
    before_value: Type.Optional(
      Type.Any({
        description:
          'The value this path held in the base version. Present only when values are disclosed, and omitted entirely when the change has no before side — which is how an absent side is told apart from a stored null.',
      }),
    ),
    after_value: Type.Optional(
      Type.Any({
        description:
          'The value this path holds in the target version. Present only when values are disclosed, and omitted entirely when the change has no after side — which is how an absent side is told apart from a stored null.',
      }),
    ),
  },
  {
    ref: 'DagVersionDiffChangeResponse',
    description: 'One structural difference between two stored Dag versions.',
  },
)

export type DagVersionDiffChangeResponse = Static<typeof DagVersionDiffChangeResponseSchema>

export const DagVersionDiffModeSchema = Type.Union(
  [Type.Literal('observed_state'), Type.Literal('unavailable')],
  { ref: 'DagVersionDiffMode', description: 'Whether a comparison could be made at all.' },
)

export type DagVersionDiffMode = Static<typeof DagVersionDiffModeSchema>

export const DagVersionDiffSerializerVersionsSchema = Type.Object(
  {
    base: Type.Union([Type.Integer(), Type.Null()]),
    target: Type.Union([Type.Integer(), Type.Null()]),
  },
  {
    ref: 'DagVersionDiffSerializerVersions',
    description:
      'Which Dag serializer format each compared version was stored under.\n\nUnrelated to ``diff_schema_version``, which versions this payload rather than the\nserialized Dags it describes.',
  },
)

export type DagVersionDiffSerializerVersions = Static<typeof DagVersionDiffSerializerVersionsSchema>

export const DagVersionDiffValuesStatusSchema = Type.Union(
  [Type.Literal('available'), Type.Literal('unavailable')],
  {
    ref: 'DagVersionDiffValuesStatus',
    description: 'Whether values were disclosed. Mirrors ``ValuesStatus``.',
  },
)

export type DagVersionDiffValuesStatus = Static<typeof DagVersionDiffValuesStatusSchema>

export const DagVersionDiffResponseSchema = Type.Object(
  {
    diff_schema_version: Type.Integer({
      description: 'Wire format of this payload. Incremented when its shape changes.',
    }),
    base_version_number: Type.Integer(),
    target_version_number: Type.Integer(),
    serializer_versions: DagVersionDiffSerializerVersionsSchema,
    mode: DagVersionDiffModeSchema,
    unavailable_reason: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Why no comparison could be made. Populated only when `mode` is `unavailable`.',
      }),
    ),
    values_status: DagVersionDiffValuesStatusSchema,
    truncated: Type.Boolean({
      description:
        'Whether a change at a path not already in `changes` was dropped to stay within `max_changes`. Paths that are absent are absent, not unchanged.',
    }),
    total_changes: Type.Integer({
      description:
        'Underlying changes across every disclosed path, not the number of records. Exact when `truncated` is false; a lower bound when it is true, because the changes at dropped paths are not counted.',
    }),
    changes: Type.Array(DagVersionDiffChangeResponseSchema),
  },
  {
    ref: 'DagVersionDiffResponse',
    description: 'Observed-state difference between two stored Dag versions.',
  },
)

export type DagVersionDiffResponse = Static<typeof DagVersionDiffResponseSchema>

export const DryRunBackfillResponseSchema = Type.Object(
  {
    logical_date: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    partition_key: Type.Union([Type.String(), Type.Null()]),
    partition_date: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
  },
  {
    ref: 'DryRunBackfillResponse',
    description: 'Backfill serializer for responses in dry-run mode.',
  },
)

export type DryRunBackfillResponse = Static<typeof DryRunBackfillResponseSchema>

export const DryRunBackfillCollectionResponseSchema = Type.Object(
  { backfills: Type.Array(DryRunBackfillResponseSchema), total_entries: Type.Integer() },
  {
    ref: 'DryRunBackfillCollectionResponse',
    description: 'Backfill collection serializer for responses in dry-run mode.',
  },
)

export type DryRunBackfillCollectionResponse = Static<typeof DryRunBackfillCollectionResponseSchema>

export const EventLogResponseSchema = Type.Object(
  {
    event_log_id: Type.Integer(),
    when: Type.String({ format: 'date-time' }),
    task_instance_id: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    dag_id: Type.Union([Type.String(), Type.Null()]),
    task_id: Type.Union([Type.String(), Type.Null()]),
    run_id: Type.Union([Type.String(), Type.Null()]),
    map_index: Type.Union([Type.Integer(), Type.Null()]),
    try_number: Type.Union([Type.Integer(), Type.Null()]),
    event: Type.String(),
    logical_date: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    owner: Type.Union([Type.String(), Type.Null()]),
    owner_display_name: Type.Union([Type.String(), Type.Null()]),
    extra: Type.Union([Type.String(), Type.Null()]),
    dag_display_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    task_display_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    team_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'EventLogResponse', description: 'Event Log Response.' },
)

export type EventLogResponse = Static<typeof EventLogResponseSchema>

export const EventLogCollectionResponseSchema = Type.Object(
  {
    event_logs: Type.Array(EventLogResponseSchema),
    total_entries: Type.Integer({
      description:
        'Number of matching items. For offset pagination this is the exact total. For cursor pagination it is capped at ``total_entries_limit``; a value equal to that limit means at least that many items match.',
    }),
    total_entries_limit: Type.Optional(
      Type.Union([Type.Integer(), Type.Null()], {
        description:
          'Cap applied to ``total_entries`` under cursor pagination. ``null`` for offset pagination, where ``total_entries`` is exact.',
      }),
    ),
    next_cursor: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Token pointing to the next page. Populated for cursor pagination, ``null`` when using offset pagination or when there is no next page.',
      }),
    ),
    previous_cursor: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Token pointing to the previous page. Populated for cursor pagination, ``null`` when using offset pagination or when on the first page.',
      }),
    ),
  },
  {
    ref: 'EventLogCollectionResponse',
    description: 'Event Log collection response supporting both offset and cursor pagination.',
  },
)

export type EventLogCollectionResponse = Static<typeof EventLogCollectionResponseSchema>

export const HealthCheckResultSchema = Type.Union(
  [Type.Literal('healthy'), Type.Literal('unhealthy'), Type.Literal('unknown')],
  {
    ref: 'HealthCheckResult',
    description:
      'Explicit outcome of a component\'s own last health check.\n\nSeparate from whether the Job row itself is alive: a row can be alive (recent heartbeat) while\nthis stays UNKNOWN because the check hasn\'t completed yet, raised, or was never implemented.\nCollapsing all of that into "no heartbeat means unhealthy" makes a real failure indistinguishable\nfrom "never checked" or "check is hanging", which is why this is a value of its own rather than\nbeing inferred from heartbeat recency.',
  },
)

export type HealthCheckResult = Static<typeof HealthCheckResultSchema>

export const ExecutorInstanceInfoResponseSchema = Type.Object(
  {
    hostname: Type.Union([Type.String(), Type.Null()]),
    executor: Type.Union([Type.String(), Type.Null()]),
    latest_executor_heartbeat: Type.Union([Type.String(), Type.Null()]),
    team_names: Type.Array(Type.String()),
    health_check_result: Type.Union([HealthCheckResultSchema, Type.Null()]),
  },
  {
    ref: 'ExecutorInstanceInfoResponse',
    description: 'Executor instance info serializer for responses.',
  },
)

export type ExecutorInstanceInfoResponse = Static<typeof ExecutorInstanceInfoResponseSchema>

export const ExecutorInfoResponseSchema = Type.Object(
  {
    status: Type.Union([HealthStatusSchema, Type.Null()]),
    latest_executor_heartbeat: Type.Union([Type.String(), Type.Null()]),
    detailed_status: Type.Union([DetailedHealthStatusSchema, Type.Null()]),
    instances: Type.Optional(
      Type.Union([Type.Array(ExecutorInstanceInfoResponseSchema), Type.Null()]),
    ),
  },
  { ref: 'ExecutorInfoResponse', description: 'Executor info serializer for responses.' },
)

export type ExecutorInfoResponse = Static<typeof ExecutorInfoResponseSchema>

export const ExternalLogUrlResponseSchema = Type.Object(
  { url: Type.String() },
  { ref: 'ExternalLogUrlResponse', description: 'Response for the external log URL endpoint.' },
)

export type ExternalLogUrlResponse = Static<typeof ExternalLogUrlResponseSchema>

export const PluginAppliesToResponseSchema = Type.Record(Type.String(), Type.Array(Type.String()), {
  ref: 'PluginAppliesToResponse',
  description:
    'Serializer for the optional scoping criteria of a UI plugin.\n\nAn open map of dotted field path to the values that path may take -- not a closed set of\ncriteria. ``{"state": ["failed"], "dag.tags.name": ["ml"]}`` scopes to failed entities of\nml-tagged Dags. An unqualified path is rooted at the entity the ``destination`` is about;\na path may instead name a related record (``dag``, ``dag_run``, ``task``, ``task_instance``)\nas its first segment. Matching is equality against the listed values, OR within a path and\nAND across paths, and is evaluated client-side.',
})

export type PluginAppliesToResponse = Static<typeof PluginAppliesToResponseSchema>

export const ExternalViewResponseSchema = Type.Object(
  {
    name: Type.String(),
    icon: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    icon_dark_mode: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    url_route: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    category: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    nav_top_level: Type.Optional(Type.Union([Type.Boolean(), Type.Null()], { default: false })),
    applies_to: Type.Optional(Type.Union([PluginAppliesToResponseSchema, Type.Null()])),
    show_icon_with_label: Type.Optional(
      Type.Union([Type.Boolean(), Type.Null()], { default: false }),
    ),
    href: Type.String(),
    destination: Type.Optional(
      Type.Union(
        [
          Type.Literal('nav'),
          Type.Literal('dag'),
          Type.Literal('dag_run'),
          Type.Literal('task'),
          Type.Literal('task_instance'),
          Type.Literal('asset'),
          Type.Literal('base'),
        ],
        { default: 'nav' },
      ),
    ),
  },
  { ref: 'ExternalViewResponse', description: 'Serializer for External View Plugin responses.' },
)

export type ExternalViewResponse = Static<typeof ExternalViewResponseSchema>

export const ExtraLinkCollectionResponseSchema = Type.Object(
  {
    extra_links: Type.Record(Type.String(), Type.Union([Type.String(), Type.Null()])),
    total_entries: Type.Integer(),
  },
  { ref: 'ExtraLinkCollectionResponse', description: 'Extra Links Response.' },
)

export type ExtraLinkCollectionResponse = Static<typeof ExtraLinkCollectionResponseSchema>

export const FastAPIAppResponseSchema = Type.Object(
  { app: Type.String(), url_prefix: Type.String(), name: Type.String() },
  { ref: 'FastAPIAppResponse', description: 'Serializer for Plugin FastAPI App responses.' },
)

export type FastAPIAppResponse = Static<typeof FastAPIAppResponseSchema>

export const FastAPIRootMiddlewareResponseSchema = Type.Object(
  { middleware: Type.String(), name: Type.String() },
  {
    ref: 'FastAPIRootMiddlewareResponse',
    description: 'Serializer for Plugin FastAPI root middleware responses.',
  },
)

export type FastAPIRootMiddlewareResponse = Static<typeof FastAPIRootMiddlewareResponseSchema>

export const HITLUserSchema = Type.Object(
  { id: Type.String(), name: Type.String() },
  { ref: 'HITLUser', description: 'Schema for a Human-in-the-loop users.' },
)

export type HITLUser = Static<typeof HITLUserSchema>

export const HITLDetailSchema = Type.Object(
  {
    options: Type.Array(Type.String(), { minItems: 1 }),
    subject: Type.String(),
    body: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    defaults: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    multiple: Type.Optional(Type.Boolean({ default: false })),
    params: Type.Optional(Type.Any()),
    assigned_users: Type.Optional(Type.Array(HITLUserSchema)),
    created_at: Type.String({ format: 'date-time' }),
    responded_by_user: Type.Optional(Type.Union([HITLUserSchema, Type.Null()])),
    responded_at: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    chosen_options: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    params_input: Type.Optional(Type.Any()),
    response_received: Type.Optional(Type.Boolean({ default: false })),
    task_instance: TaskInstanceResponseSchema,
  },
  { ref: 'HITLDetail', description: 'Schema for Human-in-the-loop detail.' },
)

export type HITLDetail = Static<typeof HITLDetailSchema>

export const HITLDetailCollectionSchema = Type.Object(
  { hitl_details: Type.Array(HITLDetailSchema), total_entries: Type.Integer() },
  {
    ref: 'HITLDetailCollection',
    description: 'Schema for a collection of Human-in-the-loop details.',
  },
)

export type HITLDetailCollection = Static<typeof HITLDetailCollectionSchema>

export const TaskInstanceHistoryResponseSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid' }),
    task_id: Type.String(),
    dag_id: Type.String(),
    dag_run_id: Type.String(),
    map_index: Type.Integer(),
    region_id: Type.Optional(Type.String({ format: 'uuid' })),
    region_index: Type.Optional(Type.Integer()),
    loop_iteration: Type.Optional(Type.Union([LoopIterationResponseSchema, Type.Null()])),
    start_date: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    end_date: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    duration: Type.Union([Type.Number(), Type.Null()]),
    state: Type.Union([TaskInstanceStateSchema, Type.Null()]),
    try_number: Type.Integer(),
    max_tries: Type.Integer(),
    task_display_name: Type.String(),
    dag_display_name: Type.String(),
    hostname: Type.Union([Type.String(), Type.Null()]),
    unixname: Type.Union([Type.String(), Type.Null()]),
    pool: Type.String(),
    pool_slots: Type.Integer(),
    queue: Type.Union([Type.String(), Type.Null()]),
    priority_weight: Type.Union([Type.Integer(), Type.Null()]),
    operator: Type.Union([Type.String(), Type.Null()]),
    operator_name: Type.Union([Type.String(), Type.Null()]),
    queued_when: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    scheduled_when: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    pid: Type.Union([Type.Integer(), Type.Null()]),
    executor: Type.Union([Type.String(), Type.Null()]),
    executor_config: Type.String(),
    dag_version: Type.Union([DagVersionResponseSchema, Type.Null()]),
    note: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    state_reason: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'The reason this try ended, as recorded by a retry policy.',
      }),
    ),
    retry_at: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
        description:
          'When a task instance waiting to be retried becomes due. Only set in the up_for_retry state.',
      }),
    ),
  },
  {
    ref: 'TaskInstanceHistoryResponse',
    description: 'TaskInstanceHistory serializer for responses.',
  },
)

export type TaskInstanceHistoryResponse = Static<typeof TaskInstanceHistoryResponseSchema>

export const HITLDetailHistorySchema = Type.Object(
  {
    options: Type.Array(Type.String(), { minItems: 1 }),
    subject: Type.String(),
    body: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    defaults: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    multiple: Type.Optional(Type.Boolean({ default: false })),
    params: Type.Optional(Type.Any()),
    assigned_users: Type.Optional(Type.Array(HITLUserSchema)),
    created_at: Type.String({ format: 'date-time' }),
    responded_by_user: Type.Optional(Type.Union([HITLUserSchema, Type.Null()])),
    responded_at: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    chosen_options: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    params_input: Type.Optional(Type.Any()),
    response_received: Type.Optional(Type.Boolean({ default: false })),
    task_instance: TaskInstanceHistoryResponseSchema,
  },
  { ref: 'HITLDetailHistory', description: 'Schema for Human-in-the-loop detail history.' },
)

export type HITLDetailHistory = Static<typeof HITLDetailHistorySchema>

export const HITLDetailResponseSchema = Type.Object(
  {
    responded_by: HITLUserSchema,
    responded_at: Type.String({ format: 'date-time' }),
    chosen_options: Type.Array(Type.String(), { minItems: 1 }),
    params_input: Type.Optional(Type.Any()),
  },
  { ref: 'HITLDetailResponse', description: 'Response of updating a Human-in-the-loop detail.' },
)

export type HITLDetailResponse = Static<typeof HITLDetailResponseSchema>

export const HTTPExceptionResponseSchema = Type.Object(
  { detail: Type.Union([Type.String(), Type.Any()]) },
  { ref: 'HTTPExceptionResponse', description: 'HTTPException Model used for error response.' },
)

export type HTTPExceptionResponse = Static<typeof HTTPExceptionResponseSchema>

export const ValidationErrorSchema = Type.Object(
  {
    loc: Type.Array(Type.Union([Type.String(), Type.Integer()])),
    msg: Type.String(),
    type: Type.String(),
    input: Type.Optional(Type.Any()),
    ctx: Type.Optional(Type.Object({})),
  },
  { ref: 'ValidationError' },
)

export type ValidationError = Static<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = Type.Object(
  { detail: Type.Optional(Type.Array(ValidationErrorSchema)) },
  { ref: 'HTTPValidationError' },
)

export type HTTPValidationError = Static<typeof HTTPValidationErrorSchema>

export const SchedulerInstanceInfoResponseSchema = Type.Object(
  {
    hostname: Type.Union([Type.String(), Type.Null()]),
    latest_scheduler_heartbeat: Type.Union([Type.String(), Type.Null()]),
  },
  {
    ref: 'SchedulerInstanceInfoResponse',
    description: 'Scheduler instance info serializer for responses.',
  },
)

export type SchedulerInstanceInfoResponse = Static<typeof SchedulerInstanceInfoResponseSchema>

export const SchedulerInfoResponseSchema = Type.Object(
  {
    status: Type.Union([HealthStatusSchema, Type.Null()]),
    latest_scheduler_heartbeat: Type.Union([Type.String(), Type.Null()]),
    detailed_status: Type.Union([DetailedHealthStatusSchema, Type.Null()]),
    instances: Type.Optional(
      Type.Union([Type.Array(SchedulerInstanceInfoResponseSchema), Type.Null()]),
    ),
  },
  { ref: 'SchedulerInfoResponse', description: 'Scheduler info serializer for responses.' },
)

export type SchedulerInfoResponse = Static<typeof SchedulerInfoResponseSchema>

export const TriggererInstanceInfoResponseSchema = Type.Object(
  {
    hostname: Type.Union([Type.String(), Type.Null()]),
    latest_triggerer_heartbeat: Type.Union([Type.String(), Type.Null()]),
    team_names: Type.Array(Type.String()),
  },
  {
    ref: 'TriggererInstanceInfoResponse',
    description: 'Triggerer instance info serializer for responses.',
  },
)

export type TriggererInstanceInfoResponse = Static<typeof TriggererInstanceInfoResponseSchema>

export const TriggererInfoResponseSchema = Type.Object(
  {
    status: Type.Union([HealthStatusSchema, Type.Null()]),
    latest_triggerer_heartbeat: Type.Union([Type.String(), Type.Null()]),
    detailed_status: Type.Union([DetailedHealthStatusSchema, Type.Null()]),
    instances: Type.Optional(
      Type.Union([Type.Array(TriggererInstanceInfoResponseSchema), Type.Null()]),
    ),
  },
  { ref: 'TriggererInfoResponse', description: 'Triggerer info serializer for responses.' },
)

export type TriggererInfoResponse = Static<typeof TriggererInfoResponseSchema>

export const HealthInfoResponseSchema = Type.Object(
  {
    metadatabase: BaseInfoResponseSchema,
    scheduler: SchedulerInfoResponseSchema,
    triggerer: TriggererInfoResponseSchema,
    dag_processor: Type.Optional(Type.Union([DagProcessorInfoResponseSchema, Type.Null()])),
    executor: Type.Optional(Type.Union([ExecutorInfoResponseSchema, Type.Null()])),
  },
  { ref: 'HealthInfoResponse', description: 'Health serializer for responses.' },
)

export type HealthInfoResponse = Static<typeof HealthInfoResponseSchema>

export const ImportErrorResponseSchema = Type.Object(
  {
    import_error_id: Type.Integer(),
    timestamp: Type.String({ format: 'date-time' }),
    filename: Type.String(),
    source_reference: Type.Union([Type.String(), Type.Null()]),
    bundle_name: Type.Union([Type.String(), Type.Null()]),
    stack_trace: Type.String(),
    file_token: Type.String({
      description: 'Return a signed token identifying the file, used to request its reparse.',
      readOnly: true,
    }),
  },
  { ref: 'ImportErrorResponse', description: 'Import Error Response.' },
)

export type ImportErrorResponse = Static<typeof ImportErrorResponseSchema>

export const ImportErrorCollectionResponseSchema = Type.Object(
  { import_errors: Type.Array(ImportErrorResponseSchema), total_entries: Type.Integer() },
  { ref: 'ImportErrorCollectionResponse', description: 'Import Error Collection Response.' },
)

export type ImportErrorCollectionResponse = Static<typeof ImportErrorCollectionResponseSchema>

export const JobCollectionResponseSchema = Type.Object(
  { jobs: Type.Array(JobResponseSchema), total_entries: Type.Integer() },
  { ref: 'JobCollectionResponse', description: 'Job Collection Response.' },
)

export type JobCollectionResponse = Static<typeof JobCollectionResponseSchema>

export const MaterializeAssetBodySchema = Type.Object(
  {
    dag_run_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    data_interval_start: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
    data_interval_end: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
    logical_date: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    run_after: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    conf: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    note: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    partition_key: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    bundle_version: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    drain_dag: Type.Optional(
      Type.Boolean({
        description:
          'Drain the Dag together with this run. Draining changes the whole Dag: unfinished runs can start or resume except those held by paused backfills. No scheduled runs are created, and the Dag pauses once all unfinished runs finish. Paused backfills must be resumed for draining to complete. Requires the same permission as pausing the Dag.',
        default: false,
      }),
    ),
  },
  {
    ref: 'MaterializeAssetBody',
    additionalProperties: false,
    description: 'Materialize asset request.',
  },
)

export type MaterializeAssetBody = Static<typeof MaterializeAssetBodySchema>

export const PatchTaskInstanceBodySchema = Type.Object(
  {
    new_state: Type.Optional(Type.Union([TaskInstanceStateSchema, Type.Null()])),
    region_id: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    region_index: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    note: Type.Optional(Type.Union([Type.String({ maxLength: 1000 }), Type.Null()])),
    include_upstream: Type.Optional(Type.Boolean({ default: false })),
    include_downstream: Type.Optional(Type.Boolean({ default: false })),
    include_future: Type.Optional(Type.Boolean({ default: false })),
    include_past: Type.Optional(Type.Boolean({ default: false })),
  },
  {
    ref: 'PatchTaskInstanceBody',
    additionalProperties: false,
    description: 'Request body for patching task instance state.',
  },
)

export type PatchTaskInstanceBody = Static<typeof PatchTaskInstanceBodySchema>

export const ReactAppResponseSchema = Type.Object(
  {
    name: Type.String(),
    icon: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    icon_dark_mode: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    url_route: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    category: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    nav_top_level: Type.Optional(Type.Union([Type.Boolean(), Type.Null()], { default: false })),
    applies_to: Type.Optional(Type.Union([PluginAppliesToResponseSchema, Type.Null()])),
    show_icon_with_label: Type.Optional(
      Type.Union([Type.Boolean(), Type.Null()], { default: false }),
    ),
    bundle_url: Type.String(),
    destination: Type.Optional(
      Type.Union(
        [
          Type.Literal('nav'),
          Type.Literal('dag'),
          Type.Literal('dag_run'),
          Type.Literal('task'),
          Type.Literal('task_instance'),
          Type.Literal('asset'),
          Type.Literal('base'),
          Type.Literal('dashboard'),
          Type.Literal('dag_overview'),
          Type.Literal('task_overview'),
        ],
        { default: 'nav' },
      ),
    ),
  },
  { ref: 'ReactAppResponse', description: 'Serializer for React App Plugin responses.' },
)

export type ReactAppResponse = Static<typeof ReactAppResponseSchema>

export const PluginLinkActionResponseSchema = Type.Object(
  {
    name: Type.String(),
    destination: Type.Union([
      Type.Literal('dag'),
      Type.Literal('dag_run'),
      Type.Literal('task_instance'),
    ]),
    icon: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    icon_dark_mode: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    applies_to: Type.Optional(Type.Union([PluginAppliesToResponseSchema, Type.Null()])),
    action_type: Type.Literal('link'),
    href: Type.String(),
  },
  { ref: 'PluginLinkActionResponse', description: 'Serializer for a UI action that opens a URL.' },
)

export type PluginLinkActionResponse = Static<typeof PluginLinkActionResponseSchema>

export const PluginReactActionResponseSchema = Type.Object(
  {
    name: Type.String(),
    destination: Type.Union([
      Type.Literal('dag'),
      Type.Literal('dag_run'),
      Type.Literal('task_instance'),
    ]),
    icon: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    icon_dark_mode: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    applies_to: Type.Optional(Type.Union([PluginAppliesToResponseSchema, Type.Null()])),
    action_type: Type.Literal('react'),
    bundle_url: Type.String(),
  },
  {
    ref: 'PluginReactActionResponse',
    description: 'Serializer for a UI action that mounts a React component behind a button.',
  },
)

export type PluginReactActionResponse = Static<typeof PluginReactActionResponseSchema>

export const PluginResponseSchema = Type.Object(
  {
    name: Type.String(),
    team_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    macros: Type.Array(Type.String()),
    flask_blueprints: Type.Array(Type.String()),
    fastapi_apps: Type.Array(FastAPIAppResponseSchema),
    fastapi_root_middlewares: Type.Array(FastAPIRootMiddlewareResponseSchema),
    external_views: Type.Array(ExternalViewResponseSchema, {
      description:
        "Aggregate all external views. Both 'external_views' and 'appbuilder_menu_items' are included here.",
    }),
    react_apps: Type.Array(ReactAppResponseSchema),
    ui_actions: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Intersect([
            PluginLinkActionResponseSchema,
            Type.Object({ action_type: Type.Literal('link') }),
          ]),
          Type.Intersect([
            PluginReactActionResponseSchema,
            Type.Object({ action_type: Type.Literal('react') }),
          ]),
        ]),
        {
          description:
            'User-defined actions rendered on Dag, Dag Run, and Task Instance table rows and header cards.',
        },
      ),
    ),
    appbuilder_views: Type.Array(AppBuilderViewResponseSchema),
    appbuilder_menu_items: Type.Array(AppBuilderMenuItemResponseSchema, { deprecated: true }),
    global_operator_extra_links: Type.Array(Type.String()),
    operator_extra_links: Type.Array(Type.String()),
    source: Type.String(),
    listeners: Type.Array(Type.String()),
    timetables: Type.Array(Type.String()),
  },
  { ref: 'PluginResponse', description: 'Plugin serializer.' },
)

export type PluginResponse = Static<typeof PluginResponseSchema>

export const PluginCollectionResponseSchema = Type.Object(
  { plugins: Type.Array(PluginResponseSchema), total_entries: Type.Integer() },
  { ref: 'PluginCollectionResponse', description: 'Plugin Collection serializer.' },
)

export type PluginCollectionResponse = Static<typeof PluginCollectionResponseSchema>

export const PluginImportErrorResponseSchema = Type.Object(
  { source: Type.String(), error: Type.String() },
  {
    ref: 'PluginImportErrorResponse',
    description: 'Plugin Import Error serializer for responses.',
  },
)

export type PluginImportErrorResponse = Static<typeof PluginImportErrorResponseSchema>

export const PluginImportErrorCollectionResponseSchema = Type.Object(
  { import_errors: Type.Array(PluginImportErrorResponseSchema), total_entries: Type.Integer() },
  {
    ref: 'PluginImportErrorCollectionResponse',
    description: 'Plugin Import Error Collection serializer.',
  },
)

export type PluginImportErrorCollectionResponse = Static<
  typeof PluginImportErrorCollectionResponseSchema
>

export const PoolResponseSchema = Type.Object(
  {
    name: Type.String(),
    slots: Type.Integer({ minimum: -1, description: 'Number of slots. Use -1 for unlimited.' }),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    include_deferred: Type.Boolean(),
    occupied_slots: Type.Integer(),
    running_slots: Type.Integer(),
    queued_slots: Type.Integer(),
    scheduled_slots: Type.Integer(),
    open_slots: Type.Integer(),
    deferred_slots: Type.Integer(),
    team_name: Type.Union([Type.String(), Type.Null()]),
  },
  { ref: 'PoolResponse', description: 'Pool serializer for responses.' },
)

export type PoolResponse = Static<typeof PoolResponseSchema>

export const PoolCollectionResponseSchema = Type.Object(
  { pools: Type.Array(PoolResponseSchema), total_entries: Type.Integer() },
  { ref: 'PoolCollectionResponse', description: 'Pool Collection serializer for responses.' },
)

export type PoolCollectionResponse = Static<typeof PoolCollectionResponseSchema>

export const PoolPatchBodySchema = Type.Object(
  {
    pool: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    slots: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: -1, description: 'Number of slots. Use -1 for unlimited.' }),
        Type.Null(),
      ]),
    ),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    include_deferred: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    team_name: Type.Optional(Type.Union([Type.String({ maxLength: 50 }), Type.Null()])),
  },
  {
    ref: 'PoolPatchBody',
    additionalProperties: false,
    description: 'Pool serializer for patch bodies.',
  },
)

export type PoolPatchBody = Static<typeof PoolPatchBodySchema>

export const ProviderAssetUriInfoSchema = Type.Object(
  {
    schemes: Type.Array(Type.String()),
    handler: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    factory: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    to_openlineage_converter: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ProviderAssetUriInfo', description: 'Asset URI scheme handling provided by a provider.' },
)

export type ProviderAssetUriInfo = Static<typeof ProviderAssetUriInfoSchema>

export const ProviderResponseSchema = Type.Object(
  {
    package_name: Type.String(),
    description: Type.String(),
    version: Type.String(),
    documentation_url: Type.Union([Type.String(), Type.Null()]),
  },
  { ref: 'ProviderResponse', description: 'Provider serializer for responses.' },
)

export type ProviderResponse = Static<typeof ProviderResponseSchema>

export const ProviderCollectionResponseSchema = Type.Object(
  { providers: Type.Array(ProviderResponseSchema), total_entries: Type.Integer() },
  {
    ref: 'ProviderCollectionResponse',
    description: 'Provider Collection serializer for responses.',
  },
)

export type ProviderCollectionResponse = Static<typeof ProviderCollectionResponseSchema>

export const ProviderConfigOptionInfoSchema = Type.Object(
  {
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    version_added: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    example: Type.Optional(Type.Union([Type.String(), Type.Integer(), Type.Number(), Type.Null()])),
    default: Type.Optional(Type.Union([Type.String(), Type.Integer(), Type.Number(), Type.Null()])),
    sensitive: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    is_template: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    see_also: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  {
    ref: 'ProviderConfigOptionInfo',
    description: 'Configuration option contributed by a provider.',
  },
)

export type ProviderConfigOptionInfo = Static<typeof ProviderConfigOptionInfoSchema>

export const ProviderConfigSectionInfoSchema = Type.Object(
  {
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    options: Type.Optional(Type.Record(Type.String(), ProviderConfigOptionInfoSchema)),
  },
  {
    ref: 'ProviderConfigSectionInfo',
    description: 'Configuration section contributed by a provider.',
  },
)

export type ProviderConfigSectionInfo = Static<typeof ProviderConfigSectionInfoSchema>

export const ProviderConnectionFieldInfoSchema = Type.Object(
  {
    label: Type.String(),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    schema: Type.Any(),
  },
  {
    ref: 'ProviderConnectionFieldInfo',
    description: 'Custom connection field a connection type stores in ``Connection.extra``.',
  },
)

export type ProviderConnectionFieldInfo = Static<typeof ProviderConnectionFieldInfoSchema>

export const ProviderConnectionUiFieldBehaviourInfoSchema = Type.Object(
  {
    hidden_fields: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    relabeling: Type.Optional(Type.Union([Type.Record(Type.String(), Type.String()), Type.Null()])),
    placeholders: Type.Optional(
      Type.Union([Type.Record(Type.String(), Type.String()), Type.Null()]),
    ),
  },
  {
    ref: 'ProviderConnectionUiFieldBehaviourInfo',
    description: 'Customizations a connection type applies to the standard connection form fields.',
  },
)

export type ProviderConnectionUiFieldBehaviourInfo = Static<
  typeof ProviderConnectionUiFieldBehaviourInfoSchema
>

export const ProviderConnectionTypeInfoSchema = Type.Object(
  {
    connection_type: Type.String(),
    hook_class_name: Type.String(),
    hook_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    ui_field_behaviour: Type.Optional(
      Type.Union([ProviderConnectionUiFieldBehaviourInfoSchema, Type.Null()]),
    ),
    conn_fields: Type.Optional(
      Type.Union([Type.Record(Type.String(), ProviderConnectionFieldInfoSchema), Type.Null()]),
    ),
    external_services: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
  },
  { ref: 'ProviderConnectionTypeInfo', description: 'Connection type provided by a provider.' },
)

export type ProviderConnectionTypeInfo = Static<typeof ProviderConnectionTypeInfoSchema>

export const ProviderIntegrationInfoSchema = Type.Object(
  {
    integration_name: Type.String(),
    external_doc_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    how_to_guide: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    logo: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    tags: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
  },
  { ref: 'ProviderIntegrationInfo', description: 'Integration provided by a provider.' },
)

export type ProviderIntegrationInfo = Static<typeof ProviderIntegrationInfoSchema>

export const ProviderIntegrationModulesInfoSchema = Type.Object(
  { integration_name: Type.String(), python_modules: Type.Array(Type.String()) },
  {
    ref: 'ProviderIntegrationModulesInfo',
    description: 'Python modules an integration contributes for one kind of functionality.',
  },
)

export type ProviderIntegrationModulesInfo = Static<typeof ProviderIntegrationModulesInfoSchema>

export const ProviderDialectInfoSchema = Type.Object(
  {
    dialect_type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    dialect_class_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ProviderDialectInfo', description: 'SQL dialect provided by a provider.' },
)

export type ProviderDialectInfo = Static<typeof ProviderDialectInfoSchema>

export const ProviderObjectStorageProviderInfoSchema = Type.Object(
  {
    storage_type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    provider_class_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  {
    ref: 'ProviderObjectStorageProviderInfo',
    description: 'DataFusion object storage provider provided by a provider.',
  },
)

export type ProviderObjectStorageProviderInfo = Static<
  typeof ProviderObjectStorageProviderInfoSchema
>

export const ProviderTransferInfoSchema = Type.Object(
  {
    source_integration_name: Type.String(),
    target_integration_name: Type.String(),
    python_module: Type.String(),
    how_to_guide: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ProviderTransferInfo', description: 'Transfer operator provided by a provider.' },
)

export type ProviderTransferInfo = Static<typeof ProviderTransferInfoSchema>

export const ProviderRemoteLoggingInfoSchema = Type.Object(
  { classpath: Type.String(), scheme: Type.String() },
  {
    ref: 'ProviderRemoteLoggingInfo',
    description: 'Remote logging IO handler provided by a provider.',
  },
)

export type ProviderRemoteLoggingInfo = Static<typeof ProviderRemoteLoggingInfoSchema>

export const ProviderTaskDecoratorInfoSchema = Type.Object(
  {
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    class_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ProviderTaskDecoratorInfo', description: 'TaskFlow decorator provided by a provider.' },
)

export type ProviderTaskDecoratorInfo = Static<typeof ProviderTaskDecoratorInfoSchema>

export const ProviderPluginInfoSchema = Type.Object(
  {
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    plugin_class: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ProviderPluginInfo', description: 'Plugin provided by a provider.' },
)

export type ProviderPluginInfo = Static<typeof ProviderPluginInfoSchema>

export const ProviderInfoResponseSchema = Type.Object(
  {
    package_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    documentation_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    filesystems: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    integrations: Type.Optional(
      Type.Union([Type.Array(ProviderIntegrationInfoSchema), Type.Null()]),
    ),
    operators: Type.Optional(
      Type.Union([Type.Array(ProviderIntegrationModulesInfoSchema), Type.Null()]),
    ),
    sensors: Type.Optional(
      Type.Union([Type.Array(ProviderIntegrationModulesInfoSchema), Type.Null()]),
    ),
    hooks: Type.Optional(
      Type.Union([Type.Array(ProviderIntegrationModulesInfoSchema), Type.Null()]),
    ),
    triggers: Type.Optional(
      Type.Union([Type.Array(ProviderIntegrationModulesInfoSchema), Type.Null()]),
    ),
    bundles: Type.Optional(
      Type.Union([Type.Array(ProviderIntegrationModulesInfoSchema), Type.Null()]),
    ),
    asset_uris: Type.Optional(Type.Union([Type.Array(ProviderAssetUriInfoSchema), Type.Null()])),
    dialects: Type.Optional(Type.Union([Type.Array(ProviderDialectInfoSchema), Type.Null()])),
    object_storage_providers: Type.Optional(
      Type.Union([Type.Array(ProviderObjectStorageProviderInfoSchema), Type.Null()]),
    ),
    transfers: Type.Optional(Type.Union([Type.Array(ProviderTransferInfoSchema), Type.Null()])),
    connection_types: Type.Optional(
      Type.Union([Type.Array(ProviderConnectionTypeInfoSchema), Type.Null()]),
    ),
    extra_links: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    secrets_backends: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    email_backends: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    logging: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    remote_logging: Type.Optional(
      Type.Union([Type.Array(ProviderRemoteLoggingInfoSchema), Type.Null()]),
    ),
    auth_backends: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    auth_managers: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    notifications: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    executors: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    db_managers: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    cli: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    config: Type.Optional(
      Type.Union([Type.Record(Type.String(), ProviderConfigSectionInfoSchema), Type.Null()]),
    ),
    task_decorators: Type.Optional(
      Type.Union([Type.Array(ProviderTaskDecoratorInfoSchema), Type.Null()]),
    ),
    plugins: Type.Optional(Type.Union([Type.Array(ProviderPluginInfoSchema), Type.Null()])),
    queues: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
  },
  {
    ref: 'ProviderInfoResponse',
    description: 'Typed provider metadata (from ``provider.yaml``) exposed by the API.',
  },
)

export type ProviderInfoResponse = Static<typeof ProviderInfoResponseSchema>

export const ProviderDetailsResponseSchema = Type.Object(
  {
    package_name: Type.String(),
    description: Type.String(),
    version: Type.String(),
    documentation_url: Type.Union([Type.String(), Type.Null()]),
    provider_info: ProviderInfoResponseSchema,
  },
  { ref: 'ProviderDetailsResponse', description: 'Detailed provider serializer for responses.' },
)

export type ProviderDetailsResponse = Static<typeof ProviderDetailsResponseSchema>

export const QueuedEventResponseSchema = Type.Object(
  {
    dag_id: Type.String(),
    asset_id: Type.Integer(),
    created_at: Type.String({ format: 'date-time' }),
    dag_display_name: Type.String(),
  },
  { ref: 'QueuedEventResponse', description: 'Queued Event serializer for responses..' },
)

export type QueuedEventResponse = Static<typeof QueuedEventResponseSchema>

export const QueuedEventCollectionResponseSchema = Type.Object(
  { queued_events: Type.Array(QueuedEventResponseSchema), total_entries: Type.Integer() },
  {
    ref: 'QueuedEventCollectionResponse',
    description: 'Queued Event Collection serializer for responses.',
  },
)

export type QueuedEventCollectionResponse = Static<typeof QueuedEventCollectionResponseSchema>

export const StructuredLogMessageSchema = Type.Object(
  { timestamp: Type.Optional(Type.String({ format: 'date-time' })), event: Type.String() },
  { ref: 'StructuredLogMessage', description: 'An individual log message.' },
)

export type StructuredLogMessage = Static<typeof StructuredLogMessageSchema>

export const TimeDeltaSchema = Type.Object(
  {
    __type: Type.Optional(Type.String({ default: 'TimeDelta' })),
    days: Type.Integer(),
    seconds: Type.Integer(),
    microseconds: Type.Integer(),
  },
  {
    ref: 'TimeDelta',
    description: 'TimeDelta can be used to interact with datetime.timedelta objects.',
  },
)

export type TimeDelta = Static<typeof TimeDeltaSchema>

export const TaskResponseSchema = Type.Object(
  {
    task_id: Type.Union([Type.String(), Type.Null()]),
    task_display_name: Type.Union([Type.String(), Type.Null()]),
    owner: Type.Union([Type.String(), Type.Null()]),
    start_date: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    end_date: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    trigger_rule: Type.Union([Type.String(), Type.Null()]),
    depends_on_past: Type.Boolean(),
    wait_for_downstream: Type.Boolean(),
    retries: Type.Union([Type.Number(), Type.Null()]),
    queue: Type.Union([Type.String(), Type.Null()]),
    pool: Type.Union([Type.String(), Type.Null()]),
    pool_slots: Type.Union([Type.Number(), Type.Null()]),
    execution_timeout: Type.Union([TimeDeltaSchema, Type.Null()]),
    retry_delay: Type.Union([TimeDeltaSchema, Type.Null()]),
    retry_exponential_backoff: Type.Number(),
    priority_weight: Type.Union([Type.Number(), Type.Null()]),
    weight_rule: Type.Union([Type.String(), Type.Null()]),
    ui_color: Type.Union([Type.String(), Type.Null()]),
    ui_fgcolor: Type.Union([Type.String(), Type.Null()]),
    template_fields: Type.Union([Type.Array(Type.String()), Type.Null()]),
    downstream_task_ids: Type.Union([Type.Array(Type.String()), Type.Null()]),
    doc_md: Type.Union([Type.String(), Type.Null()]),
    operator_name: Type.Union([Type.String(), Type.Null()]),
    params: Type.Union([Type.Any(), Type.Null()]),
    class_ref: Type.Union([Type.Any(), Type.Null()]),
    is_mapped: Type.Union([Type.Boolean(), Type.Null()]),
    extra_links: Type.Array(Type.String(), {
      description: 'Extract and return extra_links.',
      readOnly: true,
    }),
  },
  { ref: 'TaskResponse', description: 'Task serializer for responses.' },
)

export type TaskResponse = Static<typeof TaskResponseSchema>

export const TaskCollectionResponseSchema = Type.Object(
  { tasks: Type.Array(TaskResponseSchema), total_entries: Type.Integer() },
  { ref: 'TaskCollectionResponse', description: 'Task collection serializer for responses.' },
)

export type TaskCollectionResponse = Static<typeof TaskCollectionResponseSchema>

export const TaskDependencyResponseSchema = Type.Object(
  { name: Type.String(), reason: Type.String() },
  { ref: 'TaskDependencyResponse', description: 'Task Dependency serializer for responses.' },
)

export type TaskDependencyResponse = Static<typeof TaskDependencyResponseSchema>

export const TaskDependencyCollectionResponseSchema = Type.Object(
  { dependencies: Type.Array(TaskDependencyResponseSchema) },
  {
    ref: 'TaskDependencyCollectionResponse',
    description: 'Task scheduling dependencies collection serializer for responses.',
  },
)

export type TaskDependencyCollectionResponse = Static<typeof TaskDependencyCollectionResponseSchema>

export const TaskInstanceCollectionResponseSchema = Type.Object(
  {
    task_instances: Type.Array(TaskInstanceResponseSchema),
    total_entries: Type.Optional(
      Type.Union([Type.Integer(), Type.Null()], {
        description:
          'Number of matching items. For offset pagination this is the exact total. For cursor pagination it is capped at ``total_entries_limit``; a value equal to that limit means at least that many items match.',
      }),
    ),
    total_entries_limit: Type.Optional(
      Type.Union([Type.Integer(), Type.Null()], {
        description:
          'Cap applied to ``total_entries`` under cursor pagination. ``null`` for offset pagination, where ``total_entries`` is exact.',
      }),
    ),
    next_cursor: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Token pointing to the next page. Populated for cursor pagination, ``null`` when using offset pagination or when there is no next page.',
      }),
    ),
    previous_cursor: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Token pointing to the previous page. Populated for cursor pagination, ``null`` when using offset pagination or when on the first page.',
      }),
    ),
  },
  {
    ref: 'TaskInstanceCollectionResponse',
    description:
      'Task instance collection response supporting both offset and cursor pagination.\n\nA single flat model is used instead of a discriminated union\n(``Annotated[Offset | Cursor, Field(discriminator=...)]``) because\nthe OpenAPI ``oneOf`` + ``discriminator`` construct is not handled\ncorrectly by ``@hey-api/openapi-ts`` / ``@7nohe/openapi-react-query-codegen``:\nreturn types degrade to ``unknown`` in JSDoc and can produce\nincorrect TypeScript types (see hey-api/openapi-ts#1613, #3270).',
  },
)

export type TaskInstanceCollectionResponse = Static<typeof TaskInstanceCollectionResponseSchema>

export const TaskInstanceHistoryCollectionResponseSchema = Type.Object(
  { task_instances: Type.Array(TaskInstanceHistoryResponseSchema), total_entries: Type.Integer() },
  {
    ref: 'TaskInstanceHistoryCollectionResponse',
    description: 'TaskInstanceHistory Collection serializer for responses.',
  },
)

export type TaskInstanceHistoryCollectionResponse = Static<
  typeof TaskInstanceHistoryCollectionResponseSchema
>

export const TaskInstancesBatchBodySchema = Type.Object(
  {
    dag_ids: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    dag_run_ids: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    task_ids: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    state: Type.Optional(
      Type.Union([Type.Array(Type.Union([TaskInstanceStateSchema, Type.Null()])), Type.Null()]),
    ),
    run_after_gte: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    run_after_gt: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    run_after_lte: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    run_after_lt: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    logical_date_gte: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
    logical_date_gt: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    logical_date_lte: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
    logical_date_lt: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    start_date_gte: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    start_date_gt: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    start_date_lte: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    start_date_lt: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    end_date_gte: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    end_date_gt: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    end_date_lte: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    end_date_lt: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    duration_gte: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    duration_gt: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    duration_lte: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    duration_lt: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    pool: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    queue: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    executor: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    page_offset: Type.Optional(Type.Integer({ minimum: 0, default: 0 })),
    page_limit: Type.Optional(Type.Integer({ minimum: 0, default: 100 })),
    order_by: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  {
    ref: 'TaskInstancesBatchBody',
    additionalProperties: false,
    description: 'Task Instance body for get batch.',
  },
)

export type TaskInstancesBatchBody = Static<typeof TaskInstancesBatchBodySchema>

export const TaskInstancesLogResponseSchema = Type.Object(
  {
    content: Type.Union([Type.Array(StructuredLogMessageSchema), Type.Array(Type.String())]),
    continuation_token: Type.Union([Type.String(), Type.Null()]),
  },
  { ref: 'TaskInstancesLogResponse', description: 'Log serializer for responses.' },
)

export type TaskInstancesLogResponse = Static<typeof TaskInstancesLogResponseSchema>

export const TaskStateStoreBodySchema = Type.Object(
  {
    value: JsonValueSchema,
    expires_at: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Literal('default'), Type.Null()], {
        default: 'default',
      }),
    ),
  },
  {
    ref: 'TaskStateStoreBody',
    additionalProperties: false,
    description:
      'Request body for setting a task state store value.\n\n``expires_at`` controls expiry:\n\n- ``"default"``: apply the configured ``[state_store] default_retention_days``.\n- ``null``: never expire.\n- aware datetime: expire at that time.',
  },
)

export type TaskStateStoreBody = Static<typeof TaskStateStoreBodySchema>

export const TaskStateStoreResponseSchema = Type.Object(
  {
    key: Type.String(),
    value: JsonValueSchema,
    updated_at: Type.String({ format: 'date-time' }),
    expires_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
  },
  {
    ref: 'TaskStateStoreResponse',
    description: 'A single task state store key/value pair with metadata.',
  },
)

export type TaskStateStoreResponse = Static<typeof TaskStateStoreResponseSchema>

export const TaskStateStoreCollectionResponseSchema = Type.Object(
  { task_state_store: Type.Array(TaskStateStoreResponseSchema), total_entries: Type.Integer() },
  {
    ref: 'TaskStateStoreCollectionResponse',
    description: 'All task state store entries for a task instance.',
  },
)

export type TaskStateStoreCollectionResponse = Static<typeof TaskStateStoreCollectionResponseSchema>

export const TaskStateStorePatchBodySchema = Type.Object(
  { value: JsonValueSchema },
  {
    ref: 'TaskStateStorePatchBody',
    additionalProperties: false,
    description: 'Request body for patching only the value of an existing task state store key.',
  },
)

export type TaskStateStorePatchBody = Static<typeof TaskStateStorePatchBodySchema>

export const TriggerAssetWatcherReferenceResponseSchema = Type.Object(
  {
    asset_id: Type.Integer(),
    asset_name: Type.String(),
    asset_uri: Type.String(),
    watcher_name: Type.String(),
    scheduled_dag_ids: Type.Array(Type.String(), {
      description:
        "The Dags scheduled on the asset (directly or by an asset name or URI reference), which the watcher's events run; only those the caller can read.",
    }),
  },
  {
    ref: 'TriggerAssetWatcherReferenceResponse',
    description: 'An asset watcher a trigger serves.',
  },
)

export type TriggerAssetWatcherReferenceResponse = Static<
  typeof TriggerAssetWatcherReferenceResponseSchema
>

export const TriggerCallbackReferenceResponseSchema = Type.Object(
  {
    id: Type.String(),
    dag_id: Type.Union([Type.String(), Type.Null()]),
    dag_run_id: Type.Union([Type.String(), Type.Null()]),
    state: Type.Union([CallbackStateSchema, Type.Null()]),
  },
  { ref: 'TriggerCallbackReferenceResponse', description: 'The callback a trigger runs.' },
)

export type TriggerCallbackReferenceResponse = Static<typeof TriggerCallbackReferenceResponseSchema>

export const TriggerKindSchema = Type.Union(
  [Type.Literal('task'), Type.Literal('callback'), Type.Literal('asset_watcher')],
  {
    ref: 'TriggerKind',
    description: 'What a trigger runs for, worked out from what it is used by rather than stored.',
  },
)

export type TriggerKind = Static<typeof TriggerKindSchema>

export const TriggerTaskInstanceReferenceResponseSchema = Type.Object(
  {
    dag_id: Type.String(),
    dag_run_id: Type.String(),
    task_id: Type.String(),
    map_index: Type.Integer(),
    try_number: Type.Integer(),
    state: Type.Union([TaskInstanceStateSchema, Type.Null()]),
  },
  {
    ref: 'TriggerTaskInstanceReferenceResponse',
    description: 'The task instance a trigger runs for.',
  },
)

export type TriggerTaskInstanceReferenceResponse = Static<
  typeof TriggerTaskInstanceReferenceResponseSchema
>

export const TriggerDetailResponseSchema = Type.Object(
  {
    id: Type.Integer(),
    kind: TriggerKindSchema,
    classpath: Type.String(),
    created_date: Type.String({ format: 'date-time' }),
    queue: Type.Union([Type.String(), Type.Null()]),
    team_name: Type.Union([Type.String(), Type.Null()]),
    status: TriggerStatusSchema,
    triggerer_hostname: Type.Union([Type.String(), Type.Null()], {
      description:
        'Host of the triggerer the trigger is assigned to; whether it is alive is the `orphaned` status.',
    }),
    consecutive_failures: Type.Integer({
      description: 'Failures since the trigger last recovered.',
    }),
    first_failed_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
      description: 'When the current run of failures started.',
    }),
    last_failed_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    last_error: Type.Union([Type.String(), Type.Null()], {
      description:
        "Exception type and message of the last failure, with secrets masked. It is kept after a recovery; the traceback is in the trigger's logs.",
    }),
    last_event_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
      description: 'When the trigger last fired an event.',
    }),
    dag_id: Type.Union([Type.String(), Type.Null()], {
      description: 'The Dag of the task instance or callback the trigger runs for.',
    }),
    task_instance: Type.Union([TriggerTaskInstanceReferenceResponseSchema, Type.Null()]),
    callback: Type.Union([TriggerCallbackReferenceResponseSchema, Type.Null()]),
    asset_watchers: Type.Array(TriggerAssetWatcherReferenceResponseSchema, {
      description: 'The watchers the trigger serves, on the assets the caller can read.',
    }),
  },
  {
    ref: 'TriggerDetailResponse',
    description: 'A trigger, who it runs for, and how it is doing; never its kwargs.',
  },
)

export type TriggerDetailResponse = Static<typeof TriggerDetailResponseSchema>

export const TriggerCollectionResponseSchema = Type.Object(
  { triggers: Type.Array(TriggerDetailResponseSchema), total_entries: Type.Integer() },
  { ref: 'TriggerCollectionResponse', description: 'Trigger collection response.' },
)

export type TriggerCollectionResponse = Static<typeof TriggerCollectionResponseSchema>

export const TriggerDAGRunPostBodySchema = Type.Object(
  {
    dag_run_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    data_interval_start: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
    data_interval_end: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
    logical_date: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    run_after: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    conf: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    note: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    partition_key: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    bundle_version: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    drain_dag: Type.Optional(
      Type.Boolean({
        description:
          'Drain the Dag together with this run. Draining changes the whole Dag: unfinished runs can start or resume except those held by paused backfills. No scheduled runs are created, and the Dag pauses once all unfinished runs finish. Paused backfills must be resumed for draining to complete. Requires the same permission as pausing the Dag.',
        default: false,
      }),
    ),
  },
  {
    ref: 'TriggerDAGRunPostBody',
    additionalProperties: false,
    description: 'Trigger Dag Run Serializer for POST body.',
  },
)

export type TriggerDAGRunPostBody = Static<typeof TriggerDAGRunPostBodySchema>

export const UpdateHITLDetailPayloadSchema = Type.Object(
  {
    chosen_options: Type.Array(Type.String(), { minItems: 1 }),
    params_input: Type.Optional(Type.Any()),
    request_created_at: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
        description:
          'The ``created_at`` of the request this response answers, exactly as the GET endpoint returned it. When the task has since replaced its request (it asked again after a resume, retry or clear), the response is refused with 409 instead of answering a request the user did not see. Leave it out to answer whatever request is waiting.',
      }),
    ),
  },
  {
    ref: 'UpdateHITLDetailPayload',
    description: 'Schema for updating the content of a Human-in-the-loop detail.',
  },
)

export type UpdateHITLDetailPayload = Static<typeof UpdateHITLDetailPayloadSchema>

export const VariableResponseSchema = Type.Object(
  {
    key: Type.String(),
    value: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    description: Type.Union([Type.String(), Type.Null()]),
    is_encrypted: Type.Boolean(),
    team_name: Type.Union([Type.String(), Type.Null()]),
  },
  { ref: 'VariableResponse', description: 'Variable serializer for responses.' },
)

export type VariableResponse = Static<typeof VariableResponseSchema>

export const VariableCollectionResponseSchema = Type.Object(
  { variables: Type.Array(VariableResponseSchema), total_entries: Type.Integer() },
  {
    ref: 'VariableCollectionResponse',
    description: 'Variable Collection serializer for responses.',
  },
)

export type VariableCollectionResponse = Static<typeof VariableCollectionResponseSchema>

export const VersionInfoSchema = Type.Object(
  { version: Type.String(), git_version: Type.Union([Type.String(), Type.Null()]) },
  { ref: 'VersionInfo', description: 'Version information serializer for responses.' },
)

export type VersionInfo = Static<typeof VersionInfoSchema>

export const XComResponseSchema = Type.Object(
  {
    key: Type.String(),
    timestamp: Type.String({ format: 'date-time' }),
    logical_date: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    map_index: Type.Integer(),
    region_id: Type.Optional(Type.String({ format: 'uuid' })),
    region_index: Type.Optional(Type.Integer()),
    task_id: Type.String(),
    dag_id: Type.String(),
    run_id: Type.String(),
    dag_display_name: Type.String(),
    task_display_name: Type.String(),
    run_after: Type.String({ format: 'date-time' }),
    team_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'XComResponse', description: 'Serializer for a xcom item.' },
)

export type XComResponse = Static<typeof XComResponseSchema>

export const XComCollectionResponseSchema = Type.Object(
  { xcom_entries: Type.Array(XComResponseSchema), total_entries: Type.Integer() },
  { ref: 'XComCollectionResponse', description: 'XCom Collection serializer for responses.' },
)

export type XComCollectionResponse = Static<typeof XComCollectionResponseSchema>

export const XComCreateBodySchema = Type.Object(
  {
    key: Type.String(),
    value: Type.Any(),
    map_index: Type.Optional(Type.Integer({ default: -1 })),
    region_id: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    region_index: Type.Optional(Type.Union([Type.Integer({ minimum: -1 }), Type.Null()])),
  },
  {
    ref: 'XComCreateBody',
    additionalProperties: false,
    description: 'Payload serializer for creating an XCom entry.',
  },
)

export type XComCreateBody = Static<typeof XComCreateBodySchema>

export const XComResponseNativeSchema = Type.Object(
  {
    key: Type.String(),
    timestamp: Type.String({ format: 'date-time' }),
    logical_date: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    map_index: Type.Integer(),
    region_id: Type.Optional(Type.String({ format: 'uuid' })),
    region_index: Type.Optional(Type.Integer()),
    task_id: Type.String(),
    dag_id: Type.String(),
    run_id: Type.String(),
    dag_display_name: Type.String(),
    task_display_name: Type.String(),
    run_after: Type.String({ format: 'date-time' }),
    team_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    value: Type.Any(),
  },
  { ref: 'XComResponseNative', description: 'XCom response serializer with native return type.' },
)

export type XComResponseNative = Static<typeof XComResponseNativeSchema>

export const XComResponseStringSchema = Type.Object(
  {
    key: Type.String(),
    timestamp: Type.String({ format: 'date-time' }),
    logical_date: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    map_index: Type.Integer(),
    region_id: Type.Optional(Type.String({ format: 'uuid' })),
    region_index: Type.Optional(Type.Integer()),
    task_id: Type.String(),
    dag_id: Type.String(),
    run_id: Type.String(),
    dag_display_name: Type.String(),
    task_display_name: Type.String(),
    run_after: Type.String({ format: 'date-time' }),
    team_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    value: Type.Union([Type.String(), Type.Null()]),
  },
  { ref: 'XComResponseString', description: 'XCom response serializer with string return type.' },
)

export type XComResponseString = Static<typeof XComResponseStringSchema>

export const XComUpdateBodySchema = Type.Object(
  {
    value: Type.Any(),
    map_index: Type.Optional(Type.Integer({ default: -1 })),
    region_id: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    region_index: Type.Optional(Type.Union([Type.Integer({ minimum: -1 }), Type.Null()])),
  },
  {
    ref: 'XComUpdateBody',
    additionalProperties: false,
    description: 'Payload serializer for updating an XCom entry.',
  },
)

export type XComUpdateBody = Static<typeof XComUpdateBodySchema>

export const OAuth2PasswordBearerSecurityScheme = {
  type: 'oauth2',
  description:
    'To authenticate Airflow API requests, clients must include a JWT (JSON Web Token) in the Authorization header of each request. This token is used to verify the identity of the client and ensure that they have the appropriate permissions to access the requested resources. You can use the endpoint ``POST /auth/token`` in order to generate a JWT token. Upon successful authentication, the server will issue a JWT token that contains the necessary information (such as user identity and scope) to authenticate subsequent requests. To learn more about Airflow public API authentication, please read https://airflow.apache.org/docs/apache-airflow/stable/security/api.html.',
  flows: { password: { scopes: {}, tokenUrl: '/auth/token' } },
}
export const HTTPBearerSecurityScheme = { type: 'http', scheme: 'bearer' }
