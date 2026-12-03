import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ErrorSchema = type({ 'error?': 'string' })

export type Error = typeof ErrorSchema.infer

export const EventRequestSchema = type({
  'event?': type({
    name: type('string').describe('The name of the event'),
    'payload?': type('unknown').describe('The payload of the event'),
    'context?': type('unknown').describe('An optional context object'),
    'id?': type('string').describe(
      'Unique identifier for the event. Auto-generated if not provided. If you provide an ID that already exists, the event will not be redelivered.',
    ),
    'timestamp?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('Event timestamp. Defaults to current timestamp if not provided.'),
    'source?': type('string').describe("Event source, default is 'trigger.dev'."),
  }),
  'options?': type({
    'deliverAt?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('Optional Date to deliver the event.'),
    'deliverAfter?': type('number.integer').describe(
      'Optional delay in seconds before delivering the event.',
    ),
    'accountId?': type('string').describe('Optional account ID to associate with the event.'),
  }),
})

export type EventRequest = typeof EventRequestSchema.infer

export const DeserializedJsonSchema = type('unknown').describe(
  'A JSON object that represents the deserialized payload or context.',
)

export type DeserializedJson = typeof DeserializedJsonSchema.infer

export const EventResponseSchema = type({
  'id?': type('string').describe('The ID of the event that was sent.'),
  'name?': type('string').describe('The name of the event that was sent.'),
  'payload?': DeserializedJsonSchema,
  'context?': type(DeserializedJsonSchema)
    .or('null')
    .describe('The context of the event that was sent. Null if no context was set.'),
  'timestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp of the event that was sent.'),
  'deliverAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The timestamp when the event will be delivered. Null if not applicable.'),
  'deliveredAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The timestamp when the event was delivered. Null if not applicable.'),
  'cancelledAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe("The timestamp when the event was cancelled. Null if the event wasn't cancelled."),
})

export type EventResponse = typeof EventResponseSchema.infer

export const CreateBatchRequestSchema = type({
  runCount: type('number.integer >= 1').describe(
    "Expected number of items in the batch. Must be a positive integer, up to the server's maximum batch size (1,000 by default; self-hosted instances can configure it). Requests above the maximum return a 400.",
  ),
  'taskIdentifiers?': type('string[]')
    .and(type('unknown[] >= 1'))
    .describe(
      'Distinct task identifiers of the items in the batch. Used to authorize tokens scoped to specific tasks. If omitted, only credentials with broad task access are accepted.',
    ),
  'parentRunId?': type('string').describe('Parent run ID (friendly ID) for batchTriggerAndWait.'),
  'resumeParentOnCompletion?': type('boolean').describe(
    'Whether to resume parent on completion. Set to true for batchTriggerAndWait.',
  ),
  'idempotencyKey?': type('string').describe(
    'Idempotency key for the batch. If provided and a batch with this key already exists, the existing batch will be returned.',
  ),
})

export type CreateBatchRequest = typeof CreateBatchRequestSchema.infer

export const CreateBatchResponseSchema = type({
  id: type('string').describe(
    'The batch ID (friendly ID). Use this to stream items via POST /api/v3/batches/{batchId}/items.',
  ),
  runCount: type('number.integer').describe('The expected run count.'),
  isCached: type('boolean').describe('Whether this response came from a cached/idempotent batch.'),
  'idempotencyKey?': type('string').describe('The idempotency key if provided.'),
})

export type CreateBatchResponse = typeof CreateBatchResponseSchema.infer

export const BatchItemNDJSONSchema = type({
  index: type('number.integer >= 0').describe(
    'Zero-based index of this item. Used for idempotency and ordering.',
  ),
  task: type('string').describe('The task identifier to trigger.'),
  'payload?': type('unknown').describe('The payload for this task run. Can be any JSON value.'),
  'options?': type('unknown').describe('Options for this specific item.'),
})

export type BatchItemNDJSON = typeof BatchItemNDJSONSchema.infer

export const StreamBatchItemsResponseSchema = type({
  id: type('string').describe('The batch ID.'),
  itemsAccepted: type('number.integer').describe('Number of items successfully accepted.'),
  itemsDeduplicated: type('number.integer').describe(
    'Number of items that were deduplicated (already enqueued).',
  ),
  sealed: type('boolean').describe(
    'Whether the batch was sealed and is ready for processing.\nIf false, the batch needs more items before processing can start.\nClients should check this field and retry with missing items if needed.\n',
  ),
  'enqueuedCount?': type('number.integer').describe(
    'Total items currently enqueued. Only present when sealed=false to help with retries.',
  ),
  'expectedCount?': type('number.integer').describe(
    'Expected total item count. Only present when sealed=false to help with retries.',
  ),
})

export type StreamBatchItemsResponse = typeof StreamBatchItemsResponseSchema.infer

export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }

export const postApiV1EventsHandler = defineHandler({
  json: { '~standard': EventRequestSchema['~standard'] },
  response: { '~standard': EventResponseSchema['~standard'] },
})

export const postApiV3BatchesHandler = defineHandler({
  json: { '~standard': CreateBatchRequestSchema['~standard'] },
  response: { '~standard': CreateBatchResponseSchema['~standard'] },
})

export const postApiV3BatchesBatchIdItemsHandler = defineHandler({
  param: { '~standard': type({ batchId: 'string' })['~standard'] },
  response: { '~standard': StreamBatchItemsResponseSchema['~standard'] },
})
