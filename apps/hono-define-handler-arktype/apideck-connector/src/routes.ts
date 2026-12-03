import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const ResourceStatusSchema = type(
  "'live' | 'beta' | 'development' | 'upcoming' | 'considering'",
).describe('Status of the resource. Resources with status live or beta are callable.')

export type ResourceStatus = typeof ResourceStatusSchema.infer

export const ApiStatusSchema = type("'live' | 'beta' | 'development' | 'considering'").describe(
  'Status of the API. APIs with status live or beta are callable.',
)

export type ApiStatus = typeof ApiStatusSchema.infer

export const ApiSchema = type({
  'api_reference_url?': type('string').describe('Link to the API reference of the API.'),
  'categories?': type('string[]').describe('List of categories the API belongs to.'),
  'description?': type('string | null').describe('Description of the API.'),
  'events?': type('string[]').describe('List of event types this API supports.'),
  'id?': type('string').describe('ID of the API.'),
  'name?': type('string').describe('Name of the API.'),
  'postman_collection_id?': type('string | null').describe(
    'ID of the Postman collection of the API.',
  ),
  'resources?': type(
    type({
      'excluded_from_coverage?': type('boolean').describe('Exclude from mapping coverage'),
      'id?': type('string').describe(
        'ID of the resource, typically a lowercased version of its name.',
      ),
      'name?': type('string').describe('Name of the resource (plural)'),
      'status?': ResourceStatusSchema,
    }),
  )
    .array()
    .describe('List of resources supported in this API.'),
  'spec_url?': type('string').describe('Link to the latest OpenAPI specification of the API.'),
  'status?': ApiStatusSchema,
  'type?': type("'platform' | 'unified'").describe(
    'Indicates whether the API is a Unified API. If unified_api is false, the API is a Platform API.',
  ),
})

export type Api = typeof ApiSchema.infer

export const ResourceIdSchema = type('string').describe(
  'ID of the resource, typically a lowercased version of name.',
)

export type ResourceId = typeof ResourceIdSchema.infer

export const UnifiedPropertySchema = type('string').describe(
  'Name of the property in our Unified API.',
)

export type UnifiedProperty = typeof UnifiedPropertySchema.infer

export const ApiResourceSchema = type({
  'id?': type('string').describe('ID of the resource, typically a lowercased version of name.'),
  'linked_resources?': type(
    type({ 'id?': ResourceIdSchema, 'unified_property?': UnifiedPropertySchema }),
  )
    .array()
    .describe('List of linked resources.'),
  'name?': type('string').describe('Name of the resource (plural)'),
  'schema?': type({}).describe('JSON Schema of the resource in our Unified API'),
  'status?': ResourceStatusSchema,
})

export type ApiResource = typeof ApiResourceSchema.infer

export const PaginationCoverageSchema = type({
  'limit_support?': type('boolean').describe(
    'Indicates whether the connector supports changing the page size by using the limit parameter.',
  ),
  'mode?': type("'native' | 'virtual'").describe(
    'How pagination is implemented on this connector. Native mode means Apideck is using the pagination parameters of the connector. With virtual pagination, the connector does not support pagination, but Apideck emulates it.',
  ),
  'paging_support?': type('boolean').describe(
    'Indicates whether the connector supports paging through results using the cursor parameter.',
  ),
})

export type PaginationCoverage = typeof PaginationCoverageSchema.infer

export const SupportedPropertySchema = scope({
  UnifiedPropertySchema: UnifiedPropertySchema,
  SupportedPropertySchema: {
    'child_properties?': [
      [{ 'unified_property?': 'SupportedPropertySchema' }, '[]'],
      '@',
      'List of child properties of the unified property.',
    ],
    'unified_property?': 'UnifiedPropertySchema',
  },
}).export().SupportedPropertySchema

export type SupportedProperty = typeof SupportedPropertySchema.infer

export const ApiResourceCoverageSchema = type({
  'coverage?': type(
    type({
      'downstream_id?': type('string').describe(
        "ID of the resource in the Connector's API (downstream)",
      ),
      'downstream_name?': type('string').describe(
        "Name of the resource in the Connector's API (downstream)",
      ),
      'pagination?': PaginationCoverageSchema,
      'pagination_supported?': type('boolean').describe(
        'Indicates if pagination (cursor and limit parameters) is supported on the list endpoint of the resource.',
      ),
      'supported_fields?': type(SupportedPropertySchema)
        .array()
        .describe('Supported fields on the detail endpoint.'),
      'supported_filters?': type('string[]').describe(
        'Supported filters on the list endpoint of the resource.',
      ),
      'supported_list_fields?': type(SupportedPropertySchema)
        .array()
        .describe('Supported fields on the list endpoint.'),
      'supported_operations?': type('string[]').describe(
        'List of supported operations on the resource.',
      ),
      'supported_sort_by?': type('string[]').describe(
        'Supported sorting properties on the list endpoint of the resource.',
      ),
    }),
  ).array(),
  'id?': type('string').describe('ID of the resource, typically a lowercased version of name.'),
  'name?': type('string').describe('Name of the resource (plural)'),
  'status?': ResourceStatusSchema,
})

export type ApiResourceCoverage = typeof ApiResourceCoverageSchema.infer

export const ApisFilterSchema = type({ 'status?': ApiStatusSchema, '+': 'reject' })

export type ApisFilter = typeof ApisFilterSchema.infer

export const BadRequestResponseSchema = type({
  'detail?': type('string')
    .or(type({}))
    .describe(
      'Contains parameter or domain specific information related to the error and why it occurred.',
    ),
  'error?': type('string').describe(
    'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
  ),
  'message?': type('string').describe(
    'A human-readable message providing more details about the error.',
  ),
  'ref?': type('string').describe('Link to documentation of error type'),
  'status_code?': type('number').describe('HTTP status code'),
  'type_name?': type('string').describe('The type of error returned'),
})

export type BadRequestResponse = typeof BadRequestResponseSchema.infer

export const IdSchema = type('string').describe('A unique identifier for an object.')

export type Id = typeof IdSchema.infer

export const ConnectorDocSchema = type({
  'audience?': type("'application_owner' | 'consumer'").describe('Audience for the doc.'),
  'format?': type("'markdown'").describe('Format of the doc.'),
  'id?': IdSchema,
  'name?': type('string').describe('Name of the doc.'),
  'url?': type('string.url').describe('Link to fetch the content of the doc.'),
})

export type ConnectorDoc = typeof ConnectorDocSchema.infer

export const ConnectorSettingSchema = type({
  'id?': 'string',
  'label?': 'string',
  'type?':
    "'text' | 'checkbox' | 'tel' | 'email' | 'url' | 'textarea' | 'select' | 'filtered-select' | 'multi-select' | 'datetime' | 'date' | 'time' | 'number' | 'password'",
})

export type ConnectorSetting = typeof ConnectorSettingSchema.infer

export const ConnectorStatusSchema = type(
  "'live' | 'beta' | 'development' | 'considering'",
).describe('Status of the connector. Connectors with status live or beta are callable.')

export type ConnectorStatus = typeof ConnectorStatusSchema.infer

export const ConnectorEventSchema = type({
  'downstream_event_type?': type('string').describe('Downstream event type'),
  'entity_type?': type('string').describe('Unify entity type'),
  'event_source?': type("'native' | 'virtual'").describe('Unify event source'),
  'event_type?': type('string').describe('Unify event type'),
  'resources?': type(ResourceIdSchema).array(),
}).describe('Unify event that is supported on the connector. Events are delivered via Webhooks.')

export type ConnectorEvent = typeof ConnectorEventSchema.infer

export const LinkedConnectorResourceSchema = type({
  'downstream_id?': type('string').describe(
    "ID of the resource in the Connector's API (downstream)",
  ),
  'downstream_name?': type('string').describe(
    "Name of the resource in the Connector's API (downstream)",
  ),
  'id?': ResourceIdSchema,
  'name?': type('string').describe('Name of the resource (plural)'),
  'status?': ResourceStatusSchema,
})

export type LinkedConnectorResource = typeof LinkedConnectorResourceSchema.infer

export const UnifiedApiIdSchema = type
  .enumerated(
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
  )
  .describe('Name of Apideck Unified API')

export type UnifiedApiId = typeof UnifiedApiIdSchema.infer

export const WebhookSupportSchema = type({
  'managed_via?': type("'manual' | 'api'").describe(
    'How the subscription is managed in the downstream.',
  ),
  'mode?': type("'native' | 'virtual' | 'none'").describe('Mode of the webhook support.'),
  'subscription_level?': type("'connection' | 'integration'").describe(
    'Received events are scoped to connection or across integration.',
  ),
  'virtual_webhooks?': type({
    request_rate: type({
      rate: type('number.integer').describe('The number of requests per window unit.'),
      size: type('number.integer').describe('Size of request window.'),
      unit: type("'second' | 'minute' | 'hour' | 'day'").describe('The window unit for the rate.'),
      '+': 'reject',
    }).describe('The rate at which requests for resources will be made to downstream.'),
    'resources?': type({}).describe('The resources that will be requested from downstream.'),
    '+': 'reject',
  }).describe('Virtual webhook config for the connector.'),
}).describe(
  'How webhooks are supported for the connector. Sometimes the connector natively supports webhooks, other times Apideck virtualizes them based on polling.',
)

export type WebhookSupport = typeof WebhookSupportSchema.infer

export const ConnectorSchema = type({
  'auth_only?': type('boolean').describe(
    'Indicates whether a connector only supports authentication. In this case the connector is not mapped to a Unified API, but can be used with the Proxy API',
  ),
  'auth_type?': type("'oauth2' | 'apiKey' | 'basic' | 'custom' | 'none'").describe(
    'Type of authorization used by the connector',
  ),
  'blind_mapped?': type('boolean').describe(
    'Set to `true` when connector was implemented from downstream docs only and without API access. This state indicates that integration will require Apideck support, and access to downstream API to validate mapping quality.',
  ),
  'configurable_resources?': type(ResourceIdSchema)
    .array()
    .describe('List of resources that have settings that can be configured.'),
  'custom_scopes?': type('boolean').describe(
    'Set to `true` when connector allows the definition of custom scopes.',
  ),
  'description?': type('string | null').describe('A description of the object.'),
  'docs?': type(ConnectorDocSchema).array(),
  'free_trial_available?': type('boolean').describe(
    'Set to `true` when the connector offers a free trial. Use `signup_url` to sign up for a free trial',
  ),
  'has_sandbox_credentials?': type('boolean').describe(
    'Indicates whether Apideck Sandbox OAuth credentials are available.',
  ),
  'icon_url?': type('string.url').describe('Link to a small square icon for the connector.'),
  'id?': type('string').describe('ID of the connector.'),
  'logo_url?': type('string.url').describe('Link to the full logo for the connector.'),
  'name?': type('string').describe('Name of the connector.'),
  'oauth_credentials_source?': type("'integration' | 'connection'").describe(
    'Location of the OAuth client credentials. For most connectors the OAuth client credentials are stored on integration and managed by the application owner. For others they are stored on connection and managed by the consumer in Vault.',
  ),
  'oauth_grant_type?': type("'authorization_code' | 'client_credentials' | 'password'").describe(
    'OAuth grant type used by the connector. More info: https://oauth.net/2/grant-types',
  ),
  'oauth_scopes?': type(
    type({
      'default_apis?': type(type('string').describe('ID of the Unified API.'))
        .array()
        .describe(
          'List of Unified APIs that request this OAuth Scope by default. Application owners can customize the requested scopes.',
        ),
      'id?': type('string').describe('ID of the OAuth scope.'),
      'label?': type('string').describe('Label of the OAuth scope.'),
    }),
  )
    .array()
    .describe('List of OAuth Scopes available for this connector.'),
  'service_id?': type('string').describe('Service provider identifier'),
  'settings?': type(ConnectorSettingSchema).array(),
  'signup_url?': type('string.url').describe("Link to the connector's signup page."),
  'status?': ConnectorStatusSchema,
  'supported_events?': type(ConnectorEventSchema)
    .array()
    .describe('List of events that are supported on the connector across all Unified APIs.'),
  'supported_resources?': type(LinkedConnectorResourceSchema)
    .array()
    .describe('List of resources that are supported on the connector.'),
  'tls_support?': type({
    'description?': type('string').describe('Description of the TLS support'),
    'type?': 'string',
  }),
  'unified_apis?': type(
    type({
      'downstream_unsupported_resources?': type(ResourceIdSchema)
        .array()
        .describe('List of resources that are not supported on the downstream.'),
      'id?': UnifiedApiIdSchema,
      'name?': type('string').describe('Name of the API.'),
      'oauth_scopes?': type(
        type({
          'id?': type('string').describe('ID of the OAuth scope.'),
          'label?': type('string').describe('Label of the OAuth scope.'),
        }).describe('OAuth scopes required for the connector. Add these scopes to your OAuth app.'),
      ).array(),
      'supported_events?': type(ConnectorEventSchema)
        .array()
        .describe('List of events that are supported on the connector for this Unified API.'),
      'supported_resources?': type(LinkedConnectorResourceSchema)
        .array()
        .describe('List of resources that are supported on the connector.'),
    }),
  )
    .array()
    .describe('List of Unified APIs that feature this connector.'),
  'webhook_support?': WebhookSupportSchema,
  'website_url?': type('string.url').describe("Link to the connector's website."),
})

export type Connector = typeof ConnectorSchema.infer

export const ConnectorResourceSchema = type({
  'custom_fields_supported?': type('boolean').describe(
    'Indicates if custom fields are supported on this resource.',
  ),
  'downstream_id?': type('string').describe(
    "ID of the resource in the Connector's API (downstream)",
  ),
  'downstream_name?': type('string').describe(
    "Name of the resource in the Connector's API (downstream)",
  ),
  'downstream_unsupported_operations?': type('string[]').describe(
    'List of operations that are not supported on the downstream.',
  ),
  'id?': ResourceIdSchema,
  'name?': type('string').describe('Name of the resource (plural)'),
  'pagination?': PaginationCoverageSchema,
  'pagination_supported?': type('boolean').describe(
    'Indicates if pagination (cursor and limit parameters) is supported on the list endpoint of the resource.',
  ),
  'status?': ResourceStatusSchema,
  'supported_fields?': type(SupportedPropertySchema)
    .array()
    .describe('Supported fields on the detail endpoint.'),
  'supported_filters?': type('string[]').describe(
    'Supported filters on the list endpoint of the resource.',
  ),
  'supported_list_fields?': type(SupportedPropertySchema)
    .array()
    .describe('Supported fields on the list endpoint.'),
  'supported_operations?': type('string[]').describe(
    'List of supported operations on the resource.',
  ),
  'supported_sort_by?': type('string[]').describe(
    'Supported sorting properties on the list endpoint of the resource.',
  ),
})

export type ConnectorResource = typeof ConnectorResourceSchema.infer

export const ConnectorsFilterSchema = type({
  'status?': ConnectorStatusSchema,
  'unified_api?': UnifiedApiIdSchema,
  '+': 'reject',
})

export type ConnectorsFilter = typeof ConnectorsFilterSchema.infer

export const LinksSchema = type({
  'current?': type('string').describe('Link to navigate to the current page through the API'),
  'next?': type('string | null').describe('Link to navigate to the previous page through the API'),
  'previous?': type('string | null').describe(
    'Link to navigate to the previous page through the API',
  ),
}).describe('Links to navigate to previous or next pages through the API')

export type Links = typeof LinksSchema.infer

export const MetaSchema = type({
  'cursors?': type({
    'current?': type('string | null').describe(
      'Cursor to navigate to the current page of results through the API',
    ),
    'next?': type('string | null').describe(
      'Cursor to navigate to the next page of results through the API',
    ),
    'previous?': type('string | null').describe(
      'Cursor to navigate to the previous page of results through the API',
    ),
  }).describe('Cursors to navigate to previous or next pages through the API'),
  'items_on_page?': type('number.integer').describe(
    'Number of items returned in the data property of the response',
  ),
}).describe('Response metadata')

export type Meta = typeof MetaSchema.infer

export const GetApiResourceCoverageResponseSchema = type({
  data: ApiResourceCoverageSchema,
  'links?': LinksSchema,
  'meta?': MetaSchema,
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetApiResourceCoverageResponse = typeof GetApiResourceCoverageResponseSchema.infer

export const GetApiResourceResponseSchema = type({
  data: ApiResourceSchema,
  'links?': LinksSchema,
  'meta?': MetaSchema,
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetApiResourceResponse = typeof GetApiResourceResponseSchema.infer

export const GetApiResponseSchema = type({
  data: ApiSchema,
  'links?': LinksSchema,
  'meta?': MetaSchema,
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetApiResponse = typeof GetApiResponseSchema.infer

export const GetApisResponseSchema = type({
  data: type(ApiSchema).array(),
  'links?': LinksSchema,
  'meta?': MetaSchema,
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetApisResponse = typeof GetApisResponseSchema.infer

export const GetConnectorResourceResponseSchema = type({
  data: ConnectorResourceSchema,
  'links?': LinksSchema,
  'meta?': MetaSchema,
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetConnectorResourceResponse = typeof GetConnectorResourceResponseSchema.infer

export const GetConnectorResponseSchema = type({
  data: ConnectorSchema,
  'links?': LinksSchema,
  'meta?': MetaSchema,
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetConnectorResponse = typeof GetConnectorResponseSchema.infer

export const GetConnectorsResponseSchema = type({
  data: type(ConnectorSchema).array(),
  'links?': LinksSchema,
  'meta?': MetaSchema,
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetConnectorsResponse = typeof GetConnectorsResponseSchema.infer

export const NotFoundResponseSchema = type({
  'detail?': type('string')
    .or(type({}))
    .describe(
      'Contains parameter or domain specific information related to the error and why it occurred.',
    ),
  'error?': type('string').describe(
    'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
  ),
  'message?': type('string').describe(
    'A human-readable message providing more details about the error.',
  ),
  'ref?': type('string').describe('Link to documentation of error type'),
  'status_code?': type('number').describe('HTTP status code'),
  'type_name?': type('string').describe('The type of error returned'),
})

export type NotFoundResponse = typeof NotFoundResponseSchema.infer

export const PaymentRequiredResponseSchema = type({
  'detail?': type('string').describe(
    'Contains parameter or domain specific information related to the error and why it occurred.',
  ),
  'error?': type('string').describe(
    'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
  ),
  'message?': type('string').describe(
    'A human-readable message providing more details about the error.',
  ),
  'ref?': type('string').describe('Link to documentation of error type'),
  'status_code?': type('number').describe('HTTP status code'),
  'type_name?': type('string').describe('The type of error returned'),
})

export type PaymentRequiredResponse = typeof PaymentRequiredResponseSchema.infer

export const TooManyRequestsResponseSchema = type({
  'detail?': type({ 'context?': 'string', 'error?': 'unknown' }),
  'error?': type('string').describe(
    'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 6585)',
  ),
  'message?': type('string').describe(
    'A human-readable message providing more details about the error.',
  ),
  'ref?': type('string').describe('Link to documentation of error type'),
  'status_code?': type('number').describe('HTTP status code'),
  'type_name?': type('string').describe('The type of error returned'),
})

export type TooManyRequestsResponse = typeof TooManyRequestsResponseSchema.infer

export const UnauthorizedResponseSchema = type({
  'detail?': type('string').describe(
    'Contains parameter or domain specific information related to the error and why it occurred.',
  ),
  'error?': type('string').describe(
    'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
  ),
  'message?': type('string').describe(
    'A human-readable message providing more details about the error.',
  ),
  'ref?': type('string').describe('Link to documentation of error type'),
  'status_code?': type('number').describe('HTTP status code'),
  'type_name?': type('string').describe('The type of error returned'),
})

export type UnauthorizedResponse = typeof UnauthorizedResponseSchema.infer

export const UnexpectedErrorResponseSchema = type({
  'detail?': type('string')
    .or(type({}))
    .describe(
      'Contains parameter or domain specific information related to the error and why it occurred.',
    ),
  'error?': type('string').describe(
    'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
  ),
  'message?': type('string').describe(
    'A human-readable message providing more details about the error.',
  ),
  'ref?': type('string').describe('Link to documentation of error type'),
  'status_code?': type('number').describe('HTTP status code'),
  'type_name?': type('string').describe('The type of error returned'),
})

export type UnexpectedErrorResponse = typeof UnexpectedErrorResponseSchema.infer

export const ApisFilterParamsSchema = ApisFilterSchema
export const ApplicationIdParamsSchema = type('string')
export const ConnectorsFilterParamsSchema = ConnectorsFilterSchema
export const CursorParamsSchema = type('string | null')
export const DocIdParamsSchema = type('string')
export const IdParamsSchema = type('string')
export const LimitParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= 1 & number.integer <= 200')
export const ResourceIdParamsSchema = type('string')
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
  content: { 'text/markdown': { schema: type('string') } },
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
  query: {
    '~standard': type({
      'cursor?': 'string | null',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'filter?': ApisFilterSchema,
    })['~standard'],
  },
  header: { '~standard': type({ 'x-apideck-app-id': 'string' })['~standard'] },
  response: { '~standard': GetApisResponseSchema['~standard'] },
})

export const getConnectorApisIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-apideck-app-id': 'string' })['~standard'] },
  response: { '~standard': GetApiResponseSchema['~standard'] },
})

export const getConnectorApisIdResourcesResourceIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string', resource_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-apideck-app-id': 'string' })['~standard'] },
  response: { '~standard': GetApiResourceResponseSchema['~standard'] },
})

export const getConnectorApisIdResourcesResourceIdCoverageHandler = defineHandler({
  param: { '~standard': type({ id: 'string', resource_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-apideck-app-id': 'string' })['~standard'] },
  response: { '~standard': GetApiResourceCoverageResponseSchema['~standard'] },
})

export const getConnectorConnectorsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': 'string | null',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'filter?': ConnectorsFilterSchema,
    })['~standard'],
  },
  header: { '~standard': type({ 'x-apideck-app-id': 'string' })['~standard'] },
  response: { '~standard': GetConnectorsResponseSchema['~standard'] },
})

export const getConnectorConnectorsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-apideck-app-id': 'string' })['~standard'] },
  response: { '~standard': GetConnectorResponseSchema['~standard'] },
})

export const getConnectorConnectorsIdDocsDocIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string', doc_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-apideck-app-id': 'string' })['~standard'] },
})

export const getConnectorConnectorsIdResourcesResourceIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string', resource_id: 'string' })['~standard'] },
  query: { '~standard': type({ 'unified_api?': UnifiedApiIdSchema })['~standard'] },
  header: { '~standard': type({ 'x-apideck-app-id': 'string' })['~standard'] },
  response: { '~standard': GetConnectorResourceResponseSchema['~standard'] },
})
