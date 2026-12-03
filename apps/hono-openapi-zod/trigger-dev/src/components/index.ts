import * as z from 'zod'

export const ErrorSchema = z.object({ error: z.string().exactOptional() }).meta({ ref: 'Error' })

export type Error = z.infer<typeof ErrorSchema>

export const EventRequestSchema = z
  .object({
    event: z
      .object({
        name: z.string().meta({ description: 'The name of the event' }),
        payload: z.any().meta({ description: 'The payload of the event' }).exactOptional(),
        context: z.any().meta({ description: 'An optional context object' }).exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'Unique identifier for the event. Auto-generated if not provided. If you provide an ID that already exists, the event will not be redelivered.',
          })
          .exactOptional(),
        timestamp: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Event timestamp. Defaults to current timestamp if not provided.' })
          .exactOptional(),
        source: z
          .string()
          .meta({ description: "Event source, default is 'trigger.dev'." })
          .exactOptional(),
      })
      .exactOptional(),
    options: z
      .object({
        deliverAt: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Optional Date to deliver the event.' })
          .exactOptional(),
        deliverAfter: z
          .int()
          .meta({ description: 'Optional delay in seconds before delivering the event.' })
          .exactOptional(),
        accountId: z
          .string()
          .meta({ description: 'Optional account ID to associate with the event.' })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'EventRequest' })

export type EventRequest = z.infer<typeof EventRequestSchema>

export const DeserializedJsonSchema = z
  .any()
  .meta({ description: 'A JSON object that represents the deserialized payload or context.' })
  .meta({ ref: 'DeserializedJson' })

export type DeserializedJson = z.infer<typeof DeserializedJsonSchema>

export const EventResponseSchema = z
  .object({
    id: z.string().meta({ description: 'The ID of the event that was sent.' }).exactOptional(),
    name: z.string().meta({ description: 'The name of the event that was sent.' }).exactOptional(),
    payload: DeserializedJsonSchema.exactOptional(),
    context: DeserializedJsonSchema.nullable()
      .meta({ description: 'The context of the event that was sent. Null if no context was set.' })
      .exactOptional(),
    timestamp: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp of the event that was sent.' })
      .exactOptional(),
    deliverAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'The timestamp when the event will be delivered. Null if not applicable.',
      })
      .exactOptional(),
    deliveredAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'The timestamp when the event was delivered. Null if not applicable.' })
      .exactOptional(),
    cancelledAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          "The timestamp when the event was cancelled. Null if the event wasn't cancelled.",
      })
      .exactOptional(),
  })
  .meta({ ref: 'EventResponse' })

export type EventResponse = z.infer<typeof EventResponseSchema>

export const CreateBatchRequestSchema = z
  .object({
    runCount: z
      .int()
      .min(1)
      .meta({
        description:
          "Expected number of items in the batch. Must be a positive integer, up to the server's maximum batch size (1,000 by default; self-hosted instances can configure it). Requests above the maximum return a 400.",
      }),
    taskIdentifiers: z
      .array(z.string())
      .min(1)
      .meta({
        description:
          'Distinct task identifiers of the items in the batch. Used to authorize tokens scoped to specific tasks. If omitted, only credentials with broad task access are accepted.',
      })
      .exactOptional(),
    parentRunId: z
      .string()
      .meta({ description: 'Parent run ID (friendly ID) for batchTriggerAndWait.' })
      .exactOptional(),
    resumeParentOnCompletion: z
      .boolean()
      .meta({
        description: 'Whether to resume parent on completion. Set to true for batchTriggerAndWait.',
      })
      .exactOptional(),
    idempotencyKey: z
      .string()
      .meta({
        description:
          'Idempotency key for the batch. If provided and a batch with this key already exists, the existing batch will be returned.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'CreateBatchRequest' })

export type CreateBatchRequest = z.infer<typeof CreateBatchRequestSchema>

export const CreateBatchResponseSchema = z
  .object({
    id: z
      .string()
      .meta({
        description:
          'The batch ID (friendly ID). Use this to stream items via POST /api/v3/batches/{batchId}/items.',
      }),
    runCount: z.int().meta({ description: 'The expected run count.' }),
    isCached: z
      .boolean()
      .meta({ description: 'Whether this response came from a cached/idempotent batch.' }),
    idempotencyKey: z
      .string()
      .meta({ description: 'The idempotency key if provided.' })
      .exactOptional(),
  })
  .meta({ ref: 'CreateBatchResponse' })

export type CreateBatchResponse = z.infer<typeof CreateBatchResponseSchema>

export const BatchItemNDJSONSchema = z
  .object({
    index: z
      .int()
      .min(0)
      .meta({ description: 'Zero-based index of this item. Used for idempotency and ordering.' }),
    task: z.string().meta({ description: 'The task identifier to trigger.' }),
    payload: z
      .any()
      .meta({ description: 'The payload for this task run. Can be any JSON value.' })
      .exactOptional(),
    options: z.any().meta({ description: 'Options for this specific item.' }).exactOptional(),
  })
  .meta({ ref: 'BatchItemNDJSON' })

export type BatchItemNDJSON = z.infer<typeof BatchItemNDJSONSchema>

export const StreamBatchItemsResponseSchema = z
  .object({
    id: z.string().meta({ description: 'The batch ID.' }),
    itemsAccepted: z.int().meta({ description: 'Number of items successfully accepted.' }),
    itemsDeduplicated: z
      .int()
      .meta({ description: 'Number of items that were deduplicated (already enqueued).' }),
    sealed: z
      .boolean()
      .meta({
        description:
          'Whether the batch was sealed and is ready for processing.\nIf false, the batch needs more items before processing can start.\nClients should check this field and retry with missing items if needed.\n',
      }),
    enqueuedCount: z
      .int()
      .meta({
        description:
          'Total items currently enqueued. Only present when sealed=false to help with retries.',
      })
      .exactOptional(),
    expectedCount: z
      .int()
      .meta({
        description:
          'Expected total item count. Only present when sealed=false to help with retries.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'StreamBatchItemsResponse' })

export type StreamBatchItemsResponse = z.infer<typeof StreamBatchItemsResponseSchema>

export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }
