import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const ResourceStatusSchema = z
  .enum(['live', 'beta', 'development', 'upcoming', 'considering'])
  .meta({ description: 'Status of the resource. Resources with status live or beta are callable.' })
  .meta({ ref: 'ResourceStatus' })

export type ResourceStatus = z.infer<typeof ResourceStatusSchema>

export const ApiStatusSchema = z
  .enum(['live', 'beta', 'development', 'considering'])
  .meta({ description: 'Status of the API. APIs with status live or beta are callable.' })
  .meta({ ref: 'ApiStatus' })

export type ApiStatus = z.infer<typeof ApiStatusSchema>

export const ApiSchema = z
  .object({
    api_reference_url: z
      .string()
      .meta({
        description: 'Link to the API reference of the API.',
        examples: ['https://developers.apideck.com/apis/file-storage/reference'],
      })
      .exactOptional(),
    categories: z
      .array(z.string())
      .meta({
        description: 'List of categories the API belongs to.',
        examples: [['files', 'file-storage', 'cloud-storage', 'object-storage']],
      })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({
        description: 'Description of the API.',
        examples: ['Manage API keys, access tokens, OAuth flows and integrations.'],
      })
      .exactOptional(),
    events: z
      .array(z.string())
      .meta({
        description: 'List of event types this API supports.',
        examples: [['crm.contact.updated', 'accounting.invoice.created']],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'ID of the API.', examples: ['file-storage'], readOnly: true })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Name of the API.', examples: ['File Storage API'] })
      .exactOptional(),
    postman_collection_id: z
      .string()
      .nullable()
      .meta({
        description: 'ID of the Postman collection of the API.',
        examples: ['1311564-00e7266b-a3d6-4f40-b172-baaa66a3ed6f'],
      })
      .exactOptional(),
    resources: z
      .array(
        z.object({
          excluded_from_coverage: z
            .boolean()
            .meta({ description: 'Exclude from mapping coverage', examples: [false] })
            .exactOptional(),
          id: z
            .string()
            .meta({
              description: 'ID of the resource, typically a lowercased version of its name.',
              examples: ['companies'],
            })
            .exactOptional(),
          name: z
            .string()
            .meta({ description: 'Name of the resource (plural)', examples: ['Companies'] })
            .exactOptional(),
          status: ResourceStatusSchema.exactOptional(),
        }),
      )
      .meta({ description: 'List of resources supported in this API.' })
      .exactOptional(),
    spec_url: z
      .string()
      .meta({
        description: 'Link to the latest OpenAPI specification of the API.',
        examples: ['https://specs.apideck.com/file-storage.yml'],
      })
      .exactOptional(),
    status: ApiStatusSchema.exactOptional(),
    type: z
      .enum(['platform', 'unified'])
      .meta({
        description:
          'Indicates whether the API is a Unified API. If unified_api is false, the API is a Platform API.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'Api' })

export type Api = z.infer<typeof ApiSchema>

export const ResourceIdSchema = z
  .string()
  .meta({
    description: 'ID of the resource, typically a lowercased version of name.',
    examples: ['companies'],
  })
  .meta({ ref: 'ResourceId' })

export type ResourceId = z.infer<typeof ResourceIdSchema>

export const UnifiedPropertySchema = z
  .string()
  .meta({ description: 'Name of the property in our Unified API.', examples: ['owner_id'] })
  .meta({ ref: 'UnifiedProperty' })

export type UnifiedProperty = z.infer<typeof UnifiedPropertySchema>

export const ApiResourceSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'ID of the resource, typically a lowercased version of name.',
        examples: ['companies'],
      })
      .exactOptional(),
    linked_resources: z
      .array(
        z.object({
          id: ResourceIdSchema.exactOptional(),
          unified_property: UnifiedPropertySchema.exactOptional(),
        }),
      )
      .meta({ description: 'List of linked resources.' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Name of the resource (plural)', examples: ['Companies'] })
      .exactOptional(),
    schema: z
      .object({})
      .meta({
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
      })
      .exactOptional(),
    status: ResourceStatusSchema.exactOptional(),
  })
  .meta({ ref: 'ApiResource' })

export type ApiResource = z.infer<typeof ApiResourceSchema>

export const PaginationCoverageSchema = z
  .object({
    limit_support: z
      .boolean()
      .meta({
        description:
          'Indicates whether the connector supports changing the page size by using the limit parameter.',
      })
      .exactOptional(),
    mode: z
      .enum(['native', 'virtual'])
      .meta({
        description:
          'How pagination is implemented on this connector. Native mode means Apideck is using the pagination parameters of the connector. With virtual pagination, the connector does not support pagination, but Apideck emulates it.',
        examples: ['native'],
      })
      .exactOptional(),
    paging_support: z
      .boolean()
      .meta({
        description:
          'Indicates whether the connector supports paging through results using the cursor parameter.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'PaginationCoverage' })

export type PaginationCoverage = z.infer<typeof PaginationCoverageSchema>

type SupportedPropertyType = {
  child_properties?: { unified_property?: SupportedPropertyType }[]
  unified_property?: z.infer<typeof UnifiedPropertySchema>
}

export const SupportedPropertySchema: z.ZodType<SupportedPropertyType> = z
  .object({
    child_properties: z
      .array(z.object({ unified_property: z.lazy(() => SupportedPropertySchema).exactOptional() }))
      .meta({ description: 'List of child properties of the unified property.' })
      .exactOptional(),
    unified_property: UnifiedPropertySchema.exactOptional(),
  })
  .meta({ ref: 'SupportedProperty' })

export type SupportedProperty = z.infer<typeof SupportedPropertySchema>

export const ApiResourceCoverageSchema = z
  .object({
    coverage: z
      .array(
        z.object({
          downstream_id: z
            .string()
            .meta({
              description: "ID of the resource in the Connector's API (downstream)",
              examples: ['accounts'],
            })
            .exactOptional(),
          downstream_name: z
            .string()
            .meta({
              description: "Name of the resource in the Connector's API (downstream)",
              examples: ['Accounts'],
            })
            .exactOptional(),
          pagination: PaginationCoverageSchema.exactOptional(),
          pagination_supported: z
            .boolean()
            .meta({
              description:
                'Indicates if pagination (cursor and limit parameters) is supported on the list endpoint of the resource.',
            })
            .exactOptional(),
          supported_fields: z
            .array(SupportedPropertySchema)
            .meta({ description: 'Supported fields on the detail endpoint.' })
            .exactOptional(),
          supported_filters: z
            .array(z.string())
            .meta({
              description: 'Supported filters on the list endpoint of the resource.',
              examples: [['name', 'email']],
            })
            .exactOptional(),
          supported_list_fields: z
            .array(SupportedPropertySchema)
            .meta({ description: 'Supported fields on the list endpoint.' })
            .exactOptional(),
          supported_operations: z
            .array(z.string())
            .meta({
              description: 'List of supported operations on the resource.',
              examples: [['all', 'one', 'add', 'update', 'delete']],
            })
            .exactOptional(),
          supported_sort_by: z
            .array(z.string())
            .meta({
              description: 'Supported sorting properties on the list endpoint of the resource.',
              examples: [['updated_at', 'created_at', 'name']],
            })
            .exactOptional(),
        }),
      )
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'ID of the resource, typically a lowercased version of name.',
        examples: ['companies'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Name of the resource (plural)', examples: ['Companies'] })
      .exactOptional(),
    status: ResourceStatusSchema.exactOptional(),
  })
  .meta({ ref: 'ApiResourceCoverage' })

export type ApiResourceCoverage = z.infer<typeof ApiResourceCoverageSchema>

export const ApisFilterSchema = z
  .strictObject({ status: ApiStatusSchema.exactOptional() })
  .meta({ examples: [{ status: 'beta' }] })
  .meta({ ref: 'ApisFilter' })

export type ApisFilter = z.infer<typeof ApisFilterSchema>

export const BadRequestResponseSchema = z
  .object({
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
  .meta({ ref: 'BadRequestResponse' })

export type BadRequestResponse = z.infer<typeof BadRequestResponseSchema>

export const IdSchema = z
  .string()
  .meta({ description: 'A unique identifier for an object.', examples: ['12345'], readOnly: true })
  .meta({ ref: 'Id' })

export type Id = z.infer<typeof IdSchema>

export const ConnectorDocSchema = z
  .object({
    audience: z
      .enum(['application_owner', 'consumer'])
      .meta({ description: 'Audience for the doc.' })
      .exactOptional(),
    format: z.literal('markdown').meta({ description: 'Format of the doc.' }).exactOptional(),
    id: IdSchema.exactOptional(),
    name: z
      .string()
      .meta({ description: 'Name of the doc.', examples: ['connection'] })
      .exactOptional(),
    url: z
      .url()
      .meta({
        description: 'Link to fetch the content of the doc.',
        examples: [
          'https://unify.apideck.com/connector/connectors/workday/docs/consumer+connection',
        ],
      })
      .exactOptional(),
  })
  .meta({ ref: 'ConnectorDoc' })

export type ConnectorDoc = z.infer<typeof ConnectorDocSchema>

export const ConnectorSettingSchema = z
  .object({
    id: z
      .string()
      .meta({ examples: ['pipeline_id'] })
      .exactOptional(),
    label: z
      .string()
      .meta({ examples: ['Pipeline'] })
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
        'password',
      ])
      .meta({ examples: ['select'] })
      .exactOptional(),
  })
  .meta({ ref: 'ConnectorSetting' })

export type ConnectorSetting = z.infer<typeof ConnectorSettingSchema>

export const ConnectorStatusSchema = z
  .enum(['live', 'beta', 'development', 'considering'])
  .meta({
    description: 'Status of the connector. Connectors with status live or beta are callable.',
  })
  .meta({ ref: 'ConnectorStatus' })

export type ConnectorStatus = z.infer<typeof ConnectorStatusSchema>

export const ConnectorEventSchema = z
  .object({
    downstream_event_type: z
      .string()
      .meta({ description: 'Downstream event type', examples: ['person_created'] })
      .exactOptional(),
    entity_type: z
      .string()
      .meta({ description: 'Unify entity type', examples: ['employee'] })
      .exactOptional(),
    event_source: z
      .enum(['native', 'virtual'])
      .meta({ description: 'Unify event source', examples: ['native'] })
      .exactOptional(),
    event_type: z
      .string()
      .meta({ description: 'Unify event type', examples: ['employee.created'] })
      .exactOptional(),
    resources: z.array(ResourceIdSchema).exactOptional(),
  })
  .meta({
    description:
      'Unify event that is supported on the connector. Events are delivered via Webhooks.',
  })
  .meta({ ref: 'ConnectorEvent' })

export type ConnectorEvent = z.infer<typeof ConnectorEventSchema>

export const LinkedConnectorResourceSchema = z
  .object({
    downstream_id: z
      .string()
      .meta({
        description: "ID of the resource in the Connector's API (downstream)",
        examples: ['accounts'],
      })
      .exactOptional(),
    downstream_name: z
      .string()
      .meta({
        description: "Name of the resource in the Connector's API (downstream)",
        examples: ['Accounts'],
      })
      .exactOptional(),
    id: ResourceIdSchema.exactOptional(),
    name: z
      .string()
      .meta({ description: 'Name of the resource (plural)', examples: ['Companies'] })
      .exactOptional(),
    status: ResourceStatusSchema.exactOptional(),
  })
  .meta({ ref: 'LinkedConnectorResource' })

export type LinkedConnectorResource = z.infer<typeof LinkedConnectorResourceSchema>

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
  .meta({ ref: 'UnifiedApiId' })

export type UnifiedApiId = z.infer<typeof UnifiedApiIdSchema>

export const WebhookSupportSchema = z
  .object({
    managed_via: z
      .enum(['manual', 'api'])
      .meta({
        description: 'How the subscription is managed in the downstream.',
        examples: ['api'],
      })
      .exactOptional(),
    mode: z
      .enum(['native', 'virtual', 'none'])
      .meta({ description: 'Mode of the webhook support.', examples: ['native'] })
      .exactOptional(),
    subscription_level: z
      .enum(['connection', 'integration'])
      .meta({
        description: 'Received events are scoped to connection or across integration.',
        examples: ['integration'],
      })
      .exactOptional(),
    virtual_webhooks: z
      .strictObject({
        request_rate: z
          .strictObject({
            rate: z.int().meta({ description: 'The number of requests per window unit.' }),
            size: z.int().meta({ description: 'Size of request window.' }),
            unit: z
              .enum(['second', 'minute', 'hour', 'day'])
              .meta({ description: 'The window unit for the rate.' }),
          })
          .meta({
            description: 'The rate at which requests for resources will be made to downstream.',
          }),
        resources: z
          .object({})
          .meta({ description: 'The resources that will be requested from downstream.' })
          .exactOptional(),
      })
      .meta({ description: 'Virtual webhook config for the connector.' })
      .exactOptional(),
  })
  .meta({
    description:
      'How webhooks are supported for the connector. Sometimes the connector natively supports webhooks, other times Apideck virtualizes them based on polling.',
  })
  .meta({ ref: 'WebhookSupport' })

export type WebhookSupport = z.infer<typeof WebhookSupportSchema>

export const ConnectorSchema = z
  .object({
    auth_only: z
      .boolean()
      .meta({
        description:
          'Indicates whether a connector only supports authentication. In this case the connector is not mapped to a Unified API, but can be used with the Proxy API',
        examples: [true],
        readOnly: true,
      })
      .exactOptional(),
    auth_type: z
      .enum(['oauth2', 'apiKey', 'basic', 'custom', 'none'])
      .meta({
        description: 'Type of authorization used by the connector',
        examples: ['oauth2'],
        readOnly: true,
      })
      .exactOptional(),
    blind_mapped: z
      .boolean()
      .meta({
        description:
          'Set to `true` when connector was implemented from downstream docs only and without API access. This state indicates that integration will require Apideck support, and access to downstream API to validate mapping quality.',
        examples: [true],
        readOnly: true,
      })
      .exactOptional(),
    configurable_resources: z
      .array(ResourceIdSchema)
      .meta({
        description: 'List of resources that have settings that can be configured.',
        examples: [['leads', 'companies']],
      })
      .exactOptional(),
    custom_scopes: z
      .boolean()
      .meta({
        description: 'Set to `true` when connector allows the definition of custom scopes.',
        examples: [true],
        readOnly: true,
      })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({ description: 'A description of the object.', examples: ['A description'] })
      .exactOptional(),
    docs: z.array(ConnectorDocSchema).exactOptional(),
    free_trial_available: z
      .boolean()
      .meta({
        description:
          'Set to `true` when the connector offers a free trial. Use `signup_url` to sign up for a free trial',
      })
      .exactOptional(),
    has_sandbox_credentials: z
      .boolean()
      .meta({
        description: 'Indicates whether Apideck Sandbox OAuth credentials are available.',
        examples: [true],
      })
      .exactOptional(),
    icon_url: z
      .url()
      .meta({
        description: 'Link to a small square icon for the connector.',
        examples: [
          'https://res.cloudinary.com/apideck/image/upload/v1529456047/catalog/salesforce/icon128x128.png',
        ],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'ID of the connector.', examples: ['crm+salesforce'], readOnly: true })
      .exactOptional(),
    logo_url: z
      .url()
      .meta({
        description: 'Link to the full logo for the connector.',
        examples: [
          'https://c1.sfdcstatic.com/content/dam/web/en_us/www/images/home/logo-salesforce-m.svg',
        ],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Name of the connector.', examples: ['Salesforce'] })
      .exactOptional(),
    oauth_credentials_source: z
      .enum(['integration', 'connection'])
      .meta({
        description:
          'Location of the OAuth client credentials. For most connectors the OAuth client credentials are stored on integration and managed by the application owner. For others they are stored on connection and managed by the consumer in Vault.',
        examples: ['integration'],
        readOnly: true,
      })
      .exactOptional(),
    oauth_grant_type: z
      .enum(['authorization_code', 'client_credentials', 'password'])
      .meta({
        description:
          'OAuth grant type used by the connector. More info: https://oauth.net/2/grant-types',
        examples: ['authorization_code'],
        readOnly: true,
      })
      .exactOptional(),
    oauth_scopes: z
      .array(
        z.object({
          default_apis: z
            .array(z.string().meta({ description: 'ID of the Unified API.', examples: ['crm'] }))
            .meta({
              description:
                'List of Unified APIs that request this OAuth Scope by default. Application owners can customize the requested scopes.',
            })
            .exactOptional(),
          id: z
            .string()
            .meta({ description: 'ID of the OAuth scope.', examples: ['contacts:all'] })
            .exactOptional(),
          label: z
            .string()
            .meta({
              description: 'Label of the OAuth scope.',
              examples: ['Read/write on the Contacts resource'],
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'List of OAuth Scopes available for this connector.' })
      .exactOptional(),
    service_id: z
      .string()
      .meta({ description: 'Service provider identifier', examples: ['close'] })
      .exactOptional(),
    settings: z.array(ConnectorSettingSchema).exactOptional(),
    signup_url: z
      .url()
      .meta({
        description: "Link to the connector's signup page.",
        examples: ['https://www.salesforce.com/signup'],
      })
      .exactOptional(),
    status: ConnectorStatusSchema.exactOptional(),
    supported_events: z
      .array(ConnectorEventSchema)
      .meta({
        description: 'List of events that are supported on the connector across all Unified APIs.',
      })
      .exactOptional(),
    supported_resources: z
      .array(LinkedConnectorResourceSchema)
      .meta({ description: 'List of resources that are supported on the connector.' })
      .exactOptional(),
    tls_support: z
      .object({
        description: z
          .string()
          .meta({ description: 'Description of the TLS support' })
          .exactOptional(),
        type: z.string().exactOptional(),
      })
      .exactOptional(),
    unified_apis: z
      .array(
        z.object({
          downstream_unsupported_resources: z
            .array(ResourceIdSchema)
            .meta({ description: 'List of resources that are not supported on the downstream.' })
            .exactOptional(),
          id: UnifiedApiIdSchema.exactOptional(),
          name: z
            .string()
            .meta({ description: 'Name of the API.', examples: ['File Storage API'] })
            .exactOptional(),
          oauth_scopes: z
            .array(
              z
                .object({
                  id: z
                    .string()
                    .meta({ description: 'ID of the OAuth scope.', examples: ['contacts:all'] })
                    .exactOptional(),
                  label: z
                    .string()
                    .meta({
                      description: 'Label of the OAuth scope.',
                      examples: ['Read/write on the Contacts resource'],
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'OAuth scopes required for the connector. Add these scopes to your OAuth app.',
                  examples: [{ id: 'contacts:all', label: 'Read/write on the Contacts resource' }],
                }),
            )
            .exactOptional(),
          supported_events: z
            .array(ConnectorEventSchema)
            .meta({
              description:
                'List of events that are supported on the connector for this Unified API.',
            })
            .exactOptional(),
          supported_resources: z
            .array(LinkedConnectorResourceSchema)
            .meta({ description: 'List of resources that are supported on the connector.' })
            .exactOptional(),
        }),
      )
      .meta({ description: 'List of Unified APIs that feature this connector.' })
      .exactOptional(),
    webhook_support: WebhookSupportSchema.exactOptional(),
    website_url: z
      .url()
      .meta({
        description: "Link to the connector's website.",
        examples: ['https://www.salesforce.com'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'Connector' })

export type Connector = z.infer<typeof ConnectorSchema>

export const ConnectorResourceSchema = z
  .object({
    custom_fields_supported: z
      .boolean()
      .meta({ description: 'Indicates if custom fields are supported on this resource.' })
      .exactOptional(),
    downstream_id: z
      .string()
      .meta({
        description: "ID of the resource in the Connector's API (downstream)",
        examples: ['accounts'],
      })
      .exactOptional(),
    downstream_name: z
      .string()
      .meta({
        description: "Name of the resource in the Connector's API (downstream)",
        examples: ['Accounts'],
      })
      .exactOptional(),
    downstream_unsupported_operations: z
      .array(z.string())
      .meta({
        description: 'List of operations that are not supported on the downstream.',
        examples: [['upload']],
      })
      .exactOptional(),
    id: ResourceIdSchema.exactOptional(),
    name: z
      .string()
      .meta({ description: 'Name of the resource (plural)', examples: ['Companies'] })
      .exactOptional(),
    pagination: PaginationCoverageSchema.exactOptional(),
    pagination_supported: z
      .boolean()
      .meta({
        description:
          'Indicates if pagination (cursor and limit parameters) is supported on the list endpoint of the resource.',
      })
      .exactOptional(),
    status: ResourceStatusSchema.exactOptional(),
    supported_fields: z
      .array(SupportedPropertySchema)
      .meta({ description: 'Supported fields on the detail endpoint.' })
      .exactOptional(),
    supported_filters: z
      .array(z.string())
      .meta({
        description: 'Supported filters on the list endpoint of the resource.',
        examples: [['name', 'email']],
      })
      .exactOptional(),
    supported_list_fields: z
      .array(SupportedPropertySchema)
      .meta({ description: 'Supported fields on the list endpoint.' })
      .exactOptional(),
    supported_operations: z
      .array(z.string())
      .meta({
        description: 'List of supported operations on the resource.',
        examples: [['all', 'one', 'add', 'update', 'delete']],
      })
      .exactOptional(),
    supported_sort_by: z
      .array(z.string())
      .meta({
        description: 'Supported sorting properties on the list endpoint of the resource.',
        examples: [['updated_at', 'created_at', 'name']],
      })
      .exactOptional(),
  })
  .meta({ ref: 'ConnectorResource' })

export type ConnectorResource = z.infer<typeof ConnectorResourceSchema>

export const ConnectorsFilterSchema = z
  .strictObject({
    status: ConnectorStatusSchema.exactOptional(),
    unified_api: UnifiedApiIdSchema.exactOptional(),
  })
  .meta({ examples: [{ unified_api: 'file-storage' }] })
  .meta({ ref: 'ConnectorsFilter' })

export type ConnectorsFilter = z.infer<typeof ConnectorsFilterSchema>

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
  .meta({ ref: 'Links' })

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
  .meta({ ref: 'Meta' })

export type Meta = z.infer<typeof MetaSchema>

export const GetApiResourceCoverageResponseSchema = z
  .object({
    data: ApiResourceCoverageSchema,
    links: LinksSchema.exactOptional(),
    meta: MetaSchema.exactOptional(),
    status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
  })
  .meta({ ref: 'GetApiResourceCoverageResponse' })

export type GetApiResourceCoverageResponse = z.infer<typeof GetApiResourceCoverageResponseSchema>

export const GetApiResourceResponseSchema = z
  .object({
    data: ApiResourceSchema,
    links: LinksSchema.exactOptional(),
    meta: MetaSchema.exactOptional(),
    status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
  })
  .meta({ ref: 'GetApiResourceResponse' })

export type GetApiResourceResponse = z.infer<typeof GetApiResourceResponseSchema>

export const GetApiResponseSchema = z
  .object({
    data: ApiSchema,
    links: LinksSchema.exactOptional(),
    meta: MetaSchema.exactOptional(),
    status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
  })
  .meta({ ref: 'GetApiResponse' })

export type GetApiResponse = z.infer<typeof GetApiResponseSchema>

export const GetApisResponseSchema = z
  .object({
    data: z.array(ApiSchema),
    links: LinksSchema.exactOptional(),
    meta: MetaSchema.exactOptional(),
    status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
  })
  .meta({ ref: 'GetApisResponse' })

export type GetApisResponse = z.infer<typeof GetApisResponseSchema>

export const GetConnectorResourceResponseSchema = z
  .object({
    data: ConnectorResourceSchema,
    links: LinksSchema.exactOptional(),
    meta: MetaSchema.exactOptional(),
    status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
  })
  .meta({ ref: 'GetConnectorResourceResponse' })

export type GetConnectorResourceResponse = z.infer<typeof GetConnectorResourceResponseSchema>

export const GetConnectorResponseSchema = z
  .object({
    data: ConnectorSchema,
    links: LinksSchema.exactOptional(),
    meta: MetaSchema.exactOptional(),
    status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
  })
  .meta({ ref: 'GetConnectorResponse' })

export type GetConnectorResponse = z.infer<typeof GetConnectorResponseSchema>

export const GetConnectorsResponseSchema = z
  .object({
    data: z.array(ConnectorSchema),
    links: LinksSchema.exactOptional(),
    meta: MetaSchema.exactOptional(),
    status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
  })
  .meta({ ref: 'GetConnectorsResponse' })

export type GetConnectorsResponse = z.infer<typeof GetConnectorsResponseSchema>

export const NotFoundResponseSchema = z
  .object({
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
  .meta({ ref: 'NotFoundResponse' })

export type NotFoundResponse = z.infer<typeof NotFoundResponseSchema>

export const PaymentRequiredResponseSchema = z
  .object({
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
  .meta({ ref: 'PaymentRequiredResponse' })

export type PaymentRequiredResponse = z.infer<typeof PaymentRequiredResponseSchema>

export const TooManyRequestsResponseSchema = z
  .object({
    detail: z
      .object({ context: z.string().exactOptional(), error: z.any().exactOptional() })
      .exactOptional(),
    error: z
      .string()
      .meta({
        description:
          'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 6585)',
        examples: ['Too Many Requests'],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description: 'A human-readable message providing more details about the error.',
        examples: ['Connector Rate Limit Error'],
      })
      .exactOptional(),
    ref: z
      .string()
      .meta({
        description: 'Link to documentation of error type',
        examples: ['https://developers.apideck.com/errors#connectorratelimiterror'],
      })
      .exactOptional(),
    status_code: z
      .number()
      .meta({ description: 'HTTP status code', examples: [429] })
      .exactOptional(),
    type_name: z
      .string()
      .meta({ description: 'The type of error returned', examples: ['ConnectorRateLimitError'] })
      .exactOptional(),
  })
  .meta({ ref: 'TooManyRequestsResponse' })

export type TooManyRequestsResponse = z.infer<typeof TooManyRequestsResponseSchema>

export const UnauthorizedResponseSchema = z
  .object({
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
  .meta({ ref: 'UnauthorizedResponse' })

export type UnauthorizedResponse = z.infer<typeof UnauthorizedResponseSchema>

export const UnexpectedErrorResponseSchema = z
  .object({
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
  .meta({ ref: 'UnexpectedErrorResponse' })

export type UnexpectedErrorResponse = z.infer<typeof UnexpectedErrorResponseSchema>

export const ApisFilterParamsSchema = resolver(ApisFilterSchema)
export const ApplicationIdParamsSchema = resolver(z.string())
export const ConnectorsFilterParamsSchema = resolver(ConnectorsFilterSchema)
export const CursorParamsSchema = resolver(z.string().nullable())
export const DocIdParamsSchema = resolver(z.string())
export const IdParamsSchema = resolver(z.string())
export const LimitParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(200),
    )
    .default(20),
)
export const ResourceIdParamsSchema = resolver(z.string())
export const UnifiedApiParamsSchema = resolver(UnifiedApiIdSchema)

export const ApiKeySecurityScheme = {
  description:
    'To use API you have to sign up and get your own API key. Unify API accounts have sandbox mode and live mode API keys. \nTo change modes just use the appropriate key to get a live or test object. You can find your API keys on the unify settings of your Apideck app.\nYour Apideck application_id can also be found on the same page.\n\nAuthenticate your API requests by including your test or live secret API key in the request header. \n\n- Bearer authorization header: `Authorization: Bearer <your-apideck-api-key>`\n- Application id header: `x-apideck-app-id: <your-apideck-app-id>`\n\nYou should use the public keys on the SDKs and the secret keys to authenticate API requests.\n\n**Do not share or include your secret API keys on client side code.** Your API keys carry significant privileges. Please ensure to keep them 100% secure and be sure to not share your secret API keys in areas that are publicly accessible like GitHub.\n\nLearn how to set the Authorization header inside Postman https://learning.postman.com/docs/postman/sending-api-requests/authorization/#api-key\n\nGo to Unify to grab your API KEY https://app.apideck.com/unify/api-keys\n',
  in: 'header',
  name: 'Authorization',
  type: 'apiKey',
}

export const BadRequestResponseResponse = {
  content: { 'application/json': { schema: resolver(BadRequestResponseSchema) } },
  description: 'Bad Request',
}
export const GetApiResourceCoverageResponseResponse = {
  content: { 'application/json': { schema: resolver(GetApiResourceCoverageResponseSchema) } },
  description: 'ApiResources',
}
export const GetApiResourceResponseResponse = {
  content: { 'application/json': { schema: resolver(GetApiResourceResponseSchema) } },
  description: 'ApiResources',
}
export const GetApiResponseResponse = {
  content: { 'application/json': { schema: resolver(GetApiResponseSchema) } },
  description: 'Apis',
}
export const GetApisResponseResponse = {
  content: { 'application/json': { schema: resolver(GetApisResponseSchema) } },
  description: 'Apis',
}
export const GetConnectorDocResponseResponse = {
  content: { 'text/markdown': { schema: resolver(z.string()) } },
  description: 'Connectors',
}
export const GetConnectorResourceResponseResponse = {
  content: { 'application/json': { schema: resolver(GetConnectorResourceResponseSchema) } },
  description: 'ConnectorResources',
}
export const GetConnectorResponseResponse = {
  content: { 'application/json': { schema: resolver(GetConnectorResponseSchema) } },
  description: 'Connectors',
}
export const GetConnectorsResponseResponse = {
  content: { 'application/json': { schema: resolver(GetConnectorsResponseSchema) } },
  description: 'Connectors',
}
export const NotFoundResponseResponse = {
  content: { 'application/json': { schema: resolver(NotFoundResponseSchema) } },
  description: 'The specified resource was not found',
}
export const PaymentRequiredResponseResponse = {
  content: { 'application/json': { schema: resolver(PaymentRequiredResponseSchema) } },
  description: 'Payment Required',
}
export const TooManyRequestsResponseResponse = {
  content: { 'application/json': { schema: resolver(TooManyRequestsResponseSchema) } },
  description: 'Too Many Requests',
}
export const UnauthorizedResponseResponse = {
  content: { 'application/json': { schema: resolver(UnauthorizedResponseSchema) } },
  description: 'Unauthorized',
}
export const UnexpectedErrorResponseResponse = {
  content: { 'application/json': { schema: resolver(UnexpectedErrorResponseSchema) } },
  description: 'Unexpected error',
}
