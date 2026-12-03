import { t } from 'elysia'

export const AppBuilderMenuItemResponseSchema = t.Object(
  {
    name: t.String({ title: 'Name' }),
    href: t.String({ title: 'Href' }),
    category: t.Optional(t.Union([t.String(), t.Null()], { title: 'Category' })),
  },
  {
    title: 'AppBuilderMenuItemResponse',
    description: 'Serializer for AppBuilder Menu Item responses.',
  },
)

export const AppBuilderViewResponseSchema = t.Object(
  {
    name: t.Optional(t.Union([t.String(), t.Null()], { title: 'Name' })),
    category: t.Optional(t.Union([t.String(), t.Null()], { title: 'Category' })),
    view: t.Optional(t.Union([t.String(), t.Null()], { title: 'View' })),
    label: t.Optional(t.Union([t.String(), t.Null()], { title: 'Label' })),
  },
  { title: 'AppBuilderViewResponse', description: 'Serializer for AppBuilder View responses.' },
)

export const AssetAliasResponseSchema = t.Object(
  {
    id: t.Integer({ maximum: 9007199254740991, title: 'Id' }),
    name: t.String({ title: 'Name' }),
    group: t.String({ title: 'Group' }),
  },
  { title: 'AssetAliasResponse', description: 'Asset alias serializer for responses.' },
)

export const AssetAliasCollectionResponseSchema = t.Object(
  {
    asset_aliases: t.Array(AssetAliasResponseSchema, { title: 'Asset Aliases' }),
    total_entries: t.Integer({ maximum: 9007199254740991, title: 'Total Entries' }),
  },
  { title: 'AssetAliasCollectionResponse', description: 'Asset alias collection response.' },
)

export const JsonValueSchema = t.Unknown()

export const DagScheduleAssetReferenceSchema = t.Object(
  {
    dag_id: t.String({ title: 'Dag Id' }),
    created_at: t.Date({ title: 'Created At' }),
    updated_at: t.Date({ title: 'Updated At' }),
    team_name: t.Optional(t.Union([t.String(), t.Null()], { title: 'Team Name' })),
  },
  {
    title: 'DagScheduleAssetReference',
    description: 'Dag schedule reference serializer for assets.',
  },
)

export const TaskOutletAssetReferenceSchema = t.Object(
  {
    dag_id: t.String({ title: 'Dag Id' }),
    task_id: t.String({ title: 'Task Id' }),
    created_at: t.Date({ title: 'Created At' }),
    updated_at: t.Date({ title: 'Updated At' }),
    team_name: t.Optional(t.Union([t.String(), t.Null()], { title: 'Team Name' })),
  },
  {
    title: 'TaskOutletAssetReference',
    description: 'Task outlet reference serializer for assets.',
  },
)

export const TaskInletAssetReferenceSchema = t.Object(
  {
    dag_id: t.String({ title: 'Dag Id' }),
    task_id: t.String({ title: 'Task Id' }),
    created_at: t.Date({ title: 'Created At' }),
    updated_at: t.Date({ title: 'Updated At' }),
  },
  { title: 'TaskInletAssetReference', description: 'Task inlet reference serializer for assets.' },
)

export const TriggerStatusSchema = t.UnionEnum(['pending', 'running', 'failing', 'orphaned'], {
  title: 'TriggerStatus',
  description:
    "How a trigger is doing, worked out the same way for every kind from its row and its triggerer's heartbeat.",
  default: undefined,
})

export const AssetWatcherResponseSchema = t.Object(
  {
    name: t.String({ title: 'Name' }),
    trigger_id: t.Integer({
      maximum: 9007199254740991,
      title: 'Trigger Id',
      description: "The watcher's trigger; `GET /triggers/{trigger_id}` has its state.",
    }),
    created_date: t.Date({ title: 'Created Date' }),
    status: TriggerStatusSchema,
  },
  { title: 'AssetWatcherResponse', description: 'Asset watcher serializer for responses.' },
)

export const LastAssetEventResponseSchema = t.Object(
  {
    id: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()], { title: 'Id' }),
    ),
    timestamp: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Timestamp' })),
  },
  { title: 'LastAssetEventResponse', description: 'Last asset event response serializer.' },
)

export const AssetResponseSchema = t.Object(
  {
    id: t.Integer({ maximum: 9007199254740991, title: 'Id' }),
    name: t.String({ title: 'Name' }),
    uri: t.String({ title: 'Uri' }),
    group: t.String({ title: 'Group' }),
    extra: t.Optional(
      t.Union([t.Record(t.String(), JsonValueSchema), t.Null()], { title: 'Extra' }),
    ),
    created_at: t.Date({ title: 'Created At' }),
    updated_at: t.Date({ title: 'Updated At' }),
    scheduled_dags: t.Array(DagScheduleAssetReferenceSchema, { title: 'Scheduled Dags' }),
    producing_tasks: t.Array(TaskOutletAssetReferenceSchema, { title: 'Producing Tasks' }),
    consuming_tasks: t.Array(TaskInletAssetReferenceSchema, { title: 'Consuming Tasks' }),
    aliases: t.Array(AssetAliasResponseSchema, { title: 'Aliases' }),
    watchers: t.Array(AssetWatcherResponseSchema, { title: 'Watchers' }),
    last_asset_event: t.Optional(t.Union([LastAssetEventResponseSchema, t.Null()])),
  },
  { title: 'AssetResponse', description: 'Asset serializer for responses.' },
)

export const AssetCollectionResponseSchema = t.Object(
  {
    assets: t.Array(AssetResponseSchema, { title: 'Assets' }),
    total_entries: t.Integer({ maximum: 9007199254740991, title: 'Total Entries' }),
  },
  { title: 'AssetCollectionResponse', description: 'Asset collection response.' },
)

export const AssetEventAccessControlSchema = t.Object(
  {
    consumer_teams: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], { title: 'Consumer Teams' }),
    ),
    allow_global: t.Optional(t.Boolean({ title: 'Allow Global', default: true })),
  },
  {
    additionalProperties: false,
    title: 'AssetEventAccessControl',
    description: 'Access control settings for asset event consumer team filtering.',
  },
)

export const DagRunAssetReferenceSchema = t.Object(
  {
    run_id: t.String({ title: 'Run Id' }),
    dag_id: t.String({ title: 'Dag Id' }),
    logical_date: t.Union([t.Date(), t.Null()], { title: 'Logical Date' }),
    start_date: t.Union([t.Date(), t.Null()], { title: 'Start Date' }),
    end_date: t.Union([t.Date(), t.Null()], { title: 'End Date' }),
    state: t.String({ title: 'State' }),
    data_interval_start: t.Union([t.Date(), t.Null()], { title: 'Data Interval Start' }),
    data_interval_end: t.Union([t.Date(), t.Null()], { title: 'Data Interval End' }),
    partition_key: t.Union([t.String(), t.Null()], { title: 'Partition Key' }),
    triggering: t.Boolean({
      title: 'Triggering',
      description:
        "Whether this asset event triggered the referenced dag run. Only a run's most recent consumed asset event triggers it; earlier consumed events are included in the run but did not trigger it.",
    }),
  },
  { title: 'DagRunAssetReference', description: 'DagRun serializer for asset responses.' },
)

export const AssetEventResponseSchema = t.Object(
  {
    id: t.Integer({ maximum: 9007199254740991, title: 'Id' }),
    asset_id: t.Integer({ maximum: 9007199254740991, title: 'Asset Id' }),
    uri: t.Optional(t.Union([t.String(), t.Null()], { title: 'Uri' })),
    name: t.Optional(t.Union([t.String(), t.Null()], { title: 'Name' })),
    group: t.Optional(t.Union([t.String(), t.Null()], { title: 'Group' })),
    extra: t.Optional(
      t.Union([t.Record(t.String(), JsonValueSchema), t.Null()], { title: 'Extra' }),
    ),
    source_task_id: t.Optional(t.Union([t.String(), t.Null()], { title: 'Source Task Id' })),
    source_dag_id: t.Optional(t.Union([t.String(), t.Null()], { title: 'Source Dag Id' })),
    source_run_id: t.Optional(t.Union([t.String(), t.Null()], { title: 'Source Run Id' })),
    source_map_index: t.Integer({ maximum: 9007199254740991, title: 'Source Map Index' }),
    source_task_instance_id: t.Optional(
      t.Union([t.String({ format: 'uuid' }), t.Null()], { title: 'Source Task Instance Id' }),
    ),
    source_region_id: t.Optional(
      t.Union([t.String({ format: 'uuid' }), t.Null()], { title: 'Source Region Id' }),
    ),
    source_region_index: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        title: 'Source Region Index',
      }),
    ),
    created_dagruns: t.Array(DagRunAssetReferenceSchema, { title: 'Created Dagruns' }),
    timestamp: t.Date({ title: 'Timestamp' }),
    partition_key: t.Optional(t.Union([t.String(), t.Null()], { title: 'Partition Key' })),
  },
  { title: 'AssetEventResponse', description: 'Asset event serializer for responses.' },
)

export const AssetEventCollectionResponseSchema = t.Object(
  {
    asset_events: t.Array(AssetEventResponseSchema, { title: 'Asset Events' }),
    total_entries: t.Integer({ maximum: 9007199254740991, title: 'Total Entries' }),
  },
  { title: 'AssetEventCollectionResponse', description: 'Asset event collection response.' },
)

export const AssetExpressionAliasInfoSchema = t.Object(
  { name: t.String({ title: 'Name' }), group: t.String({ title: 'Group' }) },
  { title: 'AssetExpressionAliasInfo', description: 'Body of an ``alias`` leaf node.' },
)

export const AssetExpressionAliasSchema = t.Object(
  { alias: AssetExpressionAliasInfoSchema },
  {
    title: 'AssetExpressionAlias',
    description: 'An asset alias leaf: ``{"alias": {"name": ..., "group": ...}}``.',
  },
)

export const AssetExpressionAssetInfoSchema = t.Object(
  {
    uri: t.Union([t.String(), t.Null()], { title: 'Uri' }),
    name: t.Union([t.String(), t.Null()], { title: 'Name' }),
    group: t.String({ title: 'Group' }),
    id: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Id' })),
    hidden: t.Optional(t.Boolean({ title: 'Hidden', default: false })),
  },
  {
    title: 'AssetExpressionAssetInfo',
    description:
      'Body of an ``asset`` leaf node.\n\n``id`` is injected by ``DagModelOperation.update_dag_asset_expression`` when the expression is\npersisted; ``BaseAsset.as_expression()`` itself only emits ``uri``/``name``/``group``. It is left\noptional so a row persisted before id-enrichment (or migrated from the pre-3.0 dataset format)\ndegrades gracefully instead of failing response validation.\n\nA leaf the caller is not authorized to read is served with ``hidden`` set and ``uri``, ``name``\nand ``id`` blanked (see ``airflow.api_fastapi.common.asset_expression``), so the shape of the\nschedule stays visible without revealing which asset it waits on.',
  },
)

export const AssetExpressionAssetSchema = t.Object(
  { asset: AssetExpressionAssetInfoSchema },
  {
    title: 'AssetExpressionAsset',
    description: 'An asset leaf: ``{"asset": {"uri": ..., "name": ..., "group": ...}}``.',
  },
)

export const AssetExpressionRefSchema = t.Object(
  { asset_ref: t.Record(t.String(), t.String(), { title: 'Asset Ref' }) },
  {
    title: 'AssetExpressionRef',
    description:
      'An unresolved asset reference leaf: ``{"asset_ref": {"name": ...}}`` or ``{"asset_ref": {"uri": ...}}``.',
  },
)

const AssetExpressionAnyModule = t.Module({
  AssetExpressionAny: t.Object(
    {
      any: t.Array(
        t.Union([
          AssetExpressionAssetSchema,
          AssetExpressionAliasSchema,
          AssetExpressionRefSchema,
          t.Ref('AssetExpressionAny'),
          t.Ref('AssetExpressionAll'),
        ]),
        { title: 'Any' },
      ),
    },
    {
      title: 'AssetExpressionAny',
      description: 'An "or" node: ``{"any": [...]}`` -- satisfied when any child is satisfied.',
    },
  ),
  AssetExpressionAll: t.Object(
    {
      all: t.Array(
        t.Union([
          AssetExpressionAssetSchema,
          AssetExpressionAliasSchema,
          AssetExpressionRefSchema,
          t.Ref('AssetExpressionAny'),
          t.Ref('AssetExpressionAll'),
        ]),
        { title: 'All' },
      ),
    },
    {
      title: 'AssetExpressionAll',
      description:
        'An "and" node: ``{"all": [...]}`` -- satisfied when all children are satisfied.',
    },
  ),
})

export const AssetExpressionAnySchema = AssetExpressionAnyModule.Import('AssetExpressionAny')

export const AssetExpressionAllSchema = AssetExpressionAnyModule.Import('AssetExpressionAll')

export const AssetStateStoreBodySchema = t.Object(
  { value: JsonValueSchema },
  {
    additionalProperties: false,
    title: 'AssetStateStoreBody',
    description: 'Request body for setting an asset state store value.',
  },
)

export const AssetStateStoreWriterKindSchema = t.UnionEnum(['task', 'watcher', 'api'], {
  title: 'AssetStateStoreWriterKind',
  description:
    'Identifies what kind of writer last updated an asset state store entry.\n\n``TASK`` — written by a task via the execution API.\n``WATCHER`` — written by a ``BaseEventTrigger`` (no task instance).\n``API`` — written directly through the Core API (e.g. manual admin write).',
  default: undefined,
})

export const AssetStateStoreLastUpdatedBySchema = t.Object(
  {
    kind: AssetStateStoreWriterKindSchema,
    dag_id: t.Optional(t.Union([t.String(), t.Null()], { title: 'Dag Id' })),
    run_id: t.Optional(t.Union([t.String(), t.Null()], { title: 'Run Id' })),
    task_id: t.Optional(t.Union([t.String(), t.Null()], { title: 'Task Id' })),
    map_index: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Map Index' }),
    ),
    task_instance_id: t.Optional(
      t.Union([t.String({ format: 'uuid' }), t.Null()], { title: 'Task Instance Id' }),
    ),
    region_id: t.Optional(t.String({ format: 'uuid', title: 'Region Id' })),
    region_index: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Region Index' })),
    try_number: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Try Number' }),
    ),
  },
  {
    title: 'AssetStateStoreLastUpdatedBy',
    description: 'Writer info for the last write to an asset state store entry.',
  },
)

export const AssetStateStoreResponseSchema = t.Object(
  {
    key: t.String({ title: 'Key' }),
    value: JsonValueSchema,
    updated_at: t.Date({ title: 'Updated At' }),
    last_updated_by: t.Optional(t.Union([AssetStateStoreLastUpdatedBySchema, t.Null()])),
  },
  {
    title: 'AssetStateStoreResponse',
    description: 'A single asset state store key/value pair with metadata.',
  },
)

export const AssetStateStoreCollectionResponseSchema = t.Object(
  {
    asset_state_store: t.Array(AssetStateStoreResponseSchema, { title: 'Asset State Store' }),
    total_entries: t.Integer({ maximum: 9007199254740991, title: 'Total Entries' }),
  },
  {
    title: 'AssetStateStoreCollectionResponse',
    description: 'All asset state store entries for an asset.',
  },
)

export const AsyncConnectionTestResponseSchema = t.Object(
  {
    token: t.String({ title: 'Token' }),
    connection_id: t.String({ title: 'Connection Id' }),
    state: t.String({ title: 'State' }),
    result_message: t.Optional(t.Union([t.String(), t.Null()], { title: 'Result Message' })),
    created_at: t.Date({ title: 'Created At' }),
  },
  {
    title: 'AsyncConnectionTestResponse',
    description: 'Response returned when polling for the status of an enqueued connection test.',
  },
)

export const ReprocessBehaviorSchema = t.UnionEnum(['failed', 'completed', 'none'], {
  title: 'ReprocessBehavior',
  description: 'Internal enum for setting reprocess behavior in a backfill.\n\n:meta private:',
  default: undefined,
})

export const BackfillResponseSchema = t.Object(
  {
    id: t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Id' }),
    dag_id: t.String({ title: 'Dag Id' }),
    from_date: t.Date({ title: 'From Date' }),
    to_date: t.Date({ title: 'To Date' }),
    dag_run_conf: t.Union([t.Object({}), t.Null()], { title: 'Dag Run Conf' }),
    is_paused: t.Boolean({ title: 'Is Paused' }),
    reprocess_behavior: ReprocessBehaviorSchema,
    max_active_runs: t.Integer({ maximum: 9007199254740991, title: 'Max Active Runs' }),
    created_at: t.Date({ title: 'Created At' }),
    completed_at: t.Union([t.Date(), t.Null()], { title: 'Completed At' }),
    updated_at: t.Date({ title: 'Updated At' }),
    dag_display_name: t.String({ title: 'Dag Display Name' }),
  },
  { title: 'BackfillResponse', description: 'Base serializer for Backfill.' },
)

export const BackfillCollectionResponseSchema = t.Object(
  {
    backfills: t.Array(BackfillResponseSchema, { title: 'Backfills' }),
    total_entries: t.Integer({ maximum: 9007199254740991, title: 'Total Entries' }),
  },
  {
    title: 'BackfillCollectionResponse',
    description: 'Backfill Collection serializer for responses.',
  },
)

export const DagRunStateSchema = t.UnionEnum(['queued', 'running', 'success', 'failed'], {
  title: 'DagRunState',
  description:
    'All possible states that a DagRun can be in.\n\nThese are "shared" with TaskInstanceState in some parts of the code,\nso please ensure that their values always match the ones with the\nsame name in TaskInstanceState.',
  default: undefined,
})

export const BackfillDagRunResponseSchema = t.Object(
  {
    id: t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Id' }),
    backfill_id: t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Backfill Id' }),
    dag_id: t.String({ title: 'Dag Id' }),
    dag_run_id: t.Optional(t.Union([t.String(), t.Null()], { title: 'Dag Run Id' })),
    logical_date: t.Union([t.Date(), t.Null()], { title: 'Logical Date' }),
    partition_key: t.Union([t.String(), t.Null()], { title: 'Partition Key' }),
    sort_ordinal: t.Integer({ maximum: 9007199254740991, title: 'Sort Ordinal' }),
    exception_reason: t.Union([t.String(), t.Null()], { title: 'Exception Reason' }),
    dag_run_state: t.Optional(t.Union([DagRunStateSchema, t.Null()])),
  },
  {
    title: 'BackfillDagRunResponse',
    description: 'Serializer for a single BackfillDagRun entry with joined DagRun state.',
  },
)

export const BackfillDagRunCollectionResponseSchema = t.Object(
  {
    backfill_dag_runs: t.Array(BackfillDagRunResponseSchema, { title: 'Backfill Dag Runs' }),
    total_entries: t.Integer({ maximum: 9007199254740991, title: 'Total Entries' }),
  },
  {
    title: 'BackfillDagRunCollectionResponse',
    description: 'BackfillDagRun Collection serializer for responses.',
  },
)

export const BackfillPostBodySchema = t.Object(
  {
    dag_id: t.String({ title: 'Dag Id' }),
    from_date: t.Date({ title: 'From Date' }),
    to_date: t.Date({ title: 'To Date' }),
    run_backwards: t.Optional(t.Boolean({ title: 'Run Backwards', default: false })),
    dag_run_conf: t.Optional(t.Union([t.Object({}), t.Null()], { title: 'Dag Run Conf' })),
    reprocess_behavior: t.Optional(ReprocessBehaviorSchema),
    max_active_runs: t.Optional(
      t.Integer({ minimum: 1, maximum: 9007199254740991, title: 'Max Active Runs', default: 10 }),
    ),
    run_on_latest_version: t.Optional(
      t.Union([t.Boolean(), t.Null()], {
        title: 'Run On Latest Version',
        description:
          'Run on the latest bundle version of the Dag for each backfilled run. If not specified, falls back to the DAG-level ``rerun_with_latest_version`` parameter, then the ``[core] rerun_with_latest_version`` config option, and finally ``True`` (the historical default for backfills).',
      }),
    ),
    drain_dag: t.Optional(
      t.Boolean({
        title: 'Drain Dag',
        description:
          'Drain the Dag together with the backfill. Draining changes the whole Dag: unfinished runs can start or resume except those held by paused backfills. No scheduled runs are created, and the Dag pauses once all unfinished runs finish. Paused backfills must be resumed for draining to complete. Requires the same permission as pausing the Dag. Ignored by the dry-run endpoint.',
        default: false,
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'BackfillPostBody',
    description: 'Object used for create backfill request.',
  },
)

export const HealthStatusSchema = t.UnionEnum(['healthy', 'unhealthy'], {
  title: 'HealthStatus',
  description: 'Aggregate health of a component: whether it has at least one live instance.',
  default: undefined,
})

export const BaseInfoResponseSchema = t.Object(
  { status: t.Union([HealthStatusSchema, t.Null()]) },
  { title: 'BaseInfoResponse', description: 'Base info serializer for responses.' },
)

export const BulkActionNotOnExistenceSchema = t.UnionEnum(['fail', 'skip'], {
  title: 'BulkActionNotOnExistence',
  description: 'Bulk Action to be taken if the entity does not exist.',
  default: undefined,
})

export const BulkActionOnExistenceSchema = t.UnionEnum(['fail', 'skip', 'overwrite'], {
  title: 'BulkActionOnExistence',
  description: 'Bulk Action to be taken if the entity already exists or not.',
  default: undefined,
})

export const BulkActionResponseSchema = t.Object(
  {
    success: t.Optional(
      t.Array(t.String(), {
        title: 'Success',
        description: 'A list of unique id/key representing successful operations.',
        default: [],
      }),
    ),
    errors: t.Optional(
      t.Array(t.Object({}), {
        title: 'Errors',
        description:
          'A list of errors encountered during the operation, each containing details about the issue.',
        default: [],
      }),
    ),
  },
  {
    title: 'BulkActionResponse',
    description:
      'Serializer for individual bulk action responses.\n\nRepresents the outcome of a single bulk operation (create, update, or delete).\nThe response includes a list of successful keys and any errors encountered during the operation.\nThis structure helps users understand which key actions succeeded and which failed.',
  },
)

export const DagSchedulingStateSchema = t.UnionEnum(['active', 'draining', 'paused'], {
  title: 'DagSchedulingState',
  description: 'States controlling whether a Dag can create and schedule work.',
  default: undefined,
})

export const BulkDAGBodySchema = t.Object(
  {
    is_paused: t.Optional(t.Union([t.Boolean(), t.Null()], { title: 'Is Paused' })),
    scheduling_state: t.Optional(t.Union([DagSchedulingStateSchema, t.Null()])),
    dag_id: t.String({ title: 'Dag Id' }),
  },
  {
    additionalProperties: false,
    title: 'BulkDAGBody',
    description: 'Request body for bulk update of Dags.',
  },
)

export const BulkCreateActionBulkDAGBodySchema = t.Object(
  {
    action: t.Literal('create', {
      title: 'Action',
      description: 'The action to be performed on the entities.',
    }),
    entities: t.Array(BulkDAGBodySchema, {
      title: 'Entities',
      description: 'A list of entities to be created.',
    }),
    action_on_existence: t.Optional(BulkActionOnExistenceSchema),
  },
  { additionalProperties: false, title: 'BulkCreateAction[BulkDAGBody]' },
)

export const BulkUpdateActionBulkDAGBodySchema = t.Object(
  {
    action: t.Literal('update', {
      title: 'Action',
      description: 'The action to be performed on the entities.',
    }),
    entities: t.Array(BulkDAGBodySchema, {
      title: 'Entities',
      description: 'A list of entities to be updated.',
    }),
    update_mask: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        title: 'Update Mask',
        description:
          'A list of field names to update for each entity.Only these fields will be applied from the request body to the database model.Any extra fields provided will be ignored.',
      }),
    ),
    action_on_non_existence: t.Optional(BulkActionNotOnExistenceSchema),
  },
  { additionalProperties: false, title: 'BulkUpdateAction[BulkDAGBody]' },
)

export const BulkDeleteActionBulkDAGBodySchema = t.Object(
  {
    action: t.Literal('delete', {
      title: 'Action',
      description: 'The action to be performed on the entities.',
    }),
    entities: t.Array(t.Union([t.String(), BulkDAGBodySchema]), {
      title: 'Entities',
      description: 'A list of entity id/key or entity objects to be deleted.',
    }),
    action_on_non_existence: t.Optional(BulkActionNotOnExistenceSchema),
  },
  { additionalProperties: false, title: 'BulkDeleteAction[BulkDAGBody]' },
)

export const BulkBodyBulkDAGBodySchema = t.Object(
  {
    actions: t.Array(
      t.Union([
        BulkCreateActionBulkDAGBodySchema,
        BulkUpdateActionBulkDAGBodySchema,
        BulkDeleteActionBulkDAGBodySchema,
      ]),
      { title: 'Actions' },
    ),
  },
  { additionalProperties: false, title: 'BulkBody[BulkDAGBody]' },
)

export const DagRunMutableStatesSchema = t.UnionEnum(['queued', 'success', 'failed'], {
  title: 'DagRunMutableStates',
  description: 'Dag Run states from which the run may be mutated (patched, deleted).',
  default: undefined,
})

export const BulkDAGRunBodySchema = t.Object(
  {
    dag_run_id: t.String({ title: 'Dag Run Id' }),
    dag_id: t.Optional(t.Union([t.String(), t.Null()], { title: 'Dag Id' })),
    state: t.Optional(t.Union([DagRunMutableStatesSchema, t.Null()])),
    note: t.Optional(t.Union([t.String({ maxLength: 1000 }), t.Null()], { title: 'Note' })),
  },
  {
    additionalProperties: false,
    title: 'BulkDAGRunBody',
    description: 'Request body for bulk operations on Dag Runs.',
  },
)

export const BulkCreateActionBulkDAGRunBodySchema = t.Object(
  {
    action: t.Literal('create', {
      title: 'Action',
      description: 'The action to be performed on the entities.',
    }),
    entities: t.Array(BulkDAGRunBodySchema, {
      title: 'Entities',
      description: 'A list of entities to be created.',
    }),
    action_on_existence: t.Optional(BulkActionOnExistenceSchema),
  },
  { additionalProperties: false, title: 'BulkCreateAction[BulkDAGRunBody]' },
)

export const BulkUpdateActionBulkDAGRunBodySchema = t.Object(
  {
    action: t.Literal('update', {
      title: 'Action',
      description: 'The action to be performed on the entities.',
    }),
    entities: t.Array(BulkDAGRunBodySchema, {
      title: 'Entities',
      description: 'A list of entities to be updated.',
    }),
    update_mask: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        title: 'Update Mask',
        description:
          'A list of field names to update for each entity.Only these fields will be applied from the request body to the database model.Any extra fields provided will be ignored.',
      }),
    ),
    action_on_non_existence: t.Optional(BulkActionNotOnExistenceSchema),
  },
  { additionalProperties: false, title: 'BulkUpdateAction[BulkDAGRunBody]' },
)

export const BulkDeleteActionBulkDAGRunBodySchema = t.Object(
  {
    action: t.Literal('delete', {
      title: 'Action',
      description: 'The action to be performed on the entities.',
    }),
    entities: t.Array(t.Union([t.String(), BulkDAGRunBodySchema]), {
      title: 'Entities',
      description: 'A list of entity id/key or entity objects to be deleted.',
    }),
    action_on_non_existence: t.Optional(BulkActionNotOnExistenceSchema),
  },
  { additionalProperties: false, title: 'BulkDeleteAction[BulkDAGRunBody]' },
)

export const BulkBodyBulkDAGRunBodySchema = t.Object(
  {
    actions: t.Array(
      t.Union([
        BulkCreateActionBulkDAGRunBodySchema,
        BulkUpdateActionBulkDAGRunBodySchema,
        BulkDeleteActionBulkDAGRunBodySchema,
      ]),
      { title: 'Actions' },
    ),
  },
  { additionalProperties: false, title: 'BulkBody[BulkDAGRunBody]' },
)

export const TaskInstanceStateSchema = t.UnionEnum(
  [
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
  ],
  {
    title: 'TaskInstanceState',
    description:
      'All possible states that a Task Instance can be in.\n\nNote that None is also allowed, so always use this in a type hint with Optional.',
    default: undefined,
  },
)

export const BulkTaskInstanceBodySchema = t.Object(
  {
    new_state: t.Optional(t.Union([TaskInstanceStateSchema, t.Null()])),
    region_id: t.Optional(
      t.Union([t.String({ format: 'uuid' }), t.Null()], { title: 'Region Id' }),
    ),
    region_index: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Region Index' }),
    ),
    note: t.Optional(t.Union([t.String({ maxLength: 1000 }), t.Null()], { title: 'Note' })),
    include_upstream: t.Optional(t.Boolean({ title: 'Include Upstream', default: false })),
    include_downstream: t.Optional(t.Boolean({ title: 'Include Downstream', default: false })),
    include_future: t.Optional(t.Boolean({ title: 'Include Future', default: false })),
    include_past: t.Optional(t.Boolean({ title: 'Include Past', default: false })),
    task_id: t.String({ title: 'Task Id' }),
    map_index: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Map Index' }),
    ),
    dag_id: t.Optional(t.Union([t.String(), t.Null()], { title: 'Dag Id' })),
    dag_run_id: t.Optional(t.Union([t.String(), t.Null()], { title: 'Dag Run Id' })),
  },
  {
    additionalProperties: false,
    title: 'BulkTaskInstanceBody',
    description: 'Request body for bulk update, and delete task instances.',
  },
)

export const BulkCreateActionBulkTaskInstanceBodySchema = t.Object(
  {
    action: t.Literal('create', {
      title: 'Action',
      description: 'The action to be performed on the entities.',
    }),
    entities: t.Array(BulkTaskInstanceBodySchema, {
      title: 'Entities',
      description: 'A list of entities to be created.',
    }),
    action_on_existence: t.Optional(BulkActionOnExistenceSchema),
  },
  { additionalProperties: false, title: 'BulkCreateAction[BulkTaskInstanceBody]' },
)

export const BulkUpdateActionBulkTaskInstanceBodySchema = t.Object(
  {
    action: t.Literal('update', {
      title: 'Action',
      description: 'The action to be performed on the entities.',
    }),
    entities: t.Array(BulkTaskInstanceBodySchema, {
      title: 'Entities',
      description: 'A list of entities to be updated.',
    }),
    update_mask: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        title: 'Update Mask',
        description:
          'A list of field names to update for each entity.Only these fields will be applied from the request body to the database model.Any extra fields provided will be ignored.',
      }),
    ),
    action_on_non_existence: t.Optional(BulkActionNotOnExistenceSchema),
  },
  { additionalProperties: false, title: 'BulkUpdateAction[BulkTaskInstanceBody]' },
)

export const BulkDeleteActionBulkTaskInstanceBodySchema = t.Object(
  {
    action: t.Literal('delete', {
      title: 'Action',
      description: 'The action to be performed on the entities.',
    }),
    entities: t.Array(t.Union([t.String(), BulkTaskInstanceBodySchema]), {
      title: 'Entities',
      description: 'A list of entity id/key or entity objects to be deleted.',
    }),
    action_on_non_existence: t.Optional(BulkActionNotOnExistenceSchema),
  },
  { additionalProperties: false, title: 'BulkDeleteAction[BulkTaskInstanceBody]' },
)

export const BulkBodyBulkTaskInstanceBodySchema = t.Object(
  {
    actions: t.Array(
      t.Union([
        BulkCreateActionBulkTaskInstanceBodySchema,
        BulkUpdateActionBulkTaskInstanceBodySchema,
        BulkDeleteActionBulkTaskInstanceBodySchema,
      ]),
      { title: 'Actions' },
    ),
  },
  { additionalProperties: false, title: 'BulkBody[BulkTaskInstanceBody]' },
)

export const ConnectionBodySchema = t.Object(
  {
    connection_id: t.String({ pattern: '^[\\w.-]+$', maxLength: 200, title: 'Connection Id' }),
    conn_type: t.String({ title: 'Conn Type' }),
    description: t.Optional(t.Union([t.String(), t.Null()], { title: 'Description' })),
    host: t.Optional(t.Union([t.String(), t.Null()], { title: 'Host' })),
    login: t.Optional(t.Union([t.String(), t.Null()], { title: 'Login' })),
    schema: t.Optional(t.Union([t.String(), t.Null()], { title: 'Schema' })),
    port: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Port' }),
    ),
    password: t.Optional(t.Union([t.String(), t.Null()], { title: 'Password' })),
    extra: t.Optional(t.Union([t.String(), t.Null()], { title: 'Extra' })),
    team_name: t.Optional(t.Union([t.String({ maxLength: 50 }), t.Null()], { title: 'Team Name' })),
  },
  {
    additionalProperties: false,
    title: 'ConnectionBody',
    description: 'Connection Serializer for requests body.',
  },
)

export const BulkCreateActionConnectionBodySchema = t.Object(
  {
    action: t.Literal('create', {
      title: 'Action',
      description: 'The action to be performed on the entities.',
    }),
    entities: t.Array(ConnectionBodySchema, {
      title: 'Entities',
      description: 'A list of entities to be created.',
    }),
    action_on_existence: t.Optional(BulkActionOnExistenceSchema),
  },
  { additionalProperties: false, title: 'BulkCreateAction[ConnectionBody]' },
)

export const BulkUpdateActionConnectionBodySchema = t.Object(
  {
    action: t.Literal('update', {
      title: 'Action',
      description: 'The action to be performed on the entities.',
    }),
    entities: t.Array(ConnectionBodySchema, {
      title: 'Entities',
      description: 'A list of entities to be updated.',
    }),
    update_mask: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        title: 'Update Mask',
        description:
          'A list of field names to update for each entity.Only these fields will be applied from the request body to the database model.Any extra fields provided will be ignored.',
      }),
    ),
    action_on_non_existence: t.Optional(BulkActionNotOnExistenceSchema),
  },
  { additionalProperties: false, title: 'BulkUpdateAction[ConnectionBody]' },
)

export const BulkDeleteActionConnectionBodySchema = t.Object(
  {
    action: t.Literal('delete', {
      title: 'Action',
      description: 'The action to be performed on the entities.',
    }),
    entities: t.Array(t.Union([t.String(), ConnectionBodySchema]), {
      title: 'Entities',
      description: 'A list of entity id/key or entity objects to be deleted.',
    }),
    action_on_non_existence: t.Optional(BulkActionNotOnExistenceSchema),
  },
  { additionalProperties: false, title: 'BulkDeleteAction[ConnectionBody]' },
)

export const BulkBodyConnectionBodySchema = t.Object(
  {
    actions: t.Array(
      t.Union([
        BulkCreateActionConnectionBodySchema,
        BulkUpdateActionConnectionBodySchema,
        BulkDeleteActionConnectionBodySchema,
      ]),
      { title: 'Actions' },
    ),
  },
  { additionalProperties: false, title: 'BulkBody[ConnectionBody]' },
)

export const PoolBodySchema = t.Object(
  {
    name: t.String({ pattern: '\\S', maxLength: 256, title: 'Name' }),
    slots: t.Integer({
      minimum: -1,
      maximum: 9007199254740991,
      title: 'Slots',
      description: 'Number of slots. Use -1 for unlimited.',
    }),
    description: t.Optional(t.Union([t.String(), t.Null()], { title: 'Description' })),
    include_deferred: t.Optional(t.Boolean({ title: 'Include Deferred', default: false })),
    team_name: t.Optional(t.Union([t.String({ maxLength: 50 }), t.Null()], { title: 'Team Name' })),
  },
  {
    additionalProperties: false,
    title: 'PoolBody',
    description: 'Pool serializer for post bodies.',
  },
)

export const BulkCreateActionPoolBodySchema = t.Object(
  {
    action: t.Literal('create', {
      title: 'Action',
      description: 'The action to be performed on the entities.',
    }),
    entities: t.Array(PoolBodySchema, {
      title: 'Entities',
      description: 'A list of entities to be created.',
    }),
    action_on_existence: t.Optional(BulkActionOnExistenceSchema),
  },
  { additionalProperties: false, title: 'BulkCreateAction[PoolBody]' },
)

export const BulkUpdateActionPoolBodySchema = t.Object(
  {
    action: t.Literal('update', {
      title: 'Action',
      description: 'The action to be performed on the entities.',
    }),
    entities: t.Array(PoolBodySchema, {
      title: 'Entities',
      description: 'A list of entities to be updated.',
    }),
    update_mask: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        title: 'Update Mask',
        description:
          'A list of field names to update for each entity.Only these fields will be applied from the request body to the database model.Any extra fields provided will be ignored.',
      }),
    ),
    action_on_non_existence: t.Optional(BulkActionNotOnExistenceSchema),
  },
  { additionalProperties: false, title: 'BulkUpdateAction[PoolBody]' },
)

export const BulkDeleteActionPoolBodySchema = t.Object(
  {
    action: t.Literal('delete', {
      title: 'Action',
      description: 'The action to be performed on the entities.',
    }),
    entities: t.Array(t.Union([t.String(), PoolBodySchema]), {
      title: 'Entities',
      description: 'A list of entity id/key or entity objects to be deleted.',
    }),
    action_on_non_existence: t.Optional(BulkActionNotOnExistenceSchema),
  },
  { additionalProperties: false, title: 'BulkDeleteAction[PoolBody]' },
)

export const BulkBodyPoolBodySchema = t.Object(
  {
    actions: t.Array(
      t.Union([
        BulkCreateActionPoolBodySchema,
        BulkUpdateActionPoolBodySchema,
        BulkDeleteActionPoolBodySchema,
      ]),
      { title: 'Actions' },
    ),
  },
  { additionalProperties: false, title: 'BulkBody[PoolBody]' },
)

export const VariableBodySchema = t.Object(
  {
    key: t.String({ pattern: '\\S', maxLength: 250, title: 'Key' }),
    value: JsonValueSchema,
    description: t.Optional(t.Union([t.String(), t.Null()], { title: 'Description' })),
    team_name: t.Optional(t.Union([t.String({ maxLength: 50 }), t.Null()], { title: 'Team Name' })),
  },
  {
    additionalProperties: false,
    title: 'VariableBody',
    description: 'Variable serializer for bodies.',
  },
)

export const BulkCreateActionVariableBodySchema = t.Object(
  {
    action: t.Literal('create', {
      title: 'Action',
      description: 'The action to be performed on the entities.',
    }),
    entities: t.Array(VariableBodySchema, {
      title: 'Entities',
      description: 'A list of entities to be created.',
    }),
    action_on_existence: t.Optional(BulkActionOnExistenceSchema),
  },
  { additionalProperties: false, title: 'BulkCreateAction[VariableBody]' },
)

export const BulkUpdateActionVariableBodySchema = t.Object(
  {
    action: t.Literal('update', {
      title: 'Action',
      description: 'The action to be performed on the entities.',
    }),
    entities: t.Array(VariableBodySchema, {
      title: 'Entities',
      description: 'A list of entities to be updated.',
    }),
    update_mask: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        title: 'Update Mask',
        description:
          'A list of field names to update for each entity.Only these fields will be applied from the request body to the database model.Any extra fields provided will be ignored.',
      }),
    ),
    action_on_non_existence: t.Optional(BulkActionNotOnExistenceSchema),
  },
  { additionalProperties: false, title: 'BulkUpdateAction[VariableBody]' },
)

export const BulkDeleteActionVariableBodySchema = t.Object(
  {
    action: t.Literal('delete', {
      title: 'Action',
      description: 'The action to be performed on the entities.',
    }),
    entities: t.Array(t.Union([t.String(), VariableBodySchema]), {
      title: 'Entities',
      description: 'A list of entity id/key or entity objects to be deleted.',
    }),
    action_on_non_existence: t.Optional(BulkActionNotOnExistenceSchema),
  },
  { additionalProperties: false, title: 'BulkDeleteAction[VariableBody]' },
)

export const BulkBodyVariableBodySchema = t.Object(
  {
    actions: t.Array(
      t.Union([
        BulkCreateActionVariableBodySchema,
        BulkUpdateActionVariableBodySchema,
        BulkDeleteActionVariableBodySchema,
      ]),
      { title: 'Actions' },
    ),
  },
  { additionalProperties: false, title: 'BulkBody[VariableBody]' },
)

export const BulkDAGRunClearBodySchema = t.Object(
  {
    partition_key: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Partition Key',
        description:
          'Select runs by exact partition key match. Mutually exclusive with the other partition selectors.',
      }),
    ),
    partition_date_start: t.Optional(
      t.Union([t.Date(), t.Null()], {
        title: 'Partition Date Start',
        description:
          "Inclusive start of the partition date window. The value is interpreted in the Dag's timetable timezone. Mutually exclusive with the other partition selectors.",
      }),
    ),
    partition_date_end: t.Optional(
      t.Union([t.Date(), t.Null()], {
        title: 'Partition Date End',
        description:
          "Inclusive end of the partition date window. The value is interpreted in the Dag's timetable timezone. Mutually exclusive with the other partition selectors.",
      }),
    ),
    dry_run: t.Optional(t.Boolean({ title: 'Dry Run', default: true })),
    only_failed: t.Optional(t.Boolean({ title: 'Only Failed', default: false })),
    only_new: t.Optional(
      t.Boolean({
        title: 'Only New',
        description:
          'Only queue newly added tasks in the latest Dag version without clearing existing tasks.',
        default: false,
      }),
    ),
    run_on_latest_version: t.Optional(
      t.Union([t.Boolean(), t.Null()], {
        title: 'Run On Latest Version',
        description:
          '(Experimental) Run on the latest bundle version of the Dag after clearing. If not specified, falls back to the DAG-level ``rerun_with_latest_version`` parameter, then the ``[core] rerun_with_latest_version`` config option, and finally ``False``.',
      }),
    ),
    keep_task_state: t.Optional(
      t.Boolean({
        title: 'Keep Task State',
        description:
          'Keep the task state store entries of the cleared task instances so the next attempt resumes from them. By default they are discarded, so the task starts over.',
        default: false,
      }),
    ),
    note: t.Optional(t.Union([t.String({ maxLength: 1000 }), t.Null()], { title: 'Note' })),
    dag_runs: t.Optional(t.Array(BulkDAGRunBodySchema, { title: 'Dag Runs' })),
  },
  {
    additionalProperties: false,
    title: 'BulkDAGRunClearBody',
    description: 'Request body for the bulk clear Dag Runs endpoint.',
  },
)

export const BulkResponseSchema = t.Object(
  {
    create: t.Optional(
      t.Union([BulkActionResponseSchema, t.Null()], {
        description: 'Details of the bulk create operation, including successful keys and errors.',
      }),
    ),
    update: t.Optional(
      t.Union([BulkActionResponseSchema, t.Null()], {
        description: 'Details of the bulk update operation, including successful keys and errors.',
      }),
    ),
    delete: t.Optional(
      t.Union([BulkActionResponseSchema, t.Null()], {
        description: 'Details of the bulk delete operation, including successful keys and errors.',
      }),
    ),
  },
  {
    title: 'BulkResponse',
    description:
      'Serializer for responses to bulk entity operations.\n\nThis represents the results of create, update, and delete actions performed on entity in bulk.\nEach action (if requested) is represented as a field containing details about successful keys and any encountered errors.\nFields are populated in the response only if the respective action was part of the request, else are set None.',
  },
)

export const CallbackStateSchema = t.UnionEnum(
  ['scheduled', 'pending', 'queued', 'running', 'success', 'failed'],
  { title: 'CallbackState', description: 'All possible states of callbacks.', default: undefined },
)

export const ClearPartitionsBodySchema = t.Object(
  {
    partition_key: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Partition Key',
        description:
          'Select runs by exact partition key match. Mutually exclusive with the other partition selectors.',
      }),
    ),
    partition_date_start: t.Optional(
      t.Union([t.Date(), t.Null()], {
        title: 'Partition Date Start',
        description:
          "Inclusive start of the partition date window. The value is interpreted in the Dag's timetable timezone. Mutually exclusive with the other partition selectors.",
      }),
    ),
    partition_date_end: t.Optional(
      t.Union([t.Date(), t.Null()], {
        title: 'Partition Date End',
        description:
          "Inclusive end of the partition date window. The value is interpreted in the Dag's timetable timezone. Mutually exclusive with the other partition selectors.",
      }),
    ),
    run_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Run Id',
        description:
          'Select runs by exact run_id. Mutually exclusive with ``partition_key`` and partition date window.',
      }),
    ),
    clear_task_instances: t.Optional(
      t.Boolean({
        title: 'Clear Task Instances',
        description: 'Also clear task instances on the matched runs.',
        default: false,
      }),
    ),
    dry_run: t.Optional(
      t.Boolean({
        title: 'Dry Run',
        description: 'If True, compute counts without writing any changes.',
        default: true,
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'ClearPartitionsBody',
    description:
      'Request body for the clearPartitions endpoint (column-reset: set partition fields to None).',
  },
)

export const ClearPartitionsResponseSchema = t.Object(
  {
    dag_runs_cleared: t.Integer({ maximum: 9007199254740991, title: 'Dag Runs Cleared' }),
    task_instances_cleared: t.Integer({
      maximum: 9007199254740991,
      title: 'Task Instances Cleared',
    }),
    dry_run: t.Boolean({ title: 'Dry Run' }),
  },
  { title: 'ClearPartitionsResponse', description: 'Response for the clearPartitions endpoint.' },
)

export const LoopIterationResponseSchema = t.Object(
  {
    loop_id: t.String({ title: 'Loop Id' }),
    iteration: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      title: 'Iteration',
      description: 'Position in the enclosing loop, counting from one.',
    }),
  },
  {
    title: 'LoopIterationResponse',
    description: "A task execution's position in an enclosing loop.",
  },
)

export const TriggerResponseSchema = t.Object(
  {
    id: t.Integer({ maximum: 9007199254740991, title: 'Id' }),
    classpath: t.String({ title: 'Classpath' }),
    kwargs: t.String({ title: 'Kwargs', deprecated: true }),
    created_date: t.Date({ title: 'Created Date' }),
    queue: t.Union([t.String(), t.Null()], { title: 'Queue' }),
    triggerer_id: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
      title: 'Triggerer Id',
    }),
  },
  { title: 'TriggerResponse', description: 'Trigger serializer for responses.' },
)

export const JobResponseSchema = t.Object(
  {
    id: t.Integer({ maximum: 9007199254740991, title: 'Id' }),
    dag_id: t.Union([t.String(), t.Null()], { title: 'Dag Id' }),
    state: t.Union([t.String(), t.Null()], { title: 'State' }),
    job_type: t.Union([t.String(), t.Null()], { title: 'Job Type' }),
    start_date: t.Union([t.Date(), t.Null()], { title: 'Start Date' }),
    end_date: t.Union([t.Date(), t.Null()], { title: 'End Date' }),
    latest_heartbeat: t.Union([t.Date(), t.Null()], { title: 'Latest Heartbeat' }),
    executor_class: t.Union([t.String(), t.Null()], { title: 'Executor Class' }),
    hostname: t.Union([t.String(), t.Null()], { title: 'Hostname' }),
    unixname: t.Union([t.String(), t.Null()], { title: 'Unixname' }),
    team_names: t.Optional(t.Array(t.String(), { title: 'Team Names' })),
    bundle_names: t.Optional(t.Union([t.Array(t.String()), t.Null()], { title: 'Bundle Names' })),
    dag_display_name: t.Optional(t.Union([t.String(), t.Null()], { title: 'Dag Display Name' })),
  },
  { title: 'JobResponse', description: 'Job serializer for responses.' },
)

export const DagVersionResponseSchema = t.Object(
  {
    id: t.String({ format: 'uuid', title: 'Id' }),
    version_number: t.Integer({ maximum: 9007199254740991, title: 'Version Number' }),
    dag_id: t.String({ title: 'Dag Id' }),
    bundle_name: t.Union([t.String(), t.Null()], { title: 'Bundle Name' }),
    bundle_version: t.Union([t.String(), t.Null()], { title: 'Bundle Version' }),
    created_at: t.Date({ title: 'Created At' }),
    dag_display_name: t.String({ title: 'Dag Display Name' }),
    bundle_url: t.Union([t.String(), t.Null()], { title: 'Bundle Url' }),
  },
  { title: 'DagVersionResponse', description: 'Dag Version serializer for responses.' },
)

export const TaskInstanceResponseSchema = t.Object(
  {
    id: t.String({ format: 'uuid', title: 'Id' }),
    task_id: t.String({ title: 'Task Id' }),
    dag_id: t.String({ title: 'Dag Id' }),
    dag_run_id: t.String({ title: 'Dag Run Id' }),
    map_index: t.Integer({ maximum: 9007199254740991, title: 'Map Index' }),
    region_id: t.Optional(t.String({ format: 'uuid', title: 'Region Id' })),
    region_index: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Region Index' })),
    in_loop: t.Boolean({ title: 'In Loop' }),
    loop_iteration: t.Optional(t.Union([LoopIterationResponseSchema, t.Null()])),
    logical_date: t.Union([t.Date(), t.Null()], { title: 'Logical Date' }),
    run_after: t.Date({ title: 'Run After' }),
    start_date: t.Union([t.Date(), t.Null()], { title: 'Start Date' }),
    end_date: t.Union([t.Date(), t.Null()], { title: 'End Date' }),
    duration: t.Union([t.Number(), t.Null()], { title: 'Duration' }),
    state: t.Union([TaskInstanceStateSchema, t.Null()]),
    try_number: t.Integer({ maximum: 9007199254740991, title: 'Try Number' }),
    max_tries: t.Integer({ maximum: 9007199254740991, title: 'Max Tries' }),
    task_display_name: t.String({ title: 'Task Display Name' }),
    dag_display_name: t.String({ title: 'Dag Display Name' }),
    hostname: t.Union([t.String(), t.Null()], { title: 'Hostname' }),
    unixname: t.Union([t.String(), t.Null()], { title: 'Unixname' }),
    pool: t.String({ title: 'Pool' }),
    pool_slots: t.Integer({ maximum: 9007199254740991, title: 'Pool Slots' }),
    queue: t.Union([t.String(), t.Null()], { title: 'Queue' }),
    priority_weight: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
      title: 'Priority Weight',
    }),
    operator: t.Union([t.String(), t.Null()], { title: 'Operator' }),
    operator_name: t.Union([t.String(), t.Null()], { title: 'Operator Name' }),
    queued_when: t.Union([t.Date(), t.Null()], { title: 'Queued When' }),
    scheduled_when: t.Union([t.Date(), t.Null()], { title: 'Scheduled When' }),
    pid: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Pid' }),
    executor: t.Union([t.String(), t.Null()], { title: 'Executor' }),
    executor_config: t.String({ title: 'Executor Config' }),
    note: t.Union([t.String(), t.Null()], { title: 'Note' }),
    rendered_map_index: t.Union([t.String(), t.Null()], { title: 'Rendered Map Index' }),
    rendered_fields: t.Optional(t.Object({}, { title: 'Rendered Fields' })),
    trigger: t.Union([TriggerResponseSchema, t.Null()]),
    triggerer_job: t.Union([JobResponseSchema, t.Null()]),
    dag_version: t.Union([DagVersionResponseSchema, t.Null()]),
    team_name: t.Optional(t.Union([t.String(), t.Null()], { title: 'Team Name' })),
    state_reason: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'State Reason',
        description:
          'The reason the task instance reached its current state, as recorded by a retry policy. May describe a previous attempt: a task waiting to be retried still carries the reason its last attempt ended. It is cleared when the task is cleared and when the next attempt is scheduled or deferred.',
      }),
    ),
    retry_at: t.Optional(
      t.Union([t.Date(), t.Null()], {
        title: 'Retry At',
        description:
          'When a task instance waiting to be retried becomes due. Only set in the up_for_retry state.',
      }),
    ),
  },
  { title: 'TaskInstanceResponse', description: 'TaskInstance serializer for responses.' },
)

export const NewTaskResponseSchema = t.Object(
  {
    task_id: t.String({ title: 'Task Id' }),
    task_display_name: t.String({ title: 'Task Display Name' }),
  },
  {
    title: 'NewTaskResponse',
    description: "Lightweight response for new tasks that don't have TaskInstances yet.",
  },
)

export const ClearTaskInstanceCollectionResponseSchema = t.Object(
  {
    task_instances: t.Array(t.Union([TaskInstanceResponseSchema, NewTaskResponseSchema]), {
      title: 'Task Instances',
    }),
    total_entries: t.Integer({ maximum: 9007199254740991, title: 'Total Entries' }),
  },
  {
    title: 'ClearTaskInstanceCollectionResponse',
    description:
      'Response for clear dag run dry run, which may contain new tasks without full TaskInstance data.',
  },
)

export const ClearTaskInstancesBodySchema = t.Object(
  {
    dry_run: t.Optional(t.Boolean({ title: 'Dry Run', default: true })),
    start_date: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Start Date' })),
    end_date: t.Optional(t.Union([t.Date(), t.Null()], { title: 'End Date' })),
    only_failed: t.Optional(t.Boolean({ title: 'Only Failed', default: true })),
    only_running: t.Optional(t.Boolean({ title: 'Only Running', default: false })),
    reset_dag_runs: t.Optional(t.Boolean({ title: 'Reset Dag Runs', default: true })),
    task_ids: t.Optional(
      t.Union(
        [
          t.Array(
            t.Union([t.String(), t.Tuple([t.String(), t.Integer({ maximum: 9007199254740991 })])]),
          ),
          t.Null(),
        ],
        {
          title: 'Task Ids',
          description:
            'A list of `task_id` or [`task_id`, `map_index`]. If only the `task_id` is provided for a mapped task, all of its map indices will be targeted.',
        },
      ),
    ),
    task_group_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Task Group Id',
        description:
          "Clear every task in this task group. Mutually exclusive with `task_ids`. The group's tasks are resolved on the server from the dag structure, so all of them are targeted regardless of how many there are.",
      }),
    ),
    task_instance_ids: t.Optional(
      t.Union([t.Array(t.String({ format: 'uuid' }), { minItems: 1 }), t.Null()], {
        title: 'Task Instance Ids',
        description:
          'Exact current executions in one DAG run. Mutually exclusive with task_ids and task_group_id.',
      }),
    ),
    whole_expansion_ids: t.Optional(
      t.Array(t.String({ format: 'uuid' }), {
        title: 'Whole Expansion Ids',
        description: 'Selected execution IDs whose entire mapped expansion should be cleared.',
      }),
    ),
    include_later_loop_iterations: t.Optional(
      t.Boolean({
        title: 'Include Later Loop Iterations',
        description: 'Clear later iterations when the selection includes a loop gate.',
        default: true,
      }),
    ),
    dag_run_id: t.Optional(t.Union([t.String(), t.Null()], { title: 'Dag Run Id' })),
    include_upstream: t.Optional(t.Boolean({ title: 'Include Upstream', default: false })),
    include_downstream: t.Optional(t.Boolean({ title: 'Include Downstream', default: false })),
    include_dependent_dags: t.Optional(
      t.Union([t.Boolean(), t.Null()], {
        title: 'Include Dependent Dags',
        description:
          'Also clear the tasks in other Dags that the cleared tasks recorded as external clear targets (for example through ``ExternalTaskMarker``), with their downstream tasks. If not specified, follows ``include_downstream``.',
      }),
    ),
    include_future: t.Optional(t.Boolean({ title: 'Include Future', default: false })),
    include_past: t.Optional(t.Boolean({ title: 'Include Past', default: false })),
    run_on_latest_version: t.Optional(
      t.Union([t.Boolean(), t.Null()], {
        title: 'Run On Latest Version',
        description:
          '(Experimental) Run on the latest bundle version of the dag after clearing the task instances. If not specified, falls back to the DAG-level ``rerun_with_latest_version`` parameter, then the ``[core] rerun_with_latest_version`` config option, and finally ``False`` (the historical default for clear/rerun).',
      }),
    ),
    prevent_running_task: t.Optional(t.Boolean({ title: 'Prevent Running Task', default: false })),
    keep_task_state: t.Optional(
      t.Boolean({
        title: 'Keep Task State',
        description:
          'Keep the task state store entries of the cleared task instances so the next attempt resumes from them. By default they are discarded, so the task starts over.',
        default: false,
      }),
    ),
    note: t.Optional(t.Union([t.String({ maxLength: 1000 }), t.Null()], { title: 'Note' })),
  },
  {
    additionalProperties: false,
    title: 'ClearTaskInstancesBody',
    description: 'Request body for Clear Task Instances endpoint.',
  },
)

export const CliLoginMetadataResponseSchema = t.Object(
  {
    grant_types_supported: t.Array(t.String(), { title: 'Grant Types Supported' }),
    code_challenge_methods_supported: t.Array(t.String(), {
      title: 'Code Challenge Methods Supported',
    }),
    authorization_endpoint: t.Union([t.String(), t.Null()], { title: 'Authorization Endpoint' }),
    device_authorization_endpoint: t.Union([t.String(), t.Null()], {
      title: 'Device Authorization Endpoint',
    }),
    token_endpoint: t.Union([t.String(), t.Null()], { title: 'Token Endpoint' }),
  },
  {
    title: 'CliLoginMetadataResponse',
    description:
      'Login methods the auth manager offers to command-line clients, named as in RFC 8414.',
  },
)

export const ConfigOptionSchema = t.Object(
  {
    key: t.String({ title: 'Key' }),
    value: t.Union([t.String(), t.Tuple([t.String(), t.String()])], { title: 'Value' }),
  },
  { title: 'ConfigOption', description: 'Config option.' },
)

export const ConfigSectionSchema = t.Object(
  { name: t.String({ title: 'Name' }), options: t.Array(ConfigOptionSchema, { title: 'Options' }) },
  { title: 'ConfigSection', description: 'Config Section Schema.' },
)

export const ConfigSchema = t.Object(
  { sections: t.Array(ConfigSectionSchema, { title: 'Sections' }) },
  { title: 'Config', description: 'List of config sections with their options.' },
)

export const ConnectionResponseSchema = t.Object(
  {
    connection_id: t.String({ title: 'Connection Id' }),
    conn_type: t.String({ title: 'Conn Type' }),
    description: t.Union([t.String(), t.Null()], { title: 'Description' }),
    host: t.Union([t.String(), t.Null()], { title: 'Host' }),
    login: t.Union([t.String(), t.Null()], { title: 'Login' }),
    schema: t.Union([t.String(), t.Null()], { title: 'Schema' }),
    port: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Port' }),
    password: t.Union([t.String(), t.Null()], { title: 'Password' }),
    extra: t.Union([t.String(), t.Null()], { title: 'Extra' }),
    team_name: t.Union([t.String(), t.Null()], { title: 'Team Name' }),
  },
  { title: 'ConnectionResponse', description: 'Connection serializer for responses.' },
)

export const ConnectionCollectionResponseSchema = t.Object(
  {
    connections: t.Array(ConnectionResponseSchema, { title: 'Connections' }),
    total_entries: t.Integer({ maximum: 9007199254740991, title: 'Total Entries' }),
  },
  {
    title: 'ConnectionCollectionResponse',
    description: 'Connection Collection serializer for responses.',
  },
)

export const ConnectionTestQueuedResponseSchema = t.Object(
  {
    token: t.String({ title: 'Token' }),
    connection_id: t.String({ title: 'Connection Id' }),
    state: t.String({ title: 'State' }),
  },
  {
    title: 'ConnectionTestQueuedResponse',
    description: 'Response returned when a connection test has been enqueued for worker execution.',
  },
)

export const ConnectionTestRequestBodySchema = t.Object(
  {
    connection_id: t.String({ pattern: '^[\\w.-]+$', maxLength: 200, title: 'Connection Id' }),
    conn_type: t.String({ title: 'Conn Type' }),
    description: t.Optional(t.Union([t.String(), t.Null()], { title: 'Description' })),
    host: t.Optional(t.Union([t.String(), t.Null()], { title: 'Host' })),
    login: t.Optional(t.Union([t.String(), t.Null()], { title: 'Login' })),
    schema: t.Optional(t.Union([t.String(), t.Null()], { title: 'Schema' })),
    port: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Port' }),
    ),
    password: t.Optional(t.Union([t.String(), t.Null()], { title: 'Password' })),
    extra: t.Optional(t.Union([t.String(), t.Null()], { title: 'Extra' })),
    team_name: t.Optional(t.Union([t.String({ maxLength: 50 }), t.Null()], { title: 'Team Name' })),
    commit_on_success: t.Optional(
      t.Boolean({
        title: 'Commit On Success',
        description:
          'If True, save or update the connection in the connection table when the test succeeds.',
        default: false,
      }),
    ),
    executor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Executor',
        description: 'Executor name to dispatch the connection test to.',
      }),
    ),
    queue: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Queue',
        description: 'Worker queue to route the connection test to (executor-dependent).',
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'ConnectionTestRequestBody',
    description:
      'Request body for enqueueing a connection test on a worker.\n\nInherits ``connection_id`` pattern, ``extra`` JSON validation, and\n``team_name`` handling from ``ConnectionBody`` so tested connections share\nthe same input contract as persisted ones.',
  },
)

export const ConnectionTestResponseSchema = t.Object(
  { status: t.Boolean({ title: 'Status' }), message: t.String({ title: 'Message' }) },
  {
    title: 'ConnectionTestResponse',
    description: 'Connection Test serializer for synchronous test responses.',
  },
)

export const CreateAssetEventsBodySchema = t.Object(
  {
    asset_id: t.Integer({ maximum: 9007199254740991, title: 'Asset Id' }),
    partition_key: t.Optional(
      t.Union([t.String({ pattern: '\\S', maxLength: 250 }), t.Null()], { title: 'Partition Key' }),
    ),
    extra: t.Optional(t.Object({}, { title: 'Extra' })),
    access_control: t.Optional(t.Union([AssetEventAccessControlSchema, t.Null()])),
  },
  {
    additionalProperties: false,
    title: 'CreateAssetEventsBody',
    description: 'Create asset events request.',
  },
)

export const DagTagResponseSchema = t.Object(
  {
    name: t.String({ title: 'Name' }),
    dag_id: t.String({ title: 'Dag Id' }),
    dag_display_name: t.String({ title: 'Dag Display Name' }),
  },
  { title: 'DagTagResponse', description: 'Dag Tag serializer for responses.' },
)

export const DagRunTypeSchema = t.UnionEnum(
  [
    'backfill',
    'scheduled',
    'manual',
    'operator_triggered',
    'asset_triggered',
    'asset_materialization',
  ],
  { title: 'DagRunType', description: 'Class with DagRun types.', default: undefined },
)

export const DAGResponseSchema = t.Object(
  {
    dag_id: t.String({ title: 'Dag Id' }),
    dag_display_name: t.String({ title: 'Dag Display Name' }),
    is_paused: t.Boolean({ title: 'Is Paused' }),
    scheduling_state: t.Optional(DagSchedulingStateSchema),
    is_stale: t.Boolean({ title: 'Is Stale' }),
    last_parsed_time: t.Union([t.Date(), t.Null()], { title: 'Last Parsed Time' }),
    last_parse_duration: t.Union([t.Number(), t.Null()], { title: 'Last Parse Duration' }),
    last_expired: t.Union([t.Date(), t.Null()], { title: 'Last Expired' }),
    bundle_name: t.Union([t.String(), t.Null()], { title: 'Bundle Name' }),
    bundle_version: t.Union([t.String(), t.Null()], { title: 'Bundle Version' }),
    relative_fileloc: t.Union([t.String(), t.Null()], { title: 'Relative Fileloc' }),
    fileloc: t.Union([t.String(), t.Null()], { title: 'Fileloc' }),
    description: t.Union([t.String(), t.Null()], { title: 'Description' }),
    timetable_summary: t.Union([t.String(), t.Null()], { title: 'Timetable Summary' }),
    timetable_description: t.Union([t.String(), t.Null()], { title: 'Timetable Description' }),
    timetable_partitioned: t.Boolean({ title: 'Timetable Partitioned' }),
    timetable_periodic: t.Boolean({ title: 'Timetable Periodic' }),
    tags: t.Array(DagTagResponseSchema, { title: 'Tags' }),
    max_active_tasks: t.Integer({ maximum: 9007199254740991, title: 'Max Active Tasks' }),
    max_active_runs: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
      title: 'Max Active Runs',
    }),
    max_consecutive_failed_dag_runs: t.Integer({
      maximum: 9007199254740991,
      title: 'Max Consecutive Failed Dag Runs',
    }),
    has_task_concurrency_limits: t.Boolean({ title: 'Has Task Concurrency Limits' }),
    has_import_errors: t.Boolean({ title: 'Has Import Errors' }),
    next_dagrun_logical_date: t.Union([t.Date(), t.Null()], { title: 'Next Dagrun Logical Date' }),
    next_dagrun_data_interval_start: t.Union([t.Date(), t.Null()], {
      title: 'Next Dagrun Data Interval Start',
    }),
    next_dagrun_data_interval_end: t.Union([t.Date(), t.Null()], {
      title: 'Next Dagrun Data Interval End',
    }),
    next_dagrun_run_after: t.Union([t.Date(), t.Null()], { title: 'Next Dagrun Run After' }),
    allowed_run_types: t.Union([t.Array(DagRunTypeSchema), t.Null()], {
      title: 'Allowed Run Types',
    }),
    owners: t.Array(t.String(), { title: 'Owners' }),
    is_backfillable: t.Readonly(
      t.Boolean({
        title: 'Is Backfillable',
        description: "Whether this Dag's schedule supports backfilling.",
        readOnly: true,
      }),
    ),
    file_token: t.Readonly(
      t.String({ title: 'File Token', description: 'Return file token.', readOnly: true }),
    ),
  },
  { title: 'DAGResponse', description: 'Dag serializer for responses.' },
)

export const DAGCollectionResponseSchema = t.Object(
  {
    dags: t.Array(DAGResponseSchema, { title: 'Dags' }),
    total_entries: t.Integer({ maximum: 9007199254740991, title: 'Total Entries' }),
  },
  { title: 'DAGCollectionResponse', description: 'Dag Collection serializer for responses.' },
)

export const DAGDetailsResponseSchema = t.Object(
  {
    dag_id: t.String({ title: 'Dag Id' }),
    dag_display_name: t.String({ title: 'Dag Display Name' }),
    is_paused: t.Boolean({ title: 'Is Paused' }),
    scheduling_state: t.Optional(DagSchedulingStateSchema),
    is_stale: t.Boolean({ title: 'Is Stale' }),
    last_parsed_time: t.Union([t.Date(), t.Null()], { title: 'Last Parsed Time' }),
    last_parse_duration: t.Union([t.Number(), t.Null()], { title: 'Last Parse Duration' }),
    last_expired: t.Union([t.Date(), t.Null()], { title: 'Last Expired' }),
    bundle_name: t.Union([t.String(), t.Null()], { title: 'Bundle Name' }),
    bundle_version: t.Union([t.String(), t.Null()], { title: 'Bundle Version' }),
    relative_fileloc: t.Union([t.String(), t.Null()], { title: 'Relative Fileloc' }),
    fileloc: t.Union([t.String(), t.Null()], { title: 'Fileloc' }),
    description: t.Union([t.String(), t.Null()], { title: 'Description' }),
    timetable_summary: t.Union([t.String(), t.Null()], { title: 'Timetable Summary' }),
    timetable_description: t.Union([t.String(), t.Null()], { title: 'Timetable Description' }),
    timetable_partitioned: t.Boolean({ title: 'Timetable Partitioned' }),
    timetable_periodic: t.Boolean({ title: 'Timetable Periodic' }),
    tags: t.Array(DagTagResponseSchema, { title: 'Tags' }),
    max_active_tasks: t.Integer({ maximum: 9007199254740991, title: 'Max Active Tasks' }),
    max_active_runs: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
      title: 'Max Active Runs',
    }),
    max_consecutive_failed_dag_runs: t.Integer({
      maximum: 9007199254740991,
      title: 'Max Consecutive Failed Dag Runs',
    }),
    has_task_concurrency_limits: t.Boolean({ title: 'Has Task Concurrency Limits' }),
    has_import_errors: t.Boolean({ title: 'Has Import Errors' }),
    next_dagrun_logical_date: t.Union([t.Date(), t.Null()], { title: 'Next Dagrun Logical Date' }),
    next_dagrun_data_interval_start: t.Union([t.Date(), t.Null()], {
      title: 'Next Dagrun Data Interval Start',
    }),
    next_dagrun_data_interval_end: t.Union([t.Date(), t.Null()], {
      title: 'Next Dagrun Data Interval End',
    }),
    next_dagrun_run_after: t.Union([t.Date(), t.Null()], { title: 'Next Dagrun Run After' }),
    allowed_run_types: t.Union([t.Array(DagRunTypeSchema), t.Null()], {
      title: 'Allowed Run Types',
    }),
    owners: t.Array(t.String(), { title: 'Owners' }),
    catchup: t.Boolean({ title: 'Catchup' }),
    dag_run_timeout: t.Union([t.String({ format: 'duration' }), t.Null()], {
      title: 'Dag Run Timeout',
    }),
    asset_expression: t.Union(
      [
        t.Union([
          AssetExpressionAssetSchema,
          AssetExpressionAliasSchema,
          AssetExpressionRefSchema,
          AssetExpressionAnySchema,
          AssetExpressionAllSchema,
        ]),
        t.Null(),
      ],
      { title: 'Asset Expression' },
    ),
    doc_md: t.Union([t.String(), t.Null()], { title: 'Doc Md' }),
    start_date: t.Union([t.Date(), t.Null()], { title: 'Start Date' }),
    end_date: t.Union([t.Date(), t.Null()], { title: 'End Date' }),
    is_paused_upon_creation: t.Union([t.Boolean(), t.Null()], { title: 'Is Paused Upon Creation' }),
    params: t.Union([t.Object({}), t.Null()], { title: 'Params' }),
    render_template_as_native_obj: t.Boolean({ title: 'Render Template As Native Obj' }),
    template_search_path: t.Union([t.Array(t.String()), t.Null()], {
      title: 'Template Search Path',
    }),
    timezone: t.Union([t.String(), t.Null()], { title: 'Timezone' }),
    last_parsed: t.Union([t.Date(), t.Null()], { title: 'Last Parsed' }),
    default_args: t.Union([t.Object({}), t.Null()], { title: 'Default Args' }),
    rerun_with_latest_version: t.Optional(
      t.Union([t.Boolean(), t.Null()], { title: 'Rerun With Latest Version' }),
    ),
    owner_links: t.Optional(
      t.Union([t.Record(t.String(), t.String()), t.Null()], { title: 'Owner Links' }),
    ),
    is_favorite: t.Optional(t.Boolean({ title: 'Is Favorite', default: false })),
    active_runs_count: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Active Runs Count', default: 0 }),
    ),
    team_name: t.Optional(t.Union([t.String(), t.Null()], { title: 'Team Name' })),
    latest_dag_version: t.Union([DagVersionResponseSchema, t.Null()]),
    is_backfillable: t.Readonly(
      t.Boolean({
        title: 'Is Backfillable',
        description: "Whether this Dag's schedule supports backfilling.",
        readOnly: true,
      }),
    ),
    file_token: t.Readonly(
      t.String({ title: 'File Token', description: 'Return file token.', readOnly: true }),
    ),
    concurrency: t.Readonly(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Concurrency',
        description:
          'Return max_active_tasks as concurrency.\n\nDeprecated: Use max_active_tasks instead.',
        readOnly: true,
        deprecated: true,
      }),
    ),
  },
  { title: 'DAGDetailsResponse', description: 'Specific serializer for Dag Details responses.' },
)

export const DAGPatchBodySchema = t.Object(
  {
    is_paused: t.Optional(t.Union([t.Boolean(), t.Null()], { title: 'Is Paused' })),
    scheduling_state: t.Optional(t.Union([DagSchedulingStateSchema, t.Null()])),
  },
  {
    additionalProperties: false,
    title: 'DAGPatchBody',
    description: 'Dag Serializer for updatable bodies.',
  },
)

export const DAGRunClearBodySchema = t.Object(
  {
    dry_run: t.Optional(t.Boolean({ title: 'Dry Run', default: true })),
    only_failed: t.Optional(t.Boolean({ title: 'Only Failed', default: false })),
    only_new: t.Optional(
      t.Boolean({
        title: 'Only New',
        description:
          'Only queue newly added tasks in the latest Dag version without clearing existing tasks.',
        default: false,
      }),
    ),
    run_on_latest_version: t.Optional(
      t.Union([t.Boolean(), t.Null()], {
        title: 'Run On Latest Version',
        description:
          '(Experimental) Run on the latest bundle version of the Dag after clearing. If not specified, falls back to the DAG-level ``rerun_with_latest_version`` parameter, then the ``[core] rerun_with_latest_version`` config option, and finally ``False``.',
      }),
    ),
    keep_task_state: t.Optional(
      t.Boolean({
        title: 'Keep Task State',
        description:
          'Keep the task state store entries of the cleared task instances so the next attempt resumes from them. By default they are discarded, so the task starts over.',
        default: false,
      }),
    ),
    note: t.Optional(t.Union([t.String({ maxLength: 1000 }), t.Null()], { title: 'Note' })),
  },
  {
    additionalProperties: false,
    title: 'DAGRunClearBody',
    description: 'Dag Run serializer for clear endpoint body.',
  },
)

export const DagRunTriggeredByTypeSchema = t.UnionEnum(
  ['cli', 'operator', 'rest_api', 'ui', 'test', 'timetable', 'asset', 'backfill'],
  {
    title: 'DagRunTriggeredByType',
    description: 'Class with TriggeredBy types for DagRun.',
    default: undefined,
  },
)

export const DAGRunResponseSchema = t.Object(
  {
    dag_run_id: t.String({ title: 'Dag Run Id' }),
    dag_id: t.String({ title: 'Dag Id' }),
    logical_date: t.Union([t.Date(), t.Null()], { title: 'Logical Date' }),
    queued_at: t.Union([t.Date(), t.Null()], { title: 'Queued At' }),
    start_date: t.Union([t.Date(), t.Null()], { title: 'Start Date' }),
    end_date: t.Union([t.Date(), t.Null()], { title: 'End Date' }),
    duration: t.Union([t.Number(), t.Null()], { title: 'Duration' }),
    data_interval_start: t.Union([t.Date(), t.Null()], { title: 'Data Interval Start' }),
    data_interval_end: t.Union([t.Date(), t.Null()], { title: 'Data Interval End' }),
    run_after: t.Date({ title: 'Run After' }),
    last_scheduling_decision: t.Union([t.Date(), t.Null()], { title: 'Last Scheduling Decision' }),
    run_type: DagRunTypeSchema,
    state: DagRunStateSchema,
    triggered_by: t.Union([DagRunTriggeredByTypeSchema, t.Null()]),
    triggering_user_name: t.Union([t.String(), t.Null()], { title: 'Triggering User Name' }),
    conf: t.Union([t.Object({}), t.Null()], { title: 'Conf' }),
    note: t.Union([t.String(), t.Null()], { title: 'Note' }),
    dag_versions: t.Array(DagVersionResponseSchema, { title: 'Dag Versions' }),
    bundle_version: t.Union([t.String(), t.Null()], { title: 'Bundle Version' }),
    dag_display_name: t.String({ title: 'Dag Display Name' }),
    partition_key: t.Union([t.String(), t.Null()], { title: 'Partition Key' }),
    partition_date: t.Union([t.Date(), t.Null()], { title: 'Partition Date' }),
    team_name: t.Optional(t.Union([t.String(), t.Null()], { title: 'Team Name' })),
  },
  { title: 'DAGRunResponse', description: 'Dag Run serializer for responses.' },
)

export const DAGRunCollectionResponseSchema = t.Object(
  {
    dag_runs: t.Array(DAGRunResponseSchema, { title: 'Dag Runs' }),
    total_entries: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        title: 'Total Entries',
        description:
          'Number of matching items. For offset pagination this is the exact total. For cursor pagination it is capped at ``total_entries_limit``; a value equal to that limit means at least that many items match.',
      }),
    ),
    total_entries_limit: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        title: 'Total Entries Limit',
        description:
          'Cap applied to ``total_entries`` under cursor pagination. ``null`` for offset pagination, where ``total_entries`` is exact.',
      }),
    ),
    next_cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Next Cursor',
        description:
          'Token pointing to the next page. Populated for cursor pagination, ``null`` when using offset pagination or when there is no next page.',
      }),
    ),
    previous_cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Previous Cursor',
        description:
          'Token pointing to the previous page. Populated for cursor pagination, ``null`` when using offset pagination or when on the first page.',
      }),
    ),
  },
  {
    title: 'DAGRunCollectionResponse',
    description:
      'Dag Run collection response supporting both offset and cursor pagination.\n\nA single flat model is used instead of a discriminated union\n(``Annotated[Offset | Cursor, Field(discriminator=...)]``) because\nthe OpenAPI ``oneOf`` + ``discriminator`` construct is not handled\ncorrectly by ``@hey-api/openapi-ts`` / ``@7nohe/openapi-react-query-codegen``:\nreturn types degrade to ``unknown`` in JSDoc and can produce\nincorrect TypeScript types (see hey-api/openapi-ts#1613, #3270).',
  },
)

export const DAGRunPatchBodySchema = t.Object(
  {
    state: t.Optional(t.Union([DagRunMutableStatesSchema, t.Null()])),
    note: t.Optional(t.Union([t.String({ maxLength: 1000 }), t.Null()], { title: 'Note' })),
  },
  {
    additionalProperties: false,
    title: 'DAGRunPatchBody',
    description: 'Dag Run Serializer for PATCH requests.',
  },
)

export const DAGRunsBatchBodySchema = t.Object(
  {
    order_by: t.Optional(t.Union([t.String(), t.Null()], { title: 'Order By' })),
    page_offset: t.Optional(
      t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Page Offset', default: 0 }),
    ),
    page_limit: t.Optional(
      t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Page Limit', default: 100 }),
    ),
    dag_ids: t.Optional(t.Union([t.Array(t.String()), t.Null()], { title: 'Dag Ids' })),
    states: t.Optional(
      t.Union([t.Array(t.Union([DagRunStateSchema, t.Null()])), t.Null()], { title: 'States' }),
    ),
    run_after_gte: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Run After Gte' })),
    run_after_gt: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Run After Gt' })),
    run_after_lte: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Run After Lte' })),
    run_after_lt: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Run After Lt' })),
    logical_date_gte: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Logical Date Gte' })),
    logical_date_gt: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Logical Date Gt' })),
    logical_date_lte: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Logical Date Lte' })),
    logical_date_lt: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Logical Date Lt' })),
    start_date_gte: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Start Date Gte' })),
    start_date_gt: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Start Date Gt' })),
    start_date_lte: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Start Date Lte' })),
    start_date_lt: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Start Date Lt' })),
    end_date_gte: t.Optional(t.Union([t.Date(), t.Null()], { title: 'End Date Gte' })),
    end_date_gt: t.Optional(t.Union([t.Date(), t.Null()], { title: 'End Date Gt' })),
    end_date_lte: t.Optional(t.Union([t.Date(), t.Null()], { title: 'End Date Lte' })),
    end_date_lt: t.Optional(t.Union([t.Date(), t.Null()], { title: 'End Date Lt' })),
    duration_gte: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Duration Gte' })),
    duration_gt: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Duration Gt' })),
    duration_lte: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Duration Lte' })),
    duration_lt: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Duration Lt' })),
    conf_contains: t.Optional(t.Union([t.String(), t.Null()], { title: 'Conf Contains' })),
  },
  {
    additionalProperties: false,
    title: 'DAGRunsBatchBody',
    description: 'List Dag Runs body for batch endpoint.',
  },
)

export const DAGSourceResponseSchema = t.Object(
  {
    content: t.Union([t.String(), t.Null()], { title: 'Content' }),
    dag_id: t.String({ title: 'Dag Id' }),
    version_number: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
      title: 'Version Number',
    }),
    dag_display_name: t.String({ title: 'Dag Display Name' }),
    language: t.Optional(t.Union([t.String(), t.Null()], { title: 'Language' })),
  },
  { title: 'DAGSourceResponse', description: 'Dag Source serializer for responses.' },
)

export const DAGTagCollectionResponseSchema = t.Object(
  {
    tags: t.Array(t.String(), { title: 'Tags' }),
    total_entries: t.Integer({ maximum: 9007199254740991, title: 'Total Entries' }),
  },
  {
    title: 'DAGTagCollectionResponse',
    description: 'Dag Tags Collection serializer for responses.',
  },
)

export const DAGVersionCollectionResponseSchema = t.Object(
  {
    dag_versions: t.Array(DagVersionResponseSchema, { title: 'Dag Versions' }),
    total_entries: t.Integer({ maximum: 9007199254740991, title: 'Total Entries' }),
  },
  {
    title: 'DAGVersionCollectionResponse',
    description: 'Dag Version Collection serializer for responses.',
  },
)

export const DagWarningTypeSchema = t.UnionEnum(
  [
    'asset conflict',
    'asset partition pending',
    'duplicate dag id',
    'non-existent pool',
    'runtime varying value',
    'task group cycle',
  ],
  {
    title: 'DagWarningType',
    description:
      'Enum for DAG warning types.\n\nThis is the set of allowable values for the ``warning_type`` field\nin the DagWarning model.',
    default: undefined,
  },
)

export const DAGWarningResponseSchema = t.Object(
  {
    dag_id: t.String({ title: 'Dag Id' }),
    warning_type: t.Union(
      [
        DagWarningTypeSchema,
        t.String({ pattern: '^[a-z][a-z0-9_]*:[a-z0-9_.\\-]+$', maxLength: 50 }),
      ],
      { title: 'Warning Type' },
    ),
    message: t.String({ title: 'Message' }),
    timestamp: t.Date({ title: 'Timestamp' }),
    dag_display_name: t.String({ title: 'Dag Display Name' }),
  },
  { title: 'DAGWarningResponse', description: 'Dag Warning serializer for responses.' },
)

export const DAGWarningCollectionResponseSchema = t.Object(
  {
    dag_warnings: t.Array(DAGWarningResponseSchema, { title: 'Dag Warnings' }),
    total_entries: t.Integer({ maximum: 9007199254740991, title: 'Total Entries' }),
  },
  {
    title: 'DAGWarningCollectionResponse',
    description: 'Dag warning collection serializer for responses.',
  },
)

export const DagBundleResponseSchema = t.Object(
  {
    name: t.String({ title: 'Name' }),
    active: t.Union([t.Boolean(), t.Null()], {
      title: 'Active',
      description: "Whether the bundle is still present in this deployment's configuration.",
    }),
    version: t.Union([t.String(), t.Null()], {
      title: 'Version',
      description:
        'The latest version Airflow has seen for the bundle. Null when the bundle does not support versioning, or when no Dag processor has refreshed it successfully yet.',
    }),
    last_refreshed: t.Union([t.Date(), t.Null()], {
      title: 'Last Refreshed',
      description:
        'When a Dag processor last successfully refreshed the bundle. It advances even when the version did not change, and a failed refresh leaves it untouched.',
    }),
    bundle_url: t.Union([t.String(), t.Null()], {
      title: 'Bundle Url',
      description:
        'A link to view the bundle at ``version``. Null when the bundle has no URL template, when the template needs a version and the bundle has not been refreshed yet, or when the template cannot be rendered.',
    }),
    team_name: t.Union([t.String(), t.Null()], {
      title: 'Team Name',
      description: 'The team owning the bundle, in a multi-team deployment.',
    }),
    import_error_count: t.Integer({
      maximum: 9007199254740991,
      title: 'Import Error Count',
      description:
        'Number of Dag import errors recorded against the bundle. Reading the errors themselves is authorized separately, through ``GET /importErrors``.',
    }),
  },
  { title: 'DagBundleResponse', description: 'Dag bundle serializer for responses.' },
)

export const DagBundleCollectionResponseSchema = t.Object(
  {
    dag_bundles: t.Array(DagBundleResponseSchema, { title: 'Dag Bundles' }),
    total_entries: t.Integer({ maximum: 9007199254740991, title: 'Total Entries' }),
  },
  { title: 'DagBundleCollectionResponse', description: 'Dag bundle collection response.' },
)

export const DagBundleDetailResponseSchema = t.Object(
  {
    name: t.String({ title: 'Name' }),
    active: t.Union([t.Boolean(), t.Null()], {
      title: 'Active',
      description: "Whether the bundle is still present in this deployment's configuration.",
    }),
    version: t.Union([t.String(), t.Null()], {
      title: 'Version',
      description:
        'The latest version Airflow has seen for the bundle. Null when the bundle does not support versioning, or when no Dag processor has refreshed it successfully yet.',
    }),
    last_refreshed: t.Union([t.Date(), t.Null()], {
      title: 'Last Refreshed',
      description:
        'When a Dag processor last successfully refreshed the bundle. It advances even when the version did not change, and a failed refresh leaves it untouched.',
    }),
    bundle_url: t.Union([t.String(), t.Null()], {
      title: 'Bundle Url',
      description:
        'A link to view the bundle at ``version``. Null when the bundle has no URL template, when the template needs a version and the bundle has not been refreshed yet, or when the template cannot be rendered.',
    }),
    team_name: t.Union([t.String(), t.Null()], {
      title: 'Team Name',
      description: 'The team owning the bundle, in a multi-team deployment.',
    }),
    import_error_count: t.Integer({
      maximum: 9007199254740991,
      title: 'Import Error Count',
      description:
        'Number of Dag import errors recorded against the bundle. Reading the errors themselves is authorized separately, through ``GET /importErrors``.',
    }),
    dag_count: t.Integer({
      maximum: 9007199254740991,
      title: 'Dag Count',
      description:
        'Number of live Dags recorded against the bundle, including Dags the caller may not read.',
    }),
  },
  {
    title: 'DagBundleDetailResponse',
    description: 'Dag bundle serializer for the single-bundle response.',
  },
)

export const DagBundleFileResponseSchema = t.Object(
  {
    relative_fileloc: t.String({ title: 'Relative Fileloc' }),
    dag_count: t.Integer({
      maximum: 9007199254740991,
      title: 'Dag Count',
      description: 'Number of live Dags the file defines, including Dags the caller may not read.',
    }),
    last_parsed_time: t.Union([t.Date(), t.Null()], {
      title: 'Last Parsed Time',
      description: 'When the file was last parsed, or null if it has never parsed successfully.',
    }),
    last_parse_duration: t.Union([t.Number(), t.Null()], {
      title: 'Last Parse Duration',
      description: 'How long the last successful parse of the file took, in seconds.',
    }),
    import_error_count: t.Integer({
      maximum: 9007199254740991,
      title: 'Import Error Count',
      description:
        'Number of import errors recorded against the file, which is at most one. Reading the error itself is authorized separately, through ``GET /importErrors``.',
    }),
    can_read_import_error: t.Boolean({
      title: 'Can Read Import Error',
      description:
        "Whether the caller may read the file's import error through ``GET /importErrors``, possibly with its stack trace redacted. Always false when the file has no error.",
    }),
  },
  {
    title: 'DagBundleFileResponse',
    description: 'A file in a Dag bundle, as the Dag processor last saw it.',
  },
)

export const DagBundleFileCollectionResponseSchema = t.Object(
  {
    dag_bundle_files: t.Array(DagBundleFileResponseSchema, { title: 'Dag Bundle Files' }),
    total_entries: t.Integer({ maximum: 9007199254740991, title: 'Total Entries' }),
  },
  { title: 'DagBundleFileCollectionResponse', description: 'Dag bundle file collection response.' },
)

export const DetailedHealthStatusSchema = t.UnionEnum(['healthy', 'degraded', 'down'], {
  title: 'DetailedHealthStatus',
  description: "How much of a component's work has a live instance covering it.",
  default: undefined,
})

export const DagProcessorInstanceInfoResponseSchema = t.Object(
  {
    hostname: t.Union([t.String(), t.Null()], { title: 'Hostname' }),
    latest_dag_processor_heartbeat: t.Union([t.String(), t.Null()], {
      title: 'Latest Dag Processor Heartbeat',
    }),
    bundle_names: t.Union([t.Array(t.String()), t.Null()], { title: 'Bundle Names' }),
  },
  {
    title: 'DagProcessorInstanceInfoResponse',
    description: 'Dag processor instance info serializer for responses.',
  },
)

export const DagProcessorInfoResponseSchema = t.Object(
  {
    status: t.Union([HealthStatusSchema, t.Null()]),
    latest_dag_processor_heartbeat: t.Union([t.String(), t.Null()], {
      title: 'Latest Dag Processor Heartbeat',
    }),
    detailed_status: t.Union([DetailedHealthStatusSchema, t.Null()]),
    instances: t.Optional(
      t.Union([t.Array(DagProcessorInstanceInfoResponseSchema), t.Null()], { title: 'Instances' }),
    ),
  },
  { title: 'DagProcessorInfoResponse', description: 'DagProcessor info serializer for responses.' },
)

export const DagStatsStateResponseSchema = t.Object(
  { state: DagRunStateSchema, count: t.Integer({ maximum: 9007199254740991, title: 'Count' }) },
  { title: 'DagStatsStateResponse', description: 'DagStatsState serializer for responses.' },
)

export const DagStatsResponseSchema = t.Object(
  {
    dag_id: t.String({ title: 'Dag Id' }),
    dag_display_name: t.String({ title: 'Dag Display Name' }),
    stats: t.Array(DagStatsStateResponseSchema, { title: 'Stats' }),
  },
  { title: 'DagStatsResponse', description: 'Dag Stats serializer for responses.' },
)

export const DagStatsCollectionResponseSchema = t.Object(
  {
    dags: t.Array(DagStatsResponseSchema, { title: 'Dags' }),
    total_entries: t.Integer({ maximum: 9007199254740991, title: 'Total Entries' }),
  },
  {
    title: 'DagStatsCollectionResponse',
    description: 'Dag Stats Collection serializer for responses.',
  },
)

export const DagVersionDiffCategorySchema = t.UnionEnum(
  [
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
  ],
  {
    title: 'DagVersionDiffCategory',
    description: 'What part of a Dag a difference belongs to. Mirrors ``DiffCategory``.',
    default: undefined,
  },
)

export const DagVersionDiffOperationSchema = t.UnionEnum(['added', 'removed', 'changed'], {
  title: 'DagVersionDiffOperation',
  description: 'How a difference presents at its path.',
  default: undefined,
})

export const DagVersionDiffImpactSchema = t.UnionEnum(
  ['authorization', 'execution', 'metadata', 'provenance', 'unknown'],
  {
    title: 'DagVersionDiffImpact',
    description: 'What a difference affects. Mirrors ``DiffImpact``.',
    default: undefined,
  },
)

export const DagVersionDiffChangeResponseSchema = t.Object(
  {
    path: t.String({ title: 'Path' }),
    operation: DagVersionDiffOperationSchema,
    category: DagVersionDiffCategorySchema,
    impact: DagVersionDiffImpactSchema,
    occurrence_count: t.Integer({
      maximum: 9007199254740991,
      title: 'Occurrence Count',
      description:
        'How many underlying changes this record stands for. Always 1 when values are disclosed, since each change is then its own record; a redacted record merges every change sharing its path and operation.',
    }),
    before_digest: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Before Digest',
        description:
          'SHA-256 over the canonical JSON of `before_value`. Present only when values are disclosed, and null when the change has no before side.',
      }),
    ),
    after_digest: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'After Digest',
        description:
          'SHA-256 over the canonical JSON of `after_value`. Present only when values are disclosed, and null when the change has no after side.',
      }),
    ),
    before_value: t.Optional(t.Unknown()),
    after_value: t.Optional(t.Unknown()),
  },
  {
    title: 'DagVersionDiffChangeResponse',
    description: 'One structural difference between two stored Dag versions.',
  },
)

export const DagVersionDiffModeSchema = t.UnionEnum(['observed_state', 'unavailable'], {
  title: 'DagVersionDiffMode',
  description: 'Whether a comparison could be made at all.',
  default: undefined,
})

export const DagVersionDiffSerializerVersionsSchema = t.Object(
  {
    base: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Base' }),
    target: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Target' }),
  },
  {
    title: 'DagVersionDiffSerializerVersions',
    description:
      'Which Dag serializer format each compared version was stored under.\n\nUnrelated to ``diff_schema_version``, which versions this payload rather than the\nserialized Dags it describes.',
  },
)

export const DagVersionDiffValuesStatusSchema = t.UnionEnum(['available', 'unavailable'], {
  title: 'DagVersionDiffValuesStatus',
  description: 'Whether values were disclosed. Mirrors ``ValuesStatus``.',
  default: undefined,
})

export const DagVersionDiffResponseSchema = t.Object(
  {
    diff_schema_version: t.Integer({
      maximum: 9007199254740991,
      title: 'Diff Schema Version',
      description: 'Wire format of this payload. Incremented when its shape changes.',
    }),
    base_version_number: t.Integer({ maximum: 9007199254740991, title: 'Base Version Number' }),
    target_version_number: t.Integer({ maximum: 9007199254740991, title: 'Target Version Number' }),
    serializer_versions: DagVersionDiffSerializerVersionsSchema,
    mode: DagVersionDiffModeSchema,
    unavailable_reason: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Unavailable Reason',
        description:
          'Why no comparison could be made. Populated only when `mode` is `unavailable`.',
      }),
    ),
    values_status: DagVersionDiffValuesStatusSchema,
    truncated: t.Boolean({
      title: 'Truncated',
      description:
        'Whether a change at a path not already in `changes` was dropped to stay within `max_changes`. Paths that are absent are absent, not unchanged.',
    }),
    total_changes: t.Integer({
      maximum: 9007199254740991,
      title: 'Total Changes',
      description:
        'Underlying changes across every disclosed path, not the number of records. Exact when `truncated` is false; a lower bound when it is true, because the changes at dropped paths are not counted.',
    }),
    changes: t.Array(DagVersionDiffChangeResponseSchema, { title: 'Changes' }),
  },
  {
    title: 'DagVersionDiffResponse',
    description: 'Observed-state difference between two stored Dag versions.',
  },
)

export const DryRunBackfillResponseSchema = t.Object(
  {
    logical_date: t.Union([t.Date(), t.Null()], { title: 'Logical Date' }),
    partition_key: t.Union([t.String(), t.Null()], { title: 'Partition Key' }),
    partition_date: t.Union([t.Date(), t.Null()], { title: 'Partition Date' }),
  },
  {
    title: 'DryRunBackfillResponse',
    description: 'Backfill serializer for responses in dry-run mode.',
  },
)

export const DryRunBackfillCollectionResponseSchema = t.Object(
  {
    backfills: t.Array(DryRunBackfillResponseSchema, { title: 'Backfills' }),
    total_entries: t.Integer({ maximum: 9007199254740991, title: 'Total Entries' }),
  },
  {
    title: 'DryRunBackfillCollectionResponse',
    description: 'Backfill collection serializer for responses in dry-run mode.',
  },
)

export const EventLogResponseSchema = t.Object(
  {
    event_log_id: t.Integer({ maximum: 9007199254740991, title: 'Event Log Id' }),
    when: t.Date({ title: 'When' }),
    task_instance_id: t.Optional(
      t.Union([t.String({ format: 'uuid' }), t.Null()], { title: 'Task Instance Id' }),
    ),
    dag_id: t.Union([t.String(), t.Null()], { title: 'Dag Id' }),
    task_id: t.Union([t.String(), t.Null()], { title: 'Task Id' }),
    run_id: t.Union([t.String(), t.Null()], { title: 'Run Id' }),
    map_index: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
      title: 'Map Index',
    }),
    try_number: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
      title: 'Try Number',
    }),
    event: t.String({ title: 'Event' }),
    logical_date: t.Union([t.Date(), t.Null()], { title: 'Logical Date' }),
    owner: t.Union([t.String(), t.Null()], { title: 'Owner' }),
    owner_display_name: t.Union([t.String(), t.Null()], { title: 'Owner Display Name' }),
    extra: t.Union([t.String(), t.Null()], { title: 'Extra' }),
    dag_display_name: t.Optional(t.Union([t.String(), t.Null()], { title: 'Dag Display Name' })),
    task_display_name: t.Optional(t.Union([t.String(), t.Null()], { title: 'Task Display Name' })),
    team_name: t.Optional(t.Union([t.String(), t.Null()], { title: 'Team Name' })),
  },
  { title: 'EventLogResponse', description: 'Event Log Response.' },
)

export const EventLogCollectionResponseSchema = t.Object(
  {
    event_logs: t.Array(EventLogResponseSchema, { title: 'Event Logs' }),
    total_entries: t.Integer({
      maximum: 9007199254740991,
      title: 'Total Entries',
      description:
        'Number of matching items. For offset pagination this is the exact total. For cursor pagination it is capped at ``total_entries_limit``; a value equal to that limit means at least that many items match.',
    }),
    total_entries_limit: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        title: 'Total Entries Limit',
        description:
          'Cap applied to ``total_entries`` under cursor pagination. ``null`` for offset pagination, where ``total_entries`` is exact.',
      }),
    ),
    next_cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Next Cursor',
        description:
          'Token pointing to the next page. Populated for cursor pagination, ``null`` when using offset pagination or when there is no next page.',
      }),
    ),
    previous_cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Previous Cursor',
        description:
          'Token pointing to the previous page. Populated for cursor pagination, ``null`` when using offset pagination or when on the first page.',
      }),
    ),
  },
  {
    title: 'EventLogCollectionResponse',
    description: 'Event Log collection response supporting both offset and cursor pagination.',
  },
)

export const HealthCheckResultSchema = t.UnionEnum(['healthy', 'unhealthy', 'unknown'], {
  title: 'HealthCheckResult',
  description:
    'Explicit outcome of a component\'s own last health check.\n\nSeparate from whether the Job row itself is alive: a row can be alive (recent heartbeat) while\nthis stays UNKNOWN because the check hasn\'t completed yet, raised, or was never implemented.\nCollapsing all of that into "no heartbeat means unhealthy" makes a real failure indistinguishable\nfrom "never checked" or "check is hanging", which is why this is a value of its own rather than\nbeing inferred from heartbeat recency.',
  default: undefined,
})

export const ExecutorInstanceInfoResponseSchema = t.Object(
  {
    hostname: t.Union([t.String(), t.Null()], { title: 'Hostname' }),
    executor: t.Union([t.String(), t.Null()], { title: 'Executor' }),
    latest_executor_heartbeat: t.Union([t.String(), t.Null()], {
      title: 'Latest Executor Heartbeat',
    }),
    team_names: t.Array(t.String(), { title: 'Team Names' }),
    health_check_result: t.Union([HealthCheckResultSchema, t.Null()]),
  },
  {
    title: 'ExecutorInstanceInfoResponse',
    description: 'Executor instance info serializer for responses.',
  },
)

export const ExecutorInfoResponseSchema = t.Object(
  {
    status: t.Union([HealthStatusSchema, t.Null()]),
    latest_executor_heartbeat: t.Union([t.String(), t.Null()], {
      title: 'Latest Executor Heartbeat',
    }),
    detailed_status: t.Union([DetailedHealthStatusSchema, t.Null()]),
    instances: t.Optional(
      t.Union([t.Array(ExecutorInstanceInfoResponseSchema), t.Null()], { title: 'Instances' }),
    ),
  },
  { title: 'ExecutorInfoResponse', description: 'Executor info serializer for responses.' },
)

export const ExternalLogUrlResponseSchema = t.Object(
  { url: t.String({ title: 'Url' }) },
  { title: 'ExternalLogUrlResponse', description: 'Response for the external log URL endpoint.' },
)

export const PluginAppliesToResponseSchema = t.Record(t.String(), t.Array(t.String()), {
  title: 'PluginAppliesToResponse',
  description:
    'Serializer for the optional scoping criteria of a UI plugin.\n\nAn open map of dotted field path to the values that path may take -- not a closed set of\ncriteria. ``{"state": ["failed"], "dag.tags.name": ["ml"]}`` scopes to failed entities of\nml-tagged Dags. An unqualified path is rooted at the entity the ``destination`` is about;\na path may instead name a related record (``dag``, ``dag_run``, ``task``, ``task_instance``)\nas its first segment. Matching is equality against the listed values, OR within a path and\nAND across paths, and is evaluated client-side.',
})

export const ExternalViewResponseSchema = t.Object(
  {
    name: t.String({ title: 'Name' }),
    icon: t.Optional(t.Union([t.String(), t.Null()], { title: 'Icon' })),
    icon_dark_mode: t.Optional(t.Union([t.String(), t.Null()], { title: 'Icon Dark Mode' })),
    url_route: t.Optional(t.Union([t.String(), t.Null()], { title: 'Url Route' })),
    category: t.Optional(t.Union([t.String(), t.Null()], { title: 'Category' })),
    nav_top_level: t.Optional(
      t.Union([t.Boolean(), t.Null()], { title: 'Nav Top Level', default: false }),
    ),
    applies_to: t.Optional(t.Union([PluginAppliesToResponseSchema, t.Null()])),
    show_icon_with_label: t.Optional(
      t.Union([t.Boolean(), t.Null()], { title: 'Show Icon With Label', default: false }),
    ),
    href: t.String({ title: 'Href' }),
    destination: t.Optional(
      t.UnionEnum(['nav', 'dag', 'dag_run', 'task', 'task_instance', 'asset', 'base'], {
        title: 'Destination',
        default: 'nav',
      }),
    ),
  },
  { title: 'ExternalViewResponse', description: 'Serializer for External View Plugin responses.' },
)

export const ExtraLinkCollectionResponseSchema = t.Object(
  {
    extra_links: t.Record(t.String(), t.Union([t.String(), t.Null()]), { title: 'Extra Links' }),
    total_entries: t.Integer({ maximum: 9007199254740991, title: 'Total Entries' }),
  },
  { title: 'ExtraLinkCollectionResponse', description: 'Extra Links Response.' },
)

export const FastAPIAppResponseSchema = t.Object(
  {
    app: t.String({ title: 'App' }),
    url_prefix: t.String({ title: 'Url Prefix' }),
    name: t.String({ title: 'Name' }),
  },
  { title: 'FastAPIAppResponse', description: 'Serializer for Plugin FastAPI App responses.' },
)

export const FastAPIRootMiddlewareResponseSchema = t.Object(
  { middleware: t.String({ title: 'Middleware' }), name: t.String({ title: 'Name' }) },
  {
    title: 'FastAPIRootMiddlewareResponse',
    description: 'Serializer for Plugin FastAPI root middleware responses.',
  },
)

export const HITLUserSchema = t.Object(
  { id: t.String({ title: 'Id' }), name: t.String({ title: 'Name' }) },
  { title: 'HITLUser', description: 'Schema for a Human-in-the-loop users.' },
)

export const HITLDetailSchema = t.Object(
  {
    options: t.Array(t.String(), { minItems: 1, title: 'Options' }),
    subject: t.String({ title: 'Subject' }),
    body: t.Optional(t.Union([t.String(), t.Null()], { title: 'Body' })),
    defaults: t.Optional(t.Union([t.Array(t.String()), t.Null()], { title: 'Defaults' })),
    multiple: t.Optional(t.Boolean({ title: 'Multiple', default: false })),
    params: t.Optional(t.Object({}, { title: 'Params' })),
    assigned_users: t.Optional(t.Array(HITLUserSchema, { title: 'Assigned Users' })),
    created_at: t.Date({ title: 'Created At' }),
    responded_by_user: t.Optional(t.Union([HITLUserSchema, t.Null()])),
    responded_at: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Responded At' })),
    chosen_options: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], { title: 'Chosen Options' }),
    ),
    params_input: t.Optional(t.Object({}, { title: 'Params Input' })),
    response_received: t.Optional(t.Boolean({ title: 'Response Received', default: false })),
    task_instance: TaskInstanceResponseSchema,
  },
  { title: 'HITLDetail', description: 'Schema for Human-in-the-loop detail.' },
)

export const HITLDetailCollectionSchema = t.Object(
  {
    hitl_details: t.Array(HITLDetailSchema, { title: 'Hitl Details' }),
    total_entries: t.Integer({ maximum: 9007199254740991, title: 'Total Entries' }),
  },
  {
    title: 'HITLDetailCollection',
    description: 'Schema for a collection of Human-in-the-loop details.',
  },
)

export const TaskInstanceHistoryResponseSchema = t.Object(
  {
    id: t.String({ format: 'uuid', title: 'Id' }),
    task_id: t.String({ title: 'Task Id' }),
    dag_id: t.String({ title: 'Dag Id' }),
    dag_run_id: t.String({ title: 'Dag Run Id' }),
    map_index: t.Integer({ maximum: 9007199254740991, title: 'Map Index' }),
    region_id: t.Optional(t.String({ format: 'uuid', title: 'Region Id' })),
    region_index: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Region Index' })),
    loop_iteration: t.Optional(t.Union([LoopIterationResponseSchema, t.Null()])),
    start_date: t.Union([t.Date(), t.Null()], { title: 'Start Date' }),
    end_date: t.Union([t.Date(), t.Null()], { title: 'End Date' }),
    duration: t.Union([t.Number(), t.Null()], { title: 'Duration' }),
    state: t.Union([TaskInstanceStateSchema, t.Null()]),
    try_number: t.Integer({ maximum: 9007199254740991, title: 'Try Number' }),
    max_tries: t.Integer({ maximum: 9007199254740991, title: 'Max Tries' }),
    task_display_name: t.String({ title: 'Task Display Name' }),
    dag_display_name: t.String({ title: 'Dag Display Name' }),
    hostname: t.Union([t.String(), t.Null()], { title: 'Hostname' }),
    unixname: t.Union([t.String(), t.Null()], { title: 'Unixname' }),
    pool: t.String({ title: 'Pool' }),
    pool_slots: t.Integer({ maximum: 9007199254740991, title: 'Pool Slots' }),
    queue: t.Union([t.String(), t.Null()], { title: 'Queue' }),
    priority_weight: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
      title: 'Priority Weight',
    }),
    operator: t.Union([t.String(), t.Null()], { title: 'Operator' }),
    operator_name: t.Union([t.String(), t.Null()], { title: 'Operator Name' }),
    queued_when: t.Union([t.Date(), t.Null()], { title: 'Queued When' }),
    scheduled_when: t.Union([t.Date(), t.Null()], { title: 'Scheduled When' }),
    pid: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Pid' }),
    executor: t.Union([t.String(), t.Null()], { title: 'Executor' }),
    executor_config: t.String({ title: 'Executor Config' }),
    dag_version: t.Union([DagVersionResponseSchema, t.Null()]),
    note: t.Optional(t.Union([t.String(), t.Null()], { title: 'Note' })),
    state_reason: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'State Reason',
        description: 'The reason this try ended, as recorded by a retry policy.',
      }),
    ),
    retry_at: t.Optional(
      t.Union([t.Date(), t.Null()], {
        title: 'Retry At',
        description:
          'When a task instance waiting to be retried becomes due. Only set in the up_for_retry state.',
      }),
    ),
  },
  {
    title: 'TaskInstanceHistoryResponse',
    description: 'TaskInstanceHistory serializer for responses.',
  },
)

export const HITLDetailHistorySchema = t.Object(
  {
    options: t.Array(t.String(), { minItems: 1, title: 'Options' }),
    subject: t.String({ title: 'Subject' }),
    body: t.Optional(t.Union([t.String(), t.Null()], { title: 'Body' })),
    defaults: t.Optional(t.Union([t.Array(t.String()), t.Null()], { title: 'Defaults' })),
    multiple: t.Optional(t.Boolean({ title: 'Multiple', default: false })),
    params: t.Optional(t.Object({}, { title: 'Params' })),
    assigned_users: t.Optional(t.Array(HITLUserSchema, { title: 'Assigned Users' })),
    created_at: t.Date({ title: 'Created At' }),
    responded_by_user: t.Optional(t.Union([HITLUserSchema, t.Null()])),
    responded_at: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Responded At' })),
    chosen_options: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], { title: 'Chosen Options' }),
    ),
    params_input: t.Optional(t.Object({}, { title: 'Params Input' })),
    response_received: t.Optional(t.Boolean({ title: 'Response Received', default: false })),
    task_instance: TaskInstanceHistoryResponseSchema,
  },
  { title: 'HITLDetailHistory', description: 'Schema for Human-in-the-loop detail history.' },
)

export const HITLDetailResponseSchema = t.Object(
  {
    responded_by: HITLUserSchema,
    responded_at: t.Date({ title: 'Responded At' }),
    chosen_options: t.Array(t.String(), { minItems: 1, title: 'Chosen Options' }),
    params_input: t.Optional(t.Object({}, { title: 'Params Input' })),
  },
  { title: 'HITLDetailResponse', description: 'Response of updating a Human-in-the-loop detail.' },
)

export const HTTPExceptionResponseSchema = t.Object(
  { detail: t.Union([t.String(), t.Object({})], { title: 'Detail' }) },
  { title: 'HTTPExceptionResponse', description: 'HTTPException Model used for error response.' },
)

export const ValidationErrorSchema = t.Object(
  {
    loc: t.Array(t.Union([t.String(), t.Integer({ maximum: 9007199254740991 })]), {
      title: 'Location',
    }),
    msg: t.String({ title: 'Message' }),
    type: t.String({ title: 'Error Type' }),
    input: t.Optional(t.Unknown()),
    ctx: t.Optional(t.Object({}, { title: 'Context' })),
  },
  { title: 'ValidationError' },
)

export const HTTPValidationErrorSchema = t.Object(
  { detail: t.Optional(t.Array(ValidationErrorSchema, { title: 'Detail' })) },
  { title: 'HTTPValidationError' },
)

export const SchedulerInstanceInfoResponseSchema = t.Object(
  {
    hostname: t.Union([t.String(), t.Null()], { title: 'Hostname' }),
    latest_scheduler_heartbeat: t.Union([t.String(), t.Null()], {
      title: 'Latest Scheduler Heartbeat',
    }),
  },
  {
    title: 'SchedulerInstanceInfoResponse',
    description: 'Scheduler instance info serializer for responses.',
  },
)

export const SchedulerInfoResponseSchema = t.Object(
  {
    status: t.Union([HealthStatusSchema, t.Null()]),
    latest_scheduler_heartbeat: t.Union([t.String(), t.Null()], {
      title: 'Latest Scheduler Heartbeat',
    }),
    detailed_status: t.Union([DetailedHealthStatusSchema, t.Null()]),
    instances: t.Optional(
      t.Union([t.Array(SchedulerInstanceInfoResponseSchema), t.Null()], { title: 'Instances' }),
    ),
  },
  { title: 'SchedulerInfoResponse', description: 'Scheduler info serializer for responses.' },
)

export const TriggererInstanceInfoResponseSchema = t.Object(
  {
    hostname: t.Union([t.String(), t.Null()], { title: 'Hostname' }),
    latest_triggerer_heartbeat: t.Union([t.String(), t.Null()], {
      title: 'Latest Triggerer Heartbeat',
    }),
    team_names: t.Array(t.String(), { title: 'Team Names' }),
  },
  {
    title: 'TriggererInstanceInfoResponse',
    description: 'Triggerer instance info serializer for responses.',
  },
)

export const TriggererInfoResponseSchema = t.Object(
  {
    status: t.Union([HealthStatusSchema, t.Null()]),
    latest_triggerer_heartbeat: t.Union([t.String(), t.Null()], {
      title: 'Latest Triggerer Heartbeat',
    }),
    detailed_status: t.Union([DetailedHealthStatusSchema, t.Null()]),
    instances: t.Optional(
      t.Union([t.Array(TriggererInstanceInfoResponseSchema), t.Null()], { title: 'Instances' }),
    ),
  },
  { title: 'TriggererInfoResponse', description: 'Triggerer info serializer for responses.' },
)

export const HealthInfoResponseSchema = t.Object(
  {
    metadatabase: BaseInfoResponseSchema,
    scheduler: SchedulerInfoResponseSchema,
    triggerer: TriggererInfoResponseSchema,
    dag_processor: t.Optional(t.Union([DagProcessorInfoResponseSchema, t.Null()])),
    executor: t.Optional(t.Union([ExecutorInfoResponseSchema, t.Null()])),
  },
  { title: 'HealthInfoResponse', description: 'Health serializer for responses.' },
)

export const ImportErrorResponseSchema = t.Object(
  {
    import_error_id: t.Integer({ maximum: 9007199254740991, title: 'Import Error Id' }),
    timestamp: t.Date({ title: 'Timestamp' }),
    filename: t.String({ title: 'Filename' }),
    source_reference: t.Union([t.String(), t.Null()], { title: 'Source Reference' }),
    bundle_name: t.Union([t.String(), t.Null()], { title: 'Bundle Name' }),
    stack_trace: t.String({ title: 'Stack Trace' }),
    file_token: t.Readonly(
      t.String({
        title: 'File Token',
        description: 'Return a signed token identifying the file, used to request its reparse.',
        readOnly: true,
      }),
    ),
  },
  { title: 'ImportErrorResponse', description: 'Import Error Response.' },
)

export const ImportErrorCollectionResponseSchema = t.Object(
  {
    import_errors: t.Array(ImportErrorResponseSchema, { title: 'Import Errors' }),
    total_entries: t.Integer({ maximum: 9007199254740991, title: 'Total Entries' }),
  },
  { title: 'ImportErrorCollectionResponse', description: 'Import Error Collection Response.' },
)

export const JobCollectionResponseSchema = t.Object(
  {
    jobs: t.Array(JobResponseSchema, { title: 'Jobs' }),
    total_entries: t.Integer({ maximum: 9007199254740991, title: 'Total Entries' }),
  },
  { title: 'JobCollectionResponse', description: 'Job Collection Response.' },
)

export const MaterializeAssetBodySchema = t.Object(
  {
    dag_run_id: t.Optional(t.Union([t.String(), t.Null()], { title: 'Dag Run Id' })),
    data_interval_start: t.Optional(
      t.Union([t.Date(), t.Null()], { title: 'Data Interval Start' }),
    ),
    data_interval_end: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Data Interval End' })),
    logical_date: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Logical Date' })),
    run_after: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Run After' })),
    conf: t.Optional(t.Union([t.Object({}), t.Null()], { title: 'Conf' })),
    note: t.Optional(t.Union([t.String(), t.Null()], { title: 'Note' })),
    partition_key: t.Optional(t.Union([t.String(), t.Null()], { title: 'Partition Key' })),
    bundle_version: t.Optional(t.Union([t.String(), t.Null()], { title: 'Bundle Version' })),
    drain_dag: t.Optional(
      t.Boolean({
        title: 'Drain Dag',
        description:
          'Drain the Dag together with this run. Draining changes the whole Dag: unfinished runs can start or resume except those held by paused backfills. No scheduled runs are created, and the Dag pauses once all unfinished runs finish. Paused backfills must be resumed for draining to complete. Requires the same permission as pausing the Dag.',
        default: false,
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'MaterializeAssetBody',
    description: 'Materialize asset request.',
  },
)

export const PatchTaskInstanceBodySchema = t.Object(
  {
    new_state: t.Optional(t.Union([TaskInstanceStateSchema, t.Null()])),
    region_id: t.Optional(
      t.Union([t.String({ format: 'uuid' }), t.Null()], { title: 'Region Id' }),
    ),
    region_index: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Region Index' }),
    ),
    note: t.Optional(t.Union([t.String({ maxLength: 1000 }), t.Null()], { title: 'Note' })),
    include_upstream: t.Optional(t.Boolean({ title: 'Include Upstream', default: false })),
    include_downstream: t.Optional(t.Boolean({ title: 'Include Downstream', default: false })),
    include_future: t.Optional(t.Boolean({ title: 'Include Future', default: false })),
    include_past: t.Optional(t.Boolean({ title: 'Include Past', default: false })),
  },
  {
    additionalProperties: false,
    title: 'PatchTaskInstanceBody',
    description: 'Request body for patching task instance state.',
  },
)

export const ReactAppResponseSchema = t.Object(
  {
    name: t.String({ title: 'Name' }),
    icon: t.Optional(t.Union([t.String(), t.Null()], { title: 'Icon' })),
    icon_dark_mode: t.Optional(t.Union([t.String(), t.Null()], { title: 'Icon Dark Mode' })),
    url_route: t.Optional(t.Union([t.String(), t.Null()], { title: 'Url Route' })),
    category: t.Optional(t.Union([t.String(), t.Null()], { title: 'Category' })),
    nav_top_level: t.Optional(
      t.Union([t.Boolean(), t.Null()], { title: 'Nav Top Level', default: false }),
    ),
    applies_to: t.Optional(t.Union([PluginAppliesToResponseSchema, t.Null()])),
    show_icon_with_label: t.Optional(
      t.Union([t.Boolean(), t.Null()], { title: 'Show Icon With Label', default: false }),
    ),
    bundle_url: t.String({ title: 'Bundle Url' }),
    destination: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { title: 'Destination', default: 'nav' },
      ),
    ),
  },
  { title: 'ReactAppResponse', description: 'Serializer for React App Plugin responses.' },
)

export const PluginLinkActionResponseSchema = t.Object(
  {
    name: t.String({ title: 'Name' }),
    destination: t.UnionEnum(['dag', 'dag_run', 'task_instance'], {
      title: 'Destination',
      default: undefined,
    }),
    icon: t.Optional(t.Union([t.String(), t.Null()], { title: 'Icon' })),
    icon_dark_mode: t.Optional(t.Union([t.String(), t.Null()], { title: 'Icon Dark Mode' })),
    applies_to: t.Optional(t.Union([PluginAppliesToResponseSchema, t.Null()])),
    action_type: t.Literal('link', { title: 'Action Type' }),
    href: t.String({ title: 'Href' }),
  },
  {
    title: 'PluginLinkActionResponse',
    description: 'Serializer for a UI action that opens a URL.',
  },
)

export const PluginReactActionResponseSchema = t.Object(
  {
    name: t.String({ title: 'Name' }),
    destination: t.UnionEnum(['dag', 'dag_run', 'task_instance'], {
      title: 'Destination',
      default: undefined,
    }),
    icon: t.Optional(t.Union([t.String(), t.Null()], { title: 'Icon' })),
    icon_dark_mode: t.Optional(t.Union([t.String(), t.Null()], { title: 'Icon Dark Mode' })),
    applies_to: t.Optional(t.Union([PluginAppliesToResponseSchema, t.Null()])),
    action_type: t.Literal('react', { title: 'Action Type' }),
    bundle_url: t.String({ title: 'Bundle Url' }),
  },
  {
    title: 'PluginReactActionResponse',
    description: 'Serializer for a UI action that mounts a React component behind a button.',
  },
)

export const PluginResponseSchema = t.Object(
  {
    name: t.String({ title: 'Name' }),
    team_name: t.Optional(t.Union([t.String(), t.Null()], { title: 'Team Name' })),
    macros: t.Array(t.String(), { title: 'Macros' }),
    flask_blueprints: t.Array(t.String(), { title: 'Flask Blueprints' }),
    fastapi_apps: t.Array(FastAPIAppResponseSchema, { title: 'Fastapi Apps' }),
    fastapi_root_middlewares: t.Array(FastAPIRootMiddlewareResponseSchema, {
      title: 'Fastapi Root Middlewares',
    }),
    external_views: t.Array(ExternalViewResponseSchema, {
      title: 'External Views',
      description:
        "Aggregate all external views. Both 'external_views' and 'appbuilder_menu_items' are included here.",
    }),
    react_apps: t.Array(ReactAppResponseSchema, { title: 'React Apps' }),
    ui_actions: t.Optional(
      t.Array(t.Union([PluginLinkActionResponseSchema, PluginReactActionResponseSchema]), {
        title: 'Ui Actions',
        description:
          'User-defined actions rendered on Dag, Dag Run, and Task Instance table rows and header cards.',
      }),
    ),
    appbuilder_views: t.Array(AppBuilderViewResponseSchema, { title: 'Appbuilder Views' }),
    appbuilder_menu_items: t.Array(AppBuilderMenuItemResponseSchema, {
      title: 'Appbuilder Menu Items',
      deprecated: true,
    }),
    global_operator_extra_links: t.Array(t.String(), { title: 'Global Operator Extra Links' }),
    operator_extra_links: t.Array(t.String(), { title: 'Operator Extra Links' }),
    source: t.String({ title: 'Source' }),
    listeners: t.Array(t.String(), { title: 'Listeners' }),
    timetables: t.Array(t.String(), { title: 'Timetables' }),
  },
  { title: 'PluginResponse', description: 'Plugin serializer.' },
)

export const PluginCollectionResponseSchema = t.Object(
  {
    plugins: t.Array(PluginResponseSchema, { title: 'Plugins' }),
    total_entries: t.Integer({ maximum: 9007199254740991, title: 'Total Entries' }),
  },
  { title: 'PluginCollectionResponse', description: 'Plugin Collection serializer.' },
)

export const PluginImportErrorResponseSchema = t.Object(
  { source: t.String({ title: 'Source' }), error: t.String({ title: 'Error' }) },
  {
    title: 'PluginImportErrorResponse',
    description: 'Plugin Import Error serializer for responses.',
  },
)

export const PluginImportErrorCollectionResponseSchema = t.Object(
  {
    import_errors: t.Array(PluginImportErrorResponseSchema, { title: 'Import Errors' }),
    total_entries: t.Integer({ maximum: 9007199254740991, title: 'Total Entries' }),
  },
  {
    title: 'PluginImportErrorCollectionResponse',
    description: 'Plugin Import Error Collection serializer.',
  },
)

export const PoolResponseSchema = t.Object(
  {
    name: t.String({ title: 'Name' }),
    slots: t.Integer({
      minimum: -1,
      maximum: 9007199254740991,
      title: 'Slots',
      description: 'Number of slots. Use -1 for unlimited.',
    }),
    description: t.Optional(t.Union([t.String(), t.Null()], { title: 'Description' })),
    include_deferred: t.Boolean({ title: 'Include Deferred' }),
    occupied_slots: t.Integer({ maximum: 9007199254740991, title: 'Occupied Slots' }),
    running_slots: t.Integer({ maximum: 9007199254740991, title: 'Running Slots' }),
    queued_slots: t.Integer({ maximum: 9007199254740991, title: 'Queued Slots' }),
    scheduled_slots: t.Integer({ maximum: 9007199254740991, title: 'Scheduled Slots' }),
    open_slots: t.Integer({ maximum: 9007199254740991, title: 'Open Slots' }),
    deferred_slots: t.Integer({ maximum: 9007199254740991, title: 'Deferred Slots' }),
    team_name: t.Union([t.String(), t.Null()], { title: 'Team Name' }),
  },
  { title: 'PoolResponse', description: 'Pool serializer for responses.' },
)

export const PoolCollectionResponseSchema = t.Object(
  {
    pools: t.Array(PoolResponseSchema, { title: 'Pools' }),
    total_entries: t.Integer({ maximum: 9007199254740991, title: 'Total Entries' }),
  },
  { title: 'PoolCollectionResponse', description: 'Pool Collection serializer for responses.' },
)

export const PoolPatchBodySchema = t.Object(
  {
    pool: t.Optional(t.Union([t.String(), t.Null()], { title: 'Pool' })),
    slots: t.Optional(
      t.Union(
        [
          t.Integer({
            minimum: -1,
            maximum: 9007199254740991,
            description: 'Number of slots. Use -1 for unlimited.',
          }),
          t.Null(),
        ],
        { title: 'Slots' },
      ),
    ),
    description: t.Optional(t.Union([t.String(), t.Null()], { title: 'Description' })),
    include_deferred: t.Optional(t.Union([t.Boolean(), t.Null()], { title: 'Include Deferred' })),
    team_name: t.Optional(t.Union([t.String({ maxLength: 50 }), t.Null()], { title: 'Team Name' })),
  },
  {
    additionalProperties: false,
    title: 'PoolPatchBody',
    description: 'Pool serializer for patch bodies.',
  },
)

export const ProviderAssetUriInfoSchema = t.Object(
  {
    schemes: t.Array(t.String(), { title: 'Schemes' }),
    handler: t.Optional(t.Union([t.String(), t.Null()], { title: 'Handler' })),
    factory: t.Optional(t.Union([t.String(), t.Null()], { title: 'Factory' })),
    to_openlineage_converter: t.Optional(
      t.Union([t.String(), t.Null()], { title: 'To Openlineage Converter' }),
    ),
  },
  {
    title: 'ProviderAssetUriInfo',
    description: 'Asset URI scheme handling provided by a provider.',
  },
)

export const ProviderResponseSchema = t.Object(
  {
    package_name: t.String({ title: 'Package Name' }),
    description: t.String({ title: 'Description' }),
    version: t.String({ title: 'Version' }),
    documentation_url: t.Union([t.String(), t.Null()], { title: 'Documentation Url' }),
  },
  { title: 'ProviderResponse', description: 'Provider serializer for responses.' },
)

export const ProviderCollectionResponseSchema = t.Object(
  {
    providers: t.Array(ProviderResponseSchema, { title: 'Providers' }),
    total_entries: t.Integer({ maximum: 9007199254740991, title: 'Total Entries' }),
  },
  {
    title: 'ProviderCollectionResponse',
    description: 'Provider Collection serializer for responses.',
  },
)

export const ProviderConfigOptionInfoSchema = t.Object(
  {
    description: t.Optional(t.Union([t.String(), t.Null()], { title: 'Description' })),
    version_added: t.Optional(t.Union([t.String(), t.Null()], { title: 'Version Added' })),
    type: t.Optional(t.Union([t.String(), t.Null()], { title: 'Type' })),
    example: t.Optional(
      t.Union([t.String(), t.Integer({ maximum: 9007199254740991 }), t.Number(), t.Null()], {
        title: 'Example',
      }),
    ),
    default: t.Optional(
      t.Union([t.String(), t.Integer({ maximum: 9007199254740991 }), t.Number(), t.Null()], {
        title: 'Default',
      }),
    ),
    sensitive: t.Optional(t.Union([t.Boolean(), t.Null()], { title: 'Sensitive' })),
    is_template: t.Optional(t.Union([t.Boolean(), t.Null()], { title: 'Is Template' })),
    see_also: t.Optional(t.Union([t.String(), t.Null()], { title: 'See Also' })),
  },
  {
    title: 'ProviderConfigOptionInfo',
    description: 'Configuration option contributed by a provider.',
  },
)

export const ProviderConfigSectionInfoSchema = t.Object(
  {
    description: t.Optional(t.Union([t.String(), t.Null()], { title: 'Description' })),
    options: t.Optional(t.Record(t.String(), ProviderConfigOptionInfoSchema, { title: 'Options' })),
  },
  {
    title: 'ProviderConfigSectionInfo',
    description: 'Configuration section contributed by a provider.',
  },
)

export const ProviderConnectionFieldInfoSchema = t.Object(
  {
    label: t.String({ title: 'Label' }),
    description: t.Optional(t.Union([t.String(), t.Null()], { title: 'Description' })),
    schema: t.Object({}, { title: 'Schema' }),
  },
  {
    title: 'ProviderConnectionFieldInfo',
    description: 'Custom connection field a connection type stores in ``Connection.extra``.',
  },
)

export const ProviderConnectionUiFieldBehaviourInfoSchema = t.Object(
  {
    hidden_fields: t.Optional(t.Union([t.Array(t.String()), t.Null()], { title: 'Hidden Fields' })),
    relabeling: t.Optional(
      t.Union([t.Record(t.String(), t.String()), t.Null()], { title: 'Relabeling' }),
    ),
    placeholders: t.Optional(
      t.Union([t.Record(t.String(), t.String()), t.Null()], { title: 'Placeholders' }),
    ),
  },
  {
    title: 'ProviderConnectionUiFieldBehaviourInfo',
    description: 'Customizations a connection type applies to the standard connection form fields.',
  },
)

export const ProviderConnectionTypeInfoSchema = t.Object(
  {
    connection_type: t.String({ title: 'Connection Type' }),
    hook_class_name: t.String({ title: 'Hook Class Name' }),
    hook_name: t.Optional(t.Union([t.String(), t.Null()], { title: 'Hook Name' })),
    ui_field_behaviour: t.Optional(
      t.Union([ProviderConnectionUiFieldBehaviourInfoSchema, t.Null()]),
    ),
    conn_fields: t.Optional(
      t.Union([t.Record(t.String(), ProviderConnectionFieldInfoSchema), t.Null()], {
        title: 'Conn Fields',
      }),
    ),
    external_services: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], { title: 'External Services' }),
    ),
  },
  { title: 'ProviderConnectionTypeInfo', description: 'Connection type provided by a provider.' },
)

export const ProviderIntegrationInfoSchema = t.Object(
  {
    integration_name: t.String({ title: 'Integration Name' }),
    external_doc_url: t.Optional(t.Union([t.String(), t.Null()], { title: 'External Doc Url' })),
    how_to_guide: t.Optional(t.Union([t.Array(t.String()), t.Null()], { title: 'How To Guide' })),
    logo: t.Optional(t.Union([t.String(), t.Null()], { title: 'Logo' })),
    tags: t.Optional(t.Union([t.Array(t.String()), t.Null()], { title: 'Tags' })),
  },
  { title: 'ProviderIntegrationInfo', description: 'Integration provided by a provider.' },
)

export const ProviderIntegrationModulesInfoSchema = t.Object(
  {
    integration_name: t.String({ title: 'Integration Name' }),
    python_modules: t.Array(t.String(), { title: 'Python Modules' }),
  },
  {
    title: 'ProviderIntegrationModulesInfo',
    description: 'Python modules an integration contributes for one kind of functionality.',
  },
)

export const ProviderDialectInfoSchema = t.Object(
  {
    dialect_type: t.Optional(t.Union([t.String(), t.Null()], { title: 'Dialect Type' })),
    dialect_class_name: t.Optional(
      t.Union([t.String(), t.Null()], { title: 'Dialect Class Name' }),
    ),
  },
  { title: 'ProviderDialectInfo', description: 'SQL dialect provided by a provider.' },
)

export const ProviderObjectStorageProviderInfoSchema = t.Object(
  {
    storage_type: t.Optional(t.Union([t.String(), t.Null()], { title: 'Storage Type' })),
    provider_class_name: t.Optional(
      t.Union([t.String(), t.Null()], { title: 'Provider Class Name' }),
    ),
  },
  {
    title: 'ProviderObjectStorageProviderInfo',
    description: 'DataFusion object storage provider provided by a provider.',
  },
)

export const ProviderTransferInfoSchema = t.Object(
  {
    source_integration_name: t.String({ title: 'Source Integration Name' }),
    target_integration_name: t.String({ title: 'Target Integration Name' }),
    python_module: t.String({ title: 'Python Module' }),
    how_to_guide: t.Optional(t.Union([t.String(), t.Null()], { title: 'How To Guide' })),
  },
  { title: 'ProviderTransferInfo', description: 'Transfer operator provided by a provider.' },
)

export const ProviderRemoteLoggingInfoSchema = t.Object(
  { classpath: t.String({ title: 'Classpath' }), scheme: t.String({ title: 'Scheme' }) },
  {
    title: 'ProviderRemoteLoggingInfo',
    description: 'Remote logging IO handler provided by a provider.',
  },
)

export const ProviderTaskDecoratorInfoSchema = t.Object(
  {
    name: t.Optional(t.Union([t.String(), t.Null()], { title: 'Name' })),
    class_name: t.Optional(t.Union([t.String(), t.Null()], { title: 'Class Name' })),
  },
  { title: 'ProviderTaskDecoratorInfo', description: 'TaskFlow decorator provided by a provider.' },
)

export const ProviderPluginInfoSchema = t.Object(
  {
    name: t.Optional(t.Union([t.String(), t.Null()], { title: 'Name' })),
    plugin_class: t.Optional(t.Union([t.String(), t.Null()], { title: 'Plugin Class' })),
  },
  { title: 'ProviderPluginInfo', description: 'Plugin provided by a provider.' },
)

export const ProviderInfoResponseSchema = t.Object(
  {
    package_name: t.Optional(t.Union([t.String(), t.Null()], { title: 'Package Name' })),
    name: t.Optional(t.Union([t.String(), t.Null()], { title: 'Name' })),
    description: t.Optional(t.Union([t.String(), t.Null()], { title: 'Description' })),
    documentation_url: t.Optional(t.Union([t.String(), t.Null()], { title: 'Documentation Url' })),
    filesystems: t.Optional(t.Union([t.Array(t.String()), t.Null()], { title: 'Filesystems' })),
    integrations: t.Optional(
      t.Union([t.Array(ProviderIntegrationInfoSchema), t.Null()], { title: 'Integrations' }),
    ),
    operators: t.Optional(
      t.Union([t.Array(ProviderIntegrationModulesInfoSchema), t.Null()], { title: 'Operators' }),
    ),
    sensors: t.Optional(
      t.Union([t.Array(ProviderIntegrationModulesInfoSchema), t.Null()], { title: 'Sensors' }),
    ),
    hooks: t.Optional(
      t.Union([t.Array(ProviderIntegrationModulesInfoSchema), t.Null()], { title: 'Hooks' }),
    ),
    triggers: t.Optional(
      t.Union([t.Array(ProviderIntegrationModulesInfoSchema), t.Null()], { title: 'Triggers' }),
    ),
    bundles: t.Optional(
      t.Union([t.Array(ProviderIntegrationModulesInfoSchema), t.Null()], { title: 'Bundles' }),
    ),
    asset_uris: t.Optional(
      t.Union([t.Array(ProviderAssetUriInfoSchema), t.Null()], { title: 'Asset Uris' }),
    ),
    dialects: t.Optional(
      t.Union([t.Array(ProviderDialectInfoSchema), t.Null()], { title: 'Dialects' }),
    ),
    object_storage_providers: t.Optional(
      t.Union([t.Array(ProviderObjectStorageProviderInfoSchema), t.Null()], {
        title: 'Object Storage Providers',
      }),
    ),
    transfers: t.Optional(
      t.Union([t.Array(ProviderTransferInfoSchema), t.Null()], { title: 'Transfers' }),
    ),
    connection_types: t.Optional(
      t.Union([t.Array(ProviderConnectionTypeInfoSchema), t.Null()], { title: 'Connection Types' }),
    ),
    extra_links: t.Optional(t.Union([t.Array(t.String()), t.Null()], { title: 'Extra Links' })),
    secrets_backends: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], { title: 'Secrets Backends' }),
    ),
    email_backends: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], { title: 'Email Backends' }),
    ),
    logging: t.Optional(t.Union([t.Array(t.String()), t.Null()], { title: 'Logging' })),
    remote_logging: t.Optional(
      t.Union([t.Array(ProviderRemoteLoggingInfoSchema), t.Null()], { title: 'Remote Logging' }),
    ),
    auth_backends: t.Optional(t.Union([t.Array(t.String()), t.Null()], { title: 'Auth Backends' })),
    auth_managers: t.Optional(t.Union([t.Array(t.String()), t.Null()], { title: 'Auth Managers' })),
    notifications: t.Optional(t.Union([t.Array(t.String()), t.Null()], { title: 'Notifications' })),
    executors: t.Optional(t.Union([t.Array(t.String()), t.Null()], { title: 'Executors' })),
    db_managers: t.Optional(t.Union([t.Array(t.String()), t.Null()], { title: 'Db Managers' })),
    cli: t.Optional(t.Union([t.Array(t.String()), t.Null()], { title: 'Cli' })),
    config: t.Optional(
      t.Union([t.Record(t.String(), ProviderConfigSectionInfoSchema), t.Null()], {
        title: 'Config',
      }),
    ),
    task_decorators: t.Optional(
      t.Union([t.Array(ProviderTaskDecoratorInfoSchema), t.Null()], { title: 'Task Decorators' }),
    ),
    plugins: t.Optional(
      t.Union([t.Array(ProviderPluginInfoSchema), t.Null()], { title: 'Plugins' }),
    ),
    queues: t.Optional(t.Union([t.Array(t.String()), t.Null()], { title: 'Queues' })),
  },
  {
    title: 'ProviderInfoResponse',
    description: 'Typed provider metadata (from ``provider.yaml``) exposed by the API.',
  },
)

export const ProviderDetailsResponseSchema = t.Object(
  {
    package_name: t.String({ title: 'Package Name' }),
    description: t.String({ title: 'Description' }),
    version: t.String({ title: 'Version' }),
    documentation_url: t.Union([t.String(), t.Null()], { title: 'Documentation Url' }),
    provider_info: ProviderInfoResponseSchema,
  },
  { title: 'ProviderDetailsResponse', description: 'Detailed provider serializer for responses.' },
)

export const QueuedEventResponseSchema = t.Object(
  {
    dag_id: t.String({ title: 'Dag Id' }),
    asset_id: t.Integer({ maximum: 9007199254740991, title: 'Asset Id' }),
    created_at: t.Date({ title: 'Created At' }),
    dag_display_name: t.String({ title: 'Dag Display Name' }),
  },
  { title: 'QueuedEventResponse', description: 'Queued Event serializer for responses..' },
)

export const QueuedEventCollectionResponseSchema = t.Object(
  {
    queued_events: t.Array(QueuedEventResponseSchema, { title: 'Queued Events' }),
    total_entries: t.Integer({ maximum: 9007199254740991, title: 'Total Entries' }),
  },
  {
    title: 'QueuedEventCollectionResponse',
    description: 'Queued Event Collection serializer for responses.',
  },
)

export const StructuredLogMessageSchema = t.Object(
  { timestamp: t.Optional(t.Date({ title: 'Timestamp' })), event: t.String({ title: 'Event' }) },
  { title: 'StructuredLogMessage', description: 'An individual log message.' },
)

export const TimeDeltaSchema = t.Object(
  {
    __type: t.Optional(t.String({ title: 'Type', default: 'TimeDelta' })),
    days: t.Integer({ maximum: 9007199254740991, title: 'Days' }),
    seconds: t.Integer({ maximum: 9007199254740991, title: 'Seconds' }),
    microseconds: t.Integer({ maximum: 9007199254740991, title: 'Microseconds' }),
  },
  {
    title: 'TimeDelta',
    description: 'TimeDelta can be used to interact with datetime.timedelta objects.',
  },
)

export const TaskResponseSchema = t.Object(
  {
    task_id: t.Union([t.String(), t.Null()], { title: 'Task Id' }),
    task_display_name: t.Union([t.String(), t.Null()], { title: 'Task Display Name' }),
    owner: t.Union([t.String(), t.Null()], { title: 'Owner' }),
    start_date: t.Union([t.Date(), t.Null()], { title: 'Start Date' }),
    end_date: t.Union([t.Date(), t.Null()], { title: 'End Date' }),
    trigger_rule: t.Union([t.String(), t.Null()], { title: 'Trigger Rule' }),
    depends_on_past: t.Boolean({ title: 'Depends On Past' }),
    wait_for_downstream: t.Boolean({ title: 'Wait For Downstream' }),
    retries: t.Union([t.Number(), t.Null()], { title: 'Retries' }),
    queue: t.Union([t.String(), t.Null()], { title: 'Queue' }),
    pool: t.Union([t.String(), t.Null()], { title: 'Pool' }),
    pool_slots: t.Union([t.Number(), t.Null()], { title: 'Pool Slots' }),
    execution_timeout: t.Union([TimeDeltaSchema, t.Null()]),
    retry_delay: t.Union([TimeDeltaSchema, t.Null()]),
    retry_exponential_backoff: t.Number({ title: 'Retry Exponential Backoff' }),
    priority_weight: t.Union([t.Number(), t.Null()], { title: 'Priority Weight' }),
    weight_rule: t.Union([t.String(), t.Null()], { title: 'Weight Rule' }),
    ui_color: t.Union([t.String(), t.Null()], { title: 'Ui Color' }),
    ui_fgcolor: t.Union([t.String(), t.Null()], { title: 'Ui Fgcolor' }),
    template_fields: t.Union([t.Array(t.String()), t.Null()], { title: 'Template Fields' }),
    downstream_task_ids: t.Union([t.Array(t.String()), t.Null()], { title: 'Downstream Task Ids' }),
    doc_md: t.Union([t.String(), t.Null()], { title: 'Doc Md' }),
    operator_name: t.Union([t.String(), t.Null()], { title: 'Operator Name' }),
    params: t.Union([t.Object({}), t.Null()], { title: 'Params' }),
    class_ref: t.Union([t.Object({}), t.Null()], { title: 'Class Ref' }),
    is_mapped: t.Union([t.Boolean(), t.Null()], { title: 'Is Mapped' }),
    extra_links: t.Readonly(
      t.Array(t.String(), {
        title: 'Extra Links',
        description: 'Extract and return extra_links.',
        readOnly: true,
      }),
    ),
  },
  { title: 'TaskResponse', description: 'Task serializer for responses.' },
)

export const TaskCollectionResponseSchema = t.Object(
  {
    tasks: t.Array(TaskResponseSchema, { title: 'Tasks' }),
    total_entries: t.Integer({ maximum: 9007199254740991, title: 'Total Entries' }),
  },
  { title: 'TaskCollectionResponse', description: 'Task collection serializer for responses.' },
)

export const TaskDependencyResponseSchema = t.Object(
  { name: t.String({ title: 'Name' }), reason: t.String({ title: 'Reason' }) },
  { title: 'TaskDependencyResponse', description: 'Task Dependency serializer for responses.' },
)

export const TaskDependencyCollectionResponseSchema = t.Object(
  { dependencies: t.Array(TaskDependencyResponseSchema, { title: 'Dependencies' }) },
  {
    title: 'TaskDependencyCollectionResponse',
    description: 'Task scheduling dependencies collection serializer for responses.',
  },
)

export const TaskInstanceCollectionResponseSchema = t.Object(
  {
    task_instances: t.Array(TaskInstanceResponseSchema, { title: 'Task Instances' }),
    total_entries: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        title: 'Total Entries',
        description:
          'Number of matching items. For offset pagination this is the exact total. For cursor pagination it is capped at ``total_entries_limit``; a value equal to that limit means at least that many items match.',
      }),
    ),
    total_entries_limit: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        title: 'Total Entries Limit',
        description:
          'Cap applied to ``total_entries`` under cursor pagination. ``null`` for offset pagination, where ``total_entries`` is exact.',
      }),
    ),
    next_cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Next Cursor',
        description:
          'Token pointing to the next page. Populated for cursor pagination, ``null`` when using offset pagination or when there is no next page.',
      }),
    ),
    previous_cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Previous Cursor',
        description:
          'Token pointing to the previous page. Populated for cursor pagination, ``null`` when using offset pagination or when on the first page.',
      }),
    ),
  },
  {
    title: 'TaskInstanceCollectionResponse',
    description:
      'Task instance collection response supporting both offset and cursor pagination.\n\nA single flat model is used instead of a discriminated union\n(``Annotated[Offset | Cursor, Field(discriminator=...)]``) because\nthe OpenAPI ``oneOf`` + ``discriminator`` construct is not handled\ncorrectly by ``@hey-api/openapi-ts`` / ``@7nohe/openapi-react-query-codegen``:\nreturn types degrade to ``unknown`` in JSDoc and can produce\nincorrect TypeScript types (see hey-api/openapi-ts#1613, #3270).',
  },
)

export const TaskInstanceHistoryCollectionResponseSchema = t.Object(
  {
    task_instances: t.Array(TaskInstanceHistoryResponseSchema, { title: 'Task Instances' }),
    total_entries: t.Integer({ maximum: 9007199254740991, title: 'Total Entries' }),
  },
  {
    title: 'TaskInstanceHistoryCollectionResponse',
    description: 'TaskInstanceHistory Collection serializer for responses.',
  },
)

export const TaskInstancesBatchBodySchema = t.Object(
  {
    dag_ids: t.Optional(t.Union([t.Array(t.String()), t.Null()], { title: 'Dag Ids' })),
    dag_run_ids: t.Optional(t.Union([t.Array(t.String()), t.Null()], { title: 'Dag Run Ids' })),
    task_ids: t.Optional(t.Union([t.Array(t.String()), t.Null()], { title: 'Task Ids' })),
    state: t.Optional(
      t.Union([t.Array(t.Union([TaskInstanceStateSchema, t.Null()])), t.Null()], {
        title: 'State',
      }),
    ),
    run_after_gte: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Run After Gte' })),
    run_after_gt: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Run After Gt' })),
    run_after_lte: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Run After Lte' })),
    run_after_lt: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Run After Lt' })),
    logical_date_gte: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Logical Date Gte' })),
    logical_date_gt: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Logical Date Gt' })),
    logical_date_lte: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Logical Date Lte' })),
    logical_date_lt: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Logical Date Lt' })),
    start_date_gte: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Start Date Gte' })),
    start_date_gt: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Start Date Gt' })),
    start_date_lte: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Start Date Lte' })),
    start_date_lt: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Start Date Lt' })),
    end_date_gte: t.Optional(t.Union([t.Date(), t.Null()], { title: 'End Date Gte' })),
    end_date_gt: t.Optional(t.Union([t.Date(), t.Null()], { title: 'End Date Gt' })),
    end_date_lte: t.Optional(t.Union([t.Date(), t.Null()], { title: 'End Date Lte' })),
    end_date_lt: t.Optional(t.Union([t.Date(), t.Null()], { title: 'End Date Lt' })),
    duration_gte: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Duration Gte' })),
    duration_gt: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Duration Gt' })),
    duration_lte: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Duration Lte' })),
    duration_lt: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Duration Lt' })),
    pool: t.Optional(t.Union([t.Array(t.String()), t.Null()], { title: 'Pool' })),
    queue: t.Optional(t.Union([t.Array(t.String()), t.Null()], { title: 'Queue' })),
    executor: t.Optional(t.Union([t.Array(t.String()), t.Null()], { title: 'Executor' })),
    page_offset: t.Optional(
      t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Page Offset', default: 0 }),
    ),
    page_limit: t.Optional(
      t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Page Limit', default: 100 }),
    ),
    order_by: t.Optional(t.Union([t.String(), t.Null()], { title: 'Order By' })),
  },
  {
    additionalProperties: false,
    title: 'TaskInstancesBatchBody',
    description: 'Task Instance body for get batch.',
  },
)

export const TaskInstancesLogResponseSchema = t.Object(
  {
    content: t.Union([t.Array(StructuredLogMessageSchema), t.Array(t.String())], {
      title: 'Content',
    }),
    continuation_token: t.Union([t.String(), t.Null()], { title: 'Continuation Token' }),
  },
  { title: 'TaskInstancesLogResponse', description: 'Log serializer for responses.' },
)

export const TaskStateStoreBodySchema = t.Object(
  {
    value: JsonValueSchema,
    expires_at: t.Optional(
      t.Union([t.Date(), t.Literal('default'), t.Null()], {
        title: 'Expires At',
        default: 'default',
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'TaskStateStoreBody',
    description:
      'Request body for setting a task state store value.\n\n``expires_at`` controls expiry:\n\n- ``"default"``: apply the configured ``[state_store] default_retention_days``.\n- ``null``: never expire.\n- aware datetime: expire at that time.',
  },
)

export const TaskStateStoreResponseSchema = t.Object(
  {
    key: t.String({ title: 'Key' }),
    value: JsonValueSchema,
    updated_at: t.Date({ title: 'Updated At' }),
    expires_at: t.Union([t.Date(), t.Null()], { title: 'Expires At' }),
  },
  {
    title: 'TaskStateStoreResponse',
    description: 'A single task state store key/value pair with metadata.',
  },
)

export const TaskStateStoreCollectionResponseSchema = t.Object(
  {
    task_state_store: t.Array(TaskStateStoreResponseSchema, { title: 'Task State Store' }),
    total_entries: t.Integer({ maximum: 9007199254740991, title: 'Total Entries' }),
  },
  {
    title: 'TaskStateStoreCollectionResponse',
    description: 'All task state store entries for a task instance.',
  },
)

export const TaskStateStorePatchBodySchema = t.Object(
  { value: JsonValueSchema },
  {
    additionalProperties: false,
    title: 'TaskStateStorePatchBody',
    description: 'Request body for patching only the value of an existing task state store key.',
  },
)

export const TriggerAssetWatcherReferenceResponseSchema = t.Object(
  {
    asset_id: t.Integer({ maximum: 9007199254740991, title: 'Asset Id' }),
    asset_name: t.String({ title: 'Asset Name' }),
    asset_uri: t.String({ title: 'Asset Uri' }),
    watcher_name: t.String({ title: 'Watcher Name' }),
    scheduled_dag_ids: t.Array(t.String(), {
      title: 'Scheduled Dag Ids',
      description:
        "The Dags scheduled on the asset (directly or by an asset name or URI reference), which the watcher's events run; only those the caller can read.",
    }),
  },
  {
    title: 'TriggerAssetWatcherReferenceResponse',
    description: 'An asset watcher a trigger serves.',
  },
)

export const TriggerCallbackReferenceResponseSchema = t.Object(
  {
    id: t.String({ title: 'Id' }),
    dag_id: t.Union([t.String(), t.Null()], { title: 'Dag Id' }),
    dag_run_id: t.Union([t.String(), t.Null()], { title: 'Dag Run Id' }),
    state: t.Union([CallbackStateSchema, t.Null()]),
  },
  { title: 'TriggerCallbackReferenceResponse', description: 'The callback a trigger runs.' },
)

export const TriggerKindSchema = t.UnionEnum(['task', 'callback', 'asset_watcher'], {
  title: 'TriggerKind',
  description: 'What a trigger runs for, worked out from what it is used by rather than stored.',
  default: undefined,
})

export const TriggerTaskInstanceReferenceResponseSchema = t.Object(
  {
    dag_id: t.String({ title: 'Dag Id' }),
    dag_run_id: t.String({ title: 'Dag Run Id' }),
    task_id: t.String({ title: 'Task Id' }),
    map_index: t.Integer({ maximum: 9007199254740991, title: 'Map Index' }),
    try_number: t.Integer({ maximum: 9007199254740991, title: 'Try Number' }),
    state: t.Union([TaskInstanceStateSchema, t.Null()]),
  },
  {
    title: 'TriggerTaskInstanceReferenceResponse',
    description: 'The task instance a trigger runs for.',
  },
)

export const TriggerDetailResponseSchema = t.Object(
  {
    id: t.Integer({ maximum: 9007199254740991, title: 'Id' }),
    kind: TriggerKindSchema,
    classpath: t.String({ title: 'Classpath' }),
    created_date: t.Date({ title: 'Created Date' }),
    queue: t.Union([t.String(), t.Null()], { title: 'Queue' }),
    team_name: t.Union([t.String(), t.Null()], { title: 'Team Name' }),
    status: TriggerStatusSchema,
    triggerer_hostname: t.Union([t.String(), t.Null()], {
      title: 'Triggerer Hostname',
      description:
        'Host of the triggerer the trigger is assigned to; whether it is alive is the `orphaned` status.',
    }),
    consecutive_failures: t.Integer({
      maximum: 9007199254740991,
      title: 'Consecutive Failures',
      description: 'Failures since the trigger last recovered.',
    }),
    first_failed_at: t.Union([t.Date(), t.Null()], {
      title: 'First Failed At',
      description: 'When the current run of failures started.',
    }),
    last_failed_at: t.Union([t.Date(), t.Null()], { title: 'Last Failed At' }),
    last_error: t.Union([t.String(), t.Null()], {
      title: 'Last Error',
      description:
        "Exception type and message of the last failure, with secrets masked. It is kept after a recovery; the traceback is in the trigger's logs.",
    }),
    last_event_at: t.Union([t.Date(), t.Null()], {
      title: 'Last Event At',
      description: 'When the trigger last fired an event.',
    }),
    dag_id: t.Union([t.String(), t.Null()], {
      title: 'Dag Id',
      description: 'The Dag of the task instance or callback the trigger runs for.',
    }),
    task_instance: t.Union([TriggerTaskInstanceReferenceResponseSchema, t.Null()]),
    callback: t.Union([TriggerCallbackReferenceResponseSchema, t.Null()]),
    asset_watchers: t.Array(TriggerAssetWatcherReferenceResponseSchema, {
      title: 'Asset Watchers',
      description: 'The watchers the trigger serves, on the assets the caller can read.',
    }),
  },
  {
    title: 'TriggerDetailResponse',
    description: 'A trigger, who it runs for, and how it is doing; never its kwargs.',
  },
)

export const TriggerCollectionResponseSchema = t.Object(
  {
    triggers: t.Array(TriggerDetailResponseSchema, { title: 'Triggers' }),
    total_entries: t.Integer({ maximum: 9007199254740991, title: 'Total Entries' }),
  },
  { title: 'TriggerCollectionResponse', description: 'Trigger collection response.' },
)

export const TriggerDAGRunPostBodySchema = t.Object(
  {
    dag_run_id: t.Optional(t.Union([t.String(), t.Null()], { title: 'Dag Run Id' })),
    data_interval_start: t.Optional(
      t.Union([t.Date(), t.Null()], { title: 'Data Interval Start' }),
    ),
    data_interval_end: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Data Interval End' })),
    logical_date: t.Union([t.Date(), t.Null()], { title: 'Logical Date' }),
    run_after: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Run After' })),
    conf: t.Optional(t.Union([t.Object({}), t.Null()], { title: 'Conf' })),
    note: t.Optional(t.Union([t.String(), t.Null()], { title: 'Note' })),
    partition_key: t.Optional(t.Union([t.String(), t.Null()], { title: 'Partition Key' })),
    bundle_version: t.Optional(t.Union([t.String(), t.Null()], { title: 'Bundle Version' })),
    drain_dag: t.Optional(
      t.Boolean({
        title: 'Drain Dag',
        description:
          'Drain the Dag together with this run. Draining changes the whole Dag: unfinished runs can start or resume except those held by paused backfills. No scheduled runs are created, and the Dag pauses once all unfinished runs finish. Paused backfills must be resumed for draining to complete. Requires the same permission as pausing the Dag.',
        default: false,
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'TriggerDAGRunPostBody',
    description: 'Trigger Dag Run Serializer for POST body.',
  },
)

export const UpdateHITLDetailPayloadSchema = t.Object(
  {
    chosen_options: t.Array(t.String(), { minItems: 1, title: 'Chosen Options' }),
    params_input: t.Optional(t.Object({}, { title: 'Params Input' })),
    request_created_at: t.Optional(
      t.Union([t.Date(), t.Null()], {
        title: 'Request Created At',
        description:
          'The ``created_at`` of the request this response answers, exactly as the GET endpoint returned it. When the task has since replaced its request (it asked again after a resume, retry or clear), the response is refused with 409 instead of answering a request the user did not see. Leave it out to answer whatever request is waiting.',
      }),
    ),
  },
  {
    title: 'UpdateHITLDetailPayload',
    description: 'Schema for updating the content of a Human-in-the-loop detail.',
  },
)

export const VariableResponseSchema = t.Object(
  {
    key: t.String({ title: 'Key' }),
    value: t.Optional(t.Union([t.String(), t.Null()], { title: 'Value' })),
    description: t.Union([t.String(), t.Null()], { title: 'Description' }),
    is_encrypted: t.Boolean({ title: 'Is Encrypted' }),
    team_name: t.Union([t.String(), t.Null()], { title: 'Team Name' }),
  },
  { title: 'VariableResponse', description: 'Variable serializer for responses.' },
)

export const VariableCollectionResponseSchema = t.Object(
  {
    variables: t.Array(VariableResponseSchema, { title: 'Variables' }),
    total_entries: t.Integer({ maximum: 9007199254740991, title: 'Total Entries' }),
  },
  {
    title: 'VariableCollectionResponse',
    description: 'Variable Collection serializer for responses.',
  },
)

export const VersionInfoSchema = t.Object(
  {
    version: t.String({ title: 'Version' }),
    git_version: t.Union([t.String(), t.Null()], { title: 'Git Version' }),
  },
  { title: 'VersionInfo', description: 'Version information serializer for responses.' },
)

export const XComResponseSchema = t.Object(
  {
    key: t.String({ title: 'Key' }),
    timestamp: t.Date({ title: 'Timestamp' }),
    logical_date: t.Union([t.Date(), t.Null()], { title: 'Logical Date' }),
    map_index: t.Integer({ maximum: 9007199254740991, title: 'Map Index' }),
    region_id: t.Optional(t.String({ format: 'uuid', title: 'Region Id' })),
    region_index: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Region Index' })),
    task_id: t.String({ title: 'Task Id' }),
    dag_id: t.String({ title: 'Dag Id' }),
    run_id: t.String({ title: 'Run Id' }),
    dag_display_name: t.String({ title: 'Dag Display Name' }),
    task_display_name: t.String({ title: 'Task Display Name' }),
    run_after: t.Date({ title: 'Run After' }),
    team_name: t.Optional(t.Union([t.String(), t.Null()], { title: 'Team Name' })),
  },
  { title: 'XComResponse', description: 'Serializer for a xcom item.' },
)

export const XComCollectionResponseSchema = t.Object(
  {
    xcom_entries: t.Array(XComResponseSchema, { title: 'Xcom Entries' }),
    total_entries: t.Integer({ maximum: 9007199254740991, title: 'Total Entries' }),
  },
  { title: 'XComCollectionResponse', description: 'XCom Collection serializer for responses.' },
)

export const XComCreateBodySchema = t.Object(
  {
    key: t.String({ title: 'Key' }),
    value: t.Unknown(),
    map_index: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Map Index', default: -1 }),
    ),
    region_id: t.Optional(
      t.Union([t.String({ format: 'uuid' }), t.Null()], { title: 'Region Id' }),
    ),
    region_index: t.Optional(
      t.Union([t.Integer({ minimum: -1, maximum: 9007199254740991 }), t.Null()], {
        title: 'Region Index',
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'XComCreateBody',
    description: 'Payload serializer for creating an XCom entry.',
  },
)

export const XComResponseNativeSchema = t.Object(
  {
    key: t.String({ title: 'Key' }),
    timestamp: t.Date({ title: 'Timestamp' }),
    logical_date: t.Union([t.Date(), t.Null()], { title: 'Logical Date' }),
    map_index: t.Integer({ maximum: 9007199254740991, title: 'Map Index' }),
    region_id: t.Optional(t.String({ format: 'uuid', title: 'Region Id' })),
    region_index: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Region Index' })),
    task_id: t.String({ title: 'Task Id' }),
    dag_id: t.String({ title: 'Dag Id' }),
    run_id: t.String({ title: 'Run Id' }),
    dag_display_name: t.String({ title: 'Dag Display Name' }),
    task_display_name: t.String({ title: 'Task Display Name' }),
    run_after: t.Date({ title: 'Run After' }),
    team_name: t.Optional(t.Union([t.String(), t.Null()], { title: 'Team Name' })),
    value: t.Unknown(),
  },
  { title: 'XComResponseNative', description: 'XCom response serializer with native return type.' },
)

export const XComResponseStringSchema = t.Object(
  {
    key: t.String({ title: 'Key' }),
    timestamp: t.Date({ title: 'Timestamp' }),
    logical_date: t.Union([t.Date(), t.Null()], { title: 'Logical Date' }),
    map_index: t.Integer({ maximum: 9007199254740991, title: 'Map Index' }),
    region_id: t.Optional(t.String({ format: 'uuid', title: 'Region Id' })),
    region_index: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Region Index' })),
    task_id: t.String({ title: 'Task Id' }),
    dag_id: t.String({ title: 'Dag Id' }),
    run_id: t.String({ title: 'Run Id' }),
    dag_display_name: t.String({ title: 'Dag Display Name' }),
    task_display_name: t.String({ title: 'Task Display Name' }),
    run_after: t.Date({ title: 'Run After' }),
    team_name: t.Optional(t.Union([t.String(), t.Null()], { title: 'Team Name' })),
    value: t.Union([t.String(), t.Null()], { title: 'Value' }),
  },
  { title: 'XComResponseString', description: 'XCom response serializer with string return type.' },
)

export const XComUpdateBodySchema = t.Object(
  {
    value: t.Unknown(),
    map_index: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Map Index', default: -1 }),
    ),
    region_id: t.Optional(
      t.Union([t.String({ format: 'uuid' }), t.Null()], { title: 'Region Id' }),
    ),
    region_index: t.Optional(
      t.Union([t.Integer({ minimum: -1, maximum: 9007199254740991 }), t.Null()], {
        title: 'Region Index',
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'XComUpdateBody',
    description: 'Payload serializer for updating an XCom entry.',
  },
)
