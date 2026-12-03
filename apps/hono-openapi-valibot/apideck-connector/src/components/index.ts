import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const ResourceStatusSchema = v.pipe(
  v.pipe(
    v.picklist(['live', 'beta', 'development', 'upcoming', 'considering']),
    v.description('Status of the resource. Resources with status live or beta are callable.'),
  ),
  v.metadata({ ref: 'ResourceStatus' }),
)

export type ResourceStatus = v.InferOutput<typeof ResourceStatusSchema>

export const ApiStatusSchema = v.pipe(
  v.pipe(
    v.picklist(['live', 'beta', 'development', 'considering']),
    v.description('Status of the API. APIs with status live or beta are callable.'),
  ),
  v.metadata({ ref: 'ApiStatus' }),
)

export type ApiStatus = v.InferOutput<typeof ApiStatusSchema>

export const ApiSchema = v.pipe(
  v.partial(
    v.object({
      api_reference_url: v.pipe(
        v.string(),
        v.description('Link to the API reference of the API.'),
        v.metadata({ examples: ['https://developers.apideck.com/apis/file-storage/reference'] }),
      ),
      categories: v.pipe(
        v.array(v.string()),
        v.description('List of categories the API belongs to.'),
        v.metadata({ examples: [['files', 'file-storage', 'cloud-storage', 'object-storage']] }),
      ),
      description: v.pipe(
        v.nullable(v.string()),
        v.description('Description of the API.'),
        v.metadata({ examples: ['Manage API keys, access tokens, OAuth flows and integrations.'] }),
      ),
      events: v.pipe(
        v.array(v.string()),
        v.description('List of event types this API supports.'),
        v.metadata({ examples: [['crm.contact.updated', 'accounting.invoice.created']] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('ID of the API.'),
        v.metadata({ examples: ['file-storage'], readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Name of the API.'),
        v.metadata({ examples: ['File Storage API'] }),
      ),
      postman_collection_id: v.pipe(
        v.nullable(v.string()),
        v.description('ID of the Postman collection of the API.'),
        v.metadata({ examples: ['1311564-00e7266b-a3d6-4f40-b172-baaa66a3ed6f'] }),
      ),
      resources: v.pipe(
        v.array(
          v.partial(
            v.object({
              excluded_from_coverage: v.pipe(
                v.boolean(),
                v.description('Exclude from mapping coverage'),
                v.metadata({ examples: [false] }),
              ),
              id: v.pipe(
                v.string(),
                v.description('ID of the resource, typically a lowercased version of its name.'),
                v.metadata({ examples: ['companies'] }),
              ),
              name: v.pipe(
                v.string(),
                v.description('Name of the resource (plural)'),
                v.metadata({ examples: ['Companies'] }),
              ),
              status: ResourceStatusSchema,
            }),
          ),
        ),
        v.description('List of resources supported in this API.'),
      ),
      spec_url: v.pipe(
        v.string(),
        v.description('Link to the latest OpenAPI specification of the API.'),
        v.metadata({ examples: ['https://specs.apideck.com/file-storage.yml'] }),
      ),
      status: ApiStatusSchema,
      type: v.pipe(
        v.picklist(['platform', 'unified']),
        v.description(
          'Indicates whether the API is a Unified API. If unified_api is false, the API is a Platform API.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'Api' }),
)

export type Api = v.InferOutput<typeof ApiSchema>

export const ResourceIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('ID of the resource, typically a lowercased version of name.'),
    v.metadata({ examples: ['companies'] }),
  ),
  v.metadata({ ref: 'ResourceId' }),
)

export type ResourceId = v.InferOutput<typeof ResourceIdSchema>

export const UnifiedPropertySchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('Name of the property in our Unified API.'),
    v.metadata({ examples: ['owner_id'] }),
  ),
  v.metadata({ ref: 'UnifiedProperty' }),
)

export type UnifiedProperty = v.InferOutput<typeof UnifiedPropertySchema>

export const ApiResourceSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('ID of the resource, typically a lowercased version of name.'),
        v.metadata({ examples: ['companies'] }),
      ),
      linked_resources: v.pipe(
        v.array(
          v.partial(v.object({ id: ResourceIdSchema, unified_property: UnifiedPropertySchema })),
        ),
        v.description('List of linked resources.'),
      ),
      name: v.pipe(
        v.string(),
        v.description('Name of the resource (plural)'),
        v.metadata({ examples: ['Companies'] }),
      ),
      schema: v.pipe(
        v.object({}),
        v.description('JSON Schema of the resource in our Unified API'),
        v.metadata({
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
        }),
      ),
      status: ResourceStatusSchema,
    }),
  ),
  v.metadata({ ref: 'ApiResource' }),
)

export type ApiResource = v.InferOutput<typeof ApiResourceSchema>

export const PaginationCoverageSchema = v.pipe(
  v.partial(
    v.object({
      limit_support: v.pipe(
        v.boolean(),
        v.description(
          'Indicates whether the connector supports changing the page size by using the limit parameter.',
        ),
      ),
      mode: v.pipe(
        v.picklist(['native', 'virtual']),
        v.description(
          'How pagination is implemented on this connector. Native mode means Apideck is using the pagination parameters of the connector. With virtual pagination, the connector does not support pagination, but Apideck emulates it.',
        ),
        v.metadata({ examples: ['native'] }),
      ),
      paging_support: v.pipe(
        v.boolean(),
        v.description(
          'Indicates whether the connector supports paging through results using the cursor parameter.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'PaginationCoverage' }),
)

export type PaginationCoverage = v.InferOutput<typeof PaginationCoverageSchema>

type SupportedPropertyType = {
  child_properties?: { unified_property?: SupportedPropertyType | undefined }[] | undefined
  unified_property?: v.InferOutput<typeof UnifiedPropertySchema> | undefined
}

export const SupportedPropertySchema: v.GenericSchema<SupportedPropertyType> = v.pipe(
  v.partial(
    v.object({
      child_properties: v.pipe(
        v.array(v.partial(v.object({ unified_property: v.lazy(() => SupportedPropertySchema) }))),
        v.description('List of child properties of the unified property.'),
      ),
      unified_property: UnifiedPropertySchema,
    }),
  ),
  v.metadata({ ref: 'SupportedProperty' }),
)

export type SupportedProperty = v.InferOutput<typeof SupportedPropertySchema>

export const ApiResourceCoverageSchema = v.pipe(
  v.partial(
    v.object({
      coverage: v.array(
        v.partial(
          v.object({
            downstream_id: v.pipe(
              v.string(),
              v.description("ID of the resource in the Connector's API (downstream)"),
              v.metadata({ examples: ['accounts'] }),
            ),
            downstream_name: v.pipe(
              v.string(),
              v.description("Name of the resource in the Connector's API (downstream)"),
              v.metadata({ examples: ['Accounts'] }),
            ),
            pagination: PaginationCoverageSchema,
            pagination_supported: v.pipe(
              v.boolean(),
              v.description(
                'Indicates if pagination (cursor and limit parameters) is supported on the list endpoint of the resource.',
              ),
            ),
            supported_fields: v.pipe(
              v.array(SupportedPropertySchema),
              v.description('Supported fields on the detail endpoint.'),
            ),
            supported_filters: v.pipe(
              v.array(v.string()),
              v.description('Supported filters on the list endpoint of the resource.'),
              v.metadata({ examples: [['name', 'email']] }),
            ),
            supported_list_fields: v.pipe(
              v.array(SupportedPropertySchema),
              v.description('Supported fields on the list endpoint.'),
            ),
            supported_operations: v.pipe(
              v.array(v.string()),
              v.description('List of supported operations on the resource.'),
              v.metadata({ examples: [['all', 'one', 'add', 'update', 'delete']] }),
            ),
            supported_sort_by: v.pipe(
              v.array(v.string()),
              v.description('Supported sorting properties on the list endpoint of the resource.'),
              v.metadata({ examples: [['updated_at', 'created_at', 'name']] }),
            ),
          }),
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description('ID of the resource, typically a lowercased version of name.'),
        v.metadata({ examples: ['companies'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Name of the resource (plural)'),
        v.metadata({ examples: ['Companies'] }),
      ),
      status: ResourceStatusSchema,
    }),
  ),
  v.metadata({ ref: 'ApiResourceCoverage' }),
)

export type ApiResourceCoverage = v.InferOutput<typeof ApiResourceCoverageSchema>

export const ApisFilterSchema = v.pipe(
  v.pipe(
    v.partial(v.strictObject({ status: ApiStatusSchema })),
    v.metadata({ examples: [{ status: 'beta' }] }),
  ),
  v.metadata({ ref: 'ApisFilter' }),
)

export type ApisFilter = v.InferOutput<typeof ApisFilterSchema>

export const BadRequestResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'BadRequestResponse' }),
)

export type BadRequestResponse = v.InferOutput<typeof BadRequestResponseSchema>

export const IdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('A unique identifier for an object.'),
    v.metadata({ examples: ['12345'], readOnly: true }),
  ),
  v.metadata({ ref: 'Id' }),
)

export type Id = v.InferOutput<typeof IdSchema>

export const ConnectorDocSchema = v.pipe(
  v.partial(
    v.object({
      audience: v.pipe(
        v.picklist(['application_owner', 'consumer']),
        v.description('Audience for the doc.'),
      ),
      format: v.pipe(v.literal('markdown'), v.description('Format of the doc.')),
      id: IdSchema,
      name: v.pipe(
        v.string(),
        v.description('Name of the doc.'),
        v.metadata({ examples: ['connection'] }),
      ),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('Link to fetch the content of the doc.'),
        v.metadata({
          examples: [
            'https://unify.apideck.com/connector/connectors/workday/docs/consumer+connection',
          ],
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'ConnectorDoc' }),
)

export type ConnectorDoc = v.InferOutput<typeof ConnectorDocSchema>

export const ConnectorSettingSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.string(), v.metadata({ examples: ['pipeline_id'] })),
      label: v.pipe(v.string(), v.metadata({ examples: ['Pipeline'] })),
      type: v.pipe(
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
          'password',
        ]),
        v.metadata({ examples: ['select'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'ConnectorSetting' }),
)

export type ConnectorSetting = v.InferOutput<typeof ConnectorSettingSchema>

export const ConnectorStatusSchema = v.pipe(
  v.pipe(
    v.picklist(['live', 'beta', 'development', 'considering']),
    v.description('Status of the connector. Connectors with status live or beta are callable.'),
  ),
  v.metadata({ ref: 'ConnectorStatus' }),
)

export type ConnectorStatus = v.InferOutput<typeof ConnectorStatusSchema>

export const ConnectorEventSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        downstream_event_type: v.pipe(
          v.string(),
          v.description('Downstream event type'),
          v.metadata({ examples: ['person_created'] }),
        ),
        entity_type: v.pipe(
          v.string(),
          v.description('Unify entity type'),
          v.metadata({ examples: ['employee'] }),
        ),
        event_source: v.pipe(
          v.picklist(['native', 'virtual']),
          v.description('Unify event source'),
          v.metadata({ examples: ['native'] }),
        ),
        event_type: v.pipe(
          v.string(),
          v.description('Unify event type'),
          v.metadata({ examples: ['employee.created'] }),
        ),
        resources: v.array(ResourceIdSchema),
      }),
    ),
    v.description(
      'Unify event that is supported on the connector. Events are delivered via Webhooks.',
    ),
  ),
  v.metadata({ ref: 'ConnectorEvent' }),
)

export type ConnectorEvent = v.InferOutput<typeof ConnectorEventSchema>

export const LinkedConnectorResourceSchema = v.pipe(
  v.partial(
    v.object({
      downstream_id: v.pipe(
        v.string(),
        v.description("ID of the resource in the Connector's API (downstream)"),
        v.metadata({ examples: ['accounts'] }),
      ),
      downstream_name: v.pipe(
        v.string(),
        v.description("Name of the resource in the Connector's API (downstream)"),
        v.metadata({ examples: ['Accounts'] }),
      ),
      id: ResourceIdSchema,
      name: v.pipe(
        v.string(),
        v.description('Name of the resource (plural)'),
        v.metadata({ examples: ['Companies'] }),
      ),
      status: ResourceStatusSchema,
    }),
  ),
  v.metadata({ ref: 'LinkedConnectorResource' }),
)

export type LinkedConnectorResource = v.InferOutput<typeof LinkedConnectorResourceSchema>

export const UnifiedApiIdSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'UnifiedApiId' }),
)

export type UnifiedApiId = v.InferOutput<typeof UnifiedApiIdSchema>

export const WebhookSupportSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        managed_via: v.pipe(
          v.picklist(['manual', 'api']),
          v.description('How the subscription is managed in the downstream.'),
          v.metadata({ examples: ['api'] }),
        ),
        mode: v.pipe(
          v.picklist(['native', 'virtual', 'none']),
          v.description('Mode of the webhook support.'),
          v.metadata({ examples: ['native'] }),
        ),
        subscription_level: v.pipe(
          v.picklist(['connection', 'integration']),
          v.description('Received events are scoped to connection or across integration.'),
          v.metadata({ examples: ['integration'] }),
        ),
        virtual_webhooks: v.pipe(
          v.strictObject({
            request_rate: v.pipe(
              v.strictObject({
                rate: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The number of requests per window unit.'),
                ),
                size: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Size of request window.'),
                ),
                unit: v.pipe(
                  v.picklist(['second', 'minute', 'hour', 'day']),
                  v.description('The window unit for the rate.'),
                ),
              }),
              v.description('The rate at which requests for resources will be made to downstream.'),
            ),
            resources: v.optional(
              v.pipe(
                v.object({}),
                v.description('The resources that will be requested from downstream.'),
              ),
            ),
          }),
          v.description('Virtual webhook config for the connector.'),
        ),
      }),
    ),
    v.description(
      'How webhooks are supported for the connector. Sometimes the connector natively supports webhooks, other times Apideck virtualizes them based on polling.',
    ),
  ),
  v.metadata({ ref: 'WebhookSupport' }),
)

export type WebhookSupport = v.InferOutput<typeof WebhookSupportSchema>

export const ConnectorSchema = v.pipe(
  v.partial(
    v.object({
      auth_only: v.pipe(
        v.boolean(),
        v.description(
          'Indicates whether a connector only supports authentication. In this case the connector is not mapped to a Unified API, but can be used with the Proxy API',
        ),
        v.metadata({ examples: [true], readOnly: true }),
      ),
      auth_type: v.pipe(
        v.picklist(['oauth2', 'apiKey', 'basic', 'custom', 'none']),
        v.description('Type of authorization used by the connector'),
        v.metadata({ examples: ['oauth2'], readOnly: true }),
      ),
      blind_mapped: v.pipe(
        v.boolean(),
        v.description(
          'Set to `true` when connector was implemented from downstream docs only and without API access. This state indicates that integration will require Apideck support, and access to downstream API to validate mapping quality.',
        ),
        v.metadata({ examples: [true], readOnly: true }),
      ),
      configurable_resources: v.pipe(
        v.array(ResourceIdSchema),
        v.description('List of resources that have settings that can be configured.'),
        v.metadata({ examples: [['leads', 'companies']] }),
      ),
      custom_scopes: v.pipe(
        v.boolean(),
        v.description('Set to `true` when connector allows the definition of custom scopes.'),
        v.metadata({ examples: [true], readOnly: true }),
      ),
      description: v.pipe(
        v.nullable(v.string()),
        v.description('A description of the object.'),
        v.metadata({ examples: ['A description'] }),
      ),
      docs: v.array(ConnectorDocSchema),
      free_trial_available: v.pipe(
        v.boolean(),
        v.description(
          'Set to `true` when the connector offers a free trial. Use `signup_url` to sign up for a free trial',
        ),
      ),
      has_sandbox_credentials: v.pipe(
        v.boolean(),
        v.description('Indicates whether Apideck Sandbox OAuth credentials are available.'),
        v.metadata({ examples: [true] }),
      ),
      icon_url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('Link to a small square icon for the connector.'),
        v.metadata({
          examples: [
            'https://res.cloudinary.com/apideck/image/upload/v1529456047/catalog/salesforce/icon128x128.png',
          ],
        }),
      ),
      id: v.pipe(
        v.string(),
        v.description('ID of the connector.'),
        v.metadata({ examples: ['crm+salesforce'], readOnly: true }),
      ),
      logo_url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('Link to the full logo for the connector.'),
        v.metadata({
          examples: [
            'https://c1.sfdcstatic.com/content/dam/web/en_us/www/images/home/logo-salesforce-m.svg',
          ],
        }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Name of the connector.'),
        v.metadata({ examples: ['Salesforce'] }),
      ),
      oauth_credentials_source: v.pipe(
        v.picklist(['integration', 'connection']),
        v.description(
          'Location of the OAuth client credentials. For most connectors the OAuth client credentials are stored on integration and managed by the application owner. For others they are stored on connection and managed by the consumer in Vault.',
        ),
        v.metadata({ examples: ['integration'], readOnly: true }),
      ),
      oauth_grant_type: v.pipe(
        v.picklist(['authorization_code', 'client_credentials', 'password']),
        v.description(
          'OAuth grant type used by the connector. More info: https://oauth.net/2/grant-types',
        ),
        v.metadata({ examples: ['authorization_code'], readOnly: true }),
      ),
      oauth_scopes: v.pipe(
        v.array(
          v.partial(
            v.object({
              default_apis: v.pipe(
                v.array(
                  v.pipe(
                    v.string(),
                    v.description('ID of the Unified API.'),
                    v.metadata({ examples: ['crm'] }),
                  ),
                ),
                v.description(
                  'List of Unified APIs that request this OAuth Scope by default. Application owners can customize the requested scopes.',
                ),
              ),
              id: v.pipe(
                v.string(),
                v.description('ID of the OAuth scope.'),
                v.metadata({ examples: ['contacts:all'] }),
              ),
              label: v.pipe(
                v.string(),
                v.description('Label of the OAuth scope.'),
                v.metadata({ examples: ['Read/write on the Contacts resource'] }),
              ),
            }),
          ),
        ),
        v.description('List of OAuth Scopes available for this connector.'),
      ),
      service_id: v.pipe(
        v.string(),
        v.description('Service provider identifier'),
        v.metadata({ examples: ['close'] }),
      ),
      settings: v.array(ConnectorSettingSchema),
      signup_url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description("Link to the connector's signup page."),
        v.metadata({ examples: ['https://www.salesforce.com/signup'] }),
      ),
      status: ConnectorStatusSchema,
      supported_events: v.pipe(
        v.array(ConnectorEventSchema),
        v.description(
          'List of events that are supported on the connector across all Unified APIs.',
        ),
      ),
      supported_resources: v.pipe(
        v.array(LinkedConnectorResourceSchema),
        v.description('List of resources that are supported on the connector.'),
      ),
      tls_support: v.partial(
        v.object({
          description: v.pipe(v.string(), v.description('Description of the TLS support')),
          type: v.string(),
        }),
      ),
      unified_apis: v.pipe(
        v.array(
          v.partial(
            v.object({
              downstream_unsupported_resources: v.pipe(
                v.array(ResourceIdSchema),
                v.description('List of resources that are not supported on the downstream.'),
              ),
              id: UnifiedApiIdSchema,
              name: v.pipe(
                v.string(),
                v.description('Name of the API.'),
                v.metadata({ examples: ['File Storage API'] }),
              ),
              oauth_scopes: v.array(
                v.pipe(
                  v.partial(
                    v.object({
                      id: v.pipe(
                        v.string(),
                        v.description('ID of the OAuth scope.'),
                        v.metadata({ examples: ['contacts:all'] }),
                      ),
                      label: v.pipe(
                        v.string(),
                        v.description('Label of the OAuth scope.'),
                        v.metadata({ examples: ['Read/write on the Contacts resource'] }),
                      ),
                    }),
                  ),
                  v.description(
                    'OAuth scopes required for the connector. Add these scopes to your OAuth app.',
                  ),
                  v.metadata({
                    examples: [
                      { id: 'contacts:all', label: 'Read/write on the Contacts resource' },
                    ],
                  }),
                ),
              ),
              supported_events: v.pipe(
                v.array(ConnectorEventSchema),
                v.description(
                  'List of events that are supported on the connector for this Unified API.',
                ),
              ),
              supported_resources: v.pipe(
                v.array(LinkedConnectorResourceSchema),
                v.description('List of resources that are supported on the connector.'),
              ),
            }),
          ),
        ),
        v.description('List of Unified APIs that feature this connector.'),
      ),
      webhook_support: WebhookSupportSchema,
      website_url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description("Link to the connector's website."),
        v.metadata({ examples: ['https://www.salesforce.com'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'Connector' }),
)

export type Connector = v.InferOutput<typeof ConnectorSchema>

export const ConnectorResourceSchema = v.pipe(
  v.partial(
    v.object({
      custom_fields_supported: v.pipe(
        v.boolean(),
        v.description('Indicates if custom fields are supported on this resource.'),
      ),
      downstream_id: v.pipe(
        v.string(),
        v.description("ID of the resource in the Connector's API (downstream)"),
        v.metadata({ examples: ['accounts'] }),
      ),
      downstream_name: v.pipe(
        v.string(),
        v.description("Name of the resource in the Connector's API (downstream)"),
        v.metadata({ examples: ['Accounts'] }),
      ),
      downstream_unsupported_operations: v.pipe(
        v.array(v.string()),
        v.description('List of operations that are not supported on the downstream.'),
        v.metadata({ examples: [['upload']] }),
      ),
      id: ResourceIdSchema,
      name: v.pipe(
        v.string(),
        v.description('Name of the resource (plural)'),
        v.metadata({ examples: ['Companies'] }),
      ),
      pagination: PaginationCoverageSchema,
      pagination_supported: v.pipe(
        v.boolean(),
        v.description(
          'Indicates if pagination (cursor and limit parameters) is supported on the list endpoint of the resource.',
        ),
      ),
      status: ResourceStatusSchema,
      supported_fields: v.pipe(
        v.array(SupportedPropertySchema),
        v.description('Supported fields on the detail endpoint.'),
      ),
      supported_filters: v.pipe(
        v.array(v.string()),
        v.description('Supported filters on the list endpoint of the resource.'),
        v.metadata({ examples: [['name', 'email']] }),
      ),
      supported_list_fields: v.pipe(
        v.array(SupportedPropertySchema),
        v.description('Supported fields on the list endpoint.'),
      ),
      supported_operations: v.pipe(
        v.array(v.string()),
        v.description('List of supported operations on the resource.'),
        v.metadata({ examples: [['all', 'one', 'add', 'update', 'delete']] }),
      ),
      supported_sort_by: v.pipe(
        v.array(v.string()),
        v.description('Supported sorting properties on the list endpoint of the resource.'),
        v.metadata({ examples: [['updated_at', 'created_at', 'name']] }),
      ),
    }),
  ),
  v.metadata({ ref: 'ConnectorResource' }),
)

export type ConnectorResource = v.InferOutput<typeof ConnectorResourceSchema>

export const ConnectorsFilterSchema = v.pipe(
  v.pipe(
    v.partial(v.strictObject({ status: ConnectorStatusSchema, unified_api: UnifiedApiIdSchema })),
    v.metadata({ examples: [{ unified_api: 'file-storage' }] }),
  ),
  v.metadata({ ref: 'ConnectorsFilter' }),
)

export type ConnectorsFilter = v.InferOutput<typeof ConnectorsFilterSchema>

export const LinksSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Links' }),
)

export type Links = v.InferOutput<typeof LinksSchema>

export const MetaSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Meta' }),
)

export type Meta = v.InferOutput<typeof MetaSchema>

export const GetApiResourceCoverageResponseSchema = v.pipe(
  v.object({
    data: ApiResourceCoverageSchema,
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
  }),
  v.metadata({ ref: 'GetApiResourceCoverageResponse' }),
)

export type GetApiResourceCoverageResponse = v.InferOutput<
  typeof GetApiResourceCoverageResponseSchema
>

export const GetApiResourceResponseSchema = v.pipe(
  v.object({
    data: ApiResourceSchema,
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
  }),
  v.metadata({ ref: 'GetApiResourceResponse' }),
)

export type GetApiResourceResponse = v.InferOutput<typeof GetApiResourceResponseSchema>

export const GetApiResponseSchema = v.pipe(
  v.object({
    data: ApiSchema,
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
  }),
  v.metadata({ ref: 'GetApiResponse' }),
)

export type GetApiResponse = v.InferOutput<typeof GetApiResponseSchema>

export const GetApisResponseSchema = v.pipe(
  v.object({
    data: v.array(ApiSchema),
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
  }),
  v.metadata({ ref: 'GetApisResponse' }),
)

export type GetApisResponse = v.InferOutput<typeof GetApisResponseSchema>

export const GetConnectorResourceResponseSchema = v.pipe(
  v.object({
    data: ConnectorResourceSchema,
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
  }),
  v.metadata({ ref: 'GetConnectorResourceResponse' }),
)

export type GetConnectorResourceResponse = v.InferOutput<typeof GetConnectorResourceResponseSchema>

export const GetConnectorResponseSchema = v.pipe(
  v.object({
    data: ConnectorSchema,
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
  }),
  v.metadata({ ref: 'GetConnectorResponse' }),
)

export type GetConnectorResponse = v.InferOutput<typeof GetConnectorResponseSchema>

export const GetConnectorsResponseSchema = v.pipe(
  v.object({
    data: v.array(ConnectorSchema),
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
  }),
  v.metadata({ ref: 'GetConnectorsResponse' }),
)

export type GetConnectorsResponse = v.InferOutput<typeof GetConnectorsResponseSchema>

export const NotFoundResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'NotFoundResponse' }),
)

export type NotFoundResponse = v.InferOutput<typeof NotFoundResponseSchema>

export const PaymentRequiredResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PaymentRequiredResponse' }),
)

export type PaymentRequiredResponse = v.InferOutput<typeof PaymentRequiredResponseSchema>

export const TooManyRequestsResponseSchema = v.pipe(
  v.partial(
    v.object({
      detail: v.partial(v.object({ context: v.string(), error: v.any() })),
      error: v.pipe(
        v.string(),
        v.description(
          'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 6585)',
        ),
        v.metadata({ examples: ['Too Many Requests'] }),
      ),
      message: v.pipe(
        v.string(),
        v.description('A human-readable message providing more details about the error.'),
        v.metadata({ examples: ['Connector Rate Limit Error'] }),
      ),
      ref: v.pipe(
        v.string(),
        v.description('Link to documentation of error type'),
        v.metadata({ examples: ['https://developers.apideck.com/errors#connectorratelimiterror'] }),
      ),
      status_code: v.pipe(
        v.number(),
        v.description('HTTP status code'),
        v.metadata({ examples: [429] }),
      ),
      type_name: v.pipe(
        v.string(),
        v.description('The type of error returned'),
        v.metadata({ examples: ['ConnectorRateLimitError'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'TooManyRequestsResponse' }),
)

export type TooManyRequestsResponse = v.InferOutput<typeof TooManyRequestsResponseSchema>

export const UnauthorizedResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'UnauthorizedResponse' }),
)

export type UnauthorizedResponse = v.InferOutput<typeof UnauthorizedResponseSchema>

export const UnexpectedErrorResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'UnexpectedErrorResponse' }),
)

export type UnexpectedErrorResponse = v.InferOutput<typeof UnexpectedErrorResponseSchema>

export const ApisFilterParamsSchema = resolver(ApisFilterSchema)
export const ApplicationIdParamsSchema = resolver(v.string())
export const ConnectorsFilterParamsSchema = resolver(ConnectorsFilterSchema)
export const CursorParamsSchema = resolver(v.nullable(v.string()))
export const DocIdParamsSchema = resolver(v.string())
export const IdParamsSchema = resolver(v.string())
export const LimitParamsSchema = resolver(
  v.pipe(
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
)
export const ResourceIdParamsSchema = resolver(v.string())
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
  content: { 'text/markdown': { schema: resolver(v.string()) } },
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
