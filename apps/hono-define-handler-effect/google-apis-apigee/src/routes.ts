import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const EdgeConfigstoreBundleBadBundleViolationSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A description of why the bundle is invalid and how to fix it.',
    }),
  ),
  filename: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The filename (including relative path from the bundle root) in which the error occurred.',
    }),
  ),
}).annotate({ description: 'A message type used to describe a single bundle validation error.' })

export type EdgeConfigstoreBundleBadBundleViolation = Schema.Schema.Type<
  typeof EdgeConfigstoreBundleBadBundleViolationSchema
>

export const EdgeConfigstoreBundleBadBundleSchema = Schema.Struct({
  violations: Schema.optionalKey(
    Schema.Array(EdgeConfigstoreBundleBadBundleViolationSchema).annotate({
      description: 'Describes all precondition violations.',
    }),
  ),
}).annotate({
  description: 'Describes why a bundle is invalid. Intended for use in error details.',
})

export type EdgeConfigstoreBundleBadBundle = Schema.Schema.Type<
  typeof EdgeConfigstoreBundleBadBundleSchema
>

export const GoogleApiHttpBodySchema = Schema.Struct({
  contentType: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The HTTP Content-Type header value specifying the content type of the body.',
    }),
  ),
  data: Schema.optionalKey(
    Schema.String.annotate({ description: 'The HTTP request/response body as raw binary.' }),
  ),
  extensions: Schema.optionalKey(
    Schema.Array(
      Schema.Record(
        Schema.String,
        Schema.Unknown.annotate({
          description: 'Properties of the object. Contains field @type with type URL.',
        }),
      ),
    ).annotate({
      description:
        'Application specific response metadata. Must be set in the first response for streaming APIs.',
    }),
  ),
}).annotate({
  description:
    "Message that represents an arbitrary HTTP body. It should only be used for payload formats that can't be represented as JSON, such as raw binary or an HTML page. This message can be used both in streaming and non-streaming API methods in the request as well as the response. It can be used as a top-level request field, which is convenient if one wants to extract parameters from either the URL or HTTP template into the request fields and also want access to the raw HTTP body. Example: message GetResourceRequest { // A unique request id. string request_id = 1; // The raw HTTP body is bound to this field. google.api.HttpBody http_body = 2; } service ResourceService { rpc GetResource(GetResourceRequest) returns (google.api.HttpBody); rpc UpdateResource(google.api.HttpBody) returns (google.protobuf.Empty); } Example with streaming methods: service CaldavService { rpc GetCalendar(stream google.api.HttpBody) returns (stream google.api.HttpBody); rpc UpdateCalendar(stream google.api.HttpBody) returns (stream google.api.HttpBody); } Use of this type only changes how the request and response bodies are handled, all other features will continue to work unchanged.",
})

export type GoogleApiHttpBody = Schema.Schema.Type<typeof GoogleApiHttpBodySchema>

export const GoogleCloudApigeeV1AccessGetSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(Schema.String),
}).annotate({
  description: 'Get action. For example, "Get" : { "name" : "target.name", "value" : "default" }',
})

export type GoogleCloudApigeeV1AccessGet = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1AccessGetSchema
>

export const GoogleCloudApigeeV1AccessRemoveSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  success: Schema.optionalKey(Schema.Boolean),
}).annotate({
  description:
    'Remove action. For example, "Remove" : { "name" : "target.name", "success" : true }',
})

export type GoogleCloudApigeeV1AccessRemove = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1AccessRemoveSchema
>

export const GoogleCloudApigeeV1AccessSetSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  success: Schema.optionalKey(Schema.Boolean),
  value: Schema.optionalKey(Schema.String),
}).annotate({
  description:
    'Set action. For example, "Set" : { "name" : "target.name", "success" : true, "value" : "default" }',
})

export type GoogleCloudApigeeV1AccessSet = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1AccessSetSchema
>

export const GoogleCloudApigeeV1AccessSchema = Schema.Struct({
  Get: Schema.optionalKey(GoogleCloudApigeeV1AccessGetSchema),
  Remove: Schema.optionalKey(GoogleCloudApigeeV1AccessRemoveSchema),
  Set: Schema.optionalKey(GoogleCloudApigeeV1AccessSetSchema),
})

export type GoogleCloudApigeeV1Access = Schema.Schema.Type<typeof GoogleCloudApigeeV1AccessSchema>

export const GoogleCloudApigeeV1ActivateNatAddressRequestSchema = Schema.Struct({}).annotate({
  description: 'Request for ActivateNatAddressRequest. Activate the nat address request.',
})

export type GoogleCloudApigeeV1ActivateNatAddressRequest = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1ActivateNatAddressRequestSchema
>

export const GoogleCloudApigeeV1AdvancedApiOpsConfigSchema = Schema.Struct({
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Flag that specifies whether the Advanced API Ops add-on is enabled.',
    }),
  ),
}).annotate({ description: 'Configuration for the Advanced API Ops add-on.' })

export type GoogleCloudApigeeV1AdvancedApiOpsConfig = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1AdvancedApiOpsConfigSchema
>

export const GoogleCloudApigeeV1ApiSecurityConfigSchema = Schema.Struct({
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Flag that specifies whether the API security add-on is enabled.',
    }),
  ),
  expiresAt: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Time at which the API Security add-on expires in in milliseconds since epoch. If unspecified, the add-on will never expire.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Configurations of the API Security add-on.' })

export type GoogleCloudApigeeV1ApiSecurityConfig = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1ApiSecurityConfigSchema
>

export const GoogleCloudApigeeV1ConnectorsPlatformConfigSchema = Schema.Struct({
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Flag that specifies whether the Connectors Platform add-on is enabled.',
    }),
  ),
  expiresAt: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Time at which the Connectors Platform add-on expires in milliseconds since epoch. If unspecified, the add-on will never expire.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Configuration for the Connectors Platform add-on.' })

export type GoogleCloudApigeeV1ConnectorsPlatformConfig = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1ConnectorsPlatformConfigSchema
>

export const GoogleCloudApigeeV1IntegrationConfigSchema = Schema.Struct({
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Flag that specifies whether the Integration add-on is enabled.',
    }),
  ),
}).annotate({ description: 'Configuration for the Integration add-on.' })

export type GoogleCloudApigeeV1IntegrationConfig = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1IntegrationConfigSchema
>

export const GoogleCloudApigeeV1MonetizationConfigSchema = Schema.Struct({
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Flag that specifies whether the Monetization add-on is enabled.',
    }),
  ),
}).annotate({ description: 'Configuration for the Monetization add-on.' })

export type GoogleCloudApigeeV1MonetizationConfig = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1MonetizationConfigSchema
>

export const GoogleCloudApigeeV1AddonsConfigSchema = Schema.Struct({
  advancedApiOpsConfig: Schema.optionalKey(
    GoogleCloudApigeeV1AdvancedApiOpsConfigSchema.annotate({
      description: 'Configuration for the Advanced API Ops add-on.',
    }),
  ),
  apiSecurityConfig: Schema.optionalKey(
    GoogleCloudApigeeV1ApiSecurityConfigSchema.annotate({
      description: 'Configuration for the API Security add-on.',
    }),
  ),
  connectorsPlatformConfig: Schema.optionalKey(
    GoogleCloudApigeeV1ConnectorsPlatformConfigSchema.annotate({
      description: 'Configuration for the Connectors Platform add-on.',
    }),
  ),
  integrationConfig: Schema.optionalKey(
    GoogleCloudApigeeV1IntegrationConfigSchema.annotate({
      description: 'Configuration for the Integration add-on.',
    }),
  ),
  monetizationConfig: Schema.optionalKey(
    GoogleCloudApigeeV1MonetizationConfigSchema.annotate({
      description: 'Configuration for the Monetization add-on.',
    }),
  ),
}).annotate({ description: 'Add-on configurations for the Apigee organization.' })

export type GoogleCloudApigeeV1AddonsConfig = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1AddonsConfigSchema
>

export const GoogleTypeMoneySchema = Schema.Struct({
  currencyCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'The three-letter currency code defined in ISO 4217.' }),
  ),
  nanos: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Number of nano (10^-9) units of the amount. The value must be between -999,999,999 and +999,999,999 inclusive. If `units` is positive, `nanos` must be positive or zero. If `units` is zero, `nanos` can be positive, zero, or negative. If `units` is negative, `nanos` must be negative or zero. For example $-1.75 is represented as `units`=-1 and `nanos`=-750,000,000.',
    }),
  ),
  units: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The whole units of the amount. For example if `currencyCode` is `"USD"`, then 1 unit is one US dollar.',
    }),
  ),
}).annotate({ description: 'Represents an amount of money with its currency type.' })

export type GoogleTypeMoney = Schema.Schema.Type<typeof GoogleTypeMoneySchema>

export const GoogleCloudApigeeV1AdjustDeveloperBalanceRequestSchema = Schema.Struct({
  adjustment: Schema.optionalKey(
    GoogleTypeMoneySchema.annotate({
      description:
        '* A positive value of `adjustment` means that that the API provider wants to adjust the balance for an under-charged developer i.e. the balance of the developer will decrease. * A negative value of `adjustment` means that that the API provider wants to adjust the balance for an over-charged developer i.e. the balance of the developer will increase.',
    }),
  ),
}).annotate({ description: 'Request for AdjustDeveloperBalance.' })

export type GoogleCloudApigeeV1AdjustDeveloperBalanceRequest = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1AdjustDeveloperBalanceRequestSchema
>

export const GoogleCloudApigeeV1CertInfoSchema = Schema.Struct({
  basicConstraints: Schema.optionalKey(
    Schema.String.annotate({ description: 'X.509 basic constraints extension.' }),
  ),
  expiryDate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'X.509 `notAfter` validity period in milliseconds since epoch.',
    }),
  ),
  isValid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Flag that specifies whether the certificate is valid. Flag is set to `Yes` if the certificate is valid, `No` if expired, or `Not yet` if not yet valid.',
    }),
  ),
  issuer: Schema.optionalKey(Schema.String.annotate({ description: 'X.509 issuer.' })),
  publicKey: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Public key component of the X.509 subject public key info.',
    }),
  ),
  serialNumber: Schema.optionalKey(Schema.String.annotate({ description: 'X.509 serial number.' })),
  sigAlgName: Schema.optionalKey(
    Schema.String.annotate({ description: 'X.509 signatureAlgorithm.' }),
  ),
  subject: Schema.optionalKey(Schema.String.annotate({ description: 'X.509 subject.' })),
  subjectAlternativeNames: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'X.509 subject alternative names (SANs) extension.',
    }),
  ),
  validFrom: Schema.optionalKey(
    Schema.String.annotate({
      description: 'X.509 `notBefore` validity period in milliseconds since epoch.',
    }),
  ),
  version: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'X.509 version.' }),
  ),
}).annotate({ description: 'X.509 certificate as defined in RFC 5280.' })

export type GoogleCloudApigeeV1CertInfo = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1CertInfoSchema
>

export const GoogleCloudApigeeV1CertificateSchema = Schema.Struct({
  certInfo: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1CertInfoSchema).annotate({
      description: 'Chain of certificates under this name.',
    }),
  ),
})

export type GoogleCloudApigeeV1Certificate = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1CertificateSchema
>

export const GoogleCloudApigeeV1AliasSchema = Schema.Struct({
  alias: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Resource ID for this alias. Values must match the regular expression `[^/]{1,255}`.',
    }),
  ),
  certsInfo: Schema.optionalKey(
    GoogleCloudApigeeV1CertificateSchema.annotate({
      description: 'Chain of certificates under this alias.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['ALIAS_TYPE_UNSPECIFIED', 'CERT', 'KEY_CERT']).annotate({
      description: 'Type of alias.',
    }),
  ),
}).annotate({ description: 'Reference to a certificate or key/certificate pair.' })

export type GoogleCloudApigeeV1Alias = Schema.Schema.Type<typeof GoogleCloudApigeeV1AliasSchema>

export const GoogleCloudApigeeV1AliasRevisionConfigSchema = Schema.Struct({
  location: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Location of the alias file. For example, a Google Cloud Storage URI.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the alias revision included in the keystore in the following format: `organizations/{org}/environments/{env}/keystores/{keystore}/aliases/{alias}/revisions/{rev}`',
    }),
  ),
  type: Schema.optionalKey(Schema.Literals(['ALIAS_TYPE_UNSPECIFIED', 'CERT', 'KEY_CERT'])),
})

export type GoogleCloudApigeeV1AliasRevisionConfig = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1AliasRevisionConfigSchema
>

export const GoogleCloudApigeeV1ApiCategoryDataSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ description: 'ID of the category (a UUID).' })),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the category.' })),
  siteId: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the portal.' })),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Time the category was last modified in milliseconds since epoch.',
    }),
  ),
}).annotate({ description: 'the Api category resource.' })

export type GoogleCloudApigeeV1ApiCategoryData = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1ApiCategoryDataSchema
>

export const GoogleCloudApigeeV1ApiCategorySchema = Schema.Struct({
  data: Schema.optionalKey(
    GoogleCloudApigeeV1ApiCategoryDataSchema.annotate({ description: 'Details of category.' }),
  ),
  errorCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID that can be used to find errors in the log files.' }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of the operation.' }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID that can be used to find request details in the log files.',
    }),
  ),
  status: Schema.optionalKey(Schema.String.annotate({ description: 'Status of the operation.' })),
}).annotate({
  description: 'the Api category resource wrapped with response status, error_code etc.',
})

export type GoogleCloudApigeeV1ApiCategory = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1ApiCategorySchema
>

export const GoogleCloudApigeeV1AttributeSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'API key of the attribute.' })),
  value: Schema.optionalKey(Schema.String.annotate({ description: 'Value of the attribute.' })),
}).annotate({ description: 'Key-value pair to store extra metadata.' })

export type GoogleCloudApigeeV1Attribute = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1AttributeSchema
>

export const GoogleCloudApigeeV1GraphQLOperationSchema = Schema.Struct({
  operation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'GraphQL operation name. The name and operation type will be used to apply quotas. If no name is specified, the quota will be applied to all GraphQL operations irrespective of their operation names in the payload.',
    }),
  ),
  operationTypes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Required. GraphQL operation types. Valid values include `query` or `mutation`. **Note**: Apigee does not currently support `subscription` types.',
    }),
  ),
}).annotate({
  description: 'Represents the pairing of GraphQL operation types and the GraphQL operation name.',
})

export type GoogleCloudApigeeV1GraphQLOperation = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1GraphQLOperationSchema
>

export const GoogleCloudApigeeV1QuotaSchema = Schema.Struct({
  interval: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Time interval over which the number of request messages is calculated.',
    }),
  ),
  limit: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Upper limit allowed for the time interval and time unit specified. Requests exceeding this limit will be rejected.',
    }),
  ),
  timeUnit: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time unit defined for the `interval`. Valid values include `minute`, `hour`, `day`, or `month`. If `limit` and `interval` are valid, the default value is `hour`; otherwise, the default is null.',
    }),
  ),
}).annotate({
  description:
    'Quota contains the essential parameters needed that can be applied on the resources, methods, API source combination associated with this API product. While Quota is optional, setting it prevents requests from exceeding the provisioned parameters.',
})

export type GoogleCloudApigeeV1Quota = Schema.Schema.Type<typeof GoogleCloudApigeeV1QuotaSchema>

export const GoogleCloudApigeeV1GraphQLOperationConfigSchema = Schema.Struct({
  apiSource: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Name of the API proxy endpoint or remote service with which the GraphQL operation and quota are associated.',
    }),
  ),
  attributes: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1AttributeSchema).annotate({
      description: 'Custom attributes associated with the operation.',
    }),
  ),
  operations: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1GraphQLOperationSchema).annotate({
      description:
        'Required. List of GraphQL name/operation type pairs for the proxy or remote service to which quota will be applied. If only operation types are specified, the quota will be applied to all GraphQL requests irrespective of the GraphQL name. **Note**: Currently, you can specify only a single GraphQLOperation. Specifying more than one will cause the operation to fail.',
    }),
  ),
  quota: Schema.optionalKey(
    GoogleCloudApigeeV1QuotaSchema.annotate({
      description:
        'Quota parameters to be enforced for the resources, methods, and API source combination. If none are specified, quota enforcement will not be done.',
    }),
  ),
}).annotate({
  description:
    'Binds the resources in a proxy or remote service with the GraphQL operation and its associated quota enforcement.',
})

export type GoogleCloudApigeeV1GraphQLOperationConfig = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1GraphQLOperationConfigSchema
>

export const GoogleCloudApigeeV1GraphQLOperationGroupSchema = Schema.Struct({
  operationConfigType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Flag that specifies whether the configuration is for Apigee API proxy or a remote service. Valid values include `proxy` or `remoteservice`. Defaults to `proxy`. Set to `proxy` when Apigee API proxies are associated with the API product. Set to `remoteservice` when non-Apigee proxies like Istio-Envoy are associated with the API product.',
    }),
  ),
  operationConfigs: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1GraphQLOperationConfigSchema).annotate({
      description:
        'Required. List of operation configurations for either Apigee API proxies or other remote services that are associated with this API product.',
    }),
  ),
}).annotate({
  description:
    'List of graphQL operation configuration details associated with Apigee API proxies or remote services. Remote services are non-Apigee proxies, such as Istio-Envoy.',
})

export type GoogleCloudApigeeV1GraphQLOperationGroup = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1GraphQLOperationGroupSchema
>

export const GoogleCloudApigeeV1OperationSchema = Schema.Struct({
  methods: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'methods refers to the REST verbs as in https://www.w3.org/Protocols/rfc2616/rfc2616-sec9.html. When none specified, all verb types are allowed.',
    }),
  ),
  resource: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. REST resource path associated with the API proxy or remote service.',
    }),
  ),
}).annotate({
  description:
    'Represents the pairing of REST resource path and the actions (verbs) allowed on the resource path.',
})

export type GoogleCloudApigeeV1Operation = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1OperationSchema
>

export const GoogleCloudApigeeV1OperationConfigSchema = Schema.Struct({
  apiSource: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Name of the API proxy or remote service with which the resources, methods, and quota are associated.',
    }),
  ),
  attributes: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1AttributeSchema).annotate({
      description: 'Custom attributes associated with the operation.',
    }),
  ),
  operations: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1OperationSchema).annotate({
      description:
        'List of resource/method pairs for the API proxy or remote service to which quota will applied. **Note**: Currently, you can specify only a single resource/method pair. The call will fail if more than one resource/method pair is provided.',
    }),
  ),
  quota: Schema.optionalKey(
    GoogleCloudApigeeV1QuotaSchema.annotate({
      description:
        'Quota parameters to be enforced for the resources, methods, and API source combination. If none are specified, quota enforcement will not be done.',
    }),
  ),
}).annotate({
  description:
    'Binds the resources in an API proxy or remote service with the allowed REST methods and associated quota enforcement.',
})

export type GoogleCloudApigeeV1OperationConfig = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1OperationConfigSchema
>

export const GoogleCloudApigeeV1OperationGroupSchema = Schema.Struct({
  operationConfigType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Flag that specifes whether the configuration is for Apigee API proxy or a remote service. Valid values include `proxy` or `remoteservice`. Defaults to `proxy`. Set to `proxy` when Apigee API proxies are associated with the API product. Set to `remoteservice` when non-Apigee proxies like Istio-Envoy are associated with the API product.',
    }),
  ),
  operationConfigs: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1OperationConfigSchema).annotate({
      description:
        'Required. List of operation configurations for either Apigee API proxies or other remote services that are associated with this API product.',
    }),
  ),
}).annotate({
  description:
    'List of operation configuration details associated with Apigee API proxies or remote services. Remote services are non-Apigee proxies, such as Istio-Envoy.',
})

export type GoogleCloudApigeeV1OperationGroup = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1OperationGroupSchema
>

export const GoogleCloudApigeeV1ApiProductSchema = Schema.Struct({
  apiResources: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Comma-separated list of API resources to be bundled in the API product. By default, the resource paths are mapped from the `proxy.pathsuffix` variable. The proxy path suffix is defined as the URI fragment following the ProxyEndpoint base path. For example, if the `apiResources` element is defined to be `/forecastrss` and the base path defined for the API proxy is `/weather`, then only requests to `/weather/forecastrss` are permitted by the API product. You can select a specific path, or you can select all subpaths with the following wildcard: - `/**`: Indicates that all sub-URIs are included. - `/*` : Indicates that only URIs one level down are included. By default, / supports the same resources as /** as well as the base path defined by the API proxy. For example, if the base path of the API proxy is `/v1/weatherapikey`, then the API product supports requests to `/v1/weatherapikey` and to any sub-URIs, such as `/v1/weatherapikey/forecastrss`, `/v1/weatherapikey/region/CA`, and so on. For more information, see Managing API products.',
    }),
  ),
  approvalType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Flag that specifies how API keys are approved to access the APIs defined by the API product. If set to `manual`, the consumer key is generated and returned in "pending" state. In this case, the API keys won\'t work until they have been explicitly approved. If set to `auto`, the consumer key is generated and returned in "approved" state and can be used immediately. **Note:** Typically, `auto` is used to provide access to free or trial API products that provide limited quota or capabilities.',
    }),
  ),
  attributes: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1AttributeSchema).annotate({
      description:
        'Array of attributes that may be used to extend the default API product profile with customer-specific metadata. You can specify a maximum of 18 attributes. Use this property to specify the access level of the API product as either `public`, `private`, or `internal`. Only products marked `public` are available to developers in the Apigee developer portal. For example, you can set a product to `internal` while it is in development and then change access to `public` when it is ready to release on the portal. API products marked as `private` do not appear on the portal, but can be accessed by external developers.',
    }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Response only. Creation time of this environment as milliseconds since epoch.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Description of the API product. Include key information about the API product that is not captured by other fields.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name displayed in the UI or developer portal to developers registering for API access.',
    }),
  ),
  environments: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Comma-separated list of environment names to which the API product is bound. Requests to environments that are not listed are rejected. By specifying one or more environments, you can bind the resources listed in the API product to a specific environment, preventing developers from accessing those resources through API proxies deployed in another environment. This setting is used, for example, to prevent resources associated with API proxies in `prod` from being accessed by API proxies deployed in `test`.',
    }),
  ),
  graphqlOperationGroup: Schema.optionalKey(
    GoogleCloudApigeeV1GraphQLOperationGroupSchema.annotate({
      description:
        'Configuration used to group Apigee proxies or remote services with graphQL operation name, graphQL operation type and quotas. This grouping allows us to precisely set quota for a particular combination of graphQL name and operation type for a particular proxy request. If graphQL name is not set, this would imply quota will be applied on all graphQL requests matching the operation type.',
    }),
  ),
  lastModifiedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Response only. Modified time of this environment as milliseconds since epoch.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Internal name of the API product. Characters you can use in the name are restricted to: `A-Z0-9._\\-$ %`. **Note:** The internal name cannot be edited when updating the API product.',
    }),
  ),
  operationGroup: Schema.optionalKey(
    GoogleCloudApigeeV1OperationGroupSchema.annotate({
      description:
        'Configuration used to group Apigee proxies or remote services with resources, method types, and quotas. The resource refers to the resource URI (excluding the base path). With this grouping, the API product creator is able to fine-tune and give precise control over which REST methods have access to specific resources and how many calls can be made (using the `quota` setting). **Note:** The `api_resources` setting cannot be specified for both the API product and operation group; otherwise the call will fail.',
    }),
  ),
  proxies: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Comma-separated list of API proxy names to which this API product is bound. By specifying API proxies, you can associate resources in the API product with specific API proxies, preventing developers from accessing those resources through other API proxies. Apigee rejects requests to API proxies that are not listed. **Note:** The API proxy names must already exist in the specified environment as they will be validated upon creation.',
    }),
  ),
  quota: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Number of request messages permitted per app by this API product for the specified `quotaInterval` and `quotaTimeUnit`. For example, a `quota` of 50, for a `quotaInterval` of 12 and a `quotaTimeUnit` of hours means 50 requests are allowed every 12 hours.',
    }),
  ),
  quotaCounterScope: Schema.optionalKey(
    Schema.Literals(['QUOTA_COUNTER_SCOPE_UNSPECIFIED', 'PROXY', 'OPERATION']).annotate({
      description:
        'Scope of the quota decides how the quota counter gets applied and evaluate for quota violation. If the Scope is set as PROXY, then all the operations defined for the APIproduct that are associated with the same proxy will share the same quota counter set at the APIproduct level, making it a global counter at a proxy level. If the Scope is set as OPERATION, then each operations get the counter set at the API product dedicated, making it a local counter. Note that, the QuotaCounterScope applies only when an operation does not have dedicated quota set for itself.',
    }),
  ),
  quotaInterval: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Time interval over which the number of request messages is calculated.',
    }),
  ),
  quotaTimeUnit: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time unit defined for the `quotaInterval`. Valid values include `minute`, `hour`, `day`, or `month`.',
    }),
  ),
  scopes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Comma-separated list of OAuth scopes that are validated at runtime. Apigee validates that the scopes in any access token presented match the scopes defined in the OAuth policy associated with the API product.',
    }),
  ),
})

export type GoogleCloudApigeeV1ApiProduct = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1ApiProductSchema
>

export const GoogleCloudApigeeV1ApiProductRefSchema = Schema.Struct({
  apiproduct: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the API product.' }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Status of the API product. Valid values are `approved` or `revoked`.',
    }),
  ),
})

export type GoogleCloudApigeeV1ApiProductRef = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1ApiProductRefSchema
>

export const GoogleCloudApigeeV1EntityMetadataSchema = Schema.Struct({
  createdAt: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Time at which the API proxy was created, in milliseconds since epoch.',
    }),
  ),
  lastModifiedAt: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time at which the API proxy was most recently modified, in milliseconds since epoch.',
    }),
  ),
  subType: Schema.optionalKey(
    Schema.String.annotate({ description: 'The type of entity described' }),
  ),
}).annotate({ description: 'Metadata common to many entities in this API.' })

export type GoogleCloudApigeeV1EntityMetadata = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1EntityMetadataSchema
>

export const GoogleCloudApigeeV1ApiProxySchema = Schema.Struct({
  apiProxyType: Schema.optionalKey(
    Schema.Literals(['API_PROXY_TYPE_UNSPECIFIED', 'PROGRAMMABLE', 'CONFIGURABLE']).annotate({
      description: 'Output only. The type of the API proxy.',
      readOnly: true,
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'User labels applied to this API Proxy.',
    }),
  ),
  latestRevisionId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The id of the most recently created revision for this api proxy.',
      readOnly: true,
    }),
  ),
  metaData: Schema.optionalKey(
    GoogleCloudApigeeV1EntityMetadataSchema.annotate({
      description: 'Output only. Metadata describing the API proxy.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. Name of the API proxy.', readOnly: true }),
  ),
  readOnly: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. Whether this proxy is read-only. A read-only proxy cannot have new revisions created through calls to CreateApiProxyRevision. A proxy is read-only if it was generated by an archive.',
      readOnly: true,
    }),
  ),
  revision: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Output only. List of revisions defined for the API proxy.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Metadata describing the API proxy' })

export type GoogleCloudApigeeV1ApiProxy = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1ApiProxySchema
>

export const GoogleCloudApigeeV1ConfigVersionSchema = Schema.Struct({
  majorVersion: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Major version of the API proxy configuration schema.',
    }),
  ),
  minorVersion: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Minor version of the API proxy configuration schema.',
    }),
  ),
}).annotate({
  description: 'Version of the API proxy configuration schema. Currently, only 4.0 is supported.',
})

export type GoogleCloudApigeeV1ConfigVersion = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1ConfigVersionSchema
>

export const GoogleCloudApigeeV1ResourceFileSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'ID of the resource file.' })),
  type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Resource file type. {{ resource_file_type }}' }),
  ),
}).annotate({ description: 'Metadata about a resource file.' })

export type GoogleCloudApigeeV1ResourceFile = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1ResourceFileSchema
>

export const GoogleCloudApigeeV1ResourceFilesSchema = Schema.Struct({
  resourceFile: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1ResourceFileSchema).annotate({
      description: 'List of resource files.',
    }),
  ),
}).annotate({ description: 'List of resource files.' })

export type GoogleCloudApigeeV1ResourceFiles = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1ResourceFilesSchema
>

export const GoogleCloudApigeeV1ApiProxyRevisionSchema = Schema.Struct({
  archive: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The archive that generated this proxy revision. This field is only present on proxy revisions that were generated by an archive. Proxies generated by archives cannot be updated, deleted, or deployed to other environments. Format: `organizations/*/environments/*/archiveDeployments/*`',
      readOnly: true,
    }),
  ),
  basepaths: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Base URL of the API proxy.' }),
  ),
  configurationVersion: Schema.optionalKey(
    GoogleCloudApigeeV1ConfigVersionSchema.annotate({
      description:
        'Version of the API proxy configuration schema to which the API proxy conforms. Currently, the only supported value is 4.0 (`majorVersion.minorVersion`). This setting may be used in the future to track the evolution of the API proxy format.',
    }),
  ),
  contextInfo: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Revision number, app name, and organization for the API proxy.',
    }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Time that the API proxy revision was created in milliseconds since epoch.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of the API proxy revision.' }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Human-readable name of the API proxy.' }),
  ),
  entityMetaDataAsProperties: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Metadata describing the API proxy revision as a key-value map.',
    }),
  ),
  integrationEndpoints: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "List of IntegrationEndpoints in the '/integration-endpoints' directory of the API proxy. This is a 'manifest' setting designed to provide visibility into the contents of the API proxy.",
    }),
  ),
  lastModifiedAt: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time that the API proxy revision was last modified in milliseconds since epoch.',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the API proxy.' })),
  policies: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of policy names included in the API proxy revision..',
    }),
  ),
  proxies: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of proxy names included in the API proxy revision.',
    }),
  ),
  proxyEndpoints: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "List of ProxyEndpoints in the `/proxies` directory of the API proxy. Typically, this element is included only when the API proxy was created using the Edge UI. This is a 'manifest' setting designed to provide visibility into the contents of the API proxy.",
    }),
  ),
  resourceFiles: Schema.optionalKey(
    GoogleCloudApigeeV1ResourceFilesSchema.annotate({
      description: 'List of resource files included in the API proxy revision.',
    }),
  ),
  resources: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'List of the resources included in the API proxy revision formatted as "{type}://{name}".',
    }),
  ),
  revision: Schema.optionalKey(Schema.String.annotate({ description: 'API proxy revision.' })),
  sharedFlows: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of the shared flows included in the API proxy revision.',
    }),
  ),
  spec: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'OpenAPI Specification that is associated with the API proxy. The value is set to a URL or to a path in the specification store.',
    }),
  ),
  targetEndpoints: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "List of TargetEndpoints in the `/targets` directory of the API proxy. Typically, this element is included only when the API proxy was created using the Edge UI. This is a 'manifest' setting designed to provide visibility into the contents of the API proxy.",
    }),
  ),
  targetServers: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "List of TargetServers referenced in any TargetEndpoint in the API proxy. Typically, you will see this element only when the API proxy was created using the Edge UI. This is a 'manifest' setting designed to provide visibility into the contents of the API proxy.",
    }),
  ),
  targets: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of the targets included in the API proxy revision.',
    }),
  ),
  teams: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of the teams included in the API proxy revision.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Type. Set to `Application`. Maintained for compatibility with the Apigee Edge API.',
    }),
  ),
}).annotate({ description: 'API proxy revision.' })

export type GoogleCloudApigeeV1ApiProxyRevision = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1ApiProxyRevisionSchema
>

export const GoogleCloudApigeeV1ApiResponseWrapperSchema = Schema.Struct({
  errorCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID that can be used to find errors in the log files.' }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of the operation.' }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID that can be used to find request details in the log files.',
    }),
  ),
  status: Schema.optionalKey(Schema.String.annotate({ description: 'Status of the operation.' })),
})

export type GoogleCloudApigeeV1ApiResponseWrapper = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1ApiResponseWrapperSchema
>

export const GoogleCloudApigeeV1ApiSecurityRuntimeConfigSchema = Schema.Struct({
  location: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A list of up to 5 Cloud Storage Blobs that contain SecurityActions.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the environment API Security Runtime configuration resource. Format: `organizations/{org}/environments/{env}/apiSecurityRuntimeConfig`',
    }),
  ),
  revisionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Revision ID of the API Security Runtime configuration. The higher the value, the more recently the configuration was deployed.',
    }),
  ),
  uid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique ID for the API Security Runtime configuration. The ID will only change if the environment is deleted and recreated.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Time that the API Security Runtime configuration was updated.',
    }),
  ),
}).annotate({
  description:
    'Response for GetApiSecurityRuntimeConfig[EnvironmentService.GetApiSecurityRuntimeConfig].',
})

export type GoogleCloudApigeeV1ApiSecurityRuntimeConfig = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1ApiSecurityRuntimeConfigSchema
>

export const GoogleCloudApigeeV1CredentialSchema = Schema.Struct({
  apiProducts: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1ApiProductRefSchema).annotate({
      description: 'List of API products this credential can be used for.',
    }),
  ),
  attributes: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1AttributeSchema).annotate({
      description: 'List of attributes associated with this credential.',
    }),
  ),
  consumerKey: Schema.optionalKey(Schema.String.annotate({ description: 'Consumer key.' })),
  consumerSecret: Schema.optionalKey(Schema.String.annotate({ description: 'Secret key.' })),
  expiresAt: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Time the credential will expire in milliseconds since epoch.',
    }),
  ),
  issuedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Time the credential was issued in milliseconds since epoch.',
    }),
  ),
  scopes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'List of scopes to apply to the app. Specified scopes must already exist on the API product that you associate with the app.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Status of the credential. Valid values include `approved` or `revoked`.',
    }),
  ),
})

export type GoogleCloudApigeeV1Credential = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1CredentialSchema
>

export const GoogleCloudApigeeV1AppSchema = Schema.Struct({
  apiProducts: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1ApiProductRefSchema).annotate({
      description: 'List of API products associated with the app.',
    }),
  ),
  appId: Schema.optionalKey(Schema.String.annotate({ description: 'ID of the app.' })),
  attributes: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1AttributeSchema).annotate({
      description: 'List of attributes.',
    }),
  ),
  callbackUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Callback URL used by OAuth 2.0 authorization servers to communicate authorization codes back to apps.',
    }),
  ),
  companyName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the company that owns the app.' }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Unix time when the app was created.',
      readOnly: true,
    }),
  ),
  credentials: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1CredentialSchema).annotate({
      description:
        'Output only. Set of credentials for the app. Credentials are API key/secret pairs associated with API products.',
      readOnly: true,
    }),
  ),
  developerId: Schema.optionalKey(Schema.String.annotate({ description: 'ID of the developer.' })),
  keyExpiresIn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Duration, in milliseconds, of the consumer key that will be generated for the app. The default value, -1, indicates an infinite validity period. Once set, the expiration can't be updated. json key: keyExpiresIn",
    }),
  ),
  lastModifiedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Last modified time as milliseconds since epoch.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the app.' })),
  scopes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Scopes to apply to the app. The specified scope names must already exist on the API product that you associate with the app.',
    }),
  ),
  status: Schema.optionalKey(Schema.String.annotate({ description: 'Status of the credential.' })),
})

export type GoogleCloudApigeeV1App = Schema.Schema.Type<typeof GoogleCloudApigeeV1AppSchema>

export const GoogleCloudApigeeV1ArchiveDeploymentSchema = Schema.Struct({
  createdAt: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The time at which the Archive Deployment was created in milliseconds since the epoch.',
      readOnly: true,
    }),
  ),
  gcsUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Input only. The Google Cloud Storage signed URL returned from GenerateUploadUrl and used to upload the Archive zip file.',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'User-supplied key-value pairs used to organize ArchiveDeployments. Label keys must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: \\p{Ll}\\p{Lo}{0,62} Label values must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: [\\p{Ll}\\p{Lo}\\p{N}_-]{0,63} No more than 64 labels can be associated with a given store.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the Archive Deployment in the following format: `organizations/{org}/environments/{env}/archiveDeployments/{id}`.',
    }),
  ),
  operation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. A reference to the LRO that created this Archive Deployment in the following format: `organizations/{org}/operations/{id}`',
      readOnly: true,
    }),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The time at which the Archive Deployment was updated in milliseconds since the epoch.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Archive Deployment information.' })

export type GoogleCloudApigeeV1ArchiveDeployment = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1ArchiveDeploymentSchema
>

export const GoogleCloudApigeeV1QueryMetadataSchema = Schema.Struct({
  dimensions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Dimensions of the AsyncQuery.' }),
  ),
  endTimestamp: Schema.optionalKey(
    Schema.String.annotate({ description: 'End timestamp of the query range.' }),
  ),
  metrics: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Metrics of the AsyncQuery. Example: ["name:message_count,func:sum,alias:sum_message_count"]',
    }),
  ),
  outputFormat: Schema.optionalKey(Schema.String.annotate({ description: 'Output format.' })),
  startTimestamp: Schema.optionalKey(
    Schema.String.annotate({ description: 'Start timestamp of the query range.' }),
  ),
  timeUnit: Schema.optionalKey(Schema.String.annotate({ description: 'Query GroupBy time unit.' })),
})

export type GoogleCloudApigeeV1QueryMetadata = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1QueryMetadataSchema
>

export const GoogleCloudApigeeV1AsyncQueryResultSchema = Schema.Struct({
  expires: Schema.optionalKey(
    Schema.String.annotate({ description: 'Query result will be unaccessable after this time.' }),
  ),
  self: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Self link of the query results. Example: `/organizations/myorg/environments/myenv/queries/9cfc0d85-0f30-46d6-ae6f-318d0cb961bd/result` or following format if query is running at host level: `/organizations/myorg/hostQueries/9cfc0d85-0f30-46d6-ae6f-318d0cb961bd/result`',
    }),
  ),
})

export type GoogleCloudApigeeV1AsyncQueryResult = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1AsyncQueryResultSchema
>

export const GoogleCloudApigeeV1AsyncQuerySchema = Schema.Struct({
  created: Schema.optionalKey(
    Schema.String.annotate({ description: 'Creation time of the query.' }),
  ),
  envgroupHostname: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Hostname is available only when query is executed at host level.',
    }),
  ),
  error: Schema.optionalKey(
    Schema.String.annotate({ description: 'Error is set when query fails.' }),
  ),
  executionTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ExecutionTime is available only after the query is completed.',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Asynchronous Query Name.' })),
  queryParams: Schema.optionalKey(
    GoogleCloudApigeeV1QueryMetadataSchema.annotate({
      description: 'Contains information like metrics, dimenstions etc of the AsyncQuery.',
    }),
  ),
  reportDefinitionId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Asynchronous Report ID.' }),
  ),
  result: Schema.optionalKey(
    GoogleCloudApigeeV1AsyncQueryResultSchema.annotate({
      description: 'Result is available only after the query is completed.',
    }),
  ),
  resultFileSize: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ResultFileSize is available only after the query is completed.',
    }),
  ),
  resultRows: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ResultRows is available only after the query is completed.',
    }),
  ),
  self: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Self link of the query. Example: `/organizations/myorg/environments/myenv/queries/9cfc0d85-0f30-46d6-ae6f-318d0cb961bd` or following format if query is running at host level: `/organizations/myorg/hostQueries/9cfc0d85-0f30-46d6-ae6f-318d0cb961bd`',
    }),
  ),
  state: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Query state could be "enqueued", "running", "completed", "failed".',
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({ description: 'Last updated timestamp for the query.' }),
  ),
})

export type GoogleCloudApigeeV1AsyncQuery = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1AsyncQuerySchema
>

export const GoogleCloudApigeeV1AsyncQueryResultViewSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Error code when there is a failure.',
    }),
  ),
  error: Schema.optionalKey(
    Schema.String.annotate({ description: 'Error message when there is a failure.' }),
  ),
  metadata: Schema.optionalKey(
    GoogleCloudApigeeV1QueryMetadataSchema.annotate({
      description: 'Metadata contains information like metrics, dimenstions etc of the AsyncQuery.',
    }),
  ),
  rows: Schema.optionalKey(
    Schema.Array(Schema.Unknown).annotate({
      description:
        'Rows of query result. Each row is a JSON object. Example: {sum(message_count): 1, developer_app: "(not set)",…}',
    }),
  ),
  state: Schema.optionalKey(
    Schema.String.annotate({ description: 'State of retrieving ResultView.' }),
  ),
})

export type GoogleCloudApigeeV1AsyncQueryResultView = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1AsyncQueryResultViewSchema
>

export const GoogleCloudApigeeV1AttributesSchema = Schema.Struct({
  attribute: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1AttributeSchema).annotate({
      description: 'List of attributes.',
    }),
  ),
})

export type GoogleCloudApigeeV1Attributes = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1AttributesSchema
>

export const GoogleCloudApigeeV1CanaryEvaluationMetricLabelsSchema = Schema.Struct({
  env: Schema.optionalKey(
    Schema.String.annotate({ description: 'The environment ID associated with the metrics.' }),
  ),
  instance_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The instance ID associated with the metrics. In Apigee Hybrid, the value is configured during installation.',
    }),
  ),
  location: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The location associated with the metrics.' }),
  ),
}).annotate({ description: 'Labels that can be used to filter Apigee metrics.' })

export type GoogleCloudApigeeV1CanaryEvaluationMetricLabels = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1CanaryEvaluationMetricLabelsSchema
>

export const GoogleCloudApigeeV1CanaryEvaluationSchema = Schema.Struct({
  control: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The stable version that is serving requests.',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Create time of the canary evaluation.',
      readOnly: true,
    }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({ description: "Required. End time for the evaluation's analysis." }),
  ),
  metricLabels: Schema.optionalKey(
    GoogleCloudApigeeV1CanaryEvaluationMetricLabelsSchema.annotate({
      description: 'Required. Labels used to filter the metrics used for a canary evaluation.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Name of the canary evalution.',
      readOnly: true,
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "Required. Start time for the canary evaluation's analysis.",
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'RUNNING', 'SUCCEEDED']).annotate({
      description: 'Output only. The current state of the canary evaluation.',
      readOnly: true,
    }),
  ),
  treatment: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The newer version that is serving requests.',
    }),
  ),
  verdict: Schema.optionalKey(
    Schema.Literals(['VERDICT_UNSPECIFIED', 'NONE', 'FAIL', 'PASS']).annotate({
      description:
        'Output only. The resulting verdict of the canary evaluations: NONE, PASS, or FAIL.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'CanaryEvaluation represents the canary analysis between two versions of the runtime that is serving requests.',
})

export type GoogleCloudApigeeV1CanaryEvaluation = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1CanaryEvaluationSchema
>

export const GoogleCloudApigeeV1CommonNameConfigSchema = Schema.Struct({
  matchWildCards: Schema.optionalKey(Schema.Boolean),
  name: Schema.optionalKey(Schema.String),
})

export type GoogleCloudApigeeV1CommonNameConfig = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1CommonNameConfigSchema
>

export const GoogleCloudApigeeV1ComputeEnvironmentScoresRequestFilterSchema = Schema.Struct({
  scorePath: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Return scores for this component. Example: "/org@myorg/envgroup@myenvgroup/env@myenv/proxies/proxy@myproxy/source"',
    }),
  ),
}).annotate({
  description:
    'Filter scores by component path. Used custom filter instead of AIP-160 as the use cases are highly constrained and predictable.',
})

export type GoogleCloudApigeeV1ComputeEnvironmentScoresRequestFilter = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1ComputeEnvironmentScoresRequestFilterSchema
>

export const GoogleTypeIntervalSchema = Schema.Struct({
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Exclusive end of the interval. If specified, a Timestamp matching this interval will have to be before the end.',
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Inclusive start of the interval. If specified, a Timestamp matching this interval will have to be the same or after the start.',
    }),
  ),
}).annotate({
  description:
    'Represents a time interval, encoded as a Timestamp start (inclusive) and a Timestamp end (exclusive). The start must be less than or equal to the end. When the start equals the end, the interval is empty (matches no time). When both start and end are unspecified, the interval matches any time.',
})

export type GoogleTypeInterval = Schema.Schema.Type<typeof GoogleTypeIntervalSchema>

export const GoogleCloudApigeeV1ComputeEnvironmentScoresRequestSchema = Schema.Struct({
  filters: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1ComputeEnvironmentScoresRequestFilterSchema).annotate({
      description:
        'Optional. Filters are used to filter scored components. Return all the components if no filter is mentioned. Example: [{ "scorePath": "/org@myorg/envgroup@myenvgroup/env@myenv/proxies/proxy@myproxy/source" }, { "scorePath": "/org@myorg/envgroup@myenvgroup/env@myenv/proxies/proxy@myproxy/target", }] This will return components with path: "/org@myorg/envgroup@myenvgroup/env@myenv/proxies/proxy@myproxy/source" OR "/org@myorg/envgroup@myenvgroup/env@myenv/proxies/proxy@myproxy/target"',
    }),
  ),
  pageSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional. The maximum number of subcomponents to be returned in a single page. The service may return fewer than this value. If unspecified, at most 100 subcomponents will be returned in a single page.',
    }),
  ),
  pageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. A token that can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
  timeRange: Schema.optionalKey(
    GoogleTypeIntervalSchema.annotate({
      description:
        'Required. Time range for score calculation. At most 14 days of scores will be returned.',
    }),
  ),
}).annotate({ description: 'Request for ComputeEnvironmentScores.' })

export type GoogleCloudApigeeV1ComputeEnvironmentScoresRequest = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1ComputeEnvironmentScoresRequestSchema
>

export const GoogleCloudApigeeV1ScoreComponentRecommendationActionActionContextSchema =
  Schema.Struct({
    documentationLink: Schema.optionalKey(
      Schema.String.annotate({ description: 'Documentation link for the action.' }),
    ),
  }).annotate({ description: 'Action context are all the relevant details for the action.' })

export type GoogleCloudApigeeV1ScoreComponentRecommendationActionActionContext = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1ScoreComponentRecommendationActionActionContextSchema
>

export const GoogleCloudApigeeV1ScoreComponentRecommendationActionSchema = Schema.Struct({
  actionContext: Schema.optionalKey(
    GoogleCloudApigeeV1ScoreComponentRecommendationActionActionContextSchema.annotate({
      description: 'Action context for the action.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of the action.' }),
  ),
}).annotate({ description: 'Action to improve security score.' })

export type GoogleCloudApigeeV1ScoreComponentRecommendationAction = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1ScoreComponentRecommendationActionSchema
>

export const GoogleCloudApigeeV1ScoreComponentRecommendationSchema = Schema.Struct({
  actions: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1ScoreComponentRecommendationActionSchema).annotate({
      description: 'Actions for the recommendation to improve the security score.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of the recommendation.' }),
  ),
  impact: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Potential impact of this recommendation on the overall score. This denotes how important this recommendation is to improve the score.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'Title represents recommendation title.' }),
  ),
}).annotate({ description: 'Recommendation based on security concerns and score.' })

export type GoogleCloudApigeeV1ScoreComponentRecommendation = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1ScoreComponentRecommendationSchema
>

export const GoogleCloudApigeeV1ScoreComponentSchema = Schema.Struct({
  calculateTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Time when score was calculated.' }),
  ),
  dataCaptureTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time in the requested time period when data was last captured to compute the score.',
    }),
  ),
  drilldownPaths: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'List of paths for next components.' }),
  ),
  recommendations: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1ScoreComponentRecommendationSchema).annotate({
      description: 'List of recommendations to improve API security.',
    }),
  ),
  score: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Score for the component.' }),
  ),
  scorePath: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Path of the component. Example: /org@myorg/envgroup@myenvgroup/proxies/proxy@myproxy',
    }),
  ),
}).annotate({ description: 'Component is an individual security element that is scored.' })

export type GoogleCloudApigeeV1ScoreComponent = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1ScoreComponentSchema
>

export const GoogleCloudApigeeV1ScoreSchema = Schema.Struct({
  component: Schema.optionalKey(
    GoogleCloudApigeeV1ScoreComponentSchema.annotate({
      description: 'Component containing score, recommendations and actions.',
    }),
  ),
  subcomponents: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1ScoreComponentSchema).annotate({
      description: 'List of all the drilldown score components.',
    }),
  ),
  timeRange: Schema.optionalKey(
    GoogleTypeIntervalSchema.annotate({ description: 'Start and end time for the score.' }),
  ),
}).annotate({ description: 'Represents Security Score.' })

export type GoogleCloudApigeeV1Score = Schema.Schema.Type<typeof GoogleCloudApigeeV1ScoreSchema>

export const GoogleCloudApigeeV1ComputeEnvironmentScoresResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A page token, received from a previous `ComputeScore` call. Provide this to retrieve the subsequent page.',
    }),
  ),
  scores: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1ScoreSchema).annotate({
      description: 'List of scores. One score per day.',
    }),
  ),
}).annotate({ description: 'Response for ComputeEnvironmentScores.' })

export type GoogleCloudApigeeV1ComputeEnvironmentScoresResponse = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1ComputeEnvironmentScoresResponseSchema
>

export const GoogleCloudApigeeV1CreditDeveloperBalanceRequestSchema = Schema.Struct({
  transactionAmount: Schema.optionalKey(
    GoogleTypeMoneySchema.annotate({
      description:
        'The amount of money to be credited. The wallet corresponding to the currency specified within `transaction_amount` will be updated. For example, if you specified `currency_code` within `transaction_amount` as "USD", then the amount would be added to the wallet which has the "USD" currency or if no such wallet exists, a new wallet will be created with the "USD" currency.',
    }),
  ),
  transactionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Each transaction_id uniquely identifies a credit balance request. If multiple requests are received with the same transaction_id, only one of them will be considered.',
    }),
  ),
}).annotate({ description: 'Request for CreditDeveloperBalance.' })

export type GoogleCloudApigeeV1CreditDeveloperBalanceRequest = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1CreditDeveloperBalanceRequestSchema
>

export const GoogleCloudApigeeV1CustomReportMetricSchema = Schema.Struct({
  function: Schema.optionalKey(Schema.String.annotate({ description: 'aggregate function' })),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'name of the metric' })),
}).annotate({
  description:
    'This encapsulates a metric property of the form sum(message_count) where name is message_count and function is sum',
})

export type GoogleCloudApigeeV1CustomReportMetric = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1CustomReportMetricSchema
>

export const GoogleCloudApigeeV1ReportPropertySchema = Schema.Struct({
  property: Schema.optionalKey(Schema.String.annotate({ description: 'name of the property' })),
  value: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1AttributeSchema).annotate({ description: 'property values' }),
  ),
})

export type GoogleCloudApigeeV1ReportProperty = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1ReportPropertySchema
>

export const GoogleCloudApigeeV1CustomReportSchema = Schema.Struct({
  chartType: Schema.optionalKey(
    Schema.String.annotate({ description: 'This field contains the chart type for the report' }),
  ),
  comments: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Legacy field: not used. This field contains a list of comments associated with custom report',
    }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Unix time when the app was created json key: createdAt',
      readOnly: true,
    }),
  ),
  dimensions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'This contains the list of dimensions for the report',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'This is the display name for the report' }),
  ),
  environment: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. Environment name', readOnly: true }),
  ),
  filter: Schema.optionalKey(
    Schema.String.annotate({ description: 'This field contains the filter expression' }),
  ),
  fromTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Legacy field: not used. Contains the from time for the report',
    }),
  ),
  lastModifiedAt: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Modified time of this entity as milliseconds since epoch. json key: lastModifiedAt',
      readOnly: true,
    }),
  ),
  lastViewedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Last viewed time of this entity as milliseconds since epoch',
      readOnly: true,
    }),
  ),
  limit: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Legacy field: not used This field contains the limit for the result retrieved',
    }),
  ),
  metrics: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1CustomReportMetricSchema).annotate({
      description: 'Required. This contains the list of metrics',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Unique identifier for the report T his is a legacy field used to encode custom report unique id',
    }),
  ),
  offset: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Legacy field: not used. This field contains the offset for the data',
    }),
  ),
  organization: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. Organization name', readOnly: true }),
  ),
  properties: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1ReportPropertySchema).annotate({
      description: 'This field contains report properties such as ui metadata etc.',
    }),
  ),
  sortByCols: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Legacy field: not used much. Contains the list of sort by columns',
    }),
  ),
  sortOrder: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Legacy field: not used much. Contains the sort order for the sort columns',
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Legacy field: not used. This field contains a list of tags associated with custom report',
    }),
  ),
  timeUnit: Schema.optionalKey(
    Schema.String.annotate({
      description: 'This field contains the time unit of aggregation for the report',
    }),
  ),
  toTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Legacy field: not used. Contains the end time for the report',
    }),
  ),
  topk: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Legacy field: not used. This field contains the top k parameter value for restricting the result',
    }),
  ),
})

export type GoogleCloudApigeeV1CustomReport = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1CustomReportSchema
>

export const GoogleCloudApigeeV1DataCollectorSchema = Schema.Struct({
  createdAt: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The time at which the data collector was created in milliseconds since the epoch.',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'A description of the data collector.' }),
  ),
  lastModifiedAt: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The time at which the Data Collector was last updated in milliseconds since the epoch.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID of the data collector. Must begin with `dc_`.' }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'TYPE_UNSPECIFIED',
      'INTEGER',
      'FLOAT',
      'STRING',
      'BOOLEAN',
      'DATETIME',
    ]).annotate({ description: 'Immutable. The type of data this data collector will collect.' }),
  ),
}).annotate({ description: 'Data collector configuration.' })

export type GoogleCloudApigeeV1DataCollector = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1DataCollectorSchema
>

export const GoogleCloudApigeeV1DataCollectorConfigSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the data collector in the following format: `organizations/{org}/datacollectors/{datacollector}`',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'TYPE_UNSPECIFIED',
      'INTEGER',
      'FLOAT',
      'STRING',
      'BOOLEAN',
      'DATETIME',
    ]).annotate({ description: 'Data type accepted by the data collector.' }),
  ),
}).annotate({ description: 'Data collector and its configuration.' })

export type GoogleCloudApigeeV1DataCollectorConfig = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1DataCollectorConfigSchema
>

export const GoogleCloudApigeeV1DatastoreConfigSchema = Schema.Struct({
  bucketName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the Cloud Storage bucket. Required for `gcs` target_type.',
    }),
  ),
  datasetName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'BigQuery dataset name Required for `bigquery` target_type.',
    }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Path of Cloud Storage bucket Required for `gcs` target_type.',
    }),
  ),
  projectId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. GCP project in which the datastore exists' }),
  ),
  tablePrefix: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Prefix of BigQuery table Required for `bigquery` target_type.',
    }),
  ),
}).annotate({ description: 'Configuration detail for datastore' })

export type GoogleCloudApigeeV1DatastoreConfig = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1DatastoreConfigSchema
>

export const GoogleCloudApigeeV1DatastoreSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Datastore create time, in milliseconds since the epoch of 1970-01-01T00:00:00Z',
      readOnly: true,
    }),
  ),
  datastoreConfig: Schema.optionalKey(
    GoogleCloudApigeeV1DatastoreConfigSchema.annotate({ description: 'Datastore Configurations.' }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Display name in UI' }),
  ),
  lastUpdateTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Datastore last update time, in milliseconds since the epoch of 1970-01-01T00:00:00Z',
      readOnly: true,
    }),
  ),
  org: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Organization that the datastore belongs to',
      readOnly: true,
    }),
  ),
  self: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Resource link of Datastore. Example: `/organizations/{org}/analytics/datastores/{uuid}`',
      readOnly: true,
    }),
  ),
  targetType: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Destination storage type. Supported types `gcs` or `bigquery`.',
    }),
  ),
}).annotate({
  description:
    'The data store defines the connection to export data repository (Cloud Storage, BigQuery), including the credentials used to access the data repository.',
})

export type GoogleCloudApigeeV1Datastore = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1DatastoreSchema
>

export const GoogleCloudApigeeV1DateRangeSchema = Schema.Struct({
  end: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. End date (exclusive) of the data to export in the format `yyyy-mm-dd`. The date range ends at 00:00:00 UTC on the end date- which will not be in the output.',
    }),
  ),
  start: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Start date of the data to export in the format `yyyy-mm-dd`. The date range begins at 00:00:00 UTC on the start date.',
    }),
  ),
}).annotate({ description: 'Date range of the data to export.' })

export type GoogleCloudApigeeV1DateRange = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1DateRangeSchema
>

export const GoogleCloudApigeeV1DebugMaskSchema = Schema.Struct({
  faultJSONPaths: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'List of JSON paths that specify the JSON elements to be filtered from JSON payloads in error flows.',
    }),
  ),
  faultXPaths: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'List of XPaths that specify the XML elements to be filtered from XML payloads in error flows.',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the debug mask.' })),
  namespaces: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Map of namespaces to URIs.',
    }),
  ),
  requestJSONPaths: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'List of JSON paths that specify the JSON elements to be filtered from JSON request message payloads.',
    }),
  ),
  requestXPaths: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'List of XPaths that specify the XML elements to be filtered from XML request message payloads.',
    }),
  ),
  responseJSONPaths: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'List of JSON paths that specify the JSON elements to be filtered from JSON response message payloads.',
    }),
  ),
  responseXPaths: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'List of XPaths that specify the XML elements to be filtered from XML response message payloads.',
    }),
  ),
  variables: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of variables that should be masked from the debug output.',
    }),
  ),
})

export type GoogleCloudApigeeV1DebugMask = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1DebugMaskSchema
>

export const GoogleCloudApigeeV1DebugSessionSchema = Schema.Struct({
  count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Optional. The number of request to be traced. Min = 1, Max = 15, Default = 10.',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The first transaction creation timestamp, recorded by UAP.',
      readOnly: true,
    }),
  ),
  filter: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. A conditional statement which is evaluated against the request message to determine if it should be traced. Syntax matches that of on API Proxy bundle flow Condition.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'A unique ID for this DebugSession.' }),
  ),
  timeout: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The time in seconds after which this DebugSession should end. This value will override the value in query param, if both are provided.',
    }),
  ),
  tracesize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional. The maximum number of bytes captured from the response payload. Min = 0, Max = 5120, Default = 5120.',
    }),
  ),
  validity: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "Optional. The length of time, in seconds, that this debug session is valid, starting from when it's received in the control plane. Min = 1, Max = 15, Default = 10.",
    }),
  ),
})

export type GoogleCloudApigeeV1DebugSession = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1DebugSessionSchema
>

export const GoogleCloudApigeeV1PropertySchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The property key' })),
  value: Schema.optionalKey(Schema.String.annotate({ description: 'The property value' })),
}).annotate({ description: 'A single property entry in the Properties message.' })

export type GoogleCloudApigeeV1Property = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1PropertySchema
>

export const GoogleCloudApigeeV1PropertiesSchema = Schema.Struct({
  property: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1PropertySchema).annotate({
      description: 'List of all properties in the object',
    }),
  ),
}).annotate({
  description:
    'Message for compatibility with legacy Edge specification for Java Properties object in JSON.',
})

export type GoogleCloudApigeeV1Properties = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1PropertiesSchema
>

export const GoogleCloudApigeeV1ResultSchema = Schema.Struct({
  ActionResult: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Type of the action result. Can be one of the five: DebugInfo, RequestMessage, ResponseMessage, ErrorMessage, VariableAccess',
    }),
  ),
  accessList: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1AccessSchema).annotate({
      description:
        'A list of variable access actions agaist the api proxy. Supported values: Get, Set, Remove.',
    }),
  ),
  content: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Error message content. for example, "content" : "{\\"fault\\":{\\"faultstring\\":\\"API timed out\\",\\"detail\\":{\\"errorcode\\":\\"flow.APITimedOut\\"}}}"',
    }),
  ),
  headers: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1PropertySchema).annotate({
      description:
        'A list of HTTP headers. for example, \'"headers" : [ { "name" : "Content-Length", "value" : "83" }, { "name" : "Content-Type", "value" : "application/json" } ]\'',
    }),
  ),
  properties: Schema.optionalKey(
    GoogleCloudApigeeV1PropertiesSchema.annotate({
      description: 'Name value pairs used for DebugInfo ActionResult.',
    }),
  ),
  reasonPhrase: Schema.optionalKey(Schema.String.annotate({ description: 'HTTP response phrase' })),
  statusCode: Schema.optionalKey(Schema.String.annotate({ description: 'HTTP response code' })),
  timestamp: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Timestamp of when the result is recorded. Its format is dd-mm-yy hh:mm:ss:xxx. For example, `"timestamp" : "12-08-19 00:31:59:960"`',
    }),
  ),
  uRI: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The relative path of the api proxy. for example, `"uRI" : "/iloveapis"`',
    }),
  ),
  verb: Schema.optionalKey(Schema.String.annotate({ description: 'HTTP method verb' })),
}).annotate({
  description:
    'Result is short for "action result", could be different types identified by "action_result" field. Supported types: 1. DebugInfo : generic debug info collected by runtime recorded as a list of properties. For example, the contents could be virtual host info, state change result, or execution metadata. Required fields : properties, timestamp 2. RequestMessage: information of a http request. Contains headers, request URI and http methods type.Required fields : headers, uri, verb 3. ResponseMessage: information of a http response. Contains headers, reason phrase and http status code. Required fields : headers, reasonPhrase, statusCode 4. ErrorMessage: information of a http error message. Contains detail error message, reason phrase and status code. Required fields : content, headers, reasonPhrase, statusCode 5. VariableAccess: a list of variable access actions, can be Get, Set and Remove. Required fields : accessList',
})

export type GoogleCloudApigeeV1Result = Schema.Schema.Type<typeof GoogleCloudApigeeV1ResultSchema>

export const GoogleCloudApigeeV1PointSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of a step in the transaction.' }),
  ),
  results: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1ResultSchema).annotate({
      description: 'List of results extracted from a given debug point.',
    }),
  ),
}).annotate({
  description:
    'Point is a group of information collected by runtime plane at critical points of the message flow of the processed API request. This is a list of supported point IDs, categorized to three major buckets. For each category, debug points that we are currently supporting are listed below: - Flow status debug points: StateChange FlowInfo Condition Execution DebugMask Error - Flow control debug points: FlowCallout Paused Resumed FlowReturn BreakFlow Error - Runtime debug points: ScriptExecutor FlowCalloutStepDefinition CustomTarget StepDefinition Oauth2ServicePoint RaiseFault NodeJS The detail information of the given debug point is stored in a list of results.',
})

export type GoogleCloudApigeeV1Point = Schema.Schema.Type<typeof GoogleCloudApigeeV1PointSchema>

export const GoogleCloudApigeeV1DebugSessionTransactionSchema = Schema.Struct({
  completed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Flag indicating whether a transaction is completed or not',
    }),
  ),
  point: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1PointSchema).annotate({
      description:
        'List of debug data collected by runtime plane at various defined points in the flow.',
    }),
  ),
}).annotate({
  description:
    'A transaction contains all of the debug information of the entire message flow of an API call processed by the runtime plane. The information is collected and recorded at critical points of the message flow in the runtime apiproxy.',
})

export type GoogleCloudApigeeV1DebugSessionTransaction = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1DebugSessionTransactionSchema
>

export const GoogleCloudApigeeV1DeleteCustomReportResponseSchema = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'The response contains only a message field.' }),
  ),
})

export type GoogleCloudApigeeV1DeleteCustomReportResponse = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1DeleteCustomReportResponseSchema
>

export const GoogleRpcStatusSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The status code, which should be an enum value of google.rpc.Code.',
    }),
  ),
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Record(
        Schema.String,
        Schema.Unknown.annotate({
          description: 'Properties of the object. Contains field @type with type URL.',
        }),
      ),
    ).annotate({
      description:
        'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
    }),
  ),
}).annotate({
  description:
    'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
})

export type GoogleRpcStatus = Schema.Schema.Type<typeof GoogleRpcStatusSchema>

export const GoogleCloudApigeeV1InstanceDeploymentStatusDeployedRevisionSchema = Schema.Struct({
  percentage: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Percentage of MP replicas reporting this revision.',
    }),
  ),
  revision: Schema.optionalKey(
    Schema.String.annotate({ description: 'API proxy revision reported as deployed.' }),
  ),
}).annotate({ description: 'Revisions deployed in the MPs.' })

export type GoogleCloudApigeeV1InstanceDeploymentStatusDeployedRevision = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1InstanceDeploymentStatusDeployedRevisionSchema
>

export const GoogleCloudApigeeV1InstanceDeploymentStatusDeployedRouteSchema = Schema.Struct({
  basepath: Schema.optionalKey(
    Schema.String.annotate({ description: 'Base path in the routing table.' }),
  ),
  envgroup: Schema.optionalKey(
    Schema.String.annotate({ description: 'Environment group where this route is installed.' }),
  ),
  environment: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Destination environment. This will be empty if the route is not yet reported.',
    }),
  ),
  percentage: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Percentage of ingress replicas reporting this route.',
    }),
  ),
}).annotate({ description: 'Route deployed in the ingress routing table.' })

export type GoogleCloudApigeeV1InstanceDeploymentStatusDeployedRoute = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1InstanceDeploymentStatusDeployedRouteSchema
>

export const GoogleCloudApigeeV1InstanceDeploymentStatusSchema = Schema.Struct({
  deployedRevisions: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1InstanceDeploymentStatusDeployedRevisionSchema).annotate({
      description: 'Revisions currently deployed in MPs.',
    }),
  ),
  deployedRoutes: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1InstanceDeploymentStatusDeployedRouteSchema).annotate({
      description:
        'Current routes deployed in the ingress routing table. A route which is missing will appear in `missing_routes`.',
    }),
  ),
  instance: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID of the instance reporting the status.' }),
  ),
}).annotate({ description: 'The status of a deployment as reported by a single instance.' })

export type GoogleCloudApigeeV1InstanceDeploymentStatus = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1InstanceDeploymentStatusSchema
>

export const GoogleCloudApigeeV1PodStatusSchema = Schema.Struct({
  appVersion: Schema.optionalKey(
    Schema.String.annotate({ description: 'Version of the application running in the pod.' }),
  ),
  deploymentStatus: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Status of the deployment. Valid values include: - `deployed`: Successful. - `error` : Failed. - `pending` : Pod has not yet reported on the deployment.',
    }),
  ),
  deploymentStatusTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Time the deployment status was reported in milliseconds since epoch.',
    }),
  ),
  deploymentTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Time the proxy was deployed in milliseconds since epoch.',
    }),
  ),
  podName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the pod which is reporting the status.' }),
  ),
  podStatus: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Overall status of the pod (not this specific deployment). Valid values include: - `active`: Up to date. - `stale` : Recently out of date. Pods that have not reported status in a long time are excluded from the output.',
    }),
  ),
  podStatusTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Time the pod status was reported in milliseconds since epoch.',
    }),
  ),
  statusCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'Code associated with the deployment status.' }),
  ),
  statusCodeDetails: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Human-readable message associated with the status code.',
    }),
  ),
})

export type GoogleCloudApigeeV1PodStatus = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1PodStatusSchema
>

export const GoogleCloudApigeeV1DeploymentChangeReportRoutingDeploymentSchema = Schema.Struct({
  apiProxy: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the deployed API proxy revision containing the base path.',
    }),
  ),
  basepath: Schema.optionalKey(
    Schema.String.annotate({ description: 'Base path receiving traffic.' }),
  ),
  environment: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the environment in which the proxy is deployed.',
    }),
  ),
  revision: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the deployed API proxy revision containing the base path.',
    }),
  ),
}).annotate({ description: 'Tuple representing a base path and the deployment containing it.' })

export type GoogleCloudApigeeV1DeploymentChangeReportRoutingDeployment = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1DeploymentChangeReportRoutingDeploymentSchema
>

export const GoogleCloudApigeeV1DeploymentChangeReportRoutingConflictSchema = Schema.Struct({
  conflictingDeployment: Schema.optionalKey(
    GoogleCloudApigeeV1DeploymentChangeReportRoutingDeploymentSchema.annotate({
      description: 'Existing base path/deployment causing the conflict.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Human-readable description of this conflict.' }),
  ),
  environmentGroup: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the environment group in which this conflict exists.',
    }),
  ),
}).annotate({
  description:
    'Describes a routing conflict that may cause a deployment not to receive traffic at some base path.',
})

export type GoogleCloudApigeeV1DeploymentChangeReportRoutingConflict = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1DeploymentChangeReportRoutingConflictSchema
>

export const GoogleCloudApigeeV1DeploymentSchema = Schema.Struct({
  apiProxy: Schema.optionalKey(Schema.String.annotate({ description: 'API proxy.' })),
  deployStartTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time the API proxy was marked `deployed` in the control plane in millisconds since epoch.',
    }),
  ),
  environment: Schema.optionalKey(Schema.String.annotate({ description: 'Environment.' })),
  errors: Schema.optionalKey(
    Schema.Array(GoogleRpcStatusSchema).annotate({
      description:
        'Errors reported for this deployment. Populated only when state == ERROR. **Note**: This field is displayed only when viewing deployment status.',
    }),
  ),
  instances: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1InstanceDeploymentStatusSchema).annotate({
      description:
        'Status reported by each runtime instance. **Note**: This field is displayed only when viewing deployment status.',
    }),
  ),
  pods: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1PodStatusSchema).annotate({
      description:
        'Status reported by runtime pods. **Note**: **This field is deprecated**. Runtime versions 1.3 and above report instance level status rather than pod status.',
    }),
  ),
  revision: Schema.optionalKey(Schema.String.annotate({ description: 'API proxy revision.' })),
  routeConflicts: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1DeploymentChangeReportRoutingConflictSchema).annotate({
      description:
        "Conflicts in the desired state routing configuration. The presence of conflicts does not cause the state to be `ERROR`, but it will mean that some of the deployment's base paths are not routed to its environment. If the conflicts change, the state will transition to `PROGRESSING` until the latest configuration is rolled out to all instances. **Note**: This field is displayed only when viewing deployment status.",
    }),
  ),
  serviceAccount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The full resource name of Cloud IAM Service Account that this deployment is using, eg, `projects/-/serviceAccounts/{email}`.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['RUNTIME_STATE_UNSPECIFIED', 'READY', 'PROGRESSING', 'ERROR']).annotate({
      description:
        'Current state of the deployment. **Note**: This field is displayed only when viewing deployment status.',
    }),
  ),
})

export type GoogleCloudApigeeV1Deployment = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1DeploymentSchema
>

export const GoogleCloudApigeeV1DeploymentChangeReportRoutingChangeSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Human-readable description of this routing change.' }),
  ),
  environmentGroup: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the environment group affected by this routing change.',
    }),
  ),
  fromDeployment: Schema.optionalKey(
    GoogleCloudApigeeV1DeploymentChangeReportRoutingDeploymentSchema.annotate({
      description: 'Base path/deployment that may stop receiving some traffic.',
    }),
  ),
  shouldSequenceRollout: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Set to `true` if using sequenced rollout would make this routing change safer. **Note**: This does not necessarily imply that automated sequenced rollout mode is supported for the operation.',
    }),
  ),
  toDeployment: Schema.optionalKey(
    GoogleCloudApigeeV1DeploymentChangeReportRoutingDeploymentSchema.annotate({
      description:
        'Base path/deployment that may start receiving that traffic. May be null if no deployment is able to receive the traffic.',
    }),
  ),
}).annotate({
  description:
    'Describes a potential routing change that may occur as a result of some deployment operation.',
})

export type GoogleCloudApigeeV1DeploymentChangeReportRoutingChange = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1DeploymentChangeReportRoutingChangeSchema
>

export const GoogleRpcPreconditionFailureViolationSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A description of how the precondition failed. Developers can use this description to understand how to fix the failure. For example: "Terms of service not accepted".',
    }),
  ),
  subject: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The subject, relative to the type, that failed. For example, "google.com/cloud" relative to the "TOS" type would indicate which terms of service is being referenced.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The type of PreconditionFailure. We recommend using a service-specific enum type to define the supported precondition violation subjects. For example, "TOS" for "Terms of Service violation".',
    }),
  ),
}).annotate({ description: 'A message type used to describe a single precondition failure.' })

export type GoogleRpcPreconditionFailureViolation = Schema.Schema.Type<
  typeof GoogleRpcPreconditionFailureViolationSchema
>

export const GoogleRpcPreconditionFailureSchema = Schema.Struct({
  violations: Schema.optionalKey(
    Schema.Array(GoogleRpcPreconditionFailureViolationSchema).annotate({
      description: 'Describes all precondition violations.',
    }),
  ),
}).annotate({
  description:
    'Describes what preconditions have failed. For example, if an RPC failed because it required the Terms of Service to be acknowledged, it could list the terms of service violation in the PreconditionFailure message.',
})

export type GoogleRpcPreconditionFailure = Schema.Schema.Type<
  typeof GoogleRpcPreconditionFailureSchema
>

export const GoogleCloudApigeeV1DeploymentChangeReportSchema = Schema.Struct({
  routingChanges: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1DeploymentChangeReportRoutingChangeSchema).annotate({
      description: 'All routing changes that may result from a deployment request.',
    }),
  ),
  routingConflicts: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1DeploymentChangeReportRoutingConflictSchema).annotate({
      description: 'All base path conflicts detected for a deployment request.',
    }),
  ),
  validationErrors: Schema.optionalKey(
    GoogleRpcPreconditionFailureSchema.annotate({
      description:
        'Validation errors that would cause the deployment change request to be rejected.',
    }),
  ),
}).annotate({
  description:
    'Response for GenerateDeployChangeReport and GenerateUndeployChangeReport. This report contains any validation failures that would cause the deployment to be rejected, as well changes and conflicts in routing that may occur due to the new deployment. The existence of a routing warning does not necessarily imply that the deployment request is bad, if the desired state of the deployment request is to effect a routing change. The primary purposes of the routing messages are: 1) To inform users of routing changes that may have an effect on traffic currently being routed to other existing deployments. 2) To warn users if some base path in the proxy will not receive traffic due to an existing deployment having already claimed that base path. The presence of routing conflicts/changes will not cause non-dry-run DeployApiProxy/UndeployApiProxy requests to be rejected.',
})

export type GoogleCloudApigeeV1DeploymentChangeReport = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1DeploymentChangeReportSchema
>

export const GoogleCloudApigeeV1DeploymentConfigSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Additional key-value metadata for the deployment.',
    }),
  ),
  basePath: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Base path where the application will be hosted. Defaults to "/".',
    }),
  ),
  deploymentGroups: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The list of deployment groups in which this proxy should be deployed. Not currently populated for shared flows.',
    }),
  ),
  endpoints: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'A mapping from basepaths to proxy endpoint names in this proxy. Not populated for shared flows.',
    }),
  ),
  location: Schema.optionalKey(
    Schema.String.annotate({ description: 'Location of the API proxy bundle as a URI.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the API or shared flow revision to be deployed in the following format: `organizations/{org}/apis/{api}/revisions/{rev}` or `organizations/{org}/sharedflows/{sharedflow}/revisions/{rev}`',
    }),
  ),
  proxyUid: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique ID of the API proxy revision.' }),
  ),
  serviceAccount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The service account identity associated with this deployment. If non-empty, will be in the following format: `projects/-/serviceAccounts/{account_email}`',
    }),
  ),
  uid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique ID. The ID will only change if the deployment is deleted and recreated.',
    }),
  ),
}).annotate({ description: 'NEXT ID: 11' })

export type GoogleCloudApigeeV1DeploymentConfig = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1DeploymentConfigSchema
>

export const GoogleCloudApigeeV1DeploymentGroupConfigSchema = Schema.Struct({
  deploymentGroupType: Schema.optionalKey(
    Schema.Literals(['DEPLOYMENT_GROUP_TYPE_UNSPECIFIED', 'STANDARD', 'EXTENSIBLE']).annotate({
      description: 'Type of the deployment group, which will be either Standard or Extensible.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the deployment group in the following format: `organizations/{org}/environments/{env}/deploymentGroups/{group}`.',
    }),
  ),
  revisionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Revision number which can be used by the runtime to detect if the deployment group has changed between two versions.',
    }),
  ),
  uid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique ID. The ID will only change if the deployment group is deleted and recreated.',
    }),
  ),
}).annotate({
  description:
    'DeploymentGroupConfig represents a deployment group that should be present in a particular environment.',
})

export type GoogleCloudApigeeV1DeploymentGroupConfig = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1DeploymentGroupConfigSchema
>

export const GoogleCloudApigeeV1DeveloperSchema = Schema.Struct({
  accessType: Schema.optionalKey(Schema.String.annotate({ description: 'Access type.' })),
  appFamily: Schema.optionalKey(Schema.String.annotate({ description: 'Developer app family.' })),
  apps: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of apps associated with the developer.',
    }),
  ),
  attributes: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1AttributeSchema).annotate({
      description:
        'Optional. Developer attributes (name/value pairs). The custom attribute limit is 18.',
    }),
  ),
  companies: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of companies associated with the developer.',
    }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Time at which the developer was created in milliseconds since epoch.',
      readOnly: true,
    }),
  ),
  developerId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ID of the developer. **Note**: IDs are generated internally by Apigee and are not guaranteed to stay the same over time.',
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Email address of the developer. This value is used to uniquely identify the developer in Apigee hybrid. Note that the email address has to be in lowercase only.',
    }),
  ),
  firstName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. First name of the developer.' }),
  ),
  lastModifiedAt: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Time at which the developer was last modified in milliseconds since epoch.',
      readOnly: true,
    }),
  ),
  lastName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Last name of the developer.' }),
  ),
  organizationName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Name of the Apigee organization in which the developer resides.',
      readOnly: true,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Status of the developer. Valid values are `active` and `inactive`.',
      readOnly: true,
    }),
  ),
  userName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. User name of the developer. Not used by Apigee hybrid.',
    }),
  ),
})

export type GoogleCloudApigeeV1Developer = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1DeveloperSchema
>

export const GoogleCloudApigeeV1DeveloperAppSchema = Schema.Struct({
  apiProducts: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of API products associated with the developer app.',
    }),
  ),
  appFamily: Schema.optionalKey(Schema.String.annotate({ description: 'Developer app family.' })),
  appId: Schema.optionalKey(Schema.String.annotate({ description: 'ID of the developer app.' })),
  attributes: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1AttributeSchema).annotate({
      description: 'List of attributes for the developer app.',
    }),
  ),
  callbackUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Callback URL used by OAuth 2.0 authorization servers to communicate authorization codes back to developer apps.',
    }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Time the developer app was created in milliseconds since epoch.',
      readOnly: true,
    }),
  ),
  credentials: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1CredentialSchema).annotate({
      description:
        'Output only. Set of credentials for the developer app consisting of the consumer key/secret pairs associated with the API products.',
      readOnly: true,
    }),
  ),
  developerId: Schema.optionalKey(Schema.String.annotate({ description: 'ID of the developer.' })),
  keyExpiresIn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Expiration time, in milliseconds, for the consumer key that is generated for the developer app. If not set or left to the default value of `-1`, the API key never expires. The expiration time can't be updated after it is set.",
    }),
  ),
  lastModifiedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Time the developer app was modified in milliseconds since epoch.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the developer app.' })),
  scopes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Scopes to apply to the developer app. The specified scopes must already exist for the API product that you associate with the developer app.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Status of the credential. Valid values include `approved` or `revoked`.',
    }),
  ),
})

export type GoogleCloudApigeeV1DeveloperApp = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1DeveloperAppSchema
>

export const GoogleCloudApigeeV1DeveloperAppKeySchema = Schema.Struct({
  apiProducts: Schema.optionalKey(
    Schema.Array(Schema.Unknown).annotate({
      description:
        'List of API products for which the credential can be used. **Note**: Do not specify the list of API products when creating a consumer key and secret for a developer app. Instead, use the UpdateDeveloperAppKey API to make the association after the consumer key and secret are created.',
    }),
  ),
  attributes: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1AttributeSchema).annotate({
      description: 'List of attributes associated with the credential.',
    }),
  ),
  consumerKey: Schema.optionalKey(Schema.String.annotate({ description: 'Consumer key.' })),
  consumerSecret: Schema.optionalKey(Schema.String.annotate({ description: 'Secret key.' })),
  expiresAt: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Time the developer app expires in milliseconds since epoch.',
    }),
  ),
  expiresInSeconds: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Input only. Expiration time, in seconds, for the consumer key. If not set or left to the default value of `-1`, the API key never expires. The expiration time can't be updated after it is set.",
    }),
  ),
  issuedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Time the developer app was created in milliseconds since epoch.',
    }),
  ),
  scopes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Scopes to apply to the app. The specified scope names must already be defined for the API product that you associate with the app.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Status of the credential. Valid values include `approved` or `revoked`.',
    }),
  ),
})

export type GoogleCloudApigeeV1DeveloperAppKey = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1DeveloperAppKeySchema
>

export const GoogleCloudApigeeV1DeveloperBalanceWalletSchema = Schema.Struct({
  balance: Schema.optionalKey(
    GoogleTypeMoneySchema.annotate({
      description: 'Current remaining balance of the developer for a particular currency.',
    }),
  ),
  lastCreditTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Time at which the developer last added credit to the account in milliseconds since epoch.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Wallet used to manage an account balance for a particular currency.' })

export type GoogleCloudApigeeV1DeveloperBalanceWallet = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1DeveloperBalanceWalletSchema
>

export const GoogleCloudApigeeV1DeveloperBalanceSchema = Schema.Struct({
  wallets: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1DeveloperBalanceWalletSchema).annotate({
      description:
        'Output only. List of all wallets. Each individual wallet stores the account balance for a particular currency.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Account balance for the developer.' })

export type GoogleCloudApigeeV1DeveloperBalance = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1DeveloperBalanceSchema
>

export const GoogleCloudApigeeV1DeveloperMonetizationConfigSchema = Schema.Struct({
  billingType: Schema.optionalKey(
    Schema.Literals(['BILLING_TYPE_UNSPECIFIED', 'PREPAID', 'POSTPAID']).annotate({
      description: 'Billing type.',
    }),
  ),
}).annotate({ description: 'Monetization configuration for the developer.' })

export type GoogleCloudApigeeV1DeveloperMonetizationConfig = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1DeveloperMonetizationConfigSchema
>

export const GoogleCloudApigeeV1DeveloperSubscriptionSchema = Schema.Struct({
  apiproduct: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the API product for which the developer is purchasing a subscription.',
    }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Time when the API product subscription was created in milliseconds since epoch.',
      readOnly: true,
    }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Time when the API product subscription ends in milliseconds since epoch.',
    }),
  ),
  lastModifiedAt: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Time when the API product subscription was last modified in milliseconds since epoch.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Name of the API product subscription.',
      readOnly: true,
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Time when the API product subscription starts in milliseconds since epoch.',
    }),
  ),
}).annotate({ description: 'Structure of a DeveloperSubscription.' })

export type GoogleCloudApigeeV1DeveloperSubscription = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1DeveloperSubscriptionSchema
>

export const GoogleCloudApigeeV1MetricSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Metric name.' })),
  values: Schema.optionalKey(
    Schema.Array(Schema.Unknown).annotate({
      description:
        'List of metric values. Possible value formats include: `"values":["39.0"]` or `"values":[ { "value": "39.0", "timestamp": 1232434354} ]`',
    }),
  ),
}).annotate({
  description:
    'Encapsulates the metric data point. For example: ```{ "name": "sum(message_count)", "values" : [ { "timestamp": 1549004400000, "value": "39.0" }, { "timestamp" : 1548997200000, "value" : "0.0" } ] }``` or ```{ "name": "sum(message_count)", "values" : ["39.0"] }```',
})

export type GoogleCloudApigeeV1Metric = Schema.Schema.Type<typeof GoogleCloudApigeeV1MetricSchema>

export const GoogleCloudApigeeV1DimensionMetricSchema = Schema.Struct({
  metrics: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1MetricSchema).annotate({ description: 'List of metrics.' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the dimension.' })),
}).annotate({ description: 'Encapsulates a metric grouped by dimension.' })

export type GoogleCloudApigeeV1DimensionMetric = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1DimensionMetricSchema
>

export const GoogleCloudApigeeV1EndpointAttachmentSchema = Schema.Struct({
  connectionState: Schema.optionalKey(
    Schema.Literals([
      'CONNECTION_STATE_UNSPECIFIED',
      'UNAVAILABLE',
      'PENDING',
      'ACCEPTED',
      'REJECTED',
      'CLOSED',
      'FROZEN',
      'NEEDS_ATTENTION',
    ]).annotate({
      description:
        'Output only. State of the endpoint attachment connection to the service attachment.',
      readOnly: true,
    }),
  ),
  host: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Host that can be used in either the HTTP target endpoint directly or as the host in target server.',
      readOnly: true,
    }),
  ),
  location: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Location of the endpoint attachment.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the endpoint attachment. Use the following structure in your request: `organizations/{org}/endpointAttachments/{endpoint_attachment}`',
    }),
  ),
  serviceAttachment: Schema.optionalKey(
    Schema.String.annotate({ description: 'Format: projects/*/regions/*/serviceAttachments/*' }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'CREATING', 'ACTIVE', 'DELETING', 'UPDATING']).annotate({
      description:
        'Output only. State of the endpoint attachment. Values other than `ACTIVE` mean the resource is not ready to use.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'Apigee endpoint attachment. For more information, see [Southbound networking patterns] (https://cloud.google.com/apigee/docs/api-platform/architecture/southbound-networking-patterns-endpoints).',
})

export type GoogleCloudApigeeV1EndpointAttachment = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1EndpointAttachmentSchema
>

export const GoogleCloudApigeeV1EndpointChainingRuleSchema = Schema.Struct({
  deploymentGroup: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The deployment group to target for cross-shard chaining calls to these proxies.',
    }),
  ),
  proxyIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of proxy ids which may be found in the given deployment group.',
    }),
  ),
}).annotate({
  description:
    'EndpointChainingRule specifies the proxies contained in a particular deployment group, so that other deployment groups can find them in chaining calls.',
})

export type GoogleCloudApigeeV1EndpointChainingRule = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1EndpointChainingRuleSchema
>

export const GoogleCloudApigeeV1NodeConfigSchema = Schema.Struct({
  currentAggregateNodeCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The current total number of gateway nodes that each environment currently has across all instances.',
      readOnly: true,
    }),
  ),
  maxNodeCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The maximum total number of gateway nodes that the is reserved for all instances that has the specified environment. If not specified, the default is determined by the recommended maximum number of nodes for that gateway.',
    }),
  ),
  minNodeCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The minimum total number of gateway nodes that the is reserved for all instances that has the specified environment. If not specified, the default is determined by the recommended minimum number of nodes for that gateway.',
    }),
  ),
}).annotate({
  description:
    'NodeConfig for setting the min/max number of nodes associated with the environment.',
})

export type GoogleCloudApigeeV1NodeConfig = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1NodeConfigSchema
>

export const GoogleCloudApigeeV1EnvironmentSchema = Schema.Struct({
  apiProxyType: Schema.optionalKey(
    Schema.Literals(['API_PROXY_TYPE_UNSPECIFIED', 'PROGRAMMABLE', 'CONFIGURABLE']).annotate({
      description:
        'Optional. API Proxy type supported by the environment. The type can be set when creating the Environment and cannot be changed.',
    }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Creation time of this environment as milliseconds since epoch.',
      readOnly: true,
    }),
  ),
  deploymentType: Schema.optionalKey(
    Schema.Literals(['DEPLOYMENT_TYPE_UNSPECIFIED', 'PROXY', 'ARCHIVE']).annotate({
      description:
        'Optional. Deployment type supported by the environment. The deployment type can be set when creating the environment and cannot be changed. When you enable archive deployment, you will be **prevented from performing** a [subset of actions](/apigee/docs/api-platform/local-development/overview#prevented-actions) within the environment, including: * Managing the deployment of API proxy or shared flow revisions * Creating, updating, or deleting resource files * Creating, updating, or deleting target servers',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. Description of the environment.' }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. Display name for this environment.' }),
  ),
  forwardProxyUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Url of the forward proxy to be applied to the runtime instances in this environment. Must be in the format of {scheme}://{hostname}:{port}. Note that scheme must be one of "http" or "https", and port must be supplied.',
    }),
  ),
  lastModifiedAt: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Last modification time of this environment as milliseconds since epoch.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Name of the environment. Values must match the regular expression `^[.\\\\p{Alnum}-_]{1,255}$`',
    }),
  ),
  nodeConfig: Schema.optionalKey(
    GoogleCloudApigeeV1NodeConfigSchema.annotate({
      description: 'Optional. NodeConfig of the environment.',
    }),
  ),
  properties: Schema.optionalKey(
    GoogleCloudApigeeV1PropertiesSchema.annotate({
      description: 'Optional. Key-value pairs that may be used for customizing the environment.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'CREATING', 'ACTIVE', 'DELETING', 'UPDATING']).annotate({
      description:
        'Output only. State of the environment. Values other than ACTIVE means the resource is not ready to use.',
      readOnly: true,
    }),
  ),
})

export type GoogleCloudApigeeV1Environment = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1EnvironmentSchema
>

export const GoogleCloudApigeeV1FlowHookConfigSchema = Schema.Struct({
  continueOnError: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Flag that specifies whether the flow should abort after an error in the flow hook. Defaults to `true` (continue on error).',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the flow hook in the following format: `organizations/{org}/environments/{env}/flowhooks/{point}`. Valid `point` values include: `PreProxyFlowHook`, `PostProxyFlowHook`, `PreTargetFlowHook`, and `PostTargetFlowHook`',
    }),
  ),
  sharedFlowName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the shared flow to invoke in the following format: `organizations/{org}/sharedflows/{sharedflow}`',
    }),
  ),
})

export type GoogleCloudApigeeV1FlowHookConfig = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1FlowHookConfigSchema
>

export const GoogleCloudApigeeV1KeystoreConfigSchema = Schema.Struct({
  aliases: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1AliasRevisionConfigSchema).annotate({
      description: 'Aliases in the keystore.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Resource name in the following format: `organizations/{org}/environments/{env}/keystores/{keystore}`',
    }),
  ),
})

export type GoogleCloudApigeeV1KeystoreConfig = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1KeystoreConfigSchema
>

export const GoogleCloudApigeeV1ReferenceConfigSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the reference in the following format: `organizations/{org}/environments/{env}/references/{reference}`',
    }),
  ),
  resourceName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the referenced resource in the following format: `organizations/{org}/environments/{env}/keystores/{keystore}` Only references to keystore resources are supported.',
    }),
  ),
})

export type GoogleCloudApigeeV1ReferenceConfig = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1ReferenceConfigSchema
>

export const GoogleCloudApigeeV1ResourceConfigSchema = Schema.Struct({
  location: Schema.optionalKey(
    Schema.String.annotate({ description: 'Location of the resource as a URI.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Resource name in the following format: `organizations/{org}/environments/{env}/resourcefiles/{type}/{file}/revisions/{rev}` Only environment-scoped resource files are supported.',
    }),
  ),
})

export type GoogleCloudApigeeV1ResourceConfig = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1ResourceConfigSchema
>

export const GoogleCloudApigeeV1KeyAliasReferenceSchema = Schema.Struct({
  aliasId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Alias ID. Must exist in the keystore referred to by the reference.',
    }),
  ),
  reference: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Reference name in the following format: `organizations/{org}/environments/{env}/references/{reference}`',
    }),
  ),
})

export type GoogleCloudApigeeV1KeyAliasReference = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1KeyAliasReferenceSchema
>

export const GoogleCloudApigeeV1TlsInfoConfigSchema = Schema.Struct({
  ciphers: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of ciphers that are granted access.',
    }),
  ),
  clientAuthEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Flag that specifies whether client-side authentication is enabled for the target server. Enables two-way TLS.',
    }),
  ),
  commonName: Schema.optionalKey(
    GoogleCloudApigeeV1CommonNameConfigSchema.annotate({
      description: 'Common name to validate the target server against.',
    }),
  ),
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Flag that specifies whether one-way TLS is enabled. Set to `true` to enable one-way TLS.',
    }),
  ),
  ignoreValidationErrors: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Flag that specifies whether to ignore TLS certificate validation errors. Set to `true` to ignore errors.',
    }),
  ),
  keyAlias: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the alias used for client-side authentication in the following format: `organizations/{org}/environments/{env}/keystores/{keystore}/aliases/{alias}`',
    }),
  ),
  keyAliasReference: Schema.optionalKey(
    GoogleCloudApigeeV1KeyAliasReferenceSchema.annotate({
      description: 'Reference name and alias pair to use for client-side authentication.',
    }),
  ),
  protocols: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of TLS protocols that are granted access.',
    }),
  ),
  trustStore: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the keystore or keystore reference containing trusted certificates for the server in the following format: `organizations/{org}/environments/{env}/keystores/{keystore}` or `organizations/{org}/environments/{env}/references/{reference}`',
    }),
  ),
})

export type GoogleCloudApigeeV1TlsInfoConfig = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1TlsInfoConfigSchema
>

export const GoogleCloudApigeeV1TargetServerConfigSchema = Schema.Struct({
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the target server is enabled. An empty/omitted value for this field should be interpreted as true.',
    }),
  ),
  host: Schema.optionalKey(
    Schema.String.annotate({ description: 'Host name of the target server.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Target server revision name in the following format: `organizations/{org}/environments/{env}/targetservers/{targetserver}/revisions/{rev}`',
    }),
  ),
  port: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Port number for the target server.',
    }),
  ),
  protocol: Schema.optionalKey(
    Schema.Literals(['PROTOCOL_UNSPECIFIED', 'HTTP', 'GRPC']).annotate({
      description: 'The protocol used by this target server.',
    }),
  ),
  tlsInfo: Schema.optionalKey(
    GoogleCloudApigeeV1TlsInfoConfigSchema.annotate({
      description: 'TLS settings for the target server.',
    }),
  ),
})

export type GoogleCloudApigeeV1TargetServerConfig = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1TargetServerConfigSchema
>

export const GoogleCloudApigeeV1RuntimeTraceSamplingConfigSchema = Schema.Struct({
  sampler: Schema.optionalKey(
    Schema.Literals(['SAMPLER_UNSPECIFIED', 'OFF', 'PROBABILITY']).annotate({
      description: 'Sampler of distributed tracing. OFF is the default value.',
    }),
  ),
  samplingRate: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Field sampling rate. This value is only applicable when using the PROBABILITY sampler. The supported values are > 0 and <= 0.5.',
    }),
  ),
}).annotate({
  description:
    'NEXT ID: 3 RuntimeTraceSamplingConfig represents the detail settings of distributed tracing. Only the fields that are defined in the distributed trace configuration can be overridden using the distribute trace configuration override APIs.',
})

export type GoogleCloudApigeeV1RuntimeTraceSamplingConfig = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1RuntimeTraceSamplingConfigSchema
>

export const GoogleCloudApigeeV1RuntimeTraceConfigOverrideSchema = Schema.Struct({
  apiProxy: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the API proxy that will have its trace configuration overridden following format: `organizations/{org}/apis/{api}`',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the trace config override in the following format: `organizations/{org}/environment/{env}/traceConfig/overrides/{override}`',
    }),
  ),
  revisionCreateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp that the revision was created or updated.',
    }),
  ),
  revisionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Revision number which can be used by the runtime to detect if the trace config override has changed between two versions.',
    }),
  ),
  samplingConfig: Schema.optionalKey(
    GoogleCloudApigeeV1RuntimeTraceSamplingConfigSchema.annotate({
      description: 'Trace configuration override for a specific API proxy in an environment.',
    }),
  ),
  uid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique ID for the configuration override. The ID will only change if the override is deleted and recreated. Corresponds to name\'s "override" field.',
    }),
  ),
}).annotate({
  description:
    'NEXT ID: 7 Trace configuration override for a specific API proxy in an environment.',
})

export type GoogleCloudApigeeV1RuntimeTraceConfigOverride = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1RuntimeTraceConfigOverrideSchema
>

export const GoogleCloudApigeeV1RuntimeTraceConfigSchema = Schema.Struct({
  endpoint: Schema.optionalKey(
    Schema.String.annotate({ description: 'Endpoint of the exporter.' }),
  ),
  exporter: Schema.optionalKey(
    Schema.Literals(['EXPORTER_UNSPECIFIED', 'JAEGER', 'CLOUD_TRACE']).annotate({
      description:
        'Exporter that is used to view the distributed trace captured using OpenCensus. An exporter sends traces to any backend that is capable of consuming them. Recorded spans can be exported by registered exporters.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the trace config in the following format: `organizations/{org}/environment/{env}/traceConfig`',
    }),
  ),
  overrides: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1RuntimeTraceConfigOverrideSchema).annotate({
      description: 'List of trace configuration overrides for spicific API proxies.',
    }),
  ),
  revisionCreateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp that the revision was created or updated.',
    }),
  ),
  revisionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Revision number which can be used by the runtime to detect if the trace config has changed between two versions.',
    }),
  ),
  samplingConfig: Schema.optionalKey(
    GoogleCloudApigeeV1RuntimeTraceSamplingConfigSchema.annotate({
      description: 'Trace configuration for all API proxies in an environment.',
    }),
  ),
}).annotate({
  description:
    'NEXT ID: 8 RuntimeTraceConfig defines the configurations for distributed trace in an environment.',
})

export type GoogleCloudApigeeV1RuntimeTraceConfig = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1RuntimeTraceConfigSchema
>

export const GoogleCloudApigeeV1EnvironmentConfigSchema = Schema.Struct({
  arcConfigLocation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The location for the config blob of API Runtime Control, aka Envoy Adapter, for op-based authentication as a URI, e.g. a Cloud Storage URI. This is only used by Envoy-based gateways.',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Time that the environment configuration was created.' }),
  ),
  dataCollectors: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1DataCollectorConfigSchema).annotate({
      description: 'List of data collectors used by the deployments in the environment.',
    }),
  ),
  debugMask: Schema.optionalKey(
    GoogleCloudApigeeV1DebugMaskSchema.annotate({
      description: 'Debug mask that applies to all deployments in the environment.',
    }),
  ),
  deploymentGroups: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1DeploymentGroupConfigSchema).annotate({
      description: 'List of deployment groups in the environment.',
    }),
  ),
  deployments: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1DeploymentConfigSchema).annotate({
      description: 'List of deployments in the environment.',
    }),
  ),
  envScopedRevisionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Revision ID for environment-scoped resources (e.g. target servers, keystores) in this config. This ID will increment any time a resource not scoped to a deployment group changes.',
    }),
  ),
  featureFlags: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Feature flags inherited from the organization and environment.',
    }),
  ),
  flowhooks: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1FlowHookConfigSchema).annotate({
      description: 'List of flow hooks in the environment.',
    }),
  ),
  forwardProxyUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The forward proxy's url to be used by the runtime. When set, runtime will send requests to the target via the given forward proxy. This is only used by programmable gateways.",
    }),
  ),
  gatewayConfigLocation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The location for the gateway config blob as a URI, e.g. a Cloud Storage URI. This is only used by Envoy-based gateways.',
    }),
  ),
  keystores: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1KeystoreConfigSchema).annotate({
      description: 'List of keystores in the environment.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the environment configuration in the following format: `organizations/{org}/environments/{env}/configs/{config}`',
    }),
  ),
  provider: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Used by the Control plane to add context information to help detect the source of the document during diagnostics and debugging.',
    }),
  ),
  pubsubTopic: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the PubSub topic for the environment.' }),
  ),
  resourceReferences: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1ReferenceConfigSchema).annotate({
      description: 'List of resource references in the environment.',
    }),
  ),
  resources: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1ResourceConfigSchema).annotate({
      description: 'List of resource versions in the environment.',
    }),
  ),
  revisionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Revision ID of the environment configuration. The higher the value, the more recently the configuration was deployed.',
    }),
  ),
  sequenceNumber: Schema.optionalKey(
    Schema.String.annotate({ description: 'DEPRECATED: Use revision_id.' }),
  ),
  targets: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1TargetServerConfigSchema).annotate({
      description:
        'List of target servers in the environment. Disabled target servers are not displayed.',
    }),
  ),
  traceConfig: Schema.optionalKey(
    GoogleCloudApigeeV1RuntimeTraceConfigSchema.annotate({
      description:
        'Trace configurations. Contains config for the environment and config overrides for specific API proxies.',
    }),
  ),
  uid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique ID for the environment configuration. The ID will only change if the environment is deleted and recreated.',
    }),
  ),
})

export type GoogleCloudApigeeV1EnvironmentConfig = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1EnvironmentConfigSchema
>

export const GoogleCloudApigeeV1EnvironmentGroupSchema = Schema.Struct({
  createdAt: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The time at which the environment group was created as milliseconds since epoch.',
      readOnly: true,
    }),
  ),
  hostnames: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Required. Host names for this environment group.',
    }),
  ),
  lastModifiedAt: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The time at which the environment group was last updated as milliseconds since epoch.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'ID of the environment group.' })),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'CREATING', 'ACTIVE', 'DELETING', 'UPDATING']).annotate({
      description:
        'Output only. State of the environment group. Values other than ACTIVE means the resource is not ready to use.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'EnvironmentGroup configuration. An environment group is used to group one or more Apigee environments under a single host name.',
})

export type GoogleCloudApigeeV1EnvironmentGroup = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1EnvironmentGroupSchema
>

export const GoogleCloudApigeeV1EnvironmentGroupAttachmentSchema = Schema.Struct({
  createdAt: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The time at which the environment group attachment was created as milliseconds since epoch.',
      readOnly: true,
    }),
  ),
  environment: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. ID of the attached environment.' }),
  ),
  environmentGroupId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. ID of the environment group.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID of the environment group attachment.' }),
  ),
}).annotate({
  description:
    'EnvironmentGroupAttachment is a resource which defines an attachment of an environment to an environment group.',
})

export type GoogleCloudApigeeV1EnvironmentGroupAttachment = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1EnvironmentGroupAttachmentSchema
>

export const GoogleCloudApigeeV1RoutingRuleSchema = Schema.Struct({
  basepath: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'URI path prefix used to route to the specified environment. May contain one or more wildcards. For example, path segments consisting of a single `*` character will match any string.',
    }),
  ),
  deploymentGroup: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of a deployment group in an environment bound to the environment group in the following format: `organizations/{org}/environment/{env}/deploymentGroups/{group}` Only one of environment or deployment_group will be set.',
    }),
  ),
  envGroupRevision: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The env group config revision_id when this rule was added or last updated. This value is set when the rule is created and will only update if the the environment_id changes. It is used to determine if the runtime is up to date with respect to this rule. This field is omitted from the IngressConfig unless the GetDeployedIngressConfig API is called with view=FULL.',
    }),
  ),
  environment: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of an environment bound to the environment group in the following format: `organizations/{org}/environments/{env}`. Only one of environment or deployment_group will be set.',
    }),
  ),
  otherTargets: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Conflicting targets, which will be resource names specifying either deployment groups or environments.',
    }),
  ),
  receiver: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the proxy revision that is receiving this basepath in the following format: `organizations/{org}/apis/{api}/revisions/{rev}`. This field is omitted from the IngressConfig unless the GetDeployedIngressConfig API is called with view=FULL.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unix timestamp when this rule was updated. This is updated whenever env_group_revision is updated. This field is omitted from the IngressConfig unless the GetDeployedIngressConfig API is called with view=FULL.',
    }),
  ),
})

export type GoogleCloudApigeeV1RoutingRule = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1RoutingRuleSchema
>

export const GoogleCloudApigeeV1EnvironmentGroupConfigSchema = Schema.Struct({
  endpointChainingRules: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1EndpointChainingRuleSchema).annotate({
      description: 'A list of proxies in each deployment group for proxy chaining calls.',
    }),
  ),
  hostnames: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Host names for the environment group.' }),
  ),
  location: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'When this message appears in the top-level IngressConfig, this field will be populated in lieu of the inlined routing_rules and hostnames fields. Some URL for downloading the full EnvironmentGroupConfig for this group.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the environment group in the following format: `organizations/{org}/envgroups/{envgroup}`.',
    }),
  ),
  revisionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Revision id that defines the ordering of the EnvironmentGroupConfig resource. The higher the revision, the more recently the configuration was deployed.',
    }),
  ),
  routingRules: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1RoutingRuleSchema).annotate({
      description:
        "Ordered list of routing rules defining how traffic to this environment group's hostnames should be routed to different environments.",
    }),
  ),
  uid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A unique id for the environment group config that will only change if the environment group is deleted and recreated.',
    }),
  ),
}).annotate({
  description:
    'EnvironmentGroupConfig is a revisioned snapshot of an EnvironmentGroup and its associated routing rules.',
})

export type GoogleCloudApigeeV1EnvironmentGroupConfig = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1EnvironmentGroupConfigSchema
>

export const GoogleCloudApigeeV1ExpireDeveloperSubscriptionRequestSchema = Schema.Struct(
  {},
).annotate({ description: 'Request for ExpireDeveloperSubscription.' })

export type GoogleCloudApigeeV1ExpireDeveloperSubscriptionRequest = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1ExpireDeveloperSubscriptionRequestSchema
>

export const GoogleCloudApigeeV1ExportSchema = Schema.Struct({
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Time the export job was created.',
      readOnly: true,
    }),
  ),
  datastoreName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the datastore that is the destination of the export job [datastore]',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of the export job.' }),
  ),
  error: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Error is set when export fails',
      readOnly: true,
    }),
  ),
  executionTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Execution time for this export job. If the job is still in progress, it will be set to the amount of time that has elapsed since`created`, in seconds. Else, it will set to (`updated` - `created`), in seconds.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Display name of the export job.' }),
  ),
  self: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Self link of the export job. A URI that can be used to retrieve the status of an export job. Example: `/organizations/myorg/environments/myenv/analytics/exports/9cfc0d85-0f30-46d6-ae6f-318d0cb961bd`',
      readOnly: true,
    }),
  ),
  state: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Status of the export job. Valid values include `enqueued`, `running`, `completed`, and `failed`.',
      readOnly: true,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Time the export job was last updated.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Details of an export job.' })

export type GoogleCloudApigeeV1Export = Schema.Schema.Type<typeof GoogleCloudApigeeV1ExportSchema>

export const GoogleCloudApigeeV1ExportRequestSchema = Schema.Struct({
  csvDelimiter: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Delimiter used in the CSV file, if `outputFormat` is set to `csv`. Defaults to the `,` (comma) character. Supported delimiter characters include comma (`,`), pipe (`|`), and tab (`\\t`).',
    }),
  ),
  datastoreName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Name of the preconfigured datastore.' }),
  ),
  dateRange: Schema.optionalKey(
    GoogleCloudApigeeV1DateRangeSchema.annotate({
      description: 'Required. Date range of the data to export.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. Description of the export job.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Display name of the export job.' }),
  ),
  outputFormat: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Output format of the export. Valid values include: `csv` or `json`. Defaults to `json`. Note: Configure the delimiter for CSV output using the `csvDelimiter` property.',
    }),
  ),
}).annotate({ description: 'Request body for [CreateExportRequest]' })

export type GoogleCloudApigeeV1ExportRequest = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1ExportRequestSchema
>

export const GoogleCloudApigeeV1FlowHookSchema = Schema.Struct({
  continueOnError: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. Flag that specifies whether execution should continue if the flow hook throws an exception. Set to `true` to continue execution. Set to `false` to stop execution if the flow hook throws an exception. Defaults to `true`.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of the flow hook.' }),
  ),
  flowHookPoint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Where in the API call flow the flow hook is invoked. Must be one of `PreProxyFlowHook`, `PostProxyFlowHook`, `PreTargetFlowHook`, or `PostTargetFlowHook`.',
      readOnly: true,
    }),
  ),
  sharedFlow: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Shared flow attached to this flow hook, or empty if there is none attached.',
    }),
  ),
})

export type GoogleCloudApigeeV1FlowHook = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1FlowHookSchema
>

export const GoogleCloudApigeeV1GenerateDownloadUrlRequestSchema = Schema.Struct({}).annotate({
  description: 'Request for GenerateDownloadUrl method.',
})

export type GoogleCloudApigeeV1GenerateDownloadUrlRequest = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1GenerateDownloadUrlRequestSchema
>

export const GoogleCloudApigeeV1GenerateDownloadUrlResponseSchema = Schema.Struct({
  downloadUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Google Cloud Storage signed URL that can be used to download the Archive zip file.',
    }),
  ),
}).annotate({ description: 'Response for GenerateDownloadUrl method.' })

export type GoogleCloudApigeeV1GenerateDownloadUrlResponse = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1GenerateDownloadUrlResponseSchema
>

export const GoogleCloudApigeeV1GenerateUploadUrlRequestSchema = Schema.Struct({}).annotate({
  description: 'Request for GenerateUploadUrl method.',
})

export type GoogleCloudApigeeV1GenerateUploadUrlRequest = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1GenerateUploadUrlRequestSchema
>

export const GoogleCloudApigeeV1GenerateUploadUrlResponseSchema = Schema.Struct({
  uploadUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Google Cloud Storage signed URL that can be used to upload a new Archive zip file.',
    }),
  ),
}).annotate({ description: 'Response for GenerateUploadUrl method.' })

export type GoogleCloudApigeeV1GenerateUploadUrlResponse = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1GenerateUploadUrlResponseSchema
>

export const GoogleCloudApigeeV1GetAsyncQueryResultUrlResponseURLInfoSchema = Schema.Struct({
  md5: Schema.optionalKey(Schema.String.annotate({ description: 'The MD5 Hash of the JSON data' })),
  sizeBytes: Schema.optionalKey(
    Schema.String.annotate({ description: 'The size of the returned file in bytes' }),
  ),
  uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The signed URL of the JSON data. Will be of the form `https://storage.googleapis.com/example-bucket/cat.jpeg?X-Goog-Algorithm= GOOG4-RSA-SHA256&X-Goog-Credential=example%40example-project.iam.gserviceaccount .com%2F20181026%2Fus-central1%2Fstorage%2Fgoog4_request&X-Goog-Date=20181026T18 1309Z&X-Goog-Expires=900&X-Goog-SignedHeaders=host&X-Goog-Signature=247a2aa45f16 9edf4d187d54e7cc46e4731b1e6273242c4f4c39a1d2507a0e58706e25e3a85a7dbb891d62afa849 6def8e260c1db863d9ace85ff0a184b894b117fe46d1225c82f2aa19efd52cf21d3e2022b3b868dc c1aca2741951ed5bf3bb25a34f5e9316a2841e8ff4c530b22ceaa1c5ce09c7cbb5732631510c2058 0e61723f5594de3aea497f195456a2ff2bdd0d13bad47289d8611b6f9cfeef0c46c91a455b94e90a 66924f722292d21e24d31dcfb38ce0c0f353ffa5a9756fc2a9f2b40bc2113206a81e324fc4fd6823 a29163fa845c8ae7eca1fcf6e5bb48b3200983c56c5ca81fffb151cca7402beddfc4a76b13344703 2ea7abedc098d2eb14a7`',
    }),
  ),
}).annotate({ description: 'A Signed URL and the relevant metadata associated with it.' })

export type GoogleCloudApigeeV1GetAsyncQueryResultUrlResponseURLInfo = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1GetAsyncQueryResultUrlResponseURLInfoSchema
>

export const GoogleCloudApigeeV1GetAsyncQueryResultUrlResponseSchema = Schema.Struct({
  urls: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1GetAsyncQueryResultUrlResponseURLInfoSchema).annotate({
      description: 'The list of Signed URLs generated by the CreateAsyncQuery request',
    }),
  ),
}).annotate({ description: 'The response for GetAsyncQueryResultUrl' })

export type GoogleCloudApigeeV1GetAsyncQueryResultUrlResponse = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1GetAsyncQueryResultUrlResponseSchema
>

export const GoogleCloudApigeeV1GetSyncAuthorizationRequestSchema = Schema.Struct({}).annotate({
  description: 'Request for GetSyncAuthorization.',
})

export type GoogleCloudApigeeV1GetSyncAuthorizationRequest = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1GetSyncAuthorizationRequestSchema
>

export const GoogleCloudApigeeV1IngressConfigSchema = Schema.Struct({
  environmentGroups: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1EnvironmentGroupConfigSchema).annotate({
      description: 'List of environment groups in the organization.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the resource in the following format: `organizations/{org}/deployedIngressConfig`.',
    }),
  ),
  revisionCreateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Time at which the IngressConfig revision was created.',
    }),
  ),
  revisionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Revision id that defines the ordering on IngressConfig resources. The higher the revision, the more recently the configuration was deployed.',
    }),
  ),
  uid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A unique id for the ingress config that will only change if the organization is deleted and recreated.',
    }),
  ),
})

export type GoogleCloudApigeeV1IngressConfig = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1IngressConfigSchema
>

export const GoogleCloudApigeeV1InstanceSchema = Schema.Struct({
  consumerAcceptList: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. Customer accept list represents the list of projects (id/number) on customer side that can privately connect to the service attachment. It is an optional field which the customers can provide during the instance creation. By default, the customer project associated with the Apigee organization will be included to the list.',
    }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Time the instance was created in milliseconds since epoch.',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. Description of the instance.' }),
  ),
  diskEncryptionKeyName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Customer Managed Encryption Key (CMEK) used for disk and volume encryption. Required for Apigee paid subscriptions only. Use the following format: `projects/([^/]+)/locations/([^/]+)/keyRings/([^/]+)/cryptoKeys/([^/]+)`',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. Display name for the instance.' }),
  ),
  host: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Internal hostname or IP address of the Apigee endpoint used by clients to connect to the service.',
      readOnly: true,
    }),
  ),
  ipRange: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Comma-separated list of CIDR blocks of length 22 and/or 28 used to create the Apigee instance. Providing CIDR ranges is optional. You can provide just /22 or /28 or both (or neither). Ranges you provide should be freely available as part of a larger named range you have allocated to the Service Networking peering. If this parameter is not provided, Apigee automatically requests an available /22 and /28 CIDR block from Service Networking. Use the /22 CIDR block for configuring your firewall needs to allow traffic from Apigee. Input formats: `a.b.c.d/22` or `e.f.g.h/28` or `a.b.c.d/22,e.f.g.h/28`',
    }),
  ),
  lastModifiedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Time the instance was last modified in milliseconds since epoch.',
      readOnly: true,
    }),
  ),
  location: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. Compute Engine location where the instance resides.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Resource ID of the instance. Values must match the regular expression `^a-z{0,30}[a-z\\d]$`.',
    }),
  ),
  peeringCidrRange: Schema.optionalKey(
    Schema.Literals([
      'CIDR_RANGE_UNSPECIFIED',
      'SLASH_16',
      'SLASH_17',
      'SLASH_18',
      'SLASH_19',
      'SLASH_20',
      'SLASH_22',
      'SLASH_23',
    ]).annotate({
      description:
        'Optional. Size of the CIDR block range that will be reserved by the instance. PAID organizations support `SLASH_16` to `SLASH_20` and defaults to `SLASH_16`. Evaluation organizations support only `SLASH_23`.',
    }),
  ),
  port: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Port number of the exposed Apigee endpoint.',
      readOnly: true,
    }),
  ),
  runtimeVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Version of the runtime system running in the instance. The runtime system is the set of components that serve the API Proxy traffic in your Environments.',
      readOnly: true,
    }),
  ),
  serviceAttachment: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Resource name of the service attachment created for the instance in the format: `projects/*/regions/*/serviceAttachments/*` Apigee customers can privately forward traffic to this service attachment using the PSC endpoints.',
      readOnly: true,
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'CREATING', 'ACTIVE', 'DELETING', 'UPDATING']).annotate({
      description:
        'Output only. State of the instance. Values other than `ACTIVE` means the resource is not ready to use.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Apigee runtime instance.' })

export type GoogleCloudApigeeV1Instance = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1InstanceSchema
>

export const GoogleCloudApigeeV1InstanceAttachmentSchema = Schema.Struct({
  createdAt: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Time the attachment was created in milliseconds since epoch.',
      readOnly: true,
    }),
  ),
  environment: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID of the attached environment.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. ID of the attachment.', readOnly: true }),
  ),
}).annotate({
  description: 'InstanceAttachment represents the installation of an environment onto an instance.',
})

export type GoogleCloudApigeeV1InstanceAttachment = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1InstanceAttachmentSchema
>

export const GoogleCloudApigeeV1KeyValueEntrySchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Resource URI that can be used to identify the scope of the key value map entries.',
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Data or payload that is being retrieved and associated with the unique key.',
    }),
  ),
}).annotate({
  description:
    'Key value map pair where the value represents the data associated with the corresponding key. **Note**: Supported for Apigee hybrid 1.8.x and higher.',
})

export type GoogleCloudApigeeV1KeyValueEntry = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1KeyValueEntrySchema
>

export const GoogleCloudApigeeV1KeyValueMapSchema = Schema.Struct({
  encrypted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Required. Flag that specifies whether entry values will be encrypted. This field is retained for backward compatibility and the value of encrypted will always be `true`. Apigee X and hybrid do not support unencrypted key value maps.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. ID of the key value map.' }),
  ),
}).annotate({ description: 'Collection of key/value string pairs.' })

export type GoogleCloudApigeeV1KeyValueMap = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1KeyValueMapSchema
>

export const GoogleCloudApigeeV1KeystoreSchema = Schema.Struct({
  aliases: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Output only. Aliases in this keystore.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Resource ID for this keystore. Values must match the regular expression `[\\w[:space:].-]{1,255}`.',
    }),
  ),
}).annotate({ description: 'Datastore for Certificates and Aliases.' })

export type GoogleCloudApigeeV1Keystore = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1KeystoreSchema
>

export const GoogleCloudApigeeV1ListApiCategoriesResponseSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1ApiCategoryDataSchema).annotate({
      description: 'Details of categories.',
    }),
  ),
  errorCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID that can be used to find errors in the log files.' }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of the operation.' }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID that can be used to find request details in the log files.',
    }),
  ),
  status: Schema.optionalKey(Schema.String.annotate({ description: 'Status of the operation.' })),
}).annotate({ description: 'the response for ListApiCategoriesRequest.' })

export type GoogleCloudApigeeV1ListApiCategoriesResponse = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1ListApiCategoriesResponseSchema
>

export const GoogleCloudApigeeV1ListApiProductsResponseSchema = Schema.Struct({
  apiProduct: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1ApiProductSchema).annotate({
      description: 'Lists all API product names defined for an organization.',
    }),
  ),
})

export type GoogleCloudApigeeV1ListApiProductsResponse = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1ListApiProductsResponseSchema
>

export const GoogleCloudApigeeV1ListApiProxiesResponseSchema = Schema.Struct({
  proxies: Schema.optionalKey(Schema.Array(GoogleCloudApigeeV1ApiProxySchema)),
}).annotate({
  description:
    'To change this message, in the same CL add a change log in go/changing-api-proto-breaks-ui',
})

export type GoogleCloudApigeeV1ListApiProxiesResponse = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1ListApiProxiesResponseSchema
>

export const GoogleCloudApigeeV1ListAppsResponseSchema = Schema.Struct({
  app: Schema.optionalKey(Schema.Array(GoogleCloudApigeeV1AppSchema)),
})

export type GoogleCloudApigeeV1ListAppsResponse = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1ListAppsResponseSchema
>

export const GoogleCloudApigeeV1ListArchiveDeploymentsResponseSchema = Schema.Struct({
  archiveDeployments: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1ArchiveDeploymentSchema).annotate({
      description: 'Archive Deployments in the specified environment.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Page token that you can include in a ListArchiveDeployments request to retrieve the next page. If omitted, no subsequent pages exist.',
    }),
  ),
}).annotate({ description: 'Response for ListArchiveDeployments method.' })

export type GoogleCloudApigeeV1ListArchiveDeploymentsResponse = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1ListArchiveDeploymentsResponseSchema
>

export const GoogleCloudApigeeV1ListAsyncQueriesResponseSchema = Schema.Struct({
  queries: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1AsyncQuerySchema).annotate({
      description: 'The asynchronous queries belong to requested resource name.',
    }),
  ),
}).annotate({ description: 'The response for ListAsyncQueries.' })

export type GoogleCloudApigeeV1ListAsyncQueriesResponse = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1ListAsyncQueriesResponseSchema
>

export const GoogleCloudApigeeV1ListCustomReportsResponseSchema = Schema.Struct({
  qualifier: Schema.optionalKey(Schema.Array(GoogleCloudApigeeV1CustomReportSchema)),
}).annotate({ description: 'This message encapsulates a list of custom report definitions' })

export type GoogleCloudApigeeV1ListCustomReportsResponse = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1ListCustomReportsResponseSchema
>

export const GoogleCloudApigeeV1ListDataCollectorsResponseSchema = Schema.Struct({
  dataCollectors: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1DataCollectorSchema).annotate({
      description: 'Data collectors in the specified organization.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Page token that you can include in a ListDataCollectors request to retrieve the next page. If omitted, no subsequent pages exist.',
    }),
  ),
}).annotate({ description: 'Response for ListDataCollectors.' })

export type GoogleCloudApigeeV1ListDataCollectorsResponse = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1ListDataCollectorsResponseSchema
>

export const GoogleCloudApigeeV1ListDatastoresResponseSchema = Schema.Struct({
  datastores: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1DatastoreSchema).annotate({
      description: 'A list of datastores',
    }),
  ),
}).annotate({ description: 'The response for ListDatastores' })

export type GoogleCloudApigeeV1ListDatastoresResponse = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1ListDatastoresResponseSchema
>

export const GoogleCloudApigeeV1SessionSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The debug session ID.' })),
  timestampMs: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The first transaction creation timestamp in millisecond, recorded by UAP.',
    }),
  ),
}).annotate({ description: 'Session carries the debug session id and its creation time.' })

export type GoogleCloudApigeeV1Session = Schema.Schema.Type<typeof GoogleCloudApigeeV1SessionSchema>

export const GoogleCloudApigeeV1ListDebugSessionsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Page token that you can include in a ListDebugSessionsRequest to retrieve the next page. If omitted, no subsequent pages exist.',
    }),
  ),
  sessions: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1SessionSchema).annotate({
      description:
        'Session info that includes debug session ID and the first transaction creation timestamp.',
    }),
  ),
})

export type GoogleCloudApigeeV1ListDebugSessionsResponse = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1ListDebugSessionsResponseSchema
>

export const GoogleCloudApigeeV1ListDeploymentsResponseSchema = Schema.Struct({
  deployments: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1DeploymentSchema).annotate({
      description: 'List of deployments.',
    }),
  ),
})

export type GoogleCloudApigeeV1ListDeploymentsResponse = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1ListDeploymentsResponseSchema
>

export const GoogleCloudApigeeV1ListDeveloperAppsResponseSchema = Schema.Struct({
  app: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1DeveloperAppSchema).annotate({
      description: 'List of developer apps and their credentials.',
    }),
  ),
})

export type GoogleCloudApigeeV1ListDeveloperAppsResponse = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1ListDeveloperAppsResponseSchema
>

export const GoogleCloudApigeeV1ListDeveloperSubscriptionsResponseSchema = Schema.Struct({
  developerSubscriptions: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1DeveloperSubscriptionSchema).annotate({
      description: 'List of all subscriptions.',
    }),
  ),
  nextStartKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Value that can be sent as `startKey` to retrieve the next page of content. If this field is omitted, there are no subsequent pages.',
    }),
  ),
}).annotate({ description: 'Response for ListDeveloperSubscriptions.' })

export type GoogleCloudApigeeV1ListDeveloperSubscriptionsResponse = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1ListDeveloperSubscriptionsResponseSchema
>

export const GoogleCloudApigeeV1ListEndpointAttachmentsResponseSchema = Schema.Struct({
  endpointAttachments: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1EndpointAttachmentSchema).annotate({
      description: 'Endpoint attachments in the specified organization.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Page token that you can include in an `ListEndpointAttachments` request to retrieve the next page. If omitted, no subsequent pages exist.',
    }),
  ),
}).annotate({ description: 'Response for ListEndpointAttachments method.' })

export type GoogleCloudApigeeV1ListEndpointAttachmentsResponse = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1ListEndpointAttachmentsResponseSchema
>

export const GoogleCloudApigeeV1ListEnvironmentGroupAttachmentsResponseSchema = Schema.Struct({
  environmentGroupAttachments: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1EnvironmentGroupAttachmentSchema).annotate({
      description: 'EnvironmentGroupAttachments for the specified environment group.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Page token that you can include in a ListEnvironmentGroupAttachments request to retrieve the next page. If omitted, no subsequent pages exist.',
    }),
  ),
}).annotate({ description: 'Response for ListEnvironmentGroupAttachments.' })

export type GoogleCloudApigeeV1ListEnvironmentGroupAttachmentsResponse = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1ListEnvironmentGroupAttachmentsResponseSchema
>

export const GoogleCloudApigeeV1ListEnvironmentGroupsResponseSchema = Schema.Struct({
  environmentGroups: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1EnvironmentGroupSchema).annotate({
      description: 'EnvironmentGroups in the specified organization.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Page token that you can include in a ListEnvironmentGroups request to retrieve the next page. If omitted, no subsequent pages exist.',
    }),
  ),
}).annotate({ description: 'Response for ListEnvironmentGroups.' })

export type GoogleCloudApigeeV1ListEnvironmentGroupsResponse = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1ListEnvironmentGroupsResponseSchema
>

export const GoogleCloudApigeeV1ListEnvironmentResourcesResponseSchema = Schema.Struct({
  resourceFile: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1ResourceFileSchema).annotate({
      description: 'List of resources files.',
    }),
  ),
}).annotate({ description: 'Response for ListEnvironmentResources' })

export type GoogleCloudApigeeV1ListEnvironmentResourcesResponse = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1ListEnvironmentResourcesResponseSchema
>

export const GoogleCloudApigeeV1ListExportsResponseSchema = Schema.Struct({
  exports: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1ExportSchema).annotate({
      description: 'Details of the export jobs.',
    }),
  ),
}).annotate({ description: 'The response for ListExports' })

export type GoogleCloudApigeeV1ListExportsResponse = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1ListExportsResponseSchema
>

export const GoogleCloudApigeeV1ServiceIssuersMappingSchema = Schema.Struct({
  emailIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'List of trusted issuer email ids.' }),
  ),
  service: Schema.optionalKey(
    Schema.String.annotate({ description: 'String indicating the Apigee service name.' }),
  ),
})

export type GoogleCloudApigeeV1ServiceIssuersMapping = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1ServiceIssuersMappingSchema
>

export const GoogleCloudApigeeV1ListHybridIssuersResponseSchema = Schema.Struct({
  issuers: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1ServiceIssuersMappingSchema).annotate({
      description: 'Lists of hybrid services and its trusted issuer email ids.',
    }),
  ),
})

export type GoogleCloudApigeeV1ListHybridIssuersResponse = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1ListHybridIssuersResponseSchema
>

export const GoogleCloudApigeeV1ListInstanceAttachmentsResponseSchema = Schema.Struct({
  attachments: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1InstanceAttachmentSchema).annotate({
      description: 'Attachments for the instance.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Page token that you can include in a ListInstanceAttachments request to retrieve the next page of content. If omitted, no subsequent pages exist.',
    }),
  ),
}).annotate({ description: 'Response for ListInstanceAttachments.' })

export type GoogleCloudApigeeV1ListInstanceAttachmentsResponse = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1ListInstanceAttachmentsResponseSchema
>

export const GoogleCloudApigeeV1ListInstancesResponseSchema = Schema.Struct({
  instances: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1InstanceSchema).annotate({
      description: 'Instances in the specified organization.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Page token that you can include in a ListInstance request to retrieve the next page of content. If omitted, no subsequent pages exist.',
    }),
  ),
}).annotate({ description: 'Response for ListInstances.' })

export type GoogleCloudApigeeV1ListInstancesResponse = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1ListInstancesResponseSchema
>

export const GoogleCloudApigeeV1ListKeyValueEntriesResponseSchema = Schema.Struct({
  keyValueEntries: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1KeyValueEntrySchema).annotate({
      description: 'One or more key value map keys and values.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token that can be sent as `next_page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
}).annotate({
  description: 'The request structure for listing key value map keys and its corresponding values.',
})

export type GoogleCloudApigeeV1ListKeyValueEntriesResponse = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1ListKeyValueEntriesResponseSchema
>

export const GoogleCloudApigeeV1NatAddressSchema = Schema.Struct({
  ipAddress: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The static IPV4 address.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Resource ID of the NAT address.' }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'CREATING', 'RESERVED', 'ACTIVE', 'DELETING']).annotate({
      description: 'Output only. State of the nat address.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'Apigee NAT(network address translation) address. A NAT address is a static external IP address used for Internet egress traffic.',
})

export type GoogleCloudApigeeV1NatAddress = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1NatAddressSchema
>

export const GoogleCloudApigeeV1ListNatAddressesResponseSchema = Schema.Struct({
  natAddresses: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1NatAddressSchema).annotate({
      description: 'List of NAT Addresses for the instance.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Page token that you can include in a ListNatAddresses request to retrieve the next page of content. If omitted, no subsequent pages exist.',
    }),
  ),
}).annotate({ description: 'Response for ListNatAddresses.' })

export type GoogleCloudApigeeV1ListNatAddressesResponse = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1ListNatAddressesResponseSchema
>

export const GoogleCloudApigeeV1ListOfDevelopersResponseSchema = Schema.Struct({
  developer: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1DeveloperSchema).annotate({
      description: 'List of developers.',
    }),
  ),
})

export type GoogleCloudApigeeV1ListOfDevelopersResponse = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1ListOfDevelopersResponseSchema
>

export const GoogleCloudApigeeV1OrganizationProjectMappingSchema = Schema.Struct({
  location: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The Google Cloud region where control plane data is located. For more information, see https://cloud.google.com/about/locations/.',
      readOnly: true,
    }),
  ),
  organization: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the Apigee organization.' }),
  ),
  projectId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Google Cloud project associated with the Apigee organization',
    }),
  ),
  projectIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'DEPRECATED: Use `project_id`. An Apigee Organization is mapped to a single project.',
    }),
  ),
})

export type GoogleCloudApigeeV1OrganizationProjectMapping = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1OrganizationProjectMappingSchema
>

export const GoogleCloudApigeeV1ListOrganizationsResponseSchema = Schema.Struct({
  organizations: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1OrganizationProjectMappingSchema).annotate({
      description: 'List of Apigee organizations and associated Google Cloud projects.',
    }),
  ),
})

export type GoogleCloudApigeeV1ListOrganizationsResponse = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1ListOrganizationsResponseSchema
>

export const GoogleCloudApigeeV1RateRangeSchema = Schema.Struct({
  end: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Ending value of the range. Set to 0 or `null` for the last range of values.',
    }),
  ),
  fee: Schema.optionalKey(
    GoogleTypeMoneySchema.annotate({
      description: 'Fee to charge when total number of API calls falls within this range.',
    }),
  ),
  start: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Starting value of the range. Set to 0 or `null` for the initial range of values.',
    }),
  ),
}).annotate({
  description:
    'API call volume range and the fees charged when the total number of API calls is within the range.',
})

export type GoogleCloudApigeeV1RateRange = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1RateRangeSchema
>

export const GoogleCloudApigeeV1RevenueShareRangeSchema = Schema.Struct({
  end: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Ending value of the range. Set to 0 or `null` for the last range of values.',
    }),
  ),
  sharePercentage: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Percentage of the revenue to be shared with the developer. For example, to share 21 percent of the total revenue with the developer, set this value to 21. Specify a decimal number with a maximum of two digits following the decimal point.',
    }),
  ),
  start: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Starting value of the range. Set to 0 or `null` for the initial range of values.',
    }),
  ),
}).annotate({
  description:
    'API call volume range and the percentage of revenue to share with the developer when the total number of API calls is within the range.',
})

export type GoogleCloudApigeeV1RevenueShareRange = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1RevenueShareRangeSchema
>

export const GoogleCloudApigeeV1RatePlanSchema = Schema.Struct({
  apiproduct: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the API product that the rate plan is associated with.',
    }),
  ),
  billingPeriod: Schema.optionalKey(
    Schema.Literals(['BILLING_PERIOD_UNSPECIFIED', 'WEEKLY', 'MONTHLY']).annotate({
      description: 'Frequency at which the customer will be billed.',
    }),
  ),
  consumptionPricingRates: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1RateRangeSchema).annotate({
      description:
        'API call volume ranges and the fees charged when the total number of API calls is within a given range. The method used to calculate the final fee depends on the selected pricing model. For example, if the pricing model is `STAIRSTEP` and the ranges are defined as follows: ``` { "start": 1, "end": 100, "fee": 75 }, { "start": 101, "end": 200, "fee": 100 }, } ``` Then the following fees would be charged based on the total number of API calls (assuming the currency selected is `USD`): * 1 call costs $75 * 50 calls cost $75 * 150 calls cost $100 The number of API calls cannot exceed 200.',
    }),
  ),
  consumptionPricingType: Schema.optionalKey(
    Schema.Literals([
      'CONSUMPTION_PRICING_TYPE_UNSPECIFIED',
      'FIXED_PER_UNIT',
      'BANDED',
      'TIERED',
      'STAIRSTEP',
    ]).annotate({ description: 'Pricing model used for consumption-based charges.' }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Time that the rate plan was created in milliseconds since epoch.',
      readOnly: true,
    }),
  ),
  currencyCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Currency to be used for billing. Consists of a three-letter code as defined by the [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) standard.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of the rate plan.' }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Display name of the rate plan.' }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time when the rate plan will expire in milliseconds since epoch. Set to 0 or `null` to indicate that the rate plan should never expire.',
    }),
  ),
  fixedFeeFrequency: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Frequency at which the fixed fee is charged.',
    }),
  ),
  fixedRecurringFee: Schema.optionalKey(
    GoogleTypeMoneySchema.annotate({
      description:
        'Fixed amount that is charged at a defined interval and billed in advance of use of the API product. The fee will be prorated for the first billing period.',
    }),
  ),
  lastModifiedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Time the rate plan was last modified in milliseconds since epoch.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. Name of the rate plan.', readOnly: true }),
  ),
  paymentFundingModel: Schema.optionalKey(
    Schema.Literals(['PAYMENT_FUNDING_MODEL_UNSPECIFIED', 'PREPAID', 'POSTPAID']).annotate({
      description:
        'DEPRECATED: This field is no longer supported and will eventually be removed when Apigee Hybrid 1.5/1.6 is no longer supported. Instead, use the `billingType` field inside `DeveloperMonetizationConfig` resource. Flag that specifies the billing account type, prepaid or postpaid.',
    }),
  ),
  revenueShareRates: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1RevenueShareRangeSchema).annotate({
      description: 'Details of the revenue sharing model.',
    }),
  ),
  revenueShareType: Schema.optionalKey(
    Schema.Literals(['REVENUE_SHARE_TYPE_UNSPECIFIED', 'FIXED', 'VOLUME_BANDED']).annotate({
      description: 'Method used to calculate the revenue that is shared with developers.',
    }),
  ),
  setupFee: Schema.optionalKey(
    GoogleTypeMoneySchema.annotate({
      description: 'Initial, one-time fee paid when purchasing the API product.',
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Time when the rate plan becomes active in milliseconds since epoch.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'DRAFT', 'PUBLISHED']).annotate({
      description: 'Current state of the rate plan (draft or published).',
    }),
  ),
}).annotate({ description: 'Rate plan details.' })

export type GoogleCloudApigeeV1RatePlan = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1RatePlanSchema
>

export const GoogleCloudApigeeV1ListRatePlansResponseSchema = Schema.Struct({
  nextStartKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Value that can be sent as `startKey` to retrieve the next page of content. If this field is omitted, there are no subsequent pages.',
    }),
  ),
  ratePlans: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1RatePlanSchema).annotate({
      description: 'List of rate plans in an organization.',
    }),
  ),
}).annotate({ description: 'Response for ListRatePlans.' })

export type GoogleCloudApigeeV1ListRatePlansResponse = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1ListRatePlansResponseSchema
>

export const GoogleCloudApigeeV1SecurityIncidentSchema = Schema.Struct({
  detectionTypes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Output only. Detection types which are part of the incident. Examples: Flooder, OAuth Abuser, Static Content Scraper, Anomaly Detection.',
      readOnly: true,
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Display name of the security incident.' }),
  ),
  firstDetectedTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The time when events associated with the incident were first detected.',
      readOnly: true,
    }),
  ),
  lastDetectedTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The time when events associated with the incident were last detected.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. Name of the security incident resource. Format: organizations/{org}/environments/{environment}/securityIncidents/{incident} Example: organizations/apigee-org/environments/dev/securityIncidents/1234-5678-9101-1111',
    }),
  ),
  riskLevel: Schema.optionalKey(
    Schema.Literals(['RISK_LEVEL_UNSPECIFIED', 'LOW', 'MODERATE', 'SEVERE']).annotate({
      description: 'Output only. Risk level of the incident.',
      readOnly: true,
    }),
  ),
  trafficCount: Schema.optionalKey(
    Schema.String.annotate({ description: 'Total traffic detected as part of the incident.' }),
  ),
}).annotate({ description: 'Represents an SecurityIncident resource.' })

export type GoogleCloudApigeeV1SecurityIncident = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1SecurityIncidentSchema
>

export const GoogleCloudApigeeV1ListSecurityIncidentsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token that can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
  securityIncidents: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1SecurityIncidentSchema).annotate({
      description: 'List of security incidents in the organization',
    }),
  ),
}).annotate({ description: 'Response for ListSecurityIncidents.' })

export type GoogleCloudApigeeV1ListSecurityIncidentsResponse = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1ListSecurityIncidentsResponseSchema
>

export const GoogleCloudApigeeV1SecurityProfileEnvironmentSchema = Schema.Struct({
  attachTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Time at which environment was attached to the security profile.',
      readOnly: true,
    }),
  ),
  environment: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Name of the environment.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'Environment information of attached environments. Scoring an environment is enabled only if it is attached to a security profile.',
})

export type GoogleCloudApigeeV1SecurityProfileEnvironment = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1SecurityProfileEnvironmentSchema
>

export const GoogleCloudApigeeV1SecurityProfileScoringConfigSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of the config.' }),
  ),
  scorePath: Schema.optionalKey(
    Schema.String.annotate({ description: 'Path of the component config used for scoring.' }),
  ),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'Title of the config.' })),
}).annotate({ description: 'Security configurations to manage scoring.' })

export type GoogleCloudApigeeV1SecurityProfileScoringConfig = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1SecurityProfileScoringConfigSchema
>

export const GoogleCloudApigeeV1SecurityProfileSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Display name of the security profile.' }),
  ),
  environments: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1SecurityProfileEnvironmentSchema).annotate({
      description: 'List of environments attached to security profile.',
    }),
  ),
  maxScore: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. Maximum security score that can be generated by this profile.',
      readOnly: true,
    }),
  ),
  minScore: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. Minimum security score that can be generated by this profile.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. Name of the security profile resource. Format: organizations/{org}/securityProfiles/{profile}',
    }),
  ),
  revisionCreateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time when revision was created.',
      readOnly: true,
    }),
  ),
  revisionId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Revision ID of the security profile.',
      readOnly: true,
    }),
  ),
  revisionPublishTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The time when revision was published. Once published, the security profile revision cannot be updated further and can be attached to environments.',
      readOnly: true,
    }),
  ),
  revisionUpdateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time when revision was updated.',
      readOnly: true,
    }),
  ),
  scoringConfigs: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1SecurityProfileScoringConfigSchema).annotate({
      description: 'List of profile scoring configs in this revision.',
    }),
  ),
}).annotate({ description: 'Represents a SecurityProfile resource.' })

export type GoogleCloudApigeeV1SecurityProfile = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1SecurityProfileSchema
>

export const GoogleCloudApigeeV1ListSecurityProfileRevisionsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token that can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
  securityProfiles: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1SecurityProfileSchema).annotate({
      description:
        'List of security profile revisions. The revisions may be attached or unattached to any environment.',
    }),
  ),
}).annotate({ description: 'Response for ListSecurityProfileRevisions.' })

export type GoogleCloudApigeeV1ListSecurityProfileRevisionsResponse = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1ListSecurityProfileRevisionsResponseSchema
>

export const GoogleCloudApigeeV1ListSecurityProfilesResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token that can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
  securityProfiles: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1SecurityProfileSchema).annotate({
      description:
        'List of security profiles in the organization. The profiles may be attached or unattached to any environment. This will return latest revision of each profile.',
    }),
  ),
}).annotate({ description: 'Response for ListSecurityProfiles.' })

export type GoogleCloudApigeeV1ListSecurityProfilesResponse = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1ListSecurityProfilesResponseSchema
>

export const GoogleCloudApigeeV1SecurityReportMetadataSchema = Schema.Struct({
  dimensions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Dimensions of the SecurityReport.' }),
  ),
  endTimestamp: Schema.optionalKey(
    Schema.String.annotate({ description: 'End timestamp of the query range.' }),
  ),
  metrics: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Metrics of the SecurityReport. Example: ["name:bot_count,func:sum,alias:sum_bot_count"]',
    }),
  ),
  mimeType: Schema.optionalKey(
    Schema.String.annotate({ description: 'MIME type / Output format.' }),
  ),
  startTimestamp: Schema.optionalKey(
    Schema.String.annotate({ description: 'Start timestamp of the query range.' }),
  ),
  timeUnit: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Query GroupBy time unit. Example: "seconds", "minute", "hour"',
    }),
  ),
}).annotate({ description: 'Metadata for the security report.' })

export type GoogleCloudApigeeV1SecurityReportMetadata = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1SecurityReportMetadataSchema
>

export const GoogleCloudApigeeV1SecurityReportResultMetadataSchema = Schema.Struct({
  expires: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Expire_time is set to 7 days after report creation. Query result will be unaccessable after this time. Example: "2021-05-04T13:38:52-07:00"',
      readOnly: true,
    }),
  ),
  self: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Self link of the query results. Example: `/organizations/myorg/environments/myenv/securityReports/9cfc0d85-0f30-46d6-ae6f-318d0cb961bd/result` or following format if query is running at host level: `/organizations/myorg/hostSecurityReports/9cfc0d85-0f30-46d6-ae6f-318d0cb961bd/result`',
    }),
  ),
}).annotate({ description: 'Contains informations about the security report results.' })

export type GoogleCloudApigeeV1SecurityReportResultMetadata = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1SecurityReportResultMetadataSchema
>

export const GoogleCloudApigeeV1SecurityReportSchema = Schema.Struct({
  created: Schema.optionalKey(
    Schema.String.annotate({ description: 'Creation time of the query.' }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Display Name specified by the user.' }),
  ),
  envgroupHostname: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Hostname is available only when query is executed at host level.',
    }),
  ),
  error: Schema.optionalKey(
    Schema.String.annotate({ description: 'Error is set when query fails.' }),
  ),
  executionTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ExecutionTime is available only after the query is completed.',
    }),
  ),
  queryParams: Schema.optionalKey(
    GoogleCloudApigeeV1SecurityReportMetadataSchema.annotate({
      description: 'Contains information like metrics, dimenstions etc of the Security Report.',
    }),
  ),
  reportDefinitionId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Report Definition ID.' }),
  ),
  result: Schema.optionalKey(
    GoogleCloudApigeeV1SecurityReportResultMetadataSchema.annotate({
      description: 'Result is available only after the query is completed.',
    }),
  ),
  resultFileSize: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ResultFileSize is available only after the query is completed.',
    }),
  ),
  resultRows: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ResultRows is available only after the query is completed.',
    }),
  ),
  self: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Self link of the query. Example: `/organizations/myorg/environments/myenv/securityReports/9cfc0d85-0f30-46d6-ae6f-318d0cb961bd` or following format if query is running at host level: `/organizations/myorg/hostSecurityReports/9cfc0d85-0f30-46d6-ae6f-318d0cb961bd`',
    }),
  ),
  state: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Query state could be "enqueued", "running", "completed", "expired" and "failed".',
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Last updated timestamp for the query.',
      readOnly: true,
    }),
  ),
}).annotate({
  description: 'SecurityReport saves all the information about the created security report.',
})

export type GoogleCloudApigeeV1SecurityReport = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1SecurityReportSchema
>

export const GoogleCloudApigeeV1ListSecurityReportsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If the number of security reports exceeded the page size requested, the token can be used to fetch the next page in a subsequent call. If the response is the last page and there are no more reports to return this field is left empty.',
    }),
  ),
  securityReports: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1SecurityReportSchema).annotate({
      description: 'The security reports belong to requested resource name.',
    }),
  ),
}).annotate({ description: 'The response for SecurityReports.' })

export type GoogleCloudApigeeV1ListSecurityReportsResponse = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1ListSecurityReportsResponseSchema
>

export const GoogleCloudApigeeV1SharedFlowSchema = Schema.Struct({
  latestRevisionId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The id of the most recently created revision for this shared flow.',
    }),
  ),
  metaData: Schema.optionalKey(
    GoogleCloudApigeeV1EntityMetadataSchema.annotate({
      description: 'Metadata describing the shared flow.',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the shared flow.' })),
  revision: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A list of revisions of this shared flow.',
    }),
  ),
}).annotate({ description: 'The metadata describing a shared flow' })

export type GoogleCloudApigeeV1SharedFlow = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1SharedFlowSchema
>

export const GoogleCloudApigeeV1ListSharedFlowsResponseSchema = Schema.Struct({
  sharedFlows: Schema.optionalKey(Schema.Array(GoogleCloudApigeeV1SharedFlowSchema)),
}).annotate({
  description:
    'To change this message, in the same CL add a change log in go/changing-api-proto-breaks-ui',
})

export type GoogleCloudApigeeV1ListSharedFlowsResponse = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1ListSharedFlowsResponseSchema
>

export const GoogleCloudApigeeV1TraceSamplingConfigSchema = Schema.Struct({
  sampler: Schema.optionalKey(
    Schema.Literals(['SAMPLER_UNSPECIFIED', 'OFF', 'PROBABILITY']).annotate({
      description: 'Sampler of distributed tracing. OFF is the default value.',
    }),
  ),
  samplingRate: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Field sampling rate. This value is only applicable when using the PROBABILITY sampler. The supported values are > 0 and <= 0.5.',
    }),
  ),
}).annotate({
  description:
    'TraceSamplingConfig represents the detail settings of distributed tracing. Only the fields that are defined in the distributed trace configuration can be overridden using the distribute trace configuration override APIs.',
})

export type GoogleCloudApigeeV1TraceSamplingConfig = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1TraceSamplingConfigSchema
>

export const GoogleCloudApigeeV1TraceConfigOverrideSchema = Schema.Struct({
  apiProxy: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID of the API proxy that will have its trace configuration overridden.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID of the trace configuration override specified as a system-generated UUID.',
    }),
  ),
  samplingConfig: Schema.optionalKey(
    GoogleCloudApigeeV1TraceSamplingConfigSchema.annotate({
      description: 'Trace configuration to override.',
    }),
  ),
}).annotate({ description: 'A representation of a configuration override.' })

export type GoogleCloudApigeeV1TraceConfigOverride = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1TraceConfigOverrideSchema
>

export const GoogleCloudApigeeV1ListTraceConfigOverridesResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token value that can be passed as `page_token` to retrieve the next page of content.',
    }),
  ),
  traceConfigOverrides: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1TraceConfigOverrideSchema).annotate({
      description: 'List all trace configuration overrides in an environment.',
    }),
  ),
}).annotate({ description: 'Response for ListTraceConfigOverrides.' })

export type GoogleCloudApigeeV1ListTraceConfigOverridesResponse = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1ListTraceConfigOverridesResponseSchema
>

export const GoogleCloudApigeeV1MetadataSchema = Schema.Struct({
  errors: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'List of error messages as strings.' }),
  ),
  notices: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'List of additional information such as data source, if result was truncated. For example: ``` "notices": [ "Source:Postgres", "PG Host:uappg0rw.e2e.apigeeks.net", "query served by:4b64601e-40de-4eb1-bfb9-eeee7ac929ed", "Table used: edge.api.uapgroup2.agg_api" ]```',
    }),
  ),
}).annotate({ description: 'Encapsulates additional information about query execution.' })

export type GoogleCloudApigeeV1Metadata = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1MetadataSchema
>

export const GoogleCloudApigeeV1MetricAggregationSchema = Schema.Struct({
  aggregation: Schema.optionalKey(
    Schema.Literals([
      'AGGREGATION_FUNCTION_UNSPECIFIED',
      'AVG',
      'SUM',
      'MIN',
      'MAX',
      'COUNT_DISTINCT',
    ]).annotate({ description: 'Aggregation function associated with the metric.' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the metric' })),
  order: Schema.optionalKey(
    Schema.Literals(['ORDER_UNSPECIFIED', 'ASCENDING', 'DESCENDING']).annotate({
      description:
        'Ordering for this aggregation in the result. For time series this is ignored since the ordering of points depends only on the timestamp, not the values.',
    }),
  ),
}).annotate({ description: 'The optionally aggregated metric to query with its ordering.' })

export type GoogleCloudApigeeV1MetricAggregation = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1MetricAggregationSchema
>

export const GoogleCloudApigeeV1OperationMetadataProgressSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: "Description of the operation's progress." }),
  ),
  details: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({ description: 'The additional details of the progress.' }),
  ),
  percentDone: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The percentage of the operation progress.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'NOT_STARTED', 'IN_PROGRESS', 'FINISHED']).annotate({
      description: 'State of the operation.',
    }),
  ),
}).annotate({ description: 'Information about operation progress.' })

export type GoogleCloudApigeeV1OperationMetadataProgress = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1OperationMetadataProgressSchema
>

export const GoogleCloudApigeeV1OperationMetadataSchema = Schema.Struct({
  operationType: Schema.optionalKey(
    Schema.Literals(['OPERATION_TYPE_UNSPECIFIED', 'INSERT', 'DELETE', 'UPDATE']),
  ),
  progress: Schema.optionalKey(
    GoogleCloudApigeeV1OperationMetadataProgressSchema.annotate({
      description: 'Progress of the operation.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'NOT_STARTED', 'IN_PROGRESS', 'FINISHED']),
  ),
  targetResourceName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the resource for which the operation is operating on.',
    }),
  ),
  warnings: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Warnings encountered while executing the operation.',
    }),
  ),
}).annotate({ description: 'Metadata describing an Operation.' })

export type GoogleCloudApigeeV1OperationMetadata = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1OperationMetadataSchema
>

export const GoogleCloudApigeeV1OptimizedStatsNodeSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(Schema.Unknown)),
}).annotate({
  description:
    'Encapsulates a data node as represented below: ``` { "identifier": { "names": [ "apiproxy" ], "values": [ "sirjee" ] }, "metric": [ { "env": "prod", "name": "sum(message_count)", "values": [ 36.0 ] } ] }``` or ``` { "env": "prod", "name": "sum(message_count)", "values": [ 36.0 ] }``` Depending on whether a dimension is present in the query or not the data node type can be a simple metric value or dimension identifier with list of metrics.',
})

export type GoogleCloudApigeeV1OptimizedStatsNode = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1OptimizedStatsNodeSchema
>

export const GoogleCloudApigeeV1OptimizedStatsResponseSchema = Schema.Struct({
  TimeUnit: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of time unit values. Time unit refers to an epoch timestamp value.',
    }),
  ),
  metaData: Schema.optionalKey(
    GoogleCloudApigeeV1MetadataSchema.annotate({
      description: 'Metadata information about the query executed.',
    }),
  ),
  resultTruncated: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Boolean flag that indicates whether the results were truncated based on the limit parameter.',
    }),
  ),
  stats: Schema.optionalKey(
    GoogleCloudApigeeV1OptimizedStatsNodeSchema.annotate({ description: '`stats` results.' }),
  ),
}).annotate({ description: 'Encapsulates a response format for JavaScript Optimized Scenario.' })

export type GoogleCloudApigeeV1OptimizedStatsResponse = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1OptimizedStatsResponseSchema
>

export const GoogleCloudApigeeV1OptimizedStatsSchema = Schema.Struct({
  Response: Schema.optionalKey(
    GoogleCloudApigeeV1OptimizedStatsResponseSchema.annotate({
      description:
        'Wraps the `stats` response for JavaScript Optimized Scenario with a response key. For example: ```{ "Response": { "TimeUnit": [], "metaData": { "errors": [], "notices": [ "Source:Postgres", "Table used: edge.api.aaxgroup001.agg_api", "PG Host:ruappg08-ro.production.apigeeks.net", "query served by:80c4ebca-6a10-4a2e-8faf-c60c1ee306ca" ] }, "resultTruncated": false, "stats": { "data": [ { "identifier": { "names": [ "apiproxy" ], "values": [ "sirjee" ] }, "metric": [ { "env": "prod", "name": "sum(message_count)", "values": [ 36.0 ] }, { "env": "prod", "name": "sum(is_error)", "values": [ 36.0 ] } ] } ] } } }```',
    }),
  ),
})

export type GoogleCloudApigeeV1OptimizedStats = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1OptimizedStatsSchema
>

export const GoogleCloudApigeeV1OrganizationSchema = Schema.Struct({
  addonsConfig: Schema.optionalKey(
    GoogleCloudApigeeV1AddonsConfigSchema.annotate({
      description: 'Addon configurations of the Apigee organization.',
    }),
  ),
  analyticsRegion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. DEPRECATED: This field will be deprecated once Apigee supports DRZ. Primary Google Cloud region for analytics data storage. For valid values, see [Create an Apigee organization](https://cloud.google.com/apigee/docs/api-platform/get-started/create-org).',
    }),
  ),
  apiConsumerDataEncryptionKeyName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Cloud KMS key name used for encrypting API consumer data. Required for US/EU regions when [BillingType](#BillingType) is `SUBSCRIPTION`. When [BillingType](#BillingType) is `EVALUATION` or the region is not US/EU, a Google-Managed encryption key will be used. Format: `projects/*/locations/*/keyRings/*/cryptoKeys/*`',
    }),
  ),
  apiConsumerDataLocation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This field is needed only for customers with control plane in US or EU. Apigee stores some control plane data only in single region. This field determines which single region Apigee should use. For example: "us-west1" when control plane is in US or "europe-west2" when control plane is in EU.',
    }),
  ),
  apigeeProjectId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Apigee Project ID associated with the organization. Use this project to allowlist Apigee in the Service Attachment when using private service connect with Apigee.',
      readOnly: true,
    }),
  ),
  attributes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Not used by Apigee.' }),
  ),
  authorizedNetwork: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Compute Engine network used for Service Networking to be peered with Apigee runtime instances. See [Getting started with the Service Networking API](https://cloud.google.com/service-infrastructure/docs/service-networking/getting-started). Valid only when [RuntimeType](#RuntimeType) is set to `CLOUD`. The value must be set before the creation of a runtime instance and can be updated only when there are no runtime instances. For example: `default`. Apigee also supports shared VPC (that is, the host network project is not the same as the one that is peering with Apigee). See [Shared VPC overview](https://cloud.google.com/vpc/docs/shared-vpc). To use a shared VPC network, use the following format: `projects/{host-project-id}/{region}/networks/{network-name}`. For example: `projects/my-sharedvpc-host/global/networks/mynetwork` **Note:** Not supported for Apigee hybrid.',
    }),
  ),
  billingType: Schema.optionalKey(
    Schema.Literals(['BILLING_TYPE_UNSPECIFIED', 'SUBSCRIPTION', 'EVALUATION', 'PAYG']).annotate({
      description:
        'Billing type of the Apigee organization. See [Apigee pricing](https://cloud.google.com/apigee/pricing).',
    }),
  ),
  caCertificate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Base64-encoded public certificate for the root CA of the Apigee organization. Valid only when [RuntimeType](#RuntimeType) is `CLOUD`.',
      readOnly: true,
    }),
  ),
  controlPlaneEncryptionKeyName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Cloud KMS key name used for encrypting control plane data that is stored in a multi region. Required when [BillingType](#BillingType) is `SUBSCRIPTION`. When [BillingType](#BillingType) is `EVALUATION`, a Google-Managed encryption key will be used. Format: `projects/*/locations/*/keyRings/*/cryptoKeys/*`',
    }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Time that the Apigee organization was created in milliseconds since epoch.',
      readOnly: true,
    }),
  ),
  customerName: Schema.optionalKey(Schema.String.annotate({ description: 'Not used by Apigee.' })),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of the Apigee organization.' }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Display name for the Apigee organization. Unused, but reserved for future use.',
    }),
  ),
  environments: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Output only. List of environments in the Apigee organization.',
      readOnly: true,
    }),
  ),
  expiresAt: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Time that the Apigee organization is scheduled for deletion.',
      readOnly: true,
    }),
  ),
  lastModifiedAt: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Time that the Apigee organization was last modified in milliseconds since epoch.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Name of the Apigee organization.',
      readOnly: true,
    }),
  ),
  portalDisabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Configuration for the Portals settings.' }),
  ),
  projectId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Project ID associated with the Apigee organization.',
      readOnly: true,
    }),
  ),
  properties: Schema.optionalKey(
    GoogleCloudApigeeV1PropertiesSchema.annotate({
      description: 'Properties defined in the Apigee organization profile.',
    }),
  ),
  runtimeDatabaseEncryptionKeyName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Cloud KMS key name used for encrypting the data that is stored and replicated across runtime instances. Update is not allowed after the organization is created. Required when [RuntimeType](#RuntimeType) is `CLOUD`. If not specified when [RuntimeType](#RuntimeType) is `TRIAL`, a Google-Managed encryption key will be used. For example: "projects/foo/locations/us/keyRings/bar/cryptoKeys/baz". **Note:** Not supported for Apigee hybrid.',
    }),
  ),
  runtimeType: Schema.optionalKey(
    Schema.Literals(['RUNTIME_TYPE_UNSPECIFIED', 'CLOUD', 'HYBRID']).annotate({
      description:
        'Required. Runtime type of the Apigee organization based on the Apigee subscription purchased.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'CREATING', 'ACTIVE', 'DELETING', 'UPDATING']).annotate({
      description:
        'Output only. State of the organization. Values other than ACTIVE means the resource is not ready to use.',
      readOnly: true,
    }),
  ),
  subscriptionType: Schema.optionalKey(
    Schema.Literals(['SUBSCRIPTION_TYPE_UNSPECIFIED', 'PAID', 'TRIAL']).annotate({
      description:
        'Output only. DEPRECATED: This will eventually be replaced by BillingType. Subscription type of the Apigee organization. Valid values include trial (free, limited, and for evaluation purposes only) or paid (full subscription has been purchased). See [Apigee pricing](https://cloud.google.com/apigee/pricing/).',
      readOnly: true,
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['TYPE_UNSPECIFIED', 'TYPE_TRIAL', 'TYPE_PAID', 'TYPE_INTERNAL']).annotate({
      description: 'Not used by Apigee.',
    }),
  ),
})

export type GoogleCloudApigeeV1Organization = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1OrganizationSchema
>

export const GoogleCloudApigeeV1ProvisionOrganizationRequestSchema = Schema.Struct({
  analyticsRegion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Primary Cloud Platform region for analytics data storage. For valid values, see [Create an organization](https://cloud.google.com/apigee/docs/hybrid/latest/precog-provision). Defaults to `us-west1`.',
    }),
  ),
  authorizedNetwork: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Compute Engine network used for Service Networking to be peered with Apigee runtime instances. See [Getting started with the Service Networking API](https://cloud.google.com/service-infrastructure/docs/service-networking/getting-started). Apigee also supports shared VPC (that is, the host network project is not the same as the one that is peering with Apigee). See [Shared VPC overview](https://cloud.google.com/vpc/docs/shared-vpc). To use a shared VPC network, use the following format: `projects/{host-project-id}/{region}/networks/{network-name}`. For example: `projects/my-sharedvpc-host/global/networks/mynetwork`',
    }),
  ),
  runtimeLocation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Cloud Platform location for the runtime instance. Defaults to zone `us-west1-a`. If a region is provided, `EVAL` organizations will use the region for automatically selecting a zone for the runtime instance.',
    }),
  ),
}).annotate({ description: 'Request for ProvisionOrganization.' })

export type GoogleCloudApigeeV1ProvisionOrganizationRequest = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1ProvisionOrganizationRequestSchema
>

export const GoogleCloudApigeeV1QueryMetricSchema = Schema.Struct({
  alias: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Alias for the metric. Alias will be used to replace metric name in query results.',
    }),
  ),
  function: Schema.optionalKey(
    Schema.String.annotate({ description: 'Aggregation function: avg, min, max, or sum.' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Required. Metric name.' })),
  operator: Schema.optionalKey(
    Schema.String.annotate({ description: 'One of `+`, `-`, `/`, `%`, `*`.' }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Operand value should be provided when operator is set.',
    }),
  ),
}).annotate({
  description:
    'More info about Metric: https://docs.apigee.com/api-platform/analytics/analytics-reference#metrics',
})

export type GoogleCloudApigeeV1QueryMetric = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1QueryMetricSchema
>

export const GoogleCloudApigeeV1QuerySchema = Schema.Struct({
  csvDelimiter: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Delimiter used in the CSV file, if `outputFormat` is set to `csv`. Defaults to the `,` (comma) character. Supported delimiter characters include comma (`,`), pipe (`|`), and tab (`\\t`).',
    }),
  ),
  dimensions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of dimensions. https://docs.apigee.com/api-platform/analytics/analytics-reference#dimensions',
    }),
  ),
  envgroupHostname: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Hostname needs to be specified if query intends to run at host level. This field is only allowed when query is submitted by CreateHostAsyncQuery where analytics data will be grouped by organization and hostname.',
    }),
  ),
  filter: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Boolean expression that can be used to filter data. Filter expressions can be combined using AND/OR terms and should be fully parenthesized to avoid ambiguity. See Analytics metrics, dimensions, and filters reference https://docs.apigee.com/api-platform/analytics/analytics-reference for more information on the fields available to filter on. For more information on the tokens that you use to build filter expressions, see Filter expression syntax. https://docs.apigee.com/api-platform/analytics/asynch-reports-api#filter-expression-syntax',
    }),
  ),
  groupByTimeUnit: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time unit used to group the result set. Valid values include: second, minute, hour, day, week, or month. If a query includes groupByTimeUnit, then the result is an aggregation based on the specified time unit and the resultant timestamp does not include milliseconds precision. If a query omits groupByTimeUnit, then the resultant timestamp includes milliseconds precision.',
    }),
  ),
  limit: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Maximum number of rows that can be returned in the result.',
    }),
  ),
  metrics: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1QueryMetricSchema).annotate({
      description: 'A list of Metrics.',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Asynchronous Query Name.' })),
  outputFormat: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Valid values include: `csv` or `json`. Defaults to `json`. Note: Configure the delimiter for CSV output using the csvDelimiter property.',
    }),
  ),
  reportDefinitionId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Asynchronous Report ID.' }),
  ),
  timeRange: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'Required. Time range for the query. Can use the following predefined strings to specify the time range: `last60minutes` `last24hours` `last7days` Or, specify the timeRange as a structure describing start and end timestamps in the ISO format: yyyy-mm-ddThh:mm:ssZ. Example: "timeRange": { "start": "2018-07-29T00:13:00Z", "end": "2018-08-01T00:18:00Z" }',
    }),
  ),
})

export type GoogleCloudApigeeV1Query = Schema.Schema.Type<typeof GoogleCloudApigeeV1QuerySchema>

export const GoogleCloudApigeeV1QueryTabularStatsRequestSchema = Schema.Struct({
  dimensions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Required. List of dimension names to group the aggregations by.',
    }),
  ),
  filter: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Filter further on specific dimension values. Follows the same grammar as custom report's filter expressions. Example, apiproxy eq 'foobar'. https://cloud.google.com/apigee/docs/api-platform/analytics/analytics-reference#filters",
    }),
  ),
  metrics: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1MetricAggregationSchema).annotate({
      description: 'Required. List of metrics and their aggregations.',
    }),
  ),
  pageSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Page size represents the number of rows.',
    }),
  ),
  pageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'Identifies a sequence of rows.' }),
  ),
  timeRange: Schema.optionalKey(
    GoogleTypeIntervalSchema.annotate({ description: 'Time range for the stats.' }),
  ),
}).annotate({
  description:
    'Request payload representing the query to be run for fetching security statistics as rows.',
})

export type GoogleCloudApigeeV1QueryTabularStatsRequest = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1QueryTabularStatsRequestSchema
>

export const GoogleCloudApigeeV1QueryTabularStatsResponseSchema = Schema.Struct({
  columns: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Column names corresponding to the same order as the inner values in the stats field.',
    }),
  ),
  nextPageToken: Schema.optionalKey(Schema.String.annotate({ description: 'Next page token.' })),
  values: Schema.optionalKey(
    Schema.Array(Schema.Array(Schema.Unknown)).annotate({
      description: 'Resultant rows from the executed query.',
    }),
  ),
}).annotate({
  description:
    'Encapsulates two kinds of stats that are results of the dimensions and aggregations requested. - Tabular rows. - Time series data. Example of tabular rows, Represents security stats results as a row of flat values.',
})

export type GoogleCloudApigeeV1QueryTabularStatsResponse = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1QueryTabularStatsResponseSchema
>

export const GoogleCloudApigeeV1QueryTimeSeriesStatsRequestSchema = Schema.Struct({
  dimensions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'List of dimension names to group the aggregations by. If no dimensions are passed, a single trend line representing the requested metric aggregations grouped by environment is returned.',
    }),
  ),
  filter: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Filter further on specific dimension values. Follows the same grammar as custom report's filter expressions. Example, apiproxy eq 'foobar'. https://cloud.google.com/apigee/docs/api-platform/analytics/analytics-reference#filters",
    }),
  ),
  metrics: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1MetricAggregationSchema).annotate({
      description: 'Required. List of metrics and their aggregations.',
    }),
  ),
  pageSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Page size represents the number of time series sequences, one per unique set of dimensions and their values.',
    }),
  ),
  pageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Page token stands for a specific collection of time series sequences.',
    }),
  ),
  timeRange: Schema.optionalKey(
    GoogleTypeIntervalSchema.annotate({ description: 'Required. Time range for the stats.' }),
  ),
  timestampOrder: Schema.optionalKey(
    Schema.Literals(['ORDER_UNSPECIFIED', 'ASCENDING', 'DESCENDING']).annotate({
      description:
        'Order the sequences in increasing or decreasing order of timestamps. Default is descending order of timestamps (latest first).',
    }),
  ),
  windowSize: Schema.optionalKey(
    Schema.Literals(['WINDOW_SIZE_UNSPECIFIED', 'MINUTE', 'HOUR', 'DAY', 'MONTH']).annotate({
      description: 'Time buckets to group the stats by.',
    }),
  ),
}).annotate({
  description:
    'QueryTimeSeriesStatsRequest represents a query that returns a collection of time series sequences grouped by their values.',
})

export type GoogleCloudApigeeV1QueryTimeSeriesStatsRequest = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1QueryTimeSeriesStatsRequestSchema
>

export const GoogleCloudApigeeV1QueryTimeSeriesStatsResponseSequenceSchema = Schema.Struct({
  dimensions: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Map of dimensions and their values that uniquely identifies a time series sequence.',
    }),
  ),
  points: Schema.optionalKey(
    Schema.Array(Schema.Array(Schema.Unknown)).annotate({
      description: 'List of points. First value of each inner list is a timestamp.',
    }),
  ),
}).annotate({ description: 'A sequence of time series.' })

export type GoogleCloudApigeeV1QueryTimeSeriesStatsResponseSequence = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1QueryTimeSeriesStatsResponseSequenceSchema
>

export const GoogleCloudApigeeV1QueryTimeSeriesStatsResponseSchema = Schema.Struct({
  columns: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Column names corresponding to the same order as the inner values in the stats field.',
    }),
  ),
  nextPageToken: Schema.optionalKey(Schema.String.annotate({ description: 'Next page token.' })),
  values: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1QueryTimeSeriesStatsResponseSequenceSchema).annotate({
      description: 'Results of the query returned as a JSON array.',
    }),
  ),
}).annotate({
  description: 'Represents security stats result as a collection of time series sequences.',
})

export type GoogleCloudApigeeV1QueryTimeSeriesStatsResponse = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1QueryTimeSeriesStatsResponseSchema
>

export const GoogleCloudApigeeV1ReferenceSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. A human-readable description of this reference.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The resource id of this reference. Values must match the regular expression [\\w\\s\\-.]+.',
    }),
  ),
  refers: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The id of the resource to which this reference refers. Must be the id of a resource that exists in the parent environment and is of the given resource_type.',
    }),
  ),
  resourceType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The type of resource referred to by this reference. Valid values are 'KeyStore' or 'TrustStore'.",
    }),
  ),
}).annotate({
  description:
    'A Reference configuration. References must refer to a keystore that also exists in the parent environment.',
})

export type GoogleCloudApigeeV1Reference = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1ReferenceSchema
>

export const GoogleCloudApigeeV1UpdateErrorSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Status code.' }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'User-friendly error message.' }),
  ),
  resource: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The sub resource specific to this error (e.g. a proxy deployed within the EnvironmentConfig). If empty the error refers to the top level resource.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A string that uniquely identifies the type of error. This provides a more reliable means to deduplicate errors across revisions and instances.',
    }),
  ),
}).annotate({ description: 'Details on why a resource update failed in the runtime.' })

export type GoogleCloudApigeeV1UpdateError = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1UpdateErrorSchema
>

export const GoogleCloudApigeeV1RevisionStatusSchema = Schema.Struct({
  errors: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1UpdateErrorSchema).annotate({
      description: 'Errors reported when attempting to load this revision.',
    }),
  ),
  jsonSpec: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The json content of the resource revision. Large specs should be sent individually via the spec field to avoid hitting request size limits.',
    }),
  ),
  replicas: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of replicas that have successfully loaded this revision.',
    }),
  ),
  revisionId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The revision of the resource.' }),
  ),
}).annotate({ description: 'The status of a specific resource revision.' })

export type GoogleCloudApigeeV1RevisionStatus = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1RevisionStatusSchema
>

export const GoogleCloudApigeeV1ResourceStatusSchema = Schema.Struct({
  resource: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name. Currently only two resources are supported: EnvironmentGroup - organizations/{org}/envgroups/{envgroup} EnvironmentConfig - organizations/{org}/environments/{environment}/deployedConfig',
    }),
  ),
  revisions: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1RevisionStatusSchema).annotate({
      description: 'Revisions of the resource currently deployed in the instance.',
    }),
  ),
  totalReplicas: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The total number of replicas that should have this resource.',
    }),
  ),
  uid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The uid of the resource. In the unexpected case that the instance has multiple uids for the same name, they should be reported under separate ResourceStatuses.',
    }),
  ),
}).annotate({ description: 'The status of a resource loaded in the runtime.' })

export type GoogleCloudApigeeV1ResourceStatus = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1ResourceStatusSchema
>

export const GoogleCloudApigeeV1ReportInstanceStatusRequestSchema = Schema.Struct({
  instanceUid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A unique ID for the instance which is guaranteed to be unique in case the user installs multiple hybrid runtimes with the same instance ID.',
    }),
  ),
  reportTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The time the report was generated in the runtime. Used to prevent an old status from overwriting a newer one. An instance should space out it's status reports so that clock skew does not play a factor.",
    }),
  ),
  resources: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1ResourceStatusSchema).annotate({
      description: 'Status for config resources',
    }),
  ),
}).annotate({ description: 'Request for ReportInstanceStatus.' })

export type GoogleCloudApigeeV1ReportInstanceStatusRequest = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1ReportInstanceStatusRequestSchema
>

export const GoogleCloudApigeeV1ReportInstanceStatusResponseSchema = Schema.Struct({}).annotate({
  description: 'Placeholder for future enhancements to status reporting protocol',
})

export type GoogleCloudApigeeV1ReportInstanceStatusResponse = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1ReportInstanceStatusResponseSchema
>

export const GoogleCloudApigeeV1RuntimeConfigSchema = Schema.Struct({
  analyticsBucket: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Cloud Storage bucket used for uploading Analytics records.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the resource in the following format: `organizations/{org}/runtimeConfig`.',
    }),
  ),
  tenantProjectId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Output only. Tenant project ID associated with the Apigee organization. The tenant project is used to host Google-managed resources that are dedicated to this Apigee organization. Clients have limited access to resources within the tenant project used to support Apigee runtime instances. Access to the tenant project is managed using SetSyncAuthorization. It can be empty if the tenant project hasn't been created yet.",
      readOnly: true,
    }),
  ),
  traceBucket: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Cloud Storage bucket used for uploading Trace records.',
    }),
  ),
}).annotate({
  description: 'Runtime configuration for the organization. Response for GetRuntimeConfig.',
})

export type GoogleCloudApigeeV1RuntimeConfig = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1RuntimeConfigSchema
>

export const GoogleCloudApigeeV1SchemaSchemaPropertySchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time the field was created in RFC3339 string form. For example: `2016-02-26T10:23:09.592Z`.',
    }),
  ),
  custom: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Flag that specifies whether the field is standard in the dataset or a custom field created by the customer. `true` indicates that it is a custom field.',
    }),
  ),
  type: Schema.optionalKey(Schema.String.annotate({ description: 'Data type of the field.' })),
}).annotate({ description: 'Properties for the schema field.' })

export type GoogleCloudApigeeV1SchemaSchemaProperty = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1SchemaSchemaPropertySchema
>

export const GoogleCloudApigeeV1SchemaSchemaElementSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the field.' })),
  properties: Schema.optionalKey(
    GoogleCloudApigeeV1SchemaSchemaPropertySchema.annotate({
      description:
        'Properties for the schema field. For example: { "createTime": "2016-02-26T10:23:09.592Z", "custom": "false", "type": "string" }',
    }),
  ),
}).annotate({ description: 'Message type for the schema element' })

export type GoogleCloudApigeeV1SchemaSchemaElement = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1SchemaSchemaElementSchema
>

export const GoogleCloudApigeeV1SchemaSchema = Schema.Struct({
  dimensions: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1SchemaSchemaElementSchema).annotate({
      description: 'List of schema fields grouped as dimensions.',
    }),
  ),
  meta: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Additional metadata associated with schema. This is a legacy field and usually consists of an empty array of strings.',
    }),
  ),
  metrics: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1SchemaSchemaElementSchema).annotate({
      description:
        'List of schema fields grouped as dimensions that can be used with an aggregate function such as `sum`, `avg`, `min`, and `max`.',
    }),
  ),
}).annotate({ description: 'Response for Schema call' })

export type GoogleCloudApigeeV1Schema = Schema.Schema.Type<typeof GoogleCloudApigeeV1SchemaSchema>

export const GoogleCloudApigeeV1SecurityProfileEnvironmentAssociationSchema = Schema.Struct({
  attachTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time when environment was attached to the security profile.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. Name of the profile-environment association resource. Format: organizations/{org}/securityProfiles/{profile}/environments/{env}',
    }),
  ),
  securityProfileRevisionId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Revision ID of the security profile.' }),
  ),
}).annotate({ description: 'Represents a SecurityProfileEnvironmentAssociation resource.' })

export type GoogleCloudApigeeV1SecurityProfileEnvironmentAssociation = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1SecurityProfileEnvironmentAssociationSchema
>

export const GoogleCloudApigeeV1SecurityReportQueryMetricSchema = Schema.Struct({
  aggregationFunction: Schema.optionalKey(
    Schema.String.annotate({ description: 'Aggregation function: avg, min, max, or sum.' }),
  ),
  alias: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Alias for the metric. Alias will be used to replace metric name in query results.',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Required. Metric name.' })),
  operator: Schema.optionalKey(
    Schema.String.annotate({ description: 'One of `+`, `-`, `/`, `%`, `*`.' }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Operand value should be provided when operator is set.',
    }),
  ),
}).annotate({ description: 'Metric of the Query' })

export type GoogleCloudApigeeV1SecurityReportQueryMetric = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1SecurityReportQueryMetricSchema
>

export const GoogleCloudApigeeV1SecurityReportQuerySchema = Schema.Struct({
  csvDelimiter: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Delimiter used in the CSV file, if `outputFormat` is set to `csv`. Defaults to the `,` (comma) character. Supported delimiter characters include comma (`,`), pipe (`|`), and tab (`\\t`).',
    }),
  ),
  dimensions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of dimensions. https://docs.apigee.com/api-platform/analytics/analytics-reference#dimensions',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Security Report display name which users can specify.',
    }),
  ),
  envgroupHostname: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Hostname needs to be specified if query intends to run at host level. This field is only allowed when query is submitted by CreateHostSecurityReport where analytics data will be grouped by organization and hostname.',
    }),
  ),
  filter: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Boolean expression that can be used to filter data. Filter expressions can be combined using AND/OR terms and should be fully parenthesized to avoid ambiguity. See Analytics metrics, dimensions, and filters reference https://docs.apigee.com/api-platform/analytics/analytics-reference for more information on the fields available to filter on. For more information on the tokens that you use to build filter expressions, see Filter expression syntax. https://docs.apigee.com/api-platform/analytics/asynch-reports-api#filter-expression-syntax',
    }),
  ),
  groupByTimeUnit: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time unit used to group the result set. Valid values include: second, minute, hour, day, week, or month. If a query includes groupByTimeUnit, then the result is an aggregation based on the specified time unit and the resultant timestamp does not include milliseconds precision. If a query omits groupByTimeUnit, then the resultant timestamp includes milliseconds precision.',
    }),
  ),
  limit: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Maximum number of rows that can be returned in the result.',
    }),
  ),
  metrics: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1SecurityReportQueryMetricSchema).annotate({
      description: 'A list of Metrics.',
    }),
  ),
  mimeType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Valid values include: `csv` or `json`. Defaults to `json`. Note: Configure the delimiter for CSV output using the csvDelimiter property.',
    }),
  ),
  reportDefinitionId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Report Definition ID.' }),
  ),
  timeRange: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'Required. Time range for the query. Can use the following predefined strings to specify the time range: `last60minutes` `last24hours` `last7days` Or, specify the timeRange as a structure describing start and end timestamps in the ISO format: yyyy-mm-ddThh:mm:ssZ. Example: "timeRange": { "start": "2018-07-29T00:13:00Z", "end": "2018-08-01T00:18:00Z" }',
    }),
  ),
}).annotate({
  description: 'Body structure when user makes a request to create a security report.',
})

export type GoogleCloudApigeeV1SecurityReportQuery = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1SecurityReportQuerySchema
>

export const GoogleCloudApigeeV1SecurityReportResultViewSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Error code when there is a failure.',
    }),
  ),
  error: Schema.optionalKey(
    Schema.String.annotate({ description: 'Error message when there is a failure.' }),
  ),
  metadata: Schema.optionalKey(
    GoogleCloudApigeeV1SecurityReportMetadataSchema.annotate({
      description:
        'Metadata contains information like metrics, dimenstions etc of the security report.',
    }),
  ),
  rows: Schema.optionalKey(
    Schema.Array(Schema.Unknown).annotate({
      description:
        'Rows of security report result. Each row is a JSON object. Example: {sum(message_count): 1, developer_app: "(not set)",…}',
    }),
  ),
  state: Schema.optionalKey(
    Schema.String.annotate({ description: 'State of retrieving ResultView.' }),
  ),
}).annotate({ description: 'The response for security report result view APIs.' })

export type GoogleCloudApigeeV1SecurityReportResultView = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1SecurityReportResultViewSchema
>

export const GoogleCloudApigeeV1SetAddonsRequestSchema = Schema.Struct({
  addonsConfig: Schema.optionalKey(
    GoogleCloudApigeeV1AddonsConfigSchema.annotate({
      description: 'Required. Add-on configurations.',
    }),
  ),
}).annotate({ description: 'Request for SetAddons.' })

export type GoogleCloudApigeeV1SetAddonsRequest = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1SetAddonsRequestSchema
>

export const GoogleCloudApigeeV1SharedFlowRevisionSchema = Schema.Struct({
  configurationVersion: Schema.optionalKey(
    GoogleCloudApigeeV1ConfigVersionSchema.annotate({
      description:
        'The version of the configuration schema to which this shared flow conforms. The only supported value currently is majorVersion 4 and minorVersion 0. This setting may be used in the future to enable evolution of the shared flow format.',
    }),
  ),
  contextInfo: Schema.optionalKey(
    Schema.String.annotate({ description: 'A textual description of the shared flow revision.' }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time at which this shared flow revision was created, in milliseconds since epoch.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of the shared flow revision.' }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The human readable name of this shared flow.' }),
  ),
  entityMetaDataAsProperties: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'A Key-Value map of metadata about this shared flow revision.',
    }),
  ),
  lastModifiedAt: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time at which this shared flow revision was most recently modified, in milliseconds since epoch.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The resource ID of the parent shared flow.' }),
  ),
  policies: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A list of policy names included in this shared flow revision.',
    }),
  ),
  resourceFiles: Schema.optionalKey(
    GoogleCloudApigeeV1ResourceFilesSchema.annotate({
      description: 'The resource files included in this shared flow revision.',
    }),
  ),
  resources: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of the resources included in this shared flow revision formatted as "{type}://{name}".',
    }),
  ),
  revision: Schema.optionalKey(
    Schema.String.annotate({ description: 'The resource ID of this revision.' }),
  ),
  sharedFlows: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A list of the shared flow names included in this shared flow revision.',
    }),
  ),
  type: Schema.optionalKey(Schema.String.annotate({ description: 'The string "Application"' })),
}).annotate({ description: 'The metadata describing a shared flow revision.' })

export type GoogleCloudApigeeV1SharedFlowRevision = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1SharedFlowRevisionSchema
>

export const GoogleCloudApigeeV1StatsEnvironmentStatsSchema = Schema.Struct({
  dimensions: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1DimensionMetricSchema).annotate({
      description: 'List of metrics grouped under dimensions.',
    }),
  ),
  metrics: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1MetricSchema).annotate({
      description:
        'In the final response, only one of the following fields will be present based on the dimensions provided. If no dimensions are provided, then only top-level metrics is provided. If dimensions are included, then there will be a top-level dimensions field under environments which will contain metrics values and the dimension name. Example: ``` "environments": [ { "dimensions": [ { "metrics": [ { "name": "sum(message_count)", "values": [ "2.14049521E8" ] } ], "name": "nit_proxy" } ], "name": "prod" } ]``` or ```"environments": [ { "metrics": [ { "name": "sum(message_count)", "values": [ "2.19026331E8" ] } ], "name": "prod" } ]``` List of metric values.',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the environment.' })),
}).annotate({
  description:
    'Encapsulates the environment wrapper: ``` "environments": [ { "metrics": [ { "name": "sum(message_count)", "values": [ "2.52056245E8" ] } ], "name": "prod" } ]```',
})

export type GoogleCloudApigeeV1StatsEnvironmentStats = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1StatsEnvironmentStatsSchema
>

export const GoogleCloudApigeeV1StatsHostStatsSchema = Schema.Struct({
  dimensions: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1DimensionMetricSchema).annotate({
      description: 'List of metrics grouped under dimensions.',
    }),
  ),
  metrics: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1MetricSchema).annotate({
      description:
        'In the final response, only one of the following fields will be present based on the dimensions provided. If no dimensions are provided, then only the top-level metrics are provided. If dimensions are included, then there will be a top-level dimensions field under hostnames which will contain metrics values and the dimension name. Example: ``` "hosts": [ { "dimensions": [ { "metrics": [ { "name": "sum(message_count)", "values": [ "2.14049521E8" ] } ], "name": "nit_proxy" } ], "name": "example.com" } ]``` OR ```"hosts": [ { "metrics": [ { "name": "sum(message_count)", "values": [ "2.19026331E8" ] } ], "name": "example.com" } ]``` List of metric values.',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Hostname used in query.' })),
}).annotate({
  description:
    'Encapsulates the hostname wrapper: ``` "hosts": [ { "metrics": [ { "name": "sum(message_count)", "values": [ "2.52056245E8" ] } ], "name": "example.com" } ]```',
})

export type GoogleCloudApigeeV1StatsHostStats = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1StatsHostStatsSchema
>

export const GoogleCloudApigeeV1StatsSchema = Schema.Struct({
  environments: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1StatsEnvironmentStatsSchema).annotate({
      description: 'List of query results on the environment level.',
    }),
  ),
  hosts: Schema.optionalKey(
    Schema.Array(GoogleCloudApigeeV1StatsHostStatsSchema).annotate({
      description: 'List of query results grouped by host.',
    }),
  ),
  metaData: Schema.optionalKey(
    GoogleCloudApigeeV1MetadataSchema.annotate({ description: 'Metadata information.' }),
  ),
}).annotate({ description: 'Encapsulates a `stats` response.' })

export type GoogleCloudApigeeV1Stats = Schema.Schema.Type<typeof GoogleCloudApigeeV1StatsSchema>

export const GoogleCloudApigeeV1SubscriptionSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Full name of the Pub/Sub subcription. Use the following structure in your request: `subscription "projects/foo/subscription/bar"`',
    }),
  ),
}).annotate({ description: 'Pub/Sub subscription of an environment.' })

export type GoogleCloudApigeeV1Subscription = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1SubscriptionSchema
>

export const GoogleCloudApigeeV1SyncAuthorizationSchema = Schema.Struct({
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Entity tag (ETag) used for optimistic concurrency control as a way to help prevent simultaneous updates from overwriting each other. For example, when you call [getSyncAuthorization](organizations/getSyncAuthorization) an ETag is returned in the response. Pass that ETag when calling the [setSyncAuthorization](organizations/setSyncAuthorization) to ensure that you are updating the correct version. If you don't pass the ETag in the call to `setSyncAuthorization`, then the existing authorization is overwritten indiscriminately. **Note**: We strongly recommend that you use the ETag in the read-modify-write cycle to avoid race conditions.",
    }),
  ),
  identities: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Required. Array of service accounts to grant access to control plane resources, each specified using the following format: `serviceAccount:` service-account-name. The service-account-name is formatted like an email address. For example: `my-synchronizer-manager-service_account@my_project_id.iam.gserviceaccount.com` You might specify multiple service accounts, for example, if you have multiple environments and wish to assign a unique service account to each one. The service accounts must have **Apigee Synchronizer Manager** role. See also [Create service accounts](https://cloud.google.com/apigee/docs/hybrid/latest/sa-about#create-the-service-accounts).',
    }),
  ),
})

export type GoogleCloudApigeeV1SyncAuthorization = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1SyncAuthorizationSchema
>

export const GoogleCloudApigeeV1TlsInfoCommonNameSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'The TLS Common Name string of the certificate.' }),
  ),
  wildcardMatch: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether the cert should be matched against as a wildcard cert.',
    }),
  ),
})

export type GoogleCloudApigeeV1TlsInfoCommonName = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1TlsInfoCommonNameSchema
>

export const GoogleCloudApigeeV1TlsInfoSchema = Schema.Struct({
  ciphers: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The SSL/TLS cipher suites to be used. For programmable proxies, it must be one of the cipher suite names listed in: http://docs.oracle.com/javase/8/docs/technotes/guides/security/StandardNames.html#ciphersuites. For configurable proxies, it must follow the configuration specified in: https://commondatastorage.googleapis.com/chromium-boringssl-docs/ssl.h.html#Cipher-suite-configuration. This setting has no effect for configurable proxies when negotiating TLS 1.3.',
    }),
  ),
  clientAuthEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Optional. Enables two-way TLS.' }),
  ),
  commonName: Schema.optionalKey(
    GoogleCloudApigeeV1TlsInfoCommonNameSchema.annotate({
      description: 'The TLS Common Name of the certificate.',
    }),
  ),
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Required. Enables TLS. If false, neither one-way nor two-way TLS will be enabled.',
    }),
  ),
  ignoreValidationErrors: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, Edge ignores TLS certificate errors. Valid when configuring TLS for target servers and target endpoints, and when configuring virtual hosts that use 2-way TLS. When used with a target endpoint/target server, if the backend system uses SNI and returns a cert with a subject Distinguished Name (DN) that does not match the hostname, there is no way to ignore the error and the connection fails.',
    }),
  ),
  keyAlias: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required if `client_auth_enabled` is true. The resource ID for the alias containing the private key and cert.',
    }),
  ),
  keyStore: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required if `client_auth_enabled` is true. The resource ID of the keystore.',
    }),
  ),
  protocols: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'The TLS versioins to be used.' }),
  ),
  trustStore: Schema.optionalKey(
    Schema.String.annotate({ description: 'The resource ID of the truststore.' }),
  ),
}).annotate({ description: 'TLS configuration information for virtual hosts and TargetServers.' })

export type GoogleCloudApigeeV1TlsInfo = Schema.Schema.Type<typeof GoogleCloudApigeeV1TlsInfoSchema>

export const GoogleCloudApigeeV1TargetServerSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. A human-readable description of this TargetServer.',
    }),
  ),
  host: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The host name this target connects to. Value must be a valid hostname as described by RFC-1123.',
    }),
  ),
  isEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. Enabling/disabling a TargetServer is useful when TargetServers are used in load balancing configurations, and one or more TargetServers need to taken out of rotation periodically. Defaults to true.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The resource id of this target server. Values must match the regular expression ',
    }),
  ),
  port: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Required. The port number this target connects to on the given host. Value must be between 1 and 65535, inclusive.',
    }),
  ),
  protocol: Schema.optionalKey(
    Schema.Literals(['PROTOCOL_UNSPECIFIED', 'HTTP', 'GRPC']).annotate({
      description: 'Immutable. The protocol used by this TargetServer.',
    }),
  ),
  sSLInfo: Schema.optionalKey(
    GoogleCloudApigeeV1TlsInfoSchema.annotate({
      description:
        'Optional. Specifies TLS configuration info for this TargetServer. The JSON name is `sSLInfo` for legacy/backwards compatibility reasons -- Edge originally supported SSL, and the name is still used for TLS configuration.',
    }),
  ),
}).annotate({
  description:
    'TargetServer configuration. TargetServers are used to decouple a proxy TargetEndpoint HTTPTargetConnections from concrete URLs for backend services.',
})

export type GoogleCloudApigeeV1TargetServer = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1TargetServerSchema
>

export const GoogleCloudApigeeV1TestDatastoreResponseSchema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Error message of test connection failure',
      readOnly: true,
    }),
  ),
  state: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. It could be `completed` or `failed`',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'The response for TestDatastore' })

export type GoogleCloudApigeeV1TestDatastoreResponse = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1TestDatastoreResponseSchema
>

export const GoogleCloudApigeeV1TraceConfigSchema = Schema.Struct({
  endpoint: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Endpoint of the exporter.' }),
  ),
  exporter: Schema.optionalKey(
    Schema.Literals(['EXPORTER_UNSPECIFIED', 'JAEGER', 'CLOUD_TRACE']).annotate({
      description:
        'Required. Exporter that is used to view the distributed trace captured using OpenCensus. An exporter sends traces to any backend that is capable of consuming them. Recorded spans can be exported by registered exporters.',
    }),
  ),
  samplingConfig: Schema.optionalKey(
    GoogleCloudApigeeV1TraceSamplingConfigSchema.annotate({
      description:
        'Distributed trace configuration for all API proxies in an environment. You can also override the configuration for a specific API proxy using the distributed trace configuration overrides API.',
    }),
  ),
}).annotate({
  description: 'TraceConfig defines the configurations in an environment of distributed trace.',
})

export type GoogleCloudApigeeV1TraceConfig = Schema.Schema.Type<
  typeof GoogleCloudApigeeV1TraceConfigSchema
>

export const GoogleIamV1AuditLogConfigSchema = Schema.Struct({
  exemptedMembers: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Specifies the identities that do not cause logging for this type of permission. Follows the same format of Binding.members.',
    }),
  ),
  logType: Schema.optionalKey(
    Schema.Literals(['LOG_TYPE_UNSPECIFIED', 'ADMIN_READ', 'DATA_WRITE', 'DATA_READ']).annotate({
      description: 'The log type that this config enables.',
    }),
  ),
}).annotate({
  description:
    'Provides the configuration for logging a type of permissions. Example: { "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" } ] } This enables \'DATA_READ\' and \'DATA_WRITE\' logging, while exempting jose@example.com from DATA_READ logging.',
})

export type GoogleIamV1AuditLogConfig = Schema.Schema.Type<typeof GoogleIamV1AuditLogConfigSchema>

export const GoogleIamV1AuditConfigSchema = Schema.Struct({
  auditLogConfigs: Schema.optionalKey(
    Schema.Array(GoogleIamV1AuditLogConfigSchema).annotate({
      description: 'The configuration for logging of each type of permission.',
    }),
  ),
  service: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Specifies a service that will be enabled for audit logging. For example, `storage.googleapis.com`, `cloudsql.googleapis.com`. `allServices` is a special value that covers all services.',
    }),
  ),
}).annotate({
  description:
    'Specifies the audit configuration for a service. The configuration determines which permission types are logged, and what identities, if any, are exempted from logging. An AuditConfig must have one or more AuditLogConfigs. If there are AuditConfigs for both `allServices` and a specific service, the union of the two AuditConfigs is used for that service: the log_types specified in each AuditConfig are enabled, and the exempted_members in each AuditLogConfig are exempted. Example Policy with multiple AuditConfigs: { "audit_configs": [ { "service": "allServices", "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" }, { "log_type": "ADMIN_READ" } ] }, { "service": "sampleservice.googleapis.com", "audit_log_configs": [ { "log_type": "DATA_READ" }, { "log_type": "DATA_WRITE", "exempted_members": [ "user:aliya@example.com" ] } ] } ] } For sampleservice, this policy enables DATA_READ, DATA_WRITE and ADMIN_READ logging. It also exempts `jose@example.com` from DATA_READ logging, and `aliya@example.com` from DATA_WRITE logging.',
})

export type GoogleIamV1AuditConfig = Schema.Schema.Type<typeof GoogleIamV1AuditConfigSchema>

export const GoogleTypeExprSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
    }),
  ),
  expression: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Textual representation of an expression in Common Expression Language syntax.',
    }),
  ),
  location: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
    }),
  ),
}).annotate({
  description:
    'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
})

export type GoogleTypeExpr = Schema.Schema.Type<typeof GoogleTypeExprSchema>

export const GoogleIamV1BindingSchema = Schema.Struct({
  condition: Schema.optionalKey(
    GoogleTypeExprSchema.annotate({
      description:
        'The condition that is associated with this binding. If the condition evaluates to `true`, then this binding applies to the current request. If the condition evaluates to `false`, then this binding does not apply to the current request. However, a different role binding might grant the same role to one or more of the principals in this binding. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
    }),
  ),
  members: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding.',
    }),
  ),
  role: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`.',
    }),
  ),
}).annotate({ description: 'Associates `members`, or principals, with a `role`.' })

export type GoogleIamV1Binding = Schema.Schema.Type<typeof GoogleIamV1BindingSchema>

export const GoogleIamV1PolicySchema = Schema.Struct({
  auditConfigs: Schema.optionalKey(
    Schema.Array(GoogleIamV1AuditConfigSchema).annotate({
      description: 'Specifies cloud audit logging configuration for this policy.',
    }),
  ),
  bindings: Schema.optionalKey(
    Schema.Array(GoogleIamV1BindingSchema).annotate({
      description:
        'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
    }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
    }),
  ),
  version: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
    }),
  ),
}).annotate({
  description:
    'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } **YAML example:** bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
})

export type GoogleIamV1Policy = Schema.Schema.Type<typeof GoogleIamV1PolicySchema>

export const GoogleIamV1SetIamPolicyRequestSchema = Schema.Struct({
  policy: Schema.optionalKey(
    GoogleIamV1PolicySchema.annotate({
      description:
        'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
    }),
  ),
  updateMask: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
    }),
  ),
}).annotate({ description: 'Request message for `SetIamPolicy` method.' })

export type GoogleIamV1SetIamPolicyRequest = Schema.Schema.Type<
  typeof GoogleIamV1SetIamPolicyRequestSchema
>

export const GoogleIamV1TestIamPermissionsRequestSchema = Schema.Struct({
  permissions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
    }),
  ),
}).annotate({ description: 'Request message for `TestIamPermissions` method.' })

export type GoogleIamV1TestIamPermissionsRequest = Schema.Schema.Type<
  typeof GoogleIamV1TestIamPermissionsRequestSchema
>

export const GoogleIamV1TestIamPermissionsResponseSchema = Schema.Struct({
  permissions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
    }),
  ),
}).annotate({ description: 'Response message for `TestIamPermissions` method.' })

export type GoogleIamV1TestIamPermissionsResponse = Schema.Schema.Type<
  typeof GoogleIamV1TestIamPermissionsResponseSchema
>

export const GoogleLongrunningOperationSchema = Schema.Struct({
  done: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
    }),
  ),
  error: Schema.optionalKey(
    GoogleRpcStatusSchema.annotate({
      description: 'The error result of the operation in case of failure or cancellation.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
    }),
  ),
  response: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
    }),
  ),
}).annotate({
  description:
    'This resource represents a long-running operation that is the result of a network API call.',
})

export type GoogleLongrunningOperation = Schema.Schema.Type<typeof GoogleLongrunningOperationSchema>

export const GoogleLongrunningListOperationsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The standard List next-page token.' }),
  ),
  operations: Schema.optionalKey(
    Schema.Array(GoogleLongrunningOperationSchema).annotate({
      description: 'A list of operations that matches the specified filter in the request.',
    }),
  ),
}).annotate({ description: 'The response message for Operations.ListOperations.' })

export type GoogleLongrunningListOperationsResponse = Schema.Schema.Type<
  typeof GoogleLongrunningListOperationsResponseSchema
>

export const GoogleProtobufEmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
})

export type GoogleProtobufEmpty = Schema.Schema.Type<typeof GoogleProtobufEmptySchema>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      parent: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudApigeeV1OrganizationSchema),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const postV1InstanceReportStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ instance: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudApigeeV1ReportInstanceStatusRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudApigeeV1ReportInstanceStatusResponseSchema),
})

export const getV1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      format: Schema.optionalKey(
        Schema.Literals(['INGRESS_CONFIG_VIEW_UNSPECIFIED', 'BASIC', 'FULL']),
      ),
      envgroupHostname: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(Schema.String),
      offset: Schema.optionalKey(Schema.String),
      realtime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      select: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.String),
      sortby: Schema.optionalKey(Schema.String),
      timeRange: Schema.optionalKey(Schema.String),
      timeUnit: Schema.optionalKey(Schema.String),
      topk: Schema.optionalKey(Schema.String),
      tsAscending: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      tzo: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudApigeeV1ApiCategorySchema),
})

export const putV1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      ignoreExpiryValidation: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      ignoreNewlineValidation: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudApigeeV1CustomReportSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudApigeeV1CustomReportSchema),
})

export const postV1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      validate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleApiHttpBodySchema),
  response: Schema.toStandardSchemaV1(GoogleCloudApigeeV1SharedFlowRevisionSchema),
})

export const deleteV1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      retention: Schema.optionalKey(Schema.Literals(['DELETION_RETENTION_UNSPECIFIED', 'MINIMUM'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudApigeeV1ApiResponseWrapperSchema),
})

export const patchV1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      updateMask: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudApigeeV1ApiCategoryDataSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudApigeeV1ApiCategorySchema),
})

export const postV1NameAttributesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudApigeeV1AttributesSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudApigeeV1AttributesSchema),
})

export const getV1NameCertificateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleApiHttpBodySchema),
})

export const getV1NameCsrHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleApiHttpBodySchema),
})

export const deleteV1NameDataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleProtobufEmptySchema),
})

export const getV1NameDeploymentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudApigeeV1DeploymentSchema),
})

export const postV1NameDeploymentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      override: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      serviceAccount: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudApigeeV1DeploymentSchema),
})

export const deleteV1NameDeploymentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      sequencedRollout: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleProtobufEmptySchema),
})

export const postV1NameDeploymentsGenerateDeployChangeReportHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      override: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudApigeeV1DeploymentChangeReportSchema),
})

export const postV1NameDeploymentsGenerateUndeployChangeReportHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudApigeeV1DeploymentChangeReportSchema),
})

export const getV1NameOperationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleLongrunningListOperationsResponseSchema),
})

export const postV1NameActivateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudApigeeV1ActivateNatAddressRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const postV1NameAdjustHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudApigeeV1AdjustDeveloperBalanceRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudApigeeV1DeveloperBalanceSchema),
})

export const postV1NameCreditHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudApigeeV1CreditDeveloperBalanceRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudApigeeV1DeveloperBalanceSchema),
})

export const postV1NameExpireHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudApigeeV1ExpireDeveloperSubscriptionRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudApigeeV1DeveloperSubscriptionSchema),
})

export const postV1NameGenerateDownloadUrlHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudApigeeV1GenerateDownloadUrlRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudApigeeV1GenerateDownloadUrlResponseSchema),
})

export const getV1NameGetProjectMappingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudApigeeV1OrganizationProjectMappingSchema),
})

export const postV1NameGetSyncAuthorizationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudApigeeV1GetSyncAuthorizationRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudApigeeV1SyncAuthorizationSchema),
})

export const getV1NameListRevisionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    GoogleCloudApigeeV1ListSecurityProfileRevisionsResponseSchema,
  ),
})

export const postV1NameSetSyncAuthorizationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudApigeeV1SyncAuthorizationSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudApigeeV1SyncAuthorizationSchema),
})

export const postV1OrgenvSecurityStatsQueryTabularStatsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ orgenv: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudApigeeV1QueryTabularStatsRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudApigeeV1QueryTabularStatsResponseSchema),
})

export const postV1OrgenvSecurityStatsQueryTimeSeriesStatsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ orgenv: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudApigeeV1QueryTimeSeriesStatsRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudApigeeV1QueryTimeSeriesStatsResponseSchema),
})

export const postV1OrgSetAddonsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudApigeeV1SetAddonsRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const getV1ParentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudApigeeV1ListOrganizationsResponseSchema),
})

export const postV1ParentAliasesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      _password: Schema.optionalKey(Schema.String),
      alias: Schema.optionalKey(Schema.String),
      format: Schema.optionalKey(Schema.String),
      ignoreExpiryValidation: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      ignoreNewlineValidation: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleApiHttpBodySchema),
  response: Schema.toStandardSchemaV1(GoogleCloudApigeeV1AliasSchema),
})

export const getV1ParentAnalyticsDatastoresHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      targetType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudApigeeV1ListDatastoresResponseSchema),
})

export const postV1ParentAnalyticsDatastoresHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudApigeeV1DatastoreSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudApigeeV1DatastoreSchema),
})

export const postV1ParentAnalyticsDatastoresTestHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudApigeeV1DatastoreSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudApigeeV1TestDatastoreResponseSchema),
})

export const getV1ParentAnalyticsExportsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudApigeeV1ListExportsResponseSchema),
})

export const postV1ParentAnalyticsExportsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudApigeeV1ExportRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudApigeeV1ExportSchema),
})

export const getV1ParentApicategoriesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudApigeeV1ListApiCategoriesResponseSchema),
})

export const postV1ParentApicategoriesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudApigeeV1ApiCategoryDataSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudApigeeV1ApiCategorySchema),
})

export const getV1ParentApiproductsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      attributename: Schema.optionalKey(Schema.String),
      attributevalue: Schema.optionalKey(Schema.String),
      count: Schema.optionalKey(Schema.String),
      expand: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      startKey: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudApigeeV1ListApiProductsResponseSchema),
})

export const postV1ParentApiproductsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudApigeeV1ApiProductSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudApigeeV1ApiProductSchema),
})

export const getV1ParentApisHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      includeMetaData: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      includeRevisions: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudApigeeV1ListApiProxiesResponseSchema),
})

export const postV1ParentApisHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      action: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      validate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleApiHttpBodySchema),
  response: Schema.toStandardSchemaV1(GoogleCloudApigeeV1ApiProxyRevisionSchema),
})

export const getV1ParentAppsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      count: Schema.optionalKey(Schema.String),
      expand: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      shallowExpand: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      startKey: Schema.optionalKey(Schema.String),
      includeCred: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      keyStatus: Schema.optionalKey(Schema.String),
      rows: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudApigeeV1ListDeveloperAppsResponseSchema),
})

export const postV1ParentAppsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudApigeeV1DeveloperAppSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudApigeeV1DeveloperAppSchema),
})

export const getV1ParentArchiveDeploymentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudApigeeV1ListArchiveDeploymentsResponseSchema),
})

export const postV1ParentArchiveDeploymentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudApigeeV1ArchiveDeploymentSchema),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const postV1ParentArchiveDeploymentsGenerateUploadUrlHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudApigeeV1GenerateUploadUrlRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudApigeeV1GenerateUploadUrlResponseSchema),
})

export const getV1ParentAttachmentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudApigeeV1ListInstanceAttachmentsResponseSchema),
})

export const postV1ParentAttachmentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudApigeeV1InstanceAttachmentSchema),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const getV1ParentAttributesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudApigeeV1AttributesSchema),
})

export const postV1ParentAttributesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudApigeeV1AttributesSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudApigeeV1AttributesSchema),
})

export const postV1ParentCanaryevaluationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudApigeeV1CanaryEvaluationSchema),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const getV1ParentDatacollectorsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudApigeeV1ListDataCollectorsResponseSchema),
})

export const postV1ParentDatacollectorsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      dataCollectorId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudApigeeV1DataCollectorSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudApigeeV1DataCollectorSchema),
})

export const getV1ParentDebugsessionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudApigeeV1ListDebugSessionsResponseSchema),
})

export const postV1ParentDebugsessionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      timeout: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudApigeeV1DebugSessionSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudApigeeV1DebugSessionSchema),
})

export const getV1ParentDeploymentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      sharedFlows: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudApigeeV1ListDeploymentsResponseSchema),
})

export const getV1ParentDevelopersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      app: Schema.optionalKey(Schema.String),
      count: Schema.optionalKey(Schema.String),
      expand: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      ids: Schema.optionalKey(Schema.String),
      includeCompany: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      startKey: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudApigeeV1ListOfDevelopersResponseSchema),
})

export const postV1ParentDevelopersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudApigeeV1DeveloperSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudApigeeV1DeveloperSchema),
})

export const getV1ParentEndpointAttachmentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudApigeeV1ListEndpointAttachmentsResponseSchema),
})

export const postV1ParentEndpointAttachmentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      endpointAttachmentId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudApigeeV1EndpointAttachmentSchema),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const getV1ParentEntriesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudApigeeV1ListKeyValueEntriesResponseSchema),
})

export const postV1ParentEntriesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudApigeeV1KeyValueEntrySchema),
  response: Schema.toStandardSchemaV1(GoogleCloudApigeeV1KeyValueEntrySchema),
})

export const getV1ParentEnvgroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudApigeeV1ListEnvironmentGroupsResponseSchema),
})

export const postV1ParentEnvgroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudApigeeV1EnvironmentGroupSchema),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const postV1ParentEnvironmentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudApigeeV1SecurityProfileEnvironmentAssociationSchema),
  response: Schema.toStandardSchemaV1(
    GoogleCloudApigeeV1SecurityProfileEnvironmentAssociationSchema,
  ),
})

export const getV1ParentHostQueriesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      dataset: Schema.optionalKey(Schema.String),
      envgroupHostname: Schema.optionalKey(Schema.String),
      from: Schema.optionalKey(Schema.String),
      inclQueriesWithoutReport: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(Schema.String),
      submittedBy: Schema.optionalKey(Schema.String),
      to: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudApigeeV1ListAsyncQueriesResponseSchema),
})

export const postV1ParentHostQueriesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudApigeeV1QuerySchema),
  response: Schema.toStandardSchemaV1(GoogleCloudApigeeV1AsyncQuerySchema),
})

export const getV1ParentHostSecurityReportsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      dataset: Schema.optionalKey(Schema.String),
      envgroupHostname: Schema.optionalKey(Schema.String),
      from: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(Schema.String),
      submittedBy: Schema.optionalKey(Schema.String),
      to: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudApigeeV1ListSecurityReportsResponseSchema),
})

export const postV1ParentHostSecurityReportsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudApigeeV1SecurityReportQuerySchema),
  response: Schema.toStandardSchemaV1(GoogleCloudApigeeV1SecurityReportSchema),
})

export const getV1ParentInstancesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudApigeeV1ListInstancesResponseSchema),
})

export const postV1ParentInstancesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudApigeeV1InstanceSchema),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const postV1ParentKeysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudApigeeV1DeveloperAppKeySchema),
  response: Schema.toStandardSchemaV1(GoogleCloudApigeeV1DeveloperAppKeySchema),
})

export const postV1ParentKeysCreateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudApigeeV1DeveloperAppKeySchema),
  response: Schema.toStandardSchemaV1(GoogleCloudApigeeV1DeveloperAppKeySchema),
})

export const postV1ParentKeystoresHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudApigeeV1KeystoreSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudApigeeV1KeystoreSchema),
})

export const postV1ParentKeyvaluemapsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudApigeeV1KeyValueMapSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudApigeeV1KeyValueMapSchema),
})

export const getV1ParentNatAddressesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudApigeeV1ListNatAddressesResponseSchema),
})

export const postV1ParentNatAddressesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudApigeeV1NatAddressSchema),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const getV1ParentOverridesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudApigeeV1ListTraceConfigOverridesResponseSchema),
})

export const postV1ParentOverridesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudApigeeV1TraceConfigOverrideSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudApigeeV1TraceConfigOverrideSchema),
})

export const getV1ParentQueriesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      dataset: Schema.optionalKey(Schema.String),
      from: Schema.optionalKey(Schema.String),
      inclQueriesWithoutReport: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(Schema.String),
      submittedBy: Schema.optionalKey(Schema.String),
      to: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudApigeeV1ListAsyncQueriesResponseSchema),
})

export const postV1ParentQueriesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudApigeeV1QuerySchema),
  response: Schema.toStandardSchemaV1(GoogleCloudApigeeV1AsyncQuerySchema),
})

export const getV1ParentRateplansHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      expand: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      orderBy: Schema.optionalKey(Schema.String),
      startKey: Schema.optionalKey(Schema.String),
      state: Schema.optionalKey(Schema.Literals(['STATE_UNSPECIFIED', 'DRAFT', 'PUBLISHED'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudApigeeV1ListRatePlansResponseSchema),
})

export const postV1ParentRateplansHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudApigeeV1RatePlanSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudApigeeV1RatePlanSchema),
})

export const postV1ParentReferencesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudApigeeV1ReferenceSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudApigeeV1ReferenceSchema),
})

export const getV1ParentReportsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      expand: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudApigeeV1ListCustomReportsResponseSchema),
})

export const postV1ParentReportsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudApigeeV1CustomReportSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudApigeeV1CustomReportSchema),
})

export const getV1ParentResourcefilesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudApigeeV1ListEnvironmentResourcesResponseSchema),
})

export const postV1ParentResourcefilesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleApiHttpBodySchema),
  response: Schema.toStandardSchemaV1(GoogleCloudApigeeV1ResourceFileSchema),
})

export const getV1ParentResourcefilesTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String, type: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudApigeeV1ListEnvironmentResourcesResponseSchema),
})

export const getV1ParentResourcefilesTypeNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ parent: Schema.String, type: Schema.String, name: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleApiHttpBodySchema),
})

export const putV1ParentResourcefilesTypeNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ parent: Schema.String, type: Schema.String, name: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleApiHttpBodySchema),
  response: Schema.toStandardSchemaV1(GoogleCloudApigeeV1ResourceFileSchema),
})

export const deleteV1ParentResourcefilesTypeNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ parent: Schema.String, type: Schema.String, name: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudApigeeV1ResourceFileSchema),
})

export const getV1ParentSecurityIncidentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudApigeeV1ListSecurityIncidentsResponseSchema),
})

export const getV1ParentSecurityProfilesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudApigeeV1ListSecurityProfilesResponseSchema),
})

export const getV1ParentSecurityReportsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      dataset: Schema.optionalKey(Schema.String),
      from: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(Schema.String),
      submittedBy: Schema.optionalKey(Schema.String),
      to: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudApigeeV1ListSecurityReportsResponseSchema),
})

export const postV1ParentSecurityReportsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudApigeeV1SecurityReportQuerySchema),
  response: Schema.toStandardSchemaV1(GoogleCloudApigeeV1SecurityReportSchema),
})

export const getV1ParentSharedflowsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      includeMetaData: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      includeRevisions: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudApigeeV1ListSharedFlowsResponseSchema),
})

export const postV1ParentSharedflowsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      action: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleApiHttpBodySchema),
  response: Schema.toStandardSchemaV1(GoogleCloudApigeeV1SharedFlowRevisionSchema),
})

export const getV1ParentSubscriptionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      startKey: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudApigeeV1ListDeveloperSubscriptionsResponseSchema),
})

export const postV1ParentSubscriptionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudApigeeV1DeveloperSubscriptionSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudApigeeV1DeveloperSubscriptionSchema),
})

export const postV1ParentTargetserversHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudApigeeV1TargetServerSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudApigeeV1TargetServerSchema),
})

export const postV1ParentSubscribeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudApigeeV1SubscriptionSchema),
})

export const postV1ParentUnsubscribeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudApigeeV1SubscriptionSchema),
  response: Schema.toStandardSchemaV1(GoogleProtobufEmptySchema),
})

export const postV1ProfileEnvironmentComputeEnvironmentScoresHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileEnvironment: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudApigeeV1ComputeEnvironmentScoresRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudApigeeV1ComputeEnvironmentScoresResponseSchema),
})

export const postV1ProjectProvisionOrganizationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudApigeeV1ProvisionOrganizationRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const getV1ResourceGetIamPolicyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resource: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      'options.requestedPolicyVersion': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleIamV1PolicySchema),
})

export const postV1ResourceSetIamPolicyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resource: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleIamV1SetIamPolicyRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleIamV1PolicySchema),
})

export const postV1ResourceTestIamPermissionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resource: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleIamV1TestIamPermissionsRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleIamV1TestIamPermissionsResponseSchema),
})
