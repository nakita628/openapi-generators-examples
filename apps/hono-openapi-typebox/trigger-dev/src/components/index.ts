import { Type, type Static } from 'typebox'

export const ErrorSchema = Type.Object({ error: Type.Optional(Type.String()) }, { ref: 'Error' })

export type Error = Static<typeof ErrorSchema>

export const EventRequestSchema = Type.Object(
  {
    event: Type.Optional(
      Type.Object({
        name: Type.String({ description: 'The name of the event' }),
        payload: Type.Optional(Type.Any({ description: 'The payload of the event' })),
        context: Type.Optional(Type.Any({ description: 'An optional context object' })),
        id: Type.Optional(
          Type.String({
            description:
              'Unique identifier for the event. Auto-generated if not provided. If you provide an ID that already exists, the event will not be redelivered.',
          }),
        ),
        timestamp: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'Event timestamp. Defaults to current timestamp if not provided.',
          }),
        ),
        source: Type.Optional(
          Type.String({ description: "Event source, default is 'trigger.dev'." }),
        ),
      }),
    ),
    options: Type.Optional(
      Type.Object({
        deliverAt: Type.Optional(
          Type.String({ format: 'date-time', description: 'Optional Date to deliver the event.' }),
        ),
        deliverAfter: Type.Optional(
          Type.Integer({ description: 'Optional delay in seconds before delivering the event.' }),
        ),
        accountId: Type.Optional(
          Type.String({ description: 'Optional account ID to associate with the event.' }),
        ),
      }),
    ),
  },
  { ref: 'EventRequest' },
)

export type EventRequest = Static<typeof EventRequestSchema>

export const DeserializedJsonSchema = Type.Any({
  ref: 'DeserializedJson',
  description: 'A JSON object that represents the deserialized payload or context.',
})

export type DeserializedJson = Static<typeof DeserializedJsonSchema>

export const EventResponseSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'The ID of the event that was sent.' })),
    name: Type.Optional(Type.String({ description: 'The name of the event that was sent.' })),
    payload: Type.Optional(DeserializedJsonSchema),
    context: Type.Optional(Type.Union([DeserializedJsonSchema, Type.Null()])),
    timestamp: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The timestamp of the event that was sent.',
      }),
    ),
    deliverAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The timestamp when the event will be delivered. Null if not applicable.',
        }),
        Type.Null(),
      ]),
    ),
    deliveredAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The timestamp when the event was delivered. Null if not applicable.',
        }),
        Type.Null(),
      ]),
    ),
    cancelledAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            "The timestamp when the event was cancelled. Null if the event wasn't cancelled.",
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'EventResponse' },
)

export type EventResponse = Static<typeof EventResponseSchema>

export const CreateBatchRequestSchema = Type.Object(
  {
    runCount: Type.Integer({
      minimum: 1,
      description:
        "Expected number of items in the batch. Must be a positive integer, up to the server's maximum batch size (1,000 by default; self-hosted instances can configure it). Requests above the maximum return a 400.",
    }),
    taskIdentifiers: Type.Optional(
      Type.Array(Type.String(), {
        minItems: 1,
        description:
          'Distinct task identifiers of the items in the batch. Used to authorize tokens scoped to specific tasks. If omitted, only credentials with broad task access are accepted.',
      }),
    ),
    parentRunId: Type.Optional(
      Type.String({ description: 'Parent run ID (friendly ID) for batchTriggerAndWait.' }),
    ),
    resumeParentOnCompletion: Type.Optional(
      Type.Boolean({
        description: 'Whether to resume parent on completion. Set to true for batchTriggerAndWait.',
      }),
    ),
    idempotencyKey: Type.Optional(
      Type.String({
        description:
          'Idempotency key for the batch. If provided and a batch with this key already exists, the existing batch will be returned.',
      }),
    ),
  },
  { ref: 'CreateBatchRequest' },
)

export type CreateBatchRequest = Static<typeof CreateBatchRequestSchema>

export const CreateBatchResponseSchema = Type.Object(
  {
    id: Type.String({
      description:
        'The batch ID (friendly ID). Use this to stream items via POST /api/v3/batches/{batchId}/items.',
    }),
    runCount: Type.Integer({ description: 'The expected run count.' }),
    isCached: Type.Boolean({
      description: 'Whether this response came from a cached/idempotent batch.',
    }),
    idempotencyKey: Type.Optional(Type.String({ description: 'The idempotency key if provided.' })),
  },
  { ref: 'CreateBatchResponse' },
)

export type CreateBatchResponse = Static<typeof CreateBatchResponseSchema>

export const BatchItemNDJSONSchema = Type.Object(
  {
    index: Type.Integer({
      minimum: 0,
      description: 'Zero-based index of this item. Used for idempotency and ordering.',
    }),
    task: Type.String({ description: 'The task identifier to trigger.' }),
    payload: Type.Optional(
      Type.Any({ description: 'The payload for this task run. Can be any JSON value.' }),
    ),
    options: Type.Optional(Type.Any({ description: 'Options for this specific item.' })),
  },
  { ref: 'BatchItemNDJSON' },
)

export type BatchItemNDJSON = Static<typeof BatchItemNDJSONSchema>

export const StreamBatchItemsResponseSchema = Type.Object(
  {
    id: Type.String({ description: 'The batch ID.' }),
    itemsAccepted: Type.Integer({ description: 'Number of items successfully accepted.' }),
    itemsDeduplicated: Type.Integer({
      description: 'Number of items that were deduplicated (already enqueued).',
    }),
    sealed: Type.Boolean({
      description:
        'Whether the batch was sealed and is ready for processing.\nIf false, the batch needs more items before processing can start.\nClients should check this field and retry with missing items if needed.\n',
    }),
    enqueuedCount: Type.Optional(
      Type.Integer({
        description:
          'Total items currently enqueued. Only present when sealed=false to help with retries.',
      }),
    ),
    expectedCount: Type.Optional(
      Type.Integer({
        description:
          'Expected total item count. Only present when sealed=false to help with retries.',
      }),
    ),
  },
  { ref: 'StreamBatchItemsResponse' },
)

export type StreamBatchItemsResponse = Static<typeof StreamBatchItemsResponseSchema>

export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }
