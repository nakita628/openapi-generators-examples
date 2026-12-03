import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ApplicationIdSchema = z
  .string()
  .meta({
    description: 'ID of your Apideck Application',
    examples: ['dSBdXd2H6Mqwfg0atXHXYcysLJE9qyn1VwBtXHX'],
  })

export type ApplicationId = z.infer<typeof ApplicationIdSchema>

export const BadRequestResponseSchema = z.object({
  detail: z
    .union([
      z.string().meta({ examples: ['Missing property foobar'] }),
      z.object({}).meta({ examples: [{ missing: [{ foobar: 'required' }] }] }),
    ])
    .meta({
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
    })
    .exactOptional(),
  error: z
    .string()
    .meta({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      examples: ['Bad Request'],
    })
    .exactOptional(),
  message: z
    .string()
    .meta({
      description: 'A human-readable message providing more details about the error.',
      examples: ['Invalid Params'],
    })
    .exactOptional(),
  ref: z
    .string()
    .meta({
      description: 'Link to documentation of error type',
      examples: ['https://developers.apideck.com/errors#requestvalidationerror'],
    })
    .exactOptional(),
  status_code: z
    .number()
    .meta({ description: 'HTTP status code', examples: [400] })
    .exactOptional(),
  type_name: z
    .string()
    .meta({ description: 'The type of error returned', examples: ['RequestValidationError'] })
    .exactOptional(),
})

export type BadRequestResponse = z.infer<typeof BadRequestResponseSchema>

export const ConsumerIdSchema = z
  .string()
  .meta({
    description:
      "Unique consumer identifier. You can freely choose a consumer ID yourself. Most of the time, this is an ID of your internal data model that represents a user or account in your system (for example account:12345). If the consumer doesn't exist yet, Vault will upsert a consumer based on your ID.",
    examples: ['test_consumer_id'],
  })

export type ConsumerId = z.infer<typeof ConsumerIdSchema>

export const DeliveryUrlSchema = z
  .url()
  .regex(/^(https?):\/\//)
  .meta({
    description: 'The delivery url of the webhook endpoint.',
    examples: ['https://example.com/my/webhook/endpoint'],
  })

export type DeliveryUrl = z.infer<typeof DeliveryUrlSchema>

export const DescriptionSchema = z
  .string()
  .nullable()
  .meta({ description: 'A description of the object.', examples: ['A description'] })

export type Description = z.infer<typeof DescriptionSchema>

export const WebhookEventTypeSchema = z
  .enum([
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
  ])
  .meta({ examples: ['crm.company.created'] })

export type WebhookEventType = z.infer<typeof WebhookEventTypeSchema>

export const StatusSchema = z
  .enum(['enabled', 'disabled'])
  .meta({ description: 'The status of the webhook.', examples: ['enabled'] })

export type Status = z.infer<typeof StatusSchema>

export const UnifiedApiIdSchema = z
  .enum([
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
  ])
  .meta({ description: 'Name of Apideck Unified API', examples: ['crm'] })

export type UnifiedApiId = z.infer<typeof UnifiedApiIdSchema>

export const CreateWebhookRequestSchema = z.strictObject({
  delivery_url: DeliveryUrlSchema,
  description: DescriptionSchema.exactOptional(),
  events: z
    .array(WebhookEventTypeSchema)
    .meta({
      description:
        'The list of subscribed events for this webhook. [`*`] indicates that all events are enabled.',
      examples: [['vault.connection.created', 'vault.connection.updated']],
    }),
  status: StatusSchema,
  unified_api: UnifiedApiIdSchema,
})

export type CreateWebhookRequest = z.infer<typeof CreateWebhookRequestSchema>

export const CreatedAtSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description: 'The date and time when the object was created.',
    examples: ['2020-09-30T07:43:32.000Z'],
    readOnly: true,
  })

export type CreatedAt = z.infer<typeof CreatedAtSchema>

export const ExecuteBaseUrlSchema = z
  .url()
  .regex(/^(https?):\/\//)
  .meta({
    description:
      'The Unify Base URL events from connectors will be sent to after service id is appended.',
    examples: ['https://unify.apideck.com/webhook/webhooks/1234/execute'],
    readOnly: true,
  })

export type ExecuteBaseUrl = z.infer<typeof ExecuteBaseUrlSchema>

export const UpdatedAtSchema = z.iso
  .datetime({ offset: true })
  .nullable()
  .meta({
    description: 'The date and time when the object was last updated.',
    examples: ['2020-09-30T07:43:32.000Z'],
    readOnly: true,
  })

export type UpdatedAt = z.infer<typeof UpdatedAtSchema>

export const WebhookSchema = z.strictObject({
  created_at: CreatedAtSchema.exactOptional(),
  delivery_url: DeliveryUrlSchema,
  description: DescriptionSchema.exactOptional(),
  disabled_reason: z
    .enum(['none', 'retry_limit', 'usage_limit'])
    .meta({
      description:
        "Indicates if the webhook has has been disabled as it reached its retry limit or if account is over the usage allocated by it's plan.",
      examples: ['retry_limit'],
    })
    .exactOptional(),
  events: z
    .array(WebhookEventTypeSchema)
    .meta({
      description:
        'The list of subscribed events for this webhook. [`*`] indicates that all events are enabled.',
      examples: [['vault.connection.created', 'vault.connection.updated']],
    }),
  execute_base_url: ExecuteBaseUrlSchema,
  id: z
    .string()
    .meta({ examples: ['1234'], readOnly: true })
    .exactOptional(),
  status: StatusSchema,
  unified_api: UnifiedApiIdSchema,
  updated_at: UpdatedAtSchema.exactOptional(),
})

export type Webhook = z.infer<typeof WebhookSchema>

export const CreateWebhookResponseSchema = z.object({
  data: WebhookSchema,
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type CreateWebhookResponse = z.infer<typeof CreateWebhookResponseSchema>

export const DeleteWebhookResponseSchema = z.object({
  data: WebhookSchema,
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type DeleteWebhookResponse = z.infer<typeof DeleteWebhookResponseSchema>

export const ExecuteWebhookEventRequestSchema = z.any()

export type ExecuteWebhookEventRequest = z.infer<typeof ExecuteWebhookEventRequestSchema>

export const ExecuteWebhookEventsRequestSchema = z.array(z.any())

export type ExecuteWebhookEventsRequest = z.infer<typeof ExecuteWebhookEventsRequestSchema>

export const ExecuteWebhookResponseSchema = z
  .looseObject({
    request_id: z
      .string()
      .meta({
        description: 'UUID of the request received',
        examples: ['c6af9ac6-7b61-11e6-9a41-93e8deadbeef'],
      })
      .exactOptional(),
    status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
    timestamp: z
      .string()
      .meta({
        description: 'ISO Datetime webhook event was received',
        examples: ['2021-10-01T08:26:28.039Z'],
      })
      .exactOptional(),
  })
  .refine((val) => ['data'].every((key) => key in val))

export type ExecuteWebhookResponse = z.infer<typeof ExecuteWebhookResponseSchema>

export const WebhookEventLogSchema = z.strictObject({
  application_id: ApplicationIdSchema.exactOptional(),
  attempts: z
    .array(
      z.object({
        execution_attempt: z
          .number()
          .meta({
            description:
              'Number of attempts webhook endpoint was called before a success was returned or eventually failed',
            examples: [3],
          })
          .exactOptional(),
        status_code: z
          .int()
          .meta({ description: 'HTTP Status code that was returned.', examples: [200] })
          .exactOptional(),
        success: z
          .boolean()
          .meta({ description: 'Whether or not the request was successful.', examples: [true] })
          .exactOptional(),
        timestamp: z
          .string()
          .meta({
            description: 'ISO Date and time when the request was made.',
            examples: ['2021-07-12T14:26:17.420Z'],
          })
          .exactOptional(),
      }),
    )
    .meta({ description: 'record of each attempt to call webhook endpoint' })
    .exactOptional(),
  consumer_id: ConsumerIdSchema.exactOptional(),
  endpoint: z
    .url()
    .regex(/^(https?):\/\//)
    .meta({
      description: 'The URL of the webhook endpoint.',
      examples: ['https://example.com/my/webhook/endpoint'],
    })
    .exactOptional(),
  entity_type: z
    .string()
    .meta({
      description: 'Name of the Entity described by the attributes delivered within payload',
      examples: ['Connection'],
    })
    .exactOptional(),
  event_type: z
    .string()
    .meta({
      description: 'Name of source event that webhook is subscribed to.',
      examples: ['vault.connection.updated'],
    })
    .exactOptional(),
  execution_attempt: z
    .number()
    .meta({
      description:
        'Number of attempts webhook endpoint was called before a success was returned or eventually failed',
      examples: [3],
    })
    .exactOptional(),
  http_method: z
    .string()
    .meta({ description: 'HTTP Method of request to endpoint.', examples: ['GET'] })
    .exactOptional(),
  id: z
    .string()
    .meta({ examples: ['1d174c4d-fe9e-4377-a76c-6da22fe9cd87'] })
    .exactOptional(),
  request_body: z
    .string()
    .meta({
      description: 'The JSON stringified payload that was delivered to the webhook endpoint.',
      examples: [
        '{"entity":{"id":"2222+test_user_id","application_id":"2222","consumer_id":"test_user_id","name":"ActiveCampaign","icon":"https://res.cloudinary.com/apideck/image/upload/v1529455970/catalog/activecampaign/icon128x128.png","logo":"https://www.activecampaign.com/site/assets/social-2x.png","unified_api":"crm","service_id":"activecampaign","auth_type":"apiKey","enabled":true,"tag_line":"Integrated email marketing, marketing automation, and small business CRM. Save time while growing your business with sales automation.","website":"https://www.activecampaign.com/","settings":{"instance_url":"https://eu28.salesforce.com","base_url":"https://updated.api-us1.com"},"metadata":{"plan":"enterprise","account":{"name":"My Company"}},"state":"callable","created_at":"2021-09-10T10:39:49.628Z","updated_at":"2021-09-10T10:39:52.715Z"},"entityType":"Connection"}',
      ],
    })
    .exactOptional(),
  response_body: z
    .string()
    .meta({
      description: 'The JSON stringified response that was returned from the webhook endpoint.',
      examples: ['{"status":"OK"}'],
    })
    .exactOptional(),
  retry_scheduled: z
    .boolean()
    .meta({
      description: 'If the request has not hit the max retry limit and will be retried.',
      examples: [true],
    })
    .exactOptional(),
  service: z
    .strictObject({
      id: z
        .string()
        .meta({ description: 'Apideck service provider id.', examples: ['101-data-solution'] }),
      name: z
        .string()
        .meta({ description: 'Apideck service provider name.', examples: ['101 Data Solution'] }),
    })
    .meta({ description: 'Apideck service provider associated with event.' })
    .exactOptional(),
  status_code: z
    .int()
    .meta({ description: 'HTTP Status code that was returned.', examples: [200] })
    .exactOptional(),
  success: z
    .boolean()
    .meta({ description: 'Whether or not the request was successful.', examples: [true] })
    .exactOptional(),
  timestamp: z
    .string()
    .meta({
      description: 'ISO Date and time when the request was made.',
      examples: ['2021-07-12T14:26:17.420Z'],
    })
    .exactOptional(),
  unified_api: UnifiedApiIdSchema.exactOptional(),
})

export type WebhookEventLog = z.infer<typeof WebhookEventLogSchema>

export const LinksSchema = z
  .object({
    current: z
      .string()
      .meta({
        description: 'Link to navigate to the current page through the API',
        examples: ['https://unify.apideck.com/crm/companies'],
      })
      .exactOptional(),
    next: z
      .string()
      .nullable()
      .meta({
        description: 'Link to navigate to the previous page through the API',
        examples: ['https://unify.apideck.com/crm/companies?cursor=em9oby1jcm06OnBhZ2U6OjM'],
      })
      .exactOptional(),
    previous: z
      .string()
      .nullable()
      .meta({
        description: 'Link to navigate to the previous page through the API',
        examples: ['https://unify.apideck.com/crm/companies?cursor=em9oby1jcm06OnBhZ2U6OjE%3D'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Links to navigate to previous or next pages through the API' })

export type Links = z.infer<typeof LinksSchema>

export const MetaSchema = z
  .object({
    cursors: z
      .object({
        current: z
          .string()
          .nullable()
          .meta({
            description: 'Cursor to navigate to the current page of results through the API',
            examples: ['em9oby1jcm06OnBhZ2U6OjI='],
          })
          .exactOptional(),
        next: z
          .string()
          .nullable()
          .meta({
            description: 'Cursor to navigate to the next page of results through the API',
            examples: ['em9oby1jcm06OnBhZ2U6OjM='],
          })
          .exactOptional(),
        previous: z
          .string()
          .nullable()
          .meta({
            description: 'Cursor to navigate to the previous page of results through the API',
            examples: ['em9oby1jcm06OnBhZ2U6OjE='],
          })
          .exactOptional(),
      })
      .meta({ description: 'Cursors to navigate to previous or next pages through the API' })
      .exactOptional(),
    items_on_page: z
      .int()
      .meta({
        description: 'Number of items returned in the data property of the response',
        examples: [50],
      })
      .exactOptional(),
  })
  .meta({ description: 'Response metadata' })

export type Meta = z.infer<typeof MetaSchema>

export const GetWebhookEventLogsResponseSchema = z.object({
  data: z.array(WebhookEventLogSchema),
  links: LinksSchema.exactOptional(),
  meta: MetaSchema.exactOptional(),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetWebhookEventLogsResponse = z.infer<typeof GetWebhookEventLogsResponseSchema>

export const GetWebhookResponseSchema = z.object({
  data: WebhookSchema,
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetWebhookResponse = z.infer<typeof GetWebhookResponseSchema>

export const GetWebhooksResponseSchema = z.object({
  data: z.array(WebhookSchema),
  links: LinksSchema.exactOptional(),
  meta: MetaSchema.exactOptional(),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetWebhooksResponse = z.infer<typeof GetWebhooksResponseSchema>

export const NotFoundResponseSchema = z.object({
  detail: z
    .union([
      z.string().meta({ examples: ["Could not find widget with id: '123'"] }),
      z.object({}).meta({ examples: [{ not_found: { entity: 'widget', id: '123' } }] }),
    ])
    .meta({
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
    })
    .exactOptional(),
  error: z
    .string()
    .meta({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      examples: ['Not Found'],
    })
    .exactOptional(),
  message: z
    .string()
    .meta({
      description: 'A human-readable message providing more details about the error.',
      examples: ['Unknown Widget'],
    })
    .exactOptional(),
  ref: z
    .string()
    .meta({
      description: 'Link to documentation of error type',
      examples: ['https://developers.apideck.com/errors#entitynotfounderror'],
    })
    .exactOptional(),
  status_code: z
    .number()
    .meta({ description: 'HTTP status code', examples: [404] })
    .exactOptional(),
  type_name: z
    .string()
    .meta({ description: 'The type of error returned', examples: ['EntityNotFoundError'] })
    .exactOptional(),
})

export type NotFoundResponse = z.infer<typeof NotFoundResponseSchema>

export const NotImplementedResponseSchema = z.object({
  detail: z
    .union([
      z
        .string()
        .meta({
          examples: [
            "Failed to retrieve Widget tokenUrl from 'components.securitySchemes.OAuth2.flows'",
          ],
        }),
      z.object({}),
    ])
    .meta({
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
    })
    .exactOptional(),
  error: z
    .string()
    .meta({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      examples: ['Not Implemented'],
    })
    .exactOptional(),
  message: z
    .string()
    .meta({
      description: 'A human-readable message providing more details about the error.',
      examples: ['Unmapped Attribute'],
    })
    .exactOptional(),
  ref: z
    .string()
    .meta({
      description: 'Link to documentation of error type',
      examples: ['https://developers.apideck.com/errors#mappingerror'],
    })
    .exactOptional(),
  status_code: z
    .number()
    .meta({ description: 'HTTP status code', examples: [501] })
    .exactOptional(),
  type_name: z
    .string()
    .meta({ description: 'The type of error returned', examples: ['MappingError'] })
    .exactOptional(),
})

export type NotImplementedResponse = z.infer<typeof NotImplementedResponseSchema>

export const PaymentRequiredResponseSchema = z.object({
  detail: z
    .string()
    .meta({
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
      examples: ['You have reached your limit of 2000'],
    })
    .exactOptional(),
  error: z
    .string()
    .meta({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      examples: ['Payment Required'],
    })
    .exactOptional(),
  message: z
    .string()
    .meta({
      description: 'A human-readable message providing more details about the error.',
      examples: ['Request Limit Reached'],
    })
    .exactOptional(),
  ref: z
    .string()
    .meta({
      description: 'Link to documentation of error type',
      examples: ['https://developers.apideck.com/errors#requestlimiterror'],
    })
    .exactOptional(),
  status_code: z
    .number()
    .meta({ description: 'HTTP status code', examples: [402] })
    .exactOptional(),
  type_name: z
    .string()
    .meta({ description: 'The type of error returned', examples: ['RequestLimitError'] })
    .exactOptional(),
})

export type PaymentRequiredResponse = z.infer<typeof PaymentRequiredResponseSchema>

export const ResolveWebhookEventRequestSchema = z.any()

export type ResolveWebhookEventRequest = z.infer<typeof ResolveWebhookEventRequestSchema>

export const ResolveWebhookEventsRequestSchema = z.array(z.any())

export type ResolveWebhookEventsRequest = z.infer<typeof ResolveWebhookEventsRequestSchema>

export const ResolveWebhookResponseSchema = z
  .looseObject({
    request_id: z
      .string()
      .meta({
        description: 'UUID of the request received',
        examples: ['c6af9ac6-7b61-11e6-9a41-93e8deadbeef'],
      })
      .exactOptional(),
    status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
    timestamp: z
      .string()
      .meta({
        description: 'ISO Datetime webhook event was received',
        examples: ['2021-10-01T08:26:28.039Z'],
      })
      .exactOptional(),
  })
  .refine((val) => ['data'].every((key) => key in val))

export type ResolveWebhookResponse = z.infer<typeof ResolveWebhookResponseSchema>

export const ServiceIdSchema = z
  .string()
  .meta({ description: 'Service provider identifier', examples: ['close'] })

export type ServiceId = z.infer<typeof ServiceIdSchema>

export const UnauthorizedResponseSchema = z.object({
  detail: z
    .string()
    .meta({
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
      examples: ['Failed to generate valid JWT Session. Verify applicationId is correct'],
    })
    .exactOptional(),
  error: z
    .string()
    .meta({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      examples: ['Unauthorized'],
    })
    .exactOptional(),
  message: z
    .string()
    .meta({
      description: 'A human-readable message providing more details about the error.',
      examples: ['Unauthorized Request'],
    })
    .exactOptional(),
  ref: z
    .string()
    .meta({
      description: 'Link to documentation of error type',
      examples: ['https://developers.apideck.com/errors#unauthorizederror'],
    })
    .exactOptional(),
  status_code: z
    .number()
    .meta({ description: 'HTTP status code', examples: [401] })
    .exactOptional(),
  type_name: z
    .string()
    .meta({ description: 'The type of error returned', examples: ['UnauthorizedError'] })
    .exactOptional(),
})

export type UnauthorizedResponse = z.infer<typeof UnauthorizedResponseSchema>

export const UnexpectedErrorResponseSchema = z.object({
  detail: z
    .union([
      z.string().meta({ examples: ['Missing Header: x-apideck-consumer-id'] }),
      z.object({}).meta({ examples: [{ missing: [{ 'x-apideck-consumer-id': 'required' }] }] }),
    ])
    .meta({
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
    })
    .exactOptional(),
  error: z
    .string()
    .meta({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      examples: ['Bad Request'],
    })
    .exactOptional(),
  message: z
    .string()
    .meta({
      description: 'A human-readable message providing more details about the error.',
      examples: ['Invalid Params'],
    })
    .exactOptional(),
  ref: z
    .string()
    .meta({
      description: 'Link to documentation of error type',
      examples: ['https://developers.apideck.com/errors#unauthorizederror'],
    })
    .exactOptional(),
  status_code: z
    .number()
    .meta({ description: 'HTTP status code', examples: [400] })
    .exactOptional(),
  type_name: z
    .string()
    .meta({
      description: 'The type of error returned',
      examples: ['RequestHeadersValidationError'],
    })
    .exactOptional(),
})

export type UnexpectedErrorResponse = z.infer<typeof UnexpectedErrorResponseSchema>

export const UnprocessableResponseSchema = z.object({
  detail: z
    .string()
    .meta({
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
      examples: ['Unprocessable request, please verify your request headers and body.'],
    })
    .exactOptional(),
  error: z
    .string()
    .meta({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      examples: ['Unprocessable Entity'],
    })
    .exactOptional(),
  message: z
    .string()
    .meta({
      description: 'A human-readable message providing more details about the error.',
      examples: ['Invalid State'],
    })
    .exactOptional(),
  ref: z
    .string()
    .meta({
      description: 'Link to documentation of error type',
      examples: ['https://developers.apideck.com/errors#invalidstateerror'],
    })
    .exactOptional(),
  status_code: z
    .number()
    .meta({ description: 'HTTP status code', examples: [422] })
    .exactOptional(),
  type_name: z
    .string()
    .meta({ description: 'The type of error returned', examples: ['InvalidStateError'] })
    .exactOptional(),
})

export type UnprocessableResponse = z.infer<typeof UnprocessableResponseSchema>

export const UpdateWebhookRequestSchema = z.strictObject({
  delivery_url: DeliveryUrlSchema.exactOptional(),
  description: DescriptionSchema.exactOptional(),
  events: z
    .array(WebhookEventTypeSchema)
    .meta({
      description:
        'The list of subscribed events for this webhook. [`*`] indicates that all events are enabled.',
      examples: [['vault.connection.created', 'vault.connection.updated']],
    })
    .exactOptional(),
  status: StatusSchema.exactOptional(),
})

export type UpdateWebhookRequest = z.infer<typeof UpdateWebhookRequestSchema>

export const UpdateWebhookResponseSchema = z.object({
  data: WebhookSchema,
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type UpdateWebhookResponse = z.infer<typeof UpdateWebhookResponseSchema>

export const WebhookEventSchema = z.object({
  entity_id: z
    .string()
    .meta({
      description: "The service provider's ID of the entity that triggered this event",
      examples: ['123456ASDF'],
    })
    .exactOptional(),
  entity_type: z
    .string()
    .meta({ description: 'The type entity that triggered this event', examples: ['Company'] })
    .exactOptional(),
  entity_url: z
    .string()
    .meta({
      description: 'The url to retrieve entity detail.',
      examples: ['https://unify.apideck.com/crm/contacts/123456'],
    })
    .exactOptional(),
  event_id: z
    .string()
    .meta({
      description: 'Unique reference to this request event',
      examples: ['9755c355-56c3-4a2f-a2da-86ff4411fccb'],
    })
    .exactOptional(),
  event_type: WebhookEventTypeSchema.exactOptional(),
  execution_attempt: z
    .number()
    .meta({ description: 'The current count this request event has been attempted', examples: [2] })
    .exactOptional(),
  occurred_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'ISO Datetime for when the original event occurred',
      examples: ['2021-10-01T03:14:55.419Z'],
    })
    .exactOptional(),
  service_id: ServiceIdSchema.exactOptional(),
})

export type WebhookEvent = z.infer<typeof WebhookEventSchema>

export const WebhookEventLogsFilterSchema = z.object({
  consumer_id: z
    .string()
    .nullable()
    .meta({ examples: ['test_user_id'] })
    .exactOptional(),
  entity_type: z
    .string()
    .nullable()
    .meta({ examples: ['Connection'] })
    .exactOptional(),
  event_type: z
    .string()
    .nullable()
    .meta({ examples: ['vault.connection.callable'] })
    .exactOptional(),
  exclude_apis: z
    .string()
    .nullable()
    .meta({ examples: ['vault,proxy'] })
    .exactOptional(),
  service: z.object({ id: z.string().exactOptional() }).nullable().exactOptional(),
})

export type WebhookEventLogsFilter = z.infer<typeof WebhookEventLogsFilterSchema>

export const ApplicationIdParamsSchema = z.string()
export const ConsumerIdParamsSchema = z.string()
export const CursorParamsSchema = z.string().nullable()
export const DownstreamEventTypeParamsSchema = z.string()
export const FilterParamsSchema = WebhookEventLogsFilterSchema
export const IdParamsSchema = z.string()
export const LimitParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int().min(1).max(200),
  )
  .default(20)
export const LookupIdParamsSchema = z.string()
export const LookupIdTokenParamsSchema = z.string()
export const ServiceIdParamsSchema = z.string()
export const WebhookTokenParamsSchema = z.string()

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
  query: z.object({
    cursor: z.string().nullable().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(200),
      )
      .default(20)
      .exactOptional(),
    filter: z
      .object({
        consumer_id: z
          .string()
          .nullable()
          .meta({ examples: ['test_user_id'] })
          .exactOptional(),
        entity_type: z
          .string()
          .nullable()
          .meta({ examples: ['Connection'] })
          .exactOptional(),
        event_type: z
          .string()
          .nullable()
          .meta({ examples: ['vault.connection.callable'] })
          .exactOptional(),
        exclude_apis: z
          .string()
          .nullable()
          .meta({ examples: ['vault,proxy'] })
          .exactOptional(),
        service: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.object({ id: z.string().exactOptional() }).nullable(),
          )
          .exactOptional(),
      })
      .exactOptional(),
  }),
  header: z.object({ 'x-apideck-app-id': z.string() }),
  response: GetWebhookEventLogsResponseSchema,
})

export const postWebhookWIdServiceIdHandler = defineHandler({
  param: z.object({ id: z.string(), serviceId: z.string() }),
  query: z.object({ e: z.string().exactOptional() }),
  json: z.xor([ResolveWebhookEventRequestSchema, ResolveWebhookEventsRequestSchema]),
  response: ResolveWebhookResponseSchema,
})

export const getWebhookWebhooksHandler = defineHandler({
  query: z.object({
    cursor: z.string().nullable().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(200),
      )
      .default(20)
      .exactOptional(),
  }),
  header: z.object({ 'x-apideck-app-id': z.string() }),
  response: GetWebhooksResponseSchema,
})

export const postWebhookWebhooksHandler = defineHandler({
  header: z.object({ 'x-apideck-app-id': z.string() }),
  json: CreateWebhookRequestSchema,
  response: CreateWebhookResponseSchema,
})

export const getWebhookWebhooksIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({ 'x-apideck-app-id': z.string() }),
  response: GetWebhookResponseSchema,
})

export const deleteWebhookWebhooksIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({ 'x-apideck-app-id': z.string() }),
  response: DeleteWebhookResponseSchema,
})

export const patchWebhookWebhooksIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({ 'x-apideck-app-id': z.string() }),
  json: UpdateWebhookRequestSchema,
  response: UpdateWebhookResponseSchema,
})

export const postWebhookWebhooksIdExecuteServiceIdHandler = defineHandler({
  param: z.object({ id: z.string(), serviceId: z.string() }),
  json: z.xor([ExecuteWebhookEventRequestSchema, ExecuteWebhookEventsRequestSchema]),
  response: ExecuteWebhookResponseSchema,
})

export const postWebhookWebhooksIdXServiceIdHandler = defineHandler({
  param: z.object({ id: z.string(), serviceId: z.string() }),
  query: z.object({ l_id: z.string().exactOptional(), e: z.string().exactOptional() }),
  json: z.xor([ExecuteWebhookEventRequestSchema, ExecuteWebhookEventsRequestSchema]),
  response: ExecuteWebhookResponseSchema,
})
