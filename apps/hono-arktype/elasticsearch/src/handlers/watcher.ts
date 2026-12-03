import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  TypesIdSchema,
  TypesDurationSchema,
  TypesMetadataSchema,
  TypesSortResultsSchema,
  TypesDurationValueUnitMillisSchema,
  TypesQueryDslQueryContainerSchema,
  TypesNameSchema,
  TypesSortSchema,
  WatcherTypesActionExecutionModeSchema,
  WatcherTypesSimulatedActionsSchema,
  WatcherTypesScheduleTriggerEventSchema,
  WatcherTypesWatchSchema,
  WatcherTypesActionSchema,
  WatcherTypesConditionContainerSchema,
  TypesTransformContainerSchema,
  WatcherTypesInputContainerSchema,
  WatcherTypesTriggerContainerSchema,
  WatcherStatsWatcherMetricSchema,
} from '../components'

export const watcherHandler = new Hono()
  .put(
    '/_watcher/watch/:watch_id/_ack',
    sValidator('param', type({ watch_id: TypesNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_watcher/watch/:watch_id/_ack',
    sValidator('param', type({ watch_id: TypesNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_watcher/watch/:watch_id/_ack/:action_id',
    sValidator(
      'param',
      type({
        watch_id: TypesNameSchema,
        action_id: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesNameSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesNameSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_watcher/watch/:watch_id/_ack/:action_id',
    sValidator(
      'param',
      type({
        watch_id: TypesNameSchema,
        action_id: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesNameSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesNameSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_watcher/watch/:watch_id/_activate',
    sValidator('param', type({ watch_id: TypesNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_watcher/watch/:watch_id/_activate',
    sValidator('param', type({ watch_id: TypesNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_watcher/watch/:watch_id/_deactivate',
    sValidator('param', type({ watch_id: TypesNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_watcher/watch/:watch_id/_deactivate',
    sValidator('param', type({ watch_id: TypesNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/_watcher/watch/:id', sValidator('param', type({ id: TypesNameSchema })), (c) => { throw new Error('Not implemented') })
  .put(
    '/_watcher/watch/:id',
    sValidator('param', type({ id: TypesIdSchema })),
    sValidator(
      'query',
      type({
        'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'if_primary_term?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'if_seq_no?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_watcher/watch/:id',
    sValidator('param', type({ id: TypesIdSchema })),
    sValidator(
      'query',
      type({
        'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'if_primary_term?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'if_seq_no?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/_watcher/watch/:id', sValidator('param', type({ id: TypesNameSchema })), (c) => { throw new Error('Not implemented') })
  .put(
    '/_watcher/watch/:id/_execute',
    sValidator('param', type({ id: TypesIdSchema })),
    sValidator(
      'query',
      type({
        'debug?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_watcher/watch/:id/_execute',
    sValidator('param', type({ id: TypesIdSchema })),
    sValidator(
      'query',
      type({
        'debug?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_watcher/watch/_execute',
    sValidator(
      'query',
      type({
        'debug?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_watcher/watch/_execute',
    sValidator(
      'query',
      type({
        'debug?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_watcher/settings',
    sValidator('query', type({ 'master_timeout?': TypesDurationSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_watcher/settings',
    sValidator(
      'query',
      type({ 'master_timeout?': TypesDurationSchema, 'timeout?': TypesDurationSchema }),
    ),
    sValidator(
      'json',
      type({ 'index.auto_expand_replicas?': 'string', 'index.number_of_replicas?': 'number' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_watcher/_query/watches',
    sValidator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_watcher/_query/watches',
    sValidator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_watcher/_start',
    sValidator('query', type({ 'master_timeout?': TypesDurationSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_watcher/stats',
    sValidator(
      'query',
      type({
        'emit_stacktraces?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'metric?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            WatcherStatsWatcherMetricSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(WatcherStatsWatcherMetricSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_watcher/stats/:metric',
    sValidator(
      'param',
      type({
        metric: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            WatcherStatsWatcherMetricSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(WatcherStatsWatcherMetricSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    sValidator(
      'query',
      type({
        'emit_stacktraces?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'metric?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            WatcherStatsWatcherMetricSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(WatcherStatsWatcherMetricSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_watcher/_stop',
    sValidator('query', type({ 'master_timeout?': TypesDurationSchema })),
    (c) => { throw new Error('Not implemented') },
  )
