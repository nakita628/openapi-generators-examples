import { t } from 'elysia'

export const ErrorSchema = t.Object({ error: t.Optional(t.String()) })

export const EventRequestSchema = t.Object({
  event: t.Optional(
    t.Object({
      name: t.String({ description: 'The name of the event' }),
      payload: t.Optional(t.Object({}, { description: 'The payload of the event' })),
      context: t.Optional(t.Object({}, { description: 'An optional context object' })),
      id: t.Optional(
        t.String({
          description:
            'Unique identifier for the event. Auto-generated if not provided. If you provide an ID that already exists, the event will not be redelivered.',
        }),
      ),
      timestamp: t.Optional(
        t.Date({ description: 'Event timestamp. Defaults to current timestamp if not provided.' }),
      ),
      source: t.Optional(t.String({ description: "Event source, default is 'trigger.dev'." })),
    }),
  ),
  options: t.Optional(
    t.Object({
      deliverAt: t.Optional(t.Date({ description: 'Optional Date to deliver the event.' })),
      deliverAfter: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'Optional delay in seconds before delivering the event.',
        }),
      ),
      accountId: t.Optional(
        t.String({ description: 'Optional account ID to associate with the event.' }),
      ),
    }),
  ),
})

export const DeserializedJsonSchema = t.Object(
  {},
  { description: 'A JSON object that represents the deserialized payload or context.' },
)

export const EventResponseSchema = t.Object({
  id: t.Optional(t.String({ description: 'The ID of the event that was sent.' })),
  name: t.Optional(t.String({ description: 'The name of the event that was sent.' })),
  payload: t.Optional(DeserializedJsonSchema),
  context: t.Optional(DeserializedJsonSchema),
  timestamp: t.Optional(t.Date({ description: 'The timestamp of the event that was sent.' })),
  deliverAt: t.Optional(
    t.Union([
      t.Date({
        description: 'The timestamp when the event will be delivered. Null if not applicable.',
      }),
      t.Null(),
    ]),
  ),
  deliveredAt: t.Optional(
    t.Union([
      t.Date({
        description: 'The timestamp when the event was delivered. Null if not applicable.',
      }),
      t.Null(),
    ]),
  ),
  cancelledAt: t.Optional(
    t.Union([
      t.Date({
        description:
          "The timestamp when the event was cancelled. Null if the event wasn't cancelled.",
      }),
      t.Null(),
    ]),
  ),
})

export const CreateBatchRequestSchema = t.Object({
  runCount: t.Integer({
    minimum: 1,
    maximum: 9007199254740991,
    description:
      "Expected number of items in the batch. Must be a positive integer, up to the server's maximum batch size (1,000 by default; self-hosted instances can configure it). Requests above the maximum return a 400.",
  }),
  taskIdentifiers: t.Optional(
    t.Array(t.String(), {
      minItems: 1,
      description:
        'Distinct task identifiers of the items in the batch. Used to authorize tokens scoped to specific tasks. If omitted, only credentials with broad task access are accepted.',
    }),
  ),
  parentRunId: t.Optional(
    t.String({ description: 'Parent run ID (friendly ID) for batchTriggerAndWait.' }),
  ),
  resumeParentOnCompletion: t.Optional(
    t.Boolean({
      description: 'Whether to resume parent on completion. Set to true for batchTriggerAndWait.',
    }),
  ),
  idempotencyKey: t.Optional(
    t.String({
      description:
        'Idempotency key for the batch. If provided and a batch with this key already exists, the existing batch will be returned.',
    }),
  ),
})

export const CreateBatchResponseSchema = t.Object({
  id: t.String({
    description:
      'The batch ID (friendly ID). Use this to stream items via POST /api/v3/batches/{batchId}/items.',
  }),
  runCount: t.Integer({ maximum: 9007199254740991, description: 'The expected run count.' }),
  isCached: t.Boolean({
    description: 'Whether this response came from a cached/idempotent batch.',
  }),
  idempotencyKey: t.Optional(t.String({ description: 'The idempotency key if provided.' })),
})

export const BatchItemNDJSONSchema = t.Object({
  index: t.Integer({
    minimum: 0,
    maximum: 9007199254740991,
    description: 'Zero-based index of this item. Used for idempotency and ordering.',
  }),
  task: t.String({ description: 'The task identifier to trigger.' }),
  payload: t.Optional(t.Unknown()),
  options: t.Optional(t.Object({}, { description: 'Options for this specific item.' })),
})

export const StreamBatchItemsResponseSchema = t.Object({
  id: t.String({ description: 'The batch ID.' }),
  itemsAccepted: t.Integer({
    maximum: 9007199254740991,
    description: 'Number of items successfully accepted.',
  }),
  itemsDeduplicated: t.Integer({
    maximum: 9007199254740991,
    description: 'Number of items that were deduplicated (already enqueued).',
  }),
  sealed: t.Boolean({
    description:
      'Whether the batch was sealed and is ready for processing.\nIf false, the batch needs more items before processing can start.\nClients should check this field and retry with missing items if needed.\n',
  }),
  enqueuedCount: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Total items currently enqueued. Only present when sealed=false to help with retries.',
    }),
  ),
  expectedCount: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Expected total item count. Only present when sealed=false to help with retries.',
    }),
  ),
})
