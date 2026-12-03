import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const ApplicationIdSchema = Schema.String.annotate({
  description: 'ID of your Apideck Application',
  jsonSchemaExamples: ['dSBdXd2H6Mqwfg0atXHXYcysLJE9qyn1VwBtXHX'],
})

export type ApplicationId = Schema.Schema.Type<typeof ApplicationIdSchema>

export const AuthTypeSchema = Schema.Literals([
  'oauth2',
  'apiKey',
  'basic',
  'custom',
  'none',
]).annotate({
  description: 'Type of authorization used by the connector',
  jsonSchemaExamples: ['oauth2'],
  readOnly: true,
})

export type AuthType = Schema.Schema.Type<typeof AuthTypeSchema>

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

export type BadRequestResponse = Schema.Schema.Type<typeof BadRequestResponseSchema>

export const SimpleFormFieldOptionSchema = Schema.Struct({
  label: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['General Channel'] })),
  value: Schema.optionalKey(
    Schema.Union([
      Schema.String.annotate({ jsonSchemaExamples: ['general'] }),
      Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [123] }),
      Schema.Number.annotate({ jsonSchemaExamples: [12.5] }),
      Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
      Schema.Array(
        Schema.Union([Schema.String, Schema.Number.check(Schema.isInt()), Schema.Number]),
      ).annotate({ jsonSchemaExamples: [['team', 'general']] }),
    ]),
  ),
})

export type SimpleFormFieldOption = Schema.Schema.Type<typeof SimpleFormFieldOptionSchema>

export const FormFieldOptionGroupSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1234'] })),
  label: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['General Channel'] })),
  options: Schema.optionalKey(Schema.Array(SimpleFormFieldOptionSchema)),
})

export type FormFieldOptionGroup = Schema.Schema.Type<typeof FormFieldOptionGroupSchema>

export const FormFieldOptionSchema = Schema.Union([
  SimpleFormFieldOptionSchema,
  FormFieldOptionGroupSchema,
])

export type FormFieldOption = Schema.Schema.Type<typeof FormFieldOptionSchema>

export const FormFieldSchema = Schema.Struct({
  allow_custom_values: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Only applicable to select fields. Allow the user to add a custom value though the option select if the desired value is not in the option select list.',
    jsonSchemaExamples: [false],
  }),
  custom_field: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The description of the form field',
      jsonSchemaExamples: ['Slack channel to push notification to'],
    }),
  ),
  disabled: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Indicates if the form field is displayed in a “read-only” mode.',
      jsonSchemaExamples: [false],
    }),
  ),
  hidden: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Indicates if the form field is not displayed but the value that is being stored on the connection.',
      jsonSchemaExamples: [false],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier of the form field.',
      jsonSchemaExamples: ['channel'],
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The label of the field',
      jsonSchemaExamples: ['Channel'],
    }),
  ),
  options: Schema.optionalKey(
    Schema.Array(FormFieldOptionSchema).annotate({
      jsonSchemaExamples: [[{ label: 'General Channel', value: 'general' }]],
    }),
  ),
  placeholder: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The placeholder for the form field',
      jsonSchemaExamples: ['Select a channel'],
    }),
  ),
  prefix: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Prefix to display in front of the form field.',
      jsonSchemaExamples: ['https://'],
    }),
  ),
  required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if the form field is required, which means it must be filled in before the form can be submitted',
      jsonSchemaExamples: [true],
    }),
  ),
  sensitive: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Indicates if the form field contains sensitive data, which will display the value as a masked input.',
      jsonSchemaExamples: [false],
    }),
  ),
  suffix: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Suffix to display next to the form field.',
      jsonSchemaExamples: ['.shopify.com'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ jsonSchemaExamples: ['select'] }),
  ),
})

export type FormField = Schema.Schema.Type<typeof FormFieldSchema>

export const IntegrationStateSchema = Schema.Literals([
  'disabled',
  'needs_configuration',
  'configured',
]).annotate({
  description: 'The current state of the Integration.',
  jsonSchemaExamples: ['configured'],
  readOnly: true,
})

export type IntegrationState = Schema.Schema.Type<typeof IntegrationStateSchema>

export const OAuthGrantTypeSchema = Schema.Literals([
  'authorization_code',
  'client_credentials',
  'password',
]).annotate({
  description: 'OAuth grant type used by the connector. More info: https://oauth.net/2/grant-types',
  jsonSchemaExamples: ['authorization_code'],
  readOnly: true,
})

export type OAuthGrantType = Schema.Schema.Type<typeof OAuthGrantTypeSchema>

export const ConnectionStateSchema = Schema.Literals([
  'available',
  'callable',
  'added',
  'authorized',
  'invalid',
]).annotate({
  description: '[Connection state flow](#section/Connection-state)',
  jsonSchemaExamples: ['authorized'],
  readOnly: true,
})

export type ConnectionState = Schema.Schema.Type<typeof ConnectionStateSchema>

export const WebhookSubscriptionSchema = Schema.StructWithRest(
  Schema.Struct({
    created_at: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The date and time the webhook subscription was created downstream',
        jsonSchemaExamples: ['2020-10-01T12:00:00.000Z'],
      }),
    ),
    downstream_event_types: Schema.optionalKey(
      Schema.Array(
        Schema.String.annotate({
          description: 'The Downstream Event Type',
          jsonSchemaExamples: ['contacts.CREATED'],
        }),
      ).annotate({ description: 'The list of downstream Events this connection is subscribed to' }),
    ),
    downstream_id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The ID of the downstream service',
        jsonSchemaExamples: ['5f5f5f5f5f5f5f5f5f5f5f5f'],
      }),
    ),
    execute_url: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The URL the downstream is sending to when the event is triggered',
        jsonSchemaExamples: [
          'https://unify.apideck.com/webhook/w/{lookupIdToken}/{serviceId}?e={downstreamEventType}',
        ],
      }),
    ),
    unify_event_types: Schema.optionalKey(
      Schema.Array(
        Schema.String.annotate({
          description: 'The Unify Event Type',
          jsonSchemaExamples: ['crm.contact.created'],
        }),
      ).annotate({ description: 'The list of Unify Events this connection is subscribed to' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'created_at',
          'downstream_event_types',
          'downstream_id',
          'execute_url',
          'unify_event_types',
        ].includes(key),
      ),
    ),
  )
  .annotate({ readOnly: true })

export type WebhookSubscription = Schema.Schema.Type<typeof WebhookSubscriptionSchema>

export const ConnectionSchema = Schema.Struct({
  auth_type: Schema.optionalKey(AuthTypeSchema),
  authorize_url: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "The OAuth redirect URI. Redirect your users to this URI to let them authorize your app in the connector's UI. Before you can use this URI, you must add `redirect_uri` as a query parameter. Your users will be redirected to this `redirect_uri` after they granted access to your app in the connector's UI.",
      jsonSchemaExamples: [
        'https://unify.apideck.com/vault/authorize/salesforce/<application-id>?state=<state>',
      ],
      readOnly: true,
    }),
  ),
  configurable_resources: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      jsonSchemaExamples: [['opportunities', 'companies', 'contacts', 'leads']],
      readOnly: true,
    }),
  ),
  configuration: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        defaults: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['ProductInterest'] }),
              ),
              options: Schema.optionalKey(Schema.Array(FormFieldOptionSchema)),
              target: Schema.optionalKey(
                Schema.Literals(['custom_fields', 'resource']).annotate({
                  jsonSchemaExamples: ['custom_fields'],
                  readOnly: true,
                }),
              ),
              value: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({ jsonSchemaExamples: ['GC5000 series'] }),
                  Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [10] }),
                  Schema.Number.annotate({ jsonSchemaExamples: [10.5] }),
                  Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                  Schema.Array(
                    Schema.Union([
                      Schema.String.annotate({ jsonSchemaExamples: ['GC6000 series'] }),
                      Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [10] }),
                      Schema.Number.annotate({ jsonSchemaExamples: [10.5] }),
                    ]),
                  ),
                ]),
              ),
            }),
          ),
        ),
        resource: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['leads'] })),
      }),
    ),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.annotate({ jsonSchemaExamples: [1615563533390], readOnly: true }),
  ),
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the connection is enabled or not. You can enable or disable a connection using the Update Connection API.',
      jsonSchemaExamples: [true],
    }),
  ),
  form_fields: Schema.optionalKey(
    Schema.Array(FormFieldSchema).annotate({
      description: 'The settings that are wanted to create a connection.',
      jsonSchemaExamples: [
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
    }),
  ),
  has_guide: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the connector has a guide available in the developer docs or not (https://docs.apideck.com/connectors/{service_id}/docs/consumer+connection).',
      jsonSchemaExamples: [true],
      readOnly: true,
    }),
  ),
  icon: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A visual icon of the connection, that will be shown in the Vault',
      jsonSchemaExamples: [
        'https://res.cloudinary.com/apideck/image/upload/v1529456047/catalog/salesforce/icon128x128.png',
      ],
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier of the connection.',
      jsonSchemaExamples: ['crm+salesforce'],
      readOnly: true,
    }),
  ),
  integration_state: Schema.optionalKey(IntegrationStateSchema),
  logo: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The logo of the connection, that will be shown in the Vault',
      jsonSchemaExamples: [
        'https://c1.sfdcstatic.com/content/dam/web/en_us/www/images/home/logo-salesforce-m.svg',
      ],
      readOnly: true,
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({
      description: 'Attach your own consumer specific metadata',
      jsonSchemaExamples: [
        {
          account: { id: 'c01458a5-7276-41ce-bc19-639906b0450a', name: 'My Company' },
          plan: 'enterprise',
        },
      ],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the connection',
      jsonSchemaExamples: ['Salesforce'],
      readOnly: true,
    }),
  ),
  oauth_grant_type: Schema.optionalKey(OAuthGrantTypeSchema),
  resource_schema_support: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['leads']], readOnly: true }),
  ),
  resource_settings_support: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['leads']], readOnly: true }),
  ),
  revoke_url: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "The OAuth revoke URI. Redirect your users to this URI to revoke this connection. Before you can use this URI, you must add `redirect_uri` as a query parameter. Your users will be redirected to this `redirect_uri` after they granted access to your app in the connector's UI.",
      jsonSchemaExamples: [
        'https://unify.apideck.com/vault/revoke/salesforce/<application-id>?state=<state>',
      ],
      readOnly: true,
    }),
  ),
  service_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the service this connection belongs to.',
      jsonSchemaExamples: ['salesforce'],
      readOnly: true,
    }),
  ),
  settings: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({
      description:
        'Connection settings. Values will persist to `form_fields` with corresponding id',
      jsonSchemaExamples: [{ api_key: '12345xxxxxx', instance_url: 'https://eu28.salesforce.com' }],
    }),
  ),
  settings_required_for_authorization: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'List of settings that are required to be configured on integration before authorization can occur',
      jsonSchemaExamples: [['client_id', 'client_secret']],
      readOnly: true,
    }),
  ),
  state: Schema.optionalKey(ConnectionStateSchema),
  status: Schema.optionalKey(
    Schema.Literals(['live', 'upcoming', 'requested']).annotate({
      description: 'Status of the connection.',
      readOnly: true,
    }),
  ),
  subscriptions: Schema.optionalKey(
    Schema.Array(WebhookSubscriptionSchema).annotate({ readOnly: true }),
  ),
  tag_line: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: [
        'CRM software solutions and enterprise cloud computing from Salesforce, the leader in customer relationship management (CRM) and PaaS. Free 30 day trial.',
      ],
      readOnly: true,
    }),
  ),
  unified_api: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unified API category where the connection belongs to.',
      jsonSchemaExamples: ['crm'],
      readOnly: true,
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ jsonSchemaExamples: [1616662325753], readOnly: true }),
  ),
  validation_support: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  website: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The website URL of the connection',
      jsonSchemaExamples: ['https://www.salesforce.com'],
      readOnly: true,
    }),
  ),
})

export type Connection = Schema.Schema.Type<typeof ConnectionSchema>

export const ConsumerConnectionSchema = Schema.Struct({
  auth_type: Schema.optionalKey(AuthTypeSchema),
  consumer_id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['test_user_id'] })),
  created_at: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['2020-09-19T12:18:37.071Z'] }),
  ),
  enabled: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  icon: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: [
        'https://res.cloudinary.com/apideck/image/upload/v1529456047/catalog/salesforce/icon128x128.png',
      ],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['1111+test_user_id'], readOnly: true }),
  ),
  logo: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: [
        'https://c1.sfdcstatic.com/content/dam/web/en_us/www/images/home/logo-salesforce-m.svg',
      ],
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({
      description: 'Attach your own consumer specific metadata',
      jsonSchemaExamples: [
        {
          account: { id: 'c01458a5-7276-41ce-bc19-639906b0450a', name: 'My Company' },
          plan: 'enterprise',
        },
      ],
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Salesforce'] })),
  service_id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['teamleader'] })),
  settings: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({
      description:
        'Connection settings. Values will persist to `form_fields` with corresponding id',
      jsonSchemaExamples: [{ instance_url: 'https://eu28.salesforce.com' }],
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['available', 'callable', 'added', 'configured', 'authorized']).annotate({
      jsonSchemaExamples: ['authorized'],
    }),
  ),
  tag_line: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: [
        'CRM software solutions and enterprise cloud computing from Salesforce, the leader in customer relationship management (CRM) and PaaS. Free 30 day trial.',
      ],
      readOnly: true,
    }),
  ),
  unified_api: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['crm'] })),
  updated_at: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['2020-09-19T12:18:37.071Z'] }),
  ),
  website: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['https://www.salesforce.com'], readOnly: true }),
  ),
})

export type ConsumerConnection = Schema.Schema.Type<typeof ConsumerConnectionSchema>

export const VaultEventTypeSchema = Schema.Literals([
  '*',
  'vault.connection.created',
  'vault.connection.updated',
  'vault.connection.disabled',
  'vault.connection.deleted',
  'vault.connection.callable',
  'vault.connection.token_refresh.failed',
]).annotate({ jsonSchemaExamples: ['vault.connection.created'] })

export type VaultEventType = Schema.Schema.Type<typeof VaultEventTypeSchema>

export const ConnectionEventSchema = Schema.Struct({
  entity: Schema.optionalKey(ConsumerConnectionSchema),
  entity_id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The service provider's ID of the entity that triggered this event",
      jsonSchemaExamples: ['123456ASDF'],
    }),
  ),
  entity_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type entity that triggered this event',
      jsonSchemaExamples: ['Connection'],
    }),
  ),
  event_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique reference to this request event',
      jsonSchemaExamples: ['9755c355-56c3-4a2f-a2da-86ff4411fccb'],
    }),
  ),
  event_type: Schema.optionalKey(VaultEventTypeSchema),
  execution_attempt: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The current count this request event has been attempted',
      jsonSchemaExamples: [2],
    }),
  ),
  occurred_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ISO Datetime for when the original event occurred',
      jsonSchemaExamples: ['2021-10-01T03:14:55.419Z'],
    }),
  ),
  service_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Service provider identifier',
      jsonSchemaExamples: ['close'],
    }),
  ),
})

export type ConnectionEvent = Schema.Schema.Type<typeof ConnectionEventSchema>

export const ConnectionImportDataSchema = Schema.Struct({
  credentials: Schema.optionalKey(
    Schema.StructWithRest(
      Schema.Struct({
        access_token: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Access token',
            jsonSchemaExamples: ['1234567890abcdefghijklmnopqrstuvwxyz'],
          }),
        ),
        expires_in: Schema.optionalKey(
          Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
            description:
              'The number of seconds until the token expires. If omitted the token will be queued for refresh.',
            jsonSchemaExamples: [3600],
          }),
        ),
        issued_at: Schema.optionalKey(
          Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ).annotate({
            description:
              'The datetime at which the token was issued. If omitted the token will be queued for refresh.',
            jsonSchemaExamples: ['2020-01-01T00:00:00Z'],
          }),
        ),
        refresh_token: Schema.String.annotate({
          description: 'The refresh token can be used to obtain a new access token.',
          jsonSchemaExamples: ['1234567890abcdefghijklmnopqrstuvwxyz'],
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            ['access_token', 'expires_in', 'issued_at', 'refresh_token'].includes(key),
          ),
        ),
      )
      .annotate({
        jsonSchemaExamples: [
          {
            access_token:
              'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c',
            refresh_token:
              'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.cThIIoDvwdueQB468K5xDc5633seEFoqwxjF_xSJyQQ',
          },
        ],
      }),
  ),
  metadata: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({
      description: 'Attach your own consumer specific metadata',
      jsonSchemaExamples: [
        {
          account: { id: 'c01458a5-7276-41ce-bc19-639906b0450a', name: 'My Company' },
          plan: 'enterprise',
        },
      ],
    }),
  ),
  settings: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({
      description:
        'Connection settings. Values will persist to `form_fields` with corresponding id',
      jsonSchemaExamples: [{ instance_url: 'https://eu28.salesforce.com' }],
    }),
  ),
})

export type ConnectionImportData = Schema.Schema.Type<typeof ConnectionImportDataSchema>

export const ConnectionMetadataSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
})

export type ConnectionMetadata = Schema.Schema.Type<typeof ConnectionMetadataSchema>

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

export type UnifiedApiId = Schema.Schema.Type<typeof UnifiedApiIdSchema>

export const ConnectionWebhookSchema = Schema.StructWithRest(
  Schema.Struct({
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The date and time when the object was created.',
        jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'],
        readOnly: true,
      }),
    ),
    delivery_url: Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.isPattern(/^(https?):\/\//),
    ).annotate({
      description: 'The delivery url of the webhook endpoint.',
      jsonSchemaExamples: ['https://example.com/my/webhook/endpoint'],
    }),
    description: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'A description of the object.',
        jsonSchemaExamples: ['A description'],
      }),
    ),
    disabled_reason: Schema.optionalKey(
      Schema.Literals(['none', 'retry_limit', 'usage_limit']).annotate({
        description:
          "Indicates if the webhook has has been disabled as it reached its retry limit or if account is over the usage allocated by it's plan.",
        jsonSchemaExamples: ['retry_limit'],
      }),
    ),
    events: Schema.Array(
      Schema.Literals([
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
      ]).annotate({ jsonSchemaExamples: ['crm.company.created'] }),
    ).annotate({
      description:
        'The list of subscribed events for this webhook. [`*`] indicates that all events are enabled.',
      jsonSchemaExamples: [['vault.connection.created', 'vault.connection.updated']],
    }),
    execute_base_url: Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.isPattern(/^(https?):\/\//),
    ).annotate({
      description:
        'The Unify Base URL events from connectors will be sent to after service id is appended.',
      jsonSchemaExamples: ['https://unify.apideck.com/webhook/webhooks/1234/execute'],
      readOnly: true,
    }),
    id: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['1234'], readOnly: true }),
    ),
    status: Schema.Literals(['enabled', 'disabled']).annotate({
      description: 'The status of the webhook.',
      jsonSchemaExamples: ['enabled'],
    }),
    unified_api: UnifiedApiIdSchema,
    updated_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description: 'The date and time when the object was last updated.',
        jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'],
        readOnly: true,
      }),
    ),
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

export type ConnectionWebhook = Schema.Schema.Type<typeof ConnectionWebhookSchema>

export const ConsumerIdSchema = Schema.String.annotate({
  description:
    "Unique consumer identifier. You can freely choose a consumer ID yourself. Most of the time, this is an ID of your internal data model that represents a user or account in your system (for example account:12345). If the consumer doesn't exist yet, Vault will upsert a consumer based on your ID.",
  jsonSchemaExamples: ['test_consumer_id'],
})

export type ConsumerId = Schema.Schema.Type<typeof ConsumerIdSchema>

export const ConsumerMetadataSchema = Schema.Struct({
  account_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the account as shown in the sidebar.',
      jsonSchemaExamples: ['SpaceX'],
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The email of the user as shown in the sidebar.',
      jsonSchemaExamples: ['elon@musk.com'],
    }),
  ),
  image: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The avatar of the user in the sidebar. Must be a valid URL',
      jsonSchemaExamples: ['https://www.spacex.com/static/images/share.jpg'],
    }),
  ),
  user_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the user as shown in the sidebar.',
      jsonSchemaExamples: ['Elon Musk'],
    }),
  ),
}).annotate({
  description:
    'The metadata of the consumer. This is used to display the consumer in the sidebar. This is optional, but recommended.',
})

export type ConsumerMetadata = Schema.Schema.Type<typeof ConsumerMetadataSchema>

export const RequestCountAllocationSchema = Schema.Struct({
  proxy: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10] })),
  unify: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100] })),
  vault: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [21] })),
}).annotate({ readOnly: true })

export type RequestCountAllocation = Schema.Schema.Type<typeof RequestCountAllocationSchema>

export const ConsumerSchema = Schema.Struct({
  aggregated_request_count: Schema.optionalKey(
    Schema.Number.annotate({ jsonSchemaExamples: [101], readOnly: true }),
  ),
  application_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID of your Apideck Application',
      jsonSchemaExamples: ['dSBdXd2H6Mqwfg0atXHXYcysLJE9qyn1VwBtXHX'],
      readOnly: true,
    }),
  ),
  connections: Schema.optionalKey(
    Schema.Array(ConsumerConnectionSchema).annotate({ readOnly: true }),
  ),
  consumer_id: ConsumerIdSchema,
  created: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['2021-05-07T12:55:42.242Z'], readOnly: true }),
  ),
  metadata: Schema.optionalKey(ConsumerMetadataSchema),
  modified: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['2021-05-07T12:55:42.242Z'], readOnly: true }),
  ),
  request_count_updated: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['2021-05-07T12:55:42.242Z'], readOnly: true }),
  ),
  request_counts: Schema.optionalKey(RequestCountAllocationSchema),
  services: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['salesforce'] })).annotate({
      jsonSchemaExamples: [['salesforce', 'stripe']],
      readOnly: true,
    }),
  ),
})

export type Consumer = Schema.Schema.Type<typeof ConsumerSchema>

export const ConsumerRequestCountsInDateRangeResponseSchema = Schema.Struct({
  data: Schema.Struct({
    aggregated_request_count: Schema.optionalKey(
      Schema.Number.annotate({ jsonSchemaExamples: [40] }),
    ),
    application_id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1111'] })),
    consumer_id: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['test_user_id'] }),
    ),
    end_datetime: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['2021-05-10T12:00:00.000Z'] }),
    ),
    request_counts: Schema.optionalKey(RequestCountAllocationSchema),
    start_datetime: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['2021-05-01T12:00:00.000Z'] }),
    ),
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type ConsumerRequestCountsInDateRangeResponse = Schema.Schema.Type<
  typeof ConsumerRequestCountsInDateRangeResponseSchema
>

export const CreateConnectionResponseSchema = Schema.Struct({
  data: ConnectionSchema,
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [201],
  }),
})

export type CreateConnectionResponse = Schema.Schema.Type<typeof CreateConnectionResponseSchema>

export const CreateConsumerResponseSchema = Schema.Struct({
  data: ConsumerSchema,
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type CreateConsumerResponse = Schema.Schema.Type<typeof CreateConsumerResponseSchema>

export const CreateSessionResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.StructWithRest(
      Schema.Struct({
        session_token: Schema.String.annotate({
          jsonSchemaExamples: [
            'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJjb25zdW1lcl9pZCI6InRlc3RfdXNlcl9pZCIsImFwcGxpY2F0aW9uX2lkIj',
          ],
          readOnly: true,
        }),
        session_uri: Schema.String.annotate({
          jsonSchemaExamples: [
            'http://vault.apideck.com/session/eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJjb25zdW1lcl9pZCI6InRlc3RfdXNlcl9pZCIsImFwcGxpY2F0aW9uX2lkIj',
          ],
          readOnly: true,
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['session_token', 'session_uri'].includes(key)),
      ),
    ),
    status: Schema.String.annotate({
      description: 'HTTP Response Status',
      jsonSchemaExamples: ['OK'],
    }),
    status_code: Schema.Number.check(Schema.isInt()).annotate({
      description: 'HTTP Response Status Code',
      jsonSchemaExamples: [200],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['data', 'status', 'status_code'].includes(key)),
  ),
)

export type CreateSessionResponse = Schema.Schema.Type<typeof CreateSessionResponseSchema>

export const DeleteConsumerResponseSchema = Schema.Struct({
  data: Schema.Struct({ consumer_id: Schema.optionalKey(ConsumerIdSchema) }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type DeleteConsumerResponse = Schema.Schema.Type<typeof DeleteConsumerResponseSchema>

export const GetConnectionResponseSchema = Schema.Struct({
  data: ConnectionSchema,
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type GetConnectionResponse = Schema.Schema.Type<typeof GetConnectionResponseSchema>

export const GetConnectionsResponseSchema = Schema.Struct({
  data: Schema.Array(ConnectionSchema),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type GetConnectionsResponse = Schema.Schema.Type<typeof GetConnectionsResponseSchema>

export const GetConsumerResponseSchema = Schema.Struct({
  data: ConsumerSchema,
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type GetConsumerResponse = Schema.Schema.Type<typeof GetConsumerResponseSchema>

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

export type Links = Schema.Schema.Type<typeof LinksSchema>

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

export type Meta = Schema.Schema.Type<typeof MetaSchema>

export const GetConsumersResponseSchema = Schema.Struct({
  data: Schema.Array(
    Schema.Struct({
      aggregated_request_count: Schema.optionalKey(
        Schema.Number.annotate({ jsonSchemaExamples: [101] }),
      ),
      application_id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1111'] })),
      consumer_id: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['test_consumer_id'] }),
      ),
      created: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2021-05-07T12:55:42.242Z'] }),
      ),
      metadata: Schema.optionalKey(ConsumerMetadataSchema),
      modified: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2021-05-07T12:55:42.242Z'] }),
      ),
      request_count_updated: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2021-05-07T12:55:42.242Z'] }),
      ),
      request_counts: Schema.optionalKey(RequestCountAllocationSchema),
      services: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['salesforce'] })).annotate({
          jsonSchemaExamples: [['salesforce', 'stripe']],
        }),
      ),
    }),
  ),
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

export type GetConsumersResponse = Schema.Schema.Type<typeof GetConsumersResponseSchema>

export const LogSchema = Schema.StructWithRest(
  Schema.Struct({
    api_style: Schema.String.annotate({
      description: 'Indicates if the request was made via REST or Graphql endpoint.',
      jsonSchemaExamples: ['REST'],
    }),
    base_url: Schema.String.annotate({
      description: 'The Apideck base URL the request was made to.',
      jsonSchemaExamples: ['unify.apideck.com'],
    }),
    child_request: Schema.Boolean.annotate({
      description: 'Indicates whether or not this is a child or parent request.',
      jsonSchemaExamples: [false],
    }),
    consumer_id: Schema.String.annotate({
      description: 'The consumer Id associated with the request.',
      jsonSchemaExamples: ['test-consumer'],
    }),
    duration: Schema.Number.annotate({
      description:
        'The entire execution time in milliseconds it took to call the Apideck service provider.',
      jsonSchemaExamples: [2220.379304],
    }),
    error_message: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'If error occurred, this is brief explanation',
        jsonSchemaExamples: ['Refresh token is invalid'],
      }),
    ),
    execution: Schema.Number.check(Schema.isInt()).annotate({
      description: 'The entire execution time in milliseconds it took to make the request.',
      jsonSchemaExamples: [2248],
    }),
    has_children: Schema.Boolean.annotate({
      description:
        'When request is a parent request, this indicates if there are child requests associated.',
      jsonSchemaExamples: [false],
    }),
    http_method: Schema.String.annotate({
      description: 'HTTP Method of request.',
      jsonSchemaExamples: ['GET'],
    }),
    id: Schema.String.annotate({
      description: 'UUID acting as Request Identifier.',
      jsonSchemaExamples: ['0b5f7480-5550-4f5c-a5fc-3c01ac43dd0f'],
    }),
    latency: Schema.Number.annotate({
      description: 'Latency added by making this request via Unified Api.',
      jsonSchemaExamples: [27.620695999999953],
    }),
    operation: Schema.StructWithRest(
      Schema.Struct({
        id: Schema.String.annotate({
          description: 'The OpenApi Operation Id associated with the request',
          jsonSchemaExamples: ['connectionsAll'],
        }),
        name: Schema.String.annotate({
          description: 'The OpenApi Operation name associated with the request',
          jsonSchemaExamples: ['Get All Connections'],
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['id', 'name'].includes(key)),
        ),
      )
      .annotate({ description: 'The request as defined in OpenApi Spec.' }),
    parent_id: Schema.NullOr(Schema.String).annotate({
      description: "When request is a child request, this UUID indicates it's parent request.",
      jsonSchemaExamples: ['0b5f7480-5550-4f5c-a5fc-3c01ac43dd0f'],
    }),
    path: Schema.String.annotate({
      description: 'The path component of the URI the request was made to.',
      jsonSchemaExamples: ['/vault/connections'],
    }),
    sandbox: Schema.Boolean.annotate({
      description:
        'Indicates whether the request was made using Apidecks sandbox credentials or not.',
      jsonSchemaExamples: [false],
    }),
    service: Schema.StructWithRest(
      Schema.Struct({
        id: Schema.String.annotate({
          description: 'Apideck service provider id.',
          jsonSchemaExamples: ['apideck-vault'],
        }),
        name: Schema.String.annotate({
          description: 'Apideck service provider name.',
          jsonSchemaExamples: ['Apideck Vault'],
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['id', 'name'].includes(key)),
        ),
      )
      .annotate({ description: 'Apideck service provider associated with request.' }),
    source_ip: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The IP address of the source of the request.',
        jsonSchemaExamples: ['94.227.131.238'],
      }),
    ),
    status_code: Schema.Number.check(Schema.isInt()).annotate({
      description: 'HTTP Status code that was returned.',
      jsonSchemaExamples: [200],
    }),
    success: Schema.Boolean.annotate({
      description: 'Whether or not the request was successful.',
      jsonSchemaExamples: [true],
    }),
    timestamp: Schema.String.annotate({
      description: 'ISO Date and time when the request was made.',
      jsonSchemaExamples: ['2021-07-12T14:26:17.420Z'],
    }),
    unified_api: Schema.Literals([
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
    ]).annotate({
      description: 'Which Unified Api request was made to.',
      jsonSchemaExamples: ['vault'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'api_style',
        'base_url',
        'child_request',
        'consumer_id',
        'duration',
        'error_message',
        'execution',
        'has_children',
        'http_method',
        'id',
        'latency',
        'operation',
        'parent_id',
        'path',
        'sandbox',
        'service',
        'source_ip',
        'status_code',
        'success',
        'timestamp',
        'unified_api',
      ].includes(key),
    ),
  ),
)

export type Log = Schema.Schema.Type<typeof LogSchema>

export const GetLogsResponseSchema = Schema.Struct({
  data: Schema.Array(LogSchema),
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

export type GetLogsResponse = Schema.Schema.Type<typeof GetLogsResponseSchema>

export const LogsFilterSchema = Schema.Struct({
  connector_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['crm+salesforce'] }),
  ),
  exclude_unified_apis: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['vault,proxy'] }),
  ),
  status_code: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ jsonSchemaExamples: [201] }),
  ),
})

export type LogsFilter = Schema.Schema.Type<typeof LogsFilterSchema>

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

export type NotFoundResponse = Schema.Schema.Type<typeof NotFoundResponseSchema>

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

export type NotImplementedResponse = Schema.Schema.Type<typeof NotImplementedResponseSchema>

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

export type PaymentRequiredResponse = Schema.Schema.Type<typeof PaymentRequiredResponseSchema>

export const ProxyRequestSchema = Schema.Struct({}).annotate({
  jsonSchemaExamples: [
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

export type ProxyRequest = Schema.Schema.Type<typeof ProxyRequestSchema>

export const SessionSchema = Schema.StructWithRest(
  Schema.Struct({
    consumer_metadata: Schema.optionalKey(ConsumerMetadataSchema),
    custom_consumer_settings: Schema.optionalKey(
      Schema.Unknown.annotate({
        description: 'Custom consumer settings that are passed as part of the session.',
        jsonSchemaExamples: [
          {
            feature_flag_1: true,
            tax_rates: [
              { id: '6', label: '6%' },
              { id: '21', label: '21%' },
            ],
          },
        ],
      }),
    ),
    redirect_uri: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The URL to redirect the user to after the session has been configured.',
        jsonSchemaExamples: ['https://mysaas.com/dashboard'],
      }),
    ),
    settings: Schema.StructWithRest(
      Schema.Struct({
        allow_actions: Schema.optionalKey(
          Schema.Array(
            Schema.Literals(['delete', 'disconnect', 'reauthorize', 'disable']),
          ).annotate({
            description:
              'Hide actions from your users in [Vault](/apis/vault/reference#section/Get-Started). Actions in `allow_actions` will be shown on a connection in Vault.\nAvailable actions are: `delete`, `disconnect`, `reauthorize` and `disable`.\nEmpty array will hide all actions. By default all actions are visible.',
          }),
        ),
        auto_redirect: Schema.Boolean.pipe(
          Schema.withDecodingDefault(Effect.succeed(false)),
        ).annotate({
          description:
            'Automatically redirect to redirect uri after the connection has been configured as callable. Defaults to `false`.',
        }),
        hide_guides: Schema.Boolean.pipe(
          Schema.withDecodingDefault(Effect.succeed(false)),
        ).annotate({
          description:
            'Hide Apideck connection guides in [Vault](/apis/vault/reference#section/Get-Started). Defaults to `false`.',
        }),
        hide_resource_settings: Schema.Boolean.pipe(
          Schema.withDecodingDefault(Effect.succeed(false)),
        ).annotate({
          description:
            'A boolean that controls the display of the configurable resources for an integration. When set to true, the resource configuration options will be hidden and not shown to the user. When set to false, the resource configuration options will be displayed to the user.',
        }),
        isolation_mode: Schema.Boolean.pipe(
          Schema.withDecodingDefault(Effect.succeed(false)),
        ).annotate({
          description:
            'Configure [Vault](/apis/vault/reference#section/Get-Started) to run in isolation mode, meaning it only shows the connection settings and hides the navigation items.',
        }),
        sandbox_mode: Schema.Boolean.pipe(
          Schema.withDecodingDefault(Effect.succeed(false)),
        ).annotate({
          description:
            'Configure [Vault](/apis/vault/reference#section/Get-Started) to show a banner informing the logged in user is in a test environment.',
        }),
        session_length: Schema.String.pipe(
          Schema.withDecodingDefault(Effect.succeed('1h')),
        ).annotate({
          description: 'The duration of time the session is valid for (maximum 1 week).',
          jsonSchemaExamples: ['30m'],
        }),
        show_logs: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
          description:
            'Configure [Vault](/apis/vault/reference#section/Get-Started) to show the logs page. Defaults to `true`.',
        }),
        show_sidebar: Schema.Boolean.pipe(
          Schema.withDecodingDefault(Effect.succeed(true)),
        ).annotate({
          description:
            'Configure [Vault](/apis/vault/reference#section/Get-Started) to show the sidebar. Defaults to `true`.',
        }),
        show_suggestions: Schema.Boolean.pipe(
          Schema.withDecodingDefault(Effect.succeed(false)),
        ).annotate({
          description:
            'Configure [Vault](/apis/vault/reference#section/Get-Started) to show the suggestions page. Defaults to `false`.',
        }),
        unified_apis: Schema.optionalKey(
          Schema.Array(UnifiedApiIdSchema).annotate({
            description:
              'Provide the IDs of the Unified APIs you want to be visible. Leaving it empty or omitting this field will show all Unified APIs.',
          }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'allow_actions',
              'auto_redirect',
              'hide_guides',
              'hide_resource_settings',
              'isolation_mode',
              'sandbox_mode',
              'session_length',
              'show_logs',
              'show_sidebar',
              'show_suggestions',
              'unified_apis',
            ].includes(key),
          ),
        ),
      )
      .annotate({ description: 'Settings to change the way the Vault is displayed.' }),
    theme: Schema.optionalKey(
      Schema.Struct({
        favicon: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The URL to the favicon to use for Vault.',
            jsonSchemaExamples: ['https://res.cloudinary.com/apideck/icons/intercom'],
          }),
        ),
        logo: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The URL to the logo to use for Vault.',
            jsonSchemaExamples: ['https://res.cloudinary.com/apideck/icons/intercom'],
          }),
        ),
        primary_color: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The primary color to use for Vault.',
            jsonSchemaExamples: ['#286efa'],
          }),
        ),
        privacy_url: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The URL to the privacy policy that will be shown in the sidebar.',
            jsonSchemaExamples: ['https://compliance.apideck.com/privacy-policy'],
          }),
        ),
        sidepanel_background_color: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The background color to use for the sidebar.',
            jsonSchemaExamples: ['#286efa'],
          }),
        ),
        sidepanel_text_color: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The text color to use for the sidebar.',
            jsonSchemaExamples: ['#FFFFFF'],
          }),
        ),
        terms_url: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The URL to the terms and conditions that will be shown in the sidebar.',
            jsonSchemaExamples: [
              'https://www.termsfeed.com/terms-conditions/957c85c1b089ae9e3219c83eff65377e',
            ],
          }),
        ),
        vault_name: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The name that will be shown in the sidebar.',
            jsonSchemaExamples: ['Intercom'],
          }),
        ),
      }).annotate({ description: 'Theming options to change the look and feel of Vault.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'consumer_metadata',
        'custom_consumer_settings',
        'redirect_uri',
        'settings',
        'theme',
      ].includes(key),
    ),
  ),
)

export type Session = Schema.Schema.Type<typeof SessionSchema>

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

export type UnauthorizedResponse = Schema.Schema.Type<typeof UnauthorizedResponseSchema>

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

export type UnexpectedErrorResponse = Schema.Schema.Type<typeof UnexpectedErrorResponseSchema>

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

export type UnprocessableResponse = Schema.Schema.Type<typeof UnprocessableResponseSchema>

export const UpdateConnectionResponseSchema = Schema.Struct({
  data: ConnectionSchema,
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type UpdateConnectionResponse = Schema.Schema.Type<typeof UpdateConnectionResponseSchema>

export const UpdateConsumerRequestSchema = Schema.StructWithRest(
  Schema.Struct({ metadata: Schema.optionalKey(ConsumerMetadataSchema) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['metadata'].includes(key))))

export type UpdateConsumerRequest = Schema.Schema.Type<typeof UpdateConsumerRequestSchema>

export const UpdateConsumerResponseSchema = Schema.Struct({
  data: ConsumerSchema,
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type UpdateConsumerResponse = Schema.Schema.Type<typeof UpdateConsumerResponseSchema>

export const ApiParamsSchema = Schema.String
export const ApplicationIdParamsSchema = Schema.String
export const CodeParamsSchema = Schema.String
export const ConfiguredParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const ConsumerIdParamsSchema = Schema.String
export const CursorParamsSchema = Schema.NullOr(Schema.String)
export const EndDatetimeParamsSchema = Schema.String
export const FilterParamsSchema = LogsFilterSchema
export const IdParamsSchema = Schema.String
export const LimitParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200))
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(20)))
export const RawParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
)
  .pipe(
    Schema.decodeTo(
      Schema.Boolean,
      SchemaTransformation.transform({
        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
        encode: (output) => (output ? 'true' : 'false'),
      }),
    ),
  )
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
export const RedirectUriParamsSchema = Schema.String
export const ResourceParamsSchema = Schema.String
export const ScopeParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(' ')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(Schema.String)),
    ),
  ),
)
export const ServiceIdParamsSchema = Schema.String
export const StartDatetimeParamsSchema = Schema.String
export const StateParamsSchema = Schema.String
export const UnifiedApiParamsSchema = Schema.String
export const XApideckAppIdParamsSchema = Schema.String
export const XApideckConsumerIdParamsSchema = Schema.String
export const XApideckDownstreamAuthorizationParamsSchema = Schema.String
export const XApideckDownstreamMethodParamsSchema = Schema.String
export const XApideckDownstreamUrlParamsSchema = Schema.String
export const XApideckServiceIdParamsSchema = Schema.String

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
      schema: Schema.Boolean.annotate({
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
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ service_id: Schema.String, application_id: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      state: Schema.String,
      redirect_uri: Schema.String,
      scope: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
})

export const getVaultCallbackHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ state: Schema.String, code: Schema.String })),
})

export const getVaultConnectionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      api: Schema.optionalKey(Schema.String),
      configured: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-apideck-consumer-id': Schema.String, 'x-apideck-app-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(GetConnectionsResponseSchema),
})

export const getVaultConnectionsUnifiedApiServiceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ service_id: Schema.String, unified_api: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-apideck-consumer-id': Schema.String, 'x-apideck-app-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(GetConnectionResponseSchema),
})

export const postVaultConnectionsUnifiedApiServiceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ service_id: Schema.String, unified_api: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-apideck-consumer-id': Schema.String, 'x-apideck-app-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(ConnectionSchema),
  response: Schema.toStandardSchemaV1(CreateConnectionResponseSchema),
})

export const deleteVaultConnectionsUnifiedApiServiceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ service_id: Schema.String, unified_api: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-apideck-consumer-id': Schema.String, 'x-apideck-app-id': Schema.String }),
  ),
})

export const patchVaultConnectionsUnifiedApiServiceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ service_id: Schema.String, unified_api: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-apideck-consumer-id': Schema.String, 'x-apideck-app-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(ConnectionSchema),
  response: Schema.toStandardSchemaV1(UpdateConnectionResponseSchema),
})

export const postVaultConnectionsUnifiedApiServiceIdImportHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ service_id: Schema.String, unified_api: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-apideck-consumer-id': Schema.String, 'x-apideck-app-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(ConnectionImportDataSchema),
  response: Schema.toStandardSchemaV1(CreateConnectionResponseSchema),
})

export const postVaultConnectionsUnifiedApiServiceIdTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ service_id: Schema.String, unified_api: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-apideck-consumer-id': Schema.String, 'x-apideck-app-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({}), [Schema.Record(Schema.String, Schema.Unknown)]).check(
      Schema.makeFilter((input) => Object.keys(input).length === 0),
    ),
  ),
  response: Schema.toStandardSchemaV1(GetConnectionResponseSchema),
})

export const getVaultConnectionsUnifiedApiServiceIdResourceConfigHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      unified_api: Schema.String,
      service_id: Schema.String,
      resource: Schema.String,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-apideck-consumer-id': Schema.String, 'x-apideck-app-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(GetConnectionResponseSchema),
})

export const patchVaultConnectionsUnifiedApiServiceIdResourceConfigHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      service_id: Schema.String,
      unified_api: Schema.String,
      resource: Schema.String,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-apideck-consumer-id': Schema.String, 'x-apideck-app-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(ConnectionSchema),
  response: Schema.toStandardSchemaV1(UpdateConnectionResponseSchema),
})

export const getVaultConsumersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-apideck-app-id': Schema.String })),
  response: Schema.toStandardSchemaV1(GetConsumersResponseSchema),
})

export const postVaultConsumersHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-apideck-app-id': Schema.String })),
  json: Schema.toStandardSchemaV1(ConsumerSchema),
  response: Schema.toStandardSchemaV1(CreateConsumerResponseSchema),
})

export const getVaultConsumersConsumerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ consumer_id: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-apideck-app-id': Schema.String })),
  response: Schema.toStandardSchemaV1(GetConsumerResponseSchema),
})

export const deleteVaultConsumersConsumerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ consumer_id: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-apideck-app-id': Schema.String })),
  response: Schema.toStandardSchemaV1(DeleteConsumerResponseSchema),
})

export const patchVaultConsumersConsumerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ consumer_id: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-apideck-app-id': Schema.String })),
  json: Schema.toStandardSchemaV1(UpdateConsumerRequestSchema),
  response: Schema.toStandardSchemaV1(UpdateConsumerResponseSchema),
})

export const getVaultConsumersConsumerIdStatsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ consumer_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ start_datetime: Schema.String, end_datetime: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-apideck-app-id': Schema.String })),
  response: Schema.toStandardSchemaV1(ConsumerRequestCountsInDateRangeResponseSchema),
})

export const getVaultLogsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filter: Schema.optionalKey(
        Schema.Struct({
          connector_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['crm+salesforce'] }),
          ),
          exclude_unified_apis: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['vault,proxy'] }),
          ),
          status_code: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  ).pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  ),
                ),
              ),
            ).annotate({ jsonSchemaExamples: [201] }),
          ),
        }),
      ),
      cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-apideck-app-id': Schema.String, 'x-apideck-consumer-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(GetLogsResponseSchema),
})

export const getVaultRevokeServiceIdApplicationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ service_id: Schema.String, application_id: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ state: Schema.String, redirect_uri: Schema.String }),
  ),
})

export const postVaultSessionsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-apideck-consumer-id': Schema.String, 'x-apideck-app-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(SessionSchema),
  response: Schema.toStandardSchemaV1(CreateSessionResponseSchema),
})
