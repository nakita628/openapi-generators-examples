import * as z from 'zod'

export const EventLinkSchema = z
  .object({
    self: z
      .object({
        href: z
          .url()
          .meta({
            description: 'URI of this document.',
            examples: [
              'https://api.nexmo.com/beta/audit/events/aaaaaaaa-bbbb-cccc-dddd-0123456789ab',
            ],
          })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({
    description: 'A link to this audit event object if you were to retrieve it individually.',
  })
  .meta({ ref: 'EventLink' })

export type EventLink = z.infer<typeof EventLinkSchema>

export const CallbackUrlSchema = z
  .object({
    method: z
      .enum(['GET', 'POST'])
      .meta({
        description: 'The HTTP method used to make a callback to your application',
        examples: ['GET'],
      })
      .exactOptional(),
    url: z
      .url()
      .meta({
        description: 'The URL used for a callback to your application',
        examples: ['https://example.org/my-app-callback'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'CallbackUrl' })

export type CallbackUrl = z.infer<typeof CallbackUrlSchema>

export const ContextAppCreateSchema = z
  .object({
    appId: z
      .string()
      .meta({
        description: 'UUID of the app that was created',
        examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
      })
      .exactOptional(),
    created: z
      .object({
        accountId: z
          .string()
          .meta({ description: 'Which account the app is associated with', examples: ['abcdef01'] })
          .exactOptional(),
        answer_url: CallbackUrlSchema.exactOptional(),
        appId: z
          .string()
          .meta({
            description: 'UUID of the app that was created',
            examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
          })
          .exactOptional(),
        event_url: CallbackUrlSchema.exactOptional(),
        name: z
          .string()
          .meta({ description: 'The name of the application created', examples: ['My Voice App'] })
          .exactOptional(),
        type: z
          .string()
          .meta({ description: 'The type of application created', examples: ['voice'] })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'ContextAppCreate' })

export type ContextAppCreate = z.infer<typeof ContextAppCreateSchema>

export const ContextNumberLinkingSchema = z
  .object({
    account: z
      .string()
      .meta({ description: 'Which account the number is associated with', examples: ['abcdef01'] })
      .exactOptional(),
    applicationId: z
      .string()
      .meta({
        description: 'UUID of the app the number is being linked/unlinked to',
        examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
      })
      .exactOptional(),
    country: z
      .string()
      .meta({ description: 'The country of the number', examples: ['GB'] })
      .exactOptional(),
    msisdn: z
      .string()
      .meta({
        description: 'The phone number linked/unlinked to your application',
        examples: ['447000123456'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'ContextNumberLinking' })

export type ContextNumberLinking = z.infer<typeof ContextNumberLinkingSchema>

export const ContextNumberUpdateSchema = z
  .object({
    country: z.string().meta({ description: 'The country of the number' }).exactOptional(),
    http: z
      .url()
      .meta({
        description: 'The URL of the endpoint the number has been forwarded to',
        examples: ['https://example.org/my-app-callback'],
      })
      .exactOptional(),
    msisdn: z
      .string()
      .meta({
        description: 'The phone number linked/unlinked to your application',
        examples: ['447000123456'],
      })
      .exactOptional(),
    'voice-type': z
      .enum(['tel', 'sip', 'vxml', 'app'])
      .meta({
        description: 'The type of endpoint the number has been forwarded to',
        examples: ['app'],
      })
      .exactOptional(),
    'voice-value': z
      .string()
      .meta({
        description: 'The value of the endpoint the number has been forwarded to',
        examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'ContextNumberUpdate' })

export type ContextNumberUpdate = z.infer<typeof ContextNumberUpdateSchema>

export const EventTypesSchema = z
  .enum([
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
  ])
  .meta({ description: 'The type of the audit event.', examples: ['APP_CREATE'] })
  .meta({ ref: 'EventTypes' })

export type EventTypes = z.infer<typeof EventTypesSchema>

export const AuditEventSchema = z
  .object({
    _links: EventLinkSchema.exactOptional(),
    account_id: z
      .string()
      .meta({
        description:
          'The NEXMO_API_KEY of the Vonage API account that the audit event is associated with.',
        examples: ['abcd1234'],
      })
      .exactOptional(),
    context: z
      .xor([ContextAppCreateSchema, ContextNumberLinkingSchema, ContextNumberUpdateSchema])
      .meta({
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
      })
      .exactOptional(),
    created_at: z.iso
      .date()
      .meta({ description: 'When the audit event was created.', examples: ['2018-07-04T11:41:32'] })
      .exactOptional(),
    event_type: EventTypesSchema.exactOptional(),
    event_type_description: z
      .string()
      .meta({ description: 'A description of the event type', examples: ['Application created.'] })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'UUID of the audit event',
        examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
      })
      .exactOptional(),
    source: z
      .enum(['CD', 'DEVAPI'])
      .meta({
        description: 'The source of the event.\nCD: Customer Dashboard DEVAPI: via Developer API\n',
        examples: ['CD'],
      })
      .exactOptional(),
    source_country: z
      .string()
      .meta({
        description: 'ISO 3166-1 Alpha-2 country code recorded for the event.',
        examples: ['GB'],
      })
      .exactOptional(),
    source_description: z
      .enum(['Customer Dashboard', 'Developer API'])
      .meta({
        description: 'Description of the audit event source.',
        examples: ['Customer Dashboard'],
      })
      .exactOptional(),
    source_ip: z
      .ipv4()
      .meta({
        description: 'The IP address used to make the account change.',
        examples: ['192.0.2.0'],
      })
      .exactOptional(),
    user_email: z
      .email()
      .meta({
        description: 'Email of the user whose account the audit event is associated with.',
        examples: ['user@example.org'],
      })
      .exactOptional(),
    user_id: z
      .int()
      .meta({
        description: 'The ID of the user that the audit event is associated with.',
        examples: [1234567],
      })
      .exactOptional(),
  })
  .meta({ ref: 'AuditEvent' })

export type AuditEvent = z.infer<typeof AuditEventSchema>

export const AuditEventTypeSchema = z
  .object({
    description: z
      .string()
      .meta({ description: 'A description of the event type', examples: ['Application created.'] })
      .exactOptional(),
    type: EventTypesSchema.exactOptional(),
  })
  .meta({ ref: 'AuditEventType' })

export type AuditEventType = z.infer<typeof AuditEventTypeSchema>

export const AuditEventTypesRespSchema = z
  .object({
    eventTypes: z
      .array(AuditEventTypeSchema)
      .meta({ description: 'An array of audit event types.' })
      .exactOptional(),
  })
  .meta({ ref: 'AuditEventTypesResp' })

export type AuditEventTypesResp = z.infer<typeof AuditEventTypesRespSchema>

export const PaginationLinksSchema = z
  .object({
    last: z
      .object({
        href: z
          .url()
          .meta({
            description: 'URI of the last document in the sequence.',
            examples: ['http://api.nexmo.com/beta/audit/events?page=2&size=30'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    next: z
      .object({
        href: z
          .url()
          .meta({
            description: 'URI of the next document.',
            examples: ['http://api.nexmo.com/beta/audit/events?page=2&size=30'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    self: z
      .object({
        href: z
          .url()
          .meta({
            description: 'URI of this document.',
            examples: ['http://api.nexmo.com/beta/audit/events'],
          })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ description: 'Container containing self, next and last page links.' })
  .meta({ ref: 'PaginationLinks' })

export type PaginationLinks = z.infer<typeof PaginationLinksSchema>

export const PaginationDataSchema = z
  .object({
    number: z
      .int()
      .meta({
        description: 'Which page of the pagination sequence you are looking at.',
        examples: [1],
      })
      .exactOptional(),
    size: z
      .int()
      .min(1)
      .max(100)
      .default(30)
      .meta({ description: 'The total number of items in this response (page).', examples: [100] })
      .exactOptional(),
    totalElements: z
      .int()
      .meta({ description: 'The total number of items across all pages.', examples: [120] })
      .exactOptional(),
    totalPages: z
      .int()
      .meta({ description: 'The number of pages of data in the response.', examples: [2] })
      .exactOptional(),
  })
  .meta({ description: 'Page containing results.' })
  .meta({ ref: 'PaginationData' })

export type PaginationData = z.infer<typeof PaginationDataSchema>

export const AuditRespSchema = z
  .object({
    _embedded: z
      .object({ events: z.array(AuditEventSchema).exactOptional() })
      .meta({ description: 'Container containing the `events` array.' })
      .exactOptional(),
    _links: PaginationLinksSchema.exactOptional(),
    page: PaginationDataSchema.exactOptional(),
  })
  .meta({ ref: 'AuditResp' })

export type AuditResp = z.infer<typeof AuditRespSchema>

export const ErrorBadRequestSchema = z
  .object({
    error: z
      .string()
      .meta({ description: 'A human readable description of the error', examples: ['BadRequest'] })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description: 'A longer description of the error',
        examples: ['This was a bad request.'],
      })
      .exactOptional(),
    status: z
      .int()
      .meta({ description: 'The HTTP Status code of the error', examples: [400] })
      .exactOptional(),
  })
  .meta({ ref: 'ErrorBadRequest' })

export type ErrorBadRequest = z.infer<typeof ErrorBadRequestSchema>

export const ErrorForbiddenSchema = z
  .object({
    error: z
      .string()
      .meta({ description: 'A human readable description of the error', examples: ['Forbidden'] })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description: 'A longer description of the error',
        examples: ['An example goes here'],
      })
      .exactOptional(),
    status: z
      .int()
      .meta({ description: 'The HTTP Status code of the error', examples: [403] })
      .exactOptional(),
  })
  .meta({ ref: 'ErrorForbidden' })

export type ErrorForbidden = z.infer<typeof ErrorForbiddenSchema>

export const ErrorNotFoundSchema = z
  .object({
    error: z
      .string()
      .meta({
        description: 'A human readable description of the error XXX',
        examples: ['Not Found'],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description: 'A longer description of the error YYY',
        examples: ['Event with provided id: aaaaaaaa-bbbb-cccc-dddd-0123456789ab was not found'],
      })
      .exactOptional(),
    status: z
      .int()
      .meta({ description: 'The HTTP Status code of the error', examples: [404] })
      .exactOptional(),
  })
  .meta({ ref: 'ErrorNotFound' })

export type ErrorNotFound = z.infer<typeof ErrorNotFoundSchema>

export const ErrorUnauthorizedSchema = z
  .object({
    error: z
      .string()
      .meta({
        description: 'A human readable description of the error',
        examples: ['Unauthorized'],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description: 'A longer description of the error',
        examples: [
          'Full authentication is required. JWT was not found in "Authorization" HTTP header.',
        ],
      })
      .exactOptional(),
    status: z
      .int()
      .meta({ description: 'The HTTP Status code of the error', examples: [401] })
      .exactOptional(),
  })
  .meta({ ref: 'ErrorUnauthorized' })

export type ErrorUnauthorized = z.infer<typeof ErrorUnauthorizedSchema>

export const NoContentSchema = z
  .object({
    error: z
      .string()
      .meta({
        description: 'A human readable description of the error AAA',
        examples: ['No Content'],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({ description: 'A longer description of the error BBB', examples: ['No content'] })
      .exactOptional(),
    status: z
      .int()
      .meta({ description: 'The HTTP Status code of the error', examples: [204] })
      .exactOptional(),
  })
  .meta({ ref: 'NoContent' })

export type NoContent = z.infer<typeof NoContentSchema>

export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }
