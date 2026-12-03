import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const QueueMessageSchema = type({
  'contentType?': type('string').describe('Content-type of data associated with QueueMessage.'),
  'createDate?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Date that message was received by system.'),
  'data?': type('string').describe('Embedded JSON to be sent with Queue Message.'),
  'href?': type('string').describe(
    'URL of data associated with Queue Message (if not embedded JSON)',
  ),
  'messageId?': type('string.uuid').describe(
    'UUID of Message Data associated with this Queue Message',
  ),
  'queueMessageId?': type('string.uuid').describe('UUID of Queue Message in local region.'),
  queueName: type('string').describe('Name of Queue for message.'),
  'receivingRegion?': type('string').describe('Regions to which message will be sent'),
  'sendingRegion?': type('string').describe('Region from which was sent'),
})
  .describe('A Queue Message')
  .configure({ ref: 'QueueMessage' })

export type QueueMessage = typeof QueueMessageSchema.infer

export const QueueSchema = type({ name: type('string').describe('Name of queue, must be unique.') })
  .describe('Specifies the configuration for a Queue.')
  .configure({ ref: 'Queue' })

export type Queue = typeof QueueSchema.infer

export const ApiResponseSchema = type({
  'count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Count of Queues or QueueMessages returned by the call.',
  ),
  'message?': type('string').describe('Informative message intended for client.'),
  'queueMessages?': type(QueueMessageSchema)
    .array()
    .describe('Queues Messages returned by the call, or empty if not applicable.'),
  'queues?': type(QueueSchema)
    .array()
    .describe('Queues returned but the call, or empty if not applicable.'),
})
  .describe('Response returned by most Queue API calls.')
  .configure({ ref: 'ApiResponse' })

export type ApiResponse = typeof ApiResponseSchema.infer
