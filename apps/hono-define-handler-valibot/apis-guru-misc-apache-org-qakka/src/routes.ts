import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const QueueMessageSchema = v.pipe(
  v.object({
    contentType: v.optional(
      v.pipe(v.string(), v.description('Content-type of data associated with QueueMessage.')),
    ),
    createDate: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Date that message was received by system.'),
      ),
    ),
    data: v.optional(
      v.pipe(v.string(), v.description('Embedded JSON to be sent with Queue Message.')),
    ),
    href: v.optional(
      v.pipe(
        v.string(),
        v.description('URL of data associated with Queue Message (if not embedded JSON)'),
      ),
    ),
    messageId: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('UUID of Message Data associated with this Queue Message'),
      ),
    ),
    queueMessageId: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('UUID of Queue Message in local region.'),
      ),
    ),
    queueName: v.pipe(v.string(), v.description('Name of Queue for message.')),
    receivingRegion: v.optional(
      v.pipe(v.string(), v.description('Regions to which message will be sent')),
    ),
    sendingRegion: v.optional(v.pipe(v.string(), v.description('Region from which was sent'))),
  }),
  v.description('A Queue Message'),
)

export type QueueMessage = v.InferOutput<typeof QueueMessageSchema>

export const QueueSchema = v.pipe(
  v.object({ name: v.pipe(v.string(), v.description('Name of queue, must be unique.')) }),
  v.description('Specifies the configuration for a Queue.'),
)

export type Queue = v.InferOutput<typeof QueueSchema>

export const ApiResponseSchema = v.pipe(
  v.partial(
    v.object({
      count: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Count of Queues or QueueMessages returned by the call.'),
      ),
      message: v.pipe(v.string(), v.description('Informative message intended for client.')),
      queueMessages: v.pipe(
        v.array(QueueMessageSchema),
        v.description('Queues Messages returned by the call, or empty if not applicable.'),
      ),
      queues: v.pipe(
        v.array(QueueSchema),
        v.description('Queues returned but the call, or empty if not applicable.'),
      ),
    }),
  ),
  v.description('Response returned by most Queue API calls.'),
)

export type ApiResponse = v.InferOutput<typeof ApiResponseSchema>

export const getQueuesHandler = defineHandler({ response: ApiResponseSchema })

export const postQueuesHandler = defineHandler({ response: ApiResponseSchema })

export const deleteQueuesQueueNameHandler = defineHandler({
  param: v.object({ queueName: v.string() }),
  query: v.object({
    confirm: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: ApiResponseSchema,
})

export const getQueuesQueueNameConfigHandler = defineHandler({
  param: v.object({ queueName: v.string() }),
  response: ApiResponseSchema,
})

export const putQueuesQueueNameConfigHandler = defineHandler({
  param: v.object({ queueName: v.string() }),
  response: ApiResponseSchema,
})

export const getQueuesQueueNameDataQueueMessageIdHandler = defineHandler({
  param: v.object({ queueName: v.string(), queueMessageId: v.string() }),
})

export const getQueuesQueueNameMessagesHandler = defineHandler({
  param: v.object({ queueName: v.string() }),
  query: v.object({ count: v.optional(v.string(), '1') }),
  response: ApiResponseSchema,
})

export const postQueuesQueueNameMessagesHandler = defineHandler({
  param: v.object({ queueName: v.string() }),
  query: v.object({
    regions: v.optional(v.string()),
    delay: v.optional(v.string()),
    expiration: v.optional(v.string()),
    contentType: v.string(),
  }),
  response: ApiResponseSchema,
})

export const deleteQueuesQueueNameMessagesQueueMessageIdHandler = defineHandler({
  param: v.object({ queueName: v.string(), queueMessageId: v.string() }),
  response: ApiResponseSchema,
})

export const getStatusHandler = defineHandler({ response: v.object({}) })
