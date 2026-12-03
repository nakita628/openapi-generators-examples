import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AssetAliasCollectionResponseSchema,
  AssetCollectionResponseSchema,
  AssetEventCollectionResponseSchema,
  AssetEventResponseSchema,
  AssetResponseSchema,
  AssetStateStoreCollectionResponseSchema,
  AssetStateStoreResponseSchema,
  AsyncConnectionTestResponseSchema,
  BackfillCollectionResponseSchema,
  BackfillDagRunCollectionResponseSchema,
  BackfillPostBodySchema,
  BackfillResponseSchema,
  BulkBodyBulkDAGBodySchema,
  BulkBodyConnectionBodySchema,
  BulkBodyPoolBodySchema,
  BulkBodyVariableBodySchema,
  BulkCreateActionBulkDAGRunBodySchema,
  BulkCreateActionBulkTaskInstanceBodySchema,
  BulkDAGRunBodySchema,
  BulkDeleteActionBulkDAGRunBodySchema,
  BulkDeleteActionBulkTaskInstanceBodySchema,
  BulkResponseSchema,
  BulkUpdateActionBulkDAGRunBodySchema,
  BulkUpdateActionBulkTaskInstanceBodySchema,
  ClearPartitionsResponseSchema,
  ClearTaskInstanceCollectionResponseSchema,
  CliLoginMetadataResponseSchema,
  ConfigSchema,
  ConnectionBodySchema,
  ConnectionCollectionResponseSchema,
  ConnectionResponseSchema,
  ConnectionTestQueuedResponseSchema,
  ConnectionTestRequestBodySchema,
  ConnectionTestResponseSchema,
  CreateAssetEventsBodySchema,
  DAGCollectionResponseSchema,
  DAGDetailsResponseSchema,
  DAGResponseSchema,
  DAGRunCollectionResponseSchema,
  DAGRunResponseSchema,
  DAGSourceResponseSchema,
  DAGTagCollectionResponseSchema,
  DAGVersionCollectionResponseSchema,
  DAGWarningCollectionResponseSchema,
  DagBundleCollectionResponseSchema,
  DagBundleDetailResponseSchema,
  DagBundleFileCollectionResponseSchema,
  DagRunMutableStatesSchema,
  DagRunStateSchema,
  DagSchedulingStateSchema,
  DagStatsCollectionResponseSchema,
  DagVersionDiffResponseSchema,
  DagVersionResponseSchema,
  DagWarningTypeSchema,
  DryRunBackfillCollectionResponseSchema,
  EventLogCollectionResponseSchema,
  EventLogResponseSchema,
  ExternalLogUrlResponseSchema,
  ExtraLinkCollectionResponseSchema,
  HITLDetailCollectionSchema,
  HITLDetailHistorySchema,
  HITLDetailResponseSchema,
  HITLDetailSchema,
  HealthInfoResponseSchema,
  ImportErrorCollectionResponseSchema,
  ImportErrorResponseSchema,
  JobCollectionResponseSchema,
  JsonValueSchema,
  PluginCollectionResponseSchema,
  PluginImportErrorCollectionResponseSchema,
  PoolBodySchema,
  PoolCollectionResponseSchema,
  PoolResponseSchema,
  ProviderCollectionResponseSchema,
  ProviderDetailsResponseSchema,
  QueuedEventCollectionResponseSchema,
  QueuedEventResponseSchema,
  TaskCollectionResponseSchema,
  TaskDependencyCollectionResponseSchema,
  TaskInstanceCollectionResponseSchema,
  TaskInstanceHistoryCollectionResponseSchema,
  TaskInstanceHistoryResponseSchema,
  TaskInstanceResponseSchema,
  TaskInstanceStateSchema,
  TaskInstancesLogResponseSchema,
  TaskResponseSchema,
  TaskStateStoreCollectionResponseSchema,
  TaskStateStoreResponseSchema,
  TriggerCollectionResponseSchema,
  TriggerDetailResponseSchema,
  TriggerKindSchema,
  TriggerStatusSchema,
  VariableBodySchema,
  VariableCollectionResponseSchema,
  VariableResponseSchema,
  VersionInfoSchema,
  XComCollectionResponseSchema,
  XComResponseNativeSchema,
  XComResponseStringSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV2Assets: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 0',
        'offset?': 'number.integer >= 0',
        'name_pattern?': type('string | null').describe(
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        ),
        'name_prefix_pattern?': type('string | null').describe(
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        ),
        'uri?': type('string[]').describe(
          'Exact-match filter on the full asset URI. Compiles to an indexed equality comparison (``uri = ...``). Repeat the parameter (``?uri=a&uri=b``) to match multiple assets.',
        ),
        'uri_pattern?': type('string | null').describe(
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `uri_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        ),
        'uri_prefix_pattern?': type('string | null').describe(
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        ),
        'dag_ids?': 'string[]',
        'trigger_id?': type('number.integer | null').describe(
          "Return only the assets this trigger's watchers watch.",
        ),
        'only_active?': 'boolean',
        'order_by?': type('string[]').describe(
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, name, uri, created_at, updated_at`',
        ),
      }),
    )
    .output(AssetCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AssetsAliases: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 0',
        'offset?': 'number.integer >= 0',
        'name_pattern?': type('string | null').describe(
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        ),
        'name_prefix_pattern?': type('string | null').describe(
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        ),
        'order_by?': type('string[]').describe(
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, name`',
        ),
      }),
    )
    .output(AssetAliasCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AssetsAliasesAssetAliasId: t.procedure
    .input(type({ asset_alias_id: 'number.integer' }))
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AssetsEvents: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 0',
        'offset?': 'number.integer >= 0',
        'order_by?': type('string[]').describe(
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `source_task_id, source_dag_id, source_run_id, source_map_index, timestamp`',
        ),
        'asset_id?': 'number.integer | null',
        'trigger_id?': type('number.integer | null').describe(
          "Return only the events of the assets this trigger's watchers watch.",
        ),
        'source_dag_id?': 'string | null',
        'source_task_id?': 'string | null',
        'source_task_instance_id?': 'string.uuid | null',
        'source_run_id?': 'string | null',
        'source_map_index?': 'number.integer | null',
        'partition_key?': 'string | null',
        'partition_key_regexp_pattern?': type('string | null').describe(
          'Filter results by matching this regular expression against the field value.',
        ),
        'name_pattern?': type('string | null').describe(
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        ),
        'name_prefix_pattern?': type('string | null').describe(
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        ),
        'extra?': type('string[]').describe(
          'Filter by JSON key-value pairs. Repeat for multiple conditions (AND logic). Format: key=value (e.g. extra=region=us&extra=env=prod).',
        ),
        'timestamp_gte?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'timestamp_gt?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'timestamp_lte?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'timestamp_lt?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
      }),
    )
    .output(AssetEventCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2AssetsEvents: t.procedure
    .input(CreateAssetEventsBodySchema)
    .output(AssetEventResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2AssetsAssetIdMaterialize: t.procedure
    .input(
      type({
        asset_id: 'number.integer',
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
      }),
    )
    .output(DAGRunResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AssetsAssetIdQueuedEvents: t.procedure
    .input(type({ asset_id: 'number.integer', 'before?': 'string | null' }))
    .output(QueuedEventCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2AssetsAssetIdQueuedEvents: t.procedure
    .input(
      type({
        asset_id: 'number.integer',
        'before?': 'string | null',
        'partition_key?': type('string | null').describe(
          'Delete queued events of partitioned assets emitted for this partition key whose Dag run has not been created yet, instead of queued events of non-partitioned assets. The key is matched against the partition key the asset event was emitted for, not against the partition keys of the Dag runs the event feeds; a partition mapper can make them differ.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AssetsAssetId: t.procedure
    .input(type({ asset_id: 'number.integer' }))
    .output(AssetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdAssetsQueuedEvents: t.procedure
    .input(type({ dag_id: 'string', 'before?': 'string | null' }))
    .output(QueuedEventCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2DagsDagIdAssetsQueuedEvents: t.procedure
    .input(
      type({
        dag_id: 'string',
        'before?': 'string | null',
        'partition_key?': type('string | null').describe(
          'Delete queued events of partitioned assets emitted for this partition key whose Dag run has not been created yet, instead of queued events of non-partitioned assets. The key is matched against the partition key the asset event was emitted for, not against the partition keys of the Dag runs the event feeds; a partition mapper can make them differ.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdAssetsAssetIdQueuedEvents: t.procedure
    .input(type({ dag_id: 'string', asset_id: 'number.integer', 'before?': 'string | null' }))
    .output(QueuedEventResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2DagsDagIdAssetsAssetIdQueuedEvents: t.procedure
    .input(
      type({
        dag_id: 'string',
        asset_id: 'number.integer',
        'before?': 'string | null',
        'partition_key?': type('string | null').describe(
          'Delete queued events of partitioned assets emitted for this partition key whose Dag run has not been created yet, instead of queued events of non-partitioned assets. The key is matched against the partition key the asset event was emitted for, not against the partition keys of the Dag runs the event feeds; a partition mapper can make them differ.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Backfills: t.procedure
    .input(
      type({
        dag_id: 'string',
        'limit?': 'number.integer >= 0',
        'offset?': 'number.integer >= 0',
        'order_by?': type('string[]').describe(
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id`',
        ),
      }),
    )
    .output(BackfillCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Backfills: t.procedure
    .input(BackfillPostBodySchema)
    .output(BackfillResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2BackfillsBackfillId: t.procedure
    .input(type({ backfill_id: 'number.integer >= 0' }))
    .output(BackfillResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2BackfillsBackfillIdDagRuns: t.procedure
    .input(
      type({
        backfill_id: 'number.integer >= 0',
        'limit?': 'number.integer >= 0',
        'offset?': 'number.integer >= 0',
        'order_by?': type('string[]').describe(
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, sort_ordinal`',
        ),
      }),
    )
    .output(BackfillDagRunCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2BackfillsBackfillIdPause: t.procedure
    .input(type({ backfill_id: 'number.integer >= 0' }))
    .output(BackfillResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2BackfillsBackfillIdUnpause: t.procedure
    .input(type({ backfill_id: 'number.integer >= 0' }))
    .output(BackfillResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2BackfillsBackfillIdCancel: t.procedure
    .input(type({ backfill_id: 'number.integer >= 0' }))
    .output(BackfillResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2BackfillsDryRun: t.procedure
    .input(BackfillPostBodySchema)
    .output(DryRunBackfillCollectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ConnectionsConnectionId: t.procedure
    .input(type({ connection_id: 'string' }))
    .output(ConnectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ConnectionsConnectionId: t.procedure
    .input(type({ connection_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ConnectionsConnectionId: t.procedure
    .input(
      type({
        connection_id: 'string',
        'update_mask?': 'string[] | null',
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
      }),
    )
    .output(ConnectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ConnectionsEnqueueTest: t.procedure
    .output(AsyncConnectionTestResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ConnectionsEnqueueTest: t.procedure
    .input(ConnectionTestRequestBodySchema)
    .output(ConnectionTestQueuedResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Connections: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 0',
        'offset?': 'number.integer >= 0',
        'order_by?': type('string[]').describe(
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `conn_id, conn_type, description, host, port, id, team_name, connection_id`',
        ),
        'connection_id_pattern?': type('string | null').describe(
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `connection_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        ),
        'connection_id_prefix_pattern?': type('string | null').describe(
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        ),
      }),
    )
    .output(ConnectionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Connections: t.procedure
    .input(ConnectionBodySchema)
    .output(ConnectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2Connections: t.procedure
    .input(BulkBodyConnectionBodySchema)
    .output(BulkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ConnectionsTest: t.procedure
    .input(ConnectionBodySchema)
    .output(ConnectionTestResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ConnectionsDefaults: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2DagsDagIdDagRunsDagRunId: t.procedure
    .input(type({ dag_id: 'string', dag_run_id: 'string' }))
    .output(DAGRunResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2DagsDagIdDagRunsDagRunId: t.procedure
    .input(type({ dag_id: 'string', dag_run_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2DagsDagIdDagRunsDagRunId: t.procedure
    .input(
      type({
        dag_id: 'string',
        dag_run_id: 'string',
        'update_mask?': 'string[] | null',
        'state?': type(DagRunMutableStatesSchema).or('null'),
        'note?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        ).or('null'),
      }),
    )
    .output(DAGRunResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdDagRuns: t.procedure
    .input(
      type({
        dag_id: 'string',
        'partition_date_gte?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        )
          .or('null')
          .describe(
            "Inclusive lower bound of the partition_date window, interpreted as a local calendar day in the Dag's timetable timezone. Runs from the start of this day onwards match.",
          ),
        'partition_date_lte?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        )
          .or('null')
          .describe(
            "Inclusive upper bound of the partition_date window, interpreted as a local calendar day in the Dag's timetable timezone. The whole day is included: runs up to the end of this day match.",
          ),
        'cursor?': type('string | null').describe(
          'Cursor for keyset-based pagination. Pass an empty string for the first page, then use ``next_cursor`` from the response. When ``cursor`` is provided, ``offset`` is ignored.',
        ),
        'limit?': 'number.integer >= 0',
        'offset?': 'number.integer >= 0',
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
        'updated_at_gte?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'updated_at_gt?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'updated_at_lte?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'updated_at_lt?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'conf_contains?': 'string',
        'run_type?': 'string[]',
        'state?': 'string[]',
        'dag_version?': 'number.integer[]',
        'bundle_version?': 'string | null',
        'teams?': 'string[]',
        'tags?': 'string[]',
        'tags_match_mode?': "'any' | 'all' | null",
        'order_by?': type('string[]').describe(
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, state, dag_id, run_id, logical_date, partition_date, run_after, start_date, end_date, updated_at, conf, duration, dag_run_id`',
        ),
        'run_id_pattern?': type('string | null').describe(
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `run_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        ),
        'run_id_prefix_pattern?': type('string | null').describe(
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        ),
        'triggering_user_name_pattern?': type('string | null').describe(
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `triggering_user_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        ),
        'triggering_user_name_prefix_pattern?': type('string | null').describe(
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        ),
        'dag_id_pattern?': type('string | null').describe(
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `dag_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        ),
        'dag_id_prefix_pattern?': type('string | null').describe(
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        ),
        'partition_key_pattern?': type('string | null').describe(
          'Case-insensitive substring match (SQL `ILIKE`). Here `|` is matched literally, not as OR. Slower than `partition_key_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        ),
        'partition_key_prefix_pattern?': type('string | null').describe(
          'Case-sensitive, index-friendly prefix match. Here `|` is matched literally, not as OR. See "Filtering with pattern parameters".',
        ),
        'consuming_asset_pattern?': type('string | null').describe(
          'Case-insensitive substring match against the consuming asset name or URI. Unlike the wildcard `*_pattern` parameters, `%` and `_` are matched literally, `|` is not an OR separator, and `~` does not match everything.',
        ),
      }),
    )
    .output(DAGRunCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2DagsDagIdDagRuns: t.procedure
    .input(
      type({
        dag_id: 'unknown',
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
      }),
    )
    .output(DAGRunResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2DagsDagIdDagRuns: t.procedure
    .input(
      type({
        dag_id: 'string',
        actions: type(
          type(
            type(BulkCreateActionBulkDAGRunBodySchema).or(BulkUpdateActionBulkDAGRunBodySchema),
          ).or(BulkDeleteActionBulkDAGRunBodySchema),
        ).array(),
      }),
    )
    .output(BulkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdDagRunsDagRunIdUpstreamAssetEvents: t.procedure
    .input(type({ dag_id: 'string', dag_run_id: 'string' }))
    .output(AssetEventCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2DagsDagIdDagRunsDagRunIdClear: t.procedure
    .input(
      type({
        dag_id: 'string',
        dag_run_id: 'string',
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
      }),
    )
    .output(type(ClearTaskInstanceCollectionResponseSchema).or(DAGRunResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdDagRunsDagRunIdWait: t.procedure
    .input(
      type({
        dag_id: 'string',
        dag_run_id: 'string',
        interval: type('number > 0').describe('Seconds to wait between dag run state checks'),
        'result?': type('string[] | null').describe(
          'Collect result XCom from task. Can be set multiple times. If unset, return value of the return task as specified in the dag (in present) is returned by default.',
        ),
      }),
    )
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2DagsDagIdDagRunsList: t.procedure
    .input(
      type({
        dag_id: "'~'",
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
      }),
    )
    .output(DAGRunCollectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2DagsDagIdClearDagRuns: t.procedure
    .input(
      type({
        dag_id: 'string',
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
      }),
    )
    .output(type(ClearTaskInstanceCollectionResponseSchema).or(DAGRunCollectionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2DagsDagIdClearPartitions: t.procedure
    .input(
      type({
        dag_id: 'string',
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
        'dry_run?': type('boolean').describe(
          'If True, compute counts without writing any changes.',
        ),
      }),
    )
    .output(ClearPartitionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagSourcesDagId: t.procedure
    .input(type({ dag_id: 'string', 'version_number?': 'number.integer | null' }))
    .output(DAGSourceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagBundles: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 0',
        'offset?': 'number.integer >= 0',
        'order_by?': type('string[]').describe(
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `name, version, last_refreshed, active`',
        ),
      }),
    )
    .output(DagBundleCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagBundlesBundleName: t.procedure
    .input(type({ bundle_name: 'string' }))
    .output(DagBundleDetailResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagBundlesBundleNameFiles: t.procedure
    .input(
      type({
        bundle_name: 'string',
        'limit?': 'number.integer >= 0',
        'offset?': 'number.integer >= 0',
      }),
    )
    .output(DagBundleFileCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagStats: t.procedure
    .input(type({ 'dag_ids?': 'string[]' }))
    .output(DagStatsCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Config: t.procedure
    .input(type({ 'section?': 'string | null' }))
    .output(ConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ConfigSectionSectionOptionOption: t.procedure
    .input(type({ section: 'string', option: 'string' }))
    .output(ConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagWarnings: t.procedure
    .input(
      type({
        'dag_id?': 'string | null',
        'warning_type?': type(
          type(DagWarningTypeSchema).or(
            type('string')
              .and(/^[a-z][a-z0-9_]*:[a-z0-9_.\-]+$/)
              .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
          ),
        ).or('null'),
        'limit?': 'number.integer >= 0',
        'offset?': 'number.integer >= 0',
        'order_by?': type('string[]').describe(
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `dag_id, warning_type, message, timestamp`',
        ),
      }),
    )
    .output(DAGWarningCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Dags: t.procedure
    .input(
      type({
        'is_scheduled?': type('boolean | null').describe(
          'Filter Dags by whether their timetable can create scheduled runs.',
        ),
        'limit?': 'number.integer >= 0',
        'offset?': 'number.integer >= 0',
        'tags?': 'string[]',
        'tags_match_mode?': "'any' | 'all' | null",
        'owners?': 'string[]',
        'dag_id_pattern?': type('string | null').describe(
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `dag_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        ),
        'dag_id_prefix_pattern?': type('string | null').describe(
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        ),
        'dag_display_name_pattern?': type('string | null').describe(
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `dag_display_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        ),
        'dag_display_name_prefix_pattern?': type('string | null').describe(
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        ),
        'exclude_stale?': 'boolean',
        'paused?': 'boolean | null',
        'has_import_errors?': type('boolean | null').describe(
          'Filter Dags by having import errors. Only Dags that have been successfully loaded before will be returned.',
        ),
        'last_dag_run_state?': type(DagRunStateSchema).or('null'),
        'bundle_name?': 'string | null',
        'bundle_version?': 'string | null',
        'has_asset_schedule?': type('boolean | null').describe(
          'Filter Dags with asset-based scheduling',
        ),
        'asset_dependency?': type('string | null').describe(
          'Filter Dags by asset dependency (name or URI)',
        ),
        'dag_run_start_date_gte?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'dag_run_start_date_gt?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'dag_run_start_date_lte?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'dag_run_start_date_lt?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'dag_run_end_date_gte?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'dag_run_end_date_gt?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'dag_run_end_date_lte?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'dag_run_end_date_lt?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'dag_run_state?': 'string[]',
        'order_by?': type('string[]').describe(
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `dag_id, dag_display_name, next_dagrun, last_run_state, last_run_start_date`',
        ),
        'is_favorite?': 'boolean | null',
        'timetable_type?': 'string[]',
      }),
    )
    .output(DAGCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2Dags: t.procedure
    .input(
      type({
        'update_mask?': 'string[] | null',
        'limit?': 'number.integer >= 0',
        'offset?': 'number.integer >= 0',
        'tags?': 'string[]',
        'tags_match_mode?': "'any' | 'all' | null",
        'owners?': 'string[]',
        'dag_id_pattern?': type('string | null').describe(
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `dag_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        ),
        'dag_id_prefix_pattern?': type('string | null').describe(
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        ),
        'exclude_stale?': 'boolean',
        'paused?': 'boolean | null',
        'is_paused?': 'boolean | null',
        'scheduling_state?': type(DagSchedulingStateSchema).or('null'),
      }),
    )
    .output(DAGCollectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagId: t.procedure
    .input(type({ dag_id: 'string' }))
    .output(DAGResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2DagsDagId: t.procedure
    .input(type({ dag_id: 'string' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2DagsDagId: t.procedure
    .input(
      type({
        dag_id: 'string',
        'update_mask?': 'string[] | null',
        'is_paused?': 'boolean | null',
        'scheduling_state?': type(DagSchedulingStateSchema).or('null'),
      }),
    )
    .output(DAGResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdDetails: t.procedure
    .input(type({ dag_id: 'string' }))
    .output(DAGDetailsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2DagsBulk: t.procedure
    .input(BulkBodyBulkDAGBodySchema)
    .output(BulkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2DagsDagIdFavorite: t.procedure.input(type({ dag_id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV2DagsDagIdUnfavorite: t.procedure.input(type({ dag_id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2EventLogsEventLogId: t.procedure
    .input(type({ event_log_id: 'number.integer' }))
    .output(EventLogResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EventLogs: t.procedure
    .input(
      type({
        'region_id?': 'string.uuid | null',
        'region_index?': 'number.integer >= -1 | null',
        'cursor?': type('string | null').describe(
          'Cursor for keyset-based pagination. Pass an empty string for the first page, then use ``next_cursor`` from the response. When ``cursor`` is provided, ``offset`` is ignored.',
        ),
        'limit?': 'number.integer >= 0',
        'offset?': 'number.integer >= 0',
        'order_by?': type('string[]').describe(
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, dttm, dag_id, task_id, run_id, event, logical_date, owner, owner_display_name, extra, when, event_log_id`',
        ),
        'dag_id?': 'string | null',
        'task_id?': 'string | null',
        'task_instance_id?': 'string.uuid | null',
        'run_id?': 'string | null',
        'map_index?': 'number.integer | null',
        'try_number?': 'number.integer | null',
        'owner?': 'string | null',
        'event?': 'string | null',
        'excluded_events?': 'string[] | null',
        'included_events?': 'string[] | null',
        'before?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'after?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'dag_id_pattern?': type('string | null').describe(
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `dag_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        ),
        'task_id_pattern?': type('string | null').describe(
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `task_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        ),
        'run_id_pattern?': type('string | null').describe(
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `run_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        ),
        'owner_pattern?': type('string | null').describe(
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `owner_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        ),
        'owner_display_name_pattern?': type('string | null').describe(
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `owner_display_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        ),
        'event_pattern?': type('string | null').describe(
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `event_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        ),
        'dag_id_prefix_pattern?': type('string | null').describe(
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        ),
        'task_id_prefix_pattern?': type('string | null').describe(
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        ),
        'run_id_prefix_pattern?': type('string | null').describe(
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        ),
        'owner_prefix_pattern?': type('string | null').describe(
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        ),
        'owner_display_name_prefix_pattern?': type('string | null').describe(
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        ),
        'event_prefix_pattern?': type('string | null').describe(
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        ),
        'teams?': 'string[]',
      }),
    )
    .output(EventLogCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLinks: t.procedure
    .input(
      type({
        dag_id: 'string',
        dag_run_id: 'string',
        task_id: 'string',
        'map_index?': 'number.integer',
        'region_id?': 'string.uuid | null',
        'region_index?': 'number.integer >= -1 | null',
        'try_number?': 'number.integer | null',
      }),
    )
    .output(ExtraLinkCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ImportErrorsImportErrorId: t.procedure
    .input(type({ import_error_id: 'number.integer' }))
    .output(ImportErrorResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ImportErrors: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 0',
        'offset?': 'number.integer >= 0',
        'order_by?': type('string[]').describe(
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, timestamp, filename, source_reference, bundle_name, stacktrace, import_error_id`',
        ),
        'filename_pattern?': type('string | null').describe(
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `filename_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        ),
        'filename_prefix_pattern?': type('string | null').describe(
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        ),
        'filename?': type('string | null').describe(
          'Exact filename match. Returns only the import error for this specific file path.',
        ),
        'bundle_name?': type('string | null').describe(
          'Exact bundle name match. Returns only import errors from this specific bundle.',
        ),
      }),
    )
    .output(ImportErrorCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Jobs: t.procedure
    .input(
      type({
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
        'limit?': 'number.integer >= 0',
        'offset?': 'number.integer >= 0',
        'order_by?': type('string[]').describe(
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, dag_id, state, job_type, start_date, end_date, latest_heartbeat, executor_class, hostname, unixname`',
        ),
        'job_state?': 'string | null',
        'dag_id?': 'string | null',
        'job_type?': 'string | null',
        'hostname?': 'string | null',
        'executor_class?': 'string | null',
        'teams?': 'string[]',
        'is_alive?': 'boolean | null',
      }),
    )
    .output(JobCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Plugins: t.procedure
    .input(type({ 'limit?': 'number.integer >= 0', 'offset?': 'number.integer >= 0' }))
    .output(PluginCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PluginsImportErrors: t.procedure
    .output(PluginImportErrorCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PoolsPoolName: t.procedure
    .input(type({ pool_name: 'string' }))
    .output(PoolResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2PoolsPoolName: t.procedure.input(type({ pool_name: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiV2PoolsPoolName: t.procedure
    .input(
      type({
        pool_name: 'string',
        'update_mask?': 'string[] | null',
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
      }),
    )
    .output(PoolResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Pools: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 0',
        'offset?': 'number.integer >= 0',
        'order_by?': type('string[]').describe(
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, pool, name`',
        ),
        'pool_name_pattern?': type('string | null').describe(
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `pool_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        ),
        'pool_name_prefix_pattern?': type('string | null').describe(
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        ),
      }),
    )
    .output(PoolCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Pools: t.procedure
    .input(PoolBodySchema)
    .output(PoolResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2Pools: t.procedure
    .input(BulkBodyPoolBodySchema)
    .output(BulkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Providers: t.procedure
    .input(type({ 'limit?': 'number.integer >= 0', 'offset?': 'number.integer >= 0' }))
    .output(ProviderCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProvidersProviderName: t.procedure
    .input(type({ provider_name: 'string' }))
    .output(ProviderDetailsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AssetsAssetIdStateStore: t.procedure
    .input(
      type({
        asset_id: 'number.integer',
        'limit?': 'number.integer >= 0',
        'offset?': 'number.integer >= 0',
      }),
    )
    .output(AssetStateStoreCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2AssetsAssetIdStateStore: t.procedure
    .input(type({ asset_id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AssetsAssetIdStateStoreKey: t.procedure
    .input(type({ key: 'string', asset_id: 'number.integer' }))
    .output(AssetStateStoreResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2AssetsAssetIdStateStoreKey: t.procedure
    .input(type({ key: 'string', asset_id: 'number.integer', value: JsonValueSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2AssetsAssetIdStateStoreKey: t.procedure
    .input(type({ key: 'string', asset_id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStore: t.procedure
    .input(
      type({
        dag_id: 'string',
        dag_run_id: 'string',
        task_id: 'string',
        'map_index?': 'number.integer',
        'region_id?': 'string.uuid | null',
        'region_index?': 'number.integer >= -1 | null',
        'limit?': 'number.integer >= 0',
        'offset?': 'number.integer >= 0',
        'include_reserved?': type('boolean').describe(
          'Include keys starting with ``__airflow_``, which Airflow writes.',
        ),
      }),
    )
    .output(TaskStateStoreCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStore: t.procedure
    .input(
      type({
        dag_id: 'string',
        dag_run_id: 'string',
        task_id: 'string',
        'map_index?': 'number.integer >= -1',
        'region_id?': 'string.uuid | null',
        'region_index?': 'number.integer >= -1 | null',
        'all_map_indices?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKey: t.procedure
    .input(
      type({
        key: 'string',
        dag_id: 'string',
        dag_run_id: 'string',
        task_id: 'string',
        'map_index?': 'number.integer',
        'region_id?': 'string.uuid | null',
        'region_index?': 'number.integer >= -1 | null',
      }),
    )
    .output(TaskStateStoreResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKey: t.procedure
    .input(
      type({
        key: 'string',
        dag_id: 'string',
        dag_run_id: 'string',
        task_id: 'string',
        'map_index?': 'number.integer',
        'region_id?': 'string.uuid | null',
        'region_index?': 'number.integer >= -1 | null',
        value: JsonValueSchema,
        'expires_at?': type(
          type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).or("'default'"),
        ).or('null'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKey: t.procedure
    .input(
      type({
        key: 'string',
        dag_id: 'string',
        dag_run_id: 'string',
        task_id: 'string',
        'map_index?': 'number.integer',
        'region_id?': 'string.uuid | null',
        'region_index?': 'number.integer >= -1 | null',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKey: t.procedure
    .input(
      type({
        key: 'string',
        dag_id: 'string',
        dag_run_id: 'string',
        task_id: 'string',
        'map_index?': 'number.integer',
        'region_id?': 'string.uuid | null',
        'region_index?': 'number.integer >= -1 | null',
        value: JsonValueSchema,
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKey: t.procedure
    .input(
      type({
        dag_id: 'string',
        task_id: 'string',
        dag_run_id: 'string',
        xcom_key: 'string',
        'map_index?': 'number.integer',
        'region_id?': 'string.uuid | null',
        'region_index?': 'number.integer >= -1 | null',
        'deserialize?': 'boolean',
        'stringify?': 'boolean',
      }),
    )
    .output(type(XComResponseNativeSchema).or(XComResponseStringSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKey: t.procedure
    .input(
      type({
        dag_id: 'string',
        task_id: 'string',
        dag_run_id: 'string',
        xcom_key: 'string',
        'map_index?': 'number.integer',
        'region_id?': 'string.uuid | null',
        'region_index?': 'number.integer >= -1 | null',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKey: t.procedure
    .input(
      type({
        dag_id: 'string',
        task_id: 'string',
        dag_run_id: 'string',
        xcom_key: 'string',
        value: 'unknown',
        'map_index?': 'number.integer',
        'region_id?': 'string.uuid | null',
        'region_index?': 'number.integer >= -1 | null',
      }),
    )
    .output(XComResponseNativeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntries: t.procedure
    .input(
      type({
        dag_id: 'string',
        dag_run_id: 'string',
        task_id: 'string',
        'xcom_key?': 'string | null',
        'map_index?': 'number.integer >= -1 | null',
        'region_id?': 'string.uuid | null',
        'region_index?': 'number.integer >= -1 | null',
        'exclude_internal_keys?': type('boolean').describe(
          'Leave out XComs whose keys Airflow reserves for itself, such as loop decision reasons and cross-Dag clear targets.',
        ),
        'limit?': 'number.integer >= 0',
        'offset?': 'number.integer >= 0',
        'xcom_key_pattern?': type('string | null').describe(
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `xcom_key_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        ),
        'xcom_key_prefix_pattern?': type('string | null').describe(
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        ),
        'dag_display_name_pattern?': type('string | null').describe(
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `dag_display_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        ),
        'dag_display_name_prefix_pattern?': type('string | null').describe(
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        ),
        'run_id_pattern?': type('string | null').describe(
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `run_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        ),
        'run_id_prefix_pattern?': type('string | null').describe(
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        ),
        'task_id_pattern?': type('string | null').describe(
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `task_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        ),
        'task_id_prefix_pattern?': type('string | null').describe(
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        ),
        'map_index_filter?': 'number.integer | null',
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
        'teams?': 'string[]',
        'order_by?': type('string[]').describe(
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `key, dag_id, run_id, task_id, map_index, region_id, region_index, timestamp, run_after`',
        ),
      }),
    )
    .output(XComCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntries: t.procedure
    .input(
      type({
        dag_id: 'string',
        task_id: 'string',
        dag_run_id: 'string',
        key: 'string',
        value: 'unknown',
        'map_index?': 'number.integer',
        'region_id?': 'string.uuid | null',
        'region_index?': 'number.integer >= -1 | null',
      }),
    )
    .output(XComResponseNativeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskId: t.procedure
    .input(
      type({
        dag_id: 'string',
        dag_run_id: 'string',
        task_id: 'string',
        'region_id?': 'string.uuid | null',
        'region_index?': 'number.integer >= -1 | null',
      }),
    )
    .output(TaskInstanceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskId: t.procedure
    .input(
      type({
        dag_id: 'string',
        dag_run_id: 'string',
        task_id: 'string',
        'map_index?': 'number.integer',
        'region_id?': 'string.uuid | null',
        'region_index?': 'number.integer >= -1 | null',
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskId: t.procedure
    .input(
      type({
        dag_id: 'string',
        dag_run_id: 'string',
        task_id: 'string',
        'map_index?': 'number.integer | null',
        'update_mask?': 'string[] | null',
        'region_id?': 'string.uuid | null',
        'region_index?': 'number.integer | null',
        'new_state?': type(TaskInstanceStateSchema).or('null'),
        'note?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        ).or('null'),
        'include_upstream?': 'boolean',
        'include_downstream?': 'boolean',
        'include_future?': 'boolean',
        'include_past?': 'boolean',
      }),
    )
    .output(TaskInstanceCollectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdListMapped: t.procedure
    .input(
      type({
        dag_id: 'string',
        dag_run_id: 'string',
        task_id: 'string',
        'region_id?': 'string.uuid | null',
        'region_index?': 'number.integer >= -1 | null',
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
        'updated_at_gte?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'updated_at_gt?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'updated_at_lte?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'updated_at_lt?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'duration_gte?': 'number | null',
        'duration_gt?': 'number | null',
        'duration_lte?': 'number | null',
        'duration_lt?': 'number | null',
        'state?': 'string[]',
        'pool?': 'string[]',
        'pool_name_pattern?': type('string | null').describe(
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `pool_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        ),
        'pool_name_prefix_pattern?': type('string | null').describe(
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        ),
        'queue?': 'string[]',
        'queue_name_pattern?': type('string | null').describe(
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `queue_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        ),
        'queue_name_prefix_pattern?': type('string | null').describe(
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        ),
        'executor?': 'string[]',
        'version_number?': 'number.integer[]',
        'try_number?': 'number.integer[]',
        'operator?': 'string[]',
        'operator_name_pattern?': type('string | null').describe(
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `operator_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        ),
        'operator_name_prefix_pattern?': type('string | null').describe(
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        ),
        'map_index?': 'number.integer[]',
        'rendered_map_index_pattern?': type('string | null').describe(
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `rendered_map_index_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        ),
        'rendered_map_index_prefix_pattern?': type('string | null').describe(
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        ),
        'limit?': 'number.integer >= 0',
        'offset?': 'number.integer >= 0',
        'order_by?': type('string[]').describe(
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, state, duration, start_date, end_date, map_index, try_number, logical_date, run_after, data_interval_start, data_interval_end, rendered_map_index, operator`',
        ),
      }),
    )
    .output(TaskInstanceCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexDependencies: t.procedure
    .input(
      type({
        dag_id: 'string',
        dag_run_id: 'string',
        task_id: 'string',
        map_index: 'number.integer',
        'region_id?': 'string.uuid | null',
        'region_index?': 'number.integer >= -1 | null',
      }),
    )
    .output(TaskDependencyCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdDependencies: t.procedure
    .input(
      type({
        dag_id: 'string',
        dag_run_id: 'string',
        task_id: 'string',
        'map_index?': 'number.integer',
        'region_id?': 'string.uuid | null',
        'region_index?': 'number.integer >= -1 | null',
      }),
    )
    .output(TaskDependencyCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdTries: t.procedure
    .input(
      type({
        dag_id: 'string',
        dag_run_id: 'string',
        task_id: 'string',
        'map_index?': 'number.integer',
        'region_id?': 'string.uuid | null',
        'region_index?': 'number.integer >= -1 | null',
      }),
    )
    .output(TaskInstanceHistoryCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexTries: t.procedure
    .input(
      type({
        dag_id: 'string',
        dag_run_id: 'string',
        task_id: 'string',
        map_index: 'number.integer',
        'region_id?': 'string.uuid | null',
        'region_index?': 'number.integer >= -1 | null',
      }),
    )
    .output(TaskInstanceHistoryCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndex: t.procedure
    .input(
      type({
        dag_id: 'string',
        dag_run_id: 'string',
        task_id: 'string',
        map_index: 'number.integer',
        'region_id?': 'string.uuid | null',
        'region_index?': 'number.integer >= -1 | null',
      }),
    )
    .output(TaskInstanceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndex: t.procedure
    .input(
      type({
        dag_id: 'string',
        dag_run_id: 'string',
        task_id: 'string',
        map_index: 'number.integer | null',
        'update_mask?': 'string[] | null',
        'region_id?': 'string.uuid | null',
        'region_index?': 'number.integer | null',
        'new_state?': type(TaskInstanceStateSchema).or('null'),
        'note?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        ).or('null'),
        'include_upstream?': 'boolean',
        'include_downstream?': 'boolean',
        'include_future?': 'boolean',
        'include_past?': 'boolean',
      }),
    )
    .output(TaskInstanceCollectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstances: t.procedure
    .input(
      type({
        dag_id: 'string',
        dag_run_id: 'string',
        'region_id?': 'string.uuid | null',
        'region_index?': 'number.integer >= -1 | null',
        'loop_id?': type('string | null').describe(
          'Task group id of a loop; matches every instance it produced.',
        ),
        'iteration?': type('number.integer >= 1 | null').describe(
          'Narrow ``loop_id`` to a single pass of that loop. Iterations count from one.',
        ),
        'cursor?': type('string | null').describe(
          'Cursor for keyset-based pagination. Pass an empty string for the first page, then use ``next_cursor`` from the response. When ``cursor`` is provided, ``offset`` is ignored.',
        ),
        'task_id?': 'string | null',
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
        'updated_at_gte?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'updated_at_gt?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'updated_at_lte?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'updated_at_lt?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'duration_gte?': 'number | null',
        'duration_gt?': 'number | null',
        'duration_lte?': 'number | null',
        'duration_lt?': 'number | null',
        'task_display_name_pattern?': type('string | null').describe(
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `task_display_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        ),
        'task_display_name_prefix_pattern?': type('string | null').describe(
          'Case-sensitive prefix match on task display name (`_task_display_property_value` else `task_id`). Index-friendly alternative to `task_display_name_pattern`; on large databases combine with `dag_id_prefix_pattern` (or a specific Dag in the path) so composite indexes apply. See "Filtering with pattern parameters".',
        ),
        'task_group_id?': type('string | null').describe(
          'Filter by exact task group ID. Returns all tasks within the specified task group.',
        ),
        'dag_id_pattern?': type('string | null').describe(
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `dag_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        ),
        'dag_id_prefix_pattern?': type('string | null').describe(
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        ),
        'run_id_pattern?': type('string | null').describe(
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `run_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        ),
        'run_id_prefix_pattern?': type('string | null').describe(
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        ),
        'state?': 'string[]',
        'pool?': 'string[]',
        'pool_name_pattern?': type('string | null').describe(
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `pool_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        ),
        'pool_name_prefix_pattern?': type('string | null').describe(
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        ),
        'queue?': 'string[]',
        'queue_name_pattern?': type('string | null').describe(
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `queue_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        ),
        'queue_name_prefix_pattern?': type('string | null').describe(
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        ),
        'executor?': 'string[]',
        'version_number?': 'number.integer[]',
        'teams?': 'string[]',
        'try_number?': 'number.integer[]',
        'operator?': 'string[]',
        'operator_name_pattern?': type('string | null').describe(
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `operator_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        ),
        'operator_name_prefix_pattern?': type('string | null').describe(
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        ),
        'map_index?': 'number.integer[]',
        'rendered_map_index_pattern?': type('string | null').describe(
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `rendered_map_index_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        ),
        'rendered_map_index_prefix_pattern?': type('string | null').describe(
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        ),
        'limit?': 'number.integer >= 0',
        'offset?': 'number.integer >= 0',
        'order_by?': type('string[]').describe(
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, state, duration, start_date, end_date, map_index, try_number, logical_date, run_after, data_interval_start, data_interval_end, rendered_map_index, operator`',
        ),
      }),
    )
    .output(TaskInstanceCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2DagsDagIdDagRunsDagRunIdTaskInstances: t.procedure
    .input(
      type({
        dag_id: 'string',
        dag_run_id: 'string',
        actions: type(
          type(
            type(BulkCreateActionBulkTaskInstanceBodySchema).or(
              BulkUpdateActionBulkTaskInstanceBodySchema,
            ),
          ).or(BulkDeleteActionBulkTaskInstanceBodySchema),
        ).array(),
      }),
    )
    .output(BulkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2DagsDagIdDagRunsDagRunIdTaskInstancesList: t.procedure
    .input(
      type({
        dag_id: "'~'",
        dag_run_id: "'~'",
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
      }),
    )
    .output(TaskInstanceCollectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdTriesTaskTryNumber: t.procedure
    .input(
      type({
        dag_id: 'string',
        dag_run_id: 'string',
        task_id: 'string',
        task_try_number: 'number.integer',
        'map_index?': 'number.integer',
        'region_id?': 'string.uuid | null',
        'region_index?': 'number.integer >= -1 | null',
      }),
    )
    .output(TaskInstanceHistoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexTriesTaskTryNumber: t.procedure
    .input(
      type({
        dag_id: 'string',
        dag_run_id: 'string',
        task_id: 'string',
        task_try_number: 'number.integer',
        map_index: 'number.integer',
        'region_id?': 'string.uuid | null',
        'region_index?': 'number.integer >= -1 | null',
      }),
    )
    .output(TaskInstanceHistoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2DagsDagIdClearTaskInstances: t.procedure
    .input(
      type({
        dag_id: 'string',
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
      }),
    )
    .output(TaskInstanceCollectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2DagsDagIdDagRunsDagRunIdTaskGroupInstancesGroupId: t.procedure
    .input(
      type({
        dag_id: 'string',
        dag_run_id: 'string',
        group_id: 'string',
        'update_mask?': 'string[] | null',
        'region_id?': 'string.uuid | null',
        'region_index?': 'number.integer | null',
        'new_state?': type(TaskInstanceStateSchema).or('null'),
        'note?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        ).or('null'),
        'include_upstream?': 'boolean',
        'include_downstream?': 'boolean',
        'include_future?': 'boolean',
        'include_past?': 'boolean',
      }),
    )
    .output(TaskInstanceCollectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2DagsDagIdDagRunsDagRunIdTaskGroupInstancesGroupIdDryRun: t.procedure
    .input(
      type({
        dag_id: 'string',
        dag_run_id: 'string',
        group_id: 'string',
        'region_id?': 'string.uuid | null',
        'region_index?': 'number.integer | null',
        'new_state?': type(TaskInstanceStateSchema).or('null'),
        'note?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        ).or('null'),
        'include_upstream?': 'boolean',
        'include_downstream?': 'boolean',
        'include_future?': 'boolean',
        'include_past?': 'boolean',
      }),
    )
    .output(TaskInstanceCollectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexDryRun: t.procedure
    .input(
      type({
        dag_id: 'string',
        dag_run_id: 'string',
        task_id: 'string',
        map_index: 'number.integer | null',
        'update_mask?': 'string[] | null',
        'region_id?': 'string.uuid | null',
        'region_index?': 'number.integer | null',
        'new_state?': type(TaskInstanceStateSchema).or('null'),
        'note?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        ).or('null'),
        'include_upstream?': 'boolean',
        'include_downstream?': 'boolean',
        'include_future?': 'boolean',
        'include_past?': 'boolean',
      }),
    )
    .output(TaskInstanceCollectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdDryRun: t.procedure
    .input(
      type({
        dag_id: 'string',
        dag_run_id: 'string',
        task_id: 'string',
        'map_index?': 'number.integer | null',
        'update_mask?': 'string[] | null',
        'region_id?': 'string.uuid | null',
        'region_index?': 'number.integer | null',
        'new_state?': type(TaskInstanceStateSchema).or('null'),
        'note?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        ).or('null'),
        'include_upstream?': 'boolean',
        'include_downstream?': 'boolean',
        'include_future?': 'boolean',
        'include_past?': 'boolean',
      }),
    )
    .output(TaskInstanceCollectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdTasks: t.procedure
    .input(type({ dag_id: 'string', 'order_by?': 'string' }))
    .output(TaskCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdTasksTaskId: t.procedure
    .input(
      type({ dag_id: 'string', task_id: 'unknown', 'version_number?': 'number.integer | null' }),
    )
    .output(TaskResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Triggers: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 0',
        'offset?': 'number.integer >= 0',
        'order_by?': type('string[]').describe(
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, created_date, consecutive_failures, last_failed_at, last_event_at`',
        ),
        'kind?': type(TriggerKindSchema).array().describe('Return only triggers of these kinds.'),
        'status?': type(TriggerStatusSchema)
          .array()
          .describe('Return only triggers with one of these statuses.'),
        'triggerer_hostname?': type('string | null').describe(
          'Return only the triggers assigned to the triggerer on this host.',
        ),
        'dag_id?': type('string | null').describe(
          "Return only the triggers of this Dag's task instances and callbacks.",
        ),
        'asset_id?': type('number.integer | null').describe(
          "Return only the triggers of this asset's watchers.",
        ),
        'scheduled_dag_id?': type('string | null').describe(
          'Return only the triggers of watchers on assets this Dag is scheduled on, directly or by an asset name or URI reference.',
        ),
        'teams?': type('string[]').describe('Return only the triggers of these teams.'),
      }),
    )
    .output(TriggerCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TriggersTriggerId: t.procedure
    .input(type({ trigger_id: 'number.integer' }))
    .output(TriggerDetailResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2VariablesVariableKey: t.procedure
    .input(type({ variable_key: 'string' }))
    .output(VariableResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2VariablesVariableKey: t.procedure
    .input(type({ variable_key: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2VariablesVariableKey: t.procedure
    .input(
      type({
        variable_key: 'string',
        'update_mask?': 'string[] | null',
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
      }),
    )
    .output(VariableResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Variables: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 0',
        'offset?': 'number.integer >= 0',
        'order_by?': type('string[]').describe(
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `key, id, _val, description, is_encrypted, team_name`',
        ),
        'variable_key_pattern?': type('string | null').describe(
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `variable_key_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        ),
        'variable_key_prefix_pattern?': type('string | null').describe(
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        ),
      }),
    )
    .output(VariableCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Variables: t.procedure
    .input(VariableBodySchema)
    .output(VariableResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2Variables: t.procedure
    .input(BulkBodyVariableBodySchema)
    .output(BulkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLogsTryNumber: t.procedure
    .input(
      type({
        dag_id: 'string',
        dag_run_id: 'string',
        task_id: 'string',
        try_number: 'number.integer >= 0',
        'full_content?': 'boolean',
        'token?': 'string | null',
        'map_index?': 'number.integer',
        'region_id?': 'string.uuid | null',
        'region_index?': 'number.integer >= -1 | null',
      }),
    )
    .output(TaskInstancesLogResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdExternalLogUrlTryNumber: t.procedure
    .input(
      type({
        dag_id: 'string',
        dag_run_id: 'string',
        task_id: 'string',
        try_number: 'number.integer > 0',
        'map_index?': 'number.integer',
        'region_id?': 'string.uuid | null',
        'region_index?': 'number.integer >= -1 | null',
      }),
    )
    .output(ExternalLogUrlResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ParseDagFileFileToken: t.procedure
    .input(type({ file_token: 'string' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagTags: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 0',
        'offset?': 'number.integer >= 0',
        'order_by?': type('string[]').describe(
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `name`',
        ),
        'tag_name_pattern?': type('string | null').describe(
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `tag_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        ),
        'tag_name_prefix_pattern?': type('string | null').describe(
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        ),
      }),
    )
    .output(DAGTagCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdDagVersionsDiff: t.procedure
    .input(
      type({
        dag_id: 'string',
        base_version_number: type('number.integer > 0').describe('Version to compare from.'),
        target_version_number: type('number.integer > 0').describe('Version to compare to.'),
        'max_changes?': type('number.integer > 0 & number.integer <= 5000').describe(
          'Largest number of records `changes` may hold. A repeat of a path already recorded does not count towards it, and `truncated` says whether the bound dropped anything.',
        ),
      }),
    )
    .output(DagVersionDiffResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdDagVersionsVersionNumber: t.procedure
    .input(type({ dag_id: 'string', version_number: 'number.integer' }))
    .output(DagVersionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdDagVersions: t.procedure
    .input(
      type({
        dag_id: 'string',
        'limit?': 'number.integer >= 0',
        'offset?': 'number.integer >= 0',
        'version_number?': 'number.integer',
        'bundle_name?': 'string',
        'bundle_version?': 'string | null',
        'order_by?': type('string[]').describe(
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, version_number, bundle_name, bundle_version`',
        ),
      }),
    )
    .output(DAGVersionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHitlDetails: t.procedure
    .input(
      type({
        dag_id: 'string',
        dag_run_id: 'string',
        task_id: 'string',
        map_index: 'number.integer',
        'region_id?': 'string.uuid | null',
        'region_index?': 'number.integer | null',
      }),
    )
    .output(HITLDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHitlDetails: t.procedure
    .input(
      type({
        dag_id: 'string',
        dag_run_id: 'string',
        task_id: 'string',
        map_index: 'number.integer',
        'region_id?': 'string.uuid | null',
        'region_index?': 'number.integer | null',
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
      }),
    )
    .output(HITLDetailResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHitlDetailsTriesTryNumber: t.procedure
    .input(
      type({
        dag_id: 'string',
        dag_run_id: 'string',
        task_id: 'string',
        map_index: 'number.integer',
        try_number: 'number.integer | null',
        'region_id?': 'string.uuid | null',
        'region_index?': 'number.integer | null',
      }),
    )
    .output(HITLDetailHistorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdDagRunsDagRunIdHitlDetails: t.procedure
    .input(
      type({
        dag_id: 'string',
        dag_run_id: 'string',
        'region_id?': 'string.uuid | null',
        'region_index?': 'number.integer >= -1 | null',
        'limit?': 'number.integer >= 0',
        'offset?': 'number.integer >= 0',
        'order_by?': type('string[]').describe(
          'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `ti_id, subject, responded_at, created_at, responded_by_user_id, responded_by_user_name, dag_id, run_id, task_display_name, run_after, rendered_map_index, task_instance_operator, task_instance_state`',
        ),
        'dag_id_pattern?': type('string | null').describe(
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `dag_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        ),
        'dag_id_prefix_pattern?': type('string | null').describe(
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        ),
        'task_id?': 'string | null',
        'task_id_pattern?': type('string | null').describe(
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `task_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
        ),
        'task_id_prefix_pattern?': type('string | null').describe(
          'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
        ),
        'map_index?': 'number.integer | null',
        'state?': 'string[]',
        'teams?': 'string[]',
        'response_received?': 'boolean | null',
        'responded_by_user_id?': 'string[]',
        'responded_by_user_name?': 'string[]',
        'subject_search?': type('string | null').describe(
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `subject_search` on large tables — see "Filtering with pattern parameters".',
        ),
        'body_search?': type('string | null').describe(
          'Case-insensitive substring match (SQL `ILIKE`). Slower than `body_search` on large tables — see "Filtering with pattern parameters".',
        ),
        'created_at_gte?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'created_at_gt?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'created_at_lte?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'created_at_lt?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
      }),
    )
    .output(HITLDetailCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2MonitorHealth: t.procedure.output(HealthInfoResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2Version: t.procedure.output(VersionInfoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2AuthLogin: t.procedure
    .input(type({ 'next?': 'string | null' }))
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AuthCliMetadata: t.procedure.output(CliLoginMetadataResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2AuthLogout: t.procedure.output(type('unknown')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
