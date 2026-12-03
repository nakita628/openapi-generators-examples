import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const EdgeConfigstoreBundleBadBundleViolationSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(
        v.string(),
        v.description('A description of why the bundle is invalid and how to fix it.'),
      ),
      filename: v.pipe(
        v.string(),
        v.description(
          'The filename (including relative path from the bundle root) in which the error occurred.',
        ),
      ),
    }),
  ),
  v.description('A message type used to describe a single bundle validation error.'),
)

export type EdgeConfigstoreBundleBadBundleViolation = v.InferOutput<
  typeof EdgeConfigstoreBundleBadBundleViolationSchema
>

export const EdgeConfigstoreBundleBadBundleSchema = v.pipe(
  v.partial(
    v.object({
      violations: v.pipe(
        v.array(EdgeConfigstoreBundleBadBundleViolationSchema),
        v.description('Describes all precondition violations.'),
      ),
    }),
  ),
  v.description('Describes why a bundle is invalid. Intended for use in error details.'),
)

export type EdgeConfigstoreBundleBadBundle = v.InferOutput<
  typeof EdgeConfigstoreBundleBadBundleSchema
>

export const GoogleApiHttpBodySchema = v.pipe(
  v.partial(
    v.object({
      contentType: v.pipe(
        v.string(),
        v.description(
          'The HTTP Content-Type header value specifying the content type of the body.',
        ),
      ),
      data: v.pipe(v.string(), v.description('The HTTP request/response body as raw binary.')),
      extensions: v.pipe(
        v.array(
          v.record(
            v.string(),
            v.pipe(
              v.any(),
              v.description('Properties of the object. Contains field @type with type URL.'),
            ),
          ),
        ),
        v.description(
          'Application specific response metadata. Must be set in the first response for streaming APIs.',
        ),
      ),
    }),
  ),
  v.description(
    "Message that represents an arbitrary HTTP body. It should only be used for payload formats that can't be represented as JSON, such as raw binary or an HTML page. This message can be used both in streaming and non-streaming API methods in the request as well as the response. It can be used as a top-level request field, which is convenient if one wants to extract parameters from either the URL or HTTP template into the request fields and also want access to the raw HTTP body. Example: message GetResourceRequest { // A unique request id. string request_id = 1; // The raw HTTP body is bound to this field. google.api.HttpBody http_body = 2; } service ResourceService { rpc GetResource(GetResourceRequest) returns (google.api.HttpBody); rpc UpdateResource(google.api.HttpBody) returns (google.protobuf.Empty); } Example with streaming methods: service CaldavService { rpc GetCalendar(stream google.api.HttpBody) returns (stream google.api.HttpBody); rpc UpdateCalendar(stream google.api.HttpBody) returns (stream google.api.HttpBody); } Use of this type only changes how the request and response bodies are handled, all other features will continue to work unchanged.",
  ),
)

export type GoogleApiHttpBody = v.InferOutput<typeof GoogleApiHttpBodySchema>

export const GoogleCloudApigeeV1AccessGetSchema = v.pipe(
  v.partial(v.object({ name: v.string(), value: v.string() })),
  v.description('Get action. For example, "Get" : { "name" : "target.name", "value" : "default" }'),
)

export type GoogleCloudApigeeV1AccessGet = v.InferOutput<typeof GoogleCloudApigeeV1AccessGetSchema>

export const GoogleCloudApigeeV1AccessRemoveSchema = v.pipe(
  v.partial(v.object({ name: v.string(), success: v.boolean() })),
  v.description(
    'Remove action. For example, "Remove" : { "name" : "target.name", "success" : true }',
  ),
)

export type GoogleCloudApigeeV1AccessRemove = v.InferOutput<
  typeof GoogleCloudApigeeV1AccessRemoveSchema
>

export const GoogleCloudApigeeV1AccessSetSchema = v.pipe(
  v.partial(v.object({ name: v.string(), success: v.boolean(), value: v.string() })),
  v.description(
    'Set action. For example, "Set" : { "name" : "target.name", "success" : true, "value" : "default" }',
  ),
)

export type GoogleCloudApigeeV1AccessSet = v.InferOutput<typeof GoogleCloudApigeeV1AccessSetSchema>

export const GoogleCloudApigeeV1AccessSchema = v.partial(
  v.object({
    Get: GoogleCloudApigeeV1AccessGetSchema,
    Remove: GoogleCloudApigeeV1AccessRemoveSchema,
    Set: GoogleCloudApigeeV1AccessSetSchema,
  }),
)

export type GoogleCloudApigeeV1Access = v.InferOutput<typeof GoogleCloudApigeeV1AccessSchema>

export const GoogleCloudApigeeV1ActivateNatAddressRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request for ActivateNatAddressRequest. Activate the nat address request.'),
)

export type GoogleCloudApigeeV1ActivateNatAddressRequest = v.InferOutput<
  typeof GoogleCloudApigeeV1ActivateNatAddressRequestSchema
>

export const GoogleCloudApigeeV1AdvancedApiOpsConfigSchema = v.pipe(
  v.partial(
    v.object({
      enabled: v.pipe(
        v.boolean(),
        v.description('Flag that specifies whether the Advanced API Ops add-on is enabled.'),
      ),
    }),
  ),
  v.description('Configuration for the Advanced API Ops add-on.'),
)

export type GoogleCloudApigeeV1AdvancedApiOpsConfig = v.InferOutput<
  typeof GoogleCloudApigeeV1AdvancedApiOpsConfigSchema
>

export const GoogleCloudApigeeV1ApiSecurityConfigSchema = v.pipe(
  v.partial(
    v.object({
      enabled: v.pipe(
        v.boolean(),
        v.description('Flag that specifies whether the API security add-on is enabled.'),
      ),
      expiresAt: v.pipe(
        v.string(),
        v.description(
          'Output only. Time at which the API Security add-on expires in in milliseconds since epoch. If unspecified, the add-on will never expire.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Configurations of the API Security add-on.'),
)

export type GoogleCloudApigeeV1ApiSecurityConfig = v.InferOutput<
  typeof GoogleCloudApigeeV1ApiSecurityConfigSchema
>

export const GoogleCloudApigeeV1ConnectorsPlatformConfigSchema = v.pipe(
  v.partial(
    v.object({
      enabled: v.pipe(
        v.boolean(),
        v.description('Flag that specifies whether the Connectors Platform add-on is enabled.'),
      ),
      expiresAt: v.pipe(
        v.string(),
        v.description(
          'Output only. Time at which the Connectors Platform add-on expires in milliseconds since epoch. If unspecified, the add-on will never expire.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Configuration for the Connectors Platform add-on.'),
)

export type GoogleCloudApigeeV1ConnectorsPlatformConfig = v.InferOutput<
  typeof GoogleCloudApigeeV1ConnectorsPlatformConfigSchema
>

export const GoogleCloudApigeeV1IntegrationConfigSchema = v.pipe(
  v.partial(
    v.object({
      enabled: v.pipe(
        v.boolean(),
        v.description('Flag that specifies whether the Integration add-on is enabled.'),
      ),
    }),
  ),
  v.description('Configuration for the Integration add-on.'),
)

export type GoogleCloudApigeeV1IntegrationConfig = v.InferOutput<
  typeof GoogleCloudApigeeV1IntegrationConfigSchema
>

export const GoogleCloudApigeeV1MonetizationConfigSchema = v.pipe(
  v.partial(
    v.object({
      enabled: v.pipe(
        v.boolean(),
        v.description('Flag that specifies whether the Monetization add-on is enabled.'),
      ),
    }),
  ),
  v.description('Configuration for the Monetization add-on.'),
)

export type GoogleCloudApigeeV1MonetizationConfig = v.InferOutput<
  typeof GoogleCloudApigeeV1MonetizationConfigSchema
>

export const GoogleCloudApigeeV1AddonsConfigSchema = v.pipe(
  v.partial(
    v.object({
      advancedApiOpsConfig: v.pipe(
        GoogleCloudApigeeV1AdvancedApiOpsConfigSchema,
        v.description('Configuration for the Advanced API Ops add-on.'),
      ),
      apiSecurityConfig: v.pipe(
        GoogleCloudApigeeV1ApiSecurityConfigSchema,
        v.description('Configuration for the API Security add-on.'),
      ),
      connectorsPlatformConfig: v.pipe(
        GoogleCloudApigeeV1ConnectorsPlatformConfigSchema,
        v.description('Configuration for the Connectors Platform add-on.'),
      ),
      integrationConfig: v.pipe(
        GoogleCloudApigeeV1IntegrationConfigSchema,
        v.description('Configuration for the Integration add-on.'),
      ),
      monetizationConfig: v.pipe(
        GoogleCloudApigeeV1MonetizationConfigSchema,
        v.description('Configuration for the Monetization add-on.'),
      ),
    }),
  ),
  v.description('Add-on configurations for the Apigee organization.'),
)

export type GoogleCloudApigeeV1AddonsConfig = v.InferOutput<
  typeof GoogleCloudApigeeV1AddonsConfigSchema
>

export const GoogleTypeMoneySchema = v.pipe(
  v.partial(
    v.object({
      currencyCode: v.pipe(
        v.string(),
        v.description('The three-letter currency code defined in ISO 4217.'),
      ),
      nanos: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Number of nano (10^-9) units of the amount. The value must be between -999,999,999 and +999,999,999 inclusive. If `units` is positive, `nanos` must be positive or zero. If `units` is zero, `nanos` can be positive, zero, or negative. If `units` is negative, `nanos` must be negative or zero. For example $-1.75 is represented as `units`=-1 and `nanos`=-750,000,000.',
        ),
      ),
      units: v.pipe(
        v.string(),
        v.description(
          'The whole units of the amount. For example if `currencyCode` is `"USD"`, then 1 unit is one US dollar.',
        ),
      ),
    }),
  ),
  v.description('Represents an amount of money with its currency type.'),
)

export type GoogleTypeMoney = v.InferOutput<typeof GoogleTypeMoneySchema>

export const GoogleCloudApigeeV1AdjustDeveloperBalanceRequestSchema = v.pipe(
  v.partial(
    v.object({
      adjustment: v.pipe(
        GoogleTypeMoneySchema,
        v.description(
          '* A positive value of `adjustment` means that that the API provider wants to adjust the balance for an under-charged developer i.e. the balance of the developer will decrease. * A negative value of `adjustment` means that that the API provider wants to adjust the balance for an over-charged developer i.e. the balance of the developer will increase.',
        ),
      ),
    }),
  ),
  v.description('Request for AdjustDeveloperBalance.'),
)

export type GoogleCloudApigeeV1AdjustDeveloperBalanceRequest = v.InferOutput<
  typeof GoogleCloudApigeeV1AdjustDeveloperBalanceRequestSchema
>

export const GoogleCloudApigeeV1CertInfoSchema = v.pipe(
  v.partial(
    v.object({
      basicConstraints: v.pipe(v.string(), v.description('X.509 basic constraints extension.')),
      expiryDate: v.pipe(
        v.string(),
        v.description('X.509 `notAfter` validity period in milliseconds since epoch.'),
      ),
      isValid: v.pipe(
        v.string(),
        v.description(
          'Flag that specifies whether the certificate is valid. Flag is set to `Yes` if the certificate is valid, `No` if expired, or `Not yet` if not yet valid.',
        ),
      ),
      issuer: v.pipe(v.string(), v.description('X.509 issuer.')),
      publicKey: v.pipe(
        v.string(),
        v.description('Public key component of the X.509 subject public key info.'),
      ),
      serialNumber: v.pipe(v.string(), v.description('X.509 serial number.')),
      sigAlgName: v.pipe(v.string(), v.description('X.509 signatureAlgorithm.')),
      subject: v.pipe(v.string(), v.description('X.509 subject.')),
      subjectAlternativeNames: v.pipe(
        v.array(v.string()),
        v.description('X.509 subject alternative names (SANs) extension.'),
      ),
      validFrom: v.pipe(
        v.string(),
        v.description('X.509 `notBefore` validity period in milliseconds since epoch.'),
      ),
      version: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('X.509 version.'),
      ),
    }),
  ),
  v.description('X.509 certificate as defined in RFC 5280.'),
)

export type GoogleCloudApigeeV1CertInfo = v.InferOutput<typeof GoogleCloudApigeeV1CertInfoSchema>

export const GoogleCloudApigeeV1CertificateSchema = v.partial(
  v.object({
    certInfo: v.pipe(
      v.array(GoogleCloudApigeeV1CertInfoSchema),
      v.description('Chain of certificates under this name.'),
    ),
  }),
)

export type GoogleCloudApigeeV1Certificate = v.InferOutput<
  typeof GoogleCloudApigeeV1CertificateSchema
>

export const GoogleCloudApigeeV1AliasSchema = v.pipe(
  v.partial(
    v.object({
      alias: v.pipe(
        v.string(),
        v.description(
          'Resource ID for this alias. Values must match the regular expression `[^/]{1,255}`.',
        ),
      ),
      certsInfo: v.pipe(
        GoogleCloudApigeeV1CertificateSchema,
        v.description('Chain of certificates under this alias.'),
      ),
      type: v.pipe(
        v.picklist(['ALIAS_TYPE_UNSPECIFIED', 'CERT', 'KEY_CERT']),
        v.description('Type of alias.'),
      ),
    }),
  ),
  v.description('Reference to a certificate or key/certificate pair.'),
)

export type GoogleCloudApigeeV1Alias = v.InferOutput<typeof GoogleCloudApigeeV1AliasSchema>

export const GoogleCloudApigeeV1AliasRevisionConfigSchema = v.partial(
  v.object({
    location: v.pipe(
      v.string(),
      v.description('Location of the alias file. For example, a Google Cloud Storage URI.'),
    ),
    name: v.pipe(
      v.string(),
      v.description(
        'Name of the alias revision included in the keystore in the following format: `organizations/{org}/environments/{env}/keystores/{keystore}/aliases/{alias}/revisions/{rev}`',
      ),
    ),
    type: v.picklist(['ALIAS_TYPE_UNSPECIFIED', 'CERT', 'KEY_CERT']),
  }),
)

export type GoogleCloudApigeeV1AliasRevisionConfig = v.InferOutput<
  typeof GoogleCloudApigeeV1AliasRevisionConfigSchema
>

export const GoogleCloudApigeeV1ApiCategoryDataSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.string(), v.description('ID of the category (a UUID).')),
      name: v.pipe(v.string(), v.description('Name of the category.')),
      siteId: v.pipe(v.string(), v.description('Name of the portal.')),
      updateTime: v.pipe(
        v.string(),
        v.description('Time the category was last modified in milliseconds since epoch.'),
      ),
    }),
  ),
  v.description('the Api category resource.'),
)

export type GoogleCloudApigeeV1ApiCategoryData = v.InferOutput<
  typeof GoogleCloudApigeeV1ApiCategoryDataSchema
>

export const GoogleCloudApigeeV1ApiCategorySchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(GoogleCloudApigeeV1ApiCategoryDataSchema, v.description('Details of category.')),
      errorCode: v.pipe(
        v.string(),
        v.description('ID that can be used to find errors in the log files.'),
      ),
      message: v.pipe(v.string(), v.description('Description of the operation.')),
      requestId: v.pipe(
        v.string(),
        v.description('ID that can be used to find request details in the log files.'),
      ),
      status: v.pipe(v.string(), v.description('Status of the operation.')),
    }),
  ),
  v.description('the Api category resource wrapped with response status, error_code etc.'),
)

export type GoogleCloudApigeeV1ApiCategory = v.InferOutput<
  typeof GoogleCloudApigeeV1ApiCategorySchema
>

export const GoogleCloudApigeeV1AttributeSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('API key of the attribute.')),
      value: v.pipe(v.string(), v.description('Value of the attribute.')),
    }),
  ),
  v.description('Key-value pair to store extra metadata.'),
)

export type GoogleCloudApigeeV1Attribute = v.InferOutput<typeof GoogleCloudApigeeV1AttributeSchema>

export const GoogleCloudApigeeV1GraphQLOperationSchema = v.pipe(
  v.partial(
    v.object({
      operation: v.pipe(
        v.string(),
        v.description(
          'GraphQL operation name. The name and operation type will be used to apply quotas. If no name is specified, the quota will be applied to all GraphQL operations irrespective of their operation names in the payload.',
        ),
      ),
      operationTypes: v.pipe(
        v.array(v.string()),
        v.description(
          'Required. GraphQL operation types. Valid values include `query` or `mutation`. **Note**: Apigee does not currently support `subscription` types.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents the pairing of GraphQL operation types and the GraphQL operation name.',
  ),
)

export type GoogleCloudApigeeV1GraphQLOperation = v.InferOutput<
  typeof GoogleCloudApigeeV1GraphQLOperationSchema
>

export const GoogleCloudApigeeV1QuotaSchema = v.pipe(
  v.partial(
    v.object({
      interval: v.pipe(
        v.string(),
        v.description(
          'Required. Time interval over which the number of request messages is calculated.',
        ),
      ),
      limit: v.pipe(
        v.string(),
        v.description(
          'Required. Upper limit allowed for the time interval and time unit specified. Requests exceeding this limit will be rejected.',
        ),
      ),
      timeUnit: v.pipe(
        v.string(),
        v.description(
          'Time unit defined for the `interval`. Valid values include `minute`, `hour`, `day`, or `month`. If `limit` and `interval` are valid, the default value is `hour`; otherwise, the default is null.',
        ),
      ),
    }),
  ),
  v.description(
    'Quota contains the essential parameters needed that can be applied on the resources, methods, API source combination associated with this API product. While Quota is optional, setting it prevents requests from exceeding the provisioned parameters.',
  ),
)

export type GoogleCloudApigeeV1Quota = v.InferOutput<typeof GoogleCloudApigeeV1QuotaSchema>

export const GoogleCloudApigeeV1GraphQLOperationConfigSchema = v.pipe(
  v.partial(
    v.object({
      apiSource: v.pipe(
        v.string(),
        v.description(
          'Required. Name of the API proxy endpoint or remote service with which the GraphQL operation and quota are associated.',
        ),
      ),
      attributes: v.pipe(
        v.array(GoogleCloudApigeeV1AttributeSchema),
        v.description('Custom attributes associated with the operation.'),
      ),
      operations: v.pipe(
        v.array(GoogleCloudApigeeV1GraphQLOperationSchema),
        v.description(
          'Required. List of GraphQL name/operation type pairs for the proxy or remote service to which quota will be applied. If only operation types are specified, the quota will be applied to all GraphQL requests irrespective of the GraphQL name. **Note**: Currently, you can specify only a single GraphQLOperation. Specifying more than one will cause the operation to fail.',
        ),
      ),
      quota: v.pipe(
        GoogleCloudApigeeV1QuotaSchema,
        v.description(
          'Quota parameters to be enforced for the resources, methods, and API source combination. If none are specified, quota enforcement will not be done.',
        ),
      ),
    }),
  ),
  v.description(
    'Binds the resources in a proxy or remote service with the GraphQL operation and its associated quota enforcement.',
  ),
)

export type GoogleCloudApigeeV1GraphQLOperationConfig = v.InferOutput<
  typeof GoogleCloudApigeeV1GraphQLOperationConfigSchema
>

export const GoogleCloudApigeeV1GraphQLOperationGroupSchema = v.pipe(
  v.partial(
    v.object({
      operationConfigType: v.pipe(
        v.string(),
        v.description(
          'Flag that specifies whether the configuration is for Apigee API proxy or a remote service. Valid values include `proxy` or `remoteservice`. Defaults to `proxy`. Set to `proxy` when Apigee API proxies are associated with the API product. Set to `remoteservice` when non-Apigee proxies like Istio-Envoy are associated with the API product.',
        ),
      ),
      operationConfigs: v.pipe(
        v.array(GoogleCloudApigeeV1GraphQLOperationConfigSchema),
        v.description(
          'Required. List of operation configurations for either Apigee API proxies or other remote services that are associated with this API product.',
        ),
      ),
    }),
  ),
  v.description(
    'List of graphQL operation configuration details associated with Apigee API proxies or remote services. Remote services are non-Apigee proxies, such as Istio-Envoy.',
  ),
)

export type GoogleCloudApigeeV1GraphQLOperationGroup = v.InferOutput<
  typeof GoogleCloudApigeeV1GraphQLOperationGroupSchema
>

export const GoogleCloudApigeeV1OperationSchema = v.pipe(
  v.partial(
    v.object({
      methods: v.pipe(
        v.array(v.string()),
        v.description(
          'methods refers to the REST verbs as in https://www.w3.org/Protocols/rfc2616/rfc2616-sec9.html. When none specified, all verb types are allowed.',
        ),
      ),
      resource: v.pipe(
        v.string(),
        v.description(
          'Required. REST resource path associated with the API proxy or remote service.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents the pairing of REST resource path and the actions (verbs) allowed on the resource path.',
  ),
)

export type GoogleCloudApigeeV1Operation = v.InferOutput<typeof GoogleCloudApigeeV1OperationSchema>

export const GoogleCloudApigeeV1OperationConfigSchema = v.pipe(
  v.partial(
    v.object({
      apiSource: v.pipe(
        v.string(),
        v.description(
          'Required. Name of the API proxy or remote service with which the resources, methods, and quota are associated.',
        ),
      ),
      attributes: v.pipe(
        v.array(GoogleCloudApigeeV1AttributeSchema),
        v.description('Custom attributes associated with the operation.'),
      ),
      operations: v.pipe(
        v.array(GoogleCloudApigeeV1OperationSchema),
        v.description(
          'List of resource/method pairs for the API proxy or remote service to which quota will applied. **Note**: Currently, you can specify only a single resource/method pair. The call will fail if more than one resource/method pair is provided.',
        ),
      ),
      quota: v.pipe(
        GoogleCloudApigeeV1QuotaSchema,
        v.description(
          'Quota parameters to be enforced for the resources, methods, and API source combination. If none are specified, quota enforcement will not be done.',
        ),
      ),
    }),
  ),
  v.description(
    'Binds the resources in an API proxy or remote service with the allowed REST methods and associated quota enforcement.',
  ),
)

export type GoogleCloudApigeeV1OperationConfig = v.InferOutput<
  typeof GoogleCloudApigeeV1OperationConfigSchema
>

export const GoogleCloudApigeeV1OperationGroupSchema = v.pipe(
  v.partial(
    v.object({
      operationConfigType: v.pipe(
        v.string(),
        v.description(
          'Flag that specifes whether the configuration is for Apigee API proxy or a remote service. Valid values include `proxy` or `remoteservice`. Defaults to `proxy`. Set to `proxy` when Apigee API proxies are associated with the API product. Set to `remoteservice` when non-Apigee proxies like Istio-Envoy are associated with the API product.',
        ),
      ),
      operationConfigs: v.pipe(
        v.array(GoogleCloudApigeeV1OperationConfigSchema),
        v.description(
          'Required. List of operation configurations for either Apigee API proxies or other remote services that are associated with this API product.',
        ),
      ),
    }),
  ),
  v.description(
    'List of operation configuration details associated with Apigee API proxies or remote services. Remote services are non-Apigee proxies, such as Istio-Envoy.',
  ),
)

export type GoogleCloudApigeeV1OperationGroup = v.InferOutput<
  typeof GoogleCloudApigeeV1OperationGroupSchema
>

export const GoogleCloudApigeeV1ApiProductSchema = v.partial(
  v.object({
    apiResources: v.pipe(
      v.array(v.string()),
      v.description(
        'Comma-separated list of API resources to be bundled in the API product. By default, the resource paths are mapped from the `proxy.pathsuffix` variable. The proxy path suffix is defined as the URI fragment following the ProxyEndpoint base path. For example, if the `apiResources` element is defined to be `/forecastrss` and the base path defined for the API proxy is `/weather`, then only requests to `/weather/forecastrss` are permitted by the API product. You can select a specific path, or you can select all subpaths with the following wildcard: - `/**`: Indicates that all sub-URIs are included. - `/*` : Indicates that only URIs one level down are included. By default, / supports the same resources as /** as well as the base path defined by the API proxy. For example, if the base path of the API proxy is `/v1/weatherapikey`, then the API product supports requests to `/v1/weatherapikey` and to any sub-URIs, such as `/v1/weatherapikey/forecastrss`, `/v1/weatherapikey/region/CA`, and so on. For more information, see Managing API products.',
      ),
    ),
    approvalType: v.pipe(
      v.string(),
      v.description(
        'Flag that specifies how API keys are approved to access the APIs defined by the API product. If set to `manual`, the consumer key is generated and returned in "pending" state. In this case, the API keys won\'t work until they have been explicitly approved. If set to `auto`, the consumer key is generated and returned in "approved" state and can be used immediately. **Note:** Typically, `auto` is used to provide access to free or trial API products that provide limited quota or capabilities.',
      ),
    ),
    attributes: v.pipe(
      v.array(GoogleCloudApigeeV1AttributeSchema),
      v.description(
        'Array of attributes that may be used to extend the default API product profile with customer-specific metadata. You can specify a maximum of 18 attributes. Use this property to specify the access level of the API product as either `public`, `private`, or `internal`. Only products marked `public` are available to developers in the Apigee developer portal. For example, you can set a product to `internal` while it is in development and then change access to `public` when it is ready to release on the portal. API products marked as `private` do not appear on the portal, but can be accessed by external developers.',
      ),
    ),
    createdAt: v.pipe(
      v.string(),
      v.description(
        'Response only. Creation time of this environment as milliseconds since epoch.',
      ),
    ),
    description: v.pipe(
      v.string(),
      v.description(
        'Description of the API product. Include key information about the API product that is not captured by other fields.',
      ),
    ),
    displayName: v.pipe(
      v.string(),
      v.description(
        'Name displayed in the UI or developer portal to developers registering for API access.',
      ),
    ),
    environments: v.pipe(
      v.array(v.string()),
      v.description(
        'Comma-separated list of environment names to which the API product is bound. Requests to environments that are not listed are rejected. By specifying one or more environments, you can bind the resources listed in the API product to a specific environment, preventing developers from accessing those resources through API proxies deployed in another environment. This setting is used, for example, to prevent resources associated with API proxies in `prod` from being accessed by API proxies deployed in `test`.',
      ),
    ),
    graphqlOperationGroup: v.pipe(
      GoogleCloudApigeeV1GraphQLOperationGroupSchema,
      v.description(
        'Configuration used to group Apigee proxies or remote services with graphQL operation name, graphQL operation type and quotas. This grouping allows us to precisely set quota for a particular combination of graphQL name and operation type for a particular proxy request. If graphQL name is not set, this would imply quota will be applied on all graphQL requests matching the operation type.',
      ),
    ),
    lastModifiedAt: v.pipe(
      v.string(),
      v.description(
        'Response only. Modified time of this environment as milliseconds since epoch.',
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description(
        'Internal name of the API product. Characters you can use in the name are restricted to: `A-Z0-9._\\-$ %`. **Note:** The internal name cannot be edited when updating the API product.',
      ),
    ),
    operationGroup: v.pipe(
      GoogleCloudApigeeV1OperationGroupSchema,
      v.description(
        'Configuration used to group Apigee proxies or remote services with resources, method types, and quotas. The resource refers to the resource URI (excluding the base path). With this grouping, the API product creator is able to fine-tune and give precise control over which REST methods have access to specific resources and how many calls can be made (using the `quota` setting). **Note:** The `api_resources` setting cannot be specified for both the API product and operation group; otherwise the call will fail.',
      ),
    ),
    proxies: v.pipe(
      v.array(v.string()),
      v.description(
        'Comma-separated list of API proxy names to which this API product is bound. By specifying API proxies, you can associate resources in the API product with specific API proxies, preventing developers from accessing those resources through other API proxies. Apigee rejects requests to API proxies that are not listed. **Note:** The API proxy names must already exist in the specified environment as they will be validated upon creation.',
      ),
    ),
    quota: v.pipe(
      v.string(),
      v.description(
        'Number of request messages permitted per app by this API product for the specified `quotaInterval` and `quotaTimeUnit`. For example, a `quota` of 50, for a `quotaInterval` of 12 and a `quotaTimeUnit` of hours means 50 requests are allowed every 12 hours.',
      ),
    ),
    quotaCounterScope: v.pipe(
      v.picklist(['QUOTA_COUNTER_SCOPE_UNSPECIFIED', 'PROXY', 'OPERATION']),
      v.description(
        'Scope of the quota decides how the quota counter gets applied and evaluate for quota violation. If the Scope is set as PROXY, then all the operations defined for the APIproduct that are associated with the same proxy will share the same quota counter set at the APIproduct level, making it a global counter at a proxy level. If the Scope is set as OPERATION, then each operations get the counter set at the API product dedicated, making it a local counter. Note that, the QuotaCounterScope applies only when an operation does not have dedicated quota set for itself.',
      ),
    ),
    quotaInterval: v.pipe(
      v.string(),
      v.description('Time interval over which the number of request messages is calculated.'),
    ),
    quotaTimeUnit: v.pipe(
      v.string(),
      v.description(
        'Time unit defined for the `quotaInterval`. Valid values include `minute`, `hour`, `day`, or `month`.',
      ),
    ),
    scopes: v.pipe(
      v.array(v.string()),
      v.description(
        'Comma-separated list of OAuth scopes that are validated at runtime. Apigee validates that the scopes in any access token presented match the scopes defined in the OAuth policy associated with the API product.',
      ),
    ),
  }),
)

export type GoogleCloudApigeeV1ApiProduct = v.InferOutput<
  typeof GoogleCloudApigeeV1ApiProductSchema
>

export const GoogleCloudApigeeV1ApiProductRefSchema = v.partial(
  v.object({
    apiproduct: v.pipe(v.string(), v.description('Name of the API product.')),
    status: v.pipe(
      v.string(),
      v.description('Status of the API product. Valid values are `approved` or `revoked`.'),
    ),
  }),
)

export type GoogleCloudApigeeV1ApiProductRef = v.InferOutput<
  typeof GoogleCloudApigeeV1ApiProductRefSchema
>

export const GoogleCloudApigeeV1EntityMetadataSchema = v.pipe(
  v.partial(
    v.object({
      createdAt: v.pipe(
        v.string(),
        v.description('Time at which the API proxy was created, in milliseconds since epoch.'),
      ),
      lastModifiedAt: v.pipe(
        v.string(),
        v.description(
          'Time at which the API proxy was most recently modified, in milliseconds since epoch.',
        ),
      ),
      subType: v.pipe(v.string(), v.description('The type of entity described')),
    }),
  ),
  v.description('Metadata common to many entities in this API.'),
)

export type GoogleCloudApigeeV1EntityMetadata = v.InferOutput<
  typeof GoogleCloudApigeeV1EntityMetadataSchema
>

export const GoogleCloudApigeeV1ApiProxySchema = v.pipe(
  v.partial(
    v.object({
      apiProxyType: v.pipe(
        v.picklist(['API_PROXY_TYPE_UNSPECIFIED', 'PROGRAMMABLE', 'CONFIGURABLE']),
        v.description('Output only. The type of the API proxy.'),
        v.metadata({ readOnly: true }),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description('User labels applied to this API Proxy.'),
      ),
      latestRevisionId: v.pipe(
        v.string(),
        v.description(
          'Output only. The id of the most recently created revision for this api proxy.',
        ),
        v.metadata({ readOnly: true }),
      ),
      metaData: v.pipe(
        GoogleCloudApigeeV1EntityMetadataSchema,
        v.description('Output only. Metadata describing the API proxy.'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Output only. Name of the API proxy.'),
        v.metadata({ readOnly: true }),
      ),
      readOnly: v.pipe(
        v.boolean(),
        v.description(
          'Output only. Whether this proxy is read-only. A read-only proxy cannot have new revisions created through calls to CreateApiProxyRevision. A proxy is read-only if it was generated by an archive.',
        ),
        v.metadata({ readOnly: true }),
      ),
      revision: v.pipe(
        v.array(v.string()),
        v.description('Output only. List of revisions defined for the API proxy.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Metadata describing the API proxy'),
)

export type GoogleCloudApigeeV1ApiProxy = v.InferOutput<typeof GoogleCloudApigeeV1ApiProxySchema>

export const GoogleCloudApigeeV1ConfigVersionSchema = v.pipe(
  v.partial(
    v.object({
      majorVersion: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Major version of the API proxy configuration schema.'),
      ),
      minorVersion: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Minor version of the API proxy configuration schema.'),
      ),
    }),
  ),
  v.description('Version of the API proxy configuration schema. Currently, only 4.0 is supported.'),
)

export type GoogleCloudApigeeV1ConfigVersion = v.InferOutput<
  typeof GoogleCloudApigeeV1ConfigVersionSchema
>

export const GoogleCloudApigeeV1ResourceFileSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('ID of the resource file.')),
      type: v.pipe(v.string(), v.description('Resource file type. {{ resource_file_type }}')),
    }),
  ),
  v.description('Metadata about a resource file.'),
)

export type GoogleCloudApigeeV1ResourceFile = v.InferOutput<
  typeof GoogleCloudApigeeV1ResourceFileSchema
>

export const GoogleCloudApigeeV1ResourceFilesSchema = v.pipe(
  v.partial(
    v.object({
      resourceFile: v.pipe(
        v.array(GoogleCloudApigeeV1ResourceFileSchema),
        v.description('List of resource files.'),
      ),
    }),
  ),
  v.description('List of resource files.'),
)

export type GoogleCloudApigeeV1ResourceFiles = v.InferOutput<
  typeof GoogleCloudApigeeV1ResourceFilesSchema
>

export const GoogleCloudApigeeV1ApiProxyRevisionSchema = v.pipe(
  v.partial(
    v.object({
      archive: v.pipe(
        v.string(),
        v.description(
          'Output only. The archive that generated this proxy revision. This field is only present on proxy revisions that were generated by an archive. Proxies generated by archives cannot be updated, deleted, or deployed to other environments. Format: `organizations/*/environments/*/archiveDeployments/*`',
        ),
        v.metadata({ readOnly: true }),
      ),
      basepaths: v.pipe(v.array(v.string()), v.description('Base URL of the API proxy.')),
      configurationVersion: v.pipe(
        GoogleCloudApigeeV1ConfigVersionSchema,
        v.description(
          'Version of the API proxy configuration schema to which the API proxy conforms. Currently, the only supported value is 4.0 (`majorVersion.minorVersion`). This setting may be used in the future to track the evolution of the API proxy format.',
        ),
      ),
      contextInfo: v.pipe(
        v.string(),
        v.description('Revision number, app name, and organization for the API proxy.'),
      ),
      createdAt: v.pipe(
        v.string(),
        v.description('Time that the API proxy revision was created in milliseconds since epoch.'),
      ),
      description: v.pipe(v.string(), v.description('Description of the API proxy revision.')),
      displayName: v.pipe(v.string(), v.description('Human-readable name of the API proxy.')),
      entityMetaDataAsProperties: v.pipe(
        v.record(v.string(), v.string()),
        v.description('Metadata describing the API proxy revision as a key-value map.'),
      ),
      integrationEndpoints: v.pipe(
        v.array(v.string()),
        v.description(
          "List of IntegrationEndpoints in the '/integration-endpoints' directory of the API proxy. This is a 'manifest' setting designed to provide visibility into the contents of the API proxy.",
        ),
      ),
      lastModifiedAt: v.pipe(
        v.string(),
        v.description(
          'Time that the API proxy revision was last modified in milliseconds since epoch.',
        ),
      ),
      name: v.pipe(v.string(), v.description('Name of the API proxy.')),
      policies: v.pipe(
        v.array(v.string()),
        v.description('List of policy names included in the API proxy revision..'),
      ),
      proxies: v.pipe(
        v.array(v.string()),
        v.description('List of proxy names included in the API proxy revision.'),
      ),
      proxyEndpoints: v.pipe(
        v.array(v.string()),
        v.description(
          "List of ProxyEndpoints in the `/proxies` directory of the API proxy. Typically, this element is included only when the API proxy was created using the Edge UI. This is a 'manifest' setting designed to provide visibility into the contents of the API proxy.",
        ),
      ),
      resourceFiles: v.pipe(
        GoogleCloudApigeeV1ResourceFilesSchema,
        v.description('List of resource files included in the API proxy revision.'),
      ),
      resources: v.pipe(
        v.array(v.string()),
        v.description(
          'List of the resources included in the API proxy revision formatted as "{type}://{name}".',
        ),
      ),
      revision: v.pipe(v.string(), v.description('API proxy revision.')),
      sharedFlows: v.pipe(
        v.array(v.string()),
        v.description('List of the shared flows included in the API proxy revision.'),
      ),
      spec: v.pipe(
        v.string(),
        v.description(
          'OpenAPI Specification that is associated with the API proxy. The value is set to a URL or to a path in the specification store.',
        ),
      ),
      targetEndpoints: v.pipe(
        v.array(v.string()),
        v.description(
          "List of TargetEndpoints in the `/targets` directory of the API proxy. Typically, this element is included only when the API proxy was created using the Edge UI. This is a 'manifest' setting designed to provide visibility into the contents of the API proxy.",
        ),
      ),
      targetServers: v.pipe(
        v.array(v.string()),
        v.description(
          "List of TargetServers referenced in any TargetEndpoint in the API proxy. Typically, you will see this element only when the API proxy was created using the Edge UI. This is a 'manifest' setting designed to provide visibility into the contents of the API proxy.",
        ),
      ),
      targets: v.pipe(
        v.array(v.string()),
        v.description('List of the targets included in the API proxy revision.'),
      ),
      teams: v.pipe(
        v.array(v.string()),
        v.description('List of the teams included in the API proxy revision.'),
      ),
      type: v.pipe(
        v.string(),
        v.description(
          'Type. Set to `Application`. Maintained for compatibility with the Apigee Edge API.',
        ),
      ),
    }),
  ),
  v.description('API proxy revision.'),
)

export type GoogleCloudApigeeV1ApiProxyRevision = v.InferOutput<
  typeof GoogleCloudApigeeV1ApiProxyRevisionSchema
>

export const GoogleCloudApigeeV1ApiResponseWrapperSchema = v.partial(
  v.object({
    errorCode: v.pipe(
      v.string(),
      v.description('ID that can be used to find errors in the log files.'),
    ),
    message: v.pipe(v.string(), v.description('Description of the operation.')),
    requestId: v.pipe(
      v.string(),
      v.description('ID that can be used to find request details in the log files.'),
    ),
    status: v.pipe(v.string(), v.description('Status of the operation.')),
  }),
)

export type GoogleCloudApigeeV1ApiResponseWrapper = v.InferOutput<
  typeof GoogleCloudApigeeV1ApiResponseWrapperSchema
>

export const GoogleCloudApigeeV1ApiSecurityRuntimeConfigSchema = v.pipe(
  v.partial(
    v.object({
      location: v.pipe(
        v.array(v.string()),
        v.description('A list of up to 5 Cloud Storage Blobs that contain SecurityActions.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Name of the environment API Security Runtime configuration resource. Format: `organizations/{org}/environments/{env}/apiSecurityRuntimeConfig`',
        ),
      ),
      revisionId: v.pipe(
        v.string(),
        v.description(
          'Revision ID of the API Security Runtime configuration. The higher the value, the more recently the configuration was deployed.',
        ),
      ),
      uid: v.pipe(
        v.string(),
        v.description(
          'Unique ID for the API Security Runtime configuration. The ID will only change if the environment is deleted and recreated.',
        ),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Time that the API Security Runtime configuration was updated.'),
      ),
    }),
  ),
  v.description(
    'Response for GetApiSecurityRuntimeConfig[EnvironmentService.GetApiSecurityRuntimeConfig].',
  ),
)

export type GoogleCloudApigeeV1ApiSecurityRuntimeConfig = v.InferOutput<
  typeof GoogleCloudApigeeV1ApiSecurityRuntimeConfigSchema
>

export const GoogleCloudApigeeV1CredentialSchema = v.partial(
  v.object({
    apiProducts: v.pipe(
      v.array(GoogleCloudApigeeV1ApiProductRefSchema),
      v.description('List of API products this credential can be used for.'),
    ),
    attributes: v.pipe(
      v.array(GoogleCloudApigeeV1AttributeSchema),
      v.description('List of attributes associated with this credential.'),
    ),
    consumerKey: v.pipe(v.string(), v.description('Consumer key.')),
    consumerSecret: v.pipe(v.string(), v.description('Secret key.')),
    expiresAt: v.pipe(
      v.string(),
      v.description('Time the credential will expire in milliseconds since epoch.'),
    ),
    issuedAt: v.pipe(
      v.string(),
      v.description('Time the credential was issued in milliseconds since epoch.'),
    ),
    scopes: v.pipe(
      v.array(v.string()),
      v.description(
        'List of scopes to apply to the app. Specified scopes must already exist on the API product that you associate with the app.',
      ),
    ),
    status: v.pipe(
      v.string(),
      v.description('Status of the credential. Valid values include `approved` or `revoked`.'),
    ),
  }),
)

export type GoogleCloudApigeeV1Credential = v.InferOutput<
  typeof GoogleCloudApigeeV1CredentialSchema
>

export const GoogleCloudApigeeV1AppSchema = v.partial(
  v.object({
    apiProducts: v.pipe(
      v.array(GoogleCloudApigeeV1ApiProductRefSchema),
      v.description('List of API products associated with the app.'),
    ),
    appId: v.pipe(v.string(), v.description('ID of the app.')),
    attributes: v.pipe(
      v.array(GoogleCloudApigeeV1AttributeSchema),
      v.description('List of attributes.'),
    ),
    callbackUrl: v.pipe(
      v.string(),
      v.description(
        'Callback URL used by OAuth 2.0 authorization servers to communicate authorization codes back to apps.',
      ),
    ),
    companyName: v.pipe(v.string(), v.description('Name of the company that owns the app.')),
    createdAt: v.pipe(
      v.string(),
      v.description('Output only. Unix time when the app was created.'),
      v.metadata({ readOnly: true }),
    ),
    credentials: v.pipe(
      v.array(GoogleCloudApigeeV1CredentialSchema),
      v.description(
        'Output only. Set of credentials for the app. Credentials are API key/secret pairs associated with API products.',
      ),
      v.metadata({ readOnly: true }),
    ),
    developerId: v.pipe(v.string(), v.description('ID of the developer.')),
    keyExpiresIn: v.pipe(
      v.string(),
      v.description(
        "Duration, in milliseconds, of the consumer key that will be generated for the app. The default value, -1, indicates an infinite validity period. Once set, the expiration can't be updated. json key: keyExpiresIn",
      ),
    ),
    lastModifiedAt: v.pipe(
      v.string(),
      v.description('Output only. Last modified time as milliseconds since epoch.'),
      v.metadata({ readOnly: true }),
    ),
    name: v.pipe(v.string(), v.description('Name of the app.')),
    scopes: v.pipe(
      v.array(v.string()),
      v.description(
        'Scopes to apply to the app. The specified scope names must already exist on the API product that you associate with the app.',
      ),
    ),
    status: v.pipe(v.string(), v.description('Status of the credential.')),
  }),
)

export type GoogleCloudApigeeV1App = v.InferOutput<typeof GoogleCloudApigeeV1AppSchema>

export const GoogleCloudApigeeV1ArchiveDeploymentSchema = v.pipe(
  v.partial(
    v.object({
      createdAt: v.pipe(
        v.string(),
        v.description(
          'Output only. The time at which the Archive Deployment was created in milliseconds since the epoch.',
        ),
        v.metadata({ readOnly: true }),
      ),
      gcsUri: v.pipe(
        v.string(),
        v.description(
          'Input only. The Google Cloud Storage signed URL returned from GenerateUploadUrl and used to upload the Archive zip file.',
        ),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'User-supplied key-value pairs used to organize ArchiveDeployments. Label keys must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: \\p{Ll}\\p{Lo}{0,62} Label values must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: [\\p{Ll}\\p{Lo}\\p{N}_-]{0,63} No more than 64 labels can be associated with a given store.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Name of the Archive Deployment in the following format: `organizations/{org}/environments/{env}/archiveDeployments/{id}`.',
        ),
      ),
      operation: v.pipe(
        v.string(),
        v.description(
          'Output only. A reference to the LRO that created this Archive Deployment in the following format: `organizations/{org}/operations/{id}`',
        ),
        v.metadata({ readOnly: true }),
      ),
      updatedAt: v.pipe(
        v.string(),
        v.description(
          'Output only. The time at which the Archive Deployment was updated in milliseconds since the epoch.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Archive Deployment information.'),
)

export type GoogleCloudApigeeV1ArchiveDeployment = v.InferOutput<
  typeof GoogleCloudApigeeV1ArchiveDeploymentSchema
>

export const GoogleCloudApigeeV1QueryMetadataSchema = v.partial(
  v.object({
    dimensions: v.pipe(v.array(v.string()), v.description('Dimensions of the AsyncQuery.')),
    endTimestamp: v.pipe(v.string(), v.description('End timestamp of the query range.')),
    metrics: v.pipe(
      v.array(v.string()),
      v.description(
        'Metrics of the AsyncQuery. Example: ["name:message_count,func:sum,alias:sum_message_count"]',
      ),
    ),
    outputFormat: v.pipe(v.string(), v.description('Output format.')),
    startTimestamp: v.pipe(v.string(), v.description('Start timestamp of the query range.')),
    timeUnit: v.pipe(v.string(), v.description('Query GroupBy time unit.')),
  }),
)

export type GoogleCloudApigeeV1QueryMetadata = v.InferOutput<
  typeof GoogleCloudApigeeV1QueryMetadataSchema
>

export const GoogleCloudApigeeV1AsyncQueryResultSchema = v.partial(
  v.object({
    expires: v.pipe(
      v.string(),
      v.description('Query result will be unaccessable after this time.'),
    ),
    self: v.pipe(
      v.string(),
      v.description(
        'Self link of the query results. Example: `/organizations/myorg/environments/myenv/queries/9cfc0d85-0f30-46d6-ae6f-318d0cb961bd/result` or following format if query is running at host level: `/organizations/myorg/hostQueries/9cfc0d85-0f30-46d6-ae6f-318d0cb961bd/result`',
      ),
    ),
  }),
)

export type GoogleCloudApigeeV1AsyncQueryResult = v.InferOutput<
  typeof GoogleCloudApigeeV1AsyncQueryResultSchema
>

export const GoogleCloudApigeeV1AsyncQuerySchema = v.partial(
  v.object({
    created: v.pipe(v.string(), v.description('Creation time of the query.')),
    envgroupHostname: v.pipe(
      v.string(),
      v.description('Hostname is available only when query is executed at host level.'),
    ),
    error: v.pipe(v.string(), v.description('Error is set when query fails.')),
    executionTime: v.pipe(
      v.string(),
      v.description('ExecutionTime is available only after the query is completed.'),
    ),
    name: v.pipe(v.string(), v.description('Asynchronous Query Name.')),
    queryParams: v.pipe(
      GoogleCloudApigeeV1QueryMetadataSchema,
      v.description('Contains information like metrics, dimenstions etc of the AsyncQuery.'),
    ),
    reportDefinitionId: v.pipe(v.string(), v.description('Asynchronous Report ID.')),
    result: v.pipe(
      GoogleCloudApigeeV1AsyncQueryResultSchema,
      v.description('Result is available only after the query is completed.'),
    ),
    resultFileSize: v.pipe(
      v.string(),
      v.description('ResultFileSize is available only after the query is completed.'),
    ),
    resultRows: v.pipe(
      v.string(),
      v.description('ResultRows is available only after the query is completed.'),
    ),
    self: v.pipe(
      v.string(),
      v.description(
        'Self link of the query. Example: `/organizations/myorg/environments/myenv/queries/9cfc0d85-0f30-46d6-ae6f-318d0cb961bd` or following format if query is running at host level: `/organizations/myorg/hostQueries/9cfc0d85-0f30-46d6-ae6f-318d0cb961bd`',
      ),
    ),
    state: v.pipe(
      v.string(),
      v.description('Query state could be "enqueued", "running", "completed", "failed".'),
    ),
    updated: v.pipe(v.string(), v.description('Last updated timestamp for the query.')),
  }),
)

export type GoogleCloudApigeeV1AsyncQuery = v.InferOutput<
  typeof GoogleCloudApigeeV1AsyncQuerySchema
>

export const GoogleCloudApigeeV1AsyncQueryResultViewSchema = v.partial(
  v.object({
    code: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Error code when there is a failure.'),
    ),
    error: v.pipe(v.string(), v.description('Error message when there is a failure.')),
    metadata: v.pipe(
      GoogleCloudApigeeV1QueryMetadataSchema,
      v.description(
        'Metadata contains information like metrics, dimenstions etc of the AsyncQuery.',
      ),
    ),
    rows: v.pipe(
      v.array(v.any()),
      v.description(
        'Rows of query result. Each row is a JSON object. Example: {sum(message_count): 1, developer_app: "(not set)",…}',
      ),
    ),
    state: v.pipe(v.string(), v.description('State of retrieving ResultView.')),
  }),
)

export type GoogleCloudApigeeV1AsyncQueryResultView = v.InferOutput<
  typeof GoogleCloudApigeeV1AsyncQueryResultViewSchema
>

export const GoogleCloudApigeeV1AttributesSchema = v.partial(
  v.object({
    attribute: v.pipe(
      v.array(GoogleCloudApigeeV1AttributeSchema),
      v.description('List of attributes.'),
    ),
  }),
)

export type GoogleCloudApigeeV1Attributes = v.InferOutput<
  typeof GoogleCloudApigeeV1AttributesSchema
>

export const GoogleCloudApigeeV1CanaryEvaluationMetricLabelsSchema = v.pipe(
  v.partial(
    v.object({
      env: v.pipe(v.string(), v.description('The environment ID associated with the metrics.')),
      instance_id: v.pipe(
        v.string(),
        v.description(
          'Required. The instance ID associated with the metrics. In Apigee Hybrid, the value is configured during installation.',
        ),
      ),
      location: v.pipe(
        v.string(),
        v.description('Required. The location associated with the metrics.'),
      ),
    }),
  ),
  v.description('Labels that can be used to filter Apigee metrics.'),
)

export type GoogleCloudApigeeV1CanaryEvaluationMetricLabels = v.InferOutput<
  typeof GoogleCloudApigeeV1CanaryEvaluationMetricLabelsSchema
>

export const GoogleCloudApigeeV1CanaryEvaluationSchema = v.pipe(
  v.partial(
    v.object({
      control: v.pipe(
        v.string(),
        v.description('Required. The stable version that is serving requests.'),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. Create time of the canary evaluation.'),
        v.metadata({ readOnly: true }),
      ),
      endTime: v.pipe(
        v.string(),
        v.description("Required. End time for the evaluation's analysis."),
      ),
      metricLabels: v.pipe(
        GoogleCloudApigeeV1CanaryEvaluationMetricLabelsSchema,
        v.description('Required. Labels used to filter the metrics used for a canary evaluation.'),
      ),
      name: v.pipe(
        v.string(),
        v.description('Output only. Name of the canary evalution.'),
        v.metadata({ readOnly: true }),
      ),
      startTime: v.pipe(
        v.string(),
        v.description("Required. Start time for the canary evaluation's analysis."),
      ),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'RUNNING', 'SUCCEEDED']),
        v.description('Output only. The current state of the canary evaluation.'),
        v.metadata({ readOnly: true }),
      ),
      treatment: v.pipe(
        v.string(),
        v.description('Required. The newer version that is serving requests.'),
      ),
      verdict: v.pipe(
        v.picklist(['VERDICT_UNSPECIFIED', 'NONE', 'FAIL', 'PASS']),
        v.description(
          'Output only. The resulting verdict of the canary evaluations: NONE, PASS, or FAIL.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'CanaryEvaluation represents the canary analysis between two versions of the runtime that is serving requests.',
  ),
)

export type GoogleCloudApigeeV1CanaryEvaluation = v.InferOutput<
  typeof GoogleCloudApigeeV1CanaryEvaluationSchema
>

export const GoogleCloudApigeeV1CommonNameConfigSchema = v.partial(
  v.object({ matchWildCards: v.boolean(), name: v.string() }),
)

export type GoogleCloudApigeeV1CommonNameConfig = v.InferOutput<
  typeof GoogleCloudApigeeV1CommonNameConfigSchema
>

export const GoogleCloudApigeeV1ComputeEnvironmentScoresRequestFilterSchema = v.pipe(
  v.partial(
    v.object({
      scorePath: v.pipe(
        v.string(),
        v.description(
          'Optional. Return scores for this component. Example: "/org@myorg/envgroup@myenvgroup/env@myenv/proxies/proxy@myproxy/source"',
        ),
      ),
    }),
  ),
  v.description(
    'Filter scores by component path. Used custom filter instead of AIP-160 as the use cases are highly constrained and predictable.',
  ),
)

export type GoogleCloudApigeeV1ComputeEnvironmentScoresRequestFilter = v.InferOutput<
  typeof GoogleCloudApigeeV1ComputeEnvironmentScoresRequestFilterSchema
>

export const GoogleTypeIntervalSchema = v.pipe(
  v.partial(
    v.object({
      endTime: v.pipe(
        v.string(),
        v.description(
          'Optional. Exclusive end of the interval. If specified, a Timestamp matching this interval will have to be before the end.',
        ),
      ),
      startTime: v.pipe(
        v.string(),
        v.description(
          'Optional. Inclusive start of the interval. If specified, a Timestamp matching this interval will have to be the same or after the start.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents a time interval, encoded as a Timestamp start (inclusive) and a Timestamp end (exclusive). The start must be less than or equal to the end. When the start equals the end, the interval is empty (matches no time). When both start and end are unspecified, the interval matches any time.',
  ),
)

export type GoogleTypeInterval = v.InferOutput<typeof GoogleTypeIntervalSchema>

export const GoogleCloudApigeeV1ComputeEnvironmentScoresRequestSchema = v.pipe(
  v.partial(
    v.object({
      filters: v.pipe(
        v.array(GoogleCloudApigeeV1ComputeEnvironmentScoresRequestFilterSchema),
        v.description(
          'Optional. Filters are used to filter scored components. Return all the components if no filter is mentioned. Example: [{ "scorePath": "/org@myorg/envgroup@myenvgroup/env@myenv/proxies/proxy@myproxy/source" }, { "scorePath": "/org@myorg/envgroup@myenvgroup/env@myenv/proxies/proxy@myproxy/target", }] This will return components with path: "/org@myorg/envgroup@myenvgroup/env@myenv/proxies/proxy@myproxy/source" OR "/org@myorg/envgroup@myenvgroup/env@myenv/proxies/proxy@myproxy/target"',
        ),
      ),
      pageSize: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Optional. The maximum number of subcomponents to be returned in a single page. The service may return fewer than this value. If unspecified, at most 100 subcomponents will be returned in a single page.',
        ),
      ),
      pageToken: v.pipe(
        v.string(),
        v.description(
          'Optional. A token that can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
      timeRange: v.pipe(
        GoogleTypeIntervalSchema,
        v.description(
          'Required. Time range for score calculation. At most 14 days of scores will be returned.',
        ),
      ),
    }),
  ),
  v.description('Request for ComputeEnvironmentScores.'),
)

export type GoogleCloudApigeeV1ComputeEnvironmentScoresRequest = v.InferOutput<
  typeof GoogleCloudApigeeV1ComputeEnvironmentScoresRequestSchema
>

export const GoogleCloudApigeeV1ScoreComponentRecommendationActionActionContextSchema = v.pipe(
  v.partial(
    v.object({
      documentationLink: v.pipe(v.string(), v.description('Documentation link for the action.')),
    }),
  ),
  v.description('Action context are all the relevant details for the action.'),
)

export type GoogleCloudApigeeV1ScoreComponentRecommendationActionActionContext = v.InferOutput<
  typeof GoogleCloudApigeeV1ScoreComponentRecommendationActionActionContextSchema
>

export const GoogleCloudApigeeV1ScoreComponentRecommendationActionSchema = v.pipe(
  v.partial(
    v.object({
      actionContext: v.pipe(
        GoogleCloudApigeeV1ScoreComponentRecommendationActionActionContextSchema,
        v.description('Action context for the action.'),
      ),
      description: v.pipe(v.string(), v.description('Description of the action.')),
    }),
  ),
  v.description('Action to improve security score.'),
)

export type GoogleCloudApigeeV1ScoreComponentRecommendationAction = v.InferOutput<
  typeof GoogleCloudApigeeV1ScoreComponentRecommendationActionSchema
>

export const GoogleCloudApigeeV1ScoreComponentRecommendationSchema = v.pipe(
  v.partial(
    v.object({
      actions: v.pipe(
        v.array(GoogleCloudApigeeV1ScoreComponentRecommendationActionSchema),
        v.description('Actions for the recommendation to improve the security score.'),
      ),
      description: v.pipe(v.string(), v.description('Description of the recommendation.')),
      impact: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Potential impact of this recommendation on the overall score. This denotes how important this recommendation is to improve the score.',
        ),
      ),
      title: v.pipe(v.string(), v.description('Title represents recommendation title.')),
    }),
  ),
  v.description('Recommendation based on security concerns and score.'),
)

export type GoogleCloudApigeeV1ScoreComponentRecommendation = v.InferOutput<
  typeof GoogleCloudApigeeV1ScoreComponentRecommendationSchema
>

export const GoogleCloudApigeeV1ScoreComponentSchema = v.pipe(
  v.partial(
    v.object({
      calculateTime: v.pipe(v.string(), v.description('Time when score was calculated.')),
      dataCaptureTime: v.pipe(
        v.string(),
        v.description(
          'Time in the requested time period when data was last captured to compute the score.',
        ),
      ),
      drilldownPaths: v.pipe(
        v.array(v.string()),
        v.description('List of paths for next components.'),
      ),
      recommendations: v.pipe(
        v.array(GoogleCloudApigeeV1ScoreComponentRecommendationSchema),
        v.description('List of recommendations to improve API security.'),
      ),
      score: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Score for the component.'),
      ),
      scorePath: v.pipe(
        v.string(),
        v.description(
          'Path of the component. Example: /org@myorg/envgroup@myenvgroup/proxies/proxy@myproxy',
        ),
      ),
    }),
  ),
  v.description('Component is an individual security element that is scored.'),
)

export type GoogleCloudApigeeV1ScoreComponent = v.InferOutput<
  typeof GoogleCloudApigeeV1ScoreComponentSchema
>

export const GoogleCloudApigeeV1ScoreSchema = v.pipe(
  v.partial(
    v.object({
      component: v.pipe(
        GoogleCloudApigeeV1ScoreComponentSchema,
        v.description('Component containing score, recommendations and actions.'),
      ),
      subcomponents: v.pipe(
        v.array(GoogleCloudApigeeV1ScoreComponentSchema),
        v.description('List of all the drilldown score components.'),
      ),
      timeRange: v.pipe(
        GoogleTypeIntervalSchema,
        v.description('Start and end time for the score.'),
      ),
    }),
  ),
  v.description('Represents Security Score.'),
)

export type GoogleCloudApigeeV1Score = v.InferOutput<typeof GoogleCloudApigeeV1ScoreSchema>

export const GoogleCloudApigeeV1ComputeEnvironmentScoresResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A page token, received from a previous `ComputeScore` call. Provide this to retrieve the subsequent page.',
        ),
      ),
      scores: v.pipe(
        v.array(GoogleCloudApigeeV1ScoreSchema),
        v.description('List of scores. One score per day.'),
      ),
    }),
  ),
  v.description('Response for ComputeEnvironmentScores.'),
)

export type GoogleCloudApigeeV1ComputeEnvironmentScoresResponse = v.InferOutput<
  typeof GoogleCloudApigeeV1ComputeEnvironmentScoresResponseSchema
>

export const GoogleCloudApigeeV1CreditDeveloperBalanceRequestSchema = v.pipe(
  v.partial(
    v.object({
      transactionAmount: v.pipe(
        GoogleTypeMoneySchema,
        v.description(
          'The amount of money to be credited. The wallet corresponding to the currency specified within `transaction_amount` will be updated. For example, if you specified `currency_code` within `transaction_amount` as "USD", then the amount would be added to the wallet which has the "USD" currency or if no such wallet exists, a new wallet will be created with the "USD" currency.',
        ),
      ),
      transactionId: v.pipe(
        v.string(),
        v.description(
          'Each transaction_id uniquely identifies a credit balance request. If multiple requests are received with the same transaction_id, only one of them will be considered.',
        ),
      ),
    }),
  ),
  v.description('Request for CreditDeveloperBalance.'),
)

export type GoogleCloudApigeeV1CreditDeveloperBalanceRequest = v.InferOutput<
  typeof GoogleCloudApigeeV1CreditDeveloperBalanceRequestSchema
>

export const GoogleCloudApigeeV1CustomReportMetricSchema = v.pipe(
  v.partial(
    v.object({
      function: v.pipe(v.string(), v.description('aggregate function')),
      name: v.pipe(v.string(), v.description('name of the metric')),
    }),
  ),
  v.description(
    'This encapsulates a metric property of the form sum(message_count) where name is message_count and function is sum',
  ),
)

export type GoogleCloudApigeeV1CustomReportMetric = v.InferOutput<
  typeof GoogleCloudApigeeV1CustomReportMetricSchema
>

export const GoogleCloudApigeeV1ReportPropertySchema = v.partial(
  v.object({
    property: v.pipe(v.string(), v.description('name of the property')),
    value: v.pipe(v.array(GoogleCloudApigeeV1AttributeSchema), v.description('property values')),
  }),
)

export type GoogleCloudApigeeV1ReportProperty = v.InferOutput<
  typeof GoogleCloudApigeeV1ReportPropertySchema
>

export const GoogleCloudApigeeV1CustomReportSchema = v.partial(
  v.object({
    chartType: v.pipe(
      v.string(),
      v.description('This field contains the chart type for the report'),
    ),
    comments: v.pipe(
      v.array(v.string()),
      v.description(
        'Legacy field: not used. This field contains a list of comments associated with custom report',
      ),
    ),
    createdAt: v.pipe(
      v.string(),
      v.description('Output only. Unix time when the app was created json key: createdAt'),
      v.metadata({ readOnly: true }),
    ),
    dimensions: v.pipe(
      v.array(v.string()),
      v.description('This contains the list of dimensions for the report'),
    ),
    displayName: v.pipe(v.string(), v.description('This is the display name for the report')),
    environment: v.pipe(
      v.string(),
      v.description('Output only. Environment name'),
      v.metadata({ readOnly: true }),
    ),
    filter: v.pipe(v.string(), v.description('This field contains the filter expression')),
    fromTime: v.pipe(
      v.string(),
      v.description('Legacy field: not used. Contains the from time for the report'),
    ),
    lastModifiedAt: v.pipe(
      v.string(),
      v.description(
        'Output only. Modified time of this entity as milliseconds since epoch. json key: lastModifiedAt',
      ),
      v.metadata({ readOnly: true }),
    ),
    lastViewedAt: v.pipe(
      v.string(),
      v.description('Output only. Last viewed time of this entity as milliseconds since epoch'),
      v.metadata({ readOnly: true }),
    ),
    limit: v.pipe(
      v.string(),
      v.description(
        'Legacy field: not used This field contains the limit for the result retrieved',
      ),
    ),
    metrics: v.pipe(
      v.array(GoogleCloudApigeeV1CustomReportMetricSchema),
      v.description('Required. This contains the list of metrics'),
    ),
    name: v.pipe(
      v.string(),
      v.description(
        'Required. Unique identifier for the report T his is a legacy field used to encode custom report unique id',
      ),
    ),
    offset: v.pipe(
      v.string(),
      v.description('Legacy field: not used. This field contains the offset for the data'),
    ),
    organization: v.pipe(
      v.string(),
      v.description('Output only. Organization name'),
      v.metadata({ readOnly: true }),
    ),
    properties: v.pipe(
      v.array(GoogleCloudApigeeV1ReportPropertySchema),
      v.description('This field contains report properties such as ui metadata etc.'),
    ),
    sortByCols: v.pipe(
      v.array(v.string()),
      v.description('Legacy field: not used much. Contains the list of sort by columns'),
    ),
    sortOrder: v.pipe(
      v.string(),
      v.description('Legacy field: not used much. Contains the sort order for the sort columns'),
    ),
    tags: v.pipe(
      v.array(v.string()),
      v.description(
        'Legacy field: not used. This field contains a list of tags associated with custom report',
      ),
    ),
    timeUnit: v.pipe(
      v.string(),
      v.description('This field contains the time unit of aggregation for the report'),
    ),
    toTime: v.pipe(
      v.string(),
      v.description('Legacy field: not used. Contains the end time for the report'),
    ),
    topk: v.pipe(
      v.string(),
      v.description(
        'Legacy field: not used. This field contains the top k parameter value for restricting the result',
      ),
    ),
  }),
)

export type GoogleCloudApigeeV1CustomReport = v.InferOutput<
  typeof GoogleCloudApigeeV1CustomReportSchema
>

export const GoogleCloudApigeeV1DataCollectorSchema = v.pipe(
  v.partial(
    v.object({
      createdAt: v.pipe(
        v.string(),
        v.description(
          'Output only. The time at which the data collector was created in milliseconds since the epoch.',
        ),
        v.metadata({ readOnly: true }),
      ),
      description: v.pipe(v.string(), v.description('A description of the data collector.')),
      lastModifiedAt: v.pipe(
        v.string(),
        v.description(
          'Output only. The time at which the Data Collector was last updated in milliseconds since the epoch.',
        ),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(v.string(), v.description('ID of the data collector. Must begin with `dc_`.')),
      type: v.pipe(
        v.picklist(['TYPE_UNSPECIFIED', 'INTEGER', 'FLOAT', 'STRING', 'BOOLEAN', 'DATETIME']),
        v.description('Immutable. The type of data this data collector will collect.'),
      ),
    }),
  ),
  v.description('Data collector configuration.'),
)

export type GoogleCloudApigeeV1DataCollector = v.InferOutput<
  typeof GoogleCloudApigeeV1DataCollectorSchema
>

export const GoogleCloudApigeeV1DataCollectorConfigSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          'Name of the data collector in the following format: `organizations/{org}/datacollectors/{datacollector}`',
        ),
      ),
      type: v.pipe(
        v.picklist(['TYPE_UNSPECIFIED', 'INTEGER', 'FLOAT', 'STRING', 'BOOLEAN', 'DATETIME']),
        v.description('Data type accepted by the data collector.'),
      ),
    }),
  ),
  v.description('Data collector and its configuration.'),
)

export type GoogleCloudApigeeV1DataCollectorConfig = v.InferOutput<
  typeof GoogleCloudApigeeV1DataCollectorConfigSchema
>

export const GoogleCloudApigeeV1DatastoreConfigSchema = v.pipe(
  v.partial(
    v.object({
      bucketName: v.pipe(
        v.string(),
        v.description('Name of the Cloud Storage bucket. Required for `gcs` target_type.'),
      ),
      datasetName: v.pipe(
        v.string(),
        v.description('BigQuery dataset name Required for `bigquery` target_type.'),
      ),
      path: v.pipe(
        v.string(),
        v.description('Path of Cloud Storage bucket Required for `gcs` target_type.'),
      ),
      projectId: v.pipe(
        v.string(),
        v.description('Required. GCP project in which the datastore exists'),
      ),
      tablePrefix: v.pipe(
        v.string(),
        v.description('Prefix of BigQuery table Required for `bigquery` target_type.'),
      ),
    }),
  ),
  v.description('Configuration detail for datastore'),
)

export type GoogleCloudApigeeV1DatastoreConfig = v.InferOutput<
  typeof GoogleCloudApigeeV1DatastoreConfigSchema
>

export const GoogleCloudApigeeV1DatastoreSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description(
          'Output only. Datastore create time, in milliseconds since the epoch of 1970-01-01T00:00:00Z',
        ),
        v.metadata({ readOnly: true }),
      ),
      datastoreConfig: v.pipe(
        GoogleCloudApigeeV1DatastoreConfigSchema,
        v.description('Datastore Configurations.'),
      ),
      displayName: v.pipe(v.string(), v.description('Required. Display name in UI')),
      lastUpdateTime: v.pipe(
        v.string(),
        v.description(
          'Output only. Datastore last update time, in milliseconds since the epoch of 1970-01-01T00:00:00Z',
        ),
        v.metadata({ readOnly: true }),
      ),
      org: v.pipe(
        v.string(),
        v.description('Output only. Organization that the datastore belongs to'),
        v.metadata({ readOnly: true }),
      ),
      self: v.pipe(
        v.string(),
        v.description(
          'Output only. Resource link of Datastore. Example: `/organizations/{org}/analytics/datastores/{uuid}`',
        ),
        v.metadata({ readOnly: true }),
      ),
      targetType: v.pipe(
        v.string(),
        v.description('Destination storage type. Supported types `gcs` or `bigquery`.'),
      ),
    }),
  ),
  v.description(
    'The data store defines the connection to export data repository (Cloud Storage, BigQuery), including the credentials used to access the data repository.',
  ),
)

export type GoogleCloudApigeeV1Datastore = v.InferOutput<typeof GoogleCloudApigeeV1DatastoreSchema>

export const GoogleCloudApigeeV1DateRangeSchema = v.pipe(
  v.partial(
    v.object({
      end: v.pipe(
        v.string(),
        v.description(
          'Required. End date (exclusive) of the data to export in the format `yyyy-mm-dd`. The date range ends at 00:00:00 UTC on the end date- which will not be in the output.',
        ),
      ),
      start: v.pipe(
        v.string(),
        v.description(
          'Required. Start date of the data to export in the format `yyyy-mm-dd`. The date range begins at 00:00:00 UTC on the start date.',
        ),
      ),
    }),
  ),
  v.description('Date range of the data to export.'),
)

export type GoogleCloudApigeeV1DateRange = v.InferOutput<typeof GoogleCloudApigeeV1DateRangeSchema>

export const GoogleCloudApigeeV1DebugMaskSchema = v.partial(
  v.object({
    faultJSONPaths: v.pipe(
      v.array(v.string()),
      v.description(
        'List of JSON paths that specify the JSON elements to be filtered from JSON payloads in error flows.',
      ),
    ),
    faultXPaths: v.pipe(
      v.array(v.string()),
      v.description(
        'List of XPaths that specify the XML elements to be filtered from XML payloads in error flows.',
      ),
    ),
    name: v.pipe(v.string(), v.description('Name of the debug mask.')),
    namespaces: v.pipe(
      v.record(v.string(), v.string()),
      v.description('Map of namespaces to URIs.'),
    ),
    requestJSONPaths: v.pipe(
      v.array(v.string()),
      v.description(
        'List of JSON paths that specify the JSON elements to be filtered from JSON request message payloads.',
      ),
    ),
    requestXPaths: v.pipe(
      v.array(v.string()),
      v.description(
        'List of XPaths that specify the XML elements to be filtered from XML request message payloads.',
      ),
    ),
    responseJSONPaths: v.pipe(
      v.array(v.string()),
      v.description(
        'List of JSON paths that specify the JSON elements to be filtered from JSON response message payloads.',
      ),
    ),
    responseXPaths: v.pipe(
      v.array(v.string()),
      v.description(
        'List of XPaths that specify the XML elements to be filtered from XML response message payloads.',
      ),
    ),
    variables: v.pipe(
      v.array(v.string()),
      v.description('List of variables that should be masked from the debug output.'),
    ),
  }),
)

export type GoogleCloudApigeeV1DebugMask = v.InferOutput<typeof GoogleCloudApigeeV1DebugMaskSchema>

export const GoogleCloudApigeeV1DebugSessionSchema = v.partial(
  v.object({
    count: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'Optional. The number of request to be traced. Min = 1, Max = 15, Default = 10.',
      ),
    ),
    createTime: v.pipe(
      v.string(),
      v.description('Output only. The first transaction creation timestamp, recorded by UAP.'),
      v.metadata({ readOnly: true }),
    ),
    filter: v.pipe(
      v.string(),
      v.description(
        'Optional. A conditional statement which is evaluated against the request message to determine if it should be traced. Syntax matches that of on API Proxy bundle flow Condition.',
      ),
    ),
    name: v.pipe(v.string(), v.description('A unique ID for this DebugSession.')),
    timeout: v.pipe(
      v.string(),
      v.description(
        'Optional. The time in seconds after which this DebugSession should end. This value will override the value in query param, if both are provided.',
      ),
    ),
    tracesize: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'Optional. The maximum number of bytes captured from the response payload. Min = 0, Max = 5120, Default = 5120.',
      ),
    ),
    validity: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        "Optional. The length of time, in seconds, that this debug session is valid, starting from when it's received in the control plane. Min = 1, Max = 15, Default = 10.",
      ),
    ),
  }),
)

export type GoogleCloudApigeeV1DebugSession = v.InferOutput<
  typeof GoogleCloudApigeeV1DebugSessionSchema
>

export const GoogleCloudApigeeV1PropertySchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('The property key')),
      value: v.pipe(v.string(), v.description('The property value')),
    }),
  ),
  v.description('A single property entry in the Properties message.'),
)

export type GoogleCloudApigeeV1Property = v.InferOutput<typeof GoogleCloudApigeeV1PropertySchema>

export const GoogleCloudApigeeV1PropertiesSchema = v.pipe(
  v.partial(
    v.object({
      property: v.pipe(
        v.array(GoogleCloudApigeeV1PropertySchema),
        v.description('List of all properties in the object'),
      ),
    }),
  ),
  v.description(
    'Message for compatibility with legacy Edge specification for Java Properties object in JSON.',
  ),
)

export type GoogleCloudApigeeV1Properties = v.InferOutput<
  typeof GoogleCloudApigeeV1PropertiesSchema
>

export const GoogleCloudApigeeV1ResultSchema = v.pipe(
  v.partial(
    v.object({
      ActionResult: v.pipe(
        v.string(),
        v.description(
          'Type of the action result. Can be one of the five: DebugInfo, RequestMessage, ResponseMessage, ErrorMessage, VariableAccess',
        ),
      ),
      accessList: v.pipe(
        v.array(GoogleCloudApigeeV1AccessSchema),
        v.description(
          'A list of variable access actions agaist the api proxy. Supported values: Get, Set, Remove.',
        ),
      ),
      content: v.pipe(
        v.string(),
        v.description(
          'Error message content. for example, "content" : "{\\"fault\\":{\\"faultstring\\":\\"API timed out\\",\\"detail\\":{\\"errorcode\\":\\"flow.APITimedOut\\"}}}"',
        ),
      ),
      headers: v.pipe(
        v.array(GoogleCloudApigeeV1PropertySchema),
        v.description(
          'A list of HTTP headers. for example, \'"headers" : [ { "name" : "Content-Length", "value" : "83" }, { "name" : "Content-Type", "value" : "application/json" } ]\'',
        ),
      ),
      properties: v.pipe(
        GoogleCloudApigeeV1PropertiesSchema,
        v.description('Name value pairs used for DebugInfo ActionResult.'),
      ),
      reasonPhrase: v.pipe(v.string(), v.description('HTTP response phrase')),
      statusCode: v.pipe(v.string(), v.description('HTTP response code')),
      timestamp: v.pipe(
        v.string(),
        v.description(
          'Timestamp of when the result is recorded. Its format is dd-mm-yy hh:mm:ss:xxx. For example, `"timestamp" : "12-08-19 00:31:59:960"`',
        ),
      ),
      uRI: v.pipe(
        v.string(),
        v.description('The relative path of the api proxy. for example, `"uRI" : "/iloveapis"`'),
      ),
      verb: v.pipe(v.string(), v.description('HTTP method verb')),
    }),
  ),
  v.description(
    'Result is short for "action result", could be different types identified by "action_result" field. Supported types: 1. DebugInfo : generic debug info collected by runtime recorded as a list of properties. For example, the contents could be virtual host info, state change result, or execution metadata. Required fields : properties, timestamp 2. RequestMessage: information of a http request. Contains headers, request URI and http methods type.Required fields : headers, uri, verb 3. ResponseMessage: information of a http response. Contains headers, reason phrase and http status code. Required fields : headers, reasonPhrase, statusCode 4. ErrorMessage: information of a http error message. Contains detail error message, reason phrase and status code. Required fields : content, headers, reasonPhrase, statusCode 5. VariableAccess: a list of variable access actions, can be Get, Set and Remove. Required fields : accessList',
  ),
)

export type GoogleCloudApigeeV1Result = v.InferOutput<typeof GoogleCloudApigeeV1ResultSchema>

export const GoogleCloudApigeeV1PointSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.string(), v.description('Name of a step in the transaction.')),
      results: v.pipe(
        v.array(GoogleCloudApigeeV1ResultSchema),
        v.description('List of results extracted from a given debug point.'),
      ),
    }),
  ),
  v.description(
    'Point is a group of information collected by runtime plane at critical points of the message flow of the processed API request. This is a list of supported point IDs, categorized to three major buckets. For each category, debug points that we are currently supporting are listed below: - Flow status debug points: StateChange FlowInfo Condition Execution DebugMask Error - Flow control debug points: FlowCallout Paused Resumed FlowReturn BreakFlow Error - Runtime debug points: ScriptExecutor FlowCalloutStepDefinition CustomTarget StepDefinition Oauth2ServicePoint RaiseFault NodeJS The detail information of the given debug point is stored in a list of results.',
  ),
)

export type GoogleCloudApigeeV1Point = v.InferOutput<typeof GoogleCloudApigeeV1PointSchema>

export const GoogleCloudApigeeV1DebugSessionTransactionSchema = v.pipe(
  v.partial(
    v.object({
      completed: v.pipe(
        v.boolean(),
        v.description('Flag indicating whether a transaction is completed or not'),
      ),
      point: v.pipe(
        v.array(GoogleCloudApigeeV1PointSchema),
        v.description(
          'List of debug data collected by runtime plane at various defined points in the flow.',
        ),
      ),
    }),
  ),
  v.description(
    'A transaction contains all of the debug information of the entire message flow of an API call processed by the runtime plane. The information is collected and recorded at critical points of the message flow in the runtime apiproxy.',
  ),
)

export type GoogleCloudApigeeV1DebugSessionTransaction = v.InferOutput<
  typeof GoogleCloudApigeeV1DebugSessionTransactionSchema
>

export const GoogleCloudApigeeV1DeleteCustomReportResponseSchema = v.partial(
  v.object({
    message: v.pipe(v.string(), v.description('The response contains only a message field.')),
  }),
)

export type GoogleCloudApigeeV1DeleteCustomReportResponse = v.InferOutput<
  typeof GoogleCloudApigeeV1DeleteCustomReportResponseSchema
>

export const GoogleRpcStatusSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The status code, which should be an enum value of google.rpc.Code.'),
      ),
      details: v.pipe(
        v.array(
          v.record(
            v.string(),
            v.pipe(
              v.any(),
              v.description('Properties of the object. Contains field @type with type URL.'),
            ),
          ),
        ),
        v.description(
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
        ),
      ),
      message: v.pipe(
        v.string(),
        v.description(
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
        ),
      ),
    }),
  ),
  v.description(
    'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  ),
)

export type GoogleRpcStatus = v.InferOutput<typeof GoogleRpcStatusSchema>

export const GoogleCloudApigeeV1InstanceDeploymentStatusDeployedRevisionSchema = v.pipe(
  v.partial(
    v.object({
      percentage: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Percentage of MP replicas reporting this revision.'),
      ),
      revision: v.pipe(v.string(), v.description('API proxy revision reported as deployed.')),
    }),
  ),
  v.description('Revisions deployed in the MPs.'),
)

export type GoogleCloudApigeeV1InstanceDeploymentStatusDeployedRevision = v.InferOutput<
  typeof GoogleCloudApigeeV1InstanceDeploymentStatusDeployedRevisionSchema
>

export const GoogleCloudApigeeV1InstanceDeploymentStatusDeployedRouteSchema = v.pipe(
  v.partial(
    v.object({
      basepath: v.pipe(v.string(), v.description('Base path in the routing table.')),
      envgroup: v.pipe(
        v.string(),
        v.description('Environment group where this route is installed.'),
      ),
      environment: v.pipe(
        v.string(),
        v.description(
          'Destination environment. This will be empty if the route is not yet reported.',
        ),
      ),
      percentage: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Percentage of ingress replicas reporting this route.'),
      ),
    }),
  ),
  v.description('Route deployed in the ingress routing table.'),
)

export type GoogleCloudApigeeV1InstanceDeploymentStatusDeployedRoute = v.InferOutput<
  typeof GoogleCloudApigeeV1InstanceDeploymentStatusDeployedRouteSchema
>

export const GoogleCloudApigeeV1InstanceDeploymentStatusSchema = v.pipe(
  v.partial(
    v.object({
      deployedRevisions: v.pipe(
        v.array(GoogleCloudApigeeV1InstanceDeploymentStatusDeployedRevisionSchema),
        v.description('Revisions currently deployed in MPs.'),
      ),
      deployedRoutes: v.pipe(
        v.array(GoogleCloudApigeeV1InstanceDeploymentStatusDeployedRouteSchema),
        v.description(
          'Current routes deployed in the ingress routing table. A route which is missing will appear in `missing_routes`.',
        ),
      ),
      instance: v.pipe(v.string(), v.description('ID of the instance reporting the status.')),
    }),
  ),
  v.description('The status of a deployment as reported by a single instance.'),
)

export type GoogleCloudApigeeV1InstanceDeploymentStatus = v.InferOutput<
  typeof GoogleCloudApigeeV1InstanceDeploymentStatusSchema
>

export const GoogleCloudApigeeV1PodStatusSchema = v.partial(
  v.object({
    appVersion: v.pipe(v.string(), v.description('Version of the application running in the pod.')),
    deploymentStatus: v.pipe(
      v.string(),
      v.description(
        'Status of the deployment. Valid values include: - `deployed`: Successful. - `error` : Failed. - `pending` : Pod has not yet reported on the deployment.',
      ),
    ),
    deploymentStatusTime: v.pipe(
      v.string(),
      v.description('Time the deployment status was reported in milliseconds since epoch.'),
    ),
    deploymentTime: v.pipe(
      v.string(),
      v.description('Time the proxy was deployed in milliseconds since epoch.'),
    ),
    podName: v.pipe(v.string(), v.description('Name of the pod which is reporting the status.')),
    podStatus: v.pipe(
      v.string(),
      v.description(
        'Overall status of the pod (not this specific deployment). Valid values include: - `active`: Up to date. - `stale` : Recently out of date. Pods that have not reported status in a long time are excluded from the output.',
      ),
    ),
    podStatusTime: v.pipe(
      v.string(),
      v.description('Time the pod status was reported in milliseconds since epoch.'),
    ),
    statusCode: v.pipe(v.string(), v.description('Code associated with the deployment status.')),
    statusCodeDetails: v.pipe(
      v.string(),
      v.description('Human-readable message associated with the status code.'),
    ),
  }),
)

export type GoogleCloudApigeeV1PodStatus = v.InferOutput<typeof GoogleCloudApigeeV1PodStatusSchema>

export const GoogleCloudApigeeV1DeploymentChangeReportRoutingDeploymentSchema = v.pipe(
  v.partial(
    v.object({
      apiProxy: v.pipe(
        v.string(),
        v.description('Name of the deployed API proxy revision containing the base path.'),
      ),
      basepath: v.pipe(v.string(), v.description('Base path receiving traffic.')),
      environment: v.pipe(
        v.string(),
        v.description('Name of the environment in which the proxy is deployed.'),
      ),
      revision: v.pipe(
        v.string(),
        v.description('Name of the deployed API proxy revision containing the base path.'),
      ),
    }),
  ),
  v.description('Tuple representing a base path and the deployment containing it.'),
)

export type GoogleCloudApigeeV1DeploymentChangeReportRoutingDeployment = v.InferOutput<
  typeof GoogleCloudApigeeV1DeploymentChangeReportRoutingDeploymentSchema
>

export const GoogleCloudApigeeV1DeploymentChangeReportRoutingConflictSchema = v.pipe(
  v.partial(
    v.object({
      conflictingDeployment: v.pipe(
        GoogleCloudApigeeV1DeploymentChangeReportRoutingDeploymentSchema,
        v.description('Existing base path/deployment causing the conflict.'),
      ),
      description: v.pipe(
        v.string(),
        v.description('Human-readable description of this conflict.'),
      ),
      environmentGroup: v.pipe(
        v.string(),
        v.description('Name of the environment group in which this conflict exists.'),
      ),
    }),
  ),
  v.description(
    'Describes a routing conflict that may cause a deployment not to receive traffic at some base path.',
  ),
)

export type GoogleCloudApigeeV1DeploymentChangeReportRoutingConflict = v.InferOutput<
  typeof GoogleCloudApigeeV1DeploymentChangeReportRoutingConflictSchema
>

export const GoogleCloudApigeeV1DeploymentSchema = v.partial(
  v.object({
    apiProxy: v.pipe(v.string(), v.description('API proxy.')),
    deployStartTime: v.pipe(
      v.string(),
      v.description(
        'Time the API proxy was marked `deployed` in the control plane in millisconds since epoch.',
      ),
    ),
    environment: v.pipe(v.string(), v.description('Environment.')),
    errors: v.pipe(
      v.array(GoogleRpcStatusSchema),
      v.description(
        'Errors reported for this deployment. Populated only when state == ERROR. **Note**: This field is displayed only when viewing deployment status.',
      ),
    ),
    instances: v.pipe(
      v.array(GoogleCloudApigeeV1InstanceDeploymentStatusSchema),
      v.description(
        'Status reported by each runtime instance. **Note**: This field is displayed only when viewing deployment status.',
      ),
    ),
    pods: v.pipe(
      v.array(GoogleCloudApigeeV1PodStatusSchema),
      v.description(
        'Status reported by runtime pods. **Note**: **This field is deprecated**. Runtime versions 1.3 and above report instance level status rather than pod status.',
      ),
    ),
    revision: v.pipe(v.string(), v.description('API proxy revision.')),
    routeConflicts: v.pipe(
      v.array(GoogleCloudApigeeV1DeploymentChangeReportRoutingConflictSchema),
      v.description(
        "Conflicts in the desired state routing configuration. The presence of conflicts does not cause the state to be `ERROR`, but it will mean that some of the deployment's base paths are not routed to its environment. If the conflicts change, the state will transition to `PROGRESSING` until the latest configuration is rolled out to all instances. **Note**: This field is displayed only when viewing deployment status.",
      ),
    ),
    serviceAccount: v.pipe(
      v.string(),
      v.description(
        'The full resource name of Cloud IAM Service Account that this deployment is using, eg, `projects/-/serviceAccounts/{email}`.',
      ),
    ),
    state: v.pipe(
      v.picklist(['RUNTIME_STATE_UNSPECIFIED', 'READY', 'PROGRESSING', 'ERROR']),
      v.description(
        'Current state of the deployment. **Note**: This field is displayed only when viewing deployment status.',
      ),
    ),
  }),
)

export type GoogleCloudApigeeV1Deployment = v.InferOutput<
  typeof GoogleCloudApigeeV1DeploymentSchema
>

export const GoogleCloudApigeeV1DeploymentChangeReportRoutingChangeSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(
        v.string(),
        v.description('Human-readable description of this routing change.'),
      ),
      environmentGroup: v.pipe(
        v.string(),
        v.description('Name of the environment group affected by this routing change.'),
      ),
      fromDeployment: v.pipe(
        GoogleCloudApigeeV1DeploymentChangeReportRoutingDeploymentSchema,
        v.description('Base path/deployment that may stop receiving some traffic.'),
      ),
      shouldSequenceRollout: v.pipe(
        v.boolean(),
        v.description(
          'Set to `true` if using sequenced rollout would make this routing change safer. **Note**: This does not necessarily imply that automated sequenced rollout mode is supported for the operation.',
        ),
      ),
      toDeployment: v.pipe(
        GoogleCloudApigeeV1DeploymentChangeReportRoutingDeploymentSchema,
        v.description(
          'Base path/deployment that may start receiving that traffic. May be null if no deployment is able to receive the traffic.',
        ),
      ),
    }),
  ),
  v.description(
    'Describes a potential routing change that may occur as a result of some deployment operation.',
  ),
)

export type GoogleCloudApigeeV1DeploymentChangeReportRoutingChange = v.InferOutput<
  typeof GoogleCloudApigeeV1DeploymentChangeReportRoutingChangeSchema
>

export const GoogleRpcPreconditionFailureViolationSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(
        v.string(),
        v.description(
          'A description of how the precondition failed. Developers can use this description to understand how to fix the failure. For example: "Terms of service not accepted".',
        ),
      ),
      subject: v.pipe(
        v.string(),
        v.description(
          'The subject, relative to the type, that failed. For example, "google.com/cloud" relative to the "TOS" type would indicate which terms of service is being referenced.',
        ),
      ),
      type: v.pipe(
        v.string(),
        v.description(
          'The type of PreconditionFailure. We recommend using a service-specific enum type to define the supported precondition violation subjects. For example, "TOS" for "Terms of Service violation".',
        ),
      ),
    }),
  ),
  v.description('A message type used to describe a single precondition failure.'),
)

export type GoogleRpcPreconditionFailureViolation = v.InferOutput<
  typeof GoogleRpcPreconditionFailureViolationSchema
>

export const GoogleRpcPreconditionFailureSchema = v.pipe(
  v.partial(
    v.object({
      violations: v.pipe(
        v.array(GoogleRpcPreconditionFailureViolationSchema),
        v.description('Describes all precondition violations.'),
      ),
    }),
  ),
  v.description(
    'Describes what preconditions have failed. For example, if an RPC failed because it required the Terms of Service to be acknowledged, it could list the terms of service violation in the PreconditionFailure message.',
  ),
)

export type GoogleRpcPreconditionFailure = v.InferOutput<typeof GoogleRpcPreconditionFailureSchema>

export const GoogleCloudApigeeV1DeploymentChangeReportSchema = v.pipe(
  v.partial(
    v.object({
      routingChanges: v.pipe(
        v.array(GoogleCloudApigeeV1DeploymentChangeReportRoutingChangeSchema),
        v.description('All routing changes that may result from a deployment request.'),
      ),
      routingConflicts: v.pipe(
        v.array(GoogleCloudApigeeV1DeploymentChangeReportRoutingConflictSchema),
        v.description('All base path conflicts detected for a deployment request.'),
      ),
      validationErrors: v.pipe(
        GoogleRpcPreconditionFailureSchema,
        v.description(
          'Validation errors that would cause the deployment change request to be rejected.',
        ),
      ),
    }),
  ),
  v.description(
    'Response for GenerateDeployChangeReport and GenerateUndeployChangeReport. This report contains any validation failures that would cause the deployment to be rejected, as well changes and conflicts in routing that may occur due to the new deployment. The existence of a routing warning does not necessarily imply that the deployment request is bad, if the desired state of the deployment request is to effect a routing change. The primary purposes of the routing messages are: 1) To inform users of routing changes that may have an effect on traffic currently being routed to other existing deployments. 2) To warn users if some base path in the proxy will not receive traffic due to an existing deployment having already claimed that base path. The presence of routing conflicts/changes will not cause non-dry-run DeployApiProxy/UndeployApiProxy requests to be rejected.',
  ),
)

export type GoogleCloudApigeeV1DeploymentChangeReport = v.InferOutput<
  typeof GoogleCloudApigeeV1DeploymentChangeReportSchema
>

export const GoogleCloudApigeeV1DeploymentConfigSchema = v.pipe(
  v.partial(
    v.object({
      attributes: v.pipe(
        v.record(v.string(), v.string()),
        v.description('Additional key-value metadata for the deployment.'),
      ),
      basePath: v.pipe(
        v.string(),
        v.description('Base path where the application will be hosted. Defaults to "/".'),
      ),
      deploymentGroups: v.pipe(
        v.array(v.string()),
        v.description(
          'The list of deployment groups in which this proxy should be deployed. Not currently populated for shared flows.',
        ),
      ),
      endpoints: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'A mapping from basepaths to proxy endpoint names in this proxy. Not populated for shared flows.',
        ),
      ),
      location: v.pipe(v.string(), v.description('Location of the API proxy bundle as a URI.')),
      name: v.pipe(
        v.string(),
        v.description(
          'Name of the API or shared flow revision to be deployed in the following format: `organizations/{org}/apis/{api}/revisions/{rev}` or `organizations/{org}/sharedflows/{sharedflow}/revisions/{rev}`',
        ),
      ),
      proxyUid: v.pipe(v.string(), v.description('Unique ID of the API proxy revision.')),
      serviceAccount: v.pipe(
        v.string(),
        v.description(
          'The service account identity associated with this deployment. If non-empty, will be in the following format: `projects/-/serviceAccounts/{account_email}`',
        ),
      ),
      uid: v.pipe(
        v.string(),
        v.description(
          'Unique ID. The ID will only change if the deployment is deleted and recreated.',
        ),
      ),
    }),
  ),
  v.description('NEXT ID: 11'),
)

export type GoogleCloudApigeeV1DeploymentConfig = v.InferOutput<
  typeof GoogleCloudApigeeV1DeploymentConfigSchema
>

export const GoogleCloudApigeeV1DeploymentGroupConfigSchema = v.pipe(
  v.partial(
    v.object({
      deploymentGroupType: v.pipe(
        v.picklist(['DEPLOYMENT_GROUP_TYPE_UNSPECIFIED', 'STANDARD', 'EXTENSIBLE']),
        v.description('Type of the deployment group, which will be either Standard or Extensible.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Name of the deployment group in the following format: `organizations/{org}/environments/{env}/deploymentGroups/{group}`.',
        ),
      ),
      revisionId: v.pipe(
        v.string(),
        v.description(
          'Revision number which can be used by the runtime to detect if the deployment group has changed between two versions.',
        ),
      ),
      uid: v.pipe(
        v.string(),
        v.description(
          'Unique ID. The ID will only change if the deployment group is deleted and recreated.',
        ),
      ),
    }),
  ),
  v.description(
    'DeploymentGroupConfig represents a deployment group that should be present in a particular environment.',
  ),
)

export type GoogleCloudApigeeV1DeploymentGroupConfig = v.InferOutput<
  typeof GoogleCloudApigeeV1DeploymentGroupConfigSchema
>

export const GoogleCloudApigeeV1DeveloperSchema = v.partial(
  v.object({
    accessType: v.pipe(v.string(), v.description('Access type.')),
    appFamily: v.pipe(v.string(), v.description('Developer app family.')),
    apps: v.pipe(v.array(v.string()), v.description('List of apps associated with the developer.')),
    attributes: v.pipe(
      v.array(GoogleCloudApigeeV1AttributeSchema),
      v.description(
        'Optional. Developer attributes (name/value pairs). The custom attribute limit is 18.',
      ),
    ),
    companies: v.pipe(
      v.array(v.string()),
      v.description('List of companies associated with the developer.'),
    ),
    createdAt: v.pipe(
      v.string(),
      v.description(
        'Output only. Time at which the developer was created in milliseconds since epoch.',
      ),
      v.metadata({ readOnly: true }),
    ),
    developerId: v.pipe(
      v.string(),
      v.description(
        'ID of the developer. **Note**: IDs are generated internally by Apigee and are not guaranteed to stay the same over time.',
      ),
    ),
    email: v.pipe(
      v.string(),
      v.description(
        'Required. Email address of the developer. This value is used to uniquely identify the developer in Apigee hybrid. Note that the email address has to be in lowercase only.',
      ),
    ),
    firstName: v.pipe(v.string(), v.description('Required. First name of the developer.')),
    lastModifiedAt: v.pipe(
      v.string(),
      v.description(
        'Output only. Time at which the developer was last modified in milliseconds since epoch.',
      ),
      v.metadata({ readOnly: true }),
    ),
    lastName: v.pipe(v.string(), v.description('Required. Last name of the developer.')),
    organizationName: v.pipe(
      v.string(),
      v.description('Output only. Name of the Apigee organization in which the developer resides.'),
      v.metadata({ readOnly: true }),
    ),
    status: v.pipe(
      v.string(),
      v.description(
        'Output only. Status of the developer. Valid values are `active` and `inactive`.',
      ),
      v.metadata({ readOnly: true }),
    ),
    userName: v.pipe(
      v.string(),
      v.description('Required. User name of the developer. Not used by Apigee hybrid.'),
    ),
  }),
)

export type GoogleCloudApigeeV1Developer = v.InferOutput<typeof GoogleCloudApigeeV1DeveloperSchema>

export const GoogleCloudApigeeV1DeveloperAppSchema = v.partial(
  v.object({
    apiProducts: v.pipe(
      v.array(v.string()),
      v.description('List of API products associated with the developer app.'),
    ),
    appFamily: v.pipe(v.string(), v.description('Developer app family.')),
    appId: v.pipe(v.string(), v.description('ID of the developer app.')),
    attributes: v.pipe(
      v.array(GoogleCloudApigeeV1AttributeSchema),
      v.description('List of attributes for the developer app.'),
    ),
    callbackUrl: v.pipe(
      v.string(),
      v.description(
        'Callback URL used by OAuth 2.0 authorization servers to communicate authorization codes back to developer apps.',
      ),
    ),
    createdAt: v.pipe(
      v.string(),
      v.description('Output only. Time the developer app was created in milliseconds since epoch.'),
      v.metadata({ readOnly: true }),
    ),
    credentials: v.pipe(
      v.array(GoogleCloudApigeeV1CredentialSchema),
      v.description(
        'Output only. Set of credentials for the developer app consisting of the consumer key/secret pairs associated with the API products.',
      ),
      v.metadata({ readOnly: true }),
    ),
    developerId: v.pipe(v.string(), v.description('ID of the developer.')),
    keyExpiresIn: v.pipe(
      v.string(),
      v.description(
        "Expiration time, in milliseconds, for the consumer key that is generated for the developer app. If not set or left to the default value of `-1`, the API key never expires. The expiration time can't be updated after it is set.",
      ),
    ),
    lastModifiedAt: v.pipe(
      v.string(),
      v.description(
        'Output only. Time the developer app was modified in milliseconds since epoch.',
      ),
      v.metadata({ readOnly: true }),
    ),
    name: v.pipe(v.string(), v.description('Name of the developer app.')),
    scopes: v.pipe(
      v.array(v.string()),
      v.description(
        'Scopes to apply to the developer app. The specified scopes must already exist for the API product that you associate with the developer app.',
      ),
    ),
    status: v.pipe(
      v.string(),
      v.description('Status of the credential. Valid values include `approved` or `revoked`.'),
    ),
  }),
)

export type GoogleCloudApigeeV1DeveloperApp = v.InferOutput<
  typeof GoogleCloudApigeeV1DeveloperAppSchema
>

export const GoogleCloudApigeeV1DeveloperAppKeySchema = v.partial(
  v.object({
    apiProducts: v.pipe(
      v.array(v.any()),
      v.description(
        'List of API products for which the credential can be used. **Note**: Do not specify the list of API products when creating a consumer key and secret for a developer app. Instead, use the UpdateDeveloperAppKey API to make the association after the consumer key and secret are created.',
      ),
    ),
    attributes: v.pipe(
      v.array(GoogleCloudApigeeV1AttributeSchema),
      v.description('List of attributes associated with the credential.'),
    ),
    consumerKey: v.pipe(v.string(), v.description('Consumer key.')),
    consumerSecret: v.pipe(v.string(), v.description('Secret key.')),
    expiresAt: v.pipe(
      v.string(),
      v.description('Time the developer app expires in milliseconds since epoch.'),
    ),
    expiresInSeconds: v.pipe(
      v.string(),
      v.description(
        "Input only. Expiration time, in seconds, for the consumer key. If not set or left to the default value of `-1`, the API key never expires. The expiration time can't be updated after it is set.",
      ),
    ),
    issuedAt: v.pipe(
      v.string(),
      v.description('Time the developer app was created in milliseconds since epoch.'),
    ),
    scopes: v.pipe(
      v.array(v.string()),
      v.description(
        'Scopes to apply to the app. The specified scope names must already be defined for the API product that you associate with the app.',
      ),
    ),
    status: v.pipe(
      v.string(),
      v.description('Status of the credential. Valid values include `approved` or `revoked`.'),
    ),
  }),
)

export type GoogleCloudApigeeV1DeveloperAppKey = v.InferOutput<
  typeof GoogleCloudApigeeV1DeveloperAppKeySchema
>

export const GoogleCloudApigeeV1DeveloperBalanceWalletSchema = v.pipe(
  v.partial(
    v.object({
      balance: v.pipe(
        GoogleTypeMoneySchema,
        v.description('Current remaining balance of the developer for a particular currency.'),
      ),
      lastCreditTime: v.pipe(
        v.string(),
        v.description(
          'Output only. Time at which the developer last added credit to the account in milliseconds since epoch.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Wallet used to manage an account balance for a particular currency.'),
)

export type GoogleCloudApigeeV1DeveloperBalanceWallet = v.InferOutput<
  typeof GoogleCloudApigeeV1DeveloperBalanceWalletSchema
>

export const GoogleCloudApigeeV1DeveloperBalanceSchema = v.pipe(
  v.partial(
    v.object({
      wallets: v.pipe(
        v.array(GoogleCloudApigeeV1DeveloperBalanceWalletSchema),
        v.description(
          'Output only. List of all wallets. Each individual wallet stores the account balance for a particular currency.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Account balance for the developer.'),
)

export type GoogleCloudApigeeV1DeveloperBalance = v.InferOutput<
  typeof GoogleCloudApigeeV1DeveloperBalanceSchema
>

export const GoogleCloudApigeeV1DeveloperMonetizationConfigSchema = v.pipe(
  v.partial(
    v.object({
      billingType: v.pipe(
        v.picklist(['BILLING_TYPE_UNSPECIFIED', 'PREPAID', 'POSTPAID']),
        v.description('Billing type.'),
      ),
    }),
  ),
  v.description('Monetization configuration for the developer.'),
)

export type GoogleCloudApigeeV1DeveloperMonetizationConfig = v.InferOutput<
  typeof GoogleCloudApigeeV1DeveloperMonetizationConfigSchema
>

export const GoogleCloudApigeeV1DeveloperSubscriptionSchema = v.pipe(
  v.partial(
    v.object({
      apiproduct: v.pipe(
        v.string(),
        v.description(
          'Name of the API product for which the developer is purchasing a subscription.',
        ),
      ),
      createdAt: v.pipe(
        v.string(),
        v.description(
          'Output only. Time when the API product subscription was created in milliseconds since epoch.',
        ),
        v.metadata({ readOnly: true }),
      ),
      endTime: v.pipe(
        v.string(),
        v.description('Time when the API product subscription ends in milliseconds since epoch.'),
      ),
      lastModifiedAt: v.pipe(
        v.string(),
        v.description(
          'Output only. Time when the API product subscription was last modified in milliseconds since epoch.',
        ),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Output only. Name of the API product subscription.'),
        v.metadata({ readOnly: true }),
      ),
      startTime: v.pipe(
        v.string(),
        v.description('Time when the API product subscription starts in milliseconds since epoch.'),
      ),
    }),
  ),
  v.description('Structure of a DeveloperSubscription.'),
)

export type GoogleCloudApigeeV1DeveloperSubscription = v.InferOutput<
  typeof GoogleCloudApigeeV1DeveloperSubscriptionSchema
>

export const GoogleCloudApigeeV1MetricSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('Metric name.')),
      values: v.pipe(
        v.array(v.any()),
        v.description(
          'List of metric values. Possible value formats include: `"values":["39.0"]` or `"values":[ { "value": "39.0", "timestamp": 1232434354} ]`',
        ),
      ),
    }),
  ),
  v.description(
    'Encapsulates the metric data point. For example: ```{ "name": "sum(message_count)", "values" : [ { "timestamp": 1549004400000, "value": "39.0" }, { "timestamp" : 1548997200000, "value" : "0.0" } ] }``` or ```{ "name": "sum(message_count)", "values" : ["39.0"] }```',
  ),
)

export type GoogleCloudApigeeV1Metric = v.InferOutput<typeof GoogleCloudApigeeV1MetricSchema>

export const GoogleCloudApigeeV1DimensionMetricSchema = v.pipe(
  v.partial(
    v.object({
      metrics: v.pipe(v.array(GoogleCloudApigeeV1MetricSchema), v.description('List of metrics.')),
      name: v.pipe(v.string(), v.description('Name of the dimension.')),
    }),
  ),
  v.description('Encapsulates a metric grouped by dimension.'),
)

export type GoogleCloudApigeeV1DimensionMetric = v.InferOutput<
  typeof GoogleCloudApigeeV1DimensionMetricSchema
>

export const GoogleCloudApigeeV1EndpointAttachmentSchema = v.pipe(
  v.partial(
    v.object({
      connectionState: v.pipe(
        v.picklist([
          'CONNECTION_STATE_UNSPECIFIED',
          'UNAVAILABLE',
          'PENDING',
          'ACCEPTED',
          'REJECTED',
          'CLOSED',
          'FROZEN',
          'NEEDS_ATTENTION',
        ]),
        v.description(
          'Output only. State of the endpoint attachment connection to the service attachment.',
        ),
        v.metadata({ readOnly: true }),
      ),
      host: v.pipe(
        v.string(),
        v.description(
          'Output only. Host that can be used in either the HTTP target endpoint directly or as the host in target server.',
        ),
        v.metadata({ readOnly: true }),
      ),
      location: v.pipe(v.string(), v.description('Required. Location of the endpoint attachment.')),
      name: v.pipe(
        v.string(),
        v.description(
          'Name of the endpoint attachment. Use the following structure in your request: `organizations/{org}/endpointAttachments/{endpoint_attachment}`',
        ),
      ),
      serviceAttachment: v.pipe(
        v.string(),
        v.description('Format: projects/*/regions/*/serviceAttachments/*'),
      ),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'CREATING', 'ACTIVE', 'DELETING', 'UPDATING']),
        v.description(
          'Output only. State of the endpoint attachment. Values other than `ACTIVE` mean the resource is not ready to use.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Apigee endpoint attachment. For more information, see [Southbound networking patterns] (https://cloud.google.com/apigee/docs/api-platform/architecture/southbound-networking-patterns-endpoints).',
  ),
)

export type GoogleCloudApigeeV1EndpointAttachment = v.InferOutput<
  typeof GoogleCloudApigeeV1EndpointAttachmentSchema
>

export const GoogleCloudApigeeV1EndpointChainingRuleSchema = v.pipe(
  v.partial(
    v.object({
      deploymentGroup: v.pipe(
        v.string(),
        v.description(
          'The deployment group to target for cross-shard chaining calls to these proxies.',
        ),
      ),
      proxyIds: v.pipe(
        v.array(v.string()),
        v.description('List of proxy ids which may be found in the given deployment group.'),
      ),
    }),
  ),
  v.description(
    'EndpointChainingRule specifies the proxies contained in a particular deployment group, so that other deployment groups can find them in chaining calls.',
  ),
)

export type GoogleCloudApigeeV1EndpointChainingRule = v.InferOutput<
  typeof GoogleCloudApigeeV1EndpointChainingRuleSchema
>

export const GoogleCloudApigeeV1NodeConfigSchema = v.pipe(
  v.partial(
    v.object({
      currentAggregateNodeCount: v.pipe(
        v.string(),
        v.description(
          'Output only. The current total number of gateway nodes that each environment currently has across all instances.',
        ),
        v.metadata({ readOnly: true }),
      ),
      maxNodeCount: v.pipe(
        v.string(),
        v.description(
          'Optional. The maximum total number of gateway nodes that the is reserved for all instances that has the specified environment. If not specified, the default is determined by the recommended maximum number of nodes for that gateway.',
        ),
      ),
      minNodeCount: v.pipe(
        v.string(),
        v.description(
          'Optional. The minimum total number of gateway nodes that the is reserved for all instances that has the specified environment. If not specified, the default is determined by the recommended minimum number of nodes for that gateway.',
        ),
      ),
    }),
  ),
  v.description(
    'NodeConfig for setting the min/max number of nodes associated with the environment.',
  ),
)

export type GoogleCloudApigeeV1NodeConfig = v.InferOutput<
  typeof GoogleCloudApigeeV1NodeConfigSchema
>

export const GoogleCloudApigeeV1EnvironmentSchema = v.partial(
  v.object({
    apiProxyType: v.pipe(
      v.picklist(['API_PROXY_TYPE_UNSPECIFIED', 'PROGRAMMABLE', 'CONFIGURABLE']),
      v.description(
        'Optional. API Proxy type supported by the environment. The type can be set when creating the Environment and cannot be changed.',
      ),
    ),
    createdAt: v.pipe(
      v.string(),
      v.description('Output only. Creation time of this environment as milliseconds since epoch.'),
      v.metadata({ readOnly: true }),
    ),
    deploymentType: v.pipe(
      v.picklist(['DEPLOYMENT_TYPE_UNSPECIFIED', 'PROXY', 'ARCHIVE']),
      v.description(
        'Optional. Deployment type supported by the environment. The deployment type can be set when creating the environment and cannot be changed. When you enable archive deployment, you will be **prevented from performing** a [subset of actions](/apigee/docs/api-platform/local-development/overview#prevented-actions) within the environment, including: * Managing the deployment of API proxy or shared flow revisions * Creating, updating, or deleting resource files * Creating, updating, or deleting target servers',
      ),
    ),
    description: v.pipe(v.string(), v.description('Optional. Description of the environment.')),
    displayName: v.pipe(v.string(), v.description('Optional. Display name for this environment.')),
    forwardProxyUri: v.pipe(
      v.string(),
      v.description(
        'Optional. Url of the forward proxy to be applied to the runtime instances in this environment. Must be in the format of {scheme}://{hostname}:{port}. Note that scheme must be one of "http" or "https", and port must be supplied.',
      ),
    ),
    lastModifiedAt: v.pipe(
      v.string(),
      v.description(
        'Output only. Last modification time of this environment as milliseconds since epoch.',
      ),
      v.metadata({ readOnly: true }),
    ),
    name: v.pipe(
      v.string(),
      v.description(
        'Required. Name of the environment. Values must match the regular expression `^[.\\\\p{Alnum}-_]{1,255}$`',
      ),
    ),
    nodeConfig: v.pipe(
      GoogleCloudApigeeV1NodeConfigSchema,
      v.description('Optional. NodeConfig of the environment.'),
    ),
    properties: v.pipe(
      GoogleCloudApigeeV1PropertiesSchema,
      v.description('Optional. Key-value pairs that may be used for customizing the environment.'),
    ),
    state: v.pipe(
      v.picklist(['STATE_UNSPECIFIED', 'CREATING', 'ACTIVE', 'DELETING', 'UPDATING']),
      v.description(
        'Output only. State of the environment. Values other than ACTIVE means the resource is not ready to use.',
      ),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type GoogleCloudApigeeV1Environment = v.InferOutput<
  typeof GoogleCloudApigeeV1EnvironmentSchema
>

export const GoogleCloudApigeeV1FlowHookConfigSchema = v.partial(
  v.object({
    continueOnError: v.pipe(
      v.boolean(),
      v.description(
        'Flag that specifies whether the flow should abort after an error in the flow hook. Defaults to `true` (continue on error).',
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description(
        'Name of the flow hook in the following format: `organizations/{org}/environments/{env}/flowhooks/{point}`. Valid `point` values include: `PreProxyFlowHook`, `PostProxyFlowHook`, `PreTargetFlowHook`, and `PostTargetFlowHook`',
      ),
    ),
    sharedFlowName: v.pipe(
      v.string(),
      v.description(
        'Name of the shared flow to invoke in the following format: `organizations/{org}/sharedflows/{sharedflow}`',
      ),
    ),
  }),
)

export type GoogleCloudApigeeV1FlowHookConfig = v.InferOutput<
  typeof GoogleCloudApigeeV1FlowHookConfigSchema
>

export const GoogleCloudApigeeV1KeystoreConfigSchema = v.partial(
  v.object({
    aliases: v.pipe(
      v.array(GoogleCloudApigeeV1AliasRevisionConfigSchema),
      v.description('Aliases in the keystore.'),
    ),
    name: v.pipe(
      v.string(),
      v.description(
        'Resource name in the following format: `organizations/{org}/environments/{env}/keystores/{keystore}`',
      ),
    ),
  }),
)

export type GoogleCloudApigeeV1KeystoreConfig = v.InferOutput<
  typeof GoogleCloudApigeeV1KeystoreConfigSchema
>

export const GoogleCloudApigeeV1ReferenceConfigSchema = v.partial(
  v.object({
    name: v.pipe(
      v.string(),
      v.description(
        'Name of the reference in the following format: `organizations/{org}/environments/{env}/references/{reference}`',
      ),
    ),
    resourceName: v.pipe(
      v.string(),
      v.description(
        'Name of the referenced resource in the following format: `organizations/{org}/environments/{env}/keystores/{keystore}` Only references to keystore resources are supported.',
      ),
    ),
  }),
)

export type GoogleCloudApigeeV1ReferenceConfig = v.InferOutput<
  typeof GoogleCloudApigeeV1ReferenceConfigSchema
>

export const GoogleCloudApigeeV1ResourceConfigSchema = v.partial(
  v.object({
    location: v.pipe(v.string(), v.description('Location of the resource as a URI.')),
    name: v.pipe(
      v.string(),
      v.description(
        'Resource name in the following format: `organizations/{org}/environments/{env}/resourcefiles/{type}/{file}/revisions/{rev}` Only environment-scoped resource files are supported.',
      ),
    ),
  }),
)

export type GoogleCloudApigeeV1ResourceConfig = v.InferOutput<
  typeof GoogleCloudApigeeV1ResourceConfigSchema
>

export const GoogleCloudApigeeV1KeyAliasReferenceSchema = v.partial(
  v.object({
    aliasId: v.pipe(
      v.string(),
      v.description('Alias ID. Must exist in the keystore referred to by the reference.'),
    ),
    reference: v.pipe(
      v.string(),
      v.description(
        'Reference name in the following format: `organizations/{org}/environments/{env}/references/{reference}`',
      ),
    ),
  }),
)

export type GoogleCloudApigeeV1KeyAliasReference = v.InferOutput<
  typeof GoogleCloudApigeeV1KeyAliasReferenceSchema
>

export const GoogleCloudApigeeV1TlsInfoConfigSchema = v.partial(
  v.object({
    ciphers: v.pipe(v.array(v.string()), v.description('List of ciphers that are granted access.')),
    clientAuthEnabled: v.pipe(
      v.boolean(),
      v.description(
        'Flag that specifies whether client-side authentication is enabled for the target server. Enables two-way TLS.',
      ),
    ),
    commonName: v.pipe(
      GoogleCloudApigeeV1CommonNameConfigSchema,
      v.description('Common name to validate the target server against.'),
    ),
    enabled: v.pipe(
      v.boolean(),
      v.description(
        'Flag that specifies whether one-way TLS is enabled. Set to `true` to enable one-way TLS.',
      ),
    ),
    ignoreValidationErrors: v.pipe(
      v.boolean(),
      v.description(
        'Flag that specifies whether to ignore TLS certificate validation errors. Set to `true` to ignore errors.',
      ),
    ),
    keyAlias: v.pipe(
      v.string(),
      v.description(
        'Name of the alias used for client-side authentication in the following format: `organizations/{org}/environments/{env}/keystores/{keystore}/aliases/{alias}`',
      ),
    ),
    keyAliasReference: v.pipe(
      GoogleCloudApigeeV1KeyAliasReferenceSchema,
      v.description('Reference name and alias pair to use for client-side authentication.'),
    ),
    protocols: v.pipe(
      v.array(v.string()),
      v.description('List of TLS protocols that are granted access.'),
    ),
    trustStore: v.pipe(
      v.string(),
      v.description(
        'Name of the keystore or keystore reference containing trusted certificates for the server in the following format: `organizations/{org}/environments/{env}/keystores/{keystore}` or `organizations/{org}/environments/{env}/references/{reference}`',
      ),
    ),
  }),
)

export type GoogleCloudApigeeV1TlsInfoConfig = v.InferOutput<
  typeof GoogleCloudApigeeV1TlsInfoConfigSchema
>

export const GoogleCloudApigeeV1TargetServerConfigSchema = v.partial(
  v.object({
    enabled: v.pipe(
      v.boolean(),
      v.description(
        'Whether the target server is enabled. An empty/omitted value for this field should be interpreted as true.',
      ),
    ),
    host: v.pipe(v.string(), v.description('Host name of the target server.')),
    name: v.pipe(
      v.string(),
      v.description(
        'Target server revision name in the following format: `organizations/{org}/environments/{env}/targetservers/{targetserver}/revisions/{rev}`',
      ),
    ),
    port: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Port number for the target server.'),
    ),
    protocol: v.pipe(
      v.picklist(['PROTOCOL_UNSPECIFIED', 'HTTP', 'GRPC']),
      v.description('The protocol used by this target server.'),
    ),
    tlsInfo: v.pipe(
      GoogleCloudApigeeV1TlsInfoConfigSchema,
      v.description('TLS settings for the target server.'),
    ),
  }),
)

export type GoogleCloudApigeeV1TargetServerConfig = v.InferOutput<
  typeof GoogleCloudApigeeV1TargetServerConfigSchema
>

export const GoogleCloudApigeeV1RuntimeTraceSamplingConfigSchema = v.pipe(
  v.partial(
    v.object({
      sampler: v.pipe(
        v.picklist(['SAMPLER_UNSPECIFIED', 'OFF', 'PROBABILITY']),
        v.description('Sampler of distributed tracing. OFF is the default value.'),
      ),
      samplingRate: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description(
          'Field sampling rate. This value is only applicable when using the PROBABILITY sampler. The supported values are > 0 and <= 0.5.',
        ),
      ),
    }),
  ),
  v.description(
    'NEXT ID: 3 RuntimeTraceSamplingConfig represents the detail settings of distributed tracing. Only the fields that are defined in the distributed trace configuration can be overridden using the distribute trace configuration override APIs.',
  ),
)

export type GoogleCloudApigeeV1RuntimeTraceSamplingConfig = v.InferOutput<
  typeof GoogleCloudApigeeV1RuntimeTraceSamplingConfigSchema
>

export const GoogleCloudApigeeV1RuntimeTraceConfigOverrideSchema = v.pipe(
  v.partial(
    v.object({
      apiProxy: v.pipe(
        v.string(),
        v.description(
          'Name of the API proxy that will have its trace configuration overridden following format: `organizations/{org}/apis/{api}`',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Name of the trace config override in the following format: `organizations/{org}/environment/{env}/traceConfig/overrides/{override}`',
        ),
      ),
      revisionCreateTime: v.pipe(
        v.string(),
        v.description('The timestamp that the revision was created or updated.'),
      ),
      revisionId: v.pipe(
        v.string(),
        v.description(
          'Revision number which can be used by the runtime to detect if the trace config override has changed between two versions.',
        ),
      ),
      samplingConfig: v.pipe(
        GoogleCloudApigeeV1RuntimeTraceSamplingConfigSchema,
        v.description('Trace configuration override for a specific API proxy in an environment.'),
      ),
      uid: v.pipe(
        v.string(),
        v.description(
          'Unique ID for the configuration override. The ID will only change if the override is deleted and recreated. Corresponds to name\'s "override" field.',
        ),
      ),
    }),
  ),
  v.description(
    'NEXT ID: 7 Trace configuration override for a specific API proxy in an environment.',
  ),
)

export type GoogleCloudApigeeV1RuntimeTraceConfigOverride = v.InferOutput<
  typeof GoogleCloudApigeeV1RuntimeTraceConfigOverrideSchema
>

export const GoogleCloudApigeeV1RuntimeTraceConfigSchema = v.pipe(
  v.partial(
    v.object({
      endpoint: v.pipe(v.string(), v.description('Endpoint of the exporter.')),
      exporter: v.pipe(
        v.picklist(['EXPORTER_UNSPECIFIED', 'JAEGER', 'CLOUD_TRACE']),
        v.description(
          'Exporter that is used to view the distributed trace captured using OpenCensus. An exporter sends traces to any backend that is capable of consuming them. Recorded spans can be exported by registered exporters.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Name of the trace config in the following format: `organizations/{org}/environment/{env}/traceConfig`',
        ),
      ),
      overrides: v.pipe(
        v.array(GoogleCloudApigeeV1RuntimeTraceConfigOverrideSchema),
        v.description('List of trace configuration overrides for spicific API proxies.'),
      ),
      revisionCreateTime: v.pipe(
        v.string(),
        v.description('The timestamp that the revision was created or updated.'),
      ),
      revisionId: v.pipe(
        v.string(),
        v.description(
          'Revision number which can be used by the runtime to detect if the trace config has changed between two versions.',
        ),
      ),
      samplingConfig: v.pipe(
        GoogleCloudApigeeV1RuntimeTraceSamplingConfigSchema,
        v.description('Trace configuration for all API proxies in an environment.'),
      ),
    }),
  ),
  v.description(
    'NEXT ID: 8 RuntimeTraceConfig defines the configurations for distributed trace in an environment.',
  ),
)

export type GoogleCloudApigeeV1RuntimeTraceConfig = v.InferOutput<
  typeof GoogleCloudApigeeV1RuntimeTraceConfigSchema
>

export const GoogleCloudApigeeV1EnvironmentConfigSchema = v.partial(
  v.object({
    arcConfigLocation: v.pipe(
      v.string(),
      v.description(
        'The location for the config blob of API Runtime Control, aka Envoy Adapter, for op-based authentication as a URI, e.g. a Cloud Storage URI. This is only used by Envoy-based gateways.',
      ),
    ),
    createTime: v.pipe(
      v.string(),
      v.description('Time that the environment configuration was created.'),
    ),
    dataCollectors: v.pipe(
      v.array(GoogleCloudApigeeV1DataCollectorConfigSchema),
      v.description('List of data collectors used by the deployments in the environment.'),
    ),
    debugMask: v.pipe(
      GoogleCloudApigeeV1DebugMaskSchema,
      v.description('Debug mask that applies to all deployments in the environment.'),
    ),
    deploymentGroups: v.pipe(
      v.array(GoogleCloudApigeeV1DeploymentGroupConfigSchema),
      v.description('List of deployment groups in the environment.'),
    ),
    deployments: v.pipe(
      v.array(GoogleCloudApigeeV1DeploymentConfigSchema),
      v.description('List of deployments in the environment.'),
    ),
    envScopedRevisionId: v.pipe(
      v.string(),
      v.description(
        'Revision ID for environment-scoped resources (e.g. target servers, keystores) in this config. This ID will increment any time a resource not scoped to a deployment group changes.',
      ),
    ),
    featureFlags: v.pipe(
      v.record(v.string(), v.string()),
      v.description('Feature flags inherited from the organization and environment.'),
    ),
    flowhooks: v.pipe(
      v.array(GoogleCloudApigeeV1FlowHookConfigSchema),
      v.description('List of flow hooks in the environment.'),
    ),
    forwardProxyUri: v.pipe(
      v.string(),
      v.description(
        "The forward proxy's url to be used by the runtime. When set, runtime will send requests to the target via the given forward proxy. This is only used by programmable gateways.",
      ),
    ),
    gatewayConfigLocation: v.pipe(
      v.string(),
      v.description(
        'The location for the gateway config blob as a URI, e.g. a Cloud Storage URI. This is only used by Envoy-based gateways.',
      ),
    ),
    keystores: v.pipe(
      v.array(GoogleCloudApigeeV1KeystoreConfigSchema),
      v.description('List of keystores in the environment.'),
    ),
    name: v.pipe(
      v.string(),
      v.description(
        'Name of the environment configuration in the following format: `organizations/{org}/environments/{env}/configs/{config}`',
      ),
    ),
    provider: v.pipe(
      v.string(),
      v.description(
        'Used by the Control plane to add context information to help detect the source of the document during diagnostics and debugging.',
      ),
    ),
    pubsubTopic: v.pipe(v.string(), v.description('Name of the PubSub topic for the environment.')),
    resourceReferences: v.pipe(
      v.array(GoogleCloudApigeeV1ReferenceConfigSchema),
      v.description('List of resource references in the environment.'),
    ),
    resources: v.pipe(
      v.array(GoogleCloudApigeeV1ResourceConfigSchema),
      v.description('List of resource versions in the environment.'),
    ),
    revisionId: v.pipe(
      v.string(),
      v.description(
        'Revision ID of the environment configuration. The higher the value, the more recently the configuration was deployed.',
      ),
    ),
    sequenceNumber: v.pipe(v.string(), v.description('DEPRECATED: Use revision_id.')),
    targets: v.pipe(
      v.array(GoogleCloudApigeeV1TargetServerConfigSchema),
      v.description(
        'List of target servers in the environment. Disabled target servers are not displayed.',
      ),
    ),
    traceConfig: v.pipe(
      GoogleCloudApigeeV1RuntimeTraceConfigSchema,
      v.description(
        'Trace configurations. Contains config for the environment and config overrides for specific API proxies.',
      ),
    ),
    uid: v.pipe(
      v.string(),
      v.description(
        'Unique ID for the environment configuration. The ID will only change if the environment is deleted and recreated.',
      ),
    ),
  }),
)

export type GoogleCloudApigeeV1EnvironmentConfig = v.InferOutput<
  typeof GoogleCloudApigeeV1EnvironmentConfigSchema
>

export const GoogleCloudApigeeV1EnvironmentGroupSchema = v.pipe(
  v.partial(
    v.object({
      createdAt: v.pipe(
        v.string(),
        v.description(
          'Output only. The time at which the environment group was created as milliseconds since epoch.',
        ),
        v.metadata({ readOnly: true }),
      ),
      hostnames: v.pipe(
        v.array(v.string()),
        v.description('Required. Host names for this environment group.'),
      ),
      lastModifiedAt: v.pipe(
        v.string(),
        v.description(
          'Output only. The time at which the environment group was last updated as milliseconds since epoch.',
        ),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(v.string(), v.description('ID of the environment group.')),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'CREATING', 'ACTIVE', 'DELETING', 'UPDATING']),
        v.description(
          'Output only. State of the environment group. Values other than ACTIVE means the resource is not ready to use.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'EnvironmentGroup configuration. An environment group is used to group one or more Apigee environments under a single host name.',
  ),
)

export type GoogleCloudApigeeV1EnvironmentGroup = v.InferOutput<
  typeof GoogleCloudApigeeV1EnvironmentGroupSchema
>

export const GoogleCloudApigeeV1EnvironmentGroupAttachmentSchema = v.pipe(
  v.partial(
    v.object({
      createdAt: v.pipe(
        v.string(),
        v.description(
          'Output only. The time at which the environment group attachment was created as milliseconds since epoch.',
        ),
        v.metadata({ readOnly: true }),
      ),
      environment: v.pipe(v.string(), v.description('Required. ID of the attached environment.')),
      environmentGroupId: v.pipe(
        v.string(),
        v.description('Output only. ID of the environment group.'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(v.string(), v.description('ID of the environment group attachment.')),
    }),
  ),
  v.description(
    'EnvironmentGroupAttachment is a resource which defines an attachment of an environment to an environment group.',
  ),
)

export type GoogleCloudApigeeV1EnvironmentGroupAttachment = v.InferOutput<
  typeof GoogleCloudApigeeV1EnvironmentGroupAttachmentSchema
>

export const GoogleCloudApigeeV1RoutingRuleSchema = v.partial(
  v.object({
    basepath: v.pipe(
      v.string(),
      v.description(
        'URI path prefix used to route to the specified environment. May contain one or more wildcards. For example, path segments consisting of a single `*` character will match any string.',
      ),
    ),
    deploymentGroup: v.pipe(
      v.string(),
      v.description(
        'Name of a deployment group in an environment bound to the environment group in the following format: `organizations/{org}/environment/{env}/deploymentGroups/{group}` Only one of environment or deployment_group will be set.',
      ),
    ),
    envGroupRevision: v.pipe(
      v.string(),
      v.description(
        'The env group config revision_id when this rule was added or last updated. This value is set when the rule is created and will only update if the the environment_id changes. It is used to determine if the runtime is up to date with respect to this rule. This field is omitted from the IngressConfig unless the GetDeployedIngressConfig API is called with view=FULL.',
      ),
    ),
    environment: v.pipe(
      v.string(),
      v.description(
        'Name of an environment bound to the environment group in the following format: `organizations/{org}/environments/{env}`. Only one of environment or deployment_group will be set.',
      ),
    ),
    otherTargets: v.pipe(
      v.array(v.string()),
      v.description(
        'Conflicting targets, which will be resource names specifying either deployment groups or environments.',
      ),
    ),
    receiver: v.pipe(
      v.string(),
      v.description(
        'The resource name of the proxy revision that is receiving this basepath in the following format: `organizations/{org}/apis/{api}/revisions/{rev}`. This field is omitted from the IngressConfig unless the GetDeployedIngressConfig API is called with view=FULL.',
      ),
    ),
    updateTime: v.pipe(
      v.string(),
      v.description(
        'The unix timestamp when this rule was updated. This is updated whenever env_group_revision is updated. This field is omitted from the IngressConfig unless the GetDeployedIngressConfig API is called with view=FULL.',
      ),
    ),
  }),
)

export type GoogleCloudApigeeV1RoutingRule = v.InferOutput<
  typeof GoogleCloudApigeeV1RoutingRuleSchema
>

export const GoogleCloudApigeeV1EnvironmentGroupConfigSchema = v.pipe(
  v.partial(
    v.object({
      endpointChainingRules: v.pipe(
        v.array(GoogleCloudApigeeV1EndpointChainingRuleSchema),
        v.description('A list of proxies in each deployment group for proxy chaining calls.'),
      ),
      hostnames: v.pipe(
        v.array(v.string()),
        v.description('Host names for the environment group.'),
      ),
      location: v.pipe(
        v.string(),
        v.description(
          'When this message appears in the top-level IngressConfig, this field will be populated in lieu of the inlined routing_rules and hostnames fields. Some URL for downloading the full EnvironmentGroupConfig for this group.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Name of the environment group in the following format: `organizations/{org}/envgroups/{envgroup}`.',
        ),
      ),
      revisionId: v.pipe(
        v.string(),
        v.description(
          'Revision id that defines the ordering of the EnvironmentGroupConfig resource. The higher the revision, the more recently the configuration was deployed.',
        ),
      ),
      routingRules: v.pipe(
        v.array(GoogleCloudApigeeV1RoutingRuleSchema),
        v.description(
          "Ordered list of routing rules defining how traffic to this environment group's hostnames should be routed to different environments.",
        ),
      ),
      uid: v.pipe(
        v.string(),
        v.description(
          'A unique id for the environment group config that will only change if the environment group is deleted and recreated.',
        ),
      ),
    }),
  ),
  v.description(
    'EnvironmentGroupConfig is a revisioned snapshot of an EnvironmentGroup and its associated routing rules.',
  ),
)

export type GoogleCloudApigeeV1EnvironmentGroupConfig = v.InferOutput<
  typeof GoogleCloudApigeeV1EnvironmentGroupConfigSchema
>

export const GoogleCloudApigeeV1ExpireDeveloperSubscriptionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request for ExpireDeveloperSubscription.'),
)

export type GoogleCloudApigeeV1ExpireDeveloperSubscriptionRequest = v.InferOutput<
  typeof GoogleCloudApigeeV1ExpireDeveloperSubscriptionRequestSchema
>

export const GoogleCloudApigeeV1ExportSchema = v.pipe(
  v.partial(
    v.object({
      created: v.pipe(
        v.string(),
        v.description('Output only. Time the export job was created.'),
        v.metadata({ readOnly: true }),
      ),
      datastoreName: v.pipe(
        v.string(),
        v.description(
          'Name of the datastore that is the destination of the export job [datastore]',
        ),
      ),
      description: v.pipe(v.string(), v.description('Description of the export job.')),
      error: v.pipe(
        v.string(),
        v.description('Output only. Error is set when export fails'),
        v.metadata({ readOnly: true }),
      ),
      executionTime: v.pipe(
        v.string(),
        v.description(
          'Output only. Execution time for this export job. If the job is still in progress, it will be set to the amount of time that has elapsed since`created`, in seconds. Else, it will set to (`updated` - `created`), in seconds.',
        ),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(v.string(), v.description('Display name of the export job.')),
      self: v.pipe(
        v.string(),
        v.description(
          'Output only. Self link of the export job. A URI that can be used to retrieve the status of an export job. Example: `/organizations/myorg/environments/myenv/analytics/exports/9cfc0d85-0f30-46d6-ae6f-318d0cb961bd`',
        ),
        v.metadata({ readOnly: true }),
      ),
      state: v.pipe(
        v.string(),
        v.description(
          'Output only. Status of the export job. Valid values include `enqueued`, `running`, `completed`, and `failed`.',
        ),
        v.metadata({ readOnly: true }),
      ),
      updated: v.pipe(
        v.string(),
        v.description('Output only. Time the export job was last updated.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Details of an export job.'),
)

export type GoogleCloudApigeeV1Export = v.InferOutput<typeof GoogleCloudApigeeV1ExportSchema>

export const GoogleCloudApigeeV1ExportRequestSchema = v.pipe(
  v.partial(
    v.object({
      csvDelimiter: v.pipe(
        v.string(),
        v.description(
          'Optional. Delimiter used in the CSV file, if `outputFormat` is set to `csv`. Defaults to the `,` (comma) character. Supported delimiter characters include comma (`,`), pipe (`|`), and tab (`\\t`).',
        ),
      ),
      datastoreName: v.pipe(
        v.string(),
        v.description('Required. Name of the preconfigured datastore.'),
      ),
      dateRange: v.pipe(
        GoogleCloudApigeeV1DateRangeSchema,
        v.description('Required. Date range of the data to export.'),
      ),
      description: v.pipe(v.string(), v.description('Optional. Description of the export job.')),
      name: v.pipe(v.string(), v.description('Required. Display name of the export job.')),
      outputFormat: v.pipe(
        v.string(),
        v.description(
          'Optional. Output format of the export. Valid values include: `csv` or `json`. Defaults to `json`. Note: Configure the delimiter for CSV output using the `csvDelimiter` property.',
        ),
      ),
    }),
  ),
  v.description('Request body for [CreateExportRequest]'),
)

export type GoogleCloudApigeeV1ExportRequest = v.InferOutput<
  typeof GoogleCloudApigeeV1ExportRequestSchema
>

export const GoogleCloudApigeeV1FlowHookSchema = v.partial(
  v.object({
    continueOnError: v.pipe(
      v.boolean(),
      v.description(
        'Optional. Flag that specifies whether execution should continue if the flow hook throws an exception. Set to `true` to continue execution. Set to `false` to stop execution if the flow hook throws an exception. Defaults to `true`.',
      ),
    ),
    description: v.pipe(v.string(), v.description('Description of the flow hook.')),
    flowHookPoint: v.pipe(
      v.string(),
      v.description(
        'Output only. Where in the API call flow the flow hook is invoked. Must be one of `PreProxyFlowHook`, `PostProxyFlowHook`, `PreTargetFlowHook`, or `PostTargetFlowHook`.',
      ),
      v.metadata({ readOnly: true }),
    ),
    sharedFlow: v.pipe(
      v.string(),
      v.description('Shared flow attached to this flow hook, or empty if there is none attached.'),
    ),
  }),
)

export type GoogleCloudApigeeV1FlowHook = v.InferOutput<typeof GoogleCloudApigeeV1FlowHookSchema>

export const GoogleCloudApigeeV1GenerateDownloadUrlRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request for GenerateDownloadUrl method.'),
)

export type GoogleCloudApigeeV1GenerateDownloadUrlRequest = v.InferOutput<
  typeof GoogleCloudApigeeV1GenerateDownloadUrlRequestSchema
>

export const GoogleCloudApigeeV1GenerateDownloadUrlResponseSchema = v.pipe(
  v.partial(
    v.object({
      downloadUri: v.pipe(
        v.string(),
        v.description(
          'The Google Cloud Storage signed URL that can be used to download the Archive zip file.',
        ),
      ),
    }),
  ),
  v.description('Response for GenerateDownloadUrl method.'),
)

export type GoogleCloudApigeeV1GenerateDownloadUrlResponse = v.InferOutput<
  typeof GoogleCloudApigeeV1GenerateDownloadUrlResponseSchema
>

export const GoogleCloudApigeeV1GenerateUploadUrlRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request for GenerateUploadUrl method.'),
)

export type GoogleCloudApigeeV1GenerateUploadUrlRequest = v.InferOutput<
  typeof GoogleCloudApigeeV1GenerateUploadUrlRequestSchema
>

export const GoogleCloudApigeeV1GenerateUploadUrlResponseSchema = v.pipe(
  v.partial(
    v.object({
      uploadUri: v.pipe(
        v.string(),
        v.description(
          'The Google Cloud Storage signed URL that can be used to upload a new Archive zip file.',
        ),
      ),
    }),
  ),
  v.description('Response for GenerateUploadUrl method.'),
)

export type GoogleCloudApigeeV1GenerateUploadUrlResponse = v.InferOutput<
  typeof GoogleCloudApigeeV1GenerateUploadUrlResponseSchema
>

export const GoogleCloudApigeeV1GetAsyncQueryResultUrlResponseURLInfoSchema = v.pipe(
  v.partial(
    v.object({
      md5: v.pipe(v.string(), v.description('The MD5 Hash of the JSON data')),
      sizeBytes: v.pipe(v.string(), v.description('The size of the returned file in bytes')),
      uri: v.pipe(
        v.string(),
        v.description(
          'The signed URL of the JSON data. Will be of the form `https://storage.googleapis.com/example-bucket/cat.jpeg?X-Goog-Algorithm= GOOG4-RSA-SHA256&X-Goog-Credential=example%40example-project.iam.gserviceaccount .com%2F20181026%2Fus-central1%2Fstorage%2Fgoog4_request&X-Goog-Date=20181026T18 1309Z&X-Goog-Expires=900&X-Goog-SignedHeaders=host&X-Goog-Signature=247a2aa45f16 9edf4d187d54e7cc46e4731b1e6273242c4f4c39a1d2507a0e58706e25e3a85a7dbb891d62afa849 6def8e260c1db863d9ace85ff0a184b894b117fe46d1225c82f2aa19efd52cf21d3e2022b3b868dc c1aca2741951ed5bf3bb25a34f5e9316a2841e8ff4c530b22ceaa1c5ce09c7cbb5732631510c2058 0e61723f5594de3aea497f195456a2ff2bdd0d13bad47289d8611b6f9cfeef0c46c91a455b94e90a 66924f722292d21e24d31dcfb38ce0c0f353ffa5a9756fc2a9f2b40bc2113206a81e324fc4fd6823 a29163fa845c8ae7eca1fcf6e5bb48b3200983c56c5ca81fffb151cca7402beddfc4a76b13344703 2ea7abedc098d2eb14a7`',
        ),
      ),
    }),
  ),
  v.description('A Signed URL and the relevant metadata associated with it.'),
)

export type GoogleCloudApigeeV1GetAsyncQueryResultUrlResponseURLInfo = v.InferOutput<
  typeof GoogleCloudApigeeV1GetAsyncQueryResultUrlResponseURLInfoSchema
>

export const GoogleCloudApigeeV1GetAsyncQueryResultUrlResponseSchema = v.pipe(
  v.partial(
    v.object({
      urls: v.pipe(
        v.array(GoogleCloudApigeeV1GetAsyncQueryResultUrlResponseURLInfoSchema),
        v.description('The list of Signed URLs generated by the CreateAsyncQuery request'),
      ),
    }),
  ),
  v.description('The response for GetAsyncQueryResultUrl'),
)

export type GoogleCloudApigeeV1GetAsyncQueryResultUrlResponse = v.InferOutput<
  typeof GoogleCloudApigeeV1GetAsyncQueryResultUrlResponseSchema
>

export const GoogleCloudApigeeV1GetSyncAuthorizationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request for GetSyncAuthorization.'),
)

export type GoogleCloudApigeeV1GetSyncAuthorizationRequest = v.InferOutput<
  typeof GoogleCloudApigeeV1GetSyncAuthorizationRequestSchema
>

export const GoogleCloudApigeeV1IngressConfigSchema = v.partial(
  v.object({
    environmentGroups: v.pipe(
      v.array(GoogleCloudApigeeV1EnvironmentGroupConfigSchema),
      v.description('List of environment groups in the organization.'),
    ),
    name: v.pipe(
      v.string(),
      v.description(
        'Name of the resource in the following format: `organizations/{org}/deployedIngressConfig`.',
      ),
    ),
    revisionCreateTime: v.pipe(
      v.string(),
      v.description('Time at which the IngressConfig revision was created.'),
    ),
    revisionId: v.pipe(
      v.string(),
      v.description(
        'Revision id that defines the ordering on IngressConfig resources. The higher the revision, the more recently the configuration was deployed.',
      ),
    ),
    uid: v.pipe(
      v.string(),
      v.description(
        'A unique id for the ingress config that will only change if the organization is deleted and recreated.',
      ),
    ),
  }),
)

export type GoogleCloudApigeeV1IngressConfig = v.InferOutput<
  typeof GoogleCloudApigeeV1IngressConfigSchema
>

export const GoogleCloudApigeeV1InstanceSchema = v.pipe(
  v.partial(
    v.object({
      consumerAcceptList: v.pipe(
        v.array(v.string()),
        v.description(
          'Optional. Customer accept list represents the list of projects (id/number) on customer side that can privately connect to the service attachment. It is an optional field which the customers can provide during the instance creation. By default, the customer project associated with the Apigee organization will be included to the list.',
        ),
      ),
      createdAt: v.pipe(
        v.string(),
        v.description('Output only. Time the instance was created in milliseconds since epoch.'),
        v.metadata({ readOnly: true }),
      ),
      description: v.pipe(v.string(), v.description('Optional. Description of the instance.')),
      diskEncryptionKeyName: v.pipe(
        v.string(),
        v.description(
          'Customer Managed Encryption Key (CMEK) used for disk and volume encryption. Required for Apigee paid subscriptions only. Use the following format: `projects/([^/]+)/locations/([^/]+)/keyRings/([^/]+)/cryptoKeys/([^/]+)`',
        ),
      ),
      displayName: v.pipe(v.string(), v.description('Optional. Display name for the instance.')),
      host: v.pipe(
        v.string(),
        v.description(
          'Output only. Internal hostname or IP address of the Apigee endpoint used by clients to connect to the service.',
        ),
        v.metadata({ readOnly: true }),
      ),
      ipRange: v.pipe(
        v.string(),
        v.description(
          'Optional. Comma-separated list of CIDR blocks of length 22 and/or 28 used to create the Apigee instance. Providing CIDR ranges is optional. You can provide just /22 or /28 or both (or neither). Ranges you provide should be freely available as part of a larger named range you have allocated to the Service Networking peering. If this parameter is not provided, Apigee automatically requests an available /22 and /28 CIDR block from Service Networking. Use the /22 CIDR block for configuring your firewall needs to allow traffic from Apigee. Input formats: `a.b.c.d/22` or `e.f.g.h/28` or `a.b.c.d/22,e.f.g.h/28`',
        ),
      ),
      lastModifiedAt: v.pipe(
        v.string(),
        v.description(
          'Output only. Time the instance was last modified in milliseconds since epoch.',
        ),
        v.metadata({ readOnly: true }),
      ),
      location: v.pipe(
        v.string(),
        v.description('Required. Compute Engine location where the instance resides.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Required. Resource ID of the instance. Values must match the regular expression `^a-z{0,30}[a-z\\d]$`.',
        ),
      ),
      peeringCidrRange: v.pipe(
        v.picklist([
          'CIDR_RANGE_UNSPECIFIED',
          'SLASH_16',
          'SLASH_17',
          'SLASH_18',
          'SLASH_19',
          'SLASH_20',
          'SLASH_22',
          'SLASH_23',
        ]),
        v.description(
          'Optional. Size of the CIDR block range that will be reserved by the instance. PAID organizations support `SLASH_16` to `SLASH_20` and defaults to `SLASH_16`. Evaluation organizations support only `SLASH_23`.',
        ),
      ),
      port: v.pipe(
        v.string(),
        v.description('Output only. Port number of the exposed Apigee endpoint.'),
        v.metadata({ readOnly: true }),
      ),
      runtimeVersion: v.pipe(
        v.string(),
        v.description(
          'Output only. Version of the runtime system running in the instance. The runtime system is the set of components that serve the API Proxy traffic in your Environments.',
        ),
        v.metadata({ readOnly: true }),
      ),
      serviceAttachment: v.pipe(
        v.string(),
        v.description(
          'Output only. Resource name of the service attachment created for the instance in the format: `projects/*/regions/*/serviceAttachments/*` Apigee customers can privately forward traffic to this service attachment using the PSC endpoints.',
        ),
        v.metadata({ readOnly: true }),
      ),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'CREATING', 'ACTIVE', 'DELETING', 'UPDATING']),
        v.description(
          'Output only. State of the instance. Values other than `ACTIVE` means the resource is not ready to use.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Apigee runtime instance.'),
)

export type GoogleCloudApigeeV1Instance = v.InferOutput<typeof GoogleCloudApigeeV1InstanceSchema>

export const GoogleCloudApigeeV1InstanceAttachmentSchema = v.pipe(
  v.partial(
    v.object({
      createdAt: v.pipe(
        v.string(),
        v.description('Output only. Time the attachment was created in milliseconds since epoch.'),
        v.metadata({ readOnly: true }),
      ),
      environment: v.pipe(v.string(), v.description('ID of the attached environment.')),
      name: v.pipe(
        v.string(),
        v.description('Output only. ID of the attachment.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'InstanceAttachment represents the installation of an environment onto an instance.',
  ),
)

export type GoogleCloudApigeeV1InstanceAttachment = v.InferOutput<
  typeof GoogleCloudApigeeV1InstanceAttachmentSchema
>

export const GoogleCloudApigeeV1KeyValueEntrySchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          'Resource URI that can be used to identify the scope of the key value map entries.',
        ),
      ),
      value: v.pipe(
        v.string(),
        v.description(
          'Required. Data or payload that is being retrieved and associated with the unique key.',
        ),
      ),
    }),
  ),
  v.description(
    'Key value map pair where the value represents the data associated with the corresponding key. **Note**: Supported for Apigee hybrid 1.8.x and higher.',
  ),
)

export type GoogleCloudApigeeV1KeyValueEntry = v.InferOutput<
  typeof GoogleCloudApigeeV1KeyValueEntrySchema
>

export const GoogleCloudApigeeV1KeyValueMapSchema = v.pipe(
  v.partial(
    v.object({
      encrypted: v.pipe(
        v.boolean(),
        v.description(
          'Required. Flag that specifies whether entry values will be encrypted. This field is retained for backward compatibility and the value of encrypted will always be `true`. Apigee X and hybrid do not support unencrypted key value maps.',
        ),
      ),
      name: v.pipe(v.string(), v.description('Required. ID of the key value map.')),
    }),
  ),
  v.description('Collection of key/value string pairs.'),
)

export type GoogleCloudApigeeV1KeyValueMap = v.InferOutput<
  typeof GoogleCloudApigeeV1KeyValueMapSchema
>

export const GoogleCloudApigeeV1KeystoreSchema = v.pipe(
  v.partial(
    v.object({
      aliases: v.pipe(
        v.array(v.string()),
        v.description('Output only. Aliases in this keystore.'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Required. Resource ID for this keystore. Values must match the regular expression `[\\w[:space:].-]{1,255}`.',
        ),
      ),
    }),
  ),
  v.description('Datastore for Certificates and Aliases.'),
)

export type GoogleCloudApigeeV1Keystore = v.InferOutput<typeof GoogleCloudApigeeV1KeystoreSchema>

export const GoogleCloudApigeeV1ListApiCategoriesResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(
        v.array(GoogleCloudApigeeV1ApiCategoryDataSchema),
        v.description('Details of categories.'),
      ),
      errorCode: v.pipe(
        v.string(),
        v.description('ID that can be used to find errors in the log files.'),
      ),
      message: v.pipe(v.string(), v.description('Description of the operation.')),
      requestId: v.pipe(
        v.string(),
        v.description('ID that can be used to find request details in the log files.'),
      ),
      status: v.pipe(v.string(), v.description('Status of the operation.')),
    }),
  ),
  v.description('the response for ListApiCategoriesRequest.'),
)

export type GoogleCloudApigeeV1ListApiCategoriesResponse = v.InferOutput<
  typeof GoogleCloudApigeeV1ListApiCategoriesResponseSchema
>

export const GoogleCloudApigeeV1ListApiProductsResponseSchema = v.partial(
  v.object({
    apiProduct: v.pipe(
      v.array(GoogleCloudApigeeV1ApiProductSchema),
      v.description('Lists all API product names defined for an organization.'),
    ),
  }),
)

export type GoogleCloudApigeeV1ListApiProductsResponse = v.InferOutput<
  typeof GoogleCloudApigeeV1ListApiProductsResponseSchema
>

export const GoogleCloudApigeeV1ListApiProxiesResponseSchema = v.pipe(
  v.partial(v.object({ proxies: v.array(GoogleCloudApigeeV1ApiProxySchema) })),
  v.description(
    'To change this message, in the same CL add a change log in go/changing-api-proto-breaks-ui',
  ),
)

export type GoogleCloudApigeeV1ListApiProxiesResponse = v.InferOutput<
  typeof GoogleCloudApigeeV1ListApiProxiesResponseSchema
>

export const GoogleCloudApigeeV1ListAppsResponseSchema = v.partial(
  v.object({ app: v.array(GoogleCloudApigeeV1AppSchema) }),
)

export type GoogleCloudApigeeV1ListAppsResponse = v.InferOutput<
  typeof GoogleCloudApigeeV1ListAppsResponseSchema
>

export const GoogleCloudApigeeV1ListArchiveDeploymentsResponseSchema = v.pipe(
  v.partial(
    v.object({
      archiveDeployments: v.pipe(
        v.array(GoogleCloudApigeeV1ArchiveDeploymentSchema),
        v.description('Archive Deployments in the specified environment.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Page token that you can include in a ListArchiveDeployments request to retrieve the next page. If omitted, no subsequent pages exist.',
        ),
      ),
    }),
  ),
  v.description('Response for ListArchiveDeployments method.'),
)

export type GoogleCloudApigeeV1ListArchiveDeploymentsResponse = v.InferOutput<
  typeof GoogleCloudApigeeV1ListArchiveDeploymentsResponseSchema
>

export const GoogleCloudApigeeV1ListAsyncQueriesResponseSchema = v.pipe(
  v.partial(
    v.object({
      queries: v.pipe(
        v.array(GoogleCloudApigeeV1AsyncQuerySchema),
        v.description('The asynchronous queries belong to requested resource name.'),
      ),
    }),
  ),
  v.description('The response for ListAsyncQueries.'),
)

export type GoogleCloudApigeeV1ListAsyncQueriesResponse = v.InferOutput<
  typeof GoogleCloudApigeeV1ListAsyncQueriesResponseSchema
>

export const GoogleCloudApigeeV1ListCustomReportsResponseSchema = v.pipe(
  v.partial(v.object({ qualifier: v.array(GoogleCloudApigeeV1CustomReportSchema) })),
  v.description('This message encapsulates a list of custom report definitions'),
)

export type GoogleCloudApigeeV1ListCustomReportsResponse = v.InferOutput<
  typeof GoogleCloudApigeeV1ListCustomReportsResponseSchema
>

export const GoogleCloudApigeeV1ListDataCollectorsResponseSchema = v.pipe(
  v.partial(
    v.object({
      dataCollectors: v.pipe(
        v.array(GoogleCloudApigeeV1DataCollectorSchema),
        v.description('Data collectors in the specified organization.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Page token that you can include in a ListDataCollectors request to retrieve the next page. If omitted, no subsequent pages exist.',
        ),
      ),
    }),
  ),
  v.description('Response for ListDataCollectors.'),
)

export type GoogleCloudApigeeV1ListDataCollectorsResponse = v.InferOutput<
  typeof GoogleCloudApigeeV1ListDataCollectorsResponseSchema
>

export const GoogleCloudApigeeV1ListDatastoresResponseSchema = v.pipe(
  v.partial(
    v.object({
      datastores: v.pipe(
        v.array(GoogleCloudApigeeV1DatastoreSchema),
        v.description('A list of datastores'),
      ),
    }),
  ),
  v.description('The response for ListDatastores'),
)

export type GoogleCloudApigeeV1ListDatastoresResponse = v.InferOutput<
  typeof GoogleCloudApigeeV1ListDatastoresResponseSchema
>

export const GoogleCloudApigeeV1SessionSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.string(), v.description('The debug session ID.')),
      timestampMs: v.pipe(
        v.string(),
        v.description('The first transaction creation timestamp in millisecond, recorded by UAP.'),
      ),
    }),
  ),
  v.description('Session carries the debug session id and its creation time.'),
)

export type GoogleCloudApigeeV1Session = v.InferOutput<typeof GoogleCloudApigeeV1SessionSchema>

export const GoogleCloudApigeeV1ListDebugSessionsResponseSchema = v.partial(
  v.object({
    nextPageToken: v.pipe(
      v.string(),
      v.description(
        'Page token that you can include in a ListDebugSessionsRequest to retrieve the next page. If omitted, no subsequent pages exist.',
      ),
    ),
    sessions: v.pipe(
      v.array(GoogleCloudApigeeV1SessionSchema),
      v.description(
        'Session info that includes debug session ID and the first transaction creation timestamp.',
      ),
    ),
  }),
)

export type GoogleCloudApigeeV1ListDebugSessionsResponse = v.InferOutput<
  typeof GoogleCloudApigeeV1ListDebugSessionsResponseSchema
>

export const GoogleCloudApigeeV1ListDeploymentsResponseSchema = v.partial(
  v.object({
    deployments: v.pipe(
      v.array(GoogleCloudApigeeV1DeploymentSchema),
      v.description('List of deployments.'),
    ),
  }),
)

export type GoogleCloudApigeeV1ListDeploymentsResponse = v.InferOutput<
  typeof GoogleCloudApigeeV1ListDeploymentsResponseSchema
>

export const GoogleCloudApigeeV1ListDeveloperAppsResponseSchema = v.partial(
  v.object({
    app: v.pipe(
      v.array(GoogleCloudApigeeV1DeveloperAppSchema),
      v.description('List of developer apps and their credentials.'),
    ),
  }),
)

export type GoogleCloudApigeeV1ListDeveloperAppsResponse = v.InferOutput<
  typeof GoogleCloudApigeeV1ListDeveloperAppsResponseSchema
>

export const GoogleCloudApigeeV1ListDeveloperSubscriptionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      developerSubscriptions: v.pipe(
        v.array(GoogleCloudApigeeV1DeveloperSubscriptionSchema),
        v.description('List of all subscriptions.'),
      ),
      nextStartKey: v.pipe(
        v.string(),
        v.description(
          'Value that can be sent as `startKey` to retrieve the next page of content. If this field is omitted, there are no subsequent pages.',
        ),
      ),
    }),
  ),
  v.description('Response for ListDeveloperSubscriptions.'),
)

export type GoogleCloudApigeeV1ListDeveloperSubscriptionsResponse = v.InferOutput<
  typeof GoogleCloudApigeeV1ListDeveloperSubscriptionsResponseSchema
>

export const GoogleCloudApigeeV1ListEndpointAttachmentsResponseSchema = v.pipe(
  v.partial(
    v.object({
      endpointAttachments: v.pipe(
        v.array(GoogleCloudApigeeV1EndpointAttachmentSchema),
        v.description('Endpoint attachments in the specified organization.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Page token that you can include in an `ListEndpointAttachments` request to retrieve the next page. If omitted, no subsequent pages exist.',
        ),
      ),
    }),
  ),
  v.description('Response for ListEndpointAttachments method.'),
)

export type GoogleCloudApigeeV1ListEndpointAttachmentsResponse = v.InferOutput<
  typeof GoogleCloudApigeeV1ListEndpointAttachmentsResponseSchema
>

export const GoogleCloudApigeeV1ListEnvironmentGroupAttachmentsResponseSchema = v.pipe(
  v.partial(
    v.object({
      environmentGroupAttachments: v.pipe(
        v.array(GoogleCloudApigeeV1EnvironmentGroupAttachmentSchema),
        v.description('EnvironmentGroupAttachments for the specified environment group.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Page token that you can include in a ListEnvironmentGroupAttachments request to retrieve the next page. If omitted, no subsequent pages exist.',
        ),
      ),
    }),
  ),
  v.description('Response for ListEnvironmentGroupAttachments.'),
)

export type GoogleCloudApigeeV1ListEnvironmentGroupAttachmentsResponse = v.InferOutput<
  typeof GoogleCloudApigeeV1ListEnvironmentGroupAttachmentsResponseSchema
>

export const GoogleCloudApigeeV1ListEnvironmentGroupsResponseSchema = v.pipe(
  v.partial(
    v.object({
      environmentGroups: v.pipe(
        v.array(GoogleCloudApigeeV1EnvironmentGroupSchema),
        v.description('EnvironmentGroups in the specified organization.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Page token that you can include in a ListEnvironmentGroups request to retrieve the next page. If omitted, no subsequent pages exist.',
        ),
      ),
    }),
  ),
  v.description('Response for ListEnvironmentGroups.'),
)

export type GoogleCloudApigeeV1ListEnvironmentGroupsResponse = v.InferOutput<
  typeof GoogleCloudApigeeV1ListEnvironmentGroupsResponseSchema
>

export const GoogleCloudApigeeV1ListEnvironmentResourcesResponseSchema = v.pipe(
  v.partial(
    v.object({
      resourceFile: v.pipe(
        v.array(GoogleCloudApigeeV1ResourceFileSchema),
        v.description('List of resources files.'),
      ),
    }),
  ),
  v.description('Response for ListEnvironmentResources'),
)

export type GoogleCloudApigeeV1ListEnvironmentResourcesResponse = v.InferOutput<
  typeof GoogleCloudApigeeV1ListEnvironmentResourcesResponseSchema
>

export const GoogleCloudApigeeV1ListExportsResponseSchema = v.pipe(
  v.partial(
    v.object({
      exports: v.pipe(
        v.array(GoogleCloudApigeeV1ExportSchema),
        v.description('Details of the export jobs.'),
      ),
    }),
  ),
  v.description('The response for ListExports'),
)

export type GoogleCloudApigeeV1ListExportsResponse = v.InferOutput<
  typeof GoogleCloudApigeeV1ListExportsResponseSchema
>

export const GoogleCloudApigeeV1ServiceIssuersMappingSchema = v.partial(
  v.object({
    emailIds: v.pipe(v.array(v.string()), v.description('List of trusted issuer email ids.')),
    service: v.pipe(v.string(), v.description('String indicating the Apigee service name.')),
  }),
)

export type GoogleCloudApigeeV1ServiceIssuersMapping = v.InferOutput<
  typeof GoogleCloudApigeeV1ServiceIssuersMappingSchema
>

export const GoogleCloudApigeeV1ListHybridIssuersResponseSchema = v.partial(
  v.object({
    issuers: v.pipe(
      v.array(GoogleCloudApigeeV1ServiceIssuersMappingSchema),
      v.description('Lists of hybrid services and its trusted issuer email ids.'),
    ),
  }),
)

export type GoogleCloudApigeeV1ListHybridIssuersResponse = v.InferOutput<
  typeof GoogleCloudApigeeV1ListHybridIssuersResponseSchema
>

export const GoogleCloudApigeeV1ListInstanceAttachmentsResponseSchema = v.pipe(
  v.partial(
    v.object({
      attachments: v.pipe(
        v.array(GoogleCloudApigeeV1InstanceAttachmentSchema),
        v.description('Attachments for the instance.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Page token that you can include in a ListInstanceAttachments request to retrieve the next page of content. If omitted, no subsequent pages exist.',
        ),
      ),
    }),
  ),
  v.description('Response for ListInstanceAttachments.'),
)

export type GoogleCloudApigeeV1ListInstanceAttachmentsResponse = v.InferOutput<
  typeof GoogleCloudApigeeV1ListInstanceAttachmentsResponseSchema
>

export const GoogleCloudApigeeV1ListInstancesResponseSchema = v.pipe(
  v.partial(
    v.object({
      instances: v.pipe(
        v.array(GoogleCloudApigeeV1InstanceSchema),
        v.description('Instances in the specified organization.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Page token that you can include in a ListInstance request to retrieve the next page of content. If omitted, no subsequent pages exist.',
        ),
      ),
    }),
  ),
  v.description('Response for ListInstances.'),
)

export type GoogleCloudApigeeV1ListInstancesResponse = v.InferOutput<
  typeof GoogleCloudApigeeV1ListInstancesResponseSchema
>

export const GoogleCloudApigeeV1ListKeyValueEntriesResponseSchema = v.pipe(
  v.partial(
    v.object({
      keyValueEntries: v.pipe(
        v.array(GoogleCloudApigeeV1KeyValueEntrySchema),
        v.description('One or more key value map keys and values.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token that can be sent as `next_page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
    }),
  ),
  v.description(
    'The request structure for listing key value map keys and its corresponding values.',
  ),
)

export type GoogleCloudApigeeV1ListKeyValueEntriesResponse = v.InferOutput<
  typeof GoogleCloudApigeeV1ListKeyValueEntriesResponseSchema
>

export const GoogleCloudApigeeV1NatAddressSchema = v.pipe(
  v.partial(
    v.object({
      ipAddress: v.pipe(
        v.string(),
        v.description('Output only. The static IPV4 address.'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(v.string(), v.description('Required. Resource ID of the NAT address.')),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'CREATING', 'RESERVED', 'ACTIVE', 'DELETING']),
        v.description('Output only. State of the nat address.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Apigee NAT(network address translation) address. A NAT address is a static external IP address used for Internet egress traffic.',
  ),
)

export type GoogleCloudApigeeV1NatAddress = v.InferOutput<
  typeof GoogleCloudApigeeV1NatAddressSchema
>

export const GoogleCloudApigeeV1ListNatAddressesResponseSchema = v.pipe(
  v.partial(
    v.object({
      natAddresses: v.pipe(
        v.array(GoogleCloudApigeeV1NatAddressSchema),
        v.description('List of NAT Addresses for the instance.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Page token that you can include in a ListNatAddresses request to retrieve the next page of content. If omitted, no subsequent pages exist.',
        ),
      ),
    }),
  ),
  v.description('Response for ListNatAddresses.'),
)

export type GoogleCloudApigeeV1ListNatAddressesResponse = v.InferOutput<
  typeof GoogleCloudApigeeV1ListNatAddressesResponseSchema
>

export const GoogleCloudApigeeV1ListOfDevelopersResponseSchema = v.partial(
  v.object({
    developer: v.pipe(
      v.array(GoogleCloudApigeeV1DeveloperSchema),
      v.description('List of developers.'),
    ),
  }),
)

export type GoogleCloudApigeeV1ListOfDevelopersResponse = v.InferOutput<
  typeof GoogleCloudApigeeV1ListOfDevelopersResponseSchema
>

export const GoogleCloudApigeeV1OrganizationProjectMappingSchema = v.partial(
  v.object({
    location: v.pipe(
      v.string(),
      v.description(
        'Output only. The Google Cloud region where control plane data is located. For more information, see https://cloud.google.com/about/locations/.',
      ),
      v.metadata({ readOnly: true }),
    ),
    organization: v.pipe(v.string(), v.description('Name of the Apigee organization.')),
    projectId: v.pipe(
      v.string(),
      v.description('Google Cloud project associated with the Apigee organization'),
    ),
    projectIds: v.pipe(
      v.array(v.string()),
      v.description(
        'DEPRECATED: Use `project_id`. An Apigee Organization is mapped to a single project.',
      ),
    ),
  }),
)

export type GoogleCloudApigeeV1OrganizationProjectMapping = v.InferOutput<
  typeof GoogleCloudApigeeV1OrganizationProjectMappingSchema
>

export const GoogleCloudApigeeV1ListOrganizationsResponseSchema = v.partial(
  v.object({
    organizations: v.pipe(
      v.array(GoogleCloudApigeeV1OrganizationProjectMappingSchema),
      v.description('List of Apigee organizations and associated Google Cloud projects.'),
    ),
  }),
)

export type GoogleCloudApigeeV1ListOrganizationsResponse = v.InferOutput<
  typeof GoogleCloudApigeeV1ListOrganizationsResponseSchema
>

export const GoogleCloudApigeeV1RateRangeSchema = v.pipe(
  v.partial(
    v.object({
      end: v.pipe(
        v.string(),
        v.description(
          'Ending value of the range. Set to 0 or `null` for the last range of values.',
        ),
      ),
      fee: v.pipe(
        GoogleTypeMoneySchema,
        v.description('Fee to charge when total number of API calls falls within this range.'),
      ),
      start: v.pipe(
        v.string(),
        v.description(
          'Starting value of the range. Set to 0 or `null` for the initial range of values.',
        ),
      ),
    }),
  ),
  v.description(
    'API call volume range and the fees charged when the total number of API calls is within the range.',
  ),
)

export type GoogleCloudApigeeV1RateRange = v.InferOutput<typeof GoogleCloudApigeeV1RateRangeSchema>

export const GoogleCloudApigeeV1RevenueShareRangeSchema = v.pipe(
  v.partial(
    v.object({
      end: v.pipe(
        v.string(),
        v.description(
          'Ending value of the range. Set to 0 or `null` for the last range of values.',
        ),
      ),
      sharePercentage: v.pipe(
        v.number(),
        v.description(
          'Percentage of the revenue to be shared with the developer. For example, to share 21 percent of the total revenue with the developer, set this value to 21. Specify a decimal number with a maximum of two digits following the decimal point.',
        ),
      ),
      start: v.pipe(
        v.string(),
        v.description(
          'Starting value of the range. Set to 0 or `null` for the initial range of values.',
        ),
      ),
    }),
  ),
  v.description(
    'API call volume range and the percentage of revenue to share with the developer when the total number of API calls is within the range.',
  ),
)

export type GoogleCloudApigeeV1RevenueShareRange = v.InferOutput<
  typeof GoogleCloudApigeeV1RevenueShareRangeSchema
>

export const GoogleCloudApigeeV1RatePlanSchema = v.pipe(
  v.partial(
    v.object({
      apiproduct: v.pipe(
        v.string(),
        v.description('Name of the API product that the rate plan is associated with.'),
      ),
      billingPeriod: v.pipe(
        v.picklist(['BILLING_PERIOD_UNSPECIFIED', 'WEEKLY', 'MONTHLY']),
        v.description('Frequency at which the customer will be billed.'),
      ),
      consumptionPricingRates: v.pipe(
        v.array(GoogleCloudApigeeV1RateRangeSchema),
        v.description(
          'API call volume ranges and the fees charged when the total number of API calls is within a given range. The method used to calculate the final fee depends on the selected pricing model. For example, if the pricing model is `STAIRSTEP` and the ranges are defined as follows: ``` { "start": 1, "end": 100, "fee": 75 }, { "start": 101, "end": 200, "fee": 100 }, } ``` Then the following fees would be charged based on the total number of API calls (assuming the currency selected is `USD`): * 1 call costs $75 * 50 calls cost $75 * 150 calls cost $100 The number of API calls cannot exceed 200.',
        ),
      ),
      consumptionPricingType: v.pipe(
        v.picklist([
          'CONSUMPTION_PRICING_TYPE_UNSPECIFIED',
          'FIXED_PER_UNIT',
          'BANDED',
          'TIERED',
          'STAIRSTEP',
        ]),
        v.description('Pricing model used for consumption-based charges.'),
      ),
      createdAt: v.pipe(
        v.string(),
        v.description(
          'Output only. Time that the rate plan was created in milliseconds since epoch.',
        ),
        v.metadata({ readOnly: true }),
      ),
      currencyCode: v.pipe(
        v.string(),
        v.description(
          'Currency to be used for billing. Consists of a three-letter code as defined by the [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) standard.',
        ),
      ),
      description: v.pipe(v.string(), v.description('Description of the rate plan.')),
      displayName: v.pipe(v.string(), v.description('Display name of the rate plan.')),
      endTime: v.pipe(
        v.string(),
        v.description(
          'Time when the rate plan will expire in milliseconds since epoch. Set to 0 or `null` to indicate that the rate plan should never expire.',
        ),
      ),
      fixedFeeFrequency: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Frequency at which the fixed fee is charged.'),
      ),
      fixedRecurringFee: v.pipe(
        GoogleTypeMoneySchema,
        v.description(
          'Fixed amount that is charged at a defined interval and billed in advance of use of the API product. The fee will be prorated for the first billing period.',
        ),
      ),
      lastModifiedAt: v.pipe(
        v.string(),
        v.description(
          'Output only. Time the rate plan was last modified in milliseconds since epoch.',
        ),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Output only. Name of the rate plan.'),
        v.metadata({ readOnly: true }),
      ),
      paymentFundingModel: v.pipe(
        v.picklist(['PAYMENT_FUNDING_MODEL_UNSPECIFIED', 'PREPAID', 'POSTPAID']),
        v.description(
          'DEPRECATED: This field is no longer supported and will eventually be removed when Apigee Hybrid 1.5/1.6 is no longer supported. Instead, use the `billingType` field inside `DeveloperMonetizationConfig` resource. Flag that specifies the billing account type, prepaid or postpaid.',
        ),
      ),
      revenueShareRates: v.pipe(
        v.array(GoogleCloudApigeeV1RevenueShareRangeSchema),
        v.description('Details of the revenue sharing model.'),
      ),
      revenueShareType: v.pipe(
        v.picklist(['REVENUE_SHARE_TYPE_UNSPECIFIED', 'FIXED', 'VOLUME_BANDED']),
        v.description('Method used to calculate the revenue that is shared with developers.'),
      ),
      setupFee: v.pipe(
        GoogleTypeMoneySchema,
        v.description('Initial, one-time fee paid when purchasing the API product.'),
      ),
      startTime: v.pipe(
        v.string(),
        v.description('Time when the rate plan becomes active in milliseconds since epoch.'),
      ),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'DRAFT', 'PUBLISHED']),
        v.description('Current state of the rate plan (draft or published).'),
      ),
    }),
  ),
  v.description('Rate plan details.'),
)

export type GoogleCloudApigeeV1RatePlan = v.InferOutput<typeof GoogleCloudApigeeV1RatePlanSchema>

export const GoogleCloudApigeeV1ListRatePlansResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextStartKey: v.pipe(
        v.string(),
        v.description(
          'Value that can be sent as `startKey` to retrieve the next page of content. If this field is omitted, there are no subsequent pages.',
        ),
      ),
      ratePlans: v.pipe(
        v.array(GoogleCloudApigeeV1RatePlanSchema),
        v.description('List of rate plans in an organization.'),
      ),
    }),
  ),
  v.description('Response for ListRatePlans.'),
)

export type GoogleCloudApigeeV1ListRatePlansResponse = v.InferOutput<
  typeof GoogleCloudApigeeV1ListRatePlansResponseSchema
>

export const GoogleCloudApigeeV1SecurityIncidentSchema = v.pipe(
  v.partial(
    v.object({
      detectionTypes: v.pipe(
        v.array(v.string()),
        v.description(
          'Output only. Detection types which are part of the incident. Examples: Flooder, OAuth Abuser, Static Content Scraper, Anomaly Detection.',
        ),
        v.metadata({ readOnly: true }),
      ),
      displayName: v.pipe(v.string(), v.description('Display name of the security incident.')),
      firstDetectedTime: v.pipe(
        v.string(),
        v.description(
          'Output only. The time when events associated with the incident were first detected.',
        ),
        v.metadata({ readOnly: true }),
      ),
      lastDetectedTime: v.pipe(
        v.string(),
        v.description(
          'Output only. The time when events associated with the incident were last detected.',
        ),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Immutable. Name of the security incident resource. Format: organizations/{org}/environments/{environment}/securityIncidents/{incident} Example: organizations/apigee-org/environments/dev/securityIncidents/1234-5678-9101-1111',
        ),
      ),
      riskLevel: v.pipe(
        v.picklist(['RISK_LEVEL_UNSPECIFIED', 'LOW', 'MODERATE', 'SEVERE']),
        v.description('Output only. Risk level of the incident.'),
        v.metadata({ readOnly: true }),
      ),
      trafficCount: v.pipe(
        v.string(),
        v.description('Total traffic detected as part of the incident.'),
      ),
    }),
  ),
  v.description('Represents an SecurityIncident resource.'),
)

export type GoogleCloudApigeeV1SecurityIncident = v.InferOutput<
  typeof GoogleCloudApigeeV1SecurityIncidentSchema
>

export const GoogleCloudApigeeV1ListSecurityIncidentsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token that can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
      securityIncidents: v.pipe(
        v.array(GoogleCloudApigeeV1SecurityIncidentSchema),
        v.description('List of security incidents in the organization'),
      ),
    }),
  ),
  v.description('Response for ListSecurityIncidents.'),
)

export type GoogleCloudApigeeV1ListSecurityIncidentsResponse = v.InferOutput<
  typeof GoogleCloudApigeeV1ListSecurityIncidentsResponseSchema
>

export const GoogleCloudApigeeV1SecurityProfileEnvironmentSchema = v.pipe(
  v.partial(
    v.object({
      attachTime: v.pipe(
        v.string(),
        v.description(
          'Output only. Time at which environment was attached to the security profile.',
        ),
        v.metadata({ readOnly: true }),
      ),
      environment: v.pipe(
        v.string(),
        v.description('Output only. Name of the environment.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Environment information of attached environments. Scoring an environment is enabled only if it is attached to a security profile.',
  ),
)

export type GoogleCloudApigeeV1SecurityProfileEnvironment = v.InferOutput<
  typeof GoogleCloudApigeeV1SecurityProfileEnvironmentSchema
>

export const GoogleCloudApigeeV1SecurityProfileScoringConfigSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(v.string(), v.description('Description of the config.')),
      scorePath: v.pipe(
        v.string(),
        v.description('Path of the component config used for scoring.'),
      ),
      title: v.pipe(v.string(), v.description('Title of the config.')),
    }),
  ),
  v.description('Security configurations to manage scoring.'),
)

export type GoogleCloudApigeeV1SecurityProfileScoringConfig = v.InferOutput<
  typeof GoogleCloudApigeeV1SecurityProfileScoringConfigSchema
>

export const GoogleCloudApigeeV1SecurityProfileSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(v.string(), v.description('Display name of the security profile.')),
      environments: v.pipe(
        v.array(GoogleCloudApigeeV1SecurityProfileEnvironmentSchema),
        v.description('List of environments attached to security profile.'),
      ),
      maxScore: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Output only. Maximum security score that can be generated by this profile.'),
        v.metadata({ readOnly: true }),
      ),
      minScore: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Output only. Minimum security score that can be generated by this profile.'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Immutable. Name of the security profile resource. Format: organizations/{org}/securityProfiles/{profile}',
        ),
      ),
      revisionCreateTime: v.pipe(
        v.string(),
        v.description('Output only. The time when revision was created.'),
        v.metadata({ readOnly: true }),
      ),
      revisionId: v.pipe(
        v.string(),
        v.description('Output only. Revision ID of the security profile.'),
        v.metadata({ readOnly: true }),
      ),
      revisionPublishTime: v.pipe(
        v.string(),
        v.description(
          'Output only. The time when revision was published. Once published, the security profile revision cannot be updated further and can be attached to environments.',
        ),
        v.metadata({ readOnly: true }),
      ),
      revisionUpdateTime: v.pipe(
        v.string(),
        v.description('Output only. The time when revision was updated.'),
        v.metadata({ readOnly: true }),
      ),
      scoringConfigs: v.pipe(
        v.array(GoogleCloudApigeeV1SecurityProfileScoringConfigSchema),
        v.description('List of profile scoring configs in this revision.'),
      ),
    }),
  ),
  v.description('Represents a SecurityProfile resource.'),
)

export type GoogleCloudApigeeV1SecurityProfile = v.InferOutput<
  typeof GoogleCloudApigeeV1SecurityProfileSchema
>

export const GoogleCloudApigeeV1ListSecurityProfileRevisionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token that can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
      securityProfiles: v.pipe(
        v.array(GoogleCloudApigeeV1SecurityProfileSchema),
        v.description(
          'List of security profile revisions. The revisions may be attached or unattached to any environment.',
        ),
      ),
    }),
  ),
  v.description('Response for ListSecurityProfileRevisions.'),
)

export type GoogleCloudApigeeV1ListSecurityProfileRevisionsResponse = v.InferOutput<
  typeof GoogleCloudApigeeV1ListSecurityProfileRevisionsResponseSchema
>

export const GoogleCloudApigeeV1ListSecurityProfilesResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token that can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
      securityProfiles: v.pipe(
        v.array(GoogleCloudApigeeV1SecurityProfileSchema),
        v.description(
          'List of security profiles in the organization. The profiles may be attached or unattached to any environment. This will return latest revision of each profile.',
        ),
      ),
    }),
  ),
  v.description('Response for ListSecurityProfiles.'),
)

export type GoogleCloudApigeeV1ListSecurityProfilesResponse = v.InferOutput<
  typeof GoogleCloudApigeeV1ListSecurityProfilesResponseSchema
>

export const GoogleCloudApigeeV1SecurityReportMetadataSchema = v.pipe(
  v.partial(
    v.object({
      dimensions: v.pipe(v.array(v.string()), v.description('Dimensions of the SecurityReport.')),
      endTimestamp: v.pipe(v.string(), v.description('End timestamp of the query range.')),
      metrics: v.pipe(
        v.array(v.string()),
        v.description(
          'Metrics of the SecurityReport. Example: ["name:bot_count,func:sum,alias:sum_bot_count"]',
        ),
      ),
      mimeType: v.pipe(v.string(), v.description('MIME type / Output format.')),
      startTimestamp: v.pipe(v.string(), v.description('Start timestamp of the query range.')),
      timeUnit: v.pipe(
        v.string(),
        v.description('Query GroupBy time unit. Example: "seconds", "minute", "hour"'),
      ),
    }),
  ),
  v.description('Metadata for the security report.'),
)

export type GoogleCloudApigeeV1SecurityReportMetadata = v.InferOutput<
  typeof GoogleCloudApigeeV1SecurityReportMetadataSchema
>

export const GoogleCloudApigeeV1SecurityReportResultMetadataSchema = v.pipe(
  v.partial(
    v.object({
      expires: v.pipe(
        v.string(),
        v.description(
          'Output only. Expire_time is set to 7 days after report creation. Query result will be unaccessable after this time. Example: "2021-05-04T13:38:52-07:00"',
        ),
        v.metadata({ readOnly: true }),
      ),
      self: v.pipe(
        v.string(),
        v.description(
          'Self link of the query results. Example: `/organizations/myorg/environments/myenv/securityReports/9cfc0d85-0f30-46d6-ae6f-318d0cb961bd/result` or following format if query is running at host level: `/organizations/myorg/hostSecurityReports/9cfc0d85-0f30-46d6-ae6f-318d0cb961bd/result`',
        ),
      ),
    }),
  ),
  v.description('Contains informations about the security report results.'),
)

export type GoogleCloudApigeeV1SecurityReportResultMetadata = v.InferOutput<
  typeof GoogleCloudApigeeV1SecurityReportResultMetadataSchema
>

export const GoogleCloudApigeeV1SecurityReportSchema = v.pipe(
  v.partial(
    v.object({
      created: v.pipe(v.string(), v.description('Creation time of the query.')),
      displayName: v.pipe(v.string(), v.description('Display Name specified by the user.')),
      envgroupHostname: v.pipe(
        v.string(),
        v.description('Hostname is available only when query is executed at host level.'),
      ),
      error: v.pipe(v.string(), v.description('Error is set when query fails.')),
      executionTime: v.pipe(
        v.string(),
        v.description('ExecutionTime is available only after the query is completed.'),
      ),
      queryParams: v.pipe(
        GoogleCloudApigeeV1SecurityReportMetadataSchema,
        v.description('Contains information like metrics, dimenstions etc of the Security Report.'),
      ),
      reportDefinitionId: v.pipe(v.string(), v.description('Report Definition ID.')),
      result: v.pipe(
        GoogleCloudApigeeV1SecurityReportResultMetadataSchema,
        v.description('Result is available only after the query is completed.'),
      ),
      resultFileSize: v.pipe(
        v.string(),
        v.description('ResultFileSize is available only after the query is completed.'),
      ),
      resultRows: v.pipe(
        v.string(),
        v.description('ResultRows is available only after the query is completed.'),
      ),
      self: v.pipe(
        v.string(),
        v.description(
          'Self link of the query. Example: `/organizations/myorg/environments/myenv/securityReports/9cfc0d85-0f30-46d6-ae6f-318d0cb961bd` or following format if query is running at host level: `/organizations/myorg/hostSecurityReports/9cfc0d85-0f30-46d6-ae6f-318d0cb961bd`',
        ),
      ),
      state: v.pipe(
        v.string(),
        v.description(
          'Query state could be "enqueued", "running", "completed", "expired" and "failed".',
        ),
      ),
      updated: v.pipe(
        v.string(),
        v.description('Output only. Last updated timestamp for the query.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('SecurityReport saves all the information about the created security report.'),
)

export type GoogleCloudApigeeV1SecurityReport = v.InferOutput<
  typeof GoogleCloudApigeeV1SecurityReportSchema
>

export const GoogleCloudApigeeV1ListSecurityReportsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'If the number of security reports exceeded the page size requested, the token can be used to fetch the next page in a subsequent call. If the response is the last page and there are no more reports to return this field is left empty.',
        ),
      ),
      securityReports: v.pipe(
        v.array(GoogleCloudApigeeV1SecurityReportSchema),
        v.description('The security reports belong to requested resource name.'),
      ),
    }),
  ),
  v.description('The response for SecurityReports.'),
)

export type GoogleCloudApigeeV1ListSecurityReportsResponse = v.InferOutput<
  typeof GoogleCloudApigeeV1ListSecurityReportsResponseSchema
>

export const GoogleCloudApigeeV1SharedFlowSchema = v.pipe(
  v.partial(
    v.object({
      latestRevisionId: v.pipe(
        v.string(),
        v.description('The id of the most recently created revision for this shared flow.'),
      ),
      metaData: v.pipe(
        GoogleCloudApigeeV1EntityMetadataSchema,
        v.description('Metadata describing the shared flow.'),
      ),
      name: v.pipe(v.string(), v.description('The ID of the shared flow.')),
      revision: v.pipe(
        v.array(v.string()),
        v.description('A list of revisions of this shared flow.'),
      ),
    }),
  ),
  v.description('The metadata describing a shared flow'),
)

export type GoogleCloudApigeeV1SharedFlow = v.InferOutput<
  typeof GoogleCloudApigeeV1SharedFlowSchema
>

export const GoogleCloudApigeeV1ListSharedFlowsResponseSchema = v.pipe(
  v.partial(v.object({ sharedFlows: v.array(GoogleCloudApigeeV1SharedFlowSchema) })),
  v.description(
    'To change this message, in the same CL add a change log in go/changing-api-proto-breaks-ui',
  ),
)

export type GoogleCloudApigeeV1ListSharedFlowsResponse = v.InferOutput<
  typeof GoogleCloudApigeeV1ListSharedFlowsResponseSchema
>

export const GoogleCloudApigeeV1TraceSamplingConfigSchema = v.pipe(
  v.partial(
    v.object({
      sampler: v.pipe(
        v.picklist(['SAMPLER_UNSPECIFIED', 'OFF', 'PROBABILITY']),
        v.description('Sampler of distributed tracing. OFF is the default value.'),
      ),
      samplingRate: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description(
          'Field sampling rate. This value is only applicable when using the PROBABILITY sampler. The supported values are > 0 and <= 0.5.',
        ),
      ),
    }),
  ),
  v.description(
    'TraceSamplingConfig represents the detail settings of distributed tracing. Only the fields that are defined in the distributed trace configuration can be overridden using the distribute trace configuration override APIs.',
  ),
)

export type GoogleCloudApigeeV1TraceSamplingConfig = v.InferOutput<
  typeof GoogleCloudApigeeV1TraceSamplingConfigSchema
>

export const GoogleCloudApigeeV1TraceConfigOverrideSchema = v.pipe(
  v.partial(
    v.object({
      apiProxy: v.pipe(
        v.string(),
        v.description('ID of the API proxy that will have its trace configuration overridden.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'ID of the trace configuration override specified as a system-generated UUID.',
        ),
      ),
      samplingConfig: v.pipe(
        GoogleCloudApigeeV1TraceSamplingConfigSchema,
        v.description('Trace configuration to override.'),
      ),
    }),
  ),
  v.description('A representation of a configuration override.'),
)

export type GoogleCloudApigeeV1TraceConfigOverride = v.InferOutput<
  typeof GoogleCloudApigeeV1TraceConfigOverrideSchema
>

export const GoogleCloudApigeeV1ListTraceConfigOverridesResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token value that can be passed as `page_token` to retrieve the next page of content.',
        ),
      ),
      traceConfigOverrides: v.pipe(
        v.array(GoogleCloudApigeeV1TraceConfigOverrideSchema),
        v.description('List all trace configuration overrides in an environment.'),
      ),
    }),
  ),
  v.description('Response for ListTraceConfigOverrides.'),
)

export type GoogleCloudApigeeV1ListTraceConfigOverridesResponse = v.InferOutput<
  typeof GoogleCloudApigeeV1ListTraceConfigOverridesResponseSchema
>

export const GoogleCloudApigeeV1MetadataSchema = v.pipe(
  v.partial(
    v.object({
      errors: v.pipe(v.array(v.string()), v.description('List of error messages as strings.')),
      notices: v.pipe(
        v.array(v.string()),
        v.description(
          'List of additional information such as data source, if result was truncated. For example: ``` "notices": [ "Source:Postgres", "PG Host:uappg0rw.e2e.apigeeks.net", "query served by:4b64601e-40de-4eb1-bfb9-eeee7ac929ed", "Table used: edge.api.uapgroup2.agg_api" ]```',
        ),
      ),
    }),
  ),
  v.description('Encapsulates additional information about query execution.'),
)

export type GoogleCloudApigeeV1Metadata = v.InferOutput<typeof GoogleCloudApigeeV1MetadataSchema>

export const GoogleCloudApigeeV1MetricAggregationSchema = v.pipe(
  v.partial(
    v.object({
      aggregation: v.pipe(
        v.picklist([
          'AGGREGATION_FUNCTION_UNSPECIFIED',
          'AVG',
          'SUM',
          'MIN',
          'MAX',
          'COUNT_DISTINCT',
        ]),
        v.description('Aggregation function associated with the metric.'),
      ),
      name: v.pipe(v.string(), v.description('Name of the metric')),
      order: v.pipe(
        v.picklist(['ORDER_UNSPECIFIED', 'ASCENDING', 'DESCENDING']),
        v.description(
          'Ordering for this aggregation in the result. For time series this is ignored since the ordering of points depends only on the timestamp, not the values.',
        ),
      ),
    }),
  ),
  v.description('The optionally aggregated metric to query with its ordering.'),
)

export type GoogleCloudApigeeV1MetricAggregation = v.InferOutput<
  typeof GoogleCloudApigeeV1MetricAggregationSchema
>

export const GoogleCloudApigeeV1OperationMetadataProgressSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(v.string(), v.description("Description of the operation's progress.")),
      details: v.pipe(
        v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
        v.description('The additional details of the progress.'),
      ),
      percentDone: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The percentage of the operation progress.'),
      ),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'NOT_STARTED', 'IN_PROGRESS', 'FINISHED']),
        v.description('State of the operation.'),
      ),
    }),
  ),
  v.description('Information about operation progress.'),
)

export type GoogleCloudApigeeV1OperationMetadataProgress = v.InferOutput<
  typeof GoogleCloudApigeeV1OperationMetadataProgressSchema
>

export const GoogleCloudApigeeV1OperationMetadataSchema = v.pipe(
  v.partial(
    v.object({
      operationType: v.picklist(['OPERATION_TYPE_UNSPECIFIED', 'INSERT', 'DELETE', 'UPDATE']),
      progress: v.pipe(
        GoogleCloudApigeeV1OperationMetadataProgressSchema,
        v.description('Progress of the operation.'),
      ),
      state: v.picklist(['STATE_UNSPECIFIED', 'NOT_STARTED', 'IN_PROGRESS', 'FINISHED']),
      targetResourceName: v.pipe(
        v.string(),
        v.description('Name of the resource for which the operation is operating on.'),
      ),
      warnings: v.pipe(
        v.array(v.string()),
        v.description('Warnings encountered while executing the operation.'),
      ),
    }),
  ),
  v.description('Metadata describing an Operation.'),
)

export type GoogleCloudApigeeV1OperationMetadata = v.InferOutput<
  typeof GoogleCloudApigeeV1OperationMetadataSchema
>

export const GoogleCloudApigeeV1OptimizedStatsNodeSchema = v.pipe(
  v.partial(v.object({ data: v.array(v.any()) })),
  v.description(
    'Encapsulates a data node as represented below: ``` { "identifier": { "names": [ "apiproxy" ], "values": [ "sirjee" ] }, "metric": [ { "env": "prod", "name": "sum(message_count)", "values": [ 36.0 ] } ] }``` or ``` { "env": "prod", "name": "sum(message_count)", "values": [ 36.0 ] }``` Depending on whether a dimension is present in the query or not the data node type can be a simple metric value or dimension identifier with list of metrics.',
  ),
)

export type GoogleCloudApigeeV1OptimizedStatsNode = v.InferOutput<
  typeof GoogleCloudApigeeV1OptimizedStatsNodeSchema
>

export const GoogleCloudApigeeV1OptimizedStatsResponseSchema = v.pipe(
  v.partial(
    v.object({
      TimeUnit: v.pipe(
        v.array(v.string()),
        v.description('List of time unit values. Time unit refers to an epoch timestamp value.'),
      ),
      metaData: v.pipe(
        GoogleCloudApigeeV1MetadataSchema,
        v.description('Metadata information about the query executed.'),
      ),
      resultTruncated: v.pipe(
        v.boolean(),
        v.description(
          'Boolean flag that indicates whether the results were truncated based on the limit parameter.',
        ),
      ),
      stats: v.pipe(GoogleCloudApigeeV1OptimizedStatsNodeSchema, v.description('`stats` results.')),
    }),
  ),
  v.description('Encapsulates a response format for JavaScript Optimized Scenario.'),
)

export type GoogleCloudApigeeV1OptimizedStatsResponse = v.InferOutput<
  typeof GoogleCloudApigeeV1OptimizedStatsResponseSchema
>

export const GoogleCloudApigeeV1OptimizedStatsSchema = v.partial(
  v.object({
    Response: v.pipe(
      GoogleCloudApigeeV1OptimizedStatsResponseSchema,
      v.description(
        'Wraps the `stats` response for JavaScript Optimized Scenario with a response key. For example: ```{ "Response": { "TimeUnit": [], "metaData": { "errors": [], "notices": [ "Source:Postgres", "Table used: edge.api.aaxgroup001.agg_api", "PG Host:ruappg08-ro.production.apigeeks.net", "query served by:80c4ebca-6a10-4a2e-8faf-c60c1ee306ca" ] }, "resultTruncated": false, "stats": { "data": [ { "identifier": { "names": [ "apiproxy" ], "values": [ "sirjee" ] }, "metric": [ { "env": "prod", "name": "sum(message_count)", "values": [ 36.0 ] }, { "env": "prod", "name": "sum(is_error)", "values": [ 36.0 ] } ] } ] } } }```',
      ),
    ),
  }),
)

export type GoogleCloudApigeeV1OptimizedStats = v.InferOutput<
  typeof GoogleCloudApigeeV1OptimizedStatsSchema
>

export const GoogleCloudApigeeV1OrganizationSchema = v.partial(
  v.object({
    addonsConfig: v.pipe(
      GoogleCloudApigeeV1AddonsConfigSchema,
      v.description('Addon configurations of the Apigee organization.'),
    ),
    analyticsRegion: v.pipe(
      v.string(),
      v.description(
        'Required. DEPRECATED: This field will be deprecated once Apigee supports DRZ. Primary Google Cloud region for analytics data storage. For valid values, see [Create an Apigee organization](https://cloud.google.com/apigee/docs/api-platform/get-started/create-org).',
      ),
    ),
    apiConsumerDataEncryptionKeyName: v.pipe(
      v.string(),
      v.description(
        'Cloud KMS key name used for encrypting API consumer data. Required for US/EU regions when [BillingType](#BillingType) is `SUBSCRIPTION`. When [BillingType](#BillingType) is `EVALUATION` or the region is not US/EU, a Google-Managed encryption key will be used. Format: `projects/*/locations/*/keyRings/*/cryptoKeys/*`',
      ),
    ),
    apiConsumerDataLocation: v.pipe(
      v.string(),
      v.description(
        'This field is needed only for customers with control plane in US or EU. Apigee stores some control plane data only in single region. This field determines which single region Apigee should use. For example: "us-west1" when control plane is in US or "europe-west2" when control plane is in EU.',
      ),
    ),
    apigeeProjectId: v.pipe(
      v.string(),
      v.description(
        'Output only. Apigee Project ID associated with the organization. Use this project to allowlist Apigee in the Service Attachment when using private service connect with Apigee.',
      ),
      v.metadata({ readOnly: true }),
    ),
    attributes: v.pipe(v.array(v.string()), v.description('Not used by Apigee.')),
    authorizedNetwork: v.pipe(
      v.string(),
      v.description(
        'Compute Engine network used for Service Networking to be peered with Apigee runtime instances. See [Getting started with the Service Networking API](https://cloud.google.com/service-infrastructure/docs/service-networking/getting-started). Valid only when [RuntimeType](#RuntimeType) is set to `CLOUD`. The value must be set before the creation of a runtime instance and can be updated only when there are no runtime instances. For example: `default`. Apigee also supports shared VPC (that is, the host network project is not the same as the one that is peering with Apigee). See [Shared VPC overview](https://cloud.google.com/vpc/docs/shared-vpc). To use a shared VPC network, use the following format: `projects/{host-project-id}/{region}/networks/{network-name}`. For example: `projects/my-sharedvpc-host/global/networks/mynetwork` **Note:** Not supported for Apigee hybrid.',
      ),
    ),
    billingType: v.pipe(
      v.picklist(['BILLING_TYPE_UNSPECIFIED', 'SUBSCRIPTION', 'EVALUATION', 'PAYG']),
      v.description(
        'Billing type of the Apigee organization. See [Apigee pricing](https://cloud.google.com/apigee/pricing).',
      ),
    ),
    caCertificate: v.pipe(
      v.string(),
      v.description(
        'Output only. Base64-encoded public certificate for the root CA of the Apigee organization. Valid only when [RuntimeType](#RuntimeType) is `CLOUD`.',
      ),
      v.metadata({ readOnly: true }),
    ),
    controlPlaneEncryptionKeyName: v.pipe(
      v.string(),
      v.description(
        'Cloud KMS key name used for encrypting control plane data that is stored in a multi region. Required when [BillingType](#BillingType) is `SUBSCRIPTION`. When [BillingType](#BillingType) is `EVALUATION`, a Google-Managed encryption key will be used. Format: `projects/*/locations/*/keyRings/*/cryptoKeys/*`',
      ),
    ),
    createdAt: v.pipe(
      v.string(),
      v.description(
        'Output only. Time that the Apigee organization was created in milliseconds since epoch.',
      ),
      v.metadata({ readOnly: true }),
    ),
    customerName: v.pipe(v.string(), v.description('Not used by Apigee.')),
    description: v.pipe(v.string(), v.description('Description of the Apigee organization.')),
    displayName: v.pipe(
      v.string(),
      v.description(
        'Display name for the Apigee organization. Unused, but reserved for future use.',
      ),
    ),
    environments: v.pipe(
      v.array(v.string()),
      v.description('Output only. List of environments in the Apigee organization.'),
      v.metadata({ readOnly: true }),
    ),
    expiresAt: v.pipe(
      v.string(),
      v.description('Output only. Time that the Apigee organization is scheduled for deletion.'),
      v.metadata({ readOnly: true }),
    ),
    lastModifiedAt: v.pipe(
      v.string(),
      v.description(
        'Output only. Time that the Apigee organization was last modified in milliseconds since epoch.',
      ),
      v.metadata({ readOnly: true }),
    ),
    name: v.pipe(
      v.string(),
      v.description('Output only. Name of the Apigee organization.'),
      v.metadata({ readOnly: true }),
    ),
    portalDisabled: v.pipe(v.boolean(), v.description('Configuration for the Portals settings.')),
    projectId: v.pipe(
      v.string(),
      v.description('Output only. Project ID associated with the Apigee organization.'),
      v.metadata({ readOnly: true }),
    ),
    properties: v.pipe(
      GoogleCloudApigeeV1PropertiesSchema,
      v.description('Properties defined in the Apigee organization profile.'),
    ),
    runtimeDatabaseEncryptionKeyName: v.pipe(
      v.string(),
      v.description(
        'Cloud KMS key name used for encrypting the data that is stored and replicated across runtime instances. Update is not allowed after the organization is created. Required when [RuntimeType](#RuntimeType) is `CLOUD`. If not specified when [RuntimeType](#RuntimeType) is `TRIAL`, a Google-Managed encryption key will be used. For example: "projects/foo/locations/us/keyRings/bar/cryptoKeys/baz". **Note:** Not supported for Apigee hybrid.',
      ),
    ),
    runtimeType: v.pipe(
      v.picklist(['RUNTIME_TYPE_UNSPECIFIED', 'CLOUD', 'HYBRID']),
      v.description(
        'Required. Runtime type of the Apigee organization based on the Apigee subscription purchased.',
      ),
    ),
    state: v.pipe(
      v.picklist(['STATE_UNSPECIFIED', 'CREATING', 'ACTIVE', 'DELETING', 'UPDATING']),
      v.description(
        'Output only. State of the organization. Values other than ACTIVE means the resource is not ready to use.',
      ),
      v.metadata({ readOnly: true }),
    ),
    subscriptionType: v.pipe(
      v.picklist(['SUBSCRIPTION_TYPE_UNSPECIFIED', 'PAID', 'TRIAL']),
      v.description(
        'Output only. DEPRECATED: This will eventually be replaced by BillingType. Subscription type of the Apigee organization. Valid values include trial (free, limited, and for evaluation purposes only) or paid (full subscription has been purchased). See [Apigee pricing](https://cloud.google.com/apigee/pricing/).',
      ),
      v.metadata({ readOnly: true }),
    ),
    type: v.pipe(
      v.picklist(['TYPE_UNSPECIFIED', 'TYPE_TRIAL', 'TYPE_PAID', 'TYPE_INTERNAL']),
      v.description('Not used by Apigee.'),
    ),
  }),
)

export type GoogleCloudApigeeV1Organization = v.InferOutput<
  typeof GoogleCloudApigeeV1OrganizationSchema
>

export const GoogleCloudApigeeV1ProvisionOrganizationRequestSchema = v.pipe(
  v.partial(
    v.object({
      analyticsRegion: v.pipe(
        v.string(),
        v.description(
          'Primary Cloud Platform region for analytics data storage. For valid values, see [Create an organization](https://cloud.google.com/apigee/docs/hybrid/latest/precog-provision). Defaults to `us-west1`.',
        ),
      ),
      authorizedNetwork: v.pipe(
        v.string(),
        v.description(
          'Compute Engine network used for Service Networking to be peered with Apigee runtime instances. See [Getting started with the Service Networking API](https://cloud.google.com/service-infrastructure/docs/service-networking/getting-started). Apigee also supports shared VPC (that is, the host network project is not the same as the one that is peering with Apigee). See [Shared VPC overview](https://cloud.google.com/vpc/docs/shared-vpc). To use a shared VPC network, use the following format: `projects/{host-project-id}/{region}/networks/{network-name}`. For example: `projects/my-sharedvpc-host/global/networks/mynetwork`',
        ),
      ),
      runtimeLocation: v.pipe(
        v.string(),
        v.description(
          'Cloud Platform location for the runtime instance. Defaults to zone `us-west1-a`. If a region is provided, `EVAL` organizations will use the region for automatically selecting a zone for the runtime instance.',
        ),
      ),
    }),
  ),
  v.description('Request for ProvisionOrganization.'),
)

export type GoogleCloudApigeeV1ProvisionOrganizationRequest = v.InferOutput<
  typeof GoogleCloudApigeeV1ProvisionOrganizationRequestSchema
>

export const GoogleCloudApigeeV1QueryMetricSchema = v.pipe(
  v.partial(
    v.object({
      alias: v.pipe(
        v.string(),
        v.description(
          'Alias for the metric. Alias will be used to replace metric name in query results.',
        ),
      ),
      function: v.pipe(v.string(), v.description('Aggregation function: avg, min, max, or sum.')),
      name: v.pipe(v.string(), v.description('Required. Metric name.')),
      operator: v.pipe(v.string(), v.description('One of `+`, `-`, `/`, `%`, `*`.')),
      value: v.pipe(
        v.string(),
        v.description('Operand value should be provided when operator is set.'),
      ),
    }),
  ),
  v.description(
    'More info about Metric: https://docs.apigee.com/api-platform/analytics/analytics-reference#metrics',
  ),
)

export type GoogleCloudApigeeV1QueryMetric = v.InferOutput<
  typeof GoogleCloudApigeeV1QueryMetricSchema
>

export const GoogleCloudApigeeV1QuerySchema = v.partial(
  v.object({
    csvDelimiter: v.pipe(
      v.string(),
      v.description(
        'Delimiter used in the CSV file, if `outputFormat` is set to `csv`. Defaults to the `,` (comma) character. Supported delimiter characters include comma (`,`), pipe (`|`), and tab (`\\t`).',
      ),
    ),
    dimensions: v.pipe(
      v.array(v.string()),
      v.description(
        'A list of dimensions. https://docs.apigee.com/api-platform/analytics/analytics-reference#dimensions',
      ),
    ),
    envgroupHostname: v.pipe(
      v.string(),
      v.description(
        'Hostname needs to be specified if query intends to run at host level. This field is only allowed when query is submitted by CreateHostAsyncQuery where analytics data will be grouped by organization and hostname.',
      ),
    ),
    filter: v.pipe(
      v.string(),
      v.description(
        'Boolean expression that can be used to filter data. Filter expressions can be combined using AND/OR terms and should be fully parenthesized to avoid ambiguity. See Analytics metrics, dimensions, and filters reference https://docs.apigee.com/api-platform/analytics/analytics-reference for more information on the fields available to filter on. For more information on the tokens that you use to build filter expressions, see Filter expression syntax. https://docs.apigee.com/api-platform/analytics/asynch-reports-api#filter-expression-syntax',
      ),
    ),
    groupByTimeUnit: v.pipe(
      v.string(),
      v.description(
        'Time unit used to group the result set. Valid values include: second, minute, hour, day, week, or month. If a query includes groupByTimeUnit, then the result is an aggregation based on the specified time unit and the resultant timestamp does not include milliseconds precision. If a query omits groupByTimeUnit, then the resultant timestamp includes milliseconds precision.',
      ),
    ),
    limit: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Maximum number of rows that can be returned in the result.'),
    ),
    metrics: v.pipe(
      v.array(GoogleCloudApigeeV1QueryMetricSchema),
      v.description('A list of Metrics.'),
    ),
    name: v.pipe(v.string(), v.description('Asynchronous Query Name.')),
    outputFormat: v.pipe(
      v.string(),
      v.description(
        'Valid values include: `csv` or `json`. Defaults to `json`. Note: Configure the delimiter for CSV output using the csvDelimiter property.',
      ),
    ),
    reportDefinitionId: v.pipe(v.string(), v.description('Asynchronous Report ID.')),
    timeRange: v.pipe(
      v.any(),
      v.description(
        'Required. Time range for the query. Can use the following predefined strings to specify the time range: `last60minutes` `last24hours` `last7days` Or, specify the timeRange as a structure describing start and end timestamps in the ISO format: yyyy-mm-ddThh:mm:ssZ. Example: "timeRange": { "start": "2018-07-29T00:13:00Z", "end": "2018-08-01T00:18:00Z" }',
      ),
    ),
  }),
)

export type GoogleCloudApigeeV1Query = v.InferOutput<typeof GoogleCloudApigeeV1QuerySchema>

export const GoogleCloudApigeeV1QueryTabularStatsRequestSchema = v.pipe(
  v.partial(
    v.object({
      dimensions: v.pipe(
        v.array(v.string()),
        v.description('Required. List of dimension names to group the aggregations by.'),
      ),
      filter: v.pipe(
        v.string(),
        v.description(
          "Filter further on specific dimension values. Follows the same grammar as custom report's filter expressions. Example, apiproxy eq 'foobar'. https://cloud.google.com/apigee/docs/api-platform/analytics/analytics-reference#filters",
        ),
      ),
      metrics: v.pipe(
        v.array(GoogleCloudApigeeV1MetricAggregationSchema),
        v.description('Required. List of metrics and their aggregations.'),
      ),
      pageSize: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Page size represents the number of rows.'),
      ),
      pageToken: v.pipe(v.string(), v.description('Identifies a sequence of rows.')),
      timeRange: v.pipe(GoogleTypeIntervalSchema, v.description('Time range for the stats.')),
    }),
  ),
  v.description(
    'Request payload representing the query to be run for fetching security statistics as rows.',
  ),
)

export type GoogleCloudApigeeV1QueryTabularStatsRequest = v.InferOutput<
  typeof GoogleCloudApigeeV1QueryTabularStatsRequestSchema
>

export const GoogleCloudApigeeV1QueryTabularStatsResponseSchema = v.pipe(
  v.partial(
    v.object({
      columns: v.pipe(
        v.array(v.string()),
        v.description(
          'Column names corresponding to the same order as the inner values in the stats field.',
        ),
      ),
      nextPageToken: v.pipe(v.string(), v.description('Next page token.')),
      values: v.pipe(
        v.array(v.array(v.any())),
        v.description('Resultant rows from the executed query.'),
      ),
    }),
  ),
  v.description(
    'Encapsulates two kinds of stats that are results of the dimensions and aggregations requested. - Tabular rows. - Time series data. Example of tabular rows, Represents security stats results as a row of flat values.',
  ),
)

export type GoogleCloudApigeeV1QueryTabularStatsResponse = v.InferOutput<
  typeof GoogleCloudApigeeV1QueryTabularStatsResponseSchema
>

export const GoogleCloudApigeeV1QueryTimeSeriesStatsRequestSchema = v.pipe(
  v.partial(
    v.object({
      dimensions: v.pipe(
        v.array(v.string()),
        v.description(
          'List of dimension names to group the aggregations by. If no dimensions are passed, a single trend line representing the requested metric aggregations grouped by environment is returned.',
        ),
      ),
      filter: v.pipe(
        v.string(),
        v.description(
          "Filter further on specific dimension values. Follows the same grammar as custom report's filter expressions. Example, apiproxy eq 'foobar'. https://cloud.google.com/apigee/docs/api-platform/analytics/analytics-reference#filters",
        ),
      ),
      metrics: v.pipe(
        v.array(GoogleCloudApigeeV1MetricAggregationSchema),
        v.description('Required. List of metrics and their aggregations.'),
      ),
      pageSize: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Page size represents the number of time series sequences, one per unique set of dimensions and their values.',
        ),
      ),
      pageToken: v.pipe(
        v.string(),
        v.description('Page token stands for a specific collection of time series sequences.'),
      ),
      timeRange: v.pipe(
        GoogleTypeIntervalSchema,
        v.description('Required. Time range for the stats.'),
      ),
      timestampOrder: v.pipe(
        v.picklist(['ORDER_UNSPECIFIED', 'ASCENDING', 'DESCENDING']),
        v.description(
          'Order the sequences in increasing or decreasing order of timestamps. Default is descending order of timestamps (latest first).',
        ),
      ),
      windowSize: v.pipe(
        v.picklist(['WINDOW_SIZE_UNSPECIFIED', 'MINUTE', 'HOUR', 'DAY', 'MONTH']),
        v.description('Time buckets to group the stats by.'),
      ),
    }),
  ),
  v.description(
    'QueryTimeSeriesStatsRequest represents a query that returns a collection of time series sequences grouped by their values.',
  ),
)

export type GoogleCloudApigeeV1QueryTimeSeriesStatsRequest = v.InferOutput<
  typeof GoogleCloudApigeeV1QueryTimeSeriesStatsRequestSchema
>

export const GoogleCloudApigeeV1QueryTimeSeriesStatsResponseSequenceSchema = v.pipe(
  v.partial(
    v.object({
      dimensions: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Map of dimensions and their values that uniquely identifies a time series sequence.',
        ),
      ),
      points: v.pipe(
        v.array(v.array(v.any())),
        v.description('List of points. First value of each inner list is a timestamp.'),
      ),
    }),
  ),
  v.description('A sequence of time series.'),
)

export type GoogleCloudApigeeV1QueryTimeSeriesStatsResponseSequence = v.InferOutput<
  typeof GoogleCloudApigeeV1QueryTimeSeriesStatsResponseSequenceSchema
>

export const GoogleCloudApigeeV1QueryTimeSeriesStatsResponseSchema = v.pipe(
  v.partial(
    v.object({
      columns: v.pipe(
        v.array(v.string()),
        v.description(
          'Column names corresponding to the same order as the inner values in the stats field.',
        ),
      ),
      nextPageToken: v.pipe(v.string(), v.description('Next page token.')),
      values: v.pipe(
        v.array(GoogleCloudApigeeV1QueryTimeSeriesStatsResponseSequenceSchema),
        v.description('Results of the query returned as a JSON array.'),
      ),
    }),
  ),
  v.description('Represents security stats result as a collection of time series sequences.'),
)

export type GoogleCloudApigeeV1QueryTimeSeriesStatsResponse = v.InferOutput<
  typeof GoogleCloudApigeeV1QueryTimeSeriesStatsResponseSchema
>

export const GoogleCloudApigeeV1ReferenceSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(
        v.string(),
        v.description('Optional. A human-readable description of this reference.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Required. The resource id of this reference. Values must match the regular expression [\\w\\s\\-.]+.',
        ),
      ),
      refers: v.pipe(
        v.string(),
        v.description(
          'Required. The id of the resource to which this reference refers. Must be the id of a resource that exists in the parent environment and is of the given resource_type.',
        ),
      ),
      resourceType: v.pipe(
        v.string(),
        v.description(
          "The type of resource referred to by this reference. Valid values are 'KeyStore' or 'TrustStore'.",
        ),
      ),
    }),
  ),
  v.description(
    'A Reference configuration. References must refer to a keystore that also exists in the parent environment.',
  ),
)

export type GoogleCloudApigeeV1Reference = v.InferOutput<typeof GoogleCloudApigeeV1ReferenceSchema>

export const GoogleCloudApigeeV1UpdateErrorSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(
        v.picklist([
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
        ]),
        v.description('Status code.'),
      ),
      message: v.pipe(v.string(), v.description('User-friendly error message.')),
      resource: v.pipe(
        v.string(),
        v.description(
          'The sub resource specific to this error (e.g. a proxy deployed within the EnvironmentConfig). If empty the error refers to the top level resource.',
        ),
      ),
      type: v.pipe(
        v.string(),
        v.description(
          'A string that uniquely identifies the type of error. This provides a more reliable means to deduplicate errors across revisions and instances.',
        ),
      ),
    }),
  ),
  v.description('Details on why a resource update failed in the runtime.'),
)

export type GoogleCloudApigeeV1UpdateError = v.InferOutput<
  typeof GoogleCloudApigeeV1UpdateErrorSchema
>

export const GoogleCloudApigeeV1RevisionStatusSchema = v.pipe(
  v.partial(
    v.object({
      errors: v.pipe(
        v.array(GoogleCloudApigeeV1UpdateErrorSchema),
        v.description('Errors reported when attempting to load this revision.'),
      ),
      jsonSpec: v.pipe(
        v.string(),
        v.description(
          'The json content of the resource revision. Large specs should be sent individually via the spec field to avoid hitting request size limits.',
        ),
      ),
      replicas: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of replicas that have successfully loaded this revision.'),
      ),
      revisionId: v.pipe(v.string(), v.description('The revision of the resource.')),
    }),
  ),
  v.description('The status of a specific resource revision.'),
)

export type GoogleCloudApigeeV1RevisionStatus = v.InferOutput<
  typeof GoogleCloudApigeeV1RevisionStatusSchema
>

export const GoogleCloudApigeeV1ResourceStatusSchema = v.pipe(
  v.partial(
    v.object({
      resource: v.pipe(
        v.string(),
        v.description(
          'The resource name. Currently only two resources are supported: EnvironmentGroup - organizations/{org}/envgroups/{envgroup} EnvironmentConfig - organizations/{org}/environments/{environment}/deployedConfig',
        ),
      ),
      revisions: v.pipe(
        v.array(GoogleCloudApigeeV1RevisionStatusSchema),
        v.description('Revisions of the resource currently deployed in the instance.'),
      ),
      totalReplicas: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The total number of replicas that should have this resource.'),
      ),
      uid: v.pipe(
        v.string(),
        v.description(
          'The uid of the resource. In the unexpected case that the instance has multiple uids for the same name, they should be reported under separate ResourceStatuses.',
        ),
      ),
    }),
  ),
  v.description('The status of a resource loaded in the runtime.'),
)

export type GoogleCloudApigeeV1ResourceStatus = v.InferOutput<
  typeof GoogleCloudApigeeV1ResourceStatusSchema
>

export const GoogleCloudApigeeV1ReportInstanceStatusRequestSchema = v.pipe(
  v.partial(
    v.object({
      instanceUid: v.pipe(
        v.string(),
        v.description(
          'A unique ID for the instance which is guaranteed to be unique in case the user installs multiple hybrid runtimes with the same instance ID.',
        ),
      ),
      reportTime: v.pipe(
        v.string(),
        v.description(
          "The time the report was generated in the runtime. Used to prevent an old status from overwriting a newer one. An instance should space out it's status reports so that clock skew does not play a factor.",
        ),
      ),
      resources: v.pipe(
        v.array(GoogleCloudApigeeV1ResourceStatusSchema),
        v.description('Status for config resources'),
      ),
    }),
  ),
  v.description('Request for ReportInstanceStatus.'),
)

export type GoogleCloudApigeeV1ReportInstanceStatusRequest = v.InferOutput<
  typeof GoogleCloudApigeeV1ReportInstanceStatusRequestSchema
>

export const GoogleCloudApigeeV1ReportInstanceStatusResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Placeholder for future enhancements to status reporting protocol'),
)

export type GoogleCloudApigeeV1ReportInstanceStatusResponse = v.InferOutput<
  typeof GoogleCloudApigeeV1ReportInstanceStatusResponseSchema
>

export const GoogleCloudApigeeV1RuntimeConfigSchema = v.pipe(
  v.partial(
    v.object({
      analyticsBucket: v.pipe(
        v.string(),
        v.description('Cloud Storage bucket used for uploading Analytics records.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Name of the resource in the following format: `organizations/{org}/runtimeConfig`.',
        ),
      ),
      tenantProjectId: v.pipe(
        v.string(),
        v.description(
          "Output only. Tenant project ID associated with the Apigee organization. The tenant project is used to host Google-managed resources that are dedicated to this Apigee organization. Clients have limited access to resources within the tenant project used to support Apigee runtime instances. Access to the tenant project is managed using SetSyncAuthorization. It can be empty if the tenant project hasn't been created yet.",
        ),
        v.metadata({ readOnly: true }),
      ),
      traceBucket: v.pipe(
        v.string(),
        v.description('Cloud Storage bucket used for uploading Trace records.'),
      ),
    }),
  ),
  v.description('Runtime configuration for the organization. Response for GetRuntimeConfig.'),
)

export type GoogleCloudApigeeV1RuntimeConfig = v.InferOutput<
  typeof GoogleCloudApigeeV1RuntimeConfigSchema
>

export const GoogleCloudApigeeV1SchemaSchemaPropertySchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description(
          'Time the field was created in RFC3339 string form. For example: `2016-02-26T10:23:09.592Z`.',
        ),
      ),
      custom: v.pipe(
        v.string(),
        v.description(
          'Flag that specifies whether the field is standard in the dataset or a custom field created by the customer. `true` indicates that it is a custom field.',
        ),
      ),
      type: v.pipe(v.string(), v.description('Data type of the field.')),
    }),
  ),
  v.description('Properties for the schema field.'),
)

export type GoogleCloudApigeeV1SchemaSchemaProperty = v.InferOutput<
  typeof GoogleCloudApigeeV1SchemaSchemaPropertySchema
>

export const GoogleCloudApigeeV1SchemaSchemaElementSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('Name of the field.')),
      properties: v.pipe(
        GoogleCloudApigeeV1SchemaSchemaPropertySchema,
        v.description(
          'Properties for the schema field. For example: { "createTime": "2016-02-26T10:23:09.592Z", "custom": "false", "type": "string" }',
        ),
      ),
    }),
  ),
  v.description('Message type for the schema element'),
)

export type GoogleCloudApigeeV1SchemaSchemaElement = v.InferOutput<
  typeof GoogleCloudApigeeV1SchemaSchemaElementSchema
>

export const GoogleCloudApigeeV1SchemaSchema = v.pipe(
  v.partial(
    v.object({
      dimensions: v.pipe(
        v.array(GoogleCloudApigeeV1SchemaSchemaElementSchema),
        v.description('List of schema fields grouped as dimensions.'),
      ),
      meta: v.pipe(
        v.array(v.string()),
        v.description(
          'Additional metadata associated with schema. This is a legacy field and usually consists of an empty array of strings.',
        ),
      ),
      metrics: v.pipe(
        v.array(GoogleCloudApigeeV1SchemaSchemaElementSchema),
        v.description(
          'List of schema fields grouped as dimensions that can be used with an aggregate function such as `sum`, `avg`, `min`, and `max`.',
        ),
      ),
    }),
  ),
  v.description('Response for Schema call'),
)

export type GoogleCloudApigeeV1Schema = v.InferOutput<typeof GoogleCloudApigeeV1SchemaSchema>

export const GoogleCloudApigeeV1SecurityProfileEnvironmentAssociationSchema = v.pipe(
  v.partial(
    v.object({
      attachTime: v.pipe(
        v.string(),
        v.description(
          'Output only. The time when environment was attached to the security profile.',
        ),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Immutable. Name of the profile-environment association resource. Format: organizations/{org}/securityProfiles/{profile}/environments/{env}',
        ),
      ),
      securityProfileRevisionId: v.pipe(
        v.string(),
        v.description('Revision ID of the security profile.'),
      ),
    }),
  ),
  v.description('Represents a SecurityProfileEnvironmentAssociation resource.'),
)

export type GoogleCloudApigeeV1SecurityProfileEnvironmentAssociation = v.InferOutput<
  typeof GoogleCloudApigeeV1SecurityProfileEnvironmentAssociationSchema
>

export const GoogleCloudApigeeV1SecurityReportQueryMetricSchema = v.pipe(
  v.partial(
    v.object({
      aggregationFunction: v.pipe(
        v.string(),
        v.description('Aggregation function: avg, min, max, or sum.'),
      ),
      alias: v.pipe(
        v.string(),
        v.description(
          'Alias for the metric. Alias will be used to replace metric name in query results.',
        ),
      ),
      name: v.pipe(v.string(), v.description('Required. Metric name.')),
      operator: v.pipe(v.string(), v.description('One of `+`, `-`, `/`, `%`, `*`.')),
      value: v.pipe(
        v.string(),
        v.description('Operand value should be provided when operator is set.'),
      ),
    }),
  ),
  v.description('Metric of the Query'),
)

export type GoogleCloudApigeeV1SecurityReportQueryMetric = v.InferOutput<
  typeof GoogleCloudApigeeV1SecurityReportQueryMetricSchema
>

export const GoogleCloudApigeeV1SecurityReportQuerySchema = v.pipe(
  v.partial(
    v.object({
      csvDelimiter: v.pipe(
        v.string(),
        v.description(
          'Delimiter used in the CSV file, if `outputFormat` is set to `csv`. Defaults to the `,` (comma) character. Supported delimiter characters include comma (`,`), pipe (`|`), and tab (`\\t`).',
        ),
      ),
      dimensions: v.pipe(
        v.array(v.string()),
        v.description(
          'A list of dimensions. https://docs.apigee.com/api-platform/analytics/analytics-reference#dimensions',
        ),
      ),
      displayName: v.pipe(
        v.string(),
        v.description('Security Report display name which users can specify.'),
      ),
      envgroupHostname: v.pipe(
        v.string(),
        v.description(
          'Hostname needs to be specified if query intends to run at host level. This field is only allowed when query is submitted by CreateHostSecurityReport where analytics data will be grouped by organization and hostname.',
        ),
      ),
      filter: v.pipe(
        v.string(),
        v.description(
          'Boolean expression that can be used to filter data. Filter expressions can be combined using AND/OR terms and should be fully parenthesized to avoid ambiguity. See Analytics metrics, dimensions, and filters reference https://docs.apigee.com/api-platform/analytics/analytics-reference for more information on the fields available to filter on. For more information on the tokens that you use to build filter expressions, see Filter expression syntax. https://docs.apigee.com/api-platform/analytics/asynch-reports-api#filter-expression-syntax',
        ),
      ),
      groupByTimeUnit: v.pipe(
        v.string(),
        v.description(
          'Time unit used to group the result set. Valid values include: second, minute, hour, day, week, or month. If a query includes groupByTimeUnit, then the result is an aggregation based on the specified time unit and the resultant timestamp does not include milliseconds precision. If a query omits groupByTimeUnit, then the resultant timestamp includes milliseconds precision.',
        ),
      ),
      limit: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Maximum number of rows that can be returned in the result.'),
      ),
      metrics: v.pipe(
        v.array(GoogleCloudApigeeV1SecurityReportQueryMetricSchema),
        v.description('A list of Metrics.'),
      ),
      mimeType: v.pipe(
        v.string(),
        v.description(
          'Valid values include: `csv` or `json`. Defaults to `json`. Note: Configure the delimiter for CSV output using the csvDelimiter property.',
        ),
      ),
      reportDefinitionId: v.pipe(v.string(), v.description('Report Definition ID.')),
      timeRange: v.pipe(
        v.any(),
        v.description(
          'Required. Time range for the query. Can use the following predefined strings to specify the time range: `last60minutes` `last24hours` `last7days` Or, specify the timeRange as a structure describing start and end timestamps in the ISO format: yyyy-mm-ddThh:mm:ssZ. Example: "timeRange": { "start": "2018-07-29T00:13:00Z", "end": "2018-08-01T00:18:00Z" }',
        ),
      ),
    }),
  ),
  v.description('Body structure when user makes a request to create a security report.'),
)

export type GoogleCloudApigeeV1SecurityReportQuery = v.InferOutput<
  typeof GoogleCloudApigeeV1SecurityReportQuerySchema
>

export const GoogleCloudApigeeV1SecurityReportResultViewSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Error code when there is a failure.'),
      ),
      error: v.pipe(v.string(), v.description('Error message when there is a failure.')),
      metadata: v.pipe(
        GoogleCloudApigeeV1SecurityReportMetadataSchema,
        v.description(
          'Metadata contains information like metrics, dimenstions etc of the security report.',
        ),
      ),
      rows: v.pipe(
        v.array(v.any()),
        v.description(
          'Rows of security report result. Each row is a JSON object. Example: {sum(message_count): 1, developer_app: "(not set)",…}',
        ),
      ),
      state: v.pipe(v.string(), v.description('State of retrieving ResultView.')),
    }),
  ),
  v.description('The response for security report result view APIs.'),
)

export type GoogleCloudApigeeV1SecurityReportResultView = v.InferOutput<
  typeof GoogleCloudApigeeV1SecurityReportResultViewSchema
>

export const GoogleCloudApigeeV1SetAddonsRequestSchema = v.pipe(
  v.partial(
    v.object({
      addonsConfig: v.pipe(
        GoogleCloudApigeeV1AddonsConfigSchema,
        v.description('Required. Add-on configurations.'),
      ),
    }),
  ),
  v.description('Request for SetAddons.'),
)

export type GoogleCloudApigeeV1SetAddonsRequest = v.InferOutput<
  typeof GoogleCloudApigeeV1SetAddonsRequestSchema
>

export const GoogleCloudApigeeV1SharedFlowRevisionSchema = v.pipe(
  v.partial(
    v.object({
      configurationVersion: v.pipe(
        GoogleCloudApigeeV1ConfigVersionSchema,
        v.description(
          'The version of the configuration schema to which this shared flow conforms. The only supported value currently is majorVersion 4 and minorVersion 0. This setting may be used in the future to enable evolution of the shared flow format.',
        ),
      ),
      contextInfo: v.pipe(
        v.string(),
        v.description('A textual description of the shared flow revision.'),
      ),
      createdAt: v.pipe(
        v.string(),
        v.description(
          'Time at which this shared flow revision was created, in milliseconds since epoch.',
        ),
      ),
      description: v.pipe(v.string(), v.description('Description of the shared flow revision.')),
      displayName: v.pipe(
        v.string(),
        v.description('The human readable name of this shared flow.'),
      ),
      entityMetaDataAsProperties: v.pipe(
        v.record(v.string(), v.string()),
        v.description('A Key-Value map of metadata about this shared flow revision.'),
      ),
      lastModifiedAt: v.pipe(
        v.string(),
        v.description(
          'Time at which this shared flow revision was most recently modified, in milliseconds since epoch.',
        ),
      ),
      name: v.pipe(v.string(), v.description('The resource ID of the parent shared flow.')),
      policies: v.pipe(
        v.array(v.string()),
        v.description('A list of policy names included in this shared flow revision.'),
      ),
      resourceFiles: v.pipe(
        GoogleCloudApigeeV1ResourceFilesSchema,
        v.description('The resource files included in this shared flow revision.'),
      ),
      resources: v.pipe(
        v.array(v.string()),
        v.description(
          'A list of the resources included in this shared flow revision formatted as "{type}://{name}".',
        ),
      ),
      revision: v.pipe(v.string(), v.description('The resource ID of this revision.')),
      sharedFlows: v.pipe(
        v.array(v.string()),
        v.description('A list of the shared flow names included in this shared flow revision.'),
      ),
      type: v.pipe(v.string(), v.description('The string "Application"')),
    }),
  ),
  v.description('The metadata describing a shared flow revision.'),
)

export type GoogleCloudApigeeV1SharedFlowRevision = v.InferOutput<
  typeof GoogleCloudApigeeV1SharedFlowRevisionSchema
>

export const GoogleCloudApigeeV1StatsEnvironmentStatsSchema = v.pipe(
  v.partial(
    v.object({
      dimensions: v.pipe(
        v.array(GoogleCloudApigeeV1DimensionMetricSchema),
        v.description('List of metrics grouped under dimensions.'),
      ),
      metrics: v.pipe(
        v.array(GoogleCloudApigeeV1MetricSchema),
        v.description(
          'In the final response, only one of the following fields will be present based on the dimensions provided. If no dimensions are provided, then only top-level metrics is provided. If dimensions are included, then there will be a top-level dimensions field under environments which will contain metrics values and the dimension name. Example: ``` "environments": [ { "dimensions": [ { "metrics": [ { "name": "sum(message_count)", "values": [ "2.14049521E8" ] } ], "name": "nit_proxy" } ], "name": "prod" } ]``` or ```"environments": [ { "metrics": [ { "name": "sum(message_count)", "values": [ "2.19026331E8" ] } ], "name": "prod" } ]``` List of metric values.',
        ),
      ),
      name: v.pipe(v.string(), v.description('Name of the environment.')),
    }),
  ),
  v.description(
    'Encapsulates the environment wrapper: ``` "environments": [ { "metrics": [ { "name": "sum(message_count)", "values": [ "2.52056245E8" ] } ], "name": "prod" } ]```',
  ),
)

export type GoogleCloudApigeeV1StatsEnvironmentStats = v.InferOutput<
  typeof GoogleCloudApigeeV1StatsEnvironmentStatsSchema
>

export const GoogleCloudApigeeV1StatsHostStatsSchema = v.pipe(
  v.partial(
    v.object({
      dimensions: v.pipe(
        v.array(GoogleCloudApigeeV1DimensionMetricSchema),
        v.description('List of metrics grouped under dimensions.'),
      ),
      metrics: v.pipe(
        v.array(GoogleCloudApigeeV1MetricSchema),
        v.description(
          'In the final response, only one of the following fields will be present based on the dimensions provided. If no dimensions are provided, then only the top-level metrics are provided. If dimensions are included, then there will be a top-level dimensions field under hostnames which will contain metrics values and the dimension name. Example: ``` "hosts": [ { "dimensions": [ { "metrics": [ { "name": "sum(message_count)", "values": [ "2.14049521E8" ] } ], "name": "nit_proxy" } ], "name": "example.com" } ]``` OR ```"hosts": [ { "metrics": [ { "name": "sum(message_count)", "values": [ "2.19026331E8" ] } ], "name": "example.com" } ]``` List of metric values.',
        ),
      ),
      name: v.pipe(v.string(), v.description('Hostname used in query.')),
    }),
  ),
  v.description(
    'Encapsulates the hostname wrapper: ``` "hosts": [ { "metrics": [ { "name": "sum(message_count)", "values": [ "2.52056245E8" ] } ], "name": "example.com" } ]```',
  ),
)

export type GoogleCloudApigeeV1StatsHostStats = v.InferOutput<
  typeof GoogleCloudApigeeV1StatsHostStatsSchema
>

export const GoogleCloudApigeeV1StatsSchema = v.pipe(
  v.partial(
    v.object({
      environments: v.pipe(
        v.array(GoogleCloudApigeeV1StatsEnvironmentStatsSchema),
        v.description('List of query results on the environment level.'),
      ),
      hosts: v.pipe(
        v.array(GoogleCloudApigeeV1StatsHostStatsSchema),
        v.description('List of query results grouped by host.'),
      ),
      metaData: v.pipe(GoogleCloudApigeeV1MetadataSchema, v.description('Metadata information.')),
    }),
  ),
  v.description('Encapsulates a `stats` response.'),
)

export type GoogleCloudApigeeV1Stats = v.InferOutput<typeof GoogleCloudApigeeV1StatsSchema>

export const GoogleCloudApigeeV1SubscriptionSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          'Full name of the Pub/Sub subcription. Use the following structure in your request: `subscription "projects/foo/subscription/bar"`',
        ),
      ),
    }),
  ),
  v.description('Pub/Sub subscription of an environment.'),
)

export type GoogleCloudApigeeV1Subscription = v.InferOutput<
  typeof GoogleCloudApigeeV1SubscriptionSchema
>

export const GoogleCloudApigeeV1SyncAuthorizationSchema = v.partial(
  v.object({
    etag: v.pipe(
      v.string(),
      v.description(
        "Entity tag (ETag) used for optimistic concurrency control as a way to help prevent simultaneous updates from overwriting each other. For example, when you call [getSyncAuthorization](organizations/getSyncAuthorization) an ETag is returned in the response. Pass that ETag when calling the [setSyncAuthorization](organizations/setSyncAuthorization) to ensure that you are updating the correct version. If you don't pass the ETag in the call to `setSyncAuthorization`, then the existing authorization is overwritten indiscriminately. **Note**: We strongly recommend that you use the ETag in the read-modify-write cycle to avoid race conditions.",
      ),
    ),
    identities: v.pipe(
      v.array(v.string()),
      v.description(
        'Required. Array of service accounts to grant access to control plane resources, each specified using the following format: `serviceAccount:` service-account-name. The service-account-name is formatted like an email address. For example: `my-synchronizer-manager-service_account@my_project_id.iam.gserviceaccount.com` You might specify multiple service accounts, for example, if you have multiple environments and wish to assign a unique service account to each one. The service accounts must have **Apigee Synchronizer Manager** role. See also [Create service accounts](https://cloud.google.com/apigee/docs/hybrid/latest/sa-about#create-the-service-accounts).',
      ),
    ),
  }),
)

export type GoogleCloudApigeeV1SyncAuthorization = v.InferOutput<
  typeof GoogleCloudApigeeV1SyncAuthorizationSchema
>

export const GoogleCloudApigeeV1TlsInfoCommonNameSchema = v.partial(
  v.object({
    value: v.pipe(v.string(), v.description('The TLS Common Name string of the certificate.')),
    wildcardMatch: v.pipe(
      v.boolean(),
      v.description('Indicates whether the cert should be matched against as a wildcard cert.'),
    ),
  }),
)

export type GoogleCloudApigeeV1TlsInfoCommonName = v.InferOutput<
  typeof GoogleCloudApigeeV1TlsInfoCommonNameSchema
>

export const GoogleCloudApigeeV1TlsInfoSchema = v.pipe(
  v.partial(
    v.object({
      ciphers: v.pipe(
        v.array(v.string()),
        v.description(
          'The SSL/TLS cipher suites to be used. For programmable proxies, it must be one of the cipher suite names listed in: http://docs.oracle.com/javase/8/docs/technotes/guides/security/StandardNames.html#ciphersuites. For configurable proxies, it must follow the configuration specified in: https://commondatastorage.googleapis.com/chromium-boringssl-docs/ssl.h.html#Cipher-suite-configuration. This setting has no effect for configurable proxies when negotiating TLS 1.3.',
        ),
      ),
      clientAuthEnabled: v.pipe(v.boolean(), v.description('Optional. Enables two-way TLS.')),
      commonName: v.pipe(
        GoogleCloudApigeeV1TlsInfoCommonNameSchema,
        v.description('The TLS Common Name of the certificate.'),
      ),
      enabled: v.pipe(
        v.boolean(),
        v.description(
          'Required. Enables TLS. If false, neither one-way nor two-way TLS will be enabled.',
        ),
      ),
      ignoreValidationErrors: v.pipe(
        v.boolean(),
        v.description(
          'If true, Edge ignores TLS certificate errors. Valid when configuring TLS for target servers and target endpoints, and when configuring virtual hosts that use 2-way TLS. When used with a target endpoint/target server, if the backend system uses SNI and returns a cert with a subject Distinguished Name (DN) that does not match the hostname, there is no way to ignore the error and the connection fails.',
        ),
      ),
      keyAlias: v.pipe(
        v.string(),
        v.description(
          'Required if `client_auth_enabled` is true. The resource ID for the alias containing the private key and cert.',
        ),
      ),
      keyStore: v.pipe(
        v.string(),
        v.description(
          'Required if `client_auth_enabled` is true. The resource ID of the keystore.',
        ),
      ),
      protocols: v.pipe(v.array(v.string()), v.description('The TLS versioins to be used.')),
      trustStore: v.pipe(v.string(), v.description('The resource ID of the truststore.')),
    }),
  ),
  v.description('TLS configuration information for virtual hosts and TargetServers.'),
)

export type GoogleCloudApigeeV1TlsInfo = v.InferOutput<typeof GoogleCloudApigeeV1TlsInfoSchema>

export const GoogleCloudApigeeV1TargetServerSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(
        v.string(),
        v.description('Optional. A human-readable description of this TargetServer.'),
      ),
      host: v.pipe(
        v.string(),
        v.description(
          'Required. The host name this target connects to. Value must be a valid hostname as described by RFC-1123.',
        ),
      ),
      isEnabled: v.pipe(
        v.boolean(),
        v.description(
          'Optional. Enabling/disabling a TargetServer is useful when TargetServers are used in load balancing configurations, and one or more TargetServers need to taken out of rotation periodically. Defaults to true.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Required. The resource id of this target server. Values must match the regular expression ',
        ),
      ),
      port: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Required. The port number this target connects to on the given host. Value must be between 1 and 65535, inclusive.',
        ),
      ),
      protocol: v.pipe(
        v.picklist(['PROTOCOL_UNSPECIFIED', 'HTTP', 'GRPC']),
        v.description('Immutable. The protocol used by this TargetServer.'),
      ),
      sSLInfo: v.pipe(
        GoogleCloudApigeeV1TlsInfoSchema,
        v.description(
          'Optional. Specifies TLS configuration info for this TargetServer. The JSON name is `sSLInfo` for legacy/backwards compatibility reasons -- Edge originally supported SSL, and the name is still used for TLS configuration.',
        ),
      ),
    }),
  ),
  v.description(
    'TargetServer configuration. TargetServers are used to decouple a proxy TargetEndpoint HTTPTargetConnections from concrete URLs for backend services.',
  ),
)

export type GoogleCloudApigeeV1TargetServer = v.InferOutput<
  typeof GoogleCloudApigeeV1TargetServerSchema
>

export const GoogleCloudApigeeV1TestDatastoreResponseSchema = v.pipe(
  v.partial(
    v.object({
      error: v.pipe(
        v.string(),
        v.description('Output only. Error message of test connection failure'),
        v.metadata({ readOnly: true }),
      ),
      state: v.pipe(
        v.string(),
        v.description('Output only. It could be `completed` or `failed`'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('The response for TestDatastore'),
)

export type GoogleCloudApigeeV1TestDatastoreResponse = v.InferOutput<
  typeof GoogleCloudApigeeV1TestDatastoreResponseSchema
>

export const GoogleCloudApigeeV1TraceConfigSchema = v.pipe(
  v.partial(
    v.object({
      endpoint: v.pipe(v.string(), v.description('Required. Endpoint of the exporter.')),
      exporter: v.pipe(
        v.picklist(['EXPORTER_UNSPECIFIED', 'JAEGER', 'CLOUD_TRACE']),
        v.description(
          'Required. Exporter that is used to view the distributed trace captured using OpenCensus. An exporter sends traces to any backend that is capable of consuming them. Recorded spans can be exported by registered exporters.',
        ),
      ),
      samplingConfig: v.pipe(
        GoogleCloudApigeeV1TraceSamplingConfigSchema,
        v.description(
          'Distributed trace configuration for all API proxies in an environment. You can also override the configuration for a specific API proxy using the distributed trace configuration overrides API.',
        ),
      ),
    }),
  ),
  v.description('TraceConfig defines the configurations in an environment of distributed trace.'),
)

export type GoogleCloudApigeeV1TraceConfig = v.InferOutput<
  typeof GoogleCloudApigeeV1TraceConfigSchema
>

export const GoogleIamV1AuditLogConfigSchema = v.pipe(
  v.partial(
    v.object({
      exemptedMembers: v.pipe(
        v.array(v.string()),
        v.description(
          'Specifies the identities that do not cause logging for this type of permission. Follows the same format of Binding.members.',
        ),
      ),
      logType: v.pipe(
        v.picklist(['LOG_TYPE_UNSPECIFIED', 'ADMIN_READ', 'DATA_WRITE', 'DATA_READ']),
        v.description('The log type that this config enables.'),
      ),
    }),
  ),
  v.description(
    'Provides the configuration for logging a type of permissions. Example: { "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" } ] } This enables \'DATA_READ\' and \'DATA_WRITE\' logging, while exempting jose@example.com from DATA_READ logging.',
  ),
)

export type GoogleIamV1AuditLogConfig = v.InferOutput<typeof GoogleIamV1AuditLogConfigSchema>

export const GoogleIamV1AuditConfigSchema = v.pipe(
  v.partial(
    v.object({
      auditLogConfigs: v.pipe(
        v.array(GoogleIamV1AuditLogConfigSchema),
        v.description('The configuration for logging of each type of permission.'),
      ),
      service: v.pipe(
        v.string(),
        v.description(
          'Specifies a service that will be enabled for audit logging. For example, `storage.googleapis.com`, `cloudsql.googleapis.com`. `allServices` is a special value that covers all services.',
        ),
      ),
    }),
  ),
  v.description(
    'Specifies the audit configuration for a service. The configuration determines which permission types are logged, and what identities, if any, are exempted from logging. An AuditConfig must have one or more AuditLogConfigs. If there are AuditConfigs for both `allServices` and a specific service, the union of the two AuditConfigs is used for that service: the log_types specified in each AuditConfig are enabled, and the exempted_members in each AuditLogConfig are exempted. Example Policy with multiple AuditConfigs: { "audit_configs": [ { "service": "allServices", "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" }, { "log_type": "ADMIN_READ" } ] }, { "service": "sampleservice.googleapis.com", "audit_log_configs": [ { "log_type": "DATA_READ" }, { "log_type": "DATA_WRITE", "exempted_members": [ "user:aliya@example.com" ] } ] } ] } For sampleservice, this policy enables DATA_READ, DATA_WRITE and ADMIN_READ logging. It also exempts `jose@example.com` from DATA_READ logging, and `aliya@example.com` from DATA_WRITE logging.',
  ),
)

export type GoogleIamV1AuditConfig = v.InferOutput<typeof GoogleIamV1AuditConfigSchema>

export const GoogleTypeExprSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(
        v.string(),
        v.description(
          'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
        ),
      ),
      expression: v.pipe(
        v.string(),
        v.description(
          'Textual representation of an expression in Common Expression Language syntax.',
        ),
      ),
      location: v.pipe(
        v.string(),
        v.description(
          'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
        ),
      ),
      title: v.pipe(
        v.string(),
        v.description(
          'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
  ),
)

export type GoogleTypeExpr = v.InferOutput<typeof GoogleTypeExprSchema>

export const GoogleIamV1BindingSchema = v.pipe(
  v.partial(
    v.object({
      condition: v.pipe(
        GoogleTypeExprSchema,
        v.description(
          'The condition that is associated with this binding. If the condition evaluates to `true`, then this binding applies to the current request. If the condition evaluates to `false`, then this binding does not apply to the current request. However, a different role binding might grant the same role to one or more of the principals in this binding. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
        ),
      ),
      members: v.pipe(
        v.array(v.string()),
        v.description(
          'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding.',
        ),
      ),
      role: v.pipe(
        v.string(),
        v.description(
          'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`.',
        ),
      ),
    }),
  ),
  v.description('Associates `members`, or principals, with a `role`.'),
)

export type GoogleIamV1Binding = v.InferOutput<typeof GoogleIamV1BindingSchema>

export const GoogleIamV1PolicySchema = v.pipe(
  v.partial(
    v.object({
      auditConfigs: v.pipe(
        v.array(GoogleIamV1AuditConfigSchema),
        v.description('Specifies cloud audit logging configuration for this policy.'),
      ),
      bindings: v.pipe(
        v.array(GoogleIamV1BindingSchema),
        v.description(
          'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
        ),
      ),
      etag: v.pipe(
        v.string(),
        v.description(
          '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
        ),
      ),
      version: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
        ),
      ),
    }),
  ),
  v.description(
    'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } **YAML example:** bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
  ),
)

export type GoogleIamV1Policy = v.InferOutput<typeof GoogleIamV1PolicySchema>

export const GoogleIamV1SetIamPolicyRequestSchema = v.pipe(
  v.partial(
    v.object({
      policy: v.pipe(
        GoogleIamV1PolicySchema,
        v.description(
          'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
        ),
      ),
      updateMask: v.pipe(
        v.string(),
        v.description(
          'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
        ),
      ),
    }),
  ),
  v.description('Request message for `SetIamPolicy` method.'),
)

export type GoogleIamV1SetIamPolicyRequest = v.InferOutput<
  typeof GoogleIamV1SetIamPolicyRequestSchema
>

export const GoogleIamV1TestIamPermissionsRequestSchema = v.pipe(
  v.partial(
    v.object({
      permissions: v.pipe(
        v.array(v.string()),
        v.description(
          'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
        ),
      ),
    }),
  ),
  v.description('Request message for `TestIamPermissions` method.'),
)

export type GoogleIamV1TestIamPermissionsRequest = v.InferOutput<
  typeof GoogleIamV1TestIamPermissionsRequestSchema
>

export const GoogleIamV1TestIamPermissionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      permissions: v.pipe(
        v.array(v.string()),
        v.description(
          'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
        ),
      ),
    }),
  ),
  v.description('Response message for `TestIamPermissions` method.'),
)

export type GoogleIamV1TestIamPermissionsResponse = v.InferOutput<
  typeof GoogleIamV1TestIamPermissionsResponseSchema
>

export const GoogleLongrunningOperationSchema = v.pipe(
  v.partial(
    v.object({
      done: v.pipe(
        v.boolean(),
        v.description(
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
        ),
      ),
      error: v.pipe(
        GoogleRpcStatusSchema,
        v.description('The error result of the operation in case of failure or cancellation.'),
      ),
      metadata: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description(
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
        ),
      ),
      response: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description(
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
        ),
      ),
    }),
  ),
  v.description(
    'This resource represents a long-running operation that is the result of a network API call.',
  ),
)

export type GoogleLongrunningOperation = v.InferOutput<typeof GoogleLongrunningOperationSchema>

export const GoogleLongrunningListOperationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(v.string(), v.description('The standard List next-page token.')),
      operations: v.pipe(
        v.array(GoogleLongrunningOperationSchema),
        v.description('A list of operations that matches the specified filter in the request.'),
      ),
    }),
  ),
  v.description('The response message for Operations.ListOperations.'),
)

export type GoogleLongrunningListOperationsResponse = v.InferOutput<
  typeof GoogleLongrunningListOperationsResponseSchema
>

export const GoogleProtobufEmptySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  ),
)

export type GoogleProtobufEmpty = v.InferOutput<typeof GoogleProtobufEmptySchema>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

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
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      parent: v.string(),
    }),
  ),
  json: GoogleCloudApigeeV1OrganizationSchema,
  response: GoogleLongrunningOperationSchema,
})

export const postV1InstanceReportStatusHandler = defineHandler({
  param: v.object({ instance: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudApigeeV1ReportInstanceStatusRequestSchema,
  response: GoogleCloudApigeeV1ReportInstanceStatusResponseSchema,
})

export const getV1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      format: v.picklist(['INGRESS_CONFIG_VIEW_UNSPECIFIED', 'BASIC', 'FULL']),
      envgroupHostname: v.string(),
      filter: v.string(),
      limit: v.string(),
      offset: v.string(),
      realtime: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      select: v.string(),
      sort: v.string(),
      sortby: v.string(),
      timeRange: v.string(),
      timeUnit: v.string(),
      topk: v.string(),
      tsAscending: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      tzo: v.string(),
    }),
  ),
  response: GoogleCloudApigeeV1ApiCategorySchema,
})

export const putV1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      ignoreExpiryValidation: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      ignoreNewlineValidation: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: GoogleCloudApigeeV1CustomReportSchema,
  response: GoogleCloudApigeeV1CustomReportSchema,
})

export const postV1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      validate: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: GoogleApiHttpBodySchema,
  response: GoogleCloudApigeeV1SharedFlowRevisionSchema,
})

export const deleteV1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      retention: v.picklist(['DELETION_RETENTION_UNSPECIFIED', 'MINIMUM']),
    }),
  ),
  response: GoogleCloudApigeeV1ApiResponseWrapperSchema,
})

export const patchV1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      updateMask: v.string(),
    }),
  ),
  json: GoogleCloudApigeeV1ApiCategoryDataSchema,
  response: GoogleCloudApigeeV1ApiCategorySchema,
})

export const postV1NameAttributesHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudApigeeV1AttributesSchema,
  response: GoogleCloudApigeeV1AttributesSchema,
})

export const getV1NameCertificateHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: GoogleApiHttpBodySchema,
})

export const getV1NameCsrHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: GoogleApiHttpBodySchema,
})

export const deleteV1NameDataHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: GoogleProtobufEmptySchema,
})

export const getV1NameDeploymentsHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: GoogleCloudApigeeV1DeploymentSchema,
})

export const postV1NameDeploymentsHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      override: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      serviceAccount: v.string(),
    }),
  ),
  response: GoogleCloudApigeeV1DeploymentSchema,
})

export const deleteV1NameDeploymentsHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      sequencedRollout: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: GoogleProtobufEmptySchema,
})

export const postV1NameDeploymentsGenerateDeployChangeReportHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      override: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: GoogleCloudApigeeV1DeploymentChangeReportSchema,
})

export const postV1NameDeploymentsGenerateUndeployChangeReportHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: GoogleCloudApigeeV1DeploymentChangeReportSchema,
})

export const getV1NameOperationsHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: GoogleLongrunningListOperationsResponseSchema,
})

export const postV1NameActivateHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudApigeeV1ActivateNatAddressRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const postV1NameAdjustHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudApigeeV1AdjustDeveloperBalanceRequestSchema,
  response: GoogleCloudApigeeV1DeveloperBalanceSchema,
})

export const postV1NameCreditHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudApigeeV1CreditDeveloperBalanceRequestSchema,
  response: GoogleCloudApigeeV1DeveloperBalanceSchema,
})

export const postV1NameExpireHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudApigeeV1ExpireDeveloperSubscriptionRequestSchema,
  response: GoogleCloudApigeeV1DeveloperSubscriptionSchema,
})

export const postV1NameGenerateDownloadUrlHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudApigeeV1GenerateDownloadUrlRequestSchema,
  response: GoogleCloudApigeeV1GenerateDownloadUrlResponseSchema,
})

export const getV1NameGetProjectMappingHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: GoogleCloudApigeeV1OrganizationProjectMappingSchema,
})

export const postV1NameGetSyncAuthorizationHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudApigeeV1GetSyncAuthorizationRequestSchema,
  response: GoogleCloudApigeeV1SyncAuthorizationSchema,
})

export const getV1NameListRevisionsHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: GoogleCloudApigeeV1ListSecurityProfileRevisionsResponseSchema,
})

export const postV1NameSetSyncAuthorizationHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudApigeeV1SyncAuthorizationSchema,
  response: GoogleCloudApigeeV1SyncAuthorizationSchema,
})

export const postV1OrgenvSecurityStatsQueryTabularStatsHandler = defineHandler({
  param: v.object({ orgenv: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudApigeeV1QueryTabularStatsRequestSchema,
  response: GoogleCloudApigeeV1QueryTabularStatsResponseSchema,
})

export const postV1OrgenvSecurityStatsQueryTimeSeriesStatsHandler = defineHandler({
  param: v.object({ orgenv: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudApigeeV1QueryTimeSeriesStatsRequestSchema,
  response: GoogleCloudApigeeV1QueryTimeSeriesStatsResponseSchema,
})

export const postV1OrgSetAddonsHandler = defineHandler({
  param: v.object({ org: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudApigeeV1SetAddonsRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const getV1ParentHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: GoogleCloudApigeeV1ListOrganizationsResponseSchema,
})

export const postV1ParentAliasesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      _password: v.string(),
      alias: v.string(),
      format: v.string(),
      ignoreExpiryValidation: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      ignoreNewlineValidation: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: GoogleApiHttpBodySchema,
  response: GoogleCloudApigeeV1AliasSchema,
})

export const getV1ParentAnalyticsDatastoresHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      targetType: v.string(),
    }),
  ),
  response: GoogleCloudApigeeV1ListDatastoresResponseSchema,
})

export const postV1ParentAnalyticsDatastoresHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudApigeeV1DatastoreSchema,
  response: GoogleCloudApigeeV1DatastoreSchema,
})

export const postV1ParentAnalyticsDatastoresTestHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudApigeeV1DatastoreSchema,
  response: GoogleCloudApigeeV1TestDatastoreResponseSchema,
})

export const getV1ParentAnalyticsExportsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: GoogleCloudApigeeV1ListExportsResponseSchema,
})

export const postV1ParentAnalyticsExportsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudApigeeV1ExportRequestSchema,
  response: GoogleCloudApigeeV1ExportSchema,
})

export const getV1ParentApicategoriesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: GoogleCloudApigeeV1ListApiCategoriesResponseSchema,
})

export const postV1ParentApicategoriesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudApigeeV1ApiCategoryDataSchema,
  response: GoogleCloudApigeeV1ApiCategorySchema,
})

export const getV1ParentApiproductsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      attributename: v.string(),
      attributevalue: v.string(),
      count: v.string(),
      expand: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      startKey: v.string(),
    }),
  ),
  response: GoogleCloudApigeeV1ListApiProductsResponseSchema,
})

export const postV1ParentApiproductsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudApigeeV1ApiProductSchema,
  response: GoogleCloudApigeeV1ApiProductSchema,
})

export const getV1ParentApisHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      includeMetaData: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      includeRevisions: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: GoogleCloudApigeeV1ListApiProxiesResponseSchema,
})

export const postV1ParentApisHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      action: v.string(),
      name: v.string(),
      validate: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: GoogleApiHttpBodySchema,
  response: GoogleCloudApigeeV1ApiProxyRevisionSchema,
})

export const getV1ParentAppsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      count: v.string(),
      expand: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      shallowExpand: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      startKey: v.string(),
      includeCred: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      keyStatus: v.string(),
      rows: v.string(),
      status: v.string(),
    }),
  ),
  response: GoogleCloudApigeeV1ListDeveloperAppsResponseSchema,
})

export const postV1ParentAppsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudApigeeV1DeveloperAppSchema,
  response: GoogleCloudApigeeV1DeveloperAppSchema,
})

export const getV1ParentArchiveDeploymentsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: GoogleCloudApigeeV1ListArchiveDeploymentsResponseSchema,
})

export const postV1ParentArchiveDeploymentsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudApigeeV1ArchiveDeploymentSchema,
  response: GoogleLongrunningOperationSchema,
})

export const postV1ParentArchiveDeploymentsGenerateUploadUrlHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudApigeeV1GenerateUploadUrlRequestSchema,
  response: GoogleCloudApigeeV1GenerateUploadUrlResponseSchema,
})

export const getV1ParentAttachmentsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: GoogleCloudApigeeV1ListInstanceAttachmentsResponseSchema,
})

export const postV1ParentAttachmentsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudApigeeV1InstanceAttachmentSchema,
  response: GoogleLongrunningOperationSchema,
})

export const getV1ParentAttributesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: GoogleCloudApigeeV1AttributesSchema,
})

export const postV1ParentAttributesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudApigeeV1AttributesSchema,
  response: GoogleCloudApigeeV1AttributesSchema,
})

export const postV1ParentCanaryevaluationsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudApigeeV1CanaryEvaluationSchema,
  response: GoogleLongrunningOperationSchema,
})

export const getV1ParentDatacollectorsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: GoogleCloudApigeeV1ListDataCollectorsResponseSchema,
})

export const postV1ParentDatacollectorsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      dataCollectorId: v.string(),
    }),
  ),
  json: GoogleCloudApigeeV1DataCollectorSchema,
  response: GoogleCloudApigeeV1DataCollectorSchema,
})

export const getV1ParentDebugsessionsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: GoogleCloudApigeeV1ListDebugSessionsResponseSchema,
})

export const postV1ParentDebugsessionsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      timeout: v.string(),
    }),
  ),
  json: GoogleCloudApigeeV1DebugSessionSchema,
  response: GoogleCloudApigeeV1DebugSessionSchema,
})

export const getV1ParentDeploymentsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      sharedFlows: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: GoogleCloudApigeeV1ListDeploymentsResponseSchema,
})

export const getV1ParentDevelopersHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      app: v.string(),
      count: v.string(),
      expand: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      ids: v.string(),
      includeCompany: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      startKey: v.string(),
    }),
  ),
  response: GoogleCloudApigeeV1ListOfDevelopersResponseSchema,
})

export const postV1ParentDevelopersHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudApigeeV1DeveloperSchema,
  response: GoogleCloudApigeeV1DeveloperSchema,
})

export const getV1ParentEndpointAttachmentsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: GoogleCloudApigeeV1ListEndpointAttachmentsResponseSchema,
})

export const postV1ParentEndpointAttachmentsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      endpointAttachmentId: v.string(),
    }),
  ),
  json: GoogleCloudApigeeV1EndpointAttachmentSchema,
  response: GoogleLongrunningOperationSchema,
})

export const getV1ParentEntriesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: GoogleCloudApigeeV1ListKeyValueEntriesResponseSchema,
})

export const postV1ParentEntriesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudApigeeV1KeyValueEntrySchema,
  response: GoogleCloudApigeeV1KeyValueEntrySchema,
})

export const getV1ParentEnvgroupsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: GoogleCloudApigeeV1ListEnvironmentGroupsResponseSchema,
})

export const postV1ParentEnvgroupsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      name: v.string(),
    }),
  ),
  json: GoogleCloudApigeeV1EnvironmentGroupSchema,
  response: GoogleLongrunningOperationSchema,
})

export const postV1ParentEnvironmentsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      name: v.string(),
    }),
  ),
  json: GoogleCloudApigeeV1SecurityProfileEnvironmentAssociationSchema,
  response: GoogleCloudApigeeV1SecurityProfileEnvironmentAssociationSchema,
})

export const getV1ParentHostQueriesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      dataset: v.string(),
      envgroupHostname: v.string(),
      from: v.string(),
      inclQueriesWithoutReport: v.string(),
      status: v.string(),
      submittedBy: v.string(),
      to: v.string(),
    }),
  ),
  response: GoogleCloudApigeeV1ListAsyncQueriesResponseSchema,
})

export const postV1ParentHostQueriesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudApigeeV1QuerySchema,
  response: GoogleCloudApigeeV1AsyncQuerySchema,
})

export const getV1ParentHostSecurityReportsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      dataset: v.string(),
      envgroupHostname: v.string(),
      from: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      status: v.string(),
      submittedBy: v.string(),
      to: v.string(),
    }),
  ),
  response: GoogleCloudApigeeV1ListSecurityReportsResponseSchema,
})

export const postV1ParentHostSecurityReportsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudApigeeV1SecurityReportQuerySchema,
  response: GoogleCloudApigeeV1SecurityReportSchema,
})

export const getV1ParentInstancesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: GoogleCloudApigeeV1ListInstancesResponseSchema,
})

export const postV1ParentInstancesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudApigeeV1InstanceSchema,
  response: GoogleLongrunningOperationSchema,
})

export const postV1ParentKeysHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudApigeeV1DeveloperAppKeySchema,
  response: GoogleCloudApigeeV1DeveloperAppKeySchema,
})

export const postV1ParentKeysCreateHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudApigeeV1DeveloperAppKeySchema,
  response: GoogleCloudApigeeV1DeveloperAppKeySchema,
})

export const postV1ParentKeystoresHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      name: v.string(),
    }),
  ),
  json: GoogleCloudApigeeV1KeystoreSchema,
  response: GoogleCloudApigeeV1KeystoreSchema,
})

export const postV1ParentKeyvaluemapsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudApigeeV1KeyValueMapSchema,
  response: GoogleCloudApigeeV1KeyValueMapSchema,
})

export const getV1ParentNatAddressesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: GoogleCloudApigeeV1ListNatAddressesResponseSchema,
})

export const postV1ParentNatAddressesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudApigeeV1NatAddressSchema,
  response: GoogleLongrunningOperationSchema,
})

export const getV1ParentOverridesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: GoogleCloudApigeeV1ListTraceConfigOverridesResponseSchema,
})

export const postV1ParentOverridesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudApigeeV1TraceConfigOverrideSchema,
  response: GoogleCloudApigeeV1TraceConfigOverrideSchema,
})

export const getV1ParentQueriesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      dataset: v.string(),
      from: v.string(),
      inclQueriesWithoutReport: v.string(),
      status: v.string(),
      submittedBy: v.string(),
      to: v.string(),
    }),
  ),
  response: GoogleCloudApigeeV1ListAsyncQueriesResponseSchema,
})

export const postV1ParentQueriesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudApigeeV1QuerySchema,
  response: GoogleCloudApigeeV1AsyncQuerySchema,
})

export const getV1ParentRateplansHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      count: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      expand: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      orderBy: v.string(),
      startKey: v.string(),
      state: v.picklist(['STATE_UNSPECIFIED', 'DRAFT', 'PUBLISHED']),
    }),
  ),
  response: GoogleCloudApigeeV1ListRatePlansResponseSchema,
})

export const postV1ParentRateplansHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudApigeeV1RatePlanSchema,
  response: GoogleCloudApigeeV1RatePlanSchema,
})

export const postV1ParentReferencesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudApigeeV1ReferenceSchema,
  response: GoogleCloudApigeeV1ReferenceSchema,
})

export const getV1ParentReportsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      expand: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: GoogleCloudApigeeV1ListCustomReportsResponseSchema,
})

export const postV1ParentReportsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudApigeeV1CustomReportSchema,
  response: GoogleCloudApigeeV1CustomReportSchema,
})

export const getV1ParentResourcefilesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      type: v.string(),
    }),
  ),
  response: GoogleCloudApigeeV1ListEnvironmentResourcesResponseSchema,
})

export const postV1ParentResourcefilesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      name: v.string(),
      type: v.string(),
    }),
  ),
  json: GoogleApiHttpBodySchema,
  response: GoogleCloudApigeeV1ResourceFileSchema,
})

export const getV1ParentResourcefilesTypeHandler = defineHandler({
  param: v.object({ parent: v.string(), type: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: GoogleCloudApigeeV1ListEnvironmentResourcesResponseSchema,
})

export const getV1ParentResourcefilesTypeNameHandler = defineHandler({
  param: v.object({ parent: v.string(), type: v.string(), name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: GoogleApiHttpBodySchema,
})

export const putV1ParentResourcefilesTypeNameHandler = defineHandler({
  param: v.object({ parent: v.string(), type: v.string(), name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleApiHttpBodySchema,
  response: GoogleCloudApigeeV1ResourceFileSchema,
})

export const deleteV1ParentResourcefilesTypeNameHandler = defineHandler({
  param: v.object({ parent: v.string(), type: v.string(), name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: GoogleCloudApigeeV1ResourceFileSchema,
})

export const getV1ParentSecurityIncidentsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: GoogleCloudApigeeV1ListSecurityIncidentsResponseSchema,
})

export const getV1ParentSecurityProfilesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: GoogleCloudApigeeV1ListSecurityProfilesResponseSchema,
})

export const getV1ParentSecurityReportsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      dataset: v.string(),
      from: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      status: v.string(),
      submittedBy: v.string(),
      to: v.string(),
    }),
  ),
  response: GoogleCloudApigeeV1ListSecurityReportsResponseSchema,
})

export const postV1ParentSecurityReportsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudApigeeV1SecurityReportQuerySchema,
  response: GoogleCloudApigeeV1SecurityReportSchema,
})

export const getV1ParentSharedflowsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      includeMetaData: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      includeRevisions: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: GoogleCloudApigeeV1ListSharedFlowsResponseSchema,
})

export const postV1ParentSharedflowsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      action: v.string(),
      name: v.string(),
    }),
  ),
  json: GoogleApiHttpBodySchema,
  response: GoogleCloudApigeeV1SharedFlowRevisionSchema,
})

export const getV1ParentSubscriptionsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      count: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      startKey: v.string(),
    }),
  ),
  response: GoogleCloudApigeeV1ListDeveloperSubscriptionsResponseSchema,
})

export const postV1ParentSubscriptionsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudApigeeV1DeveloperSubscriptionSchema,
  response: GoogleCloudApigeeV1DeveloperSubscriptionSchema,
})

export const postV1ParentTargetserversHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      name: v.string(),
    }),
  ),
  json: GoogleCloudApigeeV1TargetServerSchema,
  response: GoogleCloudApigeeV1TargetServerSchema,
})

export const postV1ParentSubscribeHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: GoogleCloudApigeeV1SubscriptionSchema,
})

export const postV1ParentUnsubscribeHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudApigeeV1SubscriptionSchema,
  response: GoogleProtobufEmptySchema,
})

export const postV1ProfileEnvironmentComputeEnvironmentScoresHandler = defineHandler({
  param: v.object({ profileEnvironment: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudApigeeV1ComputeEnvironmentScoresRequestSchema,
  response: GoogleCloudApigeeV1ComputeEnvironmentScoresResponseSchema,
})

export const postV1ProjectProvisionOrganizationHandler = defineHandler({
  param: v.object({ project: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudApigeeV1ProvisionOrganizationRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const getV1ResourceGetIamPolicyHandler = defineHandler({
  param: v.object({ resource: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      'options.requestedPolicyVersion': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: GoogleIamV1PolicySchema,
})

export const postV1ResourceSetIamPolicyHandler = defineHandler({
  param: v.object({ resource: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleIamV1SetIamPolicyRequestSchema,
  response: GoogleIamV1PolicySchema,
})

export const postV1ResourceTestIamPermissionsHandler = defineHandler({
  param: v.object({ resource: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleIamV1TestIamPermissionsRequestSchema,
  response: GoogleIamV1TestIamPermissionsResponseSchema,
})
