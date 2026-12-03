import { Schema } from 'effect'

export const ApplicationIdSchema = Schema.String.annotate({
  description: 'ID of your Apideck Application',
  jsonSchemaExamples: ['dSBdXd2H6Mqwfg0atXHXYcysLJE9qyn1VwBtXHX'],
})

export type ApplicationIdSchema = Schema.Schema.Type<typeof ApplicationIdSchema>

export const BadRequestResponseSchema = Schema.Struct({
  detail: Schema.optionalKey(
    Schema.Union([
      Schema.String.annotate({ jsonSchemaExamples: ['Missing property foobar'] }),
      Schema.Struct({}).annotate({ jsonSchemaExamples: [{ missing: [{ foobar: 'required' }] }] }),
    ]).annotate({
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
    }),
  ),
  error: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      jsonSchemaExamples: ['Bad Request'],
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A human-readable message providing more details about the error.',
      jsonSchemaExamples: ['Invalid Params'],
    }),
  ),
  ref: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to documentation of error type',
      jsonSchemaExamples: ['https://developers.apideck.com/errors#requestvalidationerror'],
    }),
  ),
  status_code: Schema.optionalKey(
    Schema.Number.annotate({ description: 'HTTP status code', jsonSchemaExamples: [400] }),
  ),
  type_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of error returned',
      jsonSchemaExamples: ['RequestValidationError'],
    }),
  ),
})

export type BadRequestResponseSchema = Schema.Schema.Type<typeof BadRequestResponseSchema>

export const ConsumerIdSchema = Schema.String.annotate({
  description:
    "Unique consumer identifier. You can freely choose a consumer ID yourself. Most of the time, this is an ID of your internal data model that represents a user or account in your system (for example account:12345). If the consumer doesn't exist yet, Vault will upsert a consumer based on your ID.",
  jsonSchemaExamples: ['test_consumer_id'],
})

export type ConsumerIdSchema = Schema.Schema.Type<typeof ConsumerIdSchema>

export const DeliveryUrlSchema = Schema.String.check(
  Schema.makeFilter((input) => URL.canParse(input)),
  Schema.isPattern(/^(https?):\/\//),
).annotate({
  description: 'The delivery url of the webhook endpoint.',
  jsonSchemaExamples: ['https://example.com/my/webhook/endpoint'],
})

export type DeliveryUrlSchema = Schema.Schema.Type<typeof DeliveryUrlSchema>

export const DescriptionSchema = Schema.NullOr(Schema.String).annotate({
  description: 'A description of the object.',
  jsonSchemaExamples: ['A description'],
})

export type DescriptionSchema = Schema.Schema.Type<typeof DescriptionSchema>

export const WebhookEventTypeSchema = Schema.Literals([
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
]).annotate({ jsonSchemaExamples: ['crm.company.created'] })

export type WebhookEventTypeSchema = Schema.Schema.Type<typeof WebhookEventTypeSchema>

export const StatusSchema = Schema.Literals(['enabled', 'disabled']).annotate({
  description: 'The status of the webhook.',
  jsonSchemaExamples: ['enabled'],
})

export type StatusSchema = Schema.Schema.Type<typeof StatusSchema>

export const UnifiedApiIdSchema = Schema.Literals([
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
]).annotate({ description: 'Name of Apideck Unified API', jsonSchemaExamples: ['crm'] })

export type UnifiedApiIdSchema = Schema.Schema.Type<typeof UnifiedApiIdSchema>

export const CreateWebhookRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    delivery_url: DeliveryUrlSchema,
    description: Schema.optionalKey(DescriptionSchema),
    events: Schema.Array(WebhookEventTypeSchema).annotate({
      description:
        'The list of subscribed events for this webhook. [`*`] indicates that all events are enabled.',
      jsonSchemaExamples: [['vault.connection.created', 'vault.connection.updated']],
    }),
    status: StatusSchema,
    unified_api: UnifiedApiIdSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['delivery_url', 'description', 'events', 'status', 'unified_api'].includes(key),
    ),
  ),
)

export type CreateWebhookRequestSchema = Schema.Schema.Type<typeof CreateWebhookRequestSchema>

export const CreatedAtSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({
  description: 'The date and time when the object was created.',
  jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'],
  readOnly: true,
})

export type CreatedAtSchema = Schema.Schema.Type<typeof CreatedAtSchema>

export const ExecuteBaseUrlSchema = Schema.String.check(
  Schema.makeFilter((input) => URL.canParse(input)),
  Schema.isPattern(/^(https?):\/\//),
).annotate({
  description:
    'The Unify Base URL events from connectors will be sent to after service id is appended.',
  jsonSchemaExamples: ['https://unify.apideck.com/webhook/webhooks/1234/execute'],
  readOnly: true,
})

export type ExecuteBaseUrlSchema = Schema.Schema.Type<typeof ExecuteBaseUrlSchema>

export const UpdatedAtSchema = Schema.NullOr(
  Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
).annotate({
  description: 'The date and time when the object was last updated.',
  jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'],
  readOnly: true,
})

export type UpdatedAtSchema = Schema.Schema.Type<typeof UpdatedAtSchema>

export const WebhookSchema = Schema.StructWithRest(
  Schema.Struct({
    created_at: Schema.optionalKey(CreatedAtSchema),
    delivery_url: DeliveryUrlSchema,
    description: Schema.optionalKey(DescriptionSchema),
    disabled_reason: Schema.optionalKey(
      Schema.Literals(['none', 'retry_limit', 'usage_limit']).annotate({
        description:
          "Indicates if the webhook has has been disabled as it reached its retry limit or if account is over the usage allocated by it's plan.",
        jsonSchemaExamples: ['retry_limit'],
      }),
    ),
    events: Schema.Array(WebhookEventTypeSchema).annotate({
      description:
        'The list of subscribed events for this webhook. [`*`] indicates that all events are enabled.',
      jsonSchemaExamples: [['vault.connection.created', 'vault.connection.updated']],
    }),
    execute_base_url: ExecuteBaseUrlSchema,
    id: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['1234'], readOnly: true }),
    ),
    status: StatusSchema,
    unified_api: UnifiedApiIdSchema,
    updated_at: Schema.optionalKey(UpdatedAtSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'created_at',
        'delivery_url',
        'description',
        'disabled_reason',
        'events',
        'execute_base_url',
        'id',
        'status',
        'unified_api',
        'updated_at',
      ].includes(key),
    ),
  ),
)

export type WebhookSchema = Schema.Schema.Type<typeof WebhookSchema>

export const CreateWebhookResponseSchema = Schema.Struct({
  data: WebhookSchema,
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type CreateWebhookResponseSchema = Schema.Schema.Type<typeof CreateWebhookResponseSchema>

export const DeleteWebhookResponseSchema = Schema.Struct({
  data: WebhookSchema,
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type DeleteWebhookResponseSchema = Schema.Schema.Type<typeof DeleteWebhookResponseSchema>

export const ExecuteWebhookEventRequestSchema = Schema.Unknown

export type ExecuteWebhookEventRequestSchema = Schema.Schema.Type<
  typeof ExecuteWebhookEventRequestSchema
>

export const ExecuteWebhookEventsRequestSchema = Schema.Array(Schema.Unknown)

export type ExecuteWebhookEventsRequestSchema = Schema.Schema.Type<
  typeof ExecuteWebhookEventsRequestSchema
>

export const ExecuteWebhookResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    request_id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'UUID of the request received',
        jsonSchemaExamples: ['c6af9ac6-7b61-11e6-9a41-93e8deadbeef'],
      }),
    ),
    status: Schema.String.annotate({
      description: 'HTTP Response Status',
      jsonSchemaExamples: ['OK'],
    }),
    status_code: Schema.Number.check(Schema.isInt()).annotate({
      description: 'HTTP Response Status Code',
      jsonSchemaExamples: [200],
    }),
    timestamp: Schema.optionalKey(
      Schema.String.annotate({
        description: 'ISO Datetime webhook event was received',
        jsonSchemaExamples: ['2021-10-01T08:26:28.039Z'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => ['data'].every((key) => key in input)))

export type ExecuteWebhookResponseSchema = Schema.Schema.Type<typeof ExecuteWebhookResponseSchema>

export const WebhookEventLogSchema = Schema.StructWithRest(
  Schema.Struct({
    application_id: Schema.optionalKey(ApplicationIdSchema),
    attempts: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          execution_attempt: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Number of attempts webhook endpoint was called before a success was returned or eventually failed',
              jsonSchemaExamples: [3],
            }),
          ),
          status_code: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'HTTP Status code that was returned.',
              jsonSchemaExamples: [200],
            }),
          ),
          success: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether or not the request was successful.',
              jsonSchemaExamples: [true],
            }),
          ),
          timestamp: Schema.optionalKey(
            Schema.String.annotate({
              description: 'ISO Date and time when the request was made.',
              jsonSchemaExamples: ['2021-07-12T14:26:17.420Z'],
            }),
          ),
        }),
      ).annotate({ description: 'record of each attempt to call webhook endpoint' }),
    ),
    consumer_id: Schema.optionalKey(ConsumerIdSchema),
    endpoint: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => URL.canParse(input)),
        Schema.isPattern(/^(https?):\/\//),
      ).annotate({
        description: 'The URL of the webhook endpoint.',
        jsonSchemaExamples: ['https://example.com/my/webhook/endpoint'],
      }),
    ),
    entity_type: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Name of the Entity described by the attributes delivered within payload',
        jsonSchemaExamples: ['Connection'],
      }),
    ),
    event_type: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Name of source event that webhook is subscribed to.',
        jsonSchemaExamples: ['vault.connection.updated'],
      }),
    ),
    execution_attempt: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Number of attempts webhook endpoint was called before a success was returned or eventually failed',
        jsonSchemaExamples: [3],
      }),
    ),
    http_method: Schema.optionalKey(
      Schema.String.annotate({
        description: 'HTTP Method of request to endpoint.',
        jsonSchemaExamples: ['GET'],
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['1d174c4d-fe9e-4377-a76c-6da22fe9cd87'] }),
    ),
    request_body: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The JSON stringified payload that was delivered to the webhook endpoint.',
        jsonSchemaExamples: [
          '{"entity":{"id":"2222+test_user_id","application_id":"2222","consumer_id":"test_user_id","name":"ActiveCampaign","icon":"https://res.cloudinary.com/apideck/image/upload/v1529455970/catalog/activecampaign/icon128x128.png","logo":"https://www.activecampaign.com/site/assets/social-2x.png","unified_api":"crm","service_id":"activecampaign","auth_type":"apiKey","enabled":true,"tag_line":"Integrated email marketing, marketing automation, and small business CRM. Save time while growing your business with sales automation.","website":"https://www.activecampaign.com/","settings":{"instance_url":"https://eu28.salesforce.com","base_url":"https://updated.api-us1.com"},"metadata":{"plan":"enterprise","account":{"name":"My Company"}},"state":"callable","created_at":"2021-09-10T10:39:49.628Z","updated_at":"2021-09-10T10:39:52.715Z"},"entityType":"Connection"}',
        ],
      }),
    ),
    response_body: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The JSON stringified response that was returned from the webhook endpoint.',
        jsonSchemaExamples: ['{"status":"OK"}'],
      }),
    ),
    retry_scheduled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'If the request has not hit the max retry limit and will be retried.',
        jsonSchemaExamples: [true],
      }),
    ),
    service: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          id: Schema.String.annotate({
            description: 'Apideck service provider id.',
            jsonSchemaExamples: ['101-data-solution'],
          }),
          name: Schema.String.annotate({
            description: 'Apideck service provider name.',
            jsonSchemaExamples: ['101 Data Solution'],
          }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['id', 'name'].includes(key)),
          ),
        )
        .annotate({ description: 'Apideck service provider associated with event.' }),
    ),
    status_code: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'HTTP Status code that was returned.',
        jsonSchemaExamples: [200],
      }),
    ),
    success: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether or not the request was successful.',
        jsonSchemaExamples: [true],
      }),
    ),
    timestamp: Schema.optionalKey(
      Schema.String.annotate({
        description: 'ISO Date and time when the request was made.',
        jsonSchemaExamples: ['2021-07-12T14:26:17.420Z'],
      }),
    ),
    unified_api: Schema.optionalKey(UnifiedApiIdSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'application_id',
        'attempts',
        'consumer_id',
        'endpoint',
        'entity_type',
        'event_type',
        'execution_attempt',
        'http_method',
        'id',
        'request_body',
        'response_body',
        'retry_scheduled',
        'service',
        'status_code',
        'success',
        'timestamp',
        'unified_api',
      ].includes(key),
    ),
  ),
)

export type WebhookEventLogSchema = Schema.Schema.Type<typeof WebhookEventLogSchema>

export const LinksSchema = Schema.Struct({
  current: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to navigate to the current page through the API',
      jsonSchemaExamples: ['https://unify.apideck.com/crm/companies'],
    }),
  ),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Link to navigate to the previous page through the API',
      jsonSchemaExamples: [
        'https://unify.apideck.com/crm/companies?cursor=em9oby1jcm06OnBhZ2U6OjM',
      ],
    }),
  ),
  previous: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Link to navigate to the previous page through the API',
      jsonSchemaExamples: [
        'https://unify.apideck.com/crm/companies?cursor=em9oby1jcm06OnBhZ2U6OjE%3D',
      ],
    }),
  ),
}).annotate({ description: 'Links to navigate to previous or next pages through the API' })

export type LinksSchema = Schema.Schema.Type<typeof LinksSchema>

export const MetaSchema = Schema.Struct({
  cursors: Schema.optionalKey(
    Schema.Struct({
      current: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Cursor to navigate to the current page of results through the API',
          jsonSchemaExamples: ['em9oby1jcm06OnBhZ2U6OjI='],
        }),
      ),
      next: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Cursor to navigate to the next page of results through the API',
          jsonSchemaExamples: ['em9oby1jcm06OnBhZ2U6OjM='],
        }),
      ),
      previous: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Cursor to navigate to the previous page of results through the API',
          jsonSchemaExamples: ['em9oby1jcm06OnBhZ2U6OjE='],
        }),
      ),
    }).annotate({ description: 'Cursors to navigate to previous or next pages through the API' }),
  ),
  items_on_page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of items returned in the data property of the response',
      jsonSchemaExamples: [50],
    }),
  ),
}).annotate({ description: 'Response metadata' })

export type MetaSchema = Schema.Schema.Type<typeof MetaSchema>

export const GetWebhookEventLogsResponseSchema = Schema.Struct({
  data: Schema.Array(WebhookEventLogSchema),
  links: Schema.optionalKey(LinksSchema),
  meta: Schema.optionalKey(MetaSchema),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type GetWebhookEventLogsResponseSchema = Schema.Schema.Type<
  typeof GetWebhookEventLogsResponseSchema
>

export const GetWebhookResponseSchema = Schema.Struct({
  data: WebhookSchema,
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type GetWebhookResponseSchema = Schema.Schema.Type<typeof GetWebhookResponseSchema>

export const GetWebhooksResponseSchema = Schema.Struct({
  data: Schema.Array(WebhookSchema),
  links: Schema.optionalKey(LinksSchema),
  meta: Schema.optionalKey(MetaSchema),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type GetWebhooksResponseSchema = Schema.Schema.Type<typeof GetWebhooksResponseSchema>

export const NotFoundResponseSchema = Schema.Struct({
  detail: Schema.optionalKey(
    Schema.Union([
      Schema.String.annotate({ jsonSchemaExamples: ["Could not find widget with id: '123'"] }),
      Schema.Struct({}).annotate({
        jsonSchemaExamples: [{ not_found: { entity: 'widget', id: '123' } }],
      }),
    ]).annotate({
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
    }),
  ),
  error: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      jsonSchemaExamples: ['Not Found'],
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A human-readable message providing more details about the error.',
      jsonSchemaExamples: ['Unknown Widget'],
    }),
  ),
  ref: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to documentation of error type',
      jsonSchemaExamples: ['https://developers.apideck.com/errors#entitynotfounderror'],
    }),
  ),
  status_code: Schema.optionalKey(
    Schema.Number.annotate({ description: 'HTTP status code', jsonSchemaExamples: [404] }),
  ),
  type_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of error returned',
      jsonSchemaExamples: ['EntityNotFoundError'],
    }),
  ),
})

export type NotFoundResponseSchema = Schema.Schema.Type<typeof NotFoundResponseSchema>

export const NotImplementedResponseSchema = Schema.Struct({
  detail: Schema.optionalKey(
    Schema.Union([
      Schema.String.annotate({
        jsonSchemaExamples: [
          "Failed to retrieve Widget tokenUrl from 'components.securitySchemes.OAuth2.flows'",
        ],
      }),
      Schema.Struct({}),
    ]).annotate({
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
    }),
  ),
  error: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      jsonSchemaExamples: ['Not Implemented'],
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A human-readable message providing more details about the error.',
      jsonSchemaExamples: ['Unmapped Attribute'],
    }),
  ),
  ref: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to documentation of error type',
      jsonSchemaExamples: ['https://developers.apideck.com/errors#mappingerror'],
    }),
  ),
  status_code: Schema.optionalKey(
    Schema.Number.annotate({ description: 'HTTP status code', jsonSchemaExamples: [501] }),
  ),
  type_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of error returned',
      jsonSchemaExamples: ['MappingError'],
    }),
  ),
})

export type NotImplementedResponseSchema = Schema.Schema.Type<typeof NotImplementedResponseSchema>

export const PaymentRequiredResponseSchema = Schema.Struct({
  detail: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
      jsonSchemaExamples: ['You have reached your limit of 2000'],
    }),
  ),
  error: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      jsonSchemaExamples: ['Payment Required'],
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A human-readable message providing more details about the error.',
      jsonSchemaExamples: ['Request Limit Reached'],
    }),
  ),
  ref: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to documentation of error type',
      jsonSchemaExamples: ['https://developers.apideck.com/errors#requestlimiterror'],
    }),
  ),
  status_code: Schema.optionalKey(
    Schema.Number.annotate({ description: 'HTTP status code', jsonSchemaExamples: [402] }),
  ),
  type_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of error returned',
      jsonSchemaExamples: ['RequestLimitError'],
    }),
  ),
})

export type PaymentRequiredResponseSchema = Schema.Schema.Type<typeof PaymentRequiredResponseSchema>

export const ResolveWebhookEventRequestSchema = Schema.Unknown

export type ResolveWebhookEventRequestSchema = Schema.Schema.Type<
  typeof ResolveWebhookEventRequestSchema
>

export const ResolveWebhookEventsRequestSchema = Schema.Array(Schema.Unknown)

export type ResolveWebhookEventsRequestSchema = Schema.Schema.Type<
  typeof ResolveWebhookEventsRequestSchema
>

export const ResolveWebhookResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    request_id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'UUID of the request received',
        jsonSchemaExamples: ['c6af9ac6-7b61-11e6-9a41-93e8deadbeef'],
      }),
    ),
    status: Schema.String.annotate({
      description: 'HTTP Response Status',
      jsonSchemaExamples: ['OK'],
    }),
    status_code: Schema.Number.check(Schema.isInt()).annotate({
      description: 'HTTP Response Status Code',
      jsonSchemaExamples: [200],
    }),
    timestamp: Schema.optionalKey(
      Schema.String.annotate({
        description: 'ISO Datetime webhook event was received',
        jsonSchemaExamples: ['2021-10-01T08:26:28.039Z'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => ['data'].every((key) => key in input)))

export type ResolveWebhookResponseSchema = Schema.Schema.Type<typeof ResolveWebhookResponseSchema>

export const ServiceIdSchema = Schema.String.annotate({
  description: 'Service provider identifier',
  jsonSchemaExamples: ['close'],
})

export type ServiceIdSchema = Schema.Schema.Type<typeof ServiceIdSchema>

export const UnauthorizedResponseSchema = Schema.Struct({
  detail: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
      jsonSchemaExamples: ['Failed to generate valid JWT Session. Verify applicationId is correct'],
    }),
  ),
  error: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      jsonSchemaExamples: ['Unauthorized'],
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A human-readable message providing more details about the error.',
      jsonSchemaExamples: ['Unauthorized Request'],
    }),
  ),
  ref: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to documentation of error type',
      jsonSchemaExamples: ['https://developers.apideck.com/errors#unauthorizederror'],
    }),
  ),
  status_code: Schema.optionalKey(
    Schema.Number.annotate({ description: 'HTTP status code', jsonSchemaExamples: [401] }),
  ),
  type_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of error returned',
      jsonSchemaExamples: ['UnauthorizedError'],
    }),
  ),
})

export type UnauthorizedResponseSchema = Schema.Schema.Type<typeof UnauthorizedResponseSchema>

export const UnexpectedErrorResponseSchema = Schema.Struct({
  detail: Schema.optionalKey(
    Schema.Union([
      Schema.String.annotate({ jsonSchemaExamples: ['Missing Header: x-apideck-consumer-id'] }),
      Schema.Struct({}).annotate({
        jsonSchemaExamples: [{ missing: [{ 'x-apideck-consumer-id': 'required' }] }],
      }),
    ]).annotate({
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
    }),
  ),
  error: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      jsonSchemaExamples: ['Bad Request'],
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A human-readable message providing more details about the error.',
      jsonSchemaExamples: ['Invalid Params'],
    }),
  ),
  ref: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to documentation of error type',
      jsonSchemaExamples: ['https://developers.apideck.com/errors#unauthorizederror'],
    }),
  ),
  status_code: Schema.optionalKey(
    Schema.Number.annotate({ description: 'HTTP status code', jsonSchemaExamples: [400] }),
  ),
  type_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of error returned',
      jsonSchemaExamples: ['RequestHeadersValidationError'],
    }),
  ),
})

export type UnexpectedErrorResponseSchema = Schema.Schema.Type<typeof UnexpectedErrorResponseSchema>

export const UnprocessableResponseSchema = Schema.Struct({
  detail: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
      jsonSchemaExamples: ['Unprocessable request, please verify your request headers and body.'],
    }),
  ),
  error: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      jsonSchemaExamples: ['Unprocessable Entity'],
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A human-readable message providing more details about the error.',
      jsonSchemaExamples: ['Invalid State'],
    }),
  ),
  ref: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to documentation of error type',
      jsonSchemaExamples: ['https://developers.apideck.com/errors#invalidstateerror'],
    }),
  ),
  status_code: Schema.optionalKey(
    Schema.Number.annotate({ description: 'HTTP status code', jsonSchemaExamples: [422] }),
  ),
  type_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of error returned',
      jsonSchemaExamples: ['InvalidStateError'],
    }),
  ),
})

export type UnprocessableResponseSchema = Schema.Schema.Type<typeof UnprocessableResponseSchema>

export const UpdateWebhookRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    delivery_url: Schema.optionalKey(DeliveryUrlSchema),
    description: Schema.optionalKey(DescriptionSchema),
    events: Schema.optionalKey(
      Schema.Array(WebhookEventTypeSchema).annotate({
        description:
          'The list of subscribed events for this webhook. [`*`] indicates that all events are enabled.',
        jsonSchemaExamples: [['vault.connection.created', 'vault.connection.updated']],
      }),
    ),
    status: Schema.optionalKey(StatusSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['delivery_url', 'description', 'events', 'status'].includes(key),
    ),
  ),
)

export type UpdateWebhookRequestSchema = Schema.Schema.Type<typeof UpdateWebhookRequestSchema>

export const UpdateWebhookResponseSchema = Schema.Struct({
  data: WebhookSchema,
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type UpdateWebhookResponseSchema = Schema.Schema.Type<typeof UpdateWebhookResponseSchema>

export const WebhookEventSchema = Schema.Struct({
  entity_id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The service provider's ID of the entity that triggered this event",
      jsonSchemaExamples: ['123456ASDF'],
    }),
  ),
  entity_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type entity that triggered this event',
      jsonSchemaExamples: ['Company'],
    }),
  ),
  entity_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The url to retrieve entity detail.',
      jsonSchemaExamples: ['https://unify.apideck.com/crm/contacts/123456'],
    }),
  ),
  event_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique reference to this request event',
      jsonSchemaExamples: ['9755c355-56c3-4a2f-a2da-86ff4411fccb'],
    }),
  ),
  event_type: Schema.optionalKey(WebhookEventTypeSchema),
  execution_attempt: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The current count this request event has been attempted',
      jsonSchemaExamples: [2],
    }),
  ),
  occurred_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'ISO Datetime for when the original event occurred',
      jsonSchemaExamples: ['2021-10-01T03:14:55.419Z'],
    }),
  ),
  service_id: Schema.optionalKey(ServiceIdSchema),
})

export type WebhookEventSchema = Schema.Schema.Type<typeof WebhookEventSchema>

export const WebhookEventLogsFilterSchema = Schema.Struct({
  consumer_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['test_user_id'] }),
  ),
  entity_type: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Connection'] }),
  ),
  event_type: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['vault.connection.callable'] }),
  ),
  exclude_apis: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['vault,proxy'] }),
  ),
  service: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({ id: Schema.optionalKey(Schema.String) })),
  ),
})

export type WebhookEventLogsFilterSchema = Schema.Schema.Type<typeof WebhookEventLogsFilterSchema>
