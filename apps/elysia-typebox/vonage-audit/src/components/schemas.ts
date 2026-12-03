import { t } from 'elysia'

export const EventLinkSchema = t.Object(
  {
    self: t.Optional(
      t.Object({
        href: t.Optional(
          t.String({
            format: 'uri',
            example: 'https://api.nexmo.com/beta/audit/events/aaaaaaaa-bbbb-cccc-dddd-0123456789ab',
            description: 'URI of this document.',
          }),
        ),
      }),
    ),
  },
  { description: 'A link to this audit event object if you were to retrieve it individually.' },
)

export const CallbackUrlSchema = t.Object({
  method: t.Optional(
    t.UnionEnum(['GET', 'POST'], {
      example: 'GET',
      description: 'The HTTP method used to make a callback to your application',
      default: undefined,
    }),
  ),
  url: t.Optional(
    t.String({
      format: 'url',
      example: 'https://example.org/my-app-callback',
      description: 'The URL used for a callback to your application',
    }),
  ),
})

export const ContextAppCreateSchema = t.Object({
  appId: t.Optional(
    t.String({
      example: 'aaaaaaaa-bbbb-cccc-dddd-0123456789ab',
      description: 'UUID of the app that was created',
    }),
  ),
  created: t.Optional(
    t.Object({
      accountId: t.Optional(
        t.String({ example: 'abcdef01', description: 'Which account the app is associated with' }),
      ),
      answer_url: t.Optional(CallbackUrlSchema),
      appId: t.Optional(
        t.String({
          example: 'aaaaaaaa-bbbb-cccc-dddd-0123456789ab',
          description: 'UUID of the app that was created',
        }),
      ),
      event_url: t.Optional(CallbackUrlSchema),
      name: t.Optional(
        t.String({ example: 'My Voice App', description: 'The name of the application created' }),
      ),
      type: t.Optional(
        t.String({ example: 'voice', description: 'The type of application created' }),
      ),
    }),
  ),
})

export const ContextNumberLinkingSchema = t.Object({
  account: t.Optional(
    t.String({ example: 'abcdef01', description: 'Which account the number is associated with' }),
  ),
  applicationId: t.Optional(
    t.String({
      example: 'aaaaaaaa-bbbb-cccc-dddd-0123456789ab',
      description: 'UUID of the app the number is being linked/unlinked to',
    }),
  ),
  country: t.Optional(t.String({ example: 'GB', description: 'The country of the number' })),
  msisdn: t.Optional(
    t.String({
      example: '447000123456',
      description: 'The phone number linked/unlinked to your application',
    }),
  ),
})

export const ContextNumberUpdateSchema = t.Object({
  country: t.Optional(t.String({ description: 'The country of the number' })),
  http: t.Optional(
    t.String({
      format: 'url',
      example: 'https://example.org/my-app-callback',
      description: 'The URL of the endpoint the number has been forwarded to',
    }),
  ),
  msisdn: t.Optional(
    t.String({
      example: '447000123456',
      description: 'The phone number linked/unlinked to your application',
    }),
  ),
  'voice-type': t.Optional(
    t.UnionEnum(['tel', 'sip', 'vxml', 'app'], {
      example: 'app',
      description: 'The type of endpoint the number has been forwarded to',
      default: undefined,
    }),
  ),
  'voice-value': t.Optional(
    t.String({
      example: 'aaaaaaaa-bbbb-cccc-dddd-0123456789ab',
      description: 'The value of the endpoint the number has been forwarded to',
    }),
  ),
})

export const EventTypesSchema = t.UnionEnum(
  [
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
  ],
  { example: 'APP_CREATE', description: 'The type of the audit event.', default: undefined },
)

export const AuditEventSchema = t.Object({
  _links: t.Optional(EventLinkSchema),
  account_id: t.Optional(
    t.String({
      example: 'abcd1234',
      description:
        'The NEXMO_API_KEY of the Vonage API account that the audit event is associated with.',
    }),
  ),
  context: t.Optional(
    t.Union([ContextAppCreateSchema, ContextNumberLinkingSchema, ContextNumberUpdateSchema], {
      example: {
        created: {
          accountId: 'abcdef01',
          answer_url: { method: 'GET', url: 'https://example.org/call' },
          appId: 'aaaaaaaa-bbbb-cccc-dddd-0123456789ab',
          event_url: { method: 'POST', url: 'https://example.org/event' },
          name: 'My voice app',
          type: 'voice',
        },
      },
      description: 'A valid JSON object with information detailing the context of the audit event.',
    }),
  ),
  created_at: t.Optional(
    t.Date({ example: '2018-07-04T11:41:32', description: 'When the audit event was created.' }),
  ),
  event_type: t.Optional(EventTypesSchema),
  event_type_description: t.Optional(
    t.String({ example: 'Application created.', description: 'A description of the event type' }),
  ),
  id: t.Optional(
    t.String({
      example: 'aaaaaaaa-bbbb-cccc-dddd-0123456789ab',
      description: 'UUID of the audit event',
    }),
  ),
  source: t.Optional(
    t.UnionEnum(['CD', 'DEVAPI'], {
      example: 'CD',
      description: 'The source of the event.\nCD: Customer Dashboard DEVAPI: via Developer API\n',
      default: undefined,
    }),
  ),
  source_country: t.Optional(
    t.String({
      example: 'GB',
      description: 'ISO 3166-1 Alpha-2 country code recorded for the event.',
    }),
  ),
  source_description: t.Optional(
    t.UnionEnum(['Customer Dashboard', 'Developer API'], {
      example: 'Customer Dashboard',
      description: 'Description of the audit event source.',
      default: undefined,
    }),
  ),
  source_ip: t.Optional(
    t.String({
      format: 'ipv4',
      example: '192.0.2.0',
      description: 'The IP address used to make the account change.',
    }),
  ),
  user_email: t.Optional(
    t.String({
      format: 'email',
      example: 'user@example.org',
      description: 'Email of the user whose account the audit event is associated with.',
    }),
  ),
  user_id: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1234567,
      description: 'The ID of the user that the audit event is associated with.',
    }),
  ),
})

export const AuditEventTypeSchema = t.Object({
  description: t.Optional(
    t.String({ example: 'Application created.', description: 'A description of the event type' }),
  ),
  type: t.Optional(EventTypesSchema),
})

export const AuditEventTypesRespSchema = t.Object({
  eventTypes: t.Optional(
    t.Array(AuditEventTypeSchema, { description: 'An array of audit event types.' }),
  ),
})

export const PaginationLinksSchema = t.Object(
  {
    last: t.Optional(
      t.Object({
        href: t.Optional(
          t.String({
            format: 'uri',
            example: 'http://api.nexmo.com/beta/audit/events?page=2&size=30',
            description: 'URI of the last document in the sequence.',
          }),
        ),
      }),
    ),
    next: t.Optional(
      t.Object({
        href: t.Optional(
          t.String({
            format: 'uri',
            example: 'http://api.nexmo.com/beta/audit/events?page=2&size=30',
            description: 'URI of the next document.',
          }),
        ),
      }),
    ),
    self: t.Optional(
      t.Object({
        href: t.Optional(
          t.String({
            format: 'uri',
            example: 'http://api.nexmo.com/beta/audit/events',
            description: 'URI of this document.',
          }),
        ),
      }),
    ),
  },
  { description: 'Container containing self, next and last page links.' },
)

export const PaginationDataSchema = t.Object(
  {
    number: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description: 'Which page of the pagination sequence you are looking at.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        example: 100,
        description: 'The total number of items in this response (page).',
        default: 30,
      }),
    ),
    totalElements: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 120,
        description: 'The total number of items across all pages.',
      }),
    ),
    totalPages: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 2,
        description: 'The number of pages of data in the response.',
      }),
    ),
  },
  { description: 'Page containing results.' },
)

export const AuditRespSchema = t.Object({
  _embedded: t.Optional(
    t.Object(
      { events: t.Optional(t.Array(AuditEventSchema)) },
      { description: 'Container containing the `events` array.' },
    ),
  ),
  _links: t.Optional(PaginationLinksSchema),
  page: t.Optional(PaginationDataSchema),
})

export const ErrorBadRequestSchema = t.Object({
  error: t.Optional(
    t.String({ example: 'BadRequest', description: 'A human readable description of the error' }),
  ),
  message: t.Optional(
    t.String({
      example: 'This was a bad request.',
      description: 'A longer description of the error',
    }),
  ),
  status: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 400,
      description: 'The HTTP Status code of the error',
    }),
  ),
})

export const ErrorForbiddenSchema = t.Object({
  error: t.Optional(
    t.String({ example: 'Forbidden', description: 'A human readable description of the error' }),
  ),
  message: t.Optional(
    t.String({ example: 'An example goes here', description: 'A longer description of the error' }),
  ),
  status: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 403,
      description: 'The HTTP Status code of the error',
    }),
  ),
})

export const ErrorNotFoundSchema = t.Object({
  error: t.Optional(
    t.String({
      example: 'Not Found',
      description: 'A human readable description of the error XXX',
    }),
  ),
  message: t.Optional(
    t.String({
      example: 'Event with provided id: aaaaaaaa-bbbb-cccc-dddd-0123456789ab was not found',
      description: 'A longer description of the error YYY',
    }),
  ),
  status: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 404,
      description: 'The HTTP Status code of the error',
    }),
  ),
})

export const ErrorUnauthorizedSchema = t.Object({
  error: t.Optional(
    t.String({ example: 'Unauthorized', description: 'A human readable description of the error' }),
  ),
  message: t.Optional(
    t.String({
      example: 'Full authentication is required. JWT was not found in "Authorization" HTTP header.',
      description: 'A longer description of the error',
    }),
  ),
  status: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 401,
      description: 'The HTTP Status code of the error',
    }),
  ),
})

export const NoContentSchema = t.Object({
  error: t.Optional(
    t.String({
      example: 'No Content',
      description: 'A human readable description of the error AAA',
    }),
  ),
  message: t.Optional(
    t.String({ example: 'No content', description: 'A longer description of the error BBB' }),
  ),
  status: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 204,
      description: 'The HTTP Status code of the error',
    }),
  ),
})
