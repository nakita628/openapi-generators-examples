import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.xor([
                  PublishResponseSchema.meta({ description: 'Published to a URL destination' }),
                  z
                    .object({ messages: z.array(PublishToUrlGroupResponseSchema).exactOptional() })
                    .meta({
                      description:
                        'Published to URL Group and created multiple messages for each endpoint the URL Group',
                    }),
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
    validator('param', z.object({ destination: z.string() })),
    validator(
      'header',
      z.object({
        'content-type': z.string().exactOptional(),
        'upstash-forward-*': z.string().exactOptional(),
        'upstash-method': z
          .enum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE'])
          .default('POST')
          .exactOptional(),
        'upstash-timeout': z
          .string()
          .meta({ examples: ['5s', '2m', '1h', '1d1h30m'] })
          .exactOptional(),
        'upstash-retries': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'upstash-retry-delay': z.string().exactOptional(),
        'upstash-delay': z
          .string()
          .meta({ examples: ['50s', '1d10h30m', '10h', '1d'] })
          .exactOptional(),
        'upstash-not-before': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'upstash-label': z.string().exactOptional(),
        'upstash-flow-control-key': z.string().exactOptional(),
        'upstash-flow-control-value': z.string().exactOptional(),
        'upstash-deduplication-id': z.string().exactOptional(),
        'upstash-content-based-deduplication': z
          .enum(['true', 'false'])
          .default('false')
          .exactOptional(),
        'upstash-callback': z.string().exactOptional(),
        'upstash-callback-forward-*': z.string().exactOptional(),
        'upstash-callback-*': z.string().exactOptional(),
        'upstash-failure-callback': z.string().exactOptional(),
        'upstash-failure-callback-forward-*': z.string().exactOptional(),
        'upstash-failure-callback-*': z.string().exactOptional(),
        'upstash-redact-fields': z.string().exactOptional(),
      }),
    ),
    validator('json', z.object({})),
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
                z.xor([
                  PublishResponseSchema.meta({
                    description: 'Enqueued a message to a URL destination',
                  }),
                  z
                    .object({ messages: z.array(PublishToUrlGroupResponseSchema).exactOptional() })
                    .meta({
                      description:
                        'Enqueued to URL Group and created multiple messages for each endpoint the URL Group',
                    }),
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
    validator('param', z.object({ queueName: z.string(), destination: z.string() })),
    validator(
      'header',
      z.object({
        'content-type': z.string().exactOptional(),
        'upstash-forward-*': z.string().exactOptional(),
        'upstash-method': z
          .enum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE'])
          .default('POST')
          .exactOptional(),
        'upstash-timeout': z
          .string()
          .meta({ examples: ['5s', '2m', '1h', '1d1h30m'] })
          .exactOptional(),
        'upstash-retries': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'upstash-retry-delay': z.string().exactOptional(),
        'upstash-label': z.string().exactOptional(),
        'upstash-deduplication-id': z.string().exactOptional(),
        'upstash-content-based-deduplication': z
          .enum(['true', 'false'])
          .default('false')
          .exactOptional(),
        'upstash-callback': z.string().exactOptional(),
        'upstash-callback-forward-*': z.string().exactOptional(),
        'upstash-callback-*': z.string().exactOptional(),
        'upstash-failure-callback': z.string().exactOptional(),
        'upstash-failure-callback-forward-*': z.string().exactOptional(),
        'upstash-failure-callback-*': z.string().exactOptional(),
        'upstash-redact-fields': z.string().exactOptional(),
      }),
    ),
    validator('json', z.object({})),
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
          content: { 'application/json': { schema: resolver(z.array(PublishResponseSchema)) } },
        },
        '400': {
          description: 'Bad request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'json',
      z.array(
        z.object({
          destination: z
            .string()
            .meta({
              description:
                'Destination can either be a valid URL where the message gets sent to, or a URL Group name. \n- If the destination is a URL, make sure the URL is prefixed with a valid protocol (http:// or https://)\n- If the destination is a URL Group, a new message will be created for each endpoint in the group.\n\nNote that destination must be publicly accessible over the internet. If you are working with local endpoints, consider using QStash local development server or a public tunnel service.\n',
            }),
          body: z
            .string()
            .meta({ description: 'The raw request message passed to the endpoints as is' })
            .exactOptional(),
          headers: z
            .record(z.string(), z.string())
            .meta({
              description:
                'HTTP headers of the message. You can pass all the headers supported in the single publish API.',
            })
            .exactOptional(),
          queue: z
            .string()
            .meta({ description: 'Queue name to enqueue the message to if desired.' })
            .exactOptional(),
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
    validator('param', z.object({ messageId: z.string() })),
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
                z.object({
                  cancelled: z
                    .int()
                    .meta({ description: 'Number of messages cancelled. Always `1`.' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ messageId: z.string() })),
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
    validator('param', z.object({ messageId: z.string() })),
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
                z.object({
                  cancelled: z
                    .int()
                    .meta({
                      description:
                        'When cancelling by `messageIds`, the number of messages cancelled.\n\nFor filter-based cancels, the number of in-progress messages that matched the filters when the request was accepted.\n',
                    })
                    .exactOptional(),
                  actionId: z
                    .string()
                    .meta({
                      description:
                        'The ID of the bulk action. Only returned for filter-based cancels with `async=true`.',
                    })
                    .exactOptional(),
                }),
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
      z.object({
        messageIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        topicName: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        queueName: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        url: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        host: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        path: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        label: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        flowControlKey: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        fromDate: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        toDate: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        scheduleId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        callerIp: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        callerIP: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        async: z.stringbool().default(false).exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
                z.object({
                  bulkActions: z.array(BulkActionSchema).exactOptional(),
                  cursor: z
                    .string()
                    .meta({
                      description:
                        'A cursor which you can use in subsequent requests to paginate through all bulk actions.\nIf no cursor is returned, you have reached the end of the bulk actions.\n',
                    })
                    .exactOptional(),
                }),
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
      z.object({
        cursor: z.string().exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
        state: z.enum(['IN_PROGRESS', 'FINISHED']).exactOptional(),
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
    validator('param', z.object({ actionId: z.string() })),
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
          content: { 'application/json': { schema: resolver(z.array(QueueSchema)) } },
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
      z.object({
        queueName: z.string().meta({ description: 'The name of the queue' }),
        parallelism: z
          .int()
          .min(1)
          .default(1)
          .meta({
            description:
              'The number of parallel consumers consuming from the queue. Must be greater than 0.\n',
          }),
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
    validator('param', z.object({ queueName: z.string() })),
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
    validator('param', z.object({ queueName: z.string() })),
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
    validator('param', z.object({ queueName: z.string() })),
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
    validator('param', z.object({ queueName: z.string() })),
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
                z.object({
                  scheduleId: z
                    .string()
                    .meta({ description: 'Unique identifier for the schedule' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ destination: z.string() })),
    validator(
      'header',
      z.object({
        'upstash-cron': z
          .string()
          .meta({ examples: ['*/5 * * * *', 'CRON_TZ=America/New_York */5 * * * *'] }),
        'upstash-schedule-id': z.string().exactOptional(),
        'content-type': z.string().exactOptional(),
        'upstash-method': z
          .enum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE'])
          .default('POST')
          .exactOptional(),
        'upstash-timeout': z
          .string()
          .meta({ examples: ['5s', '2m', '1h'] })
          .exactOptional(),
        'upstash-retries': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'upstash-retry-delay': z.string().exactOptional(),
        'upstash-delay': z
          .string()
          .meta({ examples: ['50s', '1d10m', '10h', '1d'] })
          .exactOptional(),
        'upstash-forward-*': z.string().exactOptional(),
        'upstash-callback': z.string().exactOptional(),
        'upstash-callback-forward-*': z.string().exactOptional(),
        'upstash-callback-*': z.string().exactOptional(),
        'upstash-failure-callback': z.string().exactOptional(),
        'upstash-failure-callback-forward-*': z.string().exactOptional(),
        'upstash-failure-callback-*': z.string().exactOptional(),
        'upstash-redact-fields': z.string().exactOptional(),
        'upstash-label': z.string().exactOptional(),
      }),
    ),
    validator('json', z.object({})),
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
          content: { 'application/json': { schema: resolver(z.array(ScheduleSchema)) } },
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
    validator('param', z.object({ scheduleId: z.string() })),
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
    validator('param', z.object({ scheduleId: z.string() })),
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
    validator('param', z.object({ scheduleId: z.string() })),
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
    validator('param', z.object({ scheduleId: z.string() })),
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
          content: { 'application/json': { schema: resolver(z.array(URLGroupSchema)) } },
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
    validator('param', z.object({ urlGroupName: z.string() })),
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
    validator('param', z.object({ urlGroupName: z.string() })),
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
    validator('param', z.object({ urlGroupName: z.string() })),
    validator(
      'json',
      z.object({
        endpoints: z.array(
          z.object({
            url: z.string().meta({ description: 'The URL of the endpoint' }),
            name: z
              .string()
              .meta({ description: 'Optional name for the endpoint' })
              .exactOptional(),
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
    validator('param', z.object({ urlGroupName: z.string() })),
    validator(
      'json',
      z.object({
        endpoints: z
          .array(EndpointSchema)
          .meta({
            description:
              'Then list of endpoints to remove from URL Group. Either name or url must be provided.',
          }),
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
                z.object({
                  cursor: z
                    .string()
                    .meta({
                      description:
                        'A cursor which you can use in subsequent requests to paginate through all messages. \nIf no cursor is returned, you have reached the end of the messages.\n',
                    })
                    .exactOptional(),
                  messages: z.array(DLQMessageSchema).exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        cursor: z.string().exactOptional(),
        messageId: z.string().exactOptional(),
        url: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        topicName: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        scheduleId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        queueName: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        fromDate: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        toDate: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        responseStatus: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        callerIp: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        label: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(100),
          )
          .default(100)
          .exactOptional(),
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
                z.object({
                  cursor: z
                    .string()
                    .meta({
                      description:
                        'A cursor which you can use in subsequent requests to paginate through all messages. \nIf no cursor is returned, you have reached the end of the messages.\n',
                    })
                    .exactOptional(),
                  deleted: z
                    .int()
                    .meta({ description: 'The number of messages that were deleted.' })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        dlqIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
        messageId: z.string().exactOptional(),
        url: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        topicName: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        scheduleId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        queueName: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        fromDate: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        toDate: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        responseStatus: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        callerIp: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        label: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        flowControlKey: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(100),
          )
          .default(100)
          .exactOptional(),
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
    validator('param', z.object({ dlqId: z.string() })),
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
    validator('param', z.object({ dlqId: z.string() })),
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
    validator('param', z.object({ dlqId: z.string() })),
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
                z.object({
                  cursor: z
                    .string()
                    .meta({
                      description:
                        'A cursor which you can use in subsequent requests to paginate through all messages. \nIf no cursor is returned, you have reached the end of the messages.\n',
                    })
                    .exactOptional(),
                  responses: z.array(PublishResponseSchema).exactOptional(),
                }),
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
      z.object({
        dlqIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        messageId: z.string().exactOptional(),
        url: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        topicName: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        scheduleId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        queueName: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        fromDate: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        toDate: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        responseStatus: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        callerIp: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        label: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        flowControlKey: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(z.array(FlowControlKeySchema)) } },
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
    validator('param', z.object({ flowControlKey: z.string() })),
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
    validator('param', z.object({ flowControlKey: z.string() })),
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
    validator('param', z.object({ flowControlKey: z.string() })),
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
    validator('param', z.object({ flowControlKey: z.string() })),
    validator(
      'query',
      z.object({
        parallelism: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        rate: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        period: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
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
    validator('param', z.object({ flowControlKey: z.string() })),
    validator(
      'query',
      z.object({
        parallelism: z.stringbool().default(false).exactOptional(),
        rate: z.stringbool().default(false).exactOptional(),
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
    validator('param', z.object({ flowControlKey: z.string() })),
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
                z.object({
                  parallelismMax: z
                    .int()
                    .meta({ description: 'The configured maximum global parallelism' })
                    .exactOptional(),
                  parallelismCount: z
                    .int()
                    .meta({
                      description: 'The current number of messages running globally in parallel',
                    })
                    .exactOptional(),
                }),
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
                z.object({
                  cursor: z
                    .string()
                    .meta({
                      description:
                        'A cursor which you can use in subsequent requests to paginate through all logs. \nIf no cursor is returned, you have reached the end of the logs.\n',
                    })
                    .exactOptional(),
                  logs: z.array(LogEntrySchema).exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        cursor: z.string().exactOptional(),
        messageId: z.string().exactOptional(),
        state: z
          .enum([
            'CREATED',
            'ACTIVE',
            'RETRY',
            'ERROR',
            'IN_PROGRESS',
            'DELIVERED',
            'CANCEL_REQUESTED',
            'CANCELLED',
          ])
          .exactOptional(),
        url: z.string().exactOptional(),
        topicName: z.string().exactOptional(),
        scheduleId: z.string().exactOptional(),
        queueName: z.string().exactOptional(),
        fromDate: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        toDate: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(100),
          )
          .default(100)
          .exactOptional(),
        label: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
