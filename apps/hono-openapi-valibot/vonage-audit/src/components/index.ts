import * as v from 'valibot'

export const EventLinkSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        self: v.partial(
          v.object({
            href: v.pipe(
              v.pipe(v.string(), v.url()),
              v.description('URI of this document.'),
              v.metadata({
                examples: [
                  'https://api.nexmo.com/beta/audit/events/aaaaaaaa-bbbb-cccc-dddd-0123456789ab',
                ],
              }),
            ),
          }),
        ),
      }),
    ),
    v.description('A link to this audit event object if you were to retrieve it individually.'),
  ),
  v.metadata({ ref: 'EventLink' }),
)

export type EventLink = v.InferOutput<typeof EventLinkSchema>

export const CallbackUrlSchema = v.pipe(
  v.partial(
    v.object({
      method: v.pipe(
        v.picklist(['GET', 'POST']),
        v.description('The HTTP method used to make a callback to your application'),
        v.metadata({ examples: ['GET'] }),
      ),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL used for a callback to your application'),
        v.metadata({ examples: ['https://example.org/my-app-callback'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'CallbackUrl' }),
)

export type CallbackUrl = v.InferOutput<typeof CallbackUrlSchema>

export const ContextAppCreateSchema = v.pipe(
  v.partial(
    v.object({
      appId: v.pipe(
        v.string(),
        v.description('UUID of the app that was created'),
        v.metadata({ examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'] }),
      ),
      created: v.partial(
        v.object({
          accountId: v.pipe(
            v.string(),
            v.description('Which account the app is associated with'),
            v.metadata({ examples: ['abcdef01'] }),
          ),
          answer_url: CallbackUrlSchema,
          appId: v.pipe(
            v.string(),
            v.description('UUID of the app that was created'),
            v.metadata({ examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'] }),
          ),
          event_url: CallbackUrlSchema,
          name: v.pipe(
            v.string(),
            v.description('The name of the application created'),
            v.metadata({ examples: ['My Voice App'] }),
          ),
          type: v.pipe(
            v.string(),
            v.description('The type of application created'),
            v.metadata({ examples: ['voice'] }),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'ContextAppCreate' }),
)

export type ContextAppCreate = v.InferOutput<typeof ContextAppCreateSchema>

export const ContextNumberLinkingSchema = v.pipe(
  v.partial(
    v.object({
      account: v.pipe(
        v.string(),
        v.description('Which account the number is associated with'),
        v.metadata({ examples: ['abcdef01'] }),
      ),
      applicationId: v.pipe(
        v.string(),
        v.description('UUID of the app the number is being linked/unlinked to'),
        v.metadata({ examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'] }),
      ),
      country: v.pipe(
        v.string(),
        v.description('The country of the number'),
        v.metadata({ examples: ['GB'] }),
      ),
      msisdn: v.pipe(
        v.string(),
        v.description('The phone number linked/unlinked to your application'),
        v.metadata({ examples: ['447000123456'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'ContextNumberLinking' }),
)

export type ContextNumberLinking = v.InferOutput<typeof ContextNumberLinkingSchema>

export const ContextNumberUpdateSchema = v.pipe(
  v.partial(
    v.object({
      country: v.pipe(v.string(), v.description('The country of the number')),
      http: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL of the endpoint the number has been forwarded to'),
        v.metadata({ examples: ['https://example.org/my-app-callback'] }),
      ),
      msisdn: v.pipe(
        v.string(),
        v.description('The phone number linked/unlinked to your application'),
        v.metadata({ examples: ['447000123456'] }),
      ),
      'voice-type': v.pipe(
        v.picklist(['tel', 'sip', 'vxml', 'app']),
        v.description('The type of endpoint the number has been forwarded to'),
        v.metadata({ examples: ['app'] }),
      ),
      'voice-value': v.pipe(
        v.string(),
        v.description('The value of the endpoint the number has been forwarded to'),
        v.metadata({ examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'ContextNumberUpdate' }),
)

export type ContextNumberUpdate = v.InferOutput<typeof ContextNumberUpdateSchema>

export const EventTypesSchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description('The type of the audit event.'),
    v.metadata({ examples: ['APP_CREATE'] }),
  ),
  v.metadata({ ref: 'EventTypes' }),
)

export type EventTypes = v.InferOutput<typeof EventTypesSchema>

export const AuditEventSchema = v.pipe(
  v.partial(
    v.object({
      _links: EventLinkSchema,
      account_id: v.pipe(
        v.string(),
        v.description(
          'The NEXMO_API_KEY of the Vonage API account that the audit event is associated with.',
        ),
        v.metadata({ examples: ['abcd1234'] }),
      ),
      context: v.pipe(
        v.union([ContextAppCreateSchema, ContextNumberLinkingSchema, ContextNumberUpdateSchema]),
        v.description(
          'A valid JSON object with information detailing the context of the audit event.',
        ),
        v.metadata({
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
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('When the audit event was created.'),
        v.metadata({ examples: ['2018-07-04T11:41:32'] }),
      ),
      event_type: EventTypesSchema,
      event_type_description: v.pipe(
        v.string(),
        v.description('A description of the event type'),
        v.metadata({ examples: ['Application created.'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('UUID of the audit event'),
        v.metadata({ examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'] }),
      ),
      source: v.pipe(
        v.picklist(['CD', 'DEVAPI']),
        v.description(
          'The source of the event.\nCD: Customer Dashboard DEVAPI: via Developer API\n',
        ),
        v.metadata({ examples: ['CD'] }),
      ),
      source_country: v.pipe(
        v.string(),
        v.description('ISO 3166-1 Alpha-2 country code recorded for the event.'),
        v.metadata({ examples: ['GB'] }),
      ),
      source_description: v.pipe(
        v.picklist(['Customer Dashboard', 'Developer API']),
        v.description('Description of the audit event source.'),
        v.metadata({ examples: ['Customer Dashboard'] }),
      ),
      source_ip: v.pipe(
        v.pipe(v.string(), v.ipv4()),
        v.description('The IP address used to make the account change.'),
        v.metadata({ examples: ['192.0.2.0'] }),
      ),
      user_email: v.pipe(
        v.pipe(v.string(), v.email()),
        v.description('Email of the user whose account the audit event is associated with.'),
        v.metadata({ examples: ['user@example.org'] }),
      ),
      user_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The ID of the user that the audit event is associated with.'),
        v.metadata({ examples: [1234567] }),
      ),
    }),
  ),
  v.metadata({ ref: 'AuditEvent' }),
)

export type AuditEvent = v.InferOutput<typeof AuditEventSchema>

export const AuditEventTypeSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(
        v.string(),
        v.description('A description of the event type'),
        v.metadata({ examples: ['Application created.'] }),
      ),
      type: EventTypesSchema,
    }),
  ),
  v.metadata({ ref: 'AuditEventType' }),
)

export type AuditEventType = v.InferOutput<typeof AuditEventTypeSchema>

export const AuditEventTypesRespSchema = v.pipe(
  v.partial(
    v.object({
      eventTypes: v.pipe(
        v.array(AuditEventTypeSchema),
        v.description('An array of audit event types.'),
      ),
    }),
  ),
  v.metadata({ ref: 'AuditEventTypesResp' }),
)

export type AuditEventTypesResp = v.InferOutput<typeof AuditEventTypesRespSchema>

export const PaginationLinksSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        last: v.partial(
          v.object({
            href: v.pipe(
              v.pipe(v.string(), v.url()),
              v.description('URI of the last document in the sequence.'),
              v.metadata({ examples: ['http://api.nexmo.com/beta/audit/events?page=2&size=30'] }),
            ),
          }),
        ),
        next: v.partial(
          v.object({
            href: v.pipe(
              v.pipe(v.string(), v.url()),
              v.description('URI of the next document.'),
              v.metadata({ examples: ['http://api.nexmo.com/beta/audit/events?page=2&size=30'] }),
            ),
          }),
        ),
        self: v.partial(
          v.object({
            href: v.pipe(
              v.pipe(v.string(), v.url()),
              v.description('URI of this document.'),
              v.metadata({ examples: ['http://api.nexmo.com/beta/audit/events'] }),
            ),
          }),
        ),
      }),
    ),
    v.description('Container containing self, next and last page links.'),
  ),
  v.metadata({ ref: 'PaginationLinks' }),
)

export type PaginationLinks = v.InferOutput<typeof PaginationLinksSchema>

export const PaginationDataSchema = v.pipe(
  v.pipe(
    v.object({
      number: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Which page of the pagination sequence you are looking at.'),
          v.metadata({ examples: [1] }),
        ),
      ),
      size: v.pipe(
        v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 30),
        v.description('The total number of items in this response (page).'),
        v.metadata({ examples: [100] }),
      ),
      totalElements: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The total number of items across all pages.'),
          v.metadata({ examples: [120] }),
        ),
      ),
      totalPages: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The number of pages of data in the response.'),
          v.metadata({ examples: [2] }),
        ),
      ),
    }),
    v.description('Page containing results.'),
  ),
  v.metadata({ ref: 'PaginationData' }),
)

export type PaginationData = v.InferOutput<typeof PaginationDataSchema>

export const AuditRespSchema = v.pipe(
  v.partial(
    v.object({
      _embedded: v.pipe(
        v.partial(v.object({ events: v.array(AuditEventSchema) })),
        v.description('Container containing the `events` array.'),
      ),
      _links: PaginationLinksSchema,
      page: PaginationDataSchema,
    }),
  ),
  v.metadata({ ref: 'AuditResp' }),
)

export type AuditResp = v.InferOutput<typeof AuditRespSchema>

export const ErrorBadRequestSchema = v.pipe(
  v.partial(
    v.object({
      error: v.pipe(
        v.string(),
        v.description('A human readable description of the error'),
        v.metadata({ examples: ['BadRequest'] }),
      ),
      message: v.pipe(
        v.string(),
        v.description('A longer description of the error'),
        v.metadata({ examples: ['This was a bad request.'] }),
      ),
      status: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The HTTP Status code of the error'),
        v.metadata({ examples: [400] }),
      ),
    }),
  ),
  v.metadata({ ref: 'ErrorBadRequest' }),
)

export type ErrorBadRequest = v.InferOutput<typeof ErrorBadRequestSchema>

export const ErrorForbiddenSchema = v.pipe(
  v.partial(
    v.object({
      error: v.pipe(
        v.string(),
        v.description('A human readable description of the error'),
        v.metadata({ examples: ['Forbidden'] }),
      ),
      message: v.pipe(
        v.string(),
        v.description('A longer description of the error'),
        v.metadata({ examples: ['An example goes here'] }),
      ),
      status: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The HTTP Status code of the error'),
        v.metadata({ examples: [403] }),
      ),
    }),
  ),
  v.metadata({ ref: 'ErrorForbidden' }),
)

export type ErrorForbidden = v.InferOutput<typeof ErrorForbiddenSchema>

export const ErrorNotFoundSchema = v.pipe(
  v.partial(
    v.object({
      error: v.pipe(
        v.string(),
        v.description('A human readable description of the error XXX'),
        v.metadata({ examples: ['Not Found'] }),
      ),
      message: v.pipe(
        v.string(),
        v.description('A longer description of the error YYY'),
        v.metadata({
          examples: ['Event with provided id: aaaaaaaa-bbbb-cccc-dddd-0123456789ab was not found'],
        }),
      ),
      status: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The HTTP Status code of the error'),
        v.metadata({ examples: [404] }),
      ),
    }),
  ),
  v.metadata({ ref: 'ErrorNotFound' }),
)

export type ErrorNotFound = v.InferOutput<typeof ErrorNotFoundSchema>

export const ErrorUnauthorizedSchema = v.pipe(
  v.partial(
    v.object({
      error: v.pipe(
        v.string(),
        v.description('A human readable description of the error'),
        v.metadata({ examples: ['Unauthorized'] }),
      ),
      message: v.pipe(
        v.string(),
        v.description('A longer description of the error'),
        v.metadata({
          examples: [
            'Full authentication is required. JWT was not found in "Authorization" HTTP header.',
          ],
        }),
      ),
      status: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The HTTP Status code of the error'),
        v.metadata({ examples: [401] }),
      ),
    }),
  ),
  v.metadata({ ref: 'ErrorUnauthorized' }),
)

export type ErrorUnauthorized = v.InferOutput<typeof ErrorUnauthorizedSchema>

export const NoContentSchema = v.pipe(
  v.partial(
    v.object({
      error: v.pipe(
        v.string(),
        v.description('A human readable description of the error AAA'),
        v.metadata({ examples: ['No Content'] }),
      ),
      message: v.pipe(
        v.string(),
        v.description('A longer description of the error BBB'),
        v.metadata({ examples: ['No content'] }),
      ),
      status: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The HTTP Status code of the error'),
        v.metadata({ examples: [204] }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoContent' }),
)

export type NoContent = v.InferOutput<typeof NoContentSchema>

export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }
