import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const ErrorSchema = Schema.Struct({ error: Schema.optionalKey(Schema.String) })

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const EventRequestSchema = Schema.Struct({
  event: Schema.optionalKey(
    Schema.Struct({
      name: Schema.String.annotate({ description: 'The name of the event' }),
      payload: Schema.optionalKey(
        Schema.Unknown.annotate({ description: 'The payload of the event' }),
      ),
      context: Schema.optionalKey(
        Schema.Unknown.annotate({ description: 'An optional context object' }),
      ),
      id: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Unique identifier for the event. Auto-generated if not provided. If you provide an ID that already exists, the event will not be redelivered.',
        }),
      ),
      timestamp: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description: 'Event timestamp. Defaults to current timestamp if not provided.',
        }),
      ),
      source: Schema.optionalKey(
        Schema.String.annotate({ description: "Event source, default is 'trigger.dev'." }),
      ),
    }),
  ),
  options: Schema.optionalKey(
    Schema.Struct({
      deliverAt: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: 'Optional Date to deliver the event.' }),
      ),
      deliverAfter: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Optional delay in seconds before delivering the event.',
        }),
      ),
      accountId: Schema.optionalKey(
        Schema.String.annotate({ description: 'Optional account ID to associate with the event.' }),
      ),
    }),
  ),
})

export type EventRequest = Schema.Schema.Type<typeof EventRequestSchema>

export const DeserializedJsonSchema = Schema.Unknown.annotate({
  description: 'A JSON object that represents the deserialized payload or context.',
})

export type DeserializedJson = Schema.Schema.Type<typeof DeserializedJsonSchema>

export const EventResponseSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the event that was sent.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the event that was sent.' }),
  ),
  payload: Schema.optionalKey(DeserializedJsonSchema),
  context: Schema.optionalKey(
    Schema.NullOr(DeserializedJsonSchema).annotate({
      description: 'The context of the event that was sent. Null if no context was set.',
    }),
  ),
  timestamp: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The timestamp of the event that was sent.' }),
  ),
  deliverAt: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description: 'The timestamp when the event will be delivered. Null if not applicable.',
    }),
  ),
  deliveredAt: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description: 'The timestamp when the event was delivered. Null if not applicable.',
    }),
  ),
  cancelledAt: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        "The timestamp when the event was cancelled. Null if the event wasn't cancelled.",
    }),
  ),
})

export type EventResponse = Schema.Schema.Type<typeof EventResponseSchema>

export const CreateBatchRequestSchema = Schema.Struct({
  runCount: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
    description:
      "Expected number of items in the batch. Must be a positive integer, up to the server's maximum batch size (1,000 by default; self-hosted instances can configure it). Requests above the maximum return a 400.",
  }),
  taskIdentifiers: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(Schema.isMinLength(1))
      .annotate({
        description:
          'Distinct task identifiers of the items in the batch. Used to authorize tokens scoped to specific tasks. If omitted, only credentials with broad task access are accepted.',
      }),
  ),
  parentRunId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Parent run ID (friendly ID) for batchTriggerAndWait.' }),
  ),
  resumeParentOnCompletion: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether to resume parent on completion. Set to true for batchTriggerAndWait.',
    }),
  ),
  idempotencyKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Idempotency key for the batch. If provided and a batch with this key already exists, the existing batch will be returned.',
    }),
  ),
})

export type CreateBatchRequest = Schema.Schema.Type<typeof CreateBatchRequestSchema>

export const CreateBatchResponseSchema = Schema.Struct({
  id: Schema.String.annotate({
    description:
      'The batch ID (friendly ID). Use this to stream items via POST /api/v3/batches/{batchId}/items.',
  }),
  runCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The expected run count.',
  }),
  isCached: Schema.Boolean.annotate({
    description: 'Whether this response came from a cached/idempotent batch.',
  }),
  idempotencyKey: Schema.optionalKey(
    Schema.String.annotate({ description: 'The idempotency key if provided.' }),
  ),
})

export type CreateBatchResponse = Schema.Schema.Type<typeof CreateBatchResponseSchema>

export const BatchItemNDJSONSchema = Schema.Struct({
  index: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'Zero-based index of this item. Used for idempotency and ordering.',
  }),
  task: Schema.String.annotate({ description: 'The task identifier to trigger.' }),
  payload: Schema.optionalKey(
    Schema.Unknown.annotate({
      description: 'The payload for this task run. Can be any JSON value.',
    }),
  ),
  options: Schema.optionalKey(
    Schema.Unknown.annotate({ description: 'Options for this specific item.' }),
  ),
})

export type BatchItemNDJSON = Schema.Schema.Type<typeof BatchItemNDJSONSchema>

export const StreamBatchItemsResponseSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The batch ID.' }),
  itemsAccepted: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of items successfully accepted.',
  }),
  itemsDeduplicated: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of items that were deduplicated (already enqueued).',
  }),
  sealed: Schema.Boolean.annotate({
    description:
      'Whether the batch was sealed and is ready for processing.\nIf false, the batch needs more items before processing can start.\nClients should check this field and retry with missing items if needed.\n',
  }),
  enqueuedCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Total items currently enqueued. Only present when sealed=false to help with retries.',
    }),
  ),
  expectedCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Expected total item count. Only present when sealed=false to help with retries.',
    }),
  ),
})

export type StreamBatchItemsResponse = Schema.Schema.Type<typeof StreamBatchItemsResponseSchema>

export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }

export const postApiV1EventsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(EventRequestSchema),
  response: Schema.toStandardSchemaV1(EventResponseSchema),
})

export const postApiV3BatchesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateBatchRequestSchema),
  response: Schema.toStandardSchemaV1(CreateBatchResponseSchema),
})

export const postApiV3BatchesBatchIdItemsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ batchId: Schema.String })),
  response: Schema.toStandardSchemaV1(StreamBatchItemsResponseSchema),
})
