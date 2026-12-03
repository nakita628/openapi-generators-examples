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

export const ResourceStatusSchema = Type.Union(
  [
    Type.Literal('live'),
    Type.Literal('beta'),
    Type.Literal('development'),
    Type.Literal('upcoming'),
    Type.Literal('considering'),
  ],
  {
    ref: 'ResourceStatus',
    description: 'Status of the resource. Resources with status live or beta are callable.',
  },
)

export type ResourceStatus = Static<typeof ResourceStatusSchema>

export const ApiStatusSchema = Type.Union(
  [
    Type.Literal('live'),
    Type.Literal('beta'),
    Type.Literal('development'),
    Type.Literal('considering'),
  ],
  {
    ref: 'ApiStatus',
    description: 'Status of the API. APIs with status live or beta are callable.',
  },
)

export type ApiStatus = Static<typeof ApiStatusSchema>

export const ApiSchema = Type.Object(
  {
    api_reference_url: Type.Optional(
      Type.String({
        description: 'Link to the API reference of the API.',
        examples: ['https://developers.apideck.com/apis/file-storage/reference'],
      }),
    ),
    categories: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of categories the API belongs to.',
        examples: [['files', 'file-storage', 'cloud-storage', 'object-storage']],
      }),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Description of the API.',
          examples: ['Manage API keys, access tokens, OAuth flows and integrations.'],
        }),
        Type.Null(),
      ]),
    ),
    events: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of event types this API supports.',
        examples: [['crm.contact.updated', 'accounting.invoice.created']],
      }),
    ),
    id: Type.Optional(
      Type.String({ description: 'ID of the API.', examples: ['file-storage'], readOnly: true }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Name of the API.', examples: ['File Storage API'] }),
    ),
    postman_collection_id: Type.Optional(
      Type.Union([
        Type.String({
          description: 'ID of the Postman collection of the API.',
          examples: ['1311564-00e7266b-a3d6-4f40-b172-baaa66a3ed6f'],
        }),
        Type.Null(),
      ]),
    ),
    resources: Type.Optional(
      Type.Array(
        Type.Object({
          excluded_from_coverage: Type.Optional(
            Type.Boolean({ description: 'Exclude from mapping coverage', examples: [false] }),
          ),
          id: Type.Optional(
            Type.String({
              description: 'ID of the resource, typically a lowercased version of its name.',
              examples: ['companies'],
            }),
          ),
          name: Type.Optional(
            Type.String({ description: 'Name of the resource (plural)', examples: ['Companies'] }),
          ),
          status: Type.Optional(ResourceStatusSchema),
        }),
        { description: 'List of resources supported in this API.' },
      ),
    ),
    spec_url: Type.Optional(
      Type.String({
        description: 'Link to the latest OpenAPI specification of the API.',
        examples: ['https://specs.apideck.com/file-storage.yml'],
      }),
    ),
    status: Type.Optional(ApiStatusSchema),
    type: Type.Optional(
      Type.Union([Type.Literal('platform'), Type.Literal('unified')], {
        description:
          'Indicates whether the API is a Unified API. If unified_api is false, the API is a Platform API.',
      }),
    ),
  },
  { ref: 'Api' },
)

export type Api = Static<typeof ApiSchema>

export const ResourceIdSchema = Type.String({
  ref: 'ResourceId',
  description: 'ID of the resource, typically a lowercased version of name.',
  examples: ['companies'],
})

export type ResourceId = Static<typeof ResourceIdSchema>

export const UnifiedPropertySchema = Type.String({
  ref: 'UnifiedProperty',
  description: 'Name of the property in our Unified API.',
  examples: ['owner_id'],
})

export type UnifiedProperty = Static<typeof UnifiedPropertySchema>

export const ApiResourceSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'ID of the resource, typically a lowercased version of name.',
        examples: ['companies'],
      }),
    ),
    linked_resources: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.Optional(ResourceIdSchema),
          unified_property: Type.Optional(UnifiedPropertySchema),
        }),
        { description: 'List of linked resources.' },
      ),
    ),
    name: Type.Optional(
      Type.String({ description: 'Name of the resource (plural)', examples: ['Companies'] }),
    ),
    schema: Type.Optional(
      Type.Object(
        {},
        {
          description: 'JSON Schema of the resource in our Unified API',
          examples: [
            {
              additionalProperties: false,
              properties: {
                created_at: { example: '2020-09-30T07:43:32.000Z', readOnly: true, type: 'string' },
                id: { example: '12345', readOnly: true, type: 'string' },
                name: { example: 'Elon Musk', minLength: 1, type: 'string' },
                updated_at: { example: '2020-09-30T07:43:32.000Z', readOnly: true, type: 'string' },
              },
              required: ['name', 'company_name'],
              'x-pii': ['name', 'email', 'first_name', 'last_name'],
            },
          ],
        },
      ),
    ),
    status: Type.Optional(ResourceStatusSchema),
  },
  { ref: 'ApiResource' },
)

export type ApiResource = Static<typeof ApiResourceSchema>

export const PaginationCoverageSchema = Type.Object(
  {
    limit_support: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the connector supports changing the page size by using the limit parameter.',
      }),
    ),
    mode: Type.Optional(
      Type.Union([Type.Literal('native'), Type.Literal('virtual')], {
        description:
          'How pagination is implemented on this connector. Native mode means Apideck is using the pagination parameters of the connector. With virtual pagination, the connector does not support pagination, but Apideck emulates it.',
        examples: ['native'],
      }),
    ),
    paging_support: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the connector supports paging through results using the cursor parameter.',
      }),
    ),
  },
  { ref: 'PaginationCoverage' },
)

export type PaginationCoverage = Static<typeof PaginationCoverageSchema>

export const SupportedPropertySchema = Type.Cyclic(
  {
    SupportedPropertySchema: Type.Object({
      child_properties: Type.Optional(
        Type.Array(
          Type.Object({ unified_property: Type.Optional(Type.Ref('SupportedPropertySchema')) }),
          { description: 'List of child properties of the unified property.' },
        ),
      ),
      unified_property: Type.Optional(UnifiedPropertySchema),
    }),
  },
  'SupportedPropertySchema',
  { ref: 'SupportedProperty' },
)

export type SupportedProperty = Static<typeof SupportedPropertySchema>

export const ApiResourceCoverageSchema = Type.Object(
  {
    coverage: Type.Optional(
      Type.Array(
        Type.Object({
          downstream_id: Type.Optional(
            Type.String({
              description: "ID of the resource in the Connector's API (downstream)",
              examples: ['accounts'],
            }),
          ),
          downstream_name: Type.Optional(
            Type.String({
              description: "Name of the resource in the Connector's API (downstream)",
              examples: ['Accounts'],
            }),
          ),
          pagination: Type.Optional(PaginationCoverageSchema),
          pagination_supported: Type.Optional(
            Type.Boolean({
              description:
                'Indicates if pagination (cursor and limit parameters) is supported on the list endpoint of the resource.',
            }),
          ),
          supported_fields: Type.Optional(
            Type.Array(SupportedPropertySchema, {
              description: 'Supported fields on the detail endpoint.',
            }),
          ),
          supported_filters: Type.Optional(
            Type.Array(Type.String(), {
              description: 'Supported filters on the list endpoint of the resource.',
              examples: [['name', 'email']],
            }),
          ),
          supported_list_fields: Type.Optional(
            Type.Array(SupportedPropertySchema, {
              description: 'Supported fields on the list endpoint.',
            }),
          ),
          supported_operations: Type.Optional(
            Type.Array(Type.String(), {
              description: 'List of supported operations on the resource.',
              examples: [['all', 'one', 'add', 'update', 'delete']],
            }),
          ),
          supported_sort_by: Type.Optional(
            Type.Array(Type.String(), {
              description: 'Supported sorting properties on the list endpoint of the resource.',
              examples: [['updated_at', 'created_at', 'name']],
            }),
          ),
        }),
      ),
    ),
    id: Type.Optional(
      Type.String({
        description: 'ID of the resource, typically a lowercased version of name.',
        examples: ['companies'],
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Name of the resource (plural)', examples: ['Companies'] }),
    ),
    status: Type.Optional(ResourceStatusSchema),
  },
  { ref: 'ApiResourceCoverage' },
)

export type ApiResourceCoverage = Static<typeof ApiResourceCoverageSchema>

export const ApisFilterSchema = Type.Object(
  { status: Type.Optional(ApiStatusSchema) },
  { ref: 'ApisFilter', additionalProperties: false, examples: [{ status: 'beta' }] },
)

export type ApisFilter = Static<typeof ApisFilterSchema>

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

export const IdSchema = Type.String({
  ref: 'Id',
  description: 'A unique identifier for an object.',
  examples: ['12345'],
  readOnly: true,
})

export type Id = Static<typeof IdSchema>

export const ConnectorDocSchema = Type.Object(
  {
    audience: Type.Optional(
      Type.Union([Type.Literal('application_owner'), Type.Literal('consumer')], {
        description: 'Audience for the doc.',
      }),
    ),
    format: Type.Optional(Type.Literal('markdown', { description: 'Format of the doc.' })),
    id: Type.Optional(IdSchema),
    name: Type.Optional(Type.String({ description: 'Name of the doc.', examples: ['connection'] })),
    url: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'Link to fetch the content of the doc.',
        examples: [
          'https://unify.apideck.com/connector/connectors/workday/docs/consumer+connection',
        ],
      }),
    ),
  },
  { ref: 'ConnectorDoc' },
)

export type ConnectorDoc = Static<typeof ConnectorDocSchema>

export const ConnectorSettingSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ examples: ['pipeline_id'] })),
    label: Type.Optional(Type.String({ examples: ['Pipeline'] })),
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
          Type.Literal('password'),
        ],
        { examples: ['select'] },
      ),
    ),
  },
  { ref: 'ConnectorSetting' },
)

export type ConnectorSetting = Static<typeof ConnectorSettingSchema>

export const ConnectorStatusSchema = Type.Union(
  [
    Type.Literal('live'),
    Type.Literal('beta'),
    Type.Literal('development'),
    Type.Literal('considering'),
  ],
  {
    ref: 'ConnectorStatus',
    description: 'Status of the connector. Connectors with status live or beta are callable.',
  },
)

export type ConnectorStatus = Static<typeof ConnectorStatusSchema>

export const ConnectorEventSchema = Type.Object(
  {
    downstream_event_type: Type.Optional(
      Type.String({ description: 'Downstream event type', examples: ['person_created'] }),
    ),
    entity_type: Type.Optional(
      Type.String({ description: 'Unify entity type', examples: ['employee'] }),
    ),
    event_source: Type.Optional(
      Type.Union([Type.Literal('native'), Type.Literal('virtual')], {
        description: 'Unify event source',
        examples: ['native'],
      }),
    ),
    event_type: Type.Optional(
      Type.String({ description: 'Unify event type', examples: ['employee.created'] }),
    ),
    resources: Type.Optional(Type.Array(ResourceIdSchema)),
  },
  {
    ref: 'ConnectorEvent',
    description:
      'Unify event that is supported on the connector. Events are delivered via Webhooks.',
  },
)

export type ConnectorEvent = Static<typeof ConnectorEventSchema>

export const LinkedConnectorResourceSchema = Type.Object(
  {
    downstream_id: Type.Optional(
      Type.String({
        description: "ID of the resource in the Connector's API (downstream)",
        examples: ['accounts'],
      }),
    ),
    downstream_name: Type.Optional(
      Type.String({
        description: "Name of the resource in the Connector's API (downstream)",
        examples: ['Accounts'],
      }),
    ),
    id: Type.Optional(ResourceIdSchema),
    name: Type.Optional(
      Type.String({ description: 'Name of the resource (plural)', examples: ['Companies'] }),
    ),
    status: Type.Optional(ResourceStatusSchema),
  },
  { ref: 'LinkedConnectorResource' },
)

export type LinkedConnectorResource = Static<typeof LinkedConnectorResourceSchema>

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

export const WebhookSupportSchema = Type.Object(
  {
    managed_via: Type.Optional(
      Type.Union([Type.Literal('manual'), Type.Literal('api')], {
        description: 'How the subscription is managed in the downstream.',
        examples: ['api'],
      }),
    ),
    mode: Type.Optional(
      Type.Union([Type.Literal('native'), Type.Literal('virtual'), Type.Literal('none')], {
        description: 'Mode of the webhook support.',
        examples: ['native'],
      }),
    ),
    subscription_level: Type.Optional(
      Type.Union([Type.Literal('connection'), Type.Literal('integration')], {
        description: 'Received events are scoped to connection or across integration.',
        examples: ['integration'],
      }),
    ),
    virtual_webhooks: Type.Optional(
      Type.Object(
        {
          request_rate: Type.Object(
            {
              rate: Type.Integer({ description: 'The number of requests per window unit.' }),
              size: Type.Integer({ description: 'Size of request window.' }),
              unit: Type.Union(
                [
                  Type.Literal('second'),
                  Type.Literal('minute'),
                  Type.Literal('hour'),
                  Type.Literal('day'),
                ],
                { description: 'The window unit for the rate.' },
              ),
            },
            {
              additionalProperties: false,
              description: 'The rate at which requests for resources will be made to downstream.',
            },
          ),
          resources: Type.Optional(
            Type.Object(
              {},
              { description: 'The resources that will be requested from downstream.' },
            ),
          ),
        },
        { additionalProperties: false, description: 'Virtual webhook config for the connector.' },
      ),
    ),
  },
  {
    ref: 'WebhookSupport',
    description:
      'How webhooks are supported for the connector. Sometimes the connector natively supports webhooks, other times Apideck virtualizes them based on polling.',
  },
)

export type WebhookSupport = Static<typeof WebhookSupportSchema>

export const ConnectorSchema = Type.Object(
  {
    auth_only: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether a connector only supports authentication. In this case the connector is not mapped to a Unified API, but can be used with the Proxy API',
        examples: [true],
        readOnly: true,
      }),
    ),
    auth_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('oauth2'),
          Type.Literal('apiKey'),
          Type.Literal('basic'),
          Type.Literal('custom'),
          Type.Literal('none'),
        ],
        {
          description: 'Type of authorization used by the connector',
          examples: ['oauth2'],
          readOnly: true,
        },
      ),
    ),
    blind_mapped: Type.Optional(
      Type.Boolean({
        description:
          'Set to `true` when connector was implemented from downstream docs only and without API access. This state indicates that integration will require Apideck support, and access to downstream API to validate mapping quality.',
        examples: [true],
        readOnly: true,
      }),
    ),
    configurable_resources: Type.Optional(
      Type.Array(ResourceIdSchema, {
        description: 'List of resources that have settings that can be configured.',
        examples: [['leads', 'companies']],
      }),
    ),
    custom_scopes: Type.Optional(
      Type.Boolean({
        description: 'Set to `true` when connector allows the definition of custom scopes.',
        examples: [true],
        readOnly: true,
      }),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({ description: 'A description of the object.', examples: ['A description'] }),
        Type.Null(),
      ]),
    ),
    docs: Type.Optional(Type.Array(ConnectorDocSchema)),
    free_trial_available: Type.Optional(
      Type.Boolean({
        description:
          'Set to `true` when the connector offers a free trial. Use `signup_url` to sign up for a free trial',
      }),
    ),
    has_sandbox_credentials: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether Apideck Sandbox OAuth credentials are available.',
        examples: [true],
      }),
    ),
    icon_url: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'Link to a small square icon for the connector.',
        examples: [
          'https://res.cloudinary.com/apideck/image/upload/v1529456047/catalog/salesforce/icon128x128.png',
        ],
      }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'ID of the connector.',
        examples: ['crm+salesforce'],
        readOnly: true,
      }),
    ),
    logo_url: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'Link to the full logo for the connector.',
        examples: [
          'https://c1.sfdcstatic.com/content/dam/web/en_us/www/images/home/logo-salesforce-m.svg',
        ],
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Name of the connector.', examples: ['Salesforce'] }),
    ),
    oauth_credentials_source: Type.Optional(
      Type.Union([Type.Literal('integration'), Type.Literal('connection')], {
        description:
          'Location of the OAuth client credentials. For most connectors the OAuth client credentials are stored on integration and managed by the application owner. For others they are stored on connection and managed by the consumer in Vault.',
        examples: ['integration'],
        readOnly: true,
      }),
    ),
    oauth_grant_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('authorization_code'),
          Type.Literal('client_credentials'),
          Type.Literal('password'),
        ],
        {
          description:
            'OAuth grant type used by the connector. More info: https://oauth.net/2/grant-types',
          examples: ['authorization_code'],
          readOnly: true,
        },
      ),
    ),
    oauth_scopes: Type.Optional(
      Type.Array(
        Type.Object({
          default_apis: Type.Optional(
            Type.Array(Type.String({ description: 'ID of the Unified API.', examples: ['crm'] }), {
              description:
                'List of Unified APIs that request this OAuth Scope by default. Application owners can customize the requested scopes.',
            }),
          ),
          id: Type.Optional(
            Type.String({ description: 'ID of the OAuth scope.', examples: ['contacts:all'] }),
          ),
          label: Type.Optional(
            Type.String({
              description: 'Label of the OAuth scope.',
              examples: ['Read/write on the Contacts resource'],
            }),
          ),
        }),
        { description: 'List of OAuth Scopes available for this connector.' },
      ),
    ),
    service_id: Type.Optional(
      Type.String({ description: 'Service provider identifier', examples: ['close'] }),
    ),
    settings: Type.Optional(Type.Array(ConnectorSettingSchema)),
    signup_url: Type.Optional(
      Type.String({
        format: 'uri',
        description: "Link to the connector's signup page.",
        examples: ['https://www.salesforce.com/signup'],
      }),
    ),
    status: Type.Optional(ConnectorStatusSchema),
    supported_events: Type.Optional(
      Type.Array(ConnectorEventSchema, {
        description: 'List of events that are supported on the connector across all Unified APIs.',
      }),
    ),
    supported_resources: Type.Optional(
      Type.Array(LinkedConnectorResourceSchema, {
        description: 'List of resources that are supported on the connector.',
      }),
    ),
    tls_support: Type.Optional(
      Type.Object({
        description: Type.Optional(Type.String({ description: 'Description of the TLS support' })),
        type: Type.Optional(Type.String()),
      }),
    ),
    unified_apis: Type.Optional(
      Type.Array(
        Type.Object({
          downstream_unsupported_resources: Type.Optional(
            Type.Array(ResourceIdSchema, {
              description: 'List of resources that are not supported on the downstream.',
            }),
          ),
          id: Type.Optional(UnifiedApiIdSchema),
          name: Type.Optional(
            Type.String({ description: 'Name of the API.', examples: ['File Storage API'] }),
          ),
          oauth_scopes: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  id: Type.Optional(
                    Type.String({
                      description: 'ID of the OAuth scope.',
                      examples: ['contacts:all'],
                    }),
                  ),
                  label: Type.Optional(
                    Type.String({
                      description: 'Label of the OAuth scope.',
                      examples: ['Read/write on the Contacts resource'],
                    }),
                  ),
                },
                {
                  description:
                    'OAuth scopes required for the connector. Add these scopes to your OAuth app.',
                  examples: [{ id: 'contacts:all', label: 'Read/write on the Contacts resource' }],
                },
              ),
            ),
          ),
          supported_events: Type.Optional(
            Type.Array(ConnectorEventSchema, {
              description:
                'List of events that are supported on the connector for this Unified API.',
            }),
          ),
          supported_resources: Type.Optional(
            Type.Array(LinkedConnectorResourceSchema, {
              description: 'List of resources that are supported on the connector.',
            }),
          ),
        }),
        { description: 'List of Unified APIs that feature this connector.' },
      ),
    ),
    webhook_support: Type.Optional(WebhookSupportSchema),
    website_url: Type.Optional(
      Type.String({
        format: 'uri',
        description: "Link to the connector's website.",
        examples: ['https://www.salesforce.com'],
      }),
    ),
  },
  { ref: 'Connector' },
)

export type Connector = Static<typeof ConnectorSchema>

export const ConnectorResourceSchema = Type.Object(
  {
    custom_fields_supported: Type.Optional(
      Type.Boolean({ description: 'Indicates if custom fields are supported on this resource.' }),
    ),
    downstream_id: Type.Optional(
      Type.String({
        description: "ID of the resource in the Connector's API (downstream)",
        examples: ['accounts'],
      }),
    ),
    downstream_name: Type.Optional(
      Type.String({
        description: "Name of the resource in the Connector's API (downstream)",
        examples: ['Accounts'],
      }),
    ),
    downstream_unsupported_operations: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of operations that are not supported on the downstream.',
        examples: [['upload']],
      }),
    ),
    id: Type.Optional(ResourceIdSchema),
    name: Type.Optional(
      Type.String({ description: 'Name of the resource (plural)', examples: ['Companies'] }),
    ),
    pagination: Type.Optional(PaginationCoverageSchema),
    pagination_supported: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if pagination (cursor and limit parameters) is supported on the list endpoint of the resource.',
      }),
    ),
    status: Type.Optional(ResourceStatusSchema),
    supported_fields: Type.Optional(
      Type.Array(SupportedPropertySchema, {
        description: 'Supported fields on the detail endpoint.',
      }),
    ),
    supported_filters: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Supported filters on the list endpoint of the resource.',
        examples: [['name', 'email']],
      }),
    ),
    supported_list_fields: Type.Optional(
      Type.Array(SupportedPropertySchema, {
        description: 'Supported fields on the list endpoint.',
      }),
    ),
    supported_operations: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of supported operations on the resource.',
        examples: [['all', 'one', 'add', 'update', 'delete']],
      }),
    ),
    supported_sort_by: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Supported sorting properties on the list endpoint of the resource.',
        examples: [['updated_at', 'created_at', 'name']],
      }),
    ),
  },
  { ref: 'ConnectorResource' },
)

export type ConnectorResource = Static<typeof ConnectorResourceSchema>

export const ConnectorsFilterSchema = Type.Object(
  { status: Type.Optional(ConnectorStatusSchema), unified_api: Type.Optional(UnifiedApiIdSchema) },
  {
    ref: 'ConnectorsFilter',
    additionalProperties: false,
    examples: [{ unified_api: 'file-storage' }],
  },
)

export type ConnectorsFilter = Static<typeof ConnectorsFilterSchema>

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

export const GetApiResourceCoverageResponseSchema = Type.Object(
  {
    data: ApiResourceCoverageSchema,
    links: Type.Optional(LinksSchema),
    meta: Type.Optional(MetaSchema),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetApiResourceCoverageResponse' },
)

export type GetApiResourceCoverageResponse = Static<typeof GetApiResourceCoverageResponseSchema>

export const GetApiResourceResponseSchema = Type.Object(
  {
    data: ApiResourceSchema,
    links: Type.Optional(LinksSchema),
    meta: Type.Optional(MetaSchema),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetApiResourceResponse' },
)

export type GetApiResourceResponse = Static<typeof GetApiResourceResponseSchema>

export const GetApiResponseSchema = Type.Object(
  {
    data: ApiSchema,
    links: Type.Optional(LinksSchema),
    meta: Type.Optional(MetaSchema),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetApiResponse' },
)

export type GetApiResponse = Static<typeof GetApiResponseSchema>

export const GetApisResponseSchema = Type.Object(
  {
    data: Type.Array(ApiSchema),
    links: Type.Optional(LinksSchema),
    meta: Type.Optional(MetaSchema),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetApisResponse' },
)

export type GetApisResponse = Static<typeof GetApisResponseSchema>

export const GetConnectorResourceResponseSchema = Type.Object(
  {
    data: ConnectorResourceSchema,
    links: Type.Optional(LinksSchema),
    meta: Type.Optional(MetaSchema),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetConnectorResourceResponse' },
)

export type GetConnectorResourceResponse = Static<typeof GetConnectorResourceResponseSchema>

export const GetConnectorResponseSchema = Type.Object(
  {
    data: ConnectorSchema,
    links: Type.Optional(LinksSchema),
    meta: Type.Optional(MetaSchema),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetConnectorResponse' },
)

export type GetConnectorResponse = Static<typeof GetConnectorResponseSchema>

export const GetConnectorsResponseSchema = Type.Object(
  {
    data: Type.Array(ConnectorSchema),
    links: Type.Optional(LinksSchema),
    meta: Type.Optional(MetaSchema),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetConnectorsResponse' },
)

export type GetConnectorsResponse = Static<typeof GetConnectorsResponseSchema>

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

export const TooManyRequestsResponseSchema = Type.Object(
  {
    detail: Type.Optional(
      Type.Object({ context: Type.Optional(Type.String()), error: Type.Optional(Type.Any()) }),
    ),
    error: Type.Optional(
      Type.String({
        description:
          'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 6585)',
        examples: ['Too Many Requests'],
      }),
    ),
    message: Type.Optional(
      Type.String({
        description: 'A human-readable message providing more details about the error.',
        examples: ['Connector Rate Limit Error'],
      }),
    ),
    ref: Type.Optional(
      Type.String({
        description: 'Link to documentation of error type',
        examples: ['https://developers.apideck.com/errors#connectorratelimiterror'],
      }),
    ),
    status_code: Type.Optional(Type.Number({ description: 'HTTP status code', examples: [429] })),
    type_name: Type.Optional(
      Type.String({
        description: 'The type of error returned',
        examples: ['ConnectorRateLimitError'],
      }),
    ),
  },
  { ref: 'TooManyRequestsResponse' },
)

export type TooManyRequestsResponse = Static<typeof TooManyRequestsResponseSchema>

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

export const ApisFilterParamsSchema = resolver(toStandardSchemaV1(ApisFilterSchema))
export const ApplicationIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ConnectorsFilterParamsSchema = resolver(toStandardSchemaV1(ConnectorsFilterSchema))
export const CursorParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.String(), Type.Null()])),
)
export const DocIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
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
export const ResourceIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UnifiedApiParamsSchema = resolver(toStandardSchemaV1(UnifiedApiIdSchema))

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
export const GetApiResourceCoverageResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetApiResourceCoverageResponseSchema)),
    },
  },
  description: 'ApiResources',
}
export const GetApiResourceResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetApiResourceResponseSchema)) },
  },
  description: 'ApiResources',
}
export const GetApiResponseResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(GetApiResponseSchema)) } },
  description: 'Apis',
}
export const GetApisResponseResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(GetApisResponseSchema)) } },
  description: 'Apis',
}
export const GetConnectorDocResponseResponse = {
  content: { 'text/markdown': { schema: resolver(toStandardSchemaV1(Type.String())) } },
  description: 'Connectors',
}
export const GetConnectorResourceResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetConnectorResourceResponseSchema)),
    },
  },
  description: 'ConnectorResources',
}
export const GetConnectorResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetConnectorResponseSchema)) },
  },
  description: 'Connectors',
}
export const GetConnectorsResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetConnectorsResponseSchema)) },
  },
  description: 'Connectors',
}
export const NotFoundResponseResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(NotFoundResponseSchema)) } },
  description: 'The specified resource was not found',
}
export const PaymentRequiredResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(PaymentRequiredResponseSchema)) },
  },
  description: 'Payment Required',
}
export const TooManyRequestsResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(TooManyRequestsResponseSchema)) },
  },
  description: 'Too Many Requests',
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
