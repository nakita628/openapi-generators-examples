import { t } from 'elysia'

export const ResourceStatusSchema = t.UnionEnum(
  ['live', 'beta', 'development', 'upcoming', 'considering'],
  {
    description: 'Status of the resource. Resources with status live or beta are callable.',
    default: undefined,
  },
)

export const ApiStatusSchema = t.UnionEnum(['live', 'beta', 'development', 'considering'], {
  description: 'Status of the API. APIs with status live or beta are callable.',
  default: undefined,
})

export const ApiSchema = t.Object({
  api_reference_url: t.Optional(
    t.String({
      example: 'https://developers.apideck.com/apis/file-storage/reference',
      description: 'Link to the API reference of the API.',
    }),
  ),
  categories: t.Optional(
    t.Array(t.String(), {
      example: ['files', 'file-storage', 'cloud-storage', 'object-storage'],
      description: 'List of categories the API belongs to.',
    }),
  ),
  description: t.Optional(
    t.Union([
      t.String({
        example: 'Manage API keys, access tokens, OAuth flows and integrations.',
        description: 'Description of the API.',
      }),
      t.Null(),
    ]),
  ),
  events: t.Optional(
    t.Array(t.String(), {
      example: ['crm.contact.updated', 'accounting.invoice.created'],
      description: 'List of event types this API supports.',
    }),
  ),
  id: t.ReadonlyOptional(
    t.String({ example: 'file-storage', description: 'ID of the API.', readOnly: true }),
  ),
  name: t.Optional(t.String({ example: 'File Storage API', description: 'Name of the API.' })),
  postman_collection_id: t.Optional(
    t.Union([
      t.String({
        example: '1311564-00e7266b-a3d6-4f40-b172-baaa66a3ed6f',
        description: 'ID of the Postman collection of the API.',
      }),
      t.Null(),
    ]),
  ),
  resources: t.Optional(
    t.Array(
      t.Object({
        excluded_from_coverage: t.Optional(
          t.Boolean({ example: false, description: 'Exclude from mapping coverage' }),
        ),
        id: t.Optional(
          t.String({
            example: 'companies',
            description: 'ID of the resource, typically a lowercased version of its name.',
          }),
        ),
        name: t.Optional(
          t.String({ example: 'Companies', description: 'Name of the resource (plural)' }),
        ),
        status: t.Optional(ResourceStatusSchema),
      }),
      { description: 'List of resources supported in this API.' },
    ),
  ),
  spec_url: t.Optional(
    t.String({
      example: 'https://specs.apideck.com/file-storage.yml',
      description: 'Link to the latest OpenAPI specification of the API.',
    }),
  ),
  status: t.Optional(ApiStatusSchema),
  type: t.Optional(
    t.UnionEnum(['platform', 'unified'], {
      description:
        'Indicates whether the API is a Unified API. If unified_api is false, the API is a Platform API.',
      default: undefined,
    }),
  ),
})

export const ResourceIdSchema = t.String({
  example: 'companies',
  description: 'ID of the resource, typically a lowercased version of name.',
})

export const UnifiedPropertySchema = t.String({
  example: 'owner_id',
  description: 'Name of the property in our Unified API.',
})

export const ApiResourceSchema = t.Object({
  id: t.Optional(
    t.String({
      example: 'companies',
      description: 'ID of the resource, typically a lowercased version of name.',
    }),
  ),
  linked_resources: t.Optional(
    t.Array(
      t.Object({
        id: t.Optional(ResourceIdSchema),
        unified_property: t.Optional(UnifiedPropertySchema),
      }),
      { description: 'List of linked resources.' },
    ),
  ),
  name: t.Optional(
    t.String({ example: 'Companies', description: 'Name of the resource (plural)' }),
  ),
  schema: t.Optional(
    t.Object(
      {},
      {
        example: {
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
        description: 'JSON Schema of the resource in our Unified API',
      },
    ),
  ),
  status: t.Optional(ResourceStatusSchema),
})

export const PaginationCoverageSchema = t.Object({
  limit_support: t.Optional(
    t.Boolean({
      description:
        'Indicates whether the connector supports changing the page size by using the limit parameter.',
    }),
  ),
  mode: t.Optional(
    t.UnionEnum(['native', 'virtual'], {
      example: 'native',
      description:
        'How pagination is implemented on this connector. Native mode means Apideck is using the pagination parameters of the connector. With virtual pagination, the connector does not support pagination, but Apideck emulates it.',
      default: undefined,
    }),
  ),
  paging_support: t.Optional(
    t.Boolean({
      description:
        'Indicates whether the connector supports paging through results using the cursor parameter.',
    }),
  ),
})

export const SupportedPropertySchema = t.Recursive((Self) =>
  t.Object({
    child_properties: t.Optional(
      t.Array(t.Object({ unified_property: t.Optional(Self) }), {
        description: 'List of child properties of the unified property.',
      }),
    ),
    unified_property: t.Optional(UnifiedPropertySchema),
  }),
)

export const ApiResourceCoverageSchema = t.Object({
  coverage: t.Optional(
    t.Array(
      t.Object({
        downstream_id: t.Optional(
          t.String({
            example: 'accounts',
            description: "ID of the resource in the Connector's API (downstream)",
          }),
        ),
        downstream_name: t.Optional(
          t.String({
            example: 'Accounts',
            description: "Name of the resource in the Connector's API (downstream)",
          }),
        ),
        pagination: t.Optional(PaginationCoverageSchema),
        pagination_supported: t.Optional(
          t.Boolean({
            description:
              'Indicates if pagination (cursor and limit parameters) is supported on the list endpoint of the resource.',
          }),
        ),
        supported_fields: t.Optional(
          t.Array(SupportedPropertySchema, {
            description: 'Supported fields on the detail endpoint.',
          }),
        ),
        supported_filters: t.Optional(
          t.Array(t.String(), {
            example: ['name', 'email'],
            description: 'Supported filters on the list endpoint of the resource.',
          }),
        ),
        supported_list_fields: t.Optional(
          t.Array(SupportedPropertySchema, {
            description: 'Supported fields on the list endpoint.',
          }),
        ),
        supported_operations: t.Optional(
          t.Array(t.String(), {
            example: ['all', 'one', 'add', 'update', 'delete'],
            description: 'List of supported operations on the resource.',
          }),
        ),
        supported_sort_by: t.Optional(
          t.Array(t.String(), {
            example: ['updated_at', 'created_at', 'name'],
            description: 'Supported sorting properties on the list endpoint of the resource.',
          }),
        ),
      }),
    ),
  ),
  id: t.Optional(
    t.String({
      example: 'companies',
      description: 'ID of the resource, typically a lowercased version of name.',
    }),
  ),
  name: t.Optional(
    t.String({ example: 'Companies', description: 'Name of the resource (plural)' }),
  ),
  status: t.Optional(ResourceStatusSchema),
})

export const ApisFilterSchema = t.Object(
  { status: t.Optional(ApiStatusSchema) },
  { additionalProperties: false, example: { status: 'beta' } },
)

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

export const IdSchema = t.String({
  example: '12345',
  title: 'ID',
  description: 'A unique identifier for an object.',
  readOnly: true,
})

export const ConnectorDocSchema = t.Object({
  audience: t.Optional(
    t.UnionEnum(['application_owner', 'consumer'], {
      description: 'Audience for the doc.',
      default: undefined,
    }),
  ),
  format: t.Optional(t.Literal('markdown', { description: 'Format of the doc.' })),
  id: t.Optional(IdSchema),
  name: t.Optional(t.String({ example: 'connection', description: 'Name of the doc.' })),
  url: t.Optional(
    t.String({
      format: 'uri',
      example: 'https://unify.apideck.com/connector/connectors/workday/docs/consumer+connection',
      description: 'Link to fetch the content of the doc.',
    }),
  ),
})

export const ConnectorSettingSchema = t.Object({
  id: t.Optional(t.String({ example: 'pipeline_id' })),
  label: t.Optional(t.String({ example: 'Pipeline' })),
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
        'password',
      ],
      { example: 'select', default: undefined },
    ),
  ),
})

export const ConnectorStatusSchema = t.UnionEnum(['live', 'beta', 'development', 'considering'], {
  description: 'Status of the connector. Connectors with status live or beta are callable.',
  default: undefined,
})

export const ConnectorEventSchema = t.Object(
  {
    downstream_event_type: t.Optional(
      t.String({ example: 'person_created', description: 'Downstream event type' }),
    ),
    entity_type: t.Optional(t.String({ example: 'employee', description: 'Unify entity type' })),
    event_source: t.Optional(
      t.UnionEnum(['native', 'virtual'], {
        example: 'native',
        description: 'Unify event source',
        default: undefined,
      }),
    ),
    event_type: t.Optional(
      t.String({ example: 'employee.created', description: 'Unify event type' }),
    ),
    resources: t.Optional(t.Array(ResourceIdSchema)),
  },
  {
    description:
      'Unify event that is supported on the connector. Events are delivered via Webhooks.',
  },
)

export const LinkedConnectorResourceSchema = t.Object({
  downstream_id: t.Optional(
    t.String({
      example: 'accounts',
      description: "ID of the resource in the Connector's API (downstream)",
    }),
  ),
  downstream_name: t.Optional(
    t.String({
      example: 'Accounts',
      description: "Name of the resource in the Connector's API (downstream)",
    }),
  ),
  id: t.Optional(ResourceIdSchema),
  name: t.Optional(
    t.String({ example: 'Companies', description: 'Name of the resource (plural)' }),
  ),
  status: t.Optional(ResourceStatusSchema),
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

export const WebhookSupportSchema = t.Object(
  {
    managed_via: t.Optional(
      t.UnionEnum(['manual', 'api'], {
        example: 'api',
        description: 'How the subscription is managed in the downstream.',
        default: undefined,
      }),
    ),
    mode: t.Optional(
      t.UnionEnum(['native', 'virtual', 'none'], {
        example: 'native',
        description: 'Mode of the webhook support.',
        default: undefined,
      }),
    ),
    subscription_level: t.Optional(
      t.UnionEnum(['connection', 'integration'], {
        example: 'integration',
        description: 'Received events are scoped to connection or across integration.',
        default: undefined,
      }),
    ),
    virtual_webhooks: t.Optional(
      t.Object(
        {
          request_rate: t.Object(
            {
              rate: t.Integer({
                maximum: 9007199254740991,
                title: 'Rate',
                description: 'The number of requests per window unit.',
              }),
              size: t.Integer({
                maximum: 9007199254740991,
                title: 'Size of rate window',
                description: 'Size of request window.',
              }),
              unit: t.UnionEnum(['second', 'minute', 'hour', 'day'], {
                title: 'Unit',
                description: 'The window unit for the rate.',
                default: undefined,
              }),
            },
            {
              additionalProperties: false,
              title: 'Request Rate',
              description: 'The rate at which requests for resources will be made to downstream.',
            },
          ),
          resources: t.Optional(
            t.Object(
              {},
              {
                title: 'Resources',
                description: 'The resources that will be requested from downstream.',
              },
            ),
          ),
        },
        {
          additionalProperties: false,
          title: 'Virtual Webhooks',
          description: 'Virtual webhook config for the connector.',
        },
      ),
    ),
  },
  {
    description:
      'How webhooks are supported for the connector. Sometimes the connector natively supports webhooks, other times Apideck virtualizes them based on polling.',
  },
)

export const ConnectorSchema = t.Object({
  auth_only: t.ReadonlyOptional(
    t.Boolean({
      example: true,
      description:
        'Indicates whether a connector only supports authentication. In this case the connector is not mapped to a Unified API, but can be used with the Proxy API',
      readOnly: true,
    }),
  ),
  auth_type: t.ReadonlyOptional(
    t.UnionEnum(['oauth2', 'apiKey', 'basic', 'custom', 'none'], {
      example: 'oauth2',
      description: 'Type of authorization used by the connector',
      readOnly: true,
      default: undefined,
    }),
  ),
  blind_mapped: t.ReadonlyOptional(
    t.Boolean({
      example: true,
      description:
        'Set to `true` when connector was implemented from downstream docs only and without API access. This state indicates that integration will require Apideck support, and access to downstream API to validate mapping quality.',
      readOnly: true,
    }),
  ),
  configurable_resources: t.Optional(
    t.Array(ResourceIdSchema, {
      example: ['leads', 'companies'],
      description: 'List of resources that have settings that can be configured.',
    }),
  ),
  custom_scopes: t.ReadonlyOptional(
    t.Boolean({
      example: true,
      description: 'Set to `true` when connector allows the definition of custom scopes.',
      readOnly: true,
    }),
  ),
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
  docs: t.Optional(t.Array(ConnectorDocSchema)),
  free_trial_available: t.Optional(
    t.Boolean({
      description:
        'Set to `true` when the connector offers a free trial. Use `signup_url` to sign up for a free trial',
    }),
  ),
  has_sandbox_credentials: t.Optional(
    t.Boolean({
      example: true,
      description: 'Indicates whether Apideck Sandbox OAuth credentials are available.',
    }),
  ),
  icon_url: t.Optional(
    t.String({
      format: 'uri',
      example:
        'https://res.cloudinary.com/apideck/image/upload/v1529456047/catalog/salesforce/icon128x128.png',
      description: 'Link to a small square icon for the connector.',
    }),
  ),
  id: t.ReadonlyOptional(
    t.String({ example: 'crm+salesforce', description: 'ID of the connector.', readOnly: true }),
  ),
  logo_url: t.Optional(
    t.String({
      format: 'uri',
      example:
        'https://c1.sfdcstatic.com/content/dam/web/en_us/www/images/home/logo-salesforce-m.svg',
      description: 'Link to the full logo for the connector.',
    }),
  ),
  name: t.Optional(t.String({ example: 'Salesforce', description: 'Name of the connector.' })),
  oauth_credentials_source: t.ReadonlyOptional(
    t.UnionEnum(['integration', 'connection'], {
      example: 'integration',
      description:
        'Location of the OAuth client credentials. For most connectors the OAuth client credentials are stored on integration and managed by the application owner. For others they are stored on connection and managed by the consumer in Vault.',
      readOnly: true,
      default: undefined,
    }),
  ),
  oauth_grant_type: t.ReadonlyOptional(
    t.UnionEnum(['authorization_code', 'client_credentials', 'password'], {
      example: 'authorization_code',
      description:
        'OAuth grant type used by the connector. More info: https://oauth.net/2/grant-types',
      readOnly: true,
      default: undefined,
    }),
  ),
  oauth_scopes: t.Optional(
    t.Array(
      t.Object({
        default_apis: t.Optional(
          t.Array(t.String({ example: 'crm', description: 'ID of the Unified API.' }), {
            description:
              'List of Unified APIs that request this OAuth Scope by default. Application owners can customize the requested scopes.',
          }),
        ),
        id: t.Optional(
          t.String({ example: 'contacts:all', description: 'ID of the OAuth scope.' }),
        ),
        label: t.Optional(
          t.String({
            example: 'Read/write on the Contacts resource',
            description: 'Label of the OAuth scope.',
          }),
        ),
      }),
      { description: 'List of OAuth Scopes available for this connector.' },
    ),
  ),
  service_id: t.Optional(
    t.String({ example: 'close', description: 'Service provider identifier' }),
  ),
  settings: t.Optional(t.Array(ConnectorSettingSchema)),
  signup_url: t.Optional(
    t.String({
      format: 'uri',
      example: 'https://www.salesforce.com/signup',
      description: "Link to the connector's signup page.",
    }),
  ),
  status: t.Optional(ConnectorStatusSchema),
  supported_events: t.Optional(
    t.Array(ConnectorEventSchema, {
      description: 'List of events that are supported on the connector across all Unified APIs.',
    }),
  ),
  supported_resources: t.Optional(
    t.Array(LinkedConnectorResourceSchema, {
      description: 'List of resources that are supported on the connector.',
    }),
  ),
  tls_support: t.Optional(
    t.Object({
      description: t.Optional(t.String({ description: 'Description of the TLS support' })),
      type: t.Optional(t.String()),
    }),
  ),
  unified_apis: t.Optional(
    t.Array(
      t.Object({
        downstream_unsupported_resources: t.Optional(
          t.Array(ResourceIdSchema, {
            description: 'List of resources that are not supported on the downstream.',
          }),
        ),
        id: t.Optional(UnifiedApiIdSchema),
        name: t.Optional(
          t.String({ example: 'File Storage API', description: 'Name of the API.' }),
        ),
        oauth_scopes: t.Optional(
          t.Array(
            t.Object(
              {
                id: t.Optional(
                  t.String({ example: 'contacts:all', description: 'ID of the OAuth scope.' }),
                ),
                label: t.Optional(
                  t.String({
                    example: 'Read/write on the Contacts resource',
                    description: 'Label of the OAuth scope.',
                  }),
                ),
              },
              {
                example: { id: 'contacts:all', label: 'Read/write on the Contacts resource' },
                description:
                  'OAuth scopes required for the connector. Add these scopes to your OAuth app.',
              },
            ),
          ),
        ),
        supported_events: t.Optional(
          t.Array(ConnectorEventSchema, {
            description: 'List of events that are supported on the connector for this Unified API.',
          }),
        ),
        supported_resources: t.Optional(
          t.Array(LinkedConnectorResourceSchema, {
            description: 'List of resources that are supported on the connector.',
          }),
        ),
      }),
      { description: 'List of Unified APIs that feature this connector.' },
    ),
  ),
  webhook_support: t.Optional(WebhookSupportSchema),
  website_url: t.Optional(
    t.String({
      format: 'uri',
      example: 'https://www.salesforce.com',
      description: "Link to the connector's website.",
    }),
  ),
})

export const ConnectorResourceSchema = t.Object({
  custom_fields_supported: t.Optional(
    t.Boolean({ description: 'Indicates if custom fields are supported on this resource.' }),
  ),
  downstream_id: t.Optional(
    t.String({
      example: 'accounts',
      description: "ID of the resource in the Connector's API (downstream)",
    }),
  ),
  downstream_name: t.Optional(
    t.String({
      example: 'Accounts',
      description: "Name of the resource in the Connector's API (downstream)",
    }),
  ),
  downstream_unsupported_operations: t.Optional(
    t.Array(t.String(), {
      example: ['upload'],
      description: 'List of operations that are not supported on the downstream.',
    }),
  ),
  id: t.Optional(ResourceIdSchema),
  name: t.Optional(
    t.String({ example: 'Companies', description: 'Name of the resource (plural)' }),
  ),
  pagination: t.Optional(PaginationCoverageSchema),
  pagination_supported: t.Optional(
    t.Boolean({
      description:
        'Indicates if pagination (cursor and limit parameters) is supported on the list endpoint of the resource.',
    }),
  ),
  status: t.Optional(ResourceStatusSchema),
  supported_fields: t.Optional(
    t.Array(SupportedPropertySchema, { description: 'Supported fields on the detail endpoint.' }),
  ),
  supported_filters: t.Optional(
    t.Array(t.String(), {
      example: ['name', 'email'],
      description: 'Supported filters on the list endpoint of the resource.',
    }),
  ),
  supported_list_fields: t.Optional(
    t.Array(SupportedPropertySchema, { description: 'Supported fields on the list endpoint.' }),
  ),
  supported_operations: t.Optional(
    t.Array(t.String(), {
      example: ['all', 'one', 'add', 'update', 'delete'],
      description: 'List of supported operations on the resource.',
    }),
  ),
  supported_sort_by: t.Optional(
    t.Array(t.String(), {
      example: ['updated_at', 'created_at', 'name'],
      description: 'Supported sorting properties on the list endpoint of the resource.',
    }),
  ),
})

export const ConnectorsFilterSchema = t.Object(
  { status: t.Optional(ConnectorStatusSchema), unified_api: t.Optional(UnifiedApiIdSchema) },
  { additionalProperties: false, example: { unified_api: 'file-storage' } },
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

export const GetApiResourceCoverageResponseSchema = t.Object({
  data: ApiResourceCoverageSchema,
  links: t.Optional(LinksSchema),
  meta: t.Optional(MetaSchema),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const GetApiResourceResponseSchema = t.Object({
  data: ApiResourceSchema,
  links: t.Optional(LinksSchema),
  meta: t.Optional(MetaSchema),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const GetApiResponseSchema = t.Object({
  data: ApiSchema,
  links: t.Optional(LinksSchema),
  meta: t.Optional(MetaSchema),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const GetApisResponseSchema = t.Object({
  data: t.Array(ApiSchema),
  links: t.Optional(LinksSchema),
  meta: t.Optional(MetaSchema),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const GetConnectorResourceResponseSchema = t.Object({
  data: ConnectorResourceSchema,
  links: t.Optional(LinksSchema),
  meta: t.Optional(MetaSchema),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const GetConnectorResponseSchema = t.Object({
  data: ConnectorSchema,
  links: t.Optional(LinksSchema),
  meta: t.Optional(MetaSchema),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const GetConnectorsResponseSchema = t.Object({
  data: t.Array(ConnectorSchema),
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

export const TooManyRequestsResponseSchema = t.Object({
  detail: t.Optional(
    t.Object({ context: t.Optional(t.String()), error: t.Optional(t.Object({})) }),
  ),
  error: t.Optional(
    t.String({
      example: 'Too Many Requests',
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 6585)',
    }),
  ),
  message: t.Optional(
    t.String({
      example: 'Connector Rate Limit Error',
      description: 'A human-readable message providing more details about the error.',
    }),
  ),
  ref: t.Optional(
    t.String({
      example: 'https://developers.apideck.com/errors#connectorratelimiterror',
      description: 'Link to documentation of error type',
    }),
  ),
  status_code: t.Optional(t.Number({ example: 429, description: 'HTTP status code' })),
  type_name: t.Optional(
    t.String({ example: 'ConnectorRateLimitError', description: 'The type of error returned' }),
  ),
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
