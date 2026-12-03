import { t } from 'elysia'

export const QueueMessageSchema = t.Object(
  {
    contentType: t.Optional(
      t.String({ description: 'Content-type of data associated with QueueMessage.' }),
    ),
    createDate: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Date that message was received by system.',
      }),
    ),
    data: t.Optional(t.String({ description: 'Embedded JSON to be sent with Queue Message.' })),
    href: t.Optional(
      t.String({ description: 'URL of data associated with Queue Message (if not embedded JSON)' }),
    ),
    messageId: t.Optional(
      t.String({
        format: 'uuid',
        description: 'UUID of Message Data associated with this Queue Message',
      }),
    ),
    queueMessageId: t.Optional(
      t.String({ format: 'uuid', description: 'UUID of Queue Message in local region.' }),
    ),
    queueName: t.String({ description: 'Name of Queue for message.' }),
    receivingRegion: t.Optional(t.String({ description: 'Regions to which message will be sent' })),
    sendingRegion: t.Optional(t.String({ description: 'Region from which was sent' })),
  },
  { description: 'A Queue Message' },
)

export const QueueSchema = t.Object(
  { name: t.String({ description: 'Name of queue, must be unique.' }) },
  { description: 'Specifies the configuration for a Queue.' },
)

export const ApiResponseSchema = t.Object(
  {
    count: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Count of Queues or QueueMessages returned by the call.',
      }),
    ),
    message: t.Optional(t.String({ description: 'Informative message intended for client.' })),
    queueMessages: t.Optional(
      t.Array(QueueMessageSchema, {
        description: 'Queues Messages returned by the call, or empty if not applicable.',
      }),
    ),
    queues: t.Optional(
      t.Array(QueueSchema, {
        description: 'Queues returned but the call, or empty if not applicable.',
      }),
    ),
  },
  { description: 'Response returned by most Queue API calls.' },
)
