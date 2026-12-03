import { t } from 'elysia'

export const EdgeConfigstoreBundleBadBundleViolationSchema = t.Object(
  {
    description: t.Optional(
      t.String({ description: 'A description of why the bundle is invalid and how to fix it.' }),
    ),
    filename: t.Optional(
      t.String({
        description:
          'The filename (including relative path from the bundle root) in which the error occurred.',
      }),
    ),
  },
  { description: 'A message type used to describe a single bundle validation error.' },
)

export const EdgeConfigstoreBundleBadBundleSchema = t.Object(
  {
    violations: t.Optional(
      t.Array(EdgeConfigstoreBundleBadBundleViolationSchema, {
        description: 'Describes all precondition violations.',
      }),
    ),
  },
  { description: 'Describes why a bundle is invalid. Intended for use in error details.' },
)

export const GoogleApiHttpBodySchema = t.Object(
  {
    contentType: t.Optional(
      t.String({
        description: 'The HTTP Content-Type header value specifying the content type of the body.',
      }),
    ),
    data: t.Optional(
      t.String({ format: 'byte', description: 'The HTTP request/response body as raw binary.' }),
    ),
    extensions: t.Optional(
      t.Array(t.Record(t.String(), t.Unknown()), {
        description:
          'Application specific response metadata. Must be set in the first response for streaming APIs.',
      }),
    ),
  },
  {
    description:
      "Message that represents an arbitrary HTTP body. It should only be used for payload formats that can't be represented as JSON, such as raw binary or an HTML page. This message can be used both in streaming and non-streaming API methods in the request as well as the response. It can be used as a top-level request field, which is convenient if one wants to extract parameters from either the URL or HTTP template into the request fields and also want access to the raw HTTP body. Example: message GetResourceRequest { // A unique request id. string request_id = 1; // The raw HTTP body is bound to this field. google.api.HttpBody http_body = 2; } service ResourceService { rpc GetResource(GetResourceRequest) returns (google.api.HttpBody); rpc UpdateResource(google.api.HttpBody) returns (google.protobuf.Empty); } Example with streaming methods: service CaldavService { rpc GetCalendar(stream google.api.HttpBody) returns (stream google.api.HttpBody); rpc UpdateCalendar(stream google.api.HttpBody) returns (stream google.api.HttpBody); } Use of this type only changes how the request and response bodies are handled, all other features will continue to work unchanged.",
  },
)

export const GoogleCloudApigeeV1AccessGetSchema = t.Object(
  { name: t.Optional(t.String()), value: t.Optional(t.String()) },
  {
    description: 'Get action. For example, "Get" : { "name" : "target.name", "value" : "default" }',
  },
)

export const GoogleCloudApigeeV1AccessRemoveSchema = t.Object(
  { name: t.Optional(t.String()), success: t.Optional(t.Boolean()) },
  {
    description:
      'Remove action. For example, "Remove" : { "name" : "target.name", "success" : true }',
  },
)

export const GoogleCloudApigeeV1AccessSetSchema = t.Object(
  { name: t.Optional(t.String()), success: t.Optional(t.Boolean()), value: t.Optional(t.String()) },
  {
    description:
      'Set action. For example, "Set" : { "name" : "target.name", "success" : true, "value" : "default" }',
  },
)

export const GoogleCloudApigeeV1AccessSchema = t.Object({
  Get: t.Optional(GoogleCloudApigeeV1AccessGetSchema),
  Remove: t.Optional(GoogleCloudApigeeV1AccessRemoveSchema),
  Set: t.Optional(GoogleCloudApigeeV1AccessSetSchema),
})

export const GoogleCloudApigeeV1ActivateNatAddressRequestSchema = t.Object(
  {},
  { description: 'Request for ActivateNatAddressRequest. Activate the nat address request.' },
)

export const GoogleCloudApigeeV1AdvancedApiOpsConfigSchema = t.Object(
  {
    enabled: t.Optional(
      t.Boolean({
        description: 'Flag that specifies whether the Advanced API Ops add-on is enabled.',
      }),
    ),
  },
  { description: 'Configuration for the Advanced API Ops add-on.' },
)

export const GoogleCloudApigeeV1ApiSecurityConfigSchema = t.Object(
  {
    enabled: t.Optional(
      t.Boolean({ description: 'Flag that specifies whether the API security add-on is enabled.' }),
    ),
    expiresAt: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Time at which the API Security add-on expires in in milliseconds since epoch. If unspecified, the add-on will never expire.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Configurations of the API Security add-on.' },
)

export const GoogleCloudApigeeV1ConnectorsPlatformConfigSchema = t.Object(
  {
    enabled: t.Optional(
      t.Boolean({
        description: 'Flag that specifies whether the Connectors Platform add-on is enabled.',
      }),
    ),
    expiresAt: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Time at which the Connectors Platform add-on expires in milliseconds since epoch. If unspecified, the add-on will never expire.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Configuration for the Connectors Platform add-on.' },
)

export const GoogleCloudApigeeV1IntegrationConfigSchema = t.Object(
  {
    enabled: t.Optional(
      t.Boolean({ description: 'Flag that specifies whether the Integration add-on is enabled.' }),
    ),
  },
  { description: 'Configuration for the Integration add-on.' },
)

export const GoogleCloudApigeeV1MonetizationConfigSchema = t.Object(
  {
    enabled: t.Optional(
      t.Boolean({ description: 'Flag that specifies whether the Monetization add-on is enabled.' }),
    ),
  },
  { description: 'Configuration for the Monetization add-on.' },
)

export const GoogleCloudApigeeV1AddonsConfigSchema = t.Object(
  {
    advancedApiOpsConfig: t.Optional(GoogleCloudApigeeV1AdvancedApiOpsConfigSchema),
    apiSecurityConfig: t.Optional(GoogleCloudApigeeV1ApiSecurityConfigSchema),
    connectorsPlatformConfig: t.Optional(GoogleCloudApigeeV1ConnectorsPlatformConfigSchema),
    integrationConfig: t.Optional(GoogleCloudApigeeV1IntegrationConfigSchema),
    monetizationConfig: t.Optional(GoogleCloudApigeeV1MonetizationConfigSchema),
  },
  { description: 'Add-on configurations for the Apigee organization.' },
)

export const GoogleTypeMoneySchema = t.Object(
  {
    currencyCode: t.Optional(
      t.String({ description: 'The three-letter currency code defined in ISO 4217.' }),
    ),
    nanos: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Number of nano (10^-9) units of the amount. The value must be between -999,999,999 and +999,999,999 inclusive. If `units` is positive, `nanos` must be positive or zero. If `units` is zero, `nanos` can be positive, zero, or negative. If `units` is negative, `nanos` must be negative or zero. For example $-1.75 is represented as `units`=-1 and `nanos`=-750,000,000.',
      }),
    ),
    units: t.Optional(
      t.String({
        description:
          'The whole units of the amount. For example if `currencyCode` is `"USD"`, then 1 unit is one US dollar.',
      }),
    ),
  },
  { description: 'Represents an amount of money with its currency type.' },
)

export const GoogleCloudApigeeV1AdjustDeveloperBalanceRequestSchema = t.Object(
  { adjustment: t.Optional(GoogleTypeMoneySchema) },
  { description: 'Request for AdjustDeveloperBalance.' },
)

export const GoogleCloudApigeeV1CertInfoSchema = t.Object(
  {
    basicConstraints: t.Optional(t.String({ description: 'X.509 basic constraints extension.' })),
    expiryDate: t.Optional(
      t.String({ description: 'X.509 `notAfter` validity period in milliseconds since epoch.' }),
    ),
    isValid: t.Optional(
      t.String({
        description:
          'Flag that specifies whether the certificate is valid. Flag is set to `Yes` if the certificate is valid, `No` if expired, or `Not yet` if not yet valid.',
      }),
    ),
    issuer: t.Optional(t.String({ description: 'X.509 issuer.' })),
    publicKey: t.Optional(
      t.String({ description: 'Public key component of the X.509 subject public key info.' }),
    ),
    serialNumber: t.Optional(t.String({ description: 'X.509 serial number.' })),
    sigAlgName: t.Optional(t.String({ description: 'X.509 signatureAlgorithm.' })),
    subject: t.Optional(t.String({ description: 'X.509 subject.' })),
    subjectAlternativeNames: t.Optional(
      t.Array(t.String(), { description: 'X.509 subject alternative names (SANs) extension.' }),
    ),
    validFrom: t.Optional(
      t.String({ description: 'X.509 `notBefore` validity period in milliseconds since epoch.' }),
    ),
    version: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'X.509 version.',
      }),
    ),
  },
  { description: 'X.509 certificate as defined in RFC 5280.' },
)

export const GoogleCloudApigeeV1CertificateSchema = t.Object({
  certInfo: t.Optional(
    t.Array(GoogleCloudApigeeV1CertInfoSchema, {
      description: 'Chain of certificates under this name.',
    }),
  ),
})

export const GoogleCloudApigeeV1AliasSchema = t.Object(
  {
    alias: t.Optional(
      t.String({
        description:
          'Resource ID for this alias. Values must match the regular expression `[^/]{1,255}`.',
      }),
    ),
    certsInfo: t.Optional(GoogleCloudApigeeV1CertificateSchema),
    type: t.Optional(
      t.UnionEnum(['ALIAS_TYPE_UNSPECIFIED', 'CERT', 'KEY_CERT'], {
        description: 'Type of alias.',
        default: undefined,
      }),
    ),
  },
  { description: 'Reference to a certificate or key/certificate pair.' },
)

export const GoogleCloudApigeeV1AliasRevisionConfigSchema = t.Object({
  location: t.Optional(
    t.String({
      description: 'Location of the alias file. For example, a Google Cloud Storage URI.',
    }),
  ),
  name: t.Optional(
    t.String({
      description:
        'Name of the alias revision included in the keystore in the following format: `organizations/{org}/environments/{env}/keystores/{keystore}/aliases/{alias}/revisions/{rev}`',
    }),
  ),
  type: t.Optional(
    t.UnionEnum(['ALIAS_TYPE_UNSPECIFIED', 'CERT', 'KEY_CERT'], { default: undefined }),
  ),
})

export const GoogleCloudApigeeV1ApiCategoryDataSchema = t.Object(
  {
    id: t.Optional(t.String({ description: 'ID of the category (a UUID).' })),
    name: t.Optional(t.String({ description: 'Name of the category.' })),
    siteId: t.Optional(t.String({ description: 'Name of the portal.' })),
    updateTime: t.Optional(
      t.String({ description: 'Time the category was last modified in milliseconds since epoch.' }),
    ),
  },
  { description: 'the Api category resource.' },
)

export const GoogleCloudApigeeV1ApiCategorySchema = t.Object(
  {
    data: t.Optional(GoogleCloudApigeeV1ApiCategoryDataSchema),
    errorCode: t.Optional(
      t.String({ description: 'ID that can be used to find errors in the log files.' }),
    ),
    message: t.Optional(t.String({ description: 'Description of the operation.' })),
    requestId: t.Optional(
      t.String({ description: 'ID that can be used to find request details in the log files.' }),
    ),
    status: t.Optional(t.String({ description: 'Status of the operation.' })),
  },
  { description: 'the Api category resource wrapped with response status, error_code etc.' },
)

export const GoogleCloudApigeeV1AttributeSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'API key of the attribute.' })),
    value: t.Optional(t.String({ description: 'Value of the attribute.' })),
  },
  { description: 'Key-value pair to store extra metadata.' },
)

export const GoogleCloudApigeeV1GraphQLOperationSchema = t.Object(
  {
    operation: t.Optional(
      t.String({
        description:
          'GraphQL operation name. The name and operation type will be used to apply quotas. If no name is specified, the quota will be applied to all GraphQL operations irrespective of their operation names in the payload.',
      }),
    ),
    operationTypes: t.Optional(
      t.Array(t.String(), {
        description:
          'Required. GraphQL operation types. Valid values include `query` or `mutation`. **Note**: Apigee does not currently support `subscription` types.',
      }),
    ),
  },
  {
    description:
      'Represents the pairing of GraphQL operation types and the GraphQL operation name.',
  },
)

export const GoogleCloudApigeeV1QuotaSchema = t.Object(
  {
    interval: t.Optional(
      t.String({
        description:
          'Required. Time interval over which the number of request messages is calculated.',
      }),
    ),
    limit: t.Optional(
      t.String({
        description:
          'Required. Upper limit allowed for the time interval and time unit specified. Requests exceeding this limit will be rejected.',
      }),
    ),
    timeUnit: t.Optional(
      t.String({
        description:
          'Time unit defined for the `interval`. Valid values include `minute`, `hour`, `day`, or `month`. If `limit` and `interval` are valid, the default value is `hour`; otherwise, the default is null.',
      }),
    ),
  },
  {
    description:
      'Quota contains the essential parameters needed that can be applied on the resources, methods, API source combination associated with this API product. While Quota is optional, setting it prevents requests from exceeding the provisioned parameters.',
  },
)

export const GoogleCloudApigeeV1GraphQLOperationConfigSchema = t.Object(
  {
    apiSource: t.Optional(
      t.String({
        description:
          'Required. Name of the API proxy endpoint or remote service with which the GraphQL operation and quota are associated.',
      }),
    ),
    attributes: t.Optional(
      t.Array(GoogleCloudApigeeV1AttributeSchema, {
        description: 'Custom attributes associated with the operation.',
      }),
    ),
    operations: t.Optional(
      t.Array(GoogleCloudApigeeV1GraphQLOperationSchema, {
        description:
          'Required. List of GraphQL name/operation type pairs for the proxy or remote service to which quota will be applied. If only operation types are specified, the quota will be applied to all GraphQL requests irrespective of the GraphQL name. **Note**: Currently, you can specify only a single GraphQLOperation. Specifying more than one will cause the operation to fail.',
      }),
    ),
    quota: t.Optional(GoogleCloudApigeeV1QuotaSchema),
  },
  {
    description:
      'Binds the resources in a proxy or remote service with the GraphQL operation and its associated quota enforcement.',
  },
)

export const GoogleCloudApigeeV1GraphQLOperationGroupSchema = t.Object(
  {
    operationConfigType: t.Optional(
      t.String({
        description:
          'Flag that specifies whether the configuration is for Apigee API proxy or a remote service. Valid values include `proxy` or `remoteservice`. Defaults to `proxy`. Set to `proxy` when Apigee API proxies are associated with the API product. Set to `remoteservice` when non-Apigee proxies like Istio-Envoy are associated with the API product.',
      }),
    ),
    operationConfigs: t.Optional(
      t.Array(GoogleCloudApigeeV1GraphQLOperationConfigSchema, {
        description:
          'Required. List of operation configurations for either Apigee API proxies or other remote services that are associated with this API product.',
      }),
    ),
  },
  {
    description:
      'List of graphQL operation configuration details associated with Apigee API proxies or remote services. Remote services are non-Apigee proxies, such as Istio-Envoy.',
  },
)

export const GoogleCloudApigeeV1OperationSchema = t.Object(
  {
    methods: t.Optional(
      t.Array(t.String(), {
        description:
          'methods refers to the REST verbs as in https://www.w3.org/Protocols/rfc2616/rfc2616-sec9.html. When none specified, all verb types are allowed.',
      }),
    ),
    resource: t.Optional(
      t.String({
        description:
          'Required. REST resource path associated with the API proxy or remote service.',
      }),
    ),
  },
  {
    description:
      'Represents the pairing of REST resource path and the actions (verbs) allowed on the resource path.',
  },
)

export const GoogleCloudApigeeV1OperationConfigSchema = t.Object(
  {
    apiSource: t.Optional(
      t.String({
        description:
          'Required. Name of the API proxy or remote service with which the resources, methods, and quota are associated.',
      }),
    ),
    attributes: t.Optional(
      t.Array(GoogleCloudApigeeV1AttributeSchema, {
        description: 'Custom attributes associated with the operation.',
      }),
    ),
    operations: t.Optional(
      t.Array(GoogleCloudApigeeV1OperationSchema, {
        description:
          'List of resource/method pairs for the API proxy or remote service to which quota will applied. **Note**: Currently, you can specify only a single resource/method pair. The call will fail if more than one resource/method pair is provided.',
      }),
    ),
    quota: t.Optional(GoogleCloudApigeeV1QuotaSchema),
  },
  {
    description:
      'Binds the resources in an API proxy or remote service with the allowed REST methods and associated quota enforcement.',
  },
)

export const GoogleCloudApigeeV1OperationGroupSchema = t.Object(
  {
    operationConfigType: t.Optional(
      t.String({
        description:
          'Flag that specifes whether the configuration is for Apigee API proxy or a remote service. Valid values include `proxy` or `remoteservice`. Defaults to `proxy`. Set to `proxy` when Apigee API proxies are associated with the API product. Set to `remoteservice` when non-Apigee proxies like Istio-Envoy are associated with the API product.',
      }),
    ),
    operationConfigs: t.Optional(
      t.Array(GoogleCloudApigeeV1OperationConfigSchema, {
        description:
          'Required. List of operation configurations for either Apigee API proxies or other remote services that are associated with this API product.',
      }),
    ),
  },
  {
    description:
      'List of operation configuration details associated with Apigee API proxies or remote services. Remote services are non-Apigee proxies, such as Istio-Envoy.',
  },
)

export const GoogleCloudApigeeV1ApiProductSchema = t.Object({
  apiResources: t.Optional(
    t.Array(t.String(), {
      description:
        'Comma-separated list of API resources to be bundled in the API product. By default, the resource paths are mapped from the `proxy.pathsuffix` variable. The proxy path suffix is defined as the URI fragment following the ProxyEndpoint base path. For example, if the `apiResources` element is defined to be `/forecastrss` and the base path defined for the API proxy is `/weather`, then only requests to `/weather/forecastrss` are permitted by the API product. You can select a specific path, or you can select all subpaths with the following wildcard: - `/**`: Indicates that all sub-URIs are included. - `/*` : Indicates that only URIs one level down are included. By default, / supports the same resources as /** as well as the base path defined by the API proxy. For example, if the base path of the API proxy is `/v1/weatherapikey`, then the API product supports requests to `/v1/weatherapikey` and to any sub-URIs, such as `/v1/weatherapikey/forecastrss`, `/v1/weatherapikey/region/CA`, and so on. For more information, see Managing API products.',
    }),
  ),
  approvalType: t.Optional(
    t.String({
      description:
        'Flag that specifies how API keys are approved to access the APIs defined by the API product. If set to `manual`, the consumer key is generated and returned in "pending" state. In this case, the API keys won\'t work until they have been explicitly approved. If set to `auto`, the consumer key is generated and returned in "approved" state and can be used immediately. **Note:** Typically, `auto` is used to provide access to free or trial API products that provide limited quota or capabilities.',
    }),
  ),
  attributes: t.Optional(
    t.Array(GoogleCloudApigeeV1AttributeSchema, {
      description:
        'Array of attributes that may be used to extend the default API product profile with customer-specific metadata. You can specify a maximum of 18 attributes. Use this property to specify the access level of the API product as either `public`, `private`, or `internal`. Only products marked `public` are available to developers in the Apigee developer portal. For example, you can set a product to `internal` while it is in development and then change access to `public` when it is ready to release on the portal. API products marked as `private` do not appear on the portal, but can be accessed by external developers.',
    }),
  ),
  createdAt: t.Optional(
    t.String({
      description: 'Response only. Creation time of this environment as milliseconds since epoch.',
    }),
  ),
  description: t.Optional(
    t.String({
      description:
        'Description of the API product. Include key information about the API product that is not captured by other fields.',
    }),
  ),
  displayName: t.Optional(
    t.String({
      description:
        'Name displayed in the UI or developer portal to developers registering for API access.',
    }),
  ),
  environments: t.Optional(
    t.Array(t.String(), {
      description:
        'Comma-separated list of environment names to which the API product is bound. Requests to environments that are not listed are rejected. By specifying one or more environments, you can bind the resources listed in the API product to a specific environment, preventing developers from accessing those resources through API proxies deployed in another environment. This setting is used, for example, to prevent resources associated with API proxies in `prod` from being accessed by API proxies deployed in `test`.',
    }),
  ),
  graphqlOperationGroup: t.Optional(GoogleCloudApigeeV1GraphQLOperationGroupSchema),
  lastModifiedAt: t.Optional(
    t.String({
      description: 'Response only. Modified time of this environment as milliseconds since epoch.',
    }),
  ),
  name: t.Optional(
    t.String({
      description:
        'Internal name of the API product. Characters you can use in the name are restricted to: `A-Z0-9._\\-$ %`. **Note:** The internal name cannot be edited when updating the API product.',
    }),
  ),
  operationGroup: t.Optional(GoogleCloudApigeeV1OperationGroupSchema),
  proxies: t.Optional(
    t.Array(t.String(), {
      description:
        'Comma-separated list of API proxy names to which this API product is bound. By specifying API proxies, you can associate resources in the API product with specific API proxies, preventing developers from accessing those resources through other API proxies. Apigee rejects requests to API proxies that are not listed. **Note:** The API proxy names must already exist in the specified environment as they will be validated upon creation.',
    }),
  ),
  quota: t.Optional(
    t.String({
      description:
        'Number of request messages permitted per app by this API product for the specified `quotaInterval` and `quotaTimeUnit`. For example, a `quota` of 50, for a `quotaInterval` of 12 and a `quotaTimeUnit` of hours means 50 requests are allowed every 12 hours.',
    }),
  ),
  quotaCounterScope: t.Optional(
    t.UnionEnum(['QUOTA_COUNTER_SCOPE_UNSPECIFIED', 'PROXY', 'OPERATION'], {
      description:
        'Scope of the quota decides how the quota counter gets applied and evaluate for quota violation. If the Scope is set as PROXY, then all the operations defined for the APIproduct that are associated with the same proxy will share the same quota counter set at the APIproduct level, making it a global counter at a proxy level. If the Scope is set as OPERATION, then each operations get the counter set at the API product dedicated, making it a local counter. Note that, the QuotaCounterScope applies only when an operation does not have dedicated quota set for itself.',
      default: undefined,
    }),
  ),
  quotaInterval: t.Optional(
    t.String({
      description: 'Time interval over which the number of request messages is calculated.',
    }),
  ),
  quotaTimeUnit: t.Optional(
    t.String({
      description:
        'Time unit defined for the `quotaInterval`. Valid values include `minute`, `hour`, `day`, or `month`.',
    }),
  ),
  scopes: t.Optional(
    t.Array(t.String(), {
      description:
        'Comma-separated list of OAuth scopes that are validated at runtime. Apigee validates that the scopes in any access token presented match the scopes defined in the OAuth policy associated with the API product.',
    }),
  ),
})

export const GoogleCloudApigeeV1ApiProductRefSchema = t.Object({
  apiproduct: t.Optional(t.String({ description: 'Name of the API product.' })),
  status: t.Optional(
    t.String({
      description: 'Status of the API product. Valid values are `approved` or `revoked`.',
    }),
  ),
})

export const GoogleCloudApigeeV1EntityMetadataSchema = t.Object(
  {
    createdAt: t.Optional(
      t.String({
        description: 'Time at which the API proxy was created, in milliseconds since epoch.',
      }),
    ),
    lastModifiedAt: t.Optional(
      t.String({
        description:
          'Time at which the API proxy was most recently modified, in milliseconds since epoch.',
      }),
    ),
    subType: t.Optional(t.String({ description: 'The type of entity described' })),
  },
  { description: 'Metadata common to many entities in this API.' },
)

export const GoogleCloudApigeeV1ApiProxySchema = t.Object(
  {
    apiProxyType: t.ReadonlyOptional(
      t.UnionEnum(['API_PROXY_TYPE_UNSPECIFIED', 'PROGRAMMABLE', 'CONFIGURABLE'], {
        description: 'Output only. The type of the API proxy.',
        readOnly: true,
        default: undefined,
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), { description: 'User labels applied to this API Proxy.' }),
    ),
    latestRevisionId: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The id of the most recently created revision for this api proxy.',
        readOnly: true,
      }),
    ),
    metaData: t.ReadonlyOptional(GoogleCloudApigeeV1EntityMetadataSchema),
    name: t.ReadonlyOptional(
      t.String({ description: 'Output only. Name of the API proxy.', readOnly: true }),
    ),
    readOnly: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Output only. Whether this proxy is read-only. A read-only proxy cannot have new revisions created through calls to CreateApiProxyRevision. A proxy is read-only if it was generated by an archive.',
        readOnly: true,
      }),
    ),
    revision: t.ReadonlyOptional(
      t.Array(t.String(), {
        description: 'Output only. List of revisions defined for the API proxy.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Metadata describing the API proxy' },
)

export const GoogleCloudApigeeV1ConfigVersionSchema = t.Object(
  {
    majorVersion: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Major version of the API proxy configuration schema.',
      }),
    ),
    minorVersion: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Minor version of the API proxy configuration schema.',
      }),
    ),
  },
  {
    description: 'Version of the API proxy configuration schema. Currently, only 4.0 is supported.',
  },
)

export const GoogleCloudApigeeV1ResourceFileSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'ID of the resource file.' })),
    type: t.Optional(t.String({ description: 'Resource file type. {{ resource_file_type }}' })),
  },
  { description: 'Metadata about a resource file.' },
)

export const GoogleCloudApigeeV1ResourceFilesSchema = t.Object(
  {
    resourceFile: t.Optional(
      t.Array(GoogleCloudApigeeV1ResourceFileSchema, { description: 'List of resource files.' }),
    ),
  },
  { description: 'List of resource files.' },
)

export const GoogleCloudApigeeV1ApiProxyRevisionSchema = t.Object(
  {
    archive: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The archive that generated this proxy revision. This field is only present on proxy revisions that were generated by an archive. Proxies generated by archives cannot be updated, deleted, or deployed to other environments. Format: `organizations/*/environments/*/archiveDeployments/*`',
        readOnly: true,
      }),
    ),
    basepaths: t.Optional(t.Array(t.String(), { description: 'Base URL of the API proxy.' })),
    configurationVersion: t.Optional(GoogleCloudApigeeV1ConfigVersionSchema),
    contextInfo: t.Optional(
      t.String({ description: 'Revision number, app name, and organization for the API proxy.' }),
    ),
    createdAt: t.Optional(
      t.String({
        description: 'Time that the API proxy revision was created in milliseconds since epoch.',
      }),
    ),
    description: t.Optional(t.String({ description: 'Description of the API proxy revision.' })),
    displayName: t.Optional(t.String({ description: 'Human-readable name of the API proxy.' })),
    entityMetaDataAsProperties: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'Metadata describing the API proxy revision as a key-value map.',
      }),
    ),
    integrationEndpoints: t.Optional(
      t.Array(t.String(), {
        description:
          "List of IntegrationEndpoints in the '/integration-endpoints' directory of the API proxy. This is a 'manifest' setting designed to provide visibility into the contents of the API proxy.",
      }),
    ),
    lastModifiedAt: t.Optional(
      t.String({
        description:
          'Time that the API proxy revision was last modified in milliseconds since epoch.',
      }),
    ),
    name: t.Optional(t.String({ description: 'Name of the API proxy.' })),
    policies: t.Optional(
      t.Array(t.String(), {
        description: 'List of policy names included in the API proxy revision..',
      }),
    ),
    proxies: t.Optional(
      t.Array(t.String(), {
        description: 'List of proxy names included in the API proxy revision.',
      }),
    ),
    proxyEndpoints: t.Optional(
      t.Array(t.String(), {
        description:
          "List of ProxyEndpoints in the `/proxies` directory of the API proxy. Typically, this element is included only when the API proxy was created using the Edge UI. This is a 'manifest' setting designed to provide visibility into the contents of the API proxy.",
      }),
    ),
    resourceFiles: t.Optional(GoogleCloudApigeeV1ResourceFilesSchema),
    resources: t.Optional(
      t.Array(t.String(), {
        description:
          'List of the resources included in the API proxy revision formatted as "{type}://{name}".',
      }),
    ),
    revision: t.Optional(t.String({ description: 'API proxy revision.' })),
    sharedFlows: t.Optional(
      t.Array(t.String(), {
        description: 'List of the shared flows included in the API proxy revision.',
      }),
    ),
    spec: t.Optional(
      t.String({
        description:
          'OpenAPI Specification that is associated with the API proxy. The value is set to a URL or to a path in the specification store.',
      }),
    ),
    targetEndpoints: t.Optional(
      t.Array(t.String(), {
        description:
          "List of TargetEndpoints in the `/targets` directory of the API proxy. Typically, this element is included only when the API proxy was created using the Edge UI. This is a 'manifest' setting designed to provide visibility into the contents of the API proxy.",
      }),
    ),
    targetServers: t.Optional(
      t.Array(t.String(), {
        description:
          "List of TargetServers referenced in any TargetEndpoint in the API proxy. Typically, you will see this element only when the API proxy was created using the Edge UI. This is a 'manifest' setting designed to provide visibility into the contents of the API proxy.",
      }),
    ),
    targets: t.Optional(
      t.Array(t.String(), {
        description: 'List of the targets included in the API proxy revision.',
      }),
    ),
    teams: t.Optional(
      t.Array(t.String(), { description: 'List of the teams included in the API proxy revision.' }),
    ),
    type: t.Optional(
      t.String({
        description:
          'Type. Set to `Application`. Maintained for compatibility with the Apigee Edge API.',
      }),
    ),
  },
  { description: 'API proxy revision.' },
)

export const GoogleCloudApigeeV1ApiResponseWrapperSchema = t.Object({
  errorCode: t.Optional(
    t.String({ description: 'ID that can be used to find errors in the log files.' }),
  ),
  message: t.Optional(t.String({ description: 'Description of the operation.' })),
  requestId: t.Optional(
    t.String({ description: 'ID that can be used to find request details in the log files.' }),
  ),
  status: t.Optional(t.String({ description: 'Status of the operation.' })),
})

export const GoogleCloudApigeeV1ApiSecurityRuntimeConfigSchema = t.Object(
  {
    location: t.Optional(
      t.Array(t.String(), {
        description: 'A list of up to 5 Cloud Storage Blobs that contain SecurityActions.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Name of the environment API Security Runtime configuration resource. Format: `organizations/{org}/environments/{env}/apiSecurityRuntimeConfig`',
      }),
    ),
    revisionId: t.Optional(
      t.String({
        description:
          'Revision ID of the API Security Runtime configuration. The higher the value, the more recently the configuration was deployed.',
      }),
    ),
    uid: t.Optional(
      t.String({
        description:
          'Unique ID for the API Security Runtime configuration. The ID will only change if the environment is deleted and recreated.',
      }),
    ),
    updateTime: t.Optional(
      t.String({ description: 'Time that the API Security Runtime configuration was updated.' }),
    ),
  },
  {
    description:
      'Response for GetApiSecurityRuntimeConfig[EnvironmentService.GetApiSecurityRuntimeConfig].',
  },
)

export const GoogleCloudApigeeV1CredentialSchema = t.Object({
  apiProducts: t.Optional(
    t.Array(GoogleCloudApigeeV1ApiProductRefSchema, {
      description: 'List of API products this credential can be used for.',
    }),
  ),
  attributes: t.Optional(
    t.Array(GoogleCloudApigeeV1AttributeSchema, {
      description: 'List of attributes associated with this credential.',
    }),
  ),
  consumerKey: t.Optional(t.String({ description: 'Consumer key.' })),
  consumerSecret: t.Optional(t.String({ description: 'Secret key.' })),
  expiresAt: t.Optional(
    t.String({ description: 'Time the credential will expire in milliseconds since epoch.' }),
  ),
  issuedAt: t.Optional(
    t.String({ description: 'Time the credential was issued in milliseconds since epoch.' }),
  ),
  scopes: t.Optional(
    t.Array(t.String(), {
      description:
        'List of scopes to apply to the app. Specified scopes must already exist on the API product that you associate with the app.',
    }),
  ),
  status: t.Optional(
    t.String({
      description: 'Status of the credential. Valid values include `approved` or `revoked`.',
    }),
  ),
})

export const GoogleCloudApigeeV1AppSchema = t.Object({
  apiProducts: t.Optional(
    t.Array(GoogleCloudApigeeV1ApiProductRefSchema, {
      description: 'List of API products associated with the app.',
    }),
  ),
  appId: t.Optional(t.String({ description: 'ID of the app.' })),
  attributes: t.Optional(
    t.Array(GoogleCloudApigeeV1AttributeSchema, { description: 'List of attributes.' }),
  ),
  callbackUrl: t.Optional(
    t.String({
      description:
        'Callback URL used by OAuth 2.0 authorization servers to communicate authorization codes back to apps.',
    }),
  ),
  companyName: t.Optional(t.String({ description: 'Name of the company that owns the app.' })),
  createdAt: t.ReadonlyOptional(
    t.String({ description: 'Output only. Unix time when the app was created.', readOnly: true }),
  ),
  credentials: t.ReadonlyOptional(
    t.Array(GoogleCloudApigeeV1CredentialSchema, {
      description:
        'Output only. Set of credentials for the app. Credentials are API key/secret pairs associated with API products.',
      readOnly: true,
    }),
  ),
  developerId: t.Optional(t.String({ description: 'ID of the developer.' })),
  keyExpiresIn: t.Optional(
    t.String({
      description:
        "Duration, in milliseconds, of the consumer key that will be generated for the app. The default value, -1, indicates an infinite validity period. Once set, the expiration can't be updated. json key: keyExpiresIn",
    }),
  ),
  lastModifiedAt: t.ReadonlyOptional(
    t.String({
      description: 'Output only. Last modified time as milliseconds since epoch.',
      readOnly: true,
    }),
  ),
  name: t.Optional(t.String({ description: 'Name of the app.' })),
  scopes: t.Optional(
    t.Array(t.String(), {
      description:
        'Scopes to apply to the app. The specified scope names must already exist on the API product that you associate with the app.',
    }),
  ),
  status: t.Optional(t.String({ description: 'Status of the credential.' })),
})

export const GoogleCloudApigeeV1ArchiveDeploymentSchema = t.Object(
  {
    createdAt: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The time at which the Archive Deployment was created in milliseconds since the epoch.',
        readOnly: true,
      }),
    ),
    gcsUri: t.Optional(
      t.String({
        description:
          'Input only. The Google Cloud Storage signed URL returned from GenerateUploadUrl and used to upload the Archive zip file.',
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'User-supplied key-value pairs used to organize ArchiveDeployments. Label keys must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: \\p{Ll}\\p{Lo}{0,62} Label values must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: [\\p{Ll}\\p{Lo}\\p{N}_-]{0,63} No more than 64 labels can be associated with a given store.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Name of the Archive Deployment in the following format: `organizations/{org}/environments/{env}/archiveDeployments/{id}`.',
      }),
    ),
    operation: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. A reference to the LRO that created this Archive Deployment in the following format: `organizations/{org}/operations/{id}`',
        readOnly: true,
      }),
    ),
    updatedAt: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The time at which the Archive Deployment was updated in milliseconds since the epoch.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Archive Deployment information.' },
)

export const GoogleCloudApigeeV1QueryMetadataSchema = t.Object({
  dimensions: t.Optional(t.Array(t.String(), { description: 'Dimensions of the AsyncQuery.' })),
  endTimestamp: t.Optional(t.String({ description: 'End timestamp of the query range.' })),
  metrics: t.Optional(
    t.Array(t.String(), {
      description:
        'Metrics of the AsyncQuery. Example: ["name:message_count,func:sum,alias:sum_message_count"]',
    }),
  ),
  outputFormat: t.Optional(t.String({ description: 'Output format.' })),
  startTimestamp: t.Optional(t.String({ description: 'Start timestamp of the query range.' })),
  timeUnit: t.Optional(t.String({ description: 'Query GroupBy time unit.' })),
})

export const GoogleCloudApigeeV1AsyncQueryResultSchema = t.Object({
  expires: t.Optional(
    t.String({ description: 'Query result will be unaccessable after this time.' }),
  ),
  self: t.Optional(
    t.String({
      description:
        'Self link of the query results. Example: `/organizations/myorg/environments/myenv/queries/9cfc0d85-0f30-46d6-ae6f-318d0cb961bd/result` or following format if query is running at host level: `/organizations/myorg/hostQueries/9cfc0d85-0f30-46d6-ae6f-318d0cb961bd/result`',
    }),
  ),
})

export const GoogleCloudApigeeV1AsyncQuerySchema = t.Object({
  created: t.Optional(t.String({ description: 'Creation time of the query.' })),
  envgroupHostname: t.Optional(
    t.String({ description: 'Hostname is available only when query is executed at host level.' }),
  ),
  error: t.Optional(t.String({ description: 'Error is set when query fails.' })),
  executionTime: t.Optional(
    t.String({ description: 'ExecutionTime is available only after the query is completed.' }),
  ),
  name: t.Optional(t.String({ description: 'Asynchronous Query Name.' })),
  queryParams: t.Optional(GoogleCloudApigeeV1QueryMetadataSchema),
  reportDefinitionId: t.Optional(t.String({ description: 'Asynchronous Report ID.' })),
  result: t.Optional(GoogleCloudApigeeV1AsyncQueryResultSchema),
  resultFileSize: t.Optional(
    t.String({ description: 'ResultFileSize is available only after the query is completed.' }),
  ),
  resultRows: t.Optional(
    t.String({ description: 'ResultRows is available only after the query is completed.' }),
  ),
  self: t.Optional(
    t.String({
      description:
        'Self link of the query. Example: `/organizations/myorg/environments/myenv/queries/9cfc0d85-0f30-46d6-ae6f-318d0cb961bd` or following format if query is running at host level: `/organizations/myorg/hostQueries/9cfc0d85-0f30-46d6-ae6f-318d0cb961bd`',
    }),
  ),
  state: t.Optional(
    t.String({ description: 'Query state could be "enqueued", "running", "completed", "failed".' }),
  ),
  updated: t.Optional(t.String({ description: 'Last updated timestamp for the query.' })),
})

export const GoogleCloudApigeeV1AsyncQueryResultViewSchema = t.Object({
  code: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Error code when there is a failure.',
    }),
  ),
  error: t.Optional(t.String({ description: 'Error message when there is a failure.' })),
  metadata: t.Optional(GoogleCloudApigeeV1QueryMetadataSchema),
  rows: t.Optional(
    t.Array(t.Unknown(), {
      description:
        'Rows of query result. Each row is a JSON object. Example: {sum(message_count): 1, developer_app: "(not set)",…}',
    }),
  ),
  state: t.Optional(t.String({ description: 'State of retrieving ResultView.' })),
})

export const GoogleCloudApigeeV1AttributesSchema = t.Object({
  attribute: t.Optional(
    t.Array(GoogleCloudApigeeV1AttributeSchema, { description: 'List of attributes.' }),
  ),
})

export const GoogleCloudApigeeV1CanaryEvaluationMetricLabelsSchema = t.Object(
  {
    env: t.Optional(t.String({ description: 'The environment ID associated with the metrics.' })),
    instance_id: t.Optional(
      t.String({
        description:
          'Required. The instance ID associated with the metrics. In Apigee Hybrid, the value is configured during installation.',
      }),
    ),
    location: t.Optional(
      t.String({ description: 'Required. The location associated with the metrics.' }),
    ),
  },
  { description: 'Labels that can be used to filter Apigee metrics.' },
)

export const GoogleCloudApigeeV1CanaryEvaluationSchema = t.Object(
  {
    control: t.Optional(
      t.String({ description: 'Required. The stable version that is serving requests.' }),
    ),
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Create time of the canary evaluation.',
        readOnly: true,
      }),
    ),
    endTime: t.Optional(
      t.String({ description: "Required. End time for the evaluation's analysis." }),
    ),
    metricLabels: t.Optional(GoogleCloudApigeeV1CanaryEvaluationMetricLabelsSchema),
    name: t.ReadonlyOptional(
      t.String({ description: 'Output only. Name of the canary evalution.', readOnly: true }),
    ),
    startTime: t.Optional(
      t.String({ description: "Required. Start time for the canary evaluation's analysis." }),
    ),
    state: t.ReadonlyOptional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'RUNNING', 'SUCCEEDED'], {
        description: 'Output only. The current state of the canary evaluation.',
        readOnly: true,
        default: undefined,
      }),
    ),
    treatment: t.Optional(
      t.String({ description: 'Required. The newer version that is serving requests.' }),
    ),
    verdict: t.ReadonlyOptional(
      t.UnionEnum(['VERDICT_UNSPECIFIED', 'NONE', 'FAIL', 'PASS'], {
        description:
          'Output only. The resulting verdict of the canary evaluations: NONE, PASS, or FAIL.',
        readOnly: true,
        default: undefined,
      }),
    ),
  },
  {
    description:
      'CanaryEvaluation represents the canary analysis between two versions of the runtime that is serving requests.',
  },
)

export const GoogleCloudApigeeV1CommonNameConfigSchema = t.Object({
  matchWildCards: t.Optional(t.Boolean()),
  name: t.Optional(t.String()),
})

export const GoogleCloudApigeeV1ComputeEnvironmentScoresRequestFilterSchema = t.Object(
  {
    scorePath: t.Optional(
      t.String({
        description:
          'Optional. Return scores for this component. Example: "/org@myorg/envgroup@myenvgroup/env@myenv/proxies/proxy@myproxy/source"',
      }),
    ),
  },
  {
    description:
      'Filter scores by component path. Used custom filter instead of AIP-160 as the use cases are highly constrained and predictable.',
  },
)

export const GoogleTypeIntervalSchema = t.Object(
  {
    endTime: t.Optional(
      t.String({
        description:
          'Optional. Exclusive end of the interval. If specified, a Timestamp matching this interval will have to be before the end.',
      }),
    ),
    startTime: t.Optional(
      t.String({
        description:
          'Optional. Inclusive start of the interval. If specified, a Timestamp matching this interval will have to be the same or after the start.',
      }),
    ),
  },
  {
    description:
      'Represents a time interval, encoded as a Timestamp start (inclusive) and a Timestamp end (exclusive). The start must be less than or equal to the end. When the start equals the end, the interval is empty (matches no time). When both start and end are unspecified, the interval matches any time.',
  },
)

export const GoogleCloudApigeeV1ComputeEnvironmentScoresRequestSchema = t.Object(
  {
    filters: t.Optional(
      t.Array(GoogleCloudApigeeV1ComputeEnvironmentScoresRequestFilterSchema, {
        description:
          'Optional. Filters are used to filter scored components. Return all the components if no filter is mentioned. Example: [{ "scorePath": "/org@myorg/envgroup@myenvgroup/env@myenv/proxies/proxy@myproxy/source" }, { "scorePath": "/org@myorg/envgroup@myenvgroup/env@myenv/proxies/proxy@myproxy/target", }] This will return components with path: "/org@myorg/envgroup@myenvgroup/env@myenv/proxies/proxy@myproxy/source" OR "/org@myorg/envgroup@myenvgroup/env@myenv/proxies/proxy@myproxy/target"',
      }),
    ),
    pageSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Optional. The maximum number of subcomponents to be returned in a single page. The service may return fewer than this value. If unspecified, at most 100 subcomponents will be returned in a single page.',
      }),
    ),
    pageToken: t.Optional(
      t.String({
        description:
          'Optional. A token that can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    timeRange: t.Optional(GoogleTypeIntervalSchema),
  },
  { description: 'Request for ComputeEnvironmentScores.' },
)

export const GoogleCloudApigeeV1ScoreComponentRecommendationActionActionContextSchema = t.Object(
  {
    documentationLink: t.Optional(t.String({ description: 'Documentation link for the action.' })),
  },
  { description: 'Action context are all the relevant details for the action.' },
)

export const GoogleCloudApigeeV1ScoreComponentRecommendationActionSchema = t.Object(
  {
    actionContext: t.Optional(
      GoogleCloudApigeeV1ScoreComponentRecommendationActionActionContextSchema,
    ),
    description: t.Optional(t.String({ description: 'Description of the action.' })),
  },
  { description: 'Action to improve security score.' },
)

export const GoogleCloudApigeeV1ScoreComponentRecommendationSchema = t.Object(
  {
    actions: t.Optional(
      t.Array(GoogleCloudApigeeV1ScoreComponentRecommendationActionSchema, {
        description: 'Actions for the recommendation to improve the security score.',
      }),
    ),
    description: t.Optional(t.String({ description: 'Description of the recommendation.' })),
    impact: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Potential impact of this recommendation on the overall score. This denotes how important this recommendation is to improve the score.',
      }),
    ),
    title: t.Optional(t.String({ description: 'Title represents recommendation title.' })),
  },
  { description: 'Recommendation based on security concerns and score.' },
)

export const GoogleCloudApigeeV1ScoreComponentSchema = t.Object(
  {
    calculateTime: t.Optional(t.String({ description: 'Time when score was calculated.' })),
    dataCaptureTime: t.Optional(
      t.String({
        description:
          'Time in the requested time period when data was last captured to compute the score.',
      }),
    ),
    drilldownPaths: t.Optional(
      t.Array(t.String(), { description: 'List of paths for next components.' }),
    ),
    recommendations: t.Optional(
      t.Array(GoogleCloudApigeeV1ScoreComponentRecommendationSchema, {
        description: 'List of recommendations to improve API security.',
      }),
    ),
    score: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Score for the component.',
      }),
    ),
    scorePath: t.Optional(
      t.String({
        description:
          'Path of the component. Example: /org@myorg/envgroup@myenvgroup/proxies/proxy@myproxy',
      }),
    ),
  },
  { description: 'Component is an individual security element that is scored.' },
)

export const GoogleCloudApigeeV1ScoreSchema = t.Object(
  {
    component: t.Optional(GoogleCloudApigeeV1ScoreComponentSchema),
    subcomponents: t.Optional(
      t.Array(GoogleCloudApigeeV1ScoreComponentSchema, {
        description: 'List of all the drilldown score components.',
      }),
    ),
    timeRange: t.Optional(GoogleTypeIntervalSchema),
  },
  { description: 'Represents Security Score.' },
)

export const GoogleCloudApigeeV1ComputeEnvironmentScoresResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'A page token, received from a previous `ComputeScore` call. Provide this to retrieve the subsequent page.',
      }),
    ),
    scores: t.Optional(
      t.Array(GoogleCloudApigeeV1ScoreSchema, {
        description: 'List of scores. One score per day.',
      }),
    ),
  },
  { description: 'Response for ComputeEnvironmentScores.' },
)

export const GoogleCloudApigeeV1CreditDeveloperBalanceRequestSchema = t.Object(
  {
    transactionAmount: t.Optional(GoogleTypeMoneySchema),
    transactionId: t.Optional(
      t.String({
        description:
          'Each transaction_id uniquely identifies a credit balance request. If multiple requests are received with the same transaction_id, only one of them will be considered.',
      }),
    ),
  },
  { description: 'Request for CreditDeveloperBalance.' },
)

export const GoogleCloudApigeeV1CustomReportMetricSchema = t.Object(
  {
    function: t.Optional(t.String({ description: 'aggregate function' })),
    name: t.Optional(t.String({ description: 'name of the metric' })),
  },
  {
    description:
      'This encapsulates a metric property of the form sum(message_count) where name is message_count and function is sum',
  },
)

export const GoogleCloudApigeeV1ReportPropertySchema = t.Object({
  property: t.Optional(t.String({ description: 'name of the property' })),
  value: t.Optional(
    t.Array(GoogleCloudApigeeV1AttributeSchema, { description: 'property values' }),
  ),
})

export const GoogleCloudApigeeV1CustomReportSchema = t.Object({
  chartType: t.Optional(
    t.String({ description: 'This field contains the chart type for the report' }),
  ),
  comments: t.Optional(
    t.Array(t.String(), {
      description:
        'Legacy field: not used. This field contains a list of comments associated with custom report',
    }),
  ),
  createdAt: t.ReadonlyOptional(
    t.String({
      description: 'Output only. Unix time when the app was created json key: createdAt',
      readOnly: true,
    }),
  ),
  dimensions: t.Optional(
    t.Array(t.String(), { description: 'This contains the list of dimensions for the report' }),
  ),
  displayName: t.Optional(t.String({ description: 'This is the display name for the report' })),
  environment: t.ReadonlyOptional(
    t.String({ description: 'Output only. Environment name', readOnly: true }),
  ),
  filter: t.Optional(t.String({ description: 'This field contains the filter expression' })),
  fromTime: t.Optional(
    t.String({ description: 'Legacy field: not used. Contains the from time for the report' }),
  ),
  lastModifiedAt: t.ReadonlyOptional(
    t.String({
      description:
        'Output only. Modified time of this entity as milliseconds since epoch. json key: lastModifiedAt',
      readOnly: true,
    }),
  ),
  lastViewedAt: t.ReadonlyOptional(
    t.String({
      description: 'Output only. Last viewed time of this entity as milliseconds since epoch',
      readOnly: true,
    }),
  ),
  limit: t.Optional(
    t.String({
      description: 'Legacy field: not used This field contains the limit for the result retrieved',
    }),
  ),
  metrics: t.Optional(
    t.Array(GoogleCloudApigeeV1CustomReportMetricSchema, {
      description: 'Required. This contains the list of metrics',
    }),
  ),
  name: t.Optional(
    t.String({
      description:
        'Required. Unique identifier for the report T his is a legacy field used to encode custom report unique id',
    }),
  ),
  offset: t.Optional(
    t.String({
      description: 'Legacy field: not used. This field contains the offset for the data',
    }),
  ),
  organization: t.ReadonlyOptional(
    t.String({ description: 'Output only. Organization name', readOnly: true }),
  ),
  properties: t.Optional(
    t.Array(GoogleCloudApigeeV1ReportPropertySchema, {
      description: 'This field contains report properties such as ui metadata etc.',
    }),
  ),
  sortByCols: t.Optional(
    t.Array(t.String(), {
      description: 'Legacy field: not used much. Contains the list of sort by columns',
    }),
  ),
  sortOrder: t.Optional(
    t.String({
      description: 'Legacy field: not used much. Contains the sort order for the sort columns',
    }),
  ),
  tags: t.Optional(
    t.Array(t.String(), {
      description:
        'Legacy field: not used. This field contains a list of tags associated with custom report',
    }),
  ),
  timeUnit: t.Optional(
    t.String({ description: 'This field contains the time unit of aggregation for the report' }),
  ),
  toTime: t.Optional(
    t.String({ description: 'Legacy field: not used. Contains the end time for the report' }),
  ),
  topk: t.Optional(
    t.String({
      description:
        'Legacy field: not used. This field contains the top k parameter value for restricting the result',
    }),
  ),
})

export const GoogleCloudApigeeV1DataCollectorSchema = t.Object(
  {
    createdAt: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The time at which the data collector was created in milliseconds since the epoch.',
        readOnly: true,
      }),
    ),
    description: t.Optional(t.String({ description: 'A description of the data collector.' })),
    lastModifiedAt: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The time at which the Data Collector was last updated in milliseconds since the epoch.',
        readOnly: true,
      }),
    ),
    name: t.Optional(t.String({ description: 'ID of the data collector. Must begin with `dc_`.' })),
    type: t.Optional(
      t.UnionEnum(['TYPE_UNSPECIFIED', 'INTEGER', 'FLOAT', 'STRING', 'BOOLEAN', 'DATETIME'], {
        description: 'Immutable. The type of data this data collector will collect.',
        default: undefined,
      }),
    ),
  },
  { description: 'Data collector configuration.' },
)

export const GoogleCloudApigeeV1DataCollectorConfigSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'Name of the data collector in the following format: `organizations/{org}/datacollectors/{datacollector}`',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['TYPE_UNSPECIFIED', 'INTEGER', 'FLOAT', 'STRING', 'BOOLEAN', 'DATETIME'], {
        description: 'Data type accepted by the data collector.',
        default: undefined,
      }),
    ),
  },
  { description: 'Data collector and its configuration.' },
)

export const GoogleCloudApigeeV1DatastoreConfigSchema = t.Object(
  {
    bucketName: t.Optional(
      t.String({
        description: 'Name of the Cloud Storage bucket. Required for `gcs` target_type.',
      }),
    ),
    datasetName: t.Optional(
      t.String({ description: 'BigQuery dataset name Required for `bigquery` target_type.' }),
    ),
    path: t.Optional(
      t.String({ description: 'Path of Cloud Storage bucket Required for `gcs` target_type.' }),
    ),
    projectId: t.Optional(
      t.String({ description: 'Required. GCP project in which the datastore exists' }),
    ),
    tablePrefix: t.Optional(
      t.String({ description: 'Prefix of BigQuery table Required for `bigquery` target_type.' }),
    ),
  },
  { description: 'Configuration detail for datastore' },
)

export const GoogleCloudApigeeV1DatastoreSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Datastore create time, in milliseconds since the epoch of 1970-01-01T00:00:00Z',
        readOnly: true,
      }),
    ),
    datastoreConfig: t.Optional(GoogleCloudApigeeV1DatastoreConfigSchema),
    displayName: t.Optional(t.String({ description: 'Required. Display name in UI' })),
    lastUpdateTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Datastore last update time, in milliseconds since the epoch of 1970-01-01T00:00:00Z',
        readOnly: true,
      }),
    ),
    org: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Organization that the datastore belongs to',
        readOnly: true,
      }),
    ),
    self: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Resource link of Datastore. Example: `/organizations/{org}/analytics/datastores/{uuid}`',
        readOnly: true,
      }),
    ),
    targetType: t.Optional(
      t.String({ description: 'Destination storage type. Supported types `gcs` or `bigquery`.' }),
    ),
  },
  {
    description:
      'The data store defines the connection to export data repository (Cloud Storage, BigQuery), including the credentials used to access the data repository.',
  },
)

export const GoogleCloudApigeeV1DateRangeSchema = t.Object(
  {
    end: t.Optional(
      t.String({
        description:
          'Required. End date (exclusive) of the data to export in the format `yyyy-mm-dd`. The date range ends at 00:00:00 UTC on the end date- which will not be in the output.',
      }),
    ),
    start: t.Optional(
      t.String({
        description:
          'Required. Start date of the data to export in the format `yyyy-mm-dd`. The date range begins at 00:00:00 UTC on the start date.',
      }),
    ),
  },
  { description: 'Date range of the data to export.' },
)

export const GoogleCloudApigeeV1DebugMaskSchema = t.Object({
  faultJSONPaths: t.Optional(
    t.Array(t.String(), {
      description:
        'List of JSON paths that specify the JSON elements to be filtered from JSON payloads in error flows.',
    }),
  ),
  faultXPaths: t.Optional(
    t.Array(t.String(), {
      description:
        'List of XPaths that specify the XML elements to be filtered from XML payloads in error flows.',
    }),
  ),
  name: t.Optional(t.String({ description: 'Name of the debug mask.' })),
  namespaces: t.Optional(
    t.Record(t.String(), t.String(), { description: 'Map of namespaces to URIs.' }),
  ),
  requestJSONPaths: t.Optional(
    t.Array(t.String(), {
      description:
        'List of JSON paths that specify the JSON elements to be filtered from JSON request message payloads.',
    }),
  ),
  requestXPaths: t.Optional(
    t.Array(t.String(), {
      description:
        'List of XPaths that specify the XML elements to be filtered from XML request message payloads.',
    }),
  ),
  responseJSONPaths: t.Optional(
    t.Array(t.String(), {
      description:
        'List of JSON paths that specify the JSON elements to be filtered from JSON response message payloads.',
    }),
  ),
  responseXPaths: t.Optional(
    t.Array(t.String(), {
      description:
        'List of XPaths that specify the XML elements to be filtered from XML response message payloads.',
    }),
  ),
  variables: t.Optional(
    t.Array(t.String(), {
      description: 'List of variables that should be masked from the debug output.',
    }),
  ),
})

export const GoogleCloudApigeeV1DebugSessionSchema = t.Object({
  count: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Optional. The number of request to be traced. Min = 1, Max = 15, Default = 10.',
    }),
  ),
  createTime: t.ReadonlyOptional(
    t.String({
      description: 'Output only. The first transaction creation timestamp, recorded by UAP.',
      readOnly: true,
    }),
  ),
  filter: t.Optional(
    t.String({
      description:
        'Optional. A conditional statement which is evaluated against the request message to determine if it should be traced. Syntax matches that of on API Proxy bundle flow Condition.',
    }),
  ),
  name: t.Optional(t.String({ description: 'A unique ID for this DebugSession.' })),
  timeout: t.Optional(
    t.String({
      description:
        'Optional. The time in seconds after which this DebugSession should end. This value will override the value in query param, if both are provided.',
    }),
  ),
  tracesize: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'Optional. The maximum number of bytes captured from the response payload. Min = 0, Max = 5120, Default = 5120.',
    }),
  ),
  validity: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        "Optional. The length of time, in seconds, that this debug session is valid, starting from when it's received in the control plane. Min = 1, Max = 15, Default = 10.",
    }),
  ),
})

export const GoogleCloudApigeeV1PropertySchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'The property key' })),
    value: t.Optional(t.String({ description: 'The property value' })),
  },
  { description: 'A single property entry in the Properties message.' },
)

export const GoogleCloudApigeeV1PropertiesSchema = t.Object(
  {
    property: t.Optional(
      t.Array(GoogleCloudApigeeV1PropertySchema, {
        description: 'List of all properties in the object',
      }),
    ),
  },
  {
    description:
      'Message for compatibility with legacy Edge specification for Java Properties object in JSON.',
  },
)

export const GoogleCloudApigeeV1ResultSchema = t.Object(
  {
    ActionResult: t.Optional(
      t.String({
        description:
          'Type of the action result. Can be one of the five: DebugInfo, RequestMessage, ResponseMessage, ErrorMessage, VariableAccess',
      }),
    ),
    accessList: t.Optional(
      t.Array(GoogleCloudApigeeV1AccessSchema, {
        description:
          'A list of variable access actions agaist the api proxy. Supported values: Get, Set, Remove.',
      }),
    ),
    content: t.Optional(
      t.String({
        description:
          'Error message content. for example, "content" : "{\\"fault\\":{\\"faultstring\\":\\"API timed out\\",\\"detail\\":{\\"errorcode\\":\\"flow.APITimedOut\\"}}}"',
      }),
    ),
    headers: t.Optional(
      t.Array(GoogleCloudApigeeV1PropertySchema, {
        description:
          'A list of HTTP headers. for example, \'"headers" : [ { "name" : "Content-Length", "value" : "83" }, { "name" : "Content-Type", "value" : "application/json" } ]\'',
      }),
    ),
    properties: t.Optional(GoogleCloudApigeeV1PropertiesSchema),
    reasonPhrase: t.Optional(t.String({ description: 'HTTP response phrase' })),
    statusCode: t.Optional(t.String({ description: 'HTTP response code' })),
    timestamp: t.Optional(
      t.String({
        description:
          'Timestamp of when the result is recorded. Its format is dd-mm-yy hh:mm:ss:xxx. For example, `"timestamp" : "12-08-19 00:31:59:960"`',
      }),
    ),
    uRI: t.Optional(
      t.String({
        description: 'The relative path of the api proxy. for example, `"uRI" : "/iloveapis"`',
      }),
    ),
    verb: t.Optional(t.String({ description: 'HTTP method verb' })),
  },
  {
    description:
      'Result is short for "action result", could be different types identified by "action_result" field. Supported types: 1. DebugInfo : generic debug info collected by runtime recorded as a list of properties. For example, the contents could be virtual host info, state change result, or execution metadata. Required fields : properties, timestamp 2. RequestMessage: information of a http request. Contains headers, request URI and http methods type.Required fields : headers, uri, verb 3. ResponseMessage: information of a http response. Contains headers, reason phrase and http status code. Required fields : headers, reasonPhrase, statusCode 4. ErrorMessage: information of a http error message. Contains detail error message, reason phrase and status code. Required fields : content, headers, reasonPhrase, statusCode 5. VariableAccess: a list of variable access actions, can be Get, Set and Remove. Required fields : accessList',
  },
)

export const GoogleCloudApigeeV1PointSchema = t.Object(
  {
    id: t.Optional(t.String({ description: 'Name of a step in the transaction.' })),
    results: t.Optional(
      t.Array(GoogleCloudApigeeV1ResultSchema, {
        description: 'List of results extracted from a given debug point.',
      }),
    ),
  },
  {
    description:
      'Point is a group of information collected by runtime plane at critical points of the message flow of the processed API request. This is a list of supported point IDs, categorized to three major buckets. For each category, debug points that we are currently supporting are listed below: - Flow status debug points: StateChange FlowInfo Condition Execution DebugMask Error - Flow control debug points: FlowCallout Paused Resumed FlowReturn BreakFlow Error - Runtime debug points: ScriptExecutor FlowCalloutStepDefinition CustomTarget StepDefinition Oauth2ServicePoint RaiseFault NodeJS The detail information of the given debug point is stored in a list of results.',
  },
)

export const GoogleCloudApigeeV1DebugSessionTransactionSchema = t.Object(
  {
    completed: t.Optional(
      t.Boolean({ description: 'Flag indicating whether a transaction is completed or not' }),
    ),
    point: t.Optional(
      t.Array(GoogleCloudApigeeV1PointSchema, {
        description:
          'List of debug data collected by runtime plane at various defined points in the flow.',
      }),
    ),
  },
  {
    description:
      'A transaction contains all of the debug information of the entire message flow of an API call processed by the runtime plane. The information is collected and recorded at critical points of the message flow in the runtime apiproxy.',
  },
)

export const GoogleCloudApigeeV1DeleteCustomReportResponseSchema = t.Object({
  message: t.Optional(t.String({ description: 'The response contains only a message field.' })),
})

export const GoogleRpcStatusSchema = t.Object(
  {
    code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: t.Optional(
      t.Array(t.Record(t.String(), t.Unknown()), {
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      }),
    ),
    message: t.Optional(
      t.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export const GoogleCloudApigeeV1InstanceDeploymentStatusDeployedRevisionSchema = t.Object(
  {
    percentage: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Percentage of MP replicas reporting this revision.',
      }),
    ),
    revision: t.Optional(t.String({ description: 'API proxy revision reported as deployed.' })),
  },
  { description: 'Revisions deployed in the MPs.' },
)

export const GoogleCloudApigeeV1InstanceDeploymentStatusDeployedRouteSchema = t.Object(
  {
    basepath: t.Optional(t.String({ description: 'Base path in the routing table.' })),
    envgroup: t.Optional(
      t.String({ description: 'Environment group where this route is installed.' }),
    ),
    environment: t.Optional(
      t.String({
        description:
          'Destination environment. This will be empty if the route is not yet reported.',
      }),
    ),
    percentage: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Percentage of ingress replicas reporting this route.',
      }),
    ),
  },
  { description: 'Route deployed in the ingress routing table.' },
)

export const GoogleCloudApigeeV1InstanceDeploymentStatusSchema = t.Object(
  {
    deployedRevisions: t.Optional(
      t.Array(GoogleCloudApigeeV1InstanceDeploymentStatusDeployedRevisionSchema, {
        description: 'Revisions currently deployed in MPs.',
      }),
    ),
    deployedRoutes: t.Optional(
      t.Array(GoogleCloudApigeeV1InstanceDeploymentStatusDeployedRouteSchema, {
        description:
          'Current routes deployed in the ingress routing table. A route which is missing will appear in `missing_routes`.',
      }),
    ),
    instance: t.Optional(t.String({ description: 'ID of the instance reporting the status.' })),
  },
  { description: 'The status of a deployment as reported by a single instance.' },
)

export const GoogleCloudApigeeV1PodStatusSchema = t.Object({
  appVersion: t.Optional(
    t.String({ description: 'Version of the application running in the pod.' }),
  ),
  deploymentStatus: t.Optional(
    t.String({
      description:
        'Status of the deployment. Valid values include: - `deployed`: Successful. - `error` : Failed. - `pending` : Pod has not yet reported on the deployment.',
    }),
  ),
  deploymentStatusTime: t.Optional(
    t.String({
      description: 'Time the deployment status was reported in milliseconds since epoch.',
    }),
  ),
  deploymentTime: t.Optional(
    t.String({ description: 'Time the proxy was deployed in milliseconds since epoch.' }),
  ),
  podName: t.Optional(t.String({ description: 'Name of the pod which is reporting the status.' })),
  podStatus: t.Optional(
    t.String({
      description:
        'Overall status of the pod (not this specific deployment). Valid values include: - `active`: Up to date. - `stale` : Recently out of date. Pods that have not reported status in a long time are excluded from the output.',
    }),
  ),
  podStatusTime: t.Optional(
    t.String({ description: 'Time the pod status was reported in milliseconds since epoch.' }),
  ),
  statusCode: t.Optional(t.String({ description: 'Code associated with the deployment status.' })),
  statusCodeDetails: t.Optional(
    t.String({ description: 'Human-readable message associated with the status code.' }),
  ),
})

export const GoogleCloudApigeeV1DeploymentChangeReportRoutingDeploymentSchema = t.Object(
  {
    apiProxy: t.Optional(
      t.String({
        description: 'Name of the deployed API proxy revision containing the base path.',
      }),
    ),
    basepath: t.Optional(t.String({ description: 'Base path receiving traffic.' })),
    environment: t.Optional(
      t.String({ description: 'Name of the environment in which the proxy is deployed.' }),
    ),
    revision: t.Optional(
      t.String({
        description: 'Name of the deployed API proxy revision containing the base path.',
      }),
    ),
  },
  { description: 'Tuple representing a base path and the deployment containing it.' },
)

export const GoogleCloudApigeeV1DeploymentChangeReportRoutingConflictSchema = t.Object(
  {
    conflictingDeployment: t.Optional(
      GoogleCloudApigeeV1DeploymentChangeReportRoutingDeploymentSchema,
    ),
    description: t.Optional(
      t.String({ description: 'Human-readable description of this conflict.' }),
    ),
    environmentGroup: t.Optional(
      t.String({ description: 'Name of the environment group in which this conflict exists.' }),
    ),
  },
  {
    description:
      'Describes a routing conflict that may cause a deployment not to receive traffic at some base path.',
  },
)

export const GoogleCloudApigeeV1DeploymentSchema = t.Object({
  apiProxy: t.Optional(t.String({ description: 'API proxy.' })),
  deployStartTime: t.Optional(
    t.String({
      description:
        'Time the API proxy was marked `deployed` in the control plane in millisconds since epoch.',
    }),
  ),
  environment: t.Optional(t.String({ description: 'Environment.' })),
  errors: t.Optional(
    t.Array(GoogleRpcStatusSchema, {
      description:
        'Errors reported for this deployment. Populated only when state == ERROR. **Note**: This field is displayed only when viewing deployment status.',
    }),
  ),
  instances: t.Optional(
    t.Array(GoogleCloudApigeeV1InstanceDeploymentStatusSchema, {
      description:
        'Status reported by each runtime instance. **Note**: This field is displayed only when viewing deployment status.',
    }),
  ),
  pods: t.Optional(
    t.Array(GoogleCloudApigeeV1PodStatusSchema, {
      description:
        'Status reported by runtime pods. **Note**: **This field is deprecated**. Runtime versions 1.3 and above report instance level status rather than pod status.',
    }),
  ),
  revision: t.Optional(t.String({ description: 'API proxy revision.' })),
  routeConflicts: t.Optional(
    t.Array(GoogleCloudApigeeV1DeploymentChangeReportRoutingConflictSchema, {
      description:
        "Conflicts in the desired state routing configuration. The presence of conflicts does not cause the state to be `ERROR`, but it will mean that some of the deployment's base paths are not routed to its environment. If the conflicts change, the state will transition to `PROGRESSING` until the latest configuration is rolled out to all instances. **Note**: This field is displayed only when viewing deployment status.",
    }),
  ),
  serviceAccount: t.Optional(
    t.String({
      description:
        'The full resource name of Cloud IAM Service Account that this deployment is using, eg, `projects/-/serviceAccounts/{email}`.',
    }),
  ),
  state: t.Optional(
    t.UnionEnum(['RUNTIME_STATE_UNSPECIFIED', 'READY', 'PROGRESSING', 'ERROR'], {
      description:
        'Current state of the deployment. **Note**: This field is displayed only when viewing deployment status.',
      default: undefined,
    }),
  ),
})

export const GoogleCloudApigeeV1DeploymentChangeReportRoutingChangeSchema = t.Object(
  {
    description: t.Optional(
      t.String({ description: 'Human-readable description of this routing change.' }),
    ),
    environmentGroup: t.Optional(
      t.String({ description: 'Name of the environment group affected by this routing change.' }),
    ),
    fromDeployment: t.Optional(GoogleCloudApigeeV1DeploymentChangeReportRoutingDeploymentSchema),
    shouldSequenceRollout: t.Optional(
      t.Boolean({
        description:
          'Set to `true` if using sequenced rollout would make this routing change safer. **Note**: This does not necessarily imply that automated sequenced rollout mode is supported for the operation.',
      }),
    ),
    toDeployment: t.Optional(GoogleCloudApigeeV1DeploymentChangeReportRoutingDeploymentSchema),
  },
  {
    description:
      'Describes a potential routing change that may occur as a result of some deployment operation.',
  },
)

export const GoogleRpcPreconditionFailureViolationSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        description:
          'A description of how the precondition failed. Developers can use this description to understand how to fix the failure. For example: "Terms of service not accepted".',
      }),
    ),
    subject: t.Optional(
      t.String({
        description:
          'The subject, relative to the type, that failed. For example, "google.com/cloud" relative to the "TOS" type would indicate which terms of service is being referenced.',
      }),
    ),
    type: t.Optional(
      t.String({
        description:
          'The type of PreconditionFailure. We recommend using a service-specific enum type to define the supported precondition violation subjects. For example, "TOS" for "Terms of Service violation".',
      }),
    ),
  },
  { description: 'A message type used to describe a single precondition failure.' },
)

export const GoogleRpcPreconditionFailureSchema = t.Object(
  {
    violations: t.Optional(
      t.Array(GoogleRpcPreconditionFailureViolationSchema, {
        description: 'Describes all precondition violations.',
      }),
    ),
  },
  {
    description:
      'Describes what preconditions have failed. For example, if an RPC failed because it required the Terms of Service to be acknowledged, it could list the terms of service violation in the PreconditionFailure message.',
  },
)

export const GoogleCloudApigeeV1DeploymentChangeReportSchema = t.Object(
  {
    routingChanges: t.Optional(
      t.Array(GoogleCloudApigeeV1DeploymentChangeReportRoutingChangeSchema, {
        description: 'All routing changes that may result from a deployment request.',
      }),
    ),
    routingConflicts: t.Optional(
      t.Array(GoogleCloudApigeeV1DeploymentChangeReportRoutingConflictSchema, {
        description: 'All base path conflicts detected for a deployment request.',
      }),
    ),
    validationErrors: t.Optional(GoogleRpcPreconditionFailureSchema),
  },
  {
    description:
      'Response for GenerateDeployChangeReport and GenerateUndeployChangeReport. This report contains any validation failures that would cause the deployment to be rejected, as well changes and conflicts in routing that may occur due to the new deployment. The existence of a routing warning does not necessarily imply that the deployment request is bad, if the desired state of the deployment request is to effect a routing change. The primary purposes of the routing messages are: 1) To inform users of routing changes that may have an effect on traffic currently being routed to other existing deployments. 2) To warn users if some base path in the proxy will not receive traffic due to an existing deployment having already claimed that base path. The presence of routing conflicts/changes will not cause non-dry-run DeployApiProxy/UndeployApiProxy requests to be rejected.',
  },
)

export const GoogleCloudApigeeV1DeploymentConfigSchema = t.Object(
  {
    attributes: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'Additional key-value metadata for the deployment.',
      }),
    ),
    basePath: t.Optional(
      t.String({ description: 'Base path where the application will be hosted. Defaults to "/".' }),
    ),
    deploymentGroups: t.Optional(
      t.Array(t.String(), {
        description:
          'The list of deployment groups in which this proxy should be deployed. Not currently populated for shared flows.',
      }),
    ),
    endpoints: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'A mapping from basepaths to proxy endpoint names in this proxy. Not populated for shared flows.',
      }),
    ),
    location: t.Optional(t.String({ description: 'Location of the API proxy bundle as a URI.' })),
    name: t.Optional(
      t.String({
        description:
          'Name of the API or shared flow revision to be deployed in the following format: `organizations/{org}/apis/{api}/revisions/{rev}` or `organizations/{org}/sharedflows/{sharedflow}/revisions/{rev}`',
      }),
    ),
    proxyUid: t.Optional(t.String({ description: 'Unique ID of the API proxy revision.' })),
    serviceAccount: t.Optional(
      t.String({
        description:
          'The service account identity associated with this deployment. If non-empty, will be in the following format: `projects/-/serviceAccounts/{account_email}`',
      }),
    ),
    uid: t.Optional(
      t.String({
        description:
          'Unique ID. The ID will only change if the deployment is deleted and recreated.',
      }),
    ),
  },
  { description: 'NEXT ID: 11' },
)

export const GoogleCloudApigeeV1DeploymentGroupConfigSchema = t.Object(
  {
    deploymentGroupType: t.Optional(
      t.UnionEnum(['DEPLOYMENT_GROUP_TYPE_UNSPECIFIED', 'STANDARD', 'EXTENSIBLE'], {
        description: 'Type of the deployment group, which will be either Standard or Extensible.',
        default: undefined,
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Name of the deployment group in the following format: `organizations/{org}/environments/{env}/deploymentGroups/{group}`.',
      }),
    ),
    revisionId: t.Optional(
      t.String({
        description:
          'Revision number which can be used by the runtime to detect if the deployment group has changed between two versions.',
      }),
    ),
    uid: t.Optional(
      t.String({
        description:
          'Unique ID. The ID will only change if the deployment group is deleted and recreated.',
      }),
    ),
  },
  {
    description:
      'DeploymentGroupConfig represents a deployment group that should be present in a particular environment.',
  },
)

export const GoogleCloudApigeeV1DeveloperSchema = t.Object({
  accessType: t.Optional(t.String({ description: 'Access type.' })),
  appFamily: t.Optional(t.String({ description: 'Developer app family.' })),
  apps: t.Optional(
    t.Array(t.String(), { description: 'List of apps associated with the developer.' }),
  ),
  attributes: t.Optional(
    t.Array(GoogleCloudApigeeV1AttributeSchema, {
      description:
        'Optional. Developer attributes (name/value pairs). The custom attribute limit is 18.',
    }),
  ),
  companies: t.Optional(
    t.Array(t.String(), { description: 'List of companies associated with the developer.' }),
  ),
  createdAt: t.ReadonlyOptional(
    t.String({
      description:
        'Output only. Time at which the developer was created in milliseconds since epoch.',
      readOnly: true,
    }),
  ),
  developerId: t.Optional(
    t.String({
      description:
        'ID of the developer. **Note**: IDs are generated internally by Apigee and are not guaranteed to stay the same over time.',
    }),
  ),
  email: t.Optional(
    t.String({
      description:
        'Required. Email address of the developer. This value is used to uniquely identify the developer in Apigee hybrid. Note that the email address has to be in lowercase only.',
    }),
  ),
  firstName: t.Optional(t.String({ description: 'Required. First name of the developer.' })),
  lastModifiedAt: t.ReadonlyOptional(
    t.String({
      description:
        'Output only. Time at which the developer was last modified in milliseconds since epoch.',
      readOnly: true,
    }),
  ),
  lastName: t.Optional(t.String({ description: 'Required. Last name of the developer.' })),
  organizationName: t.ReadonlyOptional(
    t.String({
      description: 'Output only. Name of the Apigee organization in which the developer resides.',
      readOnly: true,
    }),
  ),
  status: t.ReadonlyOptional(
    t.String({
      description:
        'Output only. Status of the developer. Valid values are `active` and `inactive`.',
      readOnly: true,
    }),
  ),
  userName: t.Optional(
    t.String({ description: 'Required. User name of the developer. Not used by Apigee hybrid.' }),
  ),
})

export const GoogleCloudApigeeV1DeveloperAppSchema = t.Object({
  apiProducts: t.Optional(
    t.Array(t.String(), { description: 'List of API products associated with the developer app.' }),
  ),
  appFamily: t.Optional(t.String({ description: 'Developer app family.' })),
  appId: t.Optional(t.String({ description: 'ID of the developer app.' })),
  attributes: t.Optional(
    t.Array(GoogleCloudApigeeV1AttributeSchema, {
      description: 'List of attributes for the developer app.',
    }),
  ),
  callbackUrl: t.Optional(
    t.String({
      description:
        'Callback URL used by OAuth 2.0 authorization servers to communicate authorization codes back to developer apps.',
    }),
  ),
  createdAt: t.ReadonlyOptional(
    t.String({
      description: 'Output only. Time the developer app was created in milliseconds since epoch.',
      readOnly: true,
    }),
  ),
  credentials: t.ReadonlyOptional(
    t.Array(GoogleCloudApigeeV1CredentialSchema, {
      description:
        'Output only. Set of credentials for the developer app consisting of the consumer key/secret pairs associated with the API products.',
      readOnly: true,
    }),
  ),
  developerId: t.Optional(t.String({ description: 'ID of the developer.' })),
  keyExpiresIn: t.Optional(
    t.String({
      description:
        "Expiration time, in milliseconds, for the consumer key that is generated for the developer app. If not set or left to the default value of `-1`, the API key never expires. The expiration time can't be updated after it is set.",
    }),
  ),
  lastModifiedAt: t.ReadonlyOptional(
    t.String({
      description: 'Output only. Time the developer app was modified in milliseconds since epoch.',
      readOnly: true,
    }),
  ),
  name: t.Optional(t.String({ description: 'Name of the developer app.' })),
  scopes: t.Optional(
    t.Array(t.String(), {
      description:
        'Scopes to apply to the developer app. The specified scopes must already exist for the API product that you associate with the developer app.',
    }),
  ),
  status: t.Optional(
    t.String({
      description: 'Status of the credential. Valid values include `approved` or `revoked`.',
    }),
  ),
})

export const GoogleCloudApigeeV1DeveloperAppKeySchema = t.Object({
  apiProducts: t.Optional(
    t.Array(t.Unknown(), {
      description:
        'List of API products for which the credential can be used. **Note**: Do not specify the list of API products when creating a consumer key and secret for a developer app. Instead, use the UpdateDeveloperAppKey API to make the association after the consumer key and secret are created.',
    }),
  ),
  attributes: t.Optional(
    t.Array(GoogleCloudApigeeV1AttributeSchema, {
      description: 'List of attributes associated with the credential.',
    }),
  ),
  consumerKey: t.Optional(t.String({ description: 'Consumer key.' })),
  consumerSecret: t.Optional(t.String({ description: 'Secret key.' })),
  expiresAt: t.Optional(
    t.String({ description: 'Time the developer app expires in milliseconds since epoch.' }),
  ),
  expiresInSeconds: t.Optional(
    t.String({
      description:
        "Input only. Expiration time, in seconds, for the consumer key. If not set or left to the default value of `-1`, the API key never expires. The expiration time can't be updated after it is set.",
    }),
  ),
  issuedAt: t.Optional(
    t.String({ description: 'Time the developer app was created in milliseconds since epoch.' }),
  ),
  scopes: t.Optional(
    t.Array(t.String(), {
      description:
        'Scopes to apply to the app. The specified scope names must already be defined for the API product that you associate with the app.',
    }),
  ),
  status: t.Optional(
    t.String({
      description: 'Status of the credential. Valid values include `approved` or `revoked`.',
    }),
  ),
})

export const GoogleCloudApigeeV1DeveloperBalanceWalletSchema = t.Object(
  {
    balance: t.Optional(GoogleTypeMoneySchema),
    lastCreditTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Time at which the developer last added credit to the account in milliseconds since epoch.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Wallet used to manage an account balance for a particular currency.' },
)

export const GoogleCloudApigeeV1DeveloperBalanceSchema = t.Object(
  {
    wallets: t.ReadonlyOptional(
      t.Array(GoogleCloudApigeeV1DeveloperBalanceWalletSchema, {
        description:
          'Output only. List of all wallets. Each individual wallet stores the account balance for a particular currency.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Account balance for the developer.' },
)

export const GoogleCloudApigeeV1DeveloperMonetizationConfigSchema = t.Object(
  {
    billingType: t.Optional(
      t.UnionEnum(['BILLING_TYPE_UNSPECIFIED', 'PREPAID', 'POSTPAID'], {
        description: 'Billing type.',
        default: undefined,
      }),
    ),
  },
  { description: 'Monetization configuration for the developer.' },
)

export const GoogleCloudApigeeV1DeveloperSubscriptionSchema = t.Object(
  {
    apiproduct: t.Optional(
      t.String({
        description:
          'Name of the API product for which the developer is purchasing a subscription.',
      }),
    ),
    createdAt: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Time when the API product subscription was created in milliseconds since epoch.',
        readOnly: true,
      }),
    ),
    endTime: t.Optional(
      t.String({
        description: 'Time when the API product subscription ends in milliseconds since epoch.',
      }),
    ),
    lastModifiedAt: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Time when the API product subscription was last modified in milliseconds since epoch.',
        readOnly: true,
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Name of the API product subscription.',
        readOnly: true,
      }),
    ),
    startTime: t.Optional(
      t.String({
        description: 'Time when the API product subscription starts in milliseconds since epoch.',
      }),
    ),
  },
  { description: 'Structure of a DeveloperSubscription.' },
)

export const GoogleCloudApigeeV1MetricSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'Metric name.' })),
    values: t.Optional(
      t.Array(t.Unknown(), {
        description:
          'List of metric values. Possible value formats include: `"values":["39.0"]` or `"values":[ { "value": "39.0", "timestamp": 1232434354} ]`',
      }),
    ),
  },
  {
    description:
      'Encapsulates the metric data point. For example: ```{ "name": "sum(message_count)", "values" : [ { "timestamp": 1549004400000, "value": "39.0" }, { "timestamp" : 1548997200000, "value" : "0.0" } ] }``` or ```{ "name": "sum(message_count)", "values" : ["39.0"] }```',
  },
)

export const GoogleCloudApigeeV1DimensionMetricSchema = t.Object(
  {
    metrics: t.Optional(
      t.Array(GoogleCloudApigeeV1MetricSchema, { description: 'List of metrics.' }),
    ),
    name: t.Optional(t.String({ description: 'Name of the dimension.' })),
  },
  { description: 'Encapsulates a metric grouped by dimension.' },
)

export const GoogleCloudApigeeV1EndpointAttachmentSchema = t.Object(
  {
    connectionState: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'CONNECTION_STATE_UNSPECIFIED',
          'UNAVAILABLE',
          'PENDING',
          'ACCEPTED',
          'REJECTED',
          'CLOSED',
          'FROZEN',
          'NEEDS_ATTENTION',
        ],
        {
          description:
            'Output only. State of the endpoint attachment connection to the service attachment.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    host: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Host that can be used in either the HTTP target endpoint directly or as the host in target server.',
        readOnly: true,
      }),
    ),
    location: t.Optional(
      t.String({ description: 'Required. Location of the endpoint attachment.' }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Name of the endpoint attachment. Use the following structure in your request: `organizations/{org}/endpointAttachments/{endpoint_attachment}`',
      }),
    ),
    serviceAttachment: t.Optional(
      t.String({ description: 'Format: projects/*/regions/*/serviceAttachments/*' }),
    ),
    state: t.ReadonlyOptional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'CREATING', 'ACTIVE', 'DELETING', 'UPDATING'], {
        description:
          'Output only. State of the endpoint attachment. Values other than `ACTIVE` mean the resource is not ready to use.',
        readOnly: true,
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Apigee endpoint attachment. For more information, see [Southbound networking patterns] (https://cloud.google.com/apigee/docs/api-platform/architecture/southbound-networking-patterns-endpoints).',
  },
)

export const GoogleCloudApigeeV1EndpointChainingRuleSchema = t.Object(
  {
    deploymentGroup: t.Optional(
      t.String({
        description:
          'The deployment group to target for cross-shard chaining calls to these proxies.',
      }),
    ),
    proxyIds: t.Optional(
      t.Array(t.String(), {
        description: 'List of proxy ids which may be found in the given deployment group.',
      }),
    ),
  },
  {
    description:
      'EndpointChainingRule specifies the proxies contained in a particular deployment group, so that other deployment groups can find them in chaining calls.',
  },
)

export const GoogleCloudApigeeV1NodeConfigSchema = t.Object(
  {
    currentAggregateNodeCount: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The current total number of gateway nodes that each environment currently has across all instances.',
        readOnly: true,
      }),
    ),
    maxNodeCount: t.Optional(
      t.String({
        description:
          'Optional. The maximum total number of gateway nodes that the is reserved for all instances that has the specified environment. If not specified, the default is determined by the recommended maximum number of nodes for that gateway.',
      }),
    ),
    minNodeCount: t.Optional(
      t.String({
        description:
          'Optional. The minimum total number of gateway nodes that the is reserved for all instances that has the specified environment. If not specified, the default is determined by the recommended minimum number of nodes for that gateway.',
      }),
    ),
  },
  {
    description:
      'NodeConfig for setting the min/max number of nodes associated with the environment.',
  },
)

export const GoogleCloudApigeeV1EnvironmentSchema = t.Object({
  apiProxyType: t.Optional(
    t.UnionEnum(['API_PROXY_TYPE_UNSPECIFIED', 'PROGRAMMABLE', 'CONFIGURABLE'], {
      description:
        'Optional. API Proxy type supported by the environment. The type can be set when creating the Environment and cannot be changed.',
      default: undefined,
    }),
  ),
  createdAt: t.ReadonlyOptional(
    t.String({
      description: 'Output only. Creation time of this environment as milliseconds since epoch.',
      readOnly: true,
    }),
  ),
  deploymentType: t.Optional(
    t.UnionEnum(['DEPLOYMENT_TYPE_UNSPECIFIED', 'PROXY', 'ARCHIVE'], {
      description:
        'Optional. Deployment type supported by the environment. The deployment type can be set when creating the environment and cannot be changed. When you enable archive deployment, you will be **prevented from performing** a [subset of actions](/apigee/docs/api-platform/local-development/overview#prevented-actions) within the environment, including: * Managing the deployment of API proxy or shared flow revisions * Creating, updating, or deleting resource files * Creating, updating, or deleting target servers',
      default: undefined,
    }),
  ),
  description: t.Optional(t.String({ description: 'Optional. Description of the environment.' })),
  displayName: t.Optional(
    t.String({ description: 'Optional. Display name for this environment.' }),
  ),
  forwardProxyUri: t.Optional(
    t.String({
      description:
        'Optional. Url of the forward proxy to be applied to the runtime instances in this environment. Must be in the format of {scheme}://{hostname}:{port}. Note that scheme must be one of "http" or "https", and port must be supplied.',
    }),
  ),
  lastModifiedAt: t.ReadonlyOptional(
    t.String({
      description:
        'Output only. Last modification time of this environment as milliseconds since epoch.',
      readOnly: true,
    }),
  ),
  name: t.Optional(
    t.String({
      description:
        'Required. Name of the environment. Values must match the regular expression `^[.\\\\p{Alnum}-_]{1,255}$`',
    }),
  ),
  nodeConfig: t.Optional(GoogleCloudApigeeV1NodeConfigSchema),
  properties: t.Optional(GoogleCloudApigeeV1PropertiesSchema),
  state: t.ReadonlyOptional(
    t.UnionEnum(['STATE_UNSPECIFIED', 'CREATING', 'ACTIVE', 'DELETING', 'UPDATING'], {
      description:
        'Output only. State of the environment. Values other than ACTIVE means the resource is not ready to use.',
      readOnly: true,
      default: undefined,
    }),
  ),
})

export const GoogleCloudApigeeV1FlowHookConfigSchema = t.Object({
  continueOnError: t.Optional(
    t.Boolean({
      description:
        'Flag that specifies whether the flow should abort after an error in the flow hook. Defaults to `true` (continue on error).',
    }),
  ),
  name: t.Optional(
    t.String({
      description:
        'Name of the flow hook in the following format: `organizations/{org}/environments/{env}/flowhooks/{point}`. Valid `point` values include: `PreProxyFlowHook`, `PostProxyFlowHook`, `PreTargetFlowHook`, and `PostTargetFlowHook`',
    }),
  ),
  sharedFlowName: t.Optional(
    t.String({
      description:
        'Name of the shared flow to invoke in the following format: `organizations/{org}/sharedflows/{sharedflow}`',
    }),
  ),
})

export const GoogleCloudApigeeV1KeystoreConfigSchema = t.Object({
  aliases: t.Optional(
    t.Array(GoogleCloudApigeeV1AliasRevisionConfigSchema, {
      description: 'Aliases in the keystore.',
    }),
  ),
  name: t.Optional(
    t.String({
      description:
        'Resource name in the following format: `organizations/{org}/environments/{env}/keystores/{keystore}`',
    }),
  ),
})

export const GoogleCloudApigeeV1ReferenceConfigSchema = t.Object({
  name: t.Optional(
    t.String({
      description:
        'Name of the reference in the following format: `organizations/{org}/environments/{env}/references/{reference}`',
    }),
  ),
  resourceName: t.Optional(
    t.String({
      description:
        'Name of the referenced resource in the following format: `organizations/{org}/environments/{env}/keystores/{keystore}` Only references to keystore resources are supported.',
    }),
  ),
})

export const GoogleCloudApigeeV1ResourceConfigSchema = t.Object({
  location: t.Optional(t.String({ description: 'Location of the resource as a URI.' })),
  name: t.Optional(
    t.String({
      description:
        'Resource name in the following format: `organizations/{org}/environments/{env}/resourcefiles/{type}/{file}/revisions/{rev}` Only environment-scoped resource files are supported.',
    }),
  ),
})

export const GoogleCloudApigeeV1KeyAliasReferenceSchema = t.Object({
  aliasId: t.Optional(
    t.String({ description: 'Alias ID. Must exist in the keystore referred to by the reference.' }),
  ),
  reference: t.Optional(
    t.String({
      description:
        'Reference name in the following format: `organizations/{org}/environments/{env}/references/{reference}`',
    }),
  ),
})

export const GoogleCloudApigeeV1TlsInfoConfigSchema = t.Object({
  ciphers: t.Optional(
    t.Array(t.String(), { description: 'List of ciphers that are granted access.' }),
  ),
  clientAuthEnabled: t.Optional(
    t.Boolean({
      description:
        'Flag that specifies whether client-side authentication is enabled for the target server. Enables two-way TLS.',
    }),
  ),
  commonName: t.Optional(GoogleCloudApigeeV1CommonNameConfigSchema),
  enabled: t.Optional(
    t.Boolean({
      description:
        'Flag that specifies whether one-way TLS is enabled. Set to `true` to enable one-way TLS.',
    }),
  ),
  ignoreValidationErrors: t.Optional(
    t.Boolean({
      description:
        'Flag that specifies whether to ignore TLS certificate validation errors. Set to `true` to ignore errors.',
    }),
  ),
  keyAlias: t.Optional(
    t.String({
      description:
        'Name of the alias used for client-side authentication in the following format: `organizations/{org}/environments/{env}/keystores/{keystore}/aliases/{alias}`',
    }),
  ),
  keyAliasReference: t.Optional(GoogleCloudApigeeV1KeyAliasReferenceSchema),
  protocols: t.Optional(
    t.Array(t.String(), { description: 'List of TLS protocols that are granted access.' }),
  ),
  trustStore: t.Optional(
    t.String({
      description:
        'Name of the keystore or keystore reference containing trusted certificates for the server in the following format: `organizations/{org}/environments/{env}/keystores/{keystore}` or `organizations/{org}/environments/{env}/references/{reference}`',
    }),
  ),
})

export const GoogleCloudApigeeV1TargetServerConfigSchema = t.Object({
  enabled: t.Optional(
    t.Boolean({
      description:
        'Whether the target server is enabled. An empty/omitted value for this field should be interpreted as true.',
    }),
  ),
  host: t.Optional(t.String({ description: 'Host name of the target server.' })),
  name: t.Optional(
    t.String({
      description:
        'Target server revision name in the following format: `organizations/{org}/environments/{env}/targetservers/{targetserver}/revisions/{rev}`',
    }),
  ),
  port: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Port number for the target server.',
    }),
  ),
  protocol: t.Optional(
    t.UnionEnum(['PROTOCOL_UNSPECIFIED', 'HTTP', 'GRPC'], {
      description: 'The protocol used by this target server.',
      default: undefined,
    }),
  ),
  tlsInfo: t.Optional(GoogleCloudApigeeV1TlsInfoConfigSchema),
})

export const GoogleCloudApigeeV1RuntimeTraceSamplingConfigSchema = t.Object(
  {
    sampler: t.Optional(
      t.UnionEnum(['SAMPLER_UNSPECIFIED', 'OFF', 'PROBABILITY'], {
        description: 'Sampler of distributed tracing. OFF is the default value.',
        default: undefined,
      }),
    ),
    samplingRate: t.Optional(
      t.Number({
        format: 'float',
        description:
          'Field sampling rate. This value is only applicable when using the PROBABILITY sampler. The supported values are > 0 and <= 0.5.',
      }),
    ),
  },
  {
    description:
      'NEXT ID: 3 RuntimeTraceSamplingConfig represents the detail settings of distributed tracing. Only the fields that are defined in the distributed trace configuration can be overridden using the distribute trace configuration override APIs.',
  },
)

export const GoogleCloudApigeeV1RuntimeTraceConfigOverrideSchema = t.Object(
  {
    apiProxy: t.Optional(
      t.String({
        description:
          'Name of the API proxy that will have its trace configuration overridden following format: `organizations/{org}/apis/{api}`',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Name of the trace config override in the following format: `organizations/{org}/environment/{env}/traceConfig/overrides/{override}`',
      }),
    ),
    revisionCreateTime: t.Optional(
      t.String({ description: 'The timestamp that the revision was created or updated.' }),
    ),
    revisionId: t.Optional(
      t.String({
        description:
          'Revision number which can be used by the runtime to detect if the trace config override has changed between two versions.',
      }),
    ),
    samplingConfig: t.Optional(GoogleCloudApigeeV1RuntimeTraceSamplingConfigSchema),
    uid: t.Optional(
      t.String({
        description:
          'Unique ID for the configuration override. The ID will only change if the override is deleted and recreated. Corresponds to name\'s "override" field.',
      }),
    ),
  },
  {
    description:
      'NEXT ID: 7 Trace configuration override for a specific API proxy in an environment.',
  },
)

export const GoogleCloudApigeeV1RuntimeTraceConfigSchema = t.Object(
  {
    endpoint: t.Optional(t.String({ description: 'Endpoint of the exporter.' })),
    exporter: t.Optional(
      t.UnionEnum(['EXPORTER_UNSPECIFIED', 'JAEGER', 'CLOUD_TRACE'], {
        description:
          'Exporter that is used to view the distributed trace captured using OpenCensus. An exporter sends traces to any backend that is capable of consuming them. Recorded spans can be exported by registered exporters.',
        default: undefined,
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Name of the trace config in the following format: `organizations/{org}/environment/{env}/traceConfig`',
      }),
    ),
    overrides: t.Optional(
      t.Array(GoogleCloudApigeeV1RuntimeTraceConfigOverrideSchema, {
        description: 'List of trace configuration overrides for spicific API proxies.',
      }),
    ),
    revisionCreateTime: t.Optional(
      t.String({ description: 'The timestamp that the revision was created or updated.' }),
    ),
    revisionId: t.Optional(
      t.String({
        description:
          'Revision number which can be used by the runtime to detect if the trace config has changed between two versions.',
      }),
    ),
    samplingConfig: t.Optional(GoogleCloudApigeeV1RuntimeTraceSamplingConfigSchema),
  },
  {
    description:
      'NEXT ID: 8 RuntimeTraceConfig defines the configurations for distributed trace in an environment.',
  },
)

export const GoogleCloudApigeeV1EnvironmentConfigSchema = t.Object({
  arcConfigLocation: t.Optional(
    t.String({
      description:
        'The location for the config blob of API Runtime Control, aka Envoy Adapter, for op-based authentication as a URI, e.g. a Cloud Storage URI. This is only used by Envoy-based gateways.',
    }),
  ),
  createTime: t.Optional(
    t.String({ description: 'Time that the environment configuration was created.' }),
  ),
  dataCollectors: t.Optional(
    t.Array(GoogleCloudApigeeV1DataCollectorConfigSchema, {
      description: 'List of data collectors used by the deployments in the environment.',
    }),
  ),
  debugMask: t.Optional(GoogleCloudApigeeV1DebugMaskSchema),
  deploymentGroups: t.Optional(
    t.Array(GoogleCloudApigeeV1DeploymentGroupConfigSchema, {
      description: 'List of deployment groups in the environment.',
    }),
  ),
  deployments: t.Optional(
    t.Array(GoogleCloudApigeeV1DeploymentConfigSchema, {
      description: 'List of deployments in the environment.',
    }),
  ),
  envScopedRevisionId: t.Optional(
    t.String({
      description:
        'Revision ID for environment-scoped resources (e.g. target servers, keystores) in this config. This ID will increment any time a resource not scoped to a deployment group changes.',
    }),
  ),
  featureFlags: t.Optional(
    t.Record(t.String(), t.String(), {
      description: 'Feature flags inherited from the organization and environment.',
    }),
  ),
  flowhooks: t.Optional(
    t.Array(GoogleCloudApigeeV1FlowHookConfigSchema, {
      description: 'List of flow hooks in the environment.',
    }),
  ),
  forwardProxyUri: t.Optional(
    t.String({
      description:
        "The forward proxy's url to be used by the runtime. When set, runtime will send requests to the target via the given forward proxy. This is only used by programmable gateways.",
    }),
  ),
  gatewayConfigLocation: t.Optional(
    t.String({
      description:
        'The location for the gateway config blob as a URI, e.g. a Cloud Storage URI. This is only used by Envoy-based gateways.',
    }),
  ),
  keystores: t.Optional(
    t.Array(GoogleCloudApigeeV1KeystoreConfigSchema, {
      description: 'List of keystores in the environment.',
    }),
  ),
  name: t.Optional(
    t.String({
      description:
        'Name of the environment configuration in the following format: `organizations/{org}/environments/{env}/configs/{config}`',
    }),
  ),
  provider: t.Optional(
    t.String({
      description:
        'Used by the Control plane to add context information to help detect the source of the document during diagnostics and debugging.',
    }),
  ),
  pubsubTopic: t.Optional(
    t.String({ description: 'Name of the PubSub topic for the environment.' }),
  ),
  resourceReferences: t.Optional(
    t.Array(GoogleCloudApigeeV1ReferenceConfigSchema, {
      description: 'List of resource references in the environment.',
    }),
  ),
  resources: t.Optional(
    t.Array(GoogleCloudApigeeV1ResourceConfigSchema, {
      description: 'List of resource versions in the environment.',
    }),
  ),
  revisionId: t.Optional(
    t.String({
      description:
        'Revision ID of the environment configuration. The higher the value, the more recently the configuration was deployed.',
    }),
  ),
  sequenceNumber: t.Optional(t.String({ description: 'DEPRECATED: Use revision_id.' })),
  targets: t.Optional(
    t.Array(GoogleCloudApigeeV1TargetServerConfigSchema, {
      description:
        'List of target servers in the environment. Disabled target servers are not displayed.',
    }),
  ),
  traceConfig: t.Optional(GoogleCloudApigeeV1RuntimeTraceConfigSchema),
  uid: t.Optional(
    t.String({
      description:
        'Unique ID for the environment configuration. The ID will only change if the environment is deleted and recreated.',
    }),
  ),
})

export const GoogleCloudApigeeV1EnvironmentGroupSchema = t.Object(
  {
    createdAt: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The time at which the environment group was created as milliseconds since epoch.',
        readOnly: true,
      }),
    ),
    hostnames: t.Optional(
      t.Array(t.String(), { description: 'Required. Host names for this environment group.' }),
    ),
    lastModifiedAt: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The time at which the environment group was last updated as milliseconds since epoch.',
        readOnly: true,
      }),
    ),
    name: t.Optional(t.String({ description: 'ID of the environment group.' })),
    state: t.ReadonlyOptional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'CREATING', 'ACTIVE', 'DELETING', 'UPDATING'], {
        description:
          'Output only. State of the environment group. Values other than ACTIVE means the resource is not ready to use.',
        readOnly: true,
        default: undefined,
      }),
    ),
  },
  {
    description:
      'EnvironmentGroup configuration. An environment group is used to group one or more Apigee environments under a single host name.',
  },
)

export const GoogleCloudApigeeV1EnvironmentGroupAttachmentSchema = t.Object(
  {
    createdAt: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The time at which the environment group attachment was created as milliseconds since epoch.',
        readOnly: true,
      }),
    ),
    environment: t.Optional(t.String({ description: 'Required. ID of the attached environment.' })),
    environmentGroupId: t.ReadonlyOptional(
      t.String({ description: 'Output only. ID of the environment group.', readOnly: true }),
    ),
    name: t.Optional(t.String({ description: 'ID of the environment group attachment.' })),
  },
  {
    description:
      'EnvironmentGroupAttachment is a resource which defines an attachment of an environment to an environment group.',
  },
)

export const GoogleCloudApigeeV1RoutingRuleSchema = t.Object({
  basepath: t.Optional(
    t.String({
      description:
        'URI path prefix used to route to the specified environment. May contain one or more wildcards. For example, path segments consisting of a single `*` character will match any string.',
    }),
  ),
  deploymentGroup: t.Optional(
    t.String({
      description:
        'Name of a deployment group in an environment bound to the environment group in the following format: `organizations/{org}/environment/{env}/deploymentGroups/{group}` Only one of environment or deployment_group will be set.',
    }),
  ),
  envGroupRevision: t.Optional(
    t.String({
      description:
        'The env group config revision_id when this rule was added or last updated. This value is set when the rule is created and will only update if the the environment_id changes. It is used to determine if the runtime is up to date with respect to this rule. This field is omitted from the IngressConfig unless the GetDeployedIngressConfig API is called with view=FULL.',
    }),
  ),
  environment: t.Optional(
    t.String({
      description:
        'Name of an environment bound to the environment group in the following format: `organizations/{org}/environments/{env}`. Only one of environment or deployment_group will be set.',
    }),
  ),
  otherTargets: t.Optional(
    t.Array(t.String(), {
      description:
        'Conflicting targets, which will be resource names specifying either deployment groups or environments.',
    }),
  ),
  receiver: t.Optional(
    t.String({
      description:
        'The resource name of the proxy revision that is receiving this basepath in the following format: `organizations/{org}/apis/{api}/revisions/{rev}`. This field is omitted from the IngressConfig unless the GetDeployedIngressConfig API is called with view=FULL.',
    }),
  ),
  updateTime: t.Optional(
    t.String({
      description:
        'The unix timestamp when this rule was updated. This is updated whenever env_group_revision is updated. This field is omitted from the IngressConfig unless the GetDeployedIngressConfig API is called with view=FULL.',
    }),
  ),
})

export const GoogleCloudApigeeV1EnvironmentGroupConfigSchema = t.Object(
  {
    endpointChainingRules: t.Optional(
      t.Array(GoogleCloudApigeeV1EndpointChainingRuleSchema, {
        description: 'A list of proxies in each deployment group for proxy chaining calls.',
      }),
    ),
    hostnames: t.Optional(
      t.Array(t.String(), { description: 'Host names for the environment group.' }),
    ),
    location: t.Optional(
      t.String({
        description:
          'When this message appears in the top-level IngressConfig, this field will be populated in lieu of the inlined routing_rules and hostnames fields. Some URL for downloading the full EnvironmentGroupConfig for this group.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Name of the environment group in the following format: `organizations/{org}/envgroups/{envgroup}`.',
      }),
    ),
    revisionId: t.Optional(
      t.String({
        description:
          'Revision id that defines the ordering of the EnvironmentGroupConfig resource. The higher the revision, the more recently the configuration was deployed.',
      }),
    ),
    routingRules: t.Optional(
      t.Array(GoogleCloudApigeeV1RoutingRuleSchema, {
        description:
          "Ordered list of routing rules defining how traffic to this environment group's hostnames should be routed to different environments.",
      }),
    ),
    uid: t.Optional(
      t.String({
        description:
          'A unique id for the environment group config that will only change if the environment group is deleted and recreated.',
      }),
    ),
  },
  {
    description:
      'EnvironmentGroupConfig is a revisioned snapshot of an EnvironmentGroup and its associated routing rules.',
  },
)

export const GoogleCloudApigeeV1ExpireDeveloperSubscriptionRequestSchema = t.Object(
  {},
  { description: 'Request for ExpireDeveloperSubscription.' },
)

export const GoogleCloudApigeeV1ExportSchema = t.Object(
  {
    created: t.ReadonlyOptional(
      t.String({ description: 'Output only. Time the export job was created.', readOnly: true }),
    ),
    datastoreName: t.Optional(
      t.String({
        description: 'Name of the datastore that is the destination of the export job [datastore]',
      }),
    ),
    description: t.Optional(t.String({ description: 'Description of the export job.' })),
    error: t.ReadonlyOptional(
      t.String({ description: 'Output only. Error is set when export fails', readOnly: true }),
    ),
    executionTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Execution time for this export job. If the job is still in progress, it will be set to the amount of time that has elapsed since`created`, in seconds. Else, it will set to (`updated` - `created`), in seconds.',
        readOnly: true,
      }),
    ),
    name: t.Optional(t.String({ description: 'Display name of the export job.' })),
    self: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Self link of the export job. A URI that can be used to retrieve the status of an export job. Example: `/organizations/myorg/environments/myenv/analytics/exports/9cfc0d85-0f30-46d6-ae6f-318d0cb961bd`',
        readOnly: true,
      }),
    ),
    state: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Status of the export job. Valid values include `enqueued`, `running`, `completed`, and `failed`.',
        readOnly: true,
      }),
    ),
    updated: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Time the export job was last updated.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Details of an export job.' },
)

export const GoogleCloudApigeeV1ExportRequestSchema = t.Object(
  {
    csvDelimiter: t.Optional(
      t.String({
        description:
          'Optional. Delimiter used in the CSV file, if `outputFormat` is set to `csv`. Defaults to the `,` (comma) character. Supported delimiter characters include comma (`,`), pipe (`|`), and tab (`\\t`).',
      }),
    ),
    datastoreName: t.Optional(
      t.String({ description: 'Required. Name of the preconfigured datastore.' }),
    ),
    dateRange: t.Optional(GoogleCloudApigeeV1DateRangeSchema),
    description: t.Optional(t.String({ description: 'Optional. Description of the export job.' })),
    name: t.Optional(t.String({ description: 'Required. Display name of the export job.' })),
    outputFormat: t.Optional(
      t.String({
        description:
          'Optional. Output format of the export. Valid values include: `csv` or `json`. Defaults to `json`. Note: Configure the delimiter for CSV output using the `csvDelimiter` property.',
      }),
    ),
  },
  { description: 'Request body for [CreateExportRequest]' },
)

export const GoogleCloudApigeeV1FlowHookSchema = t.Object({
  continueOnError: t.Optional(
    t.Boolean({
      description:
        'Optional. Flag that specifies whether execution should continue if the flow hook throws an exception. Set to `true` to continue execution. Set to `false` to stop execution if the flow hook throws an exception. Defaults to `true`.',
    }),
  ),
  description: t.Optional(t.String({ description: 'Description of the flow hook.' })),
  flowHookPoint: t.ReadonlyOptional(
    t.String({
      description:
        'Output only. Where in the API call flow the flow hook is invoked. Must be one of `PreProxyFlowHook`, `PostProxyFlowHook`, `PreTargetFlowHook`, or `PostTargetFlowHook`.',
      readOnly: true,
    }),
  ),
  sharedFlow: t.Optional(
    t.String({
      description: 'Shared flow attached to this flow hook, or empty if there is none attached.',
    }),
  ),
})

export const GoogleCloudApigeeV1GenerateDownloadUrlRequestSchema = t.Object(
  {},
  { description: 'Request for GenerateDownloadUrl method.' },
)

export const GoogleCloudApigeeV1GenerateDownloadUrlResponseSchema = t.Object(
  {
    downloadUri: t.Optional(
      t.String({
        description:
          'The Google Cloud Storage signed URL that can be used to download the Archive zip file.',
      }),
    ),
  },
  { description: 'Response for GenerateDownloadUrl method.' },
)

export const GoogleCloudApigeeV1GenerateUploadUrlRequestSchema = t.Object(
  {},
  { description: 'Request for GenerateUploadUrl method.' },
)

export const GoogleCloudApigeeV1GenerateUploadUrlResponseSchema = t.Object(
  {
    uploadUri: t.Optional(
      t.String({
        description:
          'The Google Cloud Storage signed URL that can be used to upload a new Archive zip file.',
      }),
    ),
  },
  { description: 'Response for GenerateUploadUrl method.' },
)

export const GoogleCloudApigeeV1GetAsyncQueryResultUrlResponseURLInfoSchema = t.Object(
  {
    md5: t.Optional(t.String({ description: 'The MD5 Hash of the JSON data' })),
    sizeBytes: t.Optional(t.String({ description: 'The size of the returned file in bytes' })),
    uri: t.Optional(
      t.String({
        description:
          'The signed URL of the JSON data. Will be of the form `https://storage.googleapis.com/example-bucket/cat.jpeg?X-Goog-Algorithm= GOOG4-RSA-SHA256&X-Goog-Credential=example%40example-project.iam.gserviceaccount .com%2F20181026%2Fus-central1%2Fstorage%2Fgoog4_request&X-Goog-Date=20181026T18 1309Z&X-Goog-Expires=900&X-Goog-SignedHeaders=host&X-Goog-Signature=247a2aa45f16 9edf4d187d54e7cc46e4731b1e6273242c4f4c39a1d2507a0e58706e25e3a85a7dbb891d62afa849 6def8e260c1db863d9ace85ff0a184b894b117fe46d1225c82f2aa19efd52cf21d3e2022b3b868dc c1aca2741951ed5bf3bb25a34f5e9316a2841e8ff4c530b22ceaa1c5ce09c7cbb5732631510c2058 0e61723f5594de3aea497f195456a2ff2bdd0d13bad47289d8611b6f9cfeef0c46c91a455b94e90a 66924f722292d21e24d31dcfb38ce0c0f353ffa5a9756fc2a9f2b40bc2113206a81e324fc4fd6823 a29163fa845c8ae7eca1fcf6e5bb48b3200983c56c5ca81fffb151cca7402beddfc4a76b13344703 2ea7abedc098d2eb14a7`',
      }),
    ),
  },
  { description: 'A Signed URL and the relevant metadata associated with it.' },
)

export const GoogleCloudApigeeV1GetAsyncQueryResultUrlResponseSchema = t.Object(
  {
    urls: t.Optional(
      t.Array(GoogleCloudApigeeV1GetAsyncQueryResultUrlResponseURLInfoSchema, {
        description: 'The list of Signed URLs generated by the CreateAsyncQuery request',
      }),
    ),
  },
  { description: 'The response for GetAsyncQueryResultUrl' },
)

export const GoogleCloudApigeeV1GetSyncAuthorizationRequestSchema = t.Object(
  {},
  { description: 'Request for GetSyncAuthorization.' },
)

export const GoogleCloudApigeeV1IngressConfigSchema = t.Object({
  environmentGroups: t.Optional(
    t.Array(GoogleCloudApigeeV1EnvironmentGroupConfigSchema, {
      description: 'List of environment groups in the organization.',
    }),
  ),
  name: t.Optional(
    t.String({
      description:
        'Name of the resource in the following format: `organizations/{org}/deployedIngressConfig`.',
    }),
  ),
  revisionCreateTime: t.Optional(
    t.String({ description: 'Time at which the IngressConfig revision was created.' }),
  ),
  revisionId: t.Optional(
    t.String({
      description:
        'Revision id that defines the ordering on IngressConfig resources. The higher the revision, the more recently the configuration was deployed.',
    }),
  ),
  uid: t.Optional(
    t.String({
      description:
        'A unique id for the ingress config that will only change if the organization is deleted and recreated.',
    }),
  ),
})

export const GoogleCloudApigeeV1InstanceSchema = t.Object(
  {
    consumerAcceptList: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional. Customer accept list represents the list of projects (id/number) on customer side that can privately connect to the service attachment. It is an optional field which the customers can provide during the instance creation. By default, the customer project associated with the Apigee organization will be included to the list.',
      }),
    ),
    createdAt: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Time the instance was created in milliseconds since epoch.',
        readOnly: true,
      }),
    ),
    description: t.Optional(t.String({ description: 'Optional. Description of the instance.' })),
    diskEncryptionKeyName: t.Optional(
      t.String({
        description:
          'Customer Managed Encryption Key (CMEK) used for disk and volume encryption. Required for Apigee paid subscriptions only. Use the following format: `projects/([^/]+)/locations/([^/]+)/keyRings/([^/]+)/cryptoKeys/([^/]+)`',
      }),
    ),
    displayName: t.Optional(t.String({ description: 'Optional. Display name for the instance.' })),
    host: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Internal hostname or IP address of the Apigee endpoint used by clients to connect to the service.',
        readOnly: true,
      }),
    ),
    ipRange: t.Optional(
      t.String({
        description:
          'Optional. Comma-separated list of CIDR blocks of length 22 and/or 28 used to create the Apigee instance. Providing CIDR ranges is optional. You can provide just /22 or /28 or both (or neither). Ranges you provide should be freely available as part of a larger named range you have allocated to the Service Networking peering. If this parameter is not provided, Apigee automatically requests an available /22 and /28 CIDR block from Service Networking. Use the /22 CIDR block for configuring your firewall needs to allow traffic from Apigee. Input formats: `a.b.c.d/22` or `e.f.g.h/28` or `a.b.c.d/22,e.f.g.h/28`',
      }),
    ),
    lastModifiedAt: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Time the instance was last modified in milliseconds since epoch.',
        readOnly: true,
      }),
    ),
    location: t.Optional(
      t.String({ description: 'Required. Compute Engine location where the instance resides.' }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Required. Resource ID of the instance. Values must match the regular expression `^a-z{0,30}[a-z\\d]$`.',
      }),
    ),
    peeringCidrRange: t.Optional(
      t.UnionEnum(
        [
          'CIDR_RANGE_UNSPECIFIED',
          'SLASH_16',
          'SLASH_17',
          'SLASH_18',
          'SLASH_19',
          'SLASH_20',
          'SLASH_22',
          'SLASH_23',
        ],
        {
          description:
            'Optional. Size of the CIDR block range that will be reserved by the instance. PAID organizations support `SLASH_16` to `SLASH_20` and defaults to `SLASH_16`. Evaluation organizations support only `SLASH_23`.',
          default: undefined,
        },
      ),
    ),
    port: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Port number of the exposed Apigee endpoint.',
        readOnly: true,
      }),
    ),
    runtimeVersion: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Version of the runtime system running in the instance. The runtime system is the set of components that serve the API Proxy traffic in your Environments.',
        readOnly: true,
      }),
    ),
    serviceAttachment: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Resource name of the service attachment created for the instance in the format: `projects/*/regions/*/serviceAttachments/*` Apigee customers can privately forward traffic to this service attachment using the PSC endpoints.',
        readOnly: true,
      }),
    ),
    state: t.ReadonlyOptional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'CREATING', 'ACTIVE', 'DELETING', 'UPDATING'], {
        description:
          'Output only. State of the instance. Values other than `ACTIVE` means the resource is not ready to use.',
        readOnly: true,
        default: undefined,
      }),
    ),
  },
  { description: 'Apigee runtime instance.' },
)

export const GoogleCloudApigeeV1InstanceAttachmentSchema = t.Object(
  {
    createdAt: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Time the attachment was created in milliseconds since epoch.',
        readOnly: true,
      }),
    ),
    environment: t.Optional(t.String({ description: 'ID of the attached environment.' })),
    name: t.ReadonlyOptional(
      t.String({ description: 'Output only. ID of the attachment.', readOnly: true }),
    ),
  },
  {
    description:
      'InstanceAttachment represents the installation of an environment onto an instance.',
  },
)

export const GoogleCloudApigeeV1KeyValueEntrySchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'Resource URI that can be used to identify the scope of the key value map entries.',
      }),
    ),
    value: t.Optional(
      t.String({
        description:
          'Required. Data or payload that is being retrieved and associated with the unique key.',
      }),
    ),
  },
  {
    description:
      'Key value map pair where the value represents the data associated with the corresponding key. **Note**: Supported for Apigee hybrid 1.8.x and higher.',
  },
)

export const GoogleCloudApigeeV1KeyValueMapSchema = t.Object(
  {
    encrypted: t.Optional(
      t.Boolean({
        description:
          'Required. Flag that specifies whether entry values will be encrypted. This field is retained for backward compatibility and the value of encrypted will always be `true`. Apigee X and hybrid do not support unencrypted key value maps.',
      }),
    ),
    name: t.Optional(t.String({ description: 'Required. ID of the key value map.' })),
  },
  { description: 'Collection of key/value string pairs.' },
)

export const GoogleCloudApigeeV1KeystoreSchema = t.Object(
  {
    aliases: t.ReadonlyOptional(
      t.Array(t.String(), {
        description: 'Output only. Aliases in this keystore.',
        readOnly: true,
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Required. Resource ID for this keystore. Values must match the regular expression `[\\w[:space:].-]{1,255}`.',
      }),
    ),
  },
  { description: 'Datastore for Certificates and Aliases.' },
)

export const GoogleCloudApigeeV1ListApiCategoriesResponseSchema = t.Object(
  {
    data: t.Optional(
      t.Array(GoogleCloudApigeeV1ApiCategoryDataSchema, { description: 'Details of categories.' }),
    ),
    errorCode: t.Optional(
      t.String({ description: 'ID that can be used to find errors in the log files.' }),
    ),
    message: t.Optional(t.String({ description: 'Description of the operation.' })),
    requestId: t.Optional(
      t.String({ description: 'ID that can be used to find request details in the log files.' }),
    ),
    status: t.Optional(t.String({ description: 'Status of the operation.' })),
  },
  { description: 'the response for ListApiCategoriesRequest.' },
)

export const GoogleCloudApigeeV1ListApiProductsResponseSchema = t.Object({
  apiProduct: t.Optional(
    t.Array(GoogleCloudApigeeV1ApiProductSchema, {
      description: 'Lists all API product names defined for an organization.',
    }),
  ),
})

export const GoogleCloudApigeeV1ListApiProxiesResponseSchema = t.Object(
  { proxies: t.Optional(t.Array(GoogleCloudApigeeV1ApiProxySchema)) },
  {
    description:
      'To change this message, in the same CL add a change log in go/changing-api-proto-breaks-ui',
  },
)

export const GoogleCloudApigeeV1ListAppsResponseSchema = t.Object({
  app: t.Optional(t.Array(GoogleCloudApigeeV1AppSchema)),
})

export const GoogleCloudApigeeV1ListArchiveDeploymentsResponseSchema = t.Object(
  {
    archiveDeployments: t.Optional(
      t.Array(GoogleCloudApigeeV1ArchiveDeploymentSchema, {
        description: 'Archive Deployments in the specified environment.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'Page token that you can include in a ListArchiveDeployments request to retrieve the next page. If omitted, no subsequent pages exist.',
      }),
    ),
  },
  { description: 'Response for ListArchiveDeployments method.' },
)

export const GoogleCloudApigeeV1ListAsyncQueriesResponseSchema = t.Object(
  {
    queries: t.Optional(
      t.Array(GoogleCloudApigeeV1AsyncQuerySchema, {
        description: 'The asynchronous queries belong to requested resource name.',
      }),
    ),
  },
  { description: 'The response for ListAsyncQueries.' },
)

export const GoogleCloudApigeeV1ListCustomReportsResponseSchema = t.Object(
  { qualifier: t.Optional(t.Array(GoogleCloudApigeeV1CustomReportSchema)) },
  { description: 'This message encapsulates a list of custom report definitions' },
)

export const GoogleCloudApigeeV1ListDataCollectorsResponseSchema = t.Object(
  {
    dataCollectors: t.Optional(
      t.Array(GoogleCloudApigeeV1DataCollectorSchema, {
        description: 'Data collectors in the specified organization.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'Page token that you can include in a ListDataCollectors request to retrieve the next page. If omitted, no subsequent pages exist.',
      }),
    ),
  },
  { description: 'Response for ListDataCollectors.' },
)

export const GoogleCloudApigeeV1ListDatastoresResponseSchema = t.Object(
  {
    datastores: t.Optional(
      t.Array(GoogleCloudApigeeV1DatastoreSchema, { description: 'A list of datastores' }),
    ),
  },
  { description: 'The response for ListDatastores' },
)

export const GoogleCloudApigeeV1SessionSchema = t.Object(
  {
    id: t.Optional(t.String({ description: 'The debug session ID.' })),
    timestampMs: t.Optional(
      t.String({
        description: 'The first transaction creation timestamp in millisecond, recorded by UAP.',
      }),
    ),
  },
  { description: 'Session carries the debug session id and its creation time.' },
)

export const GoogleCloudApigeeV1ListDebugSessionsResponseSchema = t.Object({
  nextPageToken: t.Optional(
    t.String({
      description:
        'Page token that you can include in a ListDebugSessionsRequest to retrieve the next page. If omitted, no subsequent pages exist.',
    }),
  ),
  sessions: t.Optional(
    t.Array(GoogleCloudApigeeV1SessionSchema, {
      description:
        'Session info that includes debug session ID and the first transaction creation timestamp.',
    }),
  ),
})

export const GoogleCloudApigeeV1ListDeploymentsResponseSchema = t.Object({
  deployments: t.Optional(
    t.Array(GoogleCloudApigeeV1DeploymentSchema, { description: 'List of deployments.' }),
  ),
})

export const GoogleCloudApigeeV1ListDeveloperAppsResponseSchema = t.Object({
  app: t.Optional(
    t.Array(GoogleCloudApigeeV1DeveloperAppSchema, {
      description: 'List of developer apps and their credentials.',
    }),
  ),
})

export const GoogleCloudApigeeV1ListDeveloperSubscriptionsResponseSchema = t.Object(
  {
    developerSubscriptions: t.Optional(
      t.Array(GoogleCloudApigeeV1DeveloperSubscriptionSchema, {
        description: 'List of all subscriptions.',
      }),
    ),
    nextStartKey: t.Optional(
      t.String({
        description:
          'Value that can be sent as `startKey` to retrieve the next page of content. If this field is omitted, there are no subsequent pages.',
      }),
    ),
  },
  { description: 'Response for ListDeveloperSubscriptions.' },
)

export const GoogleCloudApigeeV1ListEndpointAttachmentsResponseSchema = t.Object(
  {
    endpointAttachments: t.Optional(
      t.Array(GoogleCloudApigeeV1EndpointAttachmentSchema, {
        description: 'Endpoint attachments in the specified organization.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'Page token that you can include in an `ListEndpointAttachments` request to retrieve the next page. If omitted, no subsequent pages exist.',
      }),
    ),
  },
  { description: 'Response for ListEndpointAttachments method.' },
)

export const GoogleCloudApigeeV1ListEnvironmentGroupAttachmentsResponseSchema = t.Object(
  {
    environmentGroupAttachments: t.Optional(
      t.Array(GoogleCloudApigeeV1EnvironmentGroupAttachmentSchema, {
        description: 'EnvironmentGroupAttachments for the specified environment group.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'Page token that you can include in a ListEnvironmentGroupAttachments request to retrieve the next page. If omitted, no subsequent pages exist.',
      }),
    ),
  },
  { description: 'Response for ListEnvironmentGroupAttachments.' },
)

export const GoogleCloudApigeeV1ListEnvironmentGroupsResponseSchema = t.Object(
  {
    environmentGroups: t.Optional(
      t.Array(GoogleCloudApigeeV1EnvironmentGroupSchema, {
        description: 'EnvironmentGroups in the specified organization.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'Page token that you can include in a ListEnvironmentGroups request to retrieve the next page. If omitted, no subsequent pages exist.',
      }),
    ),
  },
  { description: 'Response for ListEnvironmentGroups.' },
)

export const GoogleCloudApigeeV1ListEnvironmentResourcesResponseSchema = t.Object(
  {
    resourceFile: t.Optional(
      t.Array(GoogleCloudApigeeV1ResourceFileSchema, { description: 'List of resources files.' }),
    ),
  },
  { description: 'Response for ListEnvironmentResources' },
)

export const GoogleCloudApigeeV1ListExportsResponseSchema = t.Object(
  {
    exports: t.Optional(
      t.Array(GoogleCloudApigeeV1ExportSchema, { description: 'Details of the export jobs.' }),
    ),
  },
  { description: 'The response for ListExports' },
)

export const GoogleCloudApigeeV1ServiceIssuersMappingSchema = t.Object({
  emailIds: t.Optional(t.Array(t.String(), { description: 'List of trusted issuer email ids.' })),
  service: t.Optional(t.String({ description: 'String indicating the Apigee service name.' })),
})

export const GoogleCloudApigeeV1ListHybridIssuersResponseSchema = t.Object({
  issuers: t.Optional(
    t.Array(GoogleCloudApigeeV1ServiceIssuersMappingSchema, {
      description: 'Lists of hybrid services and its trusted issuer email ids.',
    }),
  ),
})

export const GoogleCloudApigeeV1ListInstanceAttachmentsResponseSchema = t.Object(
  {
    attachments: t.Optional(
      t.Array(GoogleCloudApigeeV1InstanceAttachmentSchema, {
        description: 'Attachments for the instance.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'Page token that you can include in a ListInstanceAttachments request to retrieve the next page of content. If omitted, no subsequent pages exist.',
      }),
    ),
  },
  { description: 'Response for ListInstanceAttachments.' },
)

export const GoogleCloudApigeeV1ListInstancesResponseSchema = t.Object(
  {
    instances: t.Optional(
      t.Array(GoogleCloudApigeeV1InstanceSchema, {
        description: 'Instances in the specified organization.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'Page token that you can include in a ListInstance request to retrieve the next page of content. If omitted, no subsequent pages exist.',
      }),
    ),
  },
  { description: 'Response for ListInstances.' },
)

export const GoogleCloudApigeeV1ListKeyValueEntriesResponseSchema = t.Object(
  {
    keyValueEntries: t.Optional(
      t.Array(GoogleCloudApigeeV1KeyValueEntrySchema, {
        description: 'One or more key value map keys and values.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token that can be sent as `next_page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
  },
  {
    description:
      'The request structure for listing key value map keys and its corresponding values.',
  },
)

export const GoogleCloudApigeeV1NatAddressSchema = t.Object(
  {
    ipAddress: t.ReadonlyOptional(
      t.String({ description: 'Output only. The static IPV4 address.', readOnly: true }),
    ),
    name: t.Optional(t.String({ description: 'Required. Resource ID of the NAT address.' })),
    state: t.ReadonlyOptional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'CREATING', 'RESERVED', 'ACTIVE', 'DELETING'], {
        description: 'Output only. State of the nat address.',
        readOnly: true,
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Apigee NAT(network address translation) address. A NAT address is a static external IP address used for Internet egress traffic.',
  },
)

export const GoogleCloudApigeeV1ListNatAddressesResponseSchema = t.Object(
  {
    natAddresses: t.Optional(
      t.Array(GoogleCloudApigeeV1NatAddressSchema, {
        description: 'List of NAT Addresses for the instance.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'Page token that you can include in a ListNatAddresses request to retrieve the next page of content. If omitted, no subsequent pages exist.',
      }),
    ),
  },
  { description: 'Response for ListNatAddresses.' },
)

export const GoogleCloudApigeeV1ListOfDevelopersResponseSchema = t.Object({
  developer: t.Optional(
    t.Array(GoogleCloudApigeeV1DeveloperSchema, { description: 'List of developers.' }),
  ),
})

export const GoogleCloudApigeeV1OrganizationProjectMappingSchema = t.Object({
  location: t.ReadonlyOptional(
    t.String({
      description:
        'Output only. The Google Cloud region where control plane data is located. For more information, see https://cloud.google.com/about/locations/.',
      readOnly: true,
    }),
  ),
  organization: t.Optional(t.String({ description: 'Name of the Apigee organization.' })),
  projectId: t.Optional(
    t.String({ description: 'Google Cloud project associated with the Apigee organization' }),
  ),
  projectIds: t.Optional(
    t.Array(t.String(), {
      description:
        'DEPRECATED: Use `project_id`. An Apigee Organization is mapped to a single project.',
    }),
  ),
})

export const GoogleCloudApigeeV1ListOrganizationsResponseSchema = t.Object({
  organizations: t.Optional(
    t.Array(GoogleCloudApigeeV1OrganizationProjectMappingSchema, {
      description: 'List of Apigee organizations and associated Google Cloud projects.',
    }),
  ),
})

export const GoogleCloudApigeeV1RateRangeSchema = t.Object(
  {
    end: t.Optional(
      t.String({
        description: 'Ending value of the range. Set to 0 or `null` for the last range of values.',
      }),
    ),
    fee: t.Optional(GoogleTypeMoneySchema),
    start: t.Optional(
      t.String({
        description:
          'Starting value of the range. Set to 0 or `null` for the initial range of values.',
      }),
    ),
  },
  {
    description:
      'API call volume range and the fees charged when the total number of API calls is within the range.',
  },
)

export const GoogleCloudApigeeV1RevenueShareRangeSchema = t.Object(
  {
    end: t.Optional(
      t.String({
        description: 'Ending value of the range. Set to 0 or `null` for the last range of values.',
      }),
    ),
    sharePercentage: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Percentage of the revenue to be shared with the developer. For example, to share 21 percent of the total revenue with the developer, set this value to 21. Specify a decimal number with a maximum of two digits following the decimal point.',
      }),
    ),
    start: t.Optional(
      t.String({
        description:
          'Starting value of the range. Set to 0 or `null` for the initial range of values.',
      }),
    ),
  },
  {
    description:
      'API call volume range and the percentage of revenue to share with the developer when the total number of API calls is within the range.',
  },
)

export const GoogleCloudApigeeV1RatePlanSchema = t.Object(
  {
    apiproduct: t.Optional(
      t.String({ description: 'Name of the API product that the rate plan is associated with.' }),
    ),
    billingPeriod: t.Optional(
      t.UnionEnum(['BILLING_PERIOD_UNSPECIFIED', 'WEEKLY', 'MONTHLY'], {
        description: 'Frequency at which the customer will be billed.',
        default: undefined,
      }),
    ),
    consumptionPricingRates: t.Optional(
      t.Array(GoogleCloudApigeeV1RateRangeSchema, {
        description:
          'API call volume ranges and the fees charged when the total number of API calls is within a given range. The method used to calculate the final fee depends on the selected pricing model. For example, if the pricing model is `STAIRSTEP` and the ranges are defined as follows: ``` { "start": 1, "end": 100, "fee": 75 }, { "start": 101, "end": 200, "fee": 100 }, } ``` Then the following fees would be charged based on the total number of API calls (assuming the currency selected is `USD`): * 1 call costs $75 * 50 calls cost $75 * 150 calls cost $100 The number of API calls cannot exceed 200.',
      }),
    ),
    consumptionPricingType: t.Optional(
      t.UnionEnum(
        ['CONSUMPTION_PRICING_TYPE_UNSPECIFIED', 'FIXED_PER_UNIT', 'BANDED', 'TIERED', 'STAIRSTEP'],
        { description: 'Pricing model used for consumption-based charges.', default: undefined },
      ),
    ),
    createdAt: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Time that the rate plan was created in milliseconds since epoch.',
        readOnly: true,
      }),
    ),
    currencyCode: t.Optional(
      t.String({
        description:
          'Currency to be used for billing. Consists of a three-letter code as defined by the [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) standard.',
      }),
    ),
    description: t.Optional(t.String({ description: 'Description of the rate plan.' })),
    displayName: t.Optional(t.String({ description: 'Display name of the rate plan.' })),
    endTime: t.Optional(
      t.String({
        description:
          'Time when the rate plan will expire in milliseconds since epoch. Set to 0 or `null` to indicate that the rate plan should never expire.',
      }),
    ),
    fixedFeeFrequency: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Frequency at which the fixed fee is charged.',
      }),
    ),
    fixedRecurringFee: t.Optional(GoogleTypeMoneySchema),
    lastModifiedAt: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Time the rate plan was last modified in milliseconds since epoch.',
        readOnly: true,
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({ description: 'Output only. Name of the rate plan.', readOnly: true }),
    ),
    paymentFundingModel: t.Optional(
      t.UnionEnum(['PAYMENT_FUNDING_MODEL_UNSPECIFIED', 'PREPAID', 'POSTPAID'], {
        description:
          'DEPRECATED: This field is no longer supported and will eventually be removed when Apigee Hybrid 1.5/1.6 is no longer supported. Instead, use the `billingType` field inside `DeveloperMonetizationConfig` resource. Flag that specifies the billing account type, prepaid or postpaid.',
        default: undefined,
      }),
    ),
    revenueShareRates: t.Optional(
      t.Array(GoogleCloudApigeeV1RevenueShareRangeSchema, {
        description: 'Details of the revenue sharing model.',
      }),
    ),
    revenueShareType: t.Optional(
      t.UnionEnum(['REVENUE_SHARE_TYPE_UNSPECIFIED', 'FIXED', 'VOLUME_BANDED'], {
        description: 'Method used to calculate the revenue that is shared with developers.',
        default: undefined,
      }),
    ),
    setupFee: t.Optional(GoogleTypeMoneySchema),
    startTime: t.Optional(
      t.String({
        description: 'Time when the rate plan becomes active in milliseconds since epoch.',
      }),
    ),
    state: t.Optional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'DRAFT', 'PUBLISHED'], {
        description: 'Current state of the rate plan (draft or published).',
        default: undefined,
      }),
    ),
  },
  { description: 'Rate plan details.' },
)

export const GoogleCloudApigeeV1ListRatePlansResponseSchema = t.Object(
  {
    nextStartKey: t.Optional(
      t.String({
        description:
          'Value that can be sent as `startKey` to retrieve the next page of content. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    ratePlans: t.Optional(
      t.Array(GoogleCloudApigeeV1RatePlanSchema, {
        description: 'List of rate plans in an organization.',
      }),
    ),
  },
  { description: 'Response for ListRatePlans.' },
)

export const GoogleCloudApigeeV1SecurityIncidentSchema = t.Object(
  {
    detectionTypes: t.ReadonlyOptional(
      t.Array(t.String(), {
        description:
          'Output only. Detection types which are part of the incident. Examples: Flooder, OAuth Abuser, Static Content Scraper, Anomaly Detection.',
        readOnly: true,
      }),
    ),
    displayName: t.Optional(t.String({ description: 'Display name of the security incident.' })),
    firstDetectedTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The time when events associated with the incident were first detected.',
        readOnly: true,
      }),
    ),
    lastDetectedTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The time when events associated with the incident were last detected.',
        readOnly: true,
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Immutable. Name of the security incident resource. Format: organizations/{org}/environments/{environment}/securityIncidents/{incident} Example: organizations/apigee-org/environments/dev/securityIncidents/1234-5678-9101-1111',
      }),
    ),
    riskLevel: t.ReadonlyOptional(
      t.UnionEnum(['RISK_LEVEL_UNSPECIFIED', 'LOW', 'MODERATE', 'SEVERE'], {
        description: 'Output only. Risk level of the incident.',
        readOnly: true,
        default: undefined,
      }),
    ),
    trafficCount: t.Optional(
      t.String({ description: 'Total traffic detected as part of the incident.' }),
    ),
  },
  { description: 'Represents an SecurityIncident resource.' },
)

export const GoogleCloudApigeeV1ListSecurityIncidentsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token that can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    securityIncidents: t.Optional(
      t.Array(GoogleCloudApigeeV1SecurityIncidentSchema, {
        description: 'List of security incidents in the organization',
      }),
    ),
  },
  { description: 'Response for ListSecurityIncidents.' },
)

export const GoogleCloudApigeeV1SecurityProfileEnvironmentSchema = t.Object(
  {
    attachTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Time at which environment was attached to the security profile.',
        readOnly: true,
      }),
    ),
    environment: t.ReadonlyOptional(
      t.String({ description: 'Output only. Name of the environment.', readOnly: true }),
    ),
  },
  {
    description:
      'Environment information of attached environments. Scoring an environment is enabled only if it is attached to a security profile.',
  },
)

export const GoogleCloudApigeeV1SecurityProfileScoringConfigSchema = t.Object(
  {
    description: t.Optional(t.String({ description: 'Description of the config.' })),
    scorePath: t.Optional(
      t.String({ description: 'Path of the component config used for scoring.' }),
    ),
    title: t.Optional(t.String({ description: 'Title of the config.' })),
  },
  { description: 'Security configurations to manage scoring.' },
)

export const GoogleCloudApigeeV1SecurityProfileSchema = t.Object(
  {
    displayName: t.Optional(t.String({ description: 'Display name of the security profile.' })),
    environments: t.Optional(
      t.Array(GoogleCloudApigeeV1SecurityProfileEnvironmentSchema, {
        description: 'List of environments attached to security profile.',
      }),
    ),
    maxScore: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. Maximum security score that can be generated by this profile.',
        readOnly: true,
      }),
    ),
    minScore: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. Minimum security score that can be generated by this profile.',
        readOnly: true,
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Immutable. Name of the security profile resource. Format: organizations/{org}/securityProfiles/{profile}',
      }),
    ),
    revisionCreateTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. The time when revision was created.', readOnly: true }),
    ),
    revisionId: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Revision ID of the security profile.',
        readOnly: true,
      }),
    ),
    revisionPublishTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The time when revision was published. Once published, the security profile revision cannot be updated further and can be attached to environments.',
        readOnly: true,
      }),
    ),
    revisionUpdateTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. The time when revision was updated.', readOnly: true }),
    ),
    scoringConfigs: t.Optional(
      t.Array(GoogleCloudApigeeV1SecurityProfileScoringConfigSchema, {
        description: 'List of profile scoring configs in this revision.',
      }),
    ),
  },
  { description: 'Represents a SecurityProfile resource.' },
)

export const GoogleCloudApigeeV1ListSecurityProfileRevisionsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token that can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    securityProfiles: t.Optional(
      t.Array(GoogleCloudApigeeV1SecurityProfileSchema, {
        description:
          'List of security profile revisions. The revisions may be attached or unattached to any environment.',
      }),
    ),
  },
  { description: 'Response for ListSecurityProfileRevisions.' },
)

export const GoogleCloudApigeeV1ListSecurityProfilesResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token that can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    securityProfiles: t.Optional(
      t.Array(GoogleCloudApigeeV1SecurityProfileSchema, {
        description:
          'List of security profiles in the organization. The profiles may be attached or unattached to any environment. This will return latest revision of each profile.',
      }),
    ),
  },
  { description: 'Response for ListSecurityProfiles.' },
)

export const GoogleCloudApigeeV1SecurityReportMetadataSchema = t.Object(
  {
    dimensions: t.Optional(
      t.Array(t.String(), { description: 'Dimensions of the SecurityReport.' }),
    ),
    endTimestamp: t.Optional(t.String({ description: 'End timestamp of the query range.' })),
    metrics: t.Optional(
      t.Array(t.String(), {
        description:
          'Metrics of the SecurityReport. Example: ["name:bot_count,func:sum,alias:sum_bot_count"]',
      }),
    ),
    mimeType: t.Optional(t.String({ description: 'MIME type / Output format.' })),
    startTimestamp: t.Optional(t.String({ description: 'Start timestamp of the query range.' })),
    timeUnit: t.Optional(
      t.String({ description: 'Query GroupBy time unit. Example: "seconds", "minute", "hour"' }),
    ),
  },
  { description: 'Metadata for the security report.' },
)

export const GoogleCloudApigeeV1SecurityReportResultMetadataSchema = t.Object(
  {
    expires: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Expire_time is set to 7 days after report creation. Query result will be unaccessable after this time. Example: "2021-05-04T13:38:52-07:00"',
        readOnly: true,
      }),
    ),
    self: t.Optional(
      t.String({
        description:
          'Self link of the query results. Example: `/organizations/myorg/environments/myenv/securityReports/9cfc0d85-0f30-46d6-ae6f-318d0cb961bd/result` or following format if query is running at host level: `/organizations/myorg/hostSecurityReports/9cfc0d85-0f30-46d6-ae6f-318d0cb961bd/result`',
      }),
    ),
  },
  { description: 'Contains informations about the security report results.' },
)

export const GoogleCloudApigeeV1SecurityReportSchema = t.Object(
  {
    created: t.Optional(t.String({ description: 'Creation time of the query.' })),
    displayName: t.Optional(t.String({ description: 'Display Name specified by the user.' })),
    envgroupHostname: t.Optional(
      t.String({ description: 'Hostname is available only when query is executed at host level.' }),
    ),
    error: t.Optional(t.String({ description: 'Error is set when query fails.' })),
    executionTime: t.Optional(
      t.String({ description: 'ExecutionTime is available only after the query is completed.' }),
    ),
    queryParams: t.Optional(GoogleCloudApigeeV1SecurityReportMetadataSchema),
    reportDefinitionId: t.Optional(t.String({ description: 'Report Definition ID.' })),
    result: t.Optional(GoogleCloudApigeeV1SecurityReportResultMetadataSchema),
    resultFileSize: t.Optional(
      t.String({ description: 'ResultFileSize is available only after the query is completed.' }),
    ),
    resultRows: t.Optional(
      t.String({ description: 'ResultRows is available only after the query is completed.' }),
    ),
    self: t.Optional(
      t.String({
        description:
          'Self link of the query. Example: `/organizations/myorg/environments/myenv/securityReports/9cfc0d85-0f30-46d6-ae6f-318d0cb961bd` or following format if query is running at host level: `/organizations/myorg/hostSecurityReports/9cfc0d85-0f30-46d6-ae6f-318d0cb961bd`',
      }),
    ),
    state: t.Optional(
      t.String({
        description:
          'Query state could be "enqueued", "running", "completed", "expired" and "failed".',
      }),
    ),
    updated: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Last updated timestamp for the query.',
        readOnly: true,
      }),
    ),
  },
  { description: 'SecurityReport saves all the information about the created security report.' },
)

export const GoogleCloudApigeeV1ListSecurityReportsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'If the number of security reports exceeded the page size requested, the token can be used to fetch the next page in a subsequent call. If the response is the last page and there are no more reports to return this field is left empty.',
      }),
    ),
    securityReports: t.Optional(
      t.Array(GoogleCloudApigeeV1SecurityReportSchema, {
        description: 'The security reports belong to requested resource name.',
      }),
    ),
  },
  { description: 'The response for SecurityReports.' },
)

export const GoogleCloudApigeeV1SharedFlowSchema = t.Object(
  {
    latestRevisionId: t.Optional(
      t.String({
        description: 'The id of the most recently created revision for this shared flow.',
      }),
    ),
    metaData: t.Optional(GoogleCloudApigeeV1EntityMetadataSchema),
    name: t.Optional(t.String({ description: 'The ID of the shared flow.' })),
    revision: t.Optional(
      t.Array(t.String(), { description: 'A list of revisions of this shared flow.' }),
    ),
  },
  { description: 'The metadata describing a shared flow' },
)

export const GoogleCloudApigeeV1ListSharedFlowsResponseSchema = t.Object(
  { sharedFlows: t.Optional(t.Array(GoogleCloudApigeeV1SharedFlowSchema)) },
  {
    description:
      'To change this message, in the same CL add a change log in go/changing-api-proto-breaks-ui',
  },
)

export const GoogleCloudApigeeV1TraceSamplingConfigSchema = t.Object(
  {
    sampler: t.Optional(
      t.UnionEnum(['SAMPLER_UNSPECIFIED', 'OFF', 'PROBABILITY'], {
        description: 'Sampler of distributed tracing. OFF is the default value.',
        default: undefined,
      }),
    ),
    samplingRate: t.Optional(
      t.Number({
        format: 'float',
        description:
          'Field sampling rate. This value is only applicable when using the PROBABILITY sampler. The supported values are > 0 and <= 0.5.',
      }),
    ),
  },
  {
    description:
      'TraceSamplingConfig represents the detail settings of distributed tracing. Only the fields that are defined in the distributed trace configuration can be overridden using the distribute trace configuration override APIs.',
  },
)

export const GoogleCloudApigeeV1TraceConfigOverrideSchema = t.Object(
  {
    apiProxy: t.Optional(
      t.String({
        description: 'ID of the API proxy that will have its trace configuration overridden.',
      }),
    ),
    name: t.Optional(
      t.String({
        description: 'ID of the trace configuration override specified as a system-generated UUID.',
      }),
    ),
    samplingConfig: t.Optional(GoogleCloudApigeeV1TraceSamplingConfigSchema),
  },
  { description: 'A representation of a configuration override.' },
)

export const GoogleCloudApigeeV1ListTraceConfigOverridesResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token value that can be passed as `page_token` to retrieve the next page of content.',
      }),
    ),
    traceConfigOverrides: t.Optional(
      t.Array(GoogleCloudApigeeV1TraceConfigOverrideSchema, {
        description: 'List all trace configuration overrides in an environment.',
      }),
    ),
  },
  { description: 'Response for ListTraceConfigOverrides.' },
)

export const GoogleCloudApigeeV1MetadataSchema = t.Object(
  {
    errors: t.Optional(t.Array(t.String(), { description: 'List of error messages as strings.' })),
    notices: t.Optional(
      t.Array(t.String(), {
        description:
          'List of additional information such as data source, if result was truncated. For example: ``` "notices": [ "Source:Postgres", "PG Host:uappg0rw.e2e.apigeeks.net", "query served by:4b64601e-40de-4eb1-bfb9-eeee7ac929ed", "Table used: edge.api.uapgroup2.agg_api" ]```',
      }),
    ),
  },
  { description: 'Encapsulates additional information about query execution.' },
)

export const GoogleCloudApigeeV1MetricAggregationSchema = t.Object(
  {
    aggregation: t.Optional(
      t.UnionEnum(
        ['AGGREGATION_FUNCTION_UNSPECIFIED', 'AVG', 'SUM', 'MIN', 'MAX', 'COUNT_DISTINCT'],
        { description: 'Aggregation function associated with the metric.', default: undefined },
      ),
    ),
    name: t.Optional(t.String({ description: 'Name of the metric' })),
    order: t.Optional(
      t.UnionEnum(['ORDER_UNSPECIFIED', 'ASCENDING', 'DESCENDING'], {
        description:
          'Ordering for this aggregation in the result. For time series this is ignored since the ordering of points depends only on the timestamp, not the values.',
        default: undefined,
      }),
    ),
  },
  { description: 'The optionally aggregated metric to query with its ordering.' },
)

export const GoogleCloudApigeeV1OperationMetadataProgressSchema = t.Object(
  {
    description: t.Optional(t.String({ description: "Description of the operation's progress." })),
    details: t.Optional(
      t.Record(t.String(), t.Unknown(), { description: 'The additional details of the progress.' }),
    ),
    percentDone: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The percentage of the operation progress.',
      }),
    ),
    state: t.Optional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'NOT_STARTED', 'IN_PROGRESS', 'FINISHED'], {
        description: 'State of the operation.',
        default: undefined,
      }),
    ),
  },
  { description: 'Information about operation progress.' },
)

export const GoogleCloudApigeeV1OperationMetadataSchema = t.Object(
  {
    operationType: t.Optional(
      t.UnionEnum(['OPERATION_TYPE_UNSPECIFIED', 'INSERT', 'DELETE', 'UPDATE'], {
        default: undefined,
      }),
    ),
    progress: t.Optional(GoogleCloudApigeeV1OperationMetadataProgressSchema),
    state: t.Optional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'NOT_STARTED', 'IN_PROGRESS', 'FINISHED'], {
        default: undefined,
      }),
    ),
    targetResourceName: t.Optional(
      t.String({ description: 'Name of the resource for which the operation is operating on.' }),
    ),
    warnings: t.Optional(
      t.Array(t.String(), { description: 'Warnings encountered while executing the operation.' }),
    ),
  },
  { description: 'Metadata describing an Operation.' },
)

export const GoogleCloudApigeeV1OptimizedStatsNodeSchema = t.Object(
  { data: t.Optional(t.Array(t.Unknown())) },
  {
    description:
      'Encapsulates a data node as represented below: ``` { "identifier": { "names": [ "apiproxy" ], "values": [ "sirjee" ] }, "metric": [ { "env": "prod", "name": "sum(message_count)", "values": [ 36.0 ] } ] }``` or ``` { "env": "prod", "name": "sum(message_count)", "values": [ 36.0 ] }``` Depending on whether a dimension is present in the query or not the data node type can be a simple metric value or dimension identifier with list of metrics.',
  },
)

export const GoogleCloudApigeeV1OptimizedStatsResponseSchema = t.Object(
  {
    TimeUnit: t.Optional(
      t.Array(t.String(), {
        description: 'List of time unit values. Time unit refers to an epoch timestamp value.',
      }),
    ),
    metaData: t.Optional(GoogleCloudApigeeV1MetadataSchema),
    resultTruncated: t.Optional(
      t.Boolean({
        description:
          'Boolean flag that indicates whether the results were truncated based on the limit parameter.',
      }),
    ),
    stats: t.Optional(GoogleCloudApigeeV1OptimizedStatsNodeSchema),
  },
  { description: 'Encapsulates a response format for JavaScript Optimized Scenario.' },
)

export const GoogleCloudApigeeV1OptimizedStatsSchema = t.Object({
  Response: t.Optional(GoogleCloudApigeeV1OptimizedStatsResponseSchema),
})

export const GoogleCloudApigeeV1OrganizationSchema = t.Object({
  addonsConfig: t.Optional(GoogleCloudApigeeV1AddonsConfigSchema),
  analyticsRegion: t.Optional(
    t.String({
      description:
        'Required. DEPRECATED: This field will be deprecated once Apigee supports DRZ. Primary Google Cloud region for analytics data storage. For valid values, see [Create an Apigee organization](https://cloud.google.com/apigee/docs/api-platform/get-started/create-org).',
    }),
  ),
  apiConsumerDataEncryptionKeyName: t.Optional(
    t.String({
      description:
        'Cloud KMS key name used for encrypting API consumer data. Required for US/EU regions when [BillingType](#BillingType) is `SUBSCRIPTION`. When [BillingType](#BillingType) is `EVALUATION` or the region is not US/EU, a Google-Managed encryption key will be used. Format: `projects/*/locations/*/keyRings/*/cryptoKeys/*`',
    }),
  ),
  apiConsumerDataLocation: t.Optional(
    t.String({
      description:
        'This field is needed only for customers with control plane in US or EU. Apigee stores some control plane data only in single region. This field determines which single region Apigee should use. For example: "us-west1" when control plane is in US or "europe-west2" when control plane is in EU.',
    }),
  ),
  apigeeProjectId: t.ReadonlyOptional(
    t.String({
      description:
        'Output only. Apigee Project ID associated with the organization. Use this project to allowlist Apigee in the Service Attachment when using private service connect with Apigee.',
      readOnly: true,
    }),
  ),
  attributes: t.Optional(t.Array(t.String(), { description: 'Not used by Apigee.' })),
  authorizedNetwork: t.Optional(
    t.String({
      description:
        'Compute Engine network used for Service Networking to be peered with Apigee runtime instances. See [Getting started with the Service Networking API](https://cloud.google.com/service-infrastructure/docs/service-networking/getting-started). Valid only when [RuntimeType](#RuntimeType) is set to `CLOUD`. The value must be set before the creation of a runtime instance and can be updated only when there are no runtime instances. For example: `default`. Apigee also supports shared VPC (that is, the host network project is not the same as the one that is peering with Apigee). See [Shared VPC overview](https://cloud.google.com/vpc/docs/shared-vpc). To use a shared VPC network, use the following format: `projects/{host-project-id}/{region}/networks/{network-name}`. For example: `projects/my-sharedvpc-host/global/networks/mynetwork` **Note:** Not supported for Apigee hybrid.',
    }),
  ),
  billingType: t.Optional(
    t.UnionEnum(['BILLING_TYPE_UNSPECIFIED', 'SUBSCRIPTION', 'EVALUATION', 'PAYG'], {
      description:
        'Billing type of the Apigee organization. See [Apigee pricing](https://cloud.google.com/apigee/pricing).',
      default: undefined,
    }),
  ),
  caCertificate: t.ReadonlyOptional(
    t.String({
      format: 'byte',
      description:
        'Output only. Base64-encoded public certificate for the root CA of the Apigee organization. Valid only when [RuntimeType](#RuntimeType) is `CLOUD`.',
      readOnly: true,
    }),
  ),
  controlPlaneEncryptionKeyName: t.Optional(
    t.String({
      description:
        'Cloud KMS key name used for encrypting control plane data that is stored in a multi region. Required when [BillingType](#BillingType) is `SUBSCRIPTION`. When [BillingType](#BillingType) is `EVALUATION`, a Google-Managed encryption key will be used. Format: `projects/*/locations/*/keyRings/*/cryptoKeys/*`',
    }),
  ),
  createdAt: t.ReadonlyOptional(
    t.String({
      description:
        'Output only. Time that the Apigee organization was created in milliseconds since epoch.',
      readOnly: true,
    }),
  ),
  customerName: t.Optional(t.String({ description: 'Not used by Apigee.' })),
  description: t.Optional(t.String({ description: 'Description of the Apigee organization.' })),
  displayName: t.Optional(
    t.String({
      description: 'Display name for the Apigee organization. Unused, but reserved for future use.',
    }),
  ),
  environments: t.ReadonlyOptional(
    t.Array(t.String(), {
      description: 'Output only. List of environments in the Apigee organization.',
      readOnly: true,
    }),
  ),
  expiresAt: t.ReadonlyOptional(
    t.String({
      description: 'Output only. Time that the Apigee organization is scheduled for deletion.',
      readOnly: true,
    }),
  ),
  lastModifiedAt: t.ReadonlyOptional(
    t.String({
      description:
        'Output only. Time that the Apigee organization was last modified in milliseconds since epoch.',
      readOnly: true,
    }),
  ),
  name: t.ReadonlyOptional(
    t.String({ description: 'Output only. Name of the Apigee organization.', readOnly: true }),
  ),
  portalDisabled: t.Optional(t.Boolean({ description: 'Configuration for the Portals settings.' })),
  projectId: t.ReadonlyOptional(
    t.String({
      description: 'Output only. Project ID associated with the Apigee organization.',
      readOnly: true,
    }),
  ),
  properties: t.Optional(GoogleCloudApigeeV1PropertiesSchema),
  runtimeDatabaseEncryptionKeyName: t.Optional(
    t.String({
      description:
        'Cloud KMS key name used for encrypting the data that is stored and replicated across runtime instances. Update is not allowed after the organization is created. Required when [RuntimeType](#RuntimeType) is `CLOUD`. If not specified when [RuntimeType](#RuntimeType) is `TRIAL`, a Google-Managed encryption key will be used. For example: "projects/foo/locations/us/keyRings/bar/cryptoKeys/baz". **Note:** Not supported for Apigee hybrid.',
    }),
  ),
  runtimeType: t.Optional(
    t.UnionEnum(['RUNTIME_TYPE_UNSPECIFIED', 'CLOUD', 'HYBRID'], {
      description:
        'Required. Runtime type of the Apigee organization based on the Apigee subscription purchased.',
      default: undefined,
    }),
  ),
  state: t.ReadonlyOptional(
    t.UnionEnum(['STATE_UNSPECIFIED', 'CREATING', 'ACTIVE', 'DELETING', 'UPDATING'], {
      description:
        'Output only. State of the organization. Values other than ACTIVE means the resource is not ready to use.',
      readOnly: true,
      default: undefined,
    }),
  ),
  subscriptionType: t.ReadonlyOptional(
    t.UnionEnum(['SUBSCRIPTION_TYPE_UNSPECIFIED', 'PAID', 'TRIAL'], {
      description:
        'Output only. DEPRECATED: This will eventually be replaced by BillingType. Subscription type of the Apigee organization. Valid values include trial (free, limited, and for evaluation purposes only) or paid (full subscription has been purchased). See [Apigee pricing](https://cloud.google.com/apigee/pricing/).',
      readOnly: true,
      default: undefined,
    }),
  ),
  type: t.Optional(
    t.UnionEnum(['TYPE_UNSPECIFIED', 'TYPE_TRIAL', 'TYPE_PAID', 'TYPE_INTERNAL'], {
      description: 'Not used by Apigee.',
      default: undefined,
    }),
  ),
})

export const GoogleCloudApigeeV1ProvisionOrganizationRequestSchema = t.Object(
  {
    analyticsRegion: t.Optional(
      t.String({
        description:
          'Primary Cloud Platform region for analytics data storage. For valid values, see [Create an organization](https://cloud.google.com/apigee/docs/hybrid/latest/precog-provision). Defaults to `us-west1`.',
      }),
    ),
    authorizedNetwork: t.Optional(
      t.String({
        description:
          'Compute Engine network used for Service Networking to be peered with Apigee runtime instances. See [Getting started with the Service Networking API](https://cloud.google.com/service-infrastructure/docs/service-networking/getting-started). Apigee also supports shared VPC (that is, the host network project is not the same as the one that is peering with Apigee). See [Shared VPC overview](https://cloud.google.com/vpc/docs/shared-vpc). To use a shared VPC network, use the following format: `projects/{host-project-id}/{region}/networks/{network-name}`. For example: `projects/my-sharedvpc-host/global/networks/mynetwork`',
      }),
    ),
    runtimeLocation: t.Optional(
      t.String({
        description:
          'Cloud Platform location for the runtime instance. Defaults to zone `us-west1-a`. If a region is provided, `EVAL` organizations will use the region for automatically selecting a zone for the runtime instance.',
      }),
    ),
  },
  { description: 'Request for ProvisionOrganization.' },
)

export const GoogleCloudApigeeV1QueryMetricSchema = t.Object(
  {
    alias: t.Optional(
      t.String({
        description:
          'Alias for the metric. Alias will be used to replace metric name in query results.',
      }),
    ),
    function: t.Optional(t.String({ description: 'Aggregation function: avg, min, max, or sum.' })),
    name: t.Optional(t.String({ description: 'Required. Metric name.' })),
    operator: t.Optional(t.String({ description: 'One of `+`, `-`, `/`, `%`, `*`.' })),
    value: t.Optional(
      t.String({ description: 'Operand value should be provided when operator is set.' }),
    ),
  },
  {
    description:
      'More info about Metric: https://docs.apigee.com/api-platform/analytics/analytics-reference#metrics',
  },
)

export const GoogleCloudApigeeV1QuerySchema = t.Object({
  csvDelimiter: t.Optional(
    t.String({
      description:
        'Delimiter used in the CSV file, if `outputFormat` is set to `csv`. Defaults to the `,` (comma) character. Supported delimiter characters include comma (`,`), pipe (`|`), and tab (`\\t`).',
    }),
  ),
  dimensions: t.Optional(
    t.Array(t.String(), {
      description:
        'A list of dimensions. https://docs.apigee.com/api-platform/analytics/analytics-reference#dimensions',
    }),
  ),
  envgroupHostname: t.Optional(
    t.String({
      description:
        'Hostname needs to be specified if query intends to run at host level. This field is only allowed when query is submitted by CreateHostAsyncQuery where analytics data will be grouped by organization and hostname.',
    }),
  ),
  filter: t.Optional(
    t.String({
      description:
        'Boolean expression that can be used to filter data. Filter expressions can be combined using AND/OR terms and should be fully parenthesized to avoid ambiguity. See Analytics metrics, dimensions, and filters reference https://docs.apigee.com/api-platform/analytics/analytics-reference for more information on the fields available to filter on. For more information on the tokens that you use to build filter expressions, see Filter expression syntax. https://docs.apigee.com/api-platform/analytics/asynch-reports-api#filter-expression-syntax',
    }),
  ),
  groupByTimeUnit: t.Optional(
    t.String({
      description:
        'Time unit used to group the result set. Valid values include: second, minute, hour, day, week, or month. If a query includes groupByTimeUnit, then the result is an aggregation based on the specified time unit and the resultant timestamp does not include milliseconds precision. If a query omits groupByTimeUnit, then the resultant timestamp includes milliseconds precision.',
    }),
  ),
  limit: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Maximum number of rows that can be returned in the result.',
    }),
  ),
  metrics: t.Optional(
    t.Array(GoogleCloudApigeeV1QueryMetricSchema, { description: 'A list of Metrics.' }),
  ),
  name: t.Optional(t.String({ description: 'Asynchronous Query Name.' })),
  outputFormat: t.Optional(
    t.String({
      description:
        'Valid values include: `csv` or `json`. Defaults to `json`. Note: Configure the delimiter for CSV output using the csvDelimiter property.',
    }),
  ),
  reportDefinitionId: t.Optional(t.String({ description: 'Asynchronous Report ID.' })),
  timeRange: t.Optional(t.Unknown()),
})

export const GoogleCloudApigeeV1QueryTabularStatsRequestSchema = t.Object(
  {
    dimensions: t.Optional(
      t.Array(t.String(), {
        description: 'Required. List of dimension names to group the aggregations by.',
      }),
    ),
    filter: t.Optional(
      t.String({
        description:
          "Filter further on specific dimension values. Follows the same grammar as custom report's filter expressions. Example, apiproxy eq 'foobar'. https://cloud.google.com/apigee/docs/api-platform/analytics/analytics-reference#filters",
      }),
    ),
    metrics: t.Optional(
      t.Array(GoogleCloudApigeeV1MetricAggregationSchema, {
        description: 'Required. List of metrics and their aggregations.',
      }),
    ),
    pageSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Page size represents the number of rows.',
      }),
    ),
    pageToken: t.Optional(t.String({ description: 'Identifies a sequence of rows.' })),
    timeRange: t.Optional(GoogleTypeIntervalSchema),
  },
  {
    description:
      'Request payload representing the query to be run for fetching security statistics as rows.',
  },
)

export const GoogleCloudApigeeV1QueryTabularStatsResponseSchema = t.Object(
  {
    columns: t.Optional(
      t.Array(t.String(), {
        description:
          'Column names corresponding to the same order as the inner values in the stats field.',
      }),
    ),
    nextPageToken: t.Optional(t.String({ description: 'Next page token.' })),
    values: t.Optional(
      t.Array(t.Array(t.Unknown()), { description: 'Resultant rows from the executed query.' }),
    ),
  },
  {
    description:
      'Encapsulates two kinds of stats that are results of the dimensions and aggregations requested. - Tabular rows. - Time series data. Example of tabular rows, Represents security stats results as a row of flat values.',
  },
)

export const GoogleCloudApigeeV1QueryTimeSeriesStatsRequestSchema = t.Object(
  {
    dimensions: t.Optional(
      t.Array(t.String(), {
        description:
          'List of dimension names to group the aggregations by. If no dimensions are passed, a single trend line representing the requested metric aggregations grouped by environment is returned.',
      }),
    ),
    filter: t.Optional(
      t.String({
        description:
          "Filter further on specific dimension values. Follows the same grammar as custom report's filter expressions. Example, apiproxy eq 'foobar'. https://cloud.google.com/apigee/docs/api-platform/analytics/analytics-reference#filters",
      }),
    ),
    metrics: t.Optional(
      t.Array(GoogleCloudApigeeV1MetricAggregationSchema, {
        description: 'Required. List of metrics and their aggregations.',
      }),
    ),
    pageSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Page size represents the number of time series sequences, one per unique set of dimensions and their values.',
      }),
    ),
    pageToken: t.Optional(
      t.String({
        description: 'Page token stands for a specific collection of time series sequences.',
      }),
    ),
    timeRange: t.Optional(GoogleTypeIntervalSchema),
    timestampOrder: t.Optional(
      t.UnionEnum(['ORDER_UNSPECIFIED', 'ASCENDING', 'DESCENDING'], {
        description:
          'Order the sequences in increasing or decreasing order of timestamps. Default is descending order of timestamps (latest first).',
        default: undefined,
      }),
    ),
    windowSize: t.Optional(
      t.UnionEnum(['WINDOW_SIZE_UNSPECIFIED', 'MINUTE', 'HOUR', 'DAY', 'MONTH'], {
        description: 'Time buckets to group the stats by.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'QueryTimeSeriesStatsRequest represents a query that returns a collection of time series sequences grouped by their values.',
  },
)

export const GoogleCloudApigeeV1QueryTimeSeriesStatsResponseSequenceSchema = t.Object(
  {
    dimensions: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Map of dimensions and their values that uniquely identifies a time series sequence.',
      }),
    ),
    points: t.Optional(
      t.Array(t.Array(t.Unknown()), {
        description: 'List of points. First value of each inner list is a timestamp.',
      }),
    ),
  },
  { description: 'A sequence of time series.' },
)

export const GoogleCloudApigeeV1QueryTimeSeriesStatsResponseSchema = t.Object(
  {
    columns: t.Optional(
      t.Array(t.String(), {
        description:
          'Column names corresponding to the same order as the inner values in the stats field.',
      }),
    ),
    nextPageToken: t.Optional(t.String({ description: 'Next page token.' })),
    values: t.Optional(
      t.Array(GoogleCloudApigeeV1QueryTimeSeriesStatsResponseSequenceSchema, {
        description: 'Results of the query returned as a JSON array.',
      }),
    ),
  },
  { description: 'Represents security stats result as a collection of time series sequences.' },
)

export const GoogleCloudApigeeV1ReferenceSchema = t.Object(
  {
    description: t.Optional(
      t.String({ description: 'Optional. A human-readable description of this reference.' }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Required. The resource id of this reference. Values must match the regular expression [\\w\\s\\-.]+.',
      }),
    ),
    refers: t.Optional(
      t.String({
        description:
          'Required. The id of the resource to which this reference refers. Must be the id of a resource that exists in the parent environment and is of the given resource_type.',
      }),
    ),
    resourceType: t.Optional(
      t.String({
        description:
          "The type of resource referred to by this reference. Valid values are 'KeyStore' or 'TrustStore'.",
      }),
    ),
  },
  {
    description:
      'A Reference configuration. References must refer to a keystore that also exists in the parent environment.',
  },
)

export const GoogleCloudApigeeV1UpdateErrorSchema = t.Object(
  {
    code: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'Status code.', default: undefined },
      ),
    ),
    message: t.Optional(t.String({ description: 'User-friendly error message.' })),
    resource: t.Optional(
      t.String({
        description:
          'The sub resource specific to this error (e.g. a proxy deployed within the EnvironmentConfig). If empty the error refers to the top level resource.',
      }),
    ),
    type: t.Optional(
      t.String({
        description:
          'A string that uniquely identifies the type of error. This provides a more reliable means to deduplicate errors across revisions and instances.',
      }),
    ),
  },
  { description: 'Details on why a resource update failed in the runtime.' },
)

export const GoogleCloudApigeeV1RevisionStatusSchema = t.Object(
  {
    errors: t.Optional(
      t.Array(GoogleCloudApigeeV1UpdateErrorSchema, {
        description: 'Errors reported when attempting to load this revision.',
      }),
    ),
    jsonSpec: t.Optional(
      t.String({
        description:
          'The json content of the resource revision. Large specs should be sent individually via the spec field to avoid hitting request size limits.',
      }),
    ),
    replicas: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of replicas that have successfully loaded this revision.',
      }),
    ),
    revisionId: t.Optional(t.String({ description: 'The revision of the resource.' })),
  },
  { description: 'The status of a specific resource revision.' },
)

export const GoogleCloudApigeeV1ResourceStatusSchema = t.Object(
  {
    resource: t.Optional(
      t.String({
        description:
          'The resource name. Currently only two resources are supported: EnvironmentGroup - organizations/{org}/envgroups/{envgroup} EnvironmentConfig - organizations/{org}/environments/{environment}/deployedConfig',
      }),
    ),
    revisions: t.Optional(
      t.Array(GoogleCloudApigeeV1RevisionStatusSchema, {
        description: 'Revisions of the resource currently deployed in the instance.',
      }),
    ),
    totalReplicas: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The total number of replicas that should have this resource.',
      }),
    ),
    uid: t.Optional(
      t.String({
        description:
          'The uid of the resource. In the unexpected case that the instance has multiple uids for the same name, they should be reported under separate ResourceStatuses.',
      }),
    ),
  },
  { description: 'The status of a resource loaded in the runtime.' },
)

export const GoogleCloudApigeeV1ReportInstanceStatusRequestSchema = t.Object(
  {
    instanceUid: t.Optional(
      t.String({
        description:
          'A unique ID for the instance which is guaranteed to be unique in case the user installs multiple hybrid runtimes with the same instance ID.',
      }),
    ),
    reportTime: t.Optional(
      t.String({
        description:
          "The time the report was generated in the runtime. Used to prevent an old status from overwriting a newer one. An instance should space out it's status reports so that clock skew does not play a factor.",
      }),
    ),
    resources: t.Optional(
      t.Array(GoogleCloudApigeeV1ResourceStatusSchema, {
        description: 'Status for config resources',
      }),
    ),
  },
  { description: 'Request for ReportInstanceStatus.' },
)

export const GoogleCloudApigeeV1ReportInstanceStatusResponseSchema = t.Object(
  {},
  { description: 'Placeholder for future enhancements to status reporting protocol' },
)

export const GoogleCloudApigeeV1RuntimeConfigSchema = t.Object(
  {
    analyticsBucket: t.Optional(
      t.String({ description: 'Cloud Storage bucket used for uploading Analytics records.' }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Name of the resource in the following format: `organizations/{org}/runtimeConfig`.',
      }),
    ),
    tenantProjectId: t.ReadonlyOptional(
      t.String({
        description:
          "Output only. Tenant project ID associated with the Apigee organization. The tenant project is used to host Google-managed resources that are dedicated to this Apigee organization. Clients have limited access to resources within the tenant project used to support Apigee runtime instances. Access to the tenant project is managed using SetSyncAuthorization. It can be empty if the tenant project hasn't been created yet.",
        readOnly: true,
      }),
    ),
    traceBucket: t.Optional(
      t.String({ description: 'Cloud Storage bucket used for uploading Trace records.' }),
    ),
  },
  { description: 'Runtime configuration for the organization. Response for GetRuntimeConfig.' },
)

export const GoogleCloudApigeeV1SchemaSchemaPropertySchema = t.Object(
  {
    createTime: t.Optional(
      t.String({
        description:
          'Time the field was created in RFC3339 string form. For example: `2016-02-26T10:23:09.592Z`.',
      }),
    ),
    custom: t.Optional(
      t.String({
        description:
          'Flag that specifies whether the field is standard in the dataset or a custom field created by the customer. `true` indicates that it is a custom field.',
      }),
    ),
    type: t.Optional(t.String({ description: 'Data type of the field.' })),
  },
  { description: 'Properties for the schema field.' },
)

export const GoogleCloudApigeeV1SchemaSchemaElementSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'Name of the field.' })),
    properties: t.Optional(GoogleCloudApigeeV1SchemaSchemaPropertySchema),
  },
  { description: 'Message type for the schema element' },
)

export const GoogleCloudApigeeV1SchemaSchema = t.Object(
  {
    dimensions: t.Optional(
      t.Array(GoogleCloudApigeeV1SchemaSchemaElementSchema, {
        description: 'List of schema fields grouped as dimensions.',
      }),
    ),
    meta: t.Optional(
      t.Array(t.String(), {
        description:
          'Additional metadata associated with schema. This is a legacy field and usually consists of an empty array of strings.',
      }),
    ),
    metrics: t.Optional(
      t.Array(GoogleCloudApigeeV1SchemaSchemaElementSchema, {
        description:
          'List of schema fields grouped as dimensions that can be used with an aggregate function such as `sum`, `avg`, `min`, and `max`.',
      }),
    ),
  },
  { description: 'Response for Schema call' },
)

export const GoogleCloudApigeeV1SecurityProfileEnvironmentAssociationSchema = t.Object(
  {
    attachTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time when environment was attached to the security profile.',
        readOnly: true,
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Immutable. Name of the profile-environment association resource. Format: organizations/{org}/securityProfiles/{profile}/environments/{env}',
      }),
    ),
    securityProfileRevisionId: t.Optional(
      t.String({ description: 'Revision ID of the security profile.' }),
    ),
  },
  { description: 'Represents a SecurityProfileEnvironmentAssociation resource.' },
)

export const GoogleCloudApigeeV1SecurityReportQueryMetricSchema = t.Object(
  {
    aggregationFunction: t.Optional(
      t.String({ description: 'Aggregation function: avg, min, max, or sum.' }),
    ),
    alias: t.Optional(
      t.String({
        description:
          'Alias for the metric. Alias will be used to replace metric name in query results.',
      }),
    ),
    name: t.Optional(t.String({ description: 'Required. Metric name.' })),
    operator: t.Optional(t.String({ description: 'One of `+`, `-`, `/`, `%`, `*`.' })),
    value: t.Optional(
      t.String({ description: 'Operand value should be provided when operator is set.' }),
    ),
  },
  { description: 'Metric of the Query' },
)

export const GoogleCloudApigeeV1SecurityReportQuerySchema = t.Object(
  {
    csvDelimiter: t.Optional(
      t.String({
        description:
          'Delimiter used in the CSV file, if `outputFormat` is set to `csv`. Defaults to the `,` (comma) character. Supported delimiter characters include comma (`,`), pipe (`|`), and tab (`\\t`).',
      }),
    ),
    dimensions: t.Optional(
      t.Array(t.String(), {
        description:
          'A list of dimensions. https://docs.apigee.com/api-platform/analytics/analytics-reference#dimensions',
      }),
    ),
    displayName: t.Optional(
      t.String({ description: 'Security Report display name which users can specify.' }),
    ),
    envgroupHostname: t.Optional(
      t.String({
        description:
          'Hostname needs to be specified if query intends to run at host level. This field is only allowed when query is submitted by CreateHostSecurityReport where analytics data will be grouped by organization and hostname.',
      }),
    ),
    filter: t.Optional(
      t.String({
        description:
          'Boolean expression that can be used to filter data. Filter expressions can be combined using AND/OR terms and should be fully parenthesized to avoid ambiguity. See Analytics metrics, dimensions, and filters reference https://docs.apigee.com/api-platform/analytics/analytics-reference for more information on the fields available to filter on. For more information on the tokens that you use to build filter expressions, see Filter expression syntax. https://docs.apigee.com/api-platform/analytics/asynch-reports-api#filter-expression-syntax',
      }),
    ),
    groupByTimeUnit: t.Optional(
      t.String({
        description:
          'Time unit used to group the result set. Valid values include: second, minute, hour, day, week, or month. If a query includes groupByTimeUnit, then the result is an aggregation based on the specified time unit and the resultant timestamp does not include milliseconds precision. If a query omits groupByTimeUnit, then the resultant timestamp includes milliseconds precision.',
      }),
    ),
    limit: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Maximum number of rows that can be returned in the result.',
      }),
    ),
    metrics: t.Optional(
      t.Array(GoogleCloudApigeeV1SecurityReportQueryMetricSchema, {
        description: 'A list of Metrics.',
      }),
    ),
    mimeType: t.Optional(
      t.String({
        description:
          'Valid values include: `csv` or `json`. Defaults to `json`. Note: Configure the delimiter for CSV output using the csvDelimiter property.',
      }),
    ),
    reportDefinitionId: t.Optional(t.String({ description: 'Report Definition ID.' })),
    timeRange: t.Optional(t.Unknown()),
  },
  { description: 'Body structure when user makes a request to create a security report.' },
)

export const GoogleCloudApigeeV1SecurityReportResultViewSchema = t.Object(
  {
    code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Error code when there is a failure.',
      }),
    ),
    error: t.Optional(t.String({ description: 'Error message when there is a failure.' })),
    metadata: t.Optional(GoogleCloudApigeeV1SecurityReportMetadataSchema),
    rows: t.Optional(
      t.Array(t.Unknown(), {
        description:
          'Rows of security report result. Each row is a JSON object. Example: {sum(message_count): 1, developer_app: "(not set)",…}',
      }),
    ),
    state: t.Optional(t.String({ description: 'State of retrieving ResultView.' })),
  },
  { description: 'The response for security report result view APIs.' },
)

export const GoogleCloudApigeeV1SetAddonsRequestSchema = t.Object(
  { addonsConfig: t.Optional(GoogleCloudApigeeV1AddonsConfigSchema) },
  { description: 'Request for SetAddons.' },
)

export const GoogleCloudApigeeV1SharedFlowRevisionSchema = t.Object(
  {
    configurationVersion: t.Optional(GoogleCloudApigeeV1ConfigVersionSchema),
    contextInfo: t.Optional(
      t.String({ description: 'A textual description of the shared flow revision.' }),
    ),
    createdAt: t.Optional(
      t.String({
        description:
          'Time at which this shared flow revision was created, in milliseconds since epoch.',
      }),
    ),
    description: t.Optional(t.String({ description: 'Description of the shared flow revision.' })),
    displayName: t.Optional(
      t.String({ description: 'The human readable name of this shared flow.' }),
    ),
    entityMetaDataAsProperties: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'A Key-Value map of metadata about this shared flow revision.',
      }),
    ),
    lastModifiedAt: t.Optional(
      t.String({
        description:
          'Time at which this shared flow revision was most recently modified, in milliseconds since epoch.',
      }),
    ),
    name: t.Optional(t.String({ description: 'The resource ID of the parent shared flow.' })),
    policies: t.Optional(
      t.Array(t.String(), {
        description: 'A list of policy names included in this shared flow revision.',
      }),
    ),
    resourceFiles: t.Optional(GoogleCloudApigeeV1ResourceFilesSchema),
    resources: t.Optional(
      t.Array(t.String(), {
        description:
          'A list of the resources included in this shared flow revision formatted as "{type}://{name}".',
      }),
    ),
    revision: t.Optional(t.String({ description: 'The resource ID of this revision.' })),
    sharedFlows: t.Optional(
      t.Array(t.String(), {
        description: 'A list of the shared flow names included in this shared flow revision.',
      }),
    ),
    type: t.Optional(t.String({ description: 'The string "Application"' })),
  },
  { description: 'The metadata describing a shared flow revision.' },
)

export const GoogleCloudApigeeV1StatsEnvironmentStatsSchema = t.Object(
  {
    dimensions: t.Optional(
      t.Array(GoogleCloudApigeeV1DimensionMetricSchema, {
        description: 'List of metrics grouped under dimensions.',
      }),
    ),
    metrics: t.Optional(
      t.Array(GoogleCloudApigeeV1MetricSchema, {
        description:
          'In the final response, only one of the following fields will be present based on the dimensions provided. If no dimensions are provided, then only top-level metrics is provided. If dimensions are included, then there will be a top-level dimensions field under environments which will contain metrics values and the dimension name. Example: ``` "environments": [ { "dimensions": [ { "metrics": [ { "name": "sum(message_count)", "values": [ "2.14049521E8" ] } ], "name": "nit_proxy" } ], "name": "prod" } ]``` or ```"environments": [ { "metrics": [ { "name": "sum(message_count)", "values": [ "2.19026331E8" ] } ], "name": "prod" } ]``` List of metric values.',
      }),
    ),
    name: t.Optional(t.String({ description: 'Name of the environment.' })),
  },
  {
    description:
      'Encapsulates the environment wrapper: ``` "environments": [ { "metrics": [ { "name": "sum(message_count)", "values": [ "2.52056245E8" ] } ], "name": "prod" } ]```',
  },
)

export const GoogleCloudApigeeV1StatsHostStatsSchema = t.Object(
  {
    dimensions: t.Optional(
      t.Array(GoogleCloudApigeeV1DimensionMetricSchema, {
        description: 'List of metrics grouped under dimensions.',
      }),
    ),
    metrics: t.Optional(
      t.Array(GoogleCloudApigeeV1MetricSchema, {
        description:
          'In the final response, only one of the following fields will be present based on the dimensions provided. If no dimensions are provided, then only the top-level metrics are provided. If dimensions are included, then there will be a top-level dimensions field under hostnames which will contain metrics values and the dimension name. Example: ``` "hosts": [ { "dimensions": [ { "metrics": [ { "name": "sum(message_count)", "values": [ "2.14049521E8" ] } ], "name": "nit_proxy" } ], "name": "example.com" } ]``` OR ```"hosts": [ { "metrics": [ { "name": "sum(message_count)", "values": [ "2.19026331E8" ] } ], "name": "example.com" } ]``` List of metric values.',
      }),
    ),
    name: t.Optional(t.String({ description: 'Hostname used in query.' })),
  },
  {
    description:
      'Encapsulates the hostname wrapper: ``` "hosts": [ { "metrics": [ { "name": "sum(message_count)", "values": [ "2.52056245E8" ] } ], "name": "example.com" } ]```',
  },
)

export const GoogleCloudApigeeV1StatsSchema = t.Object(
  {
    environments: t.Optional(
      t.Array(GoogleCloudApigeeV1StatsEnvironmentStatsSchema, {
        description: 'List of query results on the environment level.',
      }),
    ),
    hosts: t.Optional(
      t.Array(GoogleCloudApigeeV1StatsHostStatsSchema, {
        description: 'List of query results grouped by host.',
      }),
    ),
    metaData: t.Optional(GoogleCloudApigeeV1MetadataSchema),
  },
  { description: 'Encapsulates a `stats` response.' },
)

export const GoogleCloudApigeeV1SubscriptionSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'Full name of the Pub/Sub subcription. Use the following structure in your request: `subscription "projects/foo/subscription/bar"`',
      }),
    ),
  },
  { description: 'Pub/Sub subscription of an environment.' },
)

export const GoogleCloudApigeeV1SyncAuthorizationSchema = t.Object({
  etag: t.Optional(
    t.String({
      format: 'byte',
      description:
        "Entity tag (ETag) used for optimistic concurrency control as a way to help prevent simultaneous updates from overwriting each other. For example, when you call [getSyncAuthorization](organizations/getSyncAuthorization) an ETag is returned in the response. Pass that ETag when calling the [setSyncAuthorization](organizations/setSyncAuthorization) to ensure that you are updating the correct version. If you don't pass the ETag in the call to `setSyncAuthorization`, then the existing authorization is overwritten indiscriminately. **Note**: We strongly recommend that you use the ETag in the read-modify-write cycle to avoid race conditions.",
    }),
  ),
  identities: t.Optional(
    t.Array(t.String(), {
      description:
        'Required. Array of service accounts to grant access to control plane resources, each specified using the following format: `serviceAccount:` service-account-name. The service-account-name is formatted like an email address. For example: `my-synchronizer-manager-service_account@my_project_id.iam.gserviceaccount.com` You might specify multiple service accounts, for example, if you have multiple environments and wish to assign a unique service account to each one. The service accounts must have **Apigee Synchronizer Manager** role. See also [Create service accounts](https://cloud.google.com/apigee/docs/hybrid/latest/sa-about#create-the-service-accounts).',
    }),
  ),
})

export const GoogleCloudApigeeV1TlsInfoCommonNameSchema = t.Object({
  value: t.Optional(t.String({ description: 'The TLS Common Name string of the certificate.' })),
  wildcardMatch: t.Optional(
    t.Boolean({
      description: 'Indicates whether the cert should be matched against as a wildcard cert.',
    }),
  ),
})

export const GoogleCloudApigeeV1TlsInfoSchema = t.Object(
  {
    ciphers: t.Optional(
      t.Array(t.String(), {
        description:
          'The SSL/TLS cipher suites to be used. For programmable proxies, it must be one of the cipher suite names listed in: http://docs.oracle.com/javase/8/docs/technotes/guides/security/StandardNames.html#ciphersuites. For configurable proxies, it must follow the configuration specified in: https://commondatastorage.googleapis.com/chromium-boringssl-docs/ssl.h.html#Cipher-suite-configuration. This setting has no effect for configurable proxies when negotiating TLS 1.3.',
      }),
    ),
    clientAuthEnabled: t.Optional(t.Boolean({ description: 'Optional. Enables two-way TLS.' })),
    commonName: t.Optional(GoogleCloudApigeeV1TlsInfoCommonNameSchema),
    enabled: t.Optional(
      t.Boolean({
        description:
          'Required. Enables TLS. If false, neither one-way nor two-way TLS will be enabled.',
      }),
    ),
    ignoreValidationErrors: t.Optional(
      t.Boolean({
        description:
          'If true, Edge ignores TLS certificate errors. Valid when configuring TLS for target servers and target endpoints, and when configuring virtual hosts that use 2-way TLS. When used with a target endpoint/target server, if the backend system uses SNI and returns a cert with a subject Distinguished Name (DN) that does not match the hostname, there is no way to ignore the error and the connection fails.',
      }),
    ),
    keyAlias: t.Optional(
      t.String({
        description:
          'Required if `client_auth_enabled` is true. The resource ID for the alias containing the private key and cert.',
      }),
    ),
    keyStore: t.Optional(
      t.String({
        description: 'Required if `client_auth_enabled` is true. The resource ID of the keystore.',
      }),
    ),
    protocols: t.Optional(t.Array(t.String(), { description: 'The TLS versioins to be used.' })),
    trustStore: t.Optional(t.String({ description: 'The resource ID of the truststore.' })),
  },
  { description: 'TLS configuration information for virtual hosts and TargetServers.' },
)

export const GoogleCloudApigeeV1TargetServerSchema = t.Object(
  {
    description: t.Optional(
      t.String({ description: 'Optional. A human-readable description of this TargetServer.' }),
    ),
    host: t.Optional(
      t.String({
        description:
          'Required. The host name this target connects to. Value must be a valid hostname as described by RFC-1123.',
      }),
    ),
    isEnabled: t.Optional(
      t.Boolean({
        description:
          'Optional. Enabling/disabling a TargetServer is useful when TargetServers are used in load balancing configurations, and one or more TargetServers need to taken out of rotation periodically. Defaults to true.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Required. The resource id of this target server. Values must match the regular expression ',
      }),
    ),
    port: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Required. The port number this target connects to on the given host. Value must be between 1 and 65535, inclusive.',
      }),
    ),
    protocol: t.Optional(
      t.UnionEnum(['PROTOCOL_UNSPECIFIED', 'HTTP', 'GRPC'], {
        description: 'Immutable. The protocol used by this TargetServer.',
        default: undefined,
      }),
    ),
    sSLInfo: t.Optional(GoogleCloudApigeeV1TlsInfoSchema),
  },
  {
    description:
      'TargetServer configuration. TargetServers are used to decouple a proxy TargetEndpoint HTTPTargetConnections from concrete URLs for backend services.',
  },
)

export const GoogleCloudApigeeV1TestDatastoreResponseSchema = t.Object(
  {
    error: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Error message of test connection failure',
        readOnly: true,
      }),
    ),
    state: t.ReadonlyOptional(
      t.String({ description: 'Output only. It could be `completed` or `failed`', readOnly: true }),
    ),
  },
  { description: 'The response for TestDatastore' },
)

export const GoogleCloudApigeeV1TraceConfigSchema = t.Object(
  {
    endpoint: t.Optional(t.String({ description: 'Required. Endpoint of the exporter.' })),
    exporter: t.Optional(
      t.UnionEnum(['EXPORTER_UNSPECIFIED', 'JAEGER', 'CLOUD_TRACE'], {
        description:
          'Required. Exporter that is used to view the distributed trace captured using OpenCensus. An exporter sends traces to any backend that is capable of consuming them. Recorded spans can be exported by registered exporters.',
        default: undefined,
      }),
    ),
    samplingConfig: t.Optional(GoogleCloudApigeeV1TraceSamplingConfigSchema),
  },
  { description: 'TraceConfig defines the configurations in an environment of distributed trace.' },
)

export const GoogleIamV1AuditLogConfigSchema = t.Object(
  {
    exemptedMembers: t.Optional(
      t.Array(t.String(), {
        description:
          'Specifies the identities that do not cause logging for this type of permission. Follows the same format of Binding.members.',
      }),
    ),
    logType: t.Optional(
      t.UnionEnum(['LOG_TYPE_UNSPECIFIED', 'ADMIN_READ', 'DATA_WRITE', 'DATA_READ'], {
        description: 'The log type that this config enables.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Provides the configuration for logging a type of permissions. Example: { "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" } ] } This enables \'DATA_READ\' and \'DATA_WRITE\' logging, while exempting jose@example.com from DATA_READ logging.',
  },
)

export const GoogleIamV1AuditConfigSchema = t.Object(
  {
    auditLogConfigs: t.Optional(
      t.Array(GoogleIamV1AuditLogConfigSchema, {
        description: 'The configuration for logging of each type of permission.',
      }),
    ),
    service: t.Optional(
      t.String({
        description:
          'Specifies a service that will be enabled for audit logging. For example, `storage.googleapis.com`, `cloudsql.googleapis.com`. `allServices` is a special value that covers all services.',
      }),
    ),
  },
  {
    description:
      'Specifies the audit configuration for a service. The configuration determines which permission types are logged, and what identities, if any, are exempted from logging. An AuditConfig must have one or more AuditLogConfigs. If there are AuditConfigs for both `allServices` and a specific service, the union of the two AuditConfigs is used for that service: the log_types specified in each AuditConfig are enabled, and the exempted_members in each AuditLogConfig are exempted. Example Policy with multiple AuditConfigs: { "audit_configs": [ { "service": "allServices", "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" }, { "log_type": "ADMIN_READ" } ] }, { "service": "sampleservice.googleapis.com", "audit_log_configs": [ { "log_type": "DATA_READ" }, { "log_type": "DATA_WRITE", "exempted_members": [ "user:aliya@example.com" ] } ] } ] } For sampleservice, this policy enables DATA_READ, DATA_WRITE and ADMIN_READ logging. It also exempts `jose@example.com` from DATA_READ logging, and `aliya@example.com` from DATA_WRITE logging.',
  },
)

export const GoogleTypeExprSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        description:
          'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
      }),
    ),
    expression: t.Optional(
      t.String({
        description:
          'Textual representation of an expression in Common Expression Language syntax.',
      }),
    ),
    location: t.Optional(
      t.String({
        description:
          'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
      }),
    ),
    title: t.Optional(
      t.String({
        description:
          'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
      }),
    ),
  },
  {
    description:
      'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
  },
)

export const GoogleIamV1BindingSchema = t.Object(
  {
    condition: t.Optional(GoogleTypeExprSchema),
    members: t.Optional(
      t.Array(t.String(), {
        description:
          'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding.',
      }),
    ),
    role: t.Optional(
      t.String({
        description:
          'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`.',
      }),
    ),
  },
  { description: 'Associates `members`, or principals, with a `role`.' },
)

export const GoogleIamV1PolicySchema = t.Object(
  {
    auditConfigs: t.Optional(
      t.Array(GoogleIamV1AuditConfigSchema, {
        description: 'Specifies cloud audit logging configuration for this policy.',
      }),
    ),
    bindings: t.Optional(
      t.Array(GoogleIamV1BindingSchema, {
        description:
          'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
      }),
    ),
    etag: t.Optional(
      t.String({
        format: 'byte',
        description:
          '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
      }),
    ),
    version: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
      }),
    ),
  },
  {
    description:
      'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } **YAML example:** bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
  },
)

export const GoogleIamV1SetIamPolicyRequestSchema = t.Object(
  {
    policy: t.Optional(GoogleIamV1PolicySchema),
    updateMask: t.Optional(
      t.String({
        description:
          'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
      }),
    ),
  },
  { description: 'Request message for `SetIamPolicy` method.' },
)

export const GoogleIamV1TestIamPermissionsRequestSchema = t.Object(
  {
    permissions: t.Optional(
      t.Array(t.String(), {
        description:
          'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
      }),
    ),
  },
  { description: 'Request message for `TestIamPermissions` method.' },
)

export const GoogleIamV1TestIamPermissionsResponseSchema = t.Object(
  {
    permissions: t.Optional(
      t.Array(t.String(), {
        description: 'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
      }),
    ),
  },
  { description: 'Response message for `TestIamPermissions` method.' },
)

export const GoogleLongrunningOperationSchema = t.Object(
  {
    done: t.Optional(
      t.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: t.Optional(GoogleRpcStatusSchema),
    metadata: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      }),
    ),
    response: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
      }),
    ),
  },
  {
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export const GoogleLongrunningListOperationsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(t.String({ description: 'The standard List next-page token.' })),
    operations: t.Optional(
      t.Array(GoogleLongrunningOperationSchema, {
        description: 'A list of operations that matches the specified filter in the request.',
      }),
    ),
  },
  { description: 'The response message for Operations.ListOperations.' },
)

export const GoogleProtobufEmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)
