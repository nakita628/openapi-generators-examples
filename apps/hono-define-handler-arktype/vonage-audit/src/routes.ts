import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const EventLinkSchema = type({
  'self?': type({ 'href?': type('string.url').describe('URI of this document.') }),
}).describe('A link to this audit event object if you were to retrieve it individually.')

export type EventLink = typeof EventLinkSchema.infer

export const CallbackUrlSchema = type({
  'method?': type("'GET' | 'POST'").describe(
    'The HTTP method used to make a callback to your application',
  ),
  'url?': type('string.url').describe('The URL used for a callback to your application'),
})

export type CallbackUrl = typeof CallbackUrlSchema.infer

export const ContextAppCreateSchema = type({
  'appId?': type('string').describe('UUID of the app that was created'),
  'created?': type({
    'accountId?': type('string').describe('Which account the app is associated with'),
    'answer_url?': CallbackUrlSchema,
    'appId?': type('string').describe('UUID of the app that was created'),
    'event_url?': CallbackUrlSchema,
    'name?': type('string').describe('The name of the application created'),
    'type?': type('string').describe('The type of application created'),
  }),
})

export type ContextAppCreate = typeof ContextAppCreateSchema.infer

export const ContextNumberLinkingSchema = type({
  'account?': type('string').describe('Which account the number is associated with'),
  'applicationId?': type('string').describe(
    'UUID of the app the number is being linked/unlinked to',
  ),
  'country?': type('string').describe('The country of the number'),
  'msisdn?': type('string').describe('The phone number linked/unlinked to your application'),
})

export type ContextNumberLinking = typeof ContextNumberLinkingSchema.infer

export const ContextNumberUpdateSchema = type({
  'country?': type('string').describe('The country of the number'),
  'http?': type('string.url').describe('The URL of the endpoint the number has been forwarded to'),
  'msisdn?': type('string').describe('The phone number linked/unlinked to your application'),
  'voice-type?': type("'tel' | 'sip' | 'vxml' | 'app'").describe(
    'The type of endpoint the number has been forwarded to',
  ),
  'voice-value?': type('string').describe(
    'The value of the endpoint the number has been forwarded to',
  ),
})

export type ContextNumberUpdate = typeof ContextNumberUpdateSchema.infer

export const EventTypesSchema = type
  .enumerated(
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
  )
  .describe('The type of the audit event.')

export type EventTypes = typeof EventTypesSchema.infer

export const AuditEventSchema = type({
  '_links?': EventLinkSchema,
  'account_id?': type('string').describe(
    'The NEXMO_API_KEY of the Vonage API account that the audit event is associated with.',
  ),
  'context?': type(type(ContextAppCreateSchema).or(ContextNumberLinkingSchema))
    .or(ContextNumberUpdateSchema)
    .describe('A valid JSON object with information detailing the context of the audit event.'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('When the audit event was created.'),
  'event_type?': EventTypesSchema,
  'event_type_description?': type('string').describe('A description of the event type'),
  'id?': type('string').describe('UUID of the audit event'),
  'source?': type("'CD' | 'DEVAPI'").describe(
    'The source of the event.\nCD: Customer Dashboard DEVAPI: via Developer API\n',
  ),
  'source_country?': type('string').describe(
    'ISO 3166-1 Alpha-2 country code recorded for the event.',
  ),
  'source_description?': type("'Customer Dashboard' | 'Developer API'").describe(
    'Description of the audit event source.',
  ),
  'source_ip?': type('string.ip.v4').describe('The IP address used to make the account change.'),
  'user_email?': type('string.email').describe(
    'Email of the user whose account the audit event is associated with.',
  ),
  'user_id?': type('number.integer').describe(
    'The ID of the user that the audit event is associated with.',
  ),
})

export type AuditEvent = typeof AuditEventSchema.infer

export const AuditEventTypeSchema = type({
  'description?': type('string').describe('A description of the event type'),
  'type?': EventTypesSchema,
})

export type AuditEventType = typeof AuditEventTypeSchema.infer

export const AuditEventTypesRespSchema = type({
  'eventTypes?': type(AuditEventTypeSchema).array().describe('An array of audit event types.'),
})

export type AuditEventTypesResp = typeof AuditEventTypesRespSchema.infer

export const PaginationLinksSchema = type({
  'last?': type({
    'href?': type('string.url').describe('URI of the last document in the sequence.'),
  }),
  'next?': type({ 'href?': type('string.url').describe('URI of the next document.') }),
  'self?': type({ 'href?': type('string.url').describe('URI of this document.') }),
}).describe('Container containing self, next and last page links.')

export type PaginationLinks = typeof PaginationLinksSchema.infer

export const PaginationDataSchema = type({
  'number?': type('number.integer').describe(
    'Which page of the pagination sequence you are looking at.',
  ),
  'size?': type('number.integer >= 1 & number.integer <= 100').describe(
    'The total number of items in this response (page).',
  ),
  'totalElements?': type('number.integer').describe('The total number of items across all pages.'),
  'totalPages?': type('number.integer').describe('The number of pages of data in the response.'),
}).describe('Page containing results.')

export type PaginationData = typeof PaginationDataSchema.infer

export const AuditRespSchema = type({
  '_embedded?': type({ 'events?': type(AuditEventSchema).array() }).describe(
    'Container containing the `events` array.',
  ),
  '_links?': PaginationLinksSchema,
  'page?': PaginationDataSchema,
})

export type AuditResp = typeof AuditRespSchema.infer

export const ErrorBadRequestSchema = type({
  'error?': type('string').describe('A human readable description of the error'),
  'message?': type('string').describe('A longer description of the error'),
  'status?': type('number.integer').describe('The HTTP Status code of the error'),
})

export type ErrorBadRequest = typeof ErrorBadRequestSchema.infer

export const ErrorForbiddenSchema = type({
  'error?': type('string').describe('A human readable description of the error'),
  'message?': type('string').describe('A longer description of the error'),
  'status?': type('number.integer').describe('The HTTP Status code of the error'),
})

export type ErrorForbidden = typeof ErrorForbiddenSchema.infer

export const ErrorNotFoundSchema = type({
  'error?': type('string').describe('A human readable description of the error XXX'),
  'message?': type('string').describe('A longer description of the error YYY'),
  'status?': type('number.integer').describe('The HTTP Status code of the error'),
})

export type ErrorNotFound = typeof ErrorNotFoundSchema.infer

export const ErrorUnauthorizedSchema = type({
  'error?': type('string').describe('A human readable description of the error'),
  'message?': type('string').describe('A longer description of the error'),
  'status?': type('number.integer').describe('The HTTP Status code of the error'),
})

export type ErrorUnauthorized = typeof ErrorUnauthorizedSchema.infer

export const NoContentSchema = type({
  'error?': type('string').describe('A human readable description of the error AAA'),
  'message?': type('string').describe('A longer description of the error BBB'),
  'status?': type('number.integer').describe('The HTTP Status code of the error'),
})

export type NoContent = typeof NoContentSchema.infer

export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }

export const getEventsHandler = defineHandler({
  query: {
    '~standard': type({
      'event_type?': EventTypesSchema,
      'date_from?': 'string',
      'date_to?': 'string',
      'search_text?': 'string',
      'page?': 'string',
      'size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
    })['~standard'],
  },
  response: { '~standard': AuditRespSchema['~standard'] },
})

export const optionsEventsHandler = defineHandler({
  response: { '~standard': type(AuditEventTypesRespSchema).or(NoContentSchema)['~standard'] },
})

export const getEventsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': AuditEventSchema['~standard'] },
})
