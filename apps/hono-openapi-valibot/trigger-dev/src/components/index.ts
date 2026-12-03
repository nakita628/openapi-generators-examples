import * as v from 'valibot'

export const ErrorSchema = v.pipe(
  v.partial(v.object({ error: v.string() })),
  v.metadata({ ref: 'Error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const EventRequestSchema = v.pipe(
  v.partial(
    v.object({
      event: v.object({
        name: v.pipe(v.string(), v.description('The name of the event')),
        payload: v.optional(v.pipe(v.any(), v.description('The payload of the event'))),
        context: v.optional(v.pipe(v.any(), v.description('An optional context object'))),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Unique identifier for the event. Auto-generated if not provided. If you provide an ID that already exists, the event will not be redelivered.',
            ),
          ),
        ),
        timestamp: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Event timestamp. Defaults to current timestamp if not provided.'),
          ),
        ),
        source: v.optional(
          v.pipe(v.string(), v.description("Event source, default is 'trigger.dev'.")),
        ),
      }),
      options: v.partial(
        v.object({
          deliverAt: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Optional Date to deliver the event.'),
          ),
          deliverAfter: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Optional delay in seconds before delivering the event.'),
          ),
          accountId: v.pipe(
            v.string(),
            v.description('Optional account ID to associate with the event.'),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'EventRequest' }),
)

export type EventRequest = v.InferOutput<typeof EventRequestSchema>

export const DeserializedJsonSchema = v.pipe(
  v.pipe(
    v.any(),
    v.description('A JSON object that represents the deserialized payload or context.'),
  ),
  v.metadata({ ref: 'DeserializedJson' }),
)

export type DeserializedJson = v.InferOutput<typeof DeserializedJsonSchema>

export const EventResponseSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.string(), v.description('The ID of the event that was sent.')),
      name: v.pipe(v.string(), v.description('The name of the event that was sent.')),
      payload: DeserializedJsonSchema,
      context: v.pipe(
        v.nullable(DeserializedJsonSchema),
        v.description('The context of the event that was sent. Null if no context was set.'),
      ),
      timestamp: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The timestamp of the event that was sent.'),
      ),
      deliverAt: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('The timestamp when the event will be delivered. Null if not applicable.'),
      ),
      deliveredAt: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('The timestamp when the event was delivered. Null if not applicable.'),
      ),
      cancelledAt: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          "The timestamp when the event was cancelled. Null if the event wasn't cancelled.",
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'EventResponse' }),
)

export type EventResponse = v.InferOutput<typeof EventResponseSchema>

export const CreateBatchRequestSchema = v.pipe(
  v.object({
    runCount: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1)),
      v.description(
        "Expected number of items in the batch. Must be a positive integer, up to the server's maximum batch size (1,000 by default; self-hosted instances can configure it). Requests above the maximum return a 400.",
      ),
    ),
    taskIdentifiers: v.optional(
      v.pipe(
        v.pipe(v.array(v.string()), v.minLength(1)),
        v.description(
          'Distinct task identifiers of the items in the batch. Used to authorize tokens scoped to specific tasks. If omitted, only credentials with broad task access are accepted.',
        ),
      ),
    ),
    parentRunId: v.optional(
      v.pipe(v.string(), v.description('Parent run ID (friendly ID) for batchTriggerAndWait.')),
    ),
    resumeParentOnCompletion: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether to resume parent on completion. Set to true for batchTriggerAndWait.',
        ),
      ),
    ),
    idempotencyKey: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Idempotency key for the batch. If provided and a batch with this key already exists, the existing batch will be returned.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'CreateBatchRequest' }),
)

export type CreateBatchRequest = v.InferOutput<typeof CreateBatchRequestSchema>

export const CreateBatchResponseSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description(
        'The batch ID (friendly ID). Use this to stream items via POST /api/v3/batches/{batchId}/items.',
      ),
    ),
    runCount: v.pipe(v.pipe(v.number(), v.integer()), v.description('The expected run count.')),
    isCached: v.pipe(
      v.boolean(),
      v.description('Whether this response came from a cached/idempotent batch.'),
    ),
    idempotencyKey: v.optional(
      v.pipe(v.string(), v.description('The idempotency key if provided.')),
    ),
  }),
  v.metadata({ ref: 'CreateBatchResponse' }),
)

export type CreateBatchResponse = v.InferOutput<typeof CreateBatchResponseSchema>

export const BatchItemNDJSONSchema = v.pipe(
  v.object({
    index: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description('Zero-based index of this item. Used for idempotency and ordering.'),
    ),
    task: v.pipe(v.string(), v.description('The task identifier to trigger.')),
    payload: v.optional(
      v.pipe(v.any(), v.description('The payload for this task run. Can be any JSON value.')),
    ),
    options: v.optional(v.pipe(v.any(), v.description('Options for this specific item.'))),
  }),
  v.metadata({ ref: 'BatchItemNDJSON' }),
)

export type BatchItemNDJSON = v.InferOutput<typeof BatchItemNDJSONSchema>

export const StreamBatchItemsResponseSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('The batch ID.')),
    itemsAccepted: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of items successfully accepted.'),
    ),
    itemsDeduplicated: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of items that were deduplicated (already enqueued).'),
    ),
    sealed: v.pipe(
      v.boolean(),
      v.description(
        'Whether the batch was sealed and is ready for processing.\nIf false, the batch needs more items before processing can start.\nClients should check this field and retry with missing items if needed.\n',
      ),
    ),
    enqueuedCount: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Total items currently enqueued. Only present when sealed=false to help with retries.',
        ),
      ),
    ),
    expectedCount: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Expected total item count. Only present when sealed=false to help with retries.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'StreamBatchItemsResponse' }),
)

export type StreamBatchItemsResponse = v.InferOutput<typeof StreamBatchItemsResponseSchema>

export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }
