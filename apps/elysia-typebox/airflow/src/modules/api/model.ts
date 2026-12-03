import { t, type UnwrapSchema } from 'elysia'
import {
  ClearTaskInstanceCollectionResponseSchema,
  DAGRunCollectionResponseSchema,
  DAGRunResponseSchema,
  XComResponseNativeSchema,
  XComResponseStringSchema,
} from '../../components/schemas'

export const ApiModel = {
  get_assetsQuery: t.Object({
    limit: t.Optional(
      t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Limit', default: 50 }),
    ),
    offset: t.Optional(
      t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Offset', default: 0 }),
    ),
    name_pattern: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Name Pattern',
        description:
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
      }),
    ),
    name_prefix_pattern: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Name Prefix Pattern',
        description:
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
      }),
    ),
    uri: t.Optional(
      t.Array(t.String(), {
        title: 'Uri',
        description:
          'Exact-match filter on the full asset URI. Compiles to an indexed equality comparison (``uri = ...``). Repeat the parameter (``?uri=a&uri=b``) to match multiple assets.',
      }),
    ),
    uri_pattern: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Uri Pattern',
        description:
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `uri_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
      }),
    ),
    uri_prefix_pattern: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Uri Prefix Pattern',
        description:
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
      }),
    ),
    dag_ids: t.Optional(t.Array(t.String(), { title: 'Dag Ids' })),
    trigger_id: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        title: 'Trigger Id',
        description: "Return only the assets this trigger's watchers watch.",
      }),
    ),
    only_active: t.Optional(t.Boolean({ title: 'Only Active', default: true })),
    order_by: t.Optional(
      t.Array(t.String(), {
        title: 'Order By',
        description:
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, name, uri, created_at, updated_at`',
        default: ['id'],
      }),
    ),
  }),
  get_asset_aliasesQuery: t.Object({
    limit: t.Optional(
      t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Limit', default: 50 }),
    ),
    offset: t.Optional(
      t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Offset', default: 0 }),
    ),
    name_pattern: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Name Pattern',
        description:
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
      }),
    ),
    name_prefix_pattern: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Name Prefix Pattern',
        description:
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
      }),
    ),
    order_by: t.Optional(
      t.Array(t.String(), {
        title: 'Order By',
        description:
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, name`',
        default: ['id'],
      }),
    ),
  }),
  get_asset_aliasParams: t.Object({
    asset_alias_id: t.Integer({ maximum: 9007199254740991, title: 'Asset Alias Id' }),
  }),
  get_asset_aliasResponse200: t.Unknown(),
  get_asset_eventsQuery: t.Object({
    limit: t.Optional(
      t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Limit', default: 50 }),
    ),
    offset: t.Optional(
      t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Offset', default: 0 }),
    ),
    order_by: t.Optional(
      t.Array(t.String(), {
        title: 'Order By',
        description:
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `source_task_id, source_dag_id, source_run_id, source_map_index, timestamp`',
        default: ['timestamp'],
      }),
    ),
    asset_id: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Asset Id' }),
    ),
    trigger_id: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        title: 'Trigger Id',
        description: "Return only the events of the assets this trigger's watchers watch.",
      }),
    ),
    source_dag_id: t.Optional(t.Union([t.String(), t.Null()], { title: 'Source Dag Id' })),
    source_task_id: t.Optional(t.Union([t.String(), t.Null()], { title: 'Source Task Id' })),
    source_task_instance_id: t.Optional(
      t.Union([t.String({ format: 'uuid' }), t.Null()], { title: 'Source Task Instance Id' }),
    ),
    source_run_id: t.Optional(t.Union([t.String(), t.Null()], { title: 'Source Run Id' })),
    source_map_index: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Source Map Index' }),
    ),
    partition_key: t.Optional(t.Union([t.String(), t.Null()], { title: 'Partition Key' })),
    partition_key_regexp_pattern: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Partition Key Regexp Pattern',
        description: 'Filter results by matching this regular expression against the field value.',
      }),
    ),
    name_pattern: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Name Pattern',
        description:
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
      }),
    ),
    name_prefix_pattern: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Name Prefix Pattern',
        description:
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
      }),
    ),
    extra: t.Optional(
      t.Array(t.String(), {
        title: 'Extra',
        description:
          'Filter by JSON key-value pairs. Repeat for multiple conditions (AND logic). Format: key=value (e.g. extra=region=us&extra=env=prod).',
      }),
    ),
    timestamp_gte: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Timestamp Gte' })),
    timestamp_gt: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Timestamp Gt' })),
    timestamp_lte: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Timestamp Lte' })),
    timestamp_lt: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Timestamp Lt' })),
  }),
  materialize_assetParams: t.Object({
    asset_id: t.Integer({ maximum: 9007199254740991, title: 'Asset Id' }),
  }),
  get_asset_queued_eventsParams: t.Object({
    asset_id: t.Integer({ maximum: 9007199254740991, title: 'Asset Id' }),
  }),
  get_asset_queued_eventsQuery: t.Object({
    before: t.Optional(t.Union([t.String(), t.Null()], { title: 'Before' })),
  }),
  delete_asset_queued_eventsParams: t.Object({
    asset_id: t.Integer({ maximum: 9007199254740991, title: 'Asset Id' }),
  }),
  delete_asset_queued_eventsQuery: t.Object({
    before: t.Optional(t.Union([t.String(), t.Null()], { title: 'Before' })),
    partition_key: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Partition Key',
        description:
          'Delete queued events of partitioned assets emitted for this partition key whose Dag run has not been created yet, instead of queued events of non-partitioned assets. The key is matched against the partition key the asset event was emitted for, not against the partition keys of the Dag runs the event feeds; a partition mapper can make them differ.',
      }),
    ),
  }),
  get_assetParams: t.Object({
    asset_id: t.Integer({ maximum: 9007199254740991, title: 'Asset Id' }),
  }),
  get_dag_asset_queued_eventsParams: t.Object({ dag_id: t.String({ title: 'Dag Id' }) }),
  get_dag_asset_queued_eventsQuery: t.Object({
    before: t.Optional(t.Union([t.String(), t.Null()], { title: 'Before' })),
  }),
  delete_dag_asset_queued_eventsParams: t.Object({ dag_id: t.String({ title: 'Dag Id' }) }),
  delete_dag_asset_queued_eventsQuery: t.Object({
    before: t.Optional(t.Union([t.String(), t.Null()], { title: 'Before' })),
    partition_key: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Partition Key',
        description:
          'Delete queued events of partitioned assets emitted for this partition key whose Dag run has not been created yet, instead of queued events of non-partitioned assets. The key is matched against the partition key the asset event was emitted for, not against the partition keys of the Dag runs the event feeds; a partition mapper can make them differ.',
      }),
    ),
  }),
  get_dag_asset_queued_eventParams: t.Object({
    dag_id: t.String({ title: 'Dag Id' }),
    asset_id: t.Integer({ maximum: 9007199254740991, title: 'Asset Id' }),
  }),
  get_dag_asset_queued_eventQuery: t.Object({
    before: t.Optional(t.Union([t.String(), t.Null()], { title: 'Before' })),
  }),
  delete_dag_asset_queued_eventParams: t.Object({
    dag_id: t.String({ title: 'Dag Id' }),
    asset_id: t.Integer({ maximum: 9007199254740991, title: 'Asset Id' }),
  }),
  delete_dag_asset_queued_eventQuery: t.Object({
    before: t.Optional(t.Union([t.String(), t.Null()], { title: 'Before' })),
    partition_key: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Partition Key',
        description:
          'Delete queued events of partitioned assets emitted for this partition key whose Dag run has not been created yet, instead of queued events of non-partitioned assets. The key is matched against the partition key the asset event was emitted for, not against the partition keys of the Dag runs the event feeds; a partition mapper can make them differ.',
      }),
    ),
  }),
  list_backfillsQuery: t.Object({
    dag_id: t.String({ title: 'Dag Id' }),
    limit: t.Optional(
      t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Limit', default: 50 }),
    ),
    offset: t.Optional(
      t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Offset', default: 0 }),
    ),
    order_by: t.Optional(
      t.Array(t.String(), {
        title: 'Order By',
        description:
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id`',
        default: ['id'],
      }),
    ),
  }),
  get_backfillParams: t.Object({
    backfill_id: t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Backfill Id' }),
  }),
  list_backfill_dag_runsParams: t.Object({
    backfill_id: t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Backfill Id' }),
  }),
  list_backfill_dag_runsQuery: t.Object({
    limit: t.Optional(
      t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Limit', default: 50 }),
    ),
    offset: t.Optional(
      t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Offset', default: 0 }),
    ),
    order_by: t.Optional(
      t.Array(t.String(), {
        title: 'Order By',
        description:
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, sort_ordinal`',
        default: ['sort_ordinal'],
      }),
    ),
  }),
  pause_backfillParams: t.Object({
    backfill_id: t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Backfill Id' }),
  }),
  unpause_backfillParams: t.Object({
    backfill_id: t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Backfill Id' }),
  }),
  cancel_backfillParams: t.Object({
    backfill_id: t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Backfill Id' }),
  }),
  get_connectionParams: t.Object({ connection_id: t.String({ title: 'Connection Id' }) }),
  delete_connectionParams: t.Object({ connection_id: t.String({ title: 'Connection Id' }) }),
  patch_connectionParams: t.Object({ connection_id: t.String({ title: 'Connection Id' }) }),
  patch_connectionQuery: t.Object({
    update_mask: t.Optional(t.Union([t.Array(t.String()), t.Null()], { title: 'Update Mask' })),
  }),
  get_connection_testHeaders: t.Object({
    'airflow-connection-test-token': t.String({ title: 'Airflow-Connection-Test-Token' }),
  }),
  get_connectionsQuery: t.Object({
    limit: t.Optional(
      t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Limit', default: 50 }),
    ),
    offset: t.Optional(
      t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Offset', default: 0 }),
    ),
    order_by: t.Optional(
      t.Array(t.String(), {
        title: 'Order By',
        description:
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `conn_id, conn_type, description, host, port, id, team_name, connection_id`',
        default: ['id'],
      }),
    ),
    connection_id_pattern: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Connection Id Pattern',
        description:
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `connection_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
      }),
    ),
    connection_id_prefix_pattern: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Connection Id Prefix Pattern',
        description:
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
      }),
    ),
  }),
  get_dag_runParams: t.Object({
    dag_id: t.String({ title: 'Dag Id' }),
    dag_run_id: t.String({ title: 'Dag Run Id' }),
  }),
  delete_dag_runParams: t.Object({
    dag_id: t.String({ title: 'Dag Id' }),
    dag_run_id: t.String({ title: 'Dag Run Id' }),
  }),
  patch_dag_runParams: t.Object({
    dag_id: t.String({ title: 'Dag Id' }),
    dag_run_id: t.String({ title: 'Dag Run Id' }),
  }),
  patch_dag_runQuery: t.Object({
    update_mask: t.Optional(t.Union([t.Array(t.String()), t.Null()], { title: 'Update Mask' })),
  }),
  get_dag_runsParams: t.Object({ dag_id: t.String({ title: 'Dag Id' }) }),
  get_dag_runsQuery: t.Object({
    partition_date_gte: t.Optional(
      t.Union([t.Date(), t.Null()], {
        title: 'Partition Date Gte',
        description:
          "Inclusive lower bound of the partition_date window, interpreted as a local calendar day in the Dag's timetable timezone. Runs from the start of this day onwards match.",
      }),
    ),
    partition_date_lte: t.Optional(
      t.Union([t.Date(), t.Null()], {
        title: 'Partition Date Lte',
        description:
          "Inclusive upper bound of the partition_date window, interpreted as a local calendar day in the Dag's timetable timezone. The whole day is included: runs up to the end of this day match.",
      }),
    ),
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Cursor',
        description:
          'Cursor for keyset-based pagination. Pass an empty string for the first page, then use ``next_cursor`` from the response. When ``cursor`` is provided, ``offset`` is ignored.',
      }),
    ),
    limit: t.Optional(
      t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Limit', default: 50 }),
    ),
    offset: t.Optional(
      t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Offset', default: 0 }),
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
    updated_at_gte: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Updated At Gte' })),
    updated_at_gt: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Updated At Gt' })),
    updated_at_lte: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Updated At Lte' })),
    updated_at_lt: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Updated At Lt' })),
    conf_contains: t.Optional(t.String({ title: 'Conf Contains' })),
    run_type: t.Optional(t.Array(t.String(), { title: 'Run Type' })),
    state: t.Optional(t.Array(t.String(), { title: 'State' })),
    dag_version: t.Optional(
      t.Array(t.Integer({ maximum: 9007199254740991 }), { title: 'Dag Version' }),
    ),
    bundle_version: t.Optional(t.Union([t.String(), t.Null()], { title: 'Bundle Version' })),
    teams: t.Optional(t.Array(t.String(), { title: 'Teams' })),
    tags: t.Optional(t.Array(t.String(), { title: 'Tags' })),
    tags_match_mode: t.Optional(
      t.Union([t.UnionEnum(['any', 'all'], { default: undefined }), t.Null()], {
        title: 'Tags Match Mode',
      }),
    ),
    order_by: t.Optional(
      t.Array(t.String(), {
        title: 'Order By',
        description:
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, state, dag_id, run_id, logical_date, partition_date, run_after, start_date, end_date, updated_at, conf, duration, dag_run_id`',
        default: ['id'],
      }),
    ),
    run_id_pattern: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Run Id Pattern',
        description:
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `run_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
      }),
    ),
    run_id_prefix_pattern: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Run Id Prefix Pattern',
        description:
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
      }),
    ),
    triggering_user_name_pattern: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Triggering User Name Pattern',
        description:
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `triggering_user_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
      }),
    ),
    triggering_user_name_prefix_pattern: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Triggering User Name Prefix Pattern',
        description:
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
      }),
    ),
    dag_id_pattern: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Dag Id Pattern',
        description:
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `dag_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
      }),
    ),
    dag_id_prefix_pattern: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Dag Id Prefix Pattern',
        description:
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
      }),
    ),
    partition_key_pattern: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Partition Key Pattern',
        description:
          'Case-insensitive substring match (SQL `ILIKE`). Here `|` is matched literally, not as OR. Slower than `partition_key_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
      }),
    ),
    partition_key_prefix_pattern: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Partition Key Prefix Pattern',
        description:
          'Case-sensitive, index-friendly prefix match. Here `|` is matched literally, not as OR. See "Filtering with pattern parameters".',
      }),
    ),
    consuming_asset_pattern: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Consuming Asset Pattern',
        description:
          'Case-insensitive substring match against the consuming asset name or URI. Unlike the wildcard `*_pattern` parameters, `%` and `_` are matched literally, `|` is not an OR separator, and `~` does not match everything.',
      }),
    ),
  }),
  trigger_dag_runParams: t.Object({ dag_id: t.Unknown() }),
  bulk_dag_runsParams: t.Object({ dag_id: t.String({ title: 'Dag Id' }) }),
  get_upstream_asset_eventsParams: t.Object({
    dag_id: t.String({ title: 'Dag Id' }),
    dag_run_id: t.String({ title: 'Dag Run Id' }),
  }),
  clear_dag_runParams: t.Object({
    dag_id: t.String({ title: 'Dag Id' }),
    dag_run_id: t.String({ title: 'Dag Run Id' }),
  }),
  clear_dag_runResponse200: t.Union(
    [ClearTaskInstanceCollectionResponseSchema, DAGRunResponseSchema],
    { title: 'Response Clear Dag Run' },
  ),
  wait_dag_run_until_finishedParams: t.Object({
    dag_id: t.String({ title: 'Dag Id' }),
    dag_run_id: t.String({ title: 'Dag Run Id' }),
  }),
  wait_dag_run_until_finishedQuery: t.Object({
    interval: t.Number({
      exclusiveMinimum: 0,
      title: 'Interval',
      description: 'Seconds to wait between dag run state checks',
    }),
    result: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], {
        title: 'Result',
        description:
          'Collect result XCom from task. Can be set multiple times. If unset, return value of the return task as specified in the dag (in present) is returned by default.',
      }),
    ),
  }),
  wait_dag_run_until_finishedResponse200: t.Unknown(),
  get_list_dag_runs_batchParams: t.Object({ dag_id: t.Literal('~', { title: 'Dag Id' }) }),
  clear_dag_runsParams: t.Object({ dag_id: t.String({ title: 'Dag Id' }) }),
  clear_dag_runsResponse200: t.Union(
    [ClearTaskInstanceCollectionResponseSchema, DAGRunCollectionResponseSchema],
    { title: 'Response Clear Dag Runs' },
  ),
  clear_dag_run_partitionsParams: t.Object({ dag_id: t.String({ title: 'Dag Id' }) }),
  get_dag_sourceParams: t.Object({ dag_id: t.String({ title: 'Dag Id' }) }),
  get_dag_sourceQuery: t.Object({
    version_number: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Version Number' }),
    ),
  }),
  get_dag_sourceHeaders: t.Object({
    accept: t.Optional(
      t.UnionEnum(['application/json', 'text/plain', '*/*'], { title: 'Accept', default: '*/*' }),
    ),
  }),
  get_dag_bundlesQuery: t.Object({
    limit: t.Optional(
      t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Limit', default: 50 }),
    ),
    offset: t.Optional(
      t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Offset', default: 0 }),
    ),
    order_by: t.Optional(
      t.Array(t.String(), {
        title: 'Order By',
        description:
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `name, version, last_refreshed, active`',
        default: ['name'],
      }),
    ),
  }),
  get_dag_bundleParams: t.Object({ bundle_name: t.String({ title: 'Bundle Name' }) }),
  get_dag_bundle_filesParams: t.Object({ bundle_name: t.String({ title: 'Bundle Name' }) }),
  get_dag_bundle_filesQuery: t.Object({
    limit: t.Optional(
      t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Limit', default: 50 }),
    ),
    offset: t.Optional(
      t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Offset', default: 0 }),
    ),
  }),
  get_dag_statsQuery: t.Object({ dag_ids: t.Optional(t.Array(t.String(), { title: 'Dag Ids' })) }),
  get_configQuery: t.Object({
    section: t.Optional(t.Union([t.String(), t.Null()], { title: 'Section' })),
  }),
  get_configHeaders: t.Object({
    accept: t.Optional(
      t.UnionEnum(['application/json', 'text/plain', '*/*'], { title: 'Accept', default: '*/*' }),
    ),
  }),
  get_config_valueParams: t.Object({
    section: t.String({ title: 'Section' }),
    option: t.String({ title: 'Option' }),
  }),
  get_config_valueHeaders: t.Object({
    accept: t.Optional(
      t.UnionEnum(['application/json', 'text/plain', '*/*'], { title: 'Accept', default: '*/*' }),
    ),
  }),
  list_dag_warningsQuery: t.Object({
    dag_id: t.Optional(t.Union([t.String(), t.Null()], { title: 'Dag Id' })),
    warning_type: t.Optional(
      t.Union(
        [
          t.UnionEnum(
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
          ),
          t.String({ pattern: '^[a-z][a-z0-9_]*:[a-z0-9_.\\-]+$', maxLength: 50 }),
          t.Null(),
        ],
        { title: 'Warning Type' },
      ),
    ),
    limit: t.Optional(
      t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Limit', default: 50 }),
    ),
    offset: t.Optional(
      t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Offset', default: 0 }),
    ),
    order_by: t.Optional(
      t.Array(t.String(), {
        title: 'Order By',
        description:
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `dag_id, warning_type, message, timestamp`',
        default: ['dag_id'],
      }),
    ),
  }),
  get_dagsQuery: t.Object({
    is_scheduled: t.Optional(
      t.Union([t.Boolean(), t.Null()], {
        title: 'Is Scheduled',
        description: 'Filter Dags by whether their timetable can create scheduled runs.',
      }),
    ),
    limit: t.Optional(
      t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Limit', default: 50 }),
    ),
    offset: t.Optional(
      t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Offset', default: 0 }),
    ),
    tags: t.Optional(t.Array(t.String(), { title: 'Tags' })),
    tags_match_mode: t.Optional(
      t.Union([t.UnionEnum(['any', 'all'], { default: undefined }), t.Null()], {
        title: 'Tags Match Mode',
      }),
    ),
    owners: t.Optional(t.Array(t.String(), { title: 'Owners' })),
    dag_id_pattern: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Dag Id Pattern',
        description:
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `dag_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
      }),
    ),
    dag_id_prefix_pattern: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Dag Id Prefix Pattern',
        description:
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
      }),
    ),
    dag_display_name_pattern: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Dag Display Name Pattern',
        description:
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `dag_display_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
      }),
    ),
    dag_display_name_prefix_pattern: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Dag Display Name Prefix Pattern',
        description:
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
      }),
    ),
    exclude_stale: t.Optional(t.Boolean({ title: 'Exclude Stale', default: true })),
    paused: t.Optional(t.Union([t.Boolean(), t.Null()], { title: 'Paused' })),
    has_import_errors: t.Optional(
      t.Union([t.Boolean(), t.Null()], {
        title: 'Has Import Errors',
        description:
          'Filter Dags by having import errors. Only Dags that have been successfully loaded before will be returned.',
      }),
    ),
    last_dag_run_state: t.Optional(
      t.Union(
        [
          t.UnionEnum(['queued', 'running', 'success', 'failed'], {
            title: 'DagRunState',
            description:
              'All possible states that a DagRun can be in.\n\nThese are "shared" with TaskInstanceState in some parts of the code,\nso please ensure that their values always match the ones with the\nsame name in TaskInstanceState.',
            default: undefined,
          }),
          t.Null(),
        ],
        { title: 'Last Dag Run State' },
      ),
    ),
    bundle_name: t.Optional(t.Union([t.String(), t.Null()], { title: 'Bundle Name' })),
    bundle_version: t.Optional(t.Union([t.String(), t.Null()], { title: 'Bundle Version' })),
    has_asset_schedule: t.Optional(
      t.Union([t.Boolean(), t.Null()], {
        title: 'Has Asset Schedule',
        description: 'Filter Dags with asset-based scheduling',
      }),
    ),
    asset_dependency: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Asset Dependency',
        description: 'Filter Dags by asset dependency (name or URI)',
      }),
    ),
    dag_run_start_date_gte: t.Optional(
      t.Union([t.Date(), t.Null()], { title: 'Dag Run Start Date Gte' }),
    ),
    dag_run_start_date_gt: t.Optional(
      t.Union([t.Date(), t.Null()], { title: 'Dag Run Start Date Gt' }),
    ),
    dag_run_start_date_lte: t.Optional(
      t.Union([t.Date(), t.Null()], { title: 'Dag Run Start Date Lte' }),
    ),
    dag_run_start_date_lt: t.Optional(
      t.Union([t.Date(), t.Null()], { title: 'Dag Run Start Date Lt' }),
    ),
    dag_run_end_date_gte: t.Optional(
      t.Union([t.Date(), t.Null()], { title: 'Dag Run End Date Gte' }),
    ),
    dag_run_end_date_gt: t.Optional(
      t.Union([t.Date(), t.Null()], { title: 'Dag Run End Date Gt' }),
    ),
    dag_run_end_date_lte: t.Optional(
      t.Union([t.Date(), t.Null()], { title: 'Dag Run End Date Lte' }),
    ),
    dag_run_end_date_lt: t.Optional(
      t.Union([t.Date(), t.Null()], { title: 'Dag Run End Date Lt' }),
    ),
    dag_run_state: t.Optional(t.Array(t.String(), { title: 'Dag Run State' })),
    order_by: t.Optional(
      t.Array(t.String(), {
        title: 'Order By',
        description:
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `dag_id, dag_display_name, next_dagrun, last_run_state, last_run_start_date`',
        default: ['dag_id'],
      }),
    ),
    is_favorite: t.Optional(t.Union([t.Boolean(), t.Null()], { title: 'Is Favorite' })),
    timetable_type: t.Optional(t.Array(t.String(), { title: 'Timetable Type' })),
  }),
  patch_dagsQuery: t.Object({
    update_mask: t.Optional(t.Union([t.Array(t.String()), t.Null()], { title: 'Update Mask' })),
    limit: t.Optional(
      t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Limit', default: 50 }),
    ),
    offset: t.Optional(
      t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Offset', default: 0 }),
    ),
    tags: t.Optional(t.Array(t.String(), { title: 'Tags' })),
    tags_match_mode: t.Optional(
      t.Union([t.UnionEnum(['any', 'all'], { default: undefined }), t.Null()], {
        title: 'Tags Match Mode',
      }),
    ),
    owners: t.Optional(t.Array(t.String(), { title: 'Owners' })),
    dag_id_pattern: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Dag Id Pattern',
        description:
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `dag_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
      }),
    ),
    dag_id_prefix_pattern: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Dag Id Prefix Pattern',
        description:
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
      }),
    ),
    exclude_stale: t.Optional(t.Boolean({ title: 'Exclude Stale', default: true })),
    paused: t.Optional(t.Union([t.Boolean(), t.Null()], { title: 'Paused' })),
  }),
  get_dagParams: t.Object({ dag_id: t.String({ title: 'Dag Id' }) }),
  delete_dagParams: t.Object({ dag_id: t.String({ title: 'Dag Id' }) }),
  delete_dagResponse200: t.Unknown(),
  patch_dagParams: t.Object({ dag_id: t.String({ title: 'Dag Id' }) }),
  patch_dagQuery: t.Object({
    update_mask: t.Optional(t.Union([t.Array(t.String()), t.Null()], { title: 'Update Mask' })),
  }),
  get_dag_detailsParams: t.Object({ dag_id: t.String({ title: 'Dag Id' }) }),
  favorite_dagParams: t.Object({ dag_id: t.String({ title: 'Dag Id' }) }),
  unfavorite_dagParams: t.Object({ dag_id: t.String({ title: 'Dag Id' }) }),
  get_event_logParams: t.Object({
    event_log_id: t.Integer({ maximum: 9007199254740991, title: 'Event Log Id' }),
  }),
  get_event_logsQuery: t.Object({
    region_id: t.Optional(
      t.Union([t.String({ format: 'uuid' }), t.Null()], { title: 'Region Id' }),
    ),
    region_index: t.Optional(
      t.Union([t.Integer({ minimum: -1, maximum: 9007199254740991 }), t.Null()], {
        title: 'Region Index',
      }),
    ),
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Cursor',
        description:
          'Cursor for keyset-based pagination. Pass an empty string for the first page, then use ``next_cursor`` from the response. When ``cursor`` is provided, ``offset`` is ignored.',
      }),
    ),
    limit: t.Optional(
      t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Limit', default: 50 }),
    ),
    offset: t.Optional(
      t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Offset', default: 0 }),
    ),
    order_by: t.Optional(
      t.Array(t.String(), {
        title: 'Order By',
        description:
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, dttm, dag_id, task_id, run_id, event, logical_date, owner, owner_display_name, extra, when, event_log_id`',
        default: ['id'],
      }),
    ),
    dag_id: t.Optional(t.Union([t.String(), t.Null()], { title: 'Dag Id' })),
    task_id: t.Optional(t.Union([t.String(), t.Null()], { title: 'Task Id' })),
    task_instance_id: t.Optional(
      t.Union([t.String({ format: 'uuid' }), t.Null()], { title: 'Task Instance Id' }),
    ),
    run_id: t.Optional(t.Union([t.String(), t.Null()], { title: 'Run Id' })),
    map_index: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Map Index' }),
    ),
    try_number: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Try Number' }),
    ),
    owner: t.Optional(t.Union([t.String(), t.Null()], { title: 'Owner' })),
    event: t.Optional(t.Union([t.String(), t.Null()], { title: 'Event' })),
    excluded_events: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], { title: 'Excluded Events' }),
    ),
    included_events: t.Optional(
      t.Union([t.Array(t.String()), t.Null()], { title: 'Included Events' }),
    ),
    before: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Before' })),
    after: t.Optional(t.Union([t.Date(), t.Null()], { title: 'After' })),
    dag_id_pattern: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Dag Id Pattern',
        description:
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `dag_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
      }),
    ),
    task_id_pattern: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Task Id Pattern',
        description:
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `task_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
      }),
    ),
    run_id_pattern: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Run Id Pattern',
        description:
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `run_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
      }),
    ),
    owner_pattern: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Owner Pattern',
        description:
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `owner_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
      }),
    ),
    owner_display_name_pattern: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Owner Display Name Pattern',
        description:
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `owner_display_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
      }),
    ),
    event_pattern: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Event Pattern',
        description:
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `event_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
      }),
    ),
    dag_id_prefix_pattern: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Dag Id Prefix Pattern',
        description:
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
      }),
    ),
    task_id_prefix_pattern: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Task Id Prefix Pattern',
        description:
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
      }),
    ),
    run_id_prefix_pattern: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Run Id Prefix Pattern',
        description:
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
      }),
    ),
    owner_prefix_pattern: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Owner Prefix Pattern',
        description:
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
      }),
    ),
    owner_display_name_prefix_pattern: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Owner Display Name Prefix Pattern',
        description:
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
      }),
    ),
    event_prefix_pattern: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Event Prefix Pattern',
        description:
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
      }),
    ),
    teams: t.Optional(t.Array(t.String(), { title: 'Teams' })),
  }),
  get_extra_linksParams: t.Object({
    dag_id: t.String({ title: 'Dag Id' }),
    dag_run_id: t.String({ title: 'Dag Run Id' }),
    task_id: t.String({ title: 'Task Id' }),
  }),
  get_extra_linksQuery: t.Object({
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
    try_number: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Try Number' }),
    ),
  }),
  get_import_errorParams: t.Object({
    import_error_id: t.Integer({ maximum: 9007199254740991, title: 'Import Error Id' }),
  }),
  get_import_errorsQuery: t.Object({
    limit: t.Optional(
      t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Limit', default: 50 }),
    ),
    offset: t.Optional(
      t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Offset', default: 0 }),
    ),
    order_by: t.Optional(
      t.Array(t.String(), {
        title: 'Order By',
        description:
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, timestamp, filename, source_reference, bundle_name, stacktrace, import_error_id`',
        default: ['id'],
      }),
    ),
    filename_pattern: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Filename Pattern',
        description:
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `filename_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
      }),
    ),
    filename_prefix_pattern: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Filename Prefix Pattern',
        description:
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
      }),
    ),
    filename: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Filename',
        description:
          'Exact filename match. Returns only the import error for this specific file path.',
      }),
    ),
    bundle_name: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Bundle Name',
        description:
          'Exact bundle name match. Returns only import errors from this specific bundle.',
      }),
    ),
  }),
  get_jobsQuery: t.Object({
    start_date_gte: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Start Date Gte' })),
    start_date_gt: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Start Date Gt' })),
    start_date_lte: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Start Date Lte' })),
    start_date_lt: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Start Date Lt' })),
    end_date_gte: t.Optional(t.Union([t.Date(), t.Null()], { title: 'End Date Gte' })),
    end_date_gt: t.Optional(t.Union([t.Date(), t.Null()], { title: 'End Date Gt' })),
    end_date_lte: t.Optional(t.Union([t.Date(), t.Null()], { title: 'End Date Lte' })),
    end_date_lt: t.Optional(t.Union([t.Date(), t.Null()], { title: 'End Date Lt' })),
    limit: t.Optional(
      t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Limit', default: 50 }),
    ),
    offset: t.Optional(
      t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Offset', default: 0 }),
    ),
    order_by: t.Optional(
      t.Array(t.String(), {
        title: 'Order By',
        description:
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, dag_id, state, job_type, start_date, end_date, latest_heartbeat, executor_class, hostname, unixname`',
        default: ['id'],
      }),
    ),
    job_state: t.Optional(t.Union([t.String(), t.Null()], { title: 'Job State' })),
    dag_id: t.Optional(t.Union([t.String(), t.Null()], { title: 'Dag Id' })),
    job_type: t.Optional(t.Union([t.String(), t.Null()], { title: 'Job Type' })),
    hostname: t.Optional(t.Union([t.String(), t.Null()], { title: 'Hostname' })),
    executor_class: t.Optional(t.Union([t.String(), t.Null()], { title: 'Executor Class' })),
    teams: t.Optional(t.Array(t.String(), { title: 'Teams' })),
    is_alive: t.Optional(t.Union([t.Boolean(), t.Null()], { title: 'Is Alive' })),
  }),
  get_pluginsQuery: t.Object({
    limit: t.Optional(
      t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Limit', default: 50 }),
    ),
    offset: t.Optional(
      t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Offset', default: 0 }),
    ),
  }),
  get_poolParams: t.Object({ pool_name: t.String({ title: 'Pool Name' }) }),
  delete_poolParams: t.Object({ pool_name: t.String({ title: 'Pool Name' }) }),
  patch_poolParams: t.Object({ pool_name: t.String({ title: 'Pool Name' }) }),
  patch_poolQuery: t.Object({
    update_mask: t.Optional(t.Union([t.Array(t.String()), t.Null()], { title: 'Update Mask' })),
  }),
  get_poolsQuery: t.Object({
    limit: t.Optional(
      t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Limit', default: 50 }),
    ),
    offset: t.Optional(
      t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Offset', default: 0 }),
    ),
    order_by: t.Optional(
      t.Array(t.String(), {
        title: 'Order By',
        description:
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, pool, name`',
        default: ['id'],
      }),
    ),
    pool_name_pattern: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Pool Name Pattern',
        description:
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `pool_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
      }),
    ),
    pool_name_prefix_pattern: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Pool Name Prefix Pattern',
        description:
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
      }),
    ),
  }),
  get_providersQuery: t.Object({
    limit: t.Optional(
      t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Limit', default: 50 }),
    ),
    offset: t.Optional(
      t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Offset', default: 0 }),
    ),
  }),
  get_providerParams: t.Object({ provider_name: t.String({ title: 'Provider Name' }) }),
  list_asset_state_storeParams: t.Object({
    asset_id: t.Integer({ maximum: 9007199254740991, title: 'Asset Id' }),
  }),
  list_asset_state_storeQuery: t.Object({
    limit: t.Optional(
      t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Limit', default: 50 }),
    ),
    offset: t.Optional(
      t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Offset', default: 0 }),
    ),
  }),
  clear_asset_state_storeParams: t.Object({
    asset_id: t.Integer({ maximum: 9007199254740991, title: 'Asset Id' }),
  }),
  get_asset_state_storeParams: t.Object({
    key: t.String({ title: 'Key' }),
    asset_id: t.Integer({ maximum: 9007199254740991, title: 'Asset Id' }),
  }),
  set_asset_state_storeParams: t.Object({
    key: t.String({ title: 'Key' }),
    asset_id: t.Integer({ maximum: 9007199254740991, title: 'Asset Id' }),
  }),
  delete_asset_state_storeParams: t.Object({
    key: t.String({ title: 'Key' }),
    asset_id: t.Integer({ maximum: 9007199254740991, title: 'Asset Id' }),
  }),
  list_task_state_storeParams: t.Object({
    dag_id: t.String({ title: 'Dag Id' }),
    dag_run_id: t.String({ title: 'Dag Run Id' }),
    task_id: t.String({ title: 'Task Id' }),
  }),
  list_task_state_storeQuery: t.Object({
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
    limit: t.Optional(
      t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Limit', default: 50 }),
    ),
    offset: t.Optional(
      t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Offset', default: 0 }),
    ),
    include_reserved: t.Optional(
      t.Boolean({
        title: 'Include Reserved',
        description: 'Include keys starting with ``__airflow_``, which Airflow writes.',
        default: false,
      }),
    ),
  }),
  clear_task_state_storeParams: t.Object({
    dag_id: t.String({ title: 'Dag Id' }),
    dag_run_id: t.String({ title: 'Dag Run Id' }),
    task_id: t.String({ title: 'Task Id' }),
  }),
  clear_task_state_storeQuery: t.Object({
    map_index: t.Optional(
      t.Integer({ minimum: -1, maximum: 9007199254740991, title: 'Map Index', default: -1 }),
    ),
    region_id: t.Optional(
      t.Union([t.String({ format: 'uuid' }), t.Null()], { title: 'Region Id' }),
    ),
    region_index: t.Optional(
      t.Union([t.Integer({ minimum: -1, maximum: 9007199254740991 }), t.Null()], {
        title: 'Region Index',
      }),
    ),
    all_map_indices: t.Optional(t.Boolean({ title: 'All Map Indices', default: false })),
  }),
  get_task_state_storeParams: t.Object({
    key: t.String({ title: 'Key' }),
    dag_id: t.String({ title: 'Dag Id' }),
    dag_run_id: t.String({ title: 'Dag Run Id' }),
    task_id: t.String({ title: 'Task Id' }),
  }),
  get_task_state_storeQuery: t.Object({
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
  }),
  set_task_state_storeParams: t.Object({
    key: t.String({ title: 'Key' }),
    dag_id: t.String({ title: 'Dag Id' }),
    dag_run_id: t.String({ title: 'Dag Run Id' }),
    task_id: t.String({ title: 'Task Id' }),
  }),
  set_task_state_storeQuery: t.Object({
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
  }),
  delete_task_state_storeParams: t.Object({
    key: t.String({ title: 'Key' }),
    dag_id: t.String({ title: 'Dag Id' }),
    dag_run_id: t.String({ title: 'Dag Run Id' }),
    task_id: t.String({ title: 'Task Id' }),
  }),
  delete_task_state_storeQuery: t.Object({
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
  }),
  patch_task_state_storeParams: t.Object({
    key: t.String({ title: 'Key' }),
    dag_id: t.String({ title: 'Dag Id' }),
    dag_run_id: t.String({ title: 'Dag Run Id' }),
    task_id: t.String({ title: 'Task Id' }),
  }),
  patch_task_state_storeQuery: t.Object({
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
  }),
  patch_task_state_storeResponse200: t.Unknown(),
  get_xcom_entryParams: t.Object({
    dag_id: t.String({ title: 'Dag Id' }),
    task_id: t.String({ title: 'Task Id' }),
    dag_run_id: t.String({ title: 'Dag Run Id' }),
    xcom_key: t.String({ title: 'Xcom Key' }),
  }),
  get_xcom_entryQuery: t.Object({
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
    deserialize: t.Optional(t.Boolean({ title: 'Deserialize', default: false })),
    stringify: t.Optional(t.Boolean({ title: 'Stringify', default: false })),
  }),
  get_xcom_entryResponse200: t.Union([XComResponseNativeSchema, XComResponseStringSchema], {
    title: 'Response Get Xcom Entry',
  }),
  delete_xcom_entryParams: t.Object({
    dag_id: t.String({ title: 'Dag Id' }),
    task_id: t.String({ title: 'Task Id' }),
    dag_run_id: t.String({ title: 'Dag Run Id' }),
    xcom_key: t.String({ title: 'Xcom Key' }),
  }),
  delete_xcom_entryQuery: t.Object({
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
  }),
  update_xcom_entryParams: t.Object({
    dag_id: t.String({ title: 'Dag Id' }),
    task_id: t.String({ title: 'Task Id' }),
    dag_run_id: t.String({ title: 'Dag Run Id' }),
    xcom_key: t.String({ title: 'Xcom Key' }),
  }),
  get_xcom_entriesParams: t.Object({
    dag_id: t.String({ title: 'Dag Id' }),
    dag_run_id: t.String({ title: 'Dag Run Id' }),
    task_id: t.String({ title: 'Task Id' }),
  }),
  get_xcom_entriesQuery: t.Object({
    xcom_key: t.Optional(t.Union([t.String(), t.Null()], { title: 'Xcom Key' })),
    map_index: t.Optional(
      t.Union([t.Integer({ minimum: -1, maximum: 9007199254740991 }), t.Null()], {
        title: 'Map Index',
      }),
    ),
    region_id: t.Optional(
      t.Union([t.String({ format: 'uuid' }), t.Null()], { title: 'Region Id' }),
    ),
    region_index: t.Optional(
      t.Union([t.Integer({ minimum: -1, maximum: 9007199254740991 }), t.Null()], {
        title: 'Region Index',
      }),
    ),
    exclude_internal_keys: t.Optional(
      t.Boolean({
        title: 'Exclude Internal Keys',
        description:
          'Leave out XComs whose keys Airflow reserves for itself, such as loop decision reasons and cross-Dag clear targets.',
        default: false,
      }),
    ),
    limit: t.Optional(
      t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Limit', default: 50 }),
    ),
    offset: t.Optional(
      t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Offset', default: 0 }),
    ),
    xcom_key_pattern: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xcom Key Pattern',
        description:
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `xcom_key_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
      }),
    ),
    xcom_key_prefix_pattern: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Xcom Key Prefix Pattern',
        description:
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
      }),
    ),
    dag_display_name_pattern: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Dag Display Name Pattern',
        description:
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `dag_display_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
      }),
    ),
    dag_display_name_prefix_pattern: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Dag Display Name Prefix Pattern',
        description:
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
      }),
    ),
    run_id_pattern: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Run Id Pattern',
        description:
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `run_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
      }),
    ),
    run_id_prefix_pattern: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Run Id Prefix Pattern',
        description:
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
      }),
    ),
    task_id_pattern: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Task Id Pattern',
        description:
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `task_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
      }),
    ),
    task_id_prefix_pattern: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Task Id Prefix Pattern',
        description:
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
      }),
    ),
    map_index_filter: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Map Index Filter' }),
    ),
    logical_date_gte: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Logical Date Gte' })),
    logical_date_gt: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Logical Date Gt' })),
    logical_date_lte: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Logical Date Lte' })),
    logical_date_lt: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Logical Date Lt' })),
    run_after_gte: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Run After Gte' })),
    run_after_gt: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Run After Gt' })),
    run_after_lte: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Run After Lte' })),
    run_after_lt: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Run After Lt' })),
    teams: t.Optional(t.Array(t.String(), { title: 'Teams' })),
    order_by: t.Optional(
      t.Array(t.String(), {
        title: 'Order By',
        description:
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `key, dag_id, run_id, task_id, map_index, region_id, region_index, timestamp, run_after`',
        default: ['dag_id', 'task_id', 'run_id', 'region_id', 'region_index', 'key'],
      }),
    ),
  }),
  create_xcom_entryParams: t.Object({
    dag_id: t.String({ title: 'Dag Id' }),
    task_id: t.String({ title: 'Task Id' }),
    dag_run_id: t.String({ title: 'Dag Run Id' }),
  }),
  get_task_instanceParams: t.Object({
    dag_id: t.String({ title: 'Dag Id' }),
    dag_run_id: t.String({ title: 'Dag Run Id' }),
    task_id: t.String({ title: 'Task Id' }),
  }),
  get_task_instanceQuery: t.Object({
    region_id: t.Optional(
      t.Union([t.String({ format: 'uuid' }), t.Null()], { title: 'Region Id' }),
    ),
    region_index: t.Optional(
      t.Union([t.Integer({ minimum: -1, maximum: 9007199254740991 }), t.Null()], {
        title: 'Region Index',
      }),
    ),
  }),
  delete_task_instanceParams: t.Object({
    dag_id: t.String({ title: 'Dag Id' }),
    dag_run_id: t.String({ title: 'Dag Run Id' }),
    task_id: t.String({ title: 'Task Id' }),
  }),
  delete_task_instanceQuery: t.Object({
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
  }),
  delete_task_instanceResponse200: t.Unknown(),
  patch_task_instanceParams: t.Object({
    dag_id: t.String({ title: 'Dag Id' }),
    dag_run_id: t.String({ title: 'Dag Run Id' }),
    task_id: t.String({ title: 'Task Id' }),
  }),
  patch_task_instanceQuery: t.Object({
    map_index: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Map Index' }),
    ),
    update_mask: t.Optional(t.Union([t.Array(t.String()), t.Null()], { title: 'Update Mask' })),
    region_id: t.Optional(
      t.Union([t.String({ format: 'uuid' }), t.Null()], { title: 'Region Id' }),
    ),
    region_index: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Region Index' }),
    ),
  }),
  get_mapped_task_instancesParams: t.Object({
    dag_id: t.String({ title: 'Dag Id' }),
    dag_run_id: t.String({ title: 'Dag Run Id' }),
    task_id: t.String({ title: 'Task Id' }),
  }),
  get_mapped_task_instancesQuery: t.Object({
    region_id: t.Optional(
      t.Union([t.String({ format: 'uuid' }), t.Null()], { title: 'Region Id' }),
    ),
    region_index: t.Optional(
      t.Union([t.Integer({ minimum: -1, maximum: 9007199254740991 }), t.Null()], {
        title: 'Region Index',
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
    updated_at_gte: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Updated At Gte' })),
    updated_at_gt: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Updated At Gt' })),
    updated_at_lte: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Updated At Lte' })),
    updated_at_lt: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Updated At Lt' })),
    duration_gte: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Duration Gte' })),
    duration_gt: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Duration Gt' })),
    duration_lte: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Duration Lte' })),
    duration_lt: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Duration Lt' })),
    state: t.Optional(t.Array(t.String(), { title: 'State' })),
    pool: t.Optional(t.Array(t.String(), { title: 'Pool' })),
    pool_name_pattern: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Pool Name Pattern',
        description:
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `pool_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
      }),
    ),
    pool_name_prefix_pattern: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Pool Name Prefix Pattern',
        description:
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
      }),
    ),
    queue: t.Optional(t.Array(t.String(), { title: 'Queue' })),
    queue_name_pattern: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Queue Name Pattern',
        description:
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `queue_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
      }),
    ),
    queue_name_prefix_pattern: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Queue Name Prefix Pattern',
        description:
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
      }),
    ),
    executor: t.Optional(t.Array(t.String(), { title: 'Executor' })),
    version_number: t.Optional(
      t.Array(t.Integer({ maximum: 9007199254740991 }), { title: 'Version Number' }),
    ),
    try_number: t.Optional(
      t.Array(t.Integer({ maximum: 9007199254740991 }), { title: 'Try Number' }),
    ),
    operator: t.Optional(t.Array(t.String(), { title: 'Operator' })),
    operator_name_pattern: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Operator Name Pattern',
        description:
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `operator_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
      }),
    ),
    operator_name_prefix_pattern: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Operator Name Prefix Pattern',
        description:
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
      }),
    ),
    map_index: t.Optional(
      t.Array(t.Integer({ maximum: 9007199254740991 }), { title: 'Map Index' }),
    ),
    rendered_map_index_pattern: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Rendered Map Index Pattern',
        description:
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `rendered_map_index_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
      }),
    ),
    rendered_map_index_prefix_pattern: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Rendered Map Index Prefix Pattern',
        description:
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
      }),
    ),
    limit: t.Optional(
      t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Limit', default: 50 }),
    ),
    offset: t.Optional(
      t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Offset', default: 0 }),
    ),
    order_by: t.Optional(
      t.Array(t.String(), {
        title: 'Order By',
        description:
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, state, duration, start_date, end_date, map_index, try_number, logical_date, run_after, data_interval_start, data_interval_end, rendered_map_index, operator`',
        default: ['map_index'],
      }),
    ),
  }),
  get_task_instance_dependencies_by_map_indexParams: t.Object({
    dag_id: t.String({ title: 'Dag Id' }),
    dag_run_id: t.String({ title: 'Dag Run Id' }),
    task_id: t.String({ title: 'Task Id' }),
    map_index: t.Integer({ maximum: 9007199254740991, title: 'Map Index' }),
  }),
  get_task_instance_dependencies_by_map_indexQuery: t.Object({
    region_id: t.Optional(
      t.Union([t.String({ format: 'uuid' }), t.Null()], { title: 'Region Id' }),
    ),
    region_index: t.Optional(
      t.Union([t.Integer({ minimum: -1, maximum: 9007199254740991 }), t.Null()], {
        title: 'Region Index',
      }),
    ),
  }),
  get_task_instance_dependenciesParams: t.Object({
    dag_id: t.String({ title: 'Dag Id' }),
    dag_run_id: t.String({ title: 'Dag Run Id' }),
    task_id: t.String({ title: 'Task Id' }),
  }),
  get_task_instance_dependenciesQuery: t.Object({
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
  }),
  get_task_instance_triesParams: t.Object({
    dag_id: t.String({ title: 'Dag Id' }),
    dag_run_id: t.String({ title: 'Dag Run Id' }),
    task_id: t.String({ title: 'Task Id' }),
  }),
  get_task_instance_triesQuery: t.Object({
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
  }),
  get_mapped_task_instance_triesParams: t.Object({
    dag_id: t.String({ title: 'Dag Id' }),
    dag_run_id: t.String({ title: 'Dag Run Id' }),
    task_id: t.String({ title: 'Task Id' }),
    map_index: t.Integer({ maximum: 9007199254740991, title: 'Map Index' }),
  }),
  get_mapped_task_instance_triesQuery: t.Object({
    region_id: t.Optional(
      t.Union([t.String({ format: 'uuid' }), t.Null()], { title: 'Region Id' }),
    ),
    region_index: t.Optional(
      t.Union([t.Integer({ minimum: -1, maximum: 9007199254740991 }), t.Null()], {
        title: 'Region Index',
      }),
    ),
  }),
  get_mapped_task_instanceParams: t.Object({
    dag_id: t.String({ title: 'Dag Id' }),
    dag_run_id: t.String({ title: 'Dag Run Id' }),
    task_id: t.String({ title: 'Task Id' }),
    map_index: t.Integer({ maximum: 9007199254740991, title: 'Map Index' }),
  }),
  get_mapped_task_instanceQuery: t.Object({
    region_id: t.Optional(
      t.Union([t.String({ format: 'uuid' }), t.Null()], { title: 'Region Id' }),
    ),
    region_index: t.Optional(
      t.Union([t.Integer({ minimum: -1, maximum: 9007199254740991 }), t.Null()], {
        title: 'Region Index',
      }),
    ),
  }),
  patch_task_instance_by_map_indexParams: t.Object({
    dag_id: t.String({ title: 'Dag Id' }),
    dag_run_id: t.String({ title: 'Dag Run Id' }),
    task_id: t.String({ title: 'Task Id' }),
    map_index: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
      title: 'Map Index',
    }),
  }),
  patch_task_instance_by_map_indexQuery: t.Object({
    update_mask: t.Optional(t.Union([t.Array(t.String()), t.Null()], { title: 'Update Mask' })),
    region_id: t.Optional(
      t.Union([t.String({ format: 'uuid' }), t.Null()], { title: 'Region Id' }),
    ),
    region_index: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Region Index' }),
    ),
  }),
  get_task_instancesParams: t.Object({
    dag_id: t.String({ title: 'Dag Id' }),
    dag_run_id: t.String({ title: 'Dag Run Id' }),
  }),
  get_task_instancesQuery: t.Object({
    region_id: t.Optional(
      t.Union([t.String({ format: 'uuid' }), t.Null()], { title: 'Region Id' }),
    ),
    region_index: t.Optional(
      t.Union([t.Integer({ minimum: -1, maximum: 9007199254740991 }), t.Null()], {
        title: 'Region Index',
      }),
    ),
    loop_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Loop Id',
        description: 'Task group id of a loop; matches every instance it produced.',
      }),
    ),
    iteration: t.Optional(
      t.Union([t.Integer({ minimum: 1, maximum: 9007199254740991 }), t.Null()], {
        title: 'Iteration',
        description: 'Narrow ``loop_id`` to a single pass of that loop. Iterations count from one.',
      }),
    ),
    cursor: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Cursor',
        description:
          'Cursor for keyset-based pagination. Pass an empty string for the first page, then use ``next_cursor`` from the response. When ``cursor`` is provided, ``offset`` is ignored.',
      }),
    ),
    task_id: t.Optional(t.Union([t.String(), t.Null()], { title: 'Task Id' })),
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
    updated_at_gte: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Updated At Gte' })),
    updated_at_gt: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Updated At Gt' })),
    updated_at_lte: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Updated At Lte' })),
    updated_at_lt: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Updated At Lt' })),
    duration_gte: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Duration Gte' })),
    duration_gt: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Duration Gt' })),
    duration_lte: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Duration Lte' })),
    duration_lt: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Duration Lt' })),
    task_display_name_pattern: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Task Display Name Pattern',
        description:
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `task_display_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
      }),
    ),
    task_display_name_prefix_pattern: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Task Display Name Prefix Pattern',
        description:
          'Case-sensitive prefix match on task display name (`_task_display_property_value` else `task_id`). Index-friendly alternative to `task_display_name_pattern`; on large databases combine with `dag_id_prefix_pattern` (or a specific Dag in the path) so composite indexes apply. See "Filtering with pattern parameters".',
      }),
    ),
    task_group_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Task Group Id',
        description:
          'Filter by exact task group ID. Returns all tasks within the specified task group.',
      }),
    ),
    dag_id_pattern: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Dag Id Pattern',
        description:
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `dag_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
      }),
    ),
    dag_id_prefix_pattern: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Dag Id Prefix Pattern',
        description:
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
      }),
    ),
    run_id_pattern: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Run Id Pattern',
        description:
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `run_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
      }),
    ),
    run_id_prefix_pattern: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Run Id Prefix Pattern',
        description:
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
      }),
    ),
    state: t.Optional(t.Array(t.String(), { title: 'State' })),
    pool: t.Optional(t.Array(t.String(), { title: 'Pool' })),
    pool_name_pattern: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Pool Name Pattern',
        description:
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `pool_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
      }),
    ),
    pool_name_prefix_pattern: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Pool Name Prefix Pattern',
        description:
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
      }),
    ),
    queue: t.Optional(t.Array(t.String(), { title: 'Queue' })),
    queue_name_pattern: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Queue Name Pattern',
        description:
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `queue_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
      }),
    ),
    queue_name_prefix_pattern: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Queue Name Prefix Pattern',
        description:
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
      }),
    ),
    executor: t.Optional(t.Array(t.String(), { title: 'Executor' })),
    version_number: t.Optional(
      t.Array(t.Integer({ maximum: 9007199254740991 }), { title: 'Version Number' }),
    ),
    teams: t.Optional(t.Array(t.String(), { title: 'Teams' })),
    try_number: t.Optional(
      t.Array(t.Integer({ maximum: 9007199254740991 }), { title: 'Try Number' }),
    ),
    operator: t.Optional(t.Array(t.String(), { title: 'Operator' })),
    operator_name_pattern: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Operator Name Pattern',
        description:
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `operator_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
      }),
    ),
    operator_name_prefix_pattern: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Operator Name Prefix Pattern',
        description:
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
      }),
    ),
    map_index: t.Optional(
      t.Array(t.Integer({ maximum: 9007199254740991 }), { title: 'Map Index' }),
    ),
    rendered_map_index_pattern: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Rendered Map Index Pattern',
        description:
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `rendered_map_index_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
      }),
    ),
    rendered_map_index_prefix_pattern: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Rendered Map Index Prefix Pattern',
        description:
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
      }),
    ),
    limit: t.Optional(
      t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Limit', default: 50 }),
    ),
    offset: t.Optional(
      t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Offset', default: 0 }),
    ),
    order_by: t.Optional(
      t.Array(t.String(), {
        title: 'Order By',
        description:
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, state, duration, start_date, end_date, map_index, try_number, logical_date, run_after, data_interval_start, data_interval_end, rendered_map_index, operator`',
        default: ['map_index'],
      }),
    ),
  }),
  bulk_task_instancesParams: t.Object({
    dag_id: t.String({ title: 'Dag Id' }),
    dag_run_id: t.String({ title: 'Dag Run Id' }),
  }),
  get_task_instances_batchParams: t.Object({
    dag_id: t.Literal('~', { title: 'Dag Id' }),
    dag_run_id: t.Literal('~', { title: 'Dag Run Id' }),
  }),
  get_task_instance_try_detailsParams: t.Object({
    dag_id: t.String({ title: 'Dag Id' }),
    dag_run_id: t.String({ title: 'Dag Run Id' }),
    task_id: t.String({ title: 'Task Id' }),
    task_try_number: t.Integer({ maximum: 9007199254740991, title: 'Task Try Number' }),
  }),
  get_task_instance_try_detailsQuery: t.Object({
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
  }),
  get_mapped_task_instance_try_detailsParams: t.Object({
    dag_id: t.String({ title: 'Dag Id' }),
    dag_run_id: t.String({ title: 'Dag Run Id' }),
    task_id: t.String({ title: 'Task Id' }),
    task_try_number: t.Integer({ maximum: 9007199254740991, title: 'Task Try Number' }),
    map_index: t.Integer({ maximum: 9007199254740991, title: 'Map Index' }),
  }),
  get_mapped_task_instance_try_detailsQuery: t.Object({
    region_id: t.Optional(
      t.Union([t.String({ format: 'uuid' }), t.Null()], { title: 'Region Id' }),
    ),
    region_index: t.Optional(
      t.Union([t.Integer({ minimum: -1, maximum: 9007199254740991 }), t.Null()], {
        title: 'Region Index',
      }),
    ),
  }),
  post_clear_task_instancesParams: t.Object({ dag_id: t.String({ title: 'Dag Id' }) }),
  patch_task_group_instancesParams: t.Object({
    dag_id: t.String({ title: 'Dag Id' }),
    dag_run_id: t.String({ title: 'Dag Run Id' }),
    group_id: t.String({ title: 'Group Id' }),
  }),
  patch_task_group_instancesQuery: t.Object({
    update_mask: t.Optional(t.Union([t.Array(t.String()), t.Null()], { title: 'Update Mask' })),
    region_id: t.Optional(
      t.Union([t.String({ format: 'uuid' }), t.Null()], { title: 'Region Id' }),
    ),
    region_index: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Region Index' }),
    ),
  }),
  patch_task_group_instances_dry_runParams: t.Object({
    dag_id: t.String({ title: 'Dag Id' }),
    dag_run_id: t.String({ title: 'Dag Run Id' }),
    group_id: t.String({ title: 'Group Id' }),
  }),
  patch_task_group_instances_dry_runQuery: t.Object({
    region_id: t.Optional(
      t.Union([t.String({ format: 'uuid' }), t.Null()], { title: 'Region Id' }),
    ),
    region_index: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Region Index' }),
    ),
  }),
  patch_task_instance_dry_run_by_map_indexParams: t.Object({
    dag_id: t.String({ title: 'Dag Id' }),
    dag_run_id: t.String({ title: 'Dag Run Id' }),
    task_id: t.String({ title: 'Task Id' }),
    map_index: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
      title: 'Map Index',
    }),
  }),
  patch_task_instance_dry_run_by_map_indexQuery: t.Object({
    update_mask: t.Optional(t.Union([t.Array(t.String()), t.Null()], { title: 'Update Mask' })),
    region_id: t.Optional(
      t.Union([t.String({ format: 'uuid' }), t.Null()], { title: 'Region Id' }),
    ),
    region_index: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Region Index' }),
    ),
  }),
  patch_task_instance_dry_runParams: t.Object({
    dag_id: t.String({ title: 'Dag Id' }),
    dag_run_id: t.String({ title: 'Dag Run Id' }),
    task_id: t.String({ title: 'Task Id' }),
  }),
  patch_task_instance_dry_runQuery: t.Object({
    map_index: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Map Index' }),
    ),
    update_mask: t.Optional(t.Union([t.Array(t.String()), t.Null()], { title: 'Update Mask' })),
    region_id: t.Optional(
      t.Union([t.String({ format: 'uuid' }), t.Null()], { title: 'Region Id' }),
    ),
    region_index: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Region Index' }),
    ),
  }),
  get_tasksParams: t.Object({ dag_id: t.String({ title: 'Dag Id' }) }),
  get_tasksQuery: t.Object({
    order_by: t.Optional(t.String({ title: 'Order By', default: 'task_id' })),
  }),
  get_taskParams: t.Object({ dag_id: t.String({ title: 'Dag Id' }), task_id: t.Unknown() }),
  get_taskQuery: t.Object({
    version_number: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Version Number' }),
    ),
  }),
  get_triggersQuery: t.Object({
    limit: t.Optional(
      t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Limit', default: 50 }),
    ),
    offset: t.Optional(
      t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Offset', default: 0 }),
    ),
    order_by: t.Optional(
      t.Array(t.String(), {
        title: 'Order By',
        description:
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, created_date, consecutive_failures, last_failed_at, last_event_at`',
        default: ['id'],
      }),
    ),
    kind: t.Optional(
      t.Array(
        t.UnionEnum(['task', 'callback', 'asset_watcher'], {
          title: 'TriggerKind',
          description:
            'What a trigger runs for, worked out from what it is used by rather than stored.',
          default: undefined,
        }),
        { title: 'Kind', description: 'Return only triggers of these kinds.' },
      ),
    ),
    status: t.Optional(
      t.Array(
        t.UnionEnum(['pending', 'running', 'failing', 'orphaned'], {
          title: 'TriggerStatus',
          description:
            "How a trigger is doing, worked out the same way for every kind from its row and its triggerer's heartbeat.",
          default: undefined,
        }),
        { title: 'Status', description: 'Return only triggers with one of these statuses.' },
      ),
    ),
    triggerer_hostname: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Triggerer Hostname',
        description: 'Return only the triggers assigned to the triggerer on this host.',
      }),
    ),
    dag_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Dag Id',
        description: "Return only the triggers of this Dag's task instances and callbacks.",
      }),
    ),
    asset_id: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        title: 'Asset Id',
        description: "Return only the triggers of this asset's watchers.",
      }),
    ),
    scheduled_dag_id: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Scheduled Dag Id',
        description:
          'Return only the triggers of watchers on assets this Dag is scheduled on, directly or by an asset name or URI reference.',
      }),
    ),
    teams: t.Optional(
      t.Array(t.String(), {
        title: 'Teams',
        description: 'Return only the triggers of these teams.',
      }),
    ),
  }),
  get_triggerParams: t.Object({
    trigger_id: t.Integer({ maximum: 9007199254740991, title: 'Trigger Id' }),
  }),
  get_variableParams: t.Object({ variable_key: t.String({ title: 'Variable Key' }) }),
  delete_variableParams: t.Object({ variable_key: t.String({ title: 'Variable Key' }) }),
  patch_variableParams: t.Object({ variable_key: t.String({ title: 'Variable Key' }) }),
  patch_variableQuery: t.Object({
    update_mask: t.Optional(t.Union([t.Array(t.String()), t.Null()], { title: 'Update Mask' })),
  }),
  get_variablesQuery: t.Object({
    limit: t.Optional(
      t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Limit', default: 50 }),
    ),
    offset: t.Optional(
      t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Offset', default: 0 }),
    ),
    order_by: t.Optional(
      t.Array(t.String(), {
        title: 'Order By',
        description:
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `key, id, _val, description, is_encrypted, team_name`',
        default: ['id'],
      }),
    ),
    variable_key_pattern: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Variable Key Pattern',
        description:
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `variable_key_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
      }),
    ),
    variable_key_prefix_pattern: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Variable Key Prefix Pattern',
        description:
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
      }),
    ),
  }),
  get_logParams: t.Object({
    dag_id: t.String({ title: 'Dag Id' }),
    dag_run_id: t.String({ title: 'Dag Run Id' }),
    task_id: t.String({ title: 'Task Id' }),
    try_number: t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Try Number' }),
  }),
  get_logQuery: t.Object({
    full_content: t.Optional(t.Boolean({ title: 'Full Content', default: false })),
    token: t.Optional(t.Union([t.String(), t.Null()], { title: 'Token' })),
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
  }),
  get_logHeaders: t.Object({
    accept: t.Optional(
      t.UnionEnum(['application/json', 'application/x-ndjson', '*/*'], {
        title: 'Accept',
        default: '*/*',
      }),
    ),
  }),
  get_external_log_urlParams: t.Object({
    dag_id: t.String({ title: 'Dag Id' }),
    dag_run_id: t.String({ title: 'Dag Run Id' }),
    task_id: t.String({ title: 'Task Id' }),
    try_number: t.Integer({ maximum: 9007199254740991, exclusiveMinimum: 0, title: 'Try Number' }),
  }),
  get_external_log_urlQuery: t.Object({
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
  }),
  reparse_dag_fileParams: t.Object({ file_token: t.String({ title: 'File Token' }) }),
  reparse_dag_fileResponse201: t.Unknown(),
  get_dag_tagsQuery: t.Object({
    limit: t.Optional(
      t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Limit', default: 50 }),
    ),
    offset: t.Optional(
      t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Offset', default: 0 }),
    ),
    order_by: t.Optional(
      t.Array(t.String(), {
        title: 'Order By',
        description:
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `name`',
        default: ['name'],
      }),
    ),
    tag_name_pattern: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Tag Name Pattern',
        description:
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `tag_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
      }),
    ),
    tag_name_prefix_pattern: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Tag Name Prefix Pattern',
        description:
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
      }),
    ),
  }),
  get_dag_version_diffParams: t.Object({ dag_id: t.String({ title: 'Dag Id' }) }),
  get_dag_version_diffQuery: t.Object({
    base_version_number: t.Integer({
      maximum: 9007199254740991,
      exclusiveMinimum: 0,
      title: 'Base Version Number',
      description: 'Version to compare from.',
    }),
    target_version_number: t.Integer({
      maximum: 9007199254740991,
      exclusiveMinimum: 0,
      title: 'Target Version Number',
      description: 'Version to compare to.',
    }),
    max_changes: t.Optional(
      t.Integer({
        maximum: 5000,
        exclusiveMinimum: 0,
        title: 'Max Changes',
        description:
          'Largest number of records `changes` may hold. A repeat of a path already recorded does not count towards it, and `truncated` says whether the bound dropped anything.',
        default: 500,
      }),
    ),
  }),
  get_dag_versionParams: t.Object({
    dag_id: t.String({ title: 'Dag Id' }),
    version_number: t.Integer({ maximum: 9007199254740991, title: 'Version Number' }),
  }),
  get_dag_versionsParams: t.Object({ dag_id: t.String({ title: 'Dag Id' }) }),
  get_dag_versionsQuery: t.Object({
    limit: t.Optional(
      t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Limit', default: 50 }),
    ),
    offset: t.Optional(
      t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Offset', default: 0 }),
    ),
    version_number: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Version Number' })),
    bundle_name: t.Optional(t.String({ title: 'Bundle Name' })),
    bundle_version: t.Optional(t.Union([t.String(), t.Null()], { title: 'Bundle Version' })),
    order_by: t.Optional(
      t.Array(t.String(), {
        title: 'Order By',
        description:
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, version_number, bundle_name, bundle_version`',
        default: ['id'],
      }),
    ),
  }),
  get_hitl_detailParams: t.Object({
    dag_id: t.String({ title: 'Dag Id' }),
    dag_run_id: t.String({ title: 'Dag Run Id' }),
    task_id: t.String({ title: 'Task Id' }),
    map_index: t.Integer({ maximum: 9007199254740991, title: 'Map Index' }),
  }),
  get_hitl_detailQuery: t.Object({
    region_id: t.Optional(
      t.Union([t.String({ format: 'uuid' }), t.Null()], { title: 'Region Id' }),
    ),
    region_index: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Region Index' }),
    ),
  }),
  update_hitl_detailParams: t.Object({
    dag_id: t.String({ title: 'Dag Id' }),
    dag_run_id: t.String({ title: 'Dag Run Id' }),
    task_id: t.String({ title: 'Task Id' }),
    map_index: t.Integer({ maximum: 9007199254740991, title: 'Map Index' }),
  }),
  update_hitl_detailQuery: t.Object({
    region_id: t.Optional(
      t.Union([t.String({ format: 'uuid' }), t.Null()], { title: 'Region Id' }),
    ),
    region_index: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Region Index' }),
    ),
  }),
  get_hitl_detail_try_detailParams: t.Object({
    dag_id: t.String({ title: 'Dag Id' }),
    dag_run_id: t.String({ title: 'Dag Run Id' }),
    task_id: t.String({ title: 'Task Id' }),
    map_index: t.Integer({ maximum: 9007199254740991, title: 'Map Index' }),
    try_number: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
      title: 'Try Number',
    }),
  }),
  get_hitl_detail_try_detailQuery: t.Object({
    region_id: t.Optional(
      t.Union([t.String({ format: 'uuid' }), t.Null()], { title: 'Region Id' }),
    ),
    region_index: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Region Index' }),
    ),
  }),
  get_hitl_detailsParams: t.Object({
    dag_id: t.String({ title: 'Dag Id' }),
    dag_run_id: t.String({ title: 'Dag Run Id' }),
  }),
  get_hitl_detailsQuery: t.Object({
    region_id: t.Optional(
      t.Union([t.String({ format: 'uuid' }), t.Null()], { title: 'Region Id' }),
    ),
    region_index: t.Optional(
      t.Union([t.Integer({ minimum: -1, maximum: 9007199254740991 }), t.Null()], {
        title: 'Region Index',
      }),
    ),
    limit: t.Optional(
      t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Limit', default: 50 }),
    ),
    offset: t.Optional(
      t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Offset', default: 0 }),
    ),
    order_by: t.Optional(
      t.Array(t.String(), {
        title: 'Order By',
        description:
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `ti_id, subject, responded_at, created_at, responded_by_user_id, responded_by_user_name, dag_id, run_id, task_display_name, run_after, rendered_map_index, task_instance_operator, task_instance_state`',
        default: ['ti_id'],
      }),
    ),
    dag_id_pattern: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Dag Id Pattern',
        description:
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `dag_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
      }),
    ),
    dag_id_prefix_pattern: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Dag Id Prefix Pattern',
        description:
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
      }),
    ),
    task_id: t.Optional(t.Union([t.String(), t.Null()], { title: 'Task Id' })),
    task_id_pattern: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Task Id Pattern',
        description:
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `task_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
      }),
    ),
    task_id_prefix_pattern: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Task Id Prefix Pattern',
        description:
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
      }),
    ),
    map_index: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Map Index' }),
    ),
    state: t.Optional(t.Array(t.String(), { title: 'State' })),
    teams: t.Optional(t.Array(t.String(), { title: 'Teams' })),
    response_received: t.Optional(t.Union([t.Boolean(), t.Null()], { title: 'Response Received' })),
    responded_by_user_id: t.Optional(t.Array(t.String(), { title: 'Responded By User Id' })),
    responded_by_user_name: t.Optional(t.Array(t.String(), { title: 'Responded By User Name' })),
    subject_search: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Subject Search',
        description:
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `subject_search` on large tables — see "Filtering with pattern parameters".',
      }),
    ),
    body_search: t.Optional(
      t.Union([t.String(), t.Null()], {
        title: 'Body Search',
        description:
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `body_search` on large tables — see "Filtering with pattern parameters".',
      }),
    ),
    created_at_gte: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Created At Gte' })),
    created_at_gt: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Created At Gt' })),
    created_at_lte: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Created At Lte' })),
    created_at_lt: t.Optional(t.Union([t.Date(), t.Null()], { title: 'Created At Lt' })),
  }),
  loginQuery: t.Object({ next: t.Optional(t.Union([t.String(), t.Null()], { title: 'Next' })) }),
  loginResponse200: t.Unknown(),
  logoutResponse200: t.Unknown(),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
