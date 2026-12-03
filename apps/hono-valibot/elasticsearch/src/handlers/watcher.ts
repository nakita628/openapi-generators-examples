import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator('param', v.object({ watch_id: TypesNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_watcher/watch/:watch_id/_ack',
    sValidator('param', v.object({ watch_id: TypesNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_watcher/watch/:watch_id/_ack/:action_id',
    sValidator(
      'param',
      v.object({
        watch_id: TypesNameSchema,
        action_id: v.union([
          TypesNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesNameSchema),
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
      v.object({
        watch_id: TypesNameSchema,
        action_id: v.union([
          TypesNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesNameSchema),
          ),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_watcher/watch/:watch_id/_activate',
    sValidator('param', v.object({ watch_id: TypesNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_watcher/watch/:watch_id/_activate',
    sValidator('param', v.object({ watch_id: TypesNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_watcher/watch/:watch_id/_deactivate',
    sValidator('param', v.object({ watch_id: TypesNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_watcher/watch/:watch_id/_deactivate',
    sValidator('param', v.object({ watch_id: TypesNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/_watcher/watch/:id', sValidator('param', v.object({ id: TypesNameSchema })), (c) => { throw new Error('Not implemented') })
  .put(
    '/_watcher/watch/:id',
    sValidator('param', v.object({ id: TypesIdSchema })),
    sValidator(
      'query',
      v.object({
        active: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        if_primary_term: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        if_seq_no: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          actions: v.pipe(
            v.record(v.string(), WatcherTypesActionSchema),
            v.description('The list of actions that will be run if the condition matches.'),
          ),
          condition: v.pipe(
            WatcherTypesConditionContainerSchema,
            v.description('The condition that defines if the actions should be run.'),
          ),
          input: v.pipe(
            WatcherTypesInputContainerSchema,
            v.description('The input that defines the input that loads the data for the watch.'),
          ),
          metadata: v.pipe(
            TypesMetadataSchema,
            v.description('Metadata JSON that will be copied into the history entries.'),
          ),
          throttle_period: v.pipe(
            TypesDurationSchema,
            v.description(
              'The minimum time between actions being run.\nThe default is 5 seconds.\nThis default can be changed in the config file with the setting `xpack.watcher.throttle.period.default_period`.\nIf both this value and the `throttle_period_in_millis` parameter are specified, Watcher uses the last parameter included in the request.',
            ),
          ),
          throttle_period_in_millis: v.pipe(
            TypesDurationValueUnitMillisSchema,
            v.description(
              'Minimum time in milliseconds between actions being run. Defaults to 5000. If both this value and the throttle_period parameter are specified, Watcher uses the last parameter included in the request.',
            ),
          ),
          transform: v.pipe(
            TypesTransformContainerSchema,
            v.description(
              'The transform that processes the watch payload to prepare it for the watch actions.',
            ),
          ),
          trigger: v.pipe(
            WatcherTypesTriggerContainerSchema,
            v.description('The trigger that defines when the watch should run.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_watcher/watch/:id',
    sValidator('param', v.object({ id: TypesIdSchema })),
    sValidator(
      'query',
      v.object({
        active: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        if_primary_term: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        if_seq_no: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          actions: v.pipe(
            v.record(v.string(), WatcherTypesActionSchema),
            v.description('The list of actions that will be run if the condition matches.'),
          ),
          condition: v.pipe(
            WatcherTypesConditionContainerSchema,
            v.description('The condition that defines if the actions should be run.'),
          ),
          input: v.pipe(
            WatcherTypesInputContainerSchema,
            v.description('The input that defines the input that loads the data for the watch.'),
          ),
          metadata: v.pipe(
            TypesMetadataSchema,
            v.description('Metadata JSON that will be copied into the history entries.'),
          ),
          throttle_period: v.pipe(
            TypesDurationSchema,
            v.description(
              'The minimum time between actions being run.\nThe default is 5 seconds.\nThis default can be changed in the config file with the setting `xpack.watcher.throttle.period.default_period`.\nIf both this value and the `throttle_period_in_millis` parameter are specified, Watcher uses the last parameter included in the request.',
            ),
          ),
          throttle_period_in_millis: v.pipe(
            TypesDurationValueUnitMillisSchema,
            v.description(
              'Minimum time in milliseconds between actions being run. Defaults to 5000. If both this value and the throttle_period parameter are specified, Watcher uses the last parameter included in the request.',
            ),
          ),
          transform: v.pipe(
            TypesTransformContainerSchema,
            v.description(
              'The transform that processes the watch payload to prepare it for the watch actions.',
            ),
          ),
          trigger: v.pipe(
            WatcherTypesTriggerContainerSchema,
            v.description('The trigger that defines when the watch should run.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/_watcher/watch/:id', sValidator('param', v.object({ id: TypesNameSchema })), (c) => { throw new Error('Not implemented') })
  .put(
    '/_watcher/watch/:id/_execute',
    sValidator('param', v.object({ id: TypesIdSchema })),
    sValidator(
      'query',
      v.object({
        debug: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        action_modes: v.optional(
          v.pipe(
            v.record(v.string(), WatcherTypesActionExecutionModeSchema),
            v.description(
              'Determines how to handle the watch actions as part of the watch execution.',
            ),
          ),
        ),
        alternative_input: v.optional(
          v.pipe(
            v.record(v.string(), v.object({})),
            v.description(
              'When present, the watch uses this object as a payload instead of executing its own input.',
            ),
          ),
        ),
        ignore_condition: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'When set to `true`, the watch execution uses the always condition. This can also be specified as an HTTP parameter.',
          ),
        ),
        record_execution: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'When set to `true`, the watch record representing the watch execution result is persisted to the `.watcher-history` index for the current time.\nIn addition, the status of the watch is updated, possibly throttling subsequent runs.\nThis can also be specified as an HTTP parameter.',
          ),
        ),
        simulated_actions: v.optional(WatcherTypesSimulatedActionsSchema),
        trigger_data: v.optional(
          v.pipe(
            WatcherTypesScheduleTriggerEventSchema,
            v.description(
              'This structure is parsed as the data of the trigger event that will be used during the watch execution.',
            ),
          ),
        ),
        watch: v.pipe(
          v.optional(WatcherTypesWatchSchema, 'null'),
          v.description(
            'When present, this watch is used instead of the one specified in the request.\nThis watch is not persisted to the index and `record_execution` cannot be set.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_watcher/watch/:id/_execute',
    sValidator('param', v.object({ id: TypesIdSchema })),
    sValidator(
      'query',
      v.object({
        debug: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        action_modes: v.optional(
          v.pipe(
            v.record(v.string(), WatcherTypesActionExecutionModeSchema),
            v.description(
              'Determines how to handle the watch actions as part of the watch execution.',
            ),
          ),
        ),
        alternative_input: v.optional(
          v.pipe(
            v.record(v.string(), v.object({})),
            v.description(
              'When present, the watch uses this object as a payload instead of executing its own input.',
            ),
          ),
        ),
        ignore_condition: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'When set to `true`, the watch execution uses the always condition. This can also be specified as an HTTP parameter.',
          ),
        ),
        record_execution: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'When set to `true`, the watch record representing the watch execution result is persisted to the `.watcher-history` index for the current time.\nIn addition, the status of the watch is updated, possibly throttling subsequent runs.\nThis can also be specified as an HTTP parameter.',
          ),
        ),
        simulated_actions: v.optional(WatcherTypesSimulatedActionsSchema),
        trigger_data: v.optional(
          v.pipe(
            WatcherTypesScheduleTriggerEventSchema,
            v.description(
              'This structure is parsed as the data of the trigger event that will be used during the watch execution.',
            ),
          ),
        ),
        watch: v.pipe(
          v.optional(WatcherTypesWatchSchema, 'null'),
          v.description(
            'When present, this watch is used instead of the one specified in the request.\nThis watch is not persisted to the index and `record_execution` cannot be set.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_watcher/watch/_execute',
    sValidator(
      'query',
      v.object({
        debug: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        action_modes: v.optional(
          v.pipe(
            v.record(v.string(), WatcherTypesActionExecutionModeSchema),
            v.description(
              'Determines how to handle the watch actions as part of the watch execution.',
            ),
          ),
        ),
        alternative_input: v.optional(
          v.pipe(
            v.record(v.string(), v.object({})),
            v.description(
              'When present, the watch uses this object as a payload instead of executing its own input.',
            ),
          ),
        ),
        ignore_condition: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'When set to `true`, the watch execution uses the always condition. This can also be specified as an HTTP parameter.',
          ),
        ),
        record_execution: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'When set to `true`, the watch record representing the watch execution result is persisted to the `.watcher-history` index for the current time.\nIn addition, the status of the watch is updated, possibly throttling subsequent runs.\nThis can also be specified as an HTTP parameter.',
          ),
        ),
        simulated_actions: v.optional(WatcherTypesSimulatedActionsSchema),
        trigger_data: v.optional(
          v.pipe(
            WatcherTypesScheduleTriggerEventSchema,
            v.description(
              'This structure is parsed as the data of the trigger event that will be used during the watch execution.',
            ),
          ),
        ),
        watch: v.pipe(
          v.optional(WatcherTypesWatchSchema, 'null'),
          v.description(
            'When present, this watch is used instead of the one specified in the request.\nThis watch is not persisted to the index and `record_execution` cannot be set.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_watcher/watch/_execute',
    sValidator(
      'query',
      v.object({
        debug: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        action_modes: v.optional(
          v.pipe(
            v.record(v.string(), WatcherTypesActionExecutionModeSchema),
            v.description(
              'Determines how to handle the watch actions as part of the watch execution.',
            ),
          ),
        ),
        alternative_input: v.optional(
          v.pipe(
            v.record(v.string(), v.object({})),
            v.description(
              'When present, the watch uses this object as a payload instead of executing its own input.',
            ),
          ),
        ),
        ignore_condition: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'When set to `true`, the watch execution uses the always condition. This can also be specified as an HTTP parameter.',
          ),
        ),
        record_execution: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'When set to `true`, the watch record representing the watch execution result is persisted to the `.watcher-history` index for the current time.\nIn addition, the status of the watch is updated, possibly throttling subsequent runs.\nThis can also be specified as an HTTP parameter.',
          ),
        ),
        simulated_actions: v.optional(WatcherTypesSimulatedActionsSchema),
        trigger_data: v.optional(
          v.pipe(
            WatcherTypesScheduleTriggerEventSchema,
            v.description(
              'This structure is parsed as the data of the trigger event that will be used during the watch execution.',
            ),
          ),
        ),
        watch: v.pipe(
          v.optional(WatcherTypesWatchSchema, 'null'),
          v.description(
            'When present, this watch is used instead of the one specified in the request.\nThis watch is not persisted to the index and `record_execution` cannot be set.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_watcher/settings',
    sValidator('query', v.object({ master_timeout: v.optional(TypesDurationSchema, '30s') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_watcher/settings',
    sValidator(
      'query',
      v.object({
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          'index.auto_expand_replicas': v.string(),
          'index.number_of_replicas': v.number(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_watcher/_query/watches',
    sValidator(
      'json',
      v.object({
        from: v.pipe(
          v.optional(v.number(), 0),
          v.description('The offset from the first result to fetch.\nIt must be non-negative.'),
        ),
        size: v.pipe(
          v.optional(v.number(), 10),
          v.description('The number of hits to return.\nIt must be non-negative.'),
        ),
        query: v.optional(
          v.pipe(
            TypesQueryDslQueryContainerSchema,
            v.description('A query that filters the watches to be returned.'),
          ),
        ),
        sort: v.optional(
          v.pipe(
            TypesSortSchema,
            v.description('One or more fields used to sort the search results.'),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/sort-search-results',
              },
            }),
          ),
        ),
        search_after: v.optional(
          v.pipe(
            TypesSortResultsSchema,
            v.description(
              'Retrieve the next page of hits using a set of sort values from the previous page.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/paginate-search-results#search-after',
              },
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_watcher/_query/watches',
    sValidator(
      'json',
      v.object({
        from: v.pipe(
          v.optional(v.number(), 0),
          v.description('The offset from the first result to fetch.\nIt must be non-negative.'),
        ),
        size: v.pipe(
          v.optional(v.number(), 10),
          v.description('The number of hits to return.\nIt must be non-negative.'),
        ),
        query: v.optional(
          v.pipe(
            TypesQueryDslQueryContainerSchema,
            v.description('A query that filters the watches to be returned.'),
          ),
        ),
        sort: v.optional(
          v.pipe(
            TypesSortSchema,
            v.description('One or more fields used to sort the search results.'),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/sort-search-results',
              },
            }),
          ),
        ),
        search_after: v.optional(
          v.pipe(
            TypesSortResultsSchema,
            v.description(
              'Retrieve the next page of hits using a set of sort values from the previous page.',
            ),
            v.metadata({
              externalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/paginate-search-results#search-after',
              },
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_watcher/_start',
    sValidator('query', v.object({ master_timeout: v.optional(TypesDurationSchema, '30s') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_watcher/stats',
    sValidator(
      'query',
      v.object({
        emit_stacktraces: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        metric: v.optional(
          v.union([
            WatcherStatsWatcherMetricSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(WatcherStatsWatcherMetricSchema),
            ),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_watcher/stats/:metric',
    sValidator(
      'param',
      v.object({
        metric: v.union([
          WatcherStatsWatcherMetricSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(WatcherStatsWatcherMetricSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      v.object({
        emit_stacktraces: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        metric: v.optional(
          v.union([
            WatcherStatsWatcherMetricSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(WatcherStatsWatcherMetricSchema),
            ),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_watcher/_stop',
    sValidator('query', v.object({ master_timeout: v.optional(TypesDurationSchema, '30s') })),
    (c) => { throw new Error('Not implemented') },
  )
