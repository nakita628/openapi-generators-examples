import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const ResourceStatusSchema = Schema.Literals([
  'live',
  'beta',
  'development',
  'upcoming',
  'considering',
]).annotate({
  description: 'Status of the resource. Resources with status live or beta are callable.',
})

export type ResourceStatus = Schema.Schema.Type<typeof ResourceStatusSchema>

export const ApiStatusSchema = Schema.Literals([
  'live',
  'beta',
  'development',
  'considering',
]).annotate({ description: 'Status of the API. APIs with status live or beta are callable.' })

export type ApiStatus = Schema.Schema.Type<typeof ApiStatusSchema>

export const ApiSchema = Schema.Struct({
  api_reference_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to the API reference of the API.',
      jsonSchemaExamples: ['https://developers.apideck.com/apis/file-storage/reference'],
    }),
  ),
  categories: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of categories the API belongs to.',
      jsonSchemaExamples: [['files', 'file-storage', 'cloud-storage', 'object-storage']],
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Description of the API.',
      jsonSchemaExamples: ['Manage API keys, access tokens, OAuth flows and integrations.'],
    }),
  ),
  events: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of event types this API supports.',
      jsonSchemaExamples: [['crm.contact.updated', 'accounting.invoice.created']],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID of the API.',
      jsonSchemaExamples: ['file-storage'],
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the API.',
      jsonSchemaExamples: ['File Storage API'],
    }),
  ),
  postman_collection_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'ID of the Postman collection of the API.',
      jsonSchemaExamples: ['1311564-00e7266b-a3d6-4f40-b172-baaa66a3ed6f'],
    }),
  ),
  resources: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        excluded_from_coverage: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Exclude from mapping coverage',
            jsonSchemaExamples: [false],
          }),
        ),
        id: Schema.optionalKey(
          Schema.String.annotate({
            description: 'ID of the resource, typically a lowercased version of its name.',
            jsonSchemaExamples: ['companies'],
          }),
        ),
        name: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Name of the resource (plural)',
            jsonSchemaExamples: ['Companies'],
          }),
        ),
        status: Schema.optionalKey(ResourceStatusSchema),
      }),
    ).annotate({ description: 'List of resources supported in this API.' }),
  ),
  spec_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to the latest OpenAPI specification of the API.',
      jsonSchemaExamples: ['https://specs.apideck.com/file-storage.yml'],
    }),
  ),
  status: Schema.optionalKey(ApiStatusSchema),
  type: Schema.optionalKey(
    Schema.Literals(['platform', 'unified']).annotate({
      description:
        'Indicates whether the API is a Unified API. If unified_api is false, the API is a Platform API.',
    }),
  ),
})

export type Api = Schema.Schema.Type<typeof ApiSchema>

export const ResourceIdSchema = Schema.String.annotate({
  description: 'ID of the resource, typically a lowercased version of name.',
  jsonSchemaExamples: ['companies'],
})

export type ResourceId = Schema.Schema.Type<typeof ResourceIdSchema>

export const UnifiedPropertySchema = Schema.String.annotate({
  description: 'Name of the property in our Unified API.',
  jsonSchemaExamples: ['owner_id'],
})

export type UnifiedProperty = Schema.Schema.Type<typeof UnifiedPropertySchema>

export const ApiResourceSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID of the resource, typically a lowercased version of name.',
      jsonSchemaExamples: ['companies'],
    }),
  ),
  linked_resources: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.optionalKey(ResourceIdSchema),
        unified_property: Schema.optionalKey(UnifiedPropertySchema),
      }),
    ).annotate({ description: 'List of linked resources.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the resource (plural)',
      jsonSchemaExamples: ['Companies'],
    }),
  ),
  schema: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'JSON Schema of the resource in our Unified API',
      jsonSchemaExamples: [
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
    }),
  ),
  status: Schema.optionalKey(ResourceStatusSchema),
})

export type ApiResource = Schema.Schema.Type<typeof ApiResourceSchema>

export const PaginationCoverageSchema = Schema.Struct({
  limit_support: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether the connector supports changing the page size by using the limit parameter.',
    }),
  ),
  mode: Schema.optionalKey(
    Schema.Literals(['native', 'virtual']).annotate({
      description:
        'How pagination is implemented on this connector. Native mode means Apideck is using the pagination parameters of the connector. With virtual pagination, the connector does not support pagination, but Apideck emulates it.',
      jsonSchemaExamples: ['native'],
    }),
  ),
  paging_support: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether the connector supports paging through results using the cursor parameter.',
    }),
  ),
})

export type PaginationCoverage = Schema.Schema.Type<typeof PaginationCoverageSchema>

type SupportedPropertyType = {
  child_properties?: readonly { unified_property?: SupportedPropertyType }[]
  unified_property?: Schema.Schema.Type<typeof UnifiedPropertySchema>
}

export const SupportedPropertySchema: Schema.Codec<SupportedPropertyType, unknown> = Schema.Struct({
  child_properties: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        unified_property: Schema.optionalKey(Schema.suspend(() => SupportedPropertySchema)),
      }),
    ).annotate({ description: 'List of child properties of the unified property.' }),
  ),
  unified_property: Schema.optionalKey(UnifiedPropertySchema),
})

export type SupportedProperty = Schema.Schema.Type<typeof SupportedPropertySchema>

export const ApiResourceCoverageSchema = Schema.Struct({
  coverage: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        downstream_id: Schema.optionalKey(
          Schema.String.annotate({
            description: "ID of the resource in the Connector's API (downstream)",
            jsonSchemaExamples: ['accounts'],
          }),
        ),
        downstream_name: Schema.optionalKey(
          Schema.String.annotate({
            description: "Name of the resource in the Connector's API (downstream)",
            jsonSchemaExamples: ['Accounts'],
          }),
        ),
        pagination: Schema.optionalKey(PaginationCoverageSchema),
        pagination_supported: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Indicates if pagination (cursor and limit parameters) is supported on the list endpoint of the resource.',
          }),
        ),
        supported_fields: Schema.optionalKey(
          Schema.Array(SupportedPropertySchema).annotate({
            description: 'Supported fields on the detail endpoint.',
          }),
        ),
        supported_filters: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description: 'Supported filters on the list endpoint of the resource.',
            jsonSchemaExamples: [['name', 'email']],
          }),
        ),
        supported_list_fields: Schema.optionalKey(
          Schema.Array(SupportedPropertySchema).annotate({
            description: 'Supported fields on the list endpoint.',
          }),
        ),
        supported_operations: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description: 'List of supported operations on the resource.',
            jsonSchemaExamples: [['all', 'one', 'add', 'update', 'delete']],
          }),
        ),
        supported_sort_by: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description: 'Supported sorting properties on the list endpoint of the resource.',
            jsonSchemaExamples: [['updated_at', 'created_at', 'name']],
          }),
        ),
      }),
    ),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID of the resource, typically a lowercased version of name.',
      jsonSchemaExamples: ['companies'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the resource (plural)',
      jsonSchemaExamples: ['Companies'],
    }),
  ),
  status: Schema.optionalKey(ResourceStatusSchema),
})

export type ApiResourceCoverage = Schema.Schema.Type<typeof ApiResourceCoverageSchema>

export const ApisFilterSchema = Schema.StructWithRest(
  Schema.Struct({ status: Schema.optionalKey(ApiStatusSchema) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['status'].includes(key))))
  .annotate({ jsonSchemaExamples: [{ status: 'beta' }] })

export type ApisFilter = Schema.Schema.Type<typeof ApisFilterSchema>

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

export const IdSchema = Schema.String.annotate({
  description: 'A unique identifier for an object.',
  jsonSchemaExamples: ['12345'],
  readOnly: true,
})

export type Id = Schema.Schema.Type<typeof IdSchema>

export const ConnectorDocSchema = Schema.Struct({
  audience: Schema.optionalKey(
    Schema.Literals(['application_owner', 'consumer']).annotate({
      description: 'Audience for the doc.',
    }),
  ),
  format: Schema.optionalKey(
    Schema.Literal('markdown').annotate({ description: 'Format of the doc.' }),
  ),
  id: Schema.optionalKey(IdSchema),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the doc.', jsonSchemaExamples: ['connection'] }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'Link to fetch the content of the doc.',
      jsonSchemaExamples: [
        'https://unify.apideck.com/connector/connectors/workday/docs/consumer+connection',
      ],
    }),
  ),
})

export type ConnectorDoc = Schema.Schema.Type<typeof ConnectorDocSchema>

export const ConnectorSettingSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['pipeline_id'] })),
  label: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Pipeline'] })),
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
      'password',
    ]).annotate({ jsonSchemaExamples: ['select'] }),
  ),
})

export type ConnectorSetting = Schema.Schema.Type<typeof ConnectorSettingSchema>

export const ConnectorStatusSchema = Schema.Literals([
  'live',
  'beta',
  'development',
  'considering',
]).annotate({
  description: 'Status of the connector. Connectors with status live or beta are callable.',
})

export type ConnectorStatus = Schema.Schema.Type<typeof ConnectorStatusSchema>

export const ConnectorEventSchema = Schema.Struct({
  downstream_event_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Downstream event type',
      jsonSchemaExamples: ['person_created'],
    }),
  ),
  entity_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unify entity type', jsonSchemaExamples: ['employee'] }),
  ),
  event_source: Schema.optionalKey(
    Schema.Literals(['native', 'virtual']).annotate({
      description: 'Unify event source',
      jsonSchemaExamples: ['native'],
    }),
  ),
  event_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unify event type',
      jsonSchemaExamples: ['employee.created'],
    }),
  ),
  resources: Schema.optionalKey(Schema.Array(ResourceIdSchema)),
}).annotate({
  description: 'Unify event that is supported on the connector. Events are delivered via Webhooks.',
})

export type ConnectorEvent = Schema.Schema.Type<typeof ConnectorEventSchema>

export const LinkedConnectorResourceSchema = Schema.Struct({
  downstream_id: Schema.optionalKey(
    Schema.String.annotate({
      description: "ID of the resource in the Connector's API (downstream)",
      jsonSchemaExamples: ['accounts'],
    }),
  ),
  downstream_name: Schema.optionalKey(
    Schema.String.annotate({
      description: "Name of the resource in the Connector's API (downstream)",
      jsonSchemaExamples: ['Accounts'],
    }),
  ),
  id: Schema.optionalKey(ResourceIdSchema),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the resource (plural)',
      jsonSchemaExamples: ['Companies'],
    }),
  ),
  status: Schema.optionalKey(ResourceStatusSchema),
})

export type LinkedConnectorResource = Schema.Schema.Type<typeof LinkedConnectorResourceSchema>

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

export const WebhookSupportSchema = Schema.Struct({
  managed_via: Schema.optionalKey(
    Schema.Literals(['manual', 'api']).annotate({
      description: 'How the subscription is managed in the downstream.',
      jsonSchemaExamples: ['api'],
    }),
  ),
  mode: Schema.optionalKey(
    Schema.Literals(['native', 'virtual', 'none']).annotate({
      description: 'Mode of the webhook support.',
      jsonSchemaExamples: ['native'],
    }),
  ),
  subscription_level: Schema.optionalKey(
    Schema.Literals(['connection', 'integration']).annotate({
      description: 'Received events are scoped to connection or across integration.',
      jsonSchemaExamples: ['integration'],
    }),
  ),
  virtual_webhooks: Schema.optionalKey(
    Schema.StructWithRest(
      Schema.Struct({
        request_rate: Schema.StructWithRest(
          Schema.Struct({
            rate: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of requests per window unit.',
            }),
            size: Schema.Number.check(Schema.isInt()).annotate({
              description: 'Size of request window.',
            }),
            unit: Schema.Literals(['second', 'minute', 'hour', 'day']).annotate({
              description: 'The window unit for the rate.',
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['rate', 'size', 'unit'].includes(key)),
            ),
          )
          .annotate({
            description: 'The rate at which requests for resources will be made to downstream.',
          }),
        resources: Schema.optionalKey(
          Schema.Struct({}).annotate({
            description: 'The resources that will be requested from downstream.',
          }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['request_rate', 'resources'].includes(key)),
        ),
      )
      .annotate({ description: 'Virtual webhook config for the connector.' }),
  ),
}).annotate({
  description:
    'How webhooks are supported for the connector. Sometimes the connector natively supports webhooks, other times Apideck virtualizes them based on polling.',
})

export type WebhookSupport = Schema.Schema.Type<typeof WebhookSupportSchema>

export const ConnectorSchema = Schema.Struct({
  auth_only: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether a connector only supports authentication. In this case the connector is not mapped to a Unified API, but can be used with the Proxy API',
      jsonSchemaExamples: [true],
      readOnly: true,
    }),
  ),
  auth_type: Schema.optionalKey(
    Schema.Literals(['oauth2', 'apiKey', 'basic', 'custom', 'none']).annotate({
      description: 'Type of authorization used by the connector',
      jsonSchemaExamples: ['oauth2'],
      readOnly: true,
    }),
  ),
  blind_mapped: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Set to `true` when connector was implemented from downstream docs only and without API access. This state indicates that integration will require Apideck support, and access to downstream API to validate mapping quality.',
      jsonSchemaExamples: [true],
      readOnly: true,
    }),
  ),
  configurable_resources: Schema.optionalKey(
    Schema.Array(ResourceIdSchema).annotate({
      description: 'List of resources that have settings that can be configured.',
      jsonSchemaExamples: [['leads', 'companies']],
    }),
  ),
  custom_scopes: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Set to `true` when connector allows the definition of custom scopes.',
      jsonSchemaExamples: [true],
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'A description of the object.',
      jsonSchemaExamples: ['A description'],
    }),
  ),
  docs: Schema.optionalKey(Schema.Array(ConnectorDocSchema)),
  free_trial_available: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Set to `true` when the connector offers a free trial. Use `signup_url` to sign up for a free trial',
    }),
  ),
  has_sandbox_credentials: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether Apideck Sandbox OAuth credentials are available.',
      jsonSchemaExamples: [true],
    }),
  ),
  icon_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'Link to a small square icon for the connector.',
      jsonSchemaExamples: [
        'https://res.cloudinary.com/apideck/image/upload/v1529456047/catalog/salesforce/icon128x128.png',
      ],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID of the connector.',
      jsonSchemaExamples: ['crm+salesforce'],
      readOnly: true,
    }),
  ),
  logo_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'Link to the full logo for the connector.',
      jsonSchemaExamples: [
        'https://c1.sfdcstatic.com/content/dam/web/en_us/www/images/home/logo-salesforce-m.svg',
      ],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the connector.',
      jsonSchemaExamples: ['Salesforce'],
    }),
  ),
  oauth_credentials_source: Schema.optionalKey(
    Schema.Literals(['integration', 'connection']).annotate({
      description:
        'Location of the OAuth client credentials. For most connectors the OAuth client credentials are stored on integration and managed by the application owner. For others they are stored on connection and managed by the consumer in Vault.',
      jsonSchemaExamples: ['integration'],
      readOnly: true,
    }),
  ),
  oauth_grant_type: Schema.optionalKey(
    Schema.Literals(['authorization_code', 'client_credentials', 'password']).annotate({
      description:
        'OAuth grant type used by the connector. More info: https://oauth.net/2/grant-types',
      jsonSchemaExamples: ['authorization_code'],
      readOnly: true,
    }),
  ),
  oauth_scopes: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        default_apis: Schema.optionalKey(
          Schema.Array(
            Schema.String.annotate({
              description: 'ID of the Unified API.',
              jsonSchemaExamples: ['crm'],
            }),
          ).annotate({
            description:
              'List of Unified APIs that request this OAuth Scope by default. Application owners can customize the requested scopes.',
          }),
        ),
        id: Schema.optionalKey(
          Schema.String.annotate({
            description: 'ID of the OAuth scope.',
            jsonSchemaExamples: ['contacts:all'],
          }),
        ),
        label: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Label of the OAuth scope.',
            jsonSchemaExamples: ['Read/write on the Contacts resource'],
          }),
        ),
      }),
    ).annotate({ description: 'List of OAuth Scopes available for this connector.' }),
  ),
  service_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Service provider identifier',
      jsonSchemaExamples: ['close'],
    }),
  ),
  settings: Schema.optionalKey(Schema.Array(ConnectorSettingSchema)),
  signup_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: "Link to the connector's signup page.",
      jsonSchemaExamples: ['https://www.salesforce.com/signup'],
    }),
  ),
  status: Schema.optionalKey(ConnectorStatusSchema),
  supported_events: Schema.optionalKey(
    Schema.Array(ConnectorEventSchema).annotate({
      description: 'List of events that are supported on the connector across all Unified APIs.',
    }),
  ),
  supported_resources: Schema.optionalKey(
    Schema.Array(LinkedConnectorResourceSchema).annotate({
      description: 'List of resources that are supported on the connector.',
    }),
  ),
  tls_support: Schema.optionalKey(
    Schema.Struct({
      description: Schema.optionalKey(
        Schema.String.annotate({ description: 'Description of the TLS support' }),
      ),
      type: Schema.optionalKey(Schema.String),
    }),
  ),
  unified_apis: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        downstream_unsupported_resources: Schema.optionalKey(
          Schema.Array(ResourceIdSchema).annotate({
            description: 'List of resources that are not supported on the downstream.',
          }),
        ),
        id: Schema.optionalKey(UnifiedApiIdSchema),
        name: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Name of the API.',
            jsonSchemaExamples: ['File Storage API'],
          }),
        ),
        oauth_scopes: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'ID of the OAuth scope.',
                  jsonSchemaExamples: ['contacts:all'],
                }),
              ),
              label: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Label of the OAuth scope.',
                  jsonSchemaExamples: ['Read/write on the Contacts resource'],
                }),
              ),
            }).annotate({
              description:
                'OAuth scopes required for the connector. Add these scopes to your OAuth app.',
              jsonSchemaExamples: [
                { id: 'contacts:all', label: 'Read/write on the Contacts resource' },
              ],
            }),
          ),
        ),
        supported_events: Schema.optionalKey(
          Schema.Array(ConnectorEventSchema).annotate({
            description: 'List of events that are supported on the connector for this Unified API.',
          }),
        ),
        supported_resources: Schema.optionalKey(
          Schema.Array(LinkedConnectorResourceSchema).annotate({
            description: 'List of resources that are supported on the connector.',
          }),
        ),
      }),
    ).annotate({ description: 'List of Unified APIs that feature this connector.' }),
  ),
  webhook_support: Schema.optionalKey(WebhookSupportSchema),
  website_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: "Link to the connector's website.",
      jsonSchemaExamples: ['https://www.salesforce.com'],
    }),
  ),
})

export type Connector = Schema.Schema.Type<typeof ConnectorSchema>

export const ConnectorResourceSchema = Schema.Struct({
  custom_fields_supported: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if custom fields are supported on this resource.',
    }),
  ),
  downstream_id: Schema.optionalKey(
    Schema.String.annotate({
      description: "ID of the resource in the Connector's API (downstream)",
      jsonSchemaExamples: ['accounts'],
    }),
  ),
  downstream_name: Schema.optionalKey(
    Schema.String.annotate({
      description: "Name of the resource in the Connector's API (downstream)",
      jsonSchemaExamples: ['Accounts'],
    }),
  ),
  downstream_unsupported_operations: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of operations that are not supported on the downstream.',
      jsonSchemaExamples: [['upload']],
    }),
  ),
  id: Schema.optionalKey(ResourceIdSchema),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the resource (plural)',
      jsonSchemaExamples: ['Companies'],
    }),
  ),
  pagination: Schema.optionalKey(PaginationCoverageSchema),
  pagination_supported: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if pagination (cursor and limit parameters) is supported on the list endpoint of the resource.',
    }),
  ),
  status: Schema.optionalKey(ResourceStatusSchema),
  supported_fields: Schema.optionalKey(
    Schema.Array(SupportedPropertySchema).annotate({
      description: 'Supported fields on the detail endpoint.',
    }),
  ),
  supported_filters: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Supported filters on the list endpoint of the resource.',
      jsonSchemaExamples: [['name', 'email']],
    }),
  ),
  supported_list_fields: Schema.optionalKey(
    Schema.Array(SupportedPropertySchema).annotate({
      description: 'Supported fields on the list endpoint.',
    }),
  ),
  supported_operations: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of supported operations on the resource.',
      jsonSchemaExamples: [['all', 'one', 'add', 'update', 'delete']],
    }),
  ),
  supported_sort_by: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Supported sorting properties on the list endpoint of the resource.',
      jsonSchemaExamples: [['updated_at', 'created_at', 'name']],
    }),
  ),
})

export type ConnectorResource = Schema.Schema.Type<typeof ConnectorResourceSchema>

export const ConnectorsFilterSchema = Schema.StructWithRest(
  Schema.Struct({
    status: Schema.optionalKey(ConnectorStatusSchema),
    unified_api: Schema.optionalKey(UnifiedApiIdSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['status', 'unified_api'].includes(key)),
    ),
  )
  .annotate({ jsonSchemaExamples: [{ unified_api: 'file-storage' }] })

export type ConnectorsFilter = Schema.Schema.Type<typeof ConnectorsFilterSchema>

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

export const GetApiResourceCoverageResponseSchema = Schema.Struct({
  data: ApiResourceCoverageSchema,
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

export type GetApiResourceCoverageResponse = Schema.Schema.Type<
  typeof GetApiResourceCoverageResponseSchema
>

export const GetApiResourceResponseSchema = Schema.Struct({
  data: ApiResourceSchema,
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

export type GetApiResourceResponse = Schema.Schema.Type<typeof GetApiResourceResponseSchema>

export const GetApiResponseSchema = Schema.Struct({
  data: ApiSchema,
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

export type GetApiResponse = Schema.Schema.Type<typeof GetApiResponseSchema>

export const GetApisResponseSchema = Schema.Struct({
  data: Schema.Array(ApiSchema),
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

export type GetApisResponse = Schema.Schema.Type<typeof GetApisResponseSchema>

export const GetConnectorResourceResponseSchema = Schema.Struct({
  data: ConnectorResourceSchema,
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

export type GetConnectorResourceResponse = Schema.Schema.Type<
  typeof GetConnectorResourceResponseSchema
>

export const GetConnectorResponseSchema = Schema.Struct({
  data: ConnectorSchema,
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

export type GetConnectorResponse = Schema.Schema.Type<typeof GetConnectorResponseSchema>

export const GetConnectorsResponseSchema = Schema.Struct({
  data: Schema.Array(ConnectorSchema),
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

export type GetConnectorsResponse = Schema.Schema.Type<typeof GetConnectorsResponseSchema>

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

export const TooManyRequestsResponseSchema = Schema.Struct({
  detail: Schema.optionalKey(
    Schema.Struct({
      context: Schema.optionalKey(Schema.String),
      error: Schema.optionalKey(Schema.Unknown),
    }),
  ),
  error: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 6585)',
      jsonSchemaExamples: ['Too Many Requests'],
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A human-readable message providing more details about the error.',
      jsonSchemaExamples: ['Connector Rate Limit Error'],
    }),
  ),
  ref: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to documentation of error type',
      jsonSchemaExamples: ['https://developers.apideck.com/errors#connectorratelimiterror'],
    }),
  ),
  status_code: Schema.optionalKey(
    Schema.Number.annotate({ description: 'HTTP status code', jsonSchemaExamples: [429] }),
  ),
  type_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of error returned',
      jsonSchemaExamples: ['ConnectorRateLimitError'],
    }),
  ),
})

export type TooManyRequestsResponse = Schema.Schema.Type<typeof TooManyRequestsResponseSchema>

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

export const ApisFilterParamsSchema = ApisFilterSchema
export const ApplicationIdParamsSchema = Schema.String
export const ConnectorsFilterParamsSchema = ConnectorsFilterSchema
export const CursorParamsSchema = Schema.NullOr(Schema.String)
export const DocIdParamsSchema = Schema.String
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
export const ResourceIdParamsSchema = Schema.String
export const UnifiedApiParamsSchema = UnifiedApiIdSchema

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
export const GetApiResourceCoverageResponseResponse = {
  content: { 'application/json': { schema: GetApiResourceCoverageResponseSchema } },
  description: 'ApiResources',
}
export const GetApiResourceResponseResponse = {
  content: { 'application/json': { schema: GetApiResourceResponseSchema } },
  description: 'ApiResources',
}
export const GetApiResponseResponse = {
  content: { 'application/json': { schema: GetApiResponseSchema } },
  description: 'Apis',
}
export const GetApisResponseResponse = {
  content: { 'application/json': { schema: GetApisResponseSchema } },
  description: 'Apis',
}
export const GetConnectorDocResponseResponse = {
  content: { 'text/markdown': { schema: Schema.String } },
  description: 'Connectors',
}
export const GetConnectorResourceResponseResponse = {
  content: { 'application/json': { schema: GetConnectorResourceResponseSchema } },
  description: 'ConnectorResources',
}
export const GetConnectorResponseResponse = {
  content: { 'application/json': { schema: GetConnectorResponseSchema } },
  description: 'Connectors',
}
export const GetConnectorsResponseResponse = {
  content: { 'application/json': { schema: GetConnectorsResponseSchema } },
  description: 'Connectors',
}
export const NotFoundResponseResponse = {
  content: { 'application/json': { schema: NotFoundResponseSchema } },
  description: 'The specified resource was not found',
}
export const PaymentRequiredResponseResponse = {
  content: { 'application/json': { schema: PaymentRequiredResponseSchema } },
  description: 'Payment Required',
}
export const TooManyRequestsResponseResponse = {
  content: { 'application/json': { schema: TooManyRequestsResponseSchema } },
  description: 'Too Many Requests',
}
export const UnauthorizedResponseResponse = {
  content: { 'application/json': { schema: UnauthorizedResponseSchema } },
  description: 'Unauthorized',
}
export const UnexpectedErrorResponseResponse = {
  content: { 'application/json': { schema: UnexpectedErrorResponseSchema } },
  description: 'Unexpected error',
}

export const getConnectorApisHandler = defineHandler({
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
      filter: Schema.optionalKey(ApisFilterSchema),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-apideck-app-id': Schema.String })),
  response: Schema.toStandardSchemaV1(GetApisResponseSchema),
})

export const getConnectorApisIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-apideck-app-id': Schema.String })),
  response: Schema.toStandardSchemaV1(GetApiResponseSchema),
})

export const getConnectorApisIdResourcesResourceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String, resource_id: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-apideck-app-id': Schema.String })),
  response: Schema.toStandardSchemaV1(GetApiResourceResponseSchema),
})

export const getConnectorApisIdResourcesResourceIdCoverageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String, resource_id: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-apideck-app-id': Schema.String })),
  response: Schema.toStandardSchemaV1(GetApiResourceCoverageResponseSchema),
})

export const getConnectorConnectorsHandler = defineHandler({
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
      filter: Schema.optionalKey(ConnectorsFilterSchema),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-apideck-app-id': Schema.String })),
  response: Schema.toStandardSchemaV1(GetConnectorsResponseSchema),
})

export const getConnectorConnectorsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-apideck-app-id': Schema.String })),
  response: Schema.toStandardSchemaV1(GetConnectorResponseSchema),
})

export const getConnectorConnectorsIdDocsDocIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, doc_id: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-apideck-app-id': Schema.String })),
})

export const getConnectorConnectorsIdResourcesResourceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String, resource_id: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ unified_api: Schema.optionalKey(UnifiedApiIdSchema) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-apideck-app-id': Schema.String })),
  response: Schema.toStandardSchemaV1(GetConnectorResourceResponseSchema),
})
