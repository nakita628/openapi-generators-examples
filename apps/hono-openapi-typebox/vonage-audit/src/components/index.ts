import { Type, type Static } from 'typebox'

export const EventLinkSchema = Type.Object(
  {
    self: Type.Optional(
      Type.Object({
        href: Type.Optional(
          Type.String({
            format: 'uri',
            description: 'URI of this document.',
            examples: [
              'https://api.nexmo.com/beta/audit/events/aaaaaaaa-bbbb-cccc-dddd-0123456789ab',
            ],
          }),
        ),
      }),
    ),
  },
  {
    ref: 'EventLink',
    description: 'A link to this audit event object if you were to retrieve it individually.',
  },
)

export type EventLink = Static<typeof EventLinkSchema>

export const CallbackUrlSchema = Type.Object(
  {
    method: Type.Optional(
      Type.Union([Type.Literal('GET'), Type.Literal('POST')], {
        description: 'The HTTP method used to make a callback to your application',
        examples: ['GET'],
      }),
    ),
    url: Type.Optional(
      Type.String({
        description: 'The URL used for a callback to your application',
        examples: ['https://example.org/my-app-callback'],
      }),
    ),
  },
  { ref: 'CallbackUrl' },
)

export type CallbackUrl = Static<typeof CallbackUrlSchema>

export const ContextAppCreateSchema = Type.Object(
  {
    appId: Type.Optional(
      Type.String({
        description: 'UUID of the app that was created',
        examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
      }),
    ),
    created: Type.Optional(
      Type.Object({
        accountId: Type.Optional(
          Type.String({
            description: 'Which account the app is associated with',
            examples: ['abcdef01'],
          }),
        ),
        answer_url: Type.Optional(CallbackUrlSchema),
        appId: Type.Optional(
          Type.String({
            description: 'UUID of the app that was created',
            examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
          }),
        ),
        event_url: Type.Optional(CallbackUrlSchema),
        name: Type.Optional(
          Type.String({
            description: 'The name of the application created',
            examples: ['My Voice App'],
          }),
        ),
        type: Type.Optional(
          Type.String({ description: 'The type of application created', examples: ['voice'] }),
        ),
      }),
    ),
  },
  { ref: 'ContextAppCreate' },
)

export type ContextAppCreate = Static<typeof ContextAppCreateSchema>

export const ContextNumberLinkingSchema = Type.Object(
  {
    account: Type.Optional(
      Type.String({
        description: 'Which account the number is associated with',
        examples: ['abcdef01'],
      }),
    ),
    applicationId: Type.Optional(
      Type.String({
        description: 'UUID of the app the number is being linked/unlinked to',
        examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
      }),
    ),
    country: Type.Optional(
      Type.String({ description: 'The country of the number', examples: ['GB'] }),
    ),
    msisdn: Type.Optional(
      Type.String({
        description: 'The phone number linked/unlinked to your application',
        examples: ['447000123456'],
      }),
    ),
  },
  { ref: 'ContextNumberLinking' },
)

export type ContextNumberLinking = Static<typeof ContextNumberLinkingSchema>

export const ContextNumberUpdateSchema = Type.Object(
  {
    country: Type.Optional(Type.String({ description: 'The country of the number' })),
    http: Type.Optional(
      Type.String({
        description: 'The URL of the endpoint the number has been forwarded to',
        examples: ['https://example.org/my-app-callback'],
      }),
    ),
    msisdn: Type.Optional(
      Type.String({
        description: 'The phone number linked/unlinked to your application',
        examples: ['447000123456'],
      }),
    ),
    'voice-type': Type.Optional(
      Type.Union(
        [Type.Literal('tel'), Type.Literal('sip'), Type.Literal('vxml'), Type.Literal('app')],
        { description: 'The type of endpoint the number has been forwarded to', examples: ['app'] },
      ),
    ),
    'voice-value': Type.Optional(
      Type.String({
        description: 'The value of the endpoint the number has been forwarded to',
        examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
      }),
    ),
  },
  { ref: 'ContextNumberUpdate' },
)

export type ContextNumberUpdate = Static<typeof ContextNumberUpdateSchema>

export const EventTypesSchema = Type.Union(
  [
    Type.Literal('USER_STATUS'),
    Type.Literal('USER_UPDATE'),
    Type.Literal('USER_BILLING_UPDATE'),
    Type.Literal('USER_CREATE'),
    Type.Literal('USER_LOGIN'),
    Type.Literal('USER_LOGOUT'),
    Type.Literal('USER_PRODUCT_SEARCH'),
    Type.Literal('USER_API_KEYS_UPDATE'),
    Type.Literal('ACCOUNT_SECRET_DELETE'),
    Type.Literal('ACCOUNT_SECRET_CREATE'),
    Type.Literal('ACCOUNT_UPDATE_SPAMMER'),
    Type.Literal('ACCOUNT_UPDATE_SETTINGS_API'),
    Type.Literal('NUMBER_ASSIGN'),
    Type.Literal('NUMBER_UPDATED'),
    Type.Literal('NUMBER_RELEASE'),
    Type.Literal('NUMBER_LINKED'),
    Type.Literal('NUMBER_UNLINKED'),
    Type.Literal('APP_CREATE'),
    Type.Literal('APP_UPDATE'),
    Type.Literal('APP_DELETE'),
    Type.Literal('APP_DISABLE'),
    Type.Literal('APP_ENABLE'),
    Type.Literal('IP_WHITELIST_CREATE'),
    Type.Literal('IP_WHITELIST_DELETE'),
    Type.Literal('AUTORELOAD_ENABLE'),
    Type.Literal('AUTORELOAD_UPDATE'),
    Type.Literal('AUTORELOAD_DISABLE'),
  ],
  { ref: 'EventTypes', description: 'The type of the audit event.', examples: ['APP_CREATE'] },
)

export type EventTypes = Static<typeof EventTypesSchema>

export const AuditEventSchema = Type.Object(
  {
    _links: Type.Optional(EventLinkSchema),
    account_id: Type.Optional(
      Type.String({
        description:
          'The NEXMO_API_KEY of the Vonage API account that the audit event is associated with.',
        examples: ['abcd1234'],
      }),
    ),
    context: Type.Optional(
      Type.Union([ContextAppCreateSchema, ContextNumberLinkingSchema, ContextNumberUpdateSchema], {
        description:
          'A valid JSON object with information detailing the context of the audit event.',
        examples: [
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
    created_at: Type.Optional(
      Type.String({
        format: 'date',
        description: 'When the audit event was created.',
        examples: ['2018-07-04T11:41:32'],
      }),
    ),
    event_type: Type.Optional(EventTypesSchema),
    event_type_description: Type.Optional(
      Type.String({
        description: 'A description of the event type',
        examples: ['Application created.'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'UUID of the audit event',
        examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
      }),
    ),
    source: Type.Optional(
      Type.Union([Type.Literal('CD'), Type.Literal('DEVAPI')], {
        description: 'The source of the event.\nCD: Customer Dashboard DEVAPI: via Developer API\n',
        examples: ['CD'],
      }),
    ),
    source_country: Type.Optional(
      Type.String({
        description: 'ISO 3166-1 Alpha-2 country code recorded for the event.',
        examples: ['GB'],
      }),
    ),
    source_description: Type.Optional(
      Type.Union([Type.Literal('Customer Dashboard'), Type.Literal('Developer API')], {
        description: 'Description of the audit event source.',
        examples: ['Customer Dashboard'],
      }),
    ),
    source_ip: Type.Optional(
      Type.String({
        format: 'ipv4',
        description: 'The IP address used to make the account change.',
        examples: ['192.0.2.0'],
      }),
    ),
    user_email: Type.Optional(
      Type.String({
        format: 'email',
        description: 'Email of the user whose account the audit event is associated with.',
        examples: ['user@example.org'],
      }),
    ),
    user_id: Type.Optional(
      Type.Integer({
        description: 'The ID of the user that the audit event is associated with.',
        examples: [1234567],
      }),
    ),
  },
  { ref: 'AuditEvent' },
)

export type AuditEvent = Static<typeof AuditEventSchema>

export const AuditEventTypeSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'A description of the event type',
        examples: ['Application created.'],
      }),
    ),
    type: Type.Optional(EventTypesSchema),
  },
  { ref: 'AuditEventType' },
)

export type AuditEventType = Static<typeof AuditEventTypeSchema>

export const AuditEventTypesRespSchema = Type.Object(
  {
    eventTypes: Type.Optional(
      Type.Array(AuditEventTypeSchema, { description: 'An array of audit event types.' }),
    ),
  },
  { ref: 'AuditEventTypesResp' },
)

export type AuditEventTypesResp = Static<typeof AuditEventTypesRespSchema>

export const PaginationLinksSchema = Type.Object(
  {
    last: Type.Optional(
      Type.Object({
        href: Type.Optional(
          Type.String({
            format: 'uri',
            description: 'URI of the last document in the sequence.',
            examples: ['http://api.nexmo.com/beta/audit/events?page=2&size=30'],
          }),
        ),
      }),
    ),
    next: Type.Optional(
      Type.Object({
        href: Type.Optional(
          Type.String({
            format: 'uri',
            description: 'URI of the next document.',
            examples: ['http://api.nexmo.com/beta/audit/events?page=2&size=30'],
          }),
        ),
      }),
    ),
    self: Type.Optional(
      Type.Object({
        href: Type.Optional(
          Type.String({
            format: 'uri',
            description: 'URI of this document.',
            examples: ['http://api.nexmo.com/beta/audit/events'],
          }),
        ),
      }),
    ),
  },
  { ref: 'PaginationLinks', description: 'Container containing self, next and last page links.' },
)

export type PaginationLinks = Static<typeof PaginationLinksSchema>

export const PaginationDataSchema = Type.Object(
  {
    number: Type.Optional(
      Type.Integer({
        description: 'Which page of the pagination sequence you are looking at.',
        examples: [1],
      }),
    ),
    size: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 100,
        description: 'The total number of items in this response (page).',
        examples: [100],
        default: 30,
      }),
    ),
    totalElements: Type.Optional(
      Type.Integer({ description: 'The total number of items across all pages.', examples: [120] }),
    ),
    totalPages: Type.Optional(
      Type.Integer({ description: 'The number of pages of data in the response.', examples: [2] }),
    ),
  },
  { ref: 'PaginationData', description: 'Page containing results.' },
)

export type PaginationData = Static<typeof PaginationDataSchema>

export const AuditRespSchema = Type.Object(
  {
    _embedded: Type.Optional(
      Type.Object(
        { events: Type.Optional(Type.Array(AuditEventSchema)) },
        { description: 'Container containing the `events` array.' },
      ),
    ),
    _links: Type.Optional(PaginationLinksSchema),
    page: Type.Optional(PaginationDataSchema),
  },
  { ref: 'AuditResp' },
)

export type AuditResp = Static<typeof AuditRespSchema>

export const ErrorBadRequestSchema = Type.Object(
  {
    error: Type.Optional(
      Type.String({
        description: 'A human readable description of the error',
        examples: ['BadRequest'],
      }),
    ),
    message: Type.Optional(
      Type.String({
        description: 'A longer description of the error',
        examples: ['This was a bad request.'],
      }),
    ),
    status: Type.Optional(
      Type.Integer({ description: 'The HTTP Status code of the error', examples: [400] }),
    ),
  },
  { ref: 'ErrorBadRequest' },
)

export type ErrorBadRequest = Static<typeof ErrorBadRequestSchema>

export const ErrorForbiddenSchema = Type.Object(
  {
    error: Type.Optional(
      Type.String({
        description: 'A human readable description of the error',
        examples: ['Forbidden'],
      }),
    ),
    message: Type.Optional(
      Type.String({
        description: 'A longer description of the error',
        examples: ['An example goes here'],
      }),
    ),
    status: Type.Optional(
      Type.Integer({ description: 'The HTTP Status code of the error', examples: [403] }),
    ),
  },
  { ref: 'ErrorForbidden' },
)

export type ErrorForbidden = Static<typeof ErrorForbiddenSchema>

export const ErrorNotFoundSchema = Type.Object(
  {
    error: Type.Optional(
      Type.String({
        description: 'A human readable description of the error XXX',
        examples: ['Not Found'],
      }),
    ),
    message: Type.Optional(
      Type.String({
        description: 'A longer description of the error YYY',
        examples: ['Event with provided id: aaaaaaaa-bbbb-cccc-dddd-0123456789ab was not found'],
      }),
    ),
    status: Type.Optional(
      Type.Integer({ description: 'The HTTP Status code of the error', examples: [404] }),
    ),
  },
  { ref: 'ErrorNotFound' },
)

export type ErrorNotFound = Static<typeof ErrorNotFoundSchema>

export const ErrorUnauthorizedSchema = Type.Object(
  {
    error: Type.Optional(
      Type.String({
        description: 'A human readable description of the error',
        examples: ['Unauthorized'],
      }),
    ),
    message: Type.Optional(
      Type.String({
        description: 'A longer description of the error',
        examples: [
          'Full authentication is required. JWT was not found in "Authorization" HTTP header.',
        ],
      }),
    ),
    status: Type.Optional(
      Type.Integer({ description: 'The HTTP Status code of the error', examples: [401] }),
    ),
  },
  { ref: 'ErrorUnauthorized' },
)

export type ErrorUnauthorized = Static<typeof ErrorUnauthorizedSchema>

export const NoContentSchema = Type.Object(
  {
    error: Type.Optional(
      Type.String({
        description: 'A human readable description of the error AAA',
        examples: ['No Content'],
      }),
    ),
    message: Type.Optional(
      Type.String({
        description: 'A longer description of the error BBB',
        examples: ['No content'],
      }),
    ),
    status: Type.Optional(
      Type.Integer({ description: 'The HTTP Status code of the error', examples: [204] }),
    ),
  },
  { ref: 'NoContent' },
)

export type NoContent = Static<typeof NoContentSchema>

export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }
