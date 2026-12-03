import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  IndicesTypesIndexSettingsSchema,
  TypesAcknowledgedResponseBaseSchema,
  TypesDurationSchema,
  TypesDurationValueUnitMillisSchema,
  TypesIdSchema,
  TypesMetadataSchema,
  TypesNameSchema,
  TypesNamesSchema,
  TypesNodeStatisticsSchema,
  TypesQueryDslQueryContainerSchema,
  TypesSequenceNumberSchema,
  TypesSortResultsSchema,
  TypesSortSchema,
  TypesTransformContainerSchema,
  TypesVersionNumberSchema,
  WatcherExecuteWatchWatchRecordSchema,
  WatcherStatsWatcherMetricSchema,
  WatcherStatsWatcherNodeStatsSchema,
  WatcherTypesActionExecutionModeSchema,
  WatcherTypesActionSchema,
  WatcherTypesActivationStatusSchema,
  WatcherTypesConditionContainerSchema,
  WatcherTypesInputContainerSchema,
  WatcherTypesQueryWatchSchema,
  WatcherTypesScheduleTriggerEventSchema,
  WatcherTypesSimulatedActionsSchema,
  WatcherTypesTriggerContainerSchema,
  WatcherTypesWatchSchema,
  WatcherTypesWatchStatusSchema,
} from '../components'

const t = initTRPC.create()

export const watcherRouter = t.router({
  putWatcherWatchWatchIdAck: t.procedure
    .input(type({ watch_id: TypesNameSchema }))
    .output(type({ status: WatcherTypesWatchStatusSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWatcherWatchWatchIdAck: t.procedure
    .input(type({ watch_id: TypesNameSchema }))
    .output(type({ status: WatcherTypesWatchStatusSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWatcherWatchWatchIdAckActionId: t.procedure
    .input(type({ watch_id: TypesNameSchema, action_id: TypesNamesSchema }))
    .output(type({ status: WatcherTypesWatchStatusSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWatcherWatchWatchIdAckActionId: t.procedure
    .input(type({ watch_id: TypesNameSchema, action_id: TypesNamesSchema }))
    .output(type({ status: WatcherTypesWatchStatusSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWatcherWatchWatchIdActivate: t.procedure
    .input(type({ watch_id: TypesNameSchema }))
    .output(type({ status: WatcherTypesActivationStatusSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWatcherWatchWatchIdActivate: t.procedure
    .input(type({ watch_id: TypesNameSchema }))
    .output(type({ status: WatcherTypesActivationStatusSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWatcherWatchWatchIdDeactivate: t.procedure
    .input(type({ watch_id: TypesNameSchema }))
    .output(type({ status: WatcherTypesActivationStatusSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWatcherWatchWatchIdDeactivate: t.procedure
    .input(type({ watch_id: TypesNameSchema }))
    .output(type({ status: WatcherTypesActivationStatusSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWatcherWatchId: t.procedure
    .input(type({ id: TypesNameSchema }))
    .output(
      type({
        found: 'boolean',
        _id: TypesIdSchema,
        'status?': WatcherTypesWatchStatusSchema,
        'watch?': WatcherTypesWatchSchema,
        '_primary_term?': 'number',
        '_seq_no?': TypesSequenceNumberSchema,
        '_version?': TypesVersionNumberSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWatcherWatchId: t.procedure
    .input(
      type({
        id: TypesIdSchema,
        'active?': 'boolean',
        'if_primary_term?': 'number',
        'if_seq_no?': TypesSequenceNumberSchema,
        'version?': TypesVersionNumberSchema,
        'actions?': type({ '[string]': WatcherTypesActionSchema }).describe(
          'The list of actions that will be run if the condition matches.',
        ),
        'condition?': WatcherTypesConditionContainerSchema.describe(
          'The condition that defines if the actions should be run.',
        ),
        'input?': WatcherTypesInputContainerSchema.describe(
          'The input that defines the input that loads the data for the watch.',
        ),
        'metadata?': TypesMetadataSchema.describe(
          'Metadata JSON that will be copied into the history entries.',
        ),
        'throttle_period?': TypesDurationSchema.describe(
          'The minimum time between actions being run.\nThe default is 5 seconds.\nThis default can be changed in the config file with the setting `xpack.watcher.throttle.period.default_period`.\nIf both this value and the `throttle_period_in_millis` parameter are specified, Watcher uses the last parameter included in the request.',
        ),
        'throttle_period_in_millis?': TypesDurationValueUnitMillisSchema.describe(
          'Minimum time in milliseconds between actions being run. Defaults to 5000. If both this value and the throttle_period parameter are specified, Watcher uses the last parameter included in the request.',
        ),
        'transform?': TypesTransformContainerSchema.describe(
          'The transform that processes the watch payload to prepare it for the watch actions.',
        ),
        'trigger?': WatcherTypesTriggerContainerSchema.describe(
          'The trigger that defines when the watch should run.',
        ),
      }),
    )
    .output(
      type({
        created: 'boolean',
        _id: TypesIdSchema,
        _primary_term: 'number',
        _seq_no: TypesSequenceNumberSchema,
        _version: TypesVersionNumberSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWatcherWatchId: t.procedure
    .input(
      type({
        id: TypesIdSchema,
        'active?': 'boolean',
        'if_primary_term?': 'number',
        'if_seq_no?': TypesSequenceNumberSchema,
        'version?': TypesVersionNumberSchema,
        'actions?': type({ '[string]': WatcherTypesActionSchema }).describe(
          'The list of actions that will be run if the condition matches.',
        ),
        'condition?': WatcherTypesConditionContainerSchema.describe(
          'The condition that defines if the actions should be run.',
        ),
        'input?': WatcherTypesInputContainerSchema.describe(
          'The input that defines the input that loads the data for the watch.',
        ),
        'metadata?': TypesMetadataSchema.describe(
          'Metadata JSON that will be copied into the history entries.',
        ),
        'throttle_period?': TypesDurationSchema.describe(
          'The minimum time between actions being run.\nThe default is 5 seconds.\nThis default can be changed in the config file with the setting `xpack.watcher.throttle.period.default_period`.\nIf both this value and the `throttle_period_in_millis` parameter are specified, Watcher uses the last parameter included in the request.',
        ),
        'throttle_period_in_millis?': TypesDurationValueUnitMillisSchema.describe(
          'Minimum time in milliseconds between actions being run. Defaults to 5000. If both this value and the throttle_period parameter are specified, Watcher uses the last parameter included in the request.',
        ),
        'transform?': TypesTransformContainerSchema.describe(
          'The transform that processes the watch payload to prepare it for the watch actions.',
        ),
        'trigger?': WatcherTypesTriggerContainerSchema.describe(
          'The trigger that defines when the watch should run.',
        ),
      }),
    )
    .output(
      type({
        created: 'boolean',
        _id: TypesIdSchema,
        _primary_term: 'number',
        _seq_no: TypesSequenceNumberSchema,
        _version: TypesVersionNumberSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWatcherWatchId: t.procedure
    .input(type({ id: TypesNameSchema }))
    .output(type({ found: 'boolean', _id: TypesIdSchema, _version: TypesVersionNumberSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWatcherWatchIdExecute: t.procedure
    .input(
      type({
        id: TypesIdSchema,
        'debug?': 'boolean',
        'action_modes?': type({ '[string]': WatcherTypesActionExecutionModeSchema }).describe(
          'Determines how to handle the watch actions as part of the watch execution.',
        ),
        'alternative_input?': type({ '[string]': type({}) }).describe(
          'When present, the watch uses this object as a payload instead of executing its own input.',
        ),
        'ignore_condition?': type('boolean').describe(
          'When set to `true`, the watch execution uses the always condition. This can also be specified as an HTTP parameter.',
        ),
        'record_execution?': type('boolean').describe(
          'When set to `true`, the watch record representing the watch execution result is persisted to the `.watcher-history` index for the current time.\nIn addition, the status of the watch is updated, possibly throttling subsequent runs.\nThis can also be specified as an HTTP parameter.',
        ),
        'simulated_actions?': WatcherTypesSimulatedActionsSchema,
        'trigger_data?': WatcherTypesScheduleTriggerEventSchema.describe(
          'This structure is parsed as the data of the trigger event that will be used during the watch execution.',
        ),
        'watch?': WatcherTypesWatchSchema.describe(
          'When present, this watch is used instead of the one specified in the request.\nThis watch is not persisted to the index and `record_execution` cannot be set.',
        ),
      }),
    )
    .output(
      type({
        _id: TypesIdSchema.describe(
          'The watch record identifier as it would be stored in the `.watcher-history` index.',
        ),
        watch_record: WatcherExecuteWatchWatchRecordSchema.describe(
          'The watch record document as it would be stored in the `.watcher-history` index.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWatcherWatchIdExecute: t.procedure
    .input(
      type({
        id: TypesIdSchema,
        'debug?': 'boolean',
        'action_modes?': type({ '[string]': WatcherTypesActionExecutionModeSchema }).describe(
          'Determines how to handle the watch actions as part of the watch execution.',
        ),
        'alternative_input?': type({ '[string]': type({}) }).describe(
          'When present, the watch uses this object as a payload instead of executing its own input.',
        ),
        'ignore_condition?': type('boolean').describe(
          'When set to `true`, the watch execution uses the always condition. This can also be specified as an HTTP parameter.',
        ),
        'record_execution?': type('boolean').describe(
          'When set to `true`, the watch record representing the watch execution result is persisted to the `.watcher-history` index for the current time.\nIn addition, the status of the watch is updated, possibly throttling subsequent runs.\nThis can also be specified as an HTTP parameter.',
        ),
        'simulated_actions?': WatcherTypesSimulatedActionsSchema,
        'trigger_data?': WatcherTypesScheduleTriggerEventSchema.describe(
          'This structure is parsed as the data of the trigger event that will be used during the watch execution.',
        ),
        'watch?': WatcherTypesWatchSchema.describe(
          'When present, this watch is used instead of the one specified in the request.\nThis watch is not persisted to the index and `record_execution` cannot be set.',
        ),
      }),
    )
    .output(
      type({
        _id: TypesIdSchema.describe(
          'The watch record identifier as it would be stored in the `.watcher-history` index.',
        ),
        watch_record: WatcherExecuteWatchWatchRecordSchema.describe(
          'The watch record document as it would be stored in the `.watcher-history` index.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWatcherWatchExecute: t.procedure
    .input(
      type({
        'debug?': 'boolean',
        'action_modes?': type({ '[string]': WatcherTypesActionExecutionModeSchema }).describe(
          'Determines how to handle the watch actions as part of the watch execution.',
        ),
        'alternative_input?': type({ '[string]': type({}) }).describe(
          'When present, the watch uses this object as a payload instead of executing its own input.',
        ),
        'ignore_condition?': type('boolean').describe(
          'When set to `true`, the watch execution uses the always condition. This can also be specified as an HTTP parameter.',
        ),
        'record_execution?': type('boolean').describe(
          'When set to `true`, the watch record representing the watch execution result is persisted to the `.watcher-history` index for the current time.\nIn addition, the status of the watch is updated, possibly throttling subsequent runs.\nThis can also be specified as an HTTP parameter.',
        ),
        'simulated_actions?': WatcherTypesSimulatedActionsSchema,
        'trigger_data?': WatcherTypesScheduleTriggerEventSchema.describe(
          'This structure is parsed as the data of the trigger event that will be used during the watch execution.',
        ),
        'watch?': WatcherTypesWatchSchema.describe(
          'When present, this watch is used instead of the one specified in the request.\nThis watch is not persisted to the index and `record_execution` cannot be set.',
        ),
      }),
    )
    .output(
      type({
        _id: TypesIdSchema.describe(
          'The watch record identifier as it would be stored in the `.watcher-history` index.',
        ),
        watch_record: WatcherExecuteWatchWatchRecordSchema.describe(
          'The watch record document as it would be stored in the `.watcher-history` index.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWatcherWatchExecute: t.procedure
    .input(
      type({
        'debug?': 'boolean',
        'action_modes?': type({ '[string]': WatcherTypesActionExecutionModeSchema }).describe(
          'Determines how to handle the watch actions as part of the watch execution.',
        ),
        'alternative_input?': type({ '[string]': type({}) }).describe(
          'When present, the watch uses this object as a payload instead of executing its own input.',
        ),
        'ignore_condition?': type('boolean').describe(
          'When set to `true`, the watch execution uses the always condition. This can also be specified as an HTTP parameter.',
        ),
        'record_execution?': type('boolean').describe(
          'When set to `true`, the watch record representing the watch execution result is persisted to the `.watcher-history` index for the current time.\nIn addition, the status of the watch is updated, possibly throttling subsequent runs.\nThis can also be specified as an HTTP parameter.',
        ),
        'simulated_actions?': WatcherTypesSimulatedActionsSchema,
        'trigger_data?': WatcherTypesScheduleTriggerEventSchema.describe(
          'This structure is parsed as the data of the trigger event that will be used during the watch execution.',
        ),
        'watch?': WatcherTypesWatchSchema.describe(
          'When present, this watch is used instead of the one specified in the request.\nThis watch is not persisted to the index and `record_execution` cannot be set.',
        ),
      }),
    )
    .output(
      type({
        _id: TypesIdSchema.describe(
          'The watch record identifier as it would be stored in the `.watcher-history` index.',
        ),
        watch_record: WatcherExecuteWatchWatchRecordSchema.describe(
          'The watch record document as it would be stored in the `.watcher-history` index.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWatcherSettings: t.procedure
    .input(type({ 'master_timeout?': TypesDurationSchema }))
    .output(type({ index: IndicesTypesIndexSettingsSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWatcherSettings: t.procedure
    .input(
      type({
        'master_timeout?': TypesDurationSchema,
        'timeout?': TypesDurationSchema,
        'index.auto_expand_replicas?': 'string',
        'index.number_of_replicas?': 'number',
      }),
    )
    .output(type({ acknowledged: 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWatcherQueryWatches: t.procedure
    .input(
      type({
        'from?': type('number').describe(
          'The offset from the first result to fetch.\nIt must be non-negative.',
        ),
        'size?': type('number').describe('The number of hits to return.\nIt must be non-negative.'),
        'query?': TypesQueryDslQueryContainerSchema.describe(
          'A query that filters the watches to be returned.',
        ),
        'sort?': TypesSortSchema.describe('One or more fields used to sort the search results.'),
        'search_after?': TypesSortResultsSchema.describe(
          'Retrieve the next page of hits using a set of sort values from the previous page.',
        ),
      }),
    )
    .output(
      type({
        count: type('number').describe('The total number of watches found.'),
        watches: type(WatcherTypesQueryWatchSchema)
          .array()
          .describe(
            'A list of watches based on the `from`, `size`, or `search_after` request body parameters.',
          ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWatcherQueryWatches: t.procedure
    .input(
      type({
        'from?': type('number').describe(
          'The offset from the first result to fetch.\nIt must be non-negative.',
        ),
        'size?': type('number').describe('The number of hits to return.\nIt must be non-negative.'),
        'query?': TypesQueryDslQueryContainerSchema.describe(
          'A query that filters the watches to be returned.',
        ),
        'sort?': TypesSortSchema.describe('One or more fields used to sort the search results.'),
        'search_after?': TypesSortResultsSchema.describe(
          'Retrieve the next page of hits using a set of sort values from the previous page.',
        ),
      }),
    )
    .output(
      type({
        count: type('number').describe('The total number of watches found.'),
        watches: type(WatcherTypesQueryWatchSchema)
          .array()
          .describe(
            'A list of watches based on the `from`, `size`, or `search_after` request body parameters.',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWatcherStart: t.procedure
    .input(type({ 'master_timeout?': TypesDurationSchema }))
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWatcherStats: t.procedure
    .input(
      type({
        'emit_stacktraces?': 'boolean',
        'metric?': type(WatcherStatsWatcherMetricSchema).or(
          type(WatcherStatsWatcherMetricSchema).array(),
        ),
      }),
    )
    .output(
      type({
        _nodes: TypesNodeStatisticsSchema,
        cluster_name: TypesNameSchema,
        manually_stopped: 'boolean',
        stats: type(WatcherStatsWatcherNodeStatsSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWatcherStatsMetric: t.procedure
    .input(
      type({
        metric: type(WatcherStatsWatcherMetricSchema).or(
          type(WatcherStatsWatcherMetricSchema).array(),
        ),
        'emit_stacktraces?': 'boolean',
      }),
    )
    .output(
      type({
        _nodes: TypesNodeStatisticsSchema,
        cluster_name: TypesNameSchema,
        manually_stopped: 'boolean',
        stats: type(WatcherStatsWatcherNodeStatsSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWatcherStop: t.procedure
    .input(type({ 'master_timeout?': TypesDurationSchema }))
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
