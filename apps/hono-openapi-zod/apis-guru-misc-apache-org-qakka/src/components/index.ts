import * as z from 'zod'

export const QueueMessageSchema = z
  .object({
    contentType: z
      .string()
      .meta({ description: 'Content-type of data associated with QueueMessage.' })
      .exactOptional(),
    createDate: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Date that message was received by system.' })
      .exactOptional(),
    data: z
      .string()
      .meta({ description: 'Embedded JSON to be sent with Queue Message.' })
      .exactOptional(),
    href: z
      .string()
      .meta({ description: 'URL of data associated with Queue Message (if not embedded JSON)' })
      .exactOptional(),
    messageId: z
      .uuid()
      .meta({ description: 'UUID of Message Data associated with this Queue Message' })
      .exactOptional(),
    queueMessageId: z
      .uuid()
      .meta({ description: 'UUID of Queue Message in local region.' })
      .exactOptional(),
    queueName: z.string().meta({ description: 'Name of Queue for message.' }),
    receivingRegion: z
      .string()
      .meta({ description: 'Regions to which message will be sent' })
      .exactOptional(),
    sendingRegion: z.string().meta({ description: 'Region from which was sent' }).exactOptional(),
  })
  .meta({ description: 'A Queue Message' })
  .meta({ ref: 'QueueMessage' })

export type QueueMessage = z.infer<typeof QueueMessageSchema>

export const QueueSchema = z
  .object({ name: z.string().meta({ description: 'Name of queue, must be unique.' }) })
  .meta({ description: 'Specifies the configuration for a Queue.' })
  .meta({ ref: 'Queue' })

export type Queue = z.infer<typeof QueueSchema>

export const ApiResponseSchema = z
  .object({
    count: z
      .int32()
      .meta({ description: 'Count of Queues or QueueMessages returned by the call.' })
      .exactOptional(),
    message: z
      .string()
      .meta({ description: 'Informative message intended for client.' })
      .exactOptional(),
    queueMessages: z
      .array(QueueMessageSchema)
      .meta({ description: 'Queues Messages returned by the call, or empty if not applicable.' })
      .exactOptional(),
    queues: z
      .array(QueueSchema)
      .meta({ description: 'Queues returned but the call, or empty if not applicable.' })
      .exactOptional(),
  })
  .meta({ description: 'Response returned by most Queue API calls.' })
  .meta({ ref: 'ApiResponse' })

export type ApiResponse = z.infer<typeof ApiResponseSchema>
