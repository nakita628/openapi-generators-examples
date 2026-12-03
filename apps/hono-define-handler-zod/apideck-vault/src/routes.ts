import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ApplicationIdSchema = z
  .string()
  .meta({
    description: 'ID of your Apideck Application',
    examples: ['dSBdXd2H6Mqwfg0atXHXYcysLJE9qyn1VwBtXHX'],
  })

export type ApplicationId = z.infer<typeof ApplicationIdSchema>

export const AuthTypeSchema = z
  .enum(['oauth2', 'apiKey', 'basic', 'custom', 'none'])
  .meta({
    description: 'Type of authorization used by the connector',
    examples: ['oauth2'],
    readOnly: true,
  })

export type AuthType = z.infer<typeof AuthTypeSchema>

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

export const SimpleFormFieldOptionSchema = z.object({
  label: z
    .string()
    .meta({ examples: ['General Channel'] })
    .exactOptional(),
  value: z
    .union([
      z.string().meta({ examples: ['general'] }),
      z.int().meta({ examples: [123] }),
      z.number().meta({ examples: [12.5] }),
      z.boolean().meta({ examples: [true] }),
      z.array(z.union([z.string(), z.int(), z.number()])).meta({ examples: [['team', 'general']] }),
    ])
    .exactOptional(),
})

export type SimpleFormFieldOption = z.infer<typeof SimpleFormFieldOptionSchema>

export const FormFieldOptionGroupSchema = z.object({
  id: z
    .string()
    .meta({ examples: ['1234'] })
    .exactOptional(),
  label: z
    .string()
    .meta({ examples: ['General Channel'] })
    .exactOptional(),
  options: z.array(SimpleFormFieldOptionSchema).exactOptional(),
})

export type FormFieldOptionGroup = z.infer<typeof FormFieldOptionGroupSchema>

export const FormFieldOptionSchema = z.union([
  SimpleFormFieldOptionSchema,
  FormFieldOptionGroupSchema,
])

export type FormFieldOption = z.infer<typeof FormFieldOptionSchema>

export const FormFieldSchema = z.object({
  allow_custom_values: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Only applicable to select fields. Allow the user to add a custom value though the option select if the desired value is not in the option select list.',
      examples: [false],
    })
    .exactOptional(),
  custom_field: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
  description: z
    .string()
    .nullable()
    .meta({
      description: 'The description of the form field',
      examples: ['Slack channel to push notification to'],
    })
    .exactOptional(),
  disabled: z
    .boolean()
    .nullable()
    .meta({
      description: 'Indicates if the form field is displayed in a “read-only” mode.',
      examples: [false],
    })
    .exactOptional(),
  hidden: z
    .boolean()
    .nullable()
    .meta({
      description:
        'Indicates if the form field is not displayed but the value that is being stored on the connection.',
      examples: [false],
    })
    .exactOptional(),
  id: z
    .string()
    .meta({ description: 'The unique identifier of the form field.', examples: ['channel'] })
    .exactOptional(),
  label: z
    .string()
    .meta({ description: 'The label of the field', examples: ['Channel'] })
    .exactOptional(),
  options: z
    .array(FormFieldOptionSchema)
    .meta({ examples: [[{ label: 'General Channel', value: 'general' }]] })
    .exactOptional(),
  placeholder: z
    .string()
    .nullable()
    .meta({ description: 'The placeholder for the form field', examples: ['Select a channel'] })
    .exactOptional(),
  prefix: z
    .string()
    .nullable()
    .meta({ description: 'Prefix to display in front of the form field.', examples: ['https://'] })
    .exactOptional(),
  required: z
    .boolean()
    .meta({
      description:
        'Indicates if the form field is required, which means it must be filled in before the form can be submitted',
      examples: [true],
    })
    .exactOptional(),
  sensitive: z
    .boolean()
    .nullable()
    .meta({
      description:
        'Indicates if the form field contains sensitive data, which will display the value as a masked input.',
      examples: [false],
    })
    .exactOptional(),
  suffix: z
    .string()
    .nullable()
    .meta({ description: 'Suffix to display next to the form field.', examples: ['.shopify.com'] })
    .exactOptional(),
  type: z
    .enum([
      'text',
      'checkbox',
      'tel',
      'email',
      'url',
      'textarea',
      'select',
      'filtered-select',
      'multi-select',
      'datetime',
      'date',
      'time',
      'number',
    ])
    .meta({ examples: ['select'] })
    .exactOptional(),
})

export type FormField = z.infer<typeof FormFieldSchema>

export const IntegrationStateSchema = z
  .enum(['disabled', 'needs_configuration', 'configured'])
  .meta({
    description: 'The current state of the Integration.',
    examples: ['configured'],
    readOnly: true,
  })

export type IntegrationState = z.infer<typeof IntegrationStateSchema>

export const OAuthGrantTypeSchema = z
  .enum(['authorization_code', 'client_credentials', 'password'])
  .meta({
    description:
      'OAuth grant type used by the connector. More info: https://oauth.net/2/grant-types',
    examples: ['authorization_code'],
    readOnly: true,
  })

export type OAuthGrantType = z.infer<typeof OAuthGrantTypeSchema>

export const ConnectionStateSchema = z
  .enum(['available', 'callable', 'added', 'authorized', 'invalid'])
  .meta({
    description: '[Connection state flow](#section/Connection-state)',
    examples: ['authorized'],
    readOnly: true,
  })

export type ConnectionState = z.infer<typeof ConnectionStateSchema>

export const WebhookSubscriptionSchema = z
  .strictObject({
    created_at: z
      .string()
      .meta({
        description: 'The date and time the webhook subscription was created downstream',
        examples: ['2020-10-01T12:00:00.000Z'],
      })
      .exactOptional(),
    downstream_event_types: z
      .array(
        z
          .string()
          .meta({ description: 'The Downstream Event Type', examples: ['contacts.CREATED'] }),
      )
      .meta({ description: 'The list of downstream Events this connection is subscribed to' })
      .exactOptional(),
    downstream_id: z
      .string()
      .meta({
        description: 'The ID of the downstream service',
        examples: ['5f5f5f5f5f5f5f5f5f5f5f5f'],
      })
      .exactOptional(),
    execute_url: z
      .string()
      .meta({
        description: 'The URL the downstream is sending to when the event is triggered',
        examples: [
          'https://unify.apideck.com/webhook/w/{lookupIdToken}/{serviceId}?e={downstreamEventType}',
        ],
      })
      .exactOptional(),
    unify_event_types: z
      .array(
        z.string().meta({ description: 'The Unify Event Type', examples: ['crm.contact.created'] }),
      )
      .meta({ description: 'The list of Unify Events this connection is subscribed to' })
      .exactOptional(),
  })
  .meta({ readOnly: true })

export type WebhookSubscription = z.infer<typeof WebhookSubscriptionSchema>

export const ConnectionSchema = z.object({
  auth_type: AuthTypeSchema.exactOptional(),
  authorize_url: z
    .string()
    .nullable()
    .meta({
      description:
        "The OAuth redirect URI. Redirect your users to this URI to let them authorize your app in the connector's UI. Before you can use this URI, you must add `redirect_uri` as a query parameter. Your users will be redirected to this `redirect_uri` after they granted access to your app in the connector's UI.",
      examples: [
        'https://unify.apideck.com/vault/authorize/salesforce/<application-id>?state=<state>',
      ],
      readOnly: true,
    })
    .exactOptional(),
  configurable_resources: z
    .array(z.string())
    .meta({ examples: [['opportunities', 'companies', 'contacts', 'leads']], readOnly: true })
    .exactOptional(),
  configuration: z
    .array(
      z.object({
        defaults: z
          .array(
            z.object({
              id: z
                .string()
                .meta({ examples: ['ProductInterest'] })
                .exactOptional(),
              options: z.array(FormFieldOptionSchema).exactOptional(),
              target: z
                .enum(['custom_fields', 'resource'])
                .meta({ examples: ['custom_fields'], readOnly: true })
                .exactOptional(),
              value: z
                .union([
                  z.string().meta({ examples: ['GC5000 series'] }),
                  z.int().meta({ examples: [10] }),
                  z.number().meta({ examples: [10.5] }),
                  z.boolean().meta({ examples: [true] }),
                  z.array(
                    z.union([
                      z.string().meta({ examples: ['GC6000 series'] }),
                      z.int().meta({ examples: [10] }),
                      z.number().meta({ examples: [10.5] }),
                    ]),
                  ),
                ])
                .exactOptional(),
            }),
          )
          .exactOptional(),
        resource: z
          .string()
          .meta({ examples: ['leads'] })
          .exactOptional(),
      }),
    )
    .exactOptional(),
  created_at: z
    .number()
    .meta({ examples: [1615563533390], readOnly: true })
    .exactOptional(),
  enabled: z
    .boolean()
    .meta({
      description:
        'Whether the connection is enabled or not. You can enable or disable a connection using the Update Connection API.',
      examples: [true],
    })
    .exactOptional(),
  form_fields: z
    .array(FormFieldSchema)
    .meta({
      description: 'The settings that are wanted to create a connection.',
      examples: [
        [
          {
            custom_field: false,
            disabled: false,
            id: 'instance_url',
            label: 'Instance url',
            mask: false,
            placeholder: '',
            required: true,
            sensitive: false,
            type: 'text',
            value: 'https://eu28.salesforce.com',
          },
          {
            custom_field: false,
            disabled: false,
            id: 'api_key',
            label: 'API Key',
            mask: false,
            placeholder: '',
            required: true,
            sensitive: true,
            type: 'text',
            value: '123455677',
          },
        ],
      ],
      readOnly: true,
    })
    .exactOptional(),
  has_guide: z
    .boolean()
    .meta({
      description:
        'Whether the connector has a guide available in the developer docs or not (https://docs.apideck.com/connectors/{service_id}/docs/consumer+connection).',
      examples: [true],
      readOnly: true,
    })
    .exactOptional(),
  icon: z
    .string()
    .meta({
      description: 'A visual icon of the connection, that will be shown in the Vault',
      examples: [
        'https://res.cloudinary.com/apideck/image/upload/v1529456047/catalog/salesforce/icon128x128.png',
      ],
      readOnly: true,
    })
    .exactOptional(),
  id: z
    .string()
    .meta({
      description: 'The unique identifier of the connection.',
      examples: ['crm+salesforce'],
      readOnly: true,
    })
    .exactOptional(),
  integration_state: IntegrationStateSchema.exactOptional(),
  logo: z
    .string()
    .meta({
      description: 'The logo of the connection, that will be shown in the Vault',
      examples: [
        'https://c1.sfdcstatic.com/content/dam/web/en_us/www/images/home/logo-salesforce-m.svg',
      ],
      readOnly: true,
    })
    .exactOptional(),
  metadata: z
    .looseObject({})
    .nullable()
    .meta({
      description: 'Attach your own consumer specific metadata',
      examples: [
        {
          account: { id: 'c01458a5-7276-41ce-bc19-639906b0450a', name: 'My Company' },
          plan: 'enterprise',
        },
      ],
    })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'The name of the connection', examples: ['Salesforce'], readOnly: true })
    .exactOptional(),
  oauth_grant_type: OAuthGrantTypeSchema.exactOptional(),
  resource_schema_support: z
    .array(z.string())
    .meta({ examples: [['leads']], readOnly: true })
    .exactOptional(),
  resource_settings_support: z
    .array(z.string())
    .meta({ examples: [['leads']], readOnly: true })
    .exactOptional(),
  revoke_url: z
    .string()
    .nullable()
    .meta({
      description:
        "The OAuth revoke URI. Redirect your users to this URI to revoke this connection. Before you can use this URI, you must add `redirect_uri` as a query parameter. Your users will be redirected to this `redirect_uri` after they granted access to your app in the connector's UI.",
      examples: [
        'https://unify.apideck.com/vault/revoke/salesforce/<application-id>?state=<state>',
      ],
      readOnly: true,
    })
    .exactOptional(),
  service_id: z
    .string()
    .meta({
      description: 'The ID of the service this connection belongs to.',
      examples: ['salesforce'],
      readOnly: true,
    })
    .exactOptional(),
  settings: z
    .looseObject({})
    .nullable()
    .meta({
      description:
        'Connection settings. Values will persist to `form_fields` with corresponding id',
      examples: [{ api_key: '12345xxxxxx', instance_url: 'https://eu28.salesforce.com' }],
    })
    .exactOptional(),
  settings_required_for_authorization: z
    .array(z.string())
    .meta({
      description:
        'List of settings that are required to be configured on integration before authorization can occur',
      examples: [['client_id', 'client_secret']],
      readOnly: true,
    })
    .exactOptional(),
  state: ConnectionStateSchema.exactOptional(),
  status: z
    .enum(['live', 'upcoming', 'requested'])
    .meta({ description: 'Status of the connection.', readOnly: true })
    .exactOptional(),
  subscriptions: z.array(WebhookSubscriptionSchema).meta({ readOnly: true }).exactOptional(),
  tag_line: z
    .string()
    .meta({
      examples: [
        'CRM software solutions and enterprise cloud computing from Salesforce, the leader in customer relationship management (CRM) and PaaS. Free 30 day trial.',
      ],
      readOnly: true,
    })
    .exactOptional(),
  unified_api: z
    .string()
    .meta({
      description: 'The unified API category where the connection belongs to.',
      examples: ['crm'],
      readOnly: true,
    })
    .exactOptional(),
  updated_at: z
    .number()
    .nullable()
    .meta({ examples: [1616662325753], readOnly: true })
    .exactOptional(),
  validation_support: z.boolean().meta({ readOnly: true }).exactOptional(),
  website: z
    .string()
    .meta({
      description: 'The website URL of the connection',
      examples: ['https://www.salesforce.com'],
      readOnly: true,
    })
    .exactOptional(),
})

export type Connection = z.infer<typeof ConnectionSchema>

export const ConsumerConnectionSchema = z.object({
  auth_type: AuthTypeSchema.exactOptional(),
  consumer_id: z
    .string()
    .meta({ examples: ['test_user_id'] })
    .exactOptional(),
  created_at: z
    .string()
    .meta({ examples: ['2020-09-19T12:18:37.071Z'] })
    .exactOptional(),
  enabled: z
    .boolean()
    .meta({ examples: [true] })
    .exactOptional(),
  icon: z
    .string()
    .meta({
      examples: [
        'https://res.cloudinary.com/apideck/image/upload/v1529456047/catalog/salesforce/icon128x128.png',
      ],
    })
    .exactOptional(),
  id: z
    .string()
    .meta({ examples: ['1111+test_user_id'], readOnly: true })
    .exactOptional(),
  logo: z
    .string()
    .meta({
      examples: [
        'https://c1.sfdcstatic.com/content/dam/web/en_us/www/images/home/logo-salesforce-m.svg',
      ],
    })
    .exactOptional(),
  metadata: z
    .looseObject({})
    .nullable()
    .meta({
      description: 'Attach your own consumer specific metadata',
      examples: [
        {
          account: { id: 'c01458a5-7276-41ce-bc19-639906b0450a', name: 'My Company' },
          plan: 'enterprise',
        },
      ],
    })
    .exactOptional(),
  name: z
    .string()
    .meta({ examples: ['Salesforce'] })
    .exactOptional(),
  service_id: z
    .string()
    .meta({ examples: ['teamleader'] })
    .exactOptional(),
  settings: z
    .object({})
    .nullable()
    .meta({
      description:
        'Connection settings. Values will persist to `form_fields` with corresponding id',
      examples: [{ instance_url: 'https://eu28.salesforce.com' }],
    })
    .exactOptional(),
  state: z
    .enum(['available', 'callable', 'added', 'configured', 'authorized'])
    .meta({ examples: ['authorized'] })
    .exactOptional(),
  tag_line: z
    .string()
    .meta({
      examples: [
        'CRM software solutions and enterprise cloud computing from Salesforce, the leader in customer relationship management (CRM) and PaaS. Free 30 day trial.',
      ],
      readOnly: true,
    })
    .exactOptional(),
  unified_api: z
    .string()
    .meta({ examples: ['crm'] })
    .exactOptional(),
  updated_at: z
    .string()
    .nullable()
    .meta({ examples: ['2020-09-19T12:18:37.071Z'] })
    .exactOptional(),
  website: z
    .string()
    .meta({ examples: ['https://www.salesforce.com'], readOnly: true })
    .exactOptional(),
})

export type ConsumerConnection = z.infer<typeof ConsumerConnectionSchema>

export const VaultEventTypeSchema = z
  .enum([
    '*',
    'vault.connection.created',
    'vault.connection.updated',
    'vault.connection.disabled',
    'vault.connection.deleted',
    'vault.connection.callable',
    'vault.connection.token_refresh.failed',
  ])
  .meta({ examples: ['vault.connection.created'] })

export type VaultEventType = z.infer<typeof VaultEventTypeSchema>

export const ConnectionEventSchema = z.object({
  entity: ConsumerConnectionSchema.exactOptional(),
  entity_id: z
    .string()
    .meta({
      description: "The service provider's ID of the entity that triggered this event",
      examples: ['123456ASDF'],
    })
    .exactOptional(),
  entity_type: z
    .string()
    .meta({ description: 'The type entity that triggered this event', examples: ['Connection'] })
    .exactOptional(),
  event_id: z
    .string()
    .meta({
      description: 'Unique reference to this request event',
      examples: ['9755c355-56c3-4a2f-a2da-86ff4411fccb'],
    })
    .exactOptional(),
  event_type: VaultEventTypeSchema.exactOptional(),
  execution_attempt: z
    .number()
    .meta({ description: 'The current count this request event has been attempted', examples: [2] })
    .exactOptional(),
  occurred_at: z
    .string()
    .meta({
      description: 'ISO Datetime for when the original event occurred',
      examples: ['2021-10-01T03:14:55.419Z'],
    })
    .exactOptional(),
  service_id: z
    .string()
    .meta({ description: 'Service provider identifier', examples: ['close'] })
    .exactOptional(),
})

export type ConnectionEvent = z.infer<typeof ConnectionEventSchema>

export const ConnectionImportDataSchema = z.object({
  credentials: z
    .strictObject({
      access_token: z
        .string()
        .meta({ description: 'Access token', examples: ['1234567890abcdefghijklmnopqrstuvwxyz'] })
        .exactOptional(),
      expires_in: z
        .int()
        .nullable()
        .meta({
          description:
            'The number of seconds until the token expires. If omitted the token will be queued for refresh.',
          examples: [3600],
        })
        .exactOptional(),
      issued_at: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({
          description:
            'The datetime at which the token was issued. If omitted the token will be queued for refresh.',
          examples: ['2020-01-01T00:00:00Z'],
        })
        .exactOptional(),
      refresh_token: z
        .string()
        .meta({
          description: 'The refresh token can be used to obtain a new access token.',
          examples: ['1234567890abcdefghijklmnopqrstuvwxyz'],
        }),
    })
    .meta({
      examples: [
        {
          access_token:
            'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c',
          refresh_token:
            'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.cThIIoDvwdueQB468K5xDc5633seEFoqwxjF_xSJyQQ',
        },
      ],
    })
    .exactOptional(),
  metadata: z
    .looseObject({})
    .nullable()
    .meta({
      description: 'Attach your own consumer specific metadata',
      examples: [
        {
          account: { id: 'c01458a5-7276-41ce-bc19-639906b0450a', name: 'My Company' },
          plan: 'enterprise',
        },
      ],
    })
    .exactOptional(),
  settings: z
    .object({})
    .nullable()
    .meta({
      description:
        'Connection settings. Values will persist to `form_fields` with corresponding id',
      examples: [{ instance_url: 'https://eu28.salesforce.com' }],
    })
    .exactOptional(),
})

export type ConnectionImportData = z.infer<typeof ConnectionImportDataSchema>

export const ConnectionMetadataSchema = z.object({
  id: z.string().exactOptional(),
  name: z.string().exactOptional(),
})

export type ConnectionMetadata = z.infer<typeof ConnectionMetadataSchema>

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

export const ConnectionWebhookSchema = z.strictObject({
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'The date and time when the object was created.',
      examples: ['2020-09-30T07:43:32.000Z'],
      readOnly: true,
    })
    .exactOptional(),
  delivery_url: z
    .url()
    .regex(/^(https?):\/\//)
    .meta({
      description: 'The delivery url of the webhook endpoint.',
      examples: ['https://example.com/my/webhook/endpoint'],
    }),
  description: z
    .string()
    .nullable()
    .meta({ description: 'A description of the object.', examples: ['A description'] })
    .exactOptional(),
  disabled_reason: z
    .enum(['none', 'retry_limit', 'usage_limit'])
    .meta({
      description:
        "Indicates if the webhook has has been disabled as it reached its retry limit or if account is over the usage allocated by it's plan.",
      examples: ['retry_limit'],
    })
    .exactOptional(),
  events: z
    .array(
      z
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
        .meta({ examples: ['crm.company.created'] }),
    )
    .meta({
      description:
        'The list of subscribed events for this webhook. [`*`] indicates that all events are enabled.',
      examples: [['vault.connection.created', 'vault.connection.updated']],
    }),
  execute_base_url: z
    .url()
    .regex(/^(https?):\/\//)
    .meta({
      description:
        'The Unify Base URL events from connectors will be sent to after service id is appended.',
      examples: ['https://unify.apideck.com/webhook/webhooks/1234/execute'],
      readOnly: true,
    }),
  id: z
    .string()
    .meta({ examples: ['1234'], readOnly: true })
    .exactOptional(),
  status: z
    .enum(['enabled', 'disabled'])
    .meta({ description: 'The status of the webhook.', examples: ['enabled'] }),
  unified_api: UnifiedApiIdSchema,
  updated_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description: 'The date and time when the object was last updated.',
      examples: ['2020-09-30T07:43:32.000Z'],
      readOnly: true,
    })
    .exactOptional(),
})

export type ConnectionWebhook = z.infer<typeof ConnectionWebhookSchema>

export const ConsumerIdSchema = z
  .string()
  .meta({
    description:
      "Unique consumer identifier. You can freely choose a consumer ID yourself. Most of the time, this is an ID of your internal data model that represents a user or account in your system (for example account:12345). If the consumer doesn't exist yet, Vault will upsert a consumer based on your ID.",
    examples: ['test_consumer_id'],
  })

export type ConsumerId = z.infer<typeof ConsumerIdSchema>

export const ConsumerMetadataSchema = z
  .object({
    account_name: z
      .string()
      .meta({
        description: 'The name of the account as shown in the sidebar.',
        examples: ['SpaceX'],
      })
      .exactOptional(),
    email: z
      .string()
      .meta({
        description: 'The email of the user as shown in the sidebar.',
        examples: ['elon@musk.com'],
      })
      .exactOptional(),
    image: z
      .string()
      .meta({
        description: 'The avatar of the user in the sidebar. Must be a valid URL',
        examples: ['https://www.spacex.com/static/images/share.jpg'],
      })
      .exactOptional(),
    user_name: z
      .string()
      .meta({
        description: 'The name of the user as shown in the sidebar.',
        examples: ['Elon Musk'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The metadata of the consumer. This is used to display the consumer in the sidebar. This is optional, but recommended.',
  })

export type ConsumerMetadata = z.infer<typeof ConsumerMetadataSchema>

export const RequestCountAllocationSchema = z
  .object({
    proxy: z
      .number()
      .meta({ examples: [10] })
      .exactOptional(),
    unify: z
      .number()
      .meta({ examples: [100] })
      .exactOptional(),
    vault: z
      .number()
      .meta({ examples: [21] })
      .exactOptional(),
  })
  .meta({ readOnly: true })

export type RequestCountAllocation = z.infer<typeof RequestCountAllocationSchema>

export const ConsumerSchema = z.object({
  aggregated_request_count: z
    .number()
    .meta({ examples: [101], readOnly: true })
    .exactOptional(),
  application_id: z
    .string()
    .meta({
      description: 'ID of your Apideck Application',
      examples: ['dSBdXd2H6Mqwfg0atXHXYcysLJE9qyn1VwBtXHX'],
      readOnly: true,
    })
    .exactOptional(),
  connections: z.array(ConsumerConnectionSchema).meta({ readOnly: true }).exactOptional(),
  consumer_id: ConsumerIdSchema,
  created: z
    .string()
    .meta({ examples: ['2021-05-07T12:55:42.242Z'], readOnly: true })
    .exactOptional(),
  metadata: ConsumerMetadataSchema.exactOptional(),
  modified: z
    .string()
    .meta({ examples: ['2021-05-07T12:55:42.242Z'], readOnly: true })
    .exactOptional(),
  request_count_updated: z
    .string()
    .meta({ examples: ['2021-05-07T12:55:42.242Z'], readOnly: true })
    .exactOptional(),
  request_counts: RequestCountAllocationSchema.exactOptional(),
  services: z
    .array(z.string().meta({ examples: ['salesforce'] }))
    .meta({ examples: [['salesforce', 'stripe']], readOnly: true })
    .exactOptional(),
})

export type Consumer = z.infer<typeof ConsumerSchema>

export const ConsumerRequestCountsInDateRangeResponseSchema = z.object({
  data: z.object({
    aggregated_request_count: z
      .number()
      .meta({ examples: [40] })
      .exactOptional(),
    application_id: z
      .string()
      .meta({ examples: ['1111'] })
      .exactOptional(),
    consumer_id: z
      .string()
      .meta({ examples: ['test_user_id'] })
      .exactOptional(),
    end_datetime: z
      .string()
      .meta({ examples: ['2021-05-10T12:00:00.000Z'] })
      .exactOptional(),
    request_counts: RequestCountAllocationSchema.exactOptional(),
    start_datetime: z
      .string()
      .meta({ examples: ['2021-05-01T12:00:00.000Z'] })
      .exactOptional(),
  }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type ConsumerRequestCountsInDateRangeResponse = z.infer<
  typeof ConsumerRequestCountsInDateRangeResponseSchema
>

export const CreateConnectionResponseSchema = z.object({
  data: ConnectionSchema,
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [201] }),
})

export type CreateConnectionResponse = z.infer<typeof CreateConnectionResponseSchema>

export const CreateConsumerResponseSchema = z.object({
  data: ConsumerSchema,
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type CreateConsumerResponse = z.infer<typeof CreateConsumerResponseSchema>

export const CreateSessionResponseSchema = z.strictObject({
  data: z.strictObject({
    session_token: z
      .string()
      .meta({
        examples: [
          'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJjb25zdW1lcl9pZCI6InRlc3RfdXNlcl9pZCIsImFwcGxpY2F0aW9uX2lkIj',
        ],
        readOnly: true,
      }),
    session_uri: z
      .string()
      .meta({
        examples: [
          'http://vault.apideck.com/session/eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJjb25zdW1lcl9pZCI6InRlc3RfdXNlcl9pZCIsImFwcGxpY2F0aW9uX2lkIj',
        ],
        readOnly: true,
      }),
  }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type CreateSessionResponse = z.infer<typeof CreateSessionResponseSchema>

export const DeleteConsumerResponseSchema = z.object({
  data: z.object({ consumer_id: ConsumerIdSchema.exactOptional() }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type DeleteConsumerResponse = z.infer<typeof DeleteConsumerResponseSchema>

export const GetConnectionResponseSchema = z.object({
  data: ConnectionSchema,
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetConnectionResponse = z.infer<typeof GetConnectionResponseSchema>

export const GetConnectionsResponseSchema = z.object({
  data: z.array(ConnectionSchema),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetConnectionsResponse = z.infer<typeof GetConnectionsResponseSchema>

export const GetConsumerResponseSchema = z.object({
  data: ConsumerSchema,
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetConsumerResponse = z.infer<typeof GetConsumerResponseSchema>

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

export const GetConsumersResponseSchema = z.object({
  data: z.array(
    z.object({
      aggregated_request_count: z
        .number()
        .meta({ examples: [101] })
        .exactOptional(),
      application_id: z
        .string()
        .meta({ examples: ['1111'] })
        .exactOptional(),
      consumer_id: z
        .string()
        .meta({ examples: ['test_consumer_id'] })
        .exactOptional(),
      created: z
        .string()
        .meta({ examples: ['2021-05-07T12:55:42.242Z'] })
        .exactOptional(),
      metadata: ConsumerMetadataSchema.exactOptional(),
      modified: z
        .string()
        .meta({ examples: ['2021-05-07T12:55:42.242Z'] })
        .exactOptional(),
      request_count_updated: z
        .string()
        .meta({ examples: ['2021-05-07T12:55:42.242Z'] })
        .exactOptional(),
      request_counts: RequestCountAllocationSchema.exactOptional(),
      services: z
        .array(z.string().meta({ examples: ['salesforce'] }))
        .meta({ examples: [['salesforce', 'stripe']] })
        .exactOptional(),
    }),
  ),
  links: LinksSchema.exactOptional(),
  meta: MetaSchema.exactOptional(),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetConsumersResponse = z.infer<typeof GetConsumersResponseSchema>

export const LogSchema = z.strictObject({
  api_style: z
    .string()
    .meta({
      description: 'Indicates if the request was made via REST or Graphql endpoint.',
      examples: ['REST'],
    }),
  base_url: z
    .string()
    .meta({
      description: 'The Apideck base URL the request was made to.',
      examples: ['unify.apideck.com'],
    }),
  child_request: z
    .boolean()
    .meta({
      description: 'Indicates whether or not this is a child or parent request.',
      examples: [false],
    }),
  consumer_id: z
    .string()
    .meta({
      description: 'The consumer Id associated with the request.',
      examples: ['test-consumer'],
    }),
  duration: z
    .number()
    .meta({
      description:
        'The entire execution time in milliseconds it took to call the Apideck service provider.',
      examples: [2220.379304],
    }),
  error_message: z
    .string()
    .nullable()
    .meta({
      description: 'If error occurred, this is brief explanation',
      examples: ['Refresh token is invalid'],
    })
    .exactOptional(),
  execution: z
    .int()
    .meta({
      description: 'The entire execution time in milliseconds it took to make the request.',
      examples: [2248],
    }),
  has_children: z
    .boolean()
    .meta({
      description:
        'When request is a parent request, this indicates if there are child requests associated.',
      examples: [false],
    }),
  http_method: z.string().meta({ description: 'HTTP Method of request.', examples: ['GET'] }),
  id: z
    .string()
    .meta({
      description: 'UUID acting as Request Identifier.',
      examples: ['0b5f7480-5550-4f5c-a5fc-3c01ac43dd0f'],
    }),
  latency: z
    .number()
    .meta({
      description: 'Latency added by making this request via Unified Api.',
      examples: [27.620695999999953],
    }),
  operation: z
    .strictObject({
      id: z
        .string()
        .meta({
          description: 'The OpenApi Operation Id associated with the request',
          examples: ['connectionsAll'],
        }),
      name: z
        .string()
        .meta({
          description: 'The OpenApi Operation name associated with the request',
          examples: ['Get All Connections'],
        }),
    })
    .meta({ description: 'The request as defined in OpenApi Spec.' }),
  parent_id: z
    .string()
    .nullable()
    .meta({
      description: "When request is a child request, this UUID indicates it's parent request.",
      examples: ['0b5f7480-5550-4f5c-a5fc-3c01ac43dd0f'],
    }),
  path: z
    .string()
    .meta({
      description: 'The path component of the URI the request was made to.',
      examples: ['/vault/connections'],
    }),
  sandbox: z
    .boolean()
    .meta({
      description:
        'Indicates whether the request was made using Apidecks sandbox credentials or not.',
      examples: [false],
    }),
  service: z
    .strictObject({
      id: z
        .string()
        .meta({ description: 'Apideck service provider id.', examples: ['apideck-vault'] }),
      name: z
        .string()
        .meta({ description: 'Apideck service provider name.', examples: ['Apideck Vault'] }),
    })
    .meta({ description: 'Apideck service provider associated with request.' }),
  source_ip: z
    .string()
    .nullable()
    .meta({
      description: 'The IP address of the source of the request.',
      examples: ['94.227.131.238'],
    })
    .exactOptional(),
  status_code: z
    .int()
    .meta({ description: 'HTTP Status code that was returned.', examples: [200] }),
  success: z
    .boolean()
    .meta({ description: 'Whether or not the request was successful.', examples: [true] }),
  timestamp: z
    .string()
    .meta({
      description: 'ISO Date and time when the request was made.',
      examples: ['2021-07-12T14:26:17.420Z'],
    }),
  unified_api: z
    .enum([
      'crm',
      'lead',
      'proxy',
      'vault',
      'accounting',
      'hris',
      'ats',
      'ecommerce',
      'issue-tracking',
      'pos',
      'file-storage',
      'sms',
    ])
    .meta({ description: 'Which Unified Api request was made to.', examples: ['vault'] }),
})

export type Log = z.infer<typeof LogSchema>

export const GetLogsResponseSchema = z.object({
  data: z.array(LogSchema),
  links: LinksSchema.exactOptional(),
  meta: MetaSchema.exactOptional(),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetLogsResponse = z.infer<typeof GetLogsResponseSchema>

export const LogsFilterSchema = z.object({
  connector_id: z
    .string()
    .nullable()
    .meta({ examples: ['crm+salesforce'] })
    .exactOptional(),
  exclude_unified_apis: z
    .string()
    .nullable()
    .meta({ examples: ['vault,proxy'] })
    .exactOptional(),
  status_code: z
    .number()
    .nullable()
    .meta({ examples: [201] })
    .exactOptional(),
})

export type LogsFilter = z.infer<typeof LogsFilterSchema>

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

export const ProxyRequestSchema = z
  .object({})
  .meta({
    examples: [
      {
        account_sid: 'ACXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX',
        api_version: '2010-04-01',
        body: 'This is the ship that made the Kessel Run in fourteen parsecs?',
        date_created: 'Thu, 30 Jul 2015 20:12:31 +0000',
        date_sent: 'Thu, 30 Jul 2015 20:12:33 +0000',
        date_updated: 'Thu, 30 Jul 2015 20:12:33 +0000',
        direction: 'outbound-api',
        from: '+15017122661',
        messaging_service_sid: 'MGXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX',
        num_media: '0',
        num_segments: '1',
        sid: 'SMXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX',
        status: 'sent',
        subresource_uris: {
          media:
            '/2010-04-01/Accounts/ACXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX/Messages/SMXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX/Media.json',
        },
        to: '+15558675310',
        uri: '/2010-04-01/Accounts/ACXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX/Messages/SMXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX.json',
      },
    ],
  })

export type ProxyRequest = z.infer<typeof ProxyRequestSchema>

export const SessionSchema = z.strictObject({
  consumer_metadata: ConsumerMetadataSchema.exactOptional(),
  custom_consumer_settings: z
    .any()
    .meta({
      description: 'Custom consumer settings that are passed as part of the session.',
      examples: [
        {
          feature_flag_1: true,
          tax_rates: [
            { id: '6', label: '6%' },
            { id: '21', label: '21%' },
          ],
        },
      ],
    })
    .exactOptional(),
  redirect_uri: z
    .string()
    .meta({
      description: 'The URL to redirect the user to after the session has been configured.',
      examples: ['https://mysaas.com/dashboard'],
    })
    .exactOptional(),
  settings: z
    .strictObject({
      allow_actions: z
        .array(z.enum(['delete', 'disconnect', 'reauthorize', 'disable']))
        .meta({
          description:
            'Hide actions from your users in [Vault](/apis/vault/reference#section/Get-Started). Actions in `allow_actions` will be shown on a connection in Vault.\nAvailable actions are: `delete`, `disconnect`, `reauthorize` and `disable`.\nEmpty array will hide all actions. By default all actions are visible.',
        })
        .exactOptional(),
      auto_redirect: z
        .boolean()
        .default(false)
        .meta({
          description:
            'Automatically redirect to redirect uri after the connection has been configured as callable. Defaults to `false`.',
        })
        .exactOptional(),
      hide_guides: z
        .boolean()
        .default(false)
        .meta({
          description:
            'Hide Apideck connection guides in [Vault](/apis/vault/reference#section/Get-Started). Defaults to `false`.',
        })
        .exactOptional(),
      hide_resource_settings: z
        .boolean()
        .default(false)
        .meta({
          description:
            'A boolean that controls the display of the configurable resources for an integration. When set to true, the resource configuration options will be hidden and not shown to the user. When set to false, the resource configuration options will be displayed to the user.',
        })
        .exactOptional(),
      isolation_mode: z
        .boolean()
        .default(false)
        .meta({
          description:
            'Configure [Vault](/apis/vault/reference#section/Get-Started) to run in isolation mode, meaning it only shows the connection settings and hides the navigation items.',
        })
        .exactOptional(),
      sandbox_mode: z
        .boolean()
        .default(false)
        .meta({
          description:
            'Configure [Vault](/apis/vault/reference#section/Get-Started) to show a banner informing the logged in user is in a test environment.',
        })
        .exactOptional(),
      session_length: z
        .string()
        .default('1h')
        .meta({
          description: 'The duration of time the session is valid for (maximum 1 week).',
          examples: ['30m'],
        })
        .exactOptional(),
      show_logs: z
        .boolean()
        .default(true)
        .meta({
          description:
            'Configure [Vault](/apis/vault/reference#section/Get-Started) to show the logs page. Defaults to `true`.',
        })
        .exactOptional(),
      show_sidebar: z
        .boolean()
        .default(true)
        .meta({
          description:
            'Configure [Vault](/apis/vault/reference#section/Get-Started) to show the sidebar. Defaults to `true`.',
        })
        .exactOptional(),
      show_suggestions: z
        .boolean()
        .default(false)
        .meta({
          description:
            'Configure [Vault](/apis/vault/reference#section/Get-Started) to show the suggestions page. Defaults to `false`.',
        })
        .exactOptional(),
      unified_apis: z
        .array(UnifiedApiIdSchema)
        .meta({
          description:
            'Provide the IDs of the Unified APIs you want to be visible. Leaving it empty or omitting this field will show all Unified APIs.',
        })
        .exactOptional(),
    })
    .meta({ description: 'Settings to change the way the Vault is displayed.' })
    .exactOptional(),
  theme: z
    .object({
      favicon: z
        .string()
        .meta({
          description: 'The URL to the favicon to use for Vault.',
          examples: ['https://res.cloudinary.com/apideck/icons/intercom'],
        })
        .exactOptional(),
      logo: z
        .string()
        .meta({
          description: 'The URL to the logo to use for Vault.',
          examples: ['https://res.cloudinary.com/apideck/icons/intercom'],
        })
        .exactOptional(),
      primary_color: z
        .string()
        .meta({ description: 'The primary color to use for Vault.', examples: ['#286efa'] })
        .exactOptional(),
      privacy_url: z
        .string()
        .meta({
          description: 'The URL to the privacy policy that will be shown in the sidebar.',
          examples: ['https://compliance.apideck.com/privacy-policy'],
        })
        .exactOptional(),
      sidepanel_background_color: z
        .string()
        .meta({
          description: 'The background color to use for the sidebar.',
          examples: ['#286efa'],
        })
        .exactOptional(),
      sidepanel_text_color: z
        .string()
        .meta({ description: 'The text color to use for the sidebar.', examples: ['#FFFFFF'] })
        .exactOptional(),
      terms_url: z
        .string()
        .meta({
          description: 'The URL to the terms and conditions that will be shown in the sidebar.',
          examples: ['https://www.termsfeed.com/terms-conditions/957c85c1b089ae9e3219c83eff65377e'],
        })
        .exactOptional(),
      vault_name: z
        .string()
        .meta({
          description: 'The name that will be shown in the sidebar.',
          examples: ['Intercom'],
        })
        .exactOptional(),
    })
    .meta({ description: 'Theming options to change the look and feel of Vault.' })
    .exactOptional(),
})

export type Session = z.infer<typeof SessionSchema>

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

export const UpdateConnectionResponseSchema = z.object({
  data: ConnectionSchema,
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type UpdateConnectionResponse = z.infer<typeof UpdateConnectionResponseSchema>

export const UpdateConsumerRequestSchema = z.strictObject({
  metadata: ConsumerMetadataSchema.exactOptional(),
})

export type UpdateConsumerRequest = z.infer<typeof UpdateConsumerRequestSchema>

export const UpdateConsumerResponseSchema = z.object({
  data: ConsumerSchema,
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type UpdateConsumerResponse = z.infer<typeof UpdateConsumerResponseSchema>

export const ApiParamsSchema = z.string()
export const ApplicationIdParamsSchema = z.string()
export const CodeParamsSchema = z.string()
export const ConfiguredParamsSchema = z.stringbool()
export const ConsumerIdParamsSchema = z.string()
export const CursorParamsSchema = z.string().nullable()
export const EndDatetimeParamsSchema = z.string()
export const FilterParamsSchema = LogsFilterSchema
export const IdParamsSchema = z.string()
export const LimitParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int().min(1).max(200),
  )
  .default(20)
export const RawParamsSchema = z.stringbool().default(false)
export const RedirectUriParamsSchema = z.string()
export const ResourceParamsSchema = z.string()
export const ScopeParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(' ')
  },
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.string()),
  ),
)
export const ServiceIdParamsSchema = z.string()
export const StartDatetimeParamsSchema = z.string()
export const StateParamsSchema = z.string()
export const UnifiedApiParamsSchema = z.string()
export const XApideckAppIdParamsSchema = z.string()
export const XApideckConsumerIdParamsSchema = z.string()
export const XApideckDownstreamAuthorizationParamsSchema = z.string()
export const XApideckDownstreamMethodParamsSchema = z.string()
export const XApideckDownstreamUrlParamsSchema = z.string()
export const XApideckServiceIdParamsSchema = z.string()

export const ApiKeySecurityScheme = {
  description:
    'To use API you have to sign up and get your own API key. Unify API accounts have sandbox mode and live mode API keys. \nTo change modes just use the appropriate key to get a live or test object. You can find your API keys on the unify settings of your Apideck app.\nYour Apideck application_id can also be found on the same page.\n\nAuthenticate your API requests by including your test or live secret API key in the request header. \n\n- Bearer authorization header: `Authorization: Bearer <your-apideck-api-key>`\n- Application id header: `x-apideck-app-id: <your-apideck-app-id>`\n\nYou should use the public keys on the SDKs and the secret keys to authenticate API requests.\n\n**Do not share or include your secret API keys on client side code.** Your API keys carry significant privileges. Please ensure to keep them 100% secure and be sure to not share your secret API keys in areas that are publicly accessible like GitHub.\n\nLearn how to set the Authorization header inside Postman https://learning.postman.com/docs/postman/sending-api-requests/authorization/#api-key\n\nGo to Unify to grab your API KEY https://app.apideck.com/unify/api-keys\n',
  in: 'header',
  name: 'Authorization',
  type: 'apiKey',
}
export const ApplicationIdSecurityScheme = {
  description: 'The ID of your Unify application',
  in: 'header',
  name: 'x-apideck-app-id',
  type: 'apiKey',
}

export const BadRequestResponseResponse = {
  content: { 'application/json': { schema: BadRequestResponseSchema } },
  description: 'Bad Request',
}
export const ConsumerRequestCountsInDateRangeResponseResponse = {
  content: { 'application/json': { schema: ConsumerRequestCountsInDateRangeResponseSchema } },
  description: 'Consumers Request Counts within Date Range',
}
export const CreateConnectionResponseResponse = {
  content: { 'application/json': { schema: CreateConnectionResponseSchema } },
  description: 'Connection created',
}
export const CreateConsumerResponseResponse = {
  content: { 'application/json': { schema: CreateConsumerResponseSchema } },
  description: 'Consumer created',
}
export const CreateSessionResponseResponse = {
  content: { 'application/json': { schema: CreateSessionResponseSchema } },
  description: 'Session created',
}
export const CreatedResponse = {
  content: { 'application/json': { example: {}, schema: {} } },
  description: 'Resource created',
}
export const DeleteConsumerResponseResponse = {
  content: { 'application/json': { schema: DeleteConsumerResponseSchema } },
  description: 'Consumer deleted',
}
export const DeletedResponse = {
  content: { 'application/json': { example: {}, schema: {} } },
  description: 'Resource successfully deleted',
}
export const GetConnectionResponseResponse = {
  content: { 'application/json': { schema: GetConnectionResponseSchema } },
  description: 'Connection',
}
export const GetConnectionsResponseResponse = {
  content: { 'application/json': { schema: GetConnectionsResponseSchema } },
  description: 'Connections',
}
export const GetConsumerResponseResponse = {
  content: { 'application/json': { schema: GetConsumerResponseSchema } },
  description: 'Consumer',
}
export const GetConsumersResponseResponse = {
  content: { 'application/json': { schema: GetConsumersResponseSchema } },
  description: 'Consumers',
}
export const GetLogsResponseResponse = {
  content: { 'application/json': { schema: GetLogsResponseSchema } },
  description: 'Logs',
}
export const NoContentResponse = {
  content: { 'application/json': { example: {}, schema: {} } },
  description: 'No content',
}
export const NotFoundResponseResponse = {
  content: { 'application/json': { schema: NotFoundResponseSchema } },
  description: 'The specified resource was not found',
}
export const NotImplementedResponseResponse = {
  content: { 'application/json': { schema: NotImplementedResponseSchema } },
  description: 'Not Implemented',
}
export const OkResponse = {
  content: { 'application/json': { example: {}, schema: {} } },
  description: 'Ok',
}
export const PaymentRequiredResponseResponse = {
  content: { 'application/json': { schema: PaymentRequiredResponseSchema } },
  description: 'Payment Required',
}
export const ProxyErrorResponse = {
  content: { 'application/json': { schema: {} } },
  description: 'Proxy error',
  headers: {
    'x-apideck-downstream-error': {
      schema: z
        .boolean()
        .meta({
          description: 'Indicates if the error returned in the body is from the downstream',
        }),
    },
  },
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
export const UpdateConnectionResponseResponse = {
  content: { 'application/json': { schema: UpdateConnectionResponseSchema } },
  description: 'Connection updated',
}
export const UpdateConsumerResponseResponse = {
  content: { 'application/json': { schema: UpdateConsumerResponseSchema } },
  description: 'Consumer updated',
}
export const UpdatedResponse = {
  content: { 'application/json': { example: {}, schema: {} } },
  description: 'Resource updated',
}

export const getVaultAuthorizeServiceIdApplicationIdHandler = defineHandler({
  param: z.object({ service_id: z.string(), application_id: z.string() }),
  query: z.object({
    state: z.string(),
    redirect_uri: z.string(),
    scope: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
})

export const getVaultCallbackHandler = defineHandler({
  query: z.object({ state: z.string(), code: z.string() }),
})

export const getVaultConnectionsHandler = defineHandler({
  query: z.object({ api: z.string().exactOptional(), configured: z.stringbool().exactOptional() }),
  header: z.object({ 'x-apideck-consumer-id': z.string(), 'x-apideck-app-id': z.string() }),
  response: GetConnectionsResponseSchema,
})

export const getVaultConnectionsUnifiedApiServiceIdHandler = defineHandler({
  param: z.object({ service_id: z.string(), unified_api: z.string() }),
  header: z.object({ 'x-apideck-consumer-id': z.string(), 'x-apideck-app-id': z.string() }),
  response: GetConnectionResponseSchema,
})

export const postVaultConnectionsUnifiedApiServiceIdHandler = defineHandler({
  param: z.object({ service_id: z.string(), unified_api: z.string() }),
  header: z.object({ 'x-apideck-consumer-id': z.string(), 'x-apideck-app-id': z.string() }),
  json: ConnectionSchema,
  response: CreateConnectionResponseSchema,
})

export const deleteVaultConnectionsUnifiedApiServiceIdHandler = defineHandler({
  param: z.object({ service_id: z.string(), unified_api: z.string() }),
  header: z.object({ 'x-apideck-consumer-id': z.string(), 'x-apideck-app-id': z.string() }),
})

export const patchVaultConnectionsUnifiedApiServiceIdHandler = defineHandler({
  param: z.object({ service_id: z.string(), unified_api: z.string() }),
  header: z.object({ 'x-apideck-consumer-id': z.string(), 'x-apideck-app-id': z.string() }),
  json: ConnectionSchema,
  response: UpdateConnectionResponseSchema,
})

export const postVaultConnectionsUnifiedApiServiceIdImportHandler = defineHandler({
  param: z.object({ service_id: z.string(), unified_api: z.string() }),
  header: z.object({ 'x-apideck-consumer-id': z.string(), 'x-apideck-app-id': z.string() }),
  json: ConnectionImportDataSchema,
  response: CreateConnectionResponseSchema,
})

export const postVaultConnectionsUnifiedApiServiceIdTokenHandler = defineHandler({
  param: z.object({ service_id: z.string(), unified_api: z.string() }),
  header: z.object({ 'x-apideck-consumer-id': z.string(), 'x-apideck-app-id': z.string() }),
  json: z.strictObject({}),
  response: GetConnectionResponseSchema,
})

export const getVaultConnectionsUnifiedApiServiceIdResourceConfigHandler = defineHandler({
  param: z.object({ unified_api: z.string(), service_id: z.string(), resource: z.string() }),
  header: z.object({ 'x-apideck-consumer-id': z.string(), 'x-apideck-app-id': z.string() }),
  response: GetConnectionResponseSchema,
})

export const patchVaultConnectionsUnifiedApiServiceIdResourceConfigHandler = defineHandler({
  param: z.object({ service_id: z.string(), unified_api: z.string(), resource: z.string() }),
  header: z.object({ 'x-apideck-consumer-id': z.string(), 'x-apideck-app-id': z.string() }),
  json: ConnectionSchema,
  response: UpdateConnectionResponseSchema,
})

export const getVaultConsumersHandler = defineHandler({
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
  response: GetConsumersResponseSchema,
})

export const postVaultConsumersHandler = defineHandler({
  header: z.object({ 'x-apideck-app-id': z.string() }),
  json: ConsumerSchema,
  response: CreateConsumerResponseSchema,
})

export const getVaultConsumersConsumerIdHandler = defineHandler({
  param: z.object({ consumer_id: z.string() }),
  header: z.object({ 'x-apideck-app-id': z.string() }),
  response: GetConsumerResponseSchema,
})

export const deleteVaultConsumersConsumerIdHandler = defineHandler({
  param: z.object({ consumer_id: z.string() }),
  header: z.object({ 'x-apideck-app-id': z.string() }),
  response: DeleteConsumerResponseSchema,
})

export const patchVaultConsumersConsumerIdHandler = defineHandler({
  param: z.object({ consumer_id: z.string() }),
  header: z.object({ 'x-apideck-app-id': z.string() }),
  json: UpdateConsumerRequestSchema,
  response: UpdateConsumerResponseSchema,
})

export const getVaultConsumersConsumerIdStatsHandler = defineHandler({
  param: z.object({ consumer_id: z.string() }),
  query: z.object({ start_datetime: z.string(), end_datetime: z.string() }),
  header: z.object({ 'x-apideck-app-id': z.string() }),
  response: ConsumerRequestCountsInDateRangeResponseSchema,
})

export const getVaultLogsHandler = defineHandler({
  query: z.object({
    filter: z
      .object({
        connector_id: z
          .string()
          .nullable()
          .meta({ examples: ['crm+salesforce'] })
          .exactOptional(),
        exclude_unified_apis: z
          .string()
          .nullable()
          .meta({ examples: ['vault,proxy'] })
          .exactOptional(),
        status_code: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .nullable()
              .meta({ examples: [201] }),
          )
          .exactOptional(),
      })
      .exactOptional(),
    cursor: z.string().nullable().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(200),
      )
      .default(20)
      .exactOptional(),
  }),
  header: z.object({ 'x-apideck-app-id': z.string(), 'x-apideck-consumer-id': z.string() }),
  response: GetLogsResponseSchema,
})

export const getVaultRevokeServiceIdApplicationIdHandler = defineHandler({
  param: z.object({ service_id: z.string(), application_id: z.string() }),
  query: z.object({ state: z.string(), redirect_uri: z.string() }),
})

export const postVaultSessionsHandler = defineHandler({
  header: z.object({ 'x-apideck-consumer-id': z.string(), 'x-apideck-app-id': z.string() }),
  json: SessionSchema,
  response: CreateSessionResponseSchema,
})
