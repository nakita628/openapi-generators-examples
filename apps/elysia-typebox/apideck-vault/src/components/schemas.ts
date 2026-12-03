import { t } from 'elysia'

export const ApplicationIdSchema = t.String({
  example: 'dSBdXd2H6Mqwfg0atXHXYcysLJE9qyn1VwBtXHX',
  description: 'ID of your Apideck Application',
})

export const AuthTypeSchema = t.UnionEnum(['oauth2', 'apiKey', 'basic', 'custom', 'none'], {
  example: 'oauth2',
  description: 'Type of authorization used by the connector',
  readOnly: true,
  default: undefined,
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

export const SimpleFormFieldOptionSchema = t.Object({
  label: t.Optional(t.String({ example: 'General Channel' })),
  value: t.Optional(
    t.Union([
      t.String({ example: 'general' }),
      t.Integer({ maximum: 9007199254740991, example: 123 }),
      t.Number({ example: 12.5 }),
      t.Boolean({ example: true }),
      t.Array(t.Union([t.String(), t.Integer({ maximum: 9007199254740991 }), t.Number()]), {
        example: ['team', 'general'],
      }),
    ]),
  ),
})

export const FormFieldOptionGroupSchema = t.Object({
  id: t.Optional(t.String({ example: '1234' })),
  label: t.Optional(t.String({ example: 'General Channel' })),
  options: t.Optional(t.Array(SimpleFormFieldOptionSchema)),
})

export const FormFieldOptionSchema = t.Union([
  SimpleFormFieldOptionSchema,
  FormFieldOptionGroupSchema,
])

export const FormFieldSchema = t.Object({
  allow_custom_values: t.Optional(
    t.Boolean({
      example: false,
      title: 'Allow custom values',
      description:
        'Only applicable to select fields. Allow the user to add a custom value though the option select if the desired value is not in the option select list.',
      default: false,
    }),
  ),
  custom_field: t.Optional(t.Boolean({ example: false })),
  description: t.Optional(
    t.Union([
      t.String({
        example: 'Slack channel to push notification to',
        description: 'The description of the form field',
      }),
      t.Null(),
    ]),
  ),
  disabled: t.Optional(
    t.Union([
      t.Boolean({
        example: false,
        description: 'Indicates if the form field is displayed in a “read-only” mode.',
      }),
      t.Null(),
    ]),
  ),
  hidden: t.Optional(
    t.Union([
      t.Boolean({
        example: false,
        description:
          'Indicates if the form field is not displayed but the value that is being stored on the connection.',
      }),
      t.Null(),
    ]),
  ),
  id: t.Optional(
    t.String({ example: 'channel', description: 'The unique identifier of the form field.' }),
  ),
  label: t.Optional(t.String({ example: 'Channel', description: 'The label of the field' })),
  options: t.Optional(
    t.Array(FormFieldOptionSchema, { example: [{ label: 'General Channel', value: 'general' }] }),
  ),
  placeholder: t.Optional(
    t.Union([
      t.String({ example: 'Select a channel', description: 'The placeholder for the form field' }),
      t.Null(),
    ]),
  ),
  prefix: t.Optional(
    t.Union([
      t.String({
        example: 'https://',
        description: 'Prefix to display in front of the form field.',
      }),
      t.Null(),
    ]),
  ),
  required: t.Optional(
    t.Boolean({
      example: true,
      description:
        'Indicates if the form field is required, which means it must be filled in before the form can be submitted',
    }),
  ),
  sensitive: t.Optional(
    t.Union([
      t.Boolean({
        example: false,
        description:
          'Indicates if the form field contains sensitive data, which will display the value as a masked input.',
      }),
      t.Null(),
    ]),
  ),
  suffix: t.Optional(
    t.Union([
      t.String({
        example: '.shopify.com',
        description: 'Suffix to display next to the form field.',
      }),
      t.Null(),
    ]),
  ),
  type: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { example: 'select', default: undefined },
    ),
  ),
})

export const IntegrationStateSchema = t.UnionEnum(
  ['disabled', 'needs_configuration', 'configured'],
  {
    example: 'configured',
    description: 'The current state of the Integration.',
    readOnly: true,
    default: undefined,
  },
)

export const OAuthGrantTypeSchema = t.UnionEnum(
  ['authorization_code', 'client_credentials', 'password'],
  {
    example: 'authorization_code',
    description:
      'OAuth grant type used by the connector. More info: https://oauth.net/2/grant-types',
    readOnly: true,
    default: undefined,
  },
)

export const ConnectionStateSchema = t.UnionEnum(
  ['available', 'callable', 'added', 'authorized', 'invalid'],
  {
    example: 'authorized',
    description: '[Connection state flow](#section/Connection-state)',
    readOnly: true,
    default: undefined,
  },
)

export const WebhookSubscriptionSchema = t.Object(
  {
    created_at: t.Optional(
      t.String({
        example: '2020-10-01T12:00:00.000Z',
        description: 'The date and time the webhook subscription was created downstream',
      }),
    ),
    downstream_event_types: t.Optional(
      t.Array(t.String({ example: 'contacts.CREATED', description: 'The Downstream Event Type' }), {
        description: 'The list of downstream Events this connection is subscribed to',
      }),
    ),
    downstream_id: t.Optional(
      t.String({
        example: '5f5f5f5f5f5f5f5f5f5f5f5f',
        description: 'The ID of the downstream service',
      }),
    ),
    execute_url: t.Optional(
      t.String({
        example:
          'https://unify.apideck.com/webhook/w/{lookupIdToken}/{serviceId}?e={downstreamEventType}',
        description: 'The URL the downstream is sending to when the event is triggered',
      }),
    ),
    unify_event_types: t.Optional(
      t.Array(t.String({ example: 'crm.contact.created', description: 'The Unify Event Type' }), {
        description: 'The list of Unify Events this connection is subscribed to',
      }),
    ),
  },
  { additionalProperties: false, readOnly: true },
)

export const ConnectionSchema = t.Object({
  auth_type: t.Optional(AuthTypeSchema),
  authorize_url: t.ReadonlyOptional(
    t.Union([
      t.String({
        example:
          'https://unify.apideck.com/vault/authorize/salesforce/<application-id>?state=<state>',
        description:
          "The OAuth redirect URI. Redirect your users to this URI to let them authorize your app in the connector's UI. Before you can use this URI, you must add `redirect_uri` as a query parameter. Your users will be redirected to this `redirect_uri` after they granted access to your app in the connector's UI.",
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  configurable_resources: t.ReadonlyOptional(
    t.Array(t.String(), {
      example: ['opportunities', 'companies', 'contacts', 'leads'],
      readOnly: true,
    }),
  ),
  configuration: t.Optional(
    t.Array(
      t.Object({
        defaults: t.Optional(
          t.Array(
            t.Object({
              id: t.Optional(t.String({ example: 'ProductInterest' })),
              options: t.Optional(t.Array(FormFieldOptionSchema)),
              target: t.ReadonlyOptional(
                t.UnionEnum(['custom_fields', 'resource'], {
                  example: 'custom_fields',
                  readOnly: true,
                  default: undefined,
                }),
              ),
              value: t.Optional(
                t.Union([
                  t.String({ example: 'GC5000 series' }),
                  t.Integer({ maximum: 9007199254740991, example: 10 }),
                  t.Number({ example: 10.5 }),
                  t.Boolean({ example: true }),
                  t.Array(
                    t.Union([
                      t.String({ example: 'GC6000 series' }),
                      t.Integer({ maximum: 9007199254740991, example: 10 }),
                      t.Number({ example: 10.5 }),
                    ]),
                  ),
                ]),
              ),
            }),
          ),
        ),
        resource: t.Optional(t.String({ example: 'leads' })),
      }),
    ),
  ),
  created_at: t.ReadonlyOptional(t.Number({ example: 1615563533390, readOnly: true })),
  enabled: t.Optional(
    t.Boolean({
      example: true,
      description:
        'Whether the connection is enabled or not. You can enable or disable a connection using the Update Connection API.',
    }),
  ),
  form_fields: t.ReadonlyOptional(
    t.Array(FormFieldSchema, {
      example: [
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
      description: 'The settings that are wanted to create a connection.',
      readOnly: true,
    }),
  ),
  has_guide: t.ReadonlyOptional(
    t.Boolean({
      example: true,
      description:
        'Whether the connector has a guide available in the developer docs or not (https://docs.apideck.com/connectors/{service_id}/docs/consumer+connection).',
      readOnly: true,
    }),
  ),
  icon: t.ReadonlyOptional(
    t.String({
      example:
        'https://res.cloudinary.com/apideck/image/upload/v1529456047/catalog/salesforce/icon128x128.png',
      description: 'A visual icon of the connection, that will be shown in the Vault',
      readOnly: true,
    }),
  ),
  id: t.ReadonlyOptional(
    t.String({
      example: 'crm+salesforce',
      description: 'The unique identifier of the connection.',
      readOnly: true,
    }),
  ),
  integration_state: t.Optional(IntegrationStateSchema),
  logo: t.ReadonlyOptional(
    t.String({
      example:
        'https://c1.sfdcstatic.com/content/dam/web/en_us/www/images/home/logo-salesforce-m.svg',
      description: 'The logo of the connection, that will be shown in the Vault',
      readOnly: true,
    }),
  ),
  metadata: t.Optional(
    t.Union([
      t.Object(
        {},
        {
          example: {
            account: { id: 'c01458a5-7276-41ce-bc19-639906b0450a', name: 'My Company' },
            plan: 'enterprise',
          },
          description: 'Attach your own consumer specific metadata',
        },
      ),
      t.Null(),
    ]),
  ),
  name: t.ReadonlyOptional(
    t.String({ example: 'Salesforce', description: 'The name of the connection', readOnly: true }),
  ),
  oauth_grant_type: t.Optional(OAuthGrantTypeSchema),
  resource_schema_support: t.ReadonlyOptional(
    t.Array(t.String(), { example: ['leads'], readOnly: true }),
  ),
  resource_settings_support: t.ReadonlyOptional(
    t.Array(t.String(), { example: ['leads'], readOnly: true }),
  ),
  revoke_url: t.ReadonlyOptional(
    t.Union([
      t.String({
        example: 'https://unify.apideck.com/vault/revoke/salesforce/<application-id>?state=<state>',
        description:
          "The OAuth revoke URI. Redirect your users to this URI to revoke this connection. Before you can use this URI, you must add `redirect_uri` as a query parameter. Your users will be redirected to this `redirect_uri` after they granted access to your app in the connector's UI.",
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  service_id: t.ReadonlyOptional(
    t.String({
      example: 'salesforce',
      description: 'The ID of the service this connection belongs to.',
      readOnly: true,
    }),
  ),
  settings: t.Optional(
    t.Union([
      t.Object(
        {},
        {
          example: { api_key: '12345xxxxxx', instance_url: 'https://eu28.salesforce.com' },
          description:
            'Connection settings. Values will persist to `form_fields` with corresponding id',
        },
      ),
      t.Null(),
    ]),
  ),
  settings_required_for_authorization: t.ReadonlyOptional(
    t.Array(t.String(), {
      example: ['client_id', 'client_secret'],
      description:
        'List of settings that are required to be configured on integration before authorization can occur',
      readOnly: true,
    }),
  ),
  state: t.Optional(ConnectionStateSchema),
  status: t.ReadonlyOptional(
    t.UnionEnum(['live', 'upcoming', 'requested'], {
      description: 'Status of the connection.',
      readOnly: true,
      default: undefined,
    }),
  ),
  subscriptions: t.ReadonlyOptional(t.Array(WebhookSubscriptionSchema, { readOnly: true })),
  tag_line: t.ReadonlyOptional(
    t.String({
      example:
        'CRM software solutions and enterprise cloud computing from Salesforce, the leader in customer relationship management (CRM) and PaaS. Free 30 day trial.',
      readOnly: true,
    }),
  ),
  unified_api: t.ReadonlyOptional(
    t.String({
      example: 'crm',
      description: 'The unified API category where the connection belongs to.',
      readOnly: true,
    }),
  ),
  updated_at: t.ReadonlyOptional(
    t.Union([t.Number({ example: 1616662325753, readOnly: true }), t.Null()]),
  ),
  validation_support: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
  website: t.ReadonlyOptional(
    t.String({
      example: 'https://www.salesforce.com',
      description: 'The website URL of the connection',
      readOnly: true,
    }),
  ),
})

export const ConsumerConnectionSchema = t.Object({
  auth_type: t.Optional(AuthTypeSchema),
  consumer_id: t.Optional(t.String({ example: 'test_user_id' })),
  created_at: t.Optional(t.String({ example: '2020-09-19T12:18:37.071Z' })),
  enabled: t.Optional(t.Boolean({ example: true })),
  icon: t.Optional(
    t.String({
      example:
        'https://res.cloudinary.com/apideck/image/upload/v1529456047/catalog/salesforce/icon128x128.png',
    }),
  ),
  id: t.ReadonlyOptional(t.String({ example: '1111+test_user_id', readOnly: true })),
  logo: t.Optional(
    t.String({
      example:
        'https://c1.sfdcstatic.com/content/dam/web/en_us/www/images/home/logo-salesforce-m.svg',
    }),
  ),
  metadata: t.Optional(
    t.Union([
      t.Object(
        {},
        {
          example: {
            account: { id: 'c01458a5-7276-41ce-bc19-639906b0450a', name: 'My Company' },
            plan: 'enterprise',
          },
          description: 'Attach your own consumer specific metadata',
        },
      ),
      t.Null(),
    ]),
  ),
  name: t.Optional(t.String({ example: 'Salesforce' })),
  service_id: t.Optional(t.String({ example: 'teamleader' })),
  settings: t.Optional(
    t.Union([
      t.Object(
        {},
        {
          example: { instance_url: 'https://eu28.salesforce.com' },
          description:
            'Connection settings. Values will persist to `form_fields` with corresponding id',
        },
      ),
      t.Null(),
    ]),
  ),
  state: t.Optional(
    t.UnionEnum(['available', 'callable', 'added', 'configured', 'authorized'], {
      example: 'authorized',
      default: undefined,
    }),
  ),
  tag_line: t.ReadonlyOptional(
    t.String({
      example:
        'CRM software solutions and enterprise cloud computing from Salesforce, the leader in customer relationship management (CRM) and PaaS. Free 30 day trial.',
      readOnly: true,
    }),
  ),
  unified_api: t.Optional(t.String({ example: 'crm' })),
  updated_at: t.Optional(t.Union([t.String({ example: '2020-09-19T12:18:37.071Z' }), t.Null()])),
  website: t.ReadonlyOptional(t.String({ example: 'https://www.salesforce.com', readOnly: true })),
})

export const VaultEventTypeSchema = t.UnionEnum(
  [
    '*',
    'vault.connection.created',
    'vault.connection.updated',
    'vault.connection.disabled',
    'vault.connection.deleted',
    'vault.connection.callable',
    'vault.connection.token_refresh.failed',
  ],
  { example: 'vault.connection.created', default: undefined },
)

export const ConnectionEventSchema = t.Object({
  entity: t.Optional(ConsumerConnectionSchema),
  entity_id: t.Optional(
    t.String({
      example: '123456ASDF',
      description: "The service provider's ID of the entity that triggered this event",
    }),
  ),
  entity_type: t.Optional(
    t.String({ example: 'Connection', description: 'The type entity that triggered this event' }),
  ),
  event_id: t.Optional(
    t.String({
      example: '9755c355-56c3-4a2f-a2da-86ff4411fccb',
      description: 'Unique reference to this request event',
    }),
  ),
  event_type: t.Optional(VaultEventTypeSchema),
  execution_attempt: t.Optional(
    t.Number({
      example: 2,
      description: 'The current count this request event has been attempted',
    }),
  ),
  occurred_at: t.Optional(
    t.String({
      example: '2021-10-01T03:14:55.419Z',
      description: 'ISO Datetime for when the original event occurred',
    }),
  ),
  service_id: t.Optional(
    t.String({ example: 'close', description: 'Service provider identifier' }),
  ),
})

export const ConnectionImportDataSchema = t.Object({
  credentials: t.Optional(
    t.Object(
      {
        access_token: t.Optional(
          t.String({
            example: '1234567890abcdefghijklmnopqrstuvwxyz',
            description: 'Access token',
          }),
        ),
        expires_in: t.Optional(
          t.Union([
            t.Integer({
              maximum: 9007199254740991,
              example: 3600,
              description:
                'The number of seconds until the token expires. If omitted the token will be queued for refresh.',
            }),
            t.Null(),
          ]),
        ),
        issued_at: t.Optional(
          t.Union([
            t.Date({
              example: '2020-01-01T00:00:00Z',
              description:
                'The datetime at which the token was issued. If omitted the token will be queued for refresh.',
            }),
            t.Null(),
          ]),
        ),
        refresh_token: t.String({
          example: '1234567890abcdefghijklmnopqrstuvwxyz',
          description: 'The refresh token can be used to obtain a new access token.',
        }),
      },
      {
        additionalProperties: false,
        example: {
          access_token:
            'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c',
          refresh_token:
            'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.cThIIoDvwdueQB468K5xDc5633seEFoqwxjF_xSJyQQ',
        },
      },
    ),
  ),
  metadata: t.Optional(
    t.Union([
      t.Object(
        {},
        {
          example: {
            account: { id: 'c01458a5-7276-41ce-bc19-639906b0450a', name: 'My Company' },
            plan: 'enterprise',
          },
          description: 'Attach your own consumer specific metadata',
        },
      ),
      t.Null(),
    ]),
  ),
  settings: t.Optional(
    t.Union([
      t.Object(
        {},
        {
          example: { instance_url: 'https://eu28.salesforce.com' },
          description:
            'Connection settings. Values will persist to `form_fields` with corresponding id',
        },
      ),
      t.Null(),
    ]),
  ),
})

export const ConnectionMetadataSchema = t.Object({
  id: t.Optional(t.String()),
  name: t.Optional(t.String()),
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

export const ConnectionWebhookSchema = t.Object(
  {
    created_at: t.ReadonlyOptional(
      t.Date({
        example: '2020-09-30T07:43:32.000Z',
        title: 'Created at (timestamp)',
        description: 'The date and time when the object was created.',
        readOnly: true,
      }),
    ),
    delivery_url: t.String({
      format: 'uri',
      pattern: '^(https?)://',
      example: 'https://example.com/my/webhook/endpoint',
      description: 'The delivery url of the webhook endpoint.',
    }),
    description: t.Optional(
      t.Union([
        t.String({
          example: 'A description',
          title: 'Description',
          description: 'A description of the object.',
        }),
        t.Null(),
      ]),
    ),
    disabled_reason: t.Optional(
      t.UnionEnum(['none', 'retry_limit', 'usage_limit'], {
        example: 'retry_limit',
        description:
          "Indicates if the webhook has has been disabled as it reached its retry limit or if account is over the usage allocated by it's plan.",
        default: undefined,
      }),
    ),
    events: t.Array(
      t.UnionEnum(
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
      ),
      {
        example: ['vault.connection.created', 'vault.connection.updated'],
        title: 'Subscribed events',
        description:
          'The list of subscribed events for this webhook. [`*`] indicates that all events are enabled.',
      },
    ),
    execute_base_url: t.Readonly(
      t.String({
        format: 'uri',
        pattern: '^(https?)://',
        example: 'https://unify.apideck.com/webhook/webhooks/1234/execute',
        description:
          'The Unify Base URL events from connectors will be sent to after service id is appended.',
        readOnly: true,
      }),
    ),
    id: t.ReadonlyOptional(t.String({ example: '1234', readOnly: true })),
    status: t.UnionEnum(['enabled', 'disabled'], {
      example: 'enabled',
      description: 'The status of the webhook.',
      default: undefined,
    }),
    unified_api: UnifiedApiIdSchema,
    updated_at: t.ReadonlyOptional(
      t.Union([
        t.Date({
          example: '2020-09-30T07:43:32.000Z',
          title: 'Updated at (timestamp)',
          description: 'The date and time when the object was last updated.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const ConsumerIdSchema = t.String({
  example: 'test_consumer_id',
  description:
    "Unique consumer identifier. You can freely choose a consumer ID yourself. Most of the time, this is an ID of your internal data model that represents a user or account in your system (for example account:12345). If the consumer doesn't exist yet, Vault will upsert a consumer based on your ID.",
})

export const ConsumerMetadataSchema = t.Object(
  {
    account_name: t.Optional(
      t.String({
        example: 'SpaceX',
        title: 'Account name',
        description: 'The name of the account as shown in the sidebar.',
      }),
    ),
    email: t.Optional(
      t.String({
        example: 'elon@musk.com',
        title: 'Email',
        description: 'The email of the user as shown in the sidebar.',
      }),
    ),
    image: t.Optional(
      t.String({
        example: 'https://www.spacex.com/static/images/share.jpg',
        title: 'Image',
        description: 'The avatar of the user in the sidebar. Must be a valid URL',
      }),
    ),
    user_name: t.Optional(
      t.String({
        example: 'Elon Musk',
        title: 'User name',
        description: 'The name of the user as shown in the sidebar.',
      }),
    ),
  },
  {
    description:
      'The metadata of the consumer. This is used to display the consumer in the sidebar. This is optional, but recommended.',
  },
)

export const RequestCountAllocationSchema = t.Object(
  {
    proxy: t.Optional(t.Number({ example: 10 })),
    unify: t.Optional(t.Number({ example: 100 })),
    vault: t.Optional(t.Number({ example: 21 })),
  },
  { readOnly: true },
)

export const ConsumerSchema = t.Object({
  aggregated_request_count: t.ReadonlyOptional(t.Number({ example: 101, readOnly: true })),
  application_id: t.ReadonlyOptional(
    t.String({
      example: 'dSBdXd2H6Mqwfg0atXHXYcysLJE9qyn1VwBtXHX',
      description: 'ID of your Apideck Application',
      readOnly: true,
    }),
  ),
  connections: t.ReadonlyOptional(t.Array(ConsumerConnectionSchema, { readOnly: true })),
  consumer_id: ConsumerIdSchema,
  created: t.ReadonlyOptional(t.String({ example: '2021-05-07T12:55:42.242Z', readOnly: true })),
  metadata: t.Optional(ConsumerMetadataSchema),
  modified: t.ReadonlyOptional(t.String({ example: '2021-05-07T12:55:42.242Z', readOnly: true })),
  request_count_updated: t.ReadonlyOptional(
    t.String({ example: '2021-05-07T12:55:42.242Z', readOnly: true }),
  ),
  request_counts: t.Optional(RequestCountAllocationSchema),
  services: t.ReadonlyOptional(
    t.Array(t.String({ example: 'salesforce' }), {
      example: ['salesforce', 'stripe'],
      readOnly: true,
    }),
  ),
})

export const ConsumerRequestCountsInDateRangeResponseSchema = t.Object({
  data: t.Object({
    aggregated_request_count: t.Optional(t.Number({ example: 40 })),
    application_id: t.Optional(t.String({ example: '1111' })),
    consumer_id: t.Optional(t.String({ example: 'test_user_id' })),
    end_datetime: t.Optional(t.String({ example: '2021-05-10T12:00:00.000Z' })),
    request_counts: t.Optional(RequestCountAllocationSchema),
    start_datetime: t.Optional(t.String({ example: '2021-05-01T12:00:00.000Z' })),
  }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const CreateConnectionResponseSchema = t.Object({
  data: ConnectionSchema,
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 201,
    description: 'HTTP Response Status Code',
  }),
})

export const CreateConsumerResponseSchema = t.Object({
  data: ConsumerSchema,
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const CreateSessionResponseSchema = t.Object(
  {
    data: t.Object(
      {
        session_token: t.Readonly(
          t.String({
            example:
              'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJjb25zdW1lcl9pZCI6InRlc3RfdXNlcl9pZCIsImFwcGxpY2F0aW9uX2lkIj',
            readOnly: true,
          }),
        ),
        session_uri: t.Readonly(
          t.String({
            example:
              'http://vault.apideck.com/session/eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJjb25zdW1lcl9pZCI6InRlc3RfdXNlcl9pZCIsImFwcGxpY2F0aW9uX2lkIj',
            readOnly: true,
          }),
        ),
      },
      { additionalProperties: false },
    ),
    status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
    status_code: t.Integer({
      maximum: 9007199254740991,
      example: 200,
      description: 'HTTP Response Status Code',
    }),
  },
  { additionalProperties: false },
)

export const DeleteConsumerResponseSchema = t.Object({
  data: t.Object({ consumer_id: t.Optional(ConsumerIdSchema) }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const GetConnectionResponseSchema = t.Object({
  data: ConnectionSchema,
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const GetConnectionsResponseSchema = t.Object({
  data: t.Array(ConnectionSchema),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const GetConsumerResponseSchema = t.Object({
  data: ConsumerSchema,
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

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

export const GetConsumersResponseSchema = t.Object({
  data: t.Array(
    t.Object({
      aggregated_request_count: t.Optional(t.Number({ example: 101 })),
      application_id: t.Optional(t.String({ example: '1111' })),
      consumer_id: t.Optional(t.String({ example: 'test_consumer_id' })),
      created: t.Optional(t.String({ example: '2021-05-07T12:55:42.242Z' })),
      metadata: t.Optional(ConsumerMetadataSchema),
      modified: t.Optional(t.String({ example: '2021-05-07T12:55:42.242Z' })),
      request_count_updated: t.Optional(t.String({ example: '2021-05-07T12:55:42.242Z' })),
      request_counts: t.Optional(RequestCountAllocationSchema),
      services: t.Optional(
        t.Array(t.String({ example: 'salesforce' }), { example: ['salesforce', 'stripe'] }),
      ),
    }),
  ),
  links: t.Optional(LinksSchema),
  meta: t.Optional(MetaSchema),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const LogSchema = t.Object(
  {
    api_style: t.String({
      example: 'REST',
      description: 'Indicates if the request was made via REST or Graphql endpoint.',
    }),
    base_url: t.String({
      example: 'unify.apideck.com',
      description: 'The Apideck base URL the request was made to.',
    }),
    child_request: t.Boolean({
      example: false,
      description: 'Indicates whether or not this is a child or parent request.',
    }),
    consumer_id: t.String({
      example: 'test-consumer',
      description: 'The consumer Id associated with the request.',
    }),
    duration: t.Number({
      example: 2220.379304,
      description:
        'The entire execution time in milliseconds it took to call the Apideck service provider.',
    }),
    error_message: t.Optional(
      t.Union([
        t.String({
          example: 'Refresh token is invalid',
          description: 'If error occurred, this is brief explanation',
        }),
        t.Null(),
      ]),
    ),
    execution: t.Integer({
      maximum: 9007199254740991,
      example: 2248,
      description: 'The entire execution time in milliseconds it took to make the request.',
    }),
    has_children: t.Boolean({
      example: false,
      description:
        'When request is a parent request, this indicates if there are child requests associated.',
    }),
    http_method: t.String({ example: 'GET', description: 'HTTP Method of request.' }),
    id: t.String({
      example: '0b5f7480-5550-4f5c-a5fc-3c01ac43dd0f',
      description: 'UUID acting as Request Identifier.',
    }),
    latency: t.Number({
      example: 27.620695999999953,
      description: 'Latency added by making this request via Unified Api.',
    }),
    operation: t.Object(
      {
        id: t.String({
          example: 'connectionsAll',
          description: 'The OpenApi Operation Id associated with the request',
        }),
        name: t.String({
          example: 'Get All Connections',
          description: 'The OpenApi Operation name associated with the request',
        }),
      },
      { additionalProperties: false, description: 'The request as defined in OpenApi Spec.' },
    ),
    parent_id: t.Union([
      t.String({
        example: '0b5f7480-5550-4f5c-a5fc-3c01ac43dd0f',
        description: "When request is a child request, this UUID indicates it's parent request.",
      }),
      t.Null(),
    ]),
    path: t.String({
      example: '/vault/connections',
      description: 'The path component of the URI the request was made to.',
    }),
    sandbox: t.Boolean({
      example: false,
      description:
        'Indicates whether the request was made using Apidecks sandbox credentials or not.',
    }),
    service: t.Object(
      {
        id: t.String({ example: 'apideck-vault', description: 'Apideck service provider id.' }),
        name: t.String({ example: 'Apideck Vault', description: 'Apideck service provider name.' }),
      },
      {
        additionalProperties: false,
        description: 'Apideck service provider associated with request.',
      },
    ),
    source_ip: t.Optional(
      t.Union([
        t.String({
          example: '94.227.131.238',
          description: 'The IP address of the source of the request.',
        }),
        t.Null(),
      ]),
    ),
    status_code: t.Integer({
      maximum: 9007199254740991,
      example: 200,
      description: 'HTTP Status code that was returned.',
    }),
    success: t.Boolean({
      example: true,
      description: 'Whether or not the request was successful.',
    }),
    timestamp: t.String({
      example: '2021-07-12T14:26:17.420Z',
      description: 'ISO Date and time when the request was made.',
    }),
    unified_api: t.UnionEnum(
      [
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
      ],
      {
        example: 'vault',
        description: 'Which Unified Api request was made to.',
        default: undefined,
      },
    ),
  },
  { additionalProperties: false },
)

export const GetLogsResponseSchema = t.Object({
  data: t.Array(LogSchema),
  links: t.Optional(LinksSchema),
  meta: t.Optional(MetaSchema),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const LogsFilterSchema = t.Object({
  connector_id: t.Optional(t.Union([t.String({ example: 'crm+salesforce' }), t.Null()])),
  exclude_unified_apis: t.Optional(t.Union([t.String({ example: 'vault,proxy' }), t.Null()])),
  status_code: t.Optional(t.Union([t.Number({ example: 201 }), t.Null()])),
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

export const ProxyRequestSchema = t.Object(
  {},
  {
    example: {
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
  },
)

export const SessionSchema = t.Object(
  {
    consumer_metadata: t.Optional(ConsumerMetadataSchema),
    custom_consumer_settings: t.Optional(
      t.Object(
        {},
        {
          example: {
            feature_flag_1: true,
            tax_rates: [
              { id: '6', label: '6%' },
              { id: '21', label: '21%' },
            ],
          },
          title: 'Custom consumer settings',
          description: 'Custom consumer settings that are passed as part of the session.',
        },
      ),
    ),
    redirect_uri: t.Optional(
      t.String({
        example: 'https://mysaas.com/dashboard',
        title: 'Redirect URI',
        description: 'The URL to redirect the user to after the session has been configured.',
      }),
    ),
    settings: t.Optional(
      t.Object(
        {
          allow_actions: t.Optional(
            t.Array(
              t.UnionEnum(['delete', 'disconnect', 'reauthorize', 'disable'], {
                default: undefined,
              }),
              {
                title: 'Allow actions',
                description:
                  'Hide actions from your users in [Vault](/apis/vault/reference#section/Get-Started). Actions in `allow_actions` will be shown on a connection in Vault.\nAvailable actions are: `delete`, `disconnect`, `reauthorize` and `disable`.\nEmpty array will hide all actions. By default all actions are visible.',
              },
            ),
          ),
          auto_redirect: t.Optional(
            t.Boolean({
              title: 'Auto-redirect',
              description:
                'Automatically redirect to redirect uri after the connection has been configured as callable. Defaults to `false`.',
              default: false,
            }),
          ),
          hide_guides: t.Optional(
            t.Boolean({
              title: 'Hide guides',
              description:
                'Hide Apideck connection guides in [Vault](/apis/vault/reference#section/Get-Started). Defaults to `false`.',
              default: false,
            }),
          ),
          hide_resource_settings: t.Optional(
            t.Boolean({
              title: 'Hide resource settings',
              description:
                'A boolean that controls the display of the configurable resources for an integration. When set to true, the resource configuration options will be hidden and not shown to the user. When set to false, the resource configuration options will be displayed to the user.',
              default: false,
            }),
          ),
          isolation_mode: t.Optional(
            t.Boolean({
              title: 'Isolation mode',
              description:
                'Configure [Vault](/apis/vault/reference#section/Get-Started) to run in isolation mode, meaning it only shows the connection settings and hides the navigation items.',
              default: false,
            }),
          ),
          sandbox_mode: t.Optional(
            t.Boolean({
              title: 'Sandbox mode',
              description:
                'Configure [Vault](/apis/vault/reference#section/Get-Started) to show a banner informing the logged in user is in a test environment.',
              default: false,
            }),
          ),
          session_length: t.Optional(
            t.String({
              example: '30m',
              title: 'Session Length',
              description: 'The duration of time the session is valid for (maximum 1 week).',
              default: '1h',
            }),
          ),
          show_logs: t.Optional(
            t.Boolean({
              title: 'Show logs',
              description:
                'Configure [Vault](/apis/vault/reference#section/Get-Started) to show the logs page. Defaults to `true`.',
              default: true,
            }),
          ),
          show_sidebar: t.Optional(
            t.Boolean({
              title: 'Show sidebar',
              description:
                'Configure [Vault](/apis/vault/reference#section/Get-Started) to show the sidebar. Defaults to `true`.',
              default: true,
            }),
          ),
          show_suggestions: t.Optional(
            t.Boolean({
              title: 'Show suggestions',
              description:
                'Configure [Vault](/apis/vault/reference#section/Get-Started) to show the suggestions page. Defaults to `false`.',
              default: false,
            }),
          ),
          unified_apis: t.Optional(
            t.Array(UnifiedApiIdSchema, {
              description:
                'Provide the IDs of the Unified APIs you want to be visible. Leaving it empty or omitting this field will show all Unified APIs.',
            }),
          ),
        },
        {
          additionalProperties: false,
          description: 'Settings to change the way the Vault is displayed.',
        },
      ),
    ),
    theme: t.Optional(
      t.Object(
        {
          favicon: t.Optional(
            t.String({
              example: 'https://res.cloudinary.com/apideck/icons/intercom',
              title: 'Favicon',
              description: 'The URL to the favicon to use for Vault.',
            }),
          ),
          logo: t.Optional(
            t.String({
              example: 'https://res.cloudinary.com/apideck/icons/intercom',
              title: 'Logo',
              description: 'The URL to the logo to use for Vault.',
            }),
          ),
          primary_color: t.Optional(
            t.String({
              example: '#286efa',
              title: 'Primary color',
              description: 'The primary color to use for Vault.',
            }),
          ),
          privacy_url: t.Optional(
            t.String({
              example: 'https://compliance.apideck.com/privacy-policy',
              title: 'Privacy URL',
              description: 'The URL to the privacy policy that will be shown in the sidebar.',
            }),
          ),
          sidepanel_background_color: t.Optional(
            t.String({
              example: '#286efa',
              title: 'Sidebar background color',
              description: 'The background color to use for the sidebar.',
            }),
          ),
          sidepanel_text_color: t.Optional(
            t.String({
              example: '#FFFFFF',
              title: 'Sidebar text color',
              description: 'The text color to use for the sidebar.',
            }),
          ),
          terms_url: t.Optional(
            t.String({
              example:
                'https://www.termsfeed.com/terms-conditions/957c85c1b089ae9e3219c83eff65377e',
              title: 'Terms URL',
              description: 'The URL to the terms and conditions that will be shown in the sidebar.',
            }),
          ),
          vault_name: t.Optional(
            t.String({
              example: 'Intercom',
              title: 'Vault name',
              description: 'The name that will be shown in the sidebar.',
            }),
          ),
        },
        { description: 'Theming options to change the look and feel of Vault.' },
      ),
    ),
  },
  { additionalProperties: false },
)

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

export const UpdateConnectionResponseSchema = t.Object({
  data: ConnectionSchema,
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const UpdateConsumerRequestSchema = t.Object(
  { metadata: t.Optional(ConsumerMetadataSchema) },
  { additionalProperties: false },
)

export const UpdateConsumerResponseSchema = t.Object({
  data: ConsumerSchema,
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})
