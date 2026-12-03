import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
                toStandardSchemaV1(
                  Type.Union([
                    PublishResponseSchema,
                    Type.Object(
                      { messages: Type.Optional(Type.Array(PublishToUrlGroupResponseSchema)) },
                      {
                        description:
                          'Published to URL Group and created multiple messages for each endpoint the URL Group',
                      },
                    ),
                  ]),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad request',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ destination: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(Type.String()),
          'upstash-forward-*': Type.Optional(Type.String()),
          'upstash-method': Type.Optional(
            Type.Union(
              [
                Type.Literal('GET'),
                Type.Literal('POST'),
                Type.Literal('PUT'),
                Type.Literal('PATCH'),
                Type.Literal('DELETE'),
              ],
              { default: 'POST' },
            ),
          ),
          'upstash-timeout': Type.Optional(
            Type.String({ examples: ['5s', '2m', '1h', '1d1h30m'] }),
          ),
          'upstash-retries': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'upstash-retry-delay': Type.Optional(Type.String()),
          'upstash-delay': Type.Optional(
            Type.String({ examples: ['50s', '1d10h30m', '10h', '1d'] }),
          ),
          'upstash-not-before': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'upstash-label': Type.Optional(Type.String()),
          'upstash-flow-control-key': Type.Optional(Type.String()),
          'upstash-flow-control-value': Type.Optional(Type.String()),
          'upstash-deduplication-id': Type.Optional(Type.String()),
          'upstash-content-based-deduplication': Type.Optional(
            Type.Union([Type.Literal('true'), Type.Literal('false')], { default: 'false' }),
          ),
          'upstash-callback': Type.Optional(Type.String()),
          'upstash-callback-forward-*': Type.Optional(Type.String()),
          'upstash-callback-*': Type.Optional(Type.String()),
          'upstash-failure-callback': Type.Optional(Type.String()),
          'upstash-failure-callback-forward-*': Type.Optional(Type.String()),
          'upstash-failure-callback-*': Type.Optional(Type.String()),
          'upstash-redact-fields': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Object({}))),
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
                toStandardSchemaV1(
                  Type.Union([
                    PublishResponseSchema,
                    Type.Object(
                      { messages: Type.Optional(Type.Array(PublishToUrlGroupResponseSchema)) },
                      {
                        description:
                          'Enqueued to URL Group and created multiple messages for each endpoint the URL Group',
                      },
                    ),
                  ]),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad request',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '404': {
          description: 'Queue not found',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ queueName: Type.String(), destination: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(Type.String()),
          'upstash-forward-*': Type.Optional(Type.String()),
          'upstash-method': Type.Optional(
            Type.Union(
              [
                Type.Literal('GET'),
                Type.Literal('POST'),
                Type.Literal('PUT'),
                Type.Literal('PATCH'),
                Type.Literal('DELETE'),
              ],
              { default: 'POST' },
            ),
          ),
          'upstash-timeout': Type.Optional(
            Type.String({ examples: ['5s', '2m', '1h', '1d1h30m'] }),
          ),
          'upstash-retries': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'upstash-retry-delay': Type.Optional(Type.String()),
          'upstash-label': Type.Optional(Type.String()),
          'upstash-deduplication-id': Type.Optional(Type.String()),
          'upstash-content-based-deduplication': Type.Optional(
            Type.Union([Type.Literal('true'), Type.Literal('false')], { default: 'false' }),
          ),
          'upstash-callback': Type.Optional(Type.String()),
          'upstash-callback-forward-*': Type.Optional(Type.String()),
          'upstash-callback-*': Type.Optional(Type.String()),
          'upstash-failure-callback': Type.Optional(Type.String()),
          'upstash-failure-callback-forward-*': Type.Optional(Type.String()),
          'upstash-failure-callback-*': Type.Optional(Type.String()),
          'upstash-redact-fields': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Object({}))),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(PublishResponseSchema))),
            },
          },
        },
        '400': {
          description: 'Bad request',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Array(
          Type.Object({
            destination: Type.String({
              description:
                'Destination can either be a valid URL where the message gets sent to, or a URL Group name. \n- If the destination is a URL, make sure the URL is prefixed with a valid protocol (http:// or https://)\n- If the destination is a URL Group, a new message will be created for each endpoint in the group.\n\nNote that destination must be publicly accessible over the internet. If you are working with local endpoints, consider using QStash local development server or a public tunnel service.\n',
            }),
            body: Type.Optional(
              Type.String({ description: 'The raw request message passed to the endpoints as is' }),
            ),
            headers: Type.Optional(
              Type.Record(Type.String(), Type.String(), {
                description:
                  'HTTP headers of the message. You can pass all the headers supported in the single publish API.',
              }),
            ),
            queue: Type.Optional(
              Type.String({ description: 'Queue name to enqueue the message to if desired.' }),
            ),
          }),
        ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(MessageSchema)) } },
        },
        '404': {
          description: 'Message not found',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ messageId: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    cancelled: Type.Optional(
                      Type.Integer({ description: 'Number of messages cancelled. Always `1`.' }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Message not found',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ messageId: Type.String() }))),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '404': {
          description: 'Message not found, or the message is not waiting for a delay or a retry.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ messageId: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    cancelled: Type.Optional(
                      Type.Integer({
                        description:
                          'When cancelling by `messageIds`, the number of messages cancelled.\n\nFor filter-based cancels, the number of in-progress messages that matched the filters when the request was accepted.\n',
                      }),
                    ),
                    actionId: Type.Optional(
                      Type.String({
                        description:
                          'The ID of the bulk action. Only returned for filter-based cancels with `async=true`.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad request',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '412': {
          description:
            'Too many bulk actions are in progress. Up to 1000 bulk actions can be in progress at the same time.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '429': {
          description:
            'The bulk action did not finish within one minute. It keeps running in the background and can be tracked via `GET /v2/bulkActions`.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          messageIds: Type.Optional(Type.Array(Type.String())),
          topicName: Type.Optional(Type.Array(Type.String())),
          queueName: Type.Optional(Type.Array(Type.String())),
          url: Type.Optional(Type.Array(Type.String())),
          host: Type.Optional(Type.Array(Type.String())),
          path: Type.Optional(Type.Array(Type.String())),
          label: Type.Optional(Type.Array(Type.String())),
          flowControlKey: Type.Optional(Type.Array(Type.String())),
          fromDate: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          toDate: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          scheduleId: Type.Optional(Type.Array(Type.String())),
          callerIp: Type.Optional(Type.Array(Type.String())),
          callerIP: Type.Optional(Type.Array(Type.String())),
          async: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          count: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    bulkActions: Type.Optional(Type.Array(BulkActionSchema)),
                    cursor: Type.Optional(
                      Type.String({
                        description:
                          'A cursor which you can use in subsequent requests to paginate through all bulk actions.\nIf no cursor is returned, you have reached the end of the bulk actions.\n',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid `count`, `cursor` or `state`',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          cursor: Type.Optional(Type.String()),
          count: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          state: Type.Optional(Type.Union([Type.Literal('IN_PROGRESS'), Type.Literal('FINISHED')])),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BulkActionSchema)) },
          },
        },
        '404': {
          description: 'Bulk action not found',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ actionId: Type.String() }))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(QueueSchema))) },
          },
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '412': {
          description:
            'Either exceeded the maximum number of queues allowed or the maximum parallelism per queue.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          queueName: Type.String({ description: 'The name of the queue' }),
          parallelism: Type.Optional(
            Type.Integer({
              minimum: 1,
              description:
                'The number of parallel consumers consuming from the queue. Must be greater than 0.\n',
              default: 1,
            }),
          ),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(QueueSchema)) } },
        },
        '400': {
          description:
            'Queue name is invalid. Queue names can only contain alphanumeric characters, hyphens, periods, and underscores.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '404': {
          description: 'Queue not found',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ queueName: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ queueName: Type.String() }))),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ queueName: Type.String() }))),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ queueName: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    scheduleId: Type.Optional(
                      Type.String({ description: 'Unique identifier for the schedule' }),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '412': {
          description: 'Exceeded the maximum number of schedules allowed.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ destination: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'upstash-cron': Type.String({
            examples: ['*/5 * * * *', 'CRON_TZ=America/New_York */5 * * * *'],
          }),
          'upstash-schedule-id': Type.Optional(Type.String()),
          'content-type': Type.Optional(Type.String()),
          'upstash-method': Type.Optional(
            Type.Union(
              [
                Type.Literal('GET'),
                Type.Literal('POST'),
                Type.Literal('PUT'),
                Type.Literal('PATCH'),
                Type.Literal('DELETE'),
              ],
              { default: 'POST' },
            ),
          ),
          'upstash-timeout': Type.Optional(Type.String({ examples: ['5s', '2m', '1h'] })),
          'upstash-retries': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'upstash-retry-delay': Type.Optional(Type.String()),
          'upstash-delay': Type.Optional(Type.String({ examples: ['50s', '1d10m', '10h', '1d'] })),
          'upstash-forward-*': Type.Optional(Type.String()),
          'upstash-callback': Type.Optional(Type.String()),
          'upstash-callback-forward-*': Type.Optional(Type.String()),
          'upstash-callback-*': Type.Optional(Type.String()),
          'upstash-failure-callback': Type.Optional(Type.String()),
          'upstash-failure-callback-forward-*': Type.Optional(Type.String()),
          'upstash-failure-callback-*': Type.Optional(Type.String()),
          'upstash-redact-fields': Type.Optional(Type.String()),
          'upstash-label': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Object({}))),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ScheduleSchema))),
            },
          },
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ScheduleSchema)) } },
        },
        '404': {
          description: 'Schedule not found',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ scheduleId: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ scheduleId: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ scheduleId: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ scheduleId: Type.String() }))),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(URLGroupSchema))),
            },
          },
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(URLGroupSchema)) } },
        },
        '404': {
          description: 'URL Group not found',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ urlGroupName: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ urlGroupName: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ urlGroupName: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          endpoints: Type.Array(
            Type.Object({
              url: Type.String({ description: 'The URL of the endpoint' }),
              name: Type.Optional(Type.String({ description: 'Optional name for the endpoint' })),
            }),
          ),
        }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ urlGroupName: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          endpoints: Type.Array(EndpointSchema, {
            description:
              'Then list of endpoints to remove from URL Group. Either name or url must be provided.',
          }),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    cursor: Type.Optional(
                      Type.String({
                        description:
                          'A cursor which you can use in subsequent requests to paginate through all messages. \nIf no cursor is returned, you have reached the end of the messages.\n',
                      }),
                    ),
                    messages: Type.Optional(Type.Array(DLQMessageSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          cursor: Type.Optional(Type.String()),
          messageId: Type.Optional(Type.String()),
          url: Type.Optional(Type.Array(Type.String())),
          topicName: Type.Optional(Type.Array(Type.String())),
          scheduleId: Type.Optional(Type.Array(Type.String())),
          queueName: Type.Optional(Type.Array(Type.String())),
          fromDate: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          toDate: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          responseStatus: Type.Optional(
            Type.Array(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          ),
          callerIp: Type.Optional(Type.Array(Type.String())),
          label: Type.Optional(Type.Array(Type.String())),
          count: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    cursor: Type.Optional(
                      Type.String({
                        description:
                          'A cursor which you can use in subsequent requests to paginate through all messages. \nIf no cursor is returned, you have reached the end of the messages.\n',
                      }),
                    ),
                    deleted: Type.Optional(
                      Type.Integer({ description: 'The number of messages that were deleted.' }),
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
      toStandardSchemaV1(
        Type.Object({
          dlqIds: Type.Optional(Type.Array(Type.String())),
          cursor: Type.Optional(Type.String()),
          messageId: Type.Optional(Type.String()),
          url: Type.Optional(Type.Array(Type.String())),
          topicName: Type.Optional(Type.Array(Type.String())),
          scheduleId: Type.Optional(Type.Array(Type.String())),
          queueName: Type.Optional(Type.Array(Type.String())),
          fromDate: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          toDate: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          responseStatus: Type.Optional(
            Type.Array(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          ),
          callerIp: Type.Optional(Type.Array(Type.String())),
          label: Type.Optional(Type.Array(Type.String())),
          flowControlKey: Type.Optional(Type.Array(Type.String())),
          count: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DLQMessageSchema)) },
          },
        },
        '404': {
          description:
            'If the message is not found in the DLQ, (either is has been removed by you, or automatically), the endpoint returns a 404 status code.\n',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ dlqId: Type.String() }))),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ dlqId: Type.String() }))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PublishResponseSchema)) },
          },
        },
        '404': {
          description:
            'If the message is not found in the DLQ, (either is has been removed by you, or automatically), the endpoint returns a 404 status code.\n',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ dlqId: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    cursor: Type.Optional(
                      Type.String({
                        description:
                          'A cursor which you can use in subsequent requests to paginate through all messages. \nIf no cursor is returned, you have reached the end of the messages.\n',
                      }),
                    ),
                    responses: Type.Optional(Type.Array(PublishResponseSchema)),
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Some messages were not found in the DLQ',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          dlqIds: Type.Optional(Type.Array(Type.String())),
          messageId: Type.Optional(Type.String()),
          url: Type.Optional(Type.Array(Type.String())),
          topicName: Type.Optional(Type.Array(Type.String())),
          scheduleId: Type.Optional(Type.Array(Type.String())),
          queueName: Type.Optional(Type.Array(Type.String())),
          fromDate: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          toDate: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          responseStatus: Type.Optional(
            Type.Array(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          ),
          callerIp: Type.Optional(Type.Array(Type.String())),
          label: Type.Optional(Type.Array(Type.String())),
          flowControlKey: Type.Optional(Type.Array(Type.String())),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(FlowControlKeySchema))),
            },
          },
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlowControlKeySchema)) },
          },
        },
        '404': {
          description: 'Flow Control key not found',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ flowControlKey: Type.String() }))),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ flowControlKey: Type.String() }))),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ flowControlKey: Type.String() }))),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ flowControlKey: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          parallelism: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          rate: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          period: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ flowControlKey: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          parallelism: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          rate: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '500': {
          description: 'Internal server error. Returned when an unexpected error occurs.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ flowControlKey: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    parallelismMax: Type.Optional(
                      Type.Integer({ description: 'The configured maximum global parallelism' }),
                    ),
                    parallelismCount: Type.Optional(
                      Type.Integer({
                        description: 'The current number of messages running globally in parallel',
                      }),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SigningKeysSchema)) },
          },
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SigningKeysSchema)) },
          },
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
                toStandardSchemaV1(
                  Type.Object({
                    cursor: Type.Optional(
                      Type.String({
                        description:
                          'A cursor which you can use in subsequent requests to paginate through all logs. \nIf no cursor is returned, you have reached the end of the logs.\n',
                      }),
                    ),
                    logs: Type.Optional(Type.Array(LogEntrySchema)),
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
      toStandardSchemaV1(
        Type.Object({
          cursor: Type.Optional(Type.String()),
          messageId: Type.Optional(Type.String()),
          state: Type.Optional(
            Type.Union([
              Type.Literal('CREATED'),
              Type.Literal('ACTIVE'),
              Type.Literal('RETRY'),
              Type.Literal('ERROR'),
              Type.Literal('IN_PROGRESS'),
              Type.Literal('DELIVERED'),
              Type.Literal('CANCEL_REQUESTED'),
              Type.Literal('CANCELLED'),
            ]),
          ),
          url: Type.Optional(Type.String()),
          topicName: Type.Optional(Type.String()),
          scheduleId: Type.Optional(Type.String()),
          queueName: Type.Optional(Type.String()),
          fromDate: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          toDate: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          count: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          label: Type.Optional(Type.Array(Type.String())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
