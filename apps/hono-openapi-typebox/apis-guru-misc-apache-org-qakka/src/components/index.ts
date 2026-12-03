import { Type, type Static } from 'typebox'

export const QueueMessageSchema = Type.Object(
  {
    contentType: Type.Optional(
      Type.String({ description: 'Content-type of data associated with QueueMessage.' }),
    ),
    createDate: Type.Optional(
      Type.Integer({ description: 'Date that message was received by system.' }),
    ),
    data: Type.Optional(
      Type.String({ description: 'Embedded JSON to be sent with Queue Message.' }),
    ),
    href: Type.Optional(
      Type.String({
        description: 'URL of data associated with Queue Message (if not embedded JSON)',
      }),
    ),
    messageId: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'UUID of Message Data associated with this Queue Message',
      }),
    ),
    queueMessageId: Type.Optional(
      Type.String({ format: 'uuid', description: 'UUID of Queue Message in local region.' }),
    ),
    queueName: Type.String({ description: 'Name of Queue for message.' }),
    receivingRegion: Type.Optional(
      Type.String({ description: 'Regions to which message will be sent' }),
    ),
    sendingRegion: Type.Optional(Type.String({ description: 'Region from which was sent' })),
  },
  { ref: 'QueueMessage', description: 'A Queue Message' },
)

export type QueueMessage = Static<typeof QueueMessageSchema>

export const QueueSchema = Type.Object(
  { name: Type.String({ description: 'Name of queue, must be unique.' }) },
  { ref: 'Queue', description: 'Specifies the configuration for a Queue.' },
)

export type Queue = Static<typeof QueueSchema>

export const ApiResponseSchema = Type.Object(
  {
    count: Type.Optional(
      Type.Integer({ description: 'Count of Queues or QueueMessages returned by the call.' }),
    ),
    message: Type.Optional(
      Type.String({ description: 'Informative message intended for client.' }),
    ),
    queueMessages: Type.Optional(
      Type.Array(QueueMessageSchema, {
        description: 'Queues Messages returned by the call, or empty if not applicable.',
      }),
    ),
    queues: Type.Optional(
      Type.Array(QueueSchema, {
        description: 'Queues returned but the call, or empty if not applicable.',
      }),
    ),
  },
  { ref: 'ApiResponse', description: 'Response returned by most Queue API calls.' },
)

export type ApiResponse = Static<typeof ApiResponseSchema>
