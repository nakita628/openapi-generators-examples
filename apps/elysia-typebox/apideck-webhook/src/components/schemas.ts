import { t } from 'elysia'

export const ApplicationIdSchema = t.String({
  example: 'dSBdXd2H6Mqwfg0atXHXYcysLJE9qyn1VwBtXHX',
  description: 'ID of your Apideck Application',
})

export const BadRequestResponseSchema = t.Object({
  detail: t.Optional(
    t.Union(
      [
        t.String({ example: 'Missing property foobar' }),
        t.Object({}, { example: { missing: [{ foobar: 'required' }] } }),
      ],
      {
        description:
          'Contains parameter or domain specific information related to the error and why it occurred.',
      },
    ),
  ),
  error: t.Optional(
    t.String({
      example: 'Bad Request',
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
    }),
  ),
  message: t.Optional(
    t.String({
      example: 'Invalid Params',
      description: 'A human-readable message providing more details about the error.',
    }),
  ),
  ref: t.Optional(
    t.String({
      example: 'https://developers.apideck.com/errors#requestvalidationerror',
      description: 'Link to documentation of error type',
    }),
  ),
  status_code: t.Optional(t.Number({ example: 400, description: 'HTTP status code' })),
  type_name: t.Optional(
    t.String({ example: 'RequestValidationError', description: 'The type of error returned' }),
  ),
})

export const ConsumerIdSchema = t.String({
  example: 'test_consumer_id',
  description:
    "Unique consumer identifier. You can freely choose a consumer ID yourself. Most of the time, this is an ID of your internal data model that represents a user or account in your system (for example account:12345). If the consumer doesn't exist yet, Vault will upsert a consumer based on your ID.",
})

export const DeliveryUrlSchema = t.String({
  format: 'uri',
  pattern: '^(https?)://',
  example: 'https://example.com/my/webhook/endpoint',
  description: 'The delivery url of the webhook endpoint.',
})

export const DescriptionSchema = t.Union([
  t.String({
    example: 'A description',
    title: 'Description',
    description: 'A description of the object.',
  }),
  t.Null(),
])

export const WebhookEventTypeSchema = t.UnionEnum(
  [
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
  ],
  { example: 'crm.company.created', default: undefined },
)

export const StatusSchema = t.UnionEnum(['enabled', 'disabled'], {
  example: 'enabled',
  description: 'The status of the webhook.',
  default: undefined,
})

export const UnifiedApiIdSchema = t.UnionEnum(
  [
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
  ],
  { example: 'crm', description: 'Name of Apideck Unified API', default: undefined },
)

export const CreateWebhookRequestSchema = t.Object(
  {
    delivery_url: DeliveryUrlSchema,
    description: t.Optional(DescriptionSchema),
    events: t.Array(WebhookEventTypeSchema, {
      example: ['vault.connection.created', 'vault.connection.updated'],
      title: 'Subscribed events',
      description:
        'The list of subscribed events for this webhook. [`*`] indicates that all events are enabled.',
    }),
    status: StatusSchema,
    unified_api: UnifiedApiIdSchema,
  },
  { additionalProperties: false },
)

export const CreatedAtSchema = t.Date({
  example: '2020-09-30T07:43:32.000Z',
  title: 'Created at (timestamp)',
  description: 'The date and time when the object was created.',
  readOnly: true,
})

export const ExecuteBaseUrlSchema = t.String({
  format: 'uri',
  pattern: '^(https?)://',
  example: 'https://unify.apideck.com/webhook/webhooks/1234/execute',
  description:
    'The Unify Base URL events from connectors will be sent to after service id is appended.',
  readOnly: true,
})

export const UpdatedAtSchema = t.Union([
  t.Date({
    example: '2020-09-30T07:43:32.000Z',
    title: 'Updated at (timestamp)',
    description: 'The date and time when the object was last updated.',
    readOnly: true,
  }),
  t.Null(),
])

export const WebhookSchema = t.Object(
  {
    created_at: t.Optional(CreatedAtSchema),
    delivery_url: DeliveryUrlSchema,
    description: t.Optional(DescriptionSchema),
    disabled_reason: t.Optional(
      t.UnionEnum(['none', 'retry_limit', 'usage_limit'], {
        example: 'retry_limit',
        description:
          "Indicates if the webhook has has been disabled as it reached its retry limit or if account is over the usage allocated by it's plan.",
        default: undefined,
      }),
    ),
    events: t.Array(WebhookEventTypeSchema, {
      example: ['vault.connection.created', 'vault.connection.updated'],
      title: 'Subscribed events',
      description:
        'The list of subscribed events for this webhook. [`*`] indicates that all events are enabled.',
    }),
    execute_base_url: ExecuteBaseUrlSchema,
    id: t.ReadonlyOptional(t.String({ example: '1234', readOnly: true })),
    status: StatusSchema,
    unified_api: UnifiedApiIdSchema,
    updated_at: t.Optional(UpdatedAtSchema),
  },
  { additionalProperties: false },
)

export const CreateWebhookResponseSchema = t.Object({
  data: WebhookSchema,
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const DeleteWebhookResponseSchema = t.Object({
  data: WebhookSchema,
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const ExecuteWebhookEventRequestSchema = t.Object({})

export const ExecuteWebhookEventsRequestSchema = t.Array(t.Object({}))

export const ExecuteWebhookResponseSchema = t.Object({
  request_id: t.Optional(
    t.String({
      example: 'c6af9ac6-7b61-11e6-9a41-93e8deadbeef',
      description: 'UUID of the request received',
    }),
  ),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
  timestamp: t.Optional(
    t.String({
      example: '2021-10-01T08:26:28.039Z',
      description: 'ISO Datetime webhook event was received',
    }),
  ),
})

export const WebhookEventLogSchema = t.Object(
  {
    application_id: t.Optional(ApplicationIdSchema),
    attempts: t.Optional(
      t.Array(
        t.Object({
          execution_attempt: t.Optional(
            t.Number({
              example: 3,
              description:
                'Number of attempts webhook endpoint was called before a success was returned or eventually failed',
            }),
          ),
          status_code: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 200,
              description: 'HTTP Status code that was returned.',
            }),
          ),
          success: t.Optional(
            t.Boolean({ example: true, description: 'Whether or not the request was successful.' }),
          ),
          timestamp: t.Optional(
            t.String({
              example: '2021-07-12T14:26:17.420Z',
              description: 'ISO Date and time when the request was made.',
            }),
          ),
        }),
        { description: 'record of each attempt to call webhook endpoint' },
      ),
    ),
    consumer_id: t.Optional(ConsumerIdSchema),
    endpoint: t.Optional(
      t.String({
        format: 'uri',
        pattern: '^(https?)://',
        example: 'https://example.com/my/webhook/endpoint',
        description: 'The URL of the webhook endpoint.',
      }),
    ),
    entity_type: t.Optional(
      t.String({
        example: 'Connection',
        description: 'Name of the Entity described by the attributes delivered within payload',
      }),
    ),
    event_type: t.Optional(
      t.String({
        example: 'vault.connection.updated',
        description: 'Name of source event that webhook is subscribed to.',
      }),
    ),
    execution_attempt: t.Optional(
      t.Number({
        example: 3,
        description:
          'Number of attempts webhook endpoint was called before a success was returned or eventually failed',
      }),
    ),
    http_method: t.Optional(
      t.String({ example: 'GET', description: 'HTTP Method of request to endpoint.' }),
    ),
    id: t.Optional(t.String({ example: '1d174c4d-fe9e-4377-a76c-6da22fe9cd87' })),
    request_body: t.Optional(
      t.String({
        example:
          '{"entity":{"id":"2222+test_user_id","application_id":"2222","consumer_id":"test_user_id","name":"ActiveCampaign","icon":"https://res.cloudinary.com/apideck/image/upload/v1529455970/catalog/activecampaign/icon128x128.png","logo":"https://www.activecampaign.com/site/assets/social-2x.png","unified_api":"crm","service_id":"activecampaign","auth_type":"apiKey","enabled":true,"tag_line":"Integrated email marketing, marketing automation, and small business CRM. Save time while growing your business with sales automation.","website":"https://www.activecampaign.com/","settings":{"instance_url":"https://eu28.salesforce.com","base_url":"https://updated.api-us1.com"},"metadata":{"plan":"enterprise","account":{"name":"My Company"}},"state":"callable","created_at":"2021-09-10T10:39:49.628Z","updated_at":"2021-09-10T10:39:52.715Z"},"entityType":"Connection"}',
        description: 'The JSON stringified payload that was delivered to the webhook endpoint.',
      }),
    ),
    response_body: t.Optional(
      t.String({
        example: '{"status":"OK"}',
        description: 'The JSON stringified response that was returned from the webhook endpoint.',
      }),
    ),
    retry_scheduled: t.Optional(
      t.Boolean({
        example: true,
        description: 'If the request has not hit the max retry limit and will be retried.',
      }),
    ),
    service: t.Optional(
      t.Object(
        {
          id: t.String({
            example: '101-data-solution',
            description: 'Apideck service provider id.',
          }),
          name: t.String({
            example: '101 Data Solution',
            description: 'Apideck service provider name.',
          }),
        },
        {
          additionalProperties: false,
          description: 'Apideck service provider associated with event.',
        },
      ),
    ),
    status_code: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 200,
        description: 'HTTP Status code that was returned.',
      }),
    ),
    success: t.Optional(
      t.Boolean({ example: true, description: 'Whether or not the request was successful.' }),
    ),
    timestamp: t.Optional(
      t.String({
        example: '2021-07-12T14:26:17.420Z',
        description: 'ISO Date and time when the request was made.',
      }),
    ),
    unified_api: t.Optional(UnifiedApiIdSchema),
  },
  { additionalProperties: false },
)

export const LinksSchema = t.Object(
  {
    current: t.Optional(
      t.String({
        example: 'https://unify.apideck.com/crm/companies',
        description: 'Link to navigate to the current page through the API',
      }),
    ),
    next: t.Optional(
      t.Union([
        t.String({
          example: 'https://unify.apideck.com/crm/companies?cursor=em9oby1jcm06OnBhZ2U6OjM',
          description: 'Link to navigate to the previous page through the API',
        }),
        t.Null(),
      ]),
    ),
    previous: t.Optional(
      t.Union([
        t.String({
          example: 'https://unify.apideck.com/crm/companies?cursor=em9oby1jcm06OnBhZ2U6OjE%3D',
          description: 'Link to navigate to the previous page through the API',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'Links to navigate to previous or next pages through the API' },
)

export const MetaSchema = t.Object(
  {
    cursors: t.Optional(
      t.Object(
        {
          current: t.Optional(
            t.Union([
              t.String({
                example: 'em9oby1jcm06OnBhZ2U6OjI=',
                description: 'Cursor to navigate to the current page of results through the API',
              }),
              t.Null(),
            ]),
          ),
          next: t.Optional(
            t.Union([
              t.String({
                example: 'em9oby1jcm06OnBhZ2U6OjM=',
                description: 'Cursor to navigate to the next page of results through the API',
              }),
              t.Null(),
            ]),
          ),
          previous: t.Optional(
            t.Union([
              t.String({
                example: 'em9oby1jcm06OnBhZ2U6OjE=',
                description: 'Cursor to navigate to the previous page of results through the API',
              }),
              t.Null(),
            ]),
          ),
        },
        { description: 'Cursors to navigate to previous or next pages through the API' },
      ),
    ),
    items_on_page: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 50,
        description: 'Number of items returned in the data property of the response',
      }),
    ),
  },
  { description: 'Response metadata' },
)

export const GetWebhookEventLogsResponseSchema = t.Object({
  data: t.Array(WebhookEventLogSchema),
  links: t.Optional(LinksSchema),
  meta: t.Optional(MetaSchema),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const GetWebhookResponseSchema = t.Object({
  data: WebhookSchema,
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const GetWebhooksResponseSchema = t.Object({
  data: t.Array(WebhookSchema),
  links: t.Optional(LinksSchema),
  meta: t.Optional(MetaSchema),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const NotFoundResponseSchema = t.Object({
  detail: t.Optional(
    t.Union(
      [
        t.String({ example: "Could not find widget with id: '123'" }),
        t.Object({}, { example: { not_found: { entity: 'widget', id: '123' } } }),
      ],
      {
        description:
          'Contains parameter or domain specific information related to the error and why it occurred.',
      },
    ),
  ),
  error: t.Optional(
    t.String({
      example: 'Not Found',
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
    }),
  ),
  message: t.Optional(
    t.String({
      example: 'Unknown Widget',
      description: 'A human-readable message providing more details about the error.',
    }),
  ),
  ref: t.Optional(
    t.String({
      example: 'https://developers.apideck.com/errors#entitynotfounderror',
      description: 'Link to documentation of error type',
    }),
  ),
  status_code: t.Optional(t.Number({ example: 404, description: 'HTTP status code' })),
  type_name: t.Optional(
    t.String({ example: 'EntityNotFoundError', description: 'The type of error returned' }),
  ),
})

export const NotImplementedResponseSchema = t.Object({
  detail: t.Optional(
    t.Union(
      [
        t.String({
          example:
            "Failed to retrieve Widget tokenUrl from 'components.securitySchemes.OAuth2.flows'",
        }),
        t.Object({}),
      ],
      {
        description:
          'Contains parameter or domain specific information related to the error and why it occurred.',
      },
    ),
  ),
  error: t.Optional(
    t.String({
      example: 'Not Implemented',
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
    }),
  ),
  message: t.Optional(
    t.String({
      example: 'Unmapped Attribute',
      description: 'A human-readable message providing more details about the error.',
    }),
  ),
  ref: t.Optional(
    t.String({
      example: 'https://developers.apideck.com/errors#mappingerror',
      description: 'Link to documentation of error type',
    }),
  ),
  status_code: t.Optional(t.Number({ example: 501, description: 'HTTP status code' })),
  type_name: t.Optional(
    t.String({ example: 'MappingError', description: 'The type of error returned' }),
  ),
})

export const PaymentRequiredResponseSchema = t.Object({
  detail: t.Optional(
    t.String({
      example: 'You have reached your limit of 2000',
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
    }),
  ),
  error: t.Optional(
    t.String({
      example: 'Payment Required',
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
    }),
  ),
  message: t.Optional(
    t.String({
      example: 'Request Limit Reached',
      description: 'A human-readable message providing more details about the error.',
    }),
  ),
  ref: t.Optional(
    t.String({
      example: 'https://developers.apideck.com/errors#requestlimiterror',
      description: 'Link to documentation of error type',
    }),
  ),
  status_code: t.Optional(t.Number({ example: 402, description: 'HTTP status code' })),
  type_name: t.Optional(
    t.String({ example: 'RequestLimitError', description: 'The type of error returned' }),
  ),
})

export const ResolveWebhookEventRequestSchema = t.Object({})

export const ResolveWebhookEventsRequestSchema = t.Array(t.Object({}))

export const ResolveWebhookResponseSchema = t.Object({
  request_id: t.Optional(
    t.String({
      example: 'c6af9ac6-7b61-11e6-9a41-93e8deadbeef',
      description: 'UUID of the request received',
    }),
  ),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
  timestamp: t.Optional(
    t.String({
      example: '2021-10-01T08:26:28.039Z',
      description: 'ISO Datetime webhook event was received',
    }),
  ),
})

export const ServiceIdSchema = t.String({
  example: 'close',
  description: 'Service provider identifier',
})

export const UnauthorizedResponseSchema = t.Object({
  detail: t.Optional(
    t.String({
      example: 'Failed to generate valid JWT Session. Verify applicationId is correct',
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
    }),
  ),
  error: t.Optional(
    t.String({
      example: 'Unauthorized',
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
    }),
  ),
  message: t.Optional(
    t.String({
      example: 'Unauthorized Request',
      description: 'A human-readable message providing more details about the error.',
    }),
  ),
  ref: t.Optional(
    t.String({
      example: 'https://developers.apideck.com/errors#unauthorizederror',
      description: 'Link to documentation of error type',
    }),
  ),
  status_code: t.Optional(t.Number({ example: 401, description: 'HTTP status code' })),
  type_name: t.Optional(
    t.String({ example: 'UnauthorizedError', description: 'The type of error returned' }),
  ),
})

export const UnexpectedErrorResponseSchema = t.Object({
  detail: t.Optional(
    t.Union(
      [
        t.String({ example: 'Missing Header: x-apideck-consumer-id' }),
        t.Object({}, { example: { missing: [{ 'x-apideck-consumer-id': 'required' }] } }),
      ],
      {
        description:
          'Contains parameter or domain specific information related to the error and why it occurred.',
      },
    ),
  ),
  error: t.Optional(
    t.String({
      example: 'Bad Request',
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
    }),
  ),
  message: t.Optional(
    t.String({
      example: 'Invalid Params',
      description: 'A human-readable message providing more details about the error.',
    }),
  ),
  ref: t.Optional(
    t.String({
      example: 'https://developers.apideck.com/errors#unauthorizederror',
      description: 'Link to documentation of error type',
    }),
  ),
  status_code: t.Optional(t.Number({ example: 400, description: 'HTTP status code' })),
  type_name: t.Optional(
    t.String({
      example: 'RequestHeadersValidationError',
      description: 'The type of error returned',
    }),
  ),
})

export const UnprocessableResponseSchema = t.Object({
  detail: t.Optional(
    t.String({
      example: 'Unprocessable request, please verify your request headers and body.',
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
    }),
  ),
  error: t.Optional(
    t.String({
      example: 'Unprocessable Entity',
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
    }),
  ),
  message: t.Optional(
    t.String({
      example: 'Invalid State',
      description: 'A human-readable message providing more details about the error.',
    }),
  ),
  ref: t.Optional(
    t.String({
      example: 'https://developers.apideck.com/errors#invalidstateerror',
      description: 'Link to documentation of error type',
    }),
  ),
  status_code: t.Optional(t.Number({ example: 422, description: 'HTTP status code' })),
  type_name: t.Optional(
    t.String({ example: 'InvalidStateError', description: 'The type of error returned' }),
  ),
})

export const UpdateWebhookRequestSchema = t.Object(
  {
    delivery_url: t.Optional(DeliveryUrlSchema),
    description: t.Optional(DescriptionSchema),
    events: t.Optional(
      t.Array(WebhookEventTypeSchema, {
        example: ['vault.connection.created', 'vault.connection.updated'],
        title: 'Subscribed events',
        description:
          'The list of subscribed events for this webhook. [`*`] indicates that all events are enabled.',
      }),
    ),
    status: t.Optional(StatusSchema),
  },
  { additionalProperties: false },
)

export const UpdateWebhookResponseSchema = t.Object({
  data: WebhookSchema,
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const WebhookEventSchema = t.Object({
  entity_id: t.Optional(
    t.String({
      example: '123456ASDF',
      description: "The service provider's ID of the entity that triggered this event",
    }),
  ),
  entity_type: t.Optional(
    t.String({ example: 'Company', description: 'The type entity that triggered this event' }),
  ),
  entity_url: t.Optional(
    t.String({
      example: 'https://unify.apideck.com/crm/contacts/123456',
      description: 'The url to retrieve entity detail.',
    }),
  ),
  event_id: t.Optional(
    t.String({
      example: '9755c355-56c3-4a2f-a2da-86ff4411fccb',
      description: 'Unique reference to this request event',
    }),
  ),
  event_type: t.Optional(WebhookEventTypeSchema),
  execution_attempt: t.Optional(
    t.Number({
      example: 2,
      description: 'The current count this request event has been attempted',
    }),
  ),
  occurred_at: t.Optional(
    t.Date({
      example: '2021-10-01T03:14:55.419Z',
      description: 'ISO Datetime for when the original event occurred',
    }),
  ),
  service_id: t.Optional(ServiceIdSchema),
})

export const WebhookEventLogsFilterSchema = t.Object({
  consumer_id: t.Optional(t.Union([t.String({ example: 'test_user_id' }), t.Null()])),
  entity_type: t.Optional(t.Union([t.String({ example: 'Connection' }), t.Null()])),
  event_type: t.Optional(t.Union([t.String({ example: 'vault.connection.callable' }), t.Null()])),
  exclude_apis: t.Optional(t.Union([t.String({ example: 'vault,proxy' }), t.Null()])),
  service: t.Optional(t.Union([t.Object({ id: t.Optional(t.String()) }), t.Null()])),
})
