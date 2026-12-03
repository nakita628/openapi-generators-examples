import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const ApplicationIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('ID of your Apideck Application'),
    v.metadata({ examples: ['dSBdXd2H6Mqwfg0atXHXYcysLJE9qyn1VwBtXHX'] }),
  ),
  v.metadata({ ref: 'ApplicationId' }),
)

export type ApplicationId = v.InferOutput<typeof ApplicationIdSchema>

export const BadRequestResponseSchema = v.pipe(
  v.partial(
    v.object({
      detail: v.pipe(
        v.union([
          v.pipe(v.string(), v.metadata({ examples: ['Missing property foobar'] })),
          v.pipe(v.object({}), v.metadata({ examples: [{ missing: [{ foobar: 'required' }] }] })),
        ]),
        v.description(
          'Contains parameter or domain specific information related to the error and why it occurred.',
        ),
      ),
      error: v.pipe(
        v.string(),
        v.description(
          'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
        ),
        v.metadata({ examples: ['Bad Request'] }),
      ),
      message: v.pipe(
        v.string(),
        v.description('A human-readable message providing more details about the error.'),
        v.metadata({ examples: ['Invalid Params'] }),
      ),
      ref: v.pipe(
        v.string(),
        v.description('Link to documentation of error type'),
        v.metadata({ examples: ['https://developers.apideck.com/errors#requestvalidationerror'] }),
      ),
      status_code: v.pipe(
        v.number(),
        v.description('HTTP status code'),
        v.metadata({ examples: [400] }),
      ),
      type_name: v.pipe(
        v.string(),
        v.description('The type of error returned'),
        v.metadata({ examples: ['RequestValidationError'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'BadRequestResponse' }),
)

export type BadRequestResponse = v.InferOutput<typeof BadRequestResponseSchema>

export const ConsumerIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      "Unique consumer identifier. You can freely choose a consumer ID yourself. Most of the time, this is an ID of your internal data model that represents a user or account in your system (for example account:12345). If the consumer doesn't exist yet, Vault will upsert a consumer based on your ID.",
    ),
    v.metadata({ examples: ['test_consumer_id'] }),
  ),
  v.metadata({ ref: 'ConsumerId' }),
)

export type ConsumerId = v.InferOutput<typeof ConsumerIdSchema>

export const DeliveryUrlSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.url(), v.regex(/^(https?):\/\//)),
    v.description('The delivery url of the webhook endpoint.'),
    v.metadata({ examples: ['https://example.com/my/webhook/endpoint'] }),
  ),
  v.metadata({ ref: 'DeliveryUrl' }),
)

export type DeliveryUrl = v.InferOutput<typeof DeliveryUrlSchema>

export const DescriptionSchema = v.pipe(
  v.pipe(
    v.nullable(v.string()),
    v.description('A description of the object.'),
    v.metadata({ examples: ['A description'] }),
  ),
  v.metadata({ ref: 'Description' }),
)

export type Description = v.InferOutput<typeof DescriptionSchema>

export const WebhookEventTypeSchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.metadata({ examples: ['crm.company.created'] }),
  ),
  v.metadata({ ref: 'WebhookEventType' }),
)

export type WebhookEventType = v.InferOutput<typeof WebhookEventTypeSchema>

export const StatusSchema = v.pipe(
  v.pipe(
    v.picklist(['enabled', 'disabled']),
    v.description('The status of the webhook.'),
    v.metadata({ examples: ['enabled'] }),
  ),
  v.metadata({ ref: 'Status' }),
)

export type Status = v.InferOutput<typeof StatusSchema>

export const UnifiedApiIdSchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description('Name of Apideck Unified API'),
    v.metadata({ examples: ['crm'] }),
  ),
  v.metadata({ ref: 'UnifiedApiId' }),
)

export type UnifiedApiId = v.InferOutput<typeof UnifiedApiIdSchema>

export const CreateWebhookRequestSchema = v.pipe(
  v.strictObject({
    delivery_url: DeliveryUrlSchema,
    description: v.optional(DescriptionSchema),
    events: v.pipe(
      v.array(WebhookEventTypeSchema),
      v.description(
        'The list of subscribed events for this webhook. [`*`] indicates that all events are enabled.',
      ),
      v.metadata({ examples: [['vault.connection.created', 'vault.connection.updated']] }),
    ),
    status: StatusSchema,
    unified_api: UnifiedApiIdSchema,
  }),
  v.metadata({ ref: 'CreateWebhookRequest' }),
)

export type CreateWebhookRequest = v.InferOutput<typeof CreateWebhookRequestSchema>

export const CreatedAtSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The date and time when the object was created.'),
    v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
  ),
  v.metadata({ ref: 'CreatedAt' }),
)

export type CreatedAt = v.InferOutput<typeof CreatedAtSchema>

export const ExecuteBaseUrlSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.url(), v.regex(/^(https?):\/\//)),
    v.description(
      'The Unify Base URL events from connectors will be sent to after service id is appended.',
    ),
    v.metadata({
      examples: ['https://unify.apideck.com/webhook/webhooks/1234/execute'],
      readOnly: true,
    }),
  ),
  v.metadata({ ref: 'ExecuteBaseUrl' }),
)

export type ExecuteBaseUrl = v.InferOutput<typeof ExecuteBaseUrlSchema>

export const UpdatedAtSchema = v.pipe(
  v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description('The date and time when the object was last updated.'),
    v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
  ),
  v.metadata({ ref: 'UpdatedAt' }),
)

export type UpdatedAt = v.InferOutput<typeof UpdatedAtSchema>

export const WebhookSchema = v.pipe(
  v.strictObject({
    created_at: v.optional(CreatedAtSchema),
    delivery_url: DeliveryUrlSchema,
    description: v.optional(DescriptionSchema),
    disabled_reason: v.optional(
      v.pipe(
        v.picklist(['none', 'retry_limit', 'usage_limit']),
        v.description(
          "Indicates if the webhook has has been disabled as it reached its retry limit or if account is over the usage allocated by it's plan.",
        ),
        v.metadata({ examples: ['retry_limit'] }),
      ),
    ),
    events: v.pipe(
      v.array(WebhookEventTypeSchema),
      v.description(
        'The list of subscribed events for this webhook. [`*`] indicates that all events are enabled.',
      ),
      v.metadata({ examples: [['vault.connection.created', 'vault.connection.updated']] }),
    ),
    execute_base_url: ExecuteBaseUrlSchema,
    id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1234'], readOnly: true }))),
    status: StatusSchema,
    unified_api: UnifiedApiIdSchema,
    updated_at: v.optional(UpdatedAtSchema),
  }),
  v.metadata({ ref: 'Webhook' }),
)

export type Webhook = v.InferOutput<typeof WebhookSchema>

export const CreateWebhookResponseSchema = v.pipe(
  v.object({
    data: WebhookSchema,
    status: v.pipe(
      v.string(),
      v.description('HTTP Response Status'),
      v.metadata({ examples: ['OK'] }),
    ),
    status_code: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('HTTP Response Status Code'),
      v.metadata({ examples: [200] }),
    ),
  }),
  v.metadata({ ref: 'CreateWebhookResponse' }),
)

export type CreateWebhookResponse = v.InferOutput<typeof CreateWebhookResponseSchema>

export const DeleteWebhookResponseSchema = v.pipe(
  v.object({
    data: WebhookSchema,
    status: v.pipe(
      v.string(),
      v.description('HTTP Response Status'),
      v.metadata({ examples: ['OK'] }),
    ),
    status_code: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('HTTP Response Status Code'),
      v.metadata({ examples: [200] }),
    ),
  }),
  v.metadata({ ref: 'DeleteWebhookResponse' }),
)

export type DeleteWebhookResponse = v.InferOutput<typeof DeleteWebhookResponseSchema>

export const ExecuteWebhookEventRequestSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ExecuteWebhookEventRequest' }),
)

export type ExecuteWebhookEventRequest = v.InferOutput<typeof ExecuteWebhookEventRequestSchema>

export const ExecuteWebhookEventsRequestSchema = v.pipe(
  v.array(v.any()),
  v.metadata({ ref: 'ExecuteWebhookEventsRequest' }),
)

export type ExecuteWebhookEventsRequest = v.InferOutput<typeof ExecuteWebhookEventsRequestSchema>

export const ExecuteWebhookResponseSchema = v.pipe(
  v.pipe(
    v.looseObject({
      request_id: v.optional(
        v.pipe(
          v.string(),
          v.description('UUID of the request received'),
          v.metadata({ examples: ['c6af9ac6-7b61-11e6-9a41-93e8deadbeef'] }),
        ),
      ),
      status: v.pipe(
        v.string(),
        v.description('HTTP Response Status'),
        v.metadata({ examples: ['OK'] }),
      ),
      status_code: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('HTTP Response Status Code'),
        v.metadata({ examples: [200] }),
      ),
      timestamp: v.optional(
        v.pipe(
          v.string(),
          v.description('ISO Datetime webhook event was received'),
          v.metadata({ examples: ['2021-10-01T08:26:28.039Z'] }),
        ),
      ),
    }),
    v.check((input) => ['data'].every((key) => key in input)),
  ),
  v.metadata({ ref: 'ExecuteWebhookResponse' }),
)

export type ExecuteWebhookResponse = v.InferOutput<typeof ExecuteWebhookResponseSchema>

export const WebhookEventLogSchema = v.pipe(
  v.partial(
    v.strictObject({
      application_id: ApplicationIdSchema,
      attempts: v.pipe(
        v.array(
          v.partial(
            v.object({
              execution_attempt: v.pipe(
                v.number(),
                v.description(
                  'Number of attempts webhook endpoint was called before a success was returned or eventually failed',
                ),
                v.metadata({ examples: [3] }),
              ),
              status_code: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('HTTP Status code that was returned.'),
                v.metadata({ examples: [200] }),
              ),
              success: v.pipe(
                v.boolean(),
                v.description('Whether or not the request was successful.'),
                v.metadata({ examples: [true] }),
              ),
              timestamp: v.pipe(
                v.string(),
                v.description('ISO Date and time when the request was made.'),
                v.metadata({ examples: ['2021-07-12T14:26:17.420Z'] }),
              ),
            }),
          ),
        ),
        v.description('record of each attempt to call webhook endpoint'),
      ),
      consumer_id: ConsumerIdSchema,
      endpoint: v.pipe(
        v.pipe(v.string(), v.url(), v.regex(/^(https?):\/\//)),
        v.description('The URL of the webhook endpoint.'),
        v.metadata({ examples: ['https://example.com/my/webhook/endpoint'] }),
      ),
      entity_type: v.pipe(
        v.string(),
        v.description('Name of the Entity described by the attributes delivered within payload'),
        v.metadata({ examples: ['Connection'] }),
      ),
      event_type: v.pipe(
        v.string(),
        v.description('Name of source event that webhook is subscribed to.'),
        v.metadata({ examples: ['vault.connection.updated'] }),
      ),
      execution_attempt: v.pipe(
        v.number(),
        v.description(
          'Number of attempts webhook endpoint was called before a success was returned or eventually failed',
        ),
        v.metadata({ examples: [3] }),
      ),
      http_method: v.pipe(
        v.string(),
        v.description('HTTP Method of request to endpoint.'),
        v.metadata({ examples: ['GET'] }),
      ),
      id: v.pipe(v.string(), v.metadata({ examples: ['1d174c4d-fe9e-4377-a76c-6da22fe9cd87'] })),
      request_body: v.pipe(
        v.string(),
        v.description('The JSON stringified payload that was delivered to the webhook endpoint.'),
        v.metadata({
          examples: [
            '{"entity":{"id":"2222+test_user_id","application_id":"2222","consumer_id":"test_user_id","name":"ActiveCampaign","icon":"https://res.cloudinary.com/apideck/image/upload/v1529455970/catalog/activecampaign/icon128x128.png","logo":"https://www.activecampaign.com/site/assets/social-2x.png","unified_api":"crm","service_id":"activecampaign","auth_type":"apiKey","enabled":true,"tag_line":"Integrated email marketing, marketing automation, and small business CRM. Save time while growing your business with sales automation.","website":"https://www.activecampaign.com/","settings":{"instance_url":"https://eu28.salesforce.com","base_url":"https://updated.api-us1.com"},"metadata":{"plan":"enterprise","account":{"name":"My Company"}},"state":"callable","created_at":"2021-09-10T10:39:49.628Z","updated_at":"2021-09-10T10:39:52.715Z"},"entityType":"Connection"}',
          ],
        }),
      ),
      response_body: v.pipe(
        v.string(),
        v.description('The JSON stringified response that was returned from the webhook endpoint.'),
        v.metadata({ examples: ['{"status":"OK"}'] }),
      ),
      retry_scheduled: v.pipe(
        v.boolean(),
        v.description('If the request has not hit the max retry limit and will be retried.'),
        v.metadata({ examples: [true] }),
      ),
      service: v.pipe(
        v.strictObject({
          id: v.pipe(
            v.string(),
            v.description('Apideck service provider id.'),
            v.metadata({ examples: ['101-data-solution'] }),
          ),
          name: v.pipe(
            v.string(),
            v.description('Apideck service provider name.'),
            v.metadata({ examples: ['101 Data Solution'] }),
          ),
        }),
        v.description('Apideck service provider associated with event.'),
      ),
      status_code: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('HTTP Status code that was returned.'),
        v.metadata({ examples: [200] }),
      ),
      success: v.pipe(
        v.boolean(),
        v.description('Whether or not the request was successful.'),
        v.metadata({ examples: [true] }),
      ),
      timestamp: v.pipe(
        v.string(),
        v.description('ISO Date and time when the request was made.'),
        v.metadata({ examples: ['2021-07-12T14:26:17.420Z'] }),
      ),
      unified_api: UnifiedApiIdSchema,
    }),
  ),
  v.metadata({ ref: 'WebhookEventLog' }),
)

export type WebhookEventLog = v.InferOutput<typeof WebhookEventLogSchema>

export const LinksSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        current: v.pipe(
          v.string(),
          v.description('Link to navigate to the current page through the API'),
          v.metadata({ examples: ['https://unify.apideck.com/crm/companies'] }),
        ),
        next: v.pipe(
          v.nullable(v.string()),
          v.description('Link to navigate to the previous page through the API'),
          v.metadata({
            examples: ['https://unify.apideck.com/crm/companies?cursor=em9oby1jcm06OnBhZ2U6OjM'],
          }),
        ),
        previous: v.pipe(
          v.nullable(v.string()),
          v.description('Link to navigate to the previous page through the API'),
          v.metadata({
            examples: ['https://unify.apideck.com/crm/companies?cursor=em9oby1jcm06OnBhZ2U6OjE%3D'],
          }),
        ),
      }),
    ),
    v.description('Links to navigate to previous or next pages through the API'),
  ),
  v.metadata({ ref: 'Links' }),
)

export type Links = v.InferOutput<typeof LinksSchema>

export const MetaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cursors: v.pipe(
          v.partial(
            v.object({
              current: v.pipe(
                v.nullable(v.string()),
                v.description('Cursor to navigate to the current page of results through the API'),
                v.metadata({ examples: ['em9oby1jcm06OnBhZ2U6OjI='] }),
              ),
              next: v.pipe(
                v.nullable(v.string()),
                v.description('Cursor to navigate to the next page of results through the API'),
                v.metadata({ examples: ['em9oby1jcm06OnBhZ2U6OjM='] }),
              ),
              previous: v.pipe(
                v.nullable(v.string()),
                v.description('Cursor to navigate to the previous page of results through the API'),
                v.metadata({ examples: ['em9oby1jcm06OnBhZ2U6OjE='] }),
              ),
            }),
          ),
          v.description('Cursors to navigate to previous or next pages through the API'),
        ),
        items_on_page: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of items returned in the data property of the response'),
          v.metadata({ examples: [50] }),
        ),
      }),
    ),
    v.description('Response metadata'),
  ),
  v.metadata({ ref: 'Meta' }),
)

export type Meta = v.InferOutput<typeof MetaSchema>

export const GetWebhookEventLogsResponseSchema = v.pipe(
  v.object({
    data: v.array(WebhookEventLogSchema),
    links: v.optional(LinksSchema),
    meta: v.optional(MetaSchema),
    status: v.pipe(
      v.string(),
      v.description('HTTP Response Status'),
      v.metadata({ examples: ['OK'] }),
    ),
    status_code: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('HTTP Response Status Code'),
      v.metadata({ examples: [200] }),
    ),
  }),
  v.metadata({ ref: 'GetWebhookEventLogsResponse' }),
)

export type GetWebhookEventLogsResponse = v.InferOutput<typeof GetWebhookEventLogsResponseSchema>

export const GetWebhookResponseSchema = v.pipe(
  v.object({
    data: WebhookSchema,
    status: v.pipe(
      v.string(),
      v.description('HTTP Response Status'),
      v.metadata({ examples: ['OK'] }),
    ),
    status_code: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('HTTP Response Status Code'),
      v.metadata({ examples: [200] }),
    ),
  }),
  v.metadata({ ref: 'GetWebhookResponse' }),
)

export type GetWebhookResponse = v.InferOutput<typeof GetWebhookResponseSchema>

export const GetWebhooksResponseSchema = v.pipe(
  v.object({
    data: v.array(WebhookSchema),
    links: v.optional(LinksSchema),
    meta: v.optional(MetaSchema),
    status: v.pipe(
      v.string(),
      v.description('HTTP Response Status'),
      v.metadata({ examples: ['OK'] }),
    ),
    status_code: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('HTTP Response Status Code'),
      v.metadata({ examples: [200] }),
    ),
  }),
  v.metadata({ ref: 'GetWebhooksResponse' }),
)

export type GetWebhooksResponse = v.InferOutput<typeof GetWebhooksResponseSchema>

export const NotFoundResponseSchema = v.pipe(
  v.partial(
    v.object({
      detail: v.pipe(
        v.union([
          v.pipe(v.string(), v.metadata({ examples: ["Could not find widget with id: '123'"] })),
          v.pipe(
            v.object({}),
            v.metadata({ examples: [{ not_found: { entity: 'widget', id: '123' } }] }),
          ),
        ]),
        v.description(
          'Contains parameter or domain specific information related to the error and why it occurred.',
        ),
      ),
      error: v.pipe(
        v.string(),
        v.description(
          'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
        ),
        v.metadata({ examples: ['Not Found'] }),
      ),
      message: v.pipe(
        v.string(),
        v.description('A human-readable message providing more details about the error.'),
        v.metadata({ examples: ['Unknown Widget'] }),
      ),
      ref: v.pipe(
        v.string(),
        v.description('Link to documentation of error type'),
        v.metadata({ examples: ['https://developers.apideck.com/errors#entitynotfounderror'] }),
      ),
      status_code: v.pipe(
        v.number(),
        v.description('HTTP status code'),
        v.metadata({ examples: [404] }),
      ),
      type_name: v.pipe(
        v.string(),
        v.description('The type of error returned'),
        v.metadata({ examples: ['EntityNotFoundError'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'NotFoundResponse' }),
)

export type NotFoundResponse = v.InferOutput<typeof NotFoundResponseSchema>

export const NotImplementedResponseSchema = v.pipe(
  v.partial(
    v.object({
      detail: v.pipe(
        v.union([
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                "Failed to retrieve Widget tokenUrl from 'components.securitySchemes.OAuth2.flows'",
              ],
            }),
          ),
          v.object({}),
        ]),
        v.description(
          'Contains parameter or domain specific information related to the error and why it occurred.',
        ),
      ),
      error: v.pipe(
        v.string(),
        v.description(
          'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
        ),
        v.metadata({ examples: ['Not Implemented'] }),
      ),
      message: v.pipe(
        v.string(),
        v.description('A human-readable message providing more details about the error.'),
        v.metadata({ examples: ['Unmapped Attribute'] }),
      ),
      ref: v.pipe(
        v.string(),
        v.description('Link to documentation of error type'),
        v.metadata({ examples: ['https://developers.apideck.com/errors#mappingerror'] }),
      ),
      status_code: v.pipe(
        v.number(),
        v.description('HTTP status code'),
        v.metadata({ examples: [501] }),
      ),
      type_name: v.pipe(
        v.string(),
        v.description('The type of error returned'),
        v.metadata({ examples: ['MappingError'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'NotImplementedResponse' }),
)

export type NotImplementedResponse = v.InferOutput<typeof NotImplementedResponseSchema>

export const PaymentRequiredResponseSchema = v.pipe(
  v.partial(
    v.object({
      detail: v.pipe(
        v.string(),
        v.description(
          'Contains parameter or domain specific information related to the error and why it occurred.',
        ),
        v.metadata({ examples: ['You have reached your limit of 2000'] }),
      ),
      error: v.pipe(
        v.string(),
        v.description(
          'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
        ),
        v.metadata({ examples: ['Payment Required'] }),
      ),
      message: v.pipe(
        v.string(),
        v.description('A human-readable message providing more details about the error.'),
        v.metadata({ examples: ['Request Limit Reached'] }),
      ),
      ref: v.pipe(
        v.string(),
        v.description('Link to documentation of error type'),
        v.metadata({ examples: ['https://developers.apideck.com/errors#requestlimiterror'] }),
      ),
      status_code: v.pipe(
        v.number(),
        v.description('HTTP status code'),
        v.metadata({ examples: [402] }),
      ),
      type_name: v.pipe(
        v.string(),
        v.description('The type of error returned'),
        v.metadata({ examples: ['RequestLimitError'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'PaymentRequiredResponse' }),
)

export type PaymentRequiredResponse = v.InferOutput<typeof PaymentRequiredResponseSchema>

export const ResolveWebhookEventRequestSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResolveWebhookEventRequest' }),
)

export type ResolveWebhookEventRequest = v.InferOutput<typeof ResolveWebhookEventRequestSchema>

export const ResolveWebhookEventsRequestSchema = v.pipe(
  v.array(v.any()),
  v.metadata({ ref: 'ResolveWebhookEventsRequest' }),
)

export type ResolveWebhookEventsRequest = v.InferOutput<typeof ResolveWebhookEventsRequestSchema>

export const ResolveWebhookResponseSchema = v.pipe(
  v.pipe(
    v.looseObject({
      request_id: v.optional(
        v.pipe(
          v.string(),
          v.description('UUID of the request received'),
          v.metadata({ examples: ['c6af9ac6-7b61-11e6-9a41-93e8deadbeef'] }),
        ),
      ),
      status: v.pipe(
        v.string(),
        v.description('HTTP Response Status'),
        v.metadata({ examples: ['OK'] }),
      ),
      status_code: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('HTTP Response Status Code'),
        v.metadata({ examples: [200] }),
      ),
      timestamp: v.optional(
        v.pipe(
          v.string(),
          v.description('ISO Datetime webhook event was received'),
          v.metadata({ examples: ['2021-10-01T08:26:28.039Z'] }),
        ),
      ),
    }),
    v.check((input) => ['data'].every((key) => key in input)),
  ),
  v.metadata({ ref: 'ResolveWebhookResponse' }),
)

export type ResolveWebhookResponse = v.InferOutput<typeof ResolveWebhookResponseSchema>

export const ServiceIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('Service provider identifier'),
    v.metadata({ examples: ['close'] }),
  ),
  v.metadata({ ref: 'ServiceId' }),
)

export type ServiceId = v.InferOutput<typeof ServiceIdSchema>

export const UnauthorizedResponseSchema = v.pipe(
  v.partial(
    v.object({
      detail: v.pipe(
        v.string(),
        v.description(
          'Contains parameter or domain specific information related to the error and why it occurred.',
        ),
        v.metadata({
          examples: ['Failed to generate valid JWT Session. Verify applicationId is correct'],
        }),
      ),
      error: v.pipe(
        v.string(),
        v.description(
          'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
        ),
        v.metadata({ examples: ['Unauthorized'] }),
      ),
      message: v.pipe(
        v.string(),
        v.description('A human-readable message providing more details about the error.'),
        v.metadata({ examples: ['Unauthorized Request'] }),
      ),
      ref: v.pipe(
        v.string(),
        v.description('Link to documentation of error type'),
        v.metadata({ examples: ['https://developers.apideck.com/errors#unauthorizederror'] }),
      ),
      status_code: v.pipe(
        v.number(),
        v.description('HTTP status code'),
        v.metadata({ examples: [401] }),
      ),
      type_name: v.pipe(
        v.string(),
        v.description('The type of error returned'),
        v.metadata({ examples: ['UnauthorizedError'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'UnauthorizedResponse' }),
)

export type UnauthorizedResponse = v.InferOutput<typeof UnauthorizedResponseSchema>

export const UnexpectedErrorResponseSchema = v.pipe(
  v.partial(
    v.object({
      detail: v.pipe(
        v.union([
          v.pipe(v.string(), v.metadata({ examples: ['Missing Header: x-apideck-consumer-id'] })),
          v.pipe(
            v.object({}),
            v.metadata({ examples: [{ missing: [{ 'x-apideck-consumer-id': 'required' }] }] }),
          ),
        ]),
        v.description(
          'Contains parameter or domain specific information related to the error and why it occurred.',
        ),
      ),
      error: v.pipe(
        v.string(),
        v.description(
          'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
        ),
        v.metadata({ examples: ['Bad Request'] }),
      ),
      message: v.pipe(
        v.string(),
        v.description('A human-readable message providing more details about the error.'),
        v.metadata({ examples: ['Invalid Params'] }),
      ),
      ref: v.pipe(
        v.string(),
        v.description('Link to documentation of error type'),
        v.metadata({ examples: ['https://developers.apideck.com/errors#unauthorizederror'] }),
      ),
      status_code: v.pipe(
        v.number(),
        v.description('HTTP status code'),
        v.metadata({ examples: [400] }),
      ),
      type_name: v.pipe(
        v.string(),
        v.description('The type of error returned'),
        v.metadata({ examples: ['RequestHeadersValidationError'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'UnexpectedErrorResponse' }),
)

export type UnexpectedErrorResponse = v.InferOutput<typeof UnexpectedErrorResponseSchema>

export const UnprocessableResponseSchema = v.pipe(
  v.partial(
    v.object({
      detail: v.pipe(
        v.string(),
        v.description(
          'Contains parameter or domain specific information related to the error and why it occurred.',
        ),
        v.metadata({
          examples: ['Unprocessable request, please verify your request headers and body.'],
        }),
      ),
      error: v.pipe(
        v.string(),
        v.description(
          'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
        ),
        v.metadata({ examples: ['Unprocessable Entity'] }),
      ),
      message: v.pipe(
        v.string(),
        v.description('A human-readable message providing more details about the error.'),
        v.metadata({ examples: ['Invalid State'] }),
      ),
      ref: v.pipe(
        v.string(),
        v.description('Link to documentation of error type'),
        v.metadata({ examples: ['https://developers.apideck.com/errors#invalidstateerror'] }),
      ),
      status_code: v.pipe(
        v.number(),
        v.description('HTTP status code'),
        v.metadata({ examples: [422] }),
      ),
      type_name: v.pipe(
        v.string(),
        v.description('The type of error returned'),
        v.metadata({ examples: ['InvalidStateError'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'UnprocessableResponse' }),
)

export type UnprocessableResponse = v.InferOutput<typeof UnprocessableResponseSchema>

export const UpdateWebhookRequestSchema = v.pipe(
  v.partial(
    v.strictObject({
      delivery_url: DeliveryUrlSchema,
      description: DescriptionSchema,
      events: v.pipe(
        v.array(WebhookEventTypeSchema),
        v.description(
          'The list of subscribed events for this webhook. [`*`] indicates that all events are enabled.',
        ),
        v.metadata({ examples: [['vault.connection.created', 'vault.connection.updated']] }),
      ),
      status: StatusSchema,
    }),
  ),
  v.metadata({ ref: 'UpdateWebhookRequest' }),
)

export type UpdateWebhookRequest = v.InferOutput<typeof UpdateWebhookRequestSchema>

export const UpdateWebhookResponseSchema = v.pipe(
  v.object({
    data: WebhookSchema,
    status: v.pipe(
      v.string(),
      v.description('HTTP Response Status'),
      v.metadata({ examples: ['OK'] }),
    ),
    status_code: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('HTTP Response Status Code'),
      v.metadata({ examples: [200] }),
    ),
  }),
  v.metadata({ ref: 'UpdateWebhookResponse' }),
)

export type UpdateWebhookResponse = v.InferOutput<typeof UpdateWebhookResponseSchema>

export const WebhookEventSchema = v.pipe(
  v.partial(
    v.object({
      entity_id: v.pipe(
        v.string(),
        v.description("The service provider's ID of the entity that triggered this event"),
        v.metadata({ examples: ['123456ASDF'] }),
      ),
      entity_type: v.pipe(
        v.string(),
        v.description('The type entity that triggered this event'),
        v.metadata({ examples: ['Company'] }),
      ),
      entity_url: v.pipe(
        v.string(),
        v.description('The url to retrieve entity detail.'),
        v.metadata({ examples: ['https://unify.apideck.com/crm/contacts/123456'] }),
      ),
      event_id: v.pipe(
        v.string(),
        v.description('Unique reference to this request event'),
        v.metadata({ examples: ['9755c355-56c3-4a2f-a2da-86ff4411fccb'] }),
      ),
      event_type: WebhookEventTypeSchema,
      execution_attempt: v.pipe(
        v.number(),
        v.description('The current count this request event has been attempted'),
        v.metadata({ examples: [2] }),
      ),
      occurred_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('ISO Datetime for when the original event occurred'),
        v.metadata({ examples: ['2021-10-01T03:14:55.419Z'] }),
      ),
      service_id: ServiceIdSchema,
    }),
  ),
  v.metadata({ ref: 'WebhookEvent' }),
)

export type WebhookEvent = v.InferOutput<typeof WebhookEventSchema>

export const WebhookEventLogsFilterSchema = v.pipe(
  v.partial(
    v.object({
      consumer_id: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['test_user_id'] })),
      entity_type: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Connection'] })),
      event_type: v.pipe(
        v.nullable(v.string()),
        v.metadata({ examples: ['vault.connection.callable'] }),
      ),
      exclude_apis: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['vault,proxy'] })),
      service: v.nullable(v.partial(v.object({ id: v.string() }))),
    }),
  ),
  v.metadata({ ref: 'WebhookEventLogsFilter' }),
)

export type WebhookEventLogsFilter = v.InferOutput<typeof WebhookEventLogsFilterSchema>

export const ApplicationIdParamsSchema = resolver(v.string())
export const ConsumerIdParamsSchema = resolver(v.string())
export const CursorParamsSchema = resolver(v.nullable(v.string()))
export const DownstreamEventTypeParamsSchema = resolver(v.string())
export const FilterParamsSchema = resolver(WebhookEventLogsFilterSchema)
export const IdParamsSchema = resolver(v.string())
export const LimitParamsSchema = resolver(
  v.pipe(
    v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(200),
      ),
      '20',
    ),
    v.metadata({ default: 20 }),
  ),
)
export const LookupIdParamsSchema = resolver(v.string())
export const LookupIdTokenParamsSchema = resolver(v.string())
export const ServiceIdParamsSchema = resolver(v.string())
export const WebhookTokenParamsSchema = resolver(v.string())

export const ApiKeySecurityScheme = {
  description:
    'To use API you have to sign up and get your own API key. Unify API accounts have sandbox mode and live mode API keys. \nTo change modes just use the appropriate key to get a live or test object. You can find your API keys on the unify settings of your Apideck app.\nYour Apideck application_id can also be found on the same page.\n\nAuthenticate your API requests by including your test or live secret API key in the request header. \n\n- Bearer authorization header: `Authorization: Bearer <your-apideck-api-key>`\n- Application id header: `x-apideck-app-id: <your-apideck-app-id>`\n\nYou should use the public keys on the SDKs and the secret keys to authenticate API requests.\n\n**Do not share or include your secret API keys on client side code.** Your API keys carry significant privileges. Please ensure to keep them 100% secure and be sure to not share your secret API keys in areas that are publicly accessible like GitHub.\n\nLearn how to set the Authorization header inside Postman https://learning.postman.com/docs/postman/sending-api-requests/authorization/#api-key\n\nGo to Unify to grab your API KEY https://app.apideck.com/unify/api-keys\n',
  in: 'header',
  name: 'Authorization',
  type: 'apiKey',
}

export const BadRequestResponseResponse = {
  content: { 'application/json': { schema: resolver(BadRequestResponseSchema) } },
  description: 'Bad Request',
}
export const CreateWebhookResponseResponse = {
  content: { 'application/json': { schema: resolver(CreateWebhookResponseSchema) } },
  description: 'Webhooks',
}
export const DeleteWebhookResponseResponse = {
  content: { 'application/json': { schema: resolver(DeleteWebhookResponseSchema) } },
  description: 'Webhooks',
}
export const ExecuteWebhookResponseResponse = {
  content: { 'application/json': { schema: resolver(ExecuteWebhookResponseSchema) } },
  description: 'Execute Webhook',
}
export const GetWebhookEventLogsResponseResponse = {
  content: { 'application/json': { schema: resolver(GetWebhookEventLogsResponseSchema) } },
  description: 'EventLogs',
}
export const GetWebhookResponseResponse = {
  content: { 'application/json': { schema: resolver(GetWebhookResponseSchema) } },
  description: 'Webhooks',
}
export const GetWebhooksResponseResponse = {
  content: { 'application/json': { schema: resolver(GetWebhooksResponseSchema) } },
  description: 'Webhooks',
}
export const NotFoundResponseResponse = {
  content: { 'application/json': { schema: resolver(NotFoundResponseSchema) } },
  description: 'The specified resource was not found',
}
export const NotImplementedResponseResponse = {
  content: { 'application/json': { schema: resolver(NotImplementedResponseSchema) } },
  description: 'Not Implemented',
}
export const PaymentRequiredResponseResponse = {
  content: { 'application/json': { schema: resolver(PaymentRequiredResponseSchema) } },
  description: 'Payment Required',
}
export const ResolveWebhookResponseResponse = {
  content: { 'application/json': { schema: resolver(ResolveWebhookResponseSchema) } },
  description: 'Resolve Webhook',
}
export const UnauthorizedResponseResponse = {
  content: { 'application/json': { schema: resolver(UnauthorizedResponseSchema) } },
  description: 'Unauthorized',
}
export const UnexpectedErrorResponseResponse = {
  content: { 'application/json': { schema: resolver(UnexpectedErrorResponseSchema) } },
  description: 'Unexpected error',
}
export const UnprocessableResponseResponse = {
  content: { 'application/json': { schema: resolver(UnprocessableResponseSchema) } },
  description: 'Unprocessable',
}
export const UpdateWebhookResponseResponse = {
  content: { 'application/json': { schema: resolver(UpdateWebhookResponseSchema) } },
  description: 'Webhooks',
}
