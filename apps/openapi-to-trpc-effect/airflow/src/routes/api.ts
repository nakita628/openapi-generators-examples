import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          name_pattern: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Case-insensitive substring match (SQL `ILIKE`). Slower than `name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
            }),
          ),
          name_prefix_pattern: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
            }),
          ),
          uri: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Exact-match filter on the full asset URI. Compiles to an indexed equality comparison (``uri = ...``). Repeat the parameter (``?uri=a&uri=b``) to match multiple assets.',
            }),
          ),
          uri_pattern: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Case-insensitive substring match (SQL `ILIKE`). Slower than `uri_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
            }),
          ),
          uri_prefix_pattern: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
            }),
          ),
          dag_ids: Schema.optionalKey(Schema.Array(Schema.String)),
          trigger_id: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
              description: "Return only the assets this trigger's watchers watch.",
            }),
          ),
          only_active: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          order_by: Schema.Array(Schema.String)
            .pipe(Schema.withDecodingDefault(Effect.succeed(['id'])))
            .annotate({
              description:
                'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, name, uri, created_at, updated_at`',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssetCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AssetsAliases: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          name_pattern: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Case-insensitive substring match (SQL `ILIKE`). Slower than `name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
            }),
          ),
          name_prefix_pattern: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
            }),
          ),
          order_by: Schema.Array(Schema.String)
            .pipe(Schema.withDecodingDefault(Effect.succeed(['id'])))
            .annotate({
              description:
                'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, name`',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssetAliasCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AssetsAliasesAssetAliasId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ asset_alias_id: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AssetsEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          order_by: Schema.Array(Schema.String)
            .pipe(Schema.withDecodingDefault(Effect.succeed(['timestamp'])))
            .annotate({
              description:
                'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `source_task_id, source_dag_id, source_run_id, source_map_index, timestamp`',
            }),
          asset_id: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]),
          ),
          trigger_id: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
              description: "Return only the events of the assets this trigger's watchers watch.",
            }),
          ),
          source_dag_id: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          source_task_id: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          source_task_instance_id: Schema.optionalKey(
            Schema.Union([Schema.String.check(Schema.isUUID()), Schema.Null]),
          ),
          source_run_id: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          source_map_index: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]),
          ),
          partition_key: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          partition_key_regexp_pattern: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Filter results by matching this regular expression against the field value.',
            }),
          ),
          name_pattern: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Case-insensitive substring match (SQL `ILIKE`). Slower than `name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
            }),
          ),
          name_prefix_pattern: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
            }),
          ),
          extra: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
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
              Schema.Null,
            ]),
          ),
          timestamp_gt: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]),
          ),
          timestamp_lte: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]),
          ),
          timestamp_lt: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssetEventCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2AssetsEvents: t.procedure
    .input(Schema.toStandardSchemaV1(CreateAssetEventsBodySchema))
    .output(Schema.toStandardSchemaV1(AssetEventResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2AssetsAssetIdMaterialize: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          asset_id: Schema.Number.check(Schema.isInt()),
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
          drain_dag: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Drain the Dag together with this run. Draining changes the whole Dag: unfinished runs can start or resume except those held by paused backfills. No scheduled runs are created, and the Dag pauses once all unfinished runs finish. Paused backfills must be resumed for draining to complete. Requires the same permission as pausing the Dag.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DAGRunResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AssetsAssetIdQueuedEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          asset_id: Schema.Number.check(Schema.isInt()),
          before: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(QueuedEventCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2AssetsAssetIdQueuedEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          asset_id: Schema.Number.check(Schema.isInt()),
          before: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          partition_key: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Delete queued events of partitioned assets emitted for this partition key whose Dag run has not been created yet, instead of queued events of non-partitioned assets. The key is matched against the partition key the asset event was emitted for, not against the partition keys of the Dag runs the event feeds; a partition mapper can make them differ.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AssetsAssetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ asset_id: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(AssetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdAssetsQueuedEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dag_id: Schema.String,
          before: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(QueuedEventCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2DagsDagIdAssetsQueuedEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dag_id: Schema.String,
          before: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          partition_key: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Delete queued events of partitioned assets emitted for this partition key whose Dag run has not been created yet, instead of queued events of non-partitioned assets. The key is matched against the partition key the asset event was emitted for, not against the partition keys of the Dag runs the event feeds; a partition mapper can make them differ.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdAssetsAssetIdQueuedEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dag_id: Schema.String,
          asset_id: Schema.Number.check(Schema.isInt()),
          before: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(QueuedEventResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2DagsDagIdAssetsAssetIdQueuedEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dag_id: Schema.String,
          asset_id: Schema.Number.check(Schema.isInt()),
          before: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          partition_key: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Delete queued events of partitioned assets emitted for this partition key whose Dag run has not been created yet, instead of queued events of non-partitioned assets. The key is matched against the partition key the asset event was emitted for, not against the partition keys of the Dag runs the event feeds; a partition mapper can make them differ.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Backfills: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dag_id: Schema.String,
          limit: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          order_by: Schema.Array(Schema.String)
            .pipe(Schema.withDecodingDefault(Effect.succeed(['id'])))
            .annotate({
              description:
                'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id`',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BackfillCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Backfills: t.procedure
    .input(Schema.toStandardSchemaV1(BackfillPostBodySchema))
    .output(Schema.toStandardSchemaV1(BackfillResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2BackfillsBackfillId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          backfill_id: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BackfillResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2BackfillsBackfillIdDagRuns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          backfill_id: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          limit: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          order_by: Schema.Array(Schema.String)
            .pipe(Schema.withDecodingDefault(Effect.succeed(['sort_ordinal'])))
            .annotate({
              description:
                'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, sort_ordinal`',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BackfillDagRunCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2BackfillsBackfillIdPause: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          backfill_id: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BackfillResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2BackfillsBackfillIdUnpause: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          backfill_id: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BackfillResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2BackfillsBackfillIdCancel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          backfill_id: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BackfillResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2BackfillsDryRun: t.procedure
    .input(Schema.toStandardSchemaV1(BackfillPostBodySchema))
    .output(Schema.toStandardSchemaV1(DryRunBackfillCollectionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ConnectionsConnectionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ connection_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ConnectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ConnectionsConnectionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ connection_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ConnectionsConnectionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connection_id: Schema.String,
          update_mask: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.Null])),
          conn_type: Schema.String,
          description: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          host: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          login: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          schema: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          port: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]),
          ),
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
      ),
    )
    .output(Schema.toStandardSchemaV1(ConnectionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ConnectionsEnqueueTest: t.procedure
    .output(Schema.toStandardSchemaV1(AsyncConnectionTestResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ConnectionsEnqueueTest: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectionTestRequestBodySchema))
    .output(Schema.toStandardSchemaV1(ConnectionTestQueuedResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Connections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          order_by: Schema.Array(Schema.String)
            .pipe(Schema.withDecodingDefault(Effect.succeed(['id'])))
            .annotate({
              description:
                'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `conn_id, conn_type, description, host, port, id, team_name, connection_id`',
            }),
          connection_id_pattern: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Case-insensitive substring match (SQL `ILIKE`). Slower than `connection_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
            }),
          ),
          connection_id_prefix_pattern: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConnectionCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Connections: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectionBodySchema))
    .output(Schema.toStandardSchemaV1(ConnectionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2Connections: t.procedure
    .input(Schema.toStandardSchemaV1(BulkBodyConnectionBodySchema))
    .output(Schema.toStandardSchemaV1(BulkResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ConnectionsTest: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectionBodySchema))
    .output(Schema.toStandardSchemaV1(ConnectionTestResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ConnectionsDefaults: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2DagsDagIdDagRunsDagRunId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ dag_id: Schema.String, dag_run_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DAGRunResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2DagsDagIdDagRunsDagRunId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ dag_id: Schema.String, dag_run_id: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2DagsDagIdDagRunsDagRunId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dag_id: Schema.String,
          dag_run_id: Schema.String,
          update_mask: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.Null])),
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
      ),
    )
    .output(Schema.toStandardSchemaV1(DAGRunResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdDagRuns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dag_id: Schema.String,
          partition_date_gte: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
              Schema.Null,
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
              Schema.Null,
            ]).annotate({
              description:
                "Inclusive upper bound of the partition_date window, interpreted as a local calendar day in the Dag's timetable timezone. The whole day is included: runs up to the end of this day match.",
            }),
          ),
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Cursor for keyset-based pagination. Pass an empty string for the first page, then use ``next_cursor`` from the response. When ``cursor`` is provided, ``offset`` is ignored.',
            }),
          ),
          limit: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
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
          updated_at_gte: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]),
          ),
          updated_at_gt: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]),
          ),
          updated_at_lte: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]),
          ),
          updated_at_lt: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]),
          ),
          conf_contains: Schema.optionalKey(Schema.String),
          run_type: Schema.optionalKey(Schema.Array(Schema.String)),
          state: Schema.optionalKey(Schema.Array(Schema.String)),
          dag_version: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
          bundle_version: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          teams: Schema.optionalKey(Schema.Array(Schema.String)),
          tags: Schema.optionalKey(Schema.Array(Schema.String)),
          tags_match_mode: Schema.optionalKey(
            Schema.Union([Schema.Literals(['any', 'all']), Schema.Null]),
          ),
          order_by: Schema.Array(Schema.String)
            .pipe(Schema.withDecodingDefault(Effect.succeed(['id'])))
            .annotate({
              description:
                'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, state, dag_id, run_id, logical_date, partition_date, run_after, start_date, end_date, updated_at, conf, duration, dag_run_id`',
            }),
          run_id_pattern: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Case-insensitive substring match (SQL `ILIKE`). Slower than `run_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
            }),
          ),
          run_id_prefix_pattern: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
            }),
          ),
          triggering_user_name_pattern: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Case-insensitive substring match (SQL `ILIKE`). Slower than `triggering_user_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
            }),
          ),
          triggering_user_name_prefix_pattern: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
            }),
          ),
          dag_id_pattern: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Case-insensitive substring match (SQL `ILIKE`). Slower than `dag_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
            }),
          ),
          dag_id_prefix_pattern: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
            }),
          ),
          partition_key_pattern: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Case-insensitive substring match (SQL `ILIKE`). Here `|` is matched literally, not as OR. Slower than `partition_key_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
            }),
          ),
          partition_key_prefix_pattern: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Case-sensitive, index-friendly prefix match. Here `|` is matched literally, not as OR. See "Filtering with pattern parameters".',
            }),
          ),
          consuming_asset_pattern: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Case-insensitive substring match against the consuming asset name or URI. Unlike the wildcard `*_pattern` parameters, `%` and `_` are matched literally, `|` is not an OR separator, and `~` does not match everything.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DAGRunCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2DagsDagIdDagRuns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dag_id: Schema.Unknown,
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
          drain_dag: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Drain the Dag together with this run. Draining changes the whole Dag: unfinished runs can start or resume except those held by paused backfills. No scheduled runs are created, and the Dag pauses once all unfinished runs finish. Paused backfills must be resumed for draining to complete. Requires the same permission as pausing the Dag.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DAGRunResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2DagsDagIdDagRuns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dag_id: Schema.String,
          actions: Schema.Array(
            Schema.Union([
              BulkCreateActionBulkDAGRunBodySchema,
              BulkUpdateActionBulkDAGRunBodySchema,
              BulkDeleteActionBulkDAGRunBodySchema,
            ]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BulkResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdDagRunsDagRunIdUpstreamAssetEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ dag_id: Schema.String, dag_run_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssetEventCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2DagsDagIdDagRunsDagRunIdClear: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dag_id: Schema.String,
          dag_run_id: Schema.String,
          dry_run: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          only_failed: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          only_new: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
            {
              description:
                'Only queue newly added tasks in the latest Dag version without clearing existing tasks.',
            },
          ),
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
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([ClearTaskInstanceCollectionResponseSchema, DAGRunResponseSchema]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdDagRunsDagRunIdWait: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dag_id: Schema.String,
          dag_run_id: Schema.String,
          interval: Schema.Number.check(Schema.isGreaterThan(0)).annotate({
            description: 'Seconds to wait between dag run state checks',
          }),
          result: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description:
                'Collect result XCom from task. Can be set multiple times. If unset, return value of the return task as specified in the dag (in present) is returned by default.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2DagsDagIdDagRunsList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dag_id: Schema.Literal('~'),
          order_by: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          page_offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          page_limit: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          dag_ids: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.Null])),
          states: Schema.optionalKey(
            Schema.Union([
              Schema.Array(Schema.Union([DagRunStateSchema, Schema.Null])),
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
          conf_contains: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DAGRunCollectionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2DagsDagIdClearDagRuns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dag_id: Schema.String,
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
          only_new: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
            {
              description:
                'Only queue newly added tasks in the latest Dag version without clearing existing tasks.',
            },
          ),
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
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([ClearTaskInstanceCollectionResponseSchema, DAGRunCollectionResponseSchema]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2DagsDagIdClearPartitions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dag_id: Schema.String,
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
      ),
    )
    .output(Schema.toStandardSchemaV1(ClearPartitionsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagSourcesDagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dag_id: Schema.String,
          version_number: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DAGSourceResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagBundles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          order_by: Schema.Array(Schema.String)
            .pipe(Schema.withDecodingDefault(Effect.succeed(['name'])))
            .annotate({
              description:
                'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `name, version, last_refreshed, active`',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DagBundleCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagBundlesBundleName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ bundle_name: Schema.String })))
    .output(Schema.toStandardSchemaV1(DagBundleDetailResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagBundlesBundleNameFiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bundle_name: Schema.String,
          limit: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DagBundleFileCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ dag_ids: Schema.optionalKey(Schema.Array(Schema.String)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DagStatsCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Config: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ section: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConfigSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ConfigSectionSectionOptionOption: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ section: Schema.String, option: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(ConfigSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagWarnings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dag_id: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          warning_type: Schema.optionalKey(
            Schema.Union([
              DagWarningTypeSchema,
              Schema.String.check(
                Schema.isPattern(/^[a-z][a-z0-9_]*:[a-z0-9_.\-]+$/),
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
              Schema.Null,
            ]),
          ),
          limit: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          order_by: Schema.Array(Schema.String)
            .pipe(Schema.withDecodingDefault(Effect.succeed(['dag_id'])))
            .annotate({
              description:
                'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `dag_id, warning_type, message, timestamp`',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DAGWarningCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Dags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          is_scheduled: Schema.optionalKey(
            Schema.Union([Schema.Boolean, Schema.Null]).annotate({
              description: 'Filter Dags by whether their timetable can create scheduled runs.',
            }),
          ),
          limit: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          tags: Schema.optionalKey(Schema.Array(Schema.String)),
          tags_match_mode: Schema.optionalKey(
            Schema.Union([Schema.Literals(['any', 'all']), Schema.Null]),
          ),
          owners: Schema.optionalKey(Schema.Array(Schema.String)),
          dag_id_pattern: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Case-insensitive substring match (SQL `ILIKE`). Slower than `dag_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
            }),
          ),
          dag_id_prefix_pattern: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
            }),
          ),
          dag_display_name_pattern: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Case-insensitive substring match (SQL `ILIKE`). Slower than `dag_display_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
            }),
          ),
          dag_display_name_prefix_pattern: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
            }),
          ),
          exclude_stale: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          paused: Schema.optionalKey(Schema.Union([Schema.Boolean, Schema.Null])),
          has_import_errors: Schema.optionalKey(
            Schema.Union([Schema.Boolean, Schema.Null]).annotate({
              description:
                'Filter Dags by having import errors. Only Dags that have been successfully loaded before will be returned.',
            }),
          ),
          last_dag_run_state: Schema.optionalKey(Schema.Union([DagRunStateSchema, Schema.Null])),
          bundle_name: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          bundle_version: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          has_asset_schedule: Schema.optionalKey(
            Schema.Union([Schema.Boolean, Schema.Null]).annotate({
              description: 'Filter Dags with asset-based scheduling',
            }),
          ),
          asset_dependency: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Filter Dags by asset dependency (name or URI)',
            }),
          ),
          dag_run_start_date_gte: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]),
          ),
          dag_run_start_date_gt: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]),
          ),
          dag_run_start_date_lte: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]),
          ),
          dag_run_start_date_lt: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]),
          ),
          dag_run_end_date_gte: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]),
          ),
          dag_run_end_date_gt: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]),
          ),
          dag_run_end_date_lte: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]),
          ),
          dag_run_end_date_lt: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]),
          ),
          dag_run_state: Schema.optionalKey(Schema.Array(Schema.String)),
          order_by: Schema.Array(Schema.String)
            .pipe(Schema.withDecodingDefault(Effect.succeed(['dag_id'])))
            .annotate({
              description:
                'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `dag_id, dag_display_name, next_dagrun, last_run_state, last_run_start_date`',
            }),
          is_favorite: Schema.optionalKey(Schema.Union([Schema.Boolean, Schema.Null])),
          timetable_type: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DAGCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2Dags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          update_mask: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.Null])),
          limit: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          tags: Schema.optionalKey(Schema.Array(Schema.String)),
          tags_match_mode: Schema.optionalKey(
            Schema.Union([Schema.Literals(['any', 'all']), Schema.Null]),
          ),
          owners: Schema.optionalKey(Schema.Array(Schema.String)),
          dag_id_pattern: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Case-insensitive substring match (SQL `ILIKE`). Slower than `dag_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
            }),
          ),
          dag_id_prefix_pattern: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
            }),
          ),
          exclude_stale: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          paused: Schema.optionalKey(Schema.Union([Schema.Boolean, Schema.Null])),
          is_paused: Schema.optionalKey(Schema.Union([Schema.Boolean, Schema.Null])),
          scheduling_state: Schema.optionalKey(
            Schema.Union([DagSchedulingStateSchema, Schema.Null]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DAGCollectionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ dag_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DAGResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2DagsDagId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ dag_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2DagsDagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dag_id: Schema.String,
          update_mask: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.Null])),
          is_paused: Schema.optionalKey(Schema.Union([Schema.Boolean, Schema.Null])),
          scheduling_state: Schema.optionalKey(
            Schema.Union([DagSchedulingStateSchema, Schema.Null]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DAGResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdDetails: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ dag_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DAGDetailsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2DagsBulk: t.procedure
    .input(Schema.toStandardSchemaV1(BulkBodyBulkDAGBodySchema))
    .output(Schema.toStandardSchemaV1(BulkResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2DagsDagIdFavorite: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ dag_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2DagsDagIdUnfavorite: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ dag_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EventLogsEventLogId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ event_log_id: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EventLogResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EventLogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          region_id: Schema.optionalKey(
            Schema.Union([Schema.String.check(Schema.isUUID()), Schema.Null]),
          ),
          region_index: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(-1)),
              Schema.Null,
            ]),
          ),
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Cursor for keyset-based pagination. Pass an empty string for the first page, then use ``next_cursor`` from the response. When ``cursor`` is provided, ``offset`` is ignored.',
            }),
          ),
          limit: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          order_by: Schema.Array(Schema.String)
            .pipe(Schema.withDecodingDefault(Effect.succeed(['id'])))
            .annotate({
              description:
                'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, dttm, dag_id, task_id, run_id, event, logical_date, owner, owner_display_name, extra, when, event_log_id`',
            }),
          dag_id: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          task_id: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          task_instance_id: Schema.optionalKey(
            Schema.Union([Schema.String.check(Schema.isUUID()), Schema.Null]),
          ),
          run_id: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          map_index: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]),
          ),
          try_number: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]),
          ),
          owner: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          event: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          excluded_events: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]),
          ),
          included_events: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]),
          ),
          before: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]),
          ),
          after: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]),
          ),
          dag_id_pattern: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Case-insensitive substring match (SQL `ILIKE`). Slower than `dag_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
            }),
          ),
          task_id_pattern: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Case-insensitive substring match (SQL `ILIKE`). Slower than `task_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
            }),
          ),
          run_id_pattern: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Case-insensitive substring match (SQL `ILIKE`). Slower than `run_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
            }),
          ),
          owner_pattern: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Case-insensitive substring match (SQL `ILIKE`). Slower than `owner_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
            }),
          ),
          owner_display_name_pattern: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Case-insensitive substring match (SQL `ILIKE`). Slower than `owner_display_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
            }),
          ),
          event_pattern: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Case-insensitive substring match (SQL `ILIKE`). Slower than `event_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
            }),
          ),
          dag_id_prefix_pattern: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
            }),
          ),
          task_id_prefix_pattern: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
            }),
          ),
          run_id_prefix_pattern: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
            }),
          ),
          owner_prefix_pattern: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
            }),
          ),
          owner_display_name_prefix_pattern: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
            }),
          ),
          event_prefix_pattern: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
            }),
          ),
          teams: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EventLogCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLinks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dag_id: Schema.String,
          dag_run_id: Schema.String,
          task_id: Schema.String,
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
          try_number: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExtraLinkCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ImportErrorsImportErrorId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ import_error_id: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ImportErrorResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ImportErrors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          order_by: Schema.Array(Schema.String)
            .pipe(Schema.withDecodingDefault(Effect.succeed(['id'])))
            .annotate({
              description:
                'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, timestamp, filename, source_reference, bundle_name, stacktrace, import_error_id`',
            }),
          filename_pattern: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Case-insensitive substring match (SQL `ILIKE`). Slower than `filename_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
            }),
          ),
          filename_prefix_pattern: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
            }),
          ),
          filename: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Exact filename match. Returns only the import error for this specific file path.',
            }),
          ),
          bundle_name: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Exact bundle name match. Returns only import errors from this specific bundle.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ImportErrorCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Jobs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
          limit: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          order_by: Schema.Array(Schema.String)
            .pipe(Schema.withDecodingDefault(Effect.succeed(['id'])))
            .annotate({
              description:
                'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, dag_id, state, job_type, start_date, end_date, latest_heartbeat, executor_class, hostname, unixname`',
            }),
          job_state: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          dag_id: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          job_type: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          hostname: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          executor_class: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          teams: Schema.optionalKey(Schema.Array(Schema.String)),
          is_alive: Schema.optionalKey(Schema.Union([Schema.Boolean, Schema.Null])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JobCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Plugins: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PluginCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PluginsImportErrors: t.procedure
    .output(Schema.toStandardSchemaV1(PluginImportErrorCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PoolsPoolName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pool_name: Schema.String })))
    .output(Schema.toStandardSchemaV1(PoolResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2PoolsPoolName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pool_name: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2PoolsPoolName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pool_name: Schema.String,
          update_mask: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.Null])),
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
      ),
    )
    .output(Schema.toStandardSchemaV1(PoolResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Pools: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          order_by: Schema.Array(Schema.String)
            .pipe(Schema.withDecodingDefault(Effect.succeed(['id'])))
            .annotate({
              description:
                'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, pool, name`',
            }),
          pool_name_pattern: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Case-insensitive substring match (SQL `ILIKE`). Slower than `pool_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
            }),
          ),
          pool_name_prefix_pattern: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PoolCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Pools: t.procedure
    .input(Schema.toStandardSchemaV1(PoolBodySchema))
    .output(Schema.toStandardSchemaV1(PoolResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2Pools: t.procedure
    .input(Schema.toStandardSchemaV1(BulkBodyPoolBodySchema))
    .output(Schema.toStandardSchemaV1(BulkResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Providers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProviderCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ProvidersProviderName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ provider_name: Schema.String })))
    .output(Schema.toStandardSchemaV1(ProviderDetailsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AssetsAssetIdStateStore: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          asset_id: Schema.Number.check(Schema.isInt()),
          limit: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssetStateStoreCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2AssetsAssetIdStateStore: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ asset_id: Schema.Number.check(Schema.isInt()) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AssetsAssetIdStateStoreKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ key: Schema.String, asset_id: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssetStateStoreResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2AssetsAssetIdStateStoreKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.String,
          asset_id: Schema.Number.check(Schema.isInt()),
          value: JsonValueSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2AssetsAssetIdStateStoreKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ key: Schema.String, asset_id: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStore: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dag_id: Schema.String,
          dag_run_id: Schema.String,
          task_id: Schema.String,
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
          limit: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          include_reserved: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description: 'Include keys starting with ``__airflow_``, which Airflow writes.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskStateStoreCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStore: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dag_id: Schema.String,
          dag_run_id: Schema.String,
          task_id: Schema.String,
          map_index: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(-1)).pipe(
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
          all_map_indices: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.String,
          dag_id: Schema.String,
          dag_run_id: Schema.String,
          task_id: Schema.String,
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
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskStateStoreResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.String,
          dag_id: Schema.String,
          dag_run_id: Schema.String,
          task_id: Schema.String,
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
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.String,
          dag_id: Schema.String,
          dag_run_id: Schema.String,
          task_id: Schema.String,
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
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdStateStoreKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.String,
          dag_id: Schema.String,
          dag_run_id: Schema.String,
          task_id: Schema.String,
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
          value: JsonValueSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dag_id: Schema.String,
          task_id: Schema.String,
          dag_run_id: Schema.String,
          xcom_key: Schema.String,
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
          deserialize: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          stringify: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Union([XComResponseNativeSchema, XComResponseStringSchema])),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dag_id: Schema.String,
          task_id: Schema.String,
          dag_run_id: Schema.String,
          xcom_key: Schema.String,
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
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntriesXcomKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dag_id: Schema.String,
          task_id: Schema.String,
          dag_run_id: Schema.String,
          xcom_key: Schema.String,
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
      ),
    )
    .output(Schema.toStandardSchemaV1(XComResponseNativeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dag_id: Schema.String,
          dag_run_id: Schema.String,
          task_id: Schema.String,
          xcom_key: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          map_index: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(-1)),
              Schema.Null,
            ]),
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
          exclude_internal_keys: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Leave out XComs whose keys Airflow reserves for itself, such as loop decision reasons and cross-Dag clear targets.',
          }),
          limit: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          xcom_key_pattern: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Case-insensitive substring match (SQL `ILIKE`). Slower than `xcom_key_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
            }),
          ),
          xcom_key_prefix_pattern: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
            }),
          ),
          dag_display_name_pattern: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Case-insensitive substring match (SQL `ILIKE`). Slower than `dag_display_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
            }),
          ),
          dag_display_name_prefix_pattern: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
            }),
          ),
          run_id_pattern: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Case-insensitive substring match (SQL `ILIKE`). Slower than `run_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
            }),
          ),
          run_id_prefix_pattern: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
            }),
          ),
          task_id_pattern: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Case-insensitive substring match (SQL `ILIKE`). Slower than `task_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
            }),
          ),
          task_id_prefix_pattern: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
            }),
          ),
          map_index_filter: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]),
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
          teams: Schema.optionalKey(Schema.Array(Schema.String)),
          order_by: Schema.Array(Schema.String)
            .pipe(
              Schema.withDecodingDefault(
                Effect.succeed(['dag_id', 'task_id', 'run_id', 'region_id', 'region_index', 'key']),
              ),
            )
            .annotate({
              description:
                'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `key, dag_id, run_id, task_id, map_index, region_id, region_index, timestamp, run_after`',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(XComCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdXcomEntries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dag_id: Schema.String,
          task_id: Schema.String,
          dag_run_id: Schema.String,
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
      ),
    )
    .output(Schema.toStandardSchemaV1(XComResponseNativeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dag_id: Schema.String,
          dag_run_id: Schema.String,
          task_id: Schema.String,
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
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskInstanceResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dag_id: Schema.String,
          dag_run_id: Schema.String,
          task_id: Schema.String,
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
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dag_id: Schema.String,
          dag_run_id: Schema.String,
          task_id: Schema.String,
          map_index: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]),
          ),
          update_mask: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.Null])),
          region_id: Schema.optionalKey(
            Schema.Union([Schema.String.check(Schema.isUUID()), Schema.Null]),
          ),
          region_index: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]),
          ),
          new_state: Schema.optionalKey(Schema.Union([TaskInstanceStateSchema, Schema.Null])),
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
          include_downstream: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          include_future: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          include_past: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskInstanceCollectionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdListMapped: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dag_id: Schema.String,
          dag_run_id: Schema.String,
          task_id: Schema.String,
          region_id: Schema.optionalKey(
            Schema.Union([Schema.String.check(Schema.isUUID()), Schema.Null]),
          ),
          region_index: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(-1)),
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
          updated_at_gte: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]),
          ),
          updated_at_gt: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]),
          ),
          updated_at_lte: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]),
          ),
          updated_at_lt: Schema.optionalKey(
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
          state: Schema.optionalKey(Schema.Array(Schema.String)),
          pool: Schema.optionalKey(Schema.Array(Schema.String)),
          pool_name_pattern: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Case-insensitive substring match (SQL `ILIKE`). Slower than `pool_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
            }),
          ),
          pool_name_prefix_pattern: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
            }),
          ),
          queue: Schema.optionalKey(Schema.Array(Schema.String)),
          queue_name_pattern: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Case-insensitive substring match (SQL `ILIKE`). Slower than `queue_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
            }),
          ),
          queue_name_prefix_pattern: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
            }),
          ),
          executor: Schema.optionalKey(Schema.Array(Schema.String)),
          version_number: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
          try_number: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
          operator: Schema.optionalKey(Schema.Array(Schema.String)),
          operator_name_pattern: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Case-insensitive substring match (SQL `ILIKE`). Slower than `operator_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
            }),
          ),
          operator_name_prefix_pattern: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
            }),
          ),
          map_index: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
          rendered_map_index_pattern: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Case-insensitive substring match (SQL `ILIKE`). Slower than `rendered_map_index_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
            }),
          ),
          rendered_map_index_prefix_pattern: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
            }),
          ),
          limit: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          order_by: Schema.Array(Schema.String)
            .pipe(Schema.withDecodingDefault(Effect.succeed(['map_index'])))
            .annotate({
              description:
                'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, state, duration, start_date, end_date, map_index, try_number, logical_date, run_after, data_interval_start, data_interval_end, rendered_map_index, operator`',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskInstanceCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexDependencies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dag_id: Schema.String,
          dag_run_id: Schema.String,
          task_id: Schema.String,
          map_index: Schema.Number.check(Schema.isInt()),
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
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskDependencyCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdDependencies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dag_id: Schema.String,
          dag_run_id: Schema.String,
          task_id: Schema.String,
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
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskDependencyCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdTries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dag_id: Schema.String,
          dag_run_id: Schema.String,
          task_id: Schema.String,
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
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskInstanceHistoryCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexTries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dag_id: Schema.String,
          dag_run_id: Schema.String,
          task_id: Schema.String,
          map_index: Schema.Number.check(Schema.isInt()),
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
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskInstanceHistoryCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dag_id: Schema.String,
          dag_run_id: Schema.String,
          task_id: Schema.String,
          map_index: Schema.Number.check(Schema.isInt()),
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
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskInstanceResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dag_id: Schema.String,
          dag_run_id: Schema.String,
          task_id: Schema.String,
          map_index: Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]),
          update_mask: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.Null])),
          region_id: Schema.optionalKey(
            Schema.Union([Schema.String.check(Schema.isUUID()), Schema.Null]),
          ),
          region_index: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]),
          ),
          new_state: Schema.optionalKey(Schema.Union([TaskInstanceStateSchema, Schema.Null])),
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
          include_downstream: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          include_future: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          include_past: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskInstanceCollectionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstances: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dag_id: Schema.String,
          dag_run_id: Schema.String,
          region_id: Schema.optionalKey(
            Schema.Union([Schema.String.check(Schema.isUUID()), Schema.Null]),
          ),
          region_index: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(-1)),
              Schema.Null,
            ]),
          ),
          loop_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Task group id of a loop; matches every instance it produced.',
            }),
          ),
          iteration: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
              Schema.Null,
            ]).annotate({
              description:
                'Narrow ``loop_id`` to a single pass of that loop. Iterations count from one.',
            }),
          ),
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Cursor for keyset-based pagination. Pass an empty string for the first page, then use ``next_cursor`` from the response. When ``cursor`` is provided, ``offset`` is ignored.',
            }),
          ),
          task_id: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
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
          updated_at_gte: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]),
          ),
          updated_at_gt: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]),
          ),
          updated_at_lte: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]),
          ),
          updated_at_lt: Schema.optionalKey(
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
          task_display_name_pattern: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Case-insensitive substring match (SQL `ILIKE`). Slower than `task_display_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
            }),
          ),
          task_display_name_prefix_pattern: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Case-sensitive prefix match on task display name (`_task_display_property_value` else `task_id`). Index-friendly alternative to `task_display_name_pattern`; on large databases combine with `dag_id_prefix_pattern` (or a specific Dag in the path) so composite indexes apply. See "Filtering with pattern parameters".',
            }),
          ),
          task_group_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Filter by exact task group ID. Returns all tasks within the specified task group.',
            }),
          ),
          dag_id_pattern: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Case-insensitive substring match (SQL `ILIKE`). Slower than `dag_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
            }),
          ),
          dag_id_prefix_pattern: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
            }),
          ),
          run_id_pattern: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Case-insensitive substring match (SQL `ILIKE`). Slower than `run_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
            }),
          ),
          run_id_prefix_pattern: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
            }),
          ),
          state: Schema.optionalKey(Schema.Array(Schema.String)),
          pool: Schema.optionalKey(Schema.Array(Schema.String)),
          pool_name_pattern: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Case-insensitive substring match (SQL `ILIKE`). Slower than `pool_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
            }),
          ),
          pool_name_prefix_pattern: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
            }),
          ),
          queue: Schema.optionalKey(Schema.Array(Schema.String)),
          queue_name_pattern: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Case-insensitive substring match (SQL `ILIKE`). Slower than `queue_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
            }),
          ),
          queue_name_prefix_pattern: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
            }),
          ),
          executor: Schema.optionalKey(Schema.Array(Schema.String)),
          version_number: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
          teams: Schema.optionalKey(Schema.Array(Schema.String)),
          try_number: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
          operator: Schema.optionalKey(Schema.Array(Schema.String)),
          operator_name_pattern: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Case-insensitive substring match (SQL `ILIKE`). Slower than `operator_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
            }),
          ),
          operator_name_prefix_pattern: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
            }),
          ),
          map_index: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
          rendered_map_index_pattern: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Case-insensitive substring match (SQL `ILIKE`). Slower than `rendered_map_index_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
            }),
          ),
          rendered_map_index_prefix_pattern: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
            }),
          ),
          limit: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          order_by: Schema.Array(Schema.String)
            .pipe(Schema.withDecodingDefault(Effect.succeed(['map_index'])))
            .annotate({
              description:
                'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, state, duration, start_date, end_date, map_index, try_number, logical_date, run_after, data_interval_start, data_interval_end, rendered_map_index, operator`',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskInstanceCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2DagsDagIdDagRunsDagRunIdTaskInstances: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dag_id: Schema.String,
          dag_run_id: Schema.String,
          actions: Schema.Array(
            Schema.Union([
              BulkCreateActionBulkTaskInstanceBodySchema,
              BulkUpdateActionBulkTaskInstanceBodySchema,
              BulkDeleteActionBulkTaskInstanceBodySchema,
            ]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BulkResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2DagsDagIdDagRunsDagRunIdTaskInstancesList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dag_id: Schema.Literal('~'),
          dag_run_id: Schema.Literal('~'),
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
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskInstanceCollectionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdTriesTaskTryNumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dag_id: Schema.String,
          dag_run_id: Schema.String,
          task_id: Schema.String,
          task_try_number: Schema.Number.check(Schema.isInt()),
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
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskInstanceHistoryResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexTriesTaskTryNumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dag_id: Schema.String,
          dag_run_id: Schema.String,
          task_id: Schema.String,
          task_try_number: Schema.Number.check(Schema.isInt()),
          map_index: Schema.Number.check(Schema.isInt()),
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
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskInstanceHistoryResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2DagsDagIdClearTaskInstances: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dag_id: Schema.String,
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
              description:
                'Selected execution IDs whose entire mapped expansion should be cleared.',
            }),
          ),
          include_later_loop_iterations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description: 'Clear later iterations when the selection includes a loop gate.',
          }),
          dag_run_id: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          include_upstream: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          include_downstream: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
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
          prevent_running_task: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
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
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskInstanceCollectionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2DagsDagIdDagRunsDagRunIdTaskGroupInstancesGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dag_id: Schema.String,
          dag_run_id: Schema.String,
          group_id: Schema.String,
          update_mask: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.Null])),
          region_id: Schema.optionalKey(
            Schema.Union([Schema.String.check(Schema.isUUID()), Schema.Null]),
          ),
          region_index: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]),
          ),
          new_state: Schema.optionalKey(Schema.Union([TaskInstanceStateSchema, Schema.Null])),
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
          include_downstream: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          include_future: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          include_past: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskInstanceCollectionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2DagsDagIdDagRunsDagRunIdTaskGroupInstancesGroupIdDryRun: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dag_id: Schema.String,
          dag_run_id: Schema.String,
          group_id: Schema.String,
          region_id: Schema.optionalKey(
            Schema.Union([Schema.String.check(Schema.isUUID()), Schema.Null]),
          ),
          region_index: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]),
          ),
          new_state: Schema.optionalKey(Schema.Union([TaskInstanceStateSchema, Schema.Null])),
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
          include_downstream: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          include_future: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          include_past: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskInstanceCollectionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexDryRun: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dag_id: Schema.String,
          dag_run_id: Schema.String,
          task_id: Schema.String,
          map_index: Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]),
          update_mask: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.Null])),
          region_id: Schema.optionalKey(
            Schema.Union([Schema.String.check(Schema.isUUID()), Schema.Null]),
          ),
          region_index: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]),
          ),
          new_state: Schema.optionalKey(Schema.Union([TaskInstanceStateSchema, Schema.Null])),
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
          include_downstream: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          include_future: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          include_past: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskInstanceCollectionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdDryRun: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dag_id: Schema.String,
          dag_run_id: Schema.String,
          task_id: Schema.String,
          map_index: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]),
          ),
          update_mask: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.Null])),
          region_id: Schema.optionalKey(
            Schema.Union([Schema.String.check(Schema.isUUID()), Schema.Null]),
          ),
          region_index: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]),
          ),
          new_state: Schema.optionalKey(Schema.Union([TaskInstanceStateSchema, Schema.Null])),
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
          include_downstream: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          include_future: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          include_past: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskInstanceCollectionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdTasks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dag_id: Schema.String,
          order_by: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('task_id'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdTasksTaskId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dag_id: Schema.String,
          task_id: Schema.Unknown,
          version_number: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Triggers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          order_by: Schema.Array(Schema.String)
            .pipe(Schema.withDecodingDefault(Effect.succeed(['id'])))
            .annotate({
              description:
                'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, created_date, consecutive_failures, last_failed_at, last_event_at`',
            }),
          kind: Schema.optionalKey(
            Schema.Array(TriggerKindSchema).annotate({
              description: 'Return only triggers of these kinds.',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Array(TriggerStatusSchema).annotate({
              description: 'Return only triggers with one of these statuses.',
            }),
          ),
          triggerer_hostname: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Return only the triggers assigned to the triggerer on this host.',
            }),
          ),
          dag_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: "Return only the triggers of this Dag's task instances and callbacks.",
            }),
          ),
          asset_id: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
              description: "Return only the triggers of this asset's watchers.",
            }),
          ),
          scheduled_dag_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Return only the triggers of watchers on assets this Dag is scheduled on, directly or by an asset name or URI reference.',
            }),
          ),
          teams: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Return only the triggers of these teams.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TriggerCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TriggersTriggerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ trigger_id: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(TriggerDetailResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2VariablesVariableKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ variable_key: Schema.String })))
    .output(Schema.toStandardSchemaV1(VariableResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2VariablesVariableKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ variable_key: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2VariablesVariableKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          variable_key: Schema.String,
          update_mask: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.Null])),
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
      ),
    )
    .output(Schema.toStandardSchemaV1(VariableResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Variables: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          order_by: Schema.Array(Schema.String)
            .pipe(Schema.withDecodingDefault(Effect.succeed(['id'])))
            .annotate({
              description:
                'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `key, id, _val, description, is_encrypted, team_name`',
            }),
          variable_key_pattern: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Case-insensitive substring match (SQL `ILIKE`). Slower than `variable_key_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
            }),
          ),
          variable_key_prefix_pattern: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VariableCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Variables: t.procedure
    .input(Schema.toStandardSchemaV1(VariableBodySchema))
    .output(Schema.toStandardSchemaV1(VariableResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2Variables: t.procedure
    .input(Schema.toStandardSchemaV1(BulkBodyVariableBodySchema))
    .output(Schema.toStandardSchemaV1(BulkResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdLogsTryNumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dag_id: Schema.String,
          dag_run_id: Schema.String,
          task_id: Schema.String,
          try_number: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          full_content: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          token: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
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
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskInstancesLogResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdExternalLogUrlTryNumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dag_id: Schema.String,
          dag_run_id: Schema.String,
          task_id: Schema.String,
          try_number: Schema.Number.check(Schema.isInt(), Schema.isGreaterThan(0)),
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
      ),
    )
    .output(Schema.toStandardSchemaV1(ExternalLogUrlResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ParseDagFileFileToken: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ file_token: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          order_by: Schema.Array(Schema.String)
            .pipe(Schema.withDecodingDefault(Effect.succeed(['name'])))
            .annotate({
              description:
                'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `name`',
            }),
          tag_name_pattern: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Case-insensitive substring match (SQL `ILIKE`). Slower than `tag_name_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
            }),
          ),
          tag_name_prefix_pattern: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DAGTagCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdDagVersionsDiff: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dag_id: Schema.String,
          base_version_number: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThan(0),
          ).annotate({ description: 'Version to compare from.' }),
          target_version_number: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThan(0),
          ).annotate({ description: 'Version to compare to.' }),
          max_changes: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThan(0),
            Schema.isLessThanOrEqualTo(5000),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(500)))
            .annotate({
              description:
                'Largest number of records `changes` may hold. A repeat of a path already recorded does not count towards it, and `truncated` says whether the bound dropped anything.',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DagVersionDiffResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdDagVersionsVersionNumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dag_id: Schema.String,
          version_number: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DagVersionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdDagVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dag_id: Schema.String,
          limit: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          version_number: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          bundle_name: Schema.optionalKey(Schema.String),
          bundle_version: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          order_by: Schema.Array(Schema.String)
            .pipe(Schema.withDecodingDefault(Effect.succeed(['id'])))
            .annotate({
              description:
                'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `id, version_number, bundle_name, bundle_version`',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DAGVersionCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHitlDetails: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dag_id: Schema.String,
          dag_run_id: Schema.String,
          task_id: Schema.String,
          map_index: Schema.Number.check(Schema.isInt()),
          region_id: Schema.optionalKey(
            Schema.Union([Schema.String.check(Schema.isUUID()), Schema.Null]),
          ),
          region_index: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HITLDetailSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHitlDetails: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dag_id: Schema.String,
          dag_run_id: Schema.String,
          task_id: Schema.String,
          map_index: Schema.Number.check(Schema.isInt()),
          region_id: Schema.optionalKey(
            Schema.Union([Schema.String.check(Schema.isUUID()), Schema.Null]),
          ),
          region_index: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]),
          ),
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
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HITLDetailResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdDagRunsDagRunIdTaskInstancesTaskIdMapIndexHitlDetailsTriesTryNumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dag_id: Schema.String,
          dag_run_id: Schema.String,
          task_id: Schema.String,
          map_index: Schema.Number.check(Schema.isInt()),
          try_number: Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]),
          region_id: Schema.optionalKey(
            Schema.Union([Schema.String.check(Schema.isUUID()), Schema.Null]),
          ),
          region_index: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HITLDetailHistorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DagsDagIdDagRunsDagRunIdHitlDetails: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dag_id: Schema.String,
          dag_run_id: Schema.String,
          region_id: Schema.optionalKey(
            Schema.Union([Schema.String.check(Schema.isUUID()), Schema.Null]),
          ),
          region_index: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(-1)),
              Schema.Null,
            ]),
          ),
          limit: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          order_by: Schema.Array(Schema.String)
            .pipe(Schema.withDecodingDefault(Effect.succeed(['ti_id'])))
            .annotate({
              description:
                'Attributes to order by, multi criteria sort is supported. Prefix with `-` for descending order. Supported attributes: `ti_id, subject, responded_at, created_at, responded_by_user_id, responded_by_user_name, dag_id, run_id, task_display_name, run_after, rendered_map_index, task_instance_operator, task_instance_state`',
            }),
          dag_id_pattern: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Case-insensitive substring match (SQL `ILIKE`). Slower than `dag_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
            }),
          ),
          dag_id_prefix_pattern: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
            }),
          ),
          task_id: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          task_id_pattern: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Case-insensitive substring match (SQL `ILIKE`). Slower than `task_id_prefix_pattern` on large tables — see "Filtering with pattern parameters".',
            }),
          ),
          task_id_prefix_pattern: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Case-sensitive, index-friendly prefix match. See "Filtering with pattern parameters".',
            }),
          ),
          map_index: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]),
          ),
          state: Schema.optionalKey(Schema.Array(Schema.String)),
          teams: Schema.optionalKey(Schema.Array(Schema.String)),
          response_received: Schema.optionalKey(Schema.Union([Schema.Boolean, Schema.Null])),
          responded_by_user_id: Schema.optionalKey(Schema.Array(Schema.String)),
          responded_by_user_name: Schema.optionalKey(Schema.Array(Schema.String)),
          subject_search: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Case-insensitive substring match (SQL `ILIKE`). Slower than `subject_search` on large tables — see "Filtering with pattern parameters".',
            }),
          ),
          body_search: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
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
              Schema.Null,
            ]),
          ),
          created_at_gt: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]),
          ),
          created_at_lte: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]),
          ),
          created_at_lt: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HITLDetailCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2MonitorHealth: t.procedure
    .output(Schema.toStandardSchemaV1(HealthInfoResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Version: t.procedure.output(Schema.toStandardSchemaV1(VersionInfoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2AuthLogin: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ next: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AuthCliMetadata: t.procedure
    .output(Schema.toStandardSchemaV1(CliLoginMetadataResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AuthLogout: t.procedure.output(Schema.toStandardSchemaV1(Schema.Unknown)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
