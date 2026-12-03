import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ApplicationIdSchema = type('string').describe('ID of your Apideck Application')

export type ApplicationId = typeof ApplicationIdSchema.infer

export const BadRequestResponseSchema = type({
  'detail?': type('string')
    .or(type({}))
    .describe(
      'Contains parameter or domain specific information related to the error and why it occurred.',
    ),
  'error?': type('string').describe(
    'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
  ),
  'message?': type('string').describe(
    'A human-readable message providing more details about the error.',
  ),
  'ref?': type('string').describe('Link to documentation of error type'),
  'status_code?': type('number').describe('HTTP status code'),
  'type_name?': type('string').describe('The type of error returned'),
})

export type BadRequestResponse = typeof BadRequestResponseSchema.infer

export const ConsumerIdSchema = type('string').describe(
  "Unique consumer identifier. You can freely choose a consumer ID yourself. Most of the time, this is an ID of your internal data model that represents a user or account in your system (for example account:12345). If the consumer doesn't exist yet, Vault will upsert a consumer based on your ID.",
)

export type ConsumerId = typeof ConsumerIdSchema.infer

export const DeliveryUrlSchema = type('string.url')
  .and(/^(https?):\/\//)
  .describe('The delivery url of the webhook endpoint.')

export type DeliveryUrl = typeof DeliveryUrlSchema.infer

export const DescriptionSchema = type('string | null').describe('A description of the object.')

export type Description = typeof DescriptionSchema.infer

export const WebhookEventTypeSchema = type.enumerated(
  '*',
  'crm.activity.created',
  'crm.activity.updated',
  'crm.activity.deleted',
  'crm.company.created',
  'crm.company.updated',
  'crm.company.deleted',
  'crm.contact.created',
  'crm.contact.updated',
  'crm.contact.deleted',
  'crm.lead.created',
  'crm.lead.updated',
  'crm.lead.deleted',
  'crm.note.created',
  'crm.notes.updated',
  'crm.notes.deleted',
  'crm.opportunity.created',
  'crm.opportunity.updated',
  'crm.opportunity.deleted',
  'lead.lead.created',
  'lead.lead.updated',
  'lead.lead.deleted',
  'vault.connection.created',
  'vault.connection.updated',
  'vault.connection.disabled',
  'vault.connection.deleted',
  'vault.connection.callable',
  'vault.connection.token_refresh.failed',
  'ats.job.created',
  'ats.job.updated',
  'ats.job.deleted',
  'ats.applicant.created',
  'ats.applicant.updated',
  'ats.applicant.deleted',
  'accounting.customer.created',
  'accounting.customer.updated',
  'accounting.customer.deleted',
  'accounting.invoice.created',
  'accounting.invoice.updated',
  'accounting.invoice.deleted',
  'accounting.invoice_item.created',
  'accounting.invoice_item.updated',
  'accounting.invoice_item.deleted',
  'accounting.ledger_account.created',
  'accounting.ledger_account.updated',
  'accounting.ledger_account.deleted',
  'accounting.tax_rate.created',
  'accounting.tax_rate.updated',
  'accounting.tax_rate.deleted',
  'accounting.bill.created',
  'accounting.bill.updated',
  'accounting.bill.deleted',
  'accounting.payment.created',
  'accounting.payment.updated',
  'accounting.payment.deleted',
  'accounting.supplier.created',
  'accounting.supplier.updated',
  'accounting.supplier.deleted',
  'pos.order.created',
  'pos.order.updated',
  'pos.order.deleted',
  'pos.product.created',
  'pos.product.updated',
  'pos.product.deleted',
  'pos.payment.created',
  'pos.payment.updated',
  'pos.payment.deleted',
  'pos.merchant.created',
  'pos.merchant.updated',
  'pos.merchant.deleted',
  'pos.location.created',
  'pos.location.updated',
  'pos.location.deleted',
  'pos.item.created',
  'pos.item.updated',
  'pos.item.deleted',
  'pos.modifier.created',
  'pos.modifier.updated',
  'pos.modifier.deleted',
  'pos.modifier-group.created',
  'pos.modifier-group.updated',
  'pos.modifier-group.deleted',
  'hris.employee.created',
  'hris.employee.updated',
  'hris.employee.deleted',
  'hris.company.created',
  'hris.company.updated',
  'hris.company.deleted',
  'file-storage.file.created',
  'file-storage.file.updated',
  'file-storage.file.deleted',
  'issue-tracking.ticket.created',
  'issue-tracking.ticket.updated',
  'issue-tracking.ticket.deleted',
)

export type WebhookEventType = typeof WebhookEventTypeSchema.infer

export const StatusSchema = type("'enabled' | 'disabled'").describe('The status of the webhook.')

export type Status = typeof StatusSchema.infer

export const UnifiedApiIdSchema = type
  .enumerated(
    'accounting',
    'ats',
    'calendar',
    'crm',
    'csp',
    'customer-support',
    'ecommerce',
    'email',
    'email-marketing',
    'expense-management',
    'file-storage',
    'form',
    'hris',
    'lead',
    'payroll',
    'pos',
    'procurement',
    'project-management',
    'script',
    'sms',
    'spreadsheet',
    'team-messaging',
    'issue-tracking',
    'time-registration',
    'transactional-email',
    'vault',
  )
  .describe('Name of Apideck Unified API')

export type UnifiedApiId = typeof UnifiedApiIdSchema.infer

export const CreateWebhookRequestSchema = type({
  delivery_url: DeliveryUrlSchema,
  'description?': DescriptionSchema,
  events: type(WebhookEventTypeSchema)
    .array()
    .describe(
      'The list of subscribed events for this webhook. [`*`] indicates that all events are enabled.',
    ),
  status: StatusSchema,
  unified_api: UnifiedApiIdSchema,
  '+': 'reject',
})

export type CreateWebhookRequest = typeof CreateWebhookRequestSchema.infer

export const CreatedAtSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe('The date and time when the object was created.')

export type CreatedAt = typeof CreatedAtSchema.infer

export const ExecuteBaseUrlSchema = type('string.url')
  .and(/^(https?):\/\//)
  .describe(
    'The Unify Base URL events from connectors will be sent to after service id is appended.',
  )

export type ExecuteBaseUrl = typeof ExecuteBaseUrlSchema.infer

export const UpdatedAtSchema = type(
  type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
  .or('null')
  .describe('The date and time when the object was last updated.')

export type UpdatedAt = typeof UpdatedAtSchema.infer

export const WebhookSchema = type({
  'created_at?': CreatedAtSchema,
  delivery_url: DeliveryUrlSchema,
  'description?': DescriptionSchema,
  'disabled_reason?': type("'none' | 'retry_limit' | 'usage_limit'").describe(
    "Indicates if the webhook has has been disabled as it reached its retry limit or if account is over the usage allocated by it's plan.",
  ),
  events: type(WebhookEventTypeSchema)
    .array()
    .describe(
      'The list of subscribed events for this webhook. [`*`] indicates that all events are enabled.',
    ),
  execute_base_url: ExecuteBaseUrlSchema,
  'id?': 'string',
  status: StatusSchema,
  unified_api: UnifiedApiIdSchema,
  'updated_at?': UpdatedAtSchema,
  '+': 'reject',
})

export type Webhook = typeof WebhookSchema.infer

export const CreateWebhookResponseSchema = type({
  data: WebhookSchema,
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type CreateWebhookResponse = typeof CreateWebhookResponseSchema.infer

export const DeleteWebhookResponseSchema = type({
  data: WebhookSchema,
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type DeleteWebhookResponse = typeof DeleteWebhookResponseSchema.infer

export const ExecuteWebhookEventRequestSchema = type('unknown')

export type ExecuteWebhookEventRequest = typeof ExecuteWebhookEventRequestSchema.infer

export const ExecuteWebhookEventsRequestSchema = type('unknown[]')

export type ExecuteWebhookEventsRequest = typeof ExecuteWebhookEventsRequestSchema.infer

export const ExecuteWebhookResponseSchema = type({
  'request_id?': type('string').describe('UUID of the request received'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
  'timestamp?': type('string').describe('ISO Datetime webhook event was received'),
  data: 'unknown',
})

export type ExecuteWebhookResponse = typeof ExecuteWebhookResponseSchema.infer

export const WebhookEventLogSchema = type({
  'application_id?': ApplicationIdSchema,
  'attempts?': type(
    type({
      'execution_attempt?': type('number').describe(
        'Number of attempts webhook endpoint was called before a success was returned or eventually failed',
      ),
      'status_code?': type('number.integer').describe('HTTP Status code that was returned.'),
      'success?': type('boolean').describe('Whether or not the request was successful.'),
      'timestamp?': type('string').describe('ISO Date and time when the request was made.'),
    }),
  )
    .array()
    .describe('record of each attempt to call webhook endpoint'),
  'consumer_id?': ConsumerIdSchema,
  'endpoint?': type('string.url')
    .and(/^(https?):\/\//)
    .describe('The URL of the webhook endpoint.'),
  'entity_type?': type('string').describe(
    'Name of the Entity described by the attributes delivered within payload',
  ),
  'event_type?': type('string').describe('Name of source event that webhook is subscribed to.'),
  'execution_attempt?': type('number').describe(
    'Number of attempts webhook endpoint was called before a success was returned or eventually failed',
  ),
  'http_method?': type('string').describe('HTTP Method of request to endpoint.'),
  'id?': 'string',
  'request_body?': type('string').describe(
    'The JSON stringified payload that was delivered to the webhook endpoint.',
  ),
  'response_body?': type('string').describe(
    'The JSON stringified response that was returned from the webhook endpoint.',
  ),
  'retry_scheduled?': type('boolean').describe(
    'If the request has not hit the max retry limit and will be retried.',
  ),
  'service?': type({
    id: type('string').describe('Apideck service provider id.'),
    name: type('string').describe('Apideck service provider name.'),
    '+': 'reject',
  }).describe('Apideck service provider associated with event.'),
  'status_code?': type('number.integer').describe('HTTP Status code that was returned.'),
  'success?': type('boolean').describe('Whether or not the request was successful.'),
  'timestamp?': type('string').describe('ISO Date and time when the request was made.'),
  'unified_api?': UnifiedApiIdSchema,
  '+': 'reject',
})

export type WebhookEventLog = typeof WebhookEventLogSchema.infer

export const LinksSchema = type({
  'current?': type('string').describe('Link to navigate to the current page through the API'),
  'next?': type('string | null').describe('Link to navigate to the previous page through the API'),
  'previous?': type('string | null').describe(
    'Link to navigate to the previous page through the API',
  ),
}).describe('Links to navigate to previous or next pages through the API')

export type Links = typeof LinksSchema.infer

export const MetaSchema = type({
  'cursors?': type({
    'current?': type('string | null').describe(
      'Cursor to navigate to the current page of results through the API',
    ),
    'next?': type('string | null').describe(
      'Cursor to navigate to the next page of results through the API',
    ),
    'previous?': type('string | null').describe(
      'Cursor to navigate to the previous page of results through the API',
    ),
  }).describe('Cursors to navigate to previous or next pages through the API'),
  'items_on_page?': type('number.integer').describe(
    'Number of items returned in the data property of the response',
  ),
}).describe('Response metadata')

export type Meta = typeof MetaSchema.infer

export const GetWebhookEventLogsResponseSchema = type({
  data: type(WebhookEventLogSchema).array(),
  'links?': LinksSchema,
  'meta?': MetaSchema,
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetWebhookEventLogsResponse = typeof GetWebhookEventLogsResponseSchema.infer

export const GetWebhookResponseSchema = type({
  data: WebhookSchema,
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetWebhookResponse = typeof GetWebhookResponseSchema.infer

export const GetWebhooksResponseSchema = type({
  data: type(WebhookSchema).array(),
  'links?': LinksSchema,
  'meta?': MetaSchema,
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetWebhooksResponse = typeof GetWebhooksResponseSchema.infer

export const NotFoundResponseSchema = type({
  'detail?': type('string')
    .or(type({}))
    .describe(
      'Contains parameter or domain specific information related to the error and why it occurred.',
    ),
  'error?': type('string').describe(
    'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
  ),
  'message?': type('string').describe(
    'A human-readable message providing more details about the error.',
  ),
  'ref?': type('string').describe('Link to documentation of error type'),
  'status_code?': type('number').describe('HTTP status code'),
  'type_name?': type('string').describe('The type of error returned'),
})

export type NotFoundResponse = typeof NotFoundResponseSchema.infer

export const NotImplementedResponseSchema = type({
  'detail?': type('string')
    .or(type({}))
    .describe(
      'Contains parameter or domain specific information related to the error and why it occurred.',
    ),
  'error?': type('string').describe(
    'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
  ),
  'message?': type('string').describe(
    'A human-readable message providing more details about the error.',
  ),
  'ref?': type('string').describe('Link to documentation of error type'),
  'status_code?': type('number').describe('HTTP status code'),
  'type_name?': type('string').describe('The type of error returned'),
})

export type NotImplementedResponse = typeof NotImplementedResponseSchema.infer

export const PaymentRequiredResponseSchema = type({
  'detail?': type('string').describe(
    'Contains parameter or domain specific information related to the error and why it occurred.',
  ),
  'error?': type('string').describe(
    'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
  ),
  'message?': type('string').describe(
    'A human-readable message providing more details about the error.',
  ),
  'ref?': type('string').describe('Link to documentation of error type'),
  'status_code?': type('number').describe('HTTP status code'),
  'type_name?': type('string').describe('The type of error returned'),
})

export type PaymentRequiredResponse = typeof PaymentRequiredResponseSchema.infer

export const ResolveWebhookEventRequestSchema = type('unknown')

export type ResolveWebhookEventRequest = typeof ResolveWebhookEventRequestSchema.infer

export const ResolveWebhookEventsRequestSchema = type('unknown[]')

export type ResolveWebhookEventsRequest = typeof ResolveWebhookEventsRequestSchema.infer

export const ResolveWebhookResponseSchema = type({
  'request_id?': type('string').describe('UUID of the request received'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
  'timestamp?': type('string').describe('ISO Datetime webhook event was received'),
  data: 'unknown',
})

export type ResolveWebhookResponse = typeof ResolveWebhookResponseSchema.infer

export const ServiceIdSchema = type('string').describe('Service provider identifier')

export type ServiceId = typeof ServiceIdSchema.infer

export const UnauthorizedResponseSchema = type({
  'detail?': type('string').describe(
    'Contains parameter or domain specific information related to the error and why it occurred.',
  ),
  'error?': type('string').describe(
    'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
  ),
  'message?': type('string').describe(
    'A human-readable message providing more details about the error.',
  ),
  'ref?': type('string').describe('Link to documentation of error type'),
  'status_code?': type('number').describe('HTTP status code'),
  'type_name?': type('string').describe('The type of error returned'),
})

export type UnauthorizedResponse = typeof UnauthorizedResponseSchema.infer

export const UnexpectedErrorResponseSchema = type({
  'detail?': type('string')
    .or(type({}))
    .describe(
      'Contains parameter or domain specific information related to the error and why it occurred.',
    ),
  'error?': type('string').describe(
    'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
  ),
  'message?': type('string').describe(
    'A human-readable message providing more details about the error.',
  ),
  'ref?': type('string').describe('Link to documentation of error type'),
  'status_code?': type('number').describe('HTTP status code'),
  'type_name?': type('string').describe('The type of error returned'),
})

export type UnexpectedErrorResponse = typeof UnexpectedErrorResponseSchema.infer

export const UnprocessableResponseSchema = type({
  'detail?': type('string').describe(
    'Contains parameter or domain specific information related to the error and why it occurred.',
  ),
  'error?': type('string').describe(
    'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
  ),
  'message?': type('string').describe(
    'A human-readable message providing more details about the error.',
  ),
  'ref?': type('string').describe('Link to documentation of error type'),
  'status_code?': type('number').describe('HTTP status code'),
  'type_name?': type('string').describe('The type of error returned'),
})

export type UnprocessableResponse = typeof UnprocessableResponseSchema.infer

export const UpdateWebhookRequestSchema = type({
  'delivery_url?': DeliveryUrlSchema,
  'description?': DescriptionSchema,
  'events?': type(WebhookEventTypeSchema)
    .array()
    .describe(
      'The list of subscribed events for this webhook. [`*`] indicates that all events are enabled.',
    ),
  'status?': StatusSchema,
  '+': 'reject',
})

export type UpdateWebhookRequest = typeof UpdateWebhookRequestSchema.infer

export const UpdateWebhookResponseSchema = type({
  data: WebhookSchema,
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type UpdateWebhookResponse = typeof UpdateWebhookResponseSchema.infer

export const WebhookEventSchema = type({
  'entity_id?': type('string').describe(
    "The service provider's ID of the entity that triggered this event",
  ),
  'entity_type?': type('string').describe('The type entity that triggered this event'),
  'entity_url?': type('string').describe('The url to retrieve entity detail.'),
  'event_id?': type('string').describe('Unique reference to this request event'),
  'event_type?': WebhookEventTypeSchema,
  'execution_attempt?': type('number').describe(
    'The current count this request event has been attempted',
  ),
  'occurred_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO Datetime for when the original event occurred'),
  'service_id?': ServiceIdSchema,
})

export type WebhookEvent = typeof WebhookEventSchema.infer

export const WebhookEventLogsFilterSchema = type({
  'consumer_id?': 'string | null',
  'entity_type?': 'string | null',
  'event_type?': 'string | null',
  'exclude_apis?': 'string | null',
  'service?': type(type({ 'id?': 'string' })).or('null'),
})

export type WebhookEventLogsFilter = typeof WebhookEventLogsFilterSchema.infer

export const ApplicationIdParamsSchema = type('string')
export const ConsumerIdParamsSchema = type('string')
export const CursorParamsSchema = type('string | null')
export const DownstreamEventTypeParamsSchema = type('string')
export const FilterParamsSchema = WebhookEventLogsFilterSchema
export const IdParamsSchema = type('string')
export const LimitParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= 1 & number.integer <= 200')
export const LookupIdParamsSchema = type('string')
export const LookupIdTokenParamsSchema = type('string')
export const ServiceIdParamsSchema = type('string')
export const WebhookTokenParamsSchema = type('string')

export const ApiKeySecurityScheme = {
  description:
    'To use API you have to sign up and get your own API key. Unify API accounts have sandbox mode and live mode API keys. \nTo change modes just use the appropriate key to get a live or test object. You can find your API keys on the unify settings of your Apideck app.\nYour Apideck application_id can also be found on the same page.\n\nAuthenticate your API requests by including your test or live secret API key in the request header. \n\n- Bearer authorization header: `Authorization: Bearer <your-apideck-api-key>`\n- Application id header: `x-apideck-app-id: <your-apideck-app-id>`\n\nYou should use the public keys on the SDKs and the secret keys to authenticate API requests.\n\n**Do not share or include your secret API keys on client side code.** Your API keys carry significant privileges. Please ensure to keep them 100% secure and be sure to not share your secret API keys in areas that are publicly accessible like GitHub.\n\nLearn how to set the Authorization header inside Postman https://learning.postman.com/docs/postman/sending-api-requests/authorization/#api-key\n\nGo to Unify to grab your API KEY https://app.apideck.com/unify/api-keys\n',
  in: 'header',
  name: 'Authorization',
  type: 'apiKey',
}

export const BadRequestResponseResponse = {
  content: { 'application/json': { schema: BadRequestResponseSchema } },
  description: 'Bad Request',
}
export const CreateWebhookResponseResponse = {
  content: { 'application/json': { schema: CreateWebhookResponseSchema } },
  description: 'Webhooks',
}
export const DeleteWebhookResponseResponse = {
  content: { 'application/json': { schema: DeleteWebhookResponseSchema } },
  description: 'Webhooks',
}
export const ExecuteWebhookResponseResponse = {
  content: { 'application/json': { schema: ExecuteWebhookResponseSchema } },
  description: 'Execute Webhook',
}
export const GetWebhookEventLogsResponseResponse = {
  content: { 'application/json': { schema: GetWebhookEventLogsResponseSchema } },
  description: 'EventLogs',
}
export const GetWebhookResponseResponse = {
  content: { 'application/json': { schema: GetWebhookResponseSchema } },
  description: 'Webhooks',
}
export const GetWebhooksResponseResponse = {
  content: { 'application/json': { schema: GetWebhooksResponseSchema } },
  description: 'Webhooks',
}
export const NotFoundResponseResponse = {
  content: { 'application/json': { schema: NotFoundResponseSchema } },
  description: 'The specified resource was not found',
}
export const NotImplementedResponseResponse = {
  content: { 'application/json': { schema: NotImplementedResponseSchema } },
  description: 'Not Implemented',
}
export const PaymentRequiredResponseResponse = {
  content: { 'application/json': { schema: PaymentRequiredResponseSchema } },
  description: 'Payment Required',
}
export const ResolveWebhookResponseResponse = {
  content: { 'application/json': { schema: ResolveWebhookResponseSchema } },
  description: 'Resolve Webhook',
}
export const UnauthorizedResponseResponse = {
  content: { 'application/json': { schema: UnauthorizedResponseSchema } },
  description: 'Unauthorized',
}
export const UnexpectedErrorResponseResponse = {
  content: { 'application/json': { schema: UnexpectedErrorResponseSchema } },
  description: 'Unexpected error',
}
export const UnprocessableResponseResponse = {
  content: { 'application/json': { schema: UnprocessableResponseSchema } },
  description: 'Unprocessable',
}
export const UpdateWebhookResponseResponse = {
  content: { 'application/json': { schema: UpdateWebhookResponseSchema } },
  description: 'Webhooks',
}

export const getWebhookLogsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': 'string | null',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'filter?': type({
        'consumer_id?': 'string | null',
        'entity_type?': 'string | null',
        'event_type?': 'string | null',
        'exclude_apis?': 'string | null',
        'service?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(type({ 'id?': 'string' })).or('null'),
        ),
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-apideck-app-id': 'string' })['~standard'] },
  response: { '~standard': GetWebhookEventLogsResponseSchema['~standard'] },
})

export const postWebhookWIdServiceIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string', serviceId: 'string' })['~standard'] },
  query: { '~standard': type({ 'e?': 'string' })['~standard'] },
  json: {
    '~standard': type(ResolveWebhookEventRequestSchema).or(ResolveWebhookEventsRequestSchema)[
      '~standard'
    ],
  },
  response: { '~standard': ResolveWebhookResponseSchema['~standard'] },
})

export const getWebhookWebhooksHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': 'string | null',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-apideck-app-id': 'string' })['~standard'] },
  response: { '~standard': GetWebhooksResponseSchema['~standard'] },
})

export const postWebhookWebhooksHandler = defineHandler({
  header: { '~standard': type({ 'x-apideck-app-id': 'string' })['~standard'] },
  json: { '~standard': CreateWebhookRequestSchema['~standard'] },
  response: { '~standard': CreateWebhookResponseSchema['~standard'] },
})

export const getWebhookWebhooksIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-apideck-app-id': 'string' })['~standard'] },
  response: { '~standard': GetWebhookResponseSchema['~standard'] },
})

export const deleteWebhookWebhooksIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-apideck-app-id': 'string' })['~standard'] },
  response: { '~standard': DeleteWebhookResponseSchema['~standard'] },
})

export const patchWebhookWebhooksIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-apideck-app-id': 'string' })['~standard'] },
  json: { '~standard': UpdateWebhookRequestSchema['~standard'] },
  response: { '~standard': UpdateWebhookResponseSchema['~standard'] },
})

export const postWebhookWebhooksIdExecuteServiceIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string', serviceId: 'string' })['~standard'] },
  json: {
    '~standard': type(ExecuteWebhookEventRequestSchema).or(ExecuteWebhookEventsRequestSchema)[
      '~standard'
    ],
  },
  response: { '~standard': ExecuteWebhookResponseSchema['~standard'] },
})

export const postWebhookWebhooksIdXServiceIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string', serviceId: 'string' })['~standard'] },
  query: { '~standard': type({ 'l_id?': 'string', 'e?': 'string' })['~standard'] },
  json: {
    '~standard': type(ExecuteWebhookEventRequestSchema).or(ExecuteWebhookEventsRequestSchema)[
      '~standard'
    ],
  },
  response: { '~standard': ExecuteWebhookResponseSchema['~standard'] },
})
