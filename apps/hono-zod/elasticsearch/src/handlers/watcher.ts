import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator('param', z.object({ watch_id: TypesNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_watcher/watch/:watch_id/_ack',
    sValidator('param', z.object({ watch_id: TypesNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_watcher/watch/:watch_id/_ack/:action_id',
    sValidator(
      'param',
      z.object({
        watch_id: TypesNameSchema,
        action_id: z.union([
          TypesNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesNameSchema),
          ),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_watcher/watch/:watch_id/_ack/:action_id',
    sValidator(
      'param',
      z.object({
        watch_id: TypesNameSchema,
        action_id: z.union([
          TypesNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesNameSchema),
          ),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_watcher/watch/:watch_id/_activate',
    sValidator('param', z.object({ watch_id: TypesNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_watcher/watch/:watch_id/_activate',
    sValidator('param', z.object({ watch_id: TypesNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_watcher/watch/:watch_id/_deactivate',
    sValidator('param', z.object({ watch_id: TypesNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_watcher/watch/:watch_id/_deactivate',
    sValidator('param', z.object({ watch_id: TypesNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/_watcher/watch/:id', sValidator('param', z.object({ id: TypesNameSchema })), (c) => { throw new Error('Not implemented') })
  .put(
    '/_watcher/watch/:id',
    sValidator('param', z.object({ id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({
        active: z.stringbool().default(true).exactOptional(),
        if_primary_term: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        if_seq_no: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        actions: z
          .record(z.string(), WatcherTypesActionSchema)
          .meta({ description: 'The list of actions that will be run if the condition matches.' })
          .exactOptional(),
        condition: WatcherTypesConditionContainerSchema.meta({
          description: 'The condition that defines if the actions should be run.',
        }).exactOptional(),
        input: WatcherTypesInputContainerSchema.meta({
          description: 'The input that defines the input that loads the data for the watch.',
        }).exactOptional(),
        metadata: TypesMetadataSchema.meta({
          description: 'Metadata JSON that will be copied into the history entries.',
        }).exactOptional(),
        throttle_period: TypesDurationSchema.meta({
          description:
            'The minimum time between actions being run.\nThe default is 5 seconds.\nThis default can be changed in the config file with the setting `xpack.watcher.throttle.period.default_period`.\nIf both this value and the `throttle_period_in_millis` parameter are specified, Watcher uses the last parameter included in the request.',
        }).exactOptional(),
        throttle_period_in_millis: TypesDurationValueUnitMillisSchema.meta({
          description:
            'Minimum time in milliseconds between actions being run. Defaults to 5000. If both this value and the throttle_period parameter are specified, Watcher uses the last parameter included in the request.',
        }).exactOptional(),
        transform: TypesTransformContainerSchema.meta({
          description:
            'The transform that processes the watch payload to prepare it for the watch actions.',
        }).exactOptional(),
        trigger: WatcherTypesTriggerContainerSchema.meta({
          description: 'The trigger that defines when the watch should run.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_watcher/watch/:id',
    sValidator('param', z.object({ id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({
        active: z.stringbool().default(true).exactOptional(),
        if_primary_term: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        if_seq_no: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        actions: z
          .record(z.string(), WatcherTypesActionSchema)
          .meta({ description: 'The list of actions that will be run if the condition matches.' })
          .exactOptional(),
        condition: WatcherTypesConditionContainerSchema.meta({
          description: 'The condition that defines if the actions should be run.',
        }).exactOptional(),
        input: WatcherTypesInputContainerSchema.meta({
          description: 'The input that defines the input that loads the data for the watch.',
        }).exactOptional(),
        metadata: TypesMetadataSchema.meta({
          description: 'Metadata JSON that will be copied into the history entries.',
        }).exactOptional(),
        throttle_period: TypesDurationSchema.meta({
          description:
            'The minimum time between actions being run.\nThe default is 5 seconds.\nThis default can be changed in the config file with the setting `xpack.watcher.throttle.period.default_period`.\nIf both this value and the `throttle_period_in_millis` parameter are specified, Watcher uses the last parameter included in the request.',
        }).exactOptional(),
        throttle_period_in_millis: TypesDurationValueUnitMillisSchema.meta({
          description:
            'Minimum time in milliseconds between actions being run. Defaults to 5000. If both this value and the throttle_period parameter are specified, Watcher uses the last parameter included in the request.',
        }).exactOptional(),
        transform: TypesTransformContainerSchema.meta({
          description:
            'The transform that processes the watch payload to prepare it for the watch actions.',
        }).exactOptional(),
        trigger: WatcherTypesTriggerContainerSchema.meta({
          description: 'The trigger that defines when the watch should run.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/_watcher/watch/:id', sValidator('param', z.object({ id: TypesNameSchema })), (c) => { throw new Error('Not implemented') })
  .put(
    '/_watcher/watch/:id/_execute',
    sValidator('param', z.object({ id: TypesIdSchema })),
    sValidator('query', z.object({ debug: z.stringbool().default(false).exactOptional() })),
    sValidator(
      'json',
      z.object({
        action_modes: z
          .record(z.string(), WatcherTypesActionExecutionModeSchema)
          .meta({
            description:
              'Determines how to handle the watch actions as part of the watch execution.',
          })
          .exactOptional(),
        alternative_input: z
          .record(z.string(), z.object({}))
          .meta({
            description:
              'When present, the watch uses this object as a payload instead of executing its own input.',
          })
          .exactOptional(),
        ignore_condition: z
          .boolean()
          .default(false)
          .meta({
            description:
              'When set to `true`, the watch execution uses the always condition. This can also be specified as an HTTP parameter.',
          })
          .exactOptional(),
        record_execution: z
          .boolean()
          .default(false)
          .meta({
            description:
              'When set to `true`, the watch record representing the watch execution result is persisted to the `.watcher-history` index for the current time.\nIn addition, the status of the watch is updated, possibly throttling subsequent runs.\nThis can also be specified as an HTTP parameter.',
          })
          .exactOptional(),
        simulated_actions: WatcherTypesSimulatedActionsSchema.exactOptional(),
        trigger_data: WatcherTypesScheduleTriggerEventSchema.meta({
          description:
            'This structure is parsed as the data of the trigger event that will be used during the watch execution.',
        }).exactOptional(),
        watch: WatcherTypesWatchSchema.default('null')
          .meta({
            description:
              'When present, this watch is used instead of the one specified in the request.\nThis watch is not persisted to the index and `record_execution` cannot be set.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_watcher/watch/:id/_execute',
    sValidator('param', z.object({ id: TypesIdSchema })),
    sValidator('query', z.object({ debug: z.stringbool().default(false).exactOptional() })),
    sValidator(
      'json',
      z.object({
        action_modes: z
          .record(z.string(), WatcherTypesActionExecutionModeSchema)
          .meta({
            description:
              'Determines how to handle the watch actions as part of the watch execution.',
          })
          .exactOptional(),
        alternative_input: z
          .record(z.string(), z.object({}))
          .meta({
            description:
              'When present, the watch uses this object as a payload instead of executing its own input.',
          })
          .exactOptional(),
        ignore_condition: z
          .boolean()
          .default(false)
          .meta({
            description:
              'When set to `true`, the watch execution uses the always condition. This can also be specified as an HTTP parameter.',
          })
          .exactOptional(),
        record_execution: z
          .boolean()
          .default(false)
          .meta({
            description:
              'When set to `true`, the watch record representing the watch execution result is persisted to the `.watcher-history` index for the current time.\nIn addition, the status of the watch is updated, possibly throttling subsequent runs.\nThis can also be specified as an HTTP parameter.',
          })
          .exactOptional(),
        simulated_actions: WatcherTypesSimulatedActionsSchema.exactOptional(),
        trigger_data: WatcherTypesScheduleTriggerEventSchema.meta({
          description:
            'This structure is parsed as the data of the trigger event that will be used during the watch execution.',
        }).exactOptional(),
        watch: WatcherTypesWatchSchema.default('null')
          .meta({
            description:
              'When present, this watch is used instead of the one specified in the request.\nThis watch is not persisted to the index and `record_execution` cannot be set.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_watcher/watch/_execute',
    sValidator('query', z.object({ debug: z.stringbool().default(false).exactOptional() })),
    sValidator(
      'json',
      z.object({
        action_modes: z
          .record(z.string(), WatcherTypesActionExecutionModeSchema)
          .meta({
            description:
              'Determines how to handle the watch actions as part of the watch execution.',
          })
          .exactOptional(),
        alternative_input: z
          .record(z.string(), z.object({}))
          .meta({
            description:
              'When present, the watch uses this object as a payload instead of executing its own input.',
          })
          .exactOptional(),
        ignore_condition: z
          .boolean()
          .default(false)
          .meta({
            description:
              'When set to `true`, the watch execution uses the always condition. This can also be specified as an HTTP parameter.',
          })
          .exactOptional(),
        record_execution: z
          .boolean()
          .default(false)
          .meta({
            description:
              'When set to `true`, the watch record representing the watch execution result is persisted to the `.watcher-history` index for the current time.\nIn addition, the status of the watch is updated, possibly throttling subsequent runs.\nThis can also be specified as an HTTP parameter.',
          })
          .exactOptional(),
        simulated_actions: WatcherTypesSimulatedActionsSchema.exactOptional(),
        trigger_data: WatcherTypesScheduleTriggerEventSchema.meta({
          description:
            'This structure is parsed as the data of the trigger event that will be used during the watch execution.',
        }).exactOptional(),
        watch: WatcherTypesWatchSchema.default('null')
          .meta({
            description:
              'When present, this watch is used instead of the one specified in the request.\nThis watch is not persisted to the index and `record_execution` cannot be set.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_watcher/watch/_execute',
    sValidator('query', z.object({ debug: z.stringbool().default(false).exactOptional() })),
    sValidator(
      'json',
      z.object({
        action_modes: z
          .record(z.string(), WatcherTypesActionExecutionModeSchema)
          .meta({
            description:
              'Determines how to handle the watch actions as part of the watch execution.',
          })
          .exactOptional(),
        alternative_input: z
          .record(z.string(), z.object({}))
          .meta({
            description:
              'When present, the watch uses this object as a payload instead of executing its own input.',
          })
          .exactOptional(),
        ignore_condition: z
          .boolean()
          .default(false)
          .meta({
            description:
              'When set to `true`, the watch execution uses the always condition. This can also be specified as an HTTP parameter.',
          })
          .exactOptional(),
        record_execution: z
          .boolean()
          .default(false)
          .meta({
            description:
              'When set to `true`, the watch record representing the watch execution result is persisted to the `.watcher-history` index for the current time.\nIn addition, the status of the watch is updated, possibly throttling subsequent runs.\nThis can also be specified as an HTTP parameter.',
          })
          .exactOptional(),
        simulated_actions: WatcherTypesSimulatedActionsSchema.exactOptional(),
        trigger_data: WatcherTypesScheduleTriggerEventSchema.meta({
          description:
            'This structure is parsed as the data of the trigger event that will be used during the watch execution.',
        }).exactOptional(),
        watch: WatcherTypesWatchSchema.default('null')
          .meta({
            description:
              'When present, this watch is used instead of the one specified in the request.\nThis watch is not persisted to the index and `record_execution` cannot be set.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_watcher/settings',
    sValidator(
      'query',
      z.object({
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_watcher/settings',
    sValidator(
      'query',
      z.object({
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        'index.auto_expand_replicas': z.string().exactOptional(),
        'index.number_of_replicas': z.number().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_watcher/_query/watches',
    sValidator(
      'json',
      z.object({
        from: z
          .number()
          .default(0)
          .meta({
            description: 'The offset from the first result to fetch.\nIt must be non-negative.',
          })
          .exactOptional(),
        size: z
          .number()
          .default(10)
          .meta({ description: 'The number of hits to return.\nIt must be non-negative.' })
          .exactOptional(),
        query: TypesQueryDslQueryContainerSchema.meta({
          description: 'A query that filters the watches to be returned.',
        }).exactOptional(),
        sort: TypesSortSchema.meta({
          description: 'One or more fields used to sort the search results.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/sort-search-results',
          },
        }).exactOptional(),
        search_after: TypesSortResultsSchema.meta({
          description:
            'Retrieve the next page of hits using a set of sort values from the previous page.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/paginate-search-results#search-after',
          },
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_watcher/_query/watches',
    sValidator(
      'json',
      z.object({
        from: z
          .number()
          .default(0)
          .meta({
            description: 'The offset from the first result to fetch.\nIt must be non-negative.',
          })
          .exactOptional(),
        size: z
          .number()
          .default(10)
          .meta({ description: 'The number of hits to return.\nIt must be non-negative.' })
          .exactOptional(),
        query: TypesQueryDslQueryContainerSchema.meta({
          description: 'A query that filters the watches to be returned.',
        }).exactOptional(),
        sort: TypesSortSchema.meta({
          description: 'One or more fields used to sort the search results.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/sort-search-results',
          },
        }).exactOptional(),
        search_after: TypesSortResultsSchema.meta({
          description:
            'Retrieve the next page of hits using a set of sort values from the previous page.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/paginate-search-results#search-after',
          },
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_watcher/_start',
    sValidator(
      'query',
      z.object({
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_watcher/stats',
    sValidator(
      'query',
      z.object({
        emit_stacktraces: z.stringbool().default(false).exactOptional(),
        metric: z
          .union([
            WatcherStatsWatcherMetricSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(WatcherStatsWatcherMetricSchema),
            ),
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_watcher/stats/:metric',
    sValidator(
      'param',
      z.object({
        metric: z.union([
          WatcherStatsWatcherMetricSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(WatcherStatsWatcherMetricSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        emit_stacktraces: z.stringbool().default(false).exactOptional(),
        metric: z
          .union([
            WatcherStatsWatcherMetricSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(WatcherStatsWatcherMetricSchema),
            ),
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_watcher/_stop',
    sValidator(
      'query',
      z.object({
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
