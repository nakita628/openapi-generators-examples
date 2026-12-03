import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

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
}).describe('A Queue Message')

export type QueueMessage = typeof QueueMessageSchema.infer

export const QueueSchema = type({
  name: type('string').describe('Name of queue, must be unique.'),
}).describe('Specifies the configuration for a Queue.')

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
}).describe('Response returned by most Queue API calls.')

export type ApiResponse = typeof ApiResponseSchema.infer

export const getQueuesHandler = defineHandler({
  response: { '~standard': ApiResponseSchema['~standard'] },
})

export const postQueuesHandler = defineHandler({
  response: { '~standard': ApiResponseSchema['~standard'] },
})

export const deleteQueuesQueueNameHandler = defineHandler({
  param: { '~standard': type({ queueName: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'confirm?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': ApiResponseSchema['~standard'] },
})

export const getQueuesQueueNameConfigHandler = defineHandler({
  param: { '~standard': type({ queueName: 'string' })['~standard'] },
  response: { '~standard': ApiResponseSchema['~standard'] },
})

export const putQueuesQueueNameConfigHandler = defineHandler({
  param: { '~standard': type({ queueName: 'string' })['~standard'] },
  response: { '~standard': ApiResponseSchema['~standard'] },
})

export const getQueuesQueueNameDataQueueMessageIdHandler = defineHandler({
  param: { '~standard': type({ queueName: 'string', queueMessageId: 'string' })['~standard'] },
})

export const getQueuesQueueNameMessagesHandler = defineHandler({
  param: { '~standard': type({ queueName: 'string' })['~standard'] },
  query: { '~standard': type({ 'count?': 'string' })['~standard'] },
  response: { '~standard': ApiResponseSchema['~standard'] },
})

export const postQueuesQueueNameMessagesHandler = defineHandler({
  param: { '~standard': type({ queueName: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'regions?': 'string',
      'delay?': 'string',
      'expiration?': 'string',
      contentType: 'string',
    })['~standard'],
  },
  response: { '~standard': ApiResponseSchema['~standard'] },
})

export const deleteQueuesQueueNameMessagesQueueMessageIdHandler = defineHandler({
  param: { '~standard': type({ queueName: 'string', queueMessageId: 'string' })['~standard'] },
  response: { '~standard': ApiResponseSchema['~standard'] },
})

export const getStatusHandler = defineHandler({ response: { '~standard': type({})['~standard'] } })
