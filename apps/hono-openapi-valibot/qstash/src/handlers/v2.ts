import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ErrorSchema,
  MessageSchema,
  PublishResponseSchema,
  PublishToUrlGroupResponseSchema,
  QueueSchema,
  ScheduleSchema,
  URLGroupSchema,
  EndpointSchema,
  FlowControlKeySchema,
  DLQMessageSchema,
  SigningKeysSchema,
  LogEntrySchema,
  BulkActionSchema,
} from '../components'

export const v2Handler = new Hono()
  .post(
    '/v2/publish/:destination',
    describeRoute({
      summary: 'Publish a Message',
      description: 'Publish a message to the specified destination',
      tags: ['Messages'],
      responses: {
        '200': {
          description: 'Message(s) published successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.union([
                  v.pipe(PublishResponseSchema, v.description('Published to a URL destination')),
                  v.pipe(
                    v.partial(v.object({ messages: v.array(PublishToUrlGroupResponseSchema) })),
                    v.description(
                      'Published to URL Group and created multiple messages for each endpoint the URL Group',
                    ),
                  ),
                ]),
              ),
            },
          },
        },
        '400': {
          description: 'Bad request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', v.object({ destination: v.string() })),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string()),
        'upstash-forward-*': v.optional(v.string()),
        'upstash-method': v.optional(v.picklist(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']), 'POST'),
        'upstash-timeout': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['5s', '2m', '1h', '1d1h30m'] })),
        ),
        'upstash-retries': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        'upstash-retry-delay': v.optional(v.string()),
        'upstash-delay': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['50s', '1d10h30m', '10h', '1d'] })),
        ),
        'upstash-not-before': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        'upstash-label': v.optional(v.string()),
        'upstash-flow-control-key': v.optional(v.string()),
        'upstash-flow-control-value': v.optional(v.string()),
        'upstash-deduplication-id': v.optional(v.string()),
        'upstash-content-based-deduplication': v.optional(v.picklist(['true', 'false']), 'false'),
        'upstash-callback': v.optional(v.string()),
        'upstash-callback-forward-*': v.optional(v.string()),
        'upstash-callback-*': v.optional(v.string()),
        'upstash-failure-callback': v.optional(v.string()),
        'upstash-failure-callback-forward-*': v.optional(v.string()),
        'upstash-failure-callback-*': v.optional(v.string()),
        'upstash-redact-fields': v.optional(v.string()),
      }),
    ),
    validator('json', v.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/enqueue/:queueName/:destination',
    describeRoute({
      summary: 'Enqueue a Message',
      description: 'Enqueue a message to the specified queue',
      tags: ['Messages'],
      responses: {
        '200': {
          description: 'Message(s) enqueued successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.union([
                  v.pipe(
                    PublishResponseSchema,
                    v.description('Enqueued a message to a URL destination'),
                  ),
                  v.pipe(
                    v.partial(v.object({ messages: v.array(PublishToUrlGroupResponseSchema) })),
                    v.description(
                      'Enqueued to URL Group and created multiple messages for each endpoint the URL Group',
                    ),
                  ),
                ]),
              ),
            },
          },
        },
        '400': {
          description: 'Bad request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '404': {
          description: 'Queue not found',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', v.object({ queueName: v.string(), destination: v.string() })),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string()),
        'upstash-forward-*': v.optional(v.string()),
        'upstash-method': v.optional(v.picklist(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']), 'POST'),
        'upstash-timeout': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['5s', '2m', '1h', '1d1h30m'] })),
        ),
        'upstash-retries': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        'upstash-retry-delay': v.optional(v.string()),
        'upstash-label': v.optional(v.string()),
        'upstash-deduplication-id': v.optional(v.string()),
        'upstash-content-based-deduplication': v.optional(v.picklist(['true', 'false']), 'false'),
        'upstash-callback': v.optional(v.string()),
        'upstash-callback-forward-*': v.optional(v.string()),
        'upstash-callback-*': v.optional(v.string()),
        'upstash-failure-callback': v.optional(v.string()),
        'upstash-failure-callback-forward-*': v.optional(v.string()),
        'upstash-failure-callback-*': v.optional(v.string()),
        'upstash-redact-fields': v.optional(v.string()),
      }),
    ),
    validator('json', v.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/batch',
    describeRoute({
      summary: 'Batch Messages',
      description: 'Send multiple messages in a single request',
      tags: ['Messages'],
      responses: {
        '200': {
          description: 'Messages published successfully',
          content: { 'application/json': { schema: resolver(v.array(PublishResponseSchema)) } },
        },
        '400': {
          description: 'Bad request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'json',
      v.array(
        v.object({
          destination: v.pipe(
            v.string(),
            v.description(
              'Destination can either be a valid URL where the message gets sent to, or a URL Group name. \n- If the destination is a URL, make sure the URL is prefixed with a valid protocol (http:// or https://)\n- If the destination is a URL Group, a new message will be created for each endpoint in the group.\n\nNote that destination must be publicly accessible over the internet. If you are working with local endpoints, consider using QStash local development server or a public tunnel service.\n',
            ),
          ),
          body: v.optional(
            v.pipe(
              v.string(),
              v.description('The raw request message passed to the endpoints as is'),
            ),
          ),
          headers: v.optional(
            v.pipe(
              v.record(v.string(), v.string()),
              v.description(
                'HTTP headers of the message. You can pass all the headers supported in the single publish API.',
              ),
            ),
          ),
          queue: v.optional(
            v.pipe(v.string(), v.description('Queue name to enqueue the message to if desired.')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/messages/:messageId',
    describeRoute({
      summary: 'Get a Message',
      description: 'Retrieve details of a specific message',
      tags: ['Messages'],
      responses: {
        '200': {
          description: 'Message details',
          content: { 'application/json': { schema: resolver(MessageSchema) } },
        },
        '404': {
          description: 'Message not found',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', v.object({ messageId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/messages/:messageId',
    describeRoute({
      summary: 'Cancel a Message',
      description: 'Cancel a pending message',
      tags: ['Messages'],
      responses: {
        '202': {
          description: 'Message canceled successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    cancelled: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Number of messages cancelled. Always `1`.'),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Message not found',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', v.object({ messageId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/messages/:messageId/retry',
    describeRoute({
      summary: 'Retry a Message Now',
      description:
        'Deliver a delayed message, or a message waiting for its next retry, immediately',
      tags: ['Messages'],
      responses: {
        '200': { description: 'The message is rescheduled for immediate delivery.' },
        '400': {
          description: 'The message id is invalid, or the message belongs to a queue.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '404': {
          description: 'Message not found, or the message is not waiting for a delay or a retry.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', v.object({ messageId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/messages',
    describeRoute({
      summary: 'Bulk Cancel Messages',
      description: 'Delete all pending messages',
      tags: ['Messages'],
      responses: {
        '202': {
          description: 'Messages cancelled, or the bulk action is created when `async=true`.',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    cancelled: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'When cancelling by `messageIds`, the number of messages cancelled.\n\nFor filter-based cancels, the number of in-progress messages that matched the filters when the request was accepted.\n',
                      ),
                    ),
                    actionId: v.pipe(
                      v.string(),
                      v.description(
                        'The ID of the bulk action. Only returned for filter-based cancels with `async=true`.',
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '412': {
          description:
            'Too many bulk actions are in progress. Up to 1000 bulk actions can be in progress at the same time.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '429': {
          description:
            'The bulk action did not finish within one minute. It keeps running in the background and can be tracked via `GET /v2/bulkActions`.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        messageIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        topicName: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        queueName: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        url: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        host: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        path: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        label: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        flowControlKey: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        fromDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        toDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        scheduleId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        callerIp: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        callerIP: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        async: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bulkActions',
    describeRoute({
      summary: 'List Bulk Actions',
      description: 'List the bulk actions created by filter-based message cancels',
      tags: ['Bulk Actions'],
      responses: {
        '200': {
          description: 'List of bulk actions',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    bulkActions: v.array(BulkActionSchema),
                    cursor: v.pipe(
                      v.string(),
                      v.description(
                        'A cursor which you can use in subsequent requests to paginate through all bulk actions.\nIf no cursor is returned, you have reached the end of the bulk actions.\n',
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid `count`, `cursor` or `state`',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        cursor: v.optional(v.string()),
        count: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        state: v.optional(v.picklist(['IN_PROGRESS', 'FINISHED'])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bulkActions/:actionId',
    describeRoute({
      summary: 'Get a Bulk Action',
      description: 'Retrieve the details and progress of a bulk action',
      tags: ['Bulk Actions'],
      responses: {
        '200': {
          description: 'Bulk action details',
          content: { 'application/json': { schema: resolver(BulkActionSchema) } },
        },
        '404': {
          description: 'Bulk action not found',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', v.object({ actionId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/queues',
    describeRoute({
      summary: 'List Queues',
      description: 'List all your queues',
      tags: ['Queues'],
      responses: {
        '200': {
          description: 'List of queues',
          content: { 'application/json': { schema: resolver(v.array(QueueSchema)) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/queues',
    describeRoute({
      summary: 'Upsert a Queue',
      description: 'Updates or creates a queue',
      tags: ['Queues'],
      responses: {
        '200': { description: 'Queue created or updated successfully' },
        '400': {
          description:
            'Queue name is invalid. Queue names can only contain alphanumeric characters, hyphens, periods, and underscores.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '412': {
          description:
            'Either exceeded the maximum number of queues allowed or the maximum parallelism per queue.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'json',
      v.object({
        queueName: v.pipe(v.string(), v.description('The name of the queue')),
        parallelism: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
          v.description(
            'The number of parallel consumers consuming from the queue. Must be greater than 0.\n',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/queues/:queueName',
    describeRoute({
      summary: 'Get a Queue',
      description: 'Get details of a specific queue',
      tags: ['Queues'],
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(QueueSchema) } },
        },
        '400': {
          description:
            'Queue name is invalid. Queue names can only contain alphanumeric characters, hyphens, periods, and underscores.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '404': {
          description: 'Queue not found',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', v.object({ queueName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/queues/:queueName',
    describeRoute({
      summary: 'Delete a queue',
      description: 'Deletes a queue',
      tags: ['Queues'],
      responses: { '200': { description: 'Queue deleted successfully' } },
    }),
    validator('param', v.object({ queueName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/queues/:queueName/pause',
    describeRoute({
      summary: 'Pause Queue',
      description: 'Pause a queue to stop the delivery of enqueued messages',
      tags: ['Queues'],
      responses: {
        '200': { description: 'Queue paused successfully' },
        '400': {
          description:
            'Queue name is invalid. Queue names can only contain alphanumeric characters, hyphens, periods, and underscores.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', v.object({ queueName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/queues/:queueName/resume',
    describeRoute({
      summary: 'Resume Queue',
      description: 'Resumes a queue to starts the delivery of enqueued messages',
      tags: ['Queues'],
      responses: {
        '200': { description: 'Queue resumed successfully' },
        '400': {
          description:
            'Queue name is invalid. Queue names can only contain alphanumeric characters, hyphens, periods, and underscores.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', v.object({ queueName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/schedules/:destination',
    describeRoute({
      summary: 'Create a Schedule',
      description: 'Create a schedule to send messages periodically',
      tags: ['Schedules'],
      responses: {
        '200': {
          description: 'Schedule created successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    scheduleId: v.pipe(
                      v.string(),
                      v.description('Unique identifier for the schedule'),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'Schedule ID is invalid. Schedule IDs can only contain alphanumeric characters, hyphens, periods, and underscores.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '412': {
          description: 'Exceeded the maximum number of schedules allowed.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', v.object({ destination: v.string() })),
    validator(
      'header',
      v.object({
        'upstash-cron': v.pipe(
          v.string(),
          v.metadata({ examples: ['*/5 * * * *', 'CRON_TZ=America/New_York */5 * * * *'] }),
        ),
        'upstash-schedule-id': v.optional(v.string()),
        'content-type': v.optional(v.string()),
        'upstash-method': v.optional(v.picklist(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']), 'POST'),
        'upstash-timeout': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['5s', '2m', '1h'] })),
        ),
        'upstash-retries': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        'upstash-retry-delay': v.optional(v.string()),
        'upstash-delay': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['50s', '1d10m', '10h', '1d'] })),
        ),
        'upstash-forward-*': v.optional(v.string()),
        'upstash-callback': v.optional(v.string()),
        'upstash-callback-forward-*': v.optional(v.string()),
        'upstash-callback-*': v.optional(v.string()),
        'upstash-failure-callback': v.optional(v.string()),
        'upstash-failure-callback-forward-*': v.optional(v.string()),
        'upstash-failure-callback-*': v.optional(v.string()),
        'upstash-redact-fields': v.optional(v.string()),
        'upstash-label': v.optional(v.string()),
      }),
    ),
    validator('json', v.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/schedules',
    describeRoute({
      summary: 'List schedules',
      description: 'List all schedules',
      tags: ['Schedules'],
      responses: {
        '200': {
          description: 'List of schedules',
          content: { 'application/json': { schema: resolver(v.array(ScheduleSchema)) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/schedules/:scheduleId',
    describeRoute({
      summary: 'Get a Schedule',
      description: 'Get details of a specific schedule',
      tags: ['Schedules'],
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(ScheduleSchema) } },
        },
        '404': {
          description: 'Schedule not found',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', v.object({ scheduleId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/schedules/:scheduleId',
    describeRoute({
      summary: 'Delete a Schedule',
      description: 'Delete a schedule',
      tags: ['Schedules'],
      responses: { '200': { description: 'Schedule deleted successfully' } },
    }),
    validator('param', v.object({ scheduleId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/schedules/:scheduleId/pause',
    describeRoute({
      summary: 'Pause a Schedule',
      description: 'Pause a Schedule',
      tags: ['Schedules'],
      responses: { '200': { description: 'Schedule paused successfully' } },
    }),
    validator('param', v.object({ scheduleId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/schedules/:scheduleId/resume',
    describeRoute({
      summary: 'Resume a Schedule',
      description: 'Resume a paused Schedule',
      tags: ['Schedules'],
      responses: { '200': { description: 'Schedule resumed successfully' } },
    }),
    validator('param', v.object({ scheduleId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/topics',
    describeRoute({
      summary: 'List URL Groups',
      description: 'List all your URL Groups',
      tags: ['URL Groups'],
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(v.array(URLGroupSchema)) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/topics/:urlGroupName',
    describeRoute({
      summary: 'Get a URL Group',
      description: 'Retrieve details of a specific URL Group',
      tags: ['URL Groups'],
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(URLGroupSchema) } },
        },
        '404': {
          description: 'URL Group not found',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', v.object({ urlGroupName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/topics/:urlGroupName',
    describeRoute({
      summary: 'Delete a URL Group',
      description: 'Delete a topic and all its endpoints',
      tags: ['URL Groups'],
      responses: { '200': { description: 'URL Group deleted successfully' } },
    }),
    validator('param', v.object({ urlGroupName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/topics/:urlGroupName/endpoints',
    describeRoute({
      summary: 'Upsert URL Group and Endpoint',
      description: 'Add an endpoint to a URL Group',
      tags: ['URL Groups'],
      responses: { '200': { description: 'Endpoint(s) added successfully' } },
    }),
    validator('param', v.object({ urlGroupName: v.string() })),
    validator(
      'json',
      v.object({
        endpoints: v.array(
          v.object({
            url: v.pipe(v.string(), v.description('The URL of the endpoint')),
            name: v.optional(v.pipe(v.string(), v.description('Optional name for the endpoint'))),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/topics/:urlGroupName/endpoints',
    describeRoute({
      summary: 'Remove Endpoints',
      description: 'Remove one or more endpoints from a URL Group',
      tags: ['URL Groups'],
      responses: { '200': { description: 'Endpoint(s) removed successfully' } },
    }),
    validator('param', v.object({ urlGroupName: v.string() })),
    validator(
      'json',
      v.object({
        endpoints: v.pipe(
          v.array(EndpointSchema),
          v.description(
            'Then list of endpoints to remove from URL Group. Either name or url must be provided.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/dlq',
    describeRoute({
      summary: 'List DLQ messages',
      description: 'List and paginate through all messages currently in the DLQ',
      tags: ['DLQ'],
      responses: {
        '200': {
          description: 'List of DLQ messages',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    cursor: v.pipe(
                      v.string(),
                      v.description(
                        'A cursor which you can use in subsequent requests to paginate through all messages. \nIf no cursor is returned, you have reached the end of the messages.\n',
                      ),
                    ),
                    messages: v.array(DLQMessageSchema),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        cursor: v.optional(v.string()),
        messageId: v.optional(v.string()),
        url: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        topicName: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        scheduleId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        queueName: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        fromDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        toDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        responseStatus: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
        ),
        callerIp: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        label: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        count: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/dlq',
    describeRoute({
      summary: 'Bulk Delete DLQ messages',
      description: 'Delete multiple messages from the DLQ',
      tags: ['DLQ'],
      responses: {
        '200': {
          description: 'DLQ messages deleted successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    cursor: v.pipe(
                      v.string(),
                      v.description(
                        'A cursor which you can use in subsequent requests to paginate through all messages. \nIf no cursor is returned, you have reached the end of the messages.\n',
                      ),
                    ),
                    deleted: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The number of messages that were deleted.'),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        dlqIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        cursor: v.optional(v.string()),
        messageId: v.optional(v.string()),
        url: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        topicName: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        scheduleId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        queueName: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        fromDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        toDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        responseStatus: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
        ),
        callerIp: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        label: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        flowControlKey: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        count: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/dlq/:dlqId',
    describeRoute({
      summary: 'Get a DLQ message',
      description: 'Get a specific message from the DLQ',
      tags: ['DLQ'],
      responses: {
        '200': {
          description: 'DLQ message details',
          content: { 'application/json': { schema: resolver(DLQMessageSchema) } },
        },
        '404': {
          description:
            'If the message is not found in the DLQ, (either is has been removed by you, or automatically), the endpoint returns a 404 status code.\n',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', v.object({ dlqId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/dlq/:dlqId',
    describeRoute({
      summary: 'Delete a DLQ message',
      description: 'Manually remove a message from the DLQ',
      tags: ['DLQ'],
      responses: {
        '200': { description: 'Message deleted successfully' },
        '404': {
          description:
            'If the message is not found in the DLQ, (either is has been removed by you, or automatically), the endpoint returns a 404 status code.\n',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', v.object({ dlqId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/dlq/retry/:dlqId',
    describeRoute({
      summary: 'Retry a DLQ message',
      description: 'Retry delivery of a message from the DLQ',
      tags: ['DLQ'],
      responses: {
        '201': {
          description: 'Message retry initiated successfully',
          content: { 'application/json': { schema: resolver(PublishResponseSchema) } },
        },
        '404': {
          description:
            'If the message is not found in the DLQ, (either is has been removed by you, or automatically), the endpoint returns a 404 status code.\n',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', v.object({ dlqId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/dlq/retry',
    describeRoute({
      summary: 'Bulk Retry DLQ messages',
      description: 'Retry delivery of multiple messages from the DLQ',
      tags: ['DLQ'],
      responses: {
        '201': {
          description: 'Messages retry initiated successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    cursor: v.pipe(
                      v.string(),
                      v.description(
                        'A cursor which you can use in subsequent requests to paginate through all messages. \nIf no cursor is returned, you have reached the end of the messages.\n',
                      ),
                    ),
                    responses: v.array(PublishResponseSchema),
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Some messages were not found in the DLQ',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          dlqIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          messageId: v.string(),
          url: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          topicName: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          scheduleId: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          queueName: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          fromDate: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          toDate: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          responseStatus: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
          callerIp: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          label: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          flowControlKey: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/flowControl',
    describeRoute({
      summary: 'List Flow Control Keys',
      description: 'List all Flow Control keys',
      tags: ['Flow Control'],
      responses: {
        '200': {
          description: 'Flow control keys retrieved successfully',
          content: { 'application/json': { schema: resolver(v.array(FlowControlKeySchema)) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/flowControl/:flowControlKey',
    describeRoute({
      summary: 'Get Flow Control Key',
      description: 'Get details of a specific Flow Control key',
      tags: ['Flow Control'],
      responses: {
        '200': {
          description: 'Flow control key details',
          content: { 'application/json': { schema: resolver(FlowControlKeySchema) } },
        },
        '404': {
          description: 'Flow Control key not found',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', v.object({ flowControlKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/flowControl/:flowControlKey/pause',
    describeRoute({
      summary: 'Pause Flow Control Key',
      description: 'Pauses the delivery of messages associated with a specific flow-control key.',
      tags: ['Flow Control'],
      responses: {
        '200': { description: 'The flow-control key has been paused.' },
        '400': {
          description: 'Bad request. Returned when the flow-control key is not provided.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', v.object({ flowControlKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/flowControl/:flowControlKey/resume',
    describeRoute({
      summary: 'Resume Flow Control Key',
      description: 'Resumes the delivery of messages associated with a specific flow-control key.',
      tags: ['Flow Control'],
      responses: {
        '200': { description: 'The flow-control key has been resumed.' },
        '400': {
          description: 'Bad request. Returned when the flow-control key is not provided.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', v.object({ flowControlKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/flowControl/:flowControlKey/pin',
    describeRoute({
      summary: 'Pin Configuration for Flow Control Key',
      description: 'Pins a processing configuration for a specific flow-control key.',
      tags: ['Flow Control'],
      responses: {
        '200': { description: 'The flow-control key configuration has been pinned.' },
        '400': {
          description:
            'Bad request. Returned when the flow-control key is not provided, or when the parallelism, rate or period values are invalid.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', v.object({ flowControlKey: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          parallelism: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          rate: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          period: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/flowControl/:flowControlKey/unpin',
    describeRoute({
      summary: 'Unpin Configuration for Flow Control Key',
      description: 'Removes the pinned configuration for a specific flow-control key.',
      tags: ['Flow Control'],
      responses: {
        '200': { description: 'The flow-control key configuration is pinned' },
        '400': {
          description: 'Bad request. Returned when the flow-control key is not provided.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', v.object({ flowControlKey: v.string() })),
    validator(
      'query',
      v.object({
        parallelism: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        rate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/flowControl/:flowControlKey/resetRate',
    describeRoute({
      summary: 'Reset Rate for Flow Control Key',
      description: 'Resets the rate configuration state for a specific flow-control key.',
      tags: ['Flow Control'],
      responses: {
        '200': { description: 'The rate state for the flow-control key has been reset.' },
        '400': {
          description: 'Bad request. Returned when the flow-control key is not provided.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '500': {
          description: 'Internal server error. Returned when an unexpected error occurs.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', v.object({ flowControlKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/globalParallelism',
    describeRoute({
      summary: 'Get Global Parallelism',
      description: 'Returns the current global parallelism usage across all flow control keys',
      tags: ['Flow Control'],
      responses: {
        '200': {
          description: 'Global parallelism info retrieved successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    parallelismMax: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The configured maximum global parallelism'),
                    ),
                    parallelismCount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The current number of messages running globally in parallel'),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/keys',
    describeRoute({
      summary: 'Get Signing Keys',
      description: 'Retrieve your current and next signing keys',
      tags: ['Signing Keys'],
      responses: {
        '200': {
          description: 'Signing keys retrieved successfully',
          content: { 'application/json': { schema: resolver(SigningKeysSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/keys/rotate',
    describeRoute({
      summary: 'Rotate Signing Keys',
      description: 'Rotate your signing keys',
      tags: ['Signing Keys'],
      responses: {
        '200': {
          description: 'Keys rotated successfully',
          content: { 'application/json': { schema: resolver(SigningKeysSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/logs',
    describeRoute({
      summary: 'List Logs',
      description: 'Paginate through logs of published messages',
      tags: ['Logs'],
      responses: {
        '200': {
          description: 'List of logs',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    cursor: v.pipe(
                      v.string(),
                      v.description(
                        'A cursor which you can use in subsequent requests to paginate through all logs. \nIf no cursor is returned, you have reached the end of the logs.\n',
                      ),
                    ),
                    logs: v.array(LogEntrySchema),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        cursor: v.optional(v.string()),
        messageId: v.optional(v.string()),
        state: v.optional(
          v.picklist([
            'CREATED',
            'ACTIVE',
            'RETRY',
            'ERROR',
            'IN_PROGRESS',
            'DELIVERED',
            'CANCEL_REQUESTED',
            'CANCELLED',
          ]),
        ),
        url: v.optional(v.string()),
        topicName: v.optional(v.string()),
        scheduleId: v.optional(v.string()),
        queueName: v.optional(v.string()),
        fromDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        toDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        count: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        label: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
