import { t, type UnwrapSchema } from 'elysia'
import {
  TypesDurationSchema,
  TypesDurationValueUnitMillisSchema,
  TypesIdSchema,
  TypesMetadataSchema,
  TypesNameSchema,
  TypesNodeStatisticsSchema,
  TypesSequenceNumberSchema,
  TypesSortSchema,
  TypesSortResultsSchema,
  TypesTransformContainerSchema,
  TypesVersionNumberSchema,
  TypesQueryDslQueryContainerSchema,
  IndicesTypesIndexSettingsSchema,
  WatcherTypesActionSchema,
  WatcherTypesActionExecutionModeSchema,
  WatcherTypesActivationStatusSchema,
  WatcherTypesConditionContainerSchema,
  WatcherTypesInputContainerSchema,
  WatcherTypesQueryWatchSchema,
  WatcherTypesScheduleTriggerEventSchema,
  WatcherTypesSimulatedActionsSchema,
  WatcherTypesTriggerContainerSchema,
  WatcherTypesWatchSchema,
  WatcherTypesWatchStatusSchema,
  WatcherExecuteWatchWatchRecordSchema,
  WatcherStatsWatcherNodeStatsSchema,
} from '../../components/schemas'

export const WatcherModel = {
  watcherAckWatchParams: t.Object({ watch_id: t.String() }),
  watcherAckWatchResponse200: t.Object({ status: WatcherTypesWatchStatusSchema }),
  watcherAckWatch1Params: t.Object({ watch_id: t.String() }),
  watcherAckWatch1Response200: t.Object({ status: WatcherTypesWatchStatusSchema }),
  watcherAckWatch2Params: t.Object({
    watch_id: t.String(),
    action_id: t.Union([t.String(), t.Array(t.String())]),
  }),
  watcherAckWatch2Response200: t.Object({ status: WatcherTypesWatchStatusSchema }),
  watcherAckWatch3Params: t.Object({
    watch_id: t.String(),
    action_id: t.Union([t.String(), t.Array(t.String())]),
  }),
  watcherAckWatch3Response200: t.Object({ status: WatcherTypesWatchStatusSchema }),
  watcherActivateWatchParams: t.Object({ watch_id: t.String() }),
  watcherActivateWatchResponse200: t.Object({ status: WatcherTypesActivationStatusSchema }),
  watcherActivateWatch1Params: t.Object({ watch_id: t.String() }),
  watcherActivateWatch1Response200: t.Object({ status: WatcherTypesActivationStatusSchema }),
  watcherDeactivateWatchParams: t.Object({ watch_id: t.String() }),
  watcherDeactivateWatchResponse200: t.Object({ status: WatcherTypesActivationStatusSchema }),
  watcherDeactivateWatch1Params: t.Object({ watch_id: t.String() }),
  watcherDeactivateWatch1Response200: t.Object({ status: WatcherTypesActivationStatusSchema }),
  watcherGetWatchParams: t.Object({ watch_id: t.String() }),
  watcherGetWatchResponse200: t.Object({
    found: t.Boolean(),
    _id: TypesIdSchema,
    status: t.Optional(WatcherTypesWatchStatusSchema),
    watch: t.Optional(WatcherTypesWatchSchema),
    _primary_term: t.Optional(t.Number()),
    _seq_no: t.Optional(TypesSequenceNumberSchema),
    _version: t.Optional(TypesVersionNumberSchema),
  }),
  watcherPutWatchParams: t.Object({ watch_id: t.String() }),
  watcherPutWatchQuery: t.Object({
    active: t.Optional(t.Boolean({ default: true })),
    if_primary_term: t.Optional(t.Number()),
    if_seq_no: t.Optional(t.Number()),
    version: t.Optional(t.Number()),
  }),
  watcherPutWatchBody: t.Object({
    actions: t.Optional(
      t.Record(t.String(), WatcherTypesActionSchema, {
        description: 'The list of actions that will be run if the condition matches.',
      }),
    ),
    condition: t.Optional(WatcherTypesConditionContainerSchema),
    input: t.Optional(WatcherTypesInputContainerSchema),
    metadata: t.Optional(TypesMetadataSchema),
    throttle_period: t.Optional(TypesDurationSchema),
    throttle_period_in_millis: t.Optional(TypesDurationValueUnitMillisSchema),
    transform: t.Optional(TypesTransformContainerSchema),
    trigger: t.Optional(WatcherTypesTriggerContainerSchema),
  }),
  watcherPutWatchResponse200: t.Object({
    created: t.Boolean(),
    _id: TypesIdSchema,
    _primary_term: t.Number(),
    _seq_no: TypesSequenceNumberSchema,
    _version: TypesVersionNumberSchema,
  }),
  watcherPutWatch1Params: t.Object({ watch_id: t.String() }),
  watcherPutWatch1Query: t.Object({
    active: t.Optional(t.Boolean({ default: true })),
    if_primary_term: t.Optional(t.Number()),
    if_seq_no: t.Optional(t.Number()),
    version: t.Optional(t.Number()),
  }),
  watcherPutWatch1Body: t.Object({
    actions: t.Optional(
      t.Record(t.String(), WatcherTypesActionSchema, {
        description: 'The list of actions that will be run if the condition matches.',
      }),
    ),
    condition: t.Optional(WatcherTypesConditionContainerSchema),
    input: t.Optional(WatcherTypesInputContainerSchema),
    metadata: t.Optional(TypesMetadataSchema),
    throttle_period: t.Optional(TypesDurationSchema),
    throttle_period_in_millis: t.Optional(TypesDurationValueUnitMillisSchema),
    transform: t.Optional(TypesTransformContainerSchema),
    trigger: t.Optional(WatcherTypesTriggerContainerSchema),
  }),
  watcherPutWatch1Response200: t.Object({
    created: t.Boolean(),
    _id: TypesIdSchema,
    _primary_term: t.Number(),
    _seq_no: TypesSequenceNumberSchema,
    _version: TypesVersionNumberSchema,
  }),
  watcherDeleteWatchParams: t.Object({ watch_id: t.String() }),
  watcherDeleteWatchResponse200: t.Object({
    found: t.Boolean(),
    _id: TypesIdSchema,
    _version: TypesVersionNumberSchema,
  }),
  watcherExecuteWatchParams: t.Object({ watch_id: t.String() }),
  watcherExecuteWatchQuery: t.Object({ debug: t.Optional(t.Boolean({ default: false })) }),
  watcherExecuteWatchBody: t.Object({
    action_modes: t.Optional(
      t.Record(t.String(), WatcherTypesActionExecutionModeSchema, {
        description: 'Determines how to handle the watch actions as part of the watch execution.',
      }),
    ),
    alternative_input: t.Optional(
      t.Record(t.String(), t.Object({}), {
        description:
          'When present, the watch uses this object as a payload instead of executing its own input.',
      }),
    ),
    ignore_condition: t.Optional(
      t.Boolean({
        description:
          'When set to `true`, the watch execution uses the always condition. This can also be specified as an HTTP parameter.',
        default: false,
      }),
    ),
    record_execution: t.Optional(
      t.Boolean({
        description:
          'When set to `true`, the watch record representing the watch execution result is persisted to the `.watcher-history` index for the current time.\nIn addition, the status of the watch is updated, possibly throttling subsequent runs.\nThis can also be specified as an HTTP parameter.',
        default: false,
      }),
    ),
    simulated_actions: t.Optional(WatcherTypesSimulatedActionsSchema),
    trigger_data: t.Optional(WatcherTypesScheduleTriggerEventSchema),
    watch: t.Optional(WatcherTypesWatchSchema),
  }),
  watcherExecuteWatchResponse200: t.Object({
    _id: TypesIdSchema,
    watch_record: WatcherExecuteWatchWatchRecordSchema,
  }),
  watcherExecuteWatch1Params: t.Object({ watch_id: t.String() }),
  watcherExecuteWatch1Query: t.Object({ debug: t.Optional(t.Boolean({ default: false })) }),
  watcherExecuteWatch1Body: t.Object({
    action_modes: t.Optional(
      t.Record(t.String(), WatcherTypesActionExecutionModeSchema, {
        description: 'Determines how to handle the watch actions as part of the watch execution.',
      }),
    ),
    alternative_input: t.Optional(
      t.Record(t.String(), t.Object({}), {
        description:
          'When present, the watch uses this object as a payload instead of executing its own input.',
      }),
    ),
    ignore_condition: t.Optional(
      t.Boolean({
        description:
          'When set to `true`, the watch execution uses the always condition. This can also be specified as an HTTP parameter.',
        default: false,
      }),
    ),
    record_execution: t.Optional(
      t.Boolean({
        description:
          'When set to `true`, the watch record representing the watch execution result is persisted to the `.watcher-history` index for the current time.\nIn addition, the status of the watch is updated, possibly throttling subsequent runs.\nThis can also be specified as an HTTP parameter.',
        default: false,
      }),
    ),
    simulated_actions: t.Optional(WatcherTypesSimulatedActionsSchema),
    trigger_data: t.Optional(WatcherTypesScheduleTriggerEventSchema),
    watch: t.Optional(WatcherTypesWatchSchema),
  }),
  watcherExecuteWatch1Response200: t.Object({
    _id: TypesIdSchema,
    watch_record: WatcherExecuteWatchWatchRecordSchema,
  }),
  watcherExecuteWatch2Query: t.Object({ debug: t.Optional(t.Boolean({ default: false })) }),
  watcherExecuteWatch2Body: t.Object({
    action_modes: t.Optional(
      t.Record(t.String(), WatcherTypesActionExecutionModeSchema, {
        description: 'Determines how to handle the watch actions as part of the watch execution.',
      }),
    ),
    alternative_input: t.Optional(
      t.Record(t.String(), t.Object({}), {
        description:
          'When present, the watch uses this object as a payload instead of executing its own input.',
      }),
    ),
    ignore_condition: t.Optional(
      t.Boolean({
        description:
          'When set to `true`, the watch execution uses the always condition. This can also be specified as an HTTP parameter.',
        default: false,
      }),
    ),
    record_execution: t.Optional(
      t.Boolean({
        description:
          'When set to `true`, the watch record representing the watch execution result is persisted to the `.watcher-history` index for the current time.\nIn addition, the status of the watch is updated, possibly throttling subsequent runs.\nThis can also be specified as an HTTP parameter.',
        default: false,
      }),
    ),
    simulated_actions: t.Optional(WatcherTypesSimulatedActionsSchema),
    trigger_data: t.Optional(WatcherTypesScheduleTriggerEventSchema),
    watch: t.Optional(WatcherTypesWatchSchema),
  }),
  watcherExecuteWatch2Response200: t.Object({
    _id: TypesIdSchema,
    watch_record: WatcherExecuteWatchWatchRecordSchema,
  }),
  watcherExecuteWatch3Query: t.Object({ debug: t.Optional(t.Boolean({ default: false })) }),
  watcherExecuteWatch3Body: t.Object({
    action_modes: t.Optional(
      t.Record(t.String(), WatcherTypesActionExecutionModeSchema, {
        description: 'Determines how to handle the watch actions as part of the watch execution.',
      }),
    ),
    alternative_input: t.Optional(
      t.Record(t.String(), t.Object({}), {
        description:
          'When present, the watch uses this object as a payload instead of executing its own input.',
      }),
    ),
    ignore_condition: t.Optional(
      t.Boolean({
        description:
          'When set to `true`, the watch execution uses the always condition. This can also be specified as an HTTP parameter.',
        default: false,
      }),
    ),
    record_execution: t.Optional(
      t.Boolean({
        description:
          'When set to `true`, the watch record representing the watch execution result is persisted to the `.watcher-history` index for the current time.\nIn addition, the status of the watch is updated, possibly throttling subsequent runs.\nThis can also be specified as an HTTP parameter.',
        default: false,
      }),
    ),
    simulated_actions: t.Optional(WatcherTypesSimulatedActionsSchema),
    trigger_data: t.Optional(WatcherTypesScheduleTriggerEventSchema),
    watch: t.Optional(WatcherTypesWatchSchema),
  }),
  watcherExecuteWatch3Response200: t.Object({
    _id: TypesIdSchema,
    watch_record: WatcherExecuteWatchWatchRecordSchema,
  }),
  watcherGetSettingsQuery: t.Object({
    master_timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  watcherGetSettingsResponse200: t.Object({ index: IndicesTypesIndexSettingsSchema }),
  watcherUpdateSettingsQuery: t.Object({
    master_timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  watcherUpdateSettingsBody: t.Object({
    'index.auto_expand_replicas': t.Optional(t.String()),
    'index.number_of_replicas': t.Optional(t.Number()),
  }),
  watcherUpdateSettingsResponse200: t.Object({ acknowledged: t.Boolean() }),
  watcherQueryWatchesBody: t.Object({
    from: t.Optional(
      t.Number({
        description: 'The offset from the first result to fetch.\nIt must be non-negative.',
        default: 0,
      }),
    ),
    size: t.Optional(
      t.Number({
        description: 'The number of hits to return.\nIt must be non-negative.',
        default: 10,
      }),
    ),
    query: t.Optional(TypesQueryDslQueryContainerSchema),
    sort: t.Optional(TypesSortSchema),
    search_after: t.Optional(TypesSortResultsSchema),
  }),
  watcherQueryWatchesResponse200: t.Object({
    count: t.Number({ description: 'The total number of watches found.' }),
    watches: t.Array(WatcherTypesQueryWatchSchema, {
      description:
        'A list of watches based on the `from`, `size`, or `search_after` request body parameters.',
    }),
  }),
  watcherQueryWatches1Body: t.Object({
    from: t.Optional(
      t.Number({
        description: 'The offset from the first result to fetch.\nIt must be non-negative.',
        default: 0,
      }),
    ),
    size: t.Optional(
      t.Number({
        description: 'The number of hits to return.\nIt must be non-negative.',
        default: 10,
      }),
    ),
    query: t.Optional(TypesQueryDslQueryContainerSchema),
    sort: t.Optional(TypesSortSchema),
    search_after: t.Optional(TypesSortResultsSchema),
  }),
  watcherQueryWatches1Response200: t.Object({
    count: t.Number({ description: 'The total number of watches found.' }),
    watches: t.Array(WatcherTypesQueryWatchSchema, {
      description:
        'A list of watches based on the `from`, `size`, or `search_after` request body parameters.',
    }),
  }),
  watcherStartQuery: t.Object({
    master_timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  watcherStatsQuery: t.Object({
    emit_stacktraces: t.Optional(t.Boolean({ default: false })),
    metric: t.Optional(
      t.Union([
        t.UnionEnum(['_all', 'all', 'queued_watches', 'current_watches', 'pending_watches'], {
          default: undefined,
        }),
        t.Array(
          t.UnionEnum(['_all', 'all', 'queued_watches', 'current_watches', 'pending_watches'], {
            default: undefined,
          }),
        ),
      ]),
    ),
  }),
  watcherStatsResponse200: t.Object({
    _nodes: TypesNodeStatisticsSchema,
    cluster_name: TypesNameSchema,
    manually_stopped: t.Boolean(),
    stats: t.Array(WatcherStatsWatcherNodeStatsSchema),
  }),
  watcherStats1Params: t.Object({
    metric: t.Union([
      t.UnionEnum(['_all', 'all', 'queued_watches', 'current_watches', 'pending_watches'], {
        default: undefined,
      }),
      t.Array(
        t.UnionEnum(['_all', 'all', 'queued_watches', 'current_watches', 'pending_watches'], {
          default: undefined,
        }),
      ),
    ]),
  }),
  watcherStats1Query: t.Object({
    emit_stacktraces: t.Optional(t.Boolean({ default: false })),
    metric: t.Optional(
      t.Union([
        t.UnionEnum(['_all', 'all', 'queued_watches', 'current_watches', 'pending_watches'], {
          default: undefined,
        }),
        t.Array(
          t.UnionEnum(['_all', 'all', 'queued_watches', 'current_watches', 'pending_watches'], {
            default: undefined,
          }),
        ),
      ]),
    ),
  }),
  watcherStats1Response200: t.Object({
    _nodes: TypesNodeStatisticsSchema,
    cluster_name: TypesNameSchema,
    manually_stopped: t.Boolean(),
    stats: t.Array(WatcherStatsWatcherNodeStatsSchema),
  }),
  watcherStopQuery: t.Object({
    master_timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
} as const

export type WatcherModel = {
  [k in keyof typeof WatcherModel]: UnwrapSchema<(typeof WatcherModel)[k]>
}
