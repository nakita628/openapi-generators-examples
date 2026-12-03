import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const QueueMessageSchema = Schema.Struct({
  contentType: Schema.optionalKey(
    Schema.String.annotate({ description: 'Content-type of data associated with QueueMessage.' }),
  ),
  createDate: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Date that message was received by system.' }),
  ),
  data: Schema.optionalKey(
    Schema.String.annotate({ description: 'Embedded JSON to be sent with Queue Message.' }),
  ),
  href: Schema.optionalKey(
    Schema.String.annotate({
      description: 'URL of data associated with Queue Message (if not embedded JSON)',
    }),
  ),
  messageId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'UUID of Message Data associated with this Queue Message',
    }),
  ),
  queueMessageId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'UUID of Queue Message in local region.',
    }),
  ),
  queueName: Schema.String.annotate({ description: 'Name of Queue for message.' }),
  receivingRegion: Schema.optionalKey(
    Schema.String.annotate({ description: 'Regions to which message will be sent' }),
  ),
  sendingRegion: Schema.optionalKey(
    Schema.String.annotate({ description: 'Region from which was sent' }),
  ),
}).annotate({ description: 'A Queue Message' })

export type QueueMessage = Schema.Schema.Type<typeof QueueMessageSchema>

export const QueueSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'Name of queue, must be unique.' }),
}).annotate({ description: 'Specifies the configuration for a Queue.' })

export type Queue = Schema.Schema.Type<typeof QueueSchema>

export const ApiResponseSchema = Schema.Struct({
  count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Count of Queues or QueueMessages returned by the call.',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Informative message intended for client.' }),
  ),
  queueMessages: Schema.optionalKey(
    Schema.Array(QueueMessageSchema).annotate({
      description: 'Queues Messages returned by the call, or empty if not applicable.',
    }),
  ),
  queues: Schema.optionalKey(
    Schema.Array(QueueSchema).annotate({
      description: 'Queues returned but the call, or empty if not applicable.',
    }),
  ),
}).annotate({ description: 'Response returned by most Queue API calls.' })

export type ApiResponse = Schema.Schema.Type<typeof ApiResponseSchema>

export const getQueuesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ApiResponseSchema),
})

export const postQueuesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ApiResponseSchema),
})

export const deleteQueuesQueueNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ queueName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      confirm: Schema.String.check(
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
  response: Schema.toStandardSchemaV1(ApiResponseSchema),
})

export const getQueuesQueueNameConfigHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ queueName: Schema.String })),
  response: Schema.toStandardSchemaV1(ApiResponseSchema),
})

export const putQueuesQueueNameConfigHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ queueName: Schema.String })),
  response: Schema.toStandardSchemaV1(ApiResponseSchema),
})

export const getQueuesQueueNameDataQueueMessageIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ queueName: Schema.String, queueMessageId: Schema.String }),
  ),
})

export const getQueuesQueueNameMessagesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ queueName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiResponseSchema),
})

export const postQueuesQueueNameMessagesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ queueName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      regions: Schema.optionalKey(Schema.String),
      delay: Schema.optionalKey(Schema.String),
      expiration: Schema.optionalKey(Schema.String),
      contentType: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiResponseSchema),
})

export const deleteQueuesQueueNameMessagesQueueMessageIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ queueName: Schema.String, queueMessageId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(ApiResponseSchema),
})

export const getStatusHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})
