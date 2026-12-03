import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const EventLinkSchema = Schema.Struct({
  self: Schema.optionalKey(
    Schema.Struct({
      href: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
          description: 'URI of this document.',
          jsonSchemaExamples: [
            'https://api.nexmo.com/beta/audit/events/aaaaaaaa-bbbb-cccc-dddd-0123456789ab',
          ],
        }),
      ),
    }),
  ),
}).annotate({
  description: 'A link to this audit event object if you were to retrieve it individually.',
})

export type EventLink = Schema.Schema.Type<typeof EventLinkSchema>

export const CallbackUrlSchema = Schema.Struct({
  method: Schema.optionalKey(
    Schema.Literals(['GET', 'POST']).annotate({
      description: 'The HTTP method used to make a callback to your application',
      jsonSchemaExamples: ['GET'],
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The URL used for a callback to your application',
      jsonSchemaExamples: ['https://example.org/my-app-callback'],
    }),
  ),
})

export type CallbackUrl = Schema.Schema.Type<typeof CallbackUrlSchema>

export const ContextAppCreateSchema = Schema.Struct({
  appId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'UUID of the app that was created',
      jsonSchemaExamples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
    }),
  ),
  created: Schema.optionalKey(
    Schema.Struct({
      accountId: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Which account the app is associated with',
          jsonSchemaExamples: ['abcdef01'],
        }),
      ),
      answer_url: Schema.optionalKey(CallbackUrlSchema),
      appId: Schema.optionalKey(
        Schema.String.annotate({
          description: 'UUID of the app that was created',
          jsonSchemaExamples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
        }),
      ),
      event_url: Schema.optionalKey(CallbackUrlSchema),
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The name of the application created',
          jsonSchemaExamples: ['My Voice App'],
        }),
      ),
      type: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The type of application created',
          jsonSchemaExamples: ['voice'],
        }),
      ),
    }),
  ),
})

export type ContextAppCreate = Schema.Schema.Type<typeof ContextAppCreateSchema>

export const ContextNumberLinkingSchema = Schema.Struct({
  account: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Which account the number is associated with',
      jsonSchemaExamples: ['abcdef01'],
    }),
  ),
  applicationId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'UUID of the app the number is being linked/unlinked to',
      jsonSchemaExamples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
    }),
  ),
  country: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The country of the number',
      jsonSchemaExamples: ['GB'],
    }),
  ),
  msisdn: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The phone number linked/unlinked to your application',
      jsonSchemaExamples: ['447000123456'],
    }),
  ),
})

export type ContextNumberLinking = Schema.Schema.Type<typeof ContextNumberLinkingSchema>

export const ContextNumberUpdateSchema = Schema.Struct({
  country: Schema.optionalKey(Schema.String.annotate({ description: 'The country of the number' })),
  http: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The URL of the endpoint the number has been forwarded to',
      jsonSchemaExamples: ['https://example.org/my-app-callback'],
    }),
  ),
  msisdn: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The phone number linked/unlinked to your application',
      jsonSchemaExamples: ['447000123456'],
    }),
  ),
  'voice-type': Schema.optionalKey(
    Schema.Literals(['tel', 'sip', 'vxml', 'app']).annotate({
      description: 'The type of endpoint the number has been forwarded to',
      jsonSchemaExamples: ['app'],
    }),
  ),
  'voice-value': Schema.optionalKey(
    Schema.String.annotate({
      description: 'The value of the endpoint the number has been forwarded to',
      jsonSchemaExamples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
    }),
  ),
})

export type ContextNumberUpdate = Schema.Schema.Type<typeof ContextNumberUpdateSchema>

export const EventTypesSchema = Schema.Literals([
  'USER_STATUS',
  'USER_UPDATE',
  'USER_BILLING_UPDATE',
  'USER_CREATE',
  'USER_LOGIN',
  'USER_LOGOUT',
  'USER_PRODUCT_SEARCH',
  'USER_API_KEYS_UPDATE',
  'ACCOUNT_SECRET_DELETE',
  'ACCOUNT_SECRET_CREATE',
  'ACCOUNT_UPDATE_SPAMMER',
  'ACCOUNT_UPDATE_SETTINGS_API',
  'NUMBER_ASSIGN',
  'NUMBER_UPDATED',
  'NUMBER_RELEASE',
  'NUMBER_LINKED',
  'NUMBER_UNLINKED',
  'APP_CREATE',
  'APP_UPDATE',
  'APP_DELETE',
  'APP_DISABLE',
  'APP_ENABLE',
  'IP_WHITELIST_CREATE',
  'IP_WHITELIST_DELETE',
  'AUTORELOAD_ENABLE',
  'AUTORELOAD_UPDATE',
  'AUTORELOAD_DISABLE',
]).annotate({ description: 'The type of the audit event.', jsonSchemaExamples: ['APP_CREATE'] })

export type EventTypes = Schema.Schema.Type<typeof EventTypesSchema>

export const AuditEventSchema = Schema.Struct({
  _links: Schema.optionalKey(EventLinkSchema),
  account_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The NEXMO_API_KEY of the Vonage API account that the audit event is associated with.',
      jsonSchemaExamples: ['abcd1234'],
    }),
  ),
  context: Schema.optionalKey(
    Schema.Union([
      ContextAppCreateSchema,
      ContextNumberLinkingSchema,
      ContextNumberUpdateSchema,
    ]).annotate({
      description: 'A valid JSON object with information detailing the context of the audit event.',
      jsonSchemaExamples: [
        {
          created: {
            accountId: 'abcdef01',
            answer_url: { method: 'GET', url: 'https://example.org/call' },
            appId: 'aaaaaaaa-bbbb-cccc-dddd-0123456789ab',
            event_url: { method: 'POST', url: 'https://example.org/event' },
            name: 'My voice app',
            type: 'voice',
          },
        },
      ],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description: 'When the audit event was created.',
      jsonSchemaExamples: ['2018-07-04T11:41:32'],
    }),
  ),
  event_type: Schema.optionalKey(EventTypesSchema),
  event_type_description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A description of the event type',
      jsonSchemaExamples: ['Application created.'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'UUID of the audit event',
      jsonSchemaExamples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
    }),
  ),
  source: Schema.optionalKey(
    Schema.Literals(['CD', 'DEVAPI']).annotate({
      description: 'The source of the event.\nCD: Customer Dashboard DEVAPI: via Developer API\n',
      jsonSchemaExamples: ['CD'],
    }),
  ),
  source_country: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ISO 3166-1 Alpha-2 country code recorded for the event.',
      jsonSchemaExamples: ['GB'],
    }),
  ),
  source_description: Schema.optionalKey(
    Schema.Literals(['Customer Dashboard', 'Developer API']).annotate({
      description: 'Description of the audit event source.',
      jsonSchemaExamples: ['Customer Dashboard'],
    }),
  ),
  source_ip: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
      ),
    ).annotate({
      description: 'The IP address used to make the account change.',
      jsonSchemaExamples: ['192.0.2.0'],
    }),
  ),
  user_email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({
      description: 'Email of the user whose account the audit event is associated with.',
      jsonSchemaExamples: ['user@example.org'],
    }),
  ),
  user_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The ID of the user that the audit event is associated with.',
      jsonSchemaExamples: [1234567],
    }),
  ),
})

export type AuditEvent = Schema.Schema.Type<typeof AuditEventSchema>

export const AuditEventTypeSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A description of the event type',
      jsonSchemaExamples: ['Application created.'],
    }),
  ),
  type: Schema.optionalKey(EventTypesSchema),
})

export type AuditEventType = Schema.Schema.Type<typeof AuditEventTypeSchema>

export const AuditEventTypesRespSchema = Schema.Struct({
  eventTypes: Schema.optionalKey(
    Schema.Array(AuditEventTypeSchema).annotate({ description: 'An array of audit event types.' }),
  ),
})

export type AuditEventTypesResp = Schema.Schema.Type<typeof AuditEventTypesRespSchema>

export const PaginationLinksSchema = Schema.Struct({
  last: Schema.optionalKey(
    Schema.Struct({
      href: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
          description: 'URI of the last document in the sequence.',
          jsonSchemaExamples: ['http://api.nexmo.com/beta/audit/events?page=2&size=30'],
        }),
      ),
    }),
  ),
  next: Schema.optionalKey(
    Schema.Struct({
      href: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
          description: 'URI of the next document.',
          jsonSchemaExamples: ['http://api.nexmo.com/beta/audit/events?page=2&size=30'],
        }),
      ),
    }),
  ),
  self: Schema.optionalKey(
    Schema.Struct({
      href: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
          description: 'URI of this document.',
          jsonSchemaExamples: ['http://api.nexmo.com/beta/audit/events'],
        }),
      ),
    }),
  ),
}).annotate({ description: 'Container containing self, next and last page links.' })

export type PaginationLinks = Schema.Schema.Type<typeof PaginationLinksSchema>

export const PaginationDataSchema = Schema.Struct({
  number: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Which page of the pagination sequence you are looking at.',
      jsonSchemaExamples: [1],
    }),
  ),
  size: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(100),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
    .annotate({
      description: 'The total number of items in this response (page).',
      jsonSchemaExamples: [100],
    }),
  totalElements: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The total number of items across all pages.',
      jsonSchemaExamples: [120],
    }),
  ),
  totalPages: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of pages of data in the response.',
      jsonSchemaExamples: [2],
    }),
  ),
}).annotate({ description: 'Page containing results.' })

export type PaginationData = Schema.Schema.Type<typeof PaginationDataSchema>

export const AuditRespSchema = Schema.Struct({
  _embedded: Schema.optionalKey(
    Schema.Struct({ events: Schema.optionalKey(Schema.Array(AuditEventSchema)) }).annotate({
      description: 'Container containing the `events` array.',
    }),
  ),
  _links: Schema.optionalKey(PaginationLinksSchema),
  page: Schema.optionalKey(PaginationDataSchema),
})

export type AuditResp = Schema.Schema.Type<typeof AuditRespSchema>

export const ErrorBadRequestSchema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A human readable description of the error',
      jsonSchemaExamples: ['BadRequest'],
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A longer description of the error',
      jsonSchemaExamples: ['This was a bad request.'],
    }),
  ),
  status: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The HTTP Status code of the error',
      jsonSchemaExamples: [400],
    }),
  ),
})

export type ErrorBadRequest = Schema.Schema.Type<typeof ErrorBadRequestSchema>

export const ErrorForbiddenSchema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A human readable description of the error',
      jsonSchemaExamples: ['Forbidden'],
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A longer description of the error',
      jsonSchemaExamples: ['An example goes here'],
    }),
  ),
  status: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The HTTP Status code of the error',
      jsonSchemaExamples: [403],
    }),
  ),
})

export type ErrorForbidden = Schema.Schema.Type<typeof ErrorForbiddenSchema>

export const ErrorNotFoundSchema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A human readable description of the error XXX',
      jsonSchemaExamples: ['Not Found'],
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A longer description of the error YYY',
      jsonSchemaExamples: [
        'Event with provided id: aaaaaaaa-bbbb-cccc-dddd-0123456789ab was not found',
      ],
    }),
  ),
  status: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The HTTP Status code of the error',
      jsonSchemaExamples: [404],
    }),
  ),
})

export type ErrorNotFound = Schema.Schema.Type<typeof ErrorNotFoundSchema>

export const ErrorUnauthorizedSchema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A human readable description of the error',
      jsonSchemaExamples: ['Unauthorized'],
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A longer description of the error',
      jsonSchemaExamples: [
        'Full authentication is required. JWT was not found in "Authorization" HTTP header.',
      ],
    }),
  ),
  status: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The HTTP Status code of the error',
      jsonSchemaExamples: [401],
    }),
  ),
})

export type ErrorUnauthorized = Schema.Schema.Type<typeof ErrorUnauthorizedSchema>

export const NoContentSchema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A human readable description of the error AAA',
      jsonSchemaExamples: ['No Content'],
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A longer description of the error BBB',
      jsonSchemaExamples: ['No content'],
    }),
  ),
  status: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The HTTP Status code of the error',
      jsonSchemaExamples: [204],
    }),
  ),
})

export type NoContent = Schema.Schema.Type<typeof NoContentSchema>

export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }

export const getEventsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      event_type: Schema.optionalKey(EventTypesSchema),
      date_from: Schema.optionalKey(Schema.String),
      date_to: Schema.optionalKey(Schema.String),
      search_text: Schema.optionalKey(Schema.String),
      page: Schema.optionalKey(Schema.String),
      size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
    }),
  ),
  response: Schema.toStandardSchemaV1(AuditRespSchema),
})

export const optionsEventsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Union([AuditEventTypesRespSchema, NoContentSchema])),
})

export const getEventsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(AuditEventSchema),
})
