import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ApplicationIdSchema = v.pipe(
  v.string(),
  v.description('ID of your Apideck Application'),
  v.metadata({ examples: ['dSBdXd2H6Mqwfg0atXHXYcysLJE9qyn1VwBtXHX'] }),
)

export type ApplicationId = v.InferOutput<typeof ApplicationIdSchema>

export const AuthTypeSchema = v.pipe(
  v.picklist(['oauth2', 'apiKey', 'basic', 'custom', 'none']),
  v.description('Type of authorization used by the connector'),
  v.metadata({ examples: ['oauth2'], readOnly: true }),
)

export type AuthType = v.InferOutput<typeof AuthTypeSchema>

export const BadRequestResponseSchema = v.partial(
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
)

export type BadRequestResponse = v.InferOutput<typeof BadRequestResponseSchema>

export const SimpleFormFieldOptionSchema = v.partial(
  v.object({
    label: v.pipe(v.string(), v.metadata({ examples: ['General Channel'] })),
    value: v.union([
      v.pipe(v.string(), v.metadata({ examples: ['general'] })),
      v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [123] })),
      v.pipe(v.number(), v.metadata({ examples: [12.5] })),
      v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      v.pipe(
        v.array(v.union([v.string(), v.pipe(v.number(), v.integer()), v.number()])),
        v.metadata({ examples: [['team', 'general']] }),
      ),
    ]),
  }),
)

export type SimpleFormFieldOption = v.InferOutput<typeof SimpleFormFieldOptionSchema>

export const FormFieldOptionGroupSchema = v.partial(
  v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['1234'] })),
    label: v.pipe(v.string(), v.metadata({ examples: ['General Channel'] })),
    options: v.array(SimpleFormFieldOptionSchema),
  }),
)

export type FormFieldOptionGroup = v.InferOutput<typeof FormFieldOptionGroupSchema>

export const FormFieldOptionSchema = v.union([
  SimpleFormFieldOptionSchema,
  FormFieldOptionGroupSchema,
])

export type FormFieldOption = v.InferOutput<typeof FormFieldOptionSchema>

export const FormFieldSchema = v.object({
  allow_custom_values: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Only applicable to select fields. Allow the user to add a custom value though the option select if the desired value is not in the option select list.',
    ),
    v.metadata({ examples: [false] }),
  ),
  custom_field: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
  description: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('The description of the form field'),
      v.metadata({ examples: ['Slack channel to push notification to'] }),
    ),
  ),
  disabled: v.optional(
    v.pipe(
      v.nullable(v.boolean()),
      v.description('Indicates if the form field is displayed in a “read-only” mode.'),
      v.metadata({ examples: [false] }),
    ),
  ),
  hidden: v.optional(
    v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'Indicates if the form field is not displayed but the value that is being stored on the connection.',
      ),
      v.metadata({ examples: [false] }),
    ),
  ),
  id: v.optional(
    v.pipe(
      v.string(),
      v.description('The unique identifier of the form field.'),
      v.metadata({ examples: ['channel'] }),
    ),
  ),
  label: v.optional(
    v.pipe(
      v.string(),
      v.description('The label of the field'),
      v.metadata({ examples: ['Channel'] }),
    ),
  ),
  options: v.optional(
    v.pipe(
      v.array(FormFieldOptionSchema),
      v.metadata({ examples: [[{ label: 'General Channel', value: 'general' }]] }),
    ),
  ),
  placeholder: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('The placeholder for the form field'),
      v.metadata({ examples: ['Select a channel'] }),
    ),
  ),
  prefix: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Prefix to display in front of the form field.'),
      v.metadata({ examples: ['https://'] }),
    ),
  ),
  required: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Indicates if the form field is required, which means it must be filled in before the form can be submitted',
      ),
      v.metadata({ examples: [true] }),
    ),
  ),
  sensitive: v.optional(
    v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'Indicates if the form field contains sensitive data, which will display the value as a masked input.',
      ),
      v.metadata({ examples: [false] }),
    ),
  ),
  suffix: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Suffix to display next to the form field.'),
      v.metadata({ examples: ['.shopify.com'] }),
    ),
  ),
  type: v.optional(
    v.pipe(
      v.picklist([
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
      ]),
      v.metadata({ examples: ['select'] }),
    ),
  ),
})

export type FormField = v.InferOutput<typeof FormFieldSchema>

export const IntegrationStateSchema = v.pipe(
  v.picklist(['disabled', 'needs_configuration', 'configured']),
  v.description('The current state of the Integration.'),
  v.metadata({ examples: ['configured'], readOnly: true }),
)

export type IntegrationState = v.InferOutput<typeof IntegrationStateSchema>

export const OAuthGrantTypeSchema = v.pipe(
  v.picklist(['authorization_code', 'client_credentials', 'password']),
  v.description(
    'OAuth grant type used by the connector. More info: https://oauth.net/2/grant-types',
  ),
  v.metadata({ examples: ['authorization_code'], readOnly: true }),
)

export type OAuthGrantType = v.InferOutput<typeof OAuthGrantTypeSchema>

export const ConnectionStateSchema = v.pipe(
  v.picklist(['available', 'callable', 'added', 'authorized', 'invalid']),
  v.description('[Connection state flow](#section/Connection-state)'),
  v.metadata({ examples: ['authorized'], readOnly: true }),
)

export type ConnectionState = v.InferOutput<typeof ConnectionStateSchema>

export const WebhookSubscriptionSchema = v.pipe(
  v.partial(
    v.strictObject({
      created_at: v.pipe(
        v.string(),
        v.description('The date and time the webhook subscription was created downstream'),
        v.metadata({ examples: ['2020-10-01T12:00:00.000Z'] }),
      ),
      downstream_event_types: v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.description('The Downstream Event Type'),
            v.metadata({ examples: ['contacts.CREATED'] }),
          ),
        ),
        v.description('The list of downstream Events this connection is subscribed to'),
      ),
      downstream_id: v.pipe(
        v.string(),
        v.description('The ID of the downstream service'),
        v.metadata({ examples: ['5f5f5f5f5f5f5f5f5f5f5f5f'] }),
      ),
      execute_url: v.pipe(
        v.string(),
        v.description('The URL the downstream is sending to when the event is triggered'),
        v.metadata({
          examples: [
            'https://unify.apideck.com/webhook/w/{lookupIdToken}/{serviceId}?e={downstreamEventType}',
          ],
        }),
      ),
      unify_event_types: v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.description('The Unify Event Type'),
            v.metadata({ examples: ['crm.contact.created'] }),
          ),
        ),
        v.description('The list of Unify Events this connection is subscribed to'),
      ),
    }),
  ),
  v.metadata({ readOnly: true }),
)

export type WebhookSubscription = v.InferOutput<typeof WebhookSubscriptionSchema>

export const ConnectionSchema = v.partial(
  v.object({
    auth_type: AuthTypeSchema,
    authorize_url: v.pipe(
      v.nullable(v.string()),
      v.description(
        "The OAuth redirect URI. Redirect your users to this URI to let them authorize your app in the connector's UI. Before you can use this URI, you must add `redirect_uri` as a query parameter. Your users will be redirected to this `redirect_uri` after they granted access to your app in the connector's UI.",
      ),
      v.metadata({
        examples: [
          'https://unify.apideck.com/vault/authorize/salesforce/<application-id>?state=<state>',
        ],
        readOnly: true,
      }),
    ),
    configurable_resources: v.pipe(
      v.array(v.string()),
      v.metadata({
        examples: [['opportunities', 'companies', 'contacts', 'leads']],
        readOnly: true,
      }),
    ),
    configuration: v.array(
      v.partial(
        v.object({
          defaults: v.array(
            v.partial(
              v.object({
                id: v.pipe(v.string(), v.metadata({ examples: ['ProductInterest'] })),
                options: v.array(FormFieldOptionSchema),
                target: v.pipe(
                  v.picklist(['custom_fields', 'resource']),
                  v.metadata({ examples: ['custom_fields'], readOnly: true }),
                ),
                value: v.union([
                  v.pipe(v.string(), v.metadata({ examples: ['GC5000 series'] })),
                  v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [10] })),
                  v.pipe(v.number(), v.metadata({ examples: [10.5] })),
                  v.pipe(v.boolean(), v.metadata({ examples: [true] })),
                  v.array(
                    v.union([
                      v.pipe(v.string(), v.metadata({ examples: ['GC6000 series'] })),
                      v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [10] })),
                      v.pipe(v.number(), v.metadata({ examples: [10.5] })),
                    ]),
                  ),
                ]),
              }),
            ),
          ),
          resource: v.pipe(v.string(), v.metadata({ examples: ['leads'] })),
        }),
      ),
    ),
    created_at: v.pipe(v.number(), v.metadata({ examples: [1615563533390], readOnly: true })),
    enabled: v.pipe(
      v.boolean(),
      v.description(
        'Whether the connection is enabled or not. You can enable or disable a connection using the Update Connection API.',
      ),
      v.metadata({ examples: [true] }),
    ),
    form_fields: v.pipe(
      v.array(FormFieldSchema),
      v.description('The settings that are wanted to create a connection.'),
      v.metadata({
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
      }),
    ),
    has_guide: v.pipe(
      v.boolean(),
      v.description(
        'Whether the connector has a guide available in the developer docs or not (https://docs.apideck.com/connectors/{service_id}/docs/consumer+connection).',
      ),
      v.metadata({ examples: [true], readOnly: true }),
    ),
    icon: v.pipe(
      v.string(),
      v.description('A visual icon of the connection, that will be shown in the Vault'),
      v.metadata({
        examples: [
          'https://res.cloudinary.com/apideck/image/upload/v1529456047/catalog/salesforce/icon128x128.png',
        ],
        readOnly: true,
      }),
    ),
    id: v.pipe(
      v.string(),
      v.description('The unique identifier of the connection.'),
      v.metadata({ examples: ['crm+salesforce'], readOnly: true }),
    ),
    integration_state: IntegrationStateSchema,
    logo: v.pipe(
      v.string(),
      v.description('The logo of the connection, that will be shown in the Vault'),
      v.metadata({
        examples: [
          'https://c1.sfdcstatic.com/content/dam/web/en_us/www/images/home/logo-salesforce-m.svg',
        ],
        readOnly: true,
      }),
    ),
    metadata: v.pipe(
      v.nullable(v.partial(v.looseObject({}))),
      v.description('Attach your own consumer specific metadata'),
      v.metadata({
        examples: [
          {
            account: { id: 'c01458a5-7276-41ce-bc19-639906b0450a', name: 'My Company' },
            plan: 'enterprise',
          },
        ],
      }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the connection'),
      v.metadata({ examples: ['Salesforce'], readOnly: true }),
    ),
    oauth_grant_type: OAuthGrantTypeSchema,
    resource_schema_support: v.pipe(
      v.array(v.string()),
      v.metadata({ examples: [['leads']], readOnly: true }),
    ),
    resource_settings_support: v.pipe(
      v.array(v.string()),
      v.metadata({ examples: [['leads']], readOnly: true }),
    ),
    revoke_url: v.pipe(
      v.nullable(v.string()),
      v.description(
        "The OAuth revoke URI. Redirect your users to this URI to revoke this connection. Before you can use this URI, you must add `redirect_uri` as a query parameter. Your users will be redirected to this `redirect_uri` after they granted access to your app in the connector's UI.",
      ),
      v.metadata({
        examples: [
          'https://unify.apideck.com/vault/revoke/salesforce/<application-id>?state=<state>',
        ],
        readOnly: true,
      }),
    ),
    service_id: v.pipe(
      v.string(),
      v.description('The ID of the service this connection belongs to.'),
      v.metadata({ examples: ['salesforce'], readOnly: true }),
    ),
    settings: v.pipe(
      v.nullable(v.partial(v.looseObject({}))),
      v.description(
        'Connection settings. Values will persist to `form_fields` with corresponding id',
      ),
      v.metadata({
        examples: [{ api_key: '12345xxxxxx', instance_url: 'https://eu28.salesforce.com' }],
      }),
    ),
    settings_required_for_authorization: v.pipe(
      v.array(v.string()),
      v.description(
        'List of settings that are required to be configured on integration before authorization can occur',
      ),
      v.metadata({ examples: [['client_id', 'client_secret']], readOnly: true }),
    ),
    state: ConnectionStateSchema,
    status: v.pipe(
      v.picklist(['live', 'upcoming', 'requested']),
      v.description('Status of the connection.'),
      v.metadata({ readOnly: true }),
    ),
    subscriptions: v.pipe(v.array(WebhookSubscriptionSchema), v.metadata({ readOnly: true })),
    tag_line: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'CRM software solutions and enterprise cloud computing from Salesforce, the leader in customer relationship management (CRM) and PaaS. Free 30 day trial.',
        ],
        readOnly: true,
      }),
    ),
    unified_api: v.pipe(
      v.string(),
      v.description('The unified API category where the connection belongs to.'),
      v.metadata({ examples: ['crm'], readOnly: true }),
    ),
    updated_at: v.pipe(
      v.nullable(v.number()),
      v.metadata({ examples: [1616662325753], readOnly: true }),
    ),
    validation_support: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
    website: v.pipe(
      v.string(),
      v.description('The website URL of the connection'),
      v.metadata({ examples: ['https://www.salesforce.com'], readOnly: true }),
    ),
  }),
)

export type Connection = v.InferOutput<typeof ConnectionSchema>

export const ConsumerConnectionSchema = v.partial(
  v.object({
    auth_type: AuthTypeSchema,
    consumer_id: v.pipe(v.string(), v.metadata({ examples: ['test_user_id'] })),
    created_at: v.pipe(v.string(), v.metadata({ examples: ['2020-09-19T12:18:37.071Z'] })),
    enabled: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
    icon: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'https://res.cloudinary.com/apideck/image/upload/v1529456047/catalog/salesforce/icon128x128.png',
        ],
      }),
    ),
    id: v.pipe(v.string(), v.metadata({ examples: ['1111+test_user_id'], readOnly: true })),
    logo: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'https://c1.sfdcstatic.com/content/dam/web/en_us/www/images/home/logo-salesforce-m.svg',
        ],
      }),
    ),
    metadata: v.pipe(
      v.nullable(v.partial(v.looseObject({}))),
      v.description('Attach your own consumer specific metadata'),
      v.metadata({
        examples: [
          {
            account: { id: 'c01458a5-7276-41ce-bc19-639906b0450a', name: 'My Company' },
            plan: 'enterprise',
          },
        ],
      }),
    ),
    name: v.pipe(v.string(), v.metadata({ examples: ['Salesforce'] })),
    service_id: v.pipe(v.string(), v.metadata({ examples: ['teamleader'] })),
    settings: v.pipe(
      v.nullable(v.object({})),
      v.description(
        'Connection settings. Values will persist to `form_fields` with corresponding id',
      ),
      v.metadata({ examples: [{ instance_url: 'https://eu28.salesforce.com' }] }),
    ),
    state: v.pipe(
      v.picklist(['available', 'callable', 'added', 'configured', 'authorized']),
      v.metadata({ examples: ['authorized'] }),
    ),
    tag_line: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'CRM software solutions and enterprise cloud computing from Salesforce, the leader in customer relationship management (CRM) and PaaS. Free 30 day trial.',
        ],
        readOnly: true,
      }),
    ),
    unified_api: v.pipe(v.string(), v.metadata({ examples: ['crm'] })),
    updated_at: v.pipe(
      v.nullable(v.string()),
      v.metadata({ examples: ['2020-09-19T12:18:37.071Z'] }),
    ),
    website: v.pipe(
      v.string(),
      v.metadata({ examples: ['https://www.salesforce.com'], readOnly: true }),
    ),
  }),
)

export type ConsumerConnection = v.InferOutput<typeof ConsumerConnectionSchema>

export const VaultEventTypeSchema = v.pipe(
  v.picklist([
    '*',
    'vault.connection.created',
    'vault.connection.updated',
    'vault.connection.disabled',
    'vault.connection.deleted',
    'vault.connection.callable',
    'vault.connection.token_refresh.failed',
  ]),
  v.metadata({ examples: ['vault.connection.created'] }),
)

export type VaultEventType = v.InferOutput<typeof VaultEventTypeSchema>

export const ConnectionEventSchema = v.partial(
  v.object({
    entity: ConsumerConnectionSchema,
    entity_id: v.pipe(
      v.string(),
      v.description("The service provider's ID of the entity that triggered this event"),
      v.metadata({ examples: ['123456ASDF'] }),
    ),
    entity_type: v.pipe(
      v.string(),
      v.description('The type entity that triggered this event'),
      v.metadata({ examples: ['Connection'] }),
    ),
    event_id: v.pipe(
      v.string(),
      v.description('Unique reference to this request event'),
      v.metadata({ examples: ['9755c355-56c3-4a2f-a2da-86ff4411fccb'] }),
    ),
    event_type: VaultEventTypeSchema,
    execution_attempt: v.pipe(
      v.number(),
      v.description('The current count this request event has been attempted'),
      v.metadata({ examples: [2] }),
    ),
    occurred_at: v.pipe(
      v.string(),
      v.description('ISO Datetime for when the original event occurred'),
      v.metadata({ examples: ['2021-10-01T03:14:55.419Z'] }),
    ),
    service_id: v.pipe(
      v.string(),
      v.description('Service provider identifier'),
      v.metadata({ examples: ['close'] }),
    ),
  }),
)

export type ConnectionEvent = v.InferOutput<typeof ConnectionEventSchema>

export const ConnectionImportDataSchema = v.partial(
  v.object({
    credentials: v.pipe(
      v.strictObject({
        access_token: v.optional(
          v.pipe(
            v.string(),
            v.description('Access token'),
            v.metadata({ examples: ['1234567890abcdefghijklmnopqrstuvwxyz'] }),
          ),
        ),
        expires_in: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              'The number of seconds until the token expires. If omitted the token will be queued for refresh.',
            ),
            v.metadata({ examples: [3600] }),
          ),
        ),
        issued_at: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'The datetime at which the token was issued. If omitted the token will be queued for refresh.',
            ),
            v.metadata({ examples: ['2020-01-01T00:00:00Z'] }),
          ),
        ),
        refresh_token: v.pipe(
          v.string(),
          v.description('The refresh token can be used to obtain a new access token.'),
          v.metadata({ examples: ['1234567890abcdefghijklmnopqrstuvwxyz'] }),
        ),
      }),
      v.metadata({
        examples: [
          {
            access_token:
              'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c',
            refresh_token:
              'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.cThIIoDvwdueQB468K5xDc5633seEFoqwxjF_xSJyQQ',
          },
        ],
      }),
    ),
    metadata: v.pipe(
      v.nullable(v.partial(v.looseObject({}))),
      v.description('Attach your own consumer specific metadata'),
      v.metadata({
        examples: [
          {
            account: { id: 'c01458a5-7276-41ce-bc19-639906b0450a', name: 'My Company' },
            plan: 'enterprise',
          },
        ],
      }),
    ),
    settings: v.pipe(
      v.nullable(v.object({})),
      v.description(
        'Connection settings. Values will persist to `form_fields` with corresponding id',
      ),
      v.metadata({ examples: [{ instance_url: 'https://eu28.salesforce.com' }] }),
    ),
  }),
)

export type ConnectionImportData = v.InferOutput<typeof ConnectionImportDataSchema>

export const ConnectionMetadataSchema = v.partial(v.object({ id: v.string(), name: v.string() }))

export type ConnectionMetadata = v.InferOutput<typeof ConnectionMetadataSchema>

export const UnifiedApiIdSchema = v.pipe(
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
)

export type UnifiedApiId = v.InferOutput<typeof UnifiedApiIdSchema>

export const ConnectionWebhookSchema = v.strictObject({
  created_at: v.optional(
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
  ),
  delivery_url: v.pipe(
    v.pipe(v.string(), v.url(), v.regex(/^(https?):\/\//)),
    v.description('The delivery url of the webhook endpoint.'),
    v.metadata({ examples: ['https://example.com/my/webhook/endpoint'] }),
  ),
  description: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('A description of the object.'),
      v.metadata({ examples: ['A description'] }),
    ),
  ),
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
    v.array(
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
    ),
    v.description(
      'The list of subscribed events for this webhook. [`*`] indicates that all events are enabled.',
    ),
    v.metadata({ examples: [['vault.connection.created', 'vault.connection.updated']] }),
  ),
  execute_base_url: v.pipe(
    v.pipe(v.string(), v.url(), v.regex(/^(https?):\/\//)),
    v.description(
      'The Unify Base URL events from connectors will be sent to after service id is appended.',
    ),
    v.metadata({
      examples: ['https://unify.apideck.com/webhook/webhooks/1234/execute'],
      readOnly: true,
    }),
  ),
  id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1234'], readOnly: true }))),
  status: v.pipe(
    v.picklist(['enabled', 'disabled']),
    v.description('The status of the webhook.'),
    v.metadata({ examples: ['enabled'] }),
  ),
  unified_api: UnifiedApiIdSchema,
  updated_at: v.optional(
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
  ),
})

export type ConnectionWebhook = v.InferOutput<typeof ConnectionWebhookSchema>

export const ConsumerIdSchema = v.pipe(
  v.string(),
  v.description(
    "Unique consumer identifier. You can freely choose a consumer ID yourself. Most of the time, this is an ID of your internal data model that represents a user or account in your system (for example account:12345). If the consumer doesn't exist yet, Vault will upsert a consumer based on your ID.",
  ),
  v.metadata({ examples: ['test_consumer_id'] }),
)

export type ConsumerId = v.InferOutput<typeof ConsumerIdSchema>

export const ConsumerMetadataSchema = v.pipe(
  v.partial(
    v.object({
      account_name: v.pipe(
        v.string(),
        v.description('The name of the account as shown in the sidebar.'),
        v.metadata({ examples: ['SpaceX'] }),
      ),
      email: v.pipe(
        v.string(),
        v.description('The email of the user as shown in the sidebar.'),
        v.metadata({ examples: ['elon@musk.com'] }),
      ),
      image: v.pipe(
        v.string(),
        v.description('The avatar of the user in the sidebar. Must be a valid URL'),
        v.metadata({ examples: ['https://www.spacex.com/static/images/share.jpg'] }),
      ),
      user_name: v.pipe(
        v.string(),
        v.description('The name of the user as shown in the sidebar.'),
        v.metadata({ examples: ['Elon Musk'] }),
      ),
    }),
  ),
  v.description(
    'The metadata of the consumer. This is used to display the consumer in the sidebar. This is optional, but recommended.',
  ),
)

export type ConsumerMetadata = v.InferOutput<typeof ConsumerMetadataSchema>

export const RequestCountAllocationSchema = v.pipe(
  v.partial(
    v.object({
      proxy: v.pipe(v.number(), v.metadata({ examples: [10] })),
      unify: v.pipe(v.number(), v.metadata({ examples: [100] })),
      vault: v.pipe(v.number(), v.metadata({ examples: [21] })),
    }),
  ),
  v.metadata({ readOnly: true }),
)

export type RequestCountAllocation = v.InferOutput<typeof RequestCountAllocationSchema>

export const ConsumerSchema = v.object({
  aggregated_request_count: v.optional(
    v.pipe(v.number(), v.metadata({ examples: [101], readOnly: true })),
  ),
  application_id: v.optional(
    v.pipe(
      v.string(),
      v.description('ID of your Apideck Application'),
      v.metadata({ examples: ['dSBdXd2H6Mqwfg0atXHXYcysLJE9qyn1VwBtXHX'], readOnly: true }),
    ),
  ),
  connections: v.optional(
    v.pipe(v.array(ConsumerConnectionSchema), v.metadata({ readOnly: true })),
  ),
  consumer_id: ConsumerIdSchema,
  created: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['2021-05-07T12:55:42.242Z'], readOnly: true })),
  ),
  metadata: v.optional(ConsumerMetadataSchema),
  modified: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['2021-05-07T12:55:42.242Z'], readOnly: true })),
  ),
  request_count_updated: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['2021-05-07T12:55:42.242Z'], readOnly: true })),
  ),
  request_counts: v.optional(RequestCountAllocationSchema),
  services: v.optional(
    v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: ['salesforce'] }))),
      v.metadata({ examples: [['salesforce', 'stripe']], readOnly: true }),
    ),
  ),
})

export type Consumer = v.InferOutput<typeof ConsumerSchema>

export const ConsumerRequestCountsInDateRangeResponseSchema = v.object({
  data: v.partial(
    v.object({
      aggregated_request_count: v.pipe(v.number(), v.metadata({ examples: [40] })),
      application_id: v.pipe(v.string(), v.metadata({ examples: ['1111'] })),
      consumer_id: v.pipe(v.string(), v.metadata({ examples: ['test_user_id'] })),
      end_datetime: v.pipe(v.string(), v.metadata({ examples: ['2021-05-10T12:00:00.000Z'] })),
      request_counts: RequestCountAllocationSchema,
      start_datetime: v.pipe(v.string(), v.metadata({ examples: ['2021-05-01T12:00:00.000Z'] })),
    }),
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
})

export type ConsumerRequestCountsInDateRangeResponse = v.InferOutput<
  typeof ConsumerRequestCountsInDateRangeResponseSchema
>

export const CreateConnectionResponseSchema = v.object({
  data: ConnectionSchema,
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [201] }),
  ),
})

export type CreateConnectionResponse = v.InferOutput<typeof CreateConnectionResponseSchema>

export const CreateConsumerResponseSchema = v.object({
  data: ConsumerSchema,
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
})

export type CreateConsumerResponse = v.InferOutput<typeof CreateConsumerResponseSchema>

export const CreateSessionResponseSchema = v.strictObject({
  data: v.strictObject({
    session_token: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJjb25zdW1lcl9pZCI6InRlc3RfdXNlcl9pZCIsImFwcGxpY2F0aW9uX2lkIj',
        ],
        readOnly: true,
      }),
    ),
    session_uri: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'http://vault.apideck.com/session/eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJjb25zdW1lcl9pZCI6InRlc3RfdXNlcl9pZCIsImFwcGxpY2F0aW9uX2lkIj',
        ],
        readOnly: true,
      }),
    ),
  }),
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
})

export type CreateSessionResponse = v.InferOutput<typeof CreateSessionResponseSchema>

export const DeleteConsumerResponseSchema = v.object({
  data: v.partial(v.object({ consumer_id: ConsumerIdSchema })),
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
})

export type DeleteConsumerResponse = v.InferOutput<typeof DeleteConsumerResponseSchema>

export const GetConnectionResponseSchema = v.object({
  data: ConnectionSchema,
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
})

export type GetConnectionResponse = v.InferOutput<typeof GetConnectionResponseSchema>

export const GetConnectionsResponseSchema = v.object({
  data: v.array(ConnectionSchema),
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
})

export type GetConnectionsResponse = v.InferOutput<typeof GetConnectionsResponseSchema>

export const GetConsumerResponseSchema = v.object({
  data: ConsumerSchema,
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
})

export type GetConsumerResponse = v.InferOutput<typeof GetConsumerResponseSchema>

export const LinksSchema = v.pipe(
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
)

export type Links = v.InferOutput<typeof LinksSchema>

export const MetaSchema = v.pipe(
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
)

export type Meta = v.InferOutput<typeof MetaSchema>

export const GetConsumersResponseSchema = v.object({
  data: v.array(
    v.partial(
      v.object({
        aggregated_request_count: v.pipe(v.number(), v.metadata({ examples: [101] })),
        application_id: v.pipe(v.string(), v.metadata({ examples: ['1111'] })),
        consumer_id: v.pipe(v.string(), v.metadata({ examples: ['test_consumer_id'] })),
        created: v.pipe(v.string(), v.metadata({ examples: ['2021-05-07T12:55:42.242Z'] })),
        metadata: ConsumerMetadataSchema,
        modified: v.pipe(v.string(), v.metadata({ examples: ['2021-05-07T12:55:42.242Z'] })),
        request_count_updated: v.pipe(
          v.string(),
          v.metadata({ examples: ['2021-05-07T12:55:42.242Z'] }),
        ),
        request_counts: RequestCountAllocationSchema,
        services: v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: ['salesforce'] }))),
          v.metadata({ examples: [['salesforce', 'stripe']] }),
        ),
      }),
    ),
  ),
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
})

export type GetConsumersResponse = v.InferOutput<typeof GetConsumersResponseSchema>

export const LogSchema = v.strictObject({
  api_style: v.pipe(
    v.string(),
    v.description('Indicates if the request was made via REST or Graphql endpoint.'),
    v.metadata({ examples: ['REST'] }),
  ),
  base_url: v.pipe(
    v.string(),
    v.description('The Apideck base URL the request was made to.'),
    v.metadata({ examples: ['unify.apideck.com'] }),
  ),
  child_request: v.pipe(
    v.boolean(),
    v.description('Indicates whether or not this is a child or parent request.'),
    v.metadata({ examples: [false] }),
  ),
  consumer_id: v.pipe(
    v.string(),
    v.description('The consumer Id associated with the request.'),
    v.metadata({ examples: ['test-consumer'] }),
  ),
  duration: v.pipe(
    v.number(),
    v.description(
      'The entire execution time in milliseconds it took to call the Apideck service provider.',
    ),
    v.metadata({ examples: [2220.379304] }),
  ),
  error_message: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('If error occurred, this is brief explanation'),
      v.metadata({ examples: ['Refresh token is invalid'] }),
    ),
  ),
  execution: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The entire execution time in milliseconds it took to make the request.'),
    v.metadata({ examples: [2248] }),
  ),
  has_children: v.pipe(
    v.boolean(),
    v.description(
      'When request is a parent request, this indicates if there are child requests associated.',
    ),
    v.metadata({ examples: [false] }),
  ),
  http_method: v.pipe(
    v.string(),
    v.description('HTTP Method of request.'),
    v.metadata({ examples: ['GET'] }),
  ),
  id: v.pipe(
    v.string(),
    v.description('UUID acting as Request Identifier.'),
    v.metadata({ examples: ['0b5f7480-5550-4f5c-a5fc-3c01ac43dd0f'] }),
  ),
  latency: v.pipe(
    v.number(),
    v.description('Latency added by making this request via Unified Api.'),
    v.metadata({ examples: [27.620695999999953] }),
  ),
  operation: v.pipe(
    v.strictObject({
      id: v.pipe(
        v.string(),
        v.description('The OpenApi Operation Id associated with the request'),
        v.metadata({ examples: ['connectionsAll'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The OpenApi Operation name associated with the request'),
        v.metadata({ examples: ['Get All Connections'] }),
      ),
    }),
    v.description('The request as defined in OpenApi Spec.'),
  ),
  parent_id: v.pipe(
    v.nullable(v.string()),
    v.description("When request is a child request, this UUID indicates it's parent request."),
    v.metadata({ examples: ['0b5f7480-5550-4f5c-a5fc-3c01ac43dd0f'] }),
  ),
  path: v.pipe(
    v.string(),
    v.description('The path component of the URI the request was made to.'),
    v.metadata({ examples: ['/vault/connections'] }),
  ),
  sandbox: v.pipe(
    v.boolean(),
    v.description(
      'Indicates whether the request was made using Apidecks sandbox credentials or not.',
    ),
    v.metadata({ examples: [false] }),
  ),
  service: v.pipe(
    v.strictObject({
      id: v.pipe(
        v.string(),
        v.description('Apideck service provider id.'),
        v.metadata({ examples: ['apideck-vault'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Apideck service provider name.'),
        v.metadata({ examples: ['Apideck Vault'] }),
      ),
    }),
    v.description('Apideck service provider associated with request.'),
  ),
  source_ip: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('The IP address of the source of the request.'),
      v.metadata({ examples: ['94.227.131.238'] }),
    ),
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
  unified_api: v.pipe(
    v.picklist([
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
    ]),
    v.description('Which Unified Api request was made to.'),
    v.metadata({ examples: ['vault'] }),
  ),
})

export type Log = v.InferOutput<typeof LogSchema>

export const GetLogsResponseSchema = v.object({
  data: v.array(LogSchema),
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
})

export type GetLogsResponse = v.InferOutput<typeof GetLogsResponseSchema>

export const LogsFilterSchema = v.partial(
  v.object({
    connector_id: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['crm+salesforce'] })),
    exclude_unified_apis: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['vault,proxy'] })),
    status_code: v.pipe(v.nullable(v.number()), v.metadata({ examples: [201] })),
  }),
)

export type LogsFilter = v.InferOutput<typeof LogsFilterSchema>

export const NotFoundResponseSchema = v.partial(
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
)

export type NotFoundResponse = v.InferOutput<typeof NotFoundResponseSchema>

export const NotImplementedResponseSchema = v.partial(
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
)

export type NotImplementedResponse = v.InferOutput<typeof NotImplementedResponseSchema>

export const PaymentRequiredResponseSchema = v.partial(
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
)

export type PaymentRequiredResponse = v.InferOutput<typeof PaymentRequiredResponseSchema>

export const ProxyRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({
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
  }),
)

export type ProxyRequest = v.InferOutput<typeof ProxyRequestSchema>

export const SessionSchema = v.partial(
  v.strictObject({
    consumer_metadata: ConsumerMetadataSchema,
    custom_consumer_settings: v.pipe(
      v.any(),
      v.description('Custom consumer settings that are passed as part of the session.'),
      v.metadata({
        examples: [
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
    redirect_uri: v.pipe(
      v.string(),
      v.description('The URL to redirect the user to after the session has been configured.'),
      v.metadata({ examples: ['https://mysaas.com/dashboard'] }),
    ),
    settings: v.pipe(
      v.strictObject({
        allow_actions: v.optional(
          v.pipe(
            v.array(v.picklist(['delete', 'disconnect', 'reauthorize', 'disable'])),
            v.description(
              'Hide actions from your users in [Vault](/apis/vault/reference#section/Get-Started). Actions in `allow_actions` will be shown on a connection in Vault.\nAvailable actions are: `delete`, `disconnect`, `reauthorize` and `disable`.\nEmpty array will hide all actions. By default all actions are visible.',
            ),
          ),
        ),
        auto_redirect: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Automatically redirect to redirect uri after the connection has been configured as callable. Defaults to `false`.',
          ),
        ),
        hide_guides: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Hide Apideck connection guides in [Vault](/apis/vault/reference#section/Get-Started). Defaults to `false`.',
          ),
        ),
        hide_resource_settings: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'A boolean that controls the display of the configurable resources for an integration. When set to true, the resource configuration options will be hidden and not shown to the user. When set to false, the resource configuration options will be displayed to the user.',
          ),
        ),
        isolation_mode: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Configure [Vault](/apis/vault/reference#section/Get-Started) to run in isolation mode, meaning it only shows the connection settings and hides the navigation items.',
          ),
        ),
        sandbox_mode: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Configure [Vault](/apis/vault/reference#section/Get-Started) to show a banner informing the logged in user is in a test environment.',
          ),
        ),
        session_length: v.pipe(
          v.optional(v.string(), '1h'),
          v.description('The duration of time the session is valid for (maximum 1 week).'),
          v.metadata({ examples: ['30m'] }),
        ),
        show_logs: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'Configure [Vault](/apis/vault/reference#section/Get-Started) to show the logs page. Defaults to `true`.',
          ),
        ),
        show_sidebar: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'Configure [Vault](/apis/vault/reference#section/Get-Started) to show the sidebar. Defaults to `true`.',
          ),
        ),
        show_suggestions: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Configure [Vault](/apis/vault/reference#section/Get-Started) to show the suggestions page. Defaults to `false`.',
          ),
        ),
        unified_apis: v.optional(
          v.pipe(
            v.array(UnifiedApiIdSchema),
            v.description(
              'Provide the IDs of the Unified APIs you want to be visible. Leaving it empty or omitting this field will show all Unified APIs.',
            ),
          ),
        ),
      }),
      v.description('Settings to change the way the Vault is displayed.'),
    ),
    theme: v.pipe(
      v.partial(
        v.object({
          favicon: v.pipe(
            v.string(),
            v.description('The URL to the favicon to use for Vault.'),
            v.metadata({ examples: ['https://res.cloudinary.com/apideck/icons/intercom'] }),
          ),
          logo: v.pipe(
            v.string(),
            v.description('The URL to the logo to use for Vault.'),
            v.metadata({ examples: ['https://res.cloudinary.com/apideck/icons/intercom'] }),
          ),
          primary_color: v.pipe(
            v.string(),
            v.description('The primary color to use for Vault.'),
            v.metadata({ examples: ['#286efa'] }),
          ),
          privacy_url: v.pipe(
            v.string(),
            v.description('The URL to the privacy policy that will be shown in the sidebar.'),
            v.metadata({ examples: ['https://compliance.apideck.com/privacy-policy'] }),
          ),
          sidepanel_background_color: v.pipe(
            v.string(),
            v.description('The background color to use for the sidebar.'),
            v.metadata({ examples: ['#286efa'] }),
          ),
          sidepanel_text_color: v.pipe(
            v.string(),
            v.description('The text color to use for the sidebar.'),
            v.metadata({ examples: ['#FFFFFF'] }),
          ),
          terms_url: v.pipe(
            v.string(),
            v.description('The URL to the terms and conditions that will be shown in the sidebar.'),
            v.metadata({
              examples: [
                'https://www.termsfeed.com/terms-conditions/957c85c1b089ae9e3219c83eff65377e',
              ],
            }),
          ),
          vault_name: v.pipe(
            v.string(),
            v.description('The name that will be shown in the sidebar.'),
            v.metadata({ examples: ['Intercom'] }),
          ),
        }),
      ),
      v.description('Theming options to change the look and feel of Vault.'),
    ),
  }),
)

export type Session = v.InferOutput<typeof SessionSchema>

export const UnauthorizedResponseSchema = v.partial(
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
)

export type UnauthorizedResponse = v.InferOutput<typeof UnauthorizedResponseSchema>

export const UnexpectedErrorResponseSchema = v.partial(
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
)

export type UnexpectedErrorResponse = v.InferOutput<typeof UnexpectedErrorResponseSchema>

export const UnprocessableResponseSchema = v.partial(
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
)

export type UnprocessableResponse = v.InferOutput<typeof UnprocessableResponseSchema>

export const UpdateConnectionResponseSchema = v.object({
  data: ConnectionSchema,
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
})

export type UpdateConnectionResponse = v.InferOutput<typeof UpdateConnectionResponseSchema>

export const UpdateConsumerRequestSchema = v.partial(
  v.strictObject({ metadata: ConsumerMetadataSchema }),
)

export type UpdateConsumerRequest = v.InferOutput<typeof UpdateConsumerRequestSchema>

export const UpdateConsumerResponseSchema = v.object({
  data: ConsumerSchema,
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
})

export type UpdateConsumerResponse = v.InferOutput<typeof UpdateConsumerResponseSchema>

export const ApiParamsSchema = v.string()
export const ApplicationIdParamsSchema = v.string()
export const CodeParamsSchema = v.string()
export const ConfiguredParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const ConsumerIdParamsSchema = v.string()
export const CursorParamsSchema = v.nullable(v.string())
export const EndDatetimeParamsSchema = v.string()
export const FilterParamsSchema = LogsFilterSchema
export const IdParamsSchema = v.string()
export const LimitParamsSchema = v.pipe(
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
)
export const RawParamsSchema = v.optional(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
  'false',
)
export const RedirectUriParamsSchema = v.string()
export const ResourceParamsSchema = v.string()
export const ScopeParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => {
    if (typeof input !== 'string') return input
    const text = input
    return text === '' ? [] : text.split(' ')
  }),
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(v.string()),
)
export const ServiceIdParamsSchema = v.string()
export const StartDatetimeParamsSchema = v.string()
export const StateParamsSchema = v.string()
export const UnifiedApiParamsSchema = v.string()
export const XApideckAppIdParamsSchema = v.string()
export const XApideckConsumerIdParamsSchema = v.string()
export const XApideckDownstreamAuthorizationParamsSchema = v.string()
export const XApideckDownstreamMethodParamsSchema = v.string()
export const XApideckDownstreamUrlParamsSchema = v.string()
export const XApideckServiceIdParamsSchema = v.string()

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
      schema: v.pipe(
        v.boolean(),
        v.description('Indicates if the error returned in the body is from the downstream'),
      ),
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
  param: v.object({ service_id: v.string(), application_id: v.string() }),
  query: v.object({
    state: v.string(),
    redirect_uri: v.string(),
    scope: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
  }),
})

export const getVaultCallbackHandler = defineHandler({
  query: v.object({ state: v.string(), code: v.string() }),
})

export const getVaultConnectionsHandler = defineHandler({
  query: v.partial(
    v.object({
      api: v.string(),
      configured: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  header: v.object({ 'x-apideck-consumer-id': v.string(), 'x-apideck-app-id': v.string() }),
  response: GetConnectionsResponseSchema,
})

export const getVaultConnectionsUnifiedApiServiceIdHandler = defineHandler({
  param: v.object({ service_id: v.string(), unified_api: v.string() }),
  header: v.object({ 'x-apideck-consumer-id': v.string(), 'x-apideck-app-id': v.string() }),
  response: GetConnectionResponseSchema,
})

export const postVaultConnectionsUnifiedApiServiceIdHandler = defineHandler({
  param: v.object({ service_id: v.string(), unified_api: v.string() }),
  header: v.object({ 'x-apideck-consumer-id': v.string(), 'x-apideck-app-id': v.string() }),
  json: ConnectionSchema,
  response: CreateConnectionResponseSchema,
})

export const deleteVaultConnectionsUnifiedApiServiceIdHandler = defineHandler({
  param: v.object({ service_id: v.string(), unified_api: v.string() }),
  header: v.object({ 'x-apideck-consumer-id': v.string(), 'x-apideck-app-id': v.string() }),
})

export const patchVaultConnectionsUnifiedApiServiceIdHandler = defineHandler({
  param: v.object({ service_id: v.string(), unified_api: v.string() }),
  header: v.object({ 'x-apideck-consumer-id': v.string(), 'x-apideck-app-id': v.string() }),
  json: ConnectionSchema,
  response: UpdateConnectionResponseSchema,
})

export const postVaultConnectionsUnifiedApiServiceIdImportHandler = defineHandler({
  param: v.object({ service_id: v.string(), unified_api: v.string() }),
  header: v.object({ 'x-apideck-consumer-id': v.string(), 'x-apideck-app-id': v.string() }),
  json: ConnectionImportDataSchema,
  response: CreateConnectionResponseSchema,
})

export const postVaultConnectionsUnifiedApiServiceIdTokenHandler = defineHandler({
  param: v.object({ service_id: v.string(), unified_api: v.string() }),
  header: v.object({ 'x-apideck-consumer-id': v.string(), 'x-apideck-app-id': v.string() }),
  json: v.partial(v.strictObject({})),
  response: GetConnectionResponseSchema,
})

export const getVaultConnectionsUnifiedApiServiceIdResourceConfigHandler = defineHandler({
  param: v.object({ unified_api: v.string(), service_id: v.string(), resource: v.string() }),
  header: v.object({ 'x-apideck-consumer-id': v.string(), 'x-apideck-app-id': v.string() }),
  response: GetConnectionResponseSchema,
})

export const patchVaultConnectionsUnifiedApiServiceIdResourceConfigHandler = defineHandler({
  param: v.object({ service_id: v.string(), unified_api: v.string(), resource: v.string() }),
  header: v.object({ 'x-apideck-consumer-id': v.string(), 'x-apideck-app-id': v.string() }),
  json: ConnectionSchema,
  response: UpdateConnectionResponseSchema,
})

export const getVaultConsumersHandler = defineHandler({
  query: v.object({
    cursor: v.optional(v.nullable(v.string())),
    limit: v.pipe(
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
  }),
  header: v.object({ 'x-apideck-app-id': v.string() }),
  response: GetConsumersResponseSchema,
})

export const postVaultConsumersHandler = defineHandler({
  header: v.object({ 'x-apideck-app-id': v.string() }),
  json: ConsumerSchema,
  response: CreateConsumerResponseSchema,
})

export const getVaultConsumersConsumerIdHandler = defineHandler({
  param: v.object({ consumer_id: v.string() }),
  header: v.object({ 'x-apideck-app-id': v.string() }),
  response: GetConsumerResponseSchema,
})

export const deleteVaultConsumersConsumerIdHandler = defineHandler({
  param: v.object({ consumer_id: v.string() }),
  header: v.object({ 'x-apideck-app-id': v.string() }),
  response: DeleteConsumerResponseSchema,
})

export const patchVaultConsumersConsumerIdHandler = defineHandler({
  param: v.object({ consumer_id: v.string() }),
  header: v.object({ 'x-apideck-app-id': v.string() }),
  json: UpdateConsumerRequestSchema,
  response: UpdateConsumerResponseSchema,
})

export const getVaultConsumersConsumerIdStatsHandler = defineHandler({
  param: v.object({ consumer_id: v.string() }),
  query: v.object({ start_datetime: v.string(), end_datetime: v.string() }),
  header: v.object({ 'x-apideck-app-id': v.string() }),
  response: ConsumerRequestCountsInDateRangeResponseSchema,
})

export const getVaultLogsHandler = defineHandler({
  query: v.object({
    filter: v.optional(
      v.partial(
        v.object({
          connector_id: v.pipe(
            v.nullable(v.string()),
            v.metadata({ examples: ['crm+salesforce'] }),
          ),
          exclude_unified_apis: v.pipe(
            v.nullable(v.string()),
            v.metadata({ examples: ['vault,proxy'] }),
          ),
          status_code: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                ),
              ),
            ),
            v.metadata({ examples: [201] }),
          ),
        }),
      ),
    ),
    cursor: v.optional(v.nullable(v.string())),
    limit: v.pipe(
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
  }),
  header: v.object({ 'x-apideck-app-id': v.string(), 'x-apideck-consumer-id': v.string() }),
  response: GetLogsResponseSchema,
})

export const getVaultRevokeServiceIdApplicationIdHandler = defineHandler({
  param: v.object({ service_id: v.string(), application_id: v.string() }),
  query: v.object({ state: v.string(), redirect_uri: v.string() }),
})

export const postVaultSessionsHandler = defineHandler({
  header: v.object({ 'x-apideck-consumer-id': v.string(), 'x-apideck-app-id': v.string() }),
  json: SessionSchema,
  response: CreateSessionResponseSchema,
})
