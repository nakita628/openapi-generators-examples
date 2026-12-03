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

export const AuthTypeSchema = Type.Union(
  [
    Type.Literal('oauth2'),
    Type.Literal('apiKey'),
    Type.Literal('basic'),
    Type.Literal('custom'),
    Type.Literal('none'),
  ],
  {
    ref: 'AuthType',
    description: 'Type of authorization used by the connector',
    examples: ['oauth2'],
    readOnly: true,
  },
)

export type AuthType = Static<typeof AuthTypeSchema>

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

export const SimpleFormFieldOptionSchema = Type.Object(
  {
    label: Type.Optional(Type.String({ examples: ['General Channel'] })),
    value: Type.Optional(
      Type.Union([
        Type.String({ examples: ['general'] }),
        Type.Integer({ examples: [123] }),
        Type.Number({ examples: [12.5] }),
        Type.Boolean({ examples: [true] }),
        Type.Array(Type.Union([Type.String(), Type.Integer(), Type.Number()]), {
          examples: [['team', 'general']],
        }),
      ]),
    ),
  },
  { ref: 'SimpleFormFieldOption' },
)

export type SimpleFormFieldOption = Static<typeof SimpleFormFieldOptionSchema>

export const FormFieldOptionGroupSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ examples: ['1234'] })),
    label: Type.Optional(Type.String({ examples: ['General Channel'] })),
    options: Type.Optional(Type.Array(SimpleFormFieldOptionSchema)),
  },
  { ref: 'FormFieldOptionGroup' },
)

export type FormFieldOptionGroup = Static<typeof FormFieldOptionGroupSchema>

export const FormFieldOptionSchema = Type.Union(
  [SimpleFormFieldOptionSchema, FormFieldOptionGroupSchema],
  { ref: 'FormFieldOption' },
)

export type FormFieldOption = Static<typeof FormFieldOptionSchema>

export const FormFieldSchema = Type.Object(
  {
    allow_custom_values: Type.Optional(
      Type.Boolean({
        description:
          'Only applicable to select fields. Allow the user to add a custom value though the option select if the desired value is not in the option select list.',
        examples: [false],
        default: false,
      }),
    ),
    custom_field: Type.Optional(Type.Boolean({ examples: [false] })),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The description of the form field',
          examples: ['Slack channel to push notification to'],
        }),
        Type.Null(),
      ]),
    ),
    disabled: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: 'Indicates if the form field is displayed in a “read-only” mode.',
          examples: [false],
        }),
        Type.Null(),
      ]),
    ),
    hidden: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Indicates if the form field is not displayed but the value that is being stored on the connection.',
          examples: [false],
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier of the form field.',
        examples: ['channel'],
      }),
    ),
    label: Type.Optional(
      Type.String({ description: 'The label of the field', examples: ['Channel'] }),
    ),
    options: Type.Optional(
      Type.Array(FormFieldOptionSchema, {
        examples: [[{ label: 'General Channel', value: 'general' }]],
      }),
    ),
    placeholder: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The placeholder for the form field',
          examples: ['Select a channel'],
        }),
        Type.Null(),
      ]),
    ),
    prefix: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Prefix to display in front of the form field.',
          examples: ['https://'],
        }),
        Type.Null(),
      ]),
    ),
    required: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if the form field is required, which means it must be filled in before the form can be submitted',
        examples: [true],
      }),
    ),
    sensitive: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Indicates if the form field contains sensitive data, which will display the value as a masked input.',
          examples: [false],
        }),
        Type.Null(),
      ]),
    ),
    suffix: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Suffix to display next to the form field.',
          examples: ['.shopify.com'],
        }),
        Type.Null(),
      ]),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('text'),
          Type.Literal('checkbox'),
          Type.Literal('tel'),
          Type.Literal('email'),
          Type.Literal('url'),
          Type.Literal('textarea'),
          Type.Literal('select'),
          Type.Literal('filtered-select'),
          Type.Literal('multi-select'),
          Type.Literal('datetime'),
          Type.Literal('date'),
          Type.Literal('time'),
          Type.Literal('number'),
        ],
        { examples: ['select'] },
      ),
    ),
  },
  { ref: 'FormField' },
)

export type FormField = Static<typeof FormFieldSchema>

export const IntegrationStateSchema = Type.Union(
  [Type.Literal('disabled'), Type.Literal('needs_configuration'), Type.Literal('configured')],
  {
    ref: 'IntegrationState',
    description: 'The current state of the Integration.',
    examples: ['configured'],
    readOnly: true,
  },
)

export type IntegrationState = Static<typeof IntegrationStateSchema>

export const OAuthGrantTypeSchema = Type.Union(
  [
    Type.Literal('authorization_code'),
    Type.Literal('client_credentials'),
    Type.Literal('password'),
  ],
  {
    ref: 'OAuthGrantType',
    description:
      'OAuth grant type used by the connector. More info: https://oauth.net/2/grant-types',
    examples: ['authorization_code'],
    readOnly: true,
  },
)

export type OAuthGrantType = Static<typeof OAuthGrantTypeSchema>

export const ConnectionStateSchema = Type.Union(
  [
    Type.Literal('available'),
    Type.Literal('callable'),
    Type.Literal('added'),
    Type.Literal('authorized'),
    Type.Literal('invalid'),
  ],
  {
    ref: 'ConnectionState',
    description: '[Connection state flow](#section/Connection-state)',
    examples: ['authorized'],
    readOnly: true,
  },
)

export type ConnectionState = Static<typeof ConnectionStateSchema>

export const WebhookSubscriptionSchema = Type.Object(
  {
    created_at: Type.Optional(
      Type.String({
        description: 'The date and time the webhook subscription was created downstream',
        examples: ['2020-10-01T12:00:00.000Z'],
      }),
    ),
    downstream_event_types: Type.Optional(
      Type.Array(
        Type.String({ description: 'The Downstream Event Type', examples: ['contacts.CREATED'] }),
        { description: 'The list of downstream Events this connection is subscribed to' },
      ),
    ),
    downstream_id: Type.Optional(
      Type.String({
        description: 'The ID of the downstream service',
        examples: ['5f5f5f5f5f5f5f5f5f5f5f5f'],
      }),
    ),
    execute_url: Type.Optional(
      Type.String({
        description: 'The URL the downstream is sending to when the event is triggered',
        examples: [
          'https://unify.apideck.com/webhook/w/{lookupIdToken}/{serviceId}?e={downstreamEventType}',
        ],
      }),
    ),
    unify_event_types: Type.Optional(
      Type.Array(
        Type.String({ description: 'The Unify Event Type', examples: ['crm.contact.created'] }),
        { description: 'The list of Unify Events this connection is subscribed to' },
      ),
    ),
  },
  { ref: 'WebhookSubscription', additionalProperties: false, readOnly: true },
)

export type WebhookSubscription = Static<typeof WebhookSubscriptionSchema>

export const ConnectionSchema = Type.Object(
  {
    auth_type: Type.Optional(AuthTypeSchema),
    authorize_url: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "The OAuth redirect URI. Redirect your users to this URI to let them authorize your app in the connector's UI. Before you can use this URI, you must add `redirect_uri` as a query parameter. Your users will be redirected to this `redirect_uri` after they granted access to your app in the connector's UI.",
          examples: [
            'https://unify.apideck.com/vault/authorize/salesforce/<application-id>?state=<state>',
          ],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    configurable_resources: Type.Optional(
      Type.Array(Type.String(), {
        examples: [['opportunities', 'companies', 'contacts', 'leads']],
        readOnly: true,
      }),
    ),
    configuration: Type.Optional(
      Type.Array(
        Type.Object({
          defaults: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Optional(Type.String({ examples: ['ProductInterest'] })),
                options: Type.Optional(Type.Array(FormFieldOptionSchema)),
                target: Type.Optional(
                  Type.Union([Type.Literal('custom_fields'), Type.Literal('resource')], {
                    examples: ['custom_fields'],
                    readOnly: true,
                  }),
                ),
                value: Type.Optional(
                  Type.Union([
                    Type.String({ examples: ['GC5000 series'] }),
                    Type.Integer({ examples: [10] }),
                    Type.Number({ examples: [10.5] }),
                    Type.Boolean({ examples: [true] }),
                    Type.Array(
                      Type.Union([
                        Type.String({ examples: ['GC6000 series'] }),
                        Type.Integer({ examples: [10] }),
                        Type.Number({ examples: [10.5] }),
                      ]),
                    ),
                  ]),
                ),
              }),
            ),
          ),
          resource: Type.Optional(Type.String({ examples: ['leads'] })),
        }),
      ),
    ),
    created_at: Type.Optional(Type.Number({ examples: [1615563533390], readOnly: true })),
    enabled: Type.Optional(
      Type.Boolean({
        description:
          'Whether the connection is enabled or not. You can enable or disable a connection using the Update Connection API.',
        examples: [true],
      }),
    ),
    form_fields: Type.Optional(
      Type.Array(FormFieldSchema, {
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
      }),
    ),
    has_guide: Type.Optional(
      Type.Boolean({
        description:
          'Whether the connector has a guide available in the developer docs or not (https://docs.apideck.com/connectors/{service_id}/docs/consumer+connection).',
        examples: [true],
        readOnly: true,
      }),
    ),
    icon: Type.Optional(
      Type.String({
        description: 'A visual icon of the connection, that will be shown in the Vault',
        examples: [
          'https://res.cloudinary.com/apideck/image/upload/v1529456047/catalog/salesforce/icon128x128.png',
        ],
        readOnly: true,
      }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier of the connection.',
        examples: ['crm+salesforce'],
        readOnly: true,
      }),
    ),
    integration_state: Type.Optional(IntegrationStateSchema),
    logo: Type.Optional(
      Type.String({
        description: 'The logo of the connection, that will be shown in the Vault',
        examples: [
          'https://c1.sfdcstatic.com/content/dam/web/en_us/www/images/home/logo-salesforce-m.svg',
        ],
        readOnly: true,
      }),
    ),
    metadata: Type.Optional(
      Type.Union([
        Type.Object(
          {},
          {
            description: 'Attach your own consumer specific metadata',
            examples: [
              {
                account: { id: 'c01458a5-7276-41ce-bc19-639906b0450a', name: 'My Company' },
                plan: 'enterprise',
              },
            ],
          },
        ),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(
      Type.String({
        description: 'The name of the connection',
        examples: ['Salesforce'],
        readOnly: true,
      }),
    ),
    oauth_grant_type: Type.Optional(OAuthGrantTypeSchema),
    resource_schema_support: Type.Optional(
      Type.Array(Type.String(), { examples: [['leads']], readOnly: true }),
    ),
    resource_settings_support: Type.Optional(
      Type.Array(Type.String(), { examples: [['leads']], readOnly: true }),
    ),
    revoke_url: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "The OAuth revoke URI. Redirect your users to this URI to revoke this connection. Before you can use this URI, you must add `redirect_uri` as a query parameter. Your users will be redirected to this `redirect_uri` after they granted access to your app in the connector's UI.",
          examples: [
            'https://unify.apideck.com/vault/revoke/salesforce/<application-id>?state=<state>',
          ],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    service_id: Type.Optional(
      Type.String({
        description: 'The ID of the service this connection belongs to.',
        examples: ['salesforce'],
        readOnly: true,
      }),
    ),
    settings: Type.Optional(
      Type.Union([
        Type.Object(
          {},
          {
            description:
              'Connection settings. Values will persist to `form_fields` with corresponding id',
            examples: [{ api_key: '12345xxxxxx', instance_url: 'https://eu28.salesforce.com' }],
          },
        ),
        Type.Null(),
      ]),
    ),
    settings_required_for_authorization: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of settings that are required to be configured on integration before authorization can occur',
        examples: [['client_id', 'client_secret']],
        readOnly: true,
      }),
    ),
    state: Type.Optional(ConnectionStateSchema),
    status: Type.Optional(
      Type.Union([Type.Literal('live'), Type.Literal('upcoming'), Type.Literal('requested')], {
        description: 'Status of the connection.',
        readOnly: true,
      }),
    ),
    subscriptions: Type.Optional(Type.Array(WebhookSubscriptionSchema, { readOnly: true })),
    tag_line: Type.Optional(
      Type.String({
        examples: [
          'CRM software solutions and enterprise cloud computing from Salesforce, the leader in customer relationship management (CRM) and PaaS. Free 30 day trial.',
        ],
        readOnly: true,
      }),
    ),
    unified_api: Type.Optional(
      Type.String({
        description: 'The unified API category where the connection belongs to.',
        examples: ['crm'],
        readOnly: true,
      }),
    ),
    updated_at: Type.Optional(
      Type.Union([Type.Number({ examples: [1616662325753], readOnly: true }), Type.Null()]),
    ),
    validation_support: Type.Optional(Type.Boolean({ readOnly: true })),
    website: Type.Optional(
      Type.String({
        description: 'The website URL of the connection',
        examples: ['https://www.salesforce.com'],
        readOnly: true,
      }),
    ),
  },
  { ref: 'Connection' },
)

export type Connection = Static<typeof ConnectionSchema>

export const ConsumerConnectionSchema = Type.Object(
  {
    auth_type: Type.Optional(AuthTypeSchema),
    consumer_id: Type.Optional(Type.String({ examples: ['test_user_id'] })),
    created_at: Type.Optional(Type.String({ examples: ['2020-09-19T12:18:37.071Z'] })),
    enabled: Type.Optional(Type.Boolean({ examples: [true] })),
    icon: Type.Optional(
      Type.String({
        examples: [
          'https://res.cloudinary.com/apideck/image/upload/v1529456047/catalog/salesforce/icon128x128.png',
        ],
      }),
    ),
    id: Type.Optional(Type.String({ examples: ['1111+test_user_id'], readOnly: true })),
    logo: Type.Optional(
      Type.String({
        examples: [
          'https://c1.sfdcstatic.com/content/dam/web/en_us/www/images/home/logo-salesforce-m.svg',
        ],
      }),
    ),
    metadata: Type.Optional(
      Type.Union([
        Type.Object(
          {},
          {
            description: 'Attach your own consumer specific metadata',
            examples: [
              {
                account: { id: 'c01458a5-7276-41ce-bc19-639906b0450a', name: 'My Company' },
                plan: 'enterprise',
              },
            ],
          },
        ),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(Type.String({ examples: ['Salesforce'] })),
    service_id: Type.Optional(Type.String({ examples: ['teamleader'] })),
    settings: Type.Optional(
      Type.Union([
        Type.Object(
          {},
          {
            description:
              'Connection settings. Values will persist to `form_fields` with corresponding id',
            examples: [{ instance_url: 'https://eu28.salesforce.com' }],
          },
        ),
        Type.Null(),
      ]),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('available'),
          Type.Literal('callable'),
          Type.Literal('added'),
          Type.Literal('configured'),
          Type.Literal('authorized'),
        ],
        { examples: ['authorized'] },
      ),
    ),
    tag_line: Type.Optional(
      Type.String({
        examples: [
          'CRM software solutions and enterprise cloud computing from Salesforce, the leader in customer relationship management (CRM) and PaaS. Free 30 day trial.',
        ],
        readOnly: true,
      }),
    ),
    unified_api: Type.Optional(Type.String({ examples: ['crm'] })),
    updated_at: Type.Optional(
      Type.Union([Type.String({ examples: ['2020-09-19T12:18:37.071Z'] }), Type.Null()]),
    ),
    website: Type.Optional(
      Type.String({ examples: ['https://www.salesforce.com'], readOnly: true }),
    ),
  },
  { ref: 'ConsumerConnection' },
)

export type ConsumerConnection = Static<typeof ConsumerConnectionSchema>

export const VaultEventTypeSchema = Type.Union(
  [
    Type.Literal('*'),
    Type.Literal('vault.connection.created'),
    Type.Literal('vault.connection.updated'),
    Type.Literal('vault.connection.disabled'),
    Type.Literal('vault.connection.deleted'),
    Type.Literal('vault.connection.callable'),
    Type.Literal('vault.connection.token_refresh.failed'),
  ],
  { ref: 'VaultEventType', examples: ['vault.connection.created'] },
)

export type VaultEventType = Static<typeof VaultEventTypeSchema>

export const ConnectionEventSchema = Type.Object(
  {
    entity: Type.Optional(ConsumerConnectionSchema),
    entity_id: Type.Optional(
      Type.String({
        description: "The service provider's ID of the entity that triggered this event",
        examples: ['123456ASDF'],
      }),
    ),
    entity_type: Type.Optional(
      Type.String({
        description: 'The type entity that triggered this event',
        examples: ['Connection'],
      }),
    ),
    event_id: Type.Optional(
      Type.String({
        description: 'Unique reference to this request event',
        examples: ['9755c355-56c3-4a2f-a2da-86ff4411fccb'],
      }),
    ),
    event_type: Type.Optional(VaultEventTypeSchema),
    execution_attempt: Type.Optional(
      Type.Number({
        description: 'The current count this request event has been attempted',
        examples: [2],
      }),
    ),
    occurred_at: Type.Optional(
      Type.String({
        description: 'ISO Datetime for when the original event occurred',
        examples: ['2021-10-01T03:14:55.419Z'],
      }),
    ),
    service_id: Type.Optional(
      Type.String({ description: 'Service provider identifier', examples: ['close'] }),
    ),
  },
  { ref: 'ConnectionEvent' },
)

export type ConnectionEvent = Static<typeof ConnectionEventSchema>

export const ConnectionImportDataSchema = Type.Object(
  {
    credentials: Type.Optional(
      Type.Object(
        {
          access_token: Type.Optional(
            Type.String({
              description: 'Access token',
              examples: ['1234567890abcdefghijklmnopqrstuvwxyz'],
            }),
          ),
          expires_in: Type.Optional(
            Type.Union([
              Type.Integer({
                description:
                  'The number of seconds until the token expires. If omitted the token will be queued for refresh.',
                examples: [3600],
              }),
              Type.Null(),
            ]),
          ),
          issued_at: Type.Optional(
            Type.Union([
              Type.String({
                format: 'date-time',
                description:
                  'The datetime at which the token was issued. If omitted the token will be queued for refresh.',
                examples: ['2020-01-01T00:00:00Z'],
              }),
              Type.Null(),
            ]),
          ),
          refresh_token: Type.String({
            description: 'The refresh token can be used to obtain a new access token.',
            examples: ['1234567890abcdefghijklmnopqrstuvwxyz'],
          }),
        },
        {
          additionalProperties: false,
          examples: [
            {
              access_token:
                'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c',
              refresh_token:
                'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.cThIIoDvwdueQB468K5xDc5633seEFoqwxjF_xSJyQQ',
            },
          ],
        },
      ),
    ),
    metadata: Type.Optional(
      Type.Union([
        Type.Object(
          {},
          {
            description: 'Attach your own consumer specific metadata',
            examples: [
              {
                account: { id: 'c01458a5-7276-41ce-bc19-639906b0450a', name: 'My Company' },
                plan: 'enterprise',
              },
            ],
          },
        ),
        Type.Null(),
      ]),
    ),
    settings: Type.Optional(
      Type.Union([
        Type.Object(
          {},
          {
            description:
              'Connection settings. Values will persist to `form_fields` with corresponding id',
            examples: [{ instance_url: 'https://eu28.salesforce.com' }],
          },
        ),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ConnectionImportData' },
)

export type ConnectionImportData = Static<typeof ConnectionImportDataSchema>

export const ConnectionMetadataSchema = Type.Object(
  { id: Type.Optional(Type.String()), name: Type.Optional(Type.String()) },
  { ref: 'ConnectionMetadata' },
)

export type ConnectionMetadata = Static<typeof ConnectionMetadataSchema>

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

export const ConnectionWebhookSchema = Type.Object(
  {
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when the object was created.',
        examples: ['2020-09-30T07:43:32.000Z'],
        readOnly: true,
      }),
    ),
    delivery_url: Type.String({
      format: 'uri',
      pattern: '^(https?)://',
      description: 'The delivery url of the webhook endpoint.',
      examples: ['https://example.com/my/webhook/endpoint'],
    }),
    description: Type.Optional(
      Type.Union([
        Type.String({ description: 'A description of the object.', examples: ['A description'] }),
        Type.Null(),
      ]),
    ),
    disabled_reason: Type.Optional(
      Type.Union([Type.Literal('none'), Type.Literal('retry_limit'), Type.Literal('usage_limit')], {
        description:
          "Indicates if the webhook has has been disabled as it reached its retry limit or if account is over the usage allocated by it's plan.",
        examples: ['retry_limit'],
      }),
    ),
    events: Type.Array(
      Type.Union(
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
        { examples: ['crm.company.created'] },
      ),
      {
        description:
          'The list of subscribed events for this webhook. [`*`] indicates that all events are enabled.',
        examples: [['vault.connection.created', 'vault.connection.updated']],
      },
    ),
    execute_base_url: Type.String({
      format: 'uri',
      pattern: '^(https?)://',
      description:
        'The Unify Base URL events from connectors will be sent to after service id is appended.',
      examples: ['https://unify.apideck.com/webhook/webhooks/1234/execute'],
      readOnly: true,
    }),
    id: Type.Optional(Type.String({ examples: ['1234'], readOnly: true })),
    status: Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
      description: 'The status of the webhook.',
      examples: ['enabled'],
    }),
    unified_api: UnifiedApiIdSchema,
    updated_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The date and time when the object was last updated.',
          examples: ['2020-09-30T07:43:32.000Z'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ConnectionWebhook', additionalProperties: false },
)

export type ConnectionWebhook = Static<typeof ConnectionWebhookSchema>

export const ConsumerIdSchema = Type.String({
  ref: 'ConsumerId',
  description:
    "Unique consumer identifier. You can freely choose a consumer ID yourself. Most of the time, this is an ID of your internal data model that represents a user or account in your system (for example account:12345). If the consumer doesn't exist yet, Vault will upsert a consumer based on your ID.",
  examples: ['test_consumer_id'],
})

export type ConsumerId = Static<typeof ConsumerIdSchema>

export const ConsumerMetadataSchema = Type.Object(
  {
    account_name: Type.Optional(
      Type.String({
        description: 'The name of the account as shown in the sidebar.',
        examples: ['SpaceX'],
      }),
    ),
    email: Type.Optional(
      Type.String({
        description: 'The email of the user as shown in the sidebar.',
        examples: ['elon@musk.com'],
      }),
    ),
    image: Type.Optional(
      Type.String({
        description: 'The avatar of the user in the sidebar. Must be a valid URL',
        examples: ['https://www.spacex.com/static/images/share.jpg'],
      }),
    ),
    user_name: Type.Optional(
      Type.String({
        description: 'The name of the user as shown in the sidebar.',
        examples: ['Elon Musk'],
      }),
    ),
  },
  {
    ref: 'ConsumerMetadata',
    description:
      'The metadata of the consumer. This is used to display the consumer in the sidebar. This is optional, but recommended.',
  },
)

export type ConsumerMetadata = Static<typeof ConsumerMetadataSchema>

export const RequestCountAllocationSchema = Type.Object(
  {
    proxy: Type.Optional(Type.Number({ examples: [10] })),
    unify: Type.Optional(Type.Number({ examples: [100] })),
    vault: Type.Optional(Type.Number({ examples: [21] })),
  },
  { ref: 'RequestCountAllocation', readOnly: true },
)

export type RequestCountAllocation = Static<typeof RequestCountAllocationSchema>

export const ConsumerSchema = Type.Object(
  {
    aggregated_request_count: Type.Optional(Type.Number({ examples: [101], readOnly: true })),
    application_id: Type.Optional(
      Type.String({
        description: 'ID of your Apideck Application',
        examples: ['dSBdXd2H6Mqwfg0atXHXYcysLJE9qyn1VwBtXHX'],
        readOnly: true,
      }),
    ),
    connections: Type.Optional(Type.Array(ConsumerConnectionSchema, { readOnly: true })),
    consumer_id: ConsumerIdSchema,
    created: Type.Optional(Type.String({ examples: ['2021-05-07T12:55:42.242Z'], readOnly: true })),
    metadata: Type.Optional(ConsumerMetadataSchema),
    modified: Type.Optional(
      Type.String({ examples: ['2021-05-07T12:55:42.242Z'], readOnly: true }),
    ),
    request_count_updated: Type.Optional(
      Type.String({ examples: ['2021-05-07T12:55:42.242Z'], readOnly: true }),
    ),
    request_counts: Type.Optional(RequestCountAllocationSchema),
    services: Type.Optional(
      Type.Array(Type.String({ examples: ['salesforce'] }), {
        examples: [['salesforce', 'stripe']],
        readOnly: true,
      }),
    ),
  },
  { ref: 'Consumer' },
)

export type Consumer = Static<typeof ConsumerSchema>

export const ConsumerRequestCountsInDateRangeResponseSchema = Type.Object(
  {
    data: Type.Object({
      aggregated_request_count: Type.Optional(Type.Number({ examples: [40] })),
      application_id: Type.Optional(Type.String({ examples: ['1111'] })),
      consumer_id: Type.Optional(Type.String({ examples: ['test_user_id'] })),
      end_datetime: Type.Optional(Type.String({ examples: ['2021-05-10T12:00:00.000Z'] })),
      request_counts: Type.Optional(RequestCountAllocationSchema),
      start_datetime: Type.Optional(Type.String({ examples: ['2021-05-01T12:00:00.000Z'] })),
    }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'ConsumerRequestCountsInDateRangeResponse' },
)

export type ConsumerRequestCountsInDateRangeResponse = Static<
  typeof ConsumerRequestCountsInDateRangeResponseSchema
>

export const CreateConnectionResponseSchema = Type.Object(
  {
    data: ConnectionSchema,
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [201] }),
  },
  { ref: 'CreateConnectionResponse' },
)

export type CreateConnectionResponse = Static<typeof CreateConnectionResponseSchema>

export const CreateConsumerResponseSchema = Type.Object(
  {
    data: ConsumerSchema,
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'CreateConsumerResponse' },
)

export type CreateConsumerResponse = Static<typeof CreateConsumerResponseSchema>

export const CreateSessionResponseSchema = Type.Object(
  {
    data: Type.Object(
      {
        session_token: Type.String({
          examples: [
            'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJjb25zdW1lcl9pZCI6InRlc3RfdXNlcl9pZCIsImFwcGxpY2F0aW9uX2lkIj',
          ],
          readOnly: true,
        }),
        session_uri: Type.String({
          examples: [
            'http://vault.apideck.com/session/eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJjb25zdW1lcl9pZCI6InRlc3RfdXNlcl9pZCIsImFwcGxpY2F0aW9uX2lkIj',
          ],
          readOnly: true,
        }),
      },
      { additionalProperties: false },
    ),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'CreateSessionResponse', additionalProperties: false },
)

export type CreateSessionResponse = Static<typeof CreateSessionResponseSchema>

export const DeleteConsumerResponseSchema = Type.Object(
  {
    data: Type.Object({ consumer_id: Type.Optional(ConsumerIdSchema) }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'DeleteConsumerResponse' },
)

export type DeleteConsumerResponse = Static<typeof DeleteConsumerResponseSchema>

export const GetConnectionResponseSchema = Type.Object(
  {
    data: ConnectionSchema,
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetConnectionResponse' },
)

export type GetConnectionResponse = Static<typeof GetConnectionResponseSchema>

export const GetConnectionsResponseSchema = Type.Object(
  {
    data: Type.Array(ConnectionSchema),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetConnectionsResponse' },
)

export type GetConnectionsResponse = Static<typeof GetConnectionsResponseSchema>

export const GetConsumerResponseSchema = Type.Object(
  {
    data: ConsumerSchema,
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetConsumerResponse' },
)

export type GetConsumerResponse = Static<typeof GetConsumerResponseSchema>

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

export const GetConsumersResponseSchema = Type.Object(
  {
    data: Type.Array(
      Type.Object({
        aggregated_request_count: Type.Optional(Type.Number({ examples: [101] })),
        application_id: Type.Optional(Type.String({ examples: ['1111'] })),
        consumer_id: Type.Optional(Type.String({ examples: ['test_consumer_id'] })),
        created: Type.Optional(Type.String({ examples: ['2021-05-07T12:55:42.242Z'] })),
        metadata: Type.Optional(ConsumerMetadataSchema),
        modified: Type.Optional(Type.String({ examples: ['2021-05-07T12:55:42.242Z'] })),
        request_count_updated: Type.Optional(
          Type.String({ examples: ['2021-05-07T12:55:42.242Z'] }),
        ),
        request_counts: Type.Optional(RequestCountAllocationSchema),
        services: Type.Optional(
          Type.Array(Type.String({ examples: ['salesforce'] }), {
            examples: [['salesforce', 'stripe']],
          }),
        ),
      }),
    ),
    links: Type.Optional(LinksSchema),
    meta: Type.Optional(MetaSchema),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetConsumersResponse' },
)

export type GetConsumersResponse = Static<typeof GetConsumersResponseSchema>

export const LogSchema = Type.Object(
  {
    api_style: Type.String({
      description: 'Indicates if the request was made via REST or Graphql endpoint.',
      examples: ['REST'],
    }),
    base_url: Type.String({
      description: 'The Apideck base URL the request was made to.',
      examples: ['unify.apideck.com'],
    }),
    child_request: Type.Boolean({
      description: 'Indicates whether or not this is a child or parent request.',
      examples: [false],
    }),
    consumer_id: Type.String({
      description: 'The consumer Id associated with the request.',
      examples: ['test-consumer'],
    }),
    duration: Type.Number({
      description:
        'The entire execution time in milliseconds it took to call the Apideck service provider.',
      examples: [2220.379304],
    }),
    error_message: Type.Optional(
      Type.Union([
        Type.String({
          description: 'If error occurred, this is brief explanation',
          examples: ['Refresh token is invalid'],
        }),
        Type.Null(),
      ]),
    ),
    execution: Type.Integer({
      description: 'The entire execution time in milliseconds it took to make the request.',
      examples: [2248],
    }),
    has_children: Type.Boolean({
      description:
        'When request is a parent request, this indicates if there are child requests associated.',
      examples: [false],
    }),
    http_method: Type.String({ description: 'HTTP Method of request.', examples: ['GET'] }),
    id: Type.String({
      description: 'UUID acting as Request Identifier.',
      examples: ['0b5f7480-5550-4f5c-a5fc-3c01ac43dd0f'],
    }),
    latency: Type.Number({
      description: 'Latency added by making this request via Unified Api.',
      examples: [27.620695999999953],
    }),
    operation: Type.Object(
      {
        id: Type.String({
          description: 'The OpenApi Operation Id associated with the request',
          examples: ['connectionsAll'],
        }),
        name: Type.String({
          description: 'The OpenApi Operation name associated with the request',
          examples: ['Get All Connections'],
        }),
      },
      { additionalProperties: false, description: 'The request as defined in OpenApi Spec.' },
    ),
    parent_id: Type.Union([
      Type.String({
        description: "When request is a child request, this UUID indicates it's parent request.",
        examples: ['0b5f7480-5550-4f5c-a5fc-3c01ac43dd0f'],
      }),
      Type.Null(),
    ]),
    path: Type.String({
      description: 'The path component of the URI the request was made to.',
      examples: ['/vault/connections'],
    }),
    sandbox: Type.Boolean({
      description:
        'Indicates whether the request was made using Apidecks sandbox credentials or not.',
      examples: [false],
    }),
    service: Type.Object(
      {
        id: Type.String({
          description: 'Apideck service provider id.',
          examples: ['apideck-vault'],
        }),
        name: Type.String({
          description: 'Apideck service provider name.',
          examples: ['Apideck Vault'],
        }),
      },
      {
        additionalProperties: false,
        description: 'Apideck service provider associated with request.',
      },
    ),
    source_ip: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The IP address of the source of the request.',
          examples: ['94.227.131.238'],
        }),
        Type.Null(),
      ]),
    ),
    status_code: Type.Integer({
      description: 'HTTP Status code that was returned.',
      examples: [200],
    }),
    success: Type.Boolean({
      description: 'Whether or not the request was successful.',
      examples: [true],
    }),
    timestamp: Type.String({
      description: 'ISO Date and time when the request was made.',
      examples: ['2021-07-12T14:26:17.420Z'],
    }),
    unified_api: Type.Union(
      [
        Type.Literal('crm'),
        Type.Literal('lead'),
        Type.Literal('proxy'),
        Type.Literal('vault'),
        Type.Literal('accounting'),
        Type.Literal('hris'),
        Type.Literal('ats'),
        Type.Literal('ecommerce'),
        Type.Literal('issue-tracking'),
        Type.Literal('pos'),
        Type.Literal('file-storage'),
        Type.Literal('sms'),
      ],
      { description: 'Which Unified Api request was made to.', examples: ['vault'] },
    ),
  },
  { ref: 'Log', additionalProperties: false },
)

export type Log = Static<typeof LogSchema>

export const GetLogsResponseSchema = Type.Object(
  {
    data: Type.Array(LogSchema),
    links: Type.Optional(LinksSchema),
    meta: Type.Optional(MetaSchema),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetLogsResponse' },
)

export type GetLogsResponse = Static<typeof GetLogsResponseSchema>

export const LogsFilterSchema = Type.Object(
  {
    connector_id: Type.Optional(
      Type.Union([Type.String({ examples: ['crm+salesforce'] }), Type.Null()]),
    ),
    exclude_unified_apis: Type.Optional(
      Type.Union([Type.String({ examples: ['vault,proxy'] }), Type.Null()]),
    ),
    status_code: Type.Optional(Type.Union([Type.Number({ examples: [201] }), Type.Null()])),
  },
  { ref: 'LogsFilter' },
)

export type LogsFilter = Static<typeof LogsFilterSchema>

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

export const ProxyRequestSchema = Type.Object(
  {},
  {
    ref: 'ProxyRequest',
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
  },
)

export type ProxyRequest = Static<typeof ProxyRequestSchema>

export const SessionSchema = Type.Object(
  {
    consumer_metadata: Type.Optional(ConsumerMetadataSchema),
    custom_consumer_settings: Type.Optional(
      Type.Any({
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
      }),
    ),
    redirect_uri: Type.Optional(
      Type.String({
        description: 'The URL to redirect the user to after the session has been configured.',
        examples: ['https://mysaas.com/dashboard'],
      }),
    ),
    settings: Type.Optional(
      Type.Object(
        {
          allow_actions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('delete'),
                Type.Literal('disconnect'),
                Type.Literal('reauthorize'),
                Type.Literal('disable'),
              ]),
              {
                description:
                  'Hide actions from your users in [Vault](/apis/vault/reference#section/Get-Started). Actions in `allow_actions` will be shown on a connection in Vault.\nAvailable actions are: `delete`, `disconnect`, `reauthorize` and `disable`.\nEmpty array will hide all actions. By default all actions are visible.',
              },
            ),
          ),
          auto_redirect: Type.Optional(
            Type.Boolean({
              description:
                'Automatically redirect to redirect uri after the connection has been configured as callable. Defaults to `false`.',
              default: false,
            }),
          ),
          hide_guides: Type.Optional(
            Type.Boolean({
              description:
                'Hide Apideck connection guides in [Vault](/apis/vault/reference#section/Get-Started). Defaults to `false`.',
              default: false,
            }),
          ),
          hide_resource_settings: Type.Optional(
            Type.Boolean({
              description:
                'A boolean that controls the display of the configurable resources for an integration. When set to true, the resource configuration options will be hidden and not shown to the user. When set to false, the resource configuration options will be displayed to the user.',
              default: false,
            }),
          ),
          isolation_mode: Type.Optional(
            Type.Boolean({
              description:
                'Configure [Vault](/apis/vault/reference#section/Get-Started) to run in isolation mode, meaning it only shows the connection settings and hides the navigation items.',
              default: false,
            }),
          ),
          sandbox_mode: Type.Optional(
            Type.Boolean({
              description:
                'Configure [Vault](/apis/vault/reference#section/Get-Started) to show a banner informing the logged in user is in a test environment.',
              default: false,
            }),
          ),
          session_length: Type.Optional(
            Type.String({
              description: 'The duration of time the session is valid for (maximum 1 week).',
              examples: ['30m'],
              default: '1h',
            }),
          ),
          show_logs: Type.Optional(
            Type.Boolean({
              description:
                'Configure [Vault](/apis/vault/reference#section/Get-Started) to show the logs page. Defaults to `true`.',
              default: true,
            }),
          ),
          show_sidebar: Type.Optional(
            Type.Boolean({
              description:
                'Configure [Vault](/apis/vault/reference#section/Get-Started) to show the sidebar. Defaults to `true`.',
              default: true,
            }),
          ),
          show_suggestions: Type.Optional(
            Type.Boolean({
              description:
                'Configure [Vault](/apis/vault/reference#section/Get-Started) to show the suggestions page. Defaults to `false`.',
              default: false,
            }),
          ),
          unified_apis: Type.Optional(
            Type.Array(UnifiedApiIdSchema, {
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
    theme: Type.Optional(
      Type.Object(
        {
          favicon: Type.Optional(
            Type.String({
              description: 'The URL to the favicon to use for Vault.',
              examples: ['https://res.cloudinary.com/apideck/icons/intercom'],
            }),
          ),
          logo: Type.Optional(
            Type.String({
              description: 'The URL to the logo to use for Vault.',
              examples: ['https://res.cloudinary.com/apideck/icons/intercom'],
            }),
          ),
          primary_color: Type.Optional(
            Type.String({
              description: 'The primary color to use for Vault.',
              examples: ['#286efa'],
            }),
          ),
          privacy_url: Type.Optional(
            Type.String({
              description: 'The URL to the privacy policy that will be shown in the sidebar.',
              examples: ['https://compliance.apideck.com/privacy-policy'],
            }),
          ),
          sidepanel_background_color: Type.Optional(
            Type.String({
              description: 'The background color to use for the sidebar.',
              examples: ['#286efa'],
            }),
          ),
          sidepanel_text_color: Type.Optional(
            Type.String({
              description: 'The text color to use for the sidebar.',
              examples: ['#FFFFFF'],
            }),
          ),
          terms_url: Type.Optional(
            Type.String({
              description: 'The URL to the terms and conditions that will be shown in the sidebar.',
              examples: [
                'https://www.termsfeed.com/terms-conditions/957c85c1b089ae9e3219c83eff65377e',
              ],
            }),
          ),
          vault_name: Type.Optional(
            Type.String({
              description: 'The name that will be shown in the sidebar.',
              examples: ['Intercom'],
            }),
          ),
        },
        { description: 'Theming options to change the look and feel of Vault.' },
      ),
    ),
  },
  { ref: 'Session', additionalProperties: false },
)

export type Session = Static<typeof SessionSchema>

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

export const UpdateConnectionResponseSchema = Type.Object(
  {
    data: ConnectionSchema,
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'UpdateConnectionResponse' },
)

export type UpdateConnectionResponse = Static<typeof UpdateConnectionResponseSchema>

export const UpdateConsumerRequestSchema = Type.Object(
  { metadata: Type.Optional(ConsumerMetadataSchema) },
  { ref: 'UpdateConsumerRequest', additionalProperties: false },
)

export type UpdateConsumerRequest = Static<typeof UpdateConsumerRequestSchema>

export const UpdateConsumerResponseSchema = Type.Object(
  {
    data: ConsumerSchema,
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'UpdateConsumerResponse' },
)

export type UpdateConsumerResponse = Static<typeof UpdateConsumerResponseSchema>

export const ApiParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ApplicationIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const CodeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ConfiguredParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const ConsumerIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const CursorParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.String(), Type.Null()])),
)
export const EndDatetimeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FilterParamsSchema = resolver(toStandardSchemaV1(LogsFilterSchema))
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
export const RawParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.String({
          pattern:
            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          default: 'false',
        }),
      )
        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
        .Encode((value) => (value ? 'true' : 'false')),
    ),
  ),
)
export const RedirectUriParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ResourceParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ScopeParamsSchema = resolver(toStandardSchemaV1(Type.Array(Type.String())))
export const ServiceIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const StartDatetimeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const StateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UnifiedApiParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XApideckAppIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XApideckConsumerIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XApideckDownstreamAuthorizationParamsSchema = resolver(
  toStandardSchemaV1(Type.String()),
)
export const XApideckDownstreamMethodParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XApideckDownstreamUrlParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XApideckServiceIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(BadRequestResponseSchema)) },
  },
  description: 'Bad Request',
}
export const ConsumerRequestCountsInDateRangeResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(ConsumerRequestCountsInDateRangeResponseSchema)),
    },
  },
  description: 'Consumers Request Counts within Date Range',
}
export const CreateConnectionResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(CreateConnectionResponseSchema)) },
  },
  description: 'Connection created',
}
export const CreateConsumerResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(CreateConsumerResponseSchema)) },
  },
  description: 'Consumer created',
}
export const CreateSessionResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(CreateSessionResponseSchema)) },
  },
  description: 'Session created',
}
export const CreatedResponse = {
  content: { 'application/json': { example: {}, schema: {} } },
  description: 'Resource created',
}
export const DeleteConsumerResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(DeleteConsumerResponseSchema)) },
  },
  description: 'Consumer deleted',
}
export const DeletedResponse = {
  content: { 'application/json': { example: {}, schema: {} } },
  description: 'Resource successfully deleted',
}
export const GetConnectionResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetConnectionResponseSchema)) },
  },
  description: 'Connection',
}
export const GetConnectionsResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetConnectionsResponseSchema)) },
  },
  description: 'Connections',
}
export const GetConsumerResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetConsumerResponseSchema)) },
  },
  description: 'Consumer',
}
export const GetConsumersResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetConsumersResponseSchema)) },
  },
  description: 'Consumers',
}
export const GetLogsResponseResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(GetLogsResponseSchema)) } },
  description: 'Logs',
}
export const NoContentResponse = {
  content: { 'application/json': { example: {}, schema: {} } },
  description: 'No content',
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
export const OkResponse = {
  content: { 'application/json': { example: {}, schema: {} } },
  description: 'Ok',
}
export const PaymentRequiredResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(PaymentRequiredResponseSchema)) },
  },
  description: 'Payment Required',
}
export const ProxyErrorResponse = {
  content: { 'application/json': { schema: {} } },
  description: 'Proxy error',
  headers: {
    'x-apideck-downstream-error': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Boolean({
            description: 'Indicates if the error returned in the body is from the downstream',
          }),
        ),
      ),
    },
  },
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
export const UpdateConnectionResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(UpdateConnectionResponseSchema)) },
  },
  description: 'Connection updated',
}
export const UpdateConsumerResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(UpdateConsumerResponseSchema)) },
  },
  description: 'Consumer updated',
}
export const UpdatedResponse = {
  content: { 'application/json': { example: {}, schema: {} } },
  description: 'Resource updated',
}
