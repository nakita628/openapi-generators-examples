import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  TypesIdSchema,
  TypesAcknowledgedResponseBaseSchema,
  TypesDurationSchema,
  TypesMetadataSchema,
  TypesSequenceNumberSchema,
  TypesVersionNumberSchema,
  TypesSortResultsSchema,
  TypesDurationValueUnitMillisSchema,
  TypesQueryDslQueryContainerSchema,
  TypesNameSchema,
  TypesSortSchema,
  IndicesTypesIndexSettingsSchema,
  WatcherTypesWatchStatusSchema,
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
  WatcherAckWatch200Response,
  WatcherActivateWatch200Response,
  WatcherDeactivateWatch200Response,
  WatcherExecuteWatch200Response,
  WatcherPutWatch200Response,
  WatcherQueryWatches200Response,
  WatcherStats200Response,
} from '../components'

export const watcherHandler = new Hono()
  .put(
    '/_watcher/watch/:watch_id/_ack',
    describeRoute({
      tags: ['watcher'],
      summary: 'Acknowledge a watch',
      description:
        "Acknowledging a watch enables you to manually throttle the execution of the watch's actions.\n\nThe acknowledgement state of an action is stored in the `status.actions.<id>.ack.state` structure.\n\nIMPORTANT: If the specified watch is currently being executed, this API will return an error\nThe reason for this behavior is to prevent overwriting the watch status from a watch execution.\n\nAcknowledging an action throttles further executions of that action until its `ack.state` is reset to `awaits_successful_execution`.\nThis happens when the condition of the watch is not met (the condition evaluates to false).\nTo demonstrate how throttling works in practice and how it can be configured for individual actions within a watch, refer to External documentation.\n\n## Required authorization\n\n* Cluster privileges: `manage_watcher`\n",
      externalDocs: {
        description: 'Learn more about actions',
        url: 'https://www.elastic.co/docs/explore-analyze/alerts-cases/watcher/actions#example',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/watcher-api-ack-watch.html',
      },
      operationId: 'watcher-ack-watch',
      responses: { '200': WatcherAckWatch200Response },
    }),
    validator('param', v.object({ watch_id: TypesNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_watcher/watch/:watch_id/_ack',
    describeRoute({
      tags: ['watcher'],
      summary: 'Acknowledge a watch',
      description:
        "Acknowledging a watch enables you to manually throttle the execution of the watch's actions.\n\nThe acknowledgement state of an action is stored in the `status.actions.<id>.ack.state` structure.\n\nIMPORTANT: If the specified watch is currently being executed, this API will return an error\nThe reason for this behavior is to prevent overwriting the watch status from a watch execution.\n\nAcknowledging an action throttles further executions of that action until its `ack.state` is reset to `awaits_successful_execution`.\nThis happens when the condition of the watch is not met (the condition evaluates to false).\nTo demonstrate how throttling works in practice and how it can be configured for individual actions within a watch, refer to External documentation.\n\n## Required authorization\n\n* Cluster privileges: `manage_watcher`\n",
      externalDocs: {
        description: 'Learn more about actions',
        url: 'https://www.elastic.co/docs/explore-analyze/alerts-cases/watcher/actions#example',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/watcher-api-ack-watch.html',
      },
      operationId: 'watcher-ack-watch-1',
      responses: { '200': WatcherAckWatch200Response },
    }),
    validator('param', v.object({ watch_id: TypesNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_watcher/watch/:watch_id/_ack/:action_id',
    describeRoute({
      tags: ['watcher'],
      summary: 'Acknowledge a watch',
      description:
        "Acknowledging a watch enables you to manually throttle the execution of the watch's actions.\n\nThe acknowledgement state of an action is stored in the `status.actions.<id>.ack.state` structure.\n\nIMPORTANT: If the specified watch is currently being executed, this API will return an error\nThe reason for this behavior is to prevent overwriting the watch status from a watch execution.\n\nAcknowledging an action throttles further executions of that action until its `ack.state` is reset to `awaits_successful_execution`.\nThis happens when the condition of the watch is not met (the condition evaluates to false).\nTo demonstrate how throttling works in practice and how it can be configured for individual actions within a watch, refer to External documentation.\n\n## Required authorization\n\n* Cluster privileges: `manage_watcher`\n",
      externalDocs: {
        description: 'Learn more about actions',
        url: 'https://www.elastic.co/docs/explore-analyze/alerts-cases/watcher/actions#example',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/watcher-api-ack-watch.html',
      },
      operationId: 'watcher-ack-watch-2',
      responses: { '200': WatcherAckWatch200Response },
    }),
    validator(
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
    describeRoute({
      tags: ['watcher'],
      summary: 'Acknowledge a watch',
      description:
        "Acknowledging a watch enables you to manually throttle the execution of the watch's actions.\n\nThe acknowledgement state of an action is stored in the `status.actions.<id>.ack.state` structure.\n\nIMPORTANT: If the specified watch is currently being executed, this API will return an error\nThe reason for this behavior is to prevent overwriting the watch status from a watch execution.\n\nAcknowledging an action throttles further executions of that action until its `ack.state` is reset to `awaits_successful_execution`.\nThis happens when the condition of the watch is not met (the condition evaluates to false).\nTo demonstrate how throttling works in practice and how it can be configured for individual actions within a watch, refer to External documentation.\n\n## Required authorization\n\n* Cluster privileges: `manage_watcher`\n",
      externalDocs: {
        description: 'Learn more about actions',
        url: 'https://www.elastic.co/docs/explore-analyze/alerts-cases/watcher/actions#example',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/watcher-api-ack-watch.html',
      },
      operationId: 'watcher-ack-watch-3',
      responses: { '200': WatcherAckWatch200Response },
    }),
    validator(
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
    describeRoute({
      tags: ['watcher'],
      summary: 'Activate a watch',
      description:
        'A watch can be either active or inactive.\n\n## Required authorization\n\n* Cluster privileges: `manage_watcher`\n',
      externalDocs: {
        description: 'More about how Watcher works',
        url: 'https://www.elastic.co/docs/explore-analyze/alerts-cases/watcher/how-watcher-works',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/watcher-api-activate-watch.html',
      },
      operationId: 'watcher-activate-watch',
      responses: { '200': WatcherActivateWatch200Response },
    }),
    validator('param', v.object({ watch_id: TypesNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_watcher/watch/:watch_id/_activate',
    describeRoute({
      tags: ['watcher'],
      summary: 'Activate a watch',
      description:
        'A watch can be either active or inactive.\n\n## Required authorization\n\n* Cluster privileges: `manage_watcher`\n',
      externalDocs: {
        description: 'More about how Watcher works',
        url: 'https://www.elastic.co/docs/explore-analyze/alerts-cases/watcher/how-watcher-works',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/watcher-api-activate-watch.html',
      },
      operationId: 'watcher-activate-watch-1',
      responses: { '200': WatcherActivateWatch200Response },
    }),
    validator('param', v.object({ watch_id: TypesNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_watcher/watch/:watch_id/_deactivate',
    describeRoute({
      tags: ['watcher'],
      summary: 'Deactivate a watch',
      description:
        'A watch can be either active or inactive.\n\n## Required authorization\n\n* Cluster privileges: `manage_watcher`\n',
      externalDocs: {
        description: 'More about how Watcher works',
        url: 'https://www.elastic.co/docs/explore-analyze/alerts-cases/watcher/how-watcher-works',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/watcher-api-deactivate-watch.html',
      },
      operationId: 'watcher-deactivate-watch',
      responses: { '200': WatcherDeactivateWatch200Response },
    }),
    validator('param', v.object({ watch_id: TypesNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_watcher/watch/:watch_id/_deactivate',
    describeRoute({
      tags: ['watcher'],
      summary: 'Deactivate a watch',
      description:
        'A watch can be either active or inactive.\n\n## Required authorization\n\n* Cluster privileges: `manage_watcher`\n',
      externalDocs: {
        description: 'More about how Watcher works',
        url: 'https://www.elastic.co/docs/explore-analyze/alerts-cases/watcher/how-watcher-works',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/watcher-api-deactivate-watch.html',
      },
      operationId: 'watcher-deactivate-watch-1',
      responses: { '200': WatcherDeactivateWatch200Response },
    }),
    validator('param', v.object({ watch_id: TypesNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_watcher/watch/:id',
    describeRoute({
      tags: ['watcher'],
      summary: 'Get a watch',
      description: '\n\n## Required authorization\n\n* Cluster privileges: `monitor_watcher`\n',
      operationId: 'watcher-get-watch',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  found: v.boolean(),
                  _id: TypesIdSchema,
                  status: v.optional(WatcherTypesWatchStatusSchema),
                  watch: v.optional(WatcherTypesWatchSchema),
                  _primary_term: v.optional(v.number()),
                  _seq_no: v.optional(TypesSequenceNumberSchema),
                  _version: v.optional(TypesVersionNumberSchema),
                }),
              ),
              examples: {
                GetWatchResponseExample1: {
                  description: 'A successful response from `GET _watcher/watch/my_watch`.',
                  value:
                    '{\n  "found": true,\n  "_id": "my_watch",\n  "_seq_no": 0,\n  "_primary_term": 1,\n  "_version": 1,\n  "status": { \n    "version": 1,\n    "state": {\n      "active": true,\n      "timestamp": "2015-05-26T18:21:08.630Z"\n    },\n    "actions": {\n      "test_index": {\n        "ack": {\n          "timestamp": "2015-05-26T18:21:08.630Z",\n          "state": "awaits_successful_execution"\n        }\n      }\n    }\n  },\n  "watch": {\n    "input": {\n      "simple": {\n        "payload": {\n          "send": "yes"\n        }\n      }\n    },\n    "condition": {\n      "always": {}\n    },\n    "trigger": {\n      "schedule": {\n        "hourly": {\n          "minute": [0, 5]\n        }\n      }\n    },\n    "actions": {\n      "test_index": {\n        "index": {\n          "index": "test"\n        }\n      }\n    }\n  }\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator('param', v.object({ id: TypesNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_watcher/watch/:id',
    describeRoute({
      tags: ['watcher'],
      summary: 'Create or update a watch',
      description:
        'When a watch is registered, a new document that represents the watch is added to the `.watches` index and its trigger is immediately registered with the relevant trigger engine.\nTypically for the `schedule` trigger, the scheduler is the trigger engine.\n\nIMPORTANT: You must use Kibana or this API to create a watch.\nDo not add a watch directly to the `.watches` index by using the Elasticsearch index API.\nIf Elasticsearch security features are enabled, do not give users write privileges on the `.watches` index.\n\nWhen you add a watch you can also define its initial active state by setting the *active* parameter.\n\nWhen Elasticsearch security features are enabled, your watch can index or search only on indices for which the user that stored the watch has privileges.\nIf the user is able to read index `a`, but not index `b`, the same will apply when the watch runs.\n\n## Required authorization\n\n* Cluster privileges: `manage_watcher`\n',
      operationId: 'watcher-put-watch',
      responses: { '200': WatcherPutWatch200Response },
    }),
    validator('param', v.object({ id: TypesIdSchema })),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['watcher'],
      summary: 'Create or update a watch',
      description:
        'When a watch is registered, a new document that represents the watch is added to the `.watches` index and its trigger is immediately registered with the relevant trigger engine.\nTypically for the `schedule` trigger, the scheduler is the trigger engine.\n\nIMPORTANT: You must use Kibana or this API to create a watch.\nDo not add a watch directly to the `.watches` index by using the Elasticsearch index API.\nIf Elasticsearch security features are enabled, do not give users write privileges on the `.watches` index.\n\nWhen you add a watch you can also define its initial active state by setting the *active* parameter.\n\nWhen Elasticsearch security features are enabled, your watch can index or search only on indices for which the user that stored the watch has privileges.\nIf the user is able to read index `a`, but not index `b`, the same will apply when the watch runs.\n\n## Required authorization\n\n* Cluster privileges: `manage_watcher`\n',
      operationId: 'watcher-put-watch-1',
      responses: { '200': WatcherPutWatch200Response },
    }),
    validator('param', v.object({ id: TypesIdSchema })),
    validator(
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
    validator(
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
  .delete(
    '/_watcher/watch/:id',
    describeRoute({
      tags: ['watcher'],
      summary: 'Delete a watch',
      description:
        'When the watch is removed, the document representing the watch in the `.watches` index is gone and it will never be run again.\n\nDeleting a watch does not delete any watch execution records related to this watch from the watch history.\n\nIMPORTANT: Deleting a watch must be done by using only this API.\nDo not delete the watch directly from the `.watches` index using the Elasticsearch delete document API\nWhen Elasticsearch security features are enabled, make sure no write privileges are granted to anyone for the `.watches` index.\n\n## Required authorization\n\n* Cluster privileges: `manage_watcher`\n',
      operationId: 'watcher-delete-watch',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  found: v.boolean(),
                  _id: TypesIdSchema,
                  _version: TypesVersionNumberSchema,
                }),
              ),
              examples: {
                DeleteWatchResponseExample1: {
                  description: 'A successful response from `DELETE _watcher/watch/my_watch`.',
                  value: '{\n  "found": true,\n  "_id": "my_watch",\n  "_version": 2\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator('param', v.object({ id: TypesNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_watcher/watch/:id/_execute',
    describeRoute({
      tags: ['watcher'],
      summary: 'Run a watch',
      description:
        'This API can be used to force execution of the watch outside of its triggering logic or to simulate the watch execution for debugging purposes.\n\nFor testing and debugging purposes, you also have fine-grained control on how the watch runs.\nYou can run the watch without running all of its actions or alternatively by simulating them.\nYou can also force execution by ignoring the watch condition and control whether a watch record would be written to the watch history after it runs.\n\nYou can use the run watch API to run watches that are not yet registered by specifying the watch definition inline.\nThis serves as great tool for testing and debugging your watches prior to adding them to Watcher.\n\nWhen Elasticsearch security features are enabled on your cluster, watches are run with the privileges of the user that stored the watches.\nIf your user is allowed to read index `a`, but not index `b`, then the exact same set of rules will apply during execution of a watch.\n\nWhen using the run watch API, the authorization data of the user that called the API will be used as a base, instead of the information who stored the watch.\nRefer to the external documentation for examples of watch execution requests, including existing, customized, and inline watches.\n\n## Required authorization\n\n* Cluster privileges: `manage_watcher`\n',
      externalDocs: {
        description: 'More about executing a watch',
        url: 'https://www.elastic.co/docs/explore-analyze/alerts-cases/watcher/execute-watch',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/watcher-api-execute-watch.html',
      },
      operationId: 'watcher-execute-watch',
      responses: { '200': WatcherExecuteWatch200Response },
    }),
    validator('param', v.object({ id: TypesIdSchema })),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['watcher'],
      summary: 'Run a watch',
      description:
        'This API can be used to force execution of the watch outside of its triggering logic or to simulate the watch execution for debugging purposes.\n\nFor testing and debugging purposes, you also have fine-grained control on how the watch runs.\nYou can run the watch without running all of its actions or alternatively by simulating them.\nYou can also force execution by ignoring the watch condition and control whether a watch record would be written to the watch history after it runs.\n\nYou can use the run watch API to run watches that are not yet registered by specifying the watch definition inline.\nThis serves as great tool for testing and debugging your watches prior to adding them to Watcher.\n\nWhen Elasticsearch security features are enabled on your cluster, watches are run with the privileges of the user that stored the watches.\nIf your user is allowed to read index `a`, but not index `b`, then the exact same set of rules will apply during execution of a watch.\n\nWhen using the run watch API, the authorization data of the user that called the API will be used as a base, instead of the information who stored the watch.\nRefer to the external documentation for examples of watch execution requests, including existing, customized, and inline watches.\n\n## Required authorization\n\n* Cluster privileges: `manage_watcher`\n',
      externalDocs: {
        description: 'More about executing a watch',
        url: 'https://www.elastic.co/docs/explore-analyze/alerts-cases/watcher/execute-watch',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/watcher-api-execute-watch.html',
      },
      operationId: 'watcher-execute-watch-1',
      responses: { '200': WatcherExecuteWatch200Response },
    }),
    validator('param', v.object({ id: TypesIdSchema })),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['watcher'],
      summary: 'Run a watch',
      description:
        'This API can be used to force execution of the watch outside of its triggering logic or to simulate the watch execution for debugging purposes.\n\nFor testing and debugging purposes, you also have fine-grained control on how the watch runs.\nYou can run the watch without running all of its actions or alternatively by simulating them.\nYou can also force execution by ignoring the watch condition and control whether a watch record would be written to the watch history after it runs.\n\nYou can use the run watch API to run watches that are not yet registered by specifying the watch definition inline.\nThis serves as great tool for testing and debugging your watches prior to adding them to Watcher.\n\nWhen Elasticsearch security features are enabled on your cluster, watches are run with the privileges of the user that stored the watches.\nIf your user is allowed to read index `a`, but not index `b`, then the exact same set of rules will apply during execution of a watch.\n\nWhen using the run watch API, the authorization data of the user that called the API will be used as a base, instead of the information who stored the watch.\nRefer to the external documentation for examples of watch execution requests, including existing, customized, and inline watches.\n\n## Required authorization\n\n* Cluster privileges: `manage_watcher`\n',
      externalDocs: {
        description: 'More about executing a watch',
        url: 'https://www.elastic.co/docs/explore-analyze/alerts-cases/watcher/execute-watch',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/watcher-api-execute-watch.html',
      },
      operationId: 'watcher-execute-watch-2',
      responses: { '200': WatcherExecuteWatch200Response },
    }),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['watcher'],
      summary: 'Run a watch',
      description:
        'This API can be used to force execution of the watch outside of its triggering logic or to simulate the watch execution for debugging purposes.\n\nFor testing and debugging purposes, you also have fine-grained control on how the watch runs.\nYou can run the watch without running all of its actions or alternatively by simulating them.\nYou can also force execution by ignoring the watch condition and control whether a watch record would be written to the watch history after it runs.\n\nYou can use the run watch API to run watches that are not yet registered by specifying the watch definition inline.\nThis serves as great tool for testing and debugging your watches prior to adding them to Watcher.\n\nWhen Elasticsearch security features are enabled on your cluster, watches are run with the privileges of the user that stored the watches.\nIf your user is allowed to read index `a`, but not index `b`, then the exact same set of rules will apply during execution of a watch.\n\nWhen using the run watch API, the authorization data of the user that called the API will be used as a base, instead of the information who stored the watch.\nRefer to the external documentation for examples of watch execution requests, including existing, customized, and inline watches.\n\n## Required authorization\n\n* Cluster privileges: `manage_watcher`\n',
      externalDocs: {
        description: 'More about executing a watch',
        url: 'https://www.elastic.co/docs/explore-analyze/alerts-cases/watcher/execute-watch',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/watcher-api-execute-watch.html',
      },
      operationId: 'watcher-execute-watch-3',
      responses: { '200': WatcherExecuteWatch200Response },
    }),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['watcher'],
      summary: 'Get Watcher index settings',
      description:
        'Get settings for the Watcher internal index (`.watches`).\nOnly a subset of settings are shown, for example `index.auto_expand_replicas` and `index.number_of_replicas`.\n\n## Required authorization\n\n* Cluster privileges: `manage_watcher`\n',
      operationId: 'watcher-get-settings',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(v.object({ index: IndicesTypesIndexSettingsSchema })),
              examples: {
                WatcherGetSettingsResponseExample1: {
                  description: 'A successful response with two index settings.',
                  value:
                    '{\n  "index": {\n    "auto_expand_replicas": "0-4",\n    "number_of_replicas": 0\n  }\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator('query', v.object({ master_timeout: v.optional(TypesDurationSchema, '30s') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_watcher/settings',
    describeRoute({
      tags: ['watcher'],
      summary: 'Update Watcher index settings',
      description:
        'Update settings for the Watcher internal index (`.watches`).\nOnly a subset of settings can be modified.\nThis includes `index.auto_expand_replicas`, `index.number_of_replicas`, `index.routing.allocation.exclude.*`,\n`index.routing.allocation.include.*` and `index.routing.allocation.require.*`.\nModification of `index.routing.allocation.include._tier_preference` is an exception and is not allowed as the\nWatcher shards must always be in the `data_content` tier.\n\n## Required authorization\n\n* Cluster privileges: `manage_watcher`\n',
      operationId: 'watcher-update-settings',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(v.object({ acknowledged: v.boolean() })) },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema),
      }),
    ),
    validator(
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
    describeRoute({
      tags: ['watcher'],
      summary: 'Query watches',
      description:
        'Get all registered watches in a paginated manner and optionally filter watches by a query.\n\nNote that only the `_id` and `metadata.*` fields are queryable or sortable.\n\n## Required authorization\n\n* Cluster privileges: `monitor_watcher`\n',
      operationId: 'watcher-query-watches',
      responses: { '200': WatcherQueryWatches200Response },
    }),
    validator(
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
    describeRoute({
      tags: ['watcher'],
      summary: 'Query watches',
      description:
        'Get all registered watches in a paginated manner and optionally filter watches by a query.\n\nNote that only the `_id` and `metadata.*` fields are queryable or sortable.\n\n## Required authorization\n\n* Cluster privileges: `monitor_watcher`\n',
      operationId: 'watcher-query-watches-1',
      responses: { '200': WatcherQueryWatches200Response },
    }),
    validator(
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
    describeRoute({
      tags: ['watcher'],
      summary: 'Start the watch service',
      description:
        'Start the Watcher service if it is not already running.\n\n## Required authorization\n\n* Cluster privileges: `manage_watcher`\n',
      operationId: 'watcher-start',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(TypesAcknowledgedResponseBaseSchema),
              examples: {
                WatcherStartResponseExample1: {
                  description: 'A successful response from `POST _watcher/_start`.',
                  value: '{\n  "acknowledged": true\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator('query', v.object({ master_timeout: v.optional(TypesDurationSchema, '30s') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_watcher/stats',
    describeRoute({
      tags: ['watcher'],
      summary: 'Get Watcher statistics',
      description:
        'This API always returns basic metrics.\nYou retrieve more metrics by using the metric parameter.\n\n## Required authorization\n\n* Cluster privileges: `monitor_watcher`\n',
      operationId: 'watcher-stats',
      responses: { '200': WatcherStats200Response },
    }),
    validator(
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
    describeRoute({
      tags: ['watcher'],
      summary: 'Get Watcher statistics',
      description:
        'This API always returns basic metrics.\nYou retrieve more metrics by using the metric parameter.\n\n## Required authorization\n\n* Cluster privileges: `monitor_watcher`\n',
      operationId: 'watcher-stats-1',
      responses: { '200': WatcherStats200Response },
    }),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['watcher'],
      summary: 'Stop the watch service',
      description:
        'Stop the Watcher service if it is running.\n\n## Required authorization\n\n* Cluster privileges: `manage_watcher`\n',
      operationId: 'watcher-stop',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(TypesAcknowledgedResponseBaseSchema),
              examples: {
                WatcherStopResponseExample1: {
                  description: 'A successful response from `POST _watcher/_stop`.',
                  value: '{\n  "acknowledged": true\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator('query', v.object({ master_timeout: v.optional(TypesDurationSchema, '30s') })),
    (c) => { throw new Error('Not implemented') },
  )
