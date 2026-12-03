import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const ApplicationIdSchema = Type.String({
  ref: 'ApplicationId',
  description: 'ID of your Apideck Application',
  examples: ['dSBdXd2H6Mqwfg0atXHXYcysLJE9qyn1VwBtXHX'],
})

export type ApplicationId = Static<typeof ApplicationIdSchema>

export const BadRequestResponseSchema = Type.Object(
  {
    detail: Type.Optional(
      Type.Union(
        [
          Type.String({ examples: ['Missing property foobar'] }),
          Type.Object({}, { examples: [{ missing: [{ foobar: 'required' }] }] }),
        ],
        {
          description:
            'Contains parameter or domain specific information related to the error and why it occurred.',
        },
      ),
    ),
    error: Type.Optional(
      Type.String({
        description:
          'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
        examples: ['Bad Request'],
      }),
    ),
    message: Type.Optional(
      Type.String({
        description: 'A human-readable message providing more details about the error.',
        examples: ['Invalid Params'],
      }),
    ),
    ref: Type.Optional(
      Type.String({
        description: 'Link to documentation of error type',
        examples: ['https://developers.apideck.com/errors#requestvalidationerror'],
      }),
    ),
    status_code: Type.Optional(Type.Number({ description: 'HTTP status code', examples: [400] })),
    type_name: Type.Optional(
      Type.String({
        description: 'The type of error returned',
        examples: ['RequestValidationError'],
      }),
    ),
  },
  { ref: 'BadRequestResponse' },
)

export type BadRequestResponse = Static<typeof BadRequestResponseSchema>

export const ConsumerIdSchema = Type.String({
  ref: 'ConsumerId',
  description:
    "Unique consumer identifier. You can freely choose a consumer ID yourself. Most of the time, this is an ID of your internal data model that represents a user or account in your system (for example account:12345). If the consumer doesn't exist yet, Vault will upsert a consumer based on your ID.",
  examples: ['test_consumer_id'],
})

export type ConsumerId = Static<typeof ConsumerIdSchema>

export const DeliveryUrlSchema = Type.String({
  ref: 'DeliveryUrl',
  format: 'uri',
  pattern: '^(https?)://',
  description: 'The delivery url of the webhook endpoint.',
  examples: ['https://example.com/my/webhook/endpoint'],
})

export type DeliveryUrl = Static<typeof DeliveryUrlSchema>

export const DescriptionSchema = Type.Union([
  Type.String({
    ref: 'Description',
    description: 'A description of the object.',
    examples: ['A description'],
  }),
  Type.Null(),
])

export type Description = Static<typeof DescriptionSchema>

export const WebhookEventTypeSchema = Type.Union(
  [
    Type.Literal('*'),
    Type.Literal('crm.activity.created'),
    Type.Literal('crm.activity.updated'),
    Type.Literal('crm.activity.deleted'),
    Type.Literal('crm.company.created'),
    Type.Literal('crm.company.updated'),
    Type.Literal('crm.company.deleted'),
    Type.Literal('crm.contact.created'),
    Type.Literal('crm.contact.updated'),
    Type.Literal('crm.contact.deleted'),
    Type.Literal('crm.lead.created'),
    Type.Literal('crm.lead.updated'),
    Type.Literal('crm.lead.deleted'),
    Type.Literal('crm.note.created'),
    Type.Literal('crm.notes.updated'),
    Type.Literal('crm.notes.deleted'),
    Type.Literal('crm.opportunity.created'),
    Type.Literal('crm.opportunity.updated'),
    Type.Literal('crm.opportunity.deleted'),
    Type.Literal('lead.lead.created'),
    Type.Literal('lead.lead.updated'),
    Type.Literal('lead.lead.deleted'),
    Type.Literal('vault.connection.created'),
    Type.Literal('vault.connection.updated'),
    Type.Literal('vault.connection.disabled'),
    Type.Literal('vault.connection.deleted'),
    Type.Literal('vault.connection.callable'),
    Type.Literal('vault.connection.token_refresh.failed'),
    Type.Literal('ats.job.created'),
    Type.Literal('ats.job.updated'),
    Type.Literal('ats.job.deleted'),
    Type.Literal('ats.applicant.created'),
    Type.Literal('ats.applicant.updated'),
    Type.Literal('ats.applicant.deleted'),
    Type.Literal('accounting.customer.created'),
    Type.Literal('accounting.customer.updated'),
    Type.Literal('accounting.customer.deleted'),
    Type.Literal('accounting.invoice.created'),
    Type.Literal('accounting.invoice.updated'),
    Type.Literal('accounting.invoice.deleted'),
    Type.Literal('accounting.invoice_item.created'),
    Type.Literal('accounting.invoice_item.updated'),
    Type.Literal('accounting.invoice_item.deleted'),
    Type.Literal('accounting.ledger_account.created'),
    Type.Literal('accounting.ledger_account.updated'),
    Type.Literal('accounting.ledger_account.deleted'),
    Type.Literal('accounting.tax_rate.created'),
    Type.Literal('accounting.tax_rate.updated'),
    Type.Literal('accounting.tax_rate.deleted'),
    Type.Literal('accounting.bill.created'),
    Type.Literal('accounting.bill.updated'),
    Type.Literal('accounting.bill.deleted'),
    Type.Literal('accounting.payment.created'),
    Type.Literal('accounting.payment.updated'),
    Type.Literal('accounting.payment.deleted'),
    Type.Literal('accounting.supplier.created'),
    Type.Literal('accounting.supplier.updated'),
    Type.Literal('accounting.supplier.deleted'),
    Type.Literal('pos.order.created'),
    Type.Literal('pos.order.updated'),
    Type.Literal('pos.order.deleted'),
    Type.Literal('pos.product.created'),
    Type.Literal('pos.product.updated'),
    Type.Literal('pos.product.deleted'),
    Type.Literal('pos.payment.created'),
    Type.Literal('pos.payment.updated'),
    Type.Literal('pos.payment.deleted'),
    Type.Literal('pos.merchant.created'),
    Type.Literal('pos.merchant.updated'),
    Type.Literal('pos.merchant.deleted'),
    Type.Literal('pos.location.created'),
    Type.Literal('pos.location.updated'),
    Type.Literal('pos.location.deleted'),
    Type.Literal('pos.item.created'),
    Type.Literal('pos.item.updated'),
    Type.Literal('pos.item.deleted'),
    Type.Literal('pos.modifier.created'),
    Type.Literal('pos.modifier.updated'),
    Type.Literal('pos.modifier.deleted'),
    Type.Literal('pos.modifier-group.created'),
    Type.Literal('pos.modifier-group.updated'),
    Type.Literal('pos.modifier-group.deleted'),
    Type.Literal('hris.employee.created'),
    Type.Literal('hris.employee.updated'),
    Type.Literal('hris.employee.deleted'),
    Type.Literal('hris.company.created'),
    Type.Literal('hris.company.updated'),
    Type.Literal('hris.company.deleted'),
    Type.Literal('file-storage.file.created'),
    Type.Literal('file-storage.file.updated'),
    Type.Literal('file-storage.file.deleted'),
    Type.Literal('issue-tracking.ticket.created'),
    Type.Literal('issue-tracking.ticket.updated'),
    Type.Literal('issue-tracking.ticket.deleted'),
  ],
  { ref: 'WebhookEventType', examples: ['crm.company.created'] },
)

export type WebhookEventType = Static<typeof WebhookEventTypeSchema>

export const StatusSchema = Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
  ref: 'Status',
  description: 'The status of the webhook.',
  examples: ['enabled'],
})

export type Status = Static<typeof StatusSchema>

export const UnifiedApiIdSchema = Type.Union(
  [
    Type.Literal('accounting'),
    Type.Literal('ats'),
    Type.Literal('calendar'),
    Type.Literal('crm'),
    Type.Literal('csp'),
    Type.Literal('customer-support'),
    Type.Literal('ecommerce'),
    Type.Literal('email'),
    Type.Literal('email-marketing'),
    Type.Literal('expense-management'),
    Type.Literal('file-storage'),
    Type.Literal('form'),
    Type.Literal('hris'),
    Type.Literal('lead'),
    Type.Literal('payroll'),
    Type.Literal('pos'),
    Type.Literal('procurement'),
    Type.Literal('project-management'),
    Type.Literal('script'),
    Type.Literal('sms'),
    Type.Literal('spreadsheet'),
    Type.Literal('team-messaging'),
    Type.Literal('issue-tracking'),
    Type.Literal('time-registration'),
    Type.Literal('transactional-email'),
    Type.Literal('vault'),
  ],
  { ref: 'UnifiedApiId', description: 'Name of Apideck Unified API', examples: ['crm'] },
)

export type UnifiedApiId = Static<typeof UnifiedApiIdSchema>

export const CreateWebhookRequestSchema = Type.Object(
  {
    delivery_url: DeliveryUrlSchema,
    description: Type.Optional(DescriptionSchema),
    events: Type.Array(WebhookEventTypeSchema, {
      description:
        'The list of subscribed events for this webhook. [`*`] indicates that all events are enabled.',
      examples: [['vault.connection.created', 'vault.connection.updated']],
    }),
    status: StatusSchema,
    unified_api: UnifiedApiIdSchema,
  },
  { ref: 'CreateWebhookRequest', additionalProperties: false },
)

export type CreateWebhookRequest = Static<typeof CreateWebhookRequestSchema>

export const CreatedAtSchema = Type.String({
  ref: 'CreatedAt',
  format: 'date-time',
  description: 'The date and time when the object was created.',
  examples: ['2020-09-30T07:43:32.000Z'],
  readOnly: true,
})

export type CreatedAt = Static<typeof CreatedAtSchema>

export const ExecuteBaseUrlSchema = Type.String({
  ref: 'ExecuteBaseUrl',
  format: 'uri',
  pattern: '^(https?)://',
  description:
    'The Unify Base URL events from connectors will be sent to after service id is appended.',
  examples: ['https://unify.apideck.com/webhook/webhooks/1234/execute'],
  readOnly: true,
})

export type ExecuteBaseUrl = Static<typeof ExecuteBaseUrlSchema>

export const UpdatedAtSchema = Type.Union([
  Type.String({
    ref: 'UpdatedAt',
    format: 'date-time',
    description: 'The date and time when the object was last updated.',
    examples: ['2020-09-30T07:43:32.000Z'],
    readOnly: true,
  }),
  Type.Null(),
])

export type UpdatedAt = Static<typeof UpdatedAtSchema>

export const WebhookSchema = Type.Object(
  {
    created_at: Type.Optional(CreatedAtSchema),
    delivery_url: DeliveryUrlSchema,
    description: Type.Optional(DescriptionSchema),
    disabled_reason: Type.Optional(
      Type.Union([Type.Literal('none'), Type.Literal('retry_limit'), Type.Literal('usage_limit')], {
        description:
          "Indicates if the webhook has has been disabled as it reached its retry limit or if account is over the usage allocated by it's plan.",
        examples: ['retry_limit'],
      }),
    ),
    events: Type.Array(WebhookEventTypeSchema, {
      description:
        'The list of subscribed events for this webhook. [`*`] indicates that all events are enabled.',
      examples: [['vault.connection.created', 'vault.connection.updated']],
    }),
    execute_base_url: ExecuteBaseUrlSchema,
    id: Type.Optional(Type.String({ examples: ['1234'], readOnly: true })),
    status: StatusSchema,
    unified_api: UnifiedApiIdSchema,
    updated_at: Type.Optional(UpdatedAtSchema),
  },
  { ref: 'Webhook', additionalProperties: false },
)

export type Webhook = Static<typeof WebhookSchema>

export const CreateWebhookResponseSchema = Type.Object(
  {
    data: WebhookSchema,
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'CreateWebhookResponse' },
)

export type CreateWebhookResponse = Static<typeof CreateWebhookResponseSchema>

export const DeleteWebhookResponseSchema = Type.Object(
  {
    data: WebhookSchema,
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'DeleteWebhookResponse' },
)

export type DeleteWebhookResponse = Static<typeof DeleteWebhookResponseSchema>

export const ExecuteWebhookEventRequestSchema = Type.Any({ ref: 'ExecuteWebhookEventRequest' })

export type ExecuteWebhookEventRequest = Static<typeof ExecuteWebhookEventRequestSchema>

export const ExecuteWebhookEventsRequestSchema = Type.Array(Type.Any(), {
  ref: 'ExecuteWebhookEventsRequest',
})

export type ExecuteWebhookEventsRequest = Static<typeof ExecuteWebhookEventsRequestSchema>

export const ExecuteWebhookResponseSchema = Type.Object(
  {
    request_id: Type.Optional(
      Type.String({
        description: 'UUID of the request received',
        examples: ['c6af9ac6-7b61-11e6-9a41-93e8deadbeef'],
      }),
    ),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
    timestamp: Type.Optional(
      Type.String({
        description: 'ISO Datetime webhook event was received',
        examples: ['2021-10-01T08:26:28.039Z'],
      }),
    ),
    data: Type.Unknown(),
  },
  { ref: 'ExecuteWebhookResponse' },
)

export type ExecuteWebhookResponse = Static<typeof ExecuteWebhookResponseSchema>

export const WebhookEventLogSchema = Type.Object(
  {
    application_id: Type.Optional(ApplicationIdSchema),
    attempts: Type.Optional(
      Type.Array(
        Type.Object({
          execution_attempt: Type.Optional(
            Type.Number({
              description:
                'Number of attempts webhook endpoint was called before a success was returned or eventually failed',
              examples: [3],
            }),
          ),
          status_code: Type.Optional(
            Type.Integer({ description: 'HTTP Status code that was returned.', examples: [200] }),
          ),
          success: Type.Optional(
            Type.Boolean({
              description: 'Whether or not the request was successful.',
              examples: [true],
            }),
          ),
          timestamp: Type.Optional(
            Type.String({
              description: 'ISO Date and time when the request was made.',
              examples: ['2021-07-12T14:26:17.420Z'],
            }),
          ),
        }),
        { description: 'record of each attempt to call webhook endpoint' },
      ),
    ),
    consumer_id: Type.Optional(ConsumerIdSchema),
    endpoint: Type.Optional(
      Type.String({
        format: 'uri',
        pattern: '^(https?)://',
        description: 'The URL of the webhook endpoint.',
        examples: ['https://example.com/my/webhook/endpoint'],
      }),
    ),
    entity_type: Type.Optional(
      Type.String({
        description: 'Name of the Entity described by the attributes delivered within payload',
        examples: ['Connection'],
      }),
    ),
    event_type: Type.Optional(
      Type.String({
        description: 'Name of source event that webhook is subscribed to.',
        examples: ['vault.connection.updated'],
      }),
    ),
    execution_attempt: Type.Optional(
      Type.Number({
        description:
          'Number of attempts webhook endpoint was called before a success was returned or eventually failed',
        examples: [3],
      }),
    ),
    http_method: Type.Optional(
      Type.String({ description: 'HTTP Method of request to endpoint.', examples: ['GET'] }),
    ),
    id: Type.Optional(Type.String({ examples: ['1d174c4d-fe9e-4377-a76c-6da22fe9cd87'] })),
    request_body: Type.Optional(
      Type.String({
        description: 'The JSON stringified payload that was delivered to the webhook endpoint.',
        examples: [
          '{"entity":{"id":"2222+test_user_id","application_id":"2222","consumer_id":"test_user_id","name":"ActiveCampaign","icon":"https://res.cloudinary.com/apideck/image/upload/v1529455970/catalog/activecampaign/icon128x128.png","logo":"https://www.activecampaign.com/site/assets/social-2x.png","unified_api":"crm","service_id":"activecampaign","auth_type":"apiKey","enabled":true,"tag_line":"Integrated email marketing, marketing automation, and small business CRM. Save time while growing your business with sales automation.","website":"https://www.activecampaign.com/","settings":{"instance_url":"https://eu28.salesforce.com","base_url":"https://updated.api-us1.com"},"metadata":{"plan":"enterprise","account":{"name":"My Company"}},"state":"callable","created_at":"2021-09-10T10:39:49.628Z","updated_at":"2021-09-10T10:39:52.715Z"},"entityType":"Connection"}',
        ],
      }),
    ),
    response_body: Type.Optional(
      Type.String({
        description: 'The JSON stringified response that was returned from the webhook endpoint.',
        examples: ['{"status":"OK"}'],
      }),
    ),
    retry_scheduled: Type.Optional(
      Type.Boolean({
        description: 'If the request has not hit the max retry limit and will be retried.',
        examples: [true],
      }),
    ),
    service: Type.Optional(
      Type.Object(
        {
          id: Type.String({
            description: 'Apideck service provider id.',
            examples: ['101-data-solution'],
          }),
          name: Type.String({
            description: 'Apideck service provider name.',
            examples: ['101 Data Solution'],
          }),
        },
        {
          additionalProperties: false,
          description: 'Apideck service provider associated with event.',
        },
      ),
    ),
    status_code: Type.Optional(
      Type.Integer({ description: 'HTTP Status code that was returned.', examples: [200] }),
    ),
    success: Type.Optional(
      Type.Boolean({ description: 'Whether or not the request was successful.', examples: [true] }),
    ),
    timestamp: Type.Optional(
      Type.String({
        description: 'ISO Date and time when the request was made.',
        examples: ['2021-07-12T14:26:17.420Z'],
      }),
    ),
    unified_api: Type.Optional(UnifiedApiIdSchema),
  },
  { ref: 'WebhookEventLog', additionalProperties: false },
)

export type WebhookEventLog = Static<typeof WebhookEventLogSchema>

export const LinksSchema = Type.Object(
  {
    current: Type.Optional(
      Type.String({
        description: 'Link to navigate to the current page through the API',
        examples: ['https://unify.apideck.com/crm/companies'],
      }),
    ),
    next: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Link to navigate to the previous page through the API',
          examples: ['https://unify.apideck.com/crm/companies?cursor=em9oby1jcm06OnBhZ2U6OjM'],
        }),
        Type.Null(),
      ]),
    ),
    previous: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Link to navigate to the previous page through the API',
          examples: ['https://unify.apideck.com/crm/companies?cursor=em9oby1jcm06OnBhZ2U6OjE%3D'],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'Links', description: 'Links to navigate to previous or next pages through the API' },
)

export type Links = Static<typeof LinksSchema>

export const MetaSchema = Type.Object(
  {
    cursors: Type.Optional(
      Type.Object(
        {
          current: Type.Optional(
            Type.Union([
              Type.String({
                description: 'Cursor to navigate to the current page of results through the API',
                examples: ['em9oby1jcm06OnBhZ2U6OjI='],
              }),
              Type.Null(),
            ]),
          ),
          next: Type.Optional(
            Type.Union([
              Type.String({
                description: 'Cursor to navigate to the next page of results through the API',
                examples: ['em9oby1jcm06OnBhZ2U6OjM='],
              }),
              Type.Null(),
            ]),
          ),
          previous: Type.Optional(
            Type.Union([
              Type.String({
                description: 'Cursor to navigate to the previous page of results through the API',
                examples: ['em9oby1jcm06OnBhZ2U6OjE='],
              }),
              Type.Null(),
            ]),
          ),
        },
        { description: 'Cursors to navigate to previous or next pages through the API' },
      ),
    ),
    items_on_page: Type.Optional(
      Type.Integer({
        description: 'Number of items returned in the data property of the response',
        examples: [50],
      }),
    ),
  },
  { ref: 'Meta', description: 'Response metadata' },
)

export type Meta = Static<typeof MetaSchema>

export const GetWebhookEventLogsResponseSchema = Type.Object(
  {
    data: Type.Array(WebhookEventLogSchema),
    links: Type.Optional(LinksSchema),
    meta: Type.Optional(MetaSchema),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetWebhookEventLogsResponse' },
)

export type GetWebhookEventLogsResponse = Static<typeof GetWebhookEventLogsResponseSchema>

export const GetWebhookResponseSchema = Type.Object(
  {
    data: WebhookSchema,
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetWebhookResponse' },
)

export type GetWebhookResponse = Static<typeof GetWebhookResponseSchema>

export const GetWebhooksResponseSchema = Type.Object(
  {
    data: Type.Array(WebhookSchema),
    links: Type.Optional(LinksSchema),
    meta: Type.Optional(MetaSchema),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetWebhooksResponse' },
)

export type GetWebhooksResponse = Static<typeof GetWebhooksResponseSchema>

export const NotFoundResponseSchema = Type.Object(
  {
    detail: Type.Optional(
      Type.Union(
        [
          Type.String({ examples: ["Could not find widget with id: '123'"] }),
          Type.Object({}, { examples: [{ not_found: { entity: 'widget', id: '123' } }] }),
        ],
        {
          description:
            'Contains parameter or domain specific information related to the error and why it occurred.',
        },
      ),
    ),
    error: Type.Optional(
      Type.String({
        description:
          'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
        examples: ['Not Found'],
      }),
    ),
    message: Type.Optional(
      Type.String({
        description: 'A human-readable message providing more details about the error.',
        examples: ['Unknown Widget'],
      }),
    ),
    ref: Type.Optional(
      Type.String({
        description: 'Link to documentation of error type',
        examples: ['https://developers.apideck.com/errors#entitynotfounderror'],
      }),
    ),
    status_code: Type.Optional(Type.Number({ description: 'HTTP status code', examples: [404] })),
    type_name: Type.Optional(
      Type.String({ description: 'The type of error returned', examples: ['EntityNotFoundError'] }),
    ),
  },
  { ref: 'NotFoundResponse' },
)

export type NotFoundResponse = Static<typeof NotFoundResponseSchema>

export const NotImplementedResponseSchema = Type.Object(
  {
    detail: Type.Optional(
      Type.Union(
        [
          Type.String({
            examples: [
              "Failed to retrieve Widget tokenUrl from 'components.securitySchemes.OAuth2.flows'",
            ],
          }),
          Type.Object({}),
        ],
        {
          description:
            'Contains parameter or domain specific information related to the error and why it occurred.',
        },
      ),
    ),
    error: Type.Optional(
      Type.String({
        description:
          'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
        examples: ['Not Implemented'],
      }),
    ),
    message: Type.Optional(
      Type.String({
        description: 'A human-readable message providing more details about the error.',
        examples: ['Unmapped Attribute'],
      }),
    ),
    ref: Type.Optional(
      Type.String({
        description: 'Link to documentation of error type',
        examples: ['https://developers.apideck.com/errors#mappingerror'],
      }),
    ),
    status_code: Type.Optional(Type.Number({ description: 'HTTP status code', examples: [501] })),
    type_name: Type.Optional(
      Type.String({ description: 'The type of error returned', examples: ['MappingError'] }),
    ),
  },
  { ref: 'NotImplementedResponse' },
)

export type NotImplementedResponse = Static<typeof NotImplementedResponseSchema>

export const PaymentRequiredResponseSchema = Type.Object(
  {
    detail: Type.Optional(
      Type.String({
        description:
          'Contains parameter or domain specific information related to the error and why it occurred.',
        examples: ['You have reached your limit of 2000'],
      }),
    ),
    error: Type.Optional(
      Type.String({
        description:
          'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
        examples: ['Payment Required'],
      }),
    ),
    message: Type.Optional(
      Type.String({
        description: 'A human-readable message providing more details about the error.',
        examples: ['Request Limit Reached'],
      }),
    ),
    ref: Type.Optional(
      Type.String({
        description: 'Link to documentation of error type',
        examples: ['https://developers.apideck.com/errors#requestlimiterror'],
      }),
    ),
    status_code: Type.Optional(Type.Number({ description: 'HTTP status code', examples: [402] })),
    type_name: Type.Optional(
      Type.String({ description: 'The type of error returned', examples: ['RequestLimitError'] }),
    ),
  },
  { ref: 'PaymentRequiredResponse' },
)

export type PaymentRequiredResponse = Static<typeof PaymentRequiredResponseSchema>

export const ResolveWebhookEventRequestSchema = Type.Any({ ref: 'ResolveWebhookEventRequest' })

export type ResolveWebhookEventRequest = Static<typeof ResolveWebhookEventRequestSchema>

export const ResolveWebhookEventsRequestSchema = Type.Array(Type.Any(), {
  ref: 'ResolveWebhookEventsRequest',
})

export type ResolveWebhookEventsRequest = Static<typeof ResolveWebhookEventsRequestSchema>

export const ResolveWebhookResponseSchema = Type.Object(
  {
    request_id: Type.Optional(
      Type.String({
        description: 'UUID of the request received',
        examples: ['c6af9ac6-7b61-11e6-9a41-93e8deadbeef'],
      }),
    ),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
    timestamp: Type.Optional(
      Type.String({
        description: 'ISO Datetime webhook event was received',
        examples: ['2021-10-01T08:26:28.039Z'],
      }),
    ),
    data: Type.Unknown(),
  },
  { ref: 'ResolveWebhookResponse' },
)

export type ResolveWebhookResponse = Static<typeof ResolveWebhookResponseSchema>

export const ServiceIdSchema = Type.String({
  ref: 'ServiceId',
  description: 'Service provider identifier',
  examples: ['close'],
})

export type ServiceId = Static<typeof ServiceIdSchema>

export const UnauthorizedResponseSchema = Type.Object(
  {
    detail: Type.Optional(
      Type.String({
        description:
          'Contains parameter or domain specific information related to the error and why it occurred.',
        examples: ['Failed to generate valid JWT Session. Verify applicationId is correct'],
      }),
    ),
    error: Type.Optional(
      Type.String({
        description:
          'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
        examples: ['Unauthorized'],
      }),
    ),
    message: Type.Optional(
      Type.String({
        description: 'A human-readable message providing more details about the error.',
        examples: ['Unauthorized Request'],
      }),
    ),
    ref: Type.Optional(
      Type.String({
        description: 'Link to documentation of error type',
        examples: ['https://developers.apideck.com/errors#unauthorizederror'],
      }),
    ),
    status_code: Type.Optional(Type.Number({ description: 'HTTP status code', examples: [401] })),
    type_name: Type.Optional(
      Type.String({ description: 'The type of error returned', examples: ['UnauthorizedError'] }),
    ),
  },
  { ref: 'UnauthorizedResponse' },
)

export type UnauthorizedResponse = Static<typeof UnauthorizedResponseSchema>

export const UnexpectedErrorResponseSchema = Type.Object(
  {
    detail: Type.Optional(
      Type.Union(
        [
          Type.String({ examples: ['Missing Header: x-apideck-consumer-id'] }),
          Type.Object({}, { examples: [{ missing: [{ 'x-apideck-consumer-id': 'required' }] }] }),
        ],
        {
          description:
            'Contains parameter or domain specific information related to the error and why it occurred.',
        },
      ),
    ),
    error: Type.Optional(
      Type.String({
        description:
          'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
        examples: ['Bad Request'],
      }),
    ),
    message: Type.Optional(
      Type.String({
        description: 'A human-readable message providing more details about the error.',
        examples: ['Invalid Params'],
      }),
    ),
    ref: Type.Optional(
      Type.String({
        description: 'Link to documentation of error type',
        examples: ['https://developers.apideck.com/errors#unauthorizederror'],
      }),
    ),
    status_code: Type.Optional(Type.Number({ description: 'HTTP status code', examples: [400] })),
    type_name: Type.Optional(
      Type.String({
        description: 'The type of error returned',
        examples: ['RequestHeadersValidationError'],
      }),
    ),
  },
  { ref: 'UnexpectedErrorResponse' },
)

export type UnexpectedErrorResponse = Static<typeof UnexpectedErrorResponseSchema>

export const UnprocessableResponseSchema = Type.Object(
  {
    detail: Type.Optional(
      Type.String({
        description:
          'Contains parameter or domain specific information related to the error and why it occurred.',
        examples: ['Unprocessable request, please verify your request headers and body.'],
      }),
    ),
    error: Type.Optional(
      Type.String({
        description:
          'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
        examples: ['Unprocessable Entity'],
      }),
    ),
    message: Type.Optional(
      Type.String({
        description: 'A human-readable message providing more details about the error.',
        examples: ['Invalid State'],
      }),
    ),
    ref: Type.Optional(
      Type.String({
        description: 'Link to documentation of error type',
        examples: ['https://developers.apideck.com/errors#invalidstateerror'],
      }),
    ),
    status_code: Type.Optional(Type.Number({ description: 'HTTP status code', examples: [422] })),
    type_name: Type.Optional(
      Type.String({ description: 'The type of error returned', examples: ['InvalidStateError'] }),
    ),
  },
  { ref: 'UnprocessableResponse' },
)

export type UnprocessableResponse = Static<typeof UnprocessableResponseSchema>

export const UpdateWebhookRequestSchema = Type.Object(
  {
    delivery_url: Type.Optional(DeliveryUrlSchema),
    description: Type.Optional(DescriptionSchema),
    events: Type.Optional(
      Type.Array(WebhookEventTypeSchema, {
        description:
          'The list of subscribed events for this webhook. [`*`] indicates that all events are enabled.',
        examples: [['vault.connection.created', 'vault.connection.updated']],
      }),
    ),
    status: Type.Optional(StatusSchema),
  },
  { ref: 'UpdateWebhookRequest', additionalProperties: false },
)

export type UpdateWebhookRequest = Static<typeof UpdateWebhookRequestSchema>

export const UpdateWebhookResponseSchema = Type.Object(
  {
    data: WebhookSchema,
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'UpdateWebhookResponse' },
)

export type UpdateWebhookResponse = Static<typeof UpdateWebhookResponseSchema>

export const WebhookEventSchema = Type.Object(
  {
    entity_id: Type.Optional(
      Type.String({
        description: "The service provider's ID of the entity that triggered this event",
        examples: ['123456ASDF'],
      }),
    ),
    entity_type: Type.Optional(
      Type.String({
        description: 'The type entity that triggered this event',
        examples: ['Company'],
      }),
    ),
    entity_url: Type.Optional(
      Type.String({
        description: 'The url to retrieve entity detail.',
        examples: ['https://unify.apideck.com/crm/contacts/123456'],
      }),
    ),
    event_id: Type.Optional(
      Type.String({
        description: 'Unique reference to this request event',
        examples: ['9755c355-56c3-4a2f-a2da-86ff4411fccb'],
      }),
    ),
    event_type: Type.Optional(WebhookEventTypeSchema),
    execution_attempt: Type.Optional(
      Type.Number({
        description: 'The current count this request event has been attempted',
        examples: [2],
      }),
    ),
    occurred_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'ISO Datetime for when the original event occurred',
        examples: ['2021-10-01T03:14:55.419Z'],
      }),
    ),
    service_id: Type.Optional(ServiceIdSchema),
  },
  { ref: 'WebhookEvent' },
)

export type WebhookEvent = Static<typeof WebhookEventSchema>

export const WebhookEventLogsFilterSchema = Type.Object(
  {
    consumer_id: Type.Optional(
      Type.Union([Type.String({ examples: ['test_user_id'] }), Type.Null()]),
    ),
    entity_type: Type.Optional(
      Type.Union([Type.String({ examples: ['Connection'] }), Type.Null()]),
    ),
    event_type: Type.Optional(
      Type.Union([Type.String({ examples: ['vault.connection.callable'] }), Type.Null()]),
    ),
    exclude_apis: Type.Optional(
      Type.Union([Type.String({ examples: ['vault,proxy'] }), Type.Null()]),
    ),
    service: Type.Optional(
      Type.Union([Type.Object({ id: Type.Optional(Type.String()) }), Type.Null()]),
    ),
  },
  { ref: 'WebhookEventLogsFilter' },
)

export type WebhookEventLogsFilter = Static<typeof WebhookEventLogsFilterSchema>

export const ApplicationIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ConsumerIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const CursorParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.String(), Type.Null()])),
)
export const DownstreamEventTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FilterParamsSchema = resolver(toStandardSchemaV1(WebhookEventLogsFilterSchema))
export const IdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const LimitParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
          (value) => Number(value) <= 200,
          () => 'must be <= 200',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const LookupIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const LookupIdTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ServiceIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const WebhookTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const ApiKeySecurityScheme = {
  description:
    'To use API you have to sign up and get your own API key. Unify API accounts have sandbox mode and live mode API keys. \nTo change modes just use the appropriate key to get a live or test object. You can find your API keys on the unify settings of your Apideck app.\nYour Apideck application_id can also be found on the same page.\n\nAuthenticate your API requests by including your test or live secret API key in the request header. \n\n- Bearer authorization header: `Authorization: Bearer <your-apideck-api-key>`\n- Application id header: `x-apideck-app-id: <your-apideck-app-id>`\n\nYou should use the public keys on the SDKs and the secret keys to authenticate API requests.\n\n**Do not share or include your secret API keys on client side code.** Your API keys carry significant privileges. Please ensure to keep them 100% secure and be sure to not share your secret API keys in areas that are publicly accessible like GitHub.\n\nLearn how to set the Authorization header inside Postman https://learning.postman.com/docs/postman/sending-api-requests/authorization/#api-key\n\nGo to Unify to grab your API KEY https://app.apideck.com/unify/api-keys\n',
  in: 'header',
  name: 'Authorization',
  type: 'apiKey',
}

export const BadRequestResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(BadRequestResponseSchema)) },
  },
  description: 'Bad Request',
}
export const CreateWebhookResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(CreateWebhookResponseSchema)) },
  },
  description: 'Webhooks',
}
export const DeleteWebhookResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(DeleteWebhookResponseSchema)) },
  },
  description: 'Webhooks',
}
export const ExecuteWebhookResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ExecuteWebhookResponseSchema)) },
  },
  description: 'Execute Webhook',
}
export const GetWebhookEventLogsResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetWebhookEventLogsResponseSchema)) },
  },
  description: 'EventLogs',
}
export const GetWebhookResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetWebhookResponseSchema)) },
  },
  description: 'Webhooks',
}
export const GetWebhooksResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetWebhooksResponseSchema)) },
  },
  description: 'Webhooks',
}
export const NotFoundResponseResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(NotFoundResponseSchema)) } },
  description: 'The specified resource was not found',
}
export const NotImplementedResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(NotImplementedResponseSchema)) },
  },
  description: 'Not Implemented',
}
export const PaymentRequiredResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(PaymentRequiredResponseSchema)) },
  },
  description: 'Payment Required',
}
export const ResolveWebhookResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ResolveWebhookResponseSchema)) },
  },
  description: 'Resolve Webhook',
}
export const UnauthorizedResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(UnauthorizedResponseSchema)) },
  },
  description: 'Unauthorized',
}
export const UnexpectedErrorResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(UnexpectedErrorResponseSchema)) },
  },
  description: 'Unexpected error',
}
export const UnprocessableResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(UnprocessableResponseSchema)) },
  },
  description: 'Unprocessable',
}
export const UpdateWebhookResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(UpdateWebhookResponseSchema)) },
  },
  description: 'Webhooks',
}
