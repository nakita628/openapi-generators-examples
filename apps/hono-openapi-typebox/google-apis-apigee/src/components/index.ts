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

export const EdgeConfigstoreBundleBadBundleViolationSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'A description of why the bundle is invalid and how to fix it.' }),
    ),
    filename: Type.Optional(
      Type.String({
        description:
          'The filename (including relative path from the bundle root) in which the error occurred.',
      }),
    ),
  },
  {
    ref: 'EdgeConfigstoreBundleBadBundleViolation',
    description: 'A message type used to describe a single bundle validation error.',
  },
)

export type EdgeConfigstoreBundleBadBundleViolation = Static<
  typeof EdgeConfigstoreBundleBadBundleViolationSchema
>

export const EdgeConfigstoreBundleBadBundleSchema = Type.Object(
  {
    violations: Type.Optional(
      Type.Array(EdgeConfigstoreBundleBadBundleViolationSchema, {
        description: 'Describes all precondition violations.',
      }),
    ),
  },
  {
    ref: 'EdgeConfigstoreBundleBadBundle',
    description: 'Describes why a bundle is invalid. Intended for use in error details.',
  },
)

export type EdgeConfigstoreBundleBadBundle = Static<typeof EdgeConfigstoreBundleBadBundleSchema>

export const GoogleApiHttpBodySchema = Type.Object(
  {
    contentType: Type.Optional(
      Type.String({
        description: 'The HTTP Content-Type header value specifying the content type of the body.',
      }),
    ),
    data: Type.Optional(
      Type.String({ description: 'The HTTP request/response body as raw binary.' }),
    ),
    extensions: Type.Optional(
      Type.Array(
        Type.Record(
          Type.String(),
          Type.Any({
            description: 'Properties of the object. Contains field @type with type URL.',
          }),
        ),
        {
          description:
            'Application specific response metadata. Must be set in the first response for streaming APIs.',
        },
      ),
    ),
  },
  {
    ref: 'GoogleApiHttpBody',
    description:
      "Message that represents an arbitrary HTTP body. It should only be used for payload formats that can't be represented as JSON, such as raw binary or an HTML page. This message can be used both in streaming and non-streaming API methods in the request as well as the response. It can be used as a top-level request field, which is convenient if one wants to extract parameters from either the URL or HTTP template into the request fields and also want access to the raw HTTP body. Example: message GetResourceRequest { // A unique request id. string request_id = 1; // The raw HTTP body is bound to this field. google.api.HttpBody http_body = 2; } service ResourceService { rpc GetResource(GetResourceRequest) returns (google.api.HttpBody); rpc UpdateResource(google.api.HttpBody) returns (google.protobuf.Empty); } Example with streaming methods: service CaldavService { rpc GetCalendar(stream google.api.HttpBody) returns (stream google.api.HttpBody); rpc UpdateCalendar(stream google.api.HttpBody) returns (stream google.api.HttpBody); } Use of this type only changes how the request and response bodies are handled, all other features will continue to work unchanged.",
  },
)

export type GoogleApiHttpBody = Static<typeof GoogleApiHttpBodySchema>

export const GoogleCloudApigeeV1AccessGetSchema = Type.Object(
  { name: Type.Optional(Type.String()), value: Type.Optional(Type.String()) },
  {
    ref: 'GoogleCloudApigeeV1AccessGet',
    description: 'Get action. For example, "Get" : { "name" : "target.name", "value" : "default" }',
  },
)

export type GoogleCloudApigeeV1AccessGet = Static<typeof GoogleCloudApigeeV1AccessGetSchema>

export const GoogleCloudApigeeV1AccessRemoveSchema = Type.Object(
  { name: Type.Optional(Type.String()), success: Type.Optional(Type.Boolean()) },
  {
    ref: 'GoogleCloudApigeeV1AccessRemove',
    description:
      'Remove action. For example, "Remove" : { "name" : "target.name", "success" : true }',
  },
)

export type GoogleCloudApigeeV1AccessRemove = Static<typeof GoogleCloudApigeeV1AccessRemoveSchema>

export const GoogleCloudApigeeV1AccessSetSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    success: Type.Optional(Type.Boolean()),
    value: Type.Optional(Type.String()),
  },
  {
    ref: 'GoogleCloudApigeeV1AccessSet',
    description:
      'Set action. For example, "Set" : { "name" : "target.name", "success" : true, "value" : "default" }',
  },
)

export type GoogleCloudApigeeV1AccessSet = Static<typeof GoogleCloudApigeeV1AccessSetSchema>

export const GoogleCloudApigeeV1AccessSchema = Type.Object(
  {
    Get: Type.Optional(GoogleCloudApigeeV1AccessGetSchema),
    Remove: Type.Optional(GoogleCloudApigeeV1AccessRemoveSchema),
    Set: Type.Optional(GoogleCloudApigeeV1AccessSetSchema),
  },
  { ref: 'GoogleCloudApigeeV1Access' },
)

export type GoogleCloudApigeeV1Access = Static<typeof GoogleCloudApigeeV1AccessSchema>

export const GoogleCloudApigeeV1ActivateNatAddressRequestSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudApigeeV1ActivateNatAddressRequest',
    description: 'Request for ActivateNatAddressRequest. Activate the nat address request.',
  },
)

export type GoogleCloudApigeeV1ActivateNatAddressRequest = Static<
  typeof GoogleCloudApigeeV1ActivateNatAddressRequestSchema
>

export const GoogleCloudApigeeV1AdvancedApiOpsConfigSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Boolean({
        description: 'Flag that specifies whether the Advanced API Ops add-on is enabled.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1AdvancedApiOpsConfig',
    description: 'Configuration for the Advanced API Ops add-on.',
  },
)

export type GoogleCloudApigeeV1AdvancedApiOpsConfig = Static<
  typeof GoogleCloudApigeeV1AdvancedApiOpsConfigSchema
>

export const GoogleCloudApigeeV1ApiSecurityConfigSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Boolean({
        description: 'Flag that specifies whether the API security add-on is enabled.',
      }),
    ),
    expiresAt: Type.Optional(
      Type.String({
        description:
          'Output only. Time at which the API Security add-on expires in in milliseconds since epoch. If unspecified, the add-on will never expire.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1ApiSecurityConfig',
    description: 'Configurations of the API Security add-on.',
  },
)

export type GoogleCloudApigeeV1ApiSecurityConfig = Static<
  typeof GoogleCloudApigeeV1ApiSecurityConfigSchema
>

export const GoogleCloudApigeeV1ConnectorsPlatformConfigSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Boolean({
        description: 'Flag that specifies whether the Connectors Platform add-on is enabled.',
      }),
    ),
    expiresAt: Type.Optional(
      Type.String({
        description:
          'Output only. Time at which the Connectors Platform add-on expires in milliseconds since epoch. If unspecified, the add-on will never expire.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1ConnectorsPlatformConfig',
    description: 'Configuration for the Connectors Platform add-on.',
  },
)

export type GoogleCloudApigeeV1ConnectorsPlatformConfig = Static<
  typeof GoogleCloudApigeeV1ConnectorsPlatformConfigSchema
>

export const GoogleCloudApigeeV1IntegrationConfigSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Boolean({
        description: 'Flag that specifies whether the Integration add-on is enabled.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1IntegrationConfig',
    description: 'Configuration for the Integration add-on.',
  },
)

export type GoogleCloudApigeeV1IntegrationConfig = Static<
  typeof GoogleCloudApigeeV1IntegrationConfigSchema
>

export const GoogleCloudApigeeV1MonetizationConfigSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Boolean({
        description: 'Flag that specifies whether the Monetization add-on is enabled.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1MonetizationConfig',
    description: 'Configuration for the Monetization add-on.',
  },
)

export type GoogleCloudApigeeV1MonetizationConfig = Static<
  typeof GoogleCloudApigeeV1MonetizationConfigSchema
>

export const GoogleCloudApigeeV1AddonsConfigSchema = Type.Object(
  {
    advancedApiOpsConfig: Type.Optional(GoogleCloudApigeeV1AdvancedApiOpsConfigSchema),
    apiSecurityConfig: Type.Optional(GoogleCloudApigeeV1ApiSecurityConfigSchema),
    connectorsPlatformConfig: Type.Optional(GoogleCloudApigeeV1ConnectorsPlatformConfigSchema),
    integrationConfig: Type.Optional(GoogleCloudApigeeV1IntegrationConfigSchema),
    monetizationConfig: Type.Optional(GoogleCloudApigeeV1MonetizationConfigSchema),
  },
  {
    ref: 'GoogleCloudApigeeV1AddonsConfig',
    description: 'Add-on configurations for the Apigee organization.',
  },
)

export type GoogleCloudApigeeV1AddonsConfig = Static<typeof GoogleCloudApigeeV1AddonsConfigSchema>

export const GoogleTypeMoneySchema = Type.Object(
  {
    currencyCode: Type.Optional(
      Type.String({ description: 'The three-letter currency code defined in ISO 4217.' }),
    ),
    nanos: Type.Optional(
      Type.Integer({
        description:
          'Number of nano (10^-9) units of the amount. The value must be between -999,999,999 and +999,999,999 inclusive. If `units` is positive, `nanos` must be positive or zero. If `units` is zero, `nanos` can be positive, zero, or negative. If `units` is negative, `nanos` must be negative or zero. For example $-1.75 is represented as `units`=-1 and `nanos`=-750,000,000.',
      }),
    ),
    units: Type.Optional(
      Type.String({
        description:
          'The whole units of the amount. For example if `currencyCode` is `"USD"`, then 1 unit is one US dollar.',
      }),
    ),
  },
  { ref: 'GoogleTypeMoney', description: 'Represents an amount of money with its currency type.' },
)

export type GoogleTypeMoney = Static<typeof GoogleTypeMoneySchema>

export const GoogleCloudApigeeV1AdjustDeveloperBalanceRequestSchema = Type.Object(
  { adjustment: Type.Optional(GoogleTypeMoneySchema) },
  {
    ref: 'GoogleCloudApigeeV1AdjustDeveloperBalanceRequest',
    description: 'Request for AdjustDeveloperBalance.',
  },
)

export type GoogleCloudApigeeV1AdjustDeveloperBalanceRequest = Static<
  typeof GoogleCloudApigeeV1AdjustDeveloperBalanceRequestSchema
>

export const GoogleCloudApigeeV1CertInfoSchema = Type.Object(
  {
    basicConstraints: Type.Optional(
      Type.String({ description: 'X.509 basic constraints extension.' }),
    ),
    expiryDate: Type.Optional(
      Type.String({ description: 'X.509 `notAfter` validity period in milliseconds since epoch.' }),
    ),
    isValid: Type.Optional(
      Type.String({
        description:
          'Flag that specifies whether the certificate is valid. Flag is set to `Yes` if the certificate is valid, `No` if expired, or `Not yet` if not yet valid.',
      }),
    ),
    issuer: Type.Optional(Type.String({ description: 'X.509 issuer.' })),
    publicKey: Type.Optional(
      Type.String({ description: 'Public key component of the X.509 subject public key info.' }),
    ),
    serialNumber: Type.Optional(Type.String({ description: 'X.509 serial number.' })),
    sigAlgName: Type.Optional(Type.String({ description: 'X.509 signatureAlgorithm.' })),
    subject: Type.Optional(Type.String({ description: 'X.509 subject.' })),
    subjectAlternativeNames: Type.Optional(
      Type.Array(Type.String(), {
        description: 'X.509 subject alternative names (SANs) extension.',
      }),
    ),
    validFrom: Type.Optional(
      Type.String({
        description: 'X.509 `notBefore` validity period in milliseconds since epoch.',
      }),
    ),
    version: Type.Optional(Type.Integer({ description: 'X.509 version.' })),
  },
  { ref: 'GoogleCloudApigeeV1CertInfo', description: 'X.509 certificate as defined in RFC 5280.' },
)

export type GoogleCloudApigeeV1CertInfo = Static<typeof GoogleCloudApigeeV1CertInfoSchema>

export const GoogleCloudApigeeV1CertificateSchema = Type.Object(
  {
    certInfo: Type.Optional(
      Type.Array(GoogleCloudApigeeV1CertInfoSchema, {
        description: 'Chain of certificates under this name.',
      }),
    ),
  },
  { ref: 'GoogleCloudApigeeV1Certificate' },
)

export type GoogleCloudApigeeV1Certificate = Static<typeof GoogleCloudApigeeV1CertificateSchema>

export const GoogleCloudApigeeV1AliasSchema = Type.Object(
  {
    alias: Type.Optional(
      Type.String({
        description:
          'Resource ID for this alias. Values must match the regular expression `[^/]{1,255}`.',
      }),
    ),
    certsInfo: Type.Optional(GoogleCloudApigeeV1CertificateSchema),
    type: Type.Optional(
      Type.Union(
        [Type.Literal('ALIAS_TYPE_UNSPECIFIED'), Type.Literal('CERT'), Type.Literal('KEY_CERT')],
        { description: 'Type of alias.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1Alias',
    description: 'Reference to a certificate or key/certificate pair.',
  },
)

export type GoogleCloudApigeeV1Alias = Static<typeof GoogleCloudApigeeV1AliasSchema>

export const GoogleCloudApigeeV1AliasRevisionConfigSchema = Type.Object(
  {
    location: Type.Optional(
      Type.String({
        description: 'Location of the alias file. For example, a Google Cloud Storage URI.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Name of the alias revision included in the keystore in the following format: `organizations/{org}/environments/{env}/keystores/{keystore}/aliases/{alias}/revisions/{rev}`',
      }),
    ),
    type: Type.Optional(
      Type.Union([
        Type.Literal('ALIAS_TYPE_UNSPECIFIED'),
        Type.Literal('CERT'),
        Type.Literal('KEY_CERT'),
      ]),
    ),
  },
  { ref: 'GoogleCloudApigeeV1AliasRevisionConfig' },
)

export type GoogleCloudApigeeV1AliasRevisionConfig = Static<
  typeof GoogleCloudApigeeV1AliasRevisionConfigSchema
>

export const GoogleCloudApigeeV1ApiCategoryDataSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'ID of the category (a UUID).' })),
    name: Type.Optional(Type.String({ description: 'Name of the category.' })),
    siteId: Type.Optional(Type.String({ description: 'Name of the portal.' })),
    updateTime: Type.Optional(
      Type.String({
        description: 'Time the category was last modified in milliseconds since epoch.',
      }),
    ),
  },
  { ref: 'GoogleCloudApigeeV1ApiCategoryData', description: 'the Api category resource.' },
)

export type GoogleCloudApigeeV1ApiCategoryData = Static<
  typeof GoogleCloudApigeeV1ApiCategoryDataSchema
>

export const GoogleCloudApigeeV1ApiCategorySchema = Type.Object(
  {
    data: Type.Optional(GoogleCloudApigeeV1ApiCategoryDataSchema),
    errorCode: Type.Optional(
      Type.String({ description: 'ID that can be used to find errors in the log files.' }),
    ),
    message: Type.Optional(Type.String({ description: 'Description of the operation.' })),
    requestId: Type.Optional(
      Type.String({ description: 'ID that can be used to find request details in the log files.' }),
    ),
    status: Type.Optional(Type.String({ description: 'Status of the operation.' })),
  },
  {
    ref: 'GoogleCloudApigeeV1ApiCategory',
    description: 'the Api category resource wrapped with response status, error_code etc.',
  },
)

export type GoogleCloudApigeeV1ApiCategory = Static<typeof GoogleCloudApigeeV1ApiCategorySchema>

export const GoogleCloudApigeeV1AttributeSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'API key of the attribute.' })),
    value: Type.Optional(Type.String({ description: 'Value of the attribute.' })),
  },
  { ref: 'GoogleCloudApigeeV1Attribute', description: 'Key-value pair to store extra metadata.' },
)

export type GoogleCloudApigeeV1Attribute = Static<typeof GoogleCloudApigeeV1AttributeSchema>

export const GoogleCloudApigeeV1GraphQLOperationSchema = Type.Object(
  {
    operation: Type.Optional(
      Type.String({
        description:
          'GraphQL operation name. The name and operation type will be used to apply quotas. If no name is specified, the quota will be applied to all GraphQL operations irrespective of their operation names in the payload.',
      }),
    ),
    operationTypes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Required. GraphQL operation types. Valid values include `query` or `mutation`. **Note**: Apigee does not currently support `subscription` types.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1GraphQLOperation',
    description:
      'Represents the pairing of GraphQL operation types and the GraphQL operation name.',
  },
)

export type GoogleCloudApigeeV1GraphQLOperation = Static<
  typeof GoogleCloudApigeeV1GraphQLOperationSchema
>

export const GoogleCloudApigeeV1QuotaSchema = Type.Object(
  {
    interval: Type.Optional(
      Type.String({
        description:
          'Required. Time interval over which the number of request messages is calculated.',
      }),
    ),
    limit: Type.Optional(
      Type.String({
        description:
          'Required. Upper limit allowed for the time interval and time unit specified. Requests exceeding this limit will be rejected.',
      }),
    ),
    timeUnit: Type.Optional(
      Type.String({
        description:
          'Time unit defined for the `interval`. Valid values include `minute`, `hour`, `day`, or `month`. If `limit` and `interval` are valid, the default value is `hour`; otherwise, the default is null.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1Quota',
    description:
      'Quota contains the essential parameters needed that can be applied on the resources, methods, API source combination associated with this API product. While Quota is optional, setting it prevents requests from exceeding the provisioned parameters.',
  },
)

export type GoogleCloudApigeeV1Quota = Static<typeof GoogleCloudApigeeV1QuotaSchema>

export const GoogleCloudApigeeV1GraphQLOperationConfigSchema = Type.Object(
  {
    apiSource: Type.Optional(
      Type.String({
        description:
          'Required. Name of the API proxy endpoint or remote service with which the GraphQL operation and quota are associated.',
      }),
    ),
    attributes: Type.Optional(
      Type.Array(GoogleCloudApigeeV1AttributeSchema, {
        description: 'Custom attributes associated with the operation.',
      }),
    ),
    operations: Type.Optional(
      Type.Array(GoogleCloudApigeeV1GraphQLOperationSchema, {
        description:
          'Required. List of GraphQL name/operation type pairs for the proxy or remote service to which quota will be applied. If only operation types are specified, the quota will be applied to all GraphQL requests irrespective of the GraphQL name. **Note**: Currently, you can specify only a single GraphQLOperation. Specifying more than one will cause the operation to fail.',
      }),
    ),
    quota: Type.Optional(GoogleCloudApigeeV1QuotaSchema),
  },
  {
    ref: 'GoogleCloudApigeeV1GraphQLOperationConfig',
    description:
      'Binds the resources in a proxy or remote service with the GraphQL operation and its associated quota enforcement.',
  },
)

export type GoogleCloudApigeeV1GraphQLOperationConfig = Static<
  typeof GoogleCloudApigeeV1GraphQLOperationConfigSchema
>

export const GoogleCloudApigeeV1GraphQLOperationGroupSchema = Type.Object(
  {
    operationConfigType: Type.Optional(
      Type.String({
        description:
          'Flag that specifies whether the configuration is for Apigee API proxy or a remote service. Valid values include `proxy` or `remoteservice`. Defaults to `proxy`. Set to `proxy` when Apigee API proxies are associated with the API product. Set to `remoteservice` when non-Apigee proxies like Istio-Envoy are associated with the API product.',
      }),
    ),
    operationConfigs: Type.Optional(
      Type.Array(GoogleCloudApigeeV1GraphQLOperationConfigSchema, {
        description:
          'Required. List of operation configurations for either Apigee API proxies or other remote services that are associated with this API product.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1GraphQLOperationGroup',
    description:
      'List of graphQL operation configuration details associated with Apigee API proxies or remote services. Remote services are non-Apigee proxies, such as Istio-Envoy.',
  },
)

export type GoogleCloudApigeeV1GraphQLOperationGroup = Static<
  typeof GoogleCloudApigeeV1GraphQLOperationGroupSchema
>

export const GoogleCloudApigeeV1OperationSchema = Type.Object(
  {
    methods: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'methods refers to the REST verbs as in https://www.w3.org/Protocols/rfc2616/rfc2616-sec9.html. When none specified, all verb types are allowed.',
      }),
    ),
    resource: Type.Optional(
      Type.String({
        description:
          'Required. REST resource path associated with the API proxy or remote service.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1Operation',
    description:
      'Represents the pairing of REST resource path and the actions (verbs) allowed on the resource path.',
  },
)

export type GoogleCloudApigeeV1Operation = Static<typeof GoogleCloudApigeeV1OperationSchema>

export const GoogleCloudApigeeV1OperationConfigSchema = Type.Object(
  {
    apiSource: Type.Optional(
      Type.String({
        description:
          'Required. Name of the API proxy or remote service with which the resources, methods, and quota are associated.',
      }),
    ),
    attributes: Type.Optional(
      Type.Array(GoogleCloudApigeeV1AttributeSchema, {
        description: 'Custom attributes associated with the operation.',
      }),
    ),
    operations: Type.Optional(
      Type.Array(GoogleCloudApigeeV1OperationSchema, {
        description:
          'List of resource/method pairs for the API proxy or remote service to which quota will applied. **Note**: Currently, you can specify only a single resource/method pair. The call will fail if more than one resource/method pair is provided.',
      }),
    ),
    quota: Type.Optional(GoogleCloudApigeeV1QuotaSchema),
  },
  {
    ref: 'GoogleCloudApigeeV1OperationConfig',
    description:
      'Binds the resources in an API proxy or remote service with the allowed REST methods and associated quota enforcement.',
  },
)

export type GoogleCloudApigeeV1OperationConfig = Static<
  typeof GoogleCloudApigeeV1OperationConfigSchema
>

export const GoogleCloudApigeeV1OperationGroupSchema = Type.Object(
  {
    operationConfigType: Type.Optional(
      Type.String({
        description:
          'Flag that specifes whether the configuration is for Apigee API proxy or a remote service. Valid values include `proxy` or `remoteservice`. Defaults to `proxy`. Set to `proxy` when Apigee API proxies are associated with the API product. Set to `remoteservice` when non-Apigee proxies like Istio-Envoy are associated with the API product.',
      }),
    ),
    operationConfigs: Type.Optional(
      Type.Array(GoogleCloudApigeeV1OperationConfigSchema, {
        description:
          'Required. List of operation configurations for either Apigee API proxies or other remote services that are associated with this API product.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1OperationGroup',
    description:
      'List of operation configuration details associated with Apigee API proxies or remote services. Remote services are non-Apigee proxies, such as Istio-Envoy.',
  },
)

export type GoogleCloudApigeeV1OperationGroup = Static<
  typeof GoogleCloudApigeeV1OperationGroupSchema
>

export const GoogleCloudApigeeV1ApiProductSchema = Type.Object(
  {
    apiResources: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Comma-separated list of API resources to be bundled in the API product. By default, the resource paths are mapped from the `proxy.pathsuffix` variable. The proxy path suffix is defined as the URI fragment following the ProxyEndpoint base path. For example, if the `apiResources` element is defined to be `/forecastrss` and the base path defined for the API proxy is `/weather`, then only requests to `/weather/forecastrss` are permitted by the API product. You can select a specific path, or you can select all subpaths with the following wildcard: - `/**`: Indicates that all sub-URIs are included. - `/*` : Indicates that only URIs one level down are included. By default, / supports the same resources as /** as well as the base path defined by the API proxy. For example, if the base path of the API proxy is `/v1/weatherapikey`, then the API product supports requests to `/v1/weatherapikey` and to any sub-URIs, such as `/v1/weatherapikey/forecastrss`, `/v1/weatherapikey/region/CA`, and so on. For more information, see Managing API products.',
      }),
    ),
    approvalType: Type.Optional(
      Type.String({
        description:
          'Flag that specifies how API keys are approved to access the APIs defined by the API product. If set to `manual`, the consumer key is generated and returned in "pending" state. In this case, the API keys won\'t work until they have been explicitly approved. If set to `auto`, the consumer key is generated and returned in "approved" state and can be used immediately. **Note:** Typically, `auto` is used to provide access to free or trial API products that provide limited quota or capabilities.',
      }),
    ),
    attributes: Type.Optional(
      Type.Array(GoogleCloudApigeeV1AttributeSchema, {
        description:
          'Array of attributes that may be used to extend the default API product profile with customer-specific metadata. You can specify a maximum of 18 attributes. Use this property to specify the access level of the API product as either `public`, `private`, or `internal`. Only products marked `public` are available to developers in the Apigee developer portal. For example, you can set a product to `internal` while it is in development and then change access to `public` when it is ready to release on the portal. API products marked as `private` do not appear on the portal, but can be accessed by external developers.',
      }),
    ),
    createdAt: Type.Optional(
      Type.String({
        description:
          'Response only. Creation time of this environment as milliseconds since epoch.',
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'Description of the API product. Include key information about the API product that is not captured by other fields.',
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description:
          'Name displayed in the UI or developer portal to developers registering for API access.',
      }),
    ),
    environments: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Comma-separated list of environment names to which the API product is bound. Requests to environments that are not listed are rejected. By specifying one or more environments, you can bind the resources listed in the API product to a specific environment, preventing developers from accessing those resources through API proxies deployed in another environment. This setting is used, for example, to prevent resources associated with API proxies in `prod` from being accessed by API proxies deployed in `test`.',
      }),
    ),
    graphqlOperationGroup: Type.Optional(GoogleCloudApigeeV1GraphQLOperationGroupSchema),
    lastModifiedAt: Type.Optional(
      Type.String({
        description:
          'Response only. Modified time of this environment as milliseconds since epoch.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Internal name of the API product. Characters you can use in the name are restricted to: `A-Z0-9._\\-$ %`. **Note:** The internal name cannot be edited when updating the API product.',
      }),
    ),
    operationGroup: Type.Optional(GoogleCloudApigeeV1OperationGroupSchema),
    proxies: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Comma-separated list of API proxy names to which this API product is bound. By specifying API proxies, you can associate resources in the API product with specific API proxies, preventing developers from accessing those resources through other API proxies. Apigee rejects requests to API proxies that are not listed. **Note:** The API proxy names must already exist in the specified environment as they will be validated upon creation.',
      }),
    ),
    quota: Type.Optional(
      Type.String({
        description:
          'Number of request messages permitted per app by this API product for the specified `quotaInterval` and `quotaTimeUnit`. For example, a `quota` of 50, for a `quotaInterval` of 12 and a `quotaTimeUnit` of hours means 50 requests are allowed every 12 hours.',
      }),
    ),
    quotaCounterScope: Type.Optional(
      Type.Union(
        [
          Type.Literal('QUOTA_COUNTER_SCOPE_UNSPECIFIED'),
          Type.Literal('PROXY'),
          Type.Literal('OPERATION'),
        ],
        {
          description:
            'Scope of the quota decides how the quota counter gets applied and evaluate for quota violation. If the Scope is set as PROXY, then all the operations defined for the APIproduct that are associated with the same proxy will share the same quota counter set at the APIproduct level, making it a global counter at a proxy level. If the Scope is set as OPERATION, then each operations get the counter set at the API product dedicated, making it a local counter. Note that, the QuotaCounterScope applies only when an operation does not have dedicated quota set for itself.',
        },
      ),
    ),
    quotaInterval: Type.Optional(
      Type.String({
        description: 'Time interval over which the number of request messages is calculated.',
      }),
    ),
    quotaTimeUnit: Type.Optional(
      Type.String({
        description:
          'Time unit defined for the `quotaInterval`. Valid values include `minute`, `hour`, `day`, or `month`.',
      }),
    ),
    scopes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Comma-separated list of OAuth scopes that are validated at runtime. Apigee validates that the scopes in any access token presented match the scopes defined in the OAuth policy associated with the API product.',
      }),
    ),
  },
  { ref: 'GoogleCloudApigeeV1ApiProduct' },
)

export type GoogleCloudApigeeV1ApiProduct = Static<typeof GoogleCloudApigeeV1ApiProductSchema>

export const GoogleCloudApigeeV1ApiProductRefSchema = Type.Object(
  {
    apiproduct: Type.Optional(Type.String({ description: 'Name of the API product.' })),
    status: Type.Optional(
      Type.String({
        description: 'Status of the API product. Valid values are `approved` or `revoked`.',
      }),
    ),
  },
  { ref: 'GoogleCloudApigeeV1ApiProductRef' },
)

export type GoogleCloudApigeeV1ApiProductRef = Static<typeof GoogleCloudApigeeV1ApiProductRefSchema>

export const GoogleCloudApigeeV1EntityMetadataSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.String({
        description: 'Time at which the API proxy was created, in milliseconds since epoch.',
      }),
    ),
    lastModifiedAt: Type.Optional(
      Type.String({
        description:
          'Time at which the API proxy was most recently modified, in milliseconds since epoch.',
      }),
    ),
    subType: Type.Optional(Type.String({ description: 'The type of entity described' })),
  },
  {
    ref: 'GoogleCloudApigeeV1EntityMetadata',
    description: 'Metadata common to many entities in this API.',
  },
)

export type GoogleCloudApigeeV1EntityMetadata = Static<
  typeof GoogleCloudApigeeV1EntityMetadataSchema
>

export const GoogleCloudApigeeV1ApiProxySchema = Type.Object(
  {
    apiProxyType: Type.Optional(
      Type.Union(
        [
          Type.Literal('API_PROXY_TYPE_UNSPECIFIED'),
          Type.Literal('PROGRAMMABLE'),
          Type.Literal('CONFIGURABLE'),
        ],
        { description: 'Output only. The type of the API proxy.', readOnly: true },
      ),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'User labels applied to this API Proxy.',
      }),
    ),
    latestRevisionId: Type.Optional(
      Type.String({
        description:
          'Output only. The id of the most recently created revision for this api proxy.',
        readOnly: true,
      }),
    ),
    metaData: Type.Optional(GoogleCloudApigeeV1EntityMetadataSchema),
    name: Type.Optional(
      Type.String({ description: 'Output only. Name of the API proxy.', readOnly: true }),
    ),
    readOnly: Type.Optional(
      Type.Boolean({
        description:
          'Output only. Whether this proxy is read-only. A read-only proxy cannot have new revisions created through calls to CreateApiProxyRevision. A proxy is read-only if it was generated by an archive.',
        readOnly: true,
      }),
    ),
    revision: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Output only. List of revisions defined for the API proxy.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'GoogleCloudApigeeV1ApiProxy', description: 'Metadata describing the API proxy' },
)

export type GoogleCloudApigeeV1ApiProxy = Static<typeof GoogleCloudApigeeV1ApiProxySchema>

export const GoogleCloudApigeeV1ConfigVersionSchema = Type.Object(
  {
    majorVersion: Type.Optional(
      Type.Integer({ description: 'Major version of the API proxy configuration schema.' }),
    ),
    minorVersion: Type.Optional(
      Type.Integer({ description: 'Minor version of the API proxy configuration schema.' }),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1ConfigVersion',
    description: 'Version of the API proxy configuration schema. Currently, only 4.0 is supported.',
  },
)

export type GoogleCloudApigeeV1ConfigVersion = Static<typeof GoogleCloudApigeeV1ConfigVersionSchema>

export const GoogleCloudApigeeV1ResourceFileSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'ID of the resource file.' })),
    type: Type.Optional(
      Type.String({ description: 'Resource file type. {{ resource_file_type }}' }),
    ),
  },
  { ref: 'GoogleCloudApigeeV1ResourceFile', description: 'Metadata about a resource file.' },
)

export type GoogleCloudApigeeV1ResourceFile = Static<typeof GoogleCloudApigeeV1ResourceFileSchema>

export const GoogleCloudApigeeV1ResourceFilesSchema = Type.Object(
  {
    resourceFile: Type.Optional(
      Type.Array(GoogleCloudApigeeV1ResourceFileSchema, { description: 'List of resource files.' }),
    ),
  },
  { ref: 'GoogleCloudApigeeV1ResourceFiles', description: 'List of resource files.' },
)

export type GoogleCloudApigeeV1ResourceFiles = Static<typeof GoogleCloudApigeeV1ResourceFilesSchema>

export const GoogleCloudApigeeV1ApiProxyRevisionSchema = Type.Object(
  {
    archive: Type.Optional(
      Type.String({
        description:
          'Output only. The archive that generated this proxy revision. This field is only present on proxy revisions that were generated by an archive. Proxies generated by archives cannot be updated, deleted, or deployed to other environments. Format: `organizations/*/environments/*/archiveDeployments/*`',
        readOnly: true,
      }),
    ),
    basepaths: Type.Optional(
      Type.Array(Type.String(), { description: 'Base URL of the API proxy.' }),
    ),
    configurationVersion: Type.Optional(GoogleCloudApigeeV1ConfigVersionSchema),
    contextInfo: Type.Optional(
      Type.String({
        description: 'Revision number, app name, and organization for the API proxy.',
      }),
    ),
    createdAt: Type.Optional(
      Type.String({
        description: 'Time that the API proxy revision was created in milliseconds since epoch.',
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'Description of the API proxy revision.' }),
    ),
    displayName: Type.Optional(
      Type.String({ description: 'Human-readable name of the API proxy.' }),
    ),
    entityMetaDataAsProperties: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Metadata describing the API proxy revision as a key-value map.',
      }),
    ),
    integrationEndpoints: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "List of IntegrationEndpoints in the '/integration-endpoints' directory of the API proxy. This is a 'manifest' setting designed to provide visibility into the contents of the API proxy.",
      }),
    ),
    lastModifiedAt: Type.Optional(
      Type.String({
        description:
          'Time that the API proxy revision was last modified in milliseconds since epoch.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Name of the API proxy.' })),
    policies: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of policy names included in the API proxy revision..',
      }),
    ),
    proxies: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of proxy names included in the API proxy revision.',
      }),
    ),
    proxyEndpoints: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "List of ProxyEndpoints in the `/proxies` directory of the API proxy. Typically, this element is included only when the API proxy was created using the Edge UI. This is a 'manifest' setting designed to provide visibility into the contents of the API proxy.",
      }),
    ),
    resourceFiles: Type.Optional(GoogleCloudApigeeV1ResourceFilesSchema),
    resources: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of the resources included in the API proxy revision formatted as "{type}://{name}".',
      }),
    ),
    revision: Type.Optional(Type.String({ description: 'API proxy revision.' })),
    sharedFlows: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of the shared flows included in the API proxy revision.',
      }),
    ),
    spec: Type.Optional(
      Type.String({
        description:
          'OpenAPI Specification that is associated with the API proxy. The value is set to a URL or to a path in the specification store.',
      }),
    ),
    targetEndpoints: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "List of TargetEndpoints in the `/targets` directory of the API proxy. Typically, this element is included only when the API proxy was created using the Edge UI. This is a 'manifest' setting designed to provide visibility into the contents of the API proxy.",
      }),
    ),
    targetServers: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "List of TargetServers referenced in any TargetEndpoint in the API proxy. Typically, you will see this element only when the API proxy was created using the Edge UI. This is a 'manifest' setting designed to provide visibility into the contents of the API proxy.",
      }),
    ),
    targets: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of the targets included in the API proxy revision.',
      }),
    ),
    teams: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of the teams included in the API proxy revision.',
      }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'Type. Set to `Application`. Maintained for compatibility with the Apigee Edge API.',
      }),
    ),
  },
  { ref: 'GoogleCloudApigeeV1ApiProxyRevision', description: 'API proxy revision.' },
)

export type GoogleCloudApigeeV1ApiProxyRevision = Static<
  typeof GoogleCloudApigeeV1ApiProxyRevisionSchema
>

export const GoogleCloudApigeeV1ApiResponseWrapperSchema = Type.Object(
  {
    errorCode: Type.Optional(
      Type.String({ description: 'ID that can be used to find errors in the log files.' }),
    ),
    message: Type.Optional(Type.String({ description: 'Description of the operation.' })),
    requestId: Type.Optional(
      Type.String({ description: 'ID that can be used to find request details in the log files.' }),
    ),
    status: Type.Optional(Type.String({ description: 'Status of the operation.' })),
  },
  { ref: 'GoogleCloudApigeeV1ApiResponseWrapper' },
)

export type GoogleCloudApigeeV1ApiResponseWrapper = Static<
  typeof GoogleCloudApigeeV1ApiResponseWrapperSchema
>

export const GoogleCloudApigeeV1ApiSecurityRuntimeConfigSchema = Type.Object(
  {
    location: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A list of up to 5 Cloud Storage Blobs that contain SecurityActions.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Name of the environment API Security Runtime configuration resource. Format: `organizations/{org}/environments/{env}/apiSecurityRuntimeConfig`',
      }),
    ),
    revisionId: Type.Optional(
      Type.String({
        description:
          'Revision ID of the API Security Runtime configuration. The higher the value, the more recently the configuration was deployed.',
      }),
    ),
    uid: Type.Optional(
      Type.String({
        description:
          'Unique ID for the API Security Runtime configuration. The ID will only change if the environment is deleted and recreated.',
      }),
    ),
    updateTime: Type.Optional(
      Type.String({ description: 'Time that the API Security Runtime configuration was updated.' }),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1ApiSecurityRuntimeConfig',
    description:
      'Response for GetApiSecurityRuntimeConfig[EnvironmentService.GetApiSecurityRuntimeConfig].',
  },
)

export type GoogleCloudApigeeV1ApiSecurityRuntimeConfig = Static<
  typeof GoogleCloudApigeeV1ApiSecurityRuntimeConfigSchema
>

export const GoogleCloudApigeeV1CredentialSchema = Type.Object(
  {
    apiProducts: Type.Optional(
      Type.Array(GoogleCloudApigeeV1ApiProductRefSchema, {
        description: 'List of API products this credential can be used for.',
      }),
    ),
    attributes: Type.Optional(
      Type.Array(GoogleCloudApigeeV1AttributeSchema, {
        description: 'List of attributes associated with this credential.',
      }),
    ),
    consumerKey: Type.Optional(Type.String({ description: 'Consumer key.' })),
    consumerSecret: Type.Optional(Type.String({ description: 'Secret key.' })),
    expiresAt: Type.Optional(
      Type.String({ description: 'Time the credential will expire in milliseconds since epoch.' }),
    ),
    issuedAt: Type.Optional(
      Type.String({ description: 'Time the credential was issued in milliseconds since epoch.' }),
    ),
    scopes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of scopes to apply to the app. Specified scopes must already exist on the API product that you associate with the app.',
      }),
    ),
    status: Type.Optional(
      Type.String({
        description: 'Status of the credential. Valid values include `approved` or `revoked`.',
      }),
    ),
  },
  { ref: 'GoogleCloudApigeeV1Credential' },
)

export type GoogleCloudApigeeV1Credential = Static<typeof GoogleCloudApigeeV1CredentialSchema>

export const GoogleCloudApigeeV1AppSchema = Type.Object(
  {
    apiProducts: Type.Optional(
      Type.Array(GoogleCloudApigeeV1ApiProductRefSchema, {
        description: 'List of API products associated with the app.',
      }),
    ),
    appId: Type.Optional(Type.String({ description: 'ID of the app.' })),
    attributes: Type.Optional(
      Type.Array(GoogleCloudApigeeV1AttributeSchema, { description: 'List of attributes.' }),
    ),
    callbackUrl: Type.Optional(
      Type.String({
        description:
          'Callback URL used by OAuth 2.0 authorization servers to communicate authorization codes back to apps.',
      }),
    ),
    companyName: Type.Optional(
      Type.String({ description: 'Name of the company that owns the app.' }),
    ),
    createdAt: Type.Optional(
      Type.String({
        description: 'Output only. Unix time when the app was created.',
        readOnly: true,
      }),
    ),
    credentials: Type.Optional(
      Type.Array(GoogleCloudApigeeV1CredentialSchema, {
        description:
          'Output only. Set of credentials for the app. Credentials are API key/secret pairs associated with API products.',
        readOnly: true,
      }),
    ),
    developerId: Type.Optional(Type.String({ description: 'ID of the developer.' })),
    keyExpiresIn: Type.Optional(
      Type.String({
        description:
          "Duration, in milliseconds, of the consumer key that will be generated for the app. The default value, -1, indicates an infinite validity period. Once set, the expiration can't be updated. json key: keyExpiresIn",
      }),
    ),
    lastModifiedAt: Type.Optional(
      Type.String({
        description: 'Output only. Last modified time as milliseconds since epoch.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Name of the app.' })),
    scopes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Scopes to apply to the app. The specified scope names must already exist on the API product that you associate with the app.',
      }),
    ),
    status: Type.Optional(Type.String({ description: 'Status of the credential.' })),
  },
  { ref: 'GoogleCloudApigeeV1App' },
)

export type GoogleCloudApigeeV1App = Static<typeof GoogleCloudApigeeV1AppSchema>

export const GoogleCloudApigeeV1ArchiveDeploymentSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.String({
        description:
          'Output only. The time at which the Archive Deployment was created in milliseconds since the epoch.',
        readOnly: true,
      }),
    ),
    gcsUri: Type.Optional(
      Type.String({
        description:
          'Input only. The Google Cloud Storage signed URL returned from GenerateUploadUrl and used to upload the Archive zip file.',
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'User-supplied key-value pairs used to organize ArchiveDeployments. Label keys must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: \\p{Ll}\\p{Lo}{0,62} Label values must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: [\\p{Ll}\\p{Lo}\\p{N}_-]{0,63} No more than 64 labels can be associated with a given store.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Name of the Archive Deployment in the following format: `organizations/{org}/environments/{env}/archiveDeployments/{id}`.',
      }),
    ),
    operation: Type.Optional(
      Type.String({
        description:
          'Output only. A reference to the LRO that created this Archive Deployment in the following format: `organizations/{org}/operations/{id}`',
        readOnly: true,
      }),
    ),
    updatedAt: Type.Optional(
      Type.String({
        description:
          'Output only. The time at which the Archive Deployment was updated in milliseconds since the epoch.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'GoogleCloudApigeeV1ArchiveDeployment', description: 'Archive Deployment information.' },
)

export type GoogleCloudApigeeV1ArchiveDeployment = Static<
  typeof GoogleCloudApigeeV1ArchiveDeploymentSchema
>

export const GoogleCloudApigeeV1QueryMetadataSchema = Type.Object(
  {
    dimensions: Type.Optional(
      Type.Array(Type.String(), { description: 'Dimensions of the AsyncQuery.' }),
    ),
    endTimestamp: Type.Optional(Type.String({ description: 'End timestamp of the query range.' })),
    metrics: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Metrics of the AsyncQuery. Example: ["name:message_count,func:sum,alias:sum_message_count"]',
      }),
    ),
    outputFormat: Type.Optional(Type.String({ description: 'Output format.' })),
    startTimestamp: Type.Optional(
      Type.String({ description: 'Start timestamp of the query range.' }),
    ),
    timeUnit: Type.Optional(Type.String({ description: 'Query GroupBy time unit.' })),
  },
  { ref: 'GoogleCloudApigeeV1QueryMetadata' },
)

export type GoogleCloudApigeeV1QueryMetadata = Static<typeof GoogleCloudApigeeV1QueryMetadataSchema>

export const GoogleCloudApigeeV1AsyncQueryResultSchema = Type.Object(
  {
    expires: Type.Optional(
      Type.String({ description: 'Query result will be unaccessable after this time.' }),
    ),
    self: Type.Optional(
      Type.String({
        description:
          'Self link of the query results. Example: `/organizations/myorg/environments/myenv/queries/9cfc0d85-0f30-46d6-ae6f-318d0cb961bd/result` or following format if query is running at host level: `/organizations/myorg/hostQueries/9cfc0d85-0f30-46d6-ae6f-318d0cb961bd/result`',
      }),
    ),
  },
  { ref: 'GoogleCloudApigeeV1AsyncQueryResult' },
)

export type GoogleCloudApigeeV1AsyncQueryResult = Static<
  typeof GoogleCloudApigeeV1AsyncQueryResultSchema
>

export const GoogleCloudApigeeV1AsyncQuerySchema = Type.Object(
  {
    created: Type.Optional(Type.String({ description: 'Creation time of the query.' })),
    envgroupHostname: Type.Optional(
      Type.String({
        description: 'Hostname is available only when query is executed at host level.',
      }),
    ),
    error: Type.Optional(Type.String({ description: 'Error is set when query fails.' })),
    executionTime: Type.Optional(
      Type.String({ description: 'ExecutionTime is available only after the query is completed.' }),
    ),
    name: Type.Optional(Type.String({ description: 'Asynchronous Query Name.' })),
    queryParams: Type.Optional(GoogleCloudApigeeV1QueryMetadataSchema),
    reportDefinitionId: Type.Optional(Type.String({ description: 'Asynchronous Report ID.' })),
    result: Type.Optional(GoogleCloudApigeeV1AsyncQueryResultSchema),
    resultFileSize: Type.Optional(
      Type.String({
        description: 'ResultFileSize is available only after the query is completed.',
      }),
    ),
    resultRows: Type.Optional(
      Type.String({ description: 'ResultRows is available only after the query is completed.' }),
    ),
    self: Type.Optional(
      Type.String({
        description:
          'Self link of the query. Example: `/organizations/myorg/environments/myenv/queries/9cfc0d85-0f30-46d6-ae6f-318d0cb961bd` or following format if query is running at host level: `/organizations/myorg/hostQueries/9cfc0d85-0f30-46d6-ae6f-318d0cb961bd`',
      }),
    ),
    state: Type.Optional(
      Type.String({
        description: 'Query state could be "enqueued", "running", "completed", "failed".',
      }),
    ),
    updated: Type.Optional(Type.String({ description: 'Last updated timestamp for the query.' })),
  },
  { ref: 'GoogleCloudApigeeV1AsyncQuery' },
)

export type GoogleCloudApigeeV1AsyncQuery = Static<typeof GoogleCloudApigeeV1AsyncQuerySchema>

export const GoogleCloudApigeeV1AsyncQueryResultViewSchema = Type.Object(
  {
    code: Type.Optional(Type.Integer({ description: 'Error code when there is a failure.' })),
    error: Type.Optional(Type.String({ description: 'Error message when there is a failure.' })),
    metadata: Type.Optional(GoogleCloudApigeeV1QueryMetadataSchema),
    rows: Type.Optional(
      Type.Array(Type.Any(), {
        description:
          'Rows of query result. Each row is a JSON object. Example: {sum(message_count): 1, developer_app: "(not set)",…}',
      }),
    ),
    state: Type.Optional(Type.String({ description: 'State of retrieving ResultView.' })),
  },
  { ref: 'GoogleCloudApigeeV1AsyncQueryResultView' },
)

export type GoogleCloudApigeeV1AsyncQueryResultView = Static<
  typeof GoogleCloudApigeeV1AsyncQueryResultViewSchema
>

export const GoogleCloudApigeeV1AttributesSchema = Type.Object(
  {
    attribute: Type.Optional(
      Type.Array(GoogleCloudApigeeV1AttributeSchema, { description: 'List of attributes.' }),
    ),
  },
  { ref: 'GoogleCloudApigeeV1Attributes' },
)

export type GoogleCloudApigeeV1Attributes = Static<typeof GoogleCloudApigeeV1AttributesSchema>

export const GoogleCloudApigeeV1CanaryEvaluationMetricLabelsSchema = Type.Object(
  {
    env: Type.Optional(
      Type.String({ description: 'The environment ID associated with the metrics.' }),
    ),
    instance_id: Type.Optional(
      Type.String({
        description:
          'Required. The instance ID associated with the metrics. In Apigee Hybrid, the value is configured during installation.',
      }),
    ),
    location: Type.Optional(
      Type.String({ description: 'Required. The location associated with the metrics.' }),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1CanaryEvaluationMetricLabels',
    description: 'Labels that can be used to filter Apigee metrics.',
  },
)

export type GoogleCloudApigeeV1CanaryEvaluationMetricLabels = Static<
  typeof GoogleCloudApigeeV1CanaryEvaluationMetricLabelsSchema
>

export const GoogleCloudApigeeV1CanaryEvaluationSchema = Type.Object(
  {
    control: Type.Optional(
      Type.String({ description: 'Required. The stable version that is serving requests.' }),
    ),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. Create time of the canary evaluation.',
        readOnly: true,
      }),
    ),
    endTime: Type.Optional(
      Type.String({ description: "Required. End time for the evaluation's analysis." }),
    ),
    metricLabels: Type.Optional(GoogleCloudApigeeV1CanaryEvaluationMetricLabelsSchema),
    name: Type.Optional(
      Type.String({ description: 'Output only. Name of the canary evalution.', readOnly: true }),
    ),
    startTime: Type.Optional(
      Type.String({ description: "Required. Start time for the canary evaluation's analysis." }),
    ),
    state: Type.Optional(
      Type.Union(
        [Type.Literal('STATE_UNSPECIFIED'), Type.Literal('RUNNING'), Type.Literal('SUCCEEDED')],
        { description: 'Output only. The current state of the canary evaluation.', readOnly: true },
      ),
    ),
    treatment: Type.Optional(
      Type.String({ description: 'Required. The newer version that is serving requests.' }),
    ),
    verdict: Type.Optional(
      Type.Union(
        [
          Type.Literal('VERDICT_UNSPECIFIED'),
          Type.Literal('NONE'),
          Type.Literal('FAIL'),
          Type.Literal('PASS'),
        ],
        {
          description:
            'Output only. The resulting verdict of the canary evaluations: NONE, PASS, or FAIL.',
          readOnly: true,
        },
      ),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1CanaryEvaluation',
    description:
      'CanaryEvaluation represents the canary analysis between two versions of the runtime that is serving requests.',
  },
)

export type GoogleCloudApigeeV1CanaryEvaluation = Static<
  typeof GoogleCloudApigeeV1CanaryEvaluationSchema
>

export const GoogleCloudApigeeV1CommonNameConfigSchema = Type.Object(
  { matchWildCards: Type.Optional(Type.Boolean()), name: Type.Optional(Type.String()) },
  { ref: 'GoogleCloudApigeeV1CommonNameConfig' },
)

export type GoogleCloudApigeeV1CommonNameConfig = Static<
  typeof GoogleCloudApigeeV1CommonNameConfigSchema
>

export const GoogleCloudApigeeV1ComputeEnvironmentScoresRequestFilterSchema = Type.Object(
  {
    scorePath: Type.Optional(
      Type.String({
        description:
          'Optional. Return scores for this component. Example: "/org@myorg/envgroup@myenvgroup/env@myenv/proxies/proxy@myproxy/source"',
      }),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1ComputeEnvironmentScoresRequestFilter',
    description:
      'Filter scores by component path. Used custom filter instead of AIP-160 as the use cases are highly constrained and predictable.',
  },
)

export type GoogleCloudApigeeV1ComputeEnvironmentScoresRequestFilter = Static<
  typeof GoogleCloudApigeeV1ComputeEnvironmentScoresRequestFilterSchema
>

export const GoogleTypeIntervalSchema = Type.Object(
  {
    endTime: Type.Optional(
      Type.String({
        description:
          'Optional. Exclusive end of the interval. If specified, a Timestamp matching this interval will have to be before the end.',
      }),
    ),
    startTime: Type.Optional(
      Type.String({
        description:
          'Optional. Inclusive start of the interval. If specified, a Timestamp matching this interval will have to be the same or after the start.',
      }),
    ),
  },
  {
    ref: 'GoogleTypeInterval',
    description:
      'Represents a time interval, encoded as a Timestamp start (inclusive) and a Timestamp end (exclusive). The start must be less than or equal to the end. When the start equals the end, the interval is empty (matches no time). When both start and end are unspecified, the interval matches any time.',
  },
)

export type GoogleTypeInterval = Static<typeof GoogleTypeIntervalSchema>

export const GoogleCloudApigeeV1ComputeEnvironmentScoresRequestSchema = Type.Object(
  {
    filters: Type.Optional(
      Type.Array(GoogleCloudApigeeV1ComputeEnvironmentScoresRequestFilterSchema, {
        description:
          'Optional. Filters are used to filter scored components. Return all the components if no filter is mentioned. Example: [{ "scorePath": "/org@myorg/envgroup@myenvgroup/env@myenv/proxies/proxy@myproxy/source" }, { "scorePath": "/org@myorg/envgroup@myenvgroup/env@myenv/proxies/proxy@myproxy/target", }] This will return components with path: "/org@myorg/envgroup@myenvgroup/env@myenv/proxies/proxy@myproxy/source" OR "/org@myorg/envgroup@myenvgroup/env@myenv/proxies/proxy@myproxy/target"',
      }),
    ),
    pageSize: Type.Optional(
      Type.Integer({
        description:
          'Optional. The maximum number of subcomponents to be returned in a single page. The service may return fewer than this value. If unspecified, at most 100 subcomponents will be returned in a single page.',
      }),
    ),
    pageToken: Type.Optional(
      Type.String({
        description:
          'Optional. A token that can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    timeRange: Type.Optional(GoogleTypeIntervalSchema),
  },
  {
    ref: 'GoogleCloudApigeeV1ComputeEnvironmentScoresRequest',
    description: 'Request for ComputeEnvironmentScores.',
  },
)

export type GoogleCloudApigeeV1ComputeEnvironmentScoresRequest = Static<
  typeof GoogleCloudApigeeV1ComputeEnvironmentScoresRequestSchema
>

export const GoogleCloudApigeeV1ScoreComponentRecommendationActionActionContextSchema = Type.Object(
  {
    documentationLink: Type.Optional(
      Type.String({ description: 'Documentation link for the action.' }),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1ScoreComponentRecommendationActionActionContext',
    description: 'Action context are all the relevant details for the action.',
  },
)

export type GoogleCloudApigeeV1ScoreComponentRecommendationActionActionContext = Static<
  typeof GoogleCloudApigeeV1ScoreComponentRecommendationActionActionContextSchema
>

export const GoogleCloudApigeeV1ScoreComponentRecommendationActionSchema = Type.Object(
  {
    actionContext: Type.Optional(
      GoogleCloudApigeeV1ScoreComponentRecommendationActionActionContextSchema,
    ),
    description: Type.Optional(Type.String({ description: 'Description of the action.' })),
  },
  {
    ref: 'GoogleCloudApigeeV1ScoreComponentRecommendationAction',
    description: 'Action to improve security score.',
  },
)

export type GoogleCloudApigeeV1ScoreComponentRecommendationAction = Static<
  typeof GoogleCloudApigeeV1ScoreComponentRecommendationActionSchema
>

export const GoogleCloudApigeeV1ScoreComponentRecommendationSchema = Type.Object(
  {
    actions: Type.Optional(
      Type.Array(GoogleCloudApigeeV1ScoreComponentRecommendationActionSchema, {
        description: 'Actions for the recommendation to improve the security score.',
      }),
    ),
    description: Type.Optional(Type.String({ description: 'Description of the recommendation.' })),
    impact: Type.Optional(
      Type.Integer({
        description:
          'Potential impact of this recommendation on the overall score. This denotes how important this recommendation is to improve the score.',
      }),
    ),
    title: Type.Optional(Type.String({ description: 'Title represents recommendation title.' })),
  },
  {
    ref: 'GoogleCloudApigeeV1ScoreComponentRecommendation',
    description: 'Recommendation based on security concerns and score.',
  },
)

export type GoogleCloudApigeeV1ScoreComponentRecommendation = Static<
  typeof GoogleCloudApigeeV1ScoreComponentRecommendationSchema
>

export const GoogleCloudApigeeV1ScoreComponentSchema = Type.Object(
  {
    calculateTime: Type.Optional(Type.String({ description: 'Time when score was calculated.' })),
    dataCaptureTime: Type.Optional(
      Type.String({
        description:
          'Time in the requested time period when data was last captured to compute the score.',
      }),
    ),
    drilldownPaths: Type.Optional(
      Type.Array(Type.String(), { description: 'List of paths for next components.' }),
    ),
    recommendations: Type.Optional(
      Type.Array(GoogleCloudApigeeV1ScoreComponentRecommendationSchema, {
        description: 'List of recommendations to improve API security.',
      }),
    ),
    score: Type.Optional(Type.Integer({ description: 'Score for the component.' })),
    scorePath: Type.Optional(
      Type.String({
        description:
          'Path of the component. Example: /org@myorg/envgroup@myenvgroup/proxies/proxy@myproxy',
      }),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1ScoreComponent',
    description: 'Component is an individual security element that is scored.',
  },
)

export type GoogleCloudApigeeV1ScoreComponent = Static<
  typeof GoogleCloudApigeeV1ScoreComponentSchema
>

export const GoogleCloudApigeeV1ScoreSchema = Type.Object(
  {
    component: Type.Optional(GoogleCloudApigeeV1ScoreComponentSchema),
    subcomponents: Type.Optional(
      Type.Array(GoogleCloudApigeeV1ScoreComponentSchema, {
        description: 'List of all the drilldown score components.',
      }),
    ),
    timeRange: Type.Optional(GoogleTypeIntervalSchema),
  },
  { ref: 'GoogleCloudApigeeV1Score', description: 'Represents Security Score.' },
)

export type GoogleCloudApigeeV1Score = Static<typeof GoogleCloudApigeeV1ScoreSchema>

export const GoogleCloudApigeeV1ComputeEnvironmentScoresResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A page token, received from a previous `ComputeScore` call. Provide this to retrieve the subsequent page.',
      }),
    ),
    scores: Type.Optional(
      Type.Array(GoogleCloudApigeeV1ScoreSchema, {
        description: 'List of scores. One score per day.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1ComputeEnvironmentScoresResponse',
    description: 'Response for ComputeEnvironmentScores.',
  },
)

export type GoogleCloudApigeeV1ComputeEnvironmentScoresResponse = Static<
  typeof GoogleCloudApigeeV1ComputeEnvironmentScoresResponseSchema
>

export const GoogleCloudApigeeV1CreditDeveloperBalanceRequestSchema = Type.Object(
  {
    transactionAmount: Type.Optional(GoogleTypeMoneySchema),
    transactionId: Type.Optional(
      Type.String({
        description:
          'Each transaction_id uniquely identifies a credit balance request. If multiple requests are received with the same transaction_id, only one of them will be considered.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1CreditDeveloperBalanceRequest',
    description: 'Request for CreditDeveloperBalance.',
  },
)

export type GoogleCloudApigeeV1CreditDeveloperBalanceRequest = Static<
  typeof GoogleCloudApigeeV1CreditDeveloperBalanceRequestSchema
>

export const GoogleCloudApigeeV1CustomReportMetricSchema = Type.Object(
  {
    function: Type.Optional(Type.String({ description: 'aggregate function' })),
    name: Type.Optional(Type.String({ description: 'name of the metric' })),
  },
  {
    ref: 'GoogleCloudApigeeV1CustomReportMetric',
    description:
      'This encapsulates a metric property of the form sum(message_count) where name is message_count and function is sum',
  },
)

export type GoogleCloudApigeeV1CustomReportMetric = Static<
  typeof GoogleCloudApigeeV1CustomReportMetricSchema
>

export const GoogleCloudApigeeV1ReportPropertySchema = Type.Object(
  {
    property: Type.Optional(Type.String({ description: 'name of the property' })),
    value: Type.Optional(
      Type.Array(GoogleCloudApigeeV1AttributeSchema, { description: 'property values' }),
    ),
  },
  { ref: 'GoogleCloudApigeeV1ReportProperty' },
)

export type GoogleCloudApigeeV1ReportProperty = Static<
  typeof GoogleCloudApigeeV1ReportPropertySchema
>

export const GoogleCloudApigeeV1CustomReportSchema = Type.Object(
  {
    chartType: Type.Optional(
      Type.String({ description: 'This field contains the chart type for the report' }),
    ),
    comments: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Legacy field: not used. This field contains a list of comments associated with custom report',
      }),
    ),
    createdAt: Type.Optional(
      Type.String({
        description: 'Output only. Unix time when the app was created json key: createdAt',
        readOnly: true,
      }),
    ),
    dimensions: Type.Optional(
      Type.Array(Type.String(), {
        description: 'This contains the list of dimensions for the report',
      }),
    ),
    displayName: Type.Optional(
      Type.String({ description: 'This is the display name for the report' }),
    ),
    environment: Type.Optional(
      Type.String({ description: 'Output only. Environment name', readOnly: true }),
    ),
    filter: Type.Optional(
      Type.String({ description: 'This field contains the filter expression' }),
    ),
    fromTime: Type.Optional(
      Type.String({ description: 'Legacy field: not used. Contains the from time for the report' }),
    ),
    lastModifiedAt: Type.Optional(
      Type.String({
        description:
          'Output only. Modified time of this entity as milliseconds since epoch. json key: lastModifiedAt',
        readOnly: true,
      }),
    ),
    lastViewedAt: Type.Optional(
      Type.String({
        description: 'Output only. Last viewed time of this entity as milliseconds since epoch',
        readOnly: true,
      }),
    ),
    limit: Type.Optional(
      Type.String({
        description:
          'Legacy field: not used This field contains the limit for the result retrieved',
      }),
    ),
    metrics: Type.Optional(
      Type.Array(GoogleCloudApigeeV1CustomReportMetricSchema, {
        description: 'Required. This contains the list of metrics',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Required. Unique identifier for the report T his is a legacy field used to encode custom report unique id',
      }),
    ),
    offset: Type.Optional(
      Type.String({
        description: 'Legacy field: not used. This field contains the offset for the data',
      }),
    ),
    organization: Type.Optional(
      Type.String({ description: 'Output only. Organization name', readOnly: true }),
    ),
    properties: Type.Optional(
      Type.Array(GoogleCloudApigeeV1ReportPropertySchema, {
        description: 'This field contains report properties such as ui metadata etc.',
      }),
    ),
    sortByCols: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Legacy field: not used much. Contains the list of sort by columns',
      }),
    ),
    sortOrder: Type.Optional(
      Type.String({
        description: 'Legacy field: not used much. Contains the sort order for the sort columns',
      }),
    ),
    tags: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Legacy field: not used. This field contains a list of tags associated with custom report',
      }),
    ),
    timeUnit: Type.Optional(
      Type.String({
        description: 'This field contains the time unit of aggregation for the report',
      }),
    ),
    toTime: Type.Optional(
      Type.String({ description: 'Legacy field: not used. Contains the end time for the report' }),
    ),
    topk: Type.Optional(
      Type.String({
        description:
          'Legacy field: not used. This field contains the top k parameter value for restricting the result',
      }),
    ),
  },
  { ref: 'GoogleCloudApigeeV1CustomReport' },
)

export type GoogleCloudApigeeV1CustomReport = Static<typeof GoogleCloudApigeeV1CustomReportSchema>

export const GoogleCloudApigeeV1DataCollectorSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.String({
        description:
          'Output only. The time at which the data collector was created in milliseconds since the epoch.',
        readOnly: true,
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'A description of the data collector.' }),
    ),
    lastModifiedAt: Type.Optional(
      Type.String({
        description:
          'Output only. The time at which the Data Collector was last updated in milliseconds since the epoch.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'ID of the data collector. Must begin with `dc_`.' }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('TYPE_UNSPECIFIED'),
          Type.Literal('INTEGER'),
          Type.Literal('FLOAT'),
          Type.Literal('STRING'),
          Type.Literal('BOOLEAN'),
          Type.Literal('DATETIME'),
        ],
        { description: 'Immutable. The type of data this data collector will collect.' },
      ),
    ),
  },
  { ref: 'GoogleCloudApigeeV1DataCollector', description: 'Data collector configuration.' },
)

export type GoogleCloudApigeeV1DataCollector = Static<typeof GoogleCloudApigeeV1DataCollectorSchema>

export const GoogleCloudApigeeV1DataCollectorConfigSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'Name of the data collector in the following format: `organizations/{org}/datacollectors/{datacollector}`',
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('TYPE_UNSPECIFIED'),
          Type.Literal('INTEGER'),
          Type.Literal('FLOAT'),
          Type.Literal('STRING'),
          Type.Literal('BOOLEAN'),
          Type.Literal('DATETIME'),
        ],
        { description: 'Data type accepted by the data collector.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1DataCollectorConfig',
    description: 'Data collector and its configuration.',
  },
)

export type GoogleCloudApigeeV1DataCollectorConfig = Static<
  typeof GoogleCloudApigeeV1DataCollectorConfigSchema
>

export const GoogleCloudApigeeV1DatastoreConfigSchema = Type.Object(
  {
    bucketName: Type.Optional(
      Type.String({
        description: 'Name of the Cloud Storage bucket. Required for `gcs` target_type.',
      }),
    ),
    datasetName: Type.Optional(
      Type.String({ description: 'BigQuery dataset name Required for `bigquery` target_type.' }),
    ),
    path: Type.Optional(
      Type.String({ description: 'Path of Cloud Storage bucket Required for `gcs` target_type.' }),
    ),
    projectId: Type.Optional(
      Type.String({ description: 'Required. GCP project in which the datastore exists' }),
    ),
    tablePrefix: Type.Optional(
      Type.String({ description: 'Prefix of BigQuery table Required for `bigquery` target_type.' }),
    ),
  },
  { ref: 'GoogleCloudApigeeV1DatastoreConfig', description: 'Configuration detail for datastore' },
)

export type GoogleCloudApigeeV1DatastoreConfig = Static<
  typeof GoogleCloudApigeeV1DatastoreConfigSchema
>

export const GoogleCloudApigeeV1DatastoreSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description:
          'Output only. Datastore create time, in milliseconds since the epoch of 1970-01-01T00:00:00Z',
        readOnly: true,
      }),
    ),
    datastoreConfig: Type.Optional(GoogleCloudApigeeV1DatastoreConfigSchema),
    displayName: Type.Optional(Type.String({ description: 'Required. Display name in UI' })),
    lastUpdateTime: Type.Optional(
      Type.String({
        description:
          'Output only. Datastore last update time, in milliseconds since the epoch of 1970-01-01T00:00:00Z',
        readOnly: true,
      }),
    ),
    org: Type.Optional(
      Type.String({
        description: 'Output only. Organization that the datastore belongs to',
        readOnly: true,
      }),
    ),
    self: Type.Optional(
      Type.String({
        description:
          'Output only. Resource link of Datastore. Example: `/organizations/{org}/analytics/datastores/{uuid}`',
        readOnly: true,
      }),
    ),
    targetType: Type.Optional(
      Type.String({
        description: 'Destination storage type. Supported types `gcs` or `bigquery`.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1Datastore',
    description:
      'The data store defines the connection to export data repository (Cloud Storage, BigQuery), including the credentials used to access the data repository.',
  },
)

export type GoogleCloudApigeeV1Datastore = Static<typeof GoogleCloudApigeeV1DatastoreSchema>

export const GoogleCloudApigeeV1DateRangeSchema = Type.Object(
  {
    end: Type.Optional(
      Type.String({
        description:
          'Required. End date (exclusive) of the data to export in the format `yyyy-mm-dd`. The date range ends at 00:00:00 UTC on the end date- which will not be in the output.',
      }),
    ),
    start: Type.Optional(
      Type.String({
        description:
          'Required. Start date of the data to export in the format `yyyy-mm-dd`. The date range begins at 00:00:00 UTC on the start date.',
      }),
    ),
  },
  { ref: 'GoogleCloudApigeeV1DateRange', description: 'Date range of the data to export.' },
)

export type GoogleCloudApigeeV1DateRange = Static<typeof GoogleCloudApigeeV1DateRangeSchema>

export const GoogleCloudApigeeV1DebugMaskSchema = Type.Object(
  {
    faultJSONPaths: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of JSON paths that specify the JSON elements to be filtered from JSON payloads in error flows.',
      }),
    ),
    faultXPaths: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of XPaths that specify the XML elements to be filtered from XML payloads in error flows.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Name of the debug mask.' })),
    namespaces: Type.Optional(
      Type.Record(Type.String(), Type.String(), { description: 'Map of namespaces to URIs.' }),
    ),
    requestJSONPaths: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of JSON paths that specify the JSON elements to be filtered from JSON request message payloads.',
      }),
    ),
    requestXPaths: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of XPaths that specify the XML elements to be filtered from XML request message payloads.',
      }),
    ),
    responseJSONPaths: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of JSON paths that specify the JSON elements to be filtered from JSON response message payloads.',
      }),
    ),
    responseXPaths: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of XPaths that specify the XML elements to be filtered from XML response message payloads.',
      }),
    ),
    variables: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of variables that should be masked from the debug output.',
      }),
    ),
  },
  { ref: 'GoogleCloudApigeeV1DebugMask' },
)

export type GoogleCloudApigeeV1DebugMask = Static<typeof GoogleCloudApigeeV1DebugMaskSchema>

export const GoogleCloudApigeeV1DebugSessionSchema = Type.Object(
  {
    count: Type.Optional(
      Type.Integer({
        description:
          'Optional. The number of request to be traced. Min = 1, Max = 15, Default = 10.',
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The first transaction creation timestamp, recorded by UAP.',
        readOnly: true,
      }),
    ),
    filter: Type.Optional(
      Type.String({
        description:
          'Optional. A conditional statement which is evaluated against the request message to determine if it should be traced. Syntax matches that of on API Proxy bundle flow Condition.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'A unique ID for this DebugSession.' })),
    timeout: Type.Optional(
      Type.String({
        description:
          'Optional. The time in seconds after which this DebugSession should end. This value will override the value in query param, if both are provided.',
      }),
    ),
    tracesize: Type.Optional(
      Type.Integer({
        description:
          'Optional. The maximum number of bytes captured from the response payload. Min = 0, Max = 5120, Default = 5120.',
      }),
    ),
    validity: Type.Optional(
      Type.Integer({
        description:
          "Optional. The length of time, in seconds, that this debug session is valid, starting from when it's received in the control plane. Min = 1, Max = 15, Default = 10.",
      }),
    ),
  },
  { ref: 'GoogleCloudApigeeV1DebugSession' },
)

export type GoogleCloudApigeeV1DebugSession = Static<typeof GoogleCloudApigeeV1DebugSessionSchema>

export const GoogleCloudApigeeV1PropertySchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'The property key' })),
    value: Type.Optional(Type.String({ description: 'The property value' })),
  },
  {
    ref: 'GoogleCloudApigeeV1Property',
    description: 'A single property entry in the Properties message.',
  },
)

export type GoogleCloudApigeeV1Property = Static<typeof GoogleCloudApigeeV1PropertySchema>

export const GoogleCloudApigeeV1PropertiesSchema = Type.Object(
  {
    property: Type.Optional(
      Type.Array(GoogleCloudApigeeV1PropertySchema, {
        description: 'List of all properties in the object',
      }),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1Properties',
    description:
      'Message for compatibility with legacy Edge specification for Java Properties object in JSON.',
  },
)

export type GoogleCloudApigeeV1Properties = Static<typeof GoogleCloudApigeeV1PropertiesSchema>

export const GoogleCloudApigeeV1ResultSchema = Type.Object(
  {
    ActionResult: Type.Optional(
      Type.String({
        description:
          'Type of the action result. Can be one of the five: DebugInfo, RequestMessage, ResponseMessage, ErrorMessage, VariableAccess',
      }),
    ),
    accessList: Type.Optional(
      Type.Array(GoogleCloudApigeeV1AccessSchema, {
        description:
          'A list of variable access actions agaist the api proxy. Supported values: Get, Set, Remove.',
      }),
    ),
    content: Type.Optional(
      Type.String({
        description:
          'Error message content. for example, "content" : "{\\"fault\\":{\\"faultstring\\":\\"API timed out\\",\\"detail\\":{\\"errorcode\\":\\"flow.APITimedOut\\"}}}"',
      }),
    ),
    headers: Type.Optional(
      Type.Array(GoogleCloudApigeeV1PropertySchema, {
        description:
          'A list of HTTP headers. for example, \'"headers" : [ { "name" : "Content-Length", "value" : "83" }, { "name" : "Content-Type", "value" : "application/json" } ]\'',
      }),
    ),
    properties: Type.Optional(GoogleCloudApigeeV1PropertiesSchema),
    reasonPhrase: Type.Optional(Type.String({ description: 'HTTP response phrase' })),
    statusCode: Type.Optional(Type.String({ description: 'HTTP response code' })),
    timestamp: Type.Optional(
      Type.String({
        description:
          'Timestamp of when the result is recorded. Its format is dd-mm-yy hh:mm:ss:xxx. For example, `"timestamp" : "12-08-19 00:31:59:960"`',
      }),
    ),
    uRI: Type.Optional(
      Type.String({
        description: 'The relative path of the api proxy. for example, `"uRI" : "/iloveapis"`',
      }),
    ),
    verb: Type.Optional(Type.String({ description: 'HTTP method verb' })),
  },
  {
    ref: 'GoogleCloudApigeeV1Result',
    description:
      'Result is short for "action result", could be different types identified by "action_result" field. Supported types: 1. DebugInfo : generic debug info collected by runtime recorded as a list of properties. For example, the contents could be virtual host info, state change result, or execution metadata. Required fields : properties, timestamp 2. RequestMessage: information of a http request. Contains headers, request URI and http methods type.Required fields : headers, uri, verb 3. ResponseMessage: information of a http response. Contains headers, reason phrase and http status code. Required fields : headers, reasonPhrase, statusCode 4. ErrorMessage: information of a http error message. Contains detail error message, reason phrase and status code. Required fields : content, headers, reasonPhrase, statusCode 5. VariableAccess: a list of variable access actions, can be Get, Set and Remove. Required fields : accessList',
  },
)

export type GoogleCloudApigeeV1Result = Static<typeof GoogleCloudApigeeV1ResultSchema>

export const GoogleCloudApigeeV1PointSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'Name of a step in the transaction.' })),
    results: Type.Optional(
      Type.Array(GoogleCloudApigeeV1ResultSchema, {
        description: 'List of results extracted from a given debug point.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1Point',
    description:
      'Point is a group of information collected by runtime plane at critical points of the message flow of the processed API request. This is a list of supported point IDs, categorized to three major buckets. For each category, debug points that we are currently supporting are listed below: - Flow status debug points: StateChange FlowInfo Condition Execution DebugMask Error - Flow control debug points: FlowCallout Paused Resumed FlowReturn BreakFlow Error - Runtime debug points: ScriptExecutor FlowCalloutStepDefinition CustomTarget StepDefinition Oauth2ServicePoint RaiseFault NodeJS The detail information of the given debug point is stored in a list of results.',
  },
)

export type GoogleCloudApigeeV1Point = Static<typeof GoogleCloudApigeeV1PointSchema>

export const GoogleCloudApigeeV1DebugSessionTransactionSchema = Type.Object(
  {
    completed: Type.Optional(
      Type.Boolean({ description: 'Flag indicating whether a transaction is completed or not' }),
    ),
    point: Type.Optional(
      Type.Array(GoogleCloudApigeeV1PointSchema, {
        description:
          'List of debug data collected by runtime plane at various defined points in the flow.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1DebugSessionTransaction',
    description:
      'A transaction contains all of the debug information of the entire message flow of an API call processed by the runtime plane. The information is collected and recorded at critical points of the message flow in the runtime apiproxy.',
  },
)

export type GoogleCloudApigeeV1DebugSessionTransaction = Static<
  typeof GoogleCloudApigeeV1DebugSessionTransactionSchema
>

export const GoogleCloudApigeeV1DeleteCustomReportResponseSchema = Type.Object(
  {
    message: Type.Optional(
      Type.String({ description: 'The response contains only a message field.' }),
    ),
  },
  { ref: 'GoogleCloudApigeeV1DeleteCustomReportResponse' },
)

export type GoogleCloudApigeeV1DeleteCustomReportResponse = Static<
  typeof GoogleCloudApigeeV1DeleteCustomReportResponseSchema
>

export const GoogleRpcStatusSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Integer({
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: Type.Optional(
      Type.Array(
        Type.Record(
          Type.String(),
          Type.Any({
            description: 'Properties of the object. Contains field @type with type URL.',
          }),
        ),
        {
          description:
            'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
        },
      ),
    ),
    message: Type.Optional(
      Type.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    ref: 'GoogleRpcStatus',
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export type GoogleRpcStatus = Static<typeof GoogleRpcStatusSchema>

export const GoogleCloudApigeeV1InstanceDeploymentStatusDeployedRevisionSchema = Type.Object(
  {
    percentage: Type.Optional(
      Type.Integer({ description: 'Percentage of MP replicas reporting this revision.' }),
    ),
    revision: Type.Optional(
      Type.String({ description: 'API proxy revision reported as deployed.' }),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1InstanceDeploymentStatusDeployedRevision',
    description: 'Revisions deployed in the MPs.',
  },
)

export type GoogleCloudApigeeV1InstanceDeploymentStatusDeployedRevision = Static<
  typeof GoogleCloudApigeeV1InstanceDeploymentStatusDeployedRevisionSchema
>

export const GoogleCloudApigeeV1InstanceDeploymentStatusDeployedRouteSchema = Type.Object(
  {
    basepath: Type.Optional(Type.String({ description: 'Base path in the routing table.' })),
    envgroup: Type.Optional(
      Type.String({ description: 'Environment group where this route is installed.' }),
    ),
    environment: Type.Optional(
      Type.String({
        description:
          'Destination environment. This will be empty if the route is not yet reported.',
      }),
    ),
    percentage: Type.Optional(
      Type.Integer({ description: 'Percentage of ingress replicas reporting this route.' }),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1InstanceDeploymentStatusDeployedRoute',
    description: 'Route deployed in the ingress routing table.',
  },
)

export type GoogleCloudApigeeV1InstanceDeploymentStatusDeployedRoute = Static<
  typeof GoogleCloudApigeeV1InstanceDeploymentStatusDeployedRouteSchema
>

export const GoogleCloudApigeeV1InstanceDeploymentStatusSchema = Type.Object(
  {
    deployedRevisions: Type.Optional(
      Type.Array(GoogleCloudApigeeV1InstanceDeploymentStatusDeployedRevisionSchema, {
        description: 'Revisions currently deployed in MPs.',
      }),
    ),
    deployedRoutes: Type.Optional(
      Type.Array(GoogleCloudApigeeV1InstanceDeploymentStatusDeployedRouteSchema, {
        description:
          'Current routes deployed in the ingress routing table. A route which is missing will appear in `missing_routes`.',
      }),
    ),
    instance: Type.Optional(
      Type.String({ description: 'ID of the instance reporting the status.' }),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1InstanceDeploymentStatus',
    description: 'The status of a deployment as reported by a single instance.',
  },
)

export type GoogleCloudApigeeV1InstanceDeploymentStatus = Static<
  typeof GoogleCloudApigeeV1InstanceDeploymentStatusSchema
>

export const GoogleCloudApigeeV1PodStatusSchema = Type.Object(
  {
    appVersion: Type.Optional(
      Type.String({ description: 'Version of the application running in the pod.' }),
    ),
    deploymentStatus: Type.Optional(
      Type.String({
        description:
          'Status of the deployment. Valid values include: - `deployed`: Successful. - `error` : Failed. - `pending` : Pod has not yet reported on the deployment.',
      }),
    ),
    deploymentStatusTime: Type.Optional(
      Type.String({
        description: 'Time the deployment status was reported in milliseconds since epoch.',
      }),
    ),
    deploymentTime: Type.Optional(
      Type.String({ description: 'Time the proxy was deployed in milliseconds since epoch.' }),
    ),
    podName: Type.Optional(
      Type.String({ description: 'Name of the pod which is reporting the status.' }),
    ),
    podStatus: Type.Optional(
      Type.String({
        description:
          'Overall status of the pod (not this specific deployment). Valid values include: - `active`: Up to date. - `stale` : Recently out of date. Pods that have not reported status in a long time are excluded from the output.',
      }),
    ),
    podStatusTime: Type.Optional(
      Type.String({ description: 'Time the pod status was reported in milliseconds since epoch.' }),
    ),
    statusCode: Type.Optional(
      Type.String({ description: 'Code associated with the deployment status.' }),
    ),
    statusCodeDetails: Type.Optional(
      Type.String({ description: 'Human-readable message associated with the status code.' }),
    ),
  },
  { ref: 'GoogleCloudApigeeV1PodStatus' },
)

export type GoogleCloudApigeeV1PodStatus = Static<typeof GoogleCloudApigeeV1PodStatusSchema>

export const GoogleCloudApigeeV1DeploymentChangeReportRoutingDeploymentSchema = Type.Object(
  {
    apiProxy: Type.Optional(
      Type.String({
        description: 'Name of the deployed API proxy revision containing the base path.',
      }),
    ),
    basepath: Type.Optional(Type.String({ description: 'Base path receiving traffic.' })),
    environment: Type.Optional(
      Type.String({ description: 'Name of the environment in which the proxy is deployed.' }),
    ),
    revision: Type.Optional(
      Type.String({
        description: 'Name of the deployed API proxy revision containing the base path.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1DeploymentChangeReportRoutingDeployment',
    description: 'Tuple representing a base path and the deployment containing it.',
  },
)

export type GoogleCloudApigeeV1DeploymentChangeReportRoutingDeployment = Static<
  typeof GoogleCloudApigeeV1DeploymentChangeReportRoutingDeploymentSchema
>

export const GoogleCloudApigeeV1DeploymentChangeReportRoutingConflictSchema = Type.Object(
  {
    conflictingDeployment: Type.Optional(
      GoogleCloudApigeeV1DeploymentChangeReportRoutingDeploymentSchema,
    ),
    description: Type.Optional(
      Type.String({ description: 'Human-readable description of this conflict.' }),
    ),
    environmentGroup: Type.Optional(
      Type.String({ description: 'Name of the environment group in which this conflict exists.' }),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1DeploymentChangeReportRoutingConflict',
    description:
      'Describes a routing conflict that may cause a deployment not to receive traffic at some base path.',
  },
)

export type GoogleCloudApigeeV1DeploymentChangeReportRoutingConflict = Static<
  typeof GoogleCloudApigeeV1DeploymentChangeReportRoutingConflictSchema
>

export const GoogleCloudApigeeV1DeploymentSchema = Type.Object(
  {
    apiProxy: Type.Optional(Type.String({ description: 'API proxy.' })),
    deployStartTime: Type.Optional(
      Type.String({
        description:
          'Time the API proxy was marked `deployed` in the control plane in millisconds since epoch.',
      }),
    ),
    environment: Type.Optional(Type.String({ description: 'Environment.' })),
    errors: Type.Optional(
      Type.Array(GoogleRpcStatusSchema, {
        description:
          'Errors reported for this deployment. Populated only when state == ERROR. **Note**: This field is displayed only when viewing deployment status.',
      }),
    ),
    instances: Type.Optional(
      Type.Array(GoogleCloudApigeeV1InstanceDeploymentStatusSchema, {
        description:
          'Status reported by each runtime instance. **Note**: This field is displayed only when viewing deployment status.',
      }),
    ),
    pods: Type.Optional(
      Type.Array(GoogleCloudApigeeV1PodStatusSchema, {
        description:
          'Status reported by runtime pods. **Note**: **This field is deprecated**. Runtime versions 1.3 and above report instance level status rather than pod status.',
      }),
    ),
    revision: Type.Optional(Type.String({ description: 'API proxy revision.' })),
    routeConflicts: Type.Optional(
      Type.Array(GoogleCloudApigeeV1DeploymentChangeReportRoutingConflictSchema, {
        description:
          "Conflicts in the desired state routing configuration. The presence of conflicts does not cause the state to be `ERROR`, but it will mean that some of the deployment's base paths are not routed to its environment. If the conflicts change, the state will transition to `PROGRESSING` until the latest configuration is rolled out to all instances. **Note**: This field is displayed only when viewing deployment status.",
      }),
    ),
    serviceAccount: Type.Optional(
      Type.String({
        description:
          'The full resource name of Cloud IAM Service Account that this deployment is using, eg, `projects/-/serviceAccounts/{email}`.',
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('RUNTIME_STATE_UNSPECIFIED'),
          Type.Literal('READY'),
          Type.Literal('PROGRESSING'),
          Type.Literal('ERROR'),
        ],
        {
          description:
            'Current state of the deployment. **Note**: This field is displayed only when viewing deployment status.',
        },
      ),
    ),
  },
  { ref: 'GoogleCloudApigeeV1Deployment' },
)

export type GoogleCloudApigeeV1Deployment = Static<typeof GoogleCloudApigeeV1DeploymentSchema>

export const GoogleCloudApigeeV1DeploymentChangeReportRoutingChangeSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'Human-readable description of this routing change.' }),
    ),
    environmentGroup: Type.Optional(
      Type.String({
        description: 'Name of the environment group affected by this routing change.',
      }),
    ),
    fromDeployment: Type.Optional(GoogleCloudApigeeV1DeploymentChangeReportRoutingDeploymentSchema),
    shouldSequenceRollout: Type.Optional(
      Type.Boolean({
        description:
          'Set to `true` if using sequenced rollout would make this routing change safer. **Note**: This does not necessarily imply that automated sequenced rollout mode is supported for the operation.',
      }),
    ),
    toDeployment: Type.Optional(GoogleCloudApigeeV1DeploymentChangeReportRoutingDeploymentSchema),
  },
  {
    ref: 'GoogleCloudApigeeV1DeploymentChangeReportRoutingChange',
    description:
      'Describes a potential routing change that may occur as a result of some deployment operation.',
  },
)

export type GoogleCloudApigeeV1DeploymentChangeReportRoutingChange = Static<
  typeof GoogleCloudApigeeV1DeploymentChangeReportRoutingChangeSchema
>

export const GoogleRpcPreconditionFailureViolationSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description:
          'A description of how the precondition failed. Developers can use this description to understand how to fix the failure. For example: "Terms of service not accepted".',
      }),
    ),
    subject: Type.Optional(
      Type.String({
        description:
          'The subject, relative to the type, that failed. For example, "google.com/cloud" relative to the "TOS" type would indicate which terms of service is being referenced.',
      }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'The type of PreconditionFailure. We recommend using a service-specific enum type to define the supported precondition violation subjects. For example, "TOS" for "Terms of Service violation".',
      }),
    ),
  },
  {
    ref: 'GoogleRpcPreconditionFailureViolation',
    description: 'A message type used to describe a single precondition failure.',
  },
)

export type GoogleRpcPreconditionFailureViolation = Static<
  typeof GoogleRpcPreconditionFailureViolationSchema
>

export const GoogleRpcPreconditionFailureSchema = Type.Object(
  {
    violations: Type.Optional(
      Type.Array(GoogleRpcPreconditionFailureViolationSchema, {
        description: 'Describes all precondition violations.',
      }),
    ),
  },
  {
    ref: 'GoogleRpcPreconditionFailure',
    description:
      'Describes what preconditions have failed. For example, if an RPC failed because it required the Terms of Service to be acknowledged, it could list the terms of service violation in the PreconditionFailure message.',
  },
)

export type GoogleRpcPreconditionFailure = Static<typeof GoogleRpcPreconditionFailureSchema>

export const GoogleCloudApigeeV1DeploymentChangeReportSchema = Type.Object(
  {
    routingChanges: Type.Optional(
      Type.Array(GoogleCloudApigeeV1DeploymentChangeReportRoutingChangeSchema, {
        description: 'All routing changes that may result from a deployment request.',
      }),
    ),
    routingConflicts: Type.Optional(
      Type.Array(GoogleCloudApigeeV1DeploymentChangeReportRoutingConflictSchema, {
        description: 'All base path conflicts detected for a deployment request.',
      }),
    ),
    validationErrors: Type.Optional(GoogleRpcPreconditionFailureSchema),
  },
  {
    ref: 'GoogleCloudApigeeV1DeploymentChangeReport',
    description:
      'Response for GenerateDeployChangeReport and GenerateUndeployChangeReport. This report contains any validation failures that would cause the deployment to be rejected, as well changes and conflicts in routing that may occur due to the new deployment. The existence of a routing warning does not necessarily imply that the deployment request is bad, if the desired state of the deployment request is to effect a routing change. The primary purposes of the routing messages are: 1) To inform users of routing changes that may have an effect on traffic currently being routed to other existing deployments. 2) To warn users if some base path in the proxy will not receive traffic due to an existing deployment having already claimed that base path. The presence of routing conflicts/changes will not cause non-dry-run DeployApiProxy/UndeployApiProxy requests to be rejected.',
  },
)

export type GoogleCloudApigeeV1DeploymentChangeReport = Static<
  typeof GoogleCloudApigeeV1DeploymentChangeReportSchema
>

export const GoogleCloudApigeeV1DeploymentConfigSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Additional key-value metadata for the deployment.',
      }),
    ),
    basePath: Type.Optional(
      Type.String({
        description: 'Base path where the application will be hosted. Defaults to "/".',
      }),
    ),
    deploymentGroups: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The list of deployment groups in which this proxy should be deployed. Not currently populated for shared flows.',
      }),
    ),
    endpoints: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'A mapping from basepaths to proxy endpoint names in this proxy. Not populated for shared flows.',
      }),
    ),
    location: Type.Optional(
      Type.String({ description: 'Location of the API proxy bundle as a URI.' }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Name of the API or shared flow revision to be deployed in the following format: `organizations/{org}/apis/{api}/revisions/{rev}` or `organizations/{org}/sharedflows/{sharedflow}/revisions/{rev}`',
      }),
    ),
    proxyUid: Type.Optional(Type.String({ description: 'Unique ID of the API proxy revision.' })),
    serviceAccount: Type.Optional(
      Type.String({
        description:
          'The service account identity associated with this deployment. If non-empty, will be in the following format: `projects/-/serviceAccounts/{account_email}`',
      }),
    ),
    uid: Type.Optional(
      Type.String({
        description:
          'Unique ID. The ID will only change if the deployment is deleted and recreated.',
      }),
    ),
  },
  { ref: 'GoogleCloudApigeeV1DeploymentConfig', description: 'NEXT ID: 11' },
)

export type GoogleCloudApigeeV1DeploymentConfig = Static<
  typeof GoogleCloudApigeeV1DeploymentConfigSchema
>

export const GoogleCloudApigeeV1DeploymentGroupConfigSchema = Type.Object(
  {
    deploymentGroupType: Type.Optional(
      Type.Union(
        [
          Type.Literal('DEPLOYMENT_GROUP_TYPE_UNSPECIFIED'),
          Type.Literal('STANDARD'),
          Type.Literal('EXTENSIBLE'),
        ],
        {
          description: 'Type of the deployment group, which will be either Standard or Extensible.',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Name of the deployment group in the following format: `organizations/{org}/environments/{env}/deploymentGroups/{group}`.',
      }),
    ),
    revisionId: Type.Optional(
      Type.String({
        description:
          'Revision number which can be used by the runtime to detect if the deployment group has changed between two versions.',
      }),
    ),
    uid: Type.Optional(
      Type.String({
        description:
          'Unique ID. The ID will only change if the deployment group is deleted and recreated.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1DeploymentGroupConfig',
    description:
      'DeploymentGroupConfig represents a deployment group that should be present in a particular environment.',
  },
)

export type GoogleCloudApigeeV1DeploymentGroupConfig = Static<
  typeof GoogleCloudApigeeV1DeploymentGroupConfigSchema
>

export const GoogleCloudApigeeV1DeveloperSchema = Type.Object(
  {
    accessType: Type.Optional(Type.String({ description: 'Access type.' })),
    appFamily: Type.Optional(Type.String({ description: 'Developer app family.' })),
    apps: Type.Optional(
      Type.Array(Type.String(), { description: 'List of apps associated with the developer.' }),
    ),
    attributes: Type.Optional(
      Type.Array(GoogleCloudApigeeV1AttributeSchema, {
        description:
          'Optional. Developer attributes (name/value pairs). The custom attribute limit is 18.',
      }),
    ),
    companies: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of companies associated with the developer.',
      }),
    ),
    createdAt: Type.Optional(
      Type.String({
        description:
          'Output only. Time at which the developer was created in milliseconds since epoch.',
        readOnly: true,
      }),
    ),
    developerId: Type.Optional(
      Type.String({
        description:
          'ID of the developer. **Note**: IDs are generated internally by Apigee and are not guaranteed to stay the same over time.',
      }),
    ),
    email: Type.Optional(
      Type.String({
        description:
          'Required. Email address of the developer. This value is used to uniquely identify the developer in Apigee hybrid. Note that the email address has to be in lowercase only.',
      }),
    ),
    firstName: Type.Optional(
      Type.String({ description: 'Required. First name of the developer.' }),
    ),
    lastModifiedAt: Type.Optional(
      Type.String({
        description:
          'Output only. Time at which the developer was last modified in milliseconds since epoch.',
        readOnly: true,
      }),
    ),
    lastName: Type.Optional(Type.String({ description: 'Required. Last name of the developer.' })),
    organizationName: Type.Optional(
      Type.String({
        description: 'Output only. Name of the Apigee organization in which the developer resides.',
        readOnly: true,
      }),
    ),
    status: Type.Optional(
      Type.String({
        description:
          'Output only. Status of the developer. Valid values are `active` and `inactive`.',
        readOnly: true,
      }),
    ),
    userName: Type.Optional(
      Type.String({
        description: 'Required. User name of the developer. Not used by Apigee hybrid.',
      }),
    ),
  },
  { ref: 'GoogleCloudApigeeV1Developer' },
)

export type GoogleCloudApigeeV1Developer = Static<typeof GoogleCloudApigeeV1DeveloperSchema>

export const GoogleCloudApigeeV1DeveloperAppSchema = Type.Object(
  {
    apiProducts: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of API products associated with the developer app.',
      }),
    ),
    appFamily: Type.Optional(Type.String({ description: 'Developer app family.' })),
    appId: Type.Optional(Type.String({ description: 'ID of the developer app.' })),
    attributes: Type.Optional(
      Type.Array(GoogleCloudApigeeV1AttributeSchema, {
        description: 'List of attributes for the developer app.',
      }),
    ),
    callbackUrl: Type.Optional(
      Type.String({
        description:
          'Callback URL used by OAuth 2.0 authorization servers to communicate authorization codes back to developer apps.',
      }),
    ),
    createdAt: Type.Optional(
      Type.String({
        description: 'Output only. Time the developer app was created in milliseconds since epoch.',
        readOnly: true,
      }),
    ),
    credentials: Type.Optional(
      Type.Array(GoogleCloudApigeeV1CredentialSchema, {
        description:
          'Output only. Set of credentials for the developer app consisting of the consumer key/secret pairs associated with the API products.',
        readOnly: true,
      }),
    ),
    developerId: Type.Optional(Type.String({ description: 'ID of the developer.' })),
    keyExpiresIn: Type.Optional(
      Type.String({
        description:
          "Expiration time, in milliseconds, for the consumer key that is generated for the developer app. If not set or left to the default value of `-1`, the API key never expires. The expiration time can't be updated after it is set.",
      }),
    ),
    lastModifiedAt: Type.Optional(
      Type.String({
        description:
          'Output only. Time the developer app was modified in milliseconds since epoch.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Name of the developer app.' })),
    scopes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Scopes to apply to the developer app. The specified scopes must already exist for the API product that you associate with the developer app.',
      }),
    ),
    status: Type.Optional(
      Type.String({
        description: 'Status of the credential. Valid values include `approved` or `revoked`.',
      }),
    ),
  },
  { ref: 'GoogleCloudApigeeV1DeveloperApp' },
)

export type GoogleCloudApigeeV1DeveloperApp = Static<typeof GoogleCloudApigeeV1DeveloperAppSchema>

export const GoogleCloudApigeeV1DeveloperAppKeySchema = Type.Object(
  {
    apiProducts: Type.Optional(
      Type.Array(Type.Any(), {
        description:
          'List of API products for which the credential can be used. **Note**: Do not specify the list of API products when creating a consumer key and secret for a developer app. Instead, use the UpdateDeveloperAppKey API to make the association after the consumer key and secret are created.',
      }),
    ),
    attributes: Type.Optional(
      Type.Array(GoogleCloudApigeeV1AttributeSchema, {
        description: 'List of attributes associated with the credential.',
      }),
    ),
    consumerKey: Type.Optional(Type.String({ description: 'Consumer key.' })),
    consumerSecret: Type.Optional(Type.String({ description: 'Secret key.' })),
    expiresAt: Type.Optional(
      Type.String({ description: 'Time the developer app expires in milliseconds since epoch.' }),
    ),
    expiresInSeconds: Type.Optional(
      Type.String({
        description:
          "Input only. Expiration time, in seconds, for the consumer key. If not set or left to the default value of `-1`, the API key never expires. The expiration time can't be updated after it is set.",
      }),
    ),
    issuedAt: Type.Optional(
      Type.String({
        description: 'Time the developer app was created in milliseconds since epoch.',
      }),
    ),
    scopes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Scopes to apply to the app. The specified scope names must already be defined for the API product that you associate with the app.',
      }),
    ),
    status: Type.Optional(
      Type.String({
        description: 'Status of the credential. Valid values include `approved` or `revoked`.',
      }),
    ),
  },
  { ref: 'GoogleCloudApigeeV1DeveloperAppKey' },
)

export type GoogleCloudApigeeV1DeveloperAppKey = Static<
  typeof GoogleCloudApigeeV1DeveloperAppKeySchema
>

export const GoogleCloudApigeeV1DeveloperBalanceWalletSchema = Type.Object(
  {
    balance: Type.Optional(GoogleTypeMoneySchema),
    lastCreditTime: Type.Optional(
      Type.String({
        description:
          'Output only. Time at which the developer last added credit to the account in milliseconds since epoch.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1DeveloperBalanceWallet',
    description: 'Wallet used to manage an account balance for a particular currency.',
  },
)

export type GoogleCloudApigeeV1DeveloperBalanceWallet = Static<
  typeof GoogleCloudApigeeV1DeveloperBalanceWalletSchema
>

export const GoogleCloudApigeeV1DeveloperBalanceSchema = Type.Object(
  {
    wallets: Type.Optional(
      Type.Array(GoogleCloudApigeeV1DeveloperBalanceWalletSchema, {
        description:
          'Output only. List of all wallets. Each individual wallet stores the account balance for a particular currency.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'GoogleCloudApigeeV1DeveloperBalance', description: 'Account balance for the developer.' },
)

export type GoogleCloudApigeeV1DeveloperBalance = Static<
  typeof GoogleCloudApigeeV1DeveloperBalanceSchema
>

export const GoogleCloudApigeeV1DeveloperMonetizationConfigSchema = Type.Object(
  {
    billingType: Type.Optional(
      Type.Union(
        [
          Type.Literal('BILLING_TYPE_UNSPECIFIED'),
          Type.Literal('PREPAID'),
          Type.Literal('POSTPAID'),
        ],
        { description: 'Billing type.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1DeveloperMonetizationConfig',
    description: 'Monetization configuration for the developer.',
  },
)

export type GoogleCloudApigeeV1DeveloperMonetizationConfig = Static<
  typeof GoogleCloudApigeeV1DeveloperMonetizationConfigSchema
>

export const GoogleCloudApigeeV1DeveloperSubscriptionSchema = Type.Object(
  {
    apiproduct: Type.Optional(
      Type.String({
        description:
          'Name of the API product for which the developer is purchasing a subscription.',
      }),
    ),
    createdAt: Type.Optional(
      Type.String({
        description:
          'Output only. Time when the API product subscription was created in milliseconds since epoch.',
        readOnly: true,
      }),
    ),
    endTime: Type.Optional(
      Type.String({
        description: 'Time when the API product subscription ends in milliseconds since epoch.',
      }),
    ),
    lastModifiedAt: Type.Optional(
      Type.String({
        description:
          'Output only. Time when the API product subscription was last modified in milliseconds since epoch.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'Output only. Name of the API product subscription.',
        readOnly: true,
      }),
    ),
    startTime: Type.Optional(
      Type.String({
        description: 'Time when the API product subscription starts in milliseconds since epoch.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1DeveloperSubscription',
    description: 'Structure of a DeveloperSubscription.',
  },
)

export type GoogleCloudApigeeV1DeveloperSubscription = Static<
  typeof GoogleCloudApigeeV1DeveloperSubscriptionSchema
>

export const GoogleCloudApigeeV1MetricSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Metric name.' })),
    values: Type.Optional(
      Type.Array(Type.Any(), {
        description:
          'List of metric values. Possible value formats include: `"values":["39.0"]` or `"values":[ { "value": "39.0", "timestamp": 1232434354} ]`',
      }),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1Metric',
    description:
      'Encapsulates the metric data point. For example: ```{ "name": "sum(message_count)", "values" : [ { "timestamp": 1549004400000, "value": "39.0" }, { "timestamp" : 1548997200000, "value" : "0.0" } ] }``` or ```{ "name": "sum(message_count)", "values" : ["39.0"] }```',
  },
)

export type GoogleCloudApigeeV1Metric = Static<typeof GoogleCloudApigeeV1MetricSchema>

export const GoogleCloudApigeeV1DimensionMetricSchema = Type.Object(
  {
    metrics: Type.Optional(
      Type.Array(GoogleCloudApigeeV1MetricSchema, { description: 'List of metrics.' }),
    ),
    name: Type.Optional(Type.String({ description: 'Name of the dimension.' })),
  },
  {
    ref: 'GoogleCloudApigeeV1DimensionMetric',
    description: 'Encapsulates a metric grouped by dimension.',
  },
)

export type GoogleCloudApigeeV1DimensionMetric = Static<
  typeof GoogleCloudApigeeV1DimensionMetricSchema
>

export const GoogleCloudApigeeV1EndpointAttachmentSchema = Type.Object(
  {
    connectionState: Type.Optional(
      Type.Union(
        [
          Type.Literal('CONNECTION_STATE_UNSPECIFIED'),
          Type.Literal('UNAVAILABLE'),
          Type.Literal('PENDING'),
          Type.Literal('ACCEPTED'),
          Type.Literal('REJECTED'),
          Type.Literal('CLOSED'),
          Type.Literal('FROZEN'),
          Type.Literal('NEEDS_ATTENTION'),
        ],
        {
          description:
            'Output only. State of the endpoint attachment connection to the service attachment.',
          readOnly: true,
        },
      ),
    ),
    host: Type.Optional(
      Type.String({
        description:
          'Output only. Host that can be used in either the HTTP target endpoint directly or as the host in target server.',
        readOnly: true,
      }),
    ),
    location: Type.Optional(
      Type.String({ description: 'Required. Location of the endpoint attachment.' }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Name of the endpoint attachment. Use the following structure in your request: `organizations/{org}/endpointAttachments/{endpoint_attachment}`',
      }),
    ),
    serviceAttachment: Type.Optional(
      Type.String({ description: 'Format: projects/*/regions/*/serviceAttachments/*' }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('CREATING'),
          Type.Literal('ACTIVE'),
          Type.Literal('DELETING'),
          Type.Literal('UPDATING'),
        ],
        {
          description:
            'Output only. State of the endpoint attachment. Values other than `ACTIVE` mean the resource is not ready to use.',
          readOnly: true,
        },
      ),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1EndpointAttachment',
    description:
      'Apigee endpoint attachment. For more information, see [Southbound networking patterns] (https://cloud.google.com/apigee/docs/api-platform/architecture/southbound-networking-patterns-endpoints).',
  },
)

export type GoogleCloudApigeeV1EndpointAttachment = Static<
  typeof GoogleCloudApigeeV1EndpointAttachmentSchema
>

export const GoogleCloudApigeeV1EndpointChainingRuleSchema = Type.Object(
  {
    deploymentGroup: Type.Optional(
      Type.String({
        description:
          'The deployment group to target for cross-shard chaining calls to these proxies.',
      }),
    ),
    proxyIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of proxy ids which may be found in the given deployment group.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1EndpointChainingRule',
    description:
      'EndpointChainingRule specifies the proxies contained in a particular deployment group, so that other deployment groups can find them in chaining calls.',
  },
)

export type GoogleCloudApigeeV1EndpointChainingRule = Static<
  typeof GoogleCloudApigeeV1EndpointChainingRuleSchema
>

export const GoogleCloudApigeeV1NodeConfigSchema = Type.Object(
  {
    currentAggregateNodeCount: Type.Optional(
      Type.String({
        description:
          'Output only. The current total number of gateway nodes that each environment currently has across all instances.',
        readOnly: true,
      }),
    ),
    maxNodeCount: Type.Optional(
      Type.String({
        description:
          'Optional. The maximum total number of gateway nodes that the is reserved for all instances that has the specified environment. If not specified, the default is determined by the recommended maximum number of nodes for that gateway.',
      }),
    ),
    minNodeCount: Type.Optional(
      Type.String({
        description:
          'Optional. The minimum total number of gateway nodes that the is reserved for all instances that has the specified environment. If not specified, the default is determined by the recommended minimum number of nodes for that gateway.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1NodeConfig',
    description:
      'NodeConfig for setting the min/max number of nodes associated with the environment.',
  },
)

export type GoogleCloudApigeeV1NodeConfig = Static<typeof GoogleCloudApigeeV1NodeConfigSchema>

export const GoogleCloudApigeeV1EnvironmentSchema = Type.Object(
  {
    apiProxyType: Type.Optional(
      Type.Union(
        [
          Type.Literal('API_PROXY_TYPE_UNSPECIFIED'),
          Type.Literal('PROGRAMMABLE'),
          Type.Literal('CONFIGURABLE'),
        ],
        {
          description:
            'Optional. API Proxy type supported by the environment. The type can be set when creating the Environment and cannot be changed.',
        },
      ),
    ),
    createdAt: Type.Optional(
      Type.String({
        description: 'Output only. Creation time of this environment as milliseconds since epoch.',
        readOnly: true,
      }),
    ),
    deploymentType: Type.Optional(
      Type.Union(
        [
          Type.Literal('DEPLOYMENT_TYPE_UNSPECIFIED'),
          Type.Literal('PROXY'),
          Type.Literal('ARCHIVE'),
        ],
        {
          description:
            'Optional. Deployment type supported by the environment. The deployment type can be set when creating the environment and cannot be changed. When you enable archive deployment, you will be **prevented from performing** a [subset of actions](/apigee/docs/api-platform/local-development/overview#prevented-actions) within the environment, including: * Managing the deployment of API proxy or shared flow revisions * Creating, updating, or deleting resource files * Creating, updating, or deleting target servers',
        },
      ),
    ),
    description: Type.Optional(
      Type.String({ description: 'Optional. Description of the environment.' }),
    ),
    displayName: Type.Optional(
      Type.String({ description: 'Optional. Display name for this environment.' }),
    ),
    forwardProxyUri: Type.Optional(
      Type.String({
        description:
          'Optional. Url of the forward proxy to be applied to the runtime instances in this environment. Must be in the format of {scheme}://{hostname}:{port}. Note that scheme must be one of "http" or "https", and port must be supplied.',
      }),
    ),
    lastModifiedAt: Type.Optional(
      Type.String({
        description:
          'Output only. Last modification time of this environment as milliseconds since epoch.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Required. Name of the environment. Values must match the regular expression `^[.\\\\p{Alnum}-_]{1,255}$`',
      }),
    ),
    nodeConfig: Type.Optional(GoogleCloudApigeeV1NodeConfigSchema),
    properties: Type.Optional(GoogleCloudApigeeV1PropertiesSchema),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('CREATING'),
          Type.Literal('ACTIVE'),
          Type.Literal('DELETING'),
          Type.Literal('UPDATING'),
        ],
        {
          description:
            'Output only. State of the environment. Values other than ACTIVE means the resource is not ready to use.',
          readOnly: true,
        },
      ),
    ),
  },
  { ref: 'GoogleCloudApigeeV1Environment' },
)

export type GoogleCloudApigeeV1Environment = Static<typeof GoogleCloudApigeeV1EnvironmentSchema>

export const GoogleCloudApigeeV1FlowHookConfigSchema = Type.Object(
  {
    continueOnError: Type.Optional(
      Type.Boolean({
        description:
          'Flag that specifies whether the flow should abort after an error in the flow hook. Defaults to `true` (continue on error).',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Name of the flow hook in the following format: `organizations/{org}/environments/{env}/flowhooks/{point}`. Valid `point` values include: `PreProxyFlowHook`, `PostProxyFlowHook`, `PreTargetFlowHook`, and `PostTargetFlowHook`',
      }),
    ),
    sharedFlowName: Type.Optional(
      Type.String({
        description:
          'Name of the shared flow to invoke in the following format: `organizations/{org}/sharedflows/{sharedflow}`',
      }),
    ),
  },
  { ref: 'GoogleCloudApigeeV1FlowHookConfig' },
)

export type GoogleCloudApigeeV1FlowHookConfig = Static<
  typeof GoogleCloudApigeeV1FlowHookConfigSchema
>

export const GoogleCloudApigeeV1KeystoreConfigSchema = Type.Object(
  {
    aliases: Type.Optional(
      Type.Array(GoogleCloudApigeeV1AliasRevisionConfigSchema, {
        description: 'Aliases in the keystore.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Resource name in the following format: `organizations/{org}/environments/{env}/keystores/{keystore}`',
      }),
    ),
  },
  { ref: 'GoogleCloudApigeeV1KeystoreConfig' },
)

export type GoogleCloudApigeeV1KeystoreConfig = Static<
  typeof GoogleCloudApigeeV1KeystoreConfigSchema
>

export const GoogleCloudApigeeV1ReferenceConfigSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'Name of the reference in the following format: `organizations/{org}/environments/{env}/references/{reference}`',
      }),
    ),
    resourceName: Type.Optional(
      Type.String({
        description:
          'Name of the referenced resource in the following format: `organizations/{org}/environments/{env}/keystores/{keystore}` Only references to keystore resources are supported.',
      }),
    ),
  },
  { ref: 'GoogleCloudApigeeV1ReferenceConfig' },
)

export type GoogleCloudApigeeV1ReferenceConfig = Static<
  typeof GoogleCloudApigeeV1ReferenceConfigSchema
>

export const GoogleCloudApigeeV1ResourceConfigSchema = Type.Object(
  {
    location: Type.Optional(Type.String({ description: 'Location of the resource as a URI.' })),
    name: Type.Optional(
      Type.String({
        description:
          'Resource name in the following format: `organizations/{org}/environments/{env}/resourcefiles/{type}/{file}/revisions/{rev}` Only environment-scoped resource files are supported.',
      }),
    ),
  },
  { ref: 'GoogleCloudApigeeV1ResourceConfig' },
)

export type GoogleCloudApigeeV1ResourceConfig = Static<
  typeof GoogleCloudApigeeV1ResourceConfigSchema
>

export const GoogleCloudApigeeV1KeyAliasReferenceSchema = Type.Object(
  {
    aliasId: Type.Optional(
      Type.String({
        description: 'Alias ID. Must exist in the keystore referred to by the reference.',
      }),
    ),
    reference: Type.Optional(
      Type.String({
        description:
          'Reference name in the following format: `organizations/{org}/environments/{env}/references/{reference}`',
      }),
    ),
  },
  { ref: 'GoogleCloudApigeeV1KeyAliasReference' },
)

export type GoogleCloudApigeeV1KeyAliasReference = Static<
  typeof GoogleCloudApigeeV1KeyAliasReferenceSchema
>

export const GoogleCloudApigeeV1TlsInfoConfigSchema = Type.Object(
  {
    ciphers: Type.Optional(
      Type.Array(Type.String(), { description: 'List of ciphers that are granted access.' }),
    ),
    clientAuthEnabled: Type.Optional(
      Type.Boolean({
        description:
          'Flag that specifies whether client-side authentication is enabled for the target server. Enables two-way TLS.',
      }),
    ),
    commonName: Type.Optional(GoogleCloudApigeeV1CommonNameConfigSchema),
    enabled: Type.Optional(
      Type.Boolean({
        description:
          'Flag that specifies whether one-way TLS is enabled. Set to `true` to enable one-way TLS.',
      }),
    ),
    ignoreValidationErrors: Type.Optional(
      Type.Boolean({
        description:
          'Flag that specifies whether to ignore TLS certificate validation errors. Set to `true` to ignore errors.',
      }),
    ),
    keyAlias: Type.Optional(
      Type.String({
        description:
          'Name of the alias used for client-side authentication in the following format: `organizations/{org}/environments/{env}/keystores/{keystore}/aliases/{alias}`',
      }),
    ),
    keyAliasReference: Type.Optional(GoogleCloudApigeeV1KeyAliasReferenceSchema),
    protocols: Type.Optional(
      Type.Array(Type.String(), { description: 'List of TLS protocols that are granted access.' }),
    ),
    trustStore: Type.Optional(
      Type.String({
        description:
          'Name of the keystore or keystore reference containing trusted certificates for the server in the following format: `organizations/{org}/environments/{env}/keystores/{keystore}` or `organizations/{org}/environments/{env}/references/{reference}`',
      }),
    ),
  },
  { ref: 'GoogleCloudApigeeV1TlsInfoConfig' },
)

export type GoogleCloudApigeeV1TlsInfoConfig = Static<typeof GoogleCloudApigeeV1TlsInfoConfigSchema>

export const GoogleCloudApigeeV1TargetServerConfigSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Boolean({
        description:
          'Whether the target server is enabled. An empty/omitted value for this field should be interpreted as true.',
      }),
    ),
    host: Type.Optional(Type.String({ description: 'Host name of the target server.' })),
    name: Type.Optional(
      Type.String({
        description:
          'Target server revision name in the following format: `organizations/{org}/environments/{env}/targetservers/{targetserver}/revisions/{rev}`',
      }),
    ),
    port: Type.Optional(Type.Integer({ description: 'Port number for the target server.' })),
    protocol: Type.Optional(
      Type.Union(
        [Type.Literal('PROTOCOL_UNSPECIFIED'), Type.Literal('HTTP'), Type.Literal('GRPC')],
        { description: 'The protocol used by this target server.' },
      ),
    ),
    tlsInfo: Type.Optional(GoogleCloudApigeeV1TlsInfoConfigSchema),
  },
  { ref: 'GoogleCloudApigeeV1TargetServerConfig' },
)

export type GoogleCloudApigeeV1TargetServerConfig = Static<
  typeof GoogleCloudApigeeV1TargetServerConfigSchema
>

export const GoogleCloudApigeeV1RuntimeTraceSamplingConfigSchema = Type.Object(
  {
    sampler: Type.Optional(
      Type.Union(
        [Type.Literal('SAMPLER_UNSPECIFIED'), Type.Literal('OFF'), Type.Literal('PROBABILITY')],
        { description: 'Sampler of distributed tracing. OFF is the default value.' },
      ),
    ),
    samplingRate: Type.Optional(
      Type.Number({
        description:
          'Field sampling rate. This value is only applicable when using the PROBABILITY sampler. The supported values are > 0 and <= 0.5.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1RuntimeTraceSamplingConfig',
    description:
      'NEXT ID: 3 RuntimeTraceSamplingConfig represents the detail settings of distributed tracing. Only the fields that are defined in the distributed trace configuration can be overridden using the distribute trace configuration override APIs.',
  },
)

export type GoogleCloudApigeeV1RuntimeTraceSamplingConfig = Static<
  typeof GoogleCloudApigeeV1RuntimeTraceSamplingConfigSchema
>

export const GoogleCloudApigeeV1RuntimeTraceConfigOverrideSchema = Type.Object(
  {
    apiProxy: Type.Optional(
      Type.String({
        description:
          'Name of the API proxy that will have its trace configuration overridden following format: `organizations/{org}/apis/{api}`',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Name of the trace config override in the following format: `organizations/{org}/environment/{env}/traceConfig/overrides/{override}`',
      }),
    ),
    revisionCreateTime: Type.Optional(
      Type.String({ description: 'The timestamp that the revision was created or updated.' }),
    ),
    revisionId: Type.Optional(
      Type.String({
        description:
          'Revision number which can be used by the runtime to detect if the trace config override has changed between two versions.',
      }),
    ),
    samplingConfig: Type.Optional(GoogleCloudApigeeV1RuntimeTraceSamplingConfigSchema),
    uid: Type.Optional(
      Type.String({
        description:
          'Unique ID for the configuration override. The ID will only change if the override is deleted and recreated. Corresponds to name\'s "override" field.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1RuntimeTraceConfigOverride',
    description:
      'NEXT ID: 7 Trace configuration override for a specific API proxy in an environment.',
  },
)

export type GoogleCloudApigeeV1RuntimeTraceConfigOverride = Static<
  typeof GoogleCloudApigeeV1RuntimeTraceConfigOverrideSchema
>

export const GoogleCloudApigeeV1RuntimeTraceConfigSchema = Type.Object(
  {
    endpoint: Type.Optional(Type.String({ description: 'Endpoint of the exporter.' })),
    exporter: Type.Optional(
      Type.Union(
        [Type.Literal('EXPORTER_UNSPECIFIED'), Type.Literal('JAEGER'), Type.Literal('CLOUD_TRACE')],
        {
          description:
            'Exporter that is used to view the distributed trace captured using OpenCensus. An exporter sends traces to any backend that is capable of consuming them. Recorded spans can be exported by registered exporters.',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Name of the trace config in the following format: `organizations/{org}/environment/{env}/traceConfig`',
      }),
    ),
    overrides: Type.Optional(
      Type.Array(GoogleCloudApigeeV1RuntimeTraceConfigOverrideSchema, {
        description: 'List of trace configuration overrides for spicific API proxies.',
      }),
    ),
    revisionCreateTime: Type.Optional(
      Type.String({ description: 'The timestamp that the revision was created or updated.' }),
    ),
    revisionId: Type.Optional(
      Type.String({
        description:
          'Revision number which can be used by the runtime to detect if the trace config has changed between two versions.',
      }),
    ),
    samplingConfig: Type.Optional(GoogleCloudApigeeV1RuntimeTraceSamplingConfigSchema),
  },
  {
    ref: 'GoogleCloudApigeeV1RuntimeTraceConfig',
    description:
      'NEXT ID: 8 RuntimeTraceConfig defines the configurations for distributed trace in an environment.',
  },
)

export type GoogleCloudApigeeV1RuntimeTraceConfig = Static<
  typeof GoogleCloudApigeeV1RuntimeTraceConfigSchema
>

export const GoogleCloudApigeeV1EnvironmentConfigSchema = Type.Object(
  {
    arcConfigLocation: Type.Optional(
      Type.String({
        description:
          'The location for the config blob of API Runtime Control, aka Envoy Adapter, for op-based authentication as a URI, e.g. a Cloud Storage URI. This is only used by Envoy-based gateways.',
      }),
    ),
    createTime: Type.Optional(
      Type.String({ description: 'Time that the environment configuration was created.' }),
    ),
    dataCollectors: Type.Optional(
      Type.Array(GoogleCloudApigeeV1DataCollectorConfigSchema, {
        description: 'List of data collectors used by the deployments in the environment.',
      }),
    ),
    debugMask: Type.Optional(GoogleCloudApigeeV1DebugMaskSchema),
    deploymentGroups: Type.Optional(
      Type.Array(GoogleCloudApigeeV1DeploymentGroupConfigSchema, {
        description: 'List of deployment groups in the environment.',
      }),
    ),
    deployments: Type.Optional(
      Type.Array(GoogleCloudApigeeV1DeploymentConfigSchema, {
        description: 'List of deployments in the environment.',
      }),
    ),
    envScopedRevisionId: Type.Optional(
      Type.String({
        description:
          'Revision ID for environment-scoped resources (e.g. target servers, keystores) in this config. This ID will increment any time a resource not scoped to a deployment group changes.',
      }),
    ),
    featureFlags: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Feature flags inherited from the organization and environment.',
      }),
    ),
    flowhooks: Type.Optional(
      Type.Array(GoogleCloudApigeeV1FlowHookConfigSchema, {
        description: 'List of flow hooks in the environment.',
      }),
    ),
    forwardProxyUri: Type.Optional(
      Type.String({
        description:
          "The forward proxy's url to be used by the runtime. When set, runtime will send requests to the target via the given forward proxy. This is only used by programmable gateways.",
      }),
    ),
    gatewayConfigLocation: Type.Optional(
      Type.String({
        description:
          'The location for the gateway config blob as a URI, e.g. a Cloud Storage URI. This is only used by Envoy-based gateways.',
      }),
    ),
    keystores: Type.Optional(
      Type.Array(GoogleCloudApigeeV1KeystoreConfigSchema, {
        description: 'List of keystores in the environment.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Name of the environment configuration in the following format: `organizations/{org}/environments/{env}/configs/{config}`',
      }),
    ),
    provider: Type.Optional(
      Type.String({
        description:
          'Used by the Control plane to add context information to help detect the source of the document during diagnostics and debugging.',
      }),
    ),
    pubsubTopic: Type.Optional(
      Type.String({ description: 'Name of the PubSub topic for the environment.' }),
    ),
    resourceReferences: Type.Optional(
      Type.Array(GoogleCloudApigeeV1ReferenceConfigSchema, {
        description: 'List of resource references in the environment.',
      }),
    ),
    resources: Type.Optional(
      Type.Array(GoogleCloudApigeeV1ResourceConfigSchema, {
        description: 'List of resource versions in the environment.',
      }),
    ),
    revisionId: Type.Optional(
      Type.String({
        description:
          'Revision ID of the environment configuration. The higher the value, the more recently the configuration was deployed.',
      }),
    ),
    sequenceNumber: Type.Optional(Type.String({ description: 'DEPRECATED: Use revision_id.' })),
    targets: Type.Optional(
      Type.Array(GoogleCloudApigeeV1TargetServerConfigSchema, {
        description:
          'List of target servers in the environment. Disabled target servers are not displayed.',
      }),
    ),
    traceConfig: Type.Optional(GoogleCloudApigeeV1RuntimeTraceConfigSchema),
    uid: Type.Optional(
      Type.String({
        description:
          'Unique ID for the environment configuration. The ID will only change if the environment is deleted and recreated.',
      }),
    ),
  },
  { ref: 'GoogleCloudApigeeV1EnvironmentConfig' },
)

export type GoogleCloudApigeeV1EnvironmentConfig = Static<
  typeof GoogleCloudApigeeV1EnvironmentConfigSchema
>

export const GoogleCloudApigeeV1EnvironmentGroupSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.String({
        description:
          'Output only. The time at which the environment group was created as milliseconds since epoch.',
        readOnly: true,
      }),
    ),
    hostnames: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Required. Host names for this environment group.',
      }),
    ),
    lastModifiedAt: Type.Optional(
      Type.String({
        description:
          'Output only. The time at which the environment group was last updated as milliseconds since epoch.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(Type.String({ description: 'ID of the environment group.' })),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('CREATING'),
          Type.Literal('ACTIVE'),
          Type.Literal('DELETING'),
          Type.Literal('UPDATING'),
        ],
        {
          description:
            'Output only. State of the environment group. Values other than ACTIVE means the resource is not ready to use.',
          readOnly: true,
        },
      ),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1EnvironmentGroup',
    description:
      'EnvironmentGroup configuration. An environment group is used to group one or more Apigee environments under a single host name.',
  },
)

export type GoogleCloudApigeeV1EnvironmentGroup = Static<
  typeof GoogleCloudApigeeV1EnvironmentGroupSchema
>

export const GoogleCloudApigeeV1EnvironmentGroupAttachmentSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.String({
        description:
          'Output only. The time at which the environment group attachment was created as milliseconds since epoch.',
        readOnly: true,
      }),
    ),
    environment: Type.Optional(
      Type.String({ description: 'Required. ID of the attached environment.' }),
    ),
    environmentGroupId: Type.Optional(
      Type.String({ description: 'Output only. ID of the environment group.', readOnly: true }),
    ),
    name: Type.Optional(Type.String({ description: 'ID of the environment group attachment.' })),
  },
  {
    ref: 'GoogleCloudApigeeV1EnvironmentGroupAttachment',
    description:
      'EnvironmentGroupAttachment is a resource which defines an attachment of an environment to an environment group.',
  },
)

export type GoogleCloudApigeeV1EnvironmentGroupAttachment = Static<
  typeof GoogleCloudApigeeV1EnvironmentGroupAttachmentSchema
>

export const GoogleCloudApigeeV1RoutingRuleSchema = Type.Object(
  {
    basepath: Type.Optional(
      Type.String({
        description:
          'URI path prefix used to route to the specified environment. May contain one or more wildcards. For example, path segments consisting of a single `*` character will match any string.',
      }),
    ),
    deploymentGroup: Type.Optional(
      Type.String({
        description:
          'Name of a deployment group in an environment bound to the environment group in the following format: `organizations/{org}/environment/{env}/deploymentGroups/{group}` Only one of environment or deployment_group will be set.',
      }),
    ),
    envGroupRevision: Type.Optional(
      Type.String({
        description:
          'The env group config revision_id when this rule was added or last updated. This value is set when the rule is created and will only update if the the environment_id changes. It is used to determine if the runtime is up to date with respect to this rule. This field is omitted from the IngressConfig unless the GetDeployedIngressConfig API is called with view=FULL.',
      }),
    ),
    environment: Type.Optional(
      Type.String({
        description:
          'Name of an environment bound to the environment group in the following format: `organizations/{org}/environments/{env}`. Only one of environment or deployment_group will be set.',
      }),
    ),
    otherTargets: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Conflicting targets, which will be resource names specifying either deployment groups or environments.',
      }),
    ),
    receiver: Type.Optional(
      Type.String({
        description:
          'The resource name of the proxy revision that is receiving this basepath in the following format: `organizations/{org}/apis/{api}/revisions/{rev}`. This field is omitted from the IngressConfig unless the GetDeployedIngressConfig API is called with view=FULL.',
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description:
          'The unix timestamp when this rule was updated. This is updated whenever env_group_revision is updated. This field is omitted from the IngressConfig unless the GetDeployedIngressConfig API is called with view=FULL.',
      }),
    ),
  },
  { ref: 'GoogleCloudApigeeV1RoutingRule' },
)

export type GoogleCloudApigeeV1RoutingRule = Static<typeof GoogleCloudApigeeV1RoutingRuleSchema>

export const GoogleCloudApigeeV1EnvironmentGroupConfigSchema = Type.Object(
  {
    endpointChainingRules: Type.Optional(
      Type.Array(GoogleCloudApigeeV1EndpointChainingRuleSchema, {
        description: 'A list of proxies in each deployment group for proxy chaining calls.',
      }),
    ),
    hostnames: Type.Optional(
      Type.Array(Type.String(), { description: 'Host names for the environment group.' }),
    ),
    location: Type.Optional(
      Type.String({
        description:
          'When this message appears in the top-level IngressConfig, this field will be populated in lieu of the inlined routing_rules and hostnames fields. Some URL for downloading the full EnvironmentGroupConfig for this group.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Name of the environment group in the following format: `organizations/{org}/envgroups/{envgroup}`.',
      }),
    ),
    revisionId: Type.Optional(
      Type.String({
        description:
          'Revision id that defines the ordering of the EnvironmentGroupConfig resource. The higher the revision, the more recently the configuration was deployed.',
      }),
    ),
    routingRules: Type.Optional(
      Type.Array(GoogleCloudApigeeV1RoutingRuleSchema, {
        description:
          "Ordered list of routing rules defining how traffic to this environment group's hostnames should be routed to different environments.",
      }),
    ),
    uid: Type.Optional(
      Type.String({
        description:
          'A unique id for the environment group config that will only change if the environment group is deleted and recreated.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1EnvironmentGroupConfig',
    description:
      'EnvironmentGroupConfig is a revisioned snapshot of an EnvironmentGroup and its associated routing rules.',
  },
)

export type GoogleCloudApigeeV1EnvironmentGroupConfig = Static<
  typeof GoogleCloudApigeeV1EnvironmentGroupConfigSchema
>

export const GoogleCloudApigeeV1ExpireDeveloperSubscriptionRequestSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudApigeeV1ExpireDeveloperSubscriptionRequest',
    description: 'Request for ExpireDeveloperSubscription.',
  },
)

export type GoogleCloudApigeeV1ExpireDeveloperSubscriptionRequest = Static<
  typeof GoogleCloudApigeeV1ExpireDeveloperSubscriptionRequestSchema
>

export const GoogleCloudApigeeV1ExportSchema = Type.Object(
  {
    created: Type.Optional(
      Type.String({ description: 'Output only. Time the export job was created.', readOnly: true }),
    ),
    datastoreName: Type.Optional(
      Type.String({
        description: 'Name of the datastore that is the destination of the export job [datastore]',
      }),
    ),
    description: Type.Optional(Type.String({ description: 'Description of the export job.' })),
    error: Type.Optional(
      Type.String({ description: 'Output only. Error is set when export fails', readOnly: true }),
    ),
    executionTime: Type.Optional(
      Type.String({
        description:
          'Output only. Execution time for this export job. If the job is still in progress, it will be set to the amount of time that has elapsed since`created`, in seconds. Else, it will set to (`updated` - `created`), in seconds.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Display name of the export job.' })),
    self: Type.Optional(
      Type.String({
        description:
          'Output only. Self link of the export job. A URI that can be used to retrieve the status of an export job. Example: `/organizations/myorg/environments/myenv/analytics/exports/9cfc0d85-0f30-46d6-ae6f-318d0cb961bd`',
        readOnly: true,
      }),
    ),
    state: Type.Optional(
      Type.String({
        description:
          'Output only. Status of the export job. Valid values include `enqueued`, `running`, `completed`, and `failed`.',
        readOnly: true,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: 'Output only. Time the export job was last updated.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'GoogleCloudApigeeV1Export', description: 'Details of an export job.' },
)

export type GoogleCloudApigeeV1Export = Static<typeof GoogleCloudApigeeV1ExportSchema>

export const GoogleCloudApigeeV1ExportRequestSchema = Type.Object(
  {
    csvDelimiter: Type.Optional(
      Type.String({
        description:
          'Optional. Delimiter used in the CSV file, if `outputFormat` is set to `csv`. Defaults to the `,` (comma) character. Supported delimiter characters include comma (`,`), pipe (`|`), and tab (`\\t`).',
      }),
    ),
    datastoreName: Type.Optional(
      Type.String({ description: 'Required. Name of the preconfigured datastore.' }),
    ),
    dateRange: Type.Optional(GoogleCloudApigeeV1DateRangeSchema),
    description: Type.Optional(
      Type.String({ description: 'Optional. Description of the export job.' }),
    ),
    name: Type.Optional(Type.String({ description: 'Required. Display name of the export job.' })),
    outputFormat: Type.Optional(
      Type.String({
        description:
          'Optional. Output format of the export. Valid values include: `csv` or `json`. Defaults to `json`. Note: Configure the delimiter for CSV output using the `csvDelimiter` property.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1ExportRequest',
    description: 'Request body for [CreateExportRequest]',
  },
)

export type GoogleCloudApigeeV1ExportRequest = Static<typeof GoogleCloudApigeeV1ExportRequestSchema>

export const GoogleCloudApigeeV1FlowHookSchema = Type.Object(
  {
    continueOnError: Type.Optional(
      Type.Boolean({
        description:
          'Optional. Flag that specifies whether execution should continue if the flow hook throws an exception. Set to `true` to continue execution. Set to `false` to stop execution if the flow hook throws an exception. Defaults to `true`.',
      }),
    ),
    description: Type.Optional(Type.String({ description: 'Description of the flow hook.' })),
    flowHookPoint: Type.Optional(
      Type.String({
        description:
          'Output only. Where in the API call flow the flow hook is invoked. Must be one of `PreProxyFlowHook`, `PostProxyFlowHook`, `PreTargetFlowHook`, or `PostTargetFlowHook`.',
        readOnly: true,
      }),
    ),
    sharedFlow: Type.Optional(
      Type.String({
        description: 'Shared flow attached to this flow hook, or empty if there is none attached.',
      }),
    ),
  },
  { ref: 'GoogleCloudApigeeV1FlowHook' },
)

export type GoogleCloudApigeeV1FlowHook = Static<typeof GoogleCloudApigeeV1FlowHookSchema>

export const GoogleCloudApigeeV1GenerateDownloadUrlRequestSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudApigeeV1GenerateDownloadUrlRequest',
    description: 'Request for GenerateDownloadUrl method.',
  },
)

export type GoogleCloudApigeeV1GenerateDownloadUrlRequest = Static<
  typeof GoogleCloudApigeeV1GenerateDownloadUrlRequestSchema
>

export const GoogleCloudApigeeV1GenerateDownloadUrlResponseSchema = Type.Object(
  {
    downloadUri: Type.Optional(
      Type.String({
        description:
          'The Google Cloud Storage signed URL that can be used to download the Archive zip file.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1GenerateDownloadUrlResponse',
    description: 'Response for GenerateDownloadUrl method.',
  },
)

export type GoogleCloudApigeeV1GenerateDownloadUrlResponse = Static<
  typeof GoogleCloudApigeeV1GenerateDownloadUrlResponseSchema
>

export const GoogleCloudApigeeV1GenerateUploadUrlRequestSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudApigeeV1GenerateUploadUrlRequest',
    description: 'Request for GenerateUploadUrl method.',
  },
)

export type GoogleCloudApigeeV1GenerateUploadUrlRequest = Static<
  typeof GoogleCloudApigeeV1GenerateUploadUrlRequestSchema
>

export const GoogleCloudApigeeV1GenerateUploadUrlResponseSchema = Type.Object(
  {
    uploadUri: Type.Optional(
      Type.String({
        description:
          'The Google Cloud Storage signed URL that can be used to upload a new Archive zip file.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1GenerateUploadUrlResponse',
    description: 'Response for GenerateUploadUrl method.',
  },
)

export type GoogleCloudApigeeV1GenerateUploadUrlResponse = Static<
  typeof GoogleCloudApigeeV1GenerateUploadUrlResponseSchema
>

export const GoogleCloudApigeeV1GetAsyncQueryResultUrlResponseURLInfoSchema = Type.Object(
  {
    md5: Type.Optional(Type.String({ description: 'The MD5 Hash of the JSON data' })),
    sizeBytes: Type.Optional(
      Type.String({ description: 'The size of the returned file in bytes' }),
    ),
    uri: Type.Optional(
      Type.String({
        description:
          'The signed URL of the JSON data. Will be of the form `https://storage.googleapis.com/example-bucket/cat.jpeg?X-Goog-Algorithm= GOOG4-RSA-SHA256&X-Goog-Credential=example%40example-project.iam.gserviceaccount .com%2F20181026%2Fus-central1%2Fstorage%2Fgoog4_request&X-Goog-Date=20181026T18 1309Z&X-Goog-Expires=900&X-Goog-SignedHeaders=host&X-Goog-Signature=247a2aa45f16 9edf4d187d54e7cc46e4731b1e6273242c4f4c39a1d2507a0e58706e25e3a85a7dbb891d62afa849 6def8e260c1db863d9ace85ff0a184b894b117fe46d1225c82f2aa19efd52cf21d3e2022b3b868dc c1aca2741951ed5bf3bb25a34f5e9316a2841e8ff4c530b22ceaa1c5ce09c7cbb5732631510c2058 0e61723f5594de3aea497f195456a2ff2bdd0d13bad47289d8611b6f9cfeef0c46c91a455b94e90a 66924f722292d21e24d31dcfb38ce0c0f353ffa5a9756fc2a9f2b40bc2113206a81e324fc4fd6823 a29163fa845c8ae7eca1fcf6e5bb48b3200983c56c5ca81fffb151cca7402beddfc4a76b13344703 2ea7abedc098d2eb14a7`',
      }),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1GetAsyncQueryResultUrlResponseURLInfo',
    description: 'A Signed URL and the relevant metadata associated with it.',
  },
)

export type GoogleCloudApigeeV1GetAsyncQueryResultUrlResponseURLInfo = Static<
  typeof GoogleCloudApigeeV1GetAsyncQueryResultUrlResponseURLInfoSchema
>

export const GoogleCloudApigeeV1GetAsyncQueryResultUrlResponseSchema = Type.Object(
  {
    urls: Type.Optional(
      Type.Array(GoogleCloudApigeeV1GetAsyncQueryResultUrlResponseURLInfoSchema, {
        description: 'The list of Signed URLs generated by the CreateAsyncQuery request',
      }),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1GetAsyncQueryResultUrlResponse',
    description: 'The response for GetAsyncQueryResultUrl',
  },
)

export type GoogleCloudApigeeV1GetAsyncQueryResultUrlResponse = Static<
  typeof GoogleCloudApigeeV1GetAsyncQueryResultUrlResponseSchema
>

export const GoogleCloudApigeeV1GetSyncAuthorizationRequestSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudApigeeV1GetSyncAuthorizationRequest',
    description: 'Request for GetSyncAuthorization.',
  },
)

export type GoogleCloudApigeeV1GetSyncAuthorizationRequest = Static<
  typeof GoogleCloudApigeeV1GetSyncAuthorizationRequestSchema
>

export const GoogleCloudApigeeV1IngressConfigSchema = Type.Object(
  {
    environmentGroups: Type.Optional(
      Type.Array(GoogleCloudApigeeV1EnvironmentGroupConfigSchema, {
        description: 'List of environment groups in the organization.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Name of the resource in the following format: `organizations/{org}/deployedIngressConfig`.',
      }),
    ),
    revisionCreateTime: Type.Optional(
      Type.String({ description: 'Time at which the IngressConfig revision was created.' }),
    ),
    revisionId: Type.Optional(
      Type.String({
        description:
          'Revision id that defines the ordering on IngressConfig resources. The higher the revision, the more recently the configuration was deployed.',
      }),
    ),
    uid: Type.Optional(
      Type.String({
        description:
          'A unique id for the ingress config that will only change if the organization is deleted and recreated.',
      }),
    ),
  },
  { ref: 'GoogleCloudApigeeV1IngressConfig' },
)

export type GoogleCloudApigeeV1IngressConfig = Static<typeof GoogleCloudApigeeV1IngressConfigSchema>

export const GoogleCloudApigeeV1InstanceSchema = Type.Object(
  {
    consumerAcceptList: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. Customer accept list represents the list of projects (id/number) on customer side that can privately connect to the service attachment. It is an optional field which the customers can provide during the instance creation. By default, the customer project associated with the Apigee organization will be included to the list.',
      }),
    ),
    createdAt: Type.Optional(
      Type.String({
        description: 'Output only. Time the instance was created in milliseconds since epoch.',
        readOnly: true,
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'Optional. Description of the instance.' }),
    ),
    diskEncryptionKeyName: Type.Optional(
      Type.String({
        description:
          'Customer Managed Encryption Key (CMEK) used for disk and volume encryption. Required for Apigee paid subscriptions only. Use the following format: `projects/([^/]+)/locations/([^/]+)/keyRings/([^/]+)/cryptoKeys/([^/]+)`',
      }),
    ),
    displayName: Type.Optional(
      Type.String({ description: 'Optional. Display name for the instance.' }),
    ),
    host: Type.Optional(
      Type.String({
        description:
          'Output only. Internal hostname or IP address of the Apigee endpoint used by clients to connect to the service.',
        readOnly: true,
      }),
    ),
    ipRange: Type.Optional(
      Type.String({
        description:
          'Optional. Comma-separated list of CIDR blocks of length 22 and/or 28 used to create the Apigee instance. Providing CIDR ranges is optional. You can provide just /22 or /28 or both (or neither). Ranges you provide should be freely available as part of a larger named range you have allocated to the Service Networking peering. If this parameter is not provided, Apigee automatically requests an available /22 and /28 CIDR block from Service Networking. Use the /22 CIDR block for configuring your firewall needs to allow traffic from Apigee. Input formats: `a.b.c.d/22` or `e.f.g.h/28` or `a.b.c.d/22,e.f.g.h/28`',
      }),
    ),
    lastModifiedAt: Type.Optional(
      Type.String({
        description:
          'Output only. Time the instance was last modified in milliseconds since epoch.',
        readOnly: true,
      }),
    ),
    location: Type.Optional(
      Type.String({ description: 'Required. Compute Engine location where the instance resides.' }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Required. Resource ID of the instance. Values must match the regular expression `^a-z{0,30}[a-z\\d]$`.',
      }),
    ),
    peeringCidrRange: Type.Optional(
      Type.Union(
        [
          Type.Literal('CIDR_RANGE_UNSPECIFIED'),
          Type.Literal('SLASH_16'),
          Type.Literal('SLASH_17'),
          Type.Literal('SLASH_18'),
          Type.Literal('SLASH_19'),
          Type.Literal('SLASH_20'),
          Type.Literal('SLASH_22'),
          Type.Literal('SLASH_23'),
        ],
        {
          description:
            'Optional. Size of the CIDR block range that will be reserved by the instance. PAID organizations support `SLASH_16` to `SLASH_20` and defaults to `SLASH_16`. Evaluation organizations support only `SLASH_23`.',
        },
      ),
    ),
    port: Type.Optional(
      Type.String({
        description: 'Output only. Port number of the exposed Apigee endpoint.',
        readOnly: true,
      }),
    ),
    runtimeVersion: Type.Optional(
      Type.String({
        description:
          'Output only. Version of the runtime system running in the instance. The runtime system is the set of components that serve the API Proxy traffic in your Environments.',
        readOnly: true,
      }),
    ),
    serviceAttachment: Type.Optional(
      Type.String({
        description:
          'Output only. Resource name of the service attachment created for the instance in the format: `projects/*/regions/*/serviceAttachments/*` Apigee customers can privately forward traffic to this service attachment using the PSC endpoints.',
        readOnly: true,
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('CREATING'),
          Type.Literal('ACTIVE'),
          Type.Literal('DELETING'),
          Type.Literal('UPDATING'),
        ],
        {
          description:
            'Output only. State of the instance. Values other than `ACTIVE` means the resource is not ready to use.',
          readOnly: true,
        },
      ),
    ),
  },
  { ref: 'GoogleCloudApigeeV1Instance', description: 'Apigee runtime instance.' },
)

export type GoogleCloudApigeeV1Instance = Static<typeof GoogleCloudApigeeV1InstanceSchema>

export const GoogleCloudApigeeV1InstanceAttachmentSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.String({
        description: 'Output only. Time the attachment was created in milliseconds since epoch.',
        readOnly: true,
      }),
    ),
    environment: Type.Optional(Type.String({ description: 'ID of the attached environment.' })),
    name: Type.Optional(
      Type.String({ description: 'Output only. ID of the attachment.', readOnly: true }),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1InstanceAttachment',
    description:
      'InstanceAttachment represents the installation of an environment onto an instance.',
  },
)

export type GoogleCloudApigeeV1InstanceAttachment = Static<
  typeof GoogleCloudApigeeV1InstanceAttachmentSchema
>

export const GoogleCloudApigeeV1KeyValueEntrySchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'Resource URI that can be used to identify the scope of the key value map entries.',
      }),
    ),
    value: Type.Optional(
      Type.String({
        description:
          'Required. Data or payload that is being retrieved and associated with the unique key.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1KeyValueEntry',
    description:
      'Key value map pair where the value represents the data associated with the corresponding key. **Note**: Supported for Apigee hybrid 1.8.x and higher.',
  },
)

export type GoogleCloudApigeeV1KeyValueEntry = Static<typeof GoogleCloudApigeeV1KeyValueEntrySchema>

export const GoogleCloudApigeeV1KeyValueMapSchema = Type.Object(
  {
    encrypted: Type.Optional(
      Type.Boolean({
        description:
          'Required. Flag that specifies whether entry values will be encrypted. This field is retained for backward compatibility and the value of encrypted will always be `true`. Apigee X and hybrid do not support unencrypted key value maps.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Required. ID of the key value map.' })),
  },
  { ref: 'GoogleCloudApigeeV1KeyValueMap', description: 'Collection of key/value string pairs.' },
)

export type GoogleCloudApigeeV1KeyValueMap = Static<typeof GoogleCloudApigeeV1KeyValueMapSchema>

export const GoogleCloudApigeeV1KeystoreSchema = Type.Object(
  {
    aliases: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Output only. Aliases in this keystore.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Required. Resource ID for this keystore. Values must match the regular expression `[\\w[:space:].-]{1,255}`.',
      }),
    ),
  },
  { ref: 'GoogleCloudApigeeV1Keystore', description: 'Datastore for Certificates and Aliases.' },
)

export type GoogleCloudApigeeV1Keystore = Static<typeof GoogleCloudApigeeV1KeystoreSchema>

export const GoogleCloudApigeeV1ListApiCategoriesResponseSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(GoogleCloudApigeeV1ApiCategoryDataSchema, {
        description: 'Details of categories.',
      }),
    ),
    errorCode: Type.Optional(
      Type.String({ description: 'ID that can be used to find errors in the log files.' }),
    ),
    message: Type.Optional(Type.String({ description: 'Description of the operation.' })),
    requestId: Type.Optional(
      Type.String({ description: 'ID that can be used to find request details in the log files.' }),
    ),
    status: Type.Optional(Type.String({ description: 'Status of the operation.' })),
  },
  {
    ref: 'GoogleCloudApigeeV1ListApiCategoriesResponse',
    description: 'the response for ListApiCategoriesRequest.',
  },
)

export type GoogleCloudApigeeV1ListApiCategoriesResponse = Static<
  typeof GoogleCloudApigeeV1ListApiCategoriesResponseSchema
>

export const GoogleCloudApigeeV1ListApiProductsResponseSchema = Type.Object(
  {
    apiProduct: Type.Optional(
      Type.Array(GoogleCloudApigeeV1ApiProductSchema, {
        description: 'Lists all API product names defined for an organization.',
      }),
    ),
  },
  { ref: 'GoogleCloudApigeeV1ListApiProductsResponse' },
)

export type GoogleCloudApigeeV1ListApiProductsResponse = Static<
  typeof GoogleCloudApigeeV1ListApiProductsResponseSchema
>

export const GoogleCloudApigeeV1ListApiProxiesResponseSchema = Type.Object(
  { proxies: Type.Optional(Type.Array(GoogleCloudApigeeV1ApiProxySchema)) },
  {
    ref: 'GoogleCloudApigeeV1ListApiProxiesResponse',
    description:
      'To change this message, in the same CL add a change log in go/changing-api-proto-breaks-ui',
  },
)

export type GoogleCloudApigeeV1ListApiProxiesResponse = Static<
  typeof GoogleCloudApigeeV1ListApiProxiesResponseSchema
>

export const GoogleCloudApigeeV1ListAppsResponseSchema = Type.Object(
  { app: Type.Optional(Type.Array(GoogleCloudApigeeV1AppSchema)) },
  { ref: 'GoogleCloudApigeeV1ListAppsResponse' },
)

export type GoogleCloudApigeeV1ListAppsResponse = Static<
  typeof GoogleCloudApigeeV1ListAppsResponseSchema
>

export const GoogleCloudApigeeV1ListArchiveDeploymentsResponseSchema = Type.Object(
  {
    archiveDeployments: Type.Optional(
      Type.Array(GoogleCloudApigeeV1ArchiveDeploymentSchema, {
        description: 'Archive Deployments in the specified environment.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Page token that you can include in a ListArchiveDeployments request to retrieve the next page. If omitted, no subsequent pages exist.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1ListArchiveDeploymentsResponse',
    description: 'Response for ListArchiveDeployments method.',
  },
)

export type GoogleCloudApigeeV1ListArchiveDeploymentsResponse = Static<
  typeof GoogleCloudApigeeV1ListArchiveDeploymentsResponseSchema
>

export const GoogleCloudApigeeV1ListAsyncQueriesResponseSchema = Type.Object(
  {
    queries: Type.Optional(
      Type.Array(GoogleCloudApigeeV1AsyncQuerySchema, {
        description: 'The asynchronous queries belong to requested resource name.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1ListAsyncQueriesResponse',
    description: 'The response for ListAsyncQueries.',
  },
)

export type GoogleCloudApigeeV1ListAsyncQueriesResponse = Static<
  typeof GoogleCloudApigeeV1ListAsyncQueriesResponseSchema
>

export const GoogleCloudApigeeV1ListCustomReportsResponseSchema = Type.Object(
  { qualifier: Type.Optional(Type.Array(GoogleCloudApigeeV1CustomReportSchema)) },
  {
    ref: 'GoogleCloudApigeeV1ListCustomReportsResponse',
    description: 'This message encapsulates a list of custom report definitions',
  },
)

export type GoogleCloudApigeeV1ListCustomReportsResponse = Static<
  typeof GoogleCloudApigeeV1ListCustomReportsResponseSchema
>

export const GoogleCloudApigeeV1ListDataCollectorsResponseSchema = Type.Object(
  {
    dataCollectors: Type.Optional(
      Type.Array(GoogleCloudApigeeV1DataCollectorSchema, {
        description: 'Data collectors in the specified organization.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Page token that you can include in a ListDataCollectors request to retrieve the next page. If omitted, no subsequent pages exist.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1ListDataCollectorsResponse',
    description: 'Response for ListDataCollectors.',
  },
)

export type GoogleCloudApigeeV1ListDataCollectorsResponse = Static<
  typeof GoogleCloudApigeeV1ListDataCollectorsResponseSchema
>

export const GoogleCloudApigeeV1ListDatastoresResponseSchema = Type.Object(
  {
    datastores: Type.Optional(
      Type.Array(GoogleCloudApigeeV1DatastoreSchema, { description: 'A list of datastores' }),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1ListDatastoresResponse',
    description: 'The response for ListDatastores',
  },
)

export type GoogleCloudApigeeV1ListDatastoresResponse = Static<
  typeof GoogleCloudApigeeV1ListDatastoresResponseSchema
>

export const GoogleCloudApigeeV1SessionSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'The debug session ID.' })),
    timestampMs: Type.Optional(
      Type.String({
        description: 'The first transaction creation timestamp in millisecond, recorded by UAP.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1Session',
    description: 'Session carries the debug session id and its creation time.',
  },
)

export type GoogleCloudApigeeV1Session = Static<typeof GoogleCloudApigeeV1SessionSchema>

export const GoogleCloudApigeeV1ListDebugSessionsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Page token that you can include in a ListDebugSessionsRequest to retrieve the next page. If omitted, no subsequent pages exist.',
      }),
    ),
    sessions: Type.Optional(
      Type.Array(GoogleCloudApigeeV1SessionSchema, {
        description:
          'Session info that includes debug session ID and the first transaction creation timestamp.',
      }),
    ),
  },
  { ref: 'GoogleCloudApigeeV1ListDebugSessionsResponse' },
)

export type GoogleCloudApigeeV1ListDebugSessionsResponse = Static<
  typeof GoogleCloudApigeeV1ListDebugSessionsResponseSchema
>

export const GoogleCloudApigeeV1ListDeploymentsResponseSchema = Type.Object(
  {
    deployments: Type.Optional(
      Type.Array(GoogleCloudApigeeV1DeploymentSchema, { description: 'List of deployments.' }),
    ),
  },
  { ref: 'GoogleCloudApigeeV1ListDeploymentsResponse' },
)

export type GoogleCloudApigeeV1ListDeploymentsResponse = Static<
  typeof GoogleCloudApigeeV1ListDeploymentsResponseSchema
>

export const GoogleCloudApigeeV1ListDeveloperAppsResponseSchema = Type.Object(
  {
    app: Type.Optional(
      Type.Array(GoogleCloudApigeeV1DeveloperAppSchema, {
        description: 'List of developer apps and their credentials.',
      }),
    ),
  },
  { ref: 'GoogleCloudApigeeV1ListDeveloperAppsResponse' },
)

export type GoogleCloudApigeeV1ListDeveloperAppsResponse = Static<
  typeof GoogleCloudApigeeV1ListDeveloperAppsResponseSchema
>

export const GoogleCloudApigeeV1ListDeveloperSubscriptionsResponseSchema = Type.Object(
  {
    developerSubscriptions: Type.Optional(
      Type.Array(GoogleCloudApigeeV1DeveloperSubscriptionSchema, {
        description: 'List of all subscriptions.',
      }),
    ),
    nextStartKey: Type.Optional(
      Type.String({
        description:
          'Value that can be sent as `startKey` to retrieve the next page of content. If this field is omitted, there are no subsequent pages.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1ListDeveloperSubscriptionsResponse',
    description: 'Response for ListDeveloperSubscriptions.',
  },
)

export type GoogleCloudApigeeV1ListDeveloperSubscriptionsResponse = Static<
  typeof GoogleCloudApigeeV1ListDeveloperSubscriptionsResponseSchema
>

export const GoogleCloudApigeeV1ListEndpointAttachmentsResponseSchema = Type.Object(
  {
    endpointAttachments: Type.Optional(
      Type.Array(GoogleCloudApigeeV1EndpointAttachmentSchema, {
        description: 'Endpoint attachments in the specified organization.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Page token that you can include in an `ListEndpointAttachments` request to retrieve the next page. If omitted, no subsequent pages exist.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1ListEndpointAttachmentsResponse',
    description: 'Response for ListEndpointAttachments method.',
  },
)

export type GoogleCloudApigeeV1ListEndpointAttachmentsResponse = Static<
  typeof GoogleCloudApigeeV1ListEndpointAttachmentsResponseSchema
>

export const GoogleCloudApigeeV1ListEnvironmentGroupAttachmentsResponseSchema = Type.Object(
  {
    environmentGroupAttachments: Type.Optional(
      Type.Array(GoogleCloudApigeeV1EnvironmentGroupAttachmentSchema, {
        description: 'EnvironmentGroupAttachments for the specified environment group.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Page token that you can include in a ListEnvironmentGroupAttachments request to retrieve the next page. If omitted, no subsequent pages exist.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1ListEnvironmentGroupAttachmentsResponse',
    description: 'Response for ListEnvironmentGroupAttachments.',
  },
)

export type GoogleCloudApigeeV1ListEnvironmentGroupAttachmentsResponse = Static<
  typeof GoogleCloudApigeeV1ListEnvironmentGroupAttachmentsResponseSchema
>

export const GoogleCloudApigeeV1ListEnvironmentGroupsResponseSchema = Type.Object(
  {
    environmentGroups: Type.Optional(
      Type.Array(GoogleCloudApigeeV1EnvironmentGroupSchema, {
        description: 'EnvironmentGroups in the specified organization.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Page token that you can include in a ListEnvironmentGroups request to retrieve the next page. If omitted, no subsequent pages exist.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1ListEnvironmentGroupsResponse',
    description: 'Response for ListEnvironmentGroups.',
  },
)

export type GoogleCloudApigeeV1ListEnvironmentGroupsResponse = Static<
  typeof GoogleCloudApigeeV1ListEnvironmentGroupsResponseSchema
>

export const GoogleCloudApigeeV1ListEnvironmentResourcesResponseSchema = Type.Object(
  {
    resourceFile: Type.Optional(
      Type.Array(GoogleCloudApigeeV1ResourceFileSchema, {
        description: 'List of resources files.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1ListEnvironmentResourcesResponse',
    description: 'Response for ListEnvironmentResources',
  },
)

export type GoogleCloudApigeeV1ListEnvironmentResourcesResponse = Static<
  typeof GoogleCloudApigeeV1ListEnvironmentResourcesResponseSchema
>

export const GoogleCloudApigeeV1ListExportsResponseSchema = Type.Object(
  {
    exports: Type.Optional(
      Type.Array(GoogleCloudApigeeV1ExportSchema, { description: 'Details of the export jobs.' }),
    ),
  },
  { ref: 'GoogleCloudApigeeV1ListExportsResponse', description: 'The response for ListExports' },
)

export type GoogleCloudApigeeV1ListExportsResponse = Static<
  typeof GoogleCloudApigeeV1ListExportsResponseSchema
>

export const GoogleCloudApigeeV1ServiceIssuersMappingSchema = Type.Object(
  {
    emailIds: Type.Optional(
      Type.Array(Type.String(), { description: 'List of trusted issuer email ids.' }),
    ),
    service: Type.Optional(
      Type.String({ description: 'String indicating the Apigee service name.' }),
    ),
  },
  { ref: 'GoogleCloudApigeeV1ServiceIssuersMapping' },
)

export type GoogleCloudApigeeV1ServiceIssuersMapping = Static<
  typeof GoogleCloudApigeeV1ServiceIssuersMappingSchema
>

export const GoogleCloudApigeeV1ListHybridIssuersResponseSchema = Type.Object(
  {
    issuers: Type.Optional(
      Type.Array(GoogleCloudApigeeV1ServiceIssuersMappingSchema, {
        description: 'Lists of hybrid services and its trusted issuer email ids.',
      }),
    ),
  },
  { ref: 'GoogleCloudApigeeV1ListHybridIssuersResponse' },
)

export type GoogleCloudApigeeV1ListHybridIssuersResponse = Static<
  typeof GoogleCloudApigeeV1ListHybridIssuersResponseSchema
>

export const GoogleCloudApigeeV1ListInstanceAttachmentsResponseSchema = Type.Object(
  {
    attachments: Type.Optional(
      Type.Array(GoogleCloudApigeeV1InstanceAttachmentSchema, {
        description: 'Attachments for the instance.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Page token that you can include in a ListInstanceAttachments request to retrieve the next page of content. If omitted, no subsequent pages exist.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1ListInstanceAttachmentsResponse',
    description: 'Response for ListInstanceAttachments.',
  },
)

export type GoogleCloudApigeeV1ListInstanceAttachmentsResponse = Static<
  typeof GoogleCloudApigeeV1ListInstanceAttachmentsResponseSchema
>

export const GoogleCloudApigeeV1ListInstancesResponseSchema = Type.Object(
  {
    instances: Type.Optional(
      Type.Array(GoogleCloudApigeeV1InstanceSchema, {
        description: 'Instances in the specified organization.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Page token that you can include in a ListInstance request to retrieve the next page of content. If omitted, no subsequent pages exist.',
      }),
    ),
  },
  { ref: 'GoogleCloudApigeeV1ListInstancesResponse', description: 'Response for ListInstances.' },
)

export type GoogleCloudApigeeV1ListInstancesResponse = Static<
  typeof GoogleCloudApigeeV1ListInstancesResponseSchema
>

export const GoogleCloudApigeeV1ListKeyValueEntriesResponseSchema = Type.Object(
  {
    keyValueEntries: Type.Optional(
      Type.Array(GoogleCloudApigeeV1KeyValueEntrySchema, {
        description: 'One or more key value map keys and values.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token that can be sent as `next_page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1ListKeyValueEntriesResponse',
    description:
      'The request structure for listing key value map keys and its corresponding values.',
  },
)

export type GoogleCloudApigeeV1ListKeyValueEntriesResponse = Static<
  typeof GoogleCloudApigeeV1ListKeyValueEntriesResponseSchema
>

export const GoogleCloudApigeeV1NatAddressSchema = Type.Object(
  {
    ipAddress: Type.Optional(
      Type.String({ description: 'Output only. The static IPV4 address.', readOnly: true }),
    ),
    name: Type.Optional(Type.String({ description: 'Required. Resource ID of the NAT address.' })),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('CREATING'),
          Type.Literal('RESERVED'),
          Type.Literal('ACTIVE'),
          Type.Literal('DELETING'),
        ],
        { description: 'Output only. State of the nat address.', readOnly: true },
      ),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1NatAddress',
    description:
      'Apigee NAT(network address translation) address. A NAT address is a static external IP address used for Internet egress traffic.',
  },
)

export type GoogleCloudApigeeV1NatAddress = Static<typeof GoogleCloudApigeeV1NatAddressSchema>

export const GoogleCloudApigeeV1ListNatAddressesResponseSchema = Type.Object(
  {
    natAddresses: Type.Optional(
      Type.Array(GoogleCloudApigeeV1NatAddressSchema, {
        description: 'List of NAT Addresses for the instance.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Page token that you can include in a ListNatAddresses request to retrieve the next page of content. If omitted, no subsequent pages exist.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1ListNatAddressesResponse',
    description: 'Response for ListNatAddresses.',
  },
)

export type GoogleCloudApigeeV1ListNatAddressesResponse = Static<
  typeof GoogleCloudApigeeV1ListNatAddressesResponseSchema
>

export const GoogleCloudApigeeV1ListOfDevelopersResponseSchema = Type.Object(
  {
    developer: Type.Optional(
      Type.Array(GoogleCloudApigeeV1DeveloperSchema, { description: 'List of developers.' }),
    ),
  },
  { ref: 'GoogleCloudApigeeV1ListOfDevelopersResponse' },
)

export type GoogleCloudApigeeV1ListOfDevelopersResponse = Static<
  typeof GoogleCloudApigeeV1ListOfDevelopersResponseSchema
>

export const GoogleCloudApigeeV1OrganizationProjectMappingSchema = Type.Object(
  {
    location: Type.Optional(
      Type.String({
        description:
          'Output only. The Google Cloud region where control plane data is located. For more information, see https://cloud.google.com/about/locations/.',
        readOnly: true,
      }),
    ),
    organization: Type.Optional(Type.String({ description: 'Name of the Apigee organization.' })),
    projectId: Type.Optional(
      Type.String({ description: 'Google Cloud project associated with the Apigee organization' }),
    ),
    projectIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'DEPRECATED: Use `project_id`. An Apigee Organization is mapped to a single project.',
      }),
    ),
  },
  { ref: 'GoogleCloudApigeeV1OrganizationProjectMapping' },
)

export type GoogleCloudApigeeV1OrganizationProjectMapping = Static<
  typeof GoogleCloudApigeeV1OrganizationProjectMappingSchema
>

export const GoogleCloudApigeeV1ListOrganizationsResponseSchema = Type.Object(
  {
    organizations: Type.Optional(
      Type.Array(GoogleCloudApigeeV1OrganizationProjectMappingSchema, {
        description: 'List of Apigee organizations and associated Google Cloud projects.',
      }),
    ),
  },
  { ref: 'GoogleCloudApigeeV1ListOrganizationsResponse' },
)

export type GoogleCloudApigeeV1ListOrganizationsResponse = Static<
  typeof GoogleCloudApigeeV1ListOrganizationsResponseSchema
>

export const GoogleCloudApigeeV1RateRangeSchema = Type.Object(
  {
    end: Type.Optional(
      Type.String({
        description: 'Ending value of the range. Set to 0 or `null` for the last range of values.',
      }),
    ),
    fee: Type.Optional(GoogleTypeMoneySchema),
    start: Type.Optional(
      Type.String({
        description:
          'Starting value of the range. Set to 0 or `null` for the initial range of values.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1RateRange',
    description:
      'API call volume range and the fees charged when the total number of API calls is within the range.',
  },
)

export type GoogleCloudApigeeV1RateRange = Static<typeof GoogleCloudApigeeV1RateRangeSchema>

export const GoogleCloudApigeeV1RevenueShareRangeSchema = Type.Object(
  {
    end: Type.Optional(
      Type.String({
        description: 'Ending value of the range. Set to 0 or `null` for the last range of values.',
      }),
    ),
    sharePercentage: Type.Optional(
      Type.Number({
        description:
          'Percentage of the revenue to be shared with the developer. For example, to share 21 percent of the total revenue with the developer, set this value to 21. Specify a decimal number with a maximum of two digits following the decimal point.',
      }),
    ),
    start: Type.Optional(
      Type.String({
        description:
          'Starting value of the range. Set to 0 or `null` for the initial range of values.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1RevenueShareRange',
    description:
      'API call volume range and the percentage of revenue to share with the developer when the total number of API calls is within the range.',
  },
)

export type GoogleCloudApigeeV1RevenueShareRange = Static<
  typeof GoogleCloudApigeeV1RevenueShareRangeSchema
>

export const GoogleCloudApigeeV1RatePlanSchema = Type.Object(
  {
    apiproduct: Type.Optional(
      Type.String({
        description: 'Name of the API product that the rate plan is associated with.',
      }),
    ),
    billingPeriod: Type.Optional(
      Type.Union(
        [
          Type.Literal('BILLING_PERIOD_UNSPECIFIED'),
          Type.Literal('WEEKLY'),
          Type.Literal('MONTHLY'),
        ],
        { description: 'Frequency at which the customer will be billed.' },
      ),
    ),
    consumptionPricingRates: Type.Optional(
      Type.Array(GoogleCloudApigeeV1RateRangeSchema, {
        description:
          'API call volume ranges and the fees charged when the total number of API calls is within a given range. The method used to calculate the final fee depends on the selected pricing model. For example, if the pricing model is `STAIRSTEP` and the ranges are defined as follows: ``` { "start": 1, "end": 100, "fee": 75 }, { "start": 101, "end": 200, "fee": 100 }, } ``` Then the following fees would be charged based on the total number of API calls (assuming the currency selected is `USD`): * 1 call costs $75 * 50 calls cost $75 * 150 calls cost $100 The number of API calls cannot exceed 200.',
      }),
    ),
    consumptionPricingType: Type.Optional(
      Type.Union(
        [
          Type.Literal('CONSUMPTION_PRICING_TYPE_UNSPECIFIED'),
          Type.Literal('FIXED_PER_UNIT'),
          Type.Literal('BANDED'),
          Type.Literal('TIERED'),
          Type.Literal('STAIRSTEP'),
        ],
        { description: 'Pricing model used for consumption-based charges.' },
      ),
    ),
    createdAt: Type.Optional(
      Type.String({
        description:
          'Output only. Time that the rate plan was created in milliseconds since epoch.',
        readOnly: true,
      }),
    ),
    currencyCode: Type.Optional(
      Type.String({
        description:
          'Currency to be used for billing. Consists of a three-letter code as defined by the [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) standard.',
      }),
    ),
    description: Type.Optional(Type.String({ description: 'Description of the rate plan.' })),
    displayName: Type.Optional(Type.String({ description: 'Display name of the rate plan.' })),
    endTime: Type.Optional(
      Type.String({
        description:
          'Time when the rate plan will expire in milliseconds since epoch. Set to 0 or `null` to indicate that the rate plan should never expire.',
      }),
    ),
    fixedFeeFrequency: Type.Optional(
      Type.Integer({ description: 'Frequency at which the fixed fee is charged.' }),
    ),
    fixedRecurringFee: Type.Optional(GoogleTypeMoneySchema),
    lastModifiedAt: Type.Optional(
      Type.String({
        description:
          'Output only. Time the rate plan was last modified in milliseconds since epoch.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Output only. Name of the rate plan.', readOnly: true }),
    ),
    paymentFundingModel: Type.Optional(
      Type.Union(
        [
          Type.Literal('PAYMENT_FUNDING_MODEL_UNSPECIFIED'),
          Type.Literal('PREPAID'),
          Type.Literal('POSTPAID'),
        ],
        {
          description:
            'DEPRECATED: This field is no longer supported and will eventually be removed when Apigee Hybrid 1.5/1.6 is no longer supported. Instead, use the `billingType` field inside `DeveloperMonetizationConfig` resource. Flag that specifies the billing account type, prepaid or postpaid.',
        },
      ),
    ),
    revenueShareRates: Type.Optional(
      Type.Array(GoogleCloudApigeeV1RevenueShareRangeSchema, {
        description: 'Details of the revenue sharing model.',
      }),
    ),
    revenueShareType: Type.Optional(
      Type.Union(
        [
          Type.Literal('REVENUE_SHARE_TYPE_UNSPECIFIED'),
          Type.Literal('FIXED'),
          Type.Literal('VOLUME_BANDED'),
        ],
        { description: 'Method used to calculate the revenue that is shared with developers.' },
      ),
    ),
    setupFee: Type.Optional(GoogleTypeMoneySchema),
    startTime: Type.Optional(
      Type.String({
        description: 'Time when the rate plan becomes active in milliseconds since epoch.',
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [Type.Literal('STATE_UNSPECIFIED'), Type.Literal('DRAFT'), Type.Literal('PUBLISHED')],
        { description: 'Current state of the rate plan (draft or published).' },
      ),
    ),
  },
  { ref: 'GoogleCloudApigeeV1RatePlan', description: 'Rate plan details.' },
)

export type GoogleCloudApigeeV1RatePlan = Static<typeof GoogleCloudApigeeV1RatePlanSchema>

export const GoogleCloudApigeeV1ListRatePlansResponseSchema = Type.Object(
  {
    nextStartKey: Type.Optional(
      Type.String({
        description:
          'Value that can be sent as `startKey` to retrieve the next page of content. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    ratePlans: Type.Optional(
      Type.Array(GoogleCloudApigeeV1RatePlanSchema, {
        description: 'List of rate plans in an organization.',
      }),
    ),
  },
  { ref: 'GoogleCloudApigeeV1ListRatePlansResponse', description: 'Response for ListRatePlans.' },
)

export type GoogleCloudApigeeV1ListRatePlansResponse = Static<
  typeof GoogleCloudApigeeV1ListRatePlansResponseSchema
>

export const GoogleCloudApigeeV1SecurityIncidentSchema = Type.Object(
  {
    detectionTypes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Output only. Detection types which are part of the incident. Examples: Flooder, OAuth Abuser, Static Content Scraper, Anomaly Detection.',
        readOnly: true,
      }),
    ),
    displayName: Type.Optional(
      Type.String({ description: 'Display name of the security incident.' }),
    ),
    firstDetectedTime: Type.Optional(
      Type.String({
        description:
          'Output only. The time when events associated with the incident were first detected.',
        readOnly: true,
      }),
    ),
    lastDetectedTime: Type.Optional(
      Type.String({
        description:
          'Output only. The time when events associated with the incident were last detected.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Immutable. Name of the security incident resource. Format: organizations/{org}/environments/{environment}/securityIncidents/{incident} Example: organizations/apigee-org/environments/dev/securityIncidents/1234-5678-9101-1111',
      }),
    ),
    riskLevel: Type.Optional(
      Type.Union(
        [
          Type.Literal('RISK_LEVEL_UNSPECIFIED'),
          Type.Literal('LOW'),
          Type.Literal('MODERATE'),
          Type.Literal('SEVERE'),
        ],
        { description: 'Output only. Risk level of the incident.', readOnly: true },
      ),
    ),
    trafficCount: Type.Optional(
      Type.String({ description: 'Total traffic detected as part of the incident.' }),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1SecurityIncident',
    description: 'Represents an SecurityIncident resource.',
  },
)

export type GoogleCloudApigeeV1SecurityIncident = Static<
  typeof GoogleCloudApigeeV1SecurityIncidentSchema
>

export const GoogleCloudApigeeV1ListSecurityIncidentsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token that can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    securityIncidents: Type.Optional(
      Type.Array(GoogleCloudApigeeV1SecurityIncidentSchema, {
        description: 'List of security incidents in the organization',
      }),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1ListSecurityIncidentsResponse',
    description: 'Response for ListSecurityIncidents.',
  },
)

export type GoogleCloudApigeeV1ListSecurityIncidentsResponse = Static<
  typeof GoogleCloudApigeeV1ListSecurityIncidentsResponseSchema
>

export const GoogleCloudApigeeV1SecurityProfileEnvironmentSchema = Type.Object(
  {
    attachTime: Type.Optional(
      Type.String({
        description: 'Output only. Time at which environment was attached to the security profile.',
        readOnly: true,
      }),
    ),
    environment: Type.Optional(
      Type.String({ description: 'Output only. Name of the environment.', readOnly: true }),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1SecurityProfileEnvironment',
    description:
      'Environment information of attached environments. Scoring an environment is enabled only if it is attached to a security profile.',
  },
)

export type GoogleCloudApigeeV1SecurityProfileEnvironment = Static<
  typeof GoogleCloudApigeeV1SecurityProfileEnvironmentSchema
>

export const GoogleCloudApigeeV1SecurityProfileScoringConfigSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ description: 'Description of the config.' })),
    scorePath: Type.Optional(
      Type.String({ description: 'Path of the component config used for scoring.' }),
    ),
    title: Type.Optional(Type.String({ description: 'Title of the config.' })),
  },
  {
    ref: 'GoogleCloudApigeeV1SecurityProfileScoringConfig',
    description: 'Security configurations to manage scoring.',
  },
)

export type GoogleCloudApigeeV1SecurityProfileScoringConfig = Static<
  typeof GoogleCloudApigeeV1SecurityProfileScoringConfigSchema
>

export const GoogleCloudApigeeV1SecurityProfileSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({ description: 'Display name of the security profile.' }),
    ),
    environments: Type.Optional(
      Type.Array(GoogleCloudApigeeV1SecurityProfileEnvironmentSchema, {
        description: 'List of environments attached to security profile.',
      }),
    ),
    maxScore: Type.Optional(
      Type.Integer({
        description: 'Output only. Maximum security score that can be generated by this profile.',
        readOnly: true,
      }),
    ),
    minScore: Type.Optional(
      Type.Integer({
        description: 'Output only. Minimum security score that can be generated by this profile.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Immutable. Name of the security profile resource. Format: organizations/{org}/securityProfiles/{profile}',
      }),
    ),
    revisionCreateTime: Type.Optional(
      Type.String({
        description: 'Output only. The time when revision was created.',
        readOnly: true,
      }),
    ),
    revisionId: Type.Optional(
      Type.String({
        description: 'Output only. Revision ID of the security profile.',
        readOnly: true,
      }),
    ),
    revisionPublishTime: Type.Optional(
      Type.String({
        description:
          'Output only. The time when revision was published. Once published, the security profile revision cannot be updated further and can be attached to environments.',
        readOnly: true,
      }),
    ),
    revisionUpdateTime: Type.Optional(
      Type.String({
        description: 'Output only. The time when revision was updated.',
        readOnly: true,
      }),
    ),
    scoringConfigs: Type.Optional(
      Type.Array(GoogleCloudApigeeV1SecurityProfileScoringConfigSchema, {
        description: 'List of profile scoring configs in this revision.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1SecurityProfile',
    description: 'Represents a SecurityProfile resource.',
  },
)

export type GoogleCloudApigeeV1SecurityProfile = Static<
  typeof GoogleCloudApigeeV1SecurityProfileSchema
>

export const GoogleCloudApigeeV1ListSecurityProfileRevisionsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token that can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    securityProfiles: Type.Optional(
      Type.Array(GoogleCloudApigeeV1SecurityProfileSchema, {
        description:
          'List of security profile revisions. The revisions may be attached or unattached to any environment.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1ListSecurityProfileRevisionsResponse',
    description: 'Response for ListSecurityProfileRevisions.',
  },
)

export type GoogleCloudApigeeV1ListSecurityProfileRevisionsResponse = Static<
  typeof GoogleCloudApigeeV1ListSecurityProfileRevisionsResponseSchema
>

export const GoogleCloudApigeeV1ListSecurityProfilesResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token that can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    securityProfiles: Type.Optional(
      Type.Array(GoogleCloudApigeeV1SecurityProfileSchema, {
        description:
          'List of security profiles in the organization. The profiles may be attached or unattached to any environment. This will return latest revision of each profile.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1ListSecurityProfilesResponse',
    description: 'Response for ListSecurityProfiles.',
  },
)

export type GoogleCloudApigeeV1ListSecurityProfilesResponse = Static<
  typeof GoogleCloudApigeeV1ListSecurityProfilesResponseSchema
>

export const GoogleCloudApigeeV1SecurityReportMetadataSchema = Type.Object(
  {
    dimensions: Type.Optional(
      Type.Array(Type.String(), { description: 'Dimensions of the SecurityReport.' }),
    ),
    endTimestamp: Type.Optional(Type.String({ description: 'End timestamp of the query range.' })),
    metrics: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Metrics of the SecurityReport. Example: ["name:bot_count,func:sum,alias:sum_bot_count"]',
      }),
    ),
    mimeType: Type.Optional(Type.String({ description: 'MIME type / Output format.' })),
    startTimestamp: Type.Optional(
      Type.String({ description: 'Start timestamp of the query range.' }),
    ),
    timeUnit: Type.Optional(
      Type.String({ description: 'Query GroupBy time unit. Example: "seconds", "minute", "hour"' }),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1SecurityReportMetadata',
    description: 'Metadata for the security report.',
  },
)

export type GoogleCloudApigeeV1SecurityReportMetadata = Static<
  typeof GoogleCloudApigeeV1SecurityReportMetadataSchema
>

export const GoogleCloudApigeeV1SecurityReportResultMetadataSchema = Type.Object(
  {
    expires: Type.Optional(
      Type.String({
        description:
          'Output only. Expire_time is set to 7 days after report creation. Query result will be unaccessable after this time. Example: "2021-05-04T13:38:52-07:00"',
        readOnly: true,
      }),
    ),
    self: Type.Optional(
      Type.String({
        description:
          'Self link of the query results. Example: `/organizations/myorg/environments/myenv/securityReports/9cfc0d85-0f30-46d6-ae6f-318d0cb961bd/result` or following format if query is running at host level: `/organizations/myorg/hostSecurityReports/9cfc0d85-0f30-46d6-ae6f-318d0cb961bd/result`',
      }),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1SecurityReportResultMetadata',
    description: 'Contains informations about the security report results.',
  },
)

export type GoogleCloudApigeeV1SecurityReportResultMetadata = Static<
  typeof GoogleCloudApigeeV1SecurityReportResultMetadataSchema
>

export const GoogleCloudApigeeV1SecurityReportSchema = Type.Object(
  {
    created: Type.Optional(Type.String({ description: 'Creation time of the query.' })),
    displayName: Type.Optional(Type.String({ description: 'Display Name specified by the user.' })),
    envgroupHostname: Type.Optional(
      Type.String({
        description: 'Hostname is available only when query is executed at host level.',
      }),
    ),
    error: Type.Optional(Type.String({ description: 'Error is set when query fails.' })),
    executionTime: Type.Optional(
      Type.String({ description: 'ExecutionTime is available only after the query is completed.' }),
    ),
    queryParams: Type.Optional(GoogleCloudApigeeV1SecurityReportMetadataSchema),
    reportDefinitionId: Type.Optional(Type.String({ description: 'Report Definition ID.' })),
    result: Type.Optional(GoogleCloudApigeeV1SecurityReportResultMetadataSchema),
    resultFileSize: Type.Optional(
      Type.String({
        description: 'ResultFileSize is available only after the query is completed.',
      }),
    ),
    resultRows: Type.Optional(
      Type.String({ description: 'ResultRows is available only after the query is completed.' }),
    ),
    self: Type.Optional(
      Type.String({
        description:
          'Self link of the query. Example: `/organizations/myorg/environments/myenv/securityReports/9cfc0d85-0f30-46d6-ae6f-318d0cb961bd` or following format if query is running at host level: `/organizations/myorg/hostSecurityReports/9cfc0d85-0f30-46d6-ae6f-318d0cb961bd`',
      }),
    ),
    state: Type.Optional(
      Type.String({
        description:
          'Query state could be "enqueued", "running", "completed", "expired" and "failed".',
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: 'Output only. Last updated timestamp for the query.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1SecurityReport',
    description: 'SecurityReport saves all the information about the created security report.',
  },
)

export type GoogleCloudApigeeV1SecurityReport = Static<
  typeof GoogleCloudApigeeV1SecurityReportSchema
>

export const GoogleCloudApigeeV1ListSecurityReportsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'If the number of security reports exceeded the page size requested, the token can be used to fetch the next page in a subsequent call. If the response is the last page and there are no more reports to return this field is left empty.',
      }),
    ),
    securityReports: Type.Optional(
      Type.Array(GoogleCloudApigeeV1SecurityReportSchema, {
        description: 'The security reports belong to requested resource name.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1ListSecurityReportsResponse',
    description: 'The response for SecurityReports.',
  },
)

export type GoogleCloudApigeeV1ListSecurityReportsResponse = Static<
  typeof GoogleCloudApigeeV1ListSecurityReportsResponseSchema
>

export const GoogleCloudApigeeV1SharedFlowSchema = Type.Object(
  {
    latestRevisionId: Type.Optional(
      Type.String({
        description: 'The id of the most recently created revision for this shared flow.',
      }),
    ),
    metaData: Type.Optional(GoogleCloudApigeeV1EntityMetadataSchema),
    name: Type.Optional(Type.String({ description: 'The ID of the shared flow.' })),
    revision: Type.Optional(
      Type.Array(Type.String(), { description: 'A list of revisions of this shared flow.' }),
    ),
  },
  { ref: 'GoogleCloudApigeeV1SharedFlow', description: 'The metadata describing a shared flow' },
)

export type GoogleCloudApigeeV1SharedFlow = Static<typeof GoogleCloudApigeeV1SharedFlowSchema>

export const GoogleCloudApigeeV1ListSharedFlowsResponseSchema = Type.Object(
  { sharedFlows: Type.Optional(Type.Array(GoogleCloudApigeeV1SharedFlowSchema)) },
  {
    ref: 'GoogleCloudApigeeV1ListSharedFlowsResponse',
    description:
      'To change this message, in the same CL add a change log in go/changing-api-proto-breaks-ui',
  },
)

export type GoogleCloudApigeeV1ListSharedFlowsResponse = Static<
  typeof GoogleCloudApigeeV1ListSharedFlowsResponseSchema
>

export const GoogleCloudApigeeV1TraceSamplingConfigSchema = Type.Object(
  {
    sampler: Type.Optional(
      Type.Union(
        [Type.Literal('SAMPLER_UNSPECIFIED'), Type.Literal('OFF'), Type.Literal('PROBABILITY')],
        { description: 'Sampler of distributed tracing. OFF is the default value.' },
      ),
    ),
    samplingRate: Type.Optional(
      Type.Number({
        description:
          'Field sampling rate. This value is only applicable when using the PROBABILITY sampler. The supported values are > 0 and <= 0.5.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1TraceSamplingConfig',
    description:
      'TraceSamplingConfig represents the detail settings of distributed tracing. Only the fields that are defined in the distributed trace configuration can be overridden using the distribute trace configuration override APIs.',
  },
)

export type GoogleCloudApigeeV1TraceSamplingConfig = Static<
  typeof GoogleCloudApigeeV1TraceSamplingConfigSchema
>

export const GoogleCloudApigeeV1TraceConfigOverrideSchema = Type.Object(
  {
    apiProxy: Type.Optional(
      Type.String({
        description: 'ID of the API proxy that will have its trace configuration overridden.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'ID of the trace configuration override specified as a system-generated UUID.',
      }),
    ),
    samplingConfig: Type.Optional(GoogleCloudApigeeV1TraceSamplingConfigSchema),
  },
  {
    ref: 'GoogleCloudApigeeV1TraceConfigOverride',
    description: 'A representation of a configuration override.',
  },
)

export type GoogleCloudApigeeV1TraceConfigOverride = Static<
  typeof GoogleCloudApigeeV1TraceConfigOverrideSchema
>

export const GoogleCloudApigeeV1ListTraceConfigOverridesResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token value that can be passed as `page_token` to retrieve the next page of content.',
      }),
    ),
    traceConfigOverrides: Type.Optional(
      Type.Array(GoogleCloudApigeeV1TraceConfigOverrideSchema, {
        description: 'List all trace configuration overrides in an environment.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1ListTraceConfigOverridesResponse',
    description: 'Response for ListTraceConfigOverrides.',
  },
)

export type GoogleCloudApigeeV1ListTraceConfigOverridesResponse = Static<
  typeof GoogleCloudApigeeV1ListTraceConfigOverridesResponseSchema
>

export const GoogleCloudApigeeV1MetadataSchema = Type.Object(
  {
    errors: Type.Optional(
      Type.Array(Type.String(), { description: 'List of error messages as strings.' }),
    ),
    notices: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of additional information such as data source, if result was truncated. For example: ``` "notices": [ "Source:Postgres", "PG Host:uappg0rw.e2e.apigeeks.net", "query served by:4b64601e-40de-4eb1-bfb9-eeee7ac929ed", "Table used: edge.api.uapgroup2.agg_api" ]```',
      }),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1Metadata',
    description: 'Encapsulates additional information about query execution.',
  },
)

export type GoogleCloudApigeeV1Metadata = Static<typeof GoogleCloudApigeeV1MetadataSchema>

export const GoogleCloudApigeeV1MetricAggregationSchema = Type.Object(
  {
    aggregation: Type.Optional(
      Type.Union(
        [
          Type.Literal('AGGREGATION_FUNCTION_UNSPECIFIED'),
          Type.Literal('AVG'),
          Type.Literal('SUM'),
          Type.Literal('MIN'),
          Type.Literal('MAX'),
          Type.Literal('COUNT_DISTINCT'),
        ],
        { description: 'Aggregation function associated with the metric.' },
      ),
    ),
    name: Type.Optional(Type.String({ description: 'Name of the metric' })),
    order: Type.Optional(
      Type.Union(
        [Type.Literal('ORDER_UNSPECIFIED'), Type.Literal('ASCENDING'), Type.Literal('DESCENDING')],
        {
          description:
            'Ordering for this aggregation in the result. For time series this is ignored since the ordering of points depends only on the timestamp, not the values.',
        },
      ),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1MetricAggregation',
    description: 'The optionally aggregated metric to query with its ordering.',
  },
)

export type GoogleCloudApigeeV1MetricAggregation = Static<
  typeof GoogleCloudApigeeV1MetricAggregationSchema
>

export const GoogleCloudApigeeV1OperationMetadataProgressSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: "Description of the operation's progress." }),
    ),
    details: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description: 'The additional details of the progress.',
      }),
    ),
    percentDone: Type.Optional(
      Type.Integer({ description: 'The percentage of the operation progress.' }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('NOT_STARTED'),
          Type.Literal('IN_PROGRESS'),
          Type.Literal('FINISHED'),
        ],
        { description: 'State of the operation.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1OperationMetadataProgress',
    description: 'Information about operation progress.',
  },
)

export type GoogleCloudApigeeV1OperationMetadataProgress = Static<
  typeof GoogleCloudApigeeV1OperationMetadataProgressSchema
>

export const GoogleCloudApigeeV1OperationMetadataSchema = Type.Object(
  {
    operationType: Type.Optional(
      Type.Union([
        Type.Literal('OPERATION_TYPE_UNSPECIFIED'),
        Type.Literal('INSERT'),
        Type.Literal('DELETE'),
        Type.Literal('UPDATE'),
      ]),
    ),
    progress: Type.Optional(GoogleCloudApigeeV1OperationMetadataProgressSchema),
    state: Type.Optional(
      Type.Union([
        Type.Literal('STATE_UNSPECIFIED'),
        Type.Literal('NOT_STARTED'),
        Type.Literal('IN_PROGRESS'),
        Type.Literal('FINISHED'),
      ]),
    ),
    targetResourceName: Type.Optional(
      Type.String({ description: 'Name of the resource for which the operation is operating on.' }),
    ),
    warnings: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Warnings encountered while executing the operation.',
      }),
    ),
  },
  { ref: 'GoogleCloudApigeeV1OperationMetadata', description: 'Metadata describing an Operation.' },
)

export type GoogleCloudApigeeV1OperationMetadata = Static<
  typeof GoogleCloudApigeeV1OperationMetadataSchema
>

export const GoogleCloudApigeeV1OptimizedStatsNodeSchema = Type.Object(
  { data: Type.Optional(Type.Array(Type.Any())) },
  {
    ref: 'GoogleCloudApigeeV1OptimizedStatsNode',
    description:
      'Encapsulates a data node as represented below: ``` { "identifier": { "names": [ "apiproxy" ], "values": [ "sirjee" ] }, "metric": [ { "env": "prod", "name": "sum(message_count)", "values": [ 36.0 ] } ] }``` or ``` { "env": "prod", "name": "sum(message_count)", "values": [ 36.0 ] }``` Depending on whether a dimension is present in the query or not the data node type can be a simple metric value or dimension identifier with list of metrics.',
  },
)

export type GoogleCloudApigeeV1OptimizedStatsNode = Static<
  typeof GoogleCloudApigeeV1OptimizedStatsNodeSchema
>

export const GoogleCloudApigeeV1OptimizedStatsResponseSchema = Type.Object(
  {
    TimeUnit: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of time unit values. Time unit refers to an epoch timestamp value.',
      }),
    ),
    metaData: Type.Optional(GoogleCloudApigeeV1MetadataSchema),
    resultTruncated: Type.Optional(
      Type.Boolean({
        description:
          'Boolean flag that indicates whether the results were truncated based on the limit parameter.',
      }),
    ),
    stats: Type.Optional(GoogleCloudApigeeV1OptimizedStatsNodeSchema),
  },
  {
    ref: 'GoogleCloudApigeeV1OptimizedStatsResponse',
    description: 'Encapsulates a response format for JavaScript Optimized Scenario.',
  },
)

export type GoogleCloudApigeeV1OptimizedStatsResponse = Static<
  typeof GoogleCloudApigeeV1OptimizedStatsResponseSchema
>

export const GoogleCloudApigeeV1OptimizedStatsSchema = Type.Object(
  { Response: Type.Optional(GoogleCloudApigeeV1OptimizedStatsResponseSchema) },
  { ref: 'GoogleCloudApigeeV1OptimizedStats' },
)

export type GoogleCloudApigeeV1OptimizedStats = Static<
  typeof GoogleCloudApigeeV1OptimizedStatsSchema
>

export const GoogleCloudApigeeV1OrganizationSchema = Type.Object(
  {
    addonsConfig: Type.Optional(GoogleCloudApigeeV1AddonsConfigSchema),
    analyticsRegion: Type.Optional(
      Type.String({
        description:
          'Required. DEPRECATED: This field will be deprecated once Apigee supports DRZ. Primary Google Cloud region for analytics data storage. For valid values, see [Create an Apigee organization](https://cloud.google.com/apigee/docs/api-platform/get-started/create-org).',
      }),
    ),
    apiConsumerDataEncryptionKeyName: Type.Optional(
      Type.String({
        description:
          'Cloud KMS key name used for encrypting API consumer data. Required for US/EU regions when [BillingType](#BillingType) is `SUBSCRIPTION`. When [BillingType](#BillingType) is `EVALUATION` or the region is not US/EU, a Google-Managed encryption key will be used. Format: `projects/*/locations/*/keyRings/*/cryptoKeys/*`',
      }),
    ),
    apiConsumerDataLocation: Type.Optional(
      Type.String({
        description:
          'This field is needed only for customers with control plane in US or EU. Apigee stores some control plane data only in single region. This field determines which single region Apigee should use. For example: "us-west1" when control plane is in US or "europe-west2" when control plane is in EU.',
      }),
    ),
    apigeeProjectId: Type.Optional(
      Type.String({
        description:
          'Output only. Apigee Project ID associated with the organization. Use this project to allowlist Apigee in the Service Attachment when using private service connect with Apigee.',
        readOnly: true,
      }),
    ),
    attributes: Type.Optional(Type.Array(Type.String(), { description: 'Not used by Apigee.' })),
    authorizedNetwork: Type.Optional(
      Type.String({
        description:
          'Compute Engine network used for Service Networking to be peered with Apigee runtime instances. See [Getting started with the Service Networking API](https://cloud.google.com/service-infrastructure/docs/service-networking/getting-started). Valid only when [RuntimeType](#RuntimeType) is set to `CLOUD`. The value must be set before the creation of a runtime instance and can be updated only when there are no runtime instances. For example: `default`. Apigee also supports shared VPC (that is, the host network project is not the same as the one that is peering with Apigee). See [Shared VPC overview](https://cloud.google.com/vpc/docs/shared-vpc). To use a shared VPC network, use the following format: `projects/{host-project-id}/{region}/networks/{network-name}`. For example: `projects/my-sharedvpc-host/global/networks/mynetwork` **Note:** Not supported for Apigee hybrid.',
      }),
    ),
    billingType: Type.Optional(
      Type.Union(
        [
          Type.Literal('BILLING_TYPE_UNSPECIFIED'),
          Type.Literal('SUBSCRIPTION'),
          Type.Literal('EVALUATION'),
          Type.Literal('PAYG'),
        ],
        {
          description:
            'Billing type of the Apigee organization. See [Apigee pricing](https://cloud.google.com/apigee/pricing).',
        },
      ),
    ),
    caCertificate: Type.Optional(
      Type.String({
        description:
          'Output only. Base64-encoded public certificate for the root CA of the Apigee organization. Valid only when [RuntimeType](#RuntimeType) is `CLOUD`.',
        readOnly: true,
      }),
    ),
    controlPlaneEncryptionKeyName: Type.Optional(
      Type.String({
        description:
          'Cloud KMS key name used for encrypting control plane data that is stored in a multi region. Required when [BillingType](#BillingType) is `SUBSCRIPTION`. When [BillingType](#BillingType) is `EVALUATION`, a Google-Managed encryption key will be used. Format: `projects/*/locations/*/keyRings/*/cryptoKeys/*`',
      }),
    ),
    createdAt: Type.Optional(
      Type.String({
        description:
          'Output only. Time that the Apigee organization was created in milliseconds since epoch.',
        readOnly: true,
      }),
    ),
    customerName: Type.Optional(Type.String({ description: 'Not used by Apigee.' })),
    description: Type.Optional(
      Type.String({ description: 'Description of the Apigee organization.' }),
    ),
    displayName: Type.Optional(
      Type.String({
        description:
          'Display name for the Apigee organization. Unused, but reserved for future use.',
      }),
    ),
    environments: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Output only. List of environments in the Apigee organization.',
        readOnly: true,
      }),
    ),
    expiresAt: Type.Optional(
      Type.String({
        description: 'Output only. Time that the Apigee organization is scheduled for deletion.',
        readOnly: true,
      }),
    ),
    lastModifiedAt: Type.Optional(
      Type.String({
        description:
          'Output only. Time that the Apigee organization was last modified in milliseconds since epoch.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Output only. Name of the Apigee organization.', readOnly: true }),
    ),
    portalDisabled: Type.Optional(
      Type.Boolean({ description: 'Configuration for the Portals settings.' }),
    ),
    projectId: Type.Optional(
      Type.String({
        description: 'Output only. Project ID associated with the Apigee organization.',
        readOnly: true,
      }),
    ),
    properties: Type.Optional(GoogleCloudApigeeV1PropertiesSchema),
    runtimeDatabaseEncryptionKeyName: Type.Optional(
      Type.String({
        description:
          'Cloud KMS key name used for encrypting the data that is stored and replicated across runtime instances. Update is not allowed after the organization is created. Required when [RuntimeType](#RuntimeType) is `CLOUD`. If not specified when [RuntimeType](#RuntimeType) is `TRIAL`, a Google-Managed encryption key will be used. For example: "projects/foo/locations/us/keyRings/bar/cryptoKeys/baz". **Note:** Not supported for Apigee hybrid.',
      }),
    ),
    runtimeType: Type.Optional(
      Type.Union(
        [Type.Literal('RUNTIME_TYPE_UNSPECIFIED'), Type.Literal('CLOUD'), Type.Literal('HYBRID')],
        {
          description:
            'Required. Runtime type of the Apigee organization based on the Apigee subscription purchased.',
        },
      ),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('CREATING'),
          Type.Literal('ACTIVE'),
          Type.Literal('DELETING'),
          Type.Literal('UPDATING'),
        ],
        {
          description:
            'Output only. State of the organization. Values other than ACTIVE means the resource is not ready to use.',
          readOnly: true,
        },
      ),
    ),
    subscriptionType: Type.Optional(
      Type.Union(
        [
          Type.Literal('SUBSCRIPTION_TYPE_UNSPECIFIED'),
          Type.Literal('PAID'),
          Type.Literal('TRIAL'),
        ],
        {
          description:
            'Output only. DEPRECATED: This will eventually be replaced by BillingType. Subscription type of the Apigee organization. Valid values include trial (free, limited, and for evaluation purposes only) or paid (full subscription has been purchased). See [Apigee pricing](https://cloud.google.com/apigee/pricing/).',
          readOnly: true,
        },
      ),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('TYPE_UNSPECIFIED'),
          Type.Literal('TYPE_TRIAL'),
          Type.Literal('TYPE_PAID'),
          Type.Literal('TYPE_INTERNAL'),
        ],
        { description: 'Not used by Apigee.' },
      ),
    ),
  },
  { ref: 'GoogleCloudApigeeV1Organization' },
)

export type GoogleCloudApigeeV1Organization = Static<typeof GoogleCloudApigeeV1OrganizationSchema>

export const GoogleCloudApigeeV1ProvisionOrganizationRequestSchema = Type.Object(
  {
    analyticsRegion: Type.Optional(
      Type.String({
        description:
          'Primary Cloud Platform region for analytics data storage. For valid values, see [Create an organization](https://cloud.google.com/apigee/docs/hybrid/latest/precog-provision). Defaults to `us-west1`.',
      }),
    ),
    authorizedNetwork: Type.Optional(
      Type.String({
        description:
          'Compute Engine network used for Service Networking to be peered with Apigee runtime instances. See [Getting started with the Service Networking API](https://cloud.google.com/service-infrastructure/docs/service-networking/getting-started). Apigee also supports shared VPC (that is, the host network project is not the same as the one that is peering with Apigee). See [Shared VPC overview](https://cloud.google.com/vpc/docs/shared-vpc). To use a shared VPC network, use the following format: `projects/{host-project-id}/{region}/networks/{network-name}`. For example: `projects/my-sharedvpc-host/global/networks/mynetwork`',
      }),
    ),
    runtimeLocation: Type.Optional(
      Type.String({
        description:
          'Cloud Platform location for the runtime instance. Defaults to zone `us-west1-a`. If a region is provided, `EVAL` organizations will use the region for automatically selecting a zone for the runtime instance.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1ProvisionOrganizationRequest',
    description: 'Request for ProvisionOrganization.',
  },
)

export type GoogleCloudApigeeV1ProvisionOrganizationRequest = Static<
  typeof GoogleCloudApigeeV1ProvisionOrganizationRequestSchema
>

export const GoogleCloudApigeeV1QueryMetricSchema = Type.Object(
  {
    alias: Type.Optional(
      Type.String({
        description:
          'Alias for the metric. Alias will be used to replace metric name in query results.',
      }),
    ),
    function: Type.Optional(
      Type.String({ description: 'Aggregation function: avg, min, max, or sum.' }),
    ),
    name: Type.Optional(Type.String({ description: 'Required. Metric name.' })),
    operator: Type.Optional(Type.String({ description: 'One of `+`, `-`, `/`, `%`, `*`.' })),
    value: Type.Optional(
      Type.String({ description: 'Operand value should be provided when operator is set.' }),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1QueryMetric',
    description:
      'More info about Metric: https://docs.apigee.com/api-platform/analytics/analytics-reference#metrics',
  },
)

export type GoogleCloudApigeeV1QueryMetric = Static<typeof GoogleCloudApigeeV1QueryMetricSchema>

export const GoogleCloudApigeeV1QuerySchema = Type.Object(
  {
    csvDelimiter: Type.Optional(
      Type.String({
        description:
          'Delimiter used in the CSV file, if `outputFormat` is set to `csv`. Defaults to the `,` (comma) character. Supported delimiter characters include comma (`,`), pipe (`|`), and tab (`\\t`).',
      }),
    ),
    dimensions: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of dimensions. https://docs.apigee.com/api-platform/analytics/analytics-reference#dimensions',
      }),
    ),
    envgroupHostname: Type.Optional(
      Type.String({
        description:
          'Hostname needs to be specified if query intends to run at host level. This field is only allowed when query is submitted by CreateHostAsyncQuery where analytics data will be grouped by organization and hostname.',
      }),
    ),
    filter: Type.Optional(
      Type.String({
        description:
          'Boolean expression that can be used to filter data. Filter expressions can be combined using AND/OR terms and should be fully parenthesized to avoid ambiguity. See Analytics metrics, dimensions, and filters reference https://docs.apigee.com/api-platform/analytics/analytics-reference for more information on the fields available to filter on. For more information on the tokens that you use to build filter expressions, see Filter expression syntax. https://docs.apigee.com/api-platform/analytics/asynch-reports-api#filter-expression-syntax',
      }),
    ),
    groupByTimeUnit: Type.Optional(
      Type.String({
        description:
          'Time unit used to group the result set. Valid values include: second, minute, hour, day, week, or month. If a query includes groupByTimeUnit, then the result is an aggregation based on the specified time unit and the resultant timestamp does not include milliseconds precision. If a query omits groupByTimeUnit, then the resultant timestamp includes milliseconds precision.',
      }),
    ),
    limit: Type.Optional(
      Type.Integer({ description: 'Maximum number of rows that can be returned in the result.' }),
    ),
    metrics: Type.Optional(
      Type.Array(GoogleCloudApigeeV1QueryMetricSchema, { description: 'A list of Metrics.' }),
    ),
    name: Type.Optional(Type.String({ description: 'Asynchronous Query Name.' })),
    outputFormat: Type.Optional(
      Type.String({
        description:
          'Valid values include: `csv` or `json`. Defaults to `json`. Note: Configure the delimiter for CSV output using the csvDelimiter property.',
      }),
    ),
    reportDefinitionId: Type.Optional(Type.String({ description: 'Asynchronous Report ID.' })),
    timeRange: Type.Optional(
      Type.Any({
        description:
          'Required. Time range for the query. Can use the following predefined strings to specify the time range: `last60minutes` `last24hours` `last7days` Or, specify the timeRange as a structure describing start and end timestamps in the ISO format: yyyy-mm-ddThh:mm:ssZ. Example: "timeRange": { "start": "2018-07-29T00:13:00Z", "end": "2018-08-01T00:18:00Z" }',
      }),
    ),
  },
  { ref: 'GoogleCloudApigeeV1Query' },
)

export type GoogleCloudApigeeV1Query = Static<typeof GoogleCloudApigeeV1QuerySchema>

export const GoogleCloudApigeeV1QueryTabularStatsRequestSchema = Type.Object(
  {
    dimensions: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Required. List of dimension names to group the aggregations by.',
      }),
    ),
    filter: Type.Optional(
      Type.String({
        description:
          "Filter further on specific dimension values. Follows the same grammar as custom report's filter expressions. Example, apiproxy eq 'foobar'. https://cloud.google.com/apigee/docs/api-platform/analytics/analytics-reference#filters",
      }),
    ),
    metrics: Type.Optional(
      Type.Array(GoogleCloudApigeeV1MetricAggregationSchema, {
        description: 'Required. List of metrics and their aggregations.',
      }),
    ),
    pageSize: Type.Optional(
      Type.Integer({ description: 'Page size represents the number of rows.' }),
    ),
    pageToken: Type.Optional(Type.String({ description: 'Identifies a sequence of rows.' })),
    timeRange: Type.Optional(GoogleTypeIntervalSchema),
  },
  {
    ref: 'GoogleCloudApigeeV1QueryTabularStatsRequest',
    description:
      'Request payload representing the query to be run for fetching security statistics as rows.',
  },
)

export type GoogleCloudApigeeV1QueryTabularStatsRequest = Static<
  typeof GoogleCloudApigeeV1QueryTabularStatsRequestSchema
>

export const GoogleCloudApigeeV1QueryTabularStatsResponseSchema = Type.Object(
  {
    columns: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Column names corresponding to the same order as the inner values in the stats field.',
      }),
    ),
    nextPageToken: Type.Optional(Type.String({ description: 'Next page token.' })),
    values: Type.Optional(
      Type.Array(Type.Array(Type.Any()), {
        description: 'Resultant rows from the executed query.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1QueryTabularStatsResponse',
    description:
      'Encapsulates two kinds of stats that are results of the dimensions and aggregations requested. - Tabular rows. - Time series data. Example of tabular rows, Represents security stats results as a row of flat values.',
  },
)

export type GoogleCloudApigeeV1QueryTabularStatsResponse = Static<
  typeof GoogleCloudApigeeV1QueryTabularStatsResponseSchema
>

export const GoogleCloudApigeeV1QueryTimeSeriesStatsRequestSchema = Type.Object(
  {
    dimensions: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of dimension names to group the aggregations by. If no dimensions are passed, a single trend line representing the requested metric aggregations grouped by environment is returned.',
      }),
    ),
    filter: Type.Optional(
      Type.String({
        description:
          "Filter further on specific dimension values. Follows the same grammar as custom report's filter expressions. Example, apiproxy eq 'foobar'. https://cloud.google.com/apigee/docs/api-platform/analytics/analytics-reference#filters",
      }),
    ),
    metrics: Type.Optional(
      Type.Array(GoogleCloudApigeeV1MetricAggregationSchema, {
        description: 'Required. List of metrics and their aggregations.',
      }),
    ),
    pageSize: Type.Optional(
      Type.Integer({
        description:
          'Page size represents the number of time series sequences, one per unique set of dimensions and their values.',
      }),
    ),
    pageToken: Type.Optional(
      Type.String({
        description: 'Page token stands for a specific collection of time series sequences.',
      }),
    ),
    timeRange: Type.Optional(GoogleTypeIntervalSchema),
    timestampOrder: Type.Optional(
      Type.Union(
        [Type.Literal('ORDER_UNSPECIFIED'), Type.Literal('ASCENDING'), Type.Literal('DESCENDING')],
        {
          description:
            'Order the sequences in increasing or decreasing order of timestamps. Default is descending order of timestamps (latest first).',
        },
      ),
    ),
    windowSize: Type.Optional(
      Type.Union(
        [
          Type.Literal('WINDOW_SIZE_UNSPECIFIED'),
          Type.Literal('MINUTE'),
          Type.Literal('HOUR'),
          Type.Literal('DAY'),
          Type.Literal('MONTH'),
        ],
        { description: 'Time buckets to group the stats by.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1QueryTimeSeriesStatsRequest',
    description:
      'QueryTimeSeriesStatsRequest represents a query that returns a collection of time series sequences grouped by their values.',
  },
)

export type GoogleCloudApigeeV1QueryTimeSeriesStatsRequest = Static<
  typeof GoogleCloudApigeeV1QueryTimeSeriesStatsRequestSchema
>

export const GoogleCloudApigeeV1QueryTimeSeriesStatsResponseSequenceSchema = Type.Object(
  {
    dimensions: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Map of dimensions and their values that uniquely identifies a time series sequence.',
      }),
    ),
    points: Type.Optional(
      Type.Array(Type.Array(Type.Any()), {
        description: 'List of points. First value of each inner list is a timestamp.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1QueryTimeSeriesStatsResponseSequence',
    description: 'A sequence of time series.',
  },
)

export type GoogleCloudApigeeV1QueryTimeSeriesStatsResponseSequence = Static<
  typeof GoogleCloudApigeeV1QueryTimeSeriesStatsResponseSequenceSchema
>

export const GoogleCloudApigeeV1QueryTimeSeriesStatsResponseSchema = Type.Object(
  {
    columns: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Column names corresponding to the same order as the inner values in the stats field.',
      }),
    ),
    nextPageToken: Type.Optional(Type.String({ description: 'Next page token.' })),
    values: Type.Optional(
      Type.Array(GoogleCloudApigeeV1QueryTimeSeriesStatsResponseSequenceSchema, {
        description: 'Results of the query returned as a JSON array.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1QueryTimeSeriesStatsResponse',
    description: 'Represents security stats result as a collection of time series sequences.',
  },
)

export type GoogleCloudApigeeV1QueryTimeSeriesStatsResponse = Static<
  typeof GoogleCloudApigeeV1QueryTimeSeriesStatsResponseSchema
>

export const GoogleCloudApigeeV1ReferenceSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'Optional. A human-readable description of this reference.' }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Required. The resource id of this reference. Values must match the regular expression [\\w\\s\\-.]+.',
      }),
    ),
    refers: Type.Optional(
      Type.String({
        description:
          'Required. The id of the resource to which this reference refers. Must be the id of a resource that exists in the parent environment and is of the given resource_type.',
      }),
    ),
    resourceType: Type.Optional(
      Type.String({
        description:
          "The type of resource referred to by this reference. Valid values are 'KeyStore' or 'TrustStore'.",
      }),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1Reference',
    description:
      'A Reference configuration. References must refer to a keystore that also exists in the parent environment.',
  },
)

export type GoogleCloudApigeeV1Reference = Static<typeof GoogleCloudApigeeV1ReferenceSchema>

export const GoogleCloudApigeeV1UpdateErrorSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Union(
        [
          Type.Literal('OK'),
          Type.Literal('CANCELLED'),
          Type.Literal('UNKNOWN'),
          Type.Literal('INVALID_ARGUMENT'),
          Type.Literal('DEADLINE_EXCEEDED'),
          Type.Literal('NOT_FOUND'),
          Type.Literal('ALREADY_EXISTS'),
          Type.Literal('PERMISSION_DENIED'),
          Type.Literal('UNAUTHENTICATED'),
          Type.Literal('RESOURCE_EXHAUSTED'),
          Type.Literal('FAILED_PRECONDITION'),
          Type.Literal('ABORTED'),
          Type.Literal('OUT_OF_RANGE'),
          Type.Literal('UNIMPLEMENTED'),
          Type.Literal('INTERNAL'),
          Type.Literal('UNAVAILABLE'),
          Type.Literal('DATA_LOSS'),
        ],
        { description: 'Status code.' },
      ),
    ),
    message: Type.Optional(Type.String({ description: 'User-friendly error message.' })),
    resource: Type.Optional(
      Type.String({
        description:
          'The sub resource specific to this error (e.g. a proxy deployed within the EnvironmentConfig). If empty the error refers to the top level resource.',
      }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'A string that uniquely identifies the type of error. This provides a more reliable means to deduplicate errors across revisions and instances.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1UpdateError',
    description: 'Details on why a resource update failed in the runtime.',
  },
)

export type GoogleCloudApigeeV1UpdateError = Static<typeof GoogleCloudApigeeV1UpdateErrorSchema>

export const GoogleCloudApigeeV1RevisionStatusSchema = Type.Object(
  {
    errors: Type.Optional(
      Type.Array(GoogleCloudApigeeV1UpdateErrorSchema, {
        description: 'Errors reported when attempting to load this revision.',
      }),
    ),
    jsonSpec: Type.Optional(
      Type.String({
        description:
          'The json content of the resource revision. Large specs should be sent individually via the spec field to avoid hitting request size limits.',
      }),
    ),
    replicas: Type.Optional(
      Type.Integer({
        description: 'The number of replicas that have successfully loaded this revision.',
      }),
    ),
    revisionId: Type.Optional(Type.String({ description: 'The revision of the resource.' })),
  },
  {
    ref: 'GoogleCloudApigeeV1RevisionStatus',
    description: 'The status of a specific resource revision.',
  },
)

export type GoogleCloudApigeeV1RevisionStatus = Static<
  typeof GoogleCloudApigeeV1RevisionStatusSchema
>

export const GoogleCloudApigeeV1ResourceStatusSchema = Type.Object(
  {
    resource: Type.Optional(
      Type.String({
        description:
          'The resource name. Currently only two resources are supported: EnvironmentGroup - organizations/{org}/envgroups/{envgroup} EnvironmentConfig - organizations/{org}/environments/{environment}/deployedConfig',
      }),
    ),
    revisions: Type.Optional(
      Type.Array(GoogleCloudApigeeV1RevisionStatusSchema, {
        description: 'Revisions of the resource currently deployed in the instance.',
      }),
    ),
    totalReplicas: Type.Optional(
      Type.Integer({ description: 'The total number of replicas that should have this resource.' }),
    ),
    uid: Type.Optional(
      Type.String({
        description:
          'The uid of the resource. In the unexpected case that the instance has multiple uids for the same name, they should be reported under separate ResourceStatuses.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1ResourceStatus',
    description: 'The status of a resource loaded in the runtime.',
  },
)

export type GoogleCloudApigeeV1ResourceStatus = Static<
  typeof GoogleCloudApigeeV1ResourceStatusSchema
>

export const GoogleCloudApigeeV1ReportInstanceStatusRequestSchema = Type.Object(
  {
    instanceUid: Type.Optional(
      Type.String({
        description:
          'A unique ID for the instance which is guaranteed to be unique in case the user installs multiple hybrid runtimes with the same instance ID.',
      }),
    ),
    reportTime: Type.Optional(
      Type.String({
        description:
          "The time the report was generated in the runtime. Used to prevent an old status from overwriting a newer one. An instance should space out it's status reports so that clock skew does not play a factor.",
      }),
    ),
    resources: Type.Optional(
      Type.Array(GoogleCloudApigeeV1ResourceStatusSchema, {
        description: 'Status for config resources',
      }),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1ReportInstanceStatusRequest',
    description: 'Request for ReportInstanceStatus.',
  },
)

export type GoogleCloudApigeeV1ReportInstanceStatusRequest = Static<
  typeof GoogleCloudApigeeV1ReportInstanceStatusRequestSchema
>

export const GoogleCloudApigeeV1ReportInstanceStatusResponseSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudApigeeV1ReportInstanceStatusResponse',
    description: 'Placeholder for future enhancements to status reporting protocol',
  },
)

export type GoogleCloudApigeeV1ReportInstanceStatusResponse = Static<
  typeof GoogleCloudApigeeV1ReportInstanceStatusResponseSchema
>

export const GoogleCloudApigeeV1RuntimeConfigSchema = Type.Object(
  {
    analyticsBucket: Type.Optional(
      Type.String({ description: 'Cloud Storage bucket used for uploading Analytics records.' }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Name of the resource in the following format: `organizations/{org}/runtimeConfig`.',
      }),
    ),
    tenantProjectId: Type.Optional(
      Type.String({
        description:
          "Output only. Tenant project ID associated with the Apigee organization. The tenant project is used to host Google-managed resources that are dedicated to this Apigee organization. Clients have limited access to resources within the tenant project used to support Apigee runtime instances. Access to the tenant project is managed using SetSyncAuthorization. It can be empty if the tenant project hasn't been created yet.",
        readOnly: true,
      }),
    ),
    traceBucket: Type.Optional(
      Type.String({ description: 'Cloud Storage bucket used for uploading Trace records.' }),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1RuntimeConfig',
    description: 'Runtime configuration for the organization. Response for GetRuntimeConfig.',
  },
)

export type GoogleCloudApigeeV1RuntimeConfig = Static<typeof GoogleCloudApigeeV1RuntimeConfigSchema>

export const GoogleCloudApigeeV1SchemaSchemaPropertySchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description:
          'Time the field was created in RFC3339 string form. For example: `2016-02-26T10:23:09.592Z`.',
      }),
    ),
    custom: Type.Optional(
      Type.String({
        description:
          'Flag that specifies whether the field is standard in the dataset or a custom field created by the customer. `true` indicates that it is a custom field.',
      }),
    ),
    type: Type.Optional(Type.String({ description: 'Data type of the field.' })),
  },
  {
    ref: 'GoogleCloudApigeeV1SchemaSchemaProperty',
    description: 'Properties for the schema field.',
  },
)

export type GoogleCloudApigeeV1SchemaSchemaProperty = Static<
  typeof GoogleCloudApigeeV1SchemaSchemaPropertySchema
>

export const GoogleCloudApigeeV1SchemaSchemaElementSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Name of the field.' })),
    properties: Type.Optional(GoogleCloudApigeeV1SchemaSchemaPropertySchema),
  },
  {
    ref: 'GoogleCloudApigeeV1SchemaSchemaElement',
    description: 'Message type for the schema element',
  },
)

export type GoogleCloudApigeeV1SchemaSchemaElement = Static<
  typeof GoogleCloudApigeeV1SchemaSchemaElementSchema
>

export const GoogleCloudApigeeV1SchemaSchema = Type.Object(
  {
    dimensions: Type.Optional(
      Type.Array(GoogleCloudApigeeV1SchemaSchemaElementSchema, {
        description: 'List of schema fields grouped as dimensions.',
      }),
    ),
    meta: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Additional metadata associated with schema. This is a legacy field and usually consists of an empty array of strings.',
      }),
    ),
    metrics: Type.Optional(
      Type.Array(GoogleCloudApigeeV1SchemaSchemaElementSchema, {
        description:
          'List of schema fields grouped as dimensions that can be used with an aggregate function such as `sum`, `avg`, `min`, and `max`.',
      }),
    ),
  },
  { ref: 'GoogleCloudApigeeV1Schema', description: 'Response for Schema call' },
)

export type GoogleCloudApigeeV1Schema = Static<typeof GoogleCloudApigeeV1SchemaSchema>

export const GoogleCloudApigeeV1SecurityProfileEnvironmentAssociationSchema = Type.Object(
  {
    attachTime: Type.Optional(
      Type.String({
        description: 'Output only. The time when environment was attached to the security profile.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Immutable. Name of the profile-environment association resource. Format: organizations/{org}/securityProfiles/{profile}/environments/{env}',
      }),
    ),
    securityProfileRevisionId: Type.Optional(
      Type.String({ description: 'Revision ID of the security profile.' }),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1SecurityProfileEnvironmentAssociation',
    description: 'Represents a SecurityProfileEnvironmentAssociation resource.',
  },
)

export type GoogleCloudApigeeV1SecurityProfileEnvironmentAssociation = Static<
  typeof GoogleCloudApigeeV1SecurityProfileEnvironmentAssociationSchema
>

export const GoogleCloudApigeeV1SecurityReportQueryMetricSchema = Type.Object(
  {
    aggregationFunction: Type.Optional(
      Type.String({ description: 'Aggregation function: avg, min, max, or sum.' }),
    ),
    alias: Type.Optional(
      Type.String({
        description:
          'Alias for the metric. Alias will be used to replace metric name in query results.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Required. Metric name.' })),
    operator: Type.Optional(Type.String({ description: 'One of `+`, `-`, `/`, `%`, `*`.' })),
    value: Type.Optional(
      Type.String({ description: 'Operand value should be provided when operator is set.' }),
    ),
  },
  { ref: 'GoogleCloudApigeeV1SecurityReportQueryMetric', description: 'Metric of the Query' },
)

export type GoogleCloudApigeeV1SecurityReportQueryMetric = Static<
  typeof GoogleCloudApigeeV1SecurityReportQueryMetricSchema
>

export const GoogleCloudApigeeV1SecurityReportQuerySchema = Type.Object(
  {
    csvDelimiter: Type.Optional(
      Type.String({
        description:
          'Delimiter used in the CSV file, if `outputFormat` is set to `csv`. Defaults to the `,` (comma) character. Supported delimiter characters include comma (`,`), pipe (`|`), and tab (`\\t`).',
      }),
    ),
    dimensions: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of dimensions. https://docs.apigee.com/api-platform/analytics/analytics-reference#dimensions',
      }),
    ),
    displayName: Type.Optional(
      Type.String({ description: 'Security Report display name which users can specify.' }),
    ),
    envgroupHostname: Type.Optional(
      Type.String({
        description:
          'Hostname needs to be specified if query intends to run at host level. This field is only allowed when query is submitted by CreateHostSecurityReport where analytics data will be grouped by organization and hostname.',
      }),
    ),
    filter: Type.Optional(
      Type.String({
        description:
          'Boolean expression that can be used to filter data. Filter expressions can be combined using AND/OR terms and should be fully parenthesized to avoid ambiguity. See Analytics metrics, dimensions, and filters reference https://docs.apigee.com/api-platform/analytics/analytics-reference for more information on the fields available to filter on. For more information on the tokens that you use to build filter expressions, see Filter expression syntax. https://docs.apigee.com/api-platform/analytics/asynch-reports-api#filter-expression-syntax',
      }),
    ),
    groupByTimeUnit: Type.Optional(
      Type.String({
        description:
          'Time unit used to group the result set. Valid values include: second, minute, hour, day, week, or month. If a query includes groupByTimeUnit, then the result is an aggregation based on the specified time unit and the resultant timestamp does not include milliseconds precision. If a query omits groupByTimeUnit, then the resultant timestamp includes milliseconds precision.',
      }),
    ),
    limit: Type.Optional(
      Type.Integer({ description: 'Maximum number of rows that can be returned in the result.' }),
    ),
    metrics: Type.Optional(
      Type.Array(GoogleCloudApigeeV1SecurityReportQueryMetricSchema, {
        description: 'A list of Metrics.',
      }),
    ),
    mimeType: Type.Optional(
      Type.String({
        description:
          'Valid values include: `csv` or `json`. Defaults to `json`. Note: Configure the delimiter for CSV output using the csvDelimiter property.',
      }),
    ),
    reportDefinitionId: Type.Optional(Type.String({ description: 'Report Definition ID.' })),
    timeRange: Type.Optional(
      Type.Any({
        description:
          'Required. Time range for the query. Can use the following predefined strings to specify the time range: `last60minutes` `last24hours` `last7days` Or, specify the timeRange as a structure describing start and end timestamps in the ISO format: yyyy-mm-ddThh:mm:ssZ. Example: "timeRange": { "start": "2018-07-29T00:13:00Z", "end": "2018-08-01T00:18:00Z" }',
      }),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1SecurityReportQuery',
    description: 'Body structure when user makes a request to create a security report.',
  },
)

export type GoogleCloudApigeeV1SecurityReportQuery = Static<
  typeof GoogleCloudApigeeV1SecurityReportQuerySchema
>

export const GoogleCloudApigeeV1SecurityReportResultViewSchema = Type.Object(
  {
    code: Type.Optional(Type.Integer({ description: 'Error code when there is a failure.' })),
    error: Type.Optional(Type.String({ description: 'Error message when there is a failure.' })),
    metadata: Type.Optional(GoogleCloudApigeeV1SecurityReportMetadataSchema),
    rows: Type.Optional(
      Type.Array(Type.Any(), {
        description:
          'Rows of security report result. Each row is a JSON object. Example: {sum(message_count): 1, developer_app: "(not set)",…}',
      }),
    ),
    state: Type.Optional(Type.String({ description: 'State of retrieving ResultView.' })),
  },
  {
    ref: 'GoogleCloudApigeeV1SecurityReportResultView',
    description: 'The response for security report result view APIs.',
  },
)

export type GoogleCloudApigeeV1SecurityReportResultView = Static<
  typeof GoogleCloudApigeeV1SecurityReportResultViewSchema
>

export const GoogleCloudApigeeV1SetAddonsRequestSchema = Type.Object(
  { addonsConfig: Type.Optional(GoogleCloudApigeeV1AddonsConfigSchema) },
  { ref: 'GoogleCloudApigeeV1SetAddonsRequest', description: 'Request for SetAddons.' },
)

export type GoogleCloudApigeeV1SetAddonsRequest = Static<
  typeof GoogleCloudApigeeV1SetAddonsRequestSchema
>

export const GoogleCloudApigeeV1SharedFlowRevisionSchema = Type.Object(
  {
    configurationVersion: Type.Optional(GoogleCloudApigeeV1ConfigVersionSchema),
    contextInfo: Type.Optional(
      Type.String({ description: 'A textual description of the shared flow revision.' }),
    ),
    createdAt: Type.Optional(
      Type.String({
        description:
          'Time at which this shared flow revision was created, in milliseconds since epoch.',
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'Description of the shared flow revision.' }),
    ),
    displayName: Type.Optional(
      Type.String({ description: 'The human readable name of this shared flow.' }),
    ),
    entityMetaDataAsProperties: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'A Key-Value map of metadata about this shared flow revision.',
      }),
    ),
    lastModifiedAt: Type.Optional(
      Type.String({
        description:
          'Time at which this shared flow revision was most recently modified, in milliseconds since epoch.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The resource ID of the parent shared flow.' })),
    policies: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A list of policy names included in this shared flow revision.',
      }),
    ),
    resourceFiles: Type.Optional(GoogleCloudApigeeV1ResourceFilesSchema),
    resources: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of the resources included in this shared flow revision formatted as "{type}://{name}".',
      }),
    ),
    revision: Type.Optional(Type.String({ description: 'The resource ID of this revision.' })),
    sharedFlows: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A list of the shared flow names included in this shared flow revision.',
      }),
    ),
    type: Type.Optional(Type.String({ description: 'The string "Application"' })),
  },
  {
    ref: 'GoogleCloudApigeeV1SharedFlowRevision',
    description: 'The metadata describing a shared flow revision.',
  },
)

export type GoogleCloudApigeeV1SharedFlowRevision = Static<
  typeof GoogleCloudApigeeV1SharedFlowRevisionSchema
>

export const GoogleCloudApigeeV1StatsEnvironmentStatsSchema = Type.Object(
  {
    dimensions: Type.Optional(
      Type.Array(GoogleCloudApigeeV1DimensionMetricSchema, {
        description: 'List of metrics grouped under dimensions.',
      }),
    ),
    metrics: Type.Optional(
      Type.Array(GoogleCloudApigeeV1MetricSchema, {
        description:
          'In the final response, only one of the following fields will be present based on the dimensions provided. If no dimensions are provided, then only top-level metrics is provided. If dimensions are included, then there will be a top-level dimensions field under environments which will contain metrics values and the dimension name. Example: ``` "environments": [ { "dimensions": [ { "metrics": [ { "name": "sum(message_count)", "values": [ "2.14049521E8" ] } ], "name": "nit_proxy" } ], "name": "prod" } ]``` or ```"environments": [ { "metrics": [ { "name": "sum(message_count)", "values": [ "2.19026331E8" ] } ], "name": "prod" } ]``` List of metric values.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Name of the environment.' })),
  },
  {
    ref: 'GoogleCloudApigeeV1StatsEnvironmentStats',
    description:
      'Encapsulates the environment wrapper: ``` "environments": [ { "metrics": [ { "name": "sum(message_count)", "values": [ "2.52056245E8" ] } ], "name": "prod" } ]```',
  },
)

export type GoogleCloudApigeeV1StatsEnvironmentStats = Static<
  typeof GoogleCloudApigeeV1StatsEnvironmentStatsSchema
>

export const GoogleCloudApigeeV1StatsHostStatsSchema = Type.Object(
  {
    dimensions: Type.Optional(
      Type.Array(GoogleCloudApigeeV1DimensionMetricSchema, {
        description: 'List of metrics grouped under dimensions.',
      }),
    ),
    metrics: Type.Optional(
      Type.Array(GoogleCloudApigeeV1MetricSchema, {
        description:
          'In the final response, only one of the following fields will be present based on the dimensions provided. If no dimensions are provided, then only the top-level metrics are provided. If dimensions are included, then there will be a top-level dimensions field under hostnames which will contain metrics values and the dimension name. Example: ``` "hosts": [ { "dimensions": [ { "metrics": [ { "name": "sum(message_count)", "values": [ "2.14049521E8" ] } ], "name": "nit_proxy" } ], "name": "example.com" } ]``` OR ```"hosts": [ { "metrics": [ { "name": "sum(message_count)", "values": [ "2.19026331E8" ] } ], "name": "example.com" } ]``` List of metric values.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Hostname used in query.' })),
  },
  {
    ref: 'GoogleCloudApigeeV1StatsHostStats',
    description:
      'Encapsulates the hostname wrapper: ``` "hosts": [ { "metrics": [ { "name": "sum(message_count)", "values": [ "2.52056245E8" ] } ], "name": "example.com" } ]```',
  },
)

export type GoogleCloudApigeeV1StatsHostStats = Static<
  typeof GoogleCloudApigeeV1StatsHostStatsSchema
>

export const GoogleCloudApigeeV1StatsSchema = Type.Object(
  {
    environments: Type.Optional(
      Type.Array(GoogleCloudApigeeV1StatsEnvironmentStatsSchema, {
        description: 'List of query results on the environment level.',
      }),
    ),
    hosts: Type.Optional(
      Type.Array(GoogleCloudApigeeV1StatsHostStatsSchema, {
        description: 'List of query results grouped by host.',
      }),
    ),
    metaData: Type.Optional(GoogleCloudApigeeV1MetadataSchema),
  },
  { ref: 'GoogleCloudApigeeV1Stats', description: 'Encapsulates a `stats` response.' },
)

export type GoogleCloudApigeeV1Stats = Static<typeof GoogleCloudApigeeV1StatsSchema>

export const GoogleCloudApigeeV1SubscriptionSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'Full name of the Pub/Sub subcription. Use the following structure in your request: `subscription "projects/foo/subscription/bar"`',
      }),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1Subscription',
    description: 'Pub/Sub subscription of an environment.',
  },
)

export type GoogleCloudApigeeV1Subscription = Static<typeof GoogleCloudApigeeV1SubscriptionSchema>

export const GoogleCloudApigeeV1SyncAuthorizationSchema = Type.Object(
  {
    etag: Type.Optional(
      Type.String({
        description:
          "Entity tag (ETag) used for optimistic concurrency control as a way to help prevent simultaneous updates from overwriting each other. For example, when you call [getSyncAuthorization](organizations/getSyncAuthorization) an ETag is returned in the response. Pass that ETag when calling the [setSyncAuthorization](organizations/setSyncAuthorization) to ensure that you are updating the correct version. If you don't pass the ETag in the call to `setSyncAuthorization`, then the existing authorization is overwritten indiscriminately. **Note**: We strongly recommend that you use the ETag in the read-modify-write cycle to avoid race conditions.",
      }),
    ),
    identities: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Required. Array of service accounts to grant access to control plane resources, each specified using the following format: `serviceAccount:` service-account-name. The service-account-name is formatted like an email address. For example: `my-synchronizer-manager-service_account@my_project_id.iam.gserviceaccount.com` You might specify multiple service accounts, for example, if you have multiple environments and wish to assign a unique service account to each one. The service accounts must have **Apigee Synchronizer Manager** role. See also [Create service accounts](https://cloud.google.com/apigee/docs/hybrid/latest/sa-about#create-the-service-accounts).',
      }),
    ),
  },
  { ref: 'GoogleCloudApigeeV1SyncAuthorization' },
)

export type GoogleCloudApigeeV1SyncAuthorization = Static<
  typeof GoogleCloudApigeeV1SyncAuthorizationSchema
>

export const GoogleCloudApigeeV1TlsInfoCommonNameSchema = Type.Object(
  {
    value: Type.Optional(
      Type.String({ description: 'The TLS Common Name string of the certificate.' }),
    ),
    wildcardMatch: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether the cert should be matched against as a wildcard cert.',
      }),
    ),
  },
  { ref: 'GoogleCloudApigeeV1TlsInfoCommonName' },
)

export type GoogleCloudApigeeV1TlsInfoCommonName = Static<
  typeof GoogleCloudApigeeV1TlsInfoCommonNameSchema
>

export const GoogleCloudApigeeV1TlsInfoSchema = Type.Object(
  {
    ciphers: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The SSL/TLS cipher suites to be used. For programmable proxies, it must be one of the cipher suite names listed in: http://docs.oracle.com/javase/8/docs/technotes/guides/security/StandardNames.html#ciphersuites. For configurable proxies, it must follow the configuration specified in: https://commondatastorage.googleapis.com/chromium-boringssl-docs/ssl.h.html#Cipher-suite-configuration. This setting has no effect for configurable proxies when negotiating TLS 1.3.',
      }),
    ),
    clientAuthEnabled: Type.Optional(
      Type.Boolean({ description: 'Optional. Enables two-way TLS.' }),
    ),
    commonName: Type.Optional(GoogleCloudApigeeV1TlsInfoCommonNameSchema),
    enabled: Type.Optional(
      Type.Boolean({
        description:
          'Required. Enables TLS. If false, neither one-way nor two-way TLS will be enabled.',
      }),
    ),
    ignoreValidationErrors: Type.Optional(
      Type.Boolean({
        description:
          'If true, Edge ignores TLS certificate errors. Valid when configuring TLS for target servers and target endpoints, and when configuring virtual hosts that use 2-way TLS. When used with a target endpoint/target server, if the backend system uses SNI and returns a cert with a subject Distinguished Name (DN) that does not match the hostname, there is no way to ignore the error and the connection fails.',
      }),
    ),
    keyAlias: Type.Optional(
      Type.String({
        description:
          'Required if `client_auth_enabled` is true. The resource ID for the alias containing the private key and cert.',
      }),
    ),
    keyStore: Type.Optional(
      Type.String({
        description: 'Required if `client_auth_enabled` is true. The resource ID of the keystore.',
      }),
    ),
    protocols: Type.Optional(
      Type.Array(Type.String(), { description: 'The TLS versioins to be used.' }),
    ),
    trustStore: Type.Optional(Type.String({ description: 'The resource ID of the truststore.' })),
  },
  {
    ref: 'GoogleCloudApigeeV1TlsInfo',
    description: 'TLS configuration information for virtual hosts and TargetServers.',
  },
)

export type GoogleCloudApigeeV1TlsInfo = Static<typeof GoogleCloudApigeeV1TlsInfoSchema>

export const GoogleCloudApigeeV1TargetServerSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'Optional. A human-readable description of this TargetServer.' }),
    ),
    host: Type.Optional(
      Type.String({
        description:
          'Required. The host name this target connects to. Value must be a valid hostname as described by RFC-1123.',
      }),
    ),
    isEnabled: Type.Optional(
      Type.Boolean({
        description:
          'Optional. Enabling/disabling a TargetServer is useful when TargetServers are used in load balancing configurations, and one or more TargetServers need to taken out of rotation periodically. Defaults to true.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Required. The resource id of this target server. Values must match the regular expression ',
      }),
    ),
    port: Type.Optional(
      Type.Integer({
        description:
          'Required. The port number this target connects to on the given host. Value must be between 1 and 65535, inclusive.',
      }),
    ),
    protocol: Type.Optional(
      Type.Union(
        [Type.Literal('PROTOCOL_UNSPECIFIED'), Type.Literal('HTTP'), Type.Literal('GRPC')],
        { description: 'Immutable. The protocol used by this TargetServer.' },
      ),
    ),
    sSLInfo: Type.Optional(GoogleCloudApigeeV1TlsInfoSchema),
  },
  {
    ref: 'GoogleCloudApigeeV1TargetServer',
    description:
      'TargetServer configuration. TargetServers are used to decouple a proxy TargetEndpoint HTTPTargetConnections from concrete URLs for backend services.',
  },
)

export type GoogleCloudApigeeV1TargetServer = Static<typeof GoogleCloudApigeeV1TargetServerSchema>

export const GoogleCloudApigeeV1TestDatastoreResponseSchema = Type.Object(
  {
    error: Type.Optional(
      Type.String({
        description: 'Output only. Error message of test connection failure',
        readOnly: true,
      }),
    ),
    state: Type.Optional(
      Type.String({
        description: 'Output only. It could be `completed` or `failed`',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleCloudApigeeV1TestDatastoreResponse',
    description: 'The response for TestDatastore',
  },
)

export type GoogleCloudApigeeV1TestDatastoreResponse = Static<
  typeof GoogleCloudApigeeV1TestDatastoreResponseSchema
>

export const GoogleCloudApigeeV1TraceConfigSchema = Type.Object(
  {
    endpoint: Type.Optional(Type.String({ description: 'Required. Endpoint of the exporter.' })),
    exporter: Type.Optional(
      Type.Union(
        [Type.Literal('EXPORTER_UNSPECIFIED'), Type.Literal('JAEGER'), Type.Literal('CLOUD_TRACE')],
        {
          description:
            'Required. Exporter that is used to view the distributed trace captured using OpenCensus. An exporter sends traces to any backend that is capable of consuming them. Recorded spans can be exported by registered exporters.',
        },
      ),
    ),
    samplingConfig: Type.Optional(GoogleCloudApigeeV1TraceSamplingConfigSchema),
  },
  {
    ref: 'GoogleCloudApigeeV1TraceConfig',
    description: 'TraceConfig defines the configurations in an environment of distributed trace.',
  },
)

export type GoogleCloudApigeeV1TraceConfig = Static<typeof GoogleCloudApigeeV1TraceConfigSchema>

export const GoogleIamV1AuditLogConfigSchema = Type.Object(
  {
    exemptedMembers: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Specifies the identities that do not cause logging for this type of permission. Follows the same format of Binding.members.',
      }),
    ),
    logType: Type.Optional(
      Type.Union(
        [
          Type.Literal('LOG_TYPE_UNSPECIFIED'),
          Type.Literal('ADMIN_READ'),
          Type.Literal('DATA_WRITE'),
          Type.Literal('DATA_READ'),
        ],
        { description: 'The log type that this config enables.' },
      ),
    ),
  },
  {
    ref: 'GoogleIamV1AuditLogConfig',
    description:
      'Provides the configuration for logging a type of permissions. Example: { "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" } ] } This enables \'DATA_READ\' and \'DATA_WRITE\' logging, while exempting jose@example.com from DATA_READ logging.',
  },
)

export type GoogleIamV1AuditLogConfig = Static<typeof GoogleIamV1AuditLogConfigSchema>

export const GoogleIamV1AuditConfigSchema = Type.Object(
  {
    auditLogConfigs: Type.Optional(
      Type.Array(GoogleIamV1AuditLogConfigSchema, {
        description: 'The configuration for logging of each type of permission.',
      }),
    ),
    service: Type.Optional(
      Type.String({
        description:
          'Specifies a service that will be enabled for audit logging. For example, `storage.googleapis.com`, `cloudsql.googleapis.com`. `allServices` is a special value that covers all services.',
      }),
    ),
  },
  {
    ref: 'GoogleIamV1AuditConfig',
    description:
      'Specifies the audit configuration for a service. The configuration determines which permission types are logged, and what identities, if any, are exempted from logging. An AuditConfig must have one or more AuditLogConfigs. If there are AuditConfigs for both `allServices` and a specific service, the union of the two AuditConfigs is used for that service: the log_types specified in each AuditConfig are enabled, and the exempted_members in each AuditLogConfig are exempted. Example Policy with multiple AuditConfigs: { "audit_configs": [ { "service": "allServices", "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" }, { "log_type": "ADMIN_READ" } ] }, { "service": "sampleservice.googleapis.com", "audit_log_configs": [ { "log_type": "DATA_READ" }, { "log_type": "DATA_WRITE", "exempted_members": [ "user:aliya@example.com" ] } ] } ] } For sampleservice, this policy enables DATA_READ, DATA_WRITE and ADMIN_READ logging. It also exempts `jose@example.com` from DATA_READ logging, and `aliya@example.com` from DATA_WRITE logging.',
  },
)

export type GoogleIamV1AuditConfig = Static<typeof GoogleIamV1AuditConfigSchema>

export const GoogleTypeExprSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description:
          'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
      }),
    ),
    expression: Type.Optional(
      Type.String({
        description:
          'Textual representation of an expression in Common Expression Language syntax.',
      }),
    ),
    location: Type.Optional(
      Type.String({
        description:
          'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
      }),
    ),
    title: Type.Optional(
      Type.String({
        description:
          'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
      }),
    ),
  },
  {
    ref: 'GoogleTypeExpr',
    description:
      'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
  },
)

export type GoogleTypeExpr = Static<typeof GoogleTypeExprSchema>

export const GoogleIamV1BindingSchema = Type.Object(
  {
    condition: Type.Optional(GoogleTypeExprSchema),
    members: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding.',
      }),
    ),
    role: Type.Optional(
      Type.String({
        description:
          'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`.',
      }),
    ),
  },
  { ref: 'GoogleIamV1Binding', description: 'Associates `members`, or principals, with a `role`.' },
)

export type GoogleIamV1Binding = Static<typeof GoogleIamV1BindingSchema>

export const GoogleIamV1PolicySchema = Type.Object(
  {
    auditConfigs: Type.Optional(
      Type.Array(GoogleIamV1AuditConfigSchema, {
        description: 'Specifies cloud audit logging configuration for this policy.',
      }),
    ),
    bindings: Type.Optional(
      Type.Array(GoogleIamV1BindingSchema, {
        description:
          'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
      }),
    ),
    etag: Type.Optional(
      Type.String({
        description:
          '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
      }),
    ),
    version: Type.Optional(
      Type.Integer({
        description:
          'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
      }),
    ),
  },
  {
    ref: 'GoogleIamV1Policy',
    description:
      'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } **YAML example:** bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
  },
)

export type GoogleIamV1Policy = Static<typeof GoogleIamV1PolicySchema>

export const GoogleIamV1SetIamPolicyRequestSchema = Type.Object(
  {
    policy: Type.Optional(GoogleIamV1PolicySchema),
    updateMask: Type.Optional(
      Type.String({
        description:
          'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
      }),
    ),
  },
  {
    ref: 'GoogleIamV1SetIamPolicyRequest',
    description: 'Request message for `SetIamPolicy` method.',
  },
)

export type GoogleIamV1SetIamPolicyRequest = Static<typeof GoogleIamV1SetIamPolicyRequestSchema>

export const GoogleIamV1TestIamPermissionsRequestSchema = Type.Object(
  {
    permissions: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
      }),
    ),
  },
  {
    ref: 'GoogleIamV1TestIamPermissionsRequest',
    description: 'Request message for `TestIamPermissions` method.',
  },
)

export type GoogleIamV1TestIamPermissionsRequest = Static<
  typeof GoogleIamV1TestIamPermissionsRequestSchema
>

export const GoogleIamV1TestIamPermissionsResponseSchema = Type.Object(
  {
    permissions: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
      }),
    ),
  },
  {
    ref: 'GoogleIamV1TestIamPermissionsResponse',
    description: 'Response message for `TestIamPermissions` method.',
  },
)

export type GoogleIamV1TestIamPermissionsResponse = Static<
  typeof GoogleIamV1TestIamPermissionsResponseSchema
>

export const GoogleLongrunningOperationSchema = Type.Object(
  {
    done: Type.Optional(
      Type.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: Type.Optional(GoogleRpcStatusSchema),
    metadata: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      }),
    ),
    response: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
        },
      ),
    ),
  },
  {
    ref: 'GoogleLongrunningOperation',
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export type GoogleLongrunningOperation = Static<typeof GoogleLongrunningOperationSchema>

export const GoogleLongrunningListOperationsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'The standard List next-page token.' }),
    ),
    operations: Type.Optional(
      Type.Array(GoogleLongrunningOperationSchema, {
        description: 'A list of operations that matches the specified filter in the request.',
      }),
    ),
  },
  {
    ref: 'GoogleLongrunningListOperationsResponse',
    description: 'The response message for Operations.ListOperations.',
  },
)

export type GoogleLongrunningListOperationsResponse = Static<
  typeof GoogleLongrunningListOperationsResponseSchema
>

export const GoogleProtobufEmptySchema = Type.Object(
  {},
  {
    ref: 'GoogleProtobufEmpty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type GoogleProtobufEmpty = Static<typeof GoogleProtobufEmptySchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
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
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
