import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const EdgeConfigstoreBundleBadBundleViolationSchema = type({
  'description?': type('string').describe(
    'A description of why the bundle is invalid and how to fix it.',
  ),
  'filename?': type('string').describe(
    'The filename (including relative path from the bundle root) in which the error occurred.',
  ),
}).describe('A message type used to describe a single bundle validation error.')

export type EdgeConfigstoreBundleBadBundleViolation =
  typeof EdgeConfigstoreBundleBadBundleViolationSchema.infer

export const EdgeConfigstoreBundleBadBundleSchema = type({
  'violations?': type(EdgeConfigstoreBundleBadBundleViolationSchema)
    .array()
    .describe('Describes all precondition violations.'),
}).describe('Describes why a bundle is invalid. Intended for use in error details.')

export type EdgeConfigstoreBundleBadBundle = typeof EdgeConfigstoreBundleBadBundleSchema.infer

export const GoogleApiHttpBodySchema = type({
  'contentType?': type('string').describe(
    'The HTTP Content-Type header value specifying the content type of the body.',
  ),
  'data?': type('string').describe('The HTTP request/response body as raw binary.'),
  'extensions?': type(
    type({
      '[string]': type('unknown').describe(
        'Properties of the object. Contains field @type with type URL.',
      ),
    }),
  )
    .array()
    .describe(
      'Application specific response metadata. Must be set in the first response for streaming APIs.',
    ),
}).describe(
  "Message that represents an arbitrary HTTP body. It should only be used for payload formats that can't be represented as JSON, such as raw binary or an HTML page. This message can be used both in streaming and non-streaming API methods in the request as well as the response. It can be used as a top-level request field, which is convenient if one wants to extract parameters from either the URL or HTTP template into the request fields and also want access to the raw HTTP body. Example: message GetResourceRequest { // A unique request id. string request_id = 1; // The raw HTTP body is bound to this field. google.api.HttpBody http_body = 2; } service ResourceService { rpc GetResource(GetResourceRequest) returns (google.api.HttpBody); rpc UpdateResource(google.api.HttpBody) returns (google.protobuf.Empty); } Example with streaming methods: service CaldavService { rpc GetCalendar(stream google.api.HttpBody) returns (stream google.api.HttpBody); rpc UpdateCalendar(stream google.api.HttpBody) returns (stream google.api.HttpBody); } Use of this type only changes how the request and response bodies are handled, all other features will continue to work unchanged.",
)

export type GoogleApiHttpBody = typeof GoogleApiHttpBodySchema.infer

export const GoogleCloudApigeeV1AccessGetSchema = type({
  'name?': 'string',
  'value?': 'string',
}).describe('Get action. For example, "Get" : { "name" : "target.name", "value" : "default" }')

export type GoogleCloudApigeeV1AccessGet = typeof GoogleCloudApigeeV1AccessGetSchema.infer

export const GoogleCloudApigeeV1AccessRemoveSchema = type({
  'name?': 'string',
  'success?': 'boolean',
}).describe('Remove action. For example, "Remove" : { "name" : "target.name", "success" : true }')

export type GoogleCloudApigeeV1AccessRemove = typeof GoogleCloudApigeeV1AccessRemoveSchema.infer

export const GoogleCloudApigeeV1AccessSetSchema = type({
  'name?': 'string',
  'success?': 'boolean',
  'value?': 'string',
}).describe(
  'Set action. For example, "Set" : { "name" : "target.name", "success" : true, "value" : "default" }',
)

export type GoogleCloudApigeeV1AccessSet = typeof GoogleCloudApigeeV1AccessSetSchema.infer

export const GoogleCloudApigeeV1AccessSchema = type({
  'Get?': GoogleCloudApigeeV1AccessGetSchema,
  'Remove?': GoogleCloudApigeeV1AccessRemoveSchema,
  'Set?': GoogleCloudApigeeV1AccessSetSchema,
})

export type GoogleCloudApigeeV1Access = typeof GoogleCloudApigeeV1AccessSchema.infer

export const GoogleCloudApigeeV1ActivateNatAddressRequestSchema = type({}).describe(
  'Request for ActivateNatAddressRequest. Activate the nat address request.',
)

export type GoogleCloudApigeeV1ActivateNatAddressRequest =
  typeof GoogleCloudApigeeV1ActivateNatAddressRequestSchema.infer

export const GoogleCloudApigeeV1AdvancedApiOpsConfigSchema = type({
  'enabled?': type('boolean').describe(
    'Flag that specifies whether the Advanced API Ops add-on is enabled.',
  ),
}).describe('Configuration for the Advanced API Ops add-on.')

export type GoogleCloudApigeeV1AdvancedApiOpsConfig =
  typeof GoogleCloudApigeeV1AdvancedApiOpsConfigSchema.infer

export const GoogleCloudApigeeV1ApiSecurityConfigSchema = type({
  'enabled?': type('boolean').describe(
    'Flag that specifies whether the API security add-on is enabled.',
  ),
  'expiresAt?': type('string').describe(
    'Output only. Time at which the API Security add-on expires in in milliseconds since epoch. If unspecified, the add-on will never expire.',
  ),
}).describe('Configurations of the API Security add-on.')

export type GoogleCloudApigeeV1ApiSecurityConfig =
  typeof GoogleCloudApigeeV1ApiSecurityConfigSchema.infer

export const GoogleCloudApigeeV1ConnectorsPlatformConfigSchema = type({
  'enabled?': type('boolean').describe(
    'Flag that specifies whether the Connectors Platform add-on is enabled.',
  ),
  'expiresAt?': type('string').describe(
    'Output only. Time at which the Connectors Platform add-on expires in milliseconds since epoch. If unspecified, the add-on will never expire.',
  ),
}).describe('Configuration for the Connectors Platform add-on.')

export type GoogleCloudApigeeV1ConnectorsPlatformConfig =
  typeof GoogleCloudApigeeV1ConnectorsPlatformConfigSchema.infer

export const GoogleCloudApigeeV1IntegrationConfigSchema = type({
  'enabled?': type('boolean').describe(
    'Flag that specifies whether the Integration add-on is enabled.',
  ),
}).describe('Configuration for the Integration add-on.')

export type GoogleCloudApigeeV1IntegrationConfig =
  typeof GoogleCloudApigeeV1IntegrationConfigSchema.infer

export const GoogleCloudApigeeV1MonetizationConfigSchema = type({
  'enabled?': type('boolean').describe(
    'Flag that specifies whether the Monetization add-on is enabled.',
  ),
}).describe('Configuration for the Monetization add-on.')

export type GoogleCloudApigeeV1MonetizationConfig =
  typeof GoogleCloudApigeeV1MonetizationConfigSchema.infer

export const GoogleCloudApigeeV1AddonsConfigSchema = type({
  'advancedApiOpsConfig?': GoogleCloudApigeeV1AdvancedApiOpsConfigSchema.describe(
    'Configuration for the Advanced API Ops add-on.',
  ),
  'apiSecurityConfig?': GoogleCloudApigeeV1ApiSecurityConfigSchema.describe(
    'Configuration for the API Security add-on.',
  ),
  'connectorsPlatformConfig?': GoogleCloudApigeeV1ConnectorsPlatformConfigSchema.describe(
    'Configuration for the Connectors Platform add-on.',
  ),
  'integrationConfig?': GoogleCloudApigeeV1IntegrationConfigSchema.describe(
    'Configuration for the Integration add-on.',
  ),
  'monetizationConfig?': GoogleCloudApigeeV1MonetizationConfigSchema.describe(
    'Configuration for the Monetization add-on.',
  ),
}).describe('Add-on configurations for the Apigee organization.')

export type GoogleCloudApigeeV1AddonsConfig = typeof GoogleCloudApigeeV1AddonsConfigSchema.infer

export const GoogleTypeMoneySchema = type({
  'currencyCode?': type('string').describe('The three-letter currency code defined in ISO 4217.'),
  'nanos?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of nano (10^-9) units of the amount. The value must be between -999,999,999 and +999,999,999 inclusive. If `units` is positive, `nanos` must be positive or zero. If `units` is zero, `nanos` can be positive, zero, or negative. If `units` is negative, `nanos` must be negative or zero. For example $-1.75 is represented as `units`=-1 and `nanos`=-750,000,000.',
  ),
  'units?': type('string').describe(
    'The whole units of the amount. For example if `currencyCode` is `"USD"`, then 1 unit is one US dollar.',
  ),
}).describe('Represents an amount of money with its currency type.')

export type GoogleTypeMoney = typeof GoogleTypeMoneySchema.infer

export const GoogleCloudApigeeV1AdjustDeveloperBalanceRequestSchema = type({
  'adjustment?': GoogleTypeMoneySchema.describe(
    '* A positive value of `adjustment` means that that the API provider wants to adjust the balance for an under-charged developer i.e. the balance of the developer will decrease. * A negative value of `adjustment` means that that the API provider wants to adjust the balance for an over-charged developer i.e. the balance of the developer will increase.',
  ),
}).describe('Request for AdjustDeveloperBalance.')

export type GoogleCloudApigeeV1AdjustDeveloperBalanceRequest =
  typeof GoogleCloudApigeeV1AdjustDeveloperBalanceRequestSchema.infer

export const GoogleCloudApigeeV1CertInfoSchema = type({
  'basicConstraints?': type('string').describe('X.509 basic constraints extension.'),
  'expiryDate?': type('string').describe(
    'X.509 `notAfter` validity period in milliseconds since epoch.',
  ),
  'isValid?': type('string').describe(
    'Flag that specifies whether the certificate is valid. Flag is set to `Yes` if the certificate is valid, `No` if expired, or `Not yet` if not yet valid.',
  ),
  'issuer?': type('string').describe('X.509 issuer.'),
  'publicKey?': type('string').describe(
    'Public key component of the X.509 subject public key info.',
  ),
  'serialNumber?': type('string').describe('X.509 serial number.'),
  'sigAlgName?': type('string').describe('X.509 signatureAlgorithm.'),
  'subject?': type('string').describe('X.509 subject.'),
  'subjectAlternativeNames?': type('string[]').describe(
    'X.509 subject alternative names (SANs) extension.',
  ),
  'validFrom?': type('string').describe(
    'X.509 `notBefore` validity period in milliseconds since epoch.',
  ),
  'version?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'X.509 version.',
  ),
}).describe('X.509 certificate as defined in RFC 5280.')

export type GoogleCloudApigeeV1CertInfo = typeof GoogleCloudApigeeV1CertInfoSchema.infer

export const GoogleCloudApigeeV1CertificateSchema = type({
  'certInfo?': type(GoogleCloudApigeeV1CertInfoSchema)
    .array()
    .describe('Chain of certificates under this name.'),
})

export type GoogleCloudApigeeV1Certificate = typeof GoogleCloudApigeeV1CertificateSchema.infer

export const GoogleCloudApigeeV1AliasSchema = type({
  'alias?': type('string').describe(
    'Resource ID for this alias. Values must match the regular expression `[^/]{1,255}`.',
  ),
  'certsInfo?': GoogleCloudApigeeV1CertificateSchema.describe(
    'Chain of certificates under this alias.',
  ),
  'type?': type("'ALIAS_TYPE_UNSPECIFIED' | 'CERT' | 'KEY_CERT'").describe('Type of alias.'),
}).describe('Reference to a certificate or key/certificate pair.')

export type GoogleCloudApigeeV1Alias = typeof GoogleCloudApigeeV1AliasSchema.infer

export const GoogleCloudApigeeV1AliasRevisionConfigSchema = type({
  'location?': type('string').describe(
    'Location of the alias file. For example, a Google Cloud Storage URI.',
  ),
  'name?': type('string').describe(
    'Name of the alias revision included in the keystore in the following format: `organizations/{org}/environments/{env}/keystores/{keystore}/aliases/{alias}/revisions/{rev}`',
  ),
  'type?': "'ALIAS_TYPE_UNSPECIFIED' | 'CERT' | 'KEY_CERT'",
})

export type GoogleCloudApigeeV1AliasRevisionConfig =
  typeof GoogleCloudApigeeV1AliasRevisionConfigSchema.infer

export const GoogleCloudApigeeV1ApiCategoryDataSchema = type({
  'id?': type('string').describe('ID of the category (a UUID).'),
  'name?': type('string').describe('Name of the category.'),
  'siteId?': type('string').describe('Name of the portal.'),
  'updateTime?': type('string').describe(
    'Time the category was last modified in milliseconds since epoch.',
  ),
}).describe('the Api category resource.')

export type GoogleCloudApigeeV1ApiCategoryData =
  typeof GoogleCloudApigeeV1ApiCategoryDataSchema.infer

export const GoogleCloudApigeeV1ApiCategorySchema = type({
  'data?': GoogleCloudApigeeV1ApiCategoryDataSchema.describe('Details of category.'),
  'errorCode?': type('string').describe('ID that can be used to find errors in the log files.'),
  'message?': type('string').describe('Description of the operation.'),
  'requestId?': type('string').describe(
    'ID that can be used to find request details in the log files.',
  ),
  'status?': type('string').describe('Status of the operation.'),
}).describe('the Api category resource wrapped with response status, error_code etc.')

export type GoogleCloudApigeeV1ApiCategory = typeof GoogleCloudApigeeV1ApiCategorySchema.infer

export const GoogleCloudApigeeV1AttributeSchema = type({
  'name?': type('string').describe('API key of the attribute.'),
  'value?': type('string').describe('Value of the attribute.'),
}).describe('Key-value pair to store extra metadata.')

export type GoogleCloudApigeeV1Attribute = typeof GoogleCloudApigeeV1AttributeSchema.infer

export const GoogleCloudApigeeV1GraphQLOperationSchema = type({
  'operation?': type('string').describe(
    'GraphQL operation name. The name and operation type will be used to apply quotas. If no name is specified, the quota will be applied to all GraphQL operations irrespective of their operation names in the payload.',
  ),
  'operationTypes?': type('string[]').describe(
    'Required. GraphQL operation types. Valid values include `query` or `mutation`. **Note**: Apigee does not currently support `subscription` types.',
  ),
}).describe('Represents the pairing of GraphQL operation types and the GraphQL operation name.')

export type GoogleCloudApigeeV1GraphQLOperation =
  typeof GoogleCloudApigeeV1GraphQLOperationSchema.infer

export const GoogleCloudApigeeV1QuotaSchema = type({
  'interval?': type('string').describe(
    'Required. Time interval over which the number of request messages is calculated.',
  ),
  'limit?': type('string').describe(
    'Required. Upper limit allowed for the time interval and time unit specified. Requests exceeding this limit will be rejected.',
  ),
  'timeUnit?': type('string').describe(
    'Time unit defined for the `interval`. Valid values include `minute`, `hour`, `day`, or `month`. If `limit` and `interval` are valid, the default value is `hour`; otherwise, the default is null.',
  ),
}).describe(
  'Quota contains the essential parameters needed that can be applied on the resources, methods, API source combination associated with this API product. While Quota is optional, setting it prevents requests from exceeding the provisioned parameters.',
)

export type GoogleCloudApigeeV1Quota = typeof GoogleCloudApigeeV1QuotaSchema.infer

export const GoogleCloudApigeeV1GraphQLOperationConfigSchema = type({
  'apiSource?': type('string').describe(
    'Required. Name of the API proxy endpoint or remote service with which the GraphQL operation and quota are associated.',
  ),
  'attributes?': type(GoogleCloudApigeeV1AttributeSchema)
    .array()
    .describe('Custom attributes associated with the operation.'),
  'operations?': type(GoogleCloudApigeeV1GraphQLOperationSchema)
    .array()
    .describe(
      'Required. List of GraphQL name/operation type pairs for the proxy or remote service to which quota will be applied. If only operation types are specified, the quota will be applied to all GraphQL requests irrespective of the GraphQL name. **Note**: Currently, you can specify only a single GraphQLOperation. Specifying more than one will cause the operation to fail.',
    ),
  'quota?': GoogleCloudApigeeV1QuotaSchema.describe(
    'Quota parameters to be enforced for the resources, methods, and API source combination. If none are specified, quota enforcement will not be done.',
  ),
}).describe(
  'Binds the resources in a proxy or remote service with the GraphQL operation and its associated quota enforcement.',
)

export type GoogleCloudApigeeV1GraphQLOperationConfig =
  typeof GoogleCloudApigeeV1GraphQLOperationConfigSchema.infer

export const GoogleCloudApigeeV1GraphQLOperationGroupSchema = type({
  'operationConfigType?': type('string').describe(
    'Flag that specifies whether the configuration is for Apigee API proxy or a remote service. Valid values include `proxy` or `remoteservice`. Defaults to `proxy`. Set to `proxy` when Apigee API proxies are associated with the API product. Set to `remoteservice` when non-Apigee proxies like Istio-Envoy are associated with the API product.',
  ),
  'operationConfigs?': type(GoogleCloudApigeeV1GraphQLOperationConfigSchema)
    .array()
    .describe(
      'Required. List of operation configurations for either Apigee API proxies or other remote services that are associated with this API product.',
    ),
}).describe(
  'List of graphQL operation configuration details associated with Apigee API proxies or remote services. Remote services are non-Apigee proxies, such as Istio-Envoy.',
)

export type GoogleCloudApigeeV1GraphQLOperationGroup =
  typeof GoogleCloudApigeeV1GraphQLOperationGroupSchema.infer

export const GoogleCloudApigeeV1OperationSchema = type({
  'methods?': type('string[]').describe(
    'methods refers to the REST verbs as in https://www.w3.org/Protocols/rfc2616/rfc2616-sec9.html. When none specified, all verb types are allowed.',
  ),
  'resource?': type('string').describe(
    'Required. REST resource path associated with the API proxy or remote service.',
  ),
}).describe(
  'Represents the pairing of REST resource path and the actions (verbs) allowed on the resource path.',
)

export type GoogleCloudApigeeV1Operation = typeof GoogleCloudApigeeV1OperationSchema.infer

export const GoogleCloudApigeeV1OperationConfigSchema = type({
  'apiSource?': type('string').describe(
    'Required. Name of the API proxy or remote service with which the resources, methods, and quota are associated.',
  ),
  'attributes?': type(GoogleCloudApigeeV1AttributeSchema)
    .array()
    .describe('Custom attributes associated with the operation.'),
  'operations?': type(GoogleCloudApigeeV1OperationSchema)
    .array()
    .describe(
      'List of resource/method pairs for the API proxy or remote service to which quota will applied. **Note**: Currently, you can specify only a single resource/method pair. The call will fail if more than one resource/method pair is provided.',
    ),
  'quota?': GoogleCloudApigeeV1QuotaSchema.describe(
    'Quota parameters to be enforced for the resources, methods, and API source combination. If none are specified, quota enforcement will not be done.',
  ),
}).describe(
  'Binds the resources in an API proxy or remote service with the allowed REST methods and associated quota enforcement.',
)

export type GoogleCloudApigeeV1OperationConfig =
  typeof GoogleCloudApigeeV1OperationConfigSchema.infer

export const GoogleCloudApigeeV1OperationGroupSchema = type({
  'operationConfigType?': type('string').describe(
    'Flag that specifes whether the configuration is for Apigee API proxy or a remote service. Valid values include `proxy` or `remoteservice`. Defaults to `proxy`. Set to `proxy` when Apigee API proxies are associated with the API product. Set to `remoteservice` when non-Apigee proxies like Istio-Envoy are associated with the API product.',
  ),
  'operationConfigs?': type(GoogleCloudApigeeV1OperationConfigSchema)
    .array()
    .describe(
      'Required. List of operation configurations for either Apigee API proxies or other remote services that are associated with this API product.',
    ),
}).describe(
  'List of operation configuration details associated with Apigee API proxies or remote services. Remote services are non-Apigee proxies, such as Istio-Envoy.',
)

export type GoogleCloudApigeeV1OperationGroup = typeof GoogleCloudApigeeV1OperationGroupSchema.infer

export const GoogleCloudApigeeV1ApiProductSchema = type({
  'apiResources?': type('string[]').describe(
    'Comma-separated list of API resources to be bundled in the API product. By default, the resource paths are mapped from the `proxy.pathsuffix` variable. The proxy path suffix is defined as the URI fragment following the ProxyEndpoint base path. For example, if the `apiResources` element is defined to be `/forecastrss` and the base path defined for the API proxy is `/weather`, then only requests to `/weather/forecastrss` are permitted by the API product. You can select a specific path, or you can select all subpaths with the following wildcard: - `/**`: Indicates that all sub-URIs are included. - `/*` : Indicates that only URIs one level down are included. By default, / supports the same resources as /** as well as the base path defined by the API proxy. For example, if the base path of the API proxy is `/v1/weatherapikey`, then the API product supports requests to `/v1/weatherapikey` and to any sub-URIs, such as `/v1/weatherapikey/forecastrss`, `/v1/weatherapikey/region/CA`, and so on. For more information, see Managing API products.',
  ),
  'approvalType?': type('string').describe(
    'Flag that specifies how API keys are approved to access the APIs defined by the API product. If set to `manual`, the consumer key is generated and returned in "pending" state. In this case, the API keys won\'t work until they have been explicitly approved. If set to `auto`, the consumer key is generated and returned in "approved" state and can be used immediately. **Note:** Typically, `auto` is used to provide access to free or trial API products that provide limited quota or capabilities.',
  ),
  'attributes?': type(GoogleCloudApigeeV1AttributeSchema)
    .array()
    .describe(
      'Array of attributes that may be used to extend the default API product profile with customer-specific metadata. You can specify a maximum of 18 attributes. Use this property to specify the access level of the API product as either `public`, `private`, or `internal`. Only products marked `public` are available to developers in the Apigee developer portal. For example, you can set a product to `internal` while it is in development and then change access to `public` when it is ready to release on the portal. API products marked as `private` do not appear on the portal, but can be accessed by external developers.',
    ),
  'createdAt?': type('string').describe(
    'Response only. Creation time of this environment as milliseconds since epoch.',
  ),
  'description?': type('string').describe(
    'Description of the API product. Include key information about the API product that is not captured by other fields.',
  ),
  'displayName?': type('string').describe(
    'Name displayed in the UI or developer portal to developers registering for API access.',
  ),
  'environments?': type('string[]').describe(
    'Comma-separated list of environment names to which the API product is bound. Requests to environments that are not listed are rejected. By specifying one or more environments, you can bind the resources listed in the API product to a specific environment, preventing developers from accessing those resources through API proxies deployed in another environment. This setting is used, for example, to prevent resources associated with API proxies in `prod` from being accessed by API proxies deployed in `test`.',
  ),
  'graphqlOperationGroup?': GoogleCloudApigeeV1GraphQLOperationGroupSchema.describe(
    'Configuration used to group Apigee proxies or remote services with graphQL operation name, graphQL operation type and quotas. This grouping allows us to precisely set quota for a particular combination of graphQL name and operation type for a particular proxy request. If graphQL name is not set, this would imply quota will be applied on all graphQL requests matching the operation type.',
  ),
  'lastModifiedAt?': type('string').describe(
    'Response only. Modified time of this environment as milliseconds since epoch.',
  ),
  'name?': type('string').describe(
    'Internal name of the API product. Characters you can use in the name are restricted to: `A-Z0-9._\\-$ %`. **Note:** The internal name cannot be edited when updating the API product.',
  ),
  'operationGroup?': GoogleCloudApigeeV1OperationGroupSchema.describe(
    'Configuration used to group Apigee proxies or remote services with resources, method types, and quotas. The resource refers to the resource URI (excluding the base path). With this grouping, the API product creator is able to fine-tune and give precise control over which REST methods have access to specific resources and how many calls can be made (using the `quota` setting). **Note:** The `api_resources` setting cannot be specified for both the API product and operation group; otherwise the call will fail.',
  ),
  'proxies?': type('string[]').describe(
    'Comma-separated list of API proxy names to which this API product is bound. By specifying API proxies, you can associate resources in the API product with specific API proxies, preventing developers from accessing those resources through other API proxies. Apigee rejects requests to API proxies that are not listed. **Note:** The API proxy names must already exist in the specified environment as they will be validated upon creation.',
  ),
  'quota?': type('string').describe(
    'Number of request messages permitted per app by this API product for the specified `quotaInterval` and `quotaTimeUnit`. For example, a `quota` of 50, for a `quotaInterval` of 12 and a `quotaTimeUnit` of hours means 50 requests are allowed every 12 hours.',
  ),
  'quotaCounterScope?': type("'QUOTA_COUNTER_SCOPE_UNSPECIFIED' | 'PROXY' | 'OPERATION'").describe(
    'Scope of the quota decides how the quota counter gets applied and evaluate for quota violation. If the Scope is set as PROXY, then all the operations defined for the APIproduct that are associated with the same proxy will share the same quota counter set at the APIproduct level, making it a global counter at a proxy level. If the Scope is set as OPERATION, then each operations get the counter set at the API product dedicated, making it a local counter. Note that, the QuotaCounterScope applies only when an operation does not have dedicated quota set for itself.',
  ),
  'quotaInterval?': type('string').describe(
    'Time interval over which the number of request messages is calculated.',
  ),
  'quotaTimeUnit?': type('string').describe(
    'Time unit defined for the `quotaInterval`. Valid values include `minute`, `hour`, `day`, or `month`.',
  ),
  'scopes?': type('string[]').describe(
    'Comma-separated list of OAuth scopes that are validated at runtime. Apigee validates that the scopes in any access token presented match the scopes defined in the OAuth policy associated with the API product.',
  ),
})

export type GoogleCloudApigeeV1ApiProduct = typeof GoogleCloudApigeeV1ApiProductSchema.infer

export const GoogleCloudApigeeV1ApiProductRefSchema = type({
  'apiproduct?': type('string').describe('Name of the API product.'),
  'status?': type('string').describe(
    'Status of the API product. Valid values are `approved` or `revoked`.',
  ),
})

export type GoogleCloudApigeeV1ApiProductRef = typeof GoogleCloudApigeeV1ApiProductRefSchema.infer

export const GoogleCloudApigeeV1EntityMetadataSchema = type({
  'createdAt?': type('string').describe(
    'Time at which the API proxy was created, in milliseconds since epoch.',
  ),
  'lastModifiedAt?': type('string').describe(
    'Time at which the API proxy was most recently modified, in milliseconds since epoch.',
  ),
  'subType?': type('string').describe('The type of entity described'),
}).describe('Metadata common to many entities in this API.')

export type GoogleCloudApigeeV1EntityMetadata = typeof GoogleCloudApigeeV1EntityMetadataSchema.infer

export const GoogleCloudApigeeV1ApiProxySchema = type({
  'apiProxyType?': type("'API_PROXY_TYPE_UNSPECIFIED' | 'PROGRAMMABLE' | 'CONFIGURABLE'").describe(
    'Output only. The type of the API proxy.',
  ),
  'labels?': type({ '[string]': 'string' }).describe('User labels applied to this API Proxy.'),
  'latestRevisionId?': type('string').describe(
    'Output only. The id of the most recently created revision for this api proxy.',
  ),
  'metaData?': GoogleCloudApigeeV1EntityMetadataSchema.describe(
    'Output only. Metadata describing the API proxy.',
  ),
  'name?': type('string').describe('Output only. Name of the API proxy.'),
  'readOnly?': type('boolean').describe(
    'Output only. Whether this proxy is read-only. A read-only proxy cannot have new revisions created through calls to CreateApiProxyRevision. A proxy is read-only if it was generated by an archive.',
  ),
  'revision?': type('string[]').describe(
    'Output only. List of revisions defined for the API proxy.',
  ),
}).describe('Metadata describing the API proxy')

export type GoogleCloudApigeeV1ApiProxy = typeof GoogleCloudApigeeV1ApiProxySchema.infer

export const GoogleCloudApigeeV1ConfigVersionSchema = type({
  'majorVersion?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Major version of the API proxy configuration schema.',
  ),
  'minorVersion?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Minor version of the API proxy configuration schema.',
  ),
}).describe('Version of the API proxy configuration schema. Currently, only 4.0 is supported.')

export type GoogleCloudApigeeV1ConfigVersion = typeof GoogleCloudApigeeV1ConfigVersionSchema.infer

export const GoogleCloudApigeeV1ResourceFileSchema = type({
  'name?': type('string').describe('ID of the resource file.'),
  'type?': type('string').describe('Resource file type. {{ resource_file_type }}'),
}).describe('Metadata about a resource file.')

export type GoogleCloudApigeeV1ResourceFile = typeof GoogleCloudApigeeV1ResourceFileSchema.infer

export const GoogleCloudApigeeV1ResourceFilesSchema = type({
  'resourceFile?': type(GoogleCloudApigeeV1ResourceFileSchema)
    .array()
    .describe('List of resource files.'),
}).describe('List of resource files.')

export type GoogleCloudApigeeV1ResourceFiles = typeof GoogleCloudApigeeV1ResourceFilesSchema.infer

export const GoogleCloudApigeeV1ApiProxyRevisionSchema = type({
  'archive?': type('string').describe(
    'Output only. The archive that generated this proxy revision. This field is only present on proxy revisions that were generated by an archive. Proxies generated by archives cannot be updated, deleted, or deployed to other environments. Format: `organizations/*/environments/*/archiveDeployments/*`',
  ),
  'basepaths?': type('string[]').describe('Base URL of the API proxy.'),
  'configurationVersion?': GoogleCloudApigeeV1ConfigVersionSchema.describe(
    'Version of the API proxy configuration schema to which the API proxy conforms. Currently, the only supported value is 4.0 (`majorVersion.minorVersion`). This setting may be used in the future to track the evolution of the API proxy format.',
  ),
  'contextInfo?': type('string').describe(
    'Revision number, app name, and organization for the API proxy.',
  ),
  'createdAt?': type('string').describe(
    'Time that the API proxy revision was created in milliseconds since epoch.',
  ),
  'description?': type('string').describe('Description of the API proxy revision.'),
  'displayName?': type('string').describe('Human-readable name of the API proxy.'),
  'entityMetaDataAsProperties?': type({ '[string]': 'string' }).describe(
    'Metadata describing the API proxy revision as a key-value map.',
  ),
  'integrationEndpoints?': type('string[]').describe(
    "List of IntegrationEndpoints in the '/integration-endpoints' directory of the API proxy. This is a 'manifest' setting designed to provide visibility into the contents of the API proxy.",
  ),
  'lastModifiedAt?': type('string').describe(
    'Time that the API proxy revision was last modified in milliseconds since epoch.',
  ),
  'name?': type('string').describe('Name of the API proxy.'),
  'policies?': type('string[]').describe(
    'List of policy names included in the API proxy revision..',
  ),
  'proxies?': type('string[]').describe('List of proxy names included in the API proxy revision.'),
  'proxyEndpoints?': type('string[]').describe(
    "List of ProxyEndpoints in the `/proxies` directory of the API proxy. Typically, this element is included only when the API proxy was created using the Edge UI. This is a 'manifest' setting designed to provide visibility into the contents of the API proxy.",
  ),
  'resourceFiles?': GoogleCloudApigeeV1ResourceFilesSchema.describe(
    'List of resource files included in the API proxy revision.',
  ),
  'resources?': type('string[]').describe(
    'List of the resources included in the API proxy revision formatted as "{type}://{name}".',
  ),
  'revision?': type('string').describe('API proxy revision.'),
  'sharedFlows?': type('string[]').describe(
    'List of the shared flows included in the API proxy revision.',
  ),
  'spec?': type('string').describe(
    'OpenAPI Specification that is associated with the API proxy. The value is set to a URL or to a path in the specification store.',
  ),
  'targetEndpoints?': type('string[]').describe(
    "List of TargetEndpoints in the `/targets` directory of the API proxy. Typically, this element is included only when the API proxy was created using the Edge UI. This is a 'manifest' setting designed to provide visibility into the contents of the API proxy.",
  ),
  'targetServers?': type('string[]').describe(
    "List of TargetServers referenced in any TargetEndpoint in the API proxy. Typically, you will see this element only when the API proxy was created using the Edge UI. This is a 'manifest' setting designed to provide visibility into the contents of the API proxy.",
  ),
  'targets?': type('string[]').describe('List of the targets included in the API proxy revision.'),
  'teams?': type('string[]').describe('List of the teams included in the API proxy revision.'),
  'type?': type('string').describe(
    'Type. Set to `Application`. Maintained for compatibility with the Apigee Edge API.',
  ),
}).describe('API proxy revision.')

export type GoogleCloudApigeeV1ApiProxyRevision =
  typeof GoogleCloudApigeeV1ApiProxyRevisionSchema.infer

export const GoogleCloudApigeeV1ApiResponseWrapperSchema = type({
  'errorCode?': type('string').describe('ID that can be used to find errors in the log files.'),
  'message?': type('string').describe('Description of the operation.'),
  'requestId?': type('string').describe(
    'ID that can be used to find request details in the log files.',
  ),
  'status?': type('string').describe('Status of the operation.'),
})

export type GoogleCloudApigeeV1ApiResponseWrapper =
  typeof GoogleCloudApigeeV1ApiResponseWrapperSchema.infer

export const GoogleCloudApigeeV1ApiSecurityRuntimeConfigSchema = type({
  'location?': type('string[]').describe(
    'A list of up to 5 Cloud Storage Blobs that contain SecurityActions.',
  ),
  'name?': type('string').describe(
    'Name of the environment API Security Runtime configuration resource. Format: `organizations/{org}/environments/{env}/apiSecurityRuntimeConfig`',
  ),
  'revisionId?': type('string').describe(
    'Revision ID of the API Security Runtime configuration. The higher the value, the more recently the configuration was deployed.',
  ),
  'uid?': type('string').describe(
    'Unique ID for the API Security Runtime configuration. The ID will only change if the environment is deleted and recreated.',
  ),
  'updateTime?': type('string').describe(
    'Time that the API Security Runtime configuration was updated.',
  ),
}).describe(
  'Response for GetApiSecurityRuntimeConfig[EnvironmentService.GetApiSecurityRuntimeConfig].',
)

export type GoogleCloudApigeeV1ApiSecurityRuntimeConfig =
  typeof GoogleCloudApigeeV1ApiSecurityRuntimeConfigSchema.infer

export const GoogleCloudApigeeV1CredentialSchema = type({
  'apiProducts?': type(GoogleCloudApigeeV1ApiProductRefSchema)
    .array()
    .describe('List of API products this credential can be used for.'),
  'attributes?': type(GoogleCloudApigeeV1AttributeSchema)
    .array()
    .describe('List of attributes associated with this credential.'),
  'consumerKey?': type('string').describe('Consumer key.'),
  'consumerSecret?': type('string').describe('Secret key.'),
  'expiresAt?': type('string').describe(
    'Time the credential will expire in milliseconds since epoch.',
  ),
  'issuedAt?': type('string').describe(
    'Time the credential was issued in milliseconds since epoch.',
  ),
  'scopes?': type('string[]').describe(
    'List of scopes to apply to the app. Specified scopes must already exist on the API product that you associate with the app.',
  ),
  'status?': type('string').describe(
    'Status of the credential. Valid values include `approved` or `revoked`.',
  ),
})

export type GoogleCloudApigeeV1Credential = typeof GoogleCloudApigeeV1CredentialSchema.infer

export const GoogleCloudApigeeV1AppSchema = type({
  'apiProducts?': type(GoogleCloudApigeeV1ApiProductRefSchema)
    .array()
    .describe('List of API products associated with the app.'),
  'appId?': type('string').describe('ID of the app.'),
  'attributes?': type(GoogleCloudApigeeV1AttributeSchema).array().describe('List of attributes.'),
  'callbackUrl?': type('string').describe(
    'Callback URL used by OAuth 2.0 authorization servers to communicate authorization codes back to apps.',
  ),
  'companyName?': type('string').describe('Name of the company that owns the app.'),
  'createdAt?': type('string').describe('Output only. Unix time when the app was created.'),
  'credentials?': type(GoogleCloudApigeeV1CredentialSchema)
    .array()
    .describe(
      'Output only. Set of credentials for the app. Credentials are API key/secret pairs associated with API products.',
    ),
  'developerId?': type('string').describe('ID of the developer.'),
  'keyExpiresIn?': type('string').describe(
    "Duration, in milliseconds, of the consumer key that will be generated for the app. The default value, -1, indicates an infinite validity period. Once set, the expiration can't be updated. json key: keyExpiresIn",
  ),
  'lastModifiedAt?': type('string').describe(
    'Output only. Last modified time as milliseconds since epoch.',
  ),
  'name?': type('string').describe('Name of the app.'),
  'scopes?': type('string[]').describe(
    'Scopes to apply to the app. The specified scope names must already exist on the API product that you associate with the app.',
  ),
  'status?': type('string').describe('Status of the credential.'),
})

export type GoogleCloudApigeeV1App = typeof GoogleCloudApigeeV1AppSchema.infer

export const GoogleCloudApigeeV1ArchiveDeploymentSchema = type({
  'createdAt?': type('string').describe(
    'Output only. The time at which the Archive Deployment was created in milliseconds since the epoch.',
  ),
  'gcsUri?': type('string').describe(
    'Input only. The Google Cloud Storage signed URL returned from GenerateUploadUrl and used to upload the Archive zip file.',
  ),
  'labels?': type({ '[string]': 'string' }).describe(
    'User-supplied key-value pairs used to organize ArchiveDeployments. Label keys must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: \\p{Ll}\\p{Lo}{0,62} Label values must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: [\\p{Ll}\\p{Lo}\\p{N}_-]{0,63} No more than 64 labels can be associated with a given store.',
  ),
  'name?': type('string').describe(
    'Name of the Archive Deployment in the following format: `organizations/{org}/environments/{env}/archiveDeployments/{id}`.',
  ),
  'operation?': type('string').describe(
    'Output only. A reference to the LRO that created this Archive Deployment in the following format: `organizations/{org}/operations/{id}`',
  ),
  'updatedAt?': type('string').describe(
    'Output only. The time at which the Archive Deployment was updated in milliseconds since the epoch.',
  ),
}).describe('Archive Deployment information.')

export type GoogleCloudApigeeV1ArchiveDeployment =
  typeof GoogleCloudApigeeV1ArchiveDeploymentSchema.infer

export const GoogleCloudApigeeV1QueryMetadataSchema = type({
  'dimensions?': type('string[]').describe('Dimensions of the AsyncQuery.'),
  'endTimestamp?': type('string').describe('End timestamp of the query range.'),
  'metrics?': type('string[]').describe(
    'Metrics of the AsyncQuery. Example: ["name:message_count,func:sum,alias:sum_message_count"]',
  ),
  'outputFormat?': type('string').describe('Output format.'),
  'startTimestamp?': type('string').describe('Start timestamp of the query range.'),
  'timeUnit?': type('string').describe('Query GroupBy time unit.'),
})

export type GoogleCloudApigeeV1QueryMetadata = typeof GoogleCloudApigeeV1QueryMetadataSchema.infer

export const GoogleCloudApigeeV1AsyncQueryResultSchema = type({
  'expires?': type('string').describe('Query result will be unaccessable after this time.'),
  'self?': type('string').describe(
    'Self link of the query results. Example: `/organizations/myorg/environments/myenv/queries/9cfc0d85-0f30-46d6-ae6f-318d0cb961bd/result` or following format if query is running at host level: `/organizations/myorg/hostQueries/9cfc0d85-0f30-46d6-ae6f-318d0cb961bd/result`',
  ),
})

export type GoogleCloudApigeeV1AsyncQueryResult =
  typeof GoogleCloudApigeeV1AsyncQueryResultSchema.infer

export const GoogleCloudApigeeV1AsyncQuerySchema = type({
  'created?': type('string').describe('Creation time of the query.'),
  'envgroupHostname?': type('string').describe(
    'Hostname is available only when query is executed at host level.',
  ),
  'error?': type('string').describe('Error is set when query fails.'),
  'executionTime?': type('string').describe(
    'ExecutionTime is available only after the query is completed.',
  ),
  'name?': type('string').describe('Asynchronous Query Name.'),
  'queryParams?': GoogleCloudApigeeV1QueryMetadataSchema.describe(
    'Contains information like metrics, dimenstions etc of the AsyncQuery.',
  ),
  'reportDefinitionId?': type('string').describe('Asynchronous Report ID.'),
  'result?': GoogleCloudApigeeV1AsyncQueryResultSchema.describe(
    'Result is available only after the query is completed.',
  ),
  'resultFileSize?': type('string').describe(
    'ResultFileSize is available only after the query is completed.',
  ),
  'resultRows?': type('string').describe(
    'ResultRows is available only after the query is completed.',
  ),
  'self?': type('string').describe(
    'Self link of the query. Example: `/organizations/myorg/environments/myenv/queries/9cfc0d85-0f30-46d6-ae6f-318d0cb961bd` or following format if query is running at host level: `/organizations/myorg/hostQueries/9cfc0d85-0f30-46d6-ae6f-318d0cb961bd`',
  ),
  'state?': type('string').describe(
    'Query state could be "enqueued", "running", "completed", "failed".',
  ),
  'updated?': type('string').describe('Last updated timestamp for the query.'),
})

export type GoogleCloudApigeeV1AsyncQuery = typeof GoogleCloudApigeeV1AsyncQuerySchema.infer

export const GoogleCloudApigeeV1AsyncQueryResultViewSchema = type({
  'code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Error code when there is a failure.',
  ),
  'error?': type('string').describe('Error message when there is a failure.'),
  'metadata?': GoogleCloudApigeeV1QueryMetadataSchema.describe(
    'Metadata contains information like metrics, dimenstions etc of the AsyncQuery.',
  ),
  'rows?': type('unknown[]').describe(
    'Rows of query result. Each row is a JSON object. Example: {sum(message_count): 1, developer_app: "(not set)",…}',
  ),
  'state?': type('string').describe('State of retrieving ResultView.'),
})

export type GoogleCloudApigeeV1AsyncQueryResultView =
  typeof GoogleCloudApigeeV1AsyncQueryResultViewSchema.infer

export const GoogleCloudApigeeV1AttributesSchema = type({
  'attribute?': type(GoogleCloudApigeeV1AttributeSchema).array().describe('List of attributes.'),
})

export type GoogleCloudApigeeV1Attributes = typeof GoogleCloudApigeeV1AttributesSchema.infer

export const GoogleCloudApigeeV1CanaryEvaluationMetricLabelsSchema = type({
  'env?': type('string').describe('The environment ID associated with the metrics.'),
  'instance_id?': type('string').describe(
    'Required. The instance ID associated with the metrics. In Apigee Hybrid, the value is configured during installation.',
  ),
  'location?': type('string').describe('Required. The location associated with the metrics.'),
}).describe('Labels that can be used to filter Apigee metrics.')

export type GoogleCloudApigeeV1CanaryEvaluationMetricLabels =
  typeof GoogleCloudApigeeV1CanaryEvaluationMetricLabelsSchema.infer

export const GoogleCloudApigeeV1CanaryEvaluationSchema = type({
  'control?': type('string').describe('Required. The stable version that is serving requests.'),
  'createTime?': type('string').describe('Output only. Create time of the canary evaluation.'),
  'endTime?': type('string').describe("Required. End time for the evaluation's analysis."),
  'metricLabels?': GoogleCloudApigeeV1CanaryEvaluationMetricLabelsSchema.describe(
    'Required. Labels used to filter the metrics used for a canary evaluation.',
  ),
  'name?': type('string').describe('Output only. Name of the canary evalution.'),
  'startTime?': type('string').describe(
    "Required. Start time for the canary evaluation's analysis.",
  ),
  'state?': type("'STATE_UNSPECIFIED' | 'RUNNING' | 'SUCCEEDED'").describe(
    'Output only. The current state of the canary evaluation.',
  ),
  'treatment?': type('string').describe('Required. The newer version that is serving requests.'),
  'verdict?': type("'VERDICT_UNSPECIFIED' | 'NONE' | 'FAIL' | 'PASS'").describe(
    'Output only. The resulting verdict of the canary evaluations: NONE, PASS, or FAIL.',
  ),
}).describe(
  'CanaryEvaluation represents the canary analysis between two versions of the runtime that is serving requests.',
)

export type GoogleCloudApigeeV1CanaryEvaluation =
  typeof GoogleCloudApigeeV1CanaryEvaluationSchema.infer

export const GoogleCloudApigeeV1CommonNameConfigSchema = type({
  'matchWildCards?': 'boolean',
  'name?': 'string',
})

export type GoogleCloudApigeeV1CommonNameConfig =
  typeof GoogleCloudApigeeV1CommonNameConfigSchema.infer

export const GoogleCloudApigeeV1ComputeEnvironmentScoresRequestFilterSchema = type({
  'scorePath?': type('string').describe(
    'Optional. Return scores for this component. Example: "/org@myorg/envgroup@myenvgroup/env@myenv/proxies/proxy@myproxy/source"',
  ),
}).describe(
  'Filter scores by component path. Used custom filter instead of AIP-160 as the use cases are highly constrained and predictable.',
)

export type GoogleCloudApigeeV1ComputeEnvironmentScoresRequestFilter =
  typeof GoogleCloudApigeeV1ComputeEnvironmentScoresRequestFilterSchema.infer

export const GoogleTypeIntervalSchema = type({
  'endTime?': type('string').describe(
    'Optional. Exclusive end of the interval. If specified, a Timestamp matching this interval will have to be before the end.',
  ),
  'startTime?': type('string').describe(
    'Optional. Inclusive start of the interval. If specified, a Timestamp matching this interval will have to be the same or after the start.',
  ),
}).describe(
  'Represents a time interval, encoded as a Timestamp start (inclusive) and a Timestamp end (exclusive). The start must be less than or equal to the end. When the start equals the end, the interval is empty (matches no time). When both start and end are unspecified, the interval matches any time.',
)

export type GoogleTypeInterval = typeof GoogleTypeIntervalSchema.infer

export const GoogleCloudApigeeV1ComputeEnvironmentScoresRequestSchema = type({
  'filters?': type(GoogleCloudApigeeV1ComputeEnvironmentScoresRequestFilterSchema)
    .array()
    .describe(
      'Optional. Filters are used to filter scored components. Return all the components if no filter is mentioned. Example: [{ "scorePath": "/org@myorg/envgroup@myenvgroup/env@myenv/proxies/proxy@myproxy/source" }, { "scorePath": "/org@myorg/envgroup@myenvgroup/env@myenv/proxies/proxy@myproxy/target", }] This will return components with path: "/org@myorg/envgroup@myenvgroup/env@myenv/proxies/proxy@myproxy/source" OR "/org@myorg/envgroup@myenvgroup/env@myenv/proxies/proxy@myproxy/target"',
    ),
  'pageSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Optional. The maximum number of subcomponents to be returned in a single page. The service may return fewer than this value. If unspecified, at most 100 subcomponents will be returned in a single page.',
  ),
  'pageToken?': type('string').describe(
    'Optional. A token that can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
  'timeRange?': GoogleTypeIntervalSchema.describe(
    'Required. Time range for score calculation. At most 14 days of scores will be returned.',
  ),
}).describe('Request for ComputeEnvironmentScores.')

export type GoogleCloudApigeeV1ComputeEnvironmentScoresRequest =
  typeof GoogleCloudApigeeV1ComputeEnvironmentScoresRequestSchema.infer

export const GoogleCloudApigeeV1ScoreComponentRecommendationActionActionContextSchema = type({
  'documentationLink?': type('string').describe('Documentation link for the action.'),
}).describe('Action context are all the relevant details for the action.')

export type GoogleCloudApigeeV1ScoreComponentRecommendationActionActionContext =
  typeof GoogleCloudApigeeV1ScoreComponentRecommendationActionActionContextSchema.infer

export const GoogleCloudApigeeV1ScoreComponentRecommendationActionSchema = type({
  'actionContext?':
    GoogleCloudApigeeV1ScoreComponentRecommendationActionActionContextSchema.describe(
      'Action context for the action.',
    ),
  'description?': type('string').describe('Description of the action.'),
}).describe('Action to improve security score.')

export type GoogleCloudApigeeV1ScoreComponentRecommendationAction =
  typeof GoogleCloudApigeeV1ScoreComponentRecommendationActionSchema.infer

export const GoogleCloudApigeeV1ScoreComponentRecommendationSchema = type({
  'actions?': type(GoogleCloudApigeeV1ScoreComponentRecommendationActionSchema)
    .array()
    .describe('Actions for the recommendation to improve the security score.'),
  'description?': type('string').describe('Description of the recommendation.'),
  'impact?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Potential impact of this recommendation on the overall score. This denotes how important this recommendation is to improve the score.',
  ),
  'title?': type('string').describe('Title represents recommendation title.'),
}).describe('Recommendation based on security concerns and score.')

export type GoogleCloudApigeeV1ScoreComponentRecommendation =
  typeof GoogleCloudApigeeV1ScoreComponentRecommendationSchema.infer

export const GoogleCloudApigeeV1ScoreComponentSchema = type({
  'calculateTime?': type('string').describe('Time when score was calculated.'),
  'dataCaptureTime?': type('string').describe(
    'Time in the requested time period when data was last captured to compute the score.',
  ),
  'drilldownPaths?': type('string[]').describe('List of paths for next components.'),
  'recommendations?': type(GoogleCloudApigeeV1ScoreComponentRecommendationSchema)
    .array()
    .describe('List of recommendations to improve API security.'),
  'score?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Score for the component.',
  ),
  'scorePath?': type('string').describe(
    'Path of the component. Example: /org@myorg/envgroup@myenvgroup/proxies/proxy@myproxy',
  ),
}).describe('Component is an individual security element that is scored.')

export type GoogleCloudApigeeV1ScoreComponent = typeof GoogleCloudApigeeV1ScoreComponentSchema.infer

export const GoogleCloudApigeeV1ScoreSchema = type({
  'component?': GoogleCloudApigeeV1ScoreComponentSchema.describe(
    'Component containing score, recommendations and actions.',
  ),
  'subcomponents?': type(GoogleCloudApigeeV1ScoreComponentSchema)
    .array()
    .describe('List of all the drilldown score components.'),
  'timeRange?': GoogleTypeIntervalSchema.describe('Start and end time for the score.'),
}).describe('Represents Security Score.')

export type GoogleCloudApigeeV1Score = typeof GoogleCloudApigeeV1ScoreSchema.infer

export const GoogleCloudApigeeV1ComputeEnvironmentScoresResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A page token, received from a previous `ComputeScore` call. Provide this to retrieve the subsequent page.',
  ),
  'scores?': type(GoogleCloudApigeeV1ScoreSchema)
    .array()
    .describe('List of scores. One score per day.'),
}).describe('Response for ComputeEnvironmentScores.')

export type GoogleCloudApigeeV1ComputeEnvironmentScoresResponse =
  typeof GoogleCloudApigeeV1ComputeEnvironmentScoresResponseSchema.infer

export const GoogleCloudApigeeV1CreditDeveloperBalanceRequestSchema = type({
  'transactionAmount?': GoogleTypeMoneySchema.describe(
    'The amount of money to be credited. The wallet corresponding to the currency specified within `transaction_amount` will be updated. For example, if you specified `currency_code` within `transaction_amount` as "USD", then the amount would be added to the wallet which has the "USD" currency or if no such wallet exists, a new wallet will be created with the "USD" currency.',
  ),
  'transactionId?': type('string').describe(
    'Each transaction_id uniquely identifies a credit balance request. If multiple requests are received with the same transaction_id, only one of them will be considered.',
  ),
}).describe('Request for CreditDeveloperBalance.')

export type GoogleCloudApigeeV1CreditDeveloperBalanceRequest =
  typeof GoogleCloudApigeeV1CreditDeveloperBalanceRequestSchema.infer

export const GoogleCloudApigeeV1CustomReportMetricSchema = type({
  'function?': type('string').describe('aggregate function'),
  'name?': type('string').describe('name of the metric'),
}).describe(
  'This encapsulates a metric property of the form sum(message_count) where name is message_count and function is sum',
)

export type GoogleCloudApigeeV1CustomReportMetric =
  typeof GoogleCloudApigeeV1CustomReportMetricSchema.infer

export const GoogleCloudApigeeV1ReportPropertySchema = type({
  'property?': type('string').describe('name of the property'),
  'value?': type(GoogleCloudApigeeV1AttributeSchema).array().describe('property values'),
})

export type GoogleCloudApigeeV1ReportProperty = typeof GoogleCloudApigeeV1ReportPropertySchema.infer

export const GoogleCloudApigeeV1CustomReportSchema = type({
  'chartType?': type('string').describe('This field contains the chart type for the report'),
  'comments?': type('string[]').describe(
    'Legacy field: not used. This field contains a list of comments associated with custom report',
  ),
  'createdAt?': type('string').describe(
    'Output only. Unix time when the app was created json key: createdAt',
  ),
  'dimensions?': type('string[]').describe('This contains the list of dimensions for the report'),
  'displayName?': type('string').describe('This is the display name for the report'),
  'environment?': type('string').describe('Output only. Environment name'),
  'filter?': type('string').describe('This field contains the filter expression'),
  'fromTime?': type('string').describe(
    'Legacy field: not used. Contains the from time for the report',
  ),
  'lastModifiedAt?': type('string').describe(
    'Output only. Modified time of this entity as milliseconds since epoch. json key: lastModifiedAt',
  ),
  'lastViewedAt?': type('string').describe(
    'Output only. Last viewed time of this entity as milliseconds since epoch',
  ),
  'limit?': type('string').describe(
    'Legacy field: not used This field contains the limit for the result retrieved',
  ),
  'metrics?': type(GoogleCloudApigeeV1CustomReportMetricSchema)
    .array()
    .describe('Required. This contains the list of metrics'),
  'name?': type('string').describe(
    'Required. Unique identifier for the report T his is a legacy field used to encode custom report unique id',
  ),
  'offset?': type('string').describe(
    'Legacy field: not used. This field contains the offset for the data',
  ),
  'organization?': type('string').describe('Output only. Organization name'),
  'properties?': type(GoogleCloudApigeeV1ReportPropertySchema)
    .array()
    .describe('This field contains report properties such as ui metadata etc.'),
  'sortByCols?': type('string[]').describe(
    'Legacy field: not used much. Contains the list of sort by columns',
  ),
  'sortOrder?': type('string').describe(
    'Legacy field: not used much. Contains the sort order for the sort columns',
  ),
  'tags?': type('string[]').describe(
    'Legacy field: not used. This field contains a list of tags associated with custom report',
  ),
  'timeUnit?': type('string').describe(
    'This field contains the time unit of aggregation for the report',
  ),
  'toTime?': type('string').describe(
    'Legacy field: not used. Contains the end time for the report',
  ),
  'topk?': type('string').describe(
    'Legacy field: not used. This field contains the top k parameter value for restricting the result',
  ),
})

export type GoogleCloudApigeeV1CustomReport = typeof GoogleCloudApigeeV1CustomReportSchema.infer

export const GoogleCloudApigeeV1DataCollectorSchema = type({
  'createdAt?': type('string').describe(
    'Output only. The time at which the data collector was created in milliseconds since the epoch.',
  ),
  'description?': type('string').describe('A description of the data collector.'),
  'lastModifiedAt?': type('string').describe(
    'Output only. The time at which the Data Collector was last updated in milliseconds since the epoch.',
  ),
  'name?': type('string').describe('ID of the data collector. Must begin with `dc_`.'),
  'type?': type(
    "'TYPE_UNSPECIFIED' | 'INTEGER' | 'FLOAT' | 'STRING' | 'BOOLEAN' | 'DATETIME'",
  ).describe('Immutable. The type of data this data collector will collect.'),
}).describe('Data collector configuration.')

export type GoogleCloudApigeeV1DataCollector = typeof GoogleCloudApigeeV1DataCollectorSchema.infer

export const GoogleCloudApigeeV1DataCollectorConfigSchema = type({
  'name?': type('string').describe(
    'Name of the data collector in the following format: `organizations/{org}/datacollectors/{datacollector}`',
  ),
  'type?': type(
    "'TYPE_UNSPECIFIED' | 'INTEGER' | 'FLOAT' | 'STRING' | 'BOOLEAN' | 'DATETIME'",
  ).describe('Data type accepted by the data collector.'),
}).describe('Data collector and its configuration.')

export type GoogleCloudApigeeV1DataCollectorConfig =
  typeof GoogleCloudApigeeV1DataCollectorConfigSchema.infer

export const GoogleCloudApigeeV1DatastoreConfigSchema = type({
  'bucketName?': type('string').describe(
    'Name of the Cloud Storage bucket. Required for `gcs` target_type.',
  ),
  'datasetName?': type('string').describe(
    'BigQuery dataset name Required for `bigquery` target_type.',
  ),
  'path?': type('string').describe('Path of Cloud Storage bucket Required for `gcs` target_type.'),
  'projectId?': type('string').describe('Required. GCP project in which the datastore exists'),
  'tablePrefix?': type('string').describe(
    'Prefix of BigQuery table Required for `bigquery` target_type.',
  ),
}).describe('Configuration detail for datastore')

export type GoogleCloudApigeeV1DatastoreConfig =
  typeof GoogleCloudApigeeV1DatastoreConfigSchema.infer

export const GoogleCloudApigeeV1DatastoreSchema = type({
  'createTime?': type('string').describe(
    'Output only. Datastore create time, in milliseconds since the epoch of 1970-01-01T00:00:00Z',
  ),
  'datastoreConfig?': GoogleCloudApigeeV1DatastoreConfigSchema.describe(
    'Datastore Configurations.',
  ),
  'displayName?': type('string').describe('Required. Display name in UI'),
  'lastUpdateTime?': type('string').describe(
    'Output only. Datastore last update time, in milliseconds since the epoch of 1970-01-01T00:00:00Z',
  ),
  'org?': type('string').describe('Output only. Organization that the datastore belongs to'),
  'self?': type('string').describe(
    'Output only. Resource link of Datastore. Example: `/organizations/{org}/analytics/datastores/{uuid}`',
  ),
  'targetType?': type('string').describe(
    'Destination storage type. Supported types `gcs` or `bigquery`.',
  ),
}).describe(
  'The data store defines the connection to export data repository (Cloud Storage, BigQuery), including the credentials used to access the data repository.',
)

export type GoogleCloudApigeeV1Datastore = typeof GoogleCloudApigeeV1DatastoreSchema.infer

export const GoogleCloudApigeeV1DateRangeSchema = type({
  'end?': type('string').describe(
    'Required. End date (exclusive) of the data to export in the format `yyyy-mm-dd`. The date range ends at 00:00:00 UTC on the end date- which will not be in the output.',
  ),
  'start?': type('string').describe(
    'Required. Start date of the data to export in the format `yyyy-mm-dd`. The date range begins at 00:00:00 UTC on the start date.',
  ),
}).describe('Date range of the data to export.')

export type GoogleCloudApigeeV1DateRange = typeof GoogleCloudApigeeV1DateRangeSchema.infer

export const GoogleCloudApigeeV1DebugMaskSchema = type({
  'faultJSONPaths?': type('string[]').describe(
    'List of JSON paths that specify the JSON elements to be filtered from JSON payloads in error flows.',
  ),
  'faultXPaths?': type('string[]').describe(
    'List of XPaths that specify the XML elements to be filtered from XML payloads in error flows.',
  ),
  'name?': type('string').describe('Name of the debug mask.'),
  'namespaces?': type({ '[string]': 'string' }).describe('Map of namespaces to URIs.'),
  'requestJSONPaths?': type('string[]').describe(
    'List of JSON paths that specify the JSON elements to be filtered from JSON request message payloads.',
  ),
  'requestXPaths?': type('string[]').describe(
    'List of XPaths that specify the XML elements to be filtered from XML request message payloads.',
  ),
  'responseJSONPaths?': type('string[]').describe(
    'List of JSON paths that specify the JSON elements to be filtered from JSON response message payloads.',
  ),
  'responseXPaths?': type('string[]').describe(
    'List of XPaths that specify the XML elements to be filtered from XML response message payloads.',
  ),
  'variables?': type('string[]').describe(
    'List of variables that should be masked from the debug output.',
  ),
})

export type GoogleCloudApigeeV1DebugMask = typeof GoogleCloudApigeeV1DebugMaskSchema.infer

export const GoogleCloudApigeeV1DebugSessionSchema = type({
  'count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Optional. The number of request to be traced. Min = 1, Max = 15, Default = 10.',
  ),
  'createTime?': type('string').describe(
    'Output only. The first transaction creation timestamp, recorded by UAP.',
  ),
  'filter?': type('string').describe(
    'Optional. A conditional statement which is evaluated against the request message to determine if it should be traced. Syntax matches that of on API Proxy bundle flow Condition.',
  ),
  'name?': type('string').describe('A unique ID for this DebugSession.'),
  'timeout?': type('string').describe(
    'Optional. The time in seconds after which this DebugSession should end. This value will override the value in query param, if both are provided.',
  ),
  'tracesize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Optional. The maximum number of bytes captured from the response payload. Min = 0, Max = 5120, Default = 5120.',
  ),
  'validity?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "Optional. The length of time, in seconds, that this debug session is valid, starting from when it's received in the control plane. Min = 1, Max = 15, Default = 10.",
  ),
})

export type GoogleCloudApigeeV1DebugSession = typeof GoogleCloudApigeeV1DebugSessionSchema.infer

export const GoogleCloudApigeeV1PropertySchema = type({
  'name?': type('string').describe('The property key'),
  'value?': type('string').describe('The property value'),
}).describe('A single property entry in the Properties message.')

export type GoogleCloudApigeeV1Property = typeof GoogleCloudApigeeV1PropertySchema.infer

export const GoogleCloudApigeeV1PropertiesSchema = type({
  'property?': type(GoogleCloudApigeeV1PropertySchema)
    .array()
    .describe('List of all properties in the object'),
}).describe(
  'Message for compatibility with legacy Edge specification for Java Properties object in JSON.',
)

export type GoogleCloudApigeeV1Properties = typeof GoogleCloudApigeeV1PropertiesSchema.infer

export const GoogleCloudApigeeV1ResultSchema = type({
  'ActionResult?': type('string').describe(
    'Type of the action result. Can be one of the five: DebugInfo, RequestMessage, ResponseMessage, ErrorMessage, VariableAccess',
  ),
  'accessList?': type(GoogleCloudApigeeV1AccessSchema)
    .array()
    .describe(
      'A list of variable access actions agaist the api proxy. Supported values: Get, Set, Remove.',
    ),
  'content?': type('string').describe(
    'Error message content. for example, "content" : "{\\"fault\\":{\\"faultstring\\":\\"API timed out\\",\\"detail\\":{\\"errorcode\\":\\"flow.APITimedOut\\"}}}"',
  ),
  'headers?': type(GoogleCloudApigeeV1PropertySchema)
    .array()
    .describe(
      'A list of HTTP headers. for example, \'"headers" : [ { "name" : "Content-Length", "value" : "83" }, { "name" : "Content-Type", "value" : "application/json" } ]\'',
    ),
  'properties?': GoogleCloudApigeeV1PropertiesSchema.describe(
    'Name value pairs used for DebugInfo ActionResult.',
  ),
  'reasonPhrase?': type('string').describe('HTTP response phrase'),
  'statusCode?': type('string').describe('HTTP response code'),
  'timestamp?': type('string').describe(
    'Timestamp of when the result is recorded. Its format is dd-mm-yy hh:mm:ss:xxx. For example, `"timestamp" : "12-08-19 00:31:59:960"`',
  ),
  'uRI?': type('string').describe(
    'The relative path of the api proxy. for example, `"uRI" : "/iloveapis"`',
  ),
  'verb?': type('string').describe('HTTP method verb'),
}).describe(
  'Result is short for "action result", could be different types identified by "action_result" field. Supported types: 1. DebugInfo : generic debug info collected by runtime recorded as a list of properties. For example, the contents could be virtual host info, state change result, or execution metadata. Required fields : properties, timestamp 2. RequestMessage: information of a http request. Contains headers, request URI and http methods type.Required fields : headers, uri, verb 3. ResponseMessage: information of a http response. Contains headers, reason phrase and http status code. Required fields : headers, reasonPhrase, statusCode 4. ErrorMessage: information of a http error message. Contains detail error message, reason phrase and status code. Required fields : content, headers, reasonPhrase, statusCode 5. VariableAccess: a list of variable access actions, can be Get, Set and Remove. Required fields : accessList',
)

export type GoogleCloudApigeeV1Result = typeof GoogleCloudApigeeV1ResultSchema.infer

export const GoogleCloudApigeeV1PointSchema = type({
  'id?': type('string').describe('Name of a step in the transaction.'),
  'results?': type(GoogleCloudApigeeV1ResultSchema)
    .array()
    .describe('List of results extracted from a given debug point.'),
}).describe(
  'Point is a group of information collected by runtime plane at critical points of the message flow of the processed API request. This is a list of supported point IDs, categorized to three major buckets. For each category, debug points that we are currently supporting are listed below: - Flow status debug points: StateChange FlowInfo Condition Execution DebugMask Error - Flow control debug points: FlowCallout Paused Resumed FlowReturn BreakFlow Error - Runtime debug points: ScriptExecutor FlowCalloutStepDefinition CustomTarget StepDefinition Oauth2ServicePoint RaiseFault NodeJS The detail information of the given debug point is stored in a list of results.',
)

export type GoogleCloudApigeeV1Point = typeof GoogleCloudApigeeV1PointSchema.infer

export const GoogleCloudApigeeV1DebugSessionTransactionSchema = type({
  'completed?': type('boolean').describe(
    'Flag indicating whether a transaction is completed or not',
  ),
  'point?': type(GoogleCloudApigeeV1PointSchema)
    .array()
    .describe(
      'List of debug data collected by runtime plane at various defined points in the flow.',
    ),
}).describe(
  'A transaction contains all of the debug information of the entire message flow of an API call processed by the runtime plane. The information is collected and recorded at critical points of the message flow in the runtime apiproxy.',
)

export type GoogleCloudApigeeV1DebugSessionTransaction =
  typeof GoogleCloudApigeeV1DebugSessionTransactionSchema.infer

export const GoogleCloudApigeeV1DeleteCustomReportResponseSchema = type({
  'message?': type('string').describe('The response contains only a message field.'),
})

export type GoogleCloudApigeeV1DeleteCustomReportResponse =
  typeof GoogleCloudApigeeV1DeleteCustomReportResponseSchema.infer

export const GoogleRpcStatusSchema = type({
  'code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The status code, which should be an enum value of google.rpc.Code.',
  ),
  'details?': type(
    type({
      '[string]': type('unknown').describe(
        'Properties of the object. Contains field @type with type URL.',
      ),
    }),
  )
    .array()
    .describe(
      'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    ),
  'message?': type('string').describe(
    'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
  ),
}).describe(
  'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
)

export type GoogleRpcStatus = typeof GoogleRpcStatusSchema.infer

export const GoogleCloudApigeeV1InstanceDeploymentStatusDeployedRevisionSchema = type({
  'percentage?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Percentage of MP replicas reporting this revision.',
  ),
  'revision?': type('string').describe('API proxy revision reported as deployed.'),
}).describe('Revisions deployed in the MPs.')

export type GoogleCloudApigeeV1InstanceDeploymentStatusDeployedRevision =
  typeof GoogleCloudApigeeV1InstanceDeploymentStatusDeployedRevisionSchema.infer

export const GoogleCloudApigeeV1InstanceDeploymentStatusDeployedRouteSchema = type({
  'basepath?': type('string').describe('Base path in the routing table.'),
  'envgroup?': type('string').describe('Environment group where this route is installed.'),
  'environment?': type('string').describe(
    'Destination environment. This will be empty if the route is not yet reported.',
  ),
  'percentage?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Percentage of ingress replicas reporting this route.',
  ),
}).describe('Route deployed in the ingress routing table.')

export type GoogleCloudApigeeV1InstanceDeploymentStatusDeployedRoute =
  typeof GoogleCloudApigeeV1InstanceDeploymentStatusDeployedRouteSchema.infer

export const GoogleCloudApigeeV1InstanceDeploymentStatusSchema = type({
  'deployedRevisions?': type(GoogleCloudApigeeV1InstanceDeploymentStatusDeployedRevisionSchema)
    .array()
    .describe('Revisions currently deployed in MPs.'),
  'deployedRoutes?': type(GoogleCloudApigeeV1InstanceDeploymentStatusDeployedRouteSchema)
    .array()
    .describe(
      'Current routes deployed in the ingress routing table. A route which is missing will appear in `missing_routes`.',
    ),
  'instance?': type('string').describe('ID of the instance reporting the status.'),
}).describe('The status of a deployment as reported by a single instance.')

export type GoogleCloudApigeeV1InstanceDeploymentStatus =
  typeof GoogleCloudApigeeV1InstanceDeploymentStatusSchema.infer

export const GoogleCloudApigeeV1PodStatusSchema = type({
  'appVersion?': type('string').describe('Version of the application running in the pod.'),
  'deploymentStatus?': type('string').describe(
    'Status of the deployment. Valid values include: - `deployed`: Successful. - `error` : Failed. - `pending` : Pod has not yet reported on the deployment.',
  ),
  'deploymentStatusTime?': type('string').describe(
    'Time the deployment status was reported in milliseconds since epoch.',
  ),
  'deploymentTime?': type('string').describe(
    'Time the proxy was deployed in milliseconds since epoch.',
  ),
  'podName?': type('string').describe('Name of the pod which is reporting the status.'),
  'podStatus?': type('string').describe(
    'Overall status of the pod (not this specific deployment). Valid values include: - `active`: Up to date. - `stale` : Recently out of date. Pods that have not reported status in a long time are excluded from the output.',
  ),
  'podStatusTime?': type('string').describe(
    'Time the pod status was reported in milliseconds since epoch.',
  ),
  'statusCode?': type('string').describe('Code associated with the deployment status.'),
  'statusCodeDetails?': type('string').describe(
    'Human-readable message associated with the status code.',
  ),
})

export type GoogleCloudApigeeV1PodStatus = typeof GoogleCloudApigeeV1PodStatusSchema.infer

export const GoogleCloudApigeeV1DeploymentChangeReportRoutingDeploymentSchema = type({
  'apiProxy?': type('string').describe(
    'Name of the deployed API proxy revision containing the base path.',
  ),
  'basepath?': type('string').describe('Base path receiving traffic.'),
  'environment?': type('string').describe(
    'Name of the environment in which the proxy is deployed.',
  ),
  'revision?': type('string').describe(
    'Name of the deployed API proxy revision containing the base path.',
  ),
}).describe('Tuple representing a base path and the deployment containing it.')

export type GoogleCloudApigeeV1DeploymentChangeReportRoutingDeployment =
  typeof GoogleCloudApigeeV1DeploymentChangeReportRoutingDeploymentSchema.infer

export const GoogleCloudApigeeV1DeploymentChangeReportRoutingConflictSchema = type({
  'conflictingDeployment?':
    GoogleCloudApigeeV1DeploymentChangeReportRoutingDeploymentSchema.describe(
      'Existing base path/deployment causing the conflict.',
    ),
  'description?': type('string').describe('Human-readable description of this conflict.'),
  'environmentGroup?': type('string').describe(
    'Name of the environment group in which this conflict exists.',
  ),
}).describe(
  'Describes a routing conflict that may cause a deployment not to receive traffic at some base path.',
)

export type GoogleCloudApigeeV1DeploymentChangeReportRoutingConflict =
  typeof GoogleCloudApigeeV1DeploymentChangeReportRoutingConflictSchema.infer

export const GoogleCloudApigeeV1DeploymentSchema = type({
  'apiProxy?': type('string').describe('API proxy.'),
  'deployStartTime?': type('string').describe(
    'Time the API proxy was marked `deployed` in the control plane in millisconds since epoch.',
  ),
  'environment?': type('string').describe('Environment.'),
  'errors?': type(GoogleRpcStatusSchema)
    .array()
    .describe(
      'Errors reported for this deployment. Populated only when state == ERROR. **Note**: This field is displayed only when viewing deployment status.',
    ),
  'instances?': type(GoogleCloudApigeeV1InstanceDeploymentStatusSchema)
    .array()
    .describe(
      'Status reported by each runtime instance. **Note**: This field is displayed only when viewing deployment status.',
    ),
  'pods?': type(GoogleCloudApigeeV1PodStatusSchema)
    .array()
    .describe(
      'Status reported by runtime pods. **Note**: **This field is deprecated**. Runtime versions 1.3 and above report instance level status rather than pod status.',
    ),
  'revision?': type('string').describe('API proxy revision.'),
  'routeConflicts?': type(GoogleCloudApigeeV1DeploymentChangeReportRoutingConflictSchema)
    .array()
    .describe(
      "Conflicts in the desired state routing configuration. The presence of conflicts does not cause the state to be `ERROR`, but it will mean that some of the deployment's base paths are not routed to its environment. If the conflicts change, the state will transition to `PROGRESSING` until the latest configuration is rolled out to all instances. **Note**: This field is displayed only when viewing deployment status.",
    ),
  'serviceAccount?': type('string').describe(
    'The full resource name of Cloud IAM Service Account that this deployment is using, eg, `projects/-/serviceAccounts/{email}`.',
  ),
  'state?': type("'RUNTIME_STATE_UNSPECIFIED' | 'READY' | 'PROGRESSING' | 'ERROR'").describe(
    'Current state of the deployment. **Note**: This field is displayed only when viewing deployment status.',
  ),
})

export type GoogleCloudApigeeV1Deployment = typeof GoogleCloudApigeeV1DeploymentSchema.infer

export const GoogleCloudApigeeV1DeploymentChangeReportRoutingChangeSchema = type({
  'description?': type('string').describe('Human-readable description of this routing change.'),
  'environmentGroup?': type('string').describe(
    'Name of the environment group affected by this routing change.',
  ),
  'fromDeployment?': GoogleCloudApigeeV1DeploymentChangeReportRoutingDeploymentSchema.describe(
    'Base path/deployment that may stop receiving some traffic.',
  ),
  'shouldSequenceRollout?': type('boolean').describe(
    'Set to `true` if using sequenced rollout would make this routing change safer. **Note**: This does not necessarily imply that automated sequenced rollout mode is supported for the operation.',
  ),
  'toDeployment?': GoogleCloudApigeeV1DeploymentChangeReportRoutingDeploymentSchema.describe(
    'Base path/deployment that may start receiving that traffic. May be null if no deployment is able to receive the traffic.',
  ),
}).describe(
  'Describes a potential routing change that may occur as a result of some deployment operation.',
)

export type GoogleCloudApigeeV1DeploymentChangeReportRoutingChange =
  typeof GoogleCloudApigeeV1DeploymentChangeReportRoutingChangeSchema.infer

export const GoogleRpcPreconditionFailureViolationSchema = type({
  'description?': type('string').describe(
    'A description of how the precondition failed. Developers can use this description to understand how to fix the failure. For example: "Terms of service not accepted".',
  ),
  'subject?': type('string').describe(
    'The subject, relative to the type, that failed. For example, "google.com/cloud" relative to the "TOS" type would indicate which terms of service is being referenced.',
  ),
  'type?': type('string').describe(
    'The type of PreconditionFailure. We recommend using a service-specific enum type to define the supported precondition violation subjects. For example, "TOS" for "Terms of Service violation".',
  ),
}).describe('A message type used to describe a single precondition failure.')

export type GoogleRpcPreconditionFailureViolation =
  typeof GoogleRpcPreconditionFailureViolationSchema.infer

export const GoogleRpcPreconditionFailureSchema = type({
  'violations?': type(GoogleRpcPreconditionFailureViolationSchema)
    .array()
    .describe('Describes all precondition violations.'),
}).describe(
  'Describes what preconditions have failed. For example, if an RPC failed because it required the Terms of Service to be acknowledged, it could list the terms of service violation in the PreconditionFailure message.',
)

export type GoogleRpcPreconditionFailure = typeof GoogleRpcPreconditionFailureSchema.infer

export const GoogleCloudApigeeV1DeploymentChangeReportSchema = type({
  'routingChanges?': type(GoogleCloudApigeeV1DeploymentChangeReportRoutingChangeSchema)
    .array()
    .describe('All routing changes that may result from a deployment request.'),
  'routingConflicts?': type(GoogleCloudApigeeV1DeploymentChangeReportRoutingConflictSchema)
    .array()
    .describe('All base path conflicts detected for a deployment request.'),
  'validationErrors?': GoogleRpcPreconditionFailureSchema.describe(
    'Validation errors that would cause the deployment change request to be rejected.',
  ),
}).describe(
  'Response for GenerateDeployChangeReport and GenerateUndeployChangeReport. This report contains any validation failures that would cause the deployment to be rejected, as well changes and conflicts in routing that may occur due to the new deployment. The existence of a routing warning does not necessarily imply that the deployment request is bad, if the desired state of the deployment request is to effect a routing change. The primary purposes of the routing messages are: 1) To inform users of routing changes that may have an effect on traffic currently being routed to other existing deployments. 2) To warn users if some base path in the proxy will not receive traffic due to an existing deployment having already claimed that base path. The presence of routing conflicts/changes will not cause non-dry-run DeployApiProxy/UndeployApiProxy requests to be rejected.',
)

export type GoogleCloudApigeeV1DeploymentChangeReport =
  typeof GoogleCloudApigeeV1DeploymentChangeReportSchema.infer

export const GoogleCloudApigeeV1DeploymentConfigSchema = type({
  'attributes?': type({ '[string]': 'string' }).describe(
    'Additional key-value metadata for the deployment.',
  ),
  'basePath?': type('string').describe(
    'Base path where the application will be hosted. Defaults to "/".',
  ),
  'deploymentGroups?': type('string[]').describe(
    'The list of deployment groups in which this proxy should be deployed. Not currently populated for shared flows.',
  ),
  'endpoints?': type({ '[string]': 'string' }).describe(
    'A mapping from basepaths to proxy endpoint names in this proxy. Not populated for shared flows.',
  ),
  'location?': type('string').describe('Location of the API proxy bundle as a URI.'),
  'name?': type('string').describe(
    'Name of the API or shared flow revision to be deployed in the following format: `organizations/{org}/apis/{api}/revisions/{rev}` or `organizations/{org}/sharedflows/{sharedflow}/revisions/{rev}`',
  ),
  'proxyUid?': type('string').describe('Unique ID of the API proxy revision.'),
  'serviceAccount?': type('string').describe(
    'The service account identity associated with this deployment. If non-empty, will be in the following format: `projects/-/serviceAccounts/{account_email}`',
  ),
  'uid?': type('string').describe(
    'Unique ID. The ID will only change if the deployment is deleted and recreated.',
  ),
}).describe('NEXT ID: 11')

export type GoogleCloudApigeeV1DeploymentConfig =
  typeof GoogleCloudApigeeV1DeploymentConfigSchema.infer

export const GoogleCloudApigeeV1DeploymentGroupConfigSchema = type({
  'deploymentGroupType?': type(
    "'DEPLOYMENT_GROUP_TYPE_UNSPECIFIED' | 'STANDARD' | 'EXTENSIBLE'",
  ).describe('Type of the deployment group, which will be either Standard or Extensible.'),
  'name?': type('string').describe(
    'Name of the deployment group in the following format: `organizations/{org}/environments/{env}/deploymentGroups/{group}`.',
  ),
  'revisionId?': type('string').describe(
    'Revision number which can be used by the runtime to detect if the deployment group has changed between two versions.',
  ),
  'uid?': type('string').describe(
    'Unique ID. The ID will only change if the deployment group is deleted and recreated.',
  ),
}).describe(
  'DeploymentGroupConfig represents a deployment group that should be present in a particular environment.',
)

export type GoogleCloudApigeeV1DeploymentGroupConfig =
  typeof GoogleCloudApigeeV1DeploymentGroupConfigSchema.infer

export const GoogleCloudApigeeV1DeveloperSchema = type({
  'accessType?': type('string').describe('Access type.'),
  'appFamily?': type('string').describe('Developer app family.'),
  'apps?': type('string[]').describe('List of apps associated with the developer.'),
  'attributes?': type(GoogleCloudApigeeV1AttributeSchema)
    .array()
    .describe(
      'Optional. Developer attributes (name/value pairs). The custom attribute limit is 18.',
    ),
  'companies?': type('string[]').describe('List of companies associated with the developer.'),
  'createdAt?': type('string').describe(
    'Output only. Time at which the developer was created in milliseconds since epoch.',
  ),
  'developerId?': type('string').describe(
    'ID of the developer. **Note**: IDs are generated internally by Apigee and are not guaranteed to stay the same over time.',
  ),
  'email?': type('string').describe(
    'Required. Email address of the developer. This value is used to uniquely identify the developer in Apigee hybrid. Note that the email address has to be in lowercase only.',
  ),
  'firstName?': type('string').describe('Required. First name of the developer.'),
  'lastModifiedAt?': type('string').describe(
    'Output only. Time at which the developer was last modified in milliseconds since epoch.',
  ),
  'lastName?': type('string').describe('Required. Last name of the developer.'),
  'organizationName?': type('string').describe(
    'Output only. Name of the Apigee organization in which the developer resides.',
  ),
  'status?': type('string').describe(
    'Output only. Status of the developer. Valid values are `active` and `inactive`.',
  ),
  'userName?': type('string').describe(
    'Required. User name of the developer. Not used by Apigee hybrid.',
  ),
})

export type GoogleCloudApigeeV1Developer = typeof GoogleCloudApigeeV1DeveloperSchema.infer

export const GoogleCloudApigeeV1DeveloperAppSchema = type({
  'apiProducts?': type('string[]').describe(
    'List of API products associated with the developer app.',
  ),
  'appFamily?': type('string').describe('Developer app family.'),
  'appId?': type('string').describe('ID of the developer app.'),
  'attributes?': type(GoogleCloudApigeeV1AttributeSchema)
    .array()
    .describe('List of attributes for the developer app.'),
  'callbackUrl?': type('string').describe(
    'Callback URL used by OAuth 2.0 authorization servers to communicate authorization codes back to developer apps.',
  ),
  'createdAt?': type('string').describe(
    'Output only. Time the developer app was created in milliseconds since epoch.',
  ),
  'credentials?': type(GoogleCloudApigeeV1CredentialSchema)
    .array()
    .describe(
      'Output only. Set of credentials for the developer app consisting of the consumer key/secret pairs associated with the API products.',
    ),
  'developerId?': type('string').describe('ID of the developer.'),
  'keyExpiresIn?': type('string').describe(
    "Expiration time, in milliseconds, for the consumer key that is generated for the developer app. If not set or left to the default value of `-1`, the API key never expires. The expiration time can't be updated after it is set.",
  ),
  'lastModifiedAt?': type('string').describe(
    'Output only. Time the developer app was modified in milliseconds since epoch.',
  ),
  'name?': type('string').describe('Name of the developer app.'),
  'scopes?': type('string[]').describe(
    'Scopes to apply to the developer app. The specified scopes must already exist for the API product that you associate with the developer app.',
  ),
  'status?': type('string').describe(
    'Status of the credential. Valid values include `approved` or `revoked`.',
  ),
})

export type GoogleCloudApigeeV1DeveloperApp = typeof GoogleCloudApigeeV1DeveloperAppSchema.infer

export const GoogleCloudApigeeV1DeveloperAppKeySchema = type({
  'apiProducts?': type('unknown[]').describe(
    'List of API products for which the credential can be used. **Note**: Do not specify the list of API products when creating a consumer key and secret for a developer app. Instead, use the UpdateDeveloperAppKey API to make the association after the consumer key and secret are created.',
  ),
  'attributes?': type(GoogleCloudApigeeV1AttributeSchema)
    .array()
    .describe('List of attributes associated with the credential.'),
  'consumerKey?': type('string').describe('Consumer key.'),
  'consumerSecret?': type('string').describe('Secret key.'),
  'expiresAt?': type('string').describe(
    'Time the developer app expires in milliseconds since epoch.',
  ),
  'expiresInSeconds?': type('string').describe(
    "Input only. Expiration time, in seconds, for the consumer key. If not set or left to the default value of `-1`, the API key never expires. The expiration time can't be updated after it is set.",
  ),
  'issuedAt?': type('string').describe(
    'Time the developer app was created in milliseconds since epoch.',
  ),
  'scopes?': type('string[]').describe(
    'Scopes to apply to the app. The specified scope names must already be defined for the API product that you associate with the app.',
  ),
  'status?': type('string').describe(
    'Status of the credential. Valid values include `approved` or `revoked`.',
  ),
})

export type GoogleCloudApigeeV1DeveloperAppKey =
  typeof GoogleCloudApigeeV1DeveloperAppKeySchema.infer

export const GoogleCloudApigeeV1DeveloperBalanceWalletSchema = type({
  'balance?': GoogleTypeMoneySchema.describe(
    'Current remaining balance of the developer for a particular currency.',
  ),
  'lastCreditTime?': type('string').describe(
    'Output only. Time at which the developer last added credit to the account in milliseconds since epoch.',
  ),
}).describe('Wallet used to manage an account balance for a particular currency.')

export type GoogleCloudApigeeV1DeveloperBalanceWallet =
  typeof GoogleCloudApigeeV1DeveloperBalanceWalletSchema.infer

export const GoogleCloudApigeeV1DeveloperBalanceSchema = type({
  'wallets?': type(GoogleCloudApigeeV1DeveloperBalanceWalletSchema)
    .array()
    .describe(
      'Output only. List of all wallets. Each individual wallet stores the account balance for a particular currency.',
    ),
}).describe('Account balance for the developer.')

export type GoogleCloudApigeeV1DeveloperBalance =
  typeof GoogleCloudApigeeV1DeveloperBalanceSchema.infer

export const GoogleCloudApigeeV1DeveloperMonetizationConfigSchema = type({
  'billingType?': type("'BILLING_TYPE_UNSPECIFIED' | 'PREPAID' | 'POSTPAID'").describe(
    'Billing type.',
  ),
}).describe('Monetization configuration for the developer.')

export type GoogleCloudApigeeV1DeveloperMonetizationConfig =
  typeof GoogleCloudApigeeV1DeveloperMonetizationConfigSchema.infer

export const GoogleCloudApigeeV1DeveloperSubscriptionSchema = type({
  'apiproduct?': type('string').describe(
    'Name of the API product for which the developer is purchasing a subscription.',
  ),
  'createdAt?': type('string').describe(
    'Output only. Time when the API product subscription was created in milliseconds since epoch.',
  ),
  'endTime?': type('string').describe(
    'Time when the API product subscription ends in milliseconds since epoch.',
  ),
  'lastModifiedAt?': type('string').describe(
    'Output only. Time when the API product subscription was last modified in milliseconds since epoch.',
  ),
  'name?': type('string').describe('Output only. Name of the API product subscription.'),
  'startTime?': type('string').describe(
    'Time when the API product subscription starts in milliseconds since epoch.',
  ),
}).describe('Structure of a DeveloperSubscription.')

export type GoogleCloudApigeeV1DeveloperSubscription =
  typeof GoogleCloudApigeeV1DeveloperSubscriptionSchema.infer

export const GoogleCloudApigeeV1MetricSchema = type({
  'name?': type('string').describe('Metric name.'),
  'values?': type('unknown[]').describe(
    'List of metric values. Possible value formats include: `"values":["39.0"]` or `"values":[ { "value": "39.0", "timestamp": 1232434354} ]`',
  ),
}).describe(
  'Encapsulates the metric data point. For example: ```{ "name": "sum(message_count)", "values" : [ { "timestamp": 1549004400000, "value": "39.0" }, { "timestamp" : 1548997200000, "value" : "0.0" } ] }``` or ```{ "name": "sum(message_count)", "values" : ["39.0"] }```',
)

export type GoogleCloudApigeeV1Metric = typeof GoogleCloudApigeeV1MetricSchema.infer

export const GoogleCloudApigeeV1DimensionMetricSchema = type({
  'metrics?': type(GoogleCloudApigeeV1MetricSchema).array().describe('List of metrics.'),
  'name?': type('string').describe('Name of the dimension.'),
}).describe('Encapsulates a metric grouped by dimension.')

export type GoogleCloudApigeeV1DimensionMetric =
  typeof GoogleCloudApigeeV1DimensionMetricSchema.infer

export const GoogleCloudApigeeV1EndpointAttachmentSchema = type({
  'connectionState?': type(
    "'CONNECTION_STATE_UNSPECIFIED' | 'UNAVAILABLE' | 'PENDING' | 'ACCEPTED' | 'REJECTED' | 'CLOSED' | 'FROZEN' | 'NEEDS_ATTENTION'",
  ).describe('Output only. State of the endpoint attachment connection to the service attachment.'),
  'host?': type('string').describe(
    'Output only. Host that can be used in either the HTTP target endpoint directly or as the host in target server.',
  ),
  'location?': type('string').describe('Required. Location of the endpoint attachment.'),
  'name?': type('string').describe(
    'Name of the endpoint attachment. Use the following structure in your request: `organizations/{org}/endpointAttachments/{endpoint_attachment}`',
  ),
  'serviceAttachment?': type('string').describe(
    'Format: projects/*/regions/*/serviceAttachments/*',
  ),
  'state?': type("'STATE_UNSPECIFIED' | 'CREATING' | 'ACTIVE' | 'DELETING' | 'UPDATING'").describe(
    'Output only. State of the endpoint attachment. Values other than `ACTIVE` mean the resource is not ready to use.',
  ),
}).describe(
  'Apigee endpoint attachment. For more information, see [Southbound networking patterns] (https://cloud.google.com/apigee/docs/api-platform/architecture/southbound-networking-patterns-endpoints).',
)

export type GoogleCloudApigeeV1EndpointAttachment =
  typeof GoogleCloudApigeeV1EndpointAttachmentSchema.infer

export const GoogleCloudApigeeV1EndpointChainingRuleSchema = type({
  'deploymentGroup?': type('string').describe(
    'The deployment group to target for cross-shard chaining calls to these proxies.',
  ),
  'proxyIds?': type('string[]').describe(
    'List of proxy ids which may be found in the given deployment group.',
  ),
}).describe(
  'EndpointChainingRule specifies the proxies contained in a particular deployment group, so that other deployment groups can find them in chaining calls.',
)

export type GoogleCloudApigeeV1EndpointChainingRule =
  typeof GoogleCloudApigeeV1EndpointChainingRuleSchema.infer

export const GoogleCloudApigeeV1NodeConfigSchema = type({
  'currentAggregateNodeCount?': type('string').describe(
    'Output only. The current total number of gateway nodes that each environment currently has across all instances.',
  ),
  'maxNodeCount?': type('string').describe(
    'Optional. The maximum total number of gateway nodes that the is reserved for all instances that has the specified environment. If not specified, the default is determined by the recommended maximum number of nodes for that gateway.',
  ),
  'minNodeCount?': type('string').describe(
    'Optional. The minimum total number of gateway nodes that the is reserved for all instances that has the specified environment. If not specified, the default is determined by the recommended minimum number of nodes for that gateway.',
  ),
}).describe('NodeConfig for setting the min/max number of nodes associated with the environment.')

export type GoogleCloudApigeeV1NodeConfig = typeof GoogleCloudApigeeV1NodeConfigSchema.infer

export const GoogleCloudApigeeV1EnvironmentSchema = type({
  'apiProxyType?': type("'API_PROXY_TYPE_UNSPECIFIED' | 'PROGRAMMABLE' | 'CONFIGURABLE'").describe(
    'Optional. API Proxy type supported by the environment. The type can be set when creating the Environment and cannot be changed.',
  ),
  'createdAt?': type('string').describe(
    'Output only. Creation time of this environment as milliseconds since epoch.',
  ),
  'deploymentType?': type("'DEPLOYMENT_TYPE_UNSPECIFIED' | 'PROXY' | 'ARCHIVE'").describe(
    'Optional. Deployment type supported by the environment. The deployment type can be set when creating the environment and cannot be changed. When you enable archive deployment, you will be **prevented from performing** a [subset of actions](/apigee/docs/api-platform/local-development/overview#prevented-actions) within the environment, including: * Managing the deployment of API proxy or shared flow revisions * Creating, updating, or deleting resource files * Creating, updating, or deleting target servers',
  ),
  'description?': type('string').describe('Optional. Description of the environment.'),
  'displayName?': type('string').describe('Optional. Display name for this environment.'),
  'forwardProxyUri?': type('string').describe(
    'Optional. Url of the forward proxy to be applied to the runtime instances in this environment. Must be in the format of {scheme}://{hostname}:{port}. Note that scheme must be one of "http" or "https", and port must be supplied.',
  ),
  'lastModifiedAt?': type('string').describe(
    'Output only. Last modification time of this environment as milliseconds since epoch.',
  ),
  'name?': type('string').describe(
    'Required. Name of the environment. Values must match the regular expression `^[.\\\\p{Alnum}-_]{1,255}$`',
  ),
  'nodeConfig?': GoogleCloudApigeeV1NodeConfigSchema.describe(
    'Optional. NodeConfig of the environment.',
  ),
  'properties?': GoogleCloudApigeeV1PropertiesSchema.describe(
    'Optional. Key-value pairs that may be used for customizing the environment.',
  ),
  'state?': type("'STATE_UNSPECIFIED' | 'CREATING' | 'ACTIVE' | 'DELETING' | 'UPDATING'").describe(
    'Output only. State of the environment. Values other than ACTIVE means the resource is not ready to use.',
  ),
})

export type GoogleCloudApigeeV1Environment = typeof GoogleCloudApigeeV1EnvironmentSchema.infer

export const GoogleCloudApigeeV1FlowHookConfigSchema = type({
  'continueOnError?': type('boolean').describe(
    'Flag that specifies whether the flow should abort after an error in the flow hook. Defaults to `true` (continue on error).',
  ),
  'name?': type('string').describe(
    'Name of the flow hook in the following format: `organizations/{org}/environments/{env}/flowhooks/{point}`. Valid `point` values include: `PreProxyFlowHook`, `PostProxyFlowHook`, `PreTargetFlowHook`, and `PostTargetFlowHook`',
  ),
  'sharedFlowName?': type('string').describe(
    'Name of the shared flow to invoke in the following format: `organizations/{org}/sharedflows/{sharedflow}`',
  ),
})

export type GoogleCloudApigeeV1FlowHookConfig = typeof GoogleCloudApigeeV1FlowHookConfigSchema.infer

export const GoogleCloudApigeeV1KeystoreConfigSchema = type({
  'aliases?': type(GoogleCloudApigeeV1AliasRevisionConfigSchema)
    .array()
    .describe('Aliases in the keystore.'),
  'name?': type('string').describe(
    'Resource name in the following format: `organizations/{org}/environments/{env}/keystores/{keystore}`',
  ),
})

export type GoogleCloudApigeeV1KeystoreConfig = typeof GoogleCloudApigeeV1KeystoreConfigSchema.infer

export const GoogleCloudApigeeV1ReferenceConfigSchema = type({
  'name?': type('string').describe(
    'Name of the reference in the following format: `organizations/{org}/environments/{env}/references/{reference}`',
  ),
  'resourceName?': type('string').describe(
    'Name of the referenced resource in the following format: `organizations/{org}/environments/{env}/keystores/{keystore}` Only references to keystore resources are supported.',
  ),
})

export type GoogleCloudApigeeV1ReferenceConfig =
  typeof GoogleCloudApigeeV1ReferenceConfigSchema.infer

export const GoogleCloudApigeeV1ResourceConfigSchema = type({
  'location?': type('string').describe('Location of the resource as a URI.'),
  'name?': type('string').describe(
    'Resource name in the following format: `organizations/{org}/environments/{env}/resourcefiles/{type}/{file}/revisions/{rev}` Only environment-scoped resource files are supported.',
  ),
})

export type GoogleCloudApigeeV1ResourceConfig = typeof GoogleCloudApigeeV1ResourceConfigSchema.infer

export const GoogleCloudApigeeV1KeyAliasReferenceSchema = type({
  'aliasId?': type('string').describe(
    'Alias ID. Must exist in the keystore referred to by the reference.',
  ),
  'reference?': type('string').describe(
    'Reference name in the following format: `organizations/{org}/environments/{env}/references/{reference}`',
  ),
})

export type GoogleCloudApigeeV1KeyAliasReference =
  typeof GoogleCloudApigeeV1KeyAliasReferenceSchema.infer

export const GoogleCloudApigeeV1TlsInfoConfigSchema = type({
  'ciphers?': type('string[]').describe('List of ciphers that are granted access.'),
  'clientAuthEnabled?': type('boolean').describe(
    'Flag that specifies whether client-side authentication is enabled for the target server. Enables two-way TLS.',
  ),
  'commonName?': GoogleCloudApigeeV1CommonNameConfigSchema.describe(
    'Common name to validate the target server against.',
  ),
  'enabled?': type('boolean').describe(
    'Flag that specifies whether one-way TLS is enabled. Set to `true` to enable one-way TLS.',
  ),
  'ignoreValidationErrors?': type('boolean').describe(
    'Flag that specifies whether to ignore TLS certificate validation errors. Set to `true` to ignore errors.',
  ),
  'keyAlias?': type('string').describe(
    'Name of the alias used for client-side authentication in the following format: `organizations/{org}/environments/{env}/keystores/{keystore}/aliases/{alias}`',
  ),
  'keyAliasReference?': GoogleCloudApigeeV1KeyAliasReferenceSchema.describe(
    'Reference name and alias pair to use for client-side authentication.',
  ),
  'protocols?': type('string[]').describe('List of TLS protocols that are granted access.'),
  'trustStore?': type('string').describe(
    'Name of the keystore or keystore reference containing trusted certificates for the server in the following format: `organizations/{org}/environments/{env}/keystores/{keystore}` or `organizations/{org}/environments/{env}/references/{reference}`',
  ),
})

export type GoogleCloudApigeeV1TlsInfoConfig = typeof GoogleCloudApigeeV1TlsInfoConfigSchema.infer

export const GoogleCloudApigeeV1TargetServerConfigSchema = type({
  'enabled?': type('boolean').describe(
    'Whether the target server is enabled. An empty/omitted value for this field should be interpreted as true.',
  ),
  'host?': type('string').describe('Host name of the target server.'),
  'name?': type('string').describe(
    'Target server revision name in the following format: `organizations/{org}/environments/{env}/targetservers/{targetserver}/revisions/{rev}`',
  ),
  'port?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Port number for the target server.',
  ),
  'protocol?': type("'PROTOCOL_UNSPECIFIED' | 'HTTP' | 'GRPC'").describe(
    'The protocol used by this target server.',
  ),
  'tlsInfo?': GoogleCloudApigeeV1TlsInfoConfigSchema.describe(
    'TLS settings for the target server.',
  ),
})

export type GoogleCloudApigeeV1TargetServerConfig =
  typeof GoogleCloudApigeeV1TargetServerConfigSchema.infer

export const GoogleCloudApigeeV1RuntimeTraceSamplingConfigSchema = type({
  'sampler?': type("'SAMPLER_UNSPECIFIED' | 'OFF' | 'PROBABILITY'").describe(
    'Sampler of distributed tracing. OFF is the default value.',
  ),
  'samplingRate?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Field sampling rate. This value is only applicable when using the PROBABILITY sampler. The supported values are > 0 and <= 0.5.',
    ),
}).describe(
  'NEXT ID: 3 RuntimeTraceSamplingConfig represents the detail settings of distributed tracing. Only the fields that are defined in the distributed trace configuration can be overridden using the distribute trace configuration override APIs.',
)

export type GoogleCloudApigeeV1RuntimeTraceSamplingConfig =
  typeof GoogleCloudApigeeV1RuntimeTraceSamplingConfigSchema.infer

export const GoogleCloudApigeeV1RuntimeTraceConfigOverrideSchema = type({
  'apiProxy?': type('string').describe(
    'Name of the API proxy that will have its trace configuration overridden following format: `organizations/{org}/apis/{api}`',
  ),
  'name?': type('string').describe(
    'Name of the trace config override in the following format: `organizations/{org}/environment/{env}/traceConfig/overrides/{override}`',
  ),
  'revisionCreateTime?': type('string').describe(
    'The timestamp that the revision was created or updated.',
  ),
  'revisionId?': type('string').describe(
    'Revision number which can be used by the runtime to detect if the trace config override has changed between two versions.',
  ),
  'samplingConfig?': GoogleCloudApigeeV1RuntimeTraceSamplingConfigSchema.describe(
    'Trace configuration override for a specific API proxy in an environment.',
  ),
  'uid?': type('string').describe(
    'Unique ID for the configuration override. The ID will only change if the override is deleted and recreated. Corresponds to name\'s "override" field.',
  ),
}).describe('NEXT ID: 7 Trace configuration override for a specific API proxy in an environment.')

export type GoogleCloudApigeeV1RuntimeTraceConfigOverride =
  typeof GoogleCloudApigeeV1RuntimeTraceConfigOverrideSchema.infer

export const GoogleCloudApigeeV1RuntimeTraceConfigSchema = type({
  'endpoint?': type('string').describe('Endpoint of the exporter.'),
  'exporter?': type("'EXPORTER_UNSPECIFIED' | 'JAEGER' | 'CLOUD_TRACE'").describe(
    'Exporter that is used to view the distributed trace captured using OpenCensus. An exporter sends traces to any backend that is capable of consuming them. Recorded spans can be exported by registered exporters.',
  ),
  'name?': type('string').describe(
    'Name of the trace config in the following format: `organizations/{org}/environment/{env}/traceConfig`',
  ),
  'overrides?': type(GoogleCloudApigeeV1RuntimeTraceConfigOverrideSchema)
    .array()
    .describe('List of trace configuration overrides for spicific API proxies.'),
  'revisionCreateTime?': type('string').describe(
    'The timestamp that the revision was created or updated.',
  ),
  'revisionId?': type('string').describe(
    'Revision number which can be used by the runtime to detect if the trace config has changed between two versions.',
  ),
  'samplingConfig?': GoogleCloudApigeeV1RuntimeTraceSamplingConfigSchema.describe(
    'Trace configuration for all API proxies in an environment.',
  ),
}).describe(
  'NEXT ID: 8 RuntimeTraceConfig defines the configurations for distributed trace in an environment.',
)

export type GoogleCloudApigeeV1RuntimeTraceConfig =
  typeof GoogleCloudApigeeV1RuntimeTraceConfigSchema.infer

export const GoogleCloudApigeeV1EnvironmentConfigSchema = type({
  'arcConfigLocation?': type('string').describe(
    'The location for the config blob of API Runtime Control, aka Envoy Adapter, for op-based authentication as a URI, e.g. a Cloud Storage URI. This is only used by Envoy-based gateways.',
  ),
  'createTime?': type('string').describe('Time that the environment configuration was created.'),
  'dataCollectors?': type(GoogleCloudApigeeV1DataCollectorConfigSchema)
    .array()
    .describe('List of data collectors used by the deployments in the environment.'),
  'debugMask?': GoogleCloudApigeeV1DebugMaskSchema.describe(
    'Debug mask that applies to all deployments in the environment.',
  ),
  'deploymentGroups?': type(GoogleCloudApigeeV1DeploymentGroupConfigSchema)
    .array()
    .describe('List of deployment groups in the environment.'),
  'deployments?': type(GoogleCloudApigeeV1DeploymentConfigSchema)
    .array()
    .describe('List of deployments in the environment.'),
  'envScopedRevisionId?': type('string').describe(
    'Revision ID for environment-scoped resources (e.g. target servers, keystores) in this config. This ID will increment any time a resource not scoped to a deployment group changes.',
  ),
  'featureFlags?': type({ '[string]': 'string' }).describe(
    'Feature flags inherited from the organization and environment.',
  ),
  'flowhooks?': type(GoogleCloudApigeeV1FlowHookConfigSchema)
    .array()
    .describe('List of flow hooks in the environment.'),
  'forwardProxyUri?': type('string').describe(
    "The forward proxy's url to be used by the runtime. When set, runtime will send requests to the target via the given forward proxy. This is only used by programmable gateways.",
  ),
  'gatewayConfigLocation?': type('string').describe(
    'The location for the gateway config blob as a URI, e.g. a Cloud Storage URI. This is only used by Envoy-based gateways.',
  ),
  'keystores?': type(GoogleCloudApigeeV1KeystoreConfigSchema)
    .array()
    .describe('List of keystores in the environment.'),
  'name?': type('string').describe(
    'Name of the environment configuration in the following format: `organizations/{org}/environments/{env}/configs/{config}`',
  ),
  'provider?': type('string').describe(
    'Used by the Control plane to add context information to help detect the source of the document during diagnostics and debugging.',
  ),
  'pubsubTopic?': type('string').describe('Name of the PubSub topic for the environment.'),
  'resourceReferences?': type(GoogleCloudApigeeV1ReferenceConfigSchema)
    .array()
    .describe('List of resource references in the environment.'),
  'resources?': type(GoogleCloudApigeeV1ResourceConfigSchema)
    .array()
    .describe('List of resource versions in the environment.'),
  'revisionId?': type('string').describe(
    'Revision ID of the environment configuration. The higher the value, the more recently the configuration was deployed.',
  ),
  'sequenceNumber?': type('string').describe('DEPRECATED: Use revision_id.'),
  'targets?': type(GoogleCloudApigeeV1TargetServerConfigSchema)
    .array()
    .describe(
      'List of target servers in the environment. Disabled target servers are not displayed.',
    ),
  'traceConfig?': GoogleCloudApigeeV1RuntimeTraceConfigSchema.describe(
    'Trace configurations. Contains config for the environment and config overrides for specific API proxies.',
  ),
  'uid?': type('string').describe(
    'Unique ID for the environment configuration. The ID will only change if the environment is deleted and recreated.',
  ),
})

export type GoogleCloudApigeeV1EnvironmentConfig =
  typeof GoogleCloudApigeeV1EnvironmentConfigSchema.infer

export const GoogleCloudApigeeV1EnvironmentGroupSchema = type({
  'createdAt?': type('string').describe(
    'Output only. The time at which the environment group was created as milliseconds since epoch.',
  ),
  'hostnames?': type('string[]').describe('Required. Host names for this environment group.'),
  'lastModifiedAt?': type('string').describe(
    'Output only. The time at which the environment group was last updated as milliseconds since epoch.',
  ),
  'name?': type('string').describe('ID of the environment group.'),
  'state?': type("'STATE_UNSPECIFIED' | 'CREATING' | 'ACTIVE' | 'DELETING' | 'UPDATING'").describe(
    'Output only. State of the environment group. Values other than ACTIVE means the resource is not ready to use.',
  ),
}).describe(
  'EnvironmentGroup configuration. An environment group is used to group one or more Apigee environments under a single host name.',
)

export type GoogleCloudApigeeV1EnvironmentGroup =
  typeof GoogleCloudApigeeV1EnvironmentGroupSchema.infer

export const GoogleCloudApigeeV1EnvironmentGroupAttachmentSchema = type({
  'createdAt?': type('string').describe(
    'Output only. The time at which the environment group attachment was created as milliseconds since epoch.',
  ),
  'environment?': type('string').describe('Required. ID of the attached environment.'),
  'environmentGroupId?': type('string').describe('Output only. ID of the environment group.'),
  'name?': type('string').describe('ID of the environment group attachment.'),
}).describe(
  'EnvironmentGroupAttachment is a resource which defines an attachment of an environment to an environment group.',
)

export type GoogleCloudApigeeV1EnvironmentGroupAttachment =
  typeof GoogleCloudApigeeV1EnvironmentGroupAttachmentSchema.infer

export const GoogleCloudApigeeV1RoutingRuleSchema = type({
  'basepath?': type('string').describe(
    'URI path prefix used to route to the specified environment. May contain one or more wildcards. For example, path segments consisting of a single `*` character will match any string.',
  ),
  'deploymentGroup?': type('string').describe(
    'Name of a deployment group in an environment bound to the environment group in the following format: `organizations/{org}/environment/{env}/deploymentGroups/{group}` Only one of environment or deployment_group will be set.',
  ),
  'envGroupRevision?': type('string').describe(
    'The env group config revision_id when this rule was added or last updated. This value is set when the rule is created and will only update if the the environment_id changes. It is used to determine if the runtime is up to date with respect to this rule. This field is omitted from the IngressConfig unless the GetDeployedIngressConfig API is called with view=FULL.',
  ),
  'environment?': type('string').describe(
    'Name of an environment bound to the environment group in the following format: `organizations/{org}/environments/{env}`. Only one of environment or deployment_group will be set.',
  ),
  'otherTargets?': type('string[]').describe(
    'Conflicting targets, which will be resource names specifying either deployment groups or environments.',
  ),
  'receiver?': type('string').describe(
    'The resource name of the proxy revision that is receiving this basepath in the following format: `organizations/{org}/apis/{api}/revisions/{rev}`. This field is omitted from the IngressConfig unless the GetDeployedIngressConfig API is called with view=FULL.',
  ),
  'updateTime?': type('string').describe(
    'The unix timestamp when this rule was updated. This is updated whenever env_group_revision is updated. This field is omitted from the IngressConfig unless the GetDeployedIngressConfig API is called with view=FULL.',
  ),
})

export type GoogleCloudApigeeV1RoutingRule = typeof GoogleCloudApigeeV1RoutingRuleSchema.infer

export const GoogleCloudApigeeV1EnvironmentGroupConfigSchema = type({
  'endpointChainingRules?': type(GoogleCloudApigeeV1EndpointChainingRuleSchema)
    .array()
    .describe('A list of proxies in each deployment group for proxy chaining calls.'),
  'hostnames?': type('string[]').describe('Host names for the environment group.'),
  'location?': type('string').describe(
    'When this message appears in the top-level IngressConfig, this field will be populated in lieu of the inlined routing_rules and hostnames fields. Some URL for downloading the full EnvironmentGroupConfig for this group.',
  ),
  'name?': type('string').describe(
    'Name of the environment group in the following format: `organizations/{org}/envgroups/{envgroup}`.',
  ),
  'revisionId?': type('string').describe(
    'Revision id that defines the ordering of the EnvironmentGroupConfig resource. The higher the revision, the more recently the configuration was deployed.',
  ),
  'routingRules?': type(GoogleCloudApigeeV1RoutingRuleSchema)
    .array()
    .describe(
      "Ordered list of routing rules defining how traffic to this environment group's hostnames should be routed to different environments.",
    ),
  'uid?': type('string').describe(
    'A unique id for the environment group config that will only change if the environment group is deleted and recreated.',
  ),
}).describe(
  'EnvironmentGroupConfig is a revisioned snapshot of an EnvironmentGroup and its associated routing rules.',
)

export type GoogleCloudApigeeV1EnvironmentGroupConfig =
  typeof GoogleCloudApigeeV1EnvironmentGroupConfigSchema.infer

export const GoogleCloudApigeeV1ExpireDeveloperSubscriptionRequestSchema = type({}).describe(
  'Request for ExpireDeveloperSubscription.',
)

export type GoogleCloudApigeeV1ExpireDeveloperSubscriptionRequest =
  typeof GoogleCloudApigeeV1ExpireDeveloperSubscriptionRequestSchema.infer

export const GoogleCloudApigeeV1ExportSchema = type({
  'created?': type('string').describe('Output only. Time the export job was created.'),
  'datastoreName?': type('string').describe(
    'Name of the datastore that is the destination of the export job [datastore]',
  ),
  'description?': type('string').describe('Description of the export job.'),
  'error?': type('string').describe('Output only. Error is set when export fails'),
  'executionTime?': type('string').describe(
    'Output only. Execution time for this export job. If the job is still in progress, it will be set to the amount of time that has elapsed since`created`, in seconds. Else, it will set to (`updated` - `created`), in seconds.',
  ),
  'name?': type('string').describe('Display name of the export job.'),
  'self?': type('string').describe(
    'Output only. Self link of the export job. A URI that can be used to retrieve the status of an export job. Example: `/organizations/myorg/environments/myenv/analytics/exports/9cfc0d85-0f30-46d6-ae6f-318d0cb961bd`',
  ),
  'state?': type('string').describe(
    'Output only. Status of the export job. Valid values include `enqueued`, `running`, `completed`, and `failed`.',
  ),
  'updated?': type('string').describe('Output only. Time the export job was last updated.'),
}).describe('Details of an export job.')

export type GoogleCloudApigeeV1Export = typeof GoogleCloudApigeeV1ExportSchema.infer

export const GoogleCloudApigeeV1ExportRequestSchema = type({
  'csvDelimiter?': type('string').describe(
    'Optional. Delimiter used in the CSV file, if `outputFormat` is set to `csv`. Defaults to the `,` (comma) character. Supported delimiter characters include comma (`,`), pipe (`|`), and tab (`\\t`).',
  ),
  'datastoreName?': type('string').describe('Required. Name of the preconfigured datastore.'),
  'dateRange?': GoogleCloudApigeeV1DateRangeSchema.describe(
    'Required. Date range of the data to export.',
  ),
  'description?': type('string').describe('Optional. Description of the export job.'),
  'name?': type('string').describe('Required. Display name of the export job.'),
  'outputFormat?': type('string').describe(
    'Optional. Output format of the export. Valid values include: `csv` or `json`. Defaults to `json`. Note: Configure the delimiter for CSV output using the `csvDelimiter` property.',
  ),
}).describe('Request body for [CreateExportRequest]')

export type GoogleCloudApigeeV1ExportRequest = typeof GoogleCloudApigeeV1ExportRequestSchema.infer

export const GoogleCloudApigeeV1FlowHookSchema = type({
  'continueOnError?': type('boolean').describe(
    'Optional. Flag that specifies whether execution should continue if the flow hook throws an exception. Set to `true` to continue execution. Set to `false` to stop execution if the flow hook throws an exception. Defaults to `true`.',
  ),
  'description?': type('string').describe('Description of the flow hook.'),
  'flowHookPoint?': type('string').describe(
    'Output only. Where in the API call flow the flow hook is invoked. Must be one of `PreProxyFlowHook`, `PostProxyFlowHook`, `PreTargetFlowHook`, or `PostTargetFlowHook`.',
  ),
  'sharedFlow?': type('string').describe(
    'Shared flow attached to this flow hook, or empty if there is none attached.',
  ),
})

export type GoogleCloudApigeeV1FlowHook = typeof GoogleCloudApigeeV1FlowHookSchema.infer

export const GoogleCloudApigeeV1GenerateDownloadUrlRequestSchema = type({}).describe(
  'Request for GenerateDownloadUrl method.',
)

export type GoogleCloudApigeeV1GenerateDownloadUrlRequest =
  typeof GoogleCloudApigeeV1GenerateDownloadUrlRequestSchema.infer

export const GoogleCloudApigeeV1GenerateDownloadUrlResponseSchema = type({
  'downloadUri?': type('string').describe(
    'The Google Cloud Storage signed URL that can be used to download the Archive zip file.',
  ),
}).describe('Response for GenerateDownloadUrl method.')

export type GoogleCloudApigeeV1GenerateDownloadUrlResponse =
  typeof GoogleCloudApigeeV1GenerateDownloadUrlResponseSchema.infer

export const GoogleCloudApigeeV1GenerateUploadUrlRequestSchema = type({}).describe(
  'Request for GenerateUploadUrl method.',
)

export type GoogleCloudApigeeV1GenerateUploadUrlRequest =
  typeof GoogleCloudApigeeV1GenerateUploadUrlRequestSchema.infer

export const GoogleCloudApigeeV1GenerateUploadUrlResponseSchema = type({
  'uploadUri?': type('string').describe(
    'The Google Cloud Storage signed URL that can be used to upload a new Archive zip file.',
  ),
}).describe('Response for GenerateUploadUrl method.')

export type GoogleCloudApigeeV1GenerateUploadUrlResponse =
  typeof GoogleCloudApigeeV1GenerateUploadUrlResponseSchema.infer

export const GoogleCloudApigeeV1GetAsyncQueryResultUrlResponseURLInfoSchema = type({
  'md5?': type('string').describe('The MD5 Hash of the JSON data'),
  'sizeBytes?': type('string').describe('The size of the returned file in bytes'),
  'uri?': type('string').describe(
    'The signed URL of the JSON data. Will be of the form `https://storage.googleapis.com/example-bucket/cat.jpeg?X-Goog-Algorithm= GOOG4-RSA-SHA256&X-Goog-Credential=example%40example-project.iam.gserviceaccount .com%2F20181026%2Fus-central1%2Fstorage%2Fgoog4_request&X-Goog-Date=20181026T18 1309Z&X-Goog-Expires=900&X-Goog-SignedHeaders=host&X-Goog-Signature=247a2aa45f16 9edf4d187d54e7cc46e4731b1e6273242c4f4c39a1d2507a0e58706e25e3a85a7dbb891d62afa849 6def8e260c1db863d9ace85ff0a184b894b117fe46d1225c82f2aa19efd52cf21d3e2022b3b868dc c1aca2741951ed5bf3bb25a34f5e9316a2841e8ff4c530b22ceaa1c5ce09c7cbb5732631510c2058 0e61723f5594de3aea497f195456a2ff2bdd0d13bad47289d8611b6f9cfeef0c46c91a455b94e90a 66924f722292d21e24d31dcfb38ce0c0f353ffa5a9756fc2a9f2b40bc2113206a81e324fc4fd6823 a29163fa845c8ae7eca1fcf6e5bb48b3200983c56c5ca81fffb151cca7402beddfc4a76b13344703 2ea7abedc098d2eb14a7`',
  ),
}).describe('A Signed URL and the relevant metadata associated with it.')

export type GoogleCloudApigeeV1GetAsyncQueryResultUrlResponseURLInfo =
  typeof GoogleCloudApigeeV1GetAsyncQueryResultUrlResponseURLInfoSchema.infer

export const GoogleCloudApigeeV1GetAsyncQueryResultUrlResponseSchema = type({
  'urls?': type(GoogleCloudApigeeV1GetAsyncQueryResultUrlResponseURLInfoSchema)
    .array()
    .describe('The list of Signed URLs generated by the CreateAsyncQuery request'),
}).describe('The response for GetAsyncQueryResultUrl')

export type GoogleCloudApigeeV1GetAsyncQueryResultUrlResponse =
  typeof GoogleCloudApigeeV1GetAsyncQueryResultUrlResponseSchema.infer

export const GoogleCloudApigeeV1GetSyncAuthorizationRequestSchema = type({}).describe(
  'Request for GetSyncAuthorization.',
)

export type GoogleCloudApigeeV1GetSyncAuthorizationRequest =
  typeof GoogleCloudApigeeV1GetSyncAuthorizationRequestSchema.infer

export const GoogleCloudApigeeV1IngressConfigSchema = type({
  'environmentGroups?': type(GoogleCloudApigeeV1EnvironmentGroupConfigSchema)
    .array()
    .describe('List of environment groups in the organization.'),
  'name?': type('string').describe(
    'Name of the resource in the following format: `organizations/{org}/deployedIngressConfig`.',
  ),
  'revisionCreateTime?': type('string').describe(
    'Time at which the IngressConfig revision was created.',
  ),
  'revisionId?': type('string').describe(
    'Revision id that defines the ordering on IngressConfig resources. The higher the revision, the more recently the configuration was deployed.',
  ),
  'uid?': type('string').describe(
    'A unique id for the ingress config that will only change if the organization is deleted and recreated.',
  ),
})

export type GoogleCloudApigeeV1IngressConfig = typeof GoogleCloudApigeeV1IngressConfigSchema.infer

export const GoogleCloudApigeeV1InstanceSchema = type({
  'consumerAcceptList?': type('string[]').describe(
    'Optional. Customer accept list represents the list of projects (id/number) on customer side that can privately connect to the service attachment. It is an optional field which the customers can provide during the instance creation. By default, the customer project associated with the Apigee organization will be included to the list.',
  ),
  'createdAt?': type('string').describe(
    'Output only. Time the instance was created in milliseconds since epoch.',
  ),
  'description?': type('string').describe('Optional. Description of the instance.'),
  'diskEncryptionKeyName?': type('string').describe(
    'Customer Managed Encryption Key (CMEK) used for disk and volume encryption. Required for Apigee paid subscriptions only. Use the following format: `projects/([^/]+)/locations/([^/]+)/keyRings/([^/]+)/cryptoKeys/([^/]+)`',
  ),
  'displayName?': type('string').describe('Optional. Display name for the instance.'),
  'host?': type('string').describe(
    'Output only. Internal hostname or IP address of the Apigee endpoint used by clients to connect to the service.',
  ),
  'ipRange?': type('string').describe(
    'Optional. Comma-separated list of CIDR blocks of length 22 and/or 28 used to create the Apigee instance. Providing CIDR ranges is optional. You can provide just /22 or /28 or both (or neither). Ranges you provide should be freely available as part of a larger named range you have allocated to the Service Networking peering. If this parameter is not provided, Apigee automatically requests an available /22 and /28 CIDR block from Service Networking. Use the /22 CIDR block for configuring your firewall needs to allow traffic from Apigee. Input formats: `a.b.c.d/22` or `e.f.g.h/28` or `a.b.c.d/22,e.f.g.h/28`',
  ),
  'lastModifiedAt?': type('string').describe(
    'Output only. Time the instance was last modified in milliseconds since epoch.',
  ),
  'location?': type('string').describe(
    'Required. Compute Engine location where the instance resides.',
  ),
  'name?': type('string').describe(
    'Required. Resource ID of the instance. Values must match the regular expression `^a-z{0,30}[a-z\\d]$`.',
  ),
  'peeringCidrRange?': type(
    "'CIDR_RANGE_UNSPECIFIED' | 'SLASH_16' | 'SLASH_17' | 'SLASH_18' | 'SLASH_19' | 'SLASH_20' | 'SLASH_22' | 'SLASH_23'",
  ).describe(
    'Optional. Size of the CIDR block range that will be reserved by the instance. PAID organizations support `SLASH_16` to `SLASH_20` and defaults to `SLASH_16`. Evaluation organizations support only `SLASH_23`.',
  ),
  'port?': type('string').describe('Output only. Port number of the exposed Apigee endpoint.'),
  'runtimeVersion?': type('string').describe(
    'Output only. Version of the runtime system running in the instance. The runtime system is the set of components that serve the API Proxy traffic in your Environments.',
  ),
  'serviceAttachment?': type('string').describe(
    'Output only. Resource name of the service attachment created for the instance in the format: `projects/*/regions/*/serviceAttachments/*` Apigee customers can privately forward traffic to this service attachment using the PSC endpoints.',
  ),
  'state?': type("'STATE_UNSPECIFIED' | 'CREATING' | 'ACTIVE' | 'DELETING' | 'UPDATING'").describe(
    'Output only. State of the instance. Values other than `ACTIVE` means the resource is not ready to use.',
  ),
}).describe('Apigee runtime instance.')

export type GoogleCloudApigeeV1Instance = typeof GoogleCloudApigeeV1InstanceSchema.infer

export const GoogleCloudApigeeV1InstanceAttachmentSchema = type({
  'createdAt?': type('string').describe(
    'Output only. Time the attachment was created in milliseconds since epoch.',
  ),
  'environment?': type('string').describe('ID of the attached environment.'),
  'name?': type('string').describe('Output only. ID of the attachment.'),
}).describe('InstanceAttachment represents the installation of an environment onto an instance.')

export type GoogleCloudApigeeV1InstanceAttachment =
  typeof GoogleCloudApigeeV1InstanceAttachmentSchema.infer

export const GoogleCloudApigeeV1KeyValueEntrySchema = type({
  'name?': type('string').describe(
    'Resource URI that can be used to identify the scope of the key value map entries.',
  ),
  'value?': type('string').describe(
    'Required. Data or payload that is being retrieved and associated with the unique key.',
  ),
}).describe(
  'Key value map pair where the value represents the data associated with the corresponding key. **Note**: Supported for Apigee hybrid 1.8.x and higher.',
)

export type GoogleCloudApigeeV1KeyValueEntry = typeof GoogleCloudApigeeV1KeyValueEntrySchema.infer

export const GoogleCloudApigeeV1KeyValueMapSchema = type({
  'encrypted?': type('boolean').describe(
    'Required. Flag that specifies whether entry values will be encrypted. This field is retained for backward compatibility and the value of encrypted will always be `true`. Apigee X and hybrid do not support unencrypted key value maps.',
  ),
  'name?': type('string').describe('Required. ID of the key value map.'),
}).describe('Collection of key/value string pairs.')

export type GoogleCloudApigeeV1KeyValueMap = typeof GoogleCloudApigeeV1KeyValueMapSchema.infer

export const GoogleCloudApigeeV1KeystoreSchema = type({
  'aliases?': type('string[]').describe('Output only. Aliases in this keystore.'),
  'name?': type('string').describe(
    'Required. Resource ID for this keystore. Values must match the regular expression `[\\w[:space:].-]{1,255}`.',
  ),
}).describe('Datastore for Certificates and Aliases.')

export type GoogleCloudApigeeV1Keystore = typeof GoogleCloudApigeeV1KeystoreSchema.infer

export const GoogleCloudApigeeV1ListApiCategoriesResponseSchema = type({
  'data?': type(GoogleCloudApigeeV1ApiCategoryDataSchema)
    .array()
    .describe('Details of categories.'),
  'errorCode?': type('string').describe('ID that can be used to find errors in the log files.'),
  'message?': type('string').describe('Description of the operation.'),
  'requestId?': type('string').describe(
    'ID that can be used to find request details in the log files.',
  ),
  'status?': type('string').describe('Status of the operation.'),
}).describe('the response for ListApiCategoriesRequest.')

export type GoogleCloudApigeeV1ListApiCategoriesResponse =
  typeof GoogleCloudApigeeV1ListApiCategoriesResponseSchema.infer

export const GoogleCloudApigeeV1ListApiProductsResponseSchema = type({
  'apiProduct?': type(GoogleCloudApigeeV1ApiProductSchema)
    .array()
    .describe('Lists all API product names defined for an organization.'),
})

export type GoogleCloudApigeeV1ListApiProductsResponse =
  typeof GoogleCloudApigeeV1ListApiProductsResponseSchema.infer

export const GoogleCloudApigeeV1ListApiProxiesResponseSchema = type({
  'proxies?': type(GoogleCloudApigeeV1ApiProxySchema).array(),
}).describe(
  'To change this message, in the same CL add a change log in go/changing-api-proto-breaks-ui',
)

export type GoogleCloudApigeeV1ListApiProxiesResponse =
  typeof GoogleCloudApigeeV1ListApiProxiesResponseSchema.infer

export const GoogleCloudApigeeV1ListAppsResponseSchema = type({
  'app?': type(GoogleCloudApigeeV1AppSchema).array(),
})

export type GoogleCloudApigeeV1ListAppsResponse =
  typeof GoogleCloudApigeeV1ListAppsResponseSchema.infer

export const GoogleCloudApigeeV1ListArchiveDeploymentsResponseSchema = type({
  'archiveDeployments?': type(GoogleCloudApigeeV1ArchiveDeploymentSchema)
    .array()
    .describe('Archive Deployments in the specified environment.'),
  'nextPageToken?': type('string').describe(
    'Page token that you can include in a ListArchiveDeployments request to retrieve the next page. If omitted, no subsequent pages exist.',
  ),
}).describe('Response for ListArchiveDeployments method.')

export type GoogleCloudApigeeV1ListArchiveDeploymentsResponse =
  typeof GoogleCloudApigeeV1ListArchiveDeploymentsResponseSchema.infer

export const GoogleCloudApigeeV1ListAsyncQueriesResponseSchema = type({
  'queries?': type(GoogleCloudApigeeV1AsyncQuerySchema)
    .array()
    .describe('The asynchronous queries belong to requested resource name.'),
}).describe('The response for ListAsyncQueries.')

export type GoogleCloudApigeeV1ListAsyncQueriesResponse =
  typeof GoogleCloudApigeeV1ListAsyncQueriesResponseSchema.infer

export const GoogleCloudApigeeV1ListCustomReportsResponseSchema = type({
  'qualifier?': type(GoogleCloudApigeeV1CustomReportSchema).array(),
}).describe('This message encapsulates a list of custom report definitions')

export type GoogleCloudApigeeV1ListCustomReportsResponse =
  typeof GoogleCloudApigeeV1ListCustomReportsResponseSchema.infer

export const GoogleCloudApigeeV1ListDataCollectorsResponseSchema = type({
  'dataCollectors?': type(GoogleCloudApigeeV1DataCollectorSchema)
    .array()
    .describe('Data collectors in the specified organization.'),
  'nextPageToken?': type('string').describe(
    'Page token that you can include in a ListDataCollectors request to retrieve the next page. If omitted, no subsequent pages exist.',
  ),
}).describe('Response for ListDataCollectors.')

export type GoogleCloudApigeeV1ListDataCollectorsResponse =
  typeof GoogleCloudApigeeV1ListDataCollectorsResponseSchema.infer

export const GoogleCloudApigeeV1ListDatastoresResponseSchema = type({
  'datastores?': type(GoogleCloudApigeeV1DatastoreSchema).array().describe('A list of datastores'),
}).describe('The response for ListDatastores')

export type GoogleCloudApigeeV1ListDatastoresResponse =
  typeof GoogleCloudApigeeV1ListDatastoresResponseSchema.infer

export const GoogleCloudApigeeV1SessionSchema = type({
  'id?': type('string').describe('The debug session ID.'),
  'timestampMs?': type('string').describe(
    'The first transaction creation timestamp in millisecond, recorded by UAP.',
  ),
}).describe('Session carries the debug session id and its creation time.')

export type GoogleCloudApigeeV1Session = typeof GoogleCloudApigeeV1SessionSchema.infer

export const GoogleCloudApigeeV1ListDebugSessionsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'Page token that you can include in a ListDebugSessionsRequest to retrieve the next page. If omitted, no subsequent pages exist.',
  ),
  'sessions?': type(GoogleCloudApigeeV1SessionSchema)
    .array()
    .describe(
      'Session info that includes debug session ID and the first transaction creation timestamp.',
    ),
})

export type GoogleCloudApigeeV1ListDebugSessionsResponse =
  typeof GoogleCloudApigeeV1ListDebugSessionsResponseSchema.infer

export const GoogleCloudApigeeV1ListDeploymentsResponseSchema = type({
  'deployments?': type(GoogleCloudApigeeV1DeploymentSchema)
    .array()
    .describe('List of deployments.'),
})

export type GoogleCloudApigeeV1ListDeploymentsResponse =
  typeof GoogleCloudApigeeV1ListDeploymentsResponseSchema.infer

export const GoogleCloudApigeeV1ListDeveloperAppsResponseSchema = type({
  'app?': type(GoogleCloudApigeeV1DeveloperAppSchema)
    .array()
    .describe('List of developer apps and their credentials.'),
})

export type GoogleCloudApigeeV1ListDeveloperAppsResponse =
  typeof GoogleCloudApigeeV1ListDeveloperAppsResponseSchema.infer

export const GoogleCloudApigeeV1ListDeveloperSubscriptionsResponseSchema = type({
  'developerSubscriptions?': type(GoogleCloudApigeeV1DeveloperSubscriptionSchema)
    .array()
    .describe('List of all subscriptions.'),
  'nextStartKey?': type('string').describe(
    'Value that can be sent as `startKey` to retrieve the next page of content. If this field is omitted, there are no subsequent pages.',
  ),
}).describe('Response for ListDeveloperSubscriptions.')

export type GoogleCloudApigeeV1ListDeveloperSubscriptionsResponse =
  typeof GoogleCloudApigeeV1ListDeveloperSubscriptionsResponseSchema.infer

export const GoogleCloudApigeeV1ListEndpointAttachmentsResponseSchema = type({
  'endpointAttachments?': type(GoogleCloudApigeeV1EndpointAttachmentSchema)
    .array()
    .describe('Endpoint attachments in the specified organization.'),
  'nextPageToken?': type('string').describe(
    'Page token that you can include in an `ListEndpointAttachments` request to retrieve the next page. If omitted, no subsequent pages exist.',
  ),
}).describe('Response for ListEndpointAttachments method.')

export type GoogleCloudApigeeV1ListEndpointAttachmentsResponse =
  typeof GoogleCloudApigeeV1ListEndpointAttachmentsResponseSchema.infer

export const GoogleCloudApigeeV1ListEnvironmentGroupAttachmentsResponseSchema = type({
  'environmentGroupAttachments?': type(GoogleCloudApigeeV1EnvironmentGroupAttachmentSchema)
    .array()
    .describe('EnvironmentGroupAttachments for the specified environment group.'),
  'nextPageToken?': type('string').describe(
    'Page token that you can include in a ListEnvironmentGroupAttachments request to retrieve the next page. If omitted, no subsequent pages exist.',
  ),
}).describe('Response for ListEnvironmentGroupAttachments.')

export type GoogleCloudApigeeV1ListEnvironmentGroupAttachmentsResponse =
  typeof GoogleCloudApigeeV1ListEnvironmentGroupAttachmentsResponseSchema.infer

export const GoogleCloudApigeeV1ListEnvironmentGroupsResponseSchema = type({
  'environmentGroups?': type(GoogleCloudApigeeV1EnvironmentGroupSchema)
    .array()
    .describe('EnvironmentGroups in the specified organization.'),
  'nextPageToken?': type('string').describe(
    'Page token that you can include in a ListEnvironmentGroups request to retrieve the next page. If omitted, no subsequent pages exist.',
  ),
}).describe('Response for ListEnvironmentGroups.')

export type GoogleCloudApigeeV1ListEnvironmentGroupsResponse =
  typeof GoogleCloudApigeeV1ListEnvironmentGroupsResponseSchema.infer

export const GoogleCloudApigeeV1ListEnvironmentResourcesResponseSchema = type({
  'resourceFile?': type(GoogleCloudApigeeV1ResourceFileSchema)
    .array()
    .describe('List of resources files.'),
}).describe('Response for ListEnvironmentResources')

export type GoogleCloudApigeeV1ListEnvironmentResourcesResponse =
  typeof GoogleCloudApigeeV1ListEnvironmentResourcesResponseSchema.infer

export const GoogleCloudApigeeV1ListExportsResponseSchema = type({
  'exports?': type(GoogleCloudApigeeV1ExportSchema).array().describe('Details of the export jobs.'),
}).describe('The response for ListExports')

export type GoogleCloudApigeeV1ListExportsResponse =
  typeof GoogleCloudApigeeV1ListExportsResponseSchema.infer

export const GoogleCloudApigeeV1ServiceIssuersMappingSchema = type({
  'emailIds?': type('string[]').describe('List of trusted issuer email ids.'),
  'service?': type('string').describe('String indicating the Apigee service name.'),
})

export type GoogleCloudApigeeV1ServiceIssuersMapping =
  typeof GoogleCloudApigeeV1ServiceIssuersMappingSchema.infer

export const GoogleCloudApigeeV1ListHybridIssuersResponseSchema = type({
  'issuers?': type(GoogleCloudApigeeV1ServiceIssuersMappingSchema)
    .array()
    .describe('Lists of hybrid services and its trusted issuer email ids.'),
})

export type GoogleCloudApigeeV1ListHybridIssuersResponse =
  typeof GoogleCloudApigeeV1ListHybridIssuersResponseSchema.infer

export const GoogleCloudApigeeV1ListInstanceAttachmentsResponseSchema = type({
  'attachments?': type(GoogleCloudApigeeV1InstanceAttachmentSchema)
    .array()
    .describe('Attachments for the instance.'),
  'nextPageToken?': type('string').describe(
    'Page token that you can include in a ListInstanceAttachments request to retrieve the next page of content. If omitted, no subsequent pages exist.',
  ),
}).describe('Response for ListInstanceAttachments.')

export type GoogleCloudApigeeV1ListInstanceAttachmentsResponse =
  typeof GoogleCloudApigeeV1ListInstanceAttachmentsResponseSchema.infer

export const GoogleCloudApigeeV1ListInstancesResponseSchema = type({
  'instances?': type(GoogleCloudApigeeV1InstanceSchema)
    .array()
    .describe('Instances in the specified organization.'),
  'nextPageToken?': type('string').describe(
    'Page token that you can include in a ListInstance request to retrieve the next page of content. If omitted, no subsequent pages exist.',
  ),
}).describe('Response for ListInstances.')

export type GoogleCloudApigeeV1ListInstancesResponse =
  typeof GoogleCloudApigeeV1ListInstancesResponseSchema.infer

export const GoogleCloudApigeeV1ListKeyValueEntriesResponseSchema = type({
  'keyValueEntries?': type(GoogleCloudApigeeV1KeyValueEntrySchema)
    .array()
    .describe('One or more key value map keys and values.'),
  'nextPageToken?': type('string').describe(
    'Token that can be sent as `next_page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
}).describe('The request structure for listing key value map keys and its corresponding values.')

export type GoogleCloudApigeeV1ListKeyValueEntriesResponse =
  typeof GoogleCloudApigeeV1ListKeyValueEntriesResponseSchema.infer

export const GoogleCloudApigeeV1NatAddressSchema = type({
  'ipAddress?': type('string').describe('Output only. The static IPV4 address.'),
  'name?': type('string').describe('Required. Resource ID of the NAT address.'),
  'state?': type("'STATE_UNSPECIFIED' | 'CREATING' | 'RESERVED' | 'ACTIVE' | 'DELETING'").describe(
    'Output only. State of the nat address.',
  ),
}).describe(
  'Apigee NAT(network address translation) address. A NAT address is a static external IP address used for Internet egress traffic.',
)

export type GoogleCloudApigeeV1NatAddress = typeof GoogleCloudApigeeV1NatAddressSchema.infer

export const GoogleCloudApigeeV1ListNatAddressesResponseSchema = type({
  'natAddresses?': type(GoogleCloudApigeeV1NatAddressSchema)
    .array()
    .describe('List of NAT Addresses for the instance.'),
  'nextPageToken?': type('string').describe(
    'Page token that you can include in a ListNatAddresses request to retrieve the next page of content. If omitted, no subsequent pages exist.',
  ),
}).describe('Response for ListNatAddresses.')

export type GoogleCloudApigeeV1ListNatAddressesResponse =
  typeof GoogleCloudApigeeV1ListNatAddressesResponseSchema.infer

export const GoogleCloudApigeeV1ListOfDevelopersResponseSchema = type({
  'developer?': type(GoogleCloudApigeeV1DeveloperSchema).array().describe('List of developers.'),
})

export type GoogleCloudApigeeV1ListOfDevelopersResponse =
  typeof GoogleCloudApigeeV1ListOfDevelopersResponseSchema.infer

export const GoogleCloudApigeeV1OrganizationProjectMappingSchema = type({
  'location?': type('string').describe(
    'Output only. The Google Cloud region where control plane data is located. For more information, see https://cloud.google.com/about/locations/.',
  ),
  'organization?': type('string').describe('Name of the Apigee organization.'),
  'projectId?': type('string').describe(
    'Google Cloud project associated with the Apigee organization',
  ),
  'projectIds?': type('string[]').describe(
    'DEPRECATED: Use `project_id`. An Apigee Organization is mapped to a single project.',
  ),
})

export type GoogleCloudApigeeV1OrganizationProjectMapping =
  typeof GoogleCloudApigeeV1OrganizationProjectMappingSchema.infer

export const GoogleCloudApigeeV1ListOrganizationsResponseSchema = type({
  'organizations?': type(GoogleCloudApigeeV1OrganizationProjectMappingSchema)
    .array()
    .describe('List of Apigee organizations and associated Google Cloud projects.'),
})

export type GoogleCloudApigeeV1ListOrganizationsResponse =
  typeof GoogleCloudApigeeV1ListOrganizationsResponseSchema.infer

export const GoogleCloudApigeeV1RateRangeSchema = type({
  'end?': type('string').describe(
    'Ending value of the range. Set to 0 or `null` for the last range of values.',
  ),
  'fee?': GoogleTypeMoneySchema.describe(
    'Fee to charge when total number of API calls falls within this range.',
  ),
  'start?': type('string').describe(
    'Starting value of the range. Set to 0 or `null` for the initial range of values.',
  ),
}).describe(
  'API call volume range and the fees charged when the total number of API calls is within the range.',
)

export type GoogleCloudApigeeV1RateRange = typeof GoogleCloudApigeeV1RateRangeSchema.infer

export const GoogleCloudApigeeV1RevenueShareRangeSchema = type({
  'end?': type('string').describe(
    'Ending value of the range. Set to 0 or `null` for the last range of values.',
  ),
  'sharePercentage?': type('number').describe(
    'Percentage of the revenue to be shared with the developer. For example, to share 21 percent of the total revenue with the developer, set this value to 21. Specify a decimal number with a maximum of two digits following the decimal point.',
  ),
  'start?': type('string').describe(
    'Starting value of the range. Set to 0 or `null` for the initial range of values.',
  ),
}).describe(
  'API call volume range and the percentage of revenue to share with the developer when the total number of API calls is within the range.',
)

export type GoogleCloudApigeeV1RevenueShareRange =
  typeof GoogleCloudApigeeV1RevenueShareRangeSchema.infer

export const GoogleCloudApigeeV1RatePlanSchema = type({
  'apiproduct?': type('string').describe(
    'Name of the API product that the rate plan is associated with.',
  ),
  'billingPeriod?': type("'BILLING_PERIOD_UNSPECIFIED' | 'WEEKLY' | 'MONTHLY'").describe(
    'Frequency at which the customer will be billed.',
  ),
  'consumptionPricingRates?': type(GoogleCloudApigeeV1RateRangeSchema)
    .array()
    .describe(
      'API call volume ranges and the fees charged when the total number of API calls is within a given range. The method used to calculate the final fee depends on the selected pricing model. For example, if the pricing model is `STAIRSTEP` and the ranges are defined as follows: ``` { "start": 1, "end": 100, "fee": 75 }, { "start": 101, "end": 200, "fee": 100 }, } ``` Then the following fees would be charged based on the total number of API calls (assuming the currency selected is `USD`): * 1 call costs $75 * 50 calls cost $75 * 150 calls cost $100 The number of API calls cannot exceed 200.',
    ),
  'consumptionPricingType?': type(
    "'CONSUMPTION_PRICING_TYPE_UNSPECIFIED' | 'FIXED_PER_UNIT' | 'BANDED' | 'TIERED' | 'STAIRSTEP'",
  ).describe('Pricing model used for consumption-based charges.'),
  'createdAt?': type('string').describe(
    'Output only. Time that the rate plan was created in milliseconds since epoch.',
  ),
  'currencyCode?': type('string').describe(
    'Currency to be used for billing. Consists of a three-letter code as defined by the [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) standard.',
  ),
  'description?': type('string').describe('Description of the rate plan.'),
  'displayName?': type('string').describe('Display name of the rate plan.'),
  'endTime?': type('string').describe(
    'Time when the rate plan will expire in milliseconds since epoch. Set to 0 or `null` to indicate that the rate plan should never expire.',
  ),
  'fixedFeeFrequency?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Frequency at which the fixed fee is charged.'),
  'fixedRecurringFee?': GoogleTypeMoneySchema.describe(
    'Fixed amount that is charged at a defined interval and billed in advance of use of the API product. The fee will be prorated for the first billing period.',
  ),
  'lastModifiedAt?': type('string').describe(
    'Output only. Time the rate plan was last modified in milliseconds since epoch.',
  ),
  'name?': type('string').describe('Output only. Name of the rate plan.'),
  'paymentFundingModel?': type(
    "'PAYMENT_FUNDING_MODEL_UNSPECIFIED' | 'PREPAID' | 'POSTPAID'",
  ).describe(
    'DEPRECATED: This field is no longer supported and will eventually be removed when Apigee Hybrid 1.5/1.6 is no longer supported. Instead, use the `billingType` field inside `DeveloperMonetizationConfig` resource. Flag that specifies the billing account type, prepaid or postpaid.',
  ),
  'revenueShareRates?': type(GoogleCloudApigeeV1RevenueShareRangeSchema)
    .array()
    .describe('Details of the revenue sharing model.'),
  'revenueShareType?': type(
    "'REVENUE_SHARE_TYPE_UNSPECIFIED' | 'FIXED' | 'VOLUME_BANDED'",
  ).describe('Method used to calculate the revenue that is shared with developers.'),
  'setupFee?': GoogleTypeMoneySchema.describe(
    'Initial, one-time fee paid when purchasing the API product.',
  ),
  'startTime?': type('string').describe(
    'Time when the rate plan becomes active in milliseconds since epoch.',
  ),
  'state?': type("'STATE_UNSPECIFIED' | 'DRAFT' | 'PUBLISHED'").describe(
    'Current state of the rate plan (draft or published).',
  ),
}).describe('Rate plan details.')

export type GoogleCloudApigeeV1RatePlan = typeof GoogleCloudApigeeV1RatePlanSchema.infer

export const GoogleCloudApigeeV1ListRatePlansResponseSchema = type({
  'nextStartKey?': type('string').describe(
    'Value that can be sent as `startKey` to retrieve the next page of content. If this field is omitted, there are no subsequent pages.',
  ),
  'ratePlans?': type(GoogleCloudApigeeV1RatePlanSchema)
    .array()
    .describe('List of rate plans in an organization.'),
}).describe('Response for ListRatePlans.')

export type GoogleCloudApigeeV1ListRatePlansResponse =
  typeof GoogleCloudApigeeV1ListRatePlansResponseSchema.infer

export const GoogleCloudApigeeV1SecurityIncidentSchema = type({
  'detectionTypes?': type('string[]').describe(
    'Output only. Detection types which are part of the incident. Examples: Flooder, OAuth Abuser, Static Content Scraper, Anomaly Detection.',
  ),
  'displayName?': type('string').describe('Display name of the security incident.'),
  'firstDetectedTime?': type('string').describe(
    'Output only. The time when events associated with the incident were first detected.',
  ),
  'lastDetectedTime?': type('string').describe(
    'Output only. The time when events associated with the incident were last detected.',
  ),
  'name?': type('string').describe(
    'Immutable. Name of the security incident resource. Format: organizations/{org}/environments/{environment}/securityIncidents/{incident} Example: organizations/apigee-org/environments/dev/securityIncidents/1234-5678-9101-1111',
  ),
  'riskLevel?': type("'RISK_LEVEL_UNSPECIFIED' | 'LOW' | 'MODERATE' | 'SEVERE'").describe(
    'Output only. Risk level of the incident.',
  ),
  'trafficCount?': type('string').describe('Total traffic detected as part of the incident.'),
}).describe('Represents an SecurityIncident resource.')

export type GoogleCloudApigeeV1SecurityIncident =
  typeof GoogleCloudApigeeV1SecurityIncidentSchema.infer

export const GoogleCloudApigeeV1ListSecurityIncidentsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token that can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
  'securityIncidents?': type(GoogleCloudApigeeV1SecurityIncidentSchema)
    .array()
    .describe('List of security incidents in the organization'),
}).describe('Response for ListSecurityIncidents.')

export type GoogleCloudApigeeV1ListSecurityIncidentsResponse =
  typeof GoogleCloudApigeeV1ListSecurityIncidentsResponseSchema.infer

export const GoogleCloudApigeeV1SecurityProfileEnvironmentSchema = type({
  'attachTime?': type('string').describe(
    'Output only. Time at which environment was attached to the security profile.',
  ),
  'environment?': type('string').describe('Output only. Name of the environment.'),
}).describe(
  'Environment information of attached environments. Scoring an environment is enabled only if it is attached to a security profile.',
)

export type GoogleCloudApigeeV1SecurityProfileEnvironment =
  typeof GoogleCloudApigeeV1SecurityProfileEnvironmentSchema.infer

export const GoogleCloudApigeeV1SecurityProfileScoringConfigSchema = type({
  'description?': type('string').describe('Description of the config.'),
  'scorePath?': type('string').describe('Path of the component config used for scoring.'),
  'title?': type('string').describe('Title of the config.'),
}).describe('Security configurations to manage scoring.')

export type GoogleCloudApigeeV1SecurityProfileScoringConfig =
  typeof GoogleCloudApigeeV1SecurityProfileScoringConfigSchema.infer

export const GoogleCloudApigeeV1SecurityProfileSchema = type({
  'displayName?': type('string').describe('Display name of the security profile.'),
  'environments?': type(GoogleCloudApigeeV1SecurityProfileEnvironmentSchema)
    .array()
    .describe('List of environments attached to security profile.'),
  'maxScore?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. Maximum security score that can be generated by this profile.',
  ),
  'minScore?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. Minimum security score that can be generated by this profile.',
  ),
  'name?': type('string').describe(
    'Immutable. Name of the security profile resource. Format: organizations/{org}/securityProfiles/{profile}',
  ),
  'revisionCreateTime?': type('string').describe(
    'Output only. The time when revision was created.',
  ),
  'revisionId?': type('string').describe('Output only. Revision ID of the security profile.'),
  'revisionPublishTime?': type('string').describe(
    'Output only. The time when revision was published. Once published, the security profile revision cannot be updated further and can be attached to environments.',
  ),
  'revisionUpdateTime?': type('string').describe(
    'Output only. The time when revision was updated.',
  ),
  'scoringConfigs?': type(GoogleCloudApigeeV1SecurityProfileScoringConfigSchema)
    .array()
    .describe('List of profile scoring configs in this revision.'),
}).describe('Represents a SecurityProfile resource.')

export type GoogleCloudApigeeV1SecurityProfile =
  typeof GoogleCloudApigeeV1SecurityProfileSchema.infer

export const GoogleCloudApigeeV1ListSecurityProfileRevisionsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token that can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
  'securityProfiles?': type(GoogleCloudApigeeV1SecurityProfileSchema)
    .array()
    .describe(
      'List of security profile revisions. The revisions may be attached or unattached to any environment.',
    ),
}).describe('Response for ListSecurityProfileRevisions.')

export type GoogleCloudApigeeV1ListSecurityProfileRevisionsResponse =
  typeof GoogleCloudApigeeV1ListSecurityProfileRevisionsResponseSchema.infer

export const GoogleCloudApigeeV1ListSecurityProfilesResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token that can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
  'securityProfiles?': type(GoogleCloudApigeeV1SecurityProfileSchema)
    .array()
    .describe(
      'List of security profiles in the organization. The profiles may be attached or unattached to any environment. This will return latest revision of each profile.',
    ),
}).describe('Response for ListSecurityProfiles.')

export type GoogleCloudApigeeV1ListSecurityProfilesResponse =
  typeof GoogleCloudApigeeV1ListSecurityProfilesResponseSchema.infer

export const GoogleCloudApigeeV1SecurityReportMetadataSchema = type({
  'dimensions?': type('string[]').describe('Dimensions of the SecurityReport.'),
  'endTimestamp?': type('string').describe('End timestamp of the query range.'),
  'metrics?': type('string[]').describe(
    'Metrics of the SecurityReport. Example: ["name:bot_count,func:sum,alias:sum_bot_count"]',
  ),
  'mimeType?': type('string').describe('MIME type / Output format.'),
  'startTimestamp?': type('string').describe('Start timestamp of the query range.'),
  'timeUnit?': type('string').describe(
    'Query GroupBy time unit. Example: "seconds", "minute", "hour"',
  ),
}).describe('Metadata for the security report.')

export type GoogleCloudApigeeV1SecurityReportMetadata =
  typeof GoogleCloudApigeeV1SecurityReportMetadataSchema.infer

export const GoogleCloudApigeeV1SecurityReportResultMetadataSchema = type({
  'expires?': type('string').describe(
    'Output only. Expire_time is set to 7 days after report creation. Query result will be unaccessable after this time. Example: "2021-05-04T13:38:52-07:00"',
  ),
  'self?': type('string').describe(
    'Self link of the query results. Example: `/organizations/myorg/environments/myenv/securityReports/9cfc0d85-0f30-46d6-ae6f-318d0cb961bd/result` or following format if query is running at host level: `/organizations/myorg/hostSecurityReports/9cfc0d85-0f30-46d6-ae6f-318d0cb961bd/result`',
  ),
}).describe('Contains informations about the security report results.')

export type GoogleCloudApigeeV1SecurityReportResultMetadata =
  typeof GoogleCloudApigeeV1SecurityReportResultMetadataSchema.infer

export const GoogleCloudApigeeV1SecurityReportSchema = type({
  'created?': type('string').describe('Creation time of the query.'),
  'displayName?': type('string').describe('Display Name specified by the user.'),
  'envgroupHostname?': type('string').describe(
    'Hostname is available only when query is executed at host level.',
  ),
  'error?': type('string').describe('Error is set when query fails.'),
  'executionTime?': type('string').describe(
    'ExecutionTime is available only after the query is completed.',
  ),
  'queryParams?': GoogleCloudApigeeV1SecurityReportMetadataSchema.describe(
    'Contains information like metrics, dimenstions etc of the Security Report.',
  ),
  'reportDefinitionId?': type('string').describe('Report Definition ID.'),
  'result?': GoogleCloudApigeeV1SecurityReportResultMetadataSchema.describe(
    'Result is available only after the query is completed.',
  ),
  'resultFileSize?': type('string').describe(
    'ResultFileSize is available only after the query is completed.',
  ),
  'resultRows?': type('string').describe(
    'ResultRows is available only after the query is completed.',
  ),
  'self?': type('string').describe(
    'Self link of the query. Example: `/organizations/myorg/environments/myenv/securityReports/9cfc0d85-0f30-46d6-ae6f-318d0cb961bd` or following format if query is running at host level: `/organizations/myorg/hostSecurityReports/9cfc0d85-0f30-46d6-ae6f-318d0cb961bd`',
  ),
  'state?': type('string').describe(
    'Query state could be "enqueued", "running", "completed", "expired" and "failed".',
  ),
  'updated?': type('string').describe('Output only. Last updated timestamp for the query.'),
}).describe('SecurityReport saves all the information about the created security report.')

export type GoogleCloudApigeeV1SecurityReport = typeof GoogleCloudApigeeV1SecurityReportSchema.infer

export const GoogleCloudApigeeV1ListSecurityReportsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'If the number of security reports exceeded the page size requested, the token can be used to fetch the next page in a subsequent call. If the response is the last page and there are no more reports to return this field is left empty.',
  ),
  'securityReports?': type(GoogleCloudApigeeV1SecurityReportSchema)
    .array()
    .describe('The security reports belong to requested resource name.'),
}).describe('The response for SecurityReports.')

export type GoogleCloudApigeeV1ListSecurityReportsResponse =
  typeof GoogleCloudApigeeV1ListSecurityReportsResponseSchema.infer

export const GoogleCloudApigeeV1SharedFlowSchema = type({
  'latestRevisionId?': type('string').describe(
    'The id of the most recently created revision for this shared flow.',
  ),
  'metaData?': GoogleCloudApigeeV1EntityMetadataSchema.describe(
    'Metadata describing the shared flow.',
  ),
  'name?': type('string').describe('The ID of the shared flow.'),
  'revision?': type('string[]').describe('A list of revisions of this shared flow.'),
}).describe('The metadata describing a shared flow')

export type GoogleCloudApigeeV1SharedFlow = typeof GoogleCloudApigeeV1SharedFlowSchema.infer

export const GoogleCloudApigeeV1ListSharedFlowsResponseSchema = type({
  'sharedFlows?': type(GoogleCloudApigeeV1SharedFlowSchema).array(),
}).describe(
  'To change this message, in the same CL add a change log in go/changing-api-proto-breaks-ui',
)

export type GoogleCloudApigeeV1ListSharedFlowsResponse =
  typeof GoogleCloudApigeeV1ListSharedFlowsResponseSchema.infer

export const GoogleCloudApigeeV1TraceSamplingConfigSchema = type({
  'sampler?': type("'SAMPLER_UNSPECIFIED' | 'OFF' | 'PROBABILITY'").describe(
    'Sampler of distributed tracing. OFF is the default value.',
  ),
  'samplingRate?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Field sampling rate. This value is only applicable when using the PROBABILITY sampler. The supported values are > 0 and <= 0.5.',
    ),
}).describe(
  'TraceSamplingConfig represents the detail settings of distributed tracing. Only the fields that are defined in the distributed trace configuration can be overridden using the distribute trace configuration override APIs.',
)

export type GoogleCloudApigeeV1TraceSamplingConfig =
  typeof GoogleCloudApigeeV1TraceSamplingConfigSchema.infer

export const GoogleCloudApigeeV1TraceConfigOverrideSchema = type({
  'apiProxy?': type('string').describe(
    'ID of the API proxy that will have its trace configuration overridden.',
  ),
  'name?': type('string').describe(
    'ID of the trace configuration override specified as a system-generated UUID.',
  ),
  'samplingConfig?': GoogleCloudApigeeV1TraceSamplingConfigSchema.describe(
    'Trace configuration to override.',
  ),
}).describe('A representation of a configuration override.')

export type GoogleCloudApigeeV1TraceConfigOverride =
  typeof GoogleCloudApigeeV1TraceConfigOverrideSchema.infer

export const GoogleCloudApigeeV1ListTraceConfigOverridesResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'Token value that can be passed as `page_token` to retrieve the next page of content.',
  ),
  'traceConfigOverrides?': type(GoogleCloudApigeeV1TraceConfigOverrideSchema)
    .array()
    .describe('List all trace configuration overrides in an environment.'),
}).describe('Response for ListTraceConfigOverrides.')

export type GoogleCloudApigeeV1ListTraceConfigOverridesResponse =
  typeof GoogleCloudApigeeV1ListTraceConfigOverridesResponseSchema.infer

export const GoogleCloudApigeeV1MetadataSchema = type({
  'errors?': type('string[]').describe('List of error messages as strings.'),
  'notices?': type('string[]').describe(
    'List of additional information such as data source, if result was truncated. For example: ``` "notices": [ "Source:Postgres", "PG Host:uappg0rw.e2e.apigeeks.net", "query served by:4b64601e-40de-4eb1-bfb9-eeee7ac929ed", "Table used: edge.api.uapgroup2.agg_api" ]```',
  ),
}).describe('Encapsulates additional information about query execution.')

export type GoogleCloudApigeeV1Metadata = typeof GoogleCloudApigeeV1MetadataSchema.infer

export const GoogleCloudApigeeV1MetricAggregationSchema = type({
  'aggregation?': type(
    "'AGGREGATION_FUNCTION_UNSPECIFIED' | 'AVG' | 'SUM' | 'MIN' | 'MAX' | 'COUNT_DISTINCT'",
  ).describe('Aggregation function associated with the metric.'),
  'name?': type('string').describe('Name of the metric'),
  'order?': type("'ORDER_UNSPECIFIED' | 'ASCENDING' | 'DESCENDING'").describe(
    'Ordering for this aggregation in the result. For time series this is ignored since the ordering of points depends only on the timestamp, not the values.',
  ),
}).describe('The optionally aggregated metric to query with its ordering.')

export type GoogleCloudApigeeV1MetricAggregation =
  typeof GoogleCloudApigeeV1MetricAggregationSchema.infer

export const GoogleCloudApigeeV1OperationMetadataProgressSchema = type({
  'description?': type('string').describe("Description of the operation's progress."),
  'details?': type({ '[string]': type('unknown').describe('Properties of the object.') }).describe(
    'The additional details of the progress.',
  ),
  'percentDone?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The percentage of the operation progress.',
  ),
  'state?': type("'STATE_UNSPECIFIED' | 'NOT_STARTED' | 'IN_PROGRESS' | 'FINISHED'").describe(
    'State of the operation.',
  ),
}).describe('Information about operation progress.')

export type GoogleCloudApigeeV1OperationMetadataProgress =
  typeof GoogleCloudApigeeV1OperationMetadataProgressSchema.infer

export const GoogleCloudApigeeV1OperationMetadataSchema = type({
  'operationType?': "'OPERATION_TYPE_UNSPECIFIED' | 'INSERT' | 'DELETE' | 'UPDATE'",
  'progress?': GoogleCloudApigeeV1OperationMetadataProgressSchema.describe(
    'Progress of the operation.',
  ),
  'state?': "'STATE_UNSPECIFIED' | 'NOT_STARTED' | 'IN_PROGRESS' | 'FINISHED'",
  'targetResourceName?': type('string').describe(
    'Name of the resource for which the operation is operating on.',
  ),
  'warnings?': type('string[]').describe('Warnings encountered while executing the operation.'),
}).describe('Metadata describing an Operation.')

export type GoogleCloudApigeeV1OperationMetadata =
  typeof GoogleCloudApigeeV1OperationMetadataSchema.infer

export const GoogleCloudApigeeV1OptimizedStatsNodeSchema = type({ 'data?': 'unknown[]' }).describe(
  'Encapsulates a data node as represented below: ``` { "identifier": { "names": [ "apiproxy" ], "values": [ "sirjee" ] }, "metric": [ { "env": "prod", "name": "sum(message_count)", "values": [ 36.0 ] } ] }``` or ``` { "env": "prod", "name": "sum(message_count)", "values": [ 36.0 ] }``` Depending on whether a dimension is present in the query or not the data node type can be a simple metric value or dimension identifier with list of metrics.',
)

export type GoogleCloudApigeeV1OptimizedStatsNode =
  typeof GoogleCloudApigeeV1OptimizedStatsNodeSchema.infer

export const GoogleCloudApigeeV1OptimizedStatsResponseSchema = type({
  'TimeUnit?': type('string[]').describe(
    'List of time unit values. Time unit refers to an epoch timestamp value.',
  ),
  'metaData?': GoogleCloudApigeeV1MetadataSchema.describe(
    'Metadata information about the query executed.',
  ),
  'resultTruncated?': type('boolean').describe(
    'Boolean flag that indicates whether the results were truncated based on the limit parameter.',
  ),
  'stats?': GoogleCloudApigeeV1OptimizedStatsNodeSchema.describe('`stats` results.'),
}).describe('Encapsulates a response format for JavaScript Optimized Scenario.')

export type GoogleCloudApigeeV1OptimizedStatsResponse =
  typeof GoogleCloudApigeeV1OptimizedStatsResponseSchema.infer

export const GoogleCloudApigeeV1OptimizedStatsSchema = type({
  'Response?': GoogleCloudApigeeV1OptimizedStatsResponseSchema.describe(
    'Wraps the `stats` response for JavaScript Optimized Scenario with a response key. For example: ```{ "Response": { "TimeUnit": [], "metaData": { "errors": [], "notices": [ "Source:Postgres", "Table used: edge.api.aaxgroup001.agg_api", "PG Host:ruappg08-ro.production.apigeeks.net", "query served by:80c4ebca-6a10-4a2e-8faf-c60c1ee306ca" ] }, "resultTruncated": false, "stats": { "data": [ { "identifier": { "names": [ "apiproxy" ], "values": [ "sirjee" ] }, "metric": [ { "env": "prod", "name": "sum(message_count)", "values": [ 36.0 ] }, { "env": "prod", "name": "sum(is_error)", "values": [ 36.0 ] } ] } ] } } }```',
  ),
})

export type GoogleCloudApigeeV1OptimizedStats = typeof GoogleCloudApigeeV1OptimizedStatsSchema.infer

export const GoogleCloudApigeeV1OrganizationSchema = type({
  'addonsConfig?': GoogleCloudApigeeV1AddonsConfigSchema.describe(
    'Addon configurations of the Apigee organization.',
  ),
  'analyticsRegion?': type('string').describe(
    'Required. DEPRECATED: This field will be deprecated once Apigee supports DRZ. Primary Google Cloud region for analytics data storage. For valid values, see [Create an Apigee organization](https://cloud.google.com/apigee/docs/api-platform/get-started/create-org).',
  ),
  'apiConsumerDataEncryptionKeyName?': type('string').describe(
    'Cloud KMS key name used for encrypting API consumer data. Required for US/EU regions when [BillingType](#BillingType) is `SUBSCRIPTION`. When [BillingType](#BillingType) is `EVALUATION` or the region is not US/EU, a Google-Managed encryption key will be used. Format: `projects/*/locations/*/keyRings/*/cryptoKeys/*`',
  ),
  'apiConsumerDataLocation?': type('string').describe(
    'This field is needed only for customers with control plane in US or EU. Apigee stores some control plane data only in single region. This field determines which single region Apigee should use. For example: "us-west1" when control plane is in US or "europe-west2" when control plane is in EU.',
  ),
  'apigeeProjectId?': type('string').describe(
    'Output only. Apigee Project ID associated with the organization. Use this project to allowlist Apigee in the Service Attachment when using private service connect with Apigee.',
  ),
  'attributes?': type('string[]').describe('Not used by Apigee.'),
  'authorizedNetwork?': type('string').describe(
    'Compute Engine network used for Service Networking to be peered with Apigee runtime instances. See [Getting started with the Service Networking API](https://cloud.google.com/service-infrastructure/docs/service-networking/getting-started). Valid only when [RuntimeType](#RuntimeType) is set to `CLOUD`. The value must be set before the creation of a runtime instance and can be updated only when there are no runtime instances. For example: `default`. Apigee also supports shared VPC (that is, the host network project is not the same as the one that is peering with Apigee). See [Shared VPC overview](https://cloud.google.com/vpc/docs/shared-vpc). To use a shared VPC network, use the following format: `projects/{host-project-id}/{region}/networks/{network-name}`. For example: `projects/my-sharedvpc-host/global/networks/mynetwork` **Note:** Not supported for Apigee hybrid.',
  ),
  'billingType?': type(
    "'BILLING_TYPE_UNSPECIFIED' | 'SUBSCRIPTION' | 'EVALUATION' | 'PAYG'",
  ).describe(
    'Billing type of the Apigee organization. See [Apigee pricing](https://cloud.google.com/apigee/pricing).',
  ),
  'caCertificate?': type('string').describe(
    'Output only. Base64-encoded public certificate for the root CA of the Apigee organization. Valid only when [RuntimeType](#RuntimeType) is `CLOUD`.',
  ),
  'controlPlaneEncryptionKeyName?': type('string').describe(
    'Cloud KMS key name used for encrypting control plane data that is stored in a multi region. Required when [BillingType](#BillingType) is `SUBSCRIPTION`. When [BillingType](#BillingType) is `EVALUATION`, a Google-Managed encryption key will be used. Format: `projects/*/locations/*/keyRings/*/cryptoKeys/*`',
  ),
  'createdAt?': type('string').describe(
    'Output only. Time that the Apigee organization was created in milliseconds since epoch.',
  ),
  'customerName?': type('string').describe('Not used by Apigee.'),
  'description?': type('string').describe('Description of the Apigee organization.'),
  'displayName?': type('string').describe(
    'Display name for the Apigee organization. Unused, but reserved for future use.',
  ),
  'environments?': type('string[]').describe(
    'Output only. List of environments in the Apigee organization.',
  ),
  'expiresAt?': type('string').describe(
    'Output only. Time that the Apigee organization is scheduled for deletion.',
  ),
  'lastModifiedAt?': type('string').describe(
    'Output only. Time that the Apigee organization was last modified in milliseconds since epoch.',
  ),
  'name?': type('string').describe('Output only. Name of the Apigee organization.'),
  'portalDisabled?': type('boolean').describe('Configuration for the Portals settings.'),
  'projectId?': type('string').describe(
    'Output only. Project ID associated with the Apigee organization.',
  ),
  'properties?': GoogleCloudApigeeV1PropertiesSchema.describe(
    'Properties defined in the Apigee organization profile.',
  ),
  'runtimeDatabaseEncryptionKeyName?': type('string').describe(
    'Cloud KMS key name used for encrypting the data that is stored and replicated across runtime instances. Update is not allowed after the organization is created. Required when [RuntimeType](#RuntimeType) is `CLOUD`. If not specified when [RuntimeType](#RuntimeType) is `TRIAL`, a Google-Managed encryption key will be used. For example: "projects/foo/locations/us/keyRings/bar/cryptoKeys/baz". **Note:** Not supported for Apigee hybrid.',
  ),
  'runtimeType?': type("'RUNTIME_TYPE_UNSPECIFIED' | 'CLOUD' | 'HYBRID'").describe(
    'Required. Runtime type of the Apigee organization based on the Apigee subscription purchased.',
  ),
  'state?': type("'STATE_UNSPECIFIED' | 'CREATING' | 'ACTIVE' | 'DELETING' | 'UPDATING'").describe(
    'Output only. State of the organization. Values other than ACTIVE means the resource is not ready to use.',
  ),
  'subscriptionType?': type("'SUBSCRIPTION_TYPE_UNSPECIFIED' | 'PAID' | 'TRIAL'").describe(
    'Output only. DEPRECATED: This will eventually be replaced by BillingType. Subscription type of the Apigee organization. Valid values include trial (free, limited, and for evaluation purposes only) or paid (full subscription has been purchased). See [Apigee pricing](https://cloud.google.com/apigee/pricing/).',
  ),
  'type?': type("'TYPE_UNSPECIFIED' | 'TYPE_TRIAL' | 'TYPE_PAID' | 'TYPE_INTERNAL'").describe(
    'Not used by Apigee.',
  ),
})

export type GoogleCloudApigeeV1Organization = typeof GoogleCloudApigeeV1OrganizationSchema.infer

export const GoogleCloudApigeeV1ProvisionOrganizationRequestSchema = type({
  'analyticsRegion?': type('string').describe(
    'Primary Cloud Platform region for analytics data storage. For valid values, see [Create an organization](https://cloud.google.com/apigee/docs/hybrid/latest/precog-provision). Defaults to `us-west1`.',
  ),
  'authorizedNetwork?': type('string').describe(
    'Compute Engine network used for Service Networking to be peered with Apigee runtime instances. See [Getting started with the Service Networking API](https://cloud.google.com/service-infrastructure/docs/service-networking/getting-started). Apigee also supports shared VPC (that is, the host network project is not the same as the one that is peering with Apigee). See [Shared VPC overview](https://cloud.google.com/vpc/docs/shared-vpc). To use a shared VPC network, use the following format: `projects/{host-project-id}/{region}/networks/{network-name}`. For example: `projects/my-sharedvpc-host/global/networks/mynetwork`',
  ),
  'runtimeLocation?': type('string').describe(
    'Cloud Platform location for the runtime instance. Defaults to zone `us-west1-a`. If a region is provided, `EVAL` organizations will use the region for automatically selecting a zone for the runtime instance.',
  ),
}).describe('Request for ProvisionOrganization.')

export type GoogleCloudApigeeV1ProvisionOrganizationRequest =
  typeof GoogleCloudApigeeV1ProvisionOrganizationRequestSchema.infer

export const GoogleCloudApigeeV1QueryMetricSchema = type({
  'alias?': type('string').describe(
    'Alias for the metric. Alias will be used to replace metric name in query results.',
  ),
  'function?': type('string').describe('Aggregation function: avg, min, max, or sum.'),
  'name?': type('string').describe('Required. Metric name.'),
  'operator?': type('string').describe('One of `+`, `-`, `/`, `%`, `*`.'),
  'value?': type('string').describe('Operand value should be provided when operator is set.'),
}).describe(
  'More info about Metric: https://docs.apigee.com/api-platform/analytics/analytics-reference#metrics',
)

export type GoogleCloudApigeeV1QueryMetric = typeof GoogleCloudApigeeV1QueryMetricSchema.infer

export const GoogleCloudApigeeV1QuerySchema = type({
  'csvDelimiter?': type('string').describe(
    'Delimiter used in the CSV file, if `outputFormat` is set to `csv`. Defaults to the `,` (comma) character. Supported delimiter characters include comma (`,`), pipe (`|`), and tab (`\\t`).',
  ),
  'dimensions?': type('string[]').describe(
    'A list of dimensions. https://docs.apigee.com/api-platform/analytics/analytics-reference#dimensions',
  ),
  'envgroupHostname?': type('string').describe(
    'Hostname needs to be specified if query intends to run at host level. This field is only allowed when query is submitted by CreateHostAsyncQuery where analytics data will be grouped by organization and hostname.',
  ),
  'filter?': type('string').describe(
    'Boolean expression that can be used to filter data. Filter expressions can be combined using AND/OR terms and should be fully parenthesized to avoid ambiguity. See Analytics metrics, dimensions, and filters reference https://docs.apigee.com/api-platform/analytics/analytics-reference for more information on the fields available to filter on. For more information on the tokens that you use to build filter expressions, see Filter expression syntax. https://docs.apigee.com/api-platform/analytics/asynch-reports-api#filter-expression-syntax',
  ),
  'groupByTimeUnit?': type('string').describe(
    'Time unit used to group the result set. Valid values include: second, minute, hour, day, week, or month. If a query includes groupByTimeUnit, then the result is an aggregation based on the specified time unit and the resultant timestamp does not include milliseconds precision. If a query omits groupByTimeUnit, then the resultant timestamp includes milliseconds precision.',
  ),
  'limit?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Maximum number of rows that can be returned in the result.',
  ),
  'metrics?': type(GoogleCloudApigeeV1QueryMetricSchema).array().describe('A list of Metrics.'),
  'name?': type('string').describe('Asynchronous Query Name.'),
  'outputFormat?': type('string').describe(
    'Valid values include: `csv` or `json`. Defaults to `json`. Note: Configure the delimiter for CSV output using the csvDelimiter property.',
  ),
  'reportDefinitionId?': type('string').describe('Asynchronous Report ID.'),
  'timeRange?': type('unknown').describe(
    'Required. Time range for the query. Can use the following predefined strings to specify the time range: `last60minutes` `last24hours` `last7days` Or, specify the timeRange as a structure describing start and end timestamps in the ISO format: yyyy-mm-ddThh:mm:ssZ. Example: "timeRange": { "start": "2018-07-29T00:13:00Z", "end": "2018-08-01T00:18:00Z" }',
  ),
})

export type GoogleCloudApigeeV1Query = typeof GoogleCloudApigeeV1QuerySchema.infer

export const GoogleCloudApigeeV1QueryTabularStatsRequestSchema = type({
  'dimensions?': type('string[]').describe(
    'Required. List of dimension names to group the aggregations by.',
  ),
  'filter?': type('string').describe(
    "Filter further on specific dimension values. Follows the same grammar as custom report's filter expressions. Example, apiproxy eq 'foobar'. https://cloud.google.com/apigee/docs/api-platform/analytics/analytics-reference#filters",
  ),
  'metrics?': type(GoogleCloudApigeeV1MetricAggregationSchema)
    .array()
    .describe('Required. List of metrics and their aggregations.'),
  'pageSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Page size represents the number of rows.',
  ),
  'pageToken?': type('string').describe('Identifies a sequence of rows.'),
  'timeRange?': GoogleTypeIntervalSchema.describe('Time range for the stats.'),
}).describe(
  'Request payload representing the query to be run for fetching security statistics as rows.',
)

export type GoogleCloudApigeeV1QueryTabularStatsRequest =
  typeof GoogleCloudApigeeV1QueryTabularStatsRequestSchema.infer

export const GoogleCloudApigeeV1QueryTabularStatsResponseSchema = type({
  'columns?': type('string[]').describe(
    'Column names corresponding to the same order as the inner values in the stats field.',
  ),
  'nextPageToken?': type('string').describe('Next page token.'),
  'values?': type('unknown[][]').describe('Resultant rows from the executed query.'),
}).describe(
  'Encapsulates two kinds of stats that are results of the dimensions and aggregations requested. - Tabular rows. - Time series data. Example of tabular rows, Represents security stats results as a row of flat values.',
)

export type GoogleCloudApigeeV1QueryTabularStatsResponse =
  typeof GoogleCloudApigeeV1QueryTabularStatsResponseSchema.infer

export const GoogleCloudApigeeV1QueryTimeSeriesStatsRequestSchema = type({
  'dimensions?': type('string[]').describe(
    'List of dimension names to group the aggregations by. If no dimensions are passed, a single trend line representing the requested metric aggregations grouped by environment is returned.',
  ),
  'filter?': type('string').describe(
    "Filter further on specific dimension values. Follows the same grammar as custom report's filter expressions. Example, apiproxy eq 'foobar'. https://cloud.google.com/apigee/docs/api-platform/analytics/analytics-reference#filters",
  ),
  'metrics?': type(GoogleCloudApigeeV1MetricAggregationSchema)
    .array()
    .describe('Required. List of metrics and their aggregations.'),
  'pageSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Page size represents the number of time series sequences, one per unique set of dimensions and their values.',
  ),
  'pageToken?': type('string').describe(
    'Page token stands for a specific collection of time series sequences.',
  ),
  'timeRange?': GoogleTypeIntervalSchema.describe('Required. Time range for the stats.'),
  'timestampOrder?': type("'ORDER_UNSPECIFIED' | 'ASCENDING' | 'DESCENDING'").describe(
    'Order the sequences in increasing or decreasing order of timestamps. Default is descending order of timestamps (latest first).',
  ),
  'windowSize?': type("'WINDOW_SIZE_UNSPECIFIED' | 'MINUTE' | 'HOUR' | 'DAY' | 'MONTH'").describe(
    'Time buckets to group the stats by.',
  ),
}).describe(
  'QueryTimeSeriesStatsRequest represents a query that returns a collection of time series sequences grouped by their values.',
)

export type GoogleCloudApigeeV1QueryTimeSeriesStatsRequest =
  typeof GoogleCloudApigeeV1QueryTimeSeriesStatsRequestSchema.infer

export const GoogleCloudApigeeV1QueryTimeSeriesStatsResponseSequenceSchema = type({
  'dimensions?': type({ '[string]': 'string' }).describe(
    'Map of dimensions and their values that uniquely identifies a time series sequence.',
  ),
  'points?': type('unknown[][]').describe(
    'List of points. First value of each inner list is a timestamp.',
  ),
}).describe('A sequence of time series.')

export type GoogleCloudApigeeV1QueryTimeSeriesStatsResponseSequence =
  typeof GoogleCloudApigeeV1QueryTimeSeriesStatsResponseSequenceSchema.infer

export const GoogleCloudApigeeV1QueryTimeSeriesStatsResponseSchema = type({
  'columns?': type('string[]').describe(
    'Column names corresponding to the same order as the inner values in the stats field.',
  ),
  'nextPageToken?': type('string').describe('Next page token.'),
  'values?': type(GoogleCloudApigeeV1QueryTimeSeriesStatsResponseSequenceSchema)
    .array()
    .describe('Results of the query returned as a JSON array.'),
}).describe('Represents security stats result as a collection of time series sequences.')

export type GoogleCloudApigeeV1QueryTimeSeriesStatsResponse =
  typeof GoogleCloudApigeeV1QueryTimeSeriesStatsResponseSchema.infer

export const GoogleCloudApigeeV1ReferenceSchema = type({
  'description?': type('string').describe(
    'Optional. A human-readable description of this reference.',
  ),
  'name?': type('string').describe(
    'Required. The resource id of this reference. Values must match the regular expression [\\w\\s\\-.]+.',
  ),
  'refers?': type('string').describe(
    'Required. The id of the resource to which this reference refers. Must be the id of a resource that exists in the parent environment and is of the given resource_type.',
  ),
  'resourceType?': type('string').describe(
    "The type of resource referred to by this reference. Valid values are 'KeyStore' or 'TrustStore'.",
  ),
}).describe(
  'A Reference configuration. References must refer to a keystore that also exists in the parent environment.',
)

export type GoogleCloudApigeeV1Reference = typeof GoogleCloudApigeeV1ReferenceSchema.infer

export const GoogleCloudApigeeV1UpdateErrorSchema = type({
  'code?': type
    .enumerated(
      'OK',
      'CANCELLED',
      'UNKNOWN',
      'INVALID_ARGUMENT',
      'DEADLINE_EXCEEDED',
      'NOT_FOUND',
      'ALREADY_EXISTS',
      'PERMISSION_DENIED',
      'UNAUTHENTICATED',
      'RESOURCE_EXHAUSTED',
      'FAILED_PRECONDITION',
      'ABORTED',
      'OUT_OF_RANGE',
      'UNIMPLEMENTED',
      'INTERNAL',
      'UNAVAILABLE',
      'DATA_LOSS',
    )
    .describe('Status code.'),
  'message?': type('string').describe('User-friendly error message.'),
  'resource?': type('string').describe(
    'The sub resource specific to this error (e.g. a proxy deployed within the EnvironmentConfig). If empty the error refers to the top level resource.',
  ),
  'type?': type('string').describe(
    'A string that uniquely identifies the type of error. This provides a more reliable means to deduplicate errors across revisions and instances.',
  ),
}).describe('Details on why a resource update failed in the runtime.')

export type GoogleCloudApigeeV1UpdateError = typeof GoogleCloudApigeeV1UpdateErrorSchema.infer

export const GoogleCloudApigeeV1RevisionStatusSchema = type({
  'errors?': type(GoogleCloudApigeeV1UpdateErrorSchema)
    .array()
    .describe('Errors reported when attempting to load this revision.'),
  'jsonSpec?': type('string').describe(
    'The json content of the resource revision. Large specs should be sent individually via the spec field to avoid hitting request size limits.',
  ),
  'replicas?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of replicas that have successfully loaded this revision.',
  ),
  'revisionId?': type('string').describe('The revision of the resource.'),
}).describe('The status of a specific resource revision.')

export type GoogleCloudApigeeV1RevisionStatus = typeof GoogleCloudApigeeV1RevisionStatusSchema.infer

export const GoogleCloudApigeeV1ResourceStatusSchema = type({
  'resource?': type('string').describe(
    'The resource name. Currently only two resources are supported: EnvironmentGroup - organizations/{org}/envgroups/{envgroup} EnvironmentConfig - organizations/{org}/environments/{environment}/deployedConfig',
  ),
  'revisions?': type(GoogleCloudApigeeV1RevisionStatusSchema)
    .array()
    .describe('Revisions of the resource currently deployed in the instance.'),
  'totalReplicas?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of replicas that should have this resource.',
  ),
  'uid?': type('string').describe(
    'The uid of the resource. In the unexpected case that the instance has multiple uids for the same name, they should be reported under separate ResourceStatuses.',
  ),
}).describe('The status of a resource loaded in the runtime.')

export type GoogleCloudApigeeV1ResourceStatus = typeof GoogleCloudApigeeV1ResourceStatusSchema.infer

export const GoogleCloudApigeeV1ReportInstanceStatusRequestSchema = type({
  'instanceUid?': type('string').describe(
    'A unique ID for the instance which is guaranteed to be unique in case the user installs multiple hybrid runtimes with the same instance ID.',
  ),
  'reportTime?': type('string').describe(
    "The time the report was generated in the runtime. Used to prevent an old status from overwriting a newer one. An instance should space out it's status reports so that clock skew does not play a factor.",
  ),
  'resources?': type(GoogleCloudApigeeV1ResourceStatusSchema)
    .array()
    .describe('Status for config resources'),
}).describe('Request for ReportInstanceStatus.')

export type GoogleCloudApigeeV1ReportInstanceStatusRequest =
  typeof GoogleCloudApigeeV1ReportInstanceStatusRequestSchema.infer

export const GoogleCloudApigeeV1ReportInstanceStatusResponseSchema = type({}).describe(
  'Placeholder for future enhancements to status reporting protocol',
)

export type GoogleCloudApigeeV1ReportInstanceStatusResponse =
  typeof GoogleCloudApigeeV1ReportInstanceStatusResponseSchema.infer

export const GoogleCloudApigeeV1RuntimeConfigSchema = type({
  'analyticsBucket?': type('string').describe(
    'Cloud Storage bucket used for uploading Analytics records.',
  ),
  'name?': type('string').describe(
    'Name of the resource in the following format: `organizations/{org}/runtimeConfig`.',
  ),
  'tenantProjectId?': type('string').describe(
    "Output only. Tenant project ID associated with the Apigee organization. The tenant project is used to host Google-managed resources that are dedicated to this Apigee organization. Clients have limited access to resources within the tenant project used to support Apigee runtime instances. Access to the tenant project is managed using SetSyncAuthorization. It can be empty if the tenant project hasn't been created yet.",
  ),
  'traceBucket?': type('string').describe('Cloud Storage bucket used for uploading Trace records.'),
}).describe('Runtime configuration for the organization. Response for GetRuntimeConfig.')

export type GoogleCloudApigeeV1RuntimeConfig = typeof GoogleCloudApigeeV1RuntimeConfigSchema.infer

export const GoogleCloudApigeeV1SchemaSchemaPropertySchema = type({
  'createTime?': type('string').describe(
    'Time the field was created in RFC3339 string form. For example: `2016-02-26T10:23:09.592Z`.',
  ),
  'custom?': type('string').describe(
    'Flag that specifies whether the field is standard in the dataset or a custom field created by the customer. `true` indicates that it is a custom field.',
  ),
  'type?': type('string').describe('Data type of the field.'),
}).describe('Properties for the schema field.')

export type GoogleCloudApigeeV1SchemaSchemaProperty =
  typeof GoogleCloudApigeeV1SchemaSchemaPropertySchema.infer

export const GoogleCloudApigeeV1SchemaSchemaElementSchema = type({
  'name?': type('string').describe('Name of the field.'),
  'properties?': GoogleCloudApigeeV1SchemaSchemaPropertySchema.describe(
    'Properties for the schema field. For example: { "createTime": "2016-02-26T10:23:09.592Z", "custom": "false", "type": "string" }',
  ),
}).describe('Message type for the schema element')

export type GoogleCloudApigeeV1SchemaSchemaElement =
  typeof GoogleCloudApigeeV1SchemaSchemaElementSchema.infer

export const GoogleCloudApigeeV1SchemaSchema = type({
  'dimensions?': type(GoogleCloudApigeeV1SchemaSchemaElementSchema)
    .array()
    .describe('List of schema fields grouped as dimensions.'),
  'meta?': type('string[]').describe(
    'Additional metadata associated with schema. This is a legacy field and usually consists of an empty array of strings.',
  ),
  'metrics?': type(GoogleCloudApigeeV1SchemaSchemaElementSchema)
    .array()
    .describe(
      'List of schema fields grouped as dimensions that can be used with an aggregate function such as `sum`, `avg`, `min`, and `max`.',
    ),
}).describe('Response for Schema call')

export type GoogleCloudApigeeV1Schema = typeof GoogleCloudApigeeV1SchemaSchema.infer

export const GoogleCloudApigeeV1SecurityProfileEnvironmentAssociationSchema = type({
  'attachTime?': type('string').describe(
    'Output only. The time when environment was attached to the security profile.',
  ),
  'name?': type('string').describe(
    'Immutable. Name of the profile-environment association resource. Format: organizations/{org}/securityProfiles/{profile}/environments/{env}',
  ),
  'securityProfileRevisionId?': type('string').describe('Revision ID of the security profile.'),
}).describe('Represents a SecurityProfileEnvironmentAssociation resource.')

export type GoogleCloudApigeeV1SecurityProfileEnvironmentAssociation =
  typeof GoogleCloudApigeeV1SecurityProfileEnvironmentAssociationSchema.infer

export const GoogleCloudApigeeV1SecurityReportQueryMetricSchema = type({
  'aggregationFunction?': type('string').describe('Aggregation function: avg, min, max, or sum.'),
  'alias?': type('string').describe(
    'Alias for the metric. Alias will be used to replace metric name in query results.',
  ),
  'name?': type('string').describe('Required. Metric name.'),
  'operator?': type('string').describe('One of `+`, `-`, `/`, `%`, `*`.'),
  'value?': type('string').describe('Operand value should be provided when operator is set.'),
}).describe('Metric of the Query')

export type GoogleCloudApigeeV1SecurityReportQueryMetric =
  typeof GoogleCloudApigeeV1SecurityReportQueryMetricSchema.infer

export const GoogleCloudApigeeV1SecurityReportQuerySchema = type({
  'csvDelimiter?': type('string').describe(
    'Delimiter used in the CSV file, if `outputFormat` is set to `csv`. Defaults to the `,` (comma) character. Supported delimiter characters include comma (`,`), pipe (`|`), and tab (`\\t`).',
  ),
  'dimensions?': type('string[]').describe(
    'A list of dimensions. https://docs.apigee.com/api-platform/analytics/analytics-reference#dimensions',
  ),
  'displayName?': type('string').describe('Security Report display name which users can specify.'),
  'envgroupHostname?': type('string').describe(
    'Hostname needs to be specified if query intends to run at host level. This field is only allowed when query is submitted by CreateHostSecurityReport where analytics data will be grouped by organization and hostname.',
  ),
  'filter?': type('string').describe(
    'Boolean expression that can be used to filter data. Filter expressions can be combined using AND/OR terms and should be fully parenthesized to avoid ambiguity. See Analytics metrics, dimensions, and filters reference https://docs.apigee.com/api-platform/analytics/analytics-reference for more information on the fields available to filter on. For more information on the tokens that you use to build filter expressions, see Filter expression syntax. https://docs.apigee.com/api-platform/analytics/asynch-reports-api#filter-expression-syntax',
  ),
  'groupByTimeUnit?': type('string').describe(
    'Time unit used to group the result set. Valid values include: second, minute, hour, day, week, or month. If a query includes groupByTimeUnit, then the result is an aggregation based on the specified time unit and the resultant timestamp does not include milliseconds precision. If a query omits groupByTimeUnit, then the resultant timestamp includes milliseconds precision.',
  ),
  'limit?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Maximum number of rows that can be returned in the result.',
  ),
  'metrics?': type(GoogleCloudApigeeV1SecurityReportQueryMetricSchema)
    .array()
    .describe('A list of Metrics.'),
  'mimeType?': type('string').describe(
    'Valid values include: `csv` or `json`. Defaults to `json`. Note: Configure the delimiter for CSV output using the csvDelimiter property.',
  ),
  'reportDefinitionId?': type('string').describe('Report Definition ID.'),
  'timeRange?': type('unknown').describe(
    'Required. Time range for the query. Can use the following predefined strings to specify the time range: `last60minutes` `last24hours` `last7days` Or, specify the timeRange as a structure describing start and end timestamps in the ISO format: yyyy-mm-ddThh:mm:ssZ. Example: "timeRange": { "start": "2018-07-29T00:13:00Z", "end": "2018-08-01T00:18:00Z" }',
  ),
}).describe('Body structure when user makes a request to create a security report.')

export type GoogleCloudApigeeV1SecurityReportQuery =
  typeof GoogleCloudApigeeV1SecurityReportQuerySchema.infer

export const GoogleCloudApigeeV1SecurityReportResultViewSchema = type({
  'code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Error code when there is a failure.',
  ),
  'error?': type('string').describe('Error message when there is a failure.'),
  'metadata?': GoogleCloudApigeeV1SecurityReportMetadataSchema.describe(
    'Metadata contains information like metrics, dimenstions etc of the security report.',
  ),
  'rows?': type('unknown[]').describe(
    'Rows of security report result. Each row is a JSON object. Example: {sum(message_count): 1, developer_app: "(not set)",…}',
  ),
  'state?': type('string').describe('State of retrieving ResultView.'),
}).describe('The response for security report result view APIs.')

export type GoogleCloudApigeeV1SecurityReportResultView =
  typeof GoogleCloudApigeeV1SecurityReportResultViewSchema.infer

export const GoogleCloudApigeeV1SetAddonsRequestSchema = type({
  'addonsConfig?': GoogleCloudApigeeV1AddonsConfigSchema.describe(
    'Required. Add-on configurations.',
  ),
}).describe('Request for SetAddons.')

export type GoogleCloudApigeeV1SetAddonsRequest =
  typeof GoogleCloudApigeeV1SetAddonsRequestSchema.infer

export const GoogleCloudApigeeV1SharedFlowRevisionSchema = type({
  'configurationVersion?': GoogleCloudApigeeV1ConfigVersionSchema.describe(
    'The version of the configuration schema to which this shared flow conforms. The only supported value currently is majorVersion 4 and minorVersion 0. This setting may be used in the future to enable evolution of the shared flow format.',
  ),
  'contextInfo?': type('string').describe('A textual description of the shared flow revision.'),
  'createdAt?': type('string').describe(
    'Time at which this shared flow revision was created, in milliseconds since epoch.',
  ),
  'description?': type('string').describe('Description of the shared flow revision.'),
  'displayName?': type('string').describe('The human readable name of this shared flow.'),
  'entityMetaDataAsProperties?': type({ '[string]': 'string' }).describe(
    'A Key-Value map of metadata about this shared flow revision.',
  ),
  'lastModifiedAt?': type('string').describe(
    'Time at which this shared flow revision was most recently modified, in milliseconds since epoch.',
  ),
  'name?': type('string').describe('The resource ID of the parent shared flow.'),
  'policies?': type('string[]').describe(
    'A list of policy names included in this shared flow revision.',
  ),
  'resourceFiles?': GoogleCloudApigeeV1ResourceFilesSchema.describe(
    'The resource files included in this shared flow revision.',
  ),
  'resources?': type('string[]').describe(
    'A list of the resources included in this shared flow revision formatted as "{type}://{name}".',
  ),
  'revision?': type('string').describe('The resource ID of this revision.'),
  'sharedFlows?': type('string[]').describe(
    'A list of the shared flow names included in this shared flow revision.',
  ),
  'type?': type('string').describe('The string "Application"'),
}).describe('The metadata describing a shared flow revision.')

export type GoogleCloudApigeeV1SharedFlowRevision =
  typeof GoogleCloudApigeeV1SharedFlowRevisionSchema.infer

export const GoogleCloudApigeeV1StatsEnvironmentStatsSchema = type({
  'dimensions?': type(GoogleCloudApigeeV1DimensionMetricSchema)
    .array()
    .describe('List of metrics grouped under dimensions.'),
  'metrics?': type(GoogleCloudApigeeV1MetricSchema)
    .array()
    .describe(
      'In the final response, only one of the following fields will be present based on the dimensions provided. If no dimensions are provided, then only top-level metrics is provided. If dimensions are included, then there will be a top-level dimensions field under environments which will contain metrics values and the dimension name. Example: ``` "environments": [ { "dimensions": [ { "metrics": [ { "name": "sum(message_count)", "values": [ "2.14049521E8" ] } ], "name": "nit_proxy" } ], "name": "prod" } ]``` or ```"environments": [ { "metrics": [ { "name": "sum(message_count)", "values": [ "2.19026331E8" ] } ], "name": "prod" } ]``` List of metric values.',
    ),
  'name?': type('string').describe('Name of the environment.'),
}).describe(
  'Encapsulates the environment wrapper: ``` "environments": [ { "metrics": [ { "name": "sum(message_count)", "values": [ "2.52056245E8" ] } ], "name": "prod" } ]```',
)

export type GoogleCloudApigeeV1StatsEnvironmentStats =
  typeof GoogleCloudApigeeV1StatsEnvironmentStatsSchema.infer

export const GoogleCloudApigeeV1StatsHostStatsSchema = type({
  'dimensions?': type(GoogleCloudApigeeV1DimensionMetricSchema)
    .array()
    .describe('List of metrics grouped under dimensions.'),
  'metrics?': type(GoogleCloudApigeeV1MetricSchema)
    .array()
    .describe(
      'In the final response, only one of the following fields will be present based on the dimensions provided. If no dimensions are provided, then only the top-level metrics are provided. If dimensions are included, then there will be a top-level dimensions field under hostnames which will contain metrics values and the dimension name. Example: ``` "hosts": [ { "dimensions": [ { "metrics": [ { "name": "sum(message_count)", "values": [ "2.14049521E8" ] } ], "name": "nit_proxy" } ], "name": "example.com" } ]``` OR ```"hosts": [ { "metrics": [ { "name": "sum(message_count)", "values": [ "2.19026331E8" ] } ], "name": "example.com" } ]``` List of metric values.',
    ),
  'name?': type('string').describe('Hostname used in query.'),
}).describe(
  'Encapsulates the hostname wrapper: ``` "hosts": [ { "metrics": [ { "name": "sum(message_count)", "values": [ "2.52056245E8" ] } ], "name": "example.com" } ]```',
)

export type GoogleCloudApigeeV1StatsHostStats = typeof GoogleCloudApigeeV1StatsHostStatsSchema.infer

export const GoogleCloudApigeeV1StatsSchema = type({
  'environments?': type(GoogleCloudApigeeV1StatsEnvironmentStatsSchema)
    .array()
    .describe('List of query results on the environment level.'),
  'hosts?': type(GoogleCloudApigeeV1StatsHostStatsSchema)
    .array()
    .describe('List of query results grouped by host.'),
  'metaData?': GoogleCloudApigeeV1MetadataSchema.describe('Metadata information.'),
}).describe('Encapsulates a `stats` response.')

export type GoogleCloudApigeeV1Stats = typeof GoogleCloudApigeeV1StatsSchema.infer

export const GoogleCloudApigeeV1SubscriptionSchema = type({
  'name?': type('string').describe(
    'Full name of the Pub/Sub subcription. Use the following structure in your request: `subscription "projects/foo/subscription/bar"`',
  ),
}).describe('Pub/Sub subscription of an environment.')

export type GoogleCloudApigeeV1Subscription = typeof GoogleCloudApigeeV1SubscriptionSchema.infer

export const GoogleCloudApigeeV1SyncAuthorizationSchema = type({
  'etag?': type('string').describe(
    "Entity tag (ETag) used for optimistic concurrency control as a way to help prevent simultaneous updates from overwriting each other. For example, when you call [getSyncAuthorization](organizations/getSyncAuthorization) an ETag is returned in the response. Pass that ETag when calling the [setSyncAuthorization](organizations/setSyncAuthorization) to ensure that you are updating the correct version. If you don't pass the ETag in the call to `setSyncAuthorization`, then the existing authorization is overwritten indiscriminately. **Note**: We strongly recommend that you use the ETag in the read-modify-write cycle to avoid race conditions.",
  ),
  'identities?': type('string[]').describe(
    'Required. Array of service accounts to grant access to control plane resources, each specified using the following format: `serviceAccount:` service-account-name. The service-account-name is formatted like an email address. For example: `my-synchronizer-manager-service_account@my_project_id.iam.gserviceaccount.com` You might specify multiple service accounts, for example, if you have multiple environments and wish to assign a unique service account to each one. The service accounts must have **Apigee Synchronizer Manager** role. See also [Create service accounts](https://cloud.google.com/apigee/docs/hybrid/latest/sa-about#create-the-service-accounts).',
  ),
})

export type GoogleCloudApigeeV1SyncAuthorization =
  typeof GoogleCloudApigeeV1SyncAuthorizationSchema.infer

export const GoogleCloudApigeeV1TlsInfoCommonNameSchema = type({
  'value?': type('string').describe('The TLS Common Name string of the certificate.'),
  'wildcardMatch?': type('boolean').describe(
    'Indicates whether the cert should be matched against as a wildcard cert.',
  ),
})

export type GoogleCloudApigeeV1TlsInfoCommonName =
  typeof GoogleCloudApigeeV1TlsInfoCommonNameSchema.infer

export const GoogleCloudApigeeV1TlsInfoSchema = type({
  'ciphers?': type('string[]').describe(
    'The SSL/TLS cipher suites to be used. For programmable proxies, it must be one of the cipher suite names listed in: http://docs.oracle.com/javase/8/docs/technotes/guides/security/StandardNames.html#ciphersuites. For configurable proxies, it must follow the configuration specified in: https://commondatastorage.googleapis.com/chromium-boringssl-docs/ssl.h.html#Cipher-suite-configuration. This setting has no effect for configurable proxies when negotiating TLS 1.3.',
  ),
  'clientAuthEnabled?': type('boolean').describe('Optional. Enables two-way TLS.'),
  'commonName?': GoogleCloudApigeeV1TlsInfoCommonNameSchema.describe(
    'The TLS Common Name of the certificate.',
  ),
  'enabled?': type('boolean').describe(
    'Required. Enables TLS. If false, neither one-way nor two-way TLS will be enabled.',
  ),
  'ignoreValidationErrors?': type('boolean').describe(
    'If true, Edge ignores TLS certificate errors. Valid when configuring TLS for target servers and target endpoints, and when configuring virtual hosts that use 2-way TLS. When used with a target endpoint/target server, if the backend system uses SNI and returns a cert with a subject Distinguished Name (DN) that does not match the hostname, there is no way to ignore the error and the connection fails.',
  ),
  'keyAlias?': type('string').describe(
    'Required if `client_auth_enabled` is true. The resource ID for the alias containing the private key and cert.',
  ),
  'keyStore?': type('string').describe(
    'Required if `client_auth_enabled` is true. The resource ID of the keystore.',
  ),
  'protocols?': type('string[]').describe('The TLS versioins to be used.'),
  'trustStore?': type('string').describe('The resource ID of the truststore.'),
}).describe('TLS configuration information for virtual hosts and TargetServers.')

export type GoogleCloudApigeeV1TlsInfo = typeof GoogleCloudApigeeV1TlsInfoSchema.infer

export const GoogleCloudApigeeV1TargetServerSchema = type({
  'description?': type('string').describe(
    'Optional. A human-readable description of this TargetServer.',
  ),
  'host?': type('string').describe(
    'Required. The host name this target connects to. Value must be a valid hostname as described by RFC-1123.',
  ),
  'isEnabled?': type('boolean').describe(
    'Optional. Enabling/disabling a TargetServer is useful when TargetServers are used in load balancing configurations, and one or more TargetServers need to taken out of rotation periodically. Defaults to true.',
  ),
  'name?': type('string').describe(
    'Required. The resource id of this target server. Values must match the regular expression ',
  ),
  'port?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Required. The port number this target connects to on the given host. Value must be between 1 and 65535, inclusive.',
  ),
  'protocol?': type("'PROTOCOL_UNSPECIFIED' | 'HTTP' | 'GRPC'").describe(
    'Immutable. The protocol used by this TargetServer.',
  ),
  'sSLInfo?': GoogleCloudApigeeV1TlsInfoSchema.describe(
    'Optional. Specifies TLS configuration info for this TargetServer. The JSON name is `sSLInfo` for legacy/backwards compatibility reasons -- Edge originally supported SSL, and the name is still used for TLS configuration.',
  ),
}).describe(
  'TargetServer configuration. TargetServers are used to decouple a proxy TargetEndpoint HTTPTargetConnections from concrete URLs for backend services.',
)

export type GoogleCloudApigeeV1TargetServer = typeof GoogleCloudApigeeV1TargetServerSchema.infer

export const GoogleCloudApigeeV1TestDatastoreResponseSchema = type({
  'error?': type('string').describe('Output only. Error message of test connection failure'),
  'state?': type('string').describe('Output only. It could be `completed` or `failed`'),
}).describe('The response for TestDatastore')

export type GoogleCloudApigeeV1TestDatastoreResponse =
  typeof GoogleCloudApigeeV1TestDatastoreResponseSchema.infer

export const GoogleCloudApigeeV1TraceConfigSchema = type({
  'endpoint?': type('string').describe('Required. Endpoint of the exporter.'),
  'exporter?': type("'EXPORTER_UNSPECIFIED' | 'JAEGER' | 'CLOUD_TRACE'").describe(
    'Required. Exporter that is used to view the distributed trace captured using OpenCensus. An exporter sends traces to any backend that is capable of consuming them. Recorded spans can be exported by registered exporters.',
  ),
  'samplingConfig?': GoogleCloudApigeeV1TraceSamplingConfigSchema.describe(
    'Distributed trace configuration for all API proxies in an environment. You can also override the configuration for a specific API proxy using the distributed trace configuration overrides API.',
  ),
}).describe('TraceConfig defines the configurations in an environment of distributed trace.')

export type GoogleCloudApigeeV1TraceConfig = typeof GoogleCloudApigeeV1TraceConfigSchema.infer

export const GoogleIamV1AuditLogConfigSchema = type({
  'exemptedMembers?': type('string[]').describe(
    'Specifies the identities that do not cause logging for this type of permission. Follows the same format of Binding.members.',
  ),
  'logType?': type("'LOG_TYPE_UNSPECIFIED' | 'ADMIN_READ' | 'DATA_WRITE' | 'DATA_READ'").describe(
    'The log type that this config enables.',
  ),
}).describe(
  'Provides the configuration for logging a type of permissions. Example: { "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" } ] } This enables \'DATA_READ\' and \'DATA_WRITE\' logging, while exempting jose@example.com from DATA_READ logging.',
)

export type GoogleIamV1AuditLogConfig = typeof GoogleIamV1AuditLogConfigSchema.infer

export const GoogleIamV1AuditConfigSchema = type({
  'auditLogConfigs?': type(GoogleIamV1AuditLogConfigSchema)
    .array()
    .describe('The configuration for logging of each type of permission.'),
  'service?': type('string').describe(
    'Specifies a service that will be enabled for audit logging. For example, `storage.googleapis.com`, `cloudsql.googleapis.com`. `allServices` is a special value that covers all services.',
  ),
}).describe(
  'Specifies the audit configuration for a service. The configuration determines which permission types are logged, and what identities, if any, are exempted from logging. An AuditConfig must have one or more AuditLogConfigs. If there are AuditConfigs for both `allServices` and a specific service, the union of the two AuditConfigs is used for that service: the log_types specified in each AuditConfig are enabled, and the exempted_members in each AuditLogConfig are exempted. Example Policy with multiple AuditConfigs: { "audit_configs": [ { "service": "allServices", "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" }, { "log_type": "ADMIN_READ" } ] }, { "service": "sampleservice.googleapis.com", "audit_log_configs": [ { "log_type": "DATA_READ" }, { "log_type": "DATA_WRITE", "exempted_members": [ "user:aliya@example.com" ] } ] } ] } For sampleservice, this policy enables DATA_READ, DATA_WRITE and ADMIN_READ logging. It also exempts `jose@example.com` from DATA_READ logging, and `aliya@example.com` from DATA_WRITE logging.',
)

export type GoogleIamV1AuditConfig = typeof GoogleIamV1AuditConfigSchema.infer

export const GoogleTypeExprSchema = type({
  'description?': type('string').describe(
    'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
  ),
  'expression?': type('string').describe(
    'Textual representation of an expression in Common Expression Language syntax.',
  ),
  'location?': type('string').describe(
    'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
  ),
  'title?': type('string').describe(
    'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
  ),
}).describe(
  'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
)

export type GoogleTypeExpr = typeof GoogleTypeExprSchema.infer

export const GoogleIamV1BindingSchema = type({
  'condition?': GoogleTypeExprSchema.describe(
    'The condition that is associated with this binding. If the condition evaluates to `true`, then this binding applies to the current request. If the condition evaluates to `false`, then this binding does not apply to the current request. However, a different role binding might grant the same role to one or more of the principals in this binding. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
  ),
  'members?': type('string[]').describe(
    'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding.',
  ),
  'role?': type('string').describe(
    'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`.',
  ),
}).describe('Associates `members`, or principals, with a `role`.')

export type GoogleIamV1Binding = typeof GoogleIamV1BindingSchema.infer

export const GoogleIamV1PolicySchema = type({
  'auditConfigs?': type(GoogleIamV1AuditConfigSchema)
    .array()
    .describe('Specifies cloud audit logging configuration for this policy.'),
  'bindings?': type(GoogleIamV1BindingSchema)
    .array()
    .describe(
      'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
    ),
  'etag?': type('string').describe(
    '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
  ),
  'version?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
  ),
}).describe(
  'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } **YAML example:** bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
)

export type GoogleIamV1Policy = typeof GoogleIamV1PolicySchema.infer

export const GoogleIamV1SetIamPolicyRequestSchema = type({
  'policy?': GoogleIamV1PolicySchema.describe(
    'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
  ),
  'updateMask?': type('string').describe(
    'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
  ),
}).describe('Request message for `SetIamPolicy` method.')

export type GoogleIamV1SetIamPolicyRequest = typeof GoogleIamV1SetIamPolicyRequestSchema.infer

export const GoogleIamV1TestIamPermissionsRequestSchema = type({
  'permissions?': type('string[]').describe(
    'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
  ),
}).describe('Request message for `TestIamPermissions` method.')

export type GoogleIamV1TestIamPermissionsRequest =
  typeof GoogleIamV1TestIamPermissionsRequestSchema.infer

export const GoogleIamV1TestIamPermissionsResponseSchema = type({
  'permissions?': type('string[]').describe(
    'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
  ),
}).describe('Response message for `TestIamPermissions` method.')

export type GoogleIamV1TestIamPermissionsResponse =
  typeof GoogleIamV1TestIamPermissionsResponseSchema.infer

export const GoogleLongrunningOperationSchema = type({
  'done?': type('boolean').describe(
    'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
  ),
  'error?': GoogleRpcStatusSchema.describe(
    'The error result of the operation in case of failure or cancellation.',
  ),
  'metadata?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
  ),
  'name?': type('string').describe(
    'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
  ),
  'response?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
  ),
}).describe(
  'This resource represents a long-running operation that is the result of a network API call.',
)

export type GoogleLongrunningOperation = typeof GoogleLongrunningOperationSchema.infer

export const GoogleLongrunningListOperationsResponseSchema = type({
  'nextPageToken?': type('string').describe('The standard List next-page token.'),
  'operations?': type(GoogleLongrunningOperationSchema)
    .array()
    .describe('A list of operations that matches the specified filter in the request.'),
}).describe('The response message for Operations.ListOperations.')

export type GoogleLongrunningListOperationsResponse =
  typeof GoogleLongrunningListOperationsResponseSchema.infer

export const GoogleProtobufEmptySchema = type({}).describe(
  'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
)

export type GoogleProtobufEmpty = typeof GoogleProtobufEmptySchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const postV1OrganizationsHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'parent?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudApigeeV1OrganizationSchema['~standard'] },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const postV1InstanceReportStatusHandler = defineHandler({
  param: { '~standard': type({ instance: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudApigeeV1ReportInstanceStatusRequestSchema['~standard'] },
  response: { '~standard': GoogleCloudApigeeV1ReportInstanceStatusResponseSchema['~standard'] },
})

export const getV1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'format?': "'INGRESS_CONFIG_VIEW_UNSPECIFIED' | 'BASIC' | 'FULL'",
      'envgroupHostname?': 'string',
      'filter?': 'string',
      'limit?': 'string',
      'offset?': 'string',
      'realtime?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'select?': 'string',
      'sort?': 'string',
      'sortby?': 'string',
      'timeRange?': 'string',
      'timeUnit?': 'string',
      'topk?': 'string',
      'tsAscending?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'tzo?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleCloudApigeeV1ApiCategorySchema['~standard'] },
})

export const putV1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'ignoreExpiryValidation?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'ignoreNewlineValidation?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  json: { '~standard': GoogleCloudApigeeV1CustomReportSchema['~standard'] },
  response: { '~standard': GoogleCloudApigeeV1CustomReportSchema['~standard'] },
})

export const postV1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'validate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': GoogleApiHttpBodySchema['~standard'] },
  response: { '~standard': GoogleCloudApigeeV1SharedFlowRevisionSchema['~standard'] },
})

export const deleteV1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'retention?': "'DELETION_RETENTION_UNSPECIFIED' | 'MINIMUM'",
    })['~standard'],
  },
  response: { '~standard': GoogleCloudApigeeV1ApiResponseWrapperSchema['~standard'] },
})

export const patchV1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'updateMask?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudApigeeV1ApiCategoryDataSchema['~standard'] },
  response: { '~standard': GoogleCloudApigeeV1ApiCategorySchema['~standard'] },
})

export const postV1NameAttributesHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudApigeeV1AttributesSchema['~standard'] },
  response: { '~standard': GoogleCloudApigeeV1AttributesSchema['~standard'] },
})

export const getV1NameCertificateHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleApiHttpBodySchema['~standard'] },
})

export const getV1NameCsrHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleApiHttpBodySchema['~standard'] },
})

export const deleteV1NameDataHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleProtobufEmptySchema['~standard'] },
})

export const getV1NameDeploymentsHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleCloudApigeeV1DeploymentSchema['~standard'] },
})

export const postV1NameDeploymentsHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'override?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'serviceAccount?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleCloudApigeeV1DeploymentSchema['~standard'] },
})

export const deleteV1NameDeploymentsHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'sequencedRollout?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GoogleProtobufEmptySchema['~standard'] },
})

export const postV1NameDeploymentsGenerateDeployChangeReportHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'override?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GoogleCloudApigeeV1DeploymentChangeReportSchema['~standard'] },
})

export const postV1NameDeploymentsGenerateUndeployChangeReportHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleCloudApigeeV1DeploymentChangeReportSchema['~standard'] },
})

export const getV1NameOperationsHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleLongrunningListOperationsResponseSchema['~standard'] },
})

export const postV1NameActivateHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudApigeeV1ActivateNatAddressRequestSchema['~standard'] },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const postV1NameAdjustHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudApigeeV1AdjustDeveloperBalanceRequestSchema['~standard'] },
  response: { '~standard': GoogleCloudApigeeV1DeveloperBalanceSchema['~standard'] },
})

export const postV1NameCreditHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudApigeeV1CreditDeveloperBalanceRequestSchema['~standard'] },
  response: { '~standard': GoogleCloudApigeeV1DeveloperBalanceSchema['~standard'] },
})

export const postV1NameExpireHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudApigeeV1ExpireDeveloperSubscriptionRequestSchema['~standard'] },
  response: { '~standard': GoogleCloudApigeeV1DeveloperSubscriptionSchema['~standard'] },
})

export const postV1NameGenerateDownloadUrlHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudApigeeV1GenerateDownloadUrlRequestSchema['~standard'] },
  response: { '~standard': GoogleCloudApigeeV1GenerateDownloadUrlResponseSchema['~standard'] },
})

export const getV1NameGetProjectMappingHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleCloudApigeeV1OrganizationProjectMappingSchema['~standard'] },
})

export const postV1NameGetSyncAuthorizationHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudApigeeV1GetSyncAuthorizationRequestSchema['~standard'] },
  response: { '~standard': GoogleCloudApigeeV1SyncAuthorizationSchema['~standard'] },
})

export const getV1NameListRevisionsHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': GoogleCloudApigeeV1ListSecurityProfileRevisionsResponseSchema['~standard'],
  },
})

export const postV1NameSetSyncAuthorizationHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudApigeeV1SyncAuthorizationSchema['~standard'] },
  response: { '~standard': GoogleCloudApigeeV1SyncAuthorizationSchema['~standard'] },
})

export const postV1OrgenvSecurityStatsQueryTabularStatsHandler = defineHandler({
  param: { '~standard': type({ orgenv: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudApigeeV1QueryTabularStatsRequestSchema['~standard'] },
  response: { '~standard': GoogleCloudApigeeV1QueryTabularStatsResponseSchema['~standard'] },
})

export const postV1OrgenvSecurityStatsQueryTimeSeriesStatsHandler = defineHandler({
  param: { '~standard': type({ orgenv: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudApigeeV1QueryTimeSeriesStatsRequestSchema['~standard'] },
  response: { '~standard': GoogleCloudApigeeV1QueryTimeSeriesStatsResponseSchema['~standard'] },
})

export const postV1OrgSetAddonsHandler = defineHandler({
  param: { '~standard': type({ org: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudApigeeV1SetAddonsRequestSchema['~standard'] },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const getV1ParentHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleCloudApigeeV1ListOrganizationsResponseSchema['~standard'] },
})

export const postV1ParentAliasesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      '_password?': 'string',
      'alias?': 'string',
      'format?': 'string',
      'ignoreExpiryValidation?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'ignoreNewlineValidation?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  json: { '~standard': GoogleApiHttpBodySchema['~standard'] },
  response: { '~standard': GoogleCloudApigeeV1AliasSchema['~standard'] },
})

export const getV1ParentAnalyticsDatastoresHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'targetType?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleCloudApigeeV1ListDatastoresResponseSchema['~standard'] },
})

export const postV1ParentAnalyticsDatastoresHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudApigeeV1DatastoreSchema['~standard'] },
  response: { '~standard': GoogleCloudApigeeV1DatastoreSchema['~standard'] },
})

export const postV1ParentAnalyticsDatastoresTestHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudApigeeV1DatastoreSchema['~standard'] },
  response: { '~standard': GoogleCloudApigeeV1TestDatastoreResponseSchema['~standard'] },
})

export const getV1ParentAnalyticsExportsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleCloudApigeeV1ListExportsResponseSchema['~standard'] },
})

export const postV1ParentAnalyticsExportsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudApigeeV1ExportRequestSchema['~standard'] },
  response: { '~standard': GoogleCloudApigeeV1ExportSchema['~standard'] },
})

export const getV1ParentApicategoriesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleCloudApigeeV1ListApiCategoriesResponseSchema['~standard'] },
})

export const postV1ParentApicategoriesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudApigeeV1ApiCategoryDataSchema['~standard'] },
  response: { '~standard': GoogleCloudApigeeV1ApiCategorySchema['~standard'] },
})

export const getV1ParentApiproductsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'attributename?': 'string',
      'attributevalue?': 'string',
      'count?': 'string',
      'expand?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'startKey?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleCloudApigeeV1ListApiProductsResponseSchema['~standard'] },
})

export const postV1ParentApiproductsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudApigeeV1ApiProductSchema['~standard'] },
  response: { '~standard': GoogleCloudApigeeV1ApiProductSchema['~standard'] },
})

export const getV1ParentApisHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'includeMetaData?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'includeRevisions?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GoogleCloudApigeeV1ListApiProxiesResponseSchema['~standard'] },
})

export const postV1ParentApisHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'action?': 'string',
      'name?': 'string',
      'validate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': GoogleApiHttpBodySchema['~standard'] },
  response: { '~standard': GoogleCloudApigeeV1ApiProxyRevisionSchema['~standard'] },
})

export const getV1ParentAppsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'count?': 'string',
      'expand?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shallowExpand?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'startKey?': 'string',
      'includeCred?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'keyStatus?': 'string',
      'rows?': 'string',
      'status?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleCloudApigeeV1ListDeveloperAppsResponseSchema['~standard'] },
})

export const postV1ParentAppsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudApigeeV1DeveloperAppSchema['~standard'] },
  response: { '~standard': GoogleCloudApigeeV1DeveloperAppSchema['~standard'] },
})

export const getV1ParentArchiveDeploymentsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleCloudApigeeV1ListArchiveDeploymentsResponseSchema['~standard'] },
})

export const postV1ParentArchiveDeploymentsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudApigeeV1ArchiveDeploymentSchema['~standard'] },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const postV1ParentArchiveDeploymentsGenerateUploadUrlHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudApigeeV1GenerateUploadUrlRequestSchema['~standard'] },
  response: { '~standard': GoogleCloudApigeeV1GenerateUploadUrlResponseSchema['~standard'] },
})

export const getV1ParentAttachmentsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleCloudApigeeV1ListInstanceAttachmentsResponseSchema['~standard'] },
})

export const postV1ParentAttachmentsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudApigeeV1InstanceAttachmentSchema['~standard'] },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const getV1ParentAttributesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleCloudApigeeV1AttributesSchema['~standard'] },
})

export const postV1ParentAttributesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudApigeeV1AttributesSchema['~standard'] },
  response: { '~standard': GoogleCloudApigeeV1AttributesSchema['~standard'] },
})

export const postV1ParentCanaryevaluationsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudApigeeV1CanaryEvaluationSchema['~standard'] },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const getV1ParentDatacollectorsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleCloudApigeeV1ListDataCollectorsResponseSchema['~standard'] },
})

export const postV1ParentDatacollectorsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'dataCollectorId?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudApigeeV1DataCollectorSchema['~standard'] },
  response: { '~standard': GoogleCloudApigeeV1DataCollectorSchema['~standard'] },
})

export const getV1ParentDebugsessionsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleCloudApigeeV1ListDebugSessionsResponseSchema['~standard'] },
})

export const postV1ParentDebugsessionsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'timeout?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudApigeeV1DebugSessionSchema['~standard'] },
  response: { '~standard': GoogleCloudApigeeV1DebugSessionSchema['~standard'] },
})

export const getV1ParentDeploymentsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'sharedFlows?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GoogleCloudApigeeV1ListDeploymentsResponseSchema['~standard'] },
})

export const getV1ParentDevelopersHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'app?': 'string',
      'count?': 'string',
      'expand?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ids?': 'string',
      'includeCompany?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'startKey?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleCloudApigeeV1ListOfDevelopersResponseSchema['~standard'] },
})

export const postV1ParentDevelopersHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudApigeeV1DeveloperSchema['~standard'] },
  response: { '~standard': GoogleCloudApigeeV1DeveloperSchema['~standard'] },
})

export const getV1ParentEndpointAttachmentsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleCloudApigeeV1ListEndpointAttachmentsResponseSchema['~standard'] },
})

export const postV1ParentEndpointAttachmentsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'endpointAttachmentId?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudApigeeV1EndpointAttachmentSchema['~standard'] },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const getV1ParentEntriesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleCloudApigeeV1ListKeyValueEntriesResponseSchema['~standard'] },
})

export const postV1ParentEntriesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudApigeeV1KeyValueEntrySchema['~standard'] },
  response: { '~standard': GoogleCloudApigeeV1KeyValueEntrySchema['~standard'] },
})

export const getV1ParentEnvgroupsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleCloudApigeeV1ListEnvironmentGroupsResponseSchema['~standard'] },
})

export const postV1ParentEnvgroupsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'name?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudApigeeV1EnvironmentGroupSchema['~standard'] },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const postV1ParentEnvironmentsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'name?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': GoogleCloudApigeeV1SecurityProfileEnvironmentAssociationSchema['~standard'],
  },
  response: {
    '~standard': GoogleCloudApigeeV1SecurityProfileEnvironmentAssociationSchema['~standard'],
  },
})

export const getV1ParentHostQueriesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'dataset?': 'string',
      'envgroupHostname?': 'string',
      'from?': 'string',
      'inclQueriesWithoutReport?': 'string',
      'status?': 'string',
      'submittedBy?': 'string',
      'to?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleCloudApigeeV1ListAsyncQueriesResponseSchema['~standard'] },
})

export const postV1ParentHostQueriesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudApigeeV1QuerySchema['~standard'] },
  response: { '~standard': GoogleCloudApigeeV1AsyncQuerySchema['~standard'] },
})

export const getV1ParentHostSecurityReportsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'dataset?': 'string',
      'envgroupHostname?': 'string',
      'from?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'status?': 'string',
      'submittedBy?': 'string',
      'to?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleCloudApigeeV1ListSecurityReportsResponseSchema['~standard'] },
})

export const postV1ParentHostSecurityReportsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudApigeeV1SecurityReportQuerySchema['~standard'] },
  response: { '~standard': GoogleCloudApigeeV1SecurityReportSchema['~standard'] },
})

export const getV1ParentInstancesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleCloudApigeeV1ListInstancesResponseSchema['~standard'] },
})

export const postV1ParentInstancesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudApigeeV1InstanceSchema['~standard'] },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const postV1ParentKeysHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudApigeeV1DeveloperAppKeySchema['~standard'] },
  response: { '~standard': GoogleCloudApigeeV1DeveloperAppKeySchema['~standard'] },
})

export const postV1ParentKeysCreateHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudApigeeV1DeveloperAppKeySchema['~standard'] },
  response: { '~standard': GoogleCloudApigeeV1DeveloperAppKeySchema['~standard'] },
})

export const postV1ParentKeystoresHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'name?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudApigeeV1KeystoreSchema['~standard'] },
  response: { '~standard': GoogleCloudApigeeV1KeystoreSchema['~standard'] },
})

export const postV1ParentKeyvaluemapsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudApigeeV1KeyValueMapSchema['~standard'] },
  response: { '~standard': GoogleCloudApigeeV1KeyValueMapSchema['~standard'] },
})

export const getV1ParentNatAddressesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleCloudApigeeV1ListNatAddressesResponseSchema['~standard'] },
})

export const postV1ParentNatAddressesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudApigeeV1NatAddressSchema['~standard'] },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const getV1ParentOverridesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleCloudApigeeV1ListTraceConfigOverridesResponseSchema['~standard'] },
})

export const postV1ParentOverridesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudApigeeV1TraceConfigOverrideSchema['~standard'] },
  response: { '~standard': GoogleCloudApigeeV1TraceConfigOverrideSchema['~standard'] },
})

export const getV1ParentQueriesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'dataset?': 'string',
      'from?': 'string',
      'inclQueriesWithoutReport?': 'string',
      'status?': 'string',
      'submittedBy?': 'string',
      'to?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleCloudApigeeV1ListAsyncQueriesResponseSchema['~standard'] },
})

export const postV1ParentQueriesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudApigeeV1QuerySchema['~standard'] },
  response: { '~standard': GoogleCloudApigeeV1AsyncQuerySchema['~standard'] },
})

export const getV1ParentRateplansHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'expand?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'orderBy?': 'string',
      'startKey?': 'string',
      'state?': "'STATE_UNSPECIFIED' | 'DRAFT' | 'PUBLISHED'",
    })['~standard'],
  },
  response: { '~standard': GoogleCloudApigeeV1ListRatePlansResponseSchema['~standard'] },
})

export const postV1ParentRateplansHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudApigeeV1RatePlanSchema['~standard'] },
  response: { '~standard': GoogleCloudApigeeV1RatePlanSchema['~standard'] },
})

export const postV1ParentReferencesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudApigeeV1ReferenceSchema['~standard'] },
  response: { '~standard': GoogleCloudApigeeV1ReferenceSchema['~standard'] },
})

export const getV1ParentReportsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'expand?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GoogleCloudApigeeV1ListCustomReportsResponseSchema['~standard'] },
})

export const postV1ParentReportsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudApigeeV1CustomReportSchema['~standard'] },
  response: { '~standard': GoogleCloudApigeeV1CustomReportSchema['~standard'] },
})

export const getV1ParentResourcefilesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'type?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleCloudApigeeV1ListEnvironmentResourcesResponseSchema['~standard'] },
})

export const postV1ParentResourcefilesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'name?': 'string',
      'type?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleApiHttpBodySchema['~standard'] },
  response: { '~standard': GoogleCloudApigeeV1ResourceFileSchema['~standard'] },
})

export const getV1ParentResourcefilesTypeHandler = defineHandler({
  param: { '~standard': type({ parent: 'string', type: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleCloudApigeeV1ListEnvironmentResourcesResponseSchema['~standard'] },
})

export const getV1ParentResourcefilesTypeNameHandler = defineHandler({
  param: { '~standard': type({ parent: 'string', type: 'string', name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleApiHttpBodySchema['~standard'] },
})

export const putV1ParentResourcefilesTypeNameHandler = defineHandler({
  param: { '~standard': type({ parent: 'string', type: 'string', name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleApiHttpBodySchema['~standard'] },
  response: { '~standard': GoogleCloudApigeeV1ResourceFileSchema['~standard'] },
})

export const deleteV1ParentResourcefilesTypeNameHandler = defineHandler({
  param: { '~standard': type({ parent: 'string', type: 'string', name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleCloudApigeeV1ResourceFileSchema['~standard'] },
})

export const getV1ParentSecurityIncidentsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleCloudApigeeV1ListSecurityIncidentsResponseSchema['~standard'] },
})

export const getV1ParentSecurityProfilesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleCloudApigeeV1ListSecurityProfilesResponseSchema['~standard'] },
})

export const getV1ParentSecurityReportsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'dataset?': 'string',
      'from?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'status?': 'string',
      'submittedBy?': 'string',
      'to?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleCloudApigeeV1ListSecurityReportsResponseSchema['~standard'] },
})

export const postV1ParentSecurityReportsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudApigeeV1SecurityReportQuerySchema['~standard'] },
  response: { '~standard': GoogleCloudApigeeV1SecurityReportSchema['~standard'] },
})

export const getV1ParentSharedflowsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'includeMetaData?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'includeRevisions?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GoogleCloudApigeeV1ListSharedFlowsResponseSchema['~standard'] },
})

export const postV1ParentSharedflowsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'action?': 'string',
      'name?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleApiHttpBodySchema['~standard'] },
  response: { '~standard': GoogleCloudApigeeV1SharedFlowRevisionSchema['~standard'] },
})

export const getV1ParentSubscriptionsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'startKey?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': GoogleCloudApigeeV1ListDeveloperSubscriptionsResponseSchema['~standard'],
  },
})

export const postV1ParentSubscriptionsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudApigeeV1DeveloperSubscriptionSchema['~standard'] },
  response: { '~standard': GoogleCloudApigeeV1DeveloperSubscriptionSchema['~standard'] },
})

export const postV1ParentTargetserversHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'name?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudApigeeV1TargetServerSchema['~standard'] },
  response: { '~standard': GoogleCloudApigeeV1TargetServerSchema['~standard'] },
})

export const postV1ParentSubscribeHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleCloudApigeeV1SubscriptionSchema['~standard'] },
})

export const postV1ParentUnsubscribeHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudApigeeV1SubscriptionSchema['~standard'] },
  response: { '~standard': GoogleProtobufEmptySchema['~standard'] },
})

export const postV1ProfileEnvironmentComputeEnvironmentScoresHandler = defineHandler({
  param: { '~standard': type({ profileEnvironment: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudApigeeV1ComputeEnvironmentScoresRequestSchema['~standard'] },
  response: { '~standard': GoogleCloudApigeeV1ComputeEnvironmentScoresResponseSchema['~standard'] },
})

export const postV1ProjectProvisionOrganizationHandler = defineHandler({
  param: { '~standard': type({ project: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudApigeeV1ProvisionOrganizationRequestSchema['~standard'] },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const getV1ResourceGetIamPolicyHandler = defineHandler({
  param: { '~standard': type({ resource: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'options.requestedPolicyVersion?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': GoogleIamV1PolicySchema['~standard'] },
})

export const postV1ResourceSetIamPolicyHandler = defineHandler({
  param: { '~standard': type({ resource: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleIamV1SetIamPolicyRequestSchema['~standard'] },
  response: { '~standard': GoogleIamV1PolicySchema['~standard'] },
})

export const postV1ResourceTestIamPermissionsHandler = defineHandler({
  param: { '~standard': type({ resource: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleIamV1TestIamPermissionsRequestSchema['~standard'] },
  response: { '~standard': GoogleIamV1TestIamPermissionsResponseSchema['~standard'] },
})
