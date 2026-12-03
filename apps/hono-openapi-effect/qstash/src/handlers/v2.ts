import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    PublishResponseSchema.annotate({
                      description: 'Published to a URL destination',
                    }),
                    Schema.Struct({
                      messages: Schema.optionalKey(Schema.Array(PublishToUrlGroupResponseSchema)),
                    }).annotate({
                      description:
                        'Published to URL Group and created multiple messages for each endpoint the URL Group',
                    }),
                  ]),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ destination: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.optionalKey(Schema.String),
          'upstash-forward-*': Schema.optionalKey(Schema.String),
          'upstash-method': Schema.Literals(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('POST')),
          ),
          'upstash-timeout': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['5s', '2m', '1h', '1d1h30m'] }),
          ),
          'upstash-retries': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          'upstash-retry-delay': Schema.optionalKey(Schema.String),
          'upstash-delay': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['50s', '1d10h30m', '10h', '1d'] }),
          ),
          'upstash-not-before': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          'upstash-label': Schema.optionalKey(Schema.String),
          'upstash-flow-control-key': Schema.optionalKey(Schema.String),
          'upstash-flow-control-value': Schema.optionalKey(Schema.String),
          'upstash-deduplication-id': Schema.optionalKey(Schema.String),
          'upstash-content-based-deduplication': Schema.Literals(['true', 'false']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('false')),
          ),
          'upstash-callback': Schema.optionalKey(Schema.String),
          'upstash-callback-forward-*': Schema.optionalKey(Schema.String),
          'upstash-callback-*': Schema.optionalKey(Schema.String),
          'upstash-failure-callback': Schema.optionalKey(Schema.String),
          'upstash-failure-callback-forward-*': Schema.optionalKey(Schema.String),
          'upstash-failure-callback-*': Schema.optionalKey(Schema.String),
          'upstash-redact-fields': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    PublishResponseSchema.annotate({
                      description: 'Enqueued a message to a URL destination',
                    }),
                    Schema.Struct({
                      messages: Schema.optionalKey(Schema.Array(PublishToUrlGroupResponseSchema)),
                    }).annotate({
                      description:
                        'Enqueued to URL Group and created multiple messages for each endpoint the URL Group',
                    }),
                  ]),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'Queue not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ queueName: Schema.String, destination: Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.optionalKey(Schema.String),
          'upstash-forward-*': Schema.optionalKey(Schema.String),
          'upstash-method': Schema.Literals(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('POST')),
          ),
          'upstash-timeout': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['5s', '2m', '1h', '1d1h30m'] }),
          ),
          'upstash-retries': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          'upstash-retry-delay': Schema.optionalKey(Schema.String),
          'upstash-label': Schema.optionalKey(Schema.String),
          'upstash-deduplication-id': Schema.optionalKey(Schema.String),
          'upstash-content-based-deduplication': Schema.Literals(['true', 'false']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('false')),
          ),
          'upstash-callback': Schema.optionalKey(Schema.String),
          'upstash-callback-forward-*': Schema.optionalKey(Schema.String),
          'upstash-callback-*': Schema.optionalKey(Schema.String),
          'upstash-failure-callback': Schema.optionalKey(Schema.String),
          'upstash-failure-callback-forward-*': Schema.optionalKey(Schema.String),
          'upstash-failure-callback-*': Schema.optionalKey(Schema.String),
          'upstash-redact-fields': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PublishResponseSchema))),
            },
          },
        },
        '400': {
          description: 'Bad request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            destination: Schema.String.annotate({
              description:
                'Destination can either be a valid URL where the message gets sent to, or a URL Group name. \n- If the destination is a URL, make sure the URL is prefixed with a valid protocol (http:// or https://)\n- If the destination is a URL Group, a new message will be created for each endpoint in the group.\n\nNote that destination must be publicly accessible over the internet. If you are working with local endpoints, consider using QStash local development server or a public tunnel service.\n',
            }),
            body: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The raw request message passed to the endpoints as is',
              }),
            ),
            headers: Schema.optionalKey(
              Schema.Record(Schema.String, Schema.String).annotate({
                description:
                  'HTTP headers of the message. You can pass all the headers supported in the single publish API.',
              }),
            ),
            queue: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Queue name to enqueue the message to if desired.',
              }),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(MessageSchema)) },
          },
        },
        '404': {
          description: 'Message not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ messageId: Schema.String }))),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    cancelled: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Number of messages cancelled. Always `1`.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Message not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ messageId: Schema.String }))),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'Message not found, or the message is not waiting for a delay or a retry.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ messageId: Schema.String }))),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    cancelled: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description:
                          'When cancelling by `messageIds`, the number of messages cancelled.\n\nFor filter-based cancels, the number of in-progress messages that matched the filters when the request was accepted.\n',
                      }),
                    ),
                    actionId: Schema.optionalKey(
                      Schema.String.annotate({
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '412': {
          description:
            'Too many bulk actions are in progress. Up to 1000 bulk actions can be in progress at the same time.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '429': {
          description:
            'The bulk action did not finish within one minute. It keeps running in the background and can be tracked via `GET /v2/bulkActions`.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          messageIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          topicName: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          queueName: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          url: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          host: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          path: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          label: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          flowControlKey: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          fromDate: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          toDate: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          scheduleId: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          callerIp: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          callerIP: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          async: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          count: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    bulkActions: Schema.optionalKey(Schema.Array(BulkActionSchema)),
                    cursor: Schema.optionalKey(
                      Schema.String.annotate({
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          state: Schema.optionalKey(Schema.Literals(['IN_PROGRESS', 'FINISHED'])),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BulkActionSchema)) },
          },
        },
        '404': {
          description: 'Bulk action not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ actionId: Schema.String }))),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(QueueSchema))),
            },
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '412': {
          description:
            'Either exceeded the maximum number of queues allowed or the maximum parallelism per queue.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          queueName: Schema.String.annotate({ description: 'The name of the queue' }),
          parallelism: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({
              description:
                'The number of parallel consumers consuming from the queue. Must be greater than 0.\n',
            }),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(QueueSchema)) },
          },
        },
        '400': {
          description:
            'Queue name is invalid. Queue names can only contain alphanumeric characters, hyphens, periods, and underscores.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'Queue not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ queueName: Schema.String }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ queueName: Schema.String }))),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ queueName: Schema.String }))),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ queueName: Schema.String }))),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    scheduleId: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Unique identifier for the schedule' }),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '412': {
          description: 'Exceeded the maximum number of schedules allowed.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ destination: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'upstash-cron': Schema.String.annotate({
            jsonSchemaExamples: ['*/5 * * * *', 'CRON_TZ=America/New_York */5 * * * *'],
          }),
          'upstash-schedule-id': Schema.optionalKey(Schema.String),
          'content-type': Schema.optionalKey(Schema.String),
          'upstash-method': Schema.Literals(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('POST')),
          ),
          'upstash-timeout': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['5s', '2m', '1h'] }),
          ),
          'upstash-retries': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          'upstash-retry-delay': Schema.optionalKey(Schema.String),
          'upstash-delay': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['50s', '1d10m', '10h', '1d'] }),
          ),
          'upstash-forward-*': Schema.optionalKey(Schema.String),
          'upstash-callback': Schema.optionalKey(Schema.String),
          'upstash-callback-forward-*': Schema.optionalKey(Schema.String),
          'upstash-callback-*': Schema.optionalKey(Schema.String),
          'upstash-failure-callback': Schema.optionalKey(Schema.String),
          'upstash-failure-callback-forward-*': Schema.optionalKey(Schema.String),
          'upstash-failure-callback-*': Schema.optionalKey(Schema.String),
          'upstash-redact-fields': Schema.optionalKey(Schema.String),
          'upstash-label': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ScheduleSchema))),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ScheduleSchema)) },
          },
        },
        '404': {
          description: 'Schedule not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ scheduleId: Schema.String }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ scheduleId: Schema.String }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ scheduleId: Schema.String }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ scheduleId: Schema.String }))),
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(URLGroupSchema))),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(URLGroupSchema)) },
          },
        },
        '404': {
          description: 'URL Group not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ urlGroupName: Schema.String }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ urlGroupName: Schema.String }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ urlGroupName: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          endpoints: Schema.Array(
            Schema.Struct({
              url: Schema.String.annotate({ description: 'The URL of the endpoint' }),
              name: Schema.optionalKey(
                Schema.String.annotate({ description: 'Optional name for the endpoint' }),
              ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ urlGroupName: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          endpoints: Schema.Array(EndpointSchema).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    cursor: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'A cursor which you can use in subsequent requests to paginate through all messages. \nIf no cursor is returned, you have reached the end of the messages.\n',
                      }),
                    ),
                    messages: Schema.optionalKey(Schema.Array(DLQMessageSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          messageId: Schema.optionalKey(Schema.String),
          url: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          topicName: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          scheduleId: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          queueName: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          fromDate: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          toDate: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          responseStatus: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
              ),
            ),
          ),
          callerIp: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          label: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(100))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    cursor: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'A cursor which you can use in subsequent requests to paginate through all messages. \nIf no cursor is returned, you have reached the end of the messages.\n',
                      }),
                    ),
                    deleted: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The number of messages that were deleted.',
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
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dlqIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          cursor: Schema.optionalKey(Schema.String),
          messageId: Schema.optionalKey(Schema.String),
          url: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          topicName: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          scheduleId: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          queueName: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          fromDate: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          toDate: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          responseStatus: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
              ),
            ),
          ),
          callerIp: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          label: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          flowControlKey: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(100))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DLQMessageSchema)) },
          },
        },
        '404': {
          description:
            'If the message is not found in the DLQ, (either is has been removed by you, or automatically), the endpoint returns a 404 status code.\n',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ dlqId: Schema.String }))),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ dlqId: Schema.String }))),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublishResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'If the message is not found in the DLQ, (either is has been removed by you, or automatically), the endpoint returns a 404 status code.\n',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ dlqId: Schema.String }))),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    cursor: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'A cursor which you can use in subsequent requests to paginate through all messages. \nIf no cursor is returned, you have reached the end of the messages.\n',
                      }),
                    ),
                    responses: Schema.optionalKey(Schema.Array(PublishResponseSchema)),
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Some messages were not found in the DLQ',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dlqIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          messageId: Schema.optionalKey(Schema.String),
          url: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          topicName: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          scheduleId: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          queueName: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          fromDate: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          toDate: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          responseStatus: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
              ),
            ),
          ),
          callerIp: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          label: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          flowControlKey: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(FlowControlKeySchema))),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FlowControlKeySchema)),
            },
          },
        },
        '404': {
          description: 'Flow Control key not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ flowControlKey: Schema.String }))),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ flowControlKey: Schema.String }))),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ flowControlKey: Schema.String }))),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ flowControlKey: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parallelism: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          rate: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          period: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ flowControlKey: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parallelism: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          rate: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '500': {
          description: 'Internal server error. Returned when an unexpected error occurs.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ flowControlKey: Schema.String }))),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    parallelismMax: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The configured maximum global parallelism',
                      }),
                    ),
                    parallelismCount: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SigningKeysSchema)) },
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SigningKeysSchema)) },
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    cursor: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'A cursor which you can use in subsequent requests to paginate through all logs. \nIf no cursor is returned, you have reached the end of the logs.\n',
                      }),
                    ),
                    logs: Schema.optionalKey(Schema.Array(LogEntrySchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          messageId: Schema.optionalKey(Schema.String),
          state: Schema.optionalKey(
            Schema.Literals([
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
          url: Schema.optionalKey(Schema.String),
          topicName: Schema.optionalKey(Schema.String),
          scheduleId: Schema.optionalKey(Schema.String),
          queueName: Schema.optionalKey(Schema.String),
          fromDate: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          toDate: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(100))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          label: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
