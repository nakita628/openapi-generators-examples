import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const EndpointCreatedEventDataSchema = Schema.Struct({
  appId: Schema.String.annotate({ jsonSchemaExamples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  appUid: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ).annotate({ jsonSchemaExamples: ['unique-app-identifier'] }),
  ),
  endpointId: Schema.String.annotate({ jsonSchemaExamples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  endpointUid: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ).annotate({ jsonSchemaExamples: ['unique-ep-identifier'] }),
  ),
}).annotate({ description: 'Sent when an endpoint is created, updated, or deleted' })

export type EndpointCreatedEventData = Schema.Schema.Type<typeof EndpointCreatedEventDataSchema>

export const EndpointCreatedEventSchema = Schema.Struct({
  data: EndpointCreatedEventDataSchema,
  type: Schema.Literal('endpoint.created').pipe(
    Schema.withDecodingDefault(Effect.succeed('endpoint.created')),
  ),
}).annotate({ description: 'Sent when an endpoint is created.' })

export type EndpointCreatedEvent = Schema.Schema.Type<typeof EndpointCreatedEventSchema>

export const EndpointDeletedEventDataSchema = Schema.Struct({
  appId: Schema.String.annotate({ jsonSchemaExamples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  appUid: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ).annotate({ jsonSchemaExamples: ['unique-app-identifier'] }),
  ),
  endpointId: Schema.String.annotate({ jsonSchemaExamples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  endpointUid: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ).annotate({ jsonSchemaExamples: ['unique-ep-identifier'] }),
  ),
}).annotate({ description: 'Sent when an endpoint is created, updated, or deleted' })

export type EndpointDeletedEventData = Schema.Schema.Type<typeof EndpointDeletedEventDataSchema>

export const EndpointDeletedEventSchema = Schema.Struct({
  data: EndpointDeletedEventDataSchema,
  type: Schema.Literal('endpoint.deleted').pipe(
    Schema.withDecodingDefault(Effect.succeed('endpoint.deleted')),
  ),
}).annotate({ description: 'Sent when an endpoint is deleted.' })

export type EndpointDeletedEvent = Schema.Schema.Type<typeof EndpointDeletedEventSchema>

export const EndpointDisabledEventDataSchema = Schema.Struct({
  appId: Schema.String.annotate({ jsonSchemaExamples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  appUid: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ).annotate({ jsonSchemaExamples: ['unique-app-identifier'] }),
  ),
  endpointId: Schema.String.annotate({ jsonSchemaExamples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  endpointUid: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ).annotate({ jsonSchemaExamples: ['unique-ep-identifier'] }),
  ),
  failSince: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
}).annotate({
  description: 'Sent when an endpoint has been automatically disabled after continuous failures.',
})

export type EndpointDisabledEventData = Schema.Schema.Type<typeof EndpointDisabledEventDataSchema>

export const EndpointDisabledEventSchema = Schema.Struct({
  data: EndpointDisabledEventDataSchema,
  type: Schema.Literal('endpoint.disabled').pipe(
    Schema.withDecodingDefault(Effect.succeed('endpoint.disabled')),
  ),
}).annotate({
  description: 'Sent when an endpoint has been automatically disabled after continuous failures.',
})

export type EndpointDisabledEvent = Schema.Schema.Type<typeof EndpointDisabledEventSchema>

export const EndpointUpdatedEventDataSchema = Schema.Struct({
  appId: Schema.String.annotate({ jsonSchemaExamples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  appUid: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ).annotate({ jsonSchemaExamples: ['unique-app-identifier'] }),
  ),
  endpointId: Schema.String.annotate({ jsonSchemaExamples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  endpointUid: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ).annotate({ jsonSchemaExamples: ['unique-ep-identifier'] }),
  ),
}).annotate({ description: 'Sent when an endpoint is created, updated, or deleted' })

export type EndpointUpdatedEventData = Schema.Schema.Type<typeof EndpointUpdatedEventDataSchema>

export const EndpointUpdatedEventSchema = Schema.Struct({
  data: EndpointUpdatedEventDataSchema,
  type: Schema.Literal('endpoint.updated').pipe(
    Schema.withDecodingDefault(Effect.succeed('endpoint.updated')),
  ),
}).annotate({ description: 'Sent when an endpoint is updated.' })

export type EndpointUpdatedEvent = Schema.Schema.Type<typeof EndpointUpdatedEventSchema>

export const MessageAttempetLastSchema = Schema.Struct({
  id: Schema.String.annotate({ jsonSchemaExamples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  responseStatusCode: Schema.Number.check(Schema.isInt()),
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export type MessageAttempetLast = Schema.Schema.Type<typeof MessageAttempetLastSchema>

export const MessageAttemptExhaustedEventDataSchema = Schema.Struct({
  appId: Schema.String.annotate({ jsonSchemaExamples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  appUid: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ).annotate({ jsonSchemaExamples: ['unique-app-identifier'] }),
  ),
  msgId: Schema.String.annotate({ jsonSchemaExamples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  msgEventId: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ).annotate({ jsonSchemaExamples: ['unique-msg-identifier'] }),
  ),
  endpointId: Schema.String.annotate({ jsonSchemaExamples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  lastAttempt: MessageAttempetLastSchema,
}).annotate({
  description:
    'Sent when a message delivery has failed (all of the retry attempts have been exhausted) as a "message.attempt.exhausted" type or after it\'s failed four times as a "message.attempt.failing" event.',
})

export type MessageAttemptExhaustedEventData = Schema.Schema.Type<
  typeof MessageAttemptExhaustedEventDataSchema
>

export const MessageAttemptExhaustedEventSchema = Schema.Struct({
  data: MessageAttemptExhaustedEventDataSchema,
  type: Schema.Literal('message.attempt.exhausted').pipe(
    Schema.withDecodingDefault(Effect.succeed('message.attempt.exhausted')),
  ),
}).annotate({
  description:
    'Sent when a message delivery has failed (all of the retry attempts have been exhausted).',
})

export type MessageAttemptExhaustedEvent = Schema.Schema.Type<
  typeof MessageAttemptExhaustedEventSchema
>

export const MessageAttemptFailingEventDataSchema = Schema.Struct({
  appId: Schema.String.annotate({ jsonSchemaExamples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  appUid: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ).annotate({ jsonSchemaExamples: ['unique-app-identifier'] }),
  ),
  msgId: Schema.String.annotate({ jsonSchemaExamples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  msgEventId: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ).annotate({ jsonSchemaExamples: ['unique-msg-identifier'] }),
  ),
  endpointId: Schema.String.annotate({ jsonSchemaExamples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  lastAttempt: MessageAttempetLastSchema,
}).annotate({
  description:
    'Sent when a message delivery has failed (all of the retry attempts have been exhausted) as a "message.attempt.exhausted" type or after it\'s failed four times as a "message.attempt.failing" event.',
})

export type MessageAttemptFailingEventData = Schema.Schema.Type<
  typeof MessageAttemptFailingEventDataSchema
>

export const MessageAttemptFailingEventSchema = Schema.Struct({
  data: MessageAttemptFailingEventDataSchema,
  type: Schema.Literal('message.attempt.failing').pipe(
    Schema.withDecodingDefault(Effect.succeed('message.attempt.failing')),
  ),
}).annotate({
  description:
    "Sent after a message has been failing for a few times.\nIt's sent on the fourth failure. It complements `message.attempt.exhausted` which is sent after the last failure.",
})

export type MessageAttemptFailingEvent = Schema.Schema.Type<typeof MessageAttemptFailingEventSchema>

export const MessageAttemptRecoveredEventDataSchema = Schema.Struct({
  appId: Schema.String.annotate({ jsonSchemaExamples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  appUid: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ).annotate({ jsonSchemaExamples: ['unique-app-identifier'] }),
  ),
  msgId: Schema.String.annotate({ jsonSchemaExamples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  msgEventId: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ).annotate({ jsonSchemaExamples: ['unique-msg-identifier'] }),
  ),
  endpointId: Schema.String.annotate({ jsonSchemaExamples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  lastAttempt: MessageAttempetLastSchema,
}).annotate({
  description:
    'Sent when a message delivery has failed (all of the retry attempts have been exhausted) as a "message.attempt.exhausted" type or after it\'s failed four times as a "message.attempt.failing" event.',
})

export type MessageAttemptRecoveredEventData = Schema.Schema.Type<
  typeof MessageAttemptRecoveredEventDataSchema
>

export const MessageAttemptRecoveredEventSchema = Schema.Struct({
  data: MessageAttemptRecoveredEventDataSchema,
  type: Schema.Literal('message.attempt.recovered').pipe(
    Schema.withDecodingDefault(Effect.succeed('message.attempt.recovered')),
  ),
}).annotate({
  description:
    'Sent on a successful dispatch after an earlier failure op webhook has already been sent.',
})

export type MessageAttemptRecoveredEvent = Schema.Schema.Type<
  typeof MessageAttemptRecoveredEventSchema
>

export const HttpErrorOutSchema = Schema.Struct({ code: Schema.String, detail: Schema.String })

export type HttpErrorOut = Schema.Schema.Type<typeof HttpErrorOutSchema>

export const ValidationErrorItemSchema = Schema.Struct({
  loc: Schema.Array(Schema.String).annotate({
    description:
      'The location as a [`Vec`] of [`String`]s -- often in the form `["body", "field_name"]`, `["query", "field_name"]`, etc. They may, however, be arbitrarily deep.',
  }),
  msg: Schema.String.annotate({
    description: 'The message accompanying the validation error item.',
  }),
  type: Schema.String.annotate({
    description:
      'The type of error, often "type_error" or "value_error", but sometimes with more context like as "value_error.number.not_ge"',
  }),
}).annotate({
  description:
    'Validation errors have their own schema to provide context for invalid requests eg. mismatched types and out of bounds values. There may be any number of these per 422 UNPROCESSABLE ENTITY error.',
})

export type ValidationErrorItem = Schema.Schema.Type<typeof ValidationErrorItemSchema>

export const HTTPValidationErrorSchema = Schema.Struct({
  detail: Schema.Array(ValidationErrorItemSchema),
})

export type HTTPValidationError = Schema.Schema.Type<typeof HTTPValidationErrorSchema>

export const ApplicationInSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ jsonSchemaExamples: ['My first application'] }),
  throttleRate: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description:
        "Maximum messages per second to send to this application's endpoints.\n\nOutgoing messages will be throttled to this rate.",
    }),
  ),
  uid: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ).annotate({
      description: 'Optional unique identifier for the application',
      jsonSchemaExamples: ['unique-app-identifier'],
    }),
  ),
  metadata: Schema.Record(Schema.String, Schema.String).pipe(
    Schema.withDecodingDefault(Effect.succeed({})),
  ),
})

export type ApplicationIn = Schema.Schema.Type<typeof ApplicationInSchema>

export const AppPortalAccessInSchema = Schema.Struct({
  featureFlags: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['cool-new-feature'] }),
    )
      .check(Schema.isUnique())
      .annotate({
        description: 'The set of feature flags the created token will have access to.',
        jsonSchemaExamples: [[]],
      }),
  ),
  application: Schema.optionalKey(
    Schema.NullOr(ApplicationInSchema).annotate({
      description:
        'Optionally creates a new application alongside the message.\n\nIf the application id or uid that is used in the path already exists, this argument is ignored.',
    }),
  ),
})

export type AppPortalAccessIn = Schema.Schema.Type<typeof AppPortalAccessInSchema>

export const AppPortalAccessOutSchema = Schema.Struct({
  url: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 65536, {
      expected: 'a string of at most 65536 characters',
    }),
  ).annotate({
    jsonSchemaExamples: ['https://app.svix.com/login#key=eyJhcHBJZCI6ICJhcHBfMXRSdFl'],
  }),
  token: Schema.String.annotate({ jsonSchemaExamples: ['appsk_kV3ts5tKPNJN4Dl25cMTfUNdmabxbX0O'] }),
})

export type AppPortalAccessOut = Schema.Schema.Type<typeof AppPortalAccessOutSchema>

export const ApplicationOutSchema = Schema.Struct({
  uid: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ).annotate({ jsonSchemaExamples: ['unique-app-identifier'] }),
  ),
  name: Schema.String.annotate({ jsonSchemaExamples: ['My first application'] }),
  throttleRate: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description:
        "Maximum messages per second to send to this application's endpoints.\n\nOutgoing messages will be throttled to this rate.",
    }),
  ),
  id: Schema.String.annotate({ jsonSchemaExamples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  metadata: Schema.Record(Schema.String, Schema.String),
})

export type ApplicationOut = Schema.Schema.Type<typeof ApplicationOutSchema>

export const OrderingSchema = Schema.Literals(['ascending', 'descending']).annotate({
  description: 'Defines the ordering in a listing of results.',
})

export type Ordering = Schema.Schema.Type<typeof OrderingSchema>

export const ListResponseApplicationOutSchema = Schema.Struct({
  data: Schema.Array(ApplicationOutSchema),
  iterator: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['iterator'] }),
  ),
  prevIterator: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['-iterator'] }),
  ),
  done: Schema.Boolean,
})

export type ListResponseApplicationOut = Schema.Schema.Type<typeof ListResponseApplicationOutSchema>

export const ApplicationPatchSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  throttleRate: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description:
        "Maximum messages per second to send to this application's endpoints.\n\nOutgoing messages will be throttled to this rate.",
    }),
  ),
  uid: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ).annotate({ jsonSchemaExamples: ['unique-app-identifier'] }),
  ),
  metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
})

export type ApplicationPatch = Schema.Schema.Type<typeof ApplicationPatchSchema>

export const EndpointInSchema = Schema.Struct({
  description: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    jsonSchemaExamples: ['An example endpoint name'],
  }),
  throttleRate: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description:
        'Maximum messages per second to send to this endpoint.\n\nOutgoing messages will be throttled to this rate.',
    }),
  ),
  uid: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ).annotate({
      description: 'Optional unique identifier for the endpoint',
      jsonSchemaExamples: ['unique-ep-identifier'],
    }),
  ),
  url: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 65536, {
      expected: 'a string of at most 65536 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['https://example.com/webhook/'] }),
  disabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    jsonSchemaExamples: [false],
  }),
  eventTypes: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.String.check(
          Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
          Schema.makeFilter((input) => [...input].length <= 256, {
            expected: 'a string of at most 256 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['user.signup'] }),
      ).check(Schema.isMinLength(1), Schema.isUnique()),
    ).annotate({ jsonSchemaExamples: [['user.signup', 'user.deleted']] }),
  ),
  channels: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.String.check(
          Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
          Schema.makeFilter((input) => [...input].length <= 128, {
            expected: 'a string of at most 128 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['project_1337'] }),
      ).check(Schema.isMinLength(1), Schema.isMaxLength(10), Schema.isUnique()),
    ).annotate({
      description: 'List of message channels this endpoint listens to (omit for all)',
      jsonSchemaExamples: [['project_123', 'group_2']],
    }),
  ),
  secret: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(Schema.isPattern(/^(whsec_)?[a-zA-Z0-9+\/=]{32,100}$/)),
    ).annotate({
      description:
        "The endpoint's verification secret. If `null` is passed, a secret is automatically generated. Format: `base64` encoded random bytes optionally prefixed with `whsec_`. Recommended size: 24.",
      jsonSchemaExamples: ['whsec_C2FVsBQIhrscChlQIMV+b5sSYspob7oD'],
    }),
  ),
  metadata: Schema.Record(Schema.String, Schema.String).pipe(
    Schema.withDecodingDefault(Effect.succeed({})),
  ),
})

export type EndpointIn = Schema.Schema.Type<typeof EndpointInSchema>

export const EndpointOutSchema = Schema.Struct({
  id: Schema.String.annotate({ jsonSchemaExamples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  metadata: Schema.Record(Schema.String, Schema.String),
  description: Schema.String.annotate({ description: 'An example endpoint name' }),
  throttleRate: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description:
        'Maximum messages per second to send to this endpoint.\n\nOutgoing messages will be throttled to this rate.',
    }),
  ),
  uid: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ).annotate({
      description: 'Optional unique identifier for the endpoint',
      jsonSchemaExamples: ['unique-ep-identifier'],
    }),
  ),
  url: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 65536, {
      expected: 'a string of at most 65536 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['https://example.com/webhook/'] }),
  disabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    jsonSchemaExamples: [false],
  }),
  eventTypes: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.String.check(
          Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
          Schema.makeFilter((input) => [...input].length <= 256, {
            expected: 'a string of at most 256 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['user.signup'] }),
      ).check(Schema.isMinLength(1), Schema.isUnique()),
    ).annotate({ jsonSchemaExamples: [['user.signup', 'user.deleted']] }),
  ),
  channels: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.String.check(
          Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
          Schema.makeFilter((input) => [...input].length <= 128, {
            expected: 'a string of at most 128 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['project_1337'] }),
      ).check(Schema.isMinLength(1), Schema.isMaxLength(10), Schema.isUnique()),
    ).annotate({
      description: 'List of message channels this endpoint listens to (omit for all)',
      jsonSchemaExamples: [['project_123', 'group_2']],
    }),
  ),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  expiry: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'When the endpoint expires, if ever.\n\nThis field currently exists only for compatibility with the Svix Cloud API. If you want expiring endpoints in Svix Server OSS, please open an issue.',
    }),
  ),
})

export type EndpointOut = Schema.Schema.Type<typeof EndpointOutSchema>

export const ListResponseEndpointOutSchema = Schema.Struct({
  data: Schema.Array(EndpointOutSchema),
  iterator: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['iterator'] }),
  ),
  prevIterator: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['-iterator'] }),
  ),
  done: Schema.Boolean,
})

export type ListResponseEndpointOut = Schema.Schema.Type<typeof ListResponseEndpointOutSchema>

export const EndpointUpdateSchema = Schema.Struct({
  description: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    jsonSchemaExamples: ['An example endpoint name'],
  }),
  throttleRate: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description:
        'Maximum messages per second to send to this endpoint.\n\nOutgoing messages will be throttled to this rate.',
    }),
  ),
  uid: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ).annotate({
      description: 'Optional unique identifier for the endpoint',
      jsonSchemaExamples: ['unique-ep-identifier'],
    }),
  ),
  url: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 65536, {
      expected: 'a string of at most 65536 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['https://example.com/webhook/'] }),
  disabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    jsonSchemaExamples: [false],
  }),
  eventTypes: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.String.check(
          Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
          Schema.makeFilter((input) => [...input].length <= 256, {
            expected: 'a string of at most 256 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['user.signup'] }),
      ).check(Schema.isMinLength(1), Schema.isUnique()),
    ).annotate({ jsonSchemaExamples: [['user.signup', 'user.deleted']] }),
  ),
  channels: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.String.check(
          Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
          Schema.makeFilter((input) => [...input].length <= 128, {
            expected: 'a string of at most 128 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['project_1337'] }),
      ).check(Schema.isMinLength(1), Schema.isMaxLength(10), Schema.isUnique()),
    ).annotate({
      description: 'List of message channels this endpoint listens to (omit for all)',
      jsonSchemaExamples: [['project_123', 'group_2']],
    }),
  ),
  metadata: Schema.Record(Schema.String, Schema.String).pipe(
    Schema.withDecodingDefault(Effect.succeed({})),
  ),
})

export type EndpointUpdate = Schema.Schema.Type<typeof EndpointUpdateSchema>

export const EndpointPatchSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String),
  throttleRate: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description:
        'Maximum messages per second to send to this endpoint.\n\nOutgoing messages will be throttled to this rate.',
    }),
  ),
  uid: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ).annotate({ jsonSchemaExamples: ['unique-ep-identifier'] }),
  ),
  url: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  disabled: Schema.optionalKey(Schema.Boolean),
  eventTypes: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.String.check(
          Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
          Schema.makeFilter((input) => [...input].length <= 256, {
            expected: 'a string of at most 256 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['user.signup'] }),
      ).check(Schema.isUnique()),
    ),
  ),
  channels: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.String.check(
          Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
          Schema.makeFilter((input) => [...input].length <= 128, {
            expected: 'a string of at most 128 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['project_1337'] }),
      ).check(Schema.isUnique()),
    ),
  ),
  metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
})

export type EndpointPatch = Schema.Schema.Type<typeof EndpointPatchSchema>

export const EndpointSecretOutSchema = Schema.Struct({
  key: Schema.String.check(Schema.isPattern(/^(whsec_)?[a-zA-Z0-9+\/=]{32,100}$/)).annotate({
    description:
      "The endpoint's verification secret. If `null` is passed, a secret is automatically generated. Format: `base64` encoded random bytes optionally prefixed with `whsec_`. Recommended size: 24.",
    jsonSchemaExamples: ['whsec_C2FVsBQIhrscChlQIMV+b5sSYspob7oD'],
  }),
})

export type EndpointSecretOut = Schema.Schema.Type<typeof EndpointSecretOutSchema>

export const EndpointSecretRotateInSchema = Schema.Struct({
  key: Schema.NullOr(Schema.String.check(Schema.isPattern(/^(whsec_)?[a-zA-Z0-9+\/=]{32,100}$/)))
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({
      description:
        "The endpoint's verification secret. If `null` is passed, a secret is automatically generated. Format: `base64` encoded random bytes optionally prefixed with `whsec_`. Recommended size: 24.",
      jsonSchemaExamples: ['whsec_C2FVsBQIhrscChlQIMV+b5sSYspob7oD'],
    }),
  gracePeriodSeconds: Schema.NullOr(
    Schema.Number.check(
      Schema.isUint32(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(604800),
    ),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(86400)))
    .annotate({
      description:
        'How long the old secret will be valid for, in seconds.\n\nValid values are between 0 (immediate expiry) and 7 days. The default is 24 hours.',
    }),
})

export type EndpointSecretRotateIn = Schema.Schema.Type<typeof EndpointSecretRotateInSchema>

export const EndpointStatsRangeSchema = Schema.Struct({
  since: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  until: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
})

export type EndpointStatsRange = Schema.Schema.Type<typeof EndpointStatsRangeSchema>

export const EndpointStatsSchema = Schema.Struct({
  success: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  pending: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  sending: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  fail: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  canceled: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
})

export type EndpointStats = Schema.Schema.Type<typeof EndpointStatsSchema>

export const EventExampleInSchema = Schema.Struct({
  eventType: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['user.signup'] }),
})

export type EventExampleIn = Schema.Schema.Type<typeof EventExampleInSchema>

export const MessageOutSchema = Schema.Struct({
  eventId: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ).annotate({
      description: 'Optional unique identifier for the message',
      jsonSchemaExamples: ['unique-msg-identifier'],
    }),
  ),
  eventType: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['user.signup'] }),
  payload: Schema.Unknown.annotate({
    jsonSchemaExamples: [{ email: 'test@example.com', username: 'test_user' }],
  }),
  channels: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.String.check(
          Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
          Schema.makeFilter((input) => [...input].length <= 128, {
            expected: 'a string of at most 128 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['project_1337'] }),
      ).check(Schema.isMinLength(1), Schema.isMaxLength(5), Schema.isUnique()),
    ).annotate({
      description: 'List of free-form identifiers that endpoints can filter by',
      jsonSchemaExamples: [['project_123', 'group_2']],
    }),
  ),
  id: Schema.String.annotate({ jsonSchemaExamples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export type MessageOut = Schema.Schema.Type<typeof MessageOutSchema>

export const RecoverInSchema = Schema.Struct({
  since: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  until: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
})

export type RecoverIn = Schema.Schema.Type<typeof RecoverInSchema>

export const BackgroundTaskStatusSchema = Schema.Literal('running')

export type BackgroundTaskStatus = Schema.Schema.Type<typeof BackgroundTaskStatusSchema>

export const BackgroundTaskTypeSchema = Schema.Literal('endpoint.recover')

export type BackgroundTaskType = Schema.Schema.Type<typeof BackgroundTaskTypeSchema>

export const RecoverOutSchema = Schema.Struct({
  id: Schema.String,
  status: BackgroundTaskStatusSchema,
  task: BackgroundTaskTypeSchema,
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export type RecoverOut = Schema.Schema.Type<typeof RecoverOutSchema>

export const EndpointHeadersOutSchema = Schema.Struct({
  headers: Schema.Record(Schema.String, Schema.String).annotate({
    jsonSchemaExamples: [{ 'X-Example': '123', 'X-Foobar': 'Bar' }],
  }),
  sensitive: Schema.Array(Schema.String)
    .check(Schema.isUnique())
    .annotate({ jsonSchemaExamples: [['Authorization']] }),
}).annotate({
  description:
    'The value of the headers is returned in the `headers` field.\n\nSensitive headers that have been redacted are returned in the sensitive field.',
})

export type EndpointHeadersOut = Schema.Schema.Type<typeof EndpointHeadersOutSchema>

export const EndpointHeadersPatchInSchema = Schema.Struct({
  headers: Schema.Record(Schema.String, Schema.NullOr(Schema.String)).annotate({
    jsonSchemaExamples: [{ 'X-Example': '123', 'X-Foobar': 'Bar' }],
  }),
})

export type EndpointHeadersPatchIn = Schema.Schema.Type<typeof EndpointHeadersPatchInSchema>

export const EndpointHeadersInSchema = Schema.Struct({
  headers: Schema.Record(Schema.String, Schema.String).annotate({
    jsonSchemaExamples: [{ 'X-Example': '123', 'X-Foobar': 'Bar' }],
  }),
})

export type EndpointHeadersIn = Schema.Schema.Type<typeof EndpointHeadersInSchema>

export const EventTypeInSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['user.signup'] }),
  description: Schema.String.annotate({ jsonSchemaExamples: ['A user has signed up'] }),
  archived: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    jsonSchemaExamples: [false],
  }),
  deprecated: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  schemas: Schema.optionalKey(
    Schema.NullOr(Schema.Record(Schema.String, Schema.Unknown)).annotate({
      description: 'The schema for the event type for a specific version as a JSON schema.',
      jsonSchemaExamples: [
        {
          '1': {
            description: 'An invoice was paid by a user',
            properties: {
              invoiceId: { description: 'The invoice id', type: 'string' },
              userId: { description: 'The user id', type: 'string' },
            },
            required: ['invoiceId', 'userId'],
            title: 'Invoice Paid Event',
            type: 'object',
          },
        },
      ],
    }),
  ),
  featureFlag: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ).annotate({ jsonSchemaExamples: ['cool-new-feature'] }),
  ),
})

export type EventTypeIn = Schema.Schema.Type<typeof EventTypeInSchema>

export const EventTypeOutSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['user.signup'] }),
  description: Schema.String.annotate({ jsonSchemaExamples: ['A user has signed up'] }),
  archived: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    jsonSchemaExamples: [false],
  }),
  deprecated: Schema.Boolean,
  schemas: Schema.optionalKey(
    Schema.NullOr(Schema.Record(Schema.String, Schema.Unknown)).annotate({
      description: 'The schema for the event type for a specific version as a JSON schema.',
      jsonSchemaExamples: [
        {
          '1': {
            description: 'An invoice was paid by a user',
            properties: {
              invoiceId: { description: 'The invoice id', type: 'string' },
              userId: { description: 'The user id', type: 'string' },
            },
            required: ['invoiceId', 'userId'],
            title: 'Invoice Paid Event',
            type: 'object',
          },
        },
      ],
    }),
  ),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  featureFlag: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ).annotate({ jsonSchemaExamples: ['cool-new-feature'] }),
  ),
})

export type EventTypeOut = Schema.Schema.Type<typeof EventTypeOutSchema>

export const ListResponseEventTypeOutSchema = Schema.Struct({
  data: Schema.Array(EventTypeOutSchema),
  iterator: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['iterator'] }),
  ),
  prevIterator: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['-iterator'] }),
  ),
  done: Schema.Boolean,
})

export type ListResponseEventTypeOut = Schema.Schema.Type<typeof ListResponseEventTypeOutSchema>

export const EventTypeUpdateSchema = Schema.Struct({
  description: Schema.String.annotate({ jsonSchemaExamples: ['A user has signed up'] }),
  archived: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    jsonSchemaExamples: [false],
  }),
  deprecated: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  schemas: Schema.optionalKey(
    Schema.NullOr(Schema.Record(Schema.String, Schema.Unknown)).annotate({
      description: 'The schema for the event type for a specific version as a JSON schema.',
      jsonSchemaExamples: [
        {
          '1': {
            description: 'An invoice was paid by a user',
            properties: {
              invoiceId: { description: 'The invoice id', type: 'string' },
              userId: { description: 'The user id', type: 'string' },
            },
            required: ['invoiceId', 'userId'],
            title: 'Invoice Paid Event',
            type: 'object',
          },
        },
      ],
    }),
  ),
  featureFlag: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ).annotate({ jsonSchemaExamples: ['cool-new-feature'] }),
  ),
})

export type EventTypeUpdate = Schema.Schema.Type<typeof EventTypeUpdateSchema>

export const EventTypePatchSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String),
  archived: Schema.optionalKey(Schema.Boolean),
  deprecated: Schema.optionalKey(Schema.Boolean),
  schemas: Schema.optionalKey(
    Schema.NullOr(Schema.Record(Schema.String, Schema.Unknown)).annotate({
      jsonSchemaExamples: [
        {
          description: 'An invoice was paid by a user',
          properties: {
            invoiceId: { description: 'The invoice id', type: 'string' },
            userId: { description: 'The user id', type: 'string' },
          },
          required: ['invoiceId', 'userId'],
          title: 'Invoice Paid Event',
          type: 'object',
        },
      ],
    }),
  ),
  featureFlag: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ).annotate({ jsonSchemaExamples: ['cool-new-feature'] }),
  ),
})

export type EventTypePatch = Schema.Schema.Type<typeof EventTypePatchSchema>

export const MessageInSchema = Schema.Struct({
  eventId: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ).annotate({
      description: 'Optional unique identifier for the message',
      jsonSchemaExamples: ['unique-msg-identifier'],
    }),
  ),
  eventType: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['user.signup'] }),
  payload: Schema.Unknown.annotate({
    jsonSchemaExamples: [{ email: 'test@example.com', username: 'test_user' }],
  }),
  channels: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.String.check(
          Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
          Schema.makeFilter((input) => [...input].length <= 128, {
            expected: 'a string of at most 128 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['project_1337'] }),
      ).check(Schema.isMinLength(1), Schema.isMaxLength(5), Schema.isUnique()),
    ).annotate({
      description: 'List of free-form identifiers that endpoints can filter by',
      jsonSchemaExamples: [['project_123', 'group_2']],
    }),
  ),
  payloadRetentionPeriod: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(5n),
      Schema.isLessThanOrEqualToBigInt(90n),
    )
    .pipe(Schema.withDecodingDefault(Effect.succeed(90n)))
    .annotate({ jsonSchemaExamples: [90] }),
  application: Schema.optionalKey(
    Schema.NullOr(ApplicationInSchema).annotate({
      description:
        'Optionally creates a new application alongside the message.\n\nIf the application id or uid that is used in the path already exists, this argument is ignored.',
    }),
  ),
})

export type MessageIn = Schema.Schema.Type<typeof MessageInSchema>

export const ListResponseMessageOutSchema = Schema.Struct({
  data: Schema.Array(MessageOutSchema),
  iterator: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['iterator'] }),
  ),
  prevIterator: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['-iterator'] }),
  ),
  done: Schema.Boolean,
})

export type ListResponseMessageOut = Schema.Schema.Type<typeof ListResponseMessageOutSchema>

export const BulkExpungeContentsInSchema = Schema.Struct({
  ids: Schema.Array(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['unique-msg-identifier'] }),
  )
    .check(Schema.isUnique())
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({ description: 'Message ID or UID to delete' }),
})

export type BulkExpungeContentsIn = Schema.Schema.Type<typeof BulkExpungeContentsInSchema>

export const BulkExpungeStatusSchema = Schema.Literals(['expunged', 'not-found'])

export type BulkExpungeStatus = Schema.Schema.Type<typeof BulkExpungeStatusSchema>

export const BulkExpungeContentsOutSchema = Schema.Struct({
  results: Schema.Record(Schema.String, BulkExpungeStatusSchema).annotate({
    description: 'Results of expunging (by ID)',
  }),
})

export type BulkExpungeContentsOut = Schema.Schema.Type<typeof BulkExpungeContentsOutSchema>

export const MessageStatusSchema = Schema.Literals([0, 1, 2, 3]).annotate({
  description:
    'The sending status of the message:\n- Success = 0\n- Pending = 1\n- Fail = 2\n- Sending = 3',
})

export type MessageStatus = Schema.Schema.Type<typeof MessageStatusSchema>

export const MessageStatusTextSchema = Schema.Literals(['success', 'pending', 'fail', 'sending'])

export type MessageStatusText = Schema.Schema.Type<typeof MessageStatusTextSchema>

export const MessageAttemptTriggerTypeSchema = Schema.Literals([0, 1]).annotate({
  description: 'The reason an attempt was made:\n- Scheduled = 0\n- Manual = 1',
})

export type MessageAttemptTriggerType = Schema.Schema.Type<typeof MessageAttemptTriggerTypeSchema>

export const MessageAttemptOutSchema = Schema.Struct({
  url: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 65536, {
      expected: 'a string of at most 65536 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['https://example.com/webhook/'] }),
  response: Schema.String.annotate({ jsonSchemaExamples: ['{}'] }),
  responseStatusCode: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [200] }),
  responseDurationMs: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Response duration in milliseconds.' }),
  status: MessageStatusSchema,
  statusText: MessageStatusTextSchema,
  triggerType: MessageAttemptTriggerTypeSchema,
  msgId: Schema.String.annotate({ jsonSchemaExamples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  endpointId: Schema.String.annotate({ jsonSchemaExamples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  id: Schema.String.annotate({ jsonSchemaExamples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export type MessageAttemptOut = Schema.Schema.Type<typeof MessageAttemptOutSchema>

export const MessageEndpointOutSchema = Schema.Struct({
  id: Schema.String.annotate({ jsonSchemaExamples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  status: MessageStatusSchema,
  statusText: MessageStatusTextSchema,
  nextAttempt: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  description: Schema.String.annotate({ description: 'An example endpoint name' }),
  throttleRate: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description:
        'Maximum messages per second to send to this endpoint.\n\nOutgoing messages will be throttled to this rate.',
    }),
  ),
  uid: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ).annotate({
      description: 'Optional unique identifier for the endpoint',
      jsonSchemaExamples: ['unique-ep-identifier'],
    }),
  ),
  url: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 65536, {
      expected: 'a string of at most 65536 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['https://example.com/webhook/'] }),
  disabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    jsonSchemaExamples: [false],
  }),
  eventTypes: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.String.check(
          Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
          Schema.makeFilter((input) => [...input].length <= 256, {
            expected: 'a string of at most 256 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['user.signup'] }),
      ).check(Schema.isMinLength(1), Schema.isUnique()),
    ).annotate({ jsonSchemaExamples: [['user.signup', 'user.deleted']] }),
  ),
  channels: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.String.check(
          Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
          Schema.makeFilter((input) => [...input].length <= 128, {
            expected: 'a string of at most 128 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['project_1337'] }),
      ).check(Schema.isMinLength(1), Schema.isMaxLength(10), Schema.isUnique()),
    ).annotate({
      description: 'List of message channels this endpoint listens to (omit for all)',
      jsonSchemaExamples: [['project_123', 'group_2']],
    }),
  ),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  expiry: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'When the endpoint expires, if ever.\n\nThis field currently exists only for compatibility with the Svix Cloud API. If you want expiring endpoints in Svix Server OSS, please open an issue.',
    }),
  ),
})

export type MessageEndpointOut = Schema.Schema.Type<typeof MessageEndpointOutSchema>

export const ListResponseMessageEndpointOutSchema = Schema.Struct({
  data: Schema.Array(MessageEndpointOutSchema),
  iterator: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['iterator'] }),
  ),
  prevIterator: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['-iterator'] }),
  ),
  done: Schema.Boolean,
})

export type ListResponseMessageEndpointOut = Schema.Schema.Type<
  typeof ListResponseMessageEndpointOutSchema
>

export const EmptyResponseSchema = Schema.Struct({})

export type EmptyResponse = Schema.Schema.Type<typeof EmptyResponseSchema>

export const EndpointMessageOutSchema = Schema.Struct({
  status: MessageStatusSchema,
  statusText: MessageStatusTextSchema,
  nextAttempt: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  eventId: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    ).annotate({
      description: 'Optional unique identifier for the message',
      jsonSchemaExamples: ['unique-msg-identifier'],
    }),
  ),
  eventType: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['user.signup'] }),
  payload: Schema.Unknown.annotate({
    jsonSchemaExamples: [{ email: 'test@example.com', username: 'test_user' }],
  }),
  channels: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.String.check(
          Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
          Schema.makeFilter((input) => [...input].length <= 128, {
            expected: 'a string of at most 128 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['project_1337'] }),
      ).check(Schema.isMinLength(1), Schema.isMaxLength(5), Schema.isUnique()),
    ).annotate({
      description: 'List of free-form identifiers that endpoints can filter by',
      jsonSchemaExamples: [['project_123', 'group_2']],
    }),
  ),
  id: Schema.String.annotate({ jsonSchemaExamples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
}).annotate({
  description:
    'A model containing information on a given message plus additional fields on the last attempt for that message.',
})

export type EndpointMessageOut = Schema.Schema.Type<typeof EndpointMessageOutSchema>

export const ListResponseEndpointMessageOutSchema = Schema.Struct({
  data: Schema.Array(EndpointMessageOutSchema),
  iterator: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['iterator'] }),
  ),
  prevIterator: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['-iterator'] }),
  ),
  done: Schema.Boolean,
})

export type ListResponseEndpointMessageOut = Schema.Schema.Type<
  typeof ListResponseEndpointMessageOutSchema
>

export const StatusCodeClassSchema = Schema.Literals([0, 100, 200, 300, 400, 500]).annotate({
  description:
    'The different classes of HTTP status codes:\n- CodeNone = 0\n- Code1xx = 100\n- Code2xx = 200\n- Code3xx = 300\n- Code4xx = 400\n- Code5xx = 500',
})

export type StatusCodeClass = Schema.Schema.Type<typeof StatusCodeClassSchema>

export const ListResponseMessageAttemptOutSchema = Schema.Struct({
  data: Schema.Array(MessageAttemptOutSchema),
  iterator: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['iterator'] }),
  ),
  prevIterator: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['-iterator'] }),
  ),
  done: Schema.Boolean,
})

export type ListResponseMessageAttemptOut = Schema.Schema.Type<
  typeof ListResponseMessageAttemptOutSchema
>

export const HTTPBearerSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  description: 'HTTP Bearer token passed in the `Authorization` header',
}

export const getApiV1HealthPingHandler = defineHandler({})

export const headApiV1HealthPingHandler = defineHandler({})

export const getApiV1HealthHandler = defineHandler({})

export const headApiV1HealthHandler = defineHandler({})

export const postApiV1AuthLogoutHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
  ),
})

export const postApiV1AuthAppPortalAccessAppIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      app_id: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['unique-app-identifier'] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(AppPortalAccessInSchema),
  response: Schema.toStandardSchemaV1(AppPortalAccessOutSchema),
})

export const getApiV1AppHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
          Schema.isGreaterThanOrEqualToBigInt(0n),
        ).annotate({ description: 'Limit the number of returned items' }),
      ),
      iterator: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'The iterator returned from a prior invocation',
          jsonSchemaExamples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      ),
      order: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.NullOr(OrderingSchema)),
        ).annotate({ description: 'The sorting order of the returned items' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListResponseApplicationOutSchema),
})

export const postApiV1AppHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      get_if_exists: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({
          description:
            "Get an existing application, or create a new one if doesn't exist. It's two separate functions in the libs.",
        }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(ApplicationInSchema),
  response: Schema.toStandardSchemaV1(ApplicationOutSchema),
})

export const getApiV1AppAppIdHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ApplicationOutSchema),
})

export const putApiV1AppAppIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      app_id: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['unique-app-identifier'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(ApplicationInSchema),
  response: Schema.toStandardSchemaV1(ApplicationOutSchema),
})

export const deleteApiV1AppAppIdHandler = defineHandler({})

export const patchApiV1AppAppIdHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ApplicationPatchSchema),
  response: Schema.toStandardSchemaV1(ApplicationOutSchema),
})

export const getApiV1AppAppIdEndpointHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      app_id: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['unique-app-identifier'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
          Schema.isGreaterThanOrEqualToBigInt(0n),
        ).annotate({ description: 'Limit the number of returned items' }),
      ),
      iterator: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'The iterator returned from a prior invocation',
          jsonSchemaExamples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      ),
      order: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.NullOr(OrderingSchema)),
        ).annotate({ description: 'The sorting order of the returned items' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListResponseEndpointOutSchema),
})

export const postApiV1AppAppIdEndpointHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      app_id: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['unique-app-identifier'] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(EndpointInSchema),
  response: Schema.toStandardSchemaV1(EndpointOutSchema),
})

export const getApiV1AppAppIdEndpointEndpointIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      app_id: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['unique-app-identifier'] }),
      endpoint_id: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['unique-ep-identifier'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(EndpointOutSchema),
})

export const putApiV1AppAppIdEndpointEndpointIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      app_id: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['unique-app-identifier'] }),
      endpoint_id: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['unique-ep-identifier'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(EndpointUpdateSchema),
  response: Schema.toStandardSchemaV1(EndpointOutSchema),
})

export const deleteApiV1AppAppIdEndpointEndpointIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      app_id: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['unique-app-identifier'] }),
      endpoint_id: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['unique-ep-identifier'] }),
    }),
  ),
})

export const patchApiV1AppAppIdEndpointEndpointIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      app_id: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['unique-app-identifier'] }),
      endpoint_id: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['unique-ep-identifier'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(EndpointPatchSchema),
  response: Schema.toStandardSchemaV1(EndpointOutSchema),
})

export const getApiV1AppAppIdEndpointEndpointIdSecretHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      app_id: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['unique-app-identifier'] }),
      endpoint_id: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['unique-ep-identifier'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(EndpointSecretOutSchema),
})

export const postApiV1AppAppIdEndpointEndpointIdSecretRotateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      app_id: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['unique-app-identifier'] }),
      endpoint_id: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['unique-ep-identifier'] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(EndpointSecretRotateInSchema),
  response: Schema.toStandardSchemaV1(EndpointSecretOutSchema),
})

export const getApiV1AppAppIdEndpointEndpointIdStatsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      app_id: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['unique-app-identifier'] }),
      endpoint_id: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['unique-ep-identifier'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      since: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
      until: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(EndpointStatsSchema),
})

export const postApiV1AppAppIdEndpointEndpointIdSendExampleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      app_id: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['unique-app-identifier'] }),
      endpoint_id: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['unique-ep-identifier'] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(EventExampleInSchema),
  response: Schema.toStandardSchemaV1(MessageOutSchema),
})

export const postApiV1AppAppIdEndpointEndpointIdRecoverHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      app_id: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['unique-app-identifier'] }),
      endpoint_id: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['unique-ep-identifier'] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(RecoverInSchema),
  response: Schema.toStandardSchemaV1(RecoverOutSchema),
})

export const getApiV1AppAppIdEndpointEndpointIdHeadersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      app_id: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['unique-app-identifier'] }),
      endpoint_id: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['unique-ep-identifier'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(EndpointHeadersOutSchema),
})

export const putApiV1AppAppIdEndpointEndpointIdHeadersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      app_id: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['unique-app-identifier'] }),
      endpoint_id: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['unique-ep-identifier'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(EndpointHeadersInSchema),
})

export const patchApiV1AppAppIdEndpointEndpointIdHeadersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      app_id: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['unique-app-identifier'] }),
      endpoint_id: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['unique-ep-identifier'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(EndpointHeadersPatchInSchema),
})

export const getApiV1EventTypeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
          Schema.isGreaterThanOrEqualToBigInt(0n),
        ).annotate({ description: 'Limit the number of returned items' }),
      ),
      iterator: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ),
        ).annotate({
          description: 'The iterator returned from a prior invocation',
          jsonSchemaExamples: ['user.signup'],
        }),
      ),
      order: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.NullOr(OrderingSchema)),
        ).annotate({ description: 'The sorting order of the returned items' }),
      ),
      include_archived: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({
          description:
            'When `true` archived (deleted but not expunged) items are included in the response',
        }),
      with_content: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({
          description:
            'When `true` the full item (including the schema) is included in the response',
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListResponseEventTypeOutSchema),
})

export const postApiV1EventTypeHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(EventTypeInSchema),
  response: Schema.toStandardSchemaV1(EventTypeOutSchema),
})

export const getApiV1EventTypeEventTypeNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      event_type_name: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['user.signup'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(EventTypeOutSchema),
})

export const putApiV1EventTypeEventTypeNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      event_type_name: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['user.signup'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(EventTypeUpdateSchema),
  response: Schema.toStandardSchemaV1(EventTypeOutSchema),
})

export const deleteApiV1EventTypeEventTypeNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      event_type_name: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['user.signup'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      expunge: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({
          description:
            'By default event types are archived when "deleted". Passing this to `true` deletes them entirely.',
        }),
    }),
  ),
})

export const patchApiV1EventTypeEventTypeNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      event_type_name: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['user.signup'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(EventTypePatchSchema),
  response: Schema.toStandardSchemaV1(EventTypeOutSchema),
})

export const getApiV1AppAppIdMsgHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
          Schema.isGreaterThanOrEqualToBigInt(0n),
        ).annotate({ description: 'Limit the number of returned items' }),
      ),
      iterator: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'The iterator returned from a prior invocation',
          jsonSchemaExamples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      ),
      channel: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
        ).annotate({
          description: 'Filter response based on the channel',
          jsonSchemaExamples: ['project_1337'],
        }),
      ),
      before: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ).annotate({ description: 'Only include items created before a certain date' }),
      ),
      after: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ).annotate({ description: 'Only include items created after a certain date' }),
      ),
      with_content: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
        .annotate({ description: 'When `true` message payloads are included in the response' }),
      event_types: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(
                      Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
                      Schema.makeFilter((input) => [...input].length <= 256, {
                        expected: 'a string of at most 256 characters',
                      }),
                    ).annotate({ jsonSchemaExamples: ['user.signup'] }),
                  ).check(Schema.isUnique()),
                ),
              ),
            ),
          ),
        ).annotate({ description: 'Filter response based on the event type' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListResponseMessageOutSchema),
})

export const postApiV1AppAppIdMsgHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      app_id: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['unique-app-identifier'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      with_content: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
        .annotate({ description: 'When `true` message payloads are included in the response' }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(MessageInSchema),
  response: Schema.toStandardSchemaV1(MessageOutSchema),
})

export const getApiV1AppAppIdMsgMsgIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      app_id: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['unique-app-identifier'] }),
      msg_id: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['unique-msg-identifier'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      with_content: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
        .annotate({ description: 'When `true` message payloads are included in the response' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(MessageOutSchema),
})

export const deleteApiV1AppAppIdMsgMsgIdContentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      app_id: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['unique-app-identifier'] }),
      msg_id: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['unique-msg-identifier'] }),
    }),
  ),
})

export const postApiV1AppAppIdMsgBulkExpungeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      app_id: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['unique-app-identifier'] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(BulkExpungeContentsInSchema),
  response: Schema.toStandardSchemaV1(BulkExpungeContentsOutSchema),
})

export const getApiV1AppAppIdMsgMsgIdAttemptAttemptIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      app_id: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['unique-app-identifier'] }),
      msg_id: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['unique-msg-identifier'] }),
      attempt_id: Schema.String.annotate({
        jsonSchemaExamples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(MessageAttemptOutSchema),
})

export const deleteApiV1AppAppIdMsgMsgIdAttemptAttemptIdContentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      app_id: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['unique-app-identifier'] }),
      msg_id: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['unique-msg-identifier'] }),
      attempt_id: Schema.String.annotate({
        jsonSchemaExamples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
      }),
    }),
  ),
})

export const getApiV1AppAppIdMsgMsgIdEndpointHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      app_id: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['unique-app-identifier'] }),
      msg_id: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['unique-msg-identifier'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
          Schema.isGreaterThanOrEqualToBigInt(0n),
        ).annotate({ description: 'Limit the number of returned items' }),
      ),
      iterator: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'The iterator returned from a prior invocation',
          jsonSchemaExamples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListResponseMessageEndpointOutSchema),
})

export const postApiV1AppAppIdMsgMsgIdEndpointEndpointIdResendHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      app_id: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['unique-app-identifier'] }),
      msg_id: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['unique-msg-identifier'] }),
      endpoint_id: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['unique-ep-identifier'] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(EmptyResponseSchema),
})

export const getApiV1AppAppIdEndpointEndpointIdMsgHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      app_id: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['unique-app-identifier'] }),
      endpoint_id: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['unique-ep-identifier'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
          Schema.isGreaterThanOrEqualToBigInt(0n),
        ).annotate({ description: 'Limit the number of returned items' }),
      ),
      iterator: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'The iterator returned from a prior invocation',
          jsonSchemaExamples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      ),
      channel: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
        ).annotate({
          description: 'Filter response based on the channel',
          jsonSchemaExamples: ['project_1337'],
        }),
      ),
      status: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 3]))),
            ),
          ),
        ).annotate({ description: 'Filter response based on the delivery status' }),
      ),
      before: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ).annotate({ description: 'Only include items created before a certain date' }),
      ),
      after: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ).annotate({ description: 'Only include items created after a certain date' }),
      ),
      with_content: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
        .annotate({ description: 'When `true` message payloads are included in the response' }),
      event_types: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(
                      Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
                      Schema.makeFilter((input) => [...input].length <= 256, {
                        expected: 'a string of at most 256 characters',
                      }),
                    ).annotate({ jsonSchemaExamples: ['user.signup'] }),
                  ).check(Schema.isUnique()),
                ),
              ),
            ),
          ),
        ).annotate({ description: 'Filter response based on the event type' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListResponseEndpointMessageOutSchema),
})

export const getApiV1AppAppIdAttemptEndpointEndpointIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      app_id: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['unique-app-identifier'] }),
      endpoint_id: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['unique-ep-identifier'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
          Schema.isGreaterThanOrEqualToBigInt(0n),
        ).annotate({ description: 'Limit the number of returned items' }),
      ),
      iterator: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'The iterator returned from a prior invocation',
          jsonSchemaExamples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      ),
      status: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 3]))),
            ),
          ),
        ).annotate({ description: 'Filter response based on the delivery status' }),
      ),
      status_code_class: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .pipe(Schema.decodeTo(Schema.Literals([0, 100, 200, 300, 400, 500]))),
            ),
          ),
        ).annotate({ description: 'Filter response based on the HTTP status code' }),
      ),
      channel: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
        ).annotate({
          description: 'Filter response based on the channel',
          jsonSchemaExamples: ['project_1337'],
        }),
      ),
      before: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ).annotate({ description: 'Only include items created before a certain date' }),
      ),
      after: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ).annotate({ description: 'Only include items created after a certain date' }),
      ),
      with_content: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
        .annotate({ description: 'When `true` attempt content is included in the response' }),
      event_types: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(
                      Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
                      Schema.makeFilter((input) => [...input].length <= 256, {
                        expected: 'a string of at most 256 characters',
                      }),
                    ).annotate({ jsonSchemaExamples: ['user.signup'] }),
                  ).check(Schema.isUnique()),
                ),
              ),
            ),
          ),
        ).annotate({ description: 'Filter response based on the event type' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListResponseMessageAttemptOutSchema),
})

export const getApiV1AppAppIdAttemptMsgMsgIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      app_id: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['unique-app-identifier'] }),
      msg_id: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['unique-msg-identifier'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
          Schema.isGreaterThanOrEqualToBigInt(0n),
        ).annotate({ description: 'Limit the number of returned items' }),
      ),
      iterator: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'The iterator returned from a prior invocation',
          jsonSchemaExamples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
        }),
      ),
      status: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 3]))),
            ),
          ),
        ).annotate({ description: 'Filter response based on the delivery status' }),
      ),
      status_code_class: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .pipe(Schema.decodeTo(Schema.Literals([0, 100, 200, 300, 400, 500]))),
            ),
          ),
        ).annotate({ description: 'Filter response based on the HTTP status code' }),
      ),
      channel: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
        ).annotate({
          description: 'Filter response based on the channel',
          jsonSchemaExamples: ['project_1337'],
        }),
      ),
      endpoint_id: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ),
        ).annotate({
          description: 'Filter the attempts based on the attempted endpoint',
          jsonSchemaExamples: ['unique-ep-identifier'],
        }),
      ),
      before: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ).annotate({ description: 'Only include items created before a certain date' }),
      ),
      after: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ).annotate({ description: 'Only include items created after a certain date' }),
      ),
      with_content: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
        .annotate({ description: 'When `true` attempt content is included in the response' }),
      event_types: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(
                      Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
                      Schema.makeFilter((input) => [...input].length <= 256, {
                        expected: 'a string of at most 256 characters',
                      }),
                    ).annotate({ jsonSchemaExamples: ['user.signup'] }),
                  ).check(Schema.isUnique()),
                ),
              ),
            ),
          ),
        ).annotate({ description: 'Filter response based on the event type' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListResponseMessageAttemptOutSchema),
})
