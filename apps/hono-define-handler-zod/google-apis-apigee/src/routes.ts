import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const EdgeConfigstoreBundleBadBundleViolationSchema = z
  .object({
    description: z
      .string()
      .meta({ description: 'A description of why the bundle is invalid and how to fix it.' })
      .exactOptional(),
    filename: z
      .string()
      .meta({
        description:
          'The filename (including relative path from the bundle root) in which the error occurred.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A message type used to describe a single bundle validation error.' })

export type EdgeConfigstoreBundleBadBundleViolation = z.infer<
  typeof EdgeConfigstoreBundleBadBundleViolationSchema
>

export const EdgeConfigstoreBundleBadBundleSchema = z
  .object({
    violations: z
      .array(EdgeConfigstoreBundleBadBundleViolationSchema)
      .meta({ description: 'Describes all precondition violations.' })
      .exactOptional(),
  })
  .meta({ description: 'Describes why a bundle is invalid. Intended for use in error details.' })

export type EdgeConfigstoreBundleBadBundle = z.infer<typeof EdgeConfigstoreBundleBadBundleSchema>

export const GoogleApiHttpBodySchema = z
  .object({
    contentType: z
      .string()
      .meta({
        description: 'The HTTP Content-Type header value specifying the content type of the body.',
      })
      .exactOptional(),
    data: z
      .string()
      .meta({ description: 'The HTTP request/response body as raw binary.' })
      .exactOptional(),
    extensions: z
      .array(
        z.record(
          z.string(),
          z
            .any()
            .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
        ),
      )
      .meta({
        description:
          'Application specific response metadata. Must be set in the first response for streaming APIs.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Message that represents an arbitrary HTTP body. It should only be used for payload formats that can't be represented as JSON, such as raw binary or an HTML page. This message can be used both in streaming and non-streaming API methods in the request as well as the response. It can be used as a top-level request field, which is convenient if one wants to extract parameters from either the URL or HTTP template into the request fields and also want access to the raw HTTP body. Example: message GetResourceRequest { // A unique request id. string request_id = 1; // The raw HTTP body is bound to this field. google.api.HttpBody http_body = 2; } service ResourceService { rpc GetResource(GetResourceRequest) returns (google.api.HttpBody); rpc UpdateResource(google.api.HttpBody) returns (google.protobuf.Empty); } Example with streaming methods: service CaldavService { rpc GetCalendar(stream google.api.HttpBody) returns (stream google.api.HttpBody); rpc UpdateCalendar(stream google.api.HttpBody) returns (stream google.api.HttpBody); } Use of this type only changes how the request and response bodies are handled, all other features will continue to work unchanged.",
  })

export type GoogleApiHttpBody = z.infer<typeof GoogleApiHttpBodySchema>

export const GoogleCloudApigeeV1AccessGetSchema = z
  .object({ name: z.string().exactOptional(), value: z.string().exactOptional() })
  .meta({
    description: 'Get action. For example, "Get" : { "name" : "target.name", "value" : "default" }',
  })

export type GoogleCloudApigeeV1AccessGet = z.infer<typeof GoogleCloudApigeeV1AccessGetSchema>

export const GoogleCloudApigeeV1AccessRemoveSchema = z
  .object({ name: z.string().exactOptional(), success: z.boolean().exactOptional() })
  .meta({
    description:
      'Remove action. For example, "Remove" : { "name" : "target.name", "success" : true }',
  })

export type GoogleCloudApigeeV1AccessRemove = z.infer<typeof GoogleCloudApigeeV1AccessRemoveSchema>

export const GoogleCloudApigeeV1AccessSetSchema = z
  .object({
    name: z.string().exactOptional(),
    success: z.boolean().exactOptional(),
    value: z.string().exactOptional(),
  })
  .meta({
    description:
      'Set action. For example, "Set" : { "name" : "target.name", "success" : true, "value" : "default" }',
  })

export type GoogleCloudApigeeV1AccessSet = z.infer<typeof GoogleCloudApigeeV1AccessSetSchema>

export const GoogleCloudApigeeV1AccessSchema = z.object({
  Get: GoogleCloudApigeeV1AccessGetSchema.exactOptional(),
  Remove: GoogleCloudApigeeV1AccessRemoveSchema.exactOptional(),
  Set: GoogleCloudApigeeV1AccessSetSchema.exactOptional(),
})

export type GoogleCloudApigeeV1Access = z.infer<typeof GoogleCloudApigeeV1AccessSchema>

export const GoogleCloudApigeeV1ActivateNatAddressRequestSchema = z
  .object({})
  .meta({ description: 'Request for ActivateNatAddressRequest. Activate the nat address request.' })

export type GoogleCloudApigeeV1ActivateNatAddressRequest = z.infer<
  typeof GoogleCloudApigeeV1ActivateNatAddressRequestSchema
>

export const GoogleCloudApigeeV1AdvancedApiOpsConfigSchema = z
  .object({
    enabled: z
      .boolean()
      .meta({ description: 'Flag that specifies whether the Advanced API Ops add-on is enabled.' })
      .exactOptional(),
  })
  .meta({ description: 'Configuration for the Advanced API Ops add-on.' })

export type GoogleCloudApigeeV1AdvancedApiOpsConfig = z.infer<
  typeof GoogleCloudApigeeV1AdvancedApiOpsConfigSchema
>

export const GoogleCloudApigeeV1ApiSecurityConfigSchema = z
  .object({
    enabled: z
      .boolean()
      .meta({ description: 'Flag that specifies whether the API security add-on is enabled.' })
      .exactOptional(),
    expiresAt: z
      .string()
      .meta({
        description:
          'Output only. Time at which the API Security add-on expires in in milliseconds since epoch. If unspecified, the add-on will never expire.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Configurations of the API Security add-on.' })

export type GoogleCloudApigeeV1ApiSecurityConfig = z.infer<
  typeof GoogleCloudApigeeV1ApiSecurityConfigSchema
>

export const GoogleCloudApigeeV1ConnectorsPlatformConfigSchema = z
  .object({
    enabled: z
      .boolean()
      .meta({
        description: 'Flag that specifies whether the Connectors Platform add-on is enabled.',
      })
      .exactOptional(),
    expiresAt: z
      .string()
      .meta({
        description:
          'Output only. Time at which the Connectors Platform add-on expires in milliseconds since epoch. If unspecified, the add-on will never expire.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Configuration for the Connectors Platform add-on.' })

export type GoogleCloudApigeeV1ConnectorsPlatformConfig = z.infer<
  typeof GoogleCloudApigeeV1ConnectorsPlatformConfigSchema
>

export const GoogleCloudApigeeV1IntegrationConfigSchema = z
  .object({
    enabled: z
      .boolean()
      .meta({ description: 'Flag that specifies whether the Integration add-on is enabled.' })
      .exactOptional(),
  })
  .meta({ description: 'Configuration for the Integration add-on.' })

export type GoogleCloudApigeeV1IntegrationConfig = z.infer<
  typeof GoogleCloudApigeeV1IntegrationConfigSchema
>

export const GoogleCloudApigeeV1MonetizationConfigSchema = z
  .object({
    enabled: z
      .boolean()
      .meta({ description: 'Flag that specifies whether the Monetization add-on is enabled.' })
      .exactOptional(),
  })
  .meta({ description: 'Configuration for the Monetization add-on.' })

export type GoogleCloudApigeeV1MonetizationConfig = z.infer<
  typeof GoogleCloudApigeeV1MonetizationConfigSchema
>

export const GoogleCloudApigeeV1AddonsConfigSchema = z
  .object({
    advancedApiOpsConfig: GoogleCloudApigeeV1AdvancedApiOpsConfigSchema.meta({
      description: 'Configuration for the Advanced API Ops add-on.',
    }).exactOptional(),
    apiSecurityConfig: GoogleCloudApigeeV1ApiSecurityConfigSchema.meta({
      description: 'Configuration for the API Security add-on.',
    }).exactOptional(),
    connectorsPlatformConfig: GoogleCloudApigeeV1ConnectorsPlatformConfigSchema.meta({
      description: 'Configuration for the Connectors Platform add-on.',
    }).exactOptional(),
    integrationConfig: GoogleCloudApigeeV1IntegrationConfigSchema.meta({
      description: 'Configuration for the Integration add-on.',
    }).exactOptional(),
    monetizationConfig: GoogleCloudApigeeV1MonetizationConfigSchema.meta({
      description: 'Configuration for the Monetization add-on.',
    }).exactOptional(),
  })
  .meta({ description: 'Add-on configurations for the Apigee organization.' })

export type GoogleCloudApigeeV1AddonsConfig = z.infer<typeof GoogleCloudApigeeV1AddonsConfigSchema>

export const GoogleTypeMoneySchema = z
  .object({
    currencyCode: z
      .string()
      .meta({ description: 'The three-letter currency code defined in ISO 4217.' })
      .exactOptional(),
    nanos: z
      .int32()
      .meta({
        description:
          'Number of nano (10^-9) units of the amount. The value must be between -999,999,999 and +999,999,999 inclusive. If `units` is positive, `nanos` must be positive or zero. If `units` is zero, `nanos` can be positive, zero, or negative. If `units` is negative, `nanos` must be negative or zero. For example $-1.75 is represented as `units`=-1 and `nanos`=-750,000,000.',
      })
      .exactOptional(),
    units: z
      .string()
      .meta({
        description:
          'The whole units of the amount. For example if `currencyCode` is `"USD"`, then 1 unit is one US dollar.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents an amount of money with its currency type.' })

export type GoogleTypeMoney = z.infer<typeof GoogleTypeMoneySchema>

export const GoogleCloudApigeeV1AdjustDeveloperBalanceRequestSchema = z
  .object({
    adjustment: GoogleTypeMoneySchema.meta({
      description:
        '* A positive value of `adjustment` means that that the API provider wants to adjust the balance for an under-charged developer i.e. the balance of the developer will decrease. * A negative value of `adjustment` means that that the API provider wants to adjust the balance for an over-charged developer i.e. the balance of the developer will increase.',
    }).exactOptional(),
  })
  .meta({ description: 'Request for AdjustDeveloperBalance.' })

export type GoogleCloudApigeeV1AdjustDeveloperBalanceRequest = z.infer<
  typeof GoogleCloudApigeeV1AdjustDeveloperBalanceRequestSchema
>

export const GoogleCloudApigeeV1CertInfoSchema = z
  .object({
    basicConstraints: z
      .string()
      .meta({ description: 'X.509 basic constraints extension.' })
      .exactOptional(),
    expiryDate: z
      .string()
      .meta({ description: 'X.509 `notAfter` validity period in milliseconds since epoch.' })
      .exactOptional(),
    isValid: z
      .string()
      .meta({
        description:
          'Flag that specifies whether the certificate is valid. Flag is set to `Yes` if the certificate is valid, `No` if expired, or `Not yet` if not yet valid.',
      })
      .exactOptional(),
    issuer: z.string().meta({ description: 'X.509 issuer.' }).exactOptional(),
    publicKey: z
      .string()
      .meta({ description: 'Public key component of the X.509 subject public key info.' })
      .exactOptional(),
    serialNumber: z.string().meta({ description: 'X.509 serial number.' }).exactOptional(),
    sigAlgName: z.string().meta({ description: 'X.509 signatureAlgorithm.' }).exactOptional(),
    subject: z.string().meta({ description: 'X.509 subject.' }).exactOptional(),
    subjectAlternativeNames: z
      .array(z.string())
      .meta({ description: 'X.509 subject alternative names (SANs) extension.' })
      .exactOptional(),
    validFrom: z
      .string()
      .meta({ description: 'X.509 `notBefore` validity period in milliseconds since epoch.' })
      .exactOptional(),
    version: z.int32().meta({ description: 'X.509 version.' }).exactOptional(),
  })
  .meta({ description: 'X.509 certificate as defined in RFC 5280.' })

export type GoogleCloudApigeeV1CertInfo = z.infer<typeof GoogleCloudApigeeV1CertInfoSchema>

export const GoogleCloudApigeeV1CertificateSchema = z.object({
  certInfo: z
    .array(GoogleCloudApigeeV1CertInfoSchema)
    .meta({ description: 'Chain of certificates under this name.' })
    .exactOptional(),
})

export type GoogleCloudApigeeV1Certificate = z.infer<typeof GoogleCloudApigeeV1CertificateSchema>

export const GoogleCloudApigeeV1AliasSchema = z
  .object({
    alias: z
      .string()
      .meta({
        description:
          'Resource ID for this alias. Values must match the regular expression `[^/]{1,255}`.',
      })
      .exactOptional(),
    certsInfo: GoogleCloudApigeeV1CertificateSchema.meta({
      description: 'Chain of certificates under this alias.',
    }).exactOptional(),
    type: z
      .enum(['ALIAS_TYPE_UNSPECIFIED', 'CERT', 'KEY_CERT'])
      .meta({ description: 'Type of alias.' })
      .exactOptional(),
  })
  .meta({ description: 'Reference to a certificate or key/certificate pair.' })

export type GoogleCloudApigeeV1Alias = z.infer<typeof GoogleCloudApigeeV1AliasSchema>

export const GoogleCloudApigeeV1AliasRevisionConfigSchema = z.object({
  location: z
    .string()
    .meta({ description: 'Location of the alias file. For example, a Google Cloud Storage URI.' })
    .exactOptional(),
  name: z
    .string()
    .meta({
      description:
        'Name of the alias revision included in the keystore in the following format: `organizations/{org}/environments/{env}/keystores/{keystore}/aliases/{alias}/revisions/{rev}`',
    })
    .exactOptional(),
  type: z.enum(['ALIAS_TYPE_UNSPECIFIED', 'CERT', 'KEY_CERT']).exactOptional(),
})

export type GoogleCloudApigeeV1AliasRevisionConfig = z.infer<
  typeof GoogleCloudApigeeV1AliasRevisionConfigSchema
>

export const GoogleCloudApigeeV1ApiCategoryDataSchema = z
  .object({
    id: z.string().meta({ description: 'ID of the category (a UUID).' }).exactOptional(),
    name: z.string().meta({ description: 'Name of the category.' }).exactOptional(),
    siteId: z.string().meta({ description: 'Name of the portal.' }).exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'Time the category was last modified in milliseconds since epoch.' })
      .exactOptional(),
  })
  .meta({ description: 'the Api category resource.' })

export type GoogleCloudApigeeV1ApiCategoryData = z.infer<
  typeof GoogleCloudApigeeV1ApiCategoryDataSchema
>

export const GoogleCloudApigeeV1ApiCategorySchema = z
  .object({
    data: GoogleCloudApigeeV1ApiCategoryDataSchema.meta({
      description: 'Details of category.',
    }).exactOptional(),
    errorCode: z
      .string()
      .meta({ description: 'ID that can be used to find errors in the log files.' })
      .exactOptional(),
    message: z.string().meta({ description: 'Description of the operation.' }).exactOptional(),
    requestId: z
      .string()
      .meta({ description: 'ID that can be used to find request details in the log files.' })
      .exactOptional(),
    status: z.string().meta({ description: 'Status of the operation.' }).exactOptional(),
  })
  .meta({ description: 'the Api category resource wrapped with response status, error_code etc.' })

export type GoogleCloudApigeeV1ApiCategory = z.infer<typeof GoogleCloudApigeeV1ApiCategorySchema>

export const GoogleCloudApigeeV1AttributeSchema = z
  .object({
    name: z.string().meta({ description: 'API key of the attribute.' }).exactOptional(),
    value: z.string().meta({ description: 'Value of the attribute.' }).exactOptional(),
  })
  .meta({ description: 'Key-value pair to store extra metadata.' })

export type GoogleCloudApigeeV1Attribute = z.infer<typeof GoogleCloudApigeeV1AttributeSchema>

export const GoogleCloudApigeeV1GraphQLOperationSchema = z
  .object({
    operation: z
      .string()
      .meta({
        description:
          'GraphQL operation name. The name and operation type will be used to apply quotas. If no name is specified, the quota will be applied to all GraphQL operations irrespective of their operation names in the payload.',
      })
      .exactOptional(),
    operationTypes: z
      .array(z.string())
      .meta({
        description:
          'Required. GraphQL operation types. Valid values include `query` or `mutation`. **Note**: Apigee does not currently support `subscription` types.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the pairing of GraphQL operation types and the GraphQL operation name.',
  })

export type GoogleCloudApigeeV1GraphQLOperation = z.infer<
  typeof GoogleCloudApigeeV1GraphQLOperationSchema
>

export const GoogleCloudApigeeV1QuotaSchema = z
  .object({
    interval: z
      .string()
      .meta({
        description:
          'Required. Time interval over which the number of request messages is calculated.',
      })
      .exactOptional(),
    limit: z
      .string()
      .meta({
        description:
          'Required. Upper limit allowed for the time interval and time unit specified. Requests exceeding this limit will be rejected.',
      })
      .exactOptional(),
    timeUnit: z
      .string()
      .meta({
        description:
          'Time unit defined for the `interval`. Valid values include `minute`, `hour`, `day`, or `month`. If `limit` and `interval` are valid, the default value is `hour`; otherwise, the default is null.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Quota contains the essential parameters needed that can be applied on the resources, methods, API source combination associated with this API product. While Quota is optional, setting it prevents requests from exceeding the provisioned parameters.',
  })

export type GoogleCloudApigeeV1Quota = z.infer<typeof GoogleCloudApigeeV1QuotaSchema>

export const GoogleCloudApigeeV1GraphQLOperationConfigSchema = z
  .object({
    apiSource: z
      .string()
      .meta({
        description:
          'Required. Name of the API proxy endpoint or remote service with which the GraphQL operation and quota are associated.',
      })
      .exactOptional(),
    attributes: z
      .array(GoogleCloudApigeeV1AttributeSchema)
      .meta({ description: 'Custom attributes associated with the operation.' })
      .exactOptional(),
    operations: z
      .array(GoogleCloudApigeeV1GraphQLOperationSchema)
      .meta({
        description:
          'Required. List of GraphQL name/operation type pairs for the proxy or remote service to which quota will be applied. If only operation types are specified, the quota will be applied to all GraphQL requests irrespective of the GraphQL name. **Note**: Currently, you can specify only a single GraphQLOperation. Specifying more than one will cause the operation to fail.',
      })
      .exactOptional(),
    quota: GoogleCloudApigeeV1QuotaSchema.meta({
      description:
        'Quota parameters to be enforced for the resources, methods, and API source combination. If none are specified, quota enforcement will not be done.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Binds the resources in a proxy or remote service with the GraphQL operation and its associated quota enforcement.',
  })

export type GoogleCloudApigeeV1GraphQLOperationConfig = z.infer<
  typeof GoogleCloudApigeeV1GraphQLOperationConfigSchema
>

export const GoogleCloudApigeeV1GraphQLOperationGroupSchema = z
  .object({
    operationConfigType: z
      .string()
      .meta({
        description:
          'Flag that specifies whether the configuration is for Apigee API proxy or a remote service. Valid values include `proxy` or `remoteservice`. Defaults to `proxy`. Set to `proxy` when Apigee API proxies are associated with the API product. Set to `remoteservice` when non-Apigee proxies like Istio-Envoy are associated with the API product.',
      })
      .exactOptional(),
    operationConfigs: z
      .array(GoogleCloudApigeeV1GraphQLOperationConfigSchema)
      .meta({
        description:
          'Required. List of operation configurations for either Apigee API proxies or other remote services that are associated with this API product.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'List of graphQL operation configuration details associated with Apigee API proxies or remote services. Remote services are non-Apigee proxies, such as Istio-Envoy.',
  })

export type GoogleCloudApigeeV1GraphQLOperationGroup = z.infer<
  typeof GoogleCloudApigeeV1GraphQLOperationGroupSchema
>

export const GoogleCloudApigeeV1OperationSchema = z
  .object({
    methods: z
      .array(z.string())
      .meta({
        description:
          'methods refers to the REST verbs as in https://www.w3.org/Protocols/rfc2616/rfc2616-sec9.html. When none specified, all verb types are allowed.',
      })
      .exactOptional(),
    resource: z
      .string()
      .meta({
        description:
          'Required. REST resource path associated with the API proxy or remote service.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the pairing of REST resource path and the actions (verbs) allowed on the resource path.',
  })

export type GoogleCloudApigeeV1Operation = z.infer<typeof GoogleCloudApigeeV1OperationSchema>

export const GoogleCloudApigeeV1OperationConfigSchema = z
  .object({
    apiSource: z
      .string()
      .meta({
        description:
          'Required. Name of the API proxy or remote service with which the resources, methods, and quota are associated.',
      })
      .exactOptional(),
    attributes: z
      .array(GoogleCloudApigeeV1AttributeSchema)
      .meta({ description: 'Custom attributes associated with the operation.' })
      .exactOptional(),
    operations: z
      .array(GoogleCloudApigeeV1OperationSchema)
      .meta({
        description:
          'List of resource/method pairs for the API proxy or remote service to which quota will applied. **Note**: Currently, you can specify only a single resource/method pair. The call will fail if more than one resource/method pair is provided.',
      })
      .exactOptional(),
    quota: GoogleCloudApigeeV1QuotaSchema.meta({
      description:
        'Quota parameters to be enforced for the resources, methods, and API source combination. If none are specified, quota enforcement will not be done.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Binds the resources in an API proxy or remote service with the allowed REST methods and associated quota enforcement.',
  })

export type GoogleCloudApigeeV1OperationConfig = z.infer<
  typeof GoogleCloudApigeeV1OperationConfigSchema
>

export const GoogleCloudApigeeV1OperationGroupSchema = z
  .object({
    operationConfigType: z
      .string()
      .meta({
        description:
          'Flag that specifes whether the configuration is for Apigee API proxy or a remote service. Valid values include `proxy` or `remoteservice`. Defaults to `proxy`. Set to `proxy` when Apigee API proxies are associated with the API product. Set to `remoteservice` when non-Apigee proxies like Istio-Envoy are associated with the API product.',
      })
      .exactOptional(),
    operationConfigs: z
      .array(GoogleCloudApigeeV1OperationConfigSchema)
      .meta({
        description:
          'Required. List of operation configurations for either Apigee API proxies or other remote services that are associated with this API product.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'List of operation configuration details associated with Apigee API proxies or remote services. Remote services are non-Apigee proxies, such as Istio-Envoy.',
  })

export type GoogleCloudApigeeV1OperationGroup = z.infer<
  typeof GoogleCloudApigeeV1OperationGroupSchema
>

export const GoogleCloudApigeeV1ApiProductSchema = z.object({
  apiResources: z
    .array(z.string())
    .meta({
      description:
        'Comma-separated list of API resources to be bundled in the API product. By default, the resource paths are mapped from the `proxy.pathsuffix` variable. The proxy path suffix is defined as the URI fragment following the ProxyEndpoint base path. For example, if the `apiResources` element is defined to be `/forecastrss` and the base path defined for the API proxy is `/weather`, then only requests to `/weather/forecastrss` are permitted by the API product. You can select a specific path, or you can select all subpaths with the following wildcard: - `/**`: Indicates that all sub-URIs are included. - `/*` : Indicates that only URIs one level down are included. By default, / supports the same resources as /** as well as the base path defined by the API proxy. For example, if the base path of the API proxy is `/v1/weatherapikey`, then the API product supports requests to `/v1/weatherapikey` and to any sub-URIs, such as `/v1/weatherapikey/forecastrss`, `/v1/weatherapikey/region/CA`, and so on. For more information, see Managing API products.',
    })
    .exactOptional(),
  approvalType: z
    .string()
    .meta({
      description:
        'Flag that specifies how API keys are approved to access the APIs defined by the API product. If set to `manual`, the consumer key is generated and returned in "pending" state. In this case, the API keys won\'t work until they have been explicitly approved. If set to `auto`, the consumer key is generated and returned in "approved" state and can be used immediately. **Note:** Typically, `auto` is used to provide access to free or trial API products that provide limited quota or capabilities.',
    })
    .exactOptional(),
  attributes: z
    .array(GoogleCloudApigeeV1AttributeSchema)
    .meta({
      description:
        'Array of attributes that may be used to extend the default API product profile with customer-specific metadata. You can specify a maximum of 18 attributes. Use this property to specify the access level of the API product as either `public`, `private`, or `internal`. Only products marked `public` are available to developers in the Apigee developer portal. For example, you can set a product to `internal` while it is in development and then change access to `public` when it is ready to release on the portal. API products marked as `private` do not appear on the portal, but can be accessed by external developers.',
    })
    .exactOptional(),
  createdAt: z
    .string()
    .meta({
      description: 'Response only. Creation time of this environment as milliseconds since epoch.',
    })
    .exactOptional(),
  description: z
    .string()
    .meta({
      description:
        'Description of the API product. Include key information about the API product that is not captured by other fields.',
    })
    .exactOptional(),
  displayName: z
    .string()
    .meta({
      description:
        'Name displayed in the UI or developer portal to developers registering for API access.',
    })
    .exactOptional(),
  environments: z
    .array(z.string())
    .meta({
      description:
        'Comma-separated list of environment names to which the API product is bound. Requests to environments that are not listed are rejected. By specifying one or more environments, you can bind the resources listed in the API product to a specific environment, preventing developers from accessing those resources through API proxies deployed in another environment. This setting is used, for example, to prevent resources associated with API proxies in `prod` from being accessed by API proxies deployed in `test`.',
    })
    .exactOptional(),
  graphqlOperationGroup: GoogleCloudApigeeV1GraphQLOperationGroupSchema.meta({
    description:
      'Configuration used to group Apigee proxies or remote services with graphQL operation name, graphQL operation type and quotas. This grouping allows us to precisely set quota for a particular combination of graphQL name and operation type for a particular proxy request. If graphQL name is not set, this would imply quota will be applied on all graphQL requests matching the operation type.',
  }).exactOptional(),
  lastModifiedAt: z
    .string()
    .meta({
      description: 'Response only. Modified time of this environment as milliseconds since epoch.',
    })
    .exactOptional(),
  name: z
    .string()
    .meta({
      description:
        'Internal name of the API product. Characters you can use in the name are restricted to: `A-Z0-9._\\-$ %`. **Note:** The internal name cannot be edited when updating the API product.',
    })
    .exactOptional(),
  operationGroup: GoogleCloudApigeeV1OperationGroupSchema.meta({
    description:
      'Configuration used to group Apigee proxies or remote services with resources, method types, and quotas. The resource refers to the resource URI (excluding the base path). With this grouping, the API product creator is able to fine-tune and give precise control over which REST methods have access to specific resources and how many calls can be made (using the `quota` setting). **Note:** The `api_resources` setting cannot be specified for both the API product and operation group; otherwise the call will fail.',
  }).exactOptional(),
  proxies: z
    .array(z.string())
    .meta({
      description:
        'Comma-separated list of API proxy names to which this API product is bound. By specifying API proxies, you can associate resources in the API product with specific API proxies, preventing developers from accessing those resources through other API proxies. Apigee rejects requests to API proxies that are not listed. **Note:** The API proxy names must already exist in the specified environment as they will be validated upon creation.',
    })
    .exactOptional(),
  quota: z
    .string()
    .meta({
      description:
        'Number of request messages permitted per app by this API product for the specified `quotaInterval` and `quotaTimeUnit`. For example, a `quota` of 50, for a `quotaInterval` of 12 and a `quotaTimeUnit` of hours means 50 requests are allowed every 12 hours.',
    })
    .exactOptional(),
  quotaCounterScope: z
    .enum(['QUOTA_COUNTER_SCOPE_UNSPECIFIED', 'PROXY', 'OPERATION'])
    .meta({
      description:
        'Scope of the quota decides how the quota counter gets applied and evaluate for quota violation. If the Scope is set as PROXY, then all the operations defined for the APIproduct that are associated with the same proxy will share the same quota counter set at the APIproduct level, making it a global counter at a proxy level. If the Scope is set as OPERATION, then each operations get the counter set at the API product dedicated, making it a local counter. Note that, the QuotaCounterScope applies only when an operation does not have dedicated quota set for itself.',
    })
    .exactOptional(),
  quotaInterval: z
    .string()
    .meta({ description: 'Time interval over which the number of request messages is calculated.' })
    .exactOptional(),
  quotaTimeUnit: z
    .string()
    .meta({
      description:
        'Time unit defined for the `quotaInterval`. Valid values include `minute`, `hour`, `day`, or `month`.',
    })
    .exactOptional(),
  scopes: z
    .array(z.string())
    .meta({
      description:
        'Comma-separated list of OAuth scopes that are validated at runtime. Apigee validates that the scopes in any access token presented match the scopes defined in the OAuth policy associated with the API product.',
    })
    .exactOptional(),
})

export type GoogleCloudApigeeV1ApiProduct = z.infer<typeof GoogleCloudApigeeV1ApiProductSchema>

export const GoogleCloudApigeeV1ApiProductRefSchema = z.object({
  apiproduct: z.string().meta({ description: 'Name of the API product.' }).exactOptional(),
  status: z
    .string()
    .meta({ description: 'Status of the API product. Valid values are `approved` or `revoked`.' })
    .exactOptional(),
})

export type GoogleCloudApigeeV1ApiProductRef = z.infer<
  typeof GoogleCloudApigeeV1ApiProductRefSchema
>

export const GoogleCloudApigeeV1EntityMetadataSchema = z
  .object({
    createdAt: z
      .string()
      .meta({
        description: 'Time at which the API proxy was created, in milliseconds since epoch.',
      })
      .exactOptional(),
    lastModifiedAt: z
      .string()
      .meta({
        description:
          'Time at which the API proxy was most recently modified, in milliseconds since epoch.',
      })
      .exactOptional(),
    subType: z.string().meta({ description: 'The type of entity described' }).exactOptional(),
  })
  .meta({ description: 'Metadata common to many entities in this API.' })

export type GoogleCloudApigeeV1EntityMetadata = z.infer<
  typeof GoogleCloudApigeeV1EntityMetadataSchema
>

export const GoogleCloudApigeeV1ApiProxySchema = z
  .object({
    apiProxyType: z
      .enum(['API_PROXY_TYPE_UNSPECIFIED', 'PROGRAMMABLE', 'CONFIGURABLE'])
      .meta({ description: 'Output only. The type of the API proxy.', readOnly: true })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({ description: 'User labels applied to this API Proxy.' })
      .exactOptional(),
    latestRevisionId: z
      .string()
      .meta({
        description:
          'Output only. The id of the most recently created revision for this api proxy.',
        readOnly: true,
      })
      .exactOptional(),
    metaData: GoogleCloudApigeeV1EntityMetadataSchema.meta({
      description: 'Output only. Metadata describing the API proxy.',
      readOnly: true,
    }).exactOptional(),
    name: z
      .string()
      .meta({ description: 'Output only. Name of the API proxy.', readOnly: true })
      .exactOptional(),
    readOnly: z
      .boolean()
      .meta({
        description:
          'Output only. Whether this proxy is read-only. A read-only proxy cannot have new revisions created through calls to CreateApiProxyRevision. A proxy is read-only if it was generated by an archive.',
        readOnly: true,
      })
      .exactOptional(),
    revision: z
      .array(z.string())
      .meta({
        description: 'Output only. List of revisions defined for the API proxy.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Metadata describing the API proxy' })

export type GoogleCloudApigeeV1ApiProxy = z.infer<typeof GoogleCloudApigeeV1ApiProxySchema>

export const GoogleCloudApigeeV1ConfigVersionSchema = z
  .object({
    majorVersion: z
      .int32()
      .meta({ description: 'Major version of the API proxy configuration schema.' })
      .exactOptional(),
    minorVersion: z
      .int32()
      .meta({ description: 'Minor version of the API proxy configuration schema.' })
      .exactOptional(),
  })
  .meta({
    description: 'Version of the API proxy configuration schema. Currently, only 4.0 is supported.',
  })

export type GoogleCloudApigeeV1ConfigVersion = z.infer<
  typeof GoogleCloudApigeeV1ConfigVersionSchema
>

export const GoogleCloudApigeeV1ResourceFileSchema = z
  .object({
    name: z.string().meta({ description: 'ID of the resource file.' }).exactOptional(),
    type: z
      .string()
      .meta({ description: 'Resource file type. {{ resource_file_type }}' })
      .exactOptional(),
  })
  .meta({ description: 'Metadata about a resource file.' })

export type GoogleCloudApigeeV1ResourceFile = z.infer<typeof GoogleCloudApigeeV1ResourceFileSchema>

export const GoogleCloudApigeeV1ResourceFilesSchema = z
  .object({
    resourceFile: z
      .array(GoogleCloudApigeeV1ResourceFileSchema)
      .meta({ description: 'List of resource files.' })
      .exactOptional(),
  })
  .meta({ description: 'List of resource files.' })

export type GoogleCloudApigeeV1ResourceFiles = z.infer<
  typeof GoogleCloudApigeeV1ResourceFilesSchema
>

export const GoogleCloudApigeeV1ApiProxyRevisionSchema = z
  .object({
    archive: z
      .string()
      .meta({
        description:
          'Output only. The archive that generated this proxy revision. This field is only present on proxy revisions that were generated by an archive. Proxies generated by archives cannot be updated, deleted, or deployed to other environments. Format: `organizations/*/environments/*/archiveDeployments/*`',
        readOnly: true,
      })
      .exactOptional(),
    basepaths: z
      .array(z.string())
      .meta({ description: 'Base URL of the API proxy.' })
      .exactOptional(),
    configurationVersion: GoogleCloudApigeeV1ConfigVersionSchema.meta({
      description:
        'Version of the API proxy configuration schema to which the API proxy conforms. Currently, the only supported value is 4.0 (`majorVersion.minorVersion`). This setting may be used in the future to track the evolution of the API proxy format.',
    }).exactOptional(),
    contextInfo: z
      .string()
      .meta({ description: 'Revision number, app name, and organization for the API proxy.' })
      .exactOptional(),
    createdAt: z
      .string()
      .meta({
        description: 'Time that the API proxy revision was created in milliseconds since epoch.',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'Description of the API proxy revision.' })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'Human-readable name of the API proxy.' })
      .exactOptional(),
    entityMetaDataAsProperties: z
      .record(z.string(), z.string())
      .meta({ description: 'Metadata describing the API proxy revision as a key-value map.' })
      .exactOptional(),
    integrationEndpoints: z
      .array(z.string())
      .meta({
        description:
          "List of IntegrationEndpoints in the '/integration-endpoints' directory of the API proxy. This is a 'manifest' setting designed to provide visibility into the contents of the API proxy.",
      })
      .exactOptional(),
    lastModifiedAt: z
      .string()
      .meta({
        description:
          'Time that the API proxy revision was last modified in milliseconds since epoch.',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'Name of the API proxy.' }).exactOptional(),
    policies: z
      .array(z.string())
      .meta({ description: 'List of policy names included in the API proxy revision..' })
      .exactOptional(),
    proxies: z
      .array(z.string())
      .meta({ description: 'List of proxy names included in the API proxy revision.' })
      .exactOptional(),
    proxyEndpoints: z
      .array(z.string())
      .meta({
        description:
          "List of ProxyEndpoints in the `/proxies` directory of the API proxy. Typically, this element is included only when the API proxy was created using the Edge UI. This is a 'manifest' setting designed to provide visibility into the contents of the API proxy.",
      })
      .exactOptional(),
    resourceFiles: GoogleCloudApigeeV1ResourceFilesSchema.meta({
      description: 'List of resource files included in the API proxy revision.',
    }).exactOptional(),
    resources: z
      .array(z.string())
      .meta({
        description:
          'List of the resources included in the API proxy revision formatted as "{type}://{name}".',
      })
      .exactOptional(),
    revision: z.string().meta({ description: 'API proxy revision.' }).exactOptional(),
    sharedFlows: z
      .array(z.string())
      .meta({ description: 'List of the shared flows included in the API proxy revision.' })
      .exactOptional(),
    spec: z
      .string()
      .meta({
        description:
          'OpenAPI Specification that is associated with the API proxy. The value is set to a URL or to a path in the specification store.',
      })
      .exactOptional(),
    targetEndpoints: z
      .array(z.string())
      .meta({
        description:
          "List of TargetEndpoints in the `/targets` directory of the API proxy. Typically, this element is included only when the API proxy was created using the Edge UI. This is a 'manifest' setting designed to provide visibility into the contents of the API proxy.",
      })
      .exactOptional(),
    targetServers: z
      .array(z.string())
      .meta({
        description:
          "List of TargetServers referenced in any TargetEndpoint in the API proxy. Typically, you will see this element only when the API proxy was created using the Edge UI. This is a 'manifest' setting designed to provide visibility into the contents of the API proxy.",
      })
      .exactOptional(),
    targets: z
      .array(z.string())
      .meta({ description: 'List of the targets included in the API proxy revision.' })
      .exactOptional(),
    teams: z
      .array(z.string())
      .meta({ description: 'List of the teams included in the API proxy revision.' })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'Type. Set to `Application`. Maintained for compatibility with the Apigee Edge API.',
      })
      .exactOptional(),
  })
  .meta({ description: 'API proxy revision.' })

export type GoogleCloudApigeeV1ApiProxyRevision = z.infer<
  typeof GoogleCloudApigeeV1ApiProxyRevisionSchema
>

export const GoogleCloudApigeeV1ApiResponseWrapperSchema = z.object({
  errorCode: z
    .string()
    .meta({ description: 'ID that can be used to find errors in the log files.' })
    .exactOptional(),
  message: z.string().meta({ description: 'Description of the operation.' }).exactOptional(),
  requestId: z
    .string()
    .meta({ description: 'ID that can be used to find request details in the log files.' })
    .exactOptional(),
  status: z.string().meta({ description: 'Status of the operation.' }).exactOptional(),
})

export type GoogleCloudApigeeV1ApiResponseWrapper = z.infer<
  typeof GoogleCloudApigeeV1ApiResponseWrapperSchema
>

export const GoogleCloudApigeeV1ApiSecurityRuntimeConfigSchema = z
  .object({
    location: z
      .array(z.string())
      .meta({ description: 'A list of up to 5 Cloud Storage Blobs that contain SecurityActions.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Name of the environment API Security Runtime configuration resource. Format: `organizations/{org}/environments/{env}/apiSecurityRuntimeConfig`',
      })
      .exactOptional(),
    revisionId: z
      .string()
      .meta({
        description:
          'Revision ID of the API Security Runtime configuration. The higher the value, the more recently the configuration was deployed.',
      })
      .exactOptional(),
    uid: z
      .string()
      .meta({
        description:
          'Unique ID for the API Security Runtime configuration. The ID will only change if the environment is deleted and recreated.',
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'Time that the API Security Runtime configuration was updated.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Response for GetApiSecurityRuntimeConfig[EnvironmentService.GetApiSecurityRuntimeConfig].',
  })

export type GoogleCloudApigeeV1ApiSecurityRuntimeConfig = z.infer<
  typeof GoogleCloudApigeeV1ApiSecurityRuntimeConfigSchema
>

export const GoogleCloudApigeeV1CredentialSchema = z.object({
  apiProducts: z
    .array(GoogleCloudApigeeV1ApiProductRefSchema)
    .meta({ description: 'List of API products this credential can be used for.' })
    .exactOptional(),
  attributes: z
    .array(GoogleCloudApigeeV1AttributeSchema)
    .meta({ description: 'List of attributes associated with this credential.' })
    .exactOptional(),
  consumerKey: z.string().meta({ description: 'Consumer key.' }).exactOptional(),
  consumerSecret: z.string().meta({ description: 'Secret key.' }).exactOptional(),
  expiresAt: z
    .string()
    .meta({ description: 'Time the credential will expire in milliseconds since epoch.' })
    .exactOptional(),
  issuedAt: z
    .string()
    .meta({ description: 'Time the credential was issued in milliseconds since epoch.' })
    .exactOptional(),
  scopes: z
    .array(z.string())
    .meta({
      description:
        'List of scopes to apply to the app. Specified scopes must already exist on the API product that you associate with the app.',
    })
    .exactOptional(),
  status: z
    .string()
    .meta({
      description: 'Status of the credential. Valid values include `approved` or `revoked`.',
    })
    .exactOptional(),
})

export type GoogleCloudApigeeV1Credential = z.infer<typeof GoogleCloudApigeeV1CredentialSchema>

export const GoogleCloudApigeeV1AppSchema = z.object({
  apiProducts: z
    .array(GoogleCloudApigeeV1ApiProductRefSchema)
    .meta({ description: 'List of API products associated with the app.' })
    .exactOptional(),
  appId: z.string().meta({ description: 'ID of the app.' }).exactOptional(),
  attributes: z
    .array(GoogleCloudApigeeV1AttributeSchema)
    .meta({ description: 'List of attributes.' })
    .exactOptional(),
  callbackUrl: z
    .string()
    .meta({
      description:
        'Callback URL used by OAuth 2.0 authorization servers to communicate authorization codes back to apps.',
    })
    .exactOptional(),
  companyName: z
    .string()
    .meta({ description: 'Name of the company that owns the app.' })
    .exactOptional(),
  createdAt: z
    .string()
    .meta({ description: 'Output only. Unix time when the app was created.', readOnly: true })
    .exactOptional(),
  credentials: z
    .array(GoogleCloudApigeeV1CredentialSchema)
    .meta({
      description:
        'Output only. Set of credentials for the app. Credentials are API key/secret pairs associated with API products.',
      readOnly: true,
    })
    .exactOptional(),
  developerId: z.string().meta({ description: 'ID of the developer.' }).exactOptional(),
  keyExpiresIn: z
    .string()
    .meta({
      description:
        "Duration, in milliseconds, of the consumer key that will be generated for the app. The default value, -1, indicates an infinite validity period. Once set, the expiration can't be updated. json key: keyExpiresIn",
    })
    .exactOptional(),
  lastModifiedAt: z
    .string()
    .meta({
      description: 'Output only. Last modified time as milliseconds since epoch.',
      readOnly: true,
    })
    .exactOptional(),
  name: z.string().meta({ description: 'Name of the app.' }).exactOptional(),
  scopes: z
    .array(z.string())
    .meta({
      description:
        'Scopes to apply to the app. The specified scope names must already exist on the API product that you associate with the app.',
    })
    .exactOptional(),
  status: z.string().meta({ description: 'Status of the credential.' }).exactOptional(),
})

export type GoogleCloudApigeeV1App = z.infer<typeof GoogleCloudApigeeV1AppSchema>

export const GoogleCloudApigeeV1ArchiveDeploymentSchema = z
  .object({
    createdAt: z
      .string()
      .meta({
        description:
          'Output only. The time at which the Archive Deployment was created in milliseconds since the epoch.',
        readOnly: true,
      })
      .exactOptional(),
    gcsUri: z
      .string()
      .meta({
        description:
          'Input only. The Google Cloud Storage signed URL returned from GenerateUploadUrl and used to upload the Archive zip file.',
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'User-supplied key-value pairs used to organize ArchiveDeployments. Label keys must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: \\p{Ll}\\p{Lo}{0,62} Label values must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: [\\p{Ll}\\p{Lo}\\p{N}_-]{0,63} No more than 64 labels can be associated with a given store.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Name of the Archive Deployment in the following format: `organizations/{org}/environments/{env}/archiveDeployments/{id}`.',
      })
      .exactOptional(),
    operation: z
      .string()
      .meta({
        description:
          'Output only. A reference to the LRO that created this Archive Deployment in the following format: `organizations/{org}/operations/{id}`',
        readOnly: true,
      })
      .exactOptional(),
    updatedAt: z
      .string()
      .meta({
        description:
          'Output only. The time at which the Archive Deployment was updated in milliseconds since the epoch.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Archive Deployment information.' })

export type GoogleCloudApigeeV1ArchiveDeployment = z.infer<
  typeof GoogleCloudApigeeV1ArchiveDeploymentSchema
>

export const GoogleCloudApigeeV1QueryMetadataSchema = z.object({
  dimensions: z
    .array(z.string())
    .meta({ description: 'Dimensions of the AsyncQuery.' })
    .exactOptional(),
  endTimestamp: z
    .string()
    .meta({ description: 'End timestamp of the query range.' })
    .exactOptional(),
  metrics: z
    .array(z.string())
    .meta({
      description:
        'Metrics of the AsyncQuery. Example: ["name:message_count,func:sum,alias:sum_message_count"]',
    })
    .exactOptional(),
  outputFormat: z.string().meta({ description: 'Output format.' }).exactOptional(),
  startTimestamp: z
    .string()
    .meta({ description: 'Start timestamp of the query range.' })
    .exactOptional(),
  timeUnit: z.string().meta({ description: 'Query GroupBy time unit.' }).exactOptional(),
})

export type GoogleCloudApigeeV1QueryMetadata = z.infer<
  typeof GoogleCloudApigeeV1QueryMetadataSchema
>

export const GoogleCloudApigeeV1AsyncQueryResultSchema = z.object({
  expires: z
    .string()
    .meta({ description: 'Query result will be unaccessable after this time.' })
    .exactOptional(),
  self: z
    .string()
    .meta({
      description:
        'Self link of the query results. Example: `/organizations/myorg/environments/myenv/queries/9cfc0d85-0f30-46d6-ae6f-318d0cb961bd/result` or following format if query is running at host level: `/organizations/myorg/hostQueries/9cfc0d85-0f30-46d6-ae6f-318d0cb961bd/result`',
    })
    .exactOptional(),
})

export type GoogleCloudApigeeV1AsyncQueryResult = z.infer<
  typeof GoogleCloudApigeeV1AsyncQueryResultSchema
>

export const GoogleCloudApigeeV1AsyncQuerySchema = z.object({
  created: z.string().meta({ description: 'Creation time of the query.' }).exactOptional(),
  envgroupHostname: z
    .string()
    .meta({ description: 'Hostname is available only when query is executed at host level.' })
    .exactOptional(),
  error: z.string().meta({ description: 'Error is set when query fails.' }).exactOptional(),
  executionTime: z
    .string()
    .meta({ description: 'ExecutionTime is available only after the query is completed.' })
    .exactOptional(),
  name: z.string().meta({ description: 'Asynchronous Query Name.' }).exactOptional(),
  queryParams: GoogleCloudApigeeV1QueryMetadataSchema.meta({
    description: 'Contains information like metrics, dimenstions etc of the AsyncQuery.',
  }).exactOptional(),
  reportDefinitionId: z.string().meta({ description: 'Asynchronous Report ID.' }).exactOptional(),
  result: GoogleCloudApigeeV1AsyncQueryResultSchema.meta({
    description: 'Result is available only after the query is completed.',
  }).exactOptional(),
  resultFileSize: z
    .string()
    .meta({ description: 'ResultFileSize is available only after the query is completed.' })
    .exactOptional(),
  resultRows: z
    .string()
    .meta({ description: 'ResultRows is available only after the query is completed.' })
    .exactOptional(),
  self: z
    .string()
    .meta({
      description:
        'Self link of the query. Example: `/organizations/myorg/environments/myenv/queries/9cfc0d85-0f30-46d6-ae6f-318d0cb961bd` or following format if query is running at host level: `/organizations/myorg/hostQueries/9cfc0d85-0f30-46d6-ae6f-318d0cb961bd`',
    })
    .exactOptional(),
  state: z
    .string()
    .meta({ description: 'Query state could be "enqueued", "running", "completed", "failed".' })
    .exactOptional(),
  updated: z
    .string()
    .meta({ description: 'Last updated timestamp for the query.' })
    .exactOptional(),
})

export type GoogleCloudApigeeV1AsyncQuery = z.infer<typeof GoogleCloudApigeeV1AsyncQuerySchema>

export const GoogleCloudApigeeV1AsyncQueryResultViewSchema = z.object({
  code: z.int32().meta({ description: 'Error code when there is a failure.' }).exactOptional(),
  error: z.string().meta({ description: 'Error message when there is a failure.' }).exactOptional(),
  metadata: GoogleCloudApigeeV1QueryMetadataSchema.meta({
    description: 'Metadata contains information like metrics, dimenstions etc of the AsyncQuery.',
  }).exactOptional(),
  rows: z
    .array(z.any())
    .meta({
      description:
        'Rows of query result. Each row is a JSON object. Example: {sum(message_count): 1, developer_app: "(not set)",…}',
    })
    .exactOptional(),
  state: z.string().meta({ description: 'State of retrieving ResultView.' }).exactOptional(),
})

export type GoogleCloudApigeeV1AsyncQueryResultView = z.infer<
  typeof GoogleCloudApigeeV1AsyncQueryResultViewSchema
>

export const GoogleCloudApigeeV1AttributesSchema = z.object({
  attribute: z
    .array(GoogleCloudApigeeV1AttributeSchema)
    .meta({ description: 'List of attributes.' })
    .exactOptional(),
})

export type GoogleCloudApigeeV1Attributes = z.infer<typeof GoogleCloudApigeeV1AttributesSchema>

export const GoogleCloudApigeeV1CanaryEvaluationMetricLabelsSchema = z
  .object({
    env: z
      .string()
      .meta({ description: 'The environment ID associated with the metrics.' })
      .exactOptional(),
    instance_id: z
      .string()
      .meta({
        description:
          'Required. The instance ID associated with the metrics. In Apigee Hybrid, the value is configured during installation.',
      })
      .exactOptional(),
    location: z
      .string()
      .meta({ description: 'Required. The location associated with the metrics.' })
      .exactOptional(),
  })
  .meta({ description: 'Labels that can be used to filter Apigee metrics.' })

export type GoogleCloudApigeeV1CanaryEvaluationMetricLabels = z.infer<
  typeof GoogleCloudApigeeV1CanaryEvaluationMetricLabelsSchema
>

export const GoogleCloudApigeeV1CanaryEvaluationSchema = z
  .object({
    control: z
      .string()
      .meta({ description: 'Required. The stable version that is serving requests.' })
      .exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. Create time of the canary evaluation.', readOnly: true })
      .exactOptional(),
    endTime: z
      .string()
      .meta({ description: "Required. End time for the evaluation's analysis." })
      .exactOptional(),
    metricLabels: GoogleCloudApigeeV1CanaryEvaluationMetricLabelsSchema.meta({
      description: 'Required. Labels used to filter the metrics used for a canary evaluation.',
    }).exactOptional(),
    name: z
      .string()
      .meta({ description: 'Output only. Name of the canary evalution.', readOnly: true })
      .exactOptional(),
    startTime: z
      .string()
      .meta({ description: "Required. Start time for the canary evaluation's analysis." })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'RUNNING', 'SUCCEEDED'])
      .meta({
        description: 'Output only. The current state of the canary evaluation.',
        readOnly: true,
      })
      .exactOptional(),
    treatment: z
      .string()
      .meta({ description: 'Required. The newer version that is serving requests.' })
      .exactOptional(),
    verdict: z
      .enum(['VERDICT_UNSPECIFIED', 'NONE', 'FAIL', 'PASS'])
      .meta({
        description:
          'Output only. The resulting verdict of the canary evaluations: NONE, PASS, or FAIL.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'CanaryEvaluation represents the canary analysis between two versions of the runtime that is serving requests.',
  })

export type GoogleCloudApigeeV1CanaryEvaluation = z.infer<
  typeof GoogleCloudApigeeV1CanaryEvaluationSchema
>

export const GoogleCloudApigeeV1CommonNameConfigSchema = z.object({
  matchWildCards: z.boolean().exactOptional(),
  name: z.string().exactOptional(),
})

export type GoogleCloudApigeeV1CommonNameConfig = z.infer<
  typeof GoogleCloudApigeeV1CommonNameConfigSchema
>

export const GoogleCloudApigeeV1ComputeEnvironmentScoresRequestFilterSchema = z
  .object({
    scorePath: z
      .string()
      .meta({
        description:
          'Optional. Return scores for this component. Example: "/org@myorg/envgroup@myenvgroup/env@myenv/proxies/proxy@myproxy/source"',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Filter scores by component path. Used custom filter instead of AIP-160 as the use cases are highly constrained and predictable.',
  })

export type GoogleCloudApigeeV1ComputeEnvironmentScoresRequestFilter = z.infer<
  typeof GoogleCloudApigeeV1ComputeEnvironmentScoresRequestFilterSchema
>

export const GoogleTypeIntervalSchema = z
  .object({
    endTime: z
      .string()
      .meta({
        description:
          'Optional. Exclusive end of the interval. If specified, a Timestamp matching this interval will have to be before the end.',
      })
      .exactOptional(),
    startTime: z
      .string()
      .meta({
        description:
          'Optional. Inclusive start of the interval. If specified, a Timestamp matching this interval will have to be the same or after the start.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a time interval, encoded as a Timestamp start (inclusive) and a Timestamp end (exclusive). The start must be less than or equal to the end. When the start equals the end, the interval is empty (matches no time). When both start and end are unspecified, the interval matches any time.',
  })

export type GoogleTypeInterval = z.infer<typeof GoogleTypeIntervalSchema>

export const GoogleCloudApigeeV1ComputeEnvironmentScoresRequestSchema = z
  .object({
    filters: z
      .array(GoogleCloudApigeeV1ComputeEnvironmentScoresRequestFilterSchema)
      .meta({
        description:
          'Optional. Filters are used to filter scored components. Return all the components if no filter is mentioned. Example: [{ "scorePath": "/org@myorg/envgroup@myenvgroup/env@myenv/proxies/proxy@myproxy/source" }, { "scorePath": "/org@myorg/envgroup@myenvgroup/env@myenv/proxies/proxy@myproxy/target", }] This will return components with path: "/org@myorg/envgroup@myenvgroup/env@myenv/proxies/proxy@myproxy/source" OR "/org@myorg/envgroup@myenvgroup/env@myenv/proxies/proxy@myproxy/target"',
      })
      .exactOptional(),
    pageSize: z
      .int32()
      .meta({
        description:
          'Optional. The maximum number of subcomponents to be returned in a single page. The service may return fewer than this value. If unspecified, at most 100 subcomponents will be returned in a single page.',
      })
      .exactOptional(),
    pageToken: z
      .string()
      .meta({
        description:
          'Optional. A token that can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
    timeRange: GoogleTypeIntervalSchema.meta({
      description:
        'Required. Time range for score calculation. At most 14 days of scores will be returned.',
    }).exactOptional(),
  })
  .meta({ description: 'Request for ComputeEnvironmentScores.' })

export type GoogleCloudApigeeV1ComputeEnvironmentScoresRequest = z.infer<
  typeof GoogleCloudApigeeV1ComputeEnvironmentScoresRequestSchema
>

export const GoogleCloudApigeeV1ScoreComponentRecommendationActionActionContextSchema = z
  .object({
    documentationLink: z
      .string()
      .meta({ description: 'Documentation link for the action.' })
      .exactOptional(),
  })
  .meta({ description: 'Action context are all the relevant details for the action.' })

export type GoogleCloudApigeeV1ScoreComponentRecommendationActionActionContext = z.infer<
  typeof GoogleCloudApigeeV1ScoreComponentRecommendationActionActionContextSchema
>

export const GoogleCloudApigeeV1ScoreComponentRecommendationActionSchema = z
  .object({
    actionContext: GoogleCloudApigeeV1ScoreComponentRecommendationActionActionContextSchema.meta({
      description: 'Action context for the action.',
    }).exactOptional(),
    description: z.string().meta({ description: 'Description of the action.' }).exactOptional(),
  })
  .meta({ description: 'Action to improve security score.' })

export type GoogleCloudApigeeV1ScoreComponentRecommendationAction = z.infer<
  typeof GoogleCloudApigeeV1ScoreComponentRecommendationActionSchema
>

export const GoogleCloudApigeeV1ScoreComponentRecommendationSchema = z
  .object({
    actions: z
      .array(GoogleCloudApigeeV1ScoreComponentRecommendationActionSchema)
      .meta({ description: 'Actions for the recommendation to improve the security score.' })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'Description of the recommendation.' })
      .exactOptional(),
    impact: z
      .int32()
      .meta({
        description:
          'Potential impact of this recommendation on the overall score. This denotes how important this recommendation is to improve the score.',
      })
      .exactOptional(),
    title: z
      .string()
      .meta({ description: 'Title represents recommendation title.' })
      .exactOptional(),
  })
  .meta({ description: 'Recommendation based on security concerns and score.' })

export type GoogleCloudApigeeV1ScoreComponentRecommendation = z.infer<
  typeof GoogleCloudApigeeV1ScoreComponentRecommendationSchema
>

export const GoogleCloudApigeeV1ScoreComponentSchema = z
  .object({
    calculateTime: z
      .string()
      .meta({ description: 'Time when score was calculated.' })
      .exactOptional(),
    dataCaptureTime: z
      .string()
      .meta({
        description:
          'Time in the requested time period when data was last captured to compute the score.',
      })
      .exactOptional(),
    drilldownPaths: z
      .array(z.string())
      .meta({ description: 'List of paths for next components.' })
      .exactOptional(),
    recommendations: z
      .array(GoogleCloudApigeeV1ScoreComponentRecommendationSchema)
      .meta({ description: 'List of recommendations to improve API security.' })
      .exactOptional(),
    score: z.int32().meta({ description: 'Score for the component.' }).exactOptional(),
    scorePath: z
      .string()
      .meta({
        description:
          'Path of the component. Example: /org@myorg/envgroup@myenvgroup/proxies/proxy@myproxy',
      })
      .exactOptional(),
  })
  .meta({ description: 'Component is an individual security element that is scored.' })

export type GoogleCloudApigeeV1ScoreComponent = z.infer<
  typeof GoogleCloudApigeeV1ScoreComponentSchema
>

export const GoogleCloudApigeeV1ScoreSchema = z
  .object({
    component: GoogleCloudApigeeV1ScoreComponentSchema.meta({
      description: 'Component containing score, recommendations and actions.',
    }).exactOptional(),
    subcomponents: z
      .array(GoogleCloudApigeeV1ScoreComponentSchema)
      .meta({ description: 'List of all the drilldown score components.' })
      .exactOptional(),
    timeRange: GoogleTypeIntervalSchema.meta({
      description: 'Start and end time for the score.',
    }).exactOptional(),
  })
  .meta({ description: 'Represents Security Score.' })

export type GoogleCloudApigeeV1Score = z.infer<typeof GoogleCloudApigeeV1ScoreSchema>

export const GoogleCloudApigeeV1ComputeEnvironmentScoresResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'A page token, received from a previous `ComputeScore` call. Provide this to retrieve the subsequent page.',
      })
      .exactOptional(),
    scores: z
      .array(GoogleCloudApigeeV1ScoreSchema)
      .meta({ description: 'List of scores. One score per day.' })
      .exactOptional(),
  })
  .meta({ description: 'Response for ComputeEnvironmentScores.' })

export type GoogleCloudApigeeV1ComputeEnvironmentScoresResponse = z.infer<
  typeof GoogleCloudApigeeV1ComputeEnvironmentScoresResponseSchema
>

export const GoogleCloudApigeeV1CreditDeveloperBalanceRequestSchema = z
  .object({
    transactionAmount: GoogleTypeMoneySchema.meta({
      description:
        'The amount of money to be credited. The wallet corresponding to the currency specified within `transaction_amount` will be updated. For example, if you specified `currency_code` within `transaction_amount` as "USD", then the amount would be added to the wallet which has the "USD" currency or if no such wallet exists, a new wallet will be created with the "USD" currency.',
    }).exactOptional(),
    transactionId: z
      .string()
      .meta({
        description:
          'Each transaction_id uniquely identifies a credit balance request. If multiple requests are received with the same transaction_id, only one of them will be considered.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request for CreditDeveloperBalance.' })

export type GoogleCloudApigeeV1CreditDeveloperBalanceRequest = z.infer<
  typeof GoogleCloudApigeeV1CreditDeveloperBalanceRequestSchema
>

export const GoogleCloudApigeeV1CustomReportMetricSchema = z
  .object({
    function: z.string().meta({ description: 'aggregate function' }).exactOptional(),
    name: z.string().meta({ description: 'name of the metric' }).exactOptional(),
  })
  .meta({
    description:
      'This encapsulates a metric property of the form sum(message_count) where name is message_count and function is sum',
  })

export type GoogleCloudApigeeV1CustomReportMetric = z.infer<
  typeof GoogleCloudApigeeV1CustomReportMetricSchema
>

export const GoogleCloudApigeeV1ReportPropertySchema = z.object({
  property: z.string().meta({ description: 'name of the property' }).exactOptional(),
  value: z
    .array(GoogleCloudApigeeV1AttributeSchema)
    .meta({ description: 'property values' })
    .exactOptional(),
})

export type GoogleCloudApigeeV1ReportProperty = z.infer<
  typeof GoogleCloudApigeeV1ReportPropertySchema
>

export const GoogleCloudApigeeV1CustomReportSchema = z.object({
  chartType: z
    .string()
    .meta({ description: 'This field contains the chart type for the report' })
    .exactOptional(),
  comments: z
    .array(z.string())
    .meta({
      description:
        'Legacy field: not used. This field contains a list of comments associated with custom report',
    })
    .exactOptional(),
  createdAt: z
    .string()
    .meta({
      description: 'Output only. Unix time when the app was created json key: createdAt',
      readOnly: true,
    })
    .exactOptional(),
  dimensions: z
    .array(z.string())
    .meta({ description: 'This contains the list of dimensions for the report' })
    .exactOptional(),
  displayName: z
    .string()
    .meta({ description: 'This is the display name for the report' })
    .exactOptional(),
  environment: z
    .string()
    .meta({ description: 'Output only. Environment name', readOnly: true })
    .exactOptional(),
  filter: z
    .string()
    .meta({ description: 'This field contains the filter expression' })
    .exactOptional(),
  fromTime: z
    .string()
    .meta({ description: 'Legacy field: not used. Contains the from time for the report' })
    .exactOptional(),
  lastModifiedAt: z
    .string()
    .meta({
      description:
        'Output only. Modified time of this entity as milliseconds since epoch. json key: lastModifiedAt',
      readOnly: true,
    })
    .exactOptional(),
  lastViewedAt: z
    .string()
    .meta({
      description: 'Output only. Last viewed time of this entity as milliseconds since epoch',
      readOnly: true,
    })
    .exactOptional(),
  limit: z
    .string()
    .meta({
      description: 'Legacy field: not used This field contains the limit for the result retrieved',
    })
    .exactOptional(),
  metrics: z
    .array(GoogleCloudApigeeV1CustomReportMetricSchema)
    .meta({ description: 'Required. This contains the list of metrics' })
    .exactOptional(),
  name: z
    .string()
    .meta({
      description:
        'Required. Unique identifier for the report T his is a legacy field used to encode custom report unique id',
    })
    .exactOptional(),
  offset: z
    .string()
    .meta({ description: 'Legacy field: not used. This field contains the offset for the data' })
    .exactOptional(),
  organization: z
    .string()
    .meta({ description: 'Output only. Organization name', readOnly: true })
    .exactOptional(),
  properties: z
    .array(GoogleCloudApigeeV1ReportPropertySchema)
    .meta({ description: 'This field contains report properties such as ui metadata etc.' })
    .exactOptional(),
  sortByCols: z
    .array(z.string())
    .meta({ description: 'Legacy field: not used much. Contains the list of sort by columns' })
    .exactOptional(),
  sortOrder: z
    .string()
    .meta({
      description: 'Legacy field: not used much. Contains the sort order for the sort columns',
    })
    .exactOptional(),
  tags: z
    .array(z.string())
    .meta({
      description:
        'Legacy field: not used. This field contains a list of tags associated with custom report',
    })
    .exactOptional(),
  timeUnit: z
    .string()
    .meta({ description: 'This field contains the time unit of aggregation for the report' })
    .exactOptional(),
  toTime: z
    .string()
    .meta({ description: 'Legacy field: not used. Contains the end time for the report' })
    .exactOptional(),
  topk: z
    .string()
    .meta({
      description:
        'Legacy field: not used. This field contains the top k parameter value for restricting the result',
    })
    .exactOptional(),
})

export type GoogleCloudApigeeV1CustomReport = z.infer<typeof GoogleCloudApigeeV1CustomReportSchema>

export const GoogleCloudApigeeV1DataCollectorSchema = z
  .object({
    createdAt: z
      .string()
      .meta({
        description:
          'Output only. The time at which the data collector was created in milliseconds since the epoch.',
        readOnly: true,
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'A description of the data collector.' })
      .exactOptional(),
    lastModifiedAt: z
      .string()
      .meta({
        description:
          'Output only. The time at which the Data Collector was last updated in milliseconds since the epoch.',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'ID of the data collector. Must begin with `dc_`.' })
      .exactOptional(),
    type: z
      .enum(['TYPE_UNSPECIFIED', 'INTEGER', 'FLOAT', 'STRING', 'BOOLEAN', 'DATETIME'])
      .meta({ description: 'Immutable. The type of data this data collector will collect.' })
      .exactOptional(),
  })
  .meta({ description: 'Data collector configuration.' })

export type GoogleCloudApigeeV1DataCollector = z.infer<
  typeof GoogleCloudApigeeV1DataCollectorSchema
>

export const GoogleCloudApigeeV1DataCollectorConfigSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'Name of the data collector in the following format: `organizations/{org}/datacollectors/{datacollector}`',
      })
      .exactOptional(),
    type: z
      .enum(['TYPE_UNSPECIFIED', 'INTEGER', 'FLOAT', 'STRING', 'BOOLEAN', 'DATETIME'])
      .meta({ description: 'Data type accepted by the data collector.' })
      .exactOptional(),
  })
  .meta({ description: 'Data collector and its configuration.' })

export type GoogleCloudApigeeV1DataCollectorConfig = z.infer<
  typeof GoogleCloudApigeeV1DataCollectorConfigSchema
>

export const GoogleCloudApigeeV1DatastoreConfigSchema = z
  .object({
    bucketName: z
      .string()
      .meta({ description: 'Name of the Cloud Storage bucket. Required for `gcs` target_type.' })
      .exactOptional(),
    datasetName: z
      .string()
      .meta({ description: 'BigQuery dataset name Required for `bigquery` target_type.' })
      .exactOptional(),
    path: z
      .string()
      .meta({ description: 'Path of Cloud Storage bucket Required for `gcs` target_type.' })
      .exactOptional(),
    projectId: z
      .string()
      .meta({ description: 'Required. GCP project in which the datastore exists' })
      .exactOptional(),
    tablePrefix: z
      .string()
      .meta({ description: 'Prefix of BigQuery table Required for `bigquery` target_type.' })
      .exactOptional(),
  })
  .meta({ description: 'Configuration detail for datastore' })

export type GoogleCloudApigeeV1DatastoreConfig = z.infer<
  typeof GoogleCloudApigeeV1DatastoreConfigSchema
>

export const GoogleCloudApigeeV1DatastoreSchema = z
  .object({
    createTime: z
      .string()
      .meta({
        description:
          'Output only. Datastore create time, in milliseconds since the epoch of 1970-01-01T00:00:00Z',
        readOnly: true,
      })
      .exactOptional(),
    datastoreConfig: GoogleCloudApigeeV1DatastoreConfigSchema.meta({
      description: 'Datastore Configurations.',
    }).exactOptional(),
    displayName: z.string().meta({ description: 'Required. Display name in UI' }).exactOptional(),
    lastUpdateTime: z
      .string()
      .meta({
        description:
          'Output only. Datastore last update time, in milliseconds since the epoch of 1970-01-01T00:00:00Z',
        readOnly: true,
      })
      .exactOptional(),
    org: z
      .string()
      .meta({
        description: 'Output only. Organization that the datastore belongs to',
        readOnly: true,
      })
      .exactOptional(),
    self: z
      .string()
      .meta({
        description:
          'Output only. Resource link of Datastore. Example: `/organizations/{org}/analytics/datastores/{uuid}`',
        readOnly: true,
      })
      .exactOptional(),
    targetType: z
      .string()
      .meta({ description: 'Destination storage type. Supported types `gcs` or `bigquery`.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The data store defines the connection to export data repository (Cloud Storage, BigQuery), including the credentials used to access the data repository.',
  })

export type GoogleCloudApigeeV1Datastore = z.infer<typeof GoogleCloudApigeeV1DatastoreSchema>

export const GoogleCloudApigeeV1DateRangeSchema = z
  .object({
    end: z
      .string()
      .meta({
        description:
          'Required. End date (exclusive) of the data to export in the format `yyyy-mm-dd`. The date range ends at 00:00:00 UTC on the end date- which will not be in the output.',
      })
      .exactOptional(),
    start: z
      .string()
      .meta({
        description:
          'Required. Start date of the data to export in the format `yyyy-mm-dd`. The date range begins at 00:00:00 UTC on the start date.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Date range of the data to export.' })

export type GoogleCloudApigeeV1DateRange = z.infer<typeof GoogleCloudApigeeV1DateRangeSchema>

export const GoogleCloudApigeeV1DebugMaskSchema = z.object({
  faultJSONPaths: z
    .array(z.string())
    .meta({
      description:
        'List of JSON paths that specify the JSON elements to be filtered from JSON payloads in error flows.',
    })
    .exactOptional(),
  faultXPaths: z
    .array(z.string())
    .meta({
      description:
        'List of XPaths that specify the XML elements to be filtered from XML payloads in error flows.',
    })
    .exactOptional(),
  name: z.string().meta({ description: 'Name of the debug mask.' }).exactOptional(),
  namespaces: z
    .record(z.string(), z.string())
    .meta({ description: 'Map of namespaces to URIs.' })
    .exactOptional(),
  requestJSONPaths: z
    .array(z.string())
    .meta({
      description:
        'List of JSON paths that specify the JSON elements to be filtered from JSON request message payloads.',
    })
    .exactOptional(),
  requestXPaths: z
    .array(z.string())
    .meta({
      description:
        'List of XPaths that specify the XML elements to be filtered from XML request message payloads.',
    })
    .exactOptional(),
  responseJSONPaths: z
    .array(z.string())
    .meta({
      description:
        'List of JSON paths that specify the JSON elements to be filtered from JSON response message payloads.',
    })
    .exactOptional(),
  responseXPaths: z
    .array(z.string())
    .meta({
      description:
        'List of XPaths that specify the XML elements to be filtered from XML response message payloads.',
    })
    .exactOptional(),
  variables: z
    .array(z.string())
    .meta({ description: 'List of variables that should be masked from the debug output.' })
    .exactOptional(),
})

export type GoogleCloudApigeeV1DebugMask = z.infer<typeof GoogleCloudApigeeV1DebugMaskSchema>

export const GoogleCloudApigeeV1DebugSessionSchema = z.object({
  count: z
    .int32()
    .meta({
      description: 'Optional. The number of request to be traced. Min = 1, Max = 15, Default = 10.',
    })
    .exactOptional(),
  createTime: z
    .string()
    .meta({
      description: 'Output only. The first transaction creation timestamp, recorded by UAP.',
      readOnly: true,
    })
    .exactOptional(),
  filter: z
    .string()
    .meta({
      description:
        'Optional. A conditional statement which is evaluated against the request message to determine if it should be traced. Syntax matches that of on API Proxy bundle flow Condition.',
    })
    .exactOptional(),
  name: z.string().meta({ description: 'A unique ID for this DebugSession.' }).exactOptional(),
  timeout: z
    .string()
    .meta({
      description:
        'Optional. The time in seconds after which this DebugSession should end. This value will override the value in query param, if both are provided.',
    })
    .exactOptional(),
  tracesize: z
    .int32()
    .meta({
      description:
        'Optional. The maximum number of bytes captured from the response payload. Min = 0, Max = 5120, Default = 5120.',
    })
    .exactOptional(),
  validity: z
    .int32()
    .meta({
      description:
        "Optional. The length of time, in seconds, that this debug session is valid, starting from when it's received in the control plane. Min = 1, Max = 15, Default = 10.",
    })
    .exactOptional(),
})

export type GoogleCloudApigeeV1DebugSession = z.infer<typeof GoogleCloudApigeeV1DebugSessionSchema>

export const GoogleCloudApigeeV1PropertySchema = z
  .object({
    name: z.string().meta({ description: 'The property key' }).exactOptional(),
    value: z.string().meta({ description: 'The property value' }).exactOptional(),
  })
  .meta({ description: 'A single property entry in the Properties message.' })

export type GoogleCloudApigeeV1Property = z.infer<typeof GoogleCloudApigeeV1PropertySchema>

export const GoogleCloudApigeeV1PropertiesSchema = z
  .object({
    property: z
      .array(GoogleCloudApigeeV1PropertySchema)
      .meta({ description: 'List of all properties in the object' })
      .exactOptional(),
  })
  .meta({
    description:
      'Message for compatibility with legacy Edge specification for Java Properties object in JSON.',
  })

export type GoogleCloudApigeeV1Properties = z.infer<typeof GoogleCloudApigeeV1PropertiesSchema>

export const GoogleCloudApigeeV1ResultSchema = z
  .object({
    ActionResult: z
      .string()
      .meta({
        description:
          'Type of the action result. Can be one of the five: DebugInfo, RequestMessage, ResponseMessage, ErrorMessage, VariableAccess',
      })
      .exactOptional(),
    accessList: z
      .array(GoogleCloudApigeeV1AccessSchema)
      .meta({
        description:
          'A list of variable access actions agaist the api proxy. Supported values: Get, Set, Remove.',
      })
      .exactOptional(),
    content: z
      .string()
      .meta({
        description:
          'Error message content. for example, "content" : "{\\"fault\\":{\\"faultstring\\":\\"API timed out\\",\\"detail\\":{\\"errorcode\\":\\"flow.APITimedOut\\"}}}"',
      })
      .exactOptional(),
    headers: z
      .array(GoogleCloudApigeeV1PropertySchema)
      .meta({
        description:
          'A list of HTTP headers. for example, \'"headers" : [ { "name" : "Content-Length", "value" : "83" }, { "name" : "Content-Type", "value" : "application/json" } ]\'',
      })
      .exactOptional(),
    properties: GoogleCloudApigeeV1PropertiesSchema.meta({
      description: 'Name value pairs used for DebugInfo ActionResult.',
    }).exactOptional(),
    reasonPhrase: z.string().meta({ description: 'HTTP response phrase' }).exactOptional(),
    statusCode: z.string().meta({ description: 'HTTP response code' }).exactOptional(),
    timestamp: z
      .string()
      .meta({
        description:
          'Timestamp of when the result is recorded. Its format is dd-mm-yy hh:mm:ss:xxx. For example, `"timestamp" : "12-08-19 00:31:59:960"`',
      })
      .exactOptional(),
    uRI: z
      .string()
      .meta({
        description: 'The relative path of the api proxy. for example, `"uRI" : "/iloveapis"`',
      })
      .exactOptional(),
    verb: z.string().meta({ description: 'HTTP method verb' }).exactOptional(),
  })
  .meta({
    description:
      'Result is short for "action result", could be different types identified by "action_result" field. Supported types: 1. DebugInfo : generic debug info collected by runtime recorded as a list of properties. For example, the contents could be virtual host info, state change result, or execution metadata. Required fields : properties, timestamp 2. RequestMessage: information of a http request. Contains headers, request URI and http methods type.Required fields : headers, uri, verb 3. ResponseMessage: information of a http response. Contains headers, reason phrase and http status code. Required fields : headers, reasonPhrase, statusCode 4. ErrorMessage: information of a http error message. Contains detail error message, reason phrase and status code. Required fields : content, headers, reasonPhrase, statusCode 5. VariableAccess: a list of variable access actions, can be Get, Set and Remove. Required fields : accessList',
  })

export type GoogleCloudApigeeV1Result = z.infer<typeof GoogleCloudApigeeV1ResultSchema>

export const GoogleCloudApigeeV1PointSchema = z
  .object({
    id: z.string().meta({ description: 'Name of a step in the transaction.' }).exactOptional(),
    results: z
      .array(GoogleCloudApigeeV1ResultSchema)
      .meta({ description: 'List of results extracted from a given debug point.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Point is a group of information collected by runtime plane at critical points of the message flow of the processed API request. This is a list of supported point IDs, categorized to three major buckets. For each category, debug points that we are currently supporting are listed below: - Flow status debug points: StateChange FlowInfo Condition Execution DebugMask Error - Flow control debug points: FlowCallout Paused Resumed FlowReturn BreakFlow Error - Runtime debug points: ScriptExecutor FlowCalloutStepDefinition CustomTarget StepDefinition Oauth2ServicePoint RaiseFault NodeJS The detail information of the given debug point is stored in a list of results.',
  })

export type GoogleCloudApigeeV1Point = z.infer<typeof GoogleCloudApigeeV1PointSchema>

export const GoogleCloudApigeeV1DebugSessionTransactionSchema = z
  .object({
    completed: z
      .boolean()
      .meta({ description: 'Flag indicating whether a transaction is completed or not' })
      .exactOptional(),
    point: z
      .array(GoogleCloudApigeeV1PointSchema)
      .meta({
        description:
          'List of debug data collected by runtime plane at various defined points in the flow.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A transaction contains all of the debug information of the entire message flow of an API call processed by the runtime plane. The information is collected and recorded at critical points of the message flow in the runtime apiproxy.',
  })

export type GoogleCloudApigeeV1DebugSessionTransaction = z.infer<
  typeof GoogleCloudApigeeV1DebugSessionTransactionSchema
>

export const GoogleCloudApigeeV1DeleteCustomReportResponseSchema = z.object({
  message: z
    .string()
    .meta({ description: 'The response contains only a message field.' })
    .exactOptional(),
})

export type GoogleCloudApigeeV1DeleteCustomReportResponse = z.infer<
  typeof GoogleCloudApigeeV1DeleteCustomReportResponseSchema
>

export const GoogleRpcStatusSchema = z
  .object({
    code: z
      .int32()
      .meta({ description: 'The status code, which should be an enum value of google.rpc.Code.' })
      .exactOptional(),
    details: z
      .array(
        z.record(
          z.string(),
          z
            .any()
            .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
        ),
      )
      .meta({
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  })

export type GoogleRpcStatus = z.infer<typeof GoogleRpcStatusSchema>

export const GoogleCloudApigeeV1InstanceDeploymentStatusDeployedRevisionSchema = z
  .object({
    percentage: z
      .int32()
      .meta({ description: 'Percentage of MP replicas reporting this revision.' })
      .exactOptional(),
    revision: z
      .string()
      .meta({ description: 'API proxy revision reported as deployed.' })
      .exactOptional(),
  })
  .meta({ description: 'Revisions deployed in the MPs.' })

export type GoogleCloudApigeeV1InstanceDeploymentStatusDeployedRevision = z.infer<
  typeof GoogleCloudApigeeV1InstanceDeploymentStatusDeployedRevisionSchema
>

export const GoogleCloudApigeeV1InstanceDeploymentStatusDeployedRouteSchema = z
  .object({
    basepath: z.string().meta({ description: 'Base path in the routing table.' }).exactOptional(),
    envgroup: z
      .string()
      .meta({ description: 'Environment group where this route is installed.' })
      .exactOptional(),
    environment: z
      .string()
      .meta({
        description:
          'Destination environment. This will be empty if the route is not yet reported.',
      })
      .exactOptional(),
    percentage: z
      .int32()
      .meta({ description: 'Percentage of ingress replicas reporting this route.' })
      .exactOptional(),
  })
  .meta({ description: 'Route deployed in the ingress routing table.' })

export type GoogleCloudApigeeV1InstanceDeploymentStatusDeployedRoute = z.infer<
  typeof GoogleCloudApigeeV1InstanceDeploymentStatusDeployedRouteSchema
>

export const GoogleCloudApigeeV1InstanceDeploymentStatusSchema = z
  .object({
    deployedRevisions: z
      .array(GoogleCloudApigeeV1InstanceDeploymentStatusDeployedRevisionSchema)
      .meta({ description: 'Revisions currently deployed in MPs.' })
      .exactOptional(),
    deployedRoutes: z
      .array(GoogleCloudApigeeV1InstanceDeploymentStatusDeployedRouteSchema)
      .meta({
        description:
          'Current routes deployed in the ingress routing table. A route which is missing will appear in `missing_routes`.',
      })
      .exactOptional(),
    instance: z
      .string()
      .meta({ description: 'ID of the instance reporting the status.' })
      .exactOptional(),
  })
  .meta({ description: 'The status of a deployment as reported by a single instance.' })

export type GoogleCloudApigeeV1InstanceDeploymentStatus = z.infer<
  typeof GoogleCloudApigeeV1InstanceDeploymentStatusSchema
>

export const GoogleCloudApigeeV1PodStatusSchema = z.object({
  appVersion: z
    .string()
    .meta({ description: 'Version of the application running in the pod.' })
    .exactOptional(),
  deploymentStatus: z
    .string()
    .meta({
      description:
        'Status of the deployment. Valid values include: - `deployed`: Successful. - `error` : Failed. - `pending` : Pod has not yet reported on the deployment.',
    })
    .exactOptional(),
  deploymentStatusTime: z
    .string()
    .meta({ description: 'Time the deployment status was reported in milliseconds since epoch.' })
    .exactOptional(),
  deploymentTime: z
    .string()
    .meta({ description: 'Time the proxy was deployed in milliseconds since epoch.' })
    .exactOptional(),
  podName: z
    .string()
    .meta({ description: 'Name of the pod which is reporting the status.' })
    .exactOptional(),
  podStatus: z
    .string()
    .meta({
      description:
        'Overall status of the pod (not this specific deployment). Valid values include: - `active`: Up to date. - `stale` : Recently out of date. Pods that have not reported status in a long time are excluded from the output.',
    })
    .exactOptional(),
  podStatusTime: z
    .string()
    .meta({ description: 'Time the pod status was reported in milliseconds since epoch.' })
    .exactOptional(),
  statusCode: z
    .string()
    .meta({ description: 'Code associated with the deployment status.' })
    .exactOptional(),
  statusCodeDetails: z
    .string()
    .meta({ description: 'Human-readable message associated with the status code.' })
    .exactOptional(),
})

export type GoogleCloudApigeeV1PodStatus = z.infer<typeof GoogleCloudApigeeV1PodStatusSchema>

export const GoogleCloudApigeeV1DeploymentChangeReportRoutingDeploymentSchema = z
  .object({
    apiProxy: z
      .string()
      .meta({ description: 'Name of the deployed API proxy revision containing the base path.' })
      .exactOptional(),
    basepath: z.string().meta({ description: 'Base path receiving traffic.' }).exactOptional(),
    environment: z
      .string()
      .meta({ description: 'Name of the environment in which the proxy is deployed.' })
      .exactOptional(),
    revision: z
      .string()
      .meta({ description: 'Name of the deployed API proxy revision containing the base path.' })
      .exactOptional(),
  })
  .meta({ description: 'Tuple representing a base path and the deployment containing it.' })

export type GoogleCloudApigeeV1DeploymentChangeReportRoutingDeployment = z.infer<
  typeof GoogleCloudApigeeV1DeploymentChangeReportRoutingDeploymentSchema
>

export const GoogleCloudApigeeV1DeploymentChangeReportRoutingConflictSchema = z
  .object({
    conflictingDeployment: GoogleCloudApigeeV1DeploymentChangeReportRoutingDeploymentSchema.meta({
      description: 'Existing base path/deployment causing the conflict.',
    }).exactOptional(),
    description: z
      .string()
      .meta({ description: 'Human-readable description of this conflict.' })
      .exactOptional(),
    environmentGroup: z
      .string()
      .meta({ description: 'Name of the environment group in which this conflict exists.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Describes a routing conflict that may cause a deployment not to receive traffic at some base path.',
  })

export type GoogleCloudApigeeV1DeploymentChangeReportRoutingConflict = z.infer<
  typeof GoogleCloudApigeeV1DeploymentChangeReportRoutingConflictSchema
>

export const GoogleCloudApigeeV1DeploymentSchema = z.object({
  apiProxy: z.string().meta({ description: 'API proxy.' }).exactOptional(),
  deployStartTime: z
    .string()
    .meta({
      description:
        'Time the API proxy was marked `deployed` in the control plane in millisconds since epoch.',
    })
    .exactOptional(),
  environment: z.string().meta({ description: 'Environment.' }).exactOptional(),
  errors: z
    .array(GoogleRpcStatusSchema)
    .meta({
      description:
        'Errors reported for this deployment. Populated only when state == ERROR. **Note**: This field is displayed only when viewing deployment status.',
    })
    .exactOptional(),
  instances: z
    .array(GoogleCloudApigeeV1InstanceDeploymentStatusSchema)
    .meta({
      description:
        'Status reported by each runtime instance. **Note**: This field is displayed only when viewing deployment status.',
    })
    .exactOptional(),
  pods: z
    .array(GoogleCloudApigeeV1PodStatusSchema)
    .meta({
      description:
        'Status reported by runtime pods. **Note**: **This field is deprecated**. Runtime versions 1.3 and above report instance level status rather than pod status.',
    })
    .exactOptional(),
  revision: z.string().meta({ description: 'API proxy revision.' }).exactOptional(),
  routeConflicts: z
    .array(GoogleCloudApigeeV1DeploymentChangeReportRoutingConflictSchema)
    .meta({
      description:
        "Conflicts in the desired state routing configuration. The presence of conflicts does not cause the state to be `ERROR`, but it will mean that some of the deployment's base paths are not routed to its environment. If the conflicts change, the state will transition to `PROGRESSING` until the latest configuration is rolled out to all instances. **Note**: This field is displayed only when viewing deployment status.",
    })
    .exactOptional(),
  serviceAccount: z
    .string()
    .meta({
      description:
        'The full resource name of Cloud IAM Service Account that this deployment is using, eg, `projects/-/serviceAccounts/{email}`.',
    })
    .exactOptional(),
  state: z
    .enum(['RUNTIME_STATE_UNSPECIFIED', 'READY', 'PROGRESSING', 'ERROR'])
    .meta({
      description:
        'Current state of the deployment. **Note**: This field is displayed only when viewing deployment status.',
    })
    .exactOptional(),
})

export type GoogleCloudApigeeV1Deployment = z.infer<typeof GoogleCloudApigeeV1DeploymentSchema>

export const GoogleCloudApigeeV1DeploymentChangeReportRoutingChangeSchema = z
  .object({
    description: z
      .string()
      .meta({ description: 'Human-readable description of this routing change.' })
      .exactOptional(),
    environmentGroup: z
      .string()
      .meta({ description: 'Name of the environment group affected by this routing change.' })
      .exactOptional(),
    fromDeployment: GoogleCloudApigeeV1DeploymentChangeReportRoutingDeploymentSchema.meta({
      description: 'Base path/deployment that may stop receiving some traffic.',
    }).exactOptional(),
    shouldSequenceRollout: z
      .boolean()
      .meta({
        description:
          'Set to `true` if using sequenced rollout would make this routing change safer. **Note**: This does not necessarily imply that automated sequenced rollout mode is supported for the operation.',
      })
      .exactOptional(),
    toDeployment: GoogleCloudApigeeV1DeploymentChangeReportRoutingDeploymentSchema.meta({
      description:
        'Base path/deployment that may start receiving that traffic. May be null if no deployment is able to receive the traffic.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Describes a potential routing change that may occur as a result of some deployment operation.',
  })

export type GoogleCloudApigeeV1DeploymentChangeReportRoutingChange = z.infer<
  typeof GoogleCloudApigeeV1DeploymentChangeReportRoutingChangeSchema
>

export const GoogleRpcPreconditionFailureViolationSchema = z
  .object({
    description: z
      .string()
      .meta({
        description:
          'A description of how the precondition failed. Developers can use this description to understand how to fix the failure. For example: "Terms of service not accepted".',
      })
      .exactOptional(),
    subject: z
      .string()
      .meta({
        description:
          'The subject, relative to the type, that failed. For example, "google.com/cloud" relative to the "TOS" type would indicate which terms of service is being referenced.',
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'The type of PreconditionFailure. We recommend using a service-specific enum type to define the supported precondition violation subjects. For example, "TOS" for "Terms of Service violation".',
      })
      .exactOptional(),
  })
  .meta({ description: 'A message type used to describe a single precondition failure.' })

export type GoogleRpcPreconditionFailureViolation = z.infer<
  typeof GoogleRpcPreconditionFailureViolationSchema
>

export const GoogleRpcPreconditionFailureSchema = z
  .object({
    violations: z
      .array(GoogleRpcPreconditionFailureViolationSchema)
      .meta({ description: 'Describes all precondition violations.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Describes what preconditions have failed. For example, if an RPC failed because it required the Terms of Service to be acknowledged, it could list the terms of service violation in the PreconditionFailure message.',
  })

export type GoogleRpcPreconditionFailure = z.infer<typeof GoogleRpcPreconditionFailureSchema>

export const GoogleCloudApigeeV1DeploymentChangeReportSchema = z
  .object({
    routingChanges: z
      .array(GoogleCloudApigeeV1DeploymentChangeReportRoutingChangeSchema)
      .meta({ description: 'All routing changes that may result from a deployment request.' })
      .exactOptional(),
    routingConflicts: z
      .array(GoogleCloudApigeeV1DeploymentChangeReportRoutingConflictSchema)
      .meta({ description: 'All base path conflicts detected for a deployment request.' })
      .exactOptional(),
    validationErrors: GoogleRpcPreconditionFailureSchema.meta({
      description:
        'Validation errors that would cause the deployment change request to be rejected.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Response for GenerateDeployChangeReport and GenerateUndeployChangeReport. This report contains any validation failures that would cause the deployment to be rejected, as well changes and conflicts in routing that may occur due to the new deployment. The existence of a routing warning does not necessarily imply that the deployment request is bad, if the desired state of the deployment request is to effect a routing change. The primary purposes of the routing messages are: 1) To inform users of routing changes that may have an effect on traffic currently being routed to other existing deployments. 2) To warn users if some base path in the proxy will not receive traffic due to an existing deployment having already claimed that base path. The presence of routing conflicts/changes will not cause non-dry-run DeployApiProxy/UndeployApiProxy requests to be rejected.',
  })

export type GoogleCloudApigeeV1DeploymentChangeReport = z.infer<
  typeof GoogleCloudApigeeV1DeploymentChangeReportSchema
>

export const GoogleCloudApigeeV1DeploymentConfigSchema = z
  .object({
    attributes: z
      .record(z.string(), z.string())
      .meta({ description: 'Additional key-value metadata for the deployment.' })
      .exactOptional(),
    basePath: z
      .string()
      .meta({ description: 'Base path where the application will be hosted. Defaults to "/".' })
      .exactOptional(),
    deploymentGroups: z
      .array(z.string())
      .meta({
        description:
          'The list of deployment groups in which this proxy should be deployed. Not currently populated for shared flows.',
      })
      .exactOptional(),
    endpoints: z
      .record(z.string(), z.string())
      .meta({
        description:
          'A mapping from basepaths to proxy endpoint names in this proxy. Not populated for shared flows.',
      })
      .exactOptional(),
    location: z
      .string()
      .meta({ description: 'Location of the API proxy bundle as a URI.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Name of the API or shared flow revision to be deployed in the following format: `organizations/{org}/apis/{api}/revisions/{rev}` or `organizations/{org}/sharedflows/{sharedflow}/revisions/{rev}`',
      })
      .exactOptional(),
    proxyUid: z
      .string()
      .meta({ description: 'Unique ID of the API proxy revision.' })
      .exactOptional(),
    serviceAccount: z
      .string()
      .meta({
        description:
          'The service account identity associated with this deployment. If non-empty, will be in the following format: `projects/-/serviceAccounts/{account_email}`',
      })
      .exactOptional(),
    uid: z
      .string()
      .meta({
        description:
          'Unique ID. The ID will only change if the deployment is deleted and recreated.',
      })
      .exactOptional(),
  })
  .meta({ description: 'NEXT ID: 11' })

export type GoogleCloudApigeeV1DeploymentConfig = z.infer<
  typeof GoogleCloudApigeeV1DeploymentConfigSchema
>

export const GoogleCloudApigeeV1DeploymentGroupConfigSchema = z
  .object({
    deploymentGroupType: z
      .enum(['DEPLOYMENT_GROUP_TYPE_UNSPECIFIED', 'STANDARD', 'EXTENSIBLE'])
      .meta({
        description: 'Type of the deployment group, which will be either Standard or Extensible.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Name of the deployment group in the following format: `organizations/{org}/environments/{env}/deploymentGroups/{group}`.',
      })
      .exactOptional(),
    revisionId: z
      .string()
      .meta({
        description:
          'Revision number which can be used by the runtime to detect if the deployment group has changed between two versions.',
      })
      .exactOptional(),
    uid: z
      .string()
      .meta({
        description:
          'Unique ID. The ID will only change if the deployment group is deleted and recreated.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'DeploymentGroupConfig represents a deployment group that should be present in a particular environment.',
  })

export type GoogleCloudApigeeV1DeploymentGroupConfig = z.infer<
  typeof GoogleCloudApigeeV1DeploymentGroupConfigSchema
>

export const GoogleCloudApigeeV1DeveloperSchema = z.object({
  accessType: z.string().meta({ description: 'Access type.' }).exactOptional(),
  appFamily: z.string().meta({ description: 'Developer app family.' }).exactOptional(),
  apps: z
    .array(z.string())
    .meta({ description: 'List of apps associated with the developer.' })
    .exactOptional(),
  attributes: z
    .array(GoogleCloudApigeeV1AttributeSchema)
    .meta({
      description:
        'Optional. Developer attributes (name/value pairs). The custom attribute limit is 18.',
    })
    .exactOptional(),
  companies: z
    .array(z.string())
    .meta({ description: 'List of companies associated with the developer.' })
    .exactOptional(),
  createdAt: z
    .string()
    .meta({
      description:
        'Output only. Time at which the developer was created in milliseconds since epoch.',
      readOnly: true,
    })
    .exactOptional(),
  developerId: z
    .string()
    .meta({
      description:
        'ID of the developer. **Note**: IDs are generated internally by Apigee and are not guaranteed to stay the same over time.',
    })
    .exactOptional(),
  email: z
    .string()
    .meta({
      description:
        'Required. Email address of the developer. This value is used to uniquely identify the developer in Apigee hybrid. Note that the email address has to be in lowercase only.',
    })
    .exactOptional(),
  firstName: z
    .string()
    .meta({ description: 'Required. First name of the developer.' })
    .exactOptional(),
  lastModifiedAt: z
    .string()
    .meta({
      description:
        'Output only. Time at which the developer was last modified in milliseconds since epoch.',
      readOnly: true,
    })
    .exactOptional(),
  lastName: z
    .string()
    .meta({ description: 'Required. Last name of the developer.' })
    .exactOptional(),
  organizationName: z
    .string()
    .meta({
      description: 'Output only. Name of the Apigee organization in which the developer resides.',
      readOnly: true,
    })
    .exactOptional(),
  status: z
    .string()
    .meta({
      description:
        'Output only. Status of the developer. Valid values are `active` and `inactive`.',
      readOnly: true,
    })
    .exactOptional(),
  userName: z
    .string()
    .meta({ description: 'Required. User name of the developer. Not used by Apigee hybrid.' })
    .exactOptional(),
})

export type GoogleCloudApigeeV1Developer = z.infer<typeof GoogleCloudApigeeV1DeveloperSchema>

export const GoogleCloudApigeeV1DeveloperAppSchema = z.object({
  apiProducts: z
    .array(z.string())
    .meta({ description: 'List of API products associated with the developer app.' })
    .exactOptional(),
  appFamily: z.string().meta({ description: 'Developer app family.' }).exactOptional(),
  appId: z.string().meta({ description: 'ID of the developer app.' }).exactOptional(),
  attributes: z
    .array(GoogleCloudApigeeV1AttributeSchema)
    .meta({ description: 'List of attributes for the developer app.' })
    .exactOptional(),
  callbackUrl: z
    .string()
    .meta({
      description:
        'Callback URL used by OAuth 2.0 authorization servers to communicate authorization codes back to developer apps.',
    })
    .exactOptional(),
  createdAt: z
    .string()
    .meta({
      description: 'Output only. Time the developer app was created in milliseconds since epoch.',
      readOnly: true,
    })
    .exactOptional(),
  credentials: z
    .array(GoogleCloudApigeeV1CredentialSchema)
    .meta({
      description:
        'Output only. Set of credentials for the developer app consisting of the consumer key/secret pairs associated with the API products.',
      readOnly: true,
    })
    .exactOptional(),
  developerId: z.string().meta({ description: 'ID of the developer.' }).exactOptional(),
  keyExpiresIn: z
    .string()
    .meta({
      description:
        "Expiration time, in milliseconds, for the consumer key that is generated for the developer app. If not set or left to the default value of `-1`, the API key never expires. The expiration time can't be updated after it is set.",
    })
    .exactOptional(),
  lastModifiedAt: z
    .string()
    .meta({
      description: 'Output only. Time the developer app was modified in milliseconds since epoch.',
      readOnly: true,
    })
    .exactOptional(),
  name: z.string().meta({ description: 'Name of the developer app.' }).exactOptional(),
  scopes: z
    .array(z.string())
    .meta({
      description:
        'Scopes to apply to the developer app. The specified scopes must already exist for the API product that you associate with the developer app.',
    })
    .exactOptional(),
  status: z
    .string()
    .meta({
      description: 'Status of the credential. Valid values include `approved` or `revoked`.',
    })
    .exactOptional(),
})

export type GoogleCloudApigeeV1DeveloperApp = z.infer<typeof GoogleCloudApigeeV1DeveloperAppSchema>

export const GoogleCloudApigeeV1DeveloperAppKeySchema = z.object({
  apiProducts: z
    .array(z.any())
    .meta({
      description:
        'List of API products for which the credential can be used. **Note**: Do not specify the list of API products when creating a consumer key and secret for a developer app. Instead, use the UpdateDeveloperAppKey API to make the association after the consumer key and secret are created.',
    })
    .exactOptional(),
  attributes: z
    .array(GoogleCloudApigeeV1AttributeSchema)
    .meta({ description: 'List of attributes associated with the credential.' })
    .exactOptional(),
  consumerKey: z.string().meta({ description: 'Consumer key.' }).exactOptional(),
  consumerSecret: z.string().meta({ description: 'Secret key.' }).exactOptional(),
  expiresAt: z
    .string()
    .meta({ description: 'Time the developer app expires in milliseconds since epoch.' })
    .exactOptional(),
  expiresInSeconds: z
    .string()
    .meta({
      description:
        "Input only. Expiration time, in seconds, for the consumer key. If not set or left to the default value of `-1`, the API key never expires. The expiration time can't be updated after it is set.",
    })
    .exactOptional(),
  issuedAt: z
    .string()
    .meta({ description: 'Time the developer app was created in milliseconds since epoch.' })
    .exactOptional(),
  scopes: z
    .array(z.string())
    .meta({
      description:
        'Scopes to apply to the app. The specified scope names must already be defined for the API product that you associate with the app.',
    })
    .exactOptional(),
  status: z
    .string()
    .meta({
      description: 'Status of the credential. Valid values include `approved` or `revoked`.',
    })
    .exactOptional(),
})

export type GoogleCloudApigeeV1DeveloperAppKey = z.infer<
  typeof GoogleCloudApigeeV1DeveloperAppKeySchema
>

export const GoogleCloudApigeeV1DeveloperBalanceWalletSchema = z
  .object({
    balance: GoogleTypeMoneySchema.meta({
      description: 'Current remaining balance of the developer for a particular currency.',
    }).exactOptional(),
    lastCreditTime: z
      .string()
      .meta({
        description:
          'Output only. Time at which the developer last added credit to the account in milliseconds since epoch.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Wallet used to manage an account balance for a particular currency.' })

export type GoogleCloudApigeeV1DeveloperBalanceWallet = z.infer<
  typeof GoogleCloudApigeeV1DeveloperBalanceWalletSchema
>

export const GoogleCloudApigeeV1DeveloperBalanceSchema = z
  .object({
    wallets: z
      .array(GoogleCloudApigeeV1DeveloperBalanceWalletSchema)
      .meta({
        description:
          'Output only. List of all wallets. Each individual wallet stores the account balance for a particular currency.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Account balance for the developer.' })

export type GoogleCloudApigeeV1DeveloperBalance = z.infer<
  typeof GoogleCloudApigeeV1DeveloperBalanceSchema
>

export const GoogleCloudApigeeV1DeveloperMonetizationConfigSchema = z
  .object({
    billingType: z
      .enum(['BILLING_TYPE_UNSPECIFIED', 'PREPAID', 'POSTPAID'])
      .meta({ description: 'Billing type.' })
      .exactOptional(),
  })
  .meta({ description: 'Monetization configuration for the developer.' })

export type GoogleCloudApigeeV1DeveloperMonetizationConfig = z.infer<
  typeof GoogleCloudApigeeV1DeveloperMonetizationConfigSchema
>

export const GoogleCloudApigeeV1DeveloperSubscriptionSchema = z
  .object({
    apiproduct: z
      .string()
      .meta({
        description:
          'Name of the API product for which the developer is purchasing a subscription.',
      })
      .exactOptional(),
    createdAt: z
      .string()
      .meta({
        description:
          'Output only. Time when the API product subscription was created in milliseconds since epoch.',
        readOnly: true,
      })
      .exactOptional(),
    endTime: z
      .string()
      .meta({
        description: 'Time when the API product subscription ends in milliseconds since epoch.',
      })
      .exactOptional(),
    lastModifiedAt: z
      .string()
      .meta({
        description:
          'Output only. Time when the API product subscription was last modified in milliseconds since epoch.',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Output only. Name of the API product subscription.', readOnly: true })
      .exactOptional(),
    startTime: z
      .string()
      .meta({
        description: 'Time when the API product subscription starts in milliseconds since epoch.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Structure of a DeveloperSubscription.' })

export type GoogleCloudApigeeV1DeveloperSubscription = z.infer<
  typeof GoogleCloudApigeeV1DeveloperSubscriptionSchema
>

export const GoogleCloudApigeeV1MetricSchema = z
  .object({
    name: z.string().meta({ description: 'Metric name.' }).exactOptional(),
    values: z
      .array(z.any())
      .meta({
        description:
          'List of metric values. Possible value formats include: `"values":["39.0"]` or `"values":[ { "value": "39.0", "timestamp": 1232434354} ]`',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Encapsulates the metric data point. For example: ```{ "name": "sum(message_count)", "values" : [ { "timestamp": 1549004400000, "value": "39.0" }, { "timestamp" : 1548997200000, "value" : "0.0" } ] }``` or ```{ "name": "sum(message_count)", "values" : ["39.0"] }```',
  })

export type GoogleCloudApigeeV1Metric = z.infer<typeof GoogleCloudApigeeV1MetricSchema>

export const GoogleCloudApigeeV1DimensionMetricSchema = z
  .object({
    metrics: z
      .array(GoogleCloudApigeeV1MetricSchema)
      .meta({ description: 'List of metrics.' })
      .exactOptional(),
    name: z.string().meta({ description: 'Name of the dimension.' }).exactOptional(),
  })
  .meta({ description: 'Encapsulates a metric grouped by dimension.' })

export type GoogleCloudApigeeV1DimensionMetric = z.infer<
  typeof GoogleCloudApigeeV1DimensionMetricSchema
>

export const GoogleCloudApigeeV1EndpointAttachmentSchema = z
  .object({
    connectionState: z
      .enum([
        'CONNECTION_STATE_UNSPECIFIED',
        'UNAVAILABLE',
        'PENDING',
        'ACCEPTED',
        'REJECTED',
        'CLOSED',
        'FROZEN',
        'NEEDS_ATTENTION',
      ])
      .meta({
        description:
          'Output only. State of the endpoint attachment connection to the service attachment.',
        readOnly: true,
      })
      .exactOptional(),
    host: z
      .string()
      .meta({
        description:
          'Output only. Host that can be used in either the HTTP target endpoint directly or as the host in target server.',
        readOnly: true,
      })
      .exactOptional(),
    location: z
      .string()
      .meta({ description: 'Required. Location of the endpoint attachment.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Name of the endpoint attachment. Use the following structure in your request: `organizations/{org}/endpointAttachments/{endpoint_attachment}`',
      })
      .exactOptional(),
    serviceAttachment: z
      .string()
      .meta({ description: 'Format: projects/*/regions/*/serviceAttachments/*' })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'CREATING', 'ACTIVE', 'DELETING', 'UPDATING'])
      .meta({
        description:
          'Output only. State of the endpoint attachment. Values other than `ACTIVE` mean the resource is not ready to use.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Apigee endpoint attachment. For more information, see [Southbound networking patterns] (https://cloud.google.com/apigee/docs/api-platform/architecture/southbound-networking-patterns-endpoints).',
  })

export type GoogleCloudApigeeV1EndpointAttachment = z.infer<
  typeof GoogleCloudApigeeV1EndpointAttachmentSchema
>

export const GoogleCloudApigeeV1EndpointChainingRuleSchema = z
  .object({
    deploymentGroup: z
      .string()
      .meta({
        description:
          'The deployment group to target for cross-shard chaining calls to these proxies.',
      })
      .exactOptional(),
    proxyIds: z
      .array(z.string())
      .meta({ description: 'List of proxy ids which may be found in the given deployment group.' })
      .exactOptional(),
  })
  .meta({
    description:
      'EndpointChainingRule specifies the proxies contained in a particular deployment group, so that other deployment groups can find them in chaining calls.',
  })

export type GoogleCloudApigeeV1EndpointChainingRule = z.infer<
  typeof GoogleCloudApigeeV1EndpointChainingRuleSchema
>

export const GoogleCloudApigeeV1NodeConfigSchema = z
  .object({
    currentAggregateNodeCount: z
      .string()
      .meta({
        description:
          'Output only. The current total number of gateway nodes that each environment currently has across all instances.',
        readOnly: true,
      })
      .exactOptional(),
    maxNodeCount: z
      .string()
      .meta({
        description:
          'Optional. The maximum total number of gateway nodes that the is reserved for all instances that has the specified environment. If not specified, the default is determined by the recommended maximum number of nodes for that gateway.',
      })
      .exactOptional(),
    minNodeCount: z
      .string()
      .meta({
        description:
          'Optional. The minimum total number of gateway nodes that the is reserved for all instances that has the specified environment. If not specified, the default is determined by the recommended minimum number of nodes for that gateway.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'NodeConfig for setting the min/max number of nodes associated with the environment.',
  })

export type GoogleCloudApigeeV1NodeConfig = z.infer<typeof GoogleCloudApigeeV1NodeConfigSchema>

export const GoogleCloudApigeeV1EnvironmentSchema = z.object({
  apiProxyType: z
    .enum(['API_PROXY_TYPE_UNSPECIFIED', 'PROGRAMMABLE', 'CONFIGURABLE'])
    .meta({
      description:
        'Optional. API Proxy type supported by the environment. The type can be set when creating the Environment and cannot be changed.',
    })
    .exactOptional(),
  createdAt: z
    .string()
    .meta({
      description: 'Output only. Creation time of this environment as milliseconds since epoch.',
      readOnly: true,
    })
    .exactOptional(),
  deploymentType: z
    .enum(['DEPLOYMENT_TYPE_UNSPECIFIED', 'PROXY', 'ARCHIVE'])
    .meta({
      description:
        'Optional. Deployment type supported by the environment. The deployment type can be set when creating the environment and cannot be changed. When you enable archive deployment, you will be **prevented from performing** a [subset of actions](/apigee/docs/api-platform/local-development/overview#prevented-actions) within the environment, including: * Managing the deployment of API proxy or shared flow revisions * Creating, updating, or deleting resource files * Creating, updating, or deleting target servers',
    })
    .exactOptional(),
  description: z
    .string()
    .meta({ description: 'Optional. Description of the environment.' })
    .exactOptional(),
  displayName: z
    .string()
    .meta({ description: 'Optional. Display name for this environment.' })
    .exactOptional(),
  forwardProxyUri: z
    .string()
    .meta({
      description:
        'Optional. Url of the forward proxy to be applied to the runtime instances in this environment. Must be in the format of {scheme}://{hostname}:{port}. Note that scheme must be one of "http" or "https", and port must be supplied.',
    })
    .exactOptional(),
  lastModifiedAt: z
    .string()
    .meta({
      description:
        'Output only. Last modification time of this environment as milliseconds since epoch.',
      readOnly: true,
    })
    .exactOptional(),
  name: z
    .string()
    .meta({
      description:
        'Required. Name of the environment. Values must match the regular expression `^[.\\\\p{Alnum}-_]{1,255}$`',
    })
    .exactOptional(),
  nodeConfig: GoogleCloudApigeeV1NodeConfigSchema.meta({
    description: 'Optional. NodeConfig of the environment.',
  }).exactOptional(),
  properties: GoogleCloudApigeeV1PropertiesSchema.meta({
    description: 'Optional. Key-value pairs that may be used for customizing the environment.',
  }).exactOptional(),
  state: z
    .enum(['STATE_UNSPECIFIED', 'CREATING', 'ACTIVE', 'DELETING', 'UPDATING'])
    .meta({
      description:
        'Output only. State of the environment. Values other than ACTIVE means the resource is not ready to use.',
      readOnly: true,
    })
    .exactOptional(),
})

export type GoogleCloudApigeeV1Environment = z.infer<typeof GoogleCloudApigeeV1EnvironmentSchema>

export const GoogleCloudApigeeV1FlowHookConfigSchema = z.object({
  continueOnError: z
    .boolean()
    .meta({
      description:
        'Flag that specifies whether the flow should abort after an error in the flow hook. Defaults to `true` (continue on error).',
    })
    .exactOptional(),
  name: z
    .string()
    .meta({
      description:
        'Name of the flow hook in the following format: `organizations/{org}/environments/{env}/flowhooks/{point}`. Valid `point` values include: `PreProxyFlowHook`, `PostProxyFlowHook`, `PreTargetFlowHook`, and `PostTargetFlowHook`',
    })
    .exactOptional(),
  sharedFlowName: z
    .string()
    .meta({
      description:
        'Name of the shared flow to invoke in the following format: `organizations/{org}/sharedflows/{sharedflow}`',
    })
    .exactOptional(),
})

export type GoogleCloudApigeeV1FlowHookConfig = z.infer<
  typeof GoogleCloudApigeeV1FlowHookConfigSchema
>

export const GoogleCloudApigeeV1KeystoreConfigSchema = z.object({
  aliases: z
    .array(GoogleCloudApigeeV1AliasRevisionConfigSchema)
    .meta({ description: 'Aliases in the keystore.' })
    .exactOptional(),
  name: z
    .string()
    .meta({
      description:
        'Resource name in the following format: `organizations/{org}/environments/{env}/keystores/{keystore}`',
    })
    .exactOptional(),
})

export type GoogleCloudApigeeV1KeystoreConfig = z.infer<
  typeof GoogleCloudApigeeV1KeystoreConfigSchema
>

export const GoogleCloudApigeeV1ReferenceConfigSchema = z.object({
  name: z
    .string()
    .meta({
      description:
        'Name of the reference in the following format: `organizations/{org}/environments/{env}/references/{reference}`',
    })
    .exactOptional(),
  resourceName: z
    .string()
    .meta({
      description:
        'Name of the referenced resource in the following format: `organizations/{org}/environments/{env}/keystores/{keystore}` Only references to keystore resources are supported.',
    })
    .exactOptional(),
})

export type GoogleCloudApigeeV1ReferenceConfig = z.infer<
  typeof GoogleCloudApigeeV1ReferenceConfigSchema
>

export const GoogleCloudApigeeV1ResourceConfigSchema = z.object({
  location: z.string().meta({ description: 'Location of the resource as a URI.' }).exactOptional(),
  name: z
    .string()
    .meta({
      description:
        'Resource name in the following format: `organizations/{org}/environments/{env}/resourcefiles/{type}/{file}/revisions/{rev}` Only environment-scoped resource files are supported.',
    })
    .exactOptional(),
})

export type GoogleCloudApigeeV1ResourceConfig = z.infer<
  typeof GoogleCloudApigeeV1ResourceConfigSchema
>

export const GoogleCloudApigeeV1KeyAliasReferenceSchema = z.object({
  aliasId: z
    .string()
    .meta({ description: 'Alias ID. Must exist in the keystore referred to by the reference.' })
    .exactOptional(),
  reference: z
    .string()
    .meta({
      description:
        'Reference name in the following format: `organizations/{org}/environments/{env}/references/{reference}`',
    })
    .exactOptional(),
})

export type GoogleCloudApigeeV1KeyAliasReference = z.infer<
  typeof GoogleCloudApigeeV1KeyAliasReferenceSchema
>

export const GoogleCloudApigeeV1TlsInfoConfigSchema = z.object({
  ciphers: z
    .array(z.string())
    .meta({ description: 'List of ciphers that are granted access.' })
    .exactOptional(),
  clientAuthEnabled: z
    .boolean()
    .meta({
      description:
        'Flag that specifies whether client-side authentication is enabled for the target server. Enables two-way TLS.',
    })
    .exactOptional(),
  commonName: GoogleCloudApigeeV1CommonNameConfigSchema.meta({
    description: 'Common name to validate the target server against.',
  }).exactOptional(),
  enabled: z
    .boolean()
    .meta({
      description:
        'Flag that specifies whether one-way TLS is enabled. Set to `true` to enable one-way TLS.',
    })
    .exactOptional(),
  ignoreValidationErrors: z
    .boolean()
    .meta({
      description:
        'Flag that specifies whether to ignore TLS certificate validation errors. Set to `true` to ignore errors.',
    })
    .exactOptional(),
  keyAlias: z
    .string()
    .meta({
      description:
        'Name of the alias used for client-side authentication in the following format: `organizations/{org}/environments/{env}/keystores/{keystore}/aliases/{alias}`',
    })
    .exactOptional(),
  keyAliasReference: GoogleCloudApigeeV1KeyAliasReferenceSchema.meta({
    description: 'Reference name and alias pair to use for client-side authentication.',
  }).exactOptional(),
  protocols: z
    .array(z.string())
    .meta({ description: 'List of TLS protocols that are granted access.' })
    .exactOptional(),
  trustStore: z
    .string()
    .meta({
      description:
        'Name of the keystore or keystore reference containing trusted certificates for the server in the following format: `organizations/{org}/environments/{env}/keystores/{keystore}` or `organizations/{org}/environments/{env}/references/{reference}`',
    })
    .exactOptional(),
})

export type GoogleCloudApigeeV1TlsInfoConfig = z.infer<
  typeof GoogleCloudApigeeV1TlsInfoConfigSchema
>

export const GoogleCloudApigeeV1TargetServerConfigSchema = z.object({
  enabled: z
    .boolean()
    .meta({
      description:
        'Whether the target server is enabled. An empty/omitted value for this field should be interpreted as true.',
    })
    .exactOptional(),
  host: z.string().meta({ description: 'Host name of the target server.' }).exactOptional(),
  name: z
    .string()
    .meta({
      description:
        'Target server revision name in the following format: `organizations/{org}/environments/{env}/targetservers/{targetserver}/revisions/{rev}`',
    })
    .exactOptional(),
  port: z.int32().meta({ description: 'Port number for the target server.' }).exactOptional(),
  protocol: z
    .enum(['PROTOCOL_UNSPECIFIED', 'HTTP', 'GRPC'])
    .meta({ description: 'The protocol used by this target server.' })
    .exactOptional(),
  tlsInfo: GoogleCloudApigeeV1TlsInfoConfigSchema.meta({
    description: 'TLS settings for the target server.',
  }).exactOptional(),
})

export type GoogleCloudApigeeV1TargetServerConfig = z.infer<
  typeof GoogleCloudApigeeV1TargetServerConfigSchema
>

export const GoogleCloudApigeeV1RuntimeTraceSamplingConfigSchema = z
  .object({
    sampler: z
      .enum(['SAMPLER_UNSPECIFIED', 'OFF', 'PROBABILITY'])
      .meta({ description: 'Sampler of distributed tracing. OFF is the default value.' })
      .exactOptional(),
    samplingRate: z
      .float32()
      .meta({
        description:
          'Field sampling rate. This value is only applicable when using the PROBABILITY sampler. The supported values are > 0 and <= 0.5.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'NEXT ID: 3 RuntimeTraceSamplingConfig represents the detail settings of distributed tracing. Only the fields that are defined in the distributed trace configuration can be overridden using the distribute trace configuration override APIs.',
  })

export type GoogleCloudApigeeV1RuntimeTraceSamplingConfig = z.infer<
  typeof GoogleCloudApigeeV1RuntimeTraceSamplingConfigSchema
>

export const GoogleCloudApigeeV1RuntimeTraceConfigOverrideSchema = z
  .object({
    apiProxy: z
      .string()
      .meta({
        description:
          'Name of the API proxy that will have its trace configuration overridden following format: `organizations/{org}/apis/{api}`',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Name of the trace config override in the following format: `organizations/{org}/environment/{env}/traceConfig/overrides/{override}`',
      })
      .exactOptional(),
    revisionCreateTime: z
      .string()
      .meta({ description: 'The timestamp that the revision was created or updated.' })
      .exactOptional(),
    revisionId: z
      .string()
      .meta({
        description:
          'Revision number which can be used by the runtime to detect if the trace config override has changed between two versions.',
      })
      .exactOptional(),
    samplingConfig: GoogleCloudApigeeV1RuntimeTraceSamplingConfigSchema.meta({
      description: 'Trace configuration override for a specific API proxy in an environment.',
    }).exactOptional(),
    uid: z
      .string()
      .meta({
        description:
          'Unique ID for the configuration override. The ID will only change if the override is deleted and recreated. Corresponds to name\'s "override" field.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'NEXT ID: 7 Trace configuration override for a specific API proxy in an environment.',
  })

export type GoogleCloudApigeeV1RuntimeTraceConfigOverride = z.infer<
  typeof GoogleCloudApigeeV1RuntimeTraceConfigOverrideSchema
>

export const GoogleCloudApigeeV1RuntimeTraceConfigSchema = z
  .object({
    endpoint: z.string().meta({ description: 'Endpoint of the exporter.' }).exactOptional(),
    exporter: z
      .enum(['EXPORTER_UNSPECIFIED', 'JAEGER', 'CLOUD_TRACE'])
      .meta({
        description:
          'Exporter that is used to view the distributed trace captured using OpenCensus. An exporter sends traces to any backend that is capable of consuming them. Recorded spans can be exported by registered exporters.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Name of the trace config in the following format: `organizations/{org}/environment/{env}/traceConfig`',
      })
      .exactOptional(),
    overrides: z
      .array(GoogleCloudApigeeV1RuntimeTraceConfigOverrideSchema)
      .meta({ description: 'List of trace configuration overrides for spicific API proxies.' })
      .exactOptional(),
    revisionCreateTime: z
      .string()
      .meta({ description: 'The timestamp that the revision was created or updated.' })
      .exactOptional(),
    revisionId: z
      .string()
      .meta({
        description:
          'Revision number which can be used by the runtime to detect if the trace config has changed between two versions.',
      })
      .exactOptional(),
    samplingConfig: GoogleCloudApigeeV1RuntimeTraceSamplingConfigSchema.meta({
      description: 'Trace configuration for all API proxies in an environment.',
    }).exactOptional(),
  })
  .meta({
    description:
      'NEXT ID: 8 RuntimeTraceConfig defines the configurations for distributed trace in an environment.',
  })

export type GoogleCloudApigeeV1RuntimeTraceConfig = z.infer<
  typeof GoogleCloudApigeeV1RuntimeTraceConfigSchema
>

export const GoogleCloudApigeeV1EnvironmentConfigSchema = z.object({
  arcConfigLocation: z
    .string()
    .meta({
      description:
        'The location for the config blob of API Runtime Control, aka Envoy Adapter, for op-based authentication as a URI, e.g. a Cloud Storage URI. This is only used by Envoy-based gateways.',
    })
    .exactOptional(),
  createTime: z
    .string()
    .meta({ description: 'Time that the environment configuration was created.' })
    .exactOptional(),
  dataCollectors: z
    .array(GoogleCloudApigeeV1DataCollectorConfigSchema)
    .meta({ description: 'List of data collectors used by the deployments in the environment.' })
    .exactOptional(),
  debugMask: GoogleCloudApigeeV1DebugMaskSchema.meta({
    description: 'Debug mask that applies to all deployments in the environment.',
  }).exactOptional(),
  deploymentGroups: z
    .array(GoogleCloudApigeeV1DeploymentGroupConfigSchema)
    .meta({ description: 'List of deployment groups in the environment.' })
    .exactOptional(),
  deployments: z
    .array(GoogleCloudApigeeV1DeploymentConfigSchema)
    .meta({ description: 'List of deployments in the environment.' })
    .exactOptional(),
  envScopedRevisionId: z
    .string()
    .meta({
      description:
        'Revision ID for environment-scoped resources (e.g. target servers, keystores) in this config. This ID will increment any time a resource not scoped to a deployment group changes.',
    })
    .exactOptional(),
  featureFlags: z
    .record(z.string(), z.string())
    .meta({ description: 'Feature flags inherited from the organization and environment.' })
    .exactOptional(),
  flowhooks: z
    .array(GoogleCloudApigeeV1FlowHookConfigSchema)
    .meta({ description: 'List of flow hooks in the environment.' })
    .exactOptional(),
  forwardProxyUri: z
    .string()
    .meta({
      description:
        "The forward proxy's url to be used by the runtime. When set, runtime will send requests to the target via the given forward proxy. This is only used by programmable gateways.",
    })
    .exactOptional(),
  gatewayConfigLocation: z
    .string()
    .meta({
      description:
        'The location for the gateway config blob as a URI, e.g. a Cloud Storage URI. This is only used by Envoy-based gateways.',
    })
    .exactOptional(),
  keystores: z
    .array(GoogleCloudApigeeV1KeystoreConfigSchema)
    .meta({ description: 'List of keystores in the environment.' })
    .exactOptional(),
  name: z
    .string()
    .meta({
      description:
        'Name of the environment configuration in the following format: `organizations/{org}/environments/{env}/configs/{config}`',
    })
    .exactOptional(),
  provider: z
    .string()
    .meta({
      description:
        'Used by the Control plane to add context information to help detect the source of the document during diagnostics and debugging.',
    })
    .exactOptional(),
  pubsubTopic: z
    .string()
    .meta({ description: 'Name of the PubSub topic for the environment.' })
    .exactOptional(),
  resourceReferences: z
    .array(GoogleCloudApigeeV1ReferenceConfigSchema)
    .meta({ description: 'List of resource references in the environment.' })
    .exactOptional(),
  resources: z
    .array(GoogleCloudApigeeV1ResourceConfigSchema)
    .meta({ description: 'List of resource versions in the environment.' })
    .exactOptional(),
  revisionId: z
    .string()
    .meta({
      description:
        'Revision ID of the environment configuration. The higher the value, the more recently the configuration was deployed.',
    })
    .exactOptional(),
  sequenceNumber: z.string().meta({ description: 'DEPRECATED: Use revision_id.' }).exactOptional(),
  targets: z
    .array(GoogleCloudApigeeV1TargetServerConfigSchema)
    .meta({
      description:
        'List of target servers in the environment. Disabled target servers are not displayed.',
    })
    .exactOptional(),
  traceConfig: GoogleCloudApigeeV1RuntimeTraceConfigSchema.meta({
    description:
      'Trace configurations. Contains config for the environment and config overrides for specific API proxies.',
  }).exactOptional(),
  uid: z
    .string()
    .meta({
      description:
        'Unique ID for the environment configuration. The ID will only change if the environment is deleted and recreated.',
    })
    .exactOptional(),
})

export type GoogleCloudApigeeV1EnvironmentConfig = z.infer<
  typeof GoogleCloudApigeeV1EnvironmentConfigSchema
>

export const GoogleCloudApigeeV1EnvironmentGroupSchema = z
  .object({
    createdAt: z
      .string()
      .meta({
        description:
          'Output only. The time at which the environment group was created as milliseconds since epoch.',
        readOnly: true,
      })
      .exactOptional(),
    hostnames: z
      .array(z.string())
      .meta({ description: 'Required. Host names for this environment group.' })
      .exactOptional(),
    lastModifiedAt: z
      .string()
      .meta({
        description:
          'Output only. The time at which the environment group was last updated as milliseconds since epoch.',
        readOnly: true,
      })
      .exactOptional(),
    name: z.string().meta({ description: 'ID of the environment group.' }).exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'CREATING', 'ACTIVE', 'DELETING', 'UPDATING'])
      .meta({
        description:
          'Output only. State of the environment group. Values other than ACTIVE means the resource is not ready to use.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'EnvironmentGroup configuration. An environment group is used to group one or more Apigee environments under a single host name.',
  })

export type GoogleCloudApigeeV1EnvironmentGroup = z.infer<
  typeof GoogleCloudApigeeV1EnvironmentGroupSchema
>

export const GoogleCloudApigeeV1EnvironmentGroupAttachmentSchema = z
  .object({
    createdAt: z
      .string()
      .meta({
        description:
          'Output only. The time at which the environment group attachment was created as milliseconds since epoch.',
        readOnly: true,
      })
      .exactOptional(),
    environment: z
      .string()
      .meta({ description: 'Required. ID of the attached environment.' })
      .exactOptional(),
    environmentGroupId: z
      .string()
      .meta({ description: 'Output only. ID of the environment group.', readOnly: true })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'ID of the environment group attachment.' })
      .exactOptional(),
  })
  .meta({
    description:
      'EnvironmentGroupAttachment is a resource which defines an attachment of an environment to an environment group.',
  })

export type GoogleCloudApigeeV1EnvironmentGroupAttachment = z.infer<
  typeof GoogleCloudApigeeV1EnvironmentGroupAttachmentSchema
>

export const GoogleCloudApigeeV1RoutingRuleSchema = z.object({
  basepath: z
    .string()
    .meta({
      description:
        'URI path prefix used to route to the specified environment. May contain one or more wildcards. For example, path segments consisting of a single `*` character will match any string.',
    })
    .exactOptional(),
  deploymentGroup: z
    .string()
    .meta({
      description:
        'Name of a deployment group in an environment bound to the environment group in the following format: `organizations/{org}/environment/{env}/deploymentGroups/{group}` Only one of environment or deployment_group will be set.',
    })
    .exactOptional(),
  envGroupRevision: z
    .string()
    .meta({
      description:
        'The env group config revision_id when this rule was added or last updated. This value is set when the rule is created and will only update if the the environment_id changes. It is used to determine if the runtime is up to date with respect to this rule. This field is omitted from the IngressConfig unless the GetDeployedIngressConfig API is called with view=FULL.',
    })
    .exactOptional(),
  environment: z
    .string()
    .meta({
      description:
        'Name of an environment bound to the environment group in the following format: `organizations/{org}/environments/{env}`. Only one of environment or deployment_group will be set.',
    })
    .exactOptional(),
  otherTargets: z
    .array(z.string())
    .meta({
      description:
        'Conflicting targets, which will be resource names specifying either deployment groups or environments.',
    })
    .exactOptional(),
  receiver: z
    .string()
    .meta({
      description:
        'The resource name of the proxy revision that is receiving this basepath in the following format: `organizations/{org}/apis/{api}/revisions/{rev}`. This field is omitted from the IngressConfig unless the GetDeployedIngressConfig API is called with view=FULL.',
    })
    .exactOptional(),
  updateTime: z
    .string()
    .meta({
      description:
        'The unix timestamp when this rule was updated. This is updated whenever env_group_revision is updated. This field is omitted from the IngressConfig unless the GetDeployedIngressConfig API is called with view=FULL.',
    })
    .exactOptional(),
})

export type GoogleCloudApigeeV1RoutingRule = z.infer<typeof GoogleCloudApigeeV1RoutingRuleSchema>

export const GoogleCloudApigeeV1EnvironmentGroupConfigSchema = z
  .object({
    endpointChainingRules: z
      .array(GoogleCloudApigeeV1EndpointChainingRuleSchema)
      .meta({ description: 'A list of proxies in each deployment group for proxy chaining calls.' })
      .exactOptional(),
    hostnames: z
      .array(z.string())
      .meta({ description: 'Host names for the environment group.' })
      .exactOptional(),
    location: z
      .string()
      .meta({
        description:
          'When this message appears in the top-level IngressConfig, this field will be populated in lieu of the inlined routing_rules and hostnames fields. Some URL for downloading the full EnvironmentGroupConfig for this group.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Name of the environment group in the following format: `organizations/{org}/envgroups/{envgroup}`.',
      })
      .exactOptional(),
    revisionId: z
      .string()
      .meta({
        description:
          'Revision id that defines the ordering of the EnvironmentGroupConfig resource. The higher the revision, the more recently the configuration was deployed.',
      })
      .exactOptional(),
    routingRules: z
      .array(GoogleCloudApigeeV1RoutingRuleSchema)
      .meta({
        description:
          "Ordered list of routing rules defining how traffic to this environment group's hostnames should be routed to different environments.",
      })
      .exactOptional(),
    uid: z
      .string()
      .meta({
        description:
          'A unique id for the environment group config that will only change if the environment group is deleted and recreated.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'EnvironmentGroupConfig is a revisioned snapshot of an EnvironmentGroup and its associated routing rules.',
  })

export type GoogleCloudApigeeV1EnvironmentGroupConfig = z.infer<
  typeof GoogleCloudApigeeV1EnvironmentGroupConfigSchema
>

export const GoogleCloudApigeeV1ExpireDeveloperSubscriptionRequestSchema = z
  .object({})
  .meta({ description: 'Request for ExpireDeveloperSubscription.' })

export type GoogleCloudApigeeV1ExpireDeveloperSubscriptionRequest = z.infer<
  typeof GoogleCloudApigeeV1ExpireDeveloperSubscriptionRequestSchema
>

export const GoogleCloudApigeeV1ExportSchema = z
  .object({
    created: z
      .string()
      .meta({ description: 'Output only. Time the export job was created.', readOnly: true })
      .exactOptional(),
    datastoreName: z
      .string()
      .meta({
        description: 'Name of the datastore that is the destination of the export job [datastore]',
      })
      .exactOptional(),
    description: z.string().meta({ description: 'Description of the export job.' }).exactOptional(),
    error: z
      .string()
      .meta({ description: 'Output only. Error is set when export fails', readOnly: true })
      .exactOptional(),
    executionTime: z
      .string()
      .meta({
        description:
          'Output only. Execution time for this export job. If the job is still in progress, it will be set to the amount of time that has elapsed since`created`, in seconds. Else, it will set to (`updated` - `created`), in seconds.',
        readOnly: true,
      })
      .exactOptional(),
    name: z.string().meta({ description: 'Display name of the export job.' }).exactOptional(),
    self: z
      .string()
      .meta({
        description:
          'Output only. Self link of the export job. A URI that can be used to retrieve the status of an export job. Example: `/organizations/myorg/environments/myenv/analytics/exports/9cfc0d85-0f30-46d6-ae6f-318d0cb961bd`',
        readOnly: true,
      })
      .exactOptional(),
    state: z
      .string()
      .meta({
        description:
          'Output only. Status of the export job. Valid values include `enqueued`, `running`, `completed`, and `failed`.',
        readOnly: true,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({ description: 'Output only. Time the export job was last updated.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Details of an export job.' })

export type GoogleCloudApigeeV1Export = z.infer<typeof GoogleCloudApigeeV1ExportSchema>

export const GoogleCloudApigeeV1ExportRequestSchema = z
  .object({
    csvDelimiter: z
      .string()
      .meta({
        description:
          'Optional. Delimiter used in the CSV file, if `outputFormat` is set to `csv`. Defaults to the `,` (comma) character. Supported delimiter characters include comma (`,`), pipe (`|`), and tab (`\\t`).',
      })
      .exactOptional(),
    datastoreName: z
      .string()
      .meta({ description: 'Required. Name of the preconfigured datastore.' })
      .exactOptional(),
    dateRange: GoogleCloudApigeeV1DateRangeSchema.meta({
      description: 'Required. Date range of the data to export.',
    }).exactOptional(),
    description: z
      .string()
      .meta({ description: 'Optional. Description of the export job.' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Required. Display name of the export job.' })
      .exactOptional(),
    outputFormat: z
      .string()
      .meta({
        description:
          'Optional. Output format of the export. Valid values include: `csv` or `json`. Defaults to `json`. Note: Configure the delimiter for CSV output using the `csvDelimiter` property.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request body for [CreateExportRequest]' })

export type GoogleCloudApigeeV1ExportRequest = z.infer<
  typeof GoogleCloudApigeeV1ExportRequestSchema
>

export const GoogleCloudApigeeV1FlowHookSchema = z.object({
  continueOnError: z
    .boolean()
    .meta({
      description:
        'Optional. Flag that specifies whether execution should continue if the flow hook throws an exception. Set to `true` to continue execution. Set to `false` to stop execution if the flow hook throws an exception. Defaults to `true`.',
    })
    .exactOptional(),
  description: z.string().meta({ description: 'Description of the flow hook.' }).exactOptional(),
  flowHookPoint: z
    .string()
    .meta({
      description:
        'Output only. Where in the API call flow the flow hook is invoked. Must be one of `PreProxyFlowHook`, `PostProxyFlowHook`, `PreTargetFlowHook`, or `PostTargetFlowHook`.',
      readOnly: true,
    })
    .exactOptional(),
  sharedFlow: z
    .string()
    .meta({
      description: 'Shared flow attached to this flow hook, or empty if there is none attached.',
    })
    .exactOptional(),
})

export type GoogleCloudApigeeV1FlowHook = z.infer<typeof GoogleCloudApigeeV1FlowHookSchema>

export const GoogleCloudApigeeV1GenerateDownloadUrlRequestSchema = z
  .object({})
  .meta({ description: 'Request for GenerateDownloadUrl method.' })

export type GoogleCloudApigeeV1GenerateDownloadUrlRequest = z.infer<
  typeof GoogleCloudApigeeV1GenerateDownloadUrlRequestSchema
>

export const GoogleCloudApigeeV1GenerateDownloadUrlResponseSchema = z
  .object({
    downloadUri: z
      .string()
      .meta({
        description:
          'The Google Cloud Storage signed URL that can be used to download the Archive zip file.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response for GenerateDownloadUrl method.' })

export type GoogleCloudApigeeV1GenerateDownloadUrlResponse = z.infer<
  typeof GoogleCloudApigeeV1GenerateDownloadUrlResponseSchema
>

export const GoogleCloudApigeeV1GenerateUploadUrlRequestSchema = z
  .object({})
  .meta({ description: 'Request for GenerateUploadUrl method.' })

export type GoogleCloudApigeeV1GenerateUploadUrlRequest = z.infer<
  typeof GoogleCloudApigeeV1GenerateUploadUrlRequestSchema
>

export const GoogleCloudApigeeV1GenerateUploadUrlResponseSchema = z
  .object({
    uploadUri: z
      .string()
      .meta({
        description:
          'The Google Cloud Storage signed URL that can be used to upload a new Archive zip file.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response for GenerateUploadUrl method.' })

export type GoogleCloudApigeeV1GenerateUploadUrlResponse = z.infer<
  typeof GoogleCloudApigeeV1GenerateUploadUrlResponseSchema
>

export const GoogleCloudApigeeV1GetAsyncQueryResultUrlResponseURLInfoSchema = z
  .object({
    md5: z.string().meta({ description: 'The MD5 Hash of the JSON data' }).exactOptional(),
    sizeBytes: z
      .string()
      .meta({ description: 'The size of the returned file in bytes' })
      .exactOptional(),
    uri: z
      .string()
      .meta({
        description:
          'The signed URL of the JSON data. Will be of the form `https://storage.googleapis.com/example-bucket/cat.jpeg?X-Goog-Algorithm= GOOG4-RSA-SHA256&X-Goog-Credential=example%40example-project.iam.gserviceaccount .com%2F20181026%2Fus-central1%2Fstorage%2Fgoog4_request&X-Goog-Date=20181026T18 1309Z&X-Goog-Expires=900&X-Goog-SignedHeaders=host&X-Goog-Signature=247a2aa45f16 9edf4d187d54e7cc46e4731b1e6273242c4f4c39a1d2507a0e58706e25e3a85a7dbb891d62afa849 6def8e260c1db863d9ace85ff0a184b894b117fe46d1225c82f2aa19efd52cf21d3e2022b3b868dc c1aca2741951ed5bf3bb25a34f5e9316a2841e8ff4c530b22ceaa1c5ce09c7cbb5732631510c2058 0e61723f5594de3aea497f195456a2ff2bdd0d13bad47289d8611b6f9cfeef0c46c91a455b94e90a 66924f722292d21e24d31dcfb38ce0c0f353ffa5a9756fc2a9f2b40bc2113206a81e324fc4fd6823 a29163fa845c8ae7eca1fcf6e5bb48b3200983c56c5ca81fffb151cca7402beddfc4a76b13344703 2ea7abedc098d2eb14a7`',
      })
      .exactOptional(),
  })
  .meta({ description: 'A Signed URL and the relevant metadata associated with it.' })

export type GoogleCloudApigeeV1GetAsyncQueryResultUrlResponseURLInfo = z.infer<
  typeof GoogleCloudApigeeV1GetAsyncQueryResultUrlResponseURLInfoSchema
>

export const GoogleCloudApigeeV1GetAsyncQueryResultUrlResponseSchema = z
  .object({
    urls: z
      .array(GoogleCloudApigeeV1GetAsyncQueryResultUrlResponseURLInfoSchema)
      .meta({ description: 'The list of Signed URLs generated by the CreateAsyncQuery request' })
      .exactOptional(),
  })
  .meta({ description: 'The response for GetAsyncQueryResultUrl' })

export type GoogleCloudApigeeV1GetAsyncQueryResultUrlResponse = z.infer<
  typeof GoogleCloudApigeeV1GetAsyncQueryResultUrlResponseSchema
>

export const GoogleCloudApigeeV1GetSyncAuthorizationRequestSchema = z
  .object({})
  .meta({ description: 'Request for GetSyncAuthorization.' })

export type GoogleCloudApigeeV1GetSyncAuthorizationRequest = z.infer<
  typeof GoogleCloudApigeeV1GetSyncAuthorizationRequestSchema
>

export const GoogleCloudApigeeV1IngressConfigSchema = z.object({
  environmentGroups: z
    .array(GoogleCloudApigeeV1EnvironmentGroupConfigSchema)
    .meta({ description: 'List of environment groups in the organization.' })
    .exactOptional(),
  name: z
    .string()
    .meta({
      description:
        'Name of the resource in the following format: `organizations/{org}/deployedIngressConfig`.',
    })
    .exactOptional(),
  revisionCreateTime: z
    .string()
    .meta({ description: 'Time at which the IngressConfig revision was created.' })
    .exactOptional(),
  revisionId: z
    .string()
    .meta({
      description:
        'Revision id that defines the ordering on IngressConfig resources. The higher the revision, the more recently the configuration was deployed.',
    })
    .exactOptional(),
  uid: z
    .string()
    .meta({
      description:
        'A unique id for the ingress config that will only change if the organization is deleted and recreated.',
    })
    .exactOptional(),
})

export type GoogleCloudApigeeV1IngressConfig = z.infer<
  typeof GoogleCloudApigeeV1IngressConfigSchema
>

export const GoogleCloudApigeeV1InstanceSchema = z
  .object({
    consumerAcceptList: z
      .array(z.string())
      .meta({
        description:
          'Optional. Customer accept list represents the list of projects (id/number) on customer side that can privately connect to the service attachment. It is an optional field which the customers can provide during the instance creation. By default, the customer project associated with the Apigee organization will be included to the list.',
      })
      .exactOptional(),
    createdAt: z
      .string()
      .meta({
        description: 'Output only. Time the instance was created in milliseconds since epoch.',
        readOnly: true,
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'Optional. Description of the instance.' })
      .exactOptional(),
    diskEncryptionKeyName: z
      .string()
      .meta({
        description:
          'Customer Managed Encryption Key (CMEK) used for disk and volume encryption. Required for Apigee paid subscriptions only. Use the following format: `projects/([^/]+)/locations/([^/]+)/keyRings/([^/]+)/cryptoKeys/([^/]+)`',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'Optional. Display name for the instance.' })
      .exactOptional(),
    host: z
      .string()
      .meta({
        description:
          'Output only. Internal hostname or IP address of the Apigee endpoint used by clients to connect to the service.',
        readOnly: true,
      })
      .exactOptional(),
    ipRange: z
      .string()
      .meta({
        description:
          'Optional. Comma-separated list of CIDR blocks of length 22 and/or 28 used to create the Apigee instance. Providing CIDR ranges is optional. You can provide just /22 or /28 or both (or neither). Ranges you provide should be freely available as part of a larger named range you have allocated to the Service Networking peering. If this parameter is not provided, Apigee automatically requests an available /22 and /28 CIDR block from Service Networking. Use the /22 CIDR block for configuring your firewall needs to allow traffic from Apigee. Input formats: `a.b.c.d/22` or `e.f.g.h/28` or `a.b.c.d/22,e.f.g.h/28`',
      })
      .exactOptional(),
    lastModifiedAt: z
      .string()
      .meta({
        description:
          'Output only. Time the instance was last modified in milliseconds since epoch.',
        readOnly: true,
      })
      .exactOptional(),
    location: z
      .string()
      .meta({ description: 'Required. Compute Engine location where the instance resides.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Required. Resource ID of the instance. Values must match the regular expression `^a-z{0,30}[a-z\\d]$`.',
      })
      .exactOptional(),
    peeringCidrRange: z
      .enum([
        'CIDR_RANGE_UNSPECIFIED',
        'SLASH_16',
        'SLASH_17',
        'SLASH_18',
        'SLASH_19',
        'SLASH_20',
        'SLASH_22',
        'SLASH_23',
      ])
      .meta({
        description:
          'Optional. Size of the CIDR block range that will be reserved by the instance. PAID organizations support `SLASH_16` to `SLASH_20` and defaults to `SLASH_16`. Evaluation organizations support only `SLASH_23`.',
      })
      .exactOptional(),
    port: z
      .string()
      .meta({
        description: 'Output only. Port number of the exposed Apigee endpoint.',
        readOnly: true,
      })
      .exactOptional(),
    runtimeVersion: z
      .string()
      .meta({
        description:
          'Output only. Version of the runtime system running in the instance. The runtime system is the set of components that serve the API Proxy traffic in your Environments.',
        readOnly: true,
      })
      .exactOptional(),
    serviceAttachment: z
      .string()
      .meta({
        description:
          'Output only. Resource name of the service attachment created for the instance in the format: `projects/*/regions/*/serviceAttachments/*` Apigee customers can privately forward traffic to this service attachment using the PSC endpoints.',
        readOnly: true,
      })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'CREATING', 'ACTIVE', 'DELETING', 'UPDATING'])
      .meta({
        description:
          'Output only. State of the instance. Values other than `ACTIVE` means the resource is not ready to use.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Apigee runtime instance.' })

export type GoogleCloudApigeeV1Instance = z.infer<typeof GoogleCloudApigeeV1InstanceSchema>

export const GoogleCloudApigeeV1InstanceAttachmentSchema = z
  .object({
    createdAt: z
      .string()
      .meta({
        description: 'Output only. Time the attachment was created in milliseconds since epoch.',
        readOnly: true,
      })
      .exactOptional(),
    environment: z
      .string()
      .meta({ description: 'ID of the attached environment.' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Output only. ID of the attachment.', readOnly: true })
      .exactOptional(),
  })
  .meta({
    description:
      'InstanceAttachment represents the installation of an environment onto an instance.',
  })

export type GoogleCloudApigeeV1InstanceAttachment = z.infer<
  typeof GoogleCloudApigeeV1InstanceAttachmentSchema
>

export const GoogleCloudApigeeV1KeyValueEntrySchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'Resource URI that can be used to identify the scope of the key value map entries.',
      })
      .exactOptional(),
    value: z
      .string()
      .meta({
        description:
          'Required. Data or payload that is being retrieved and associated with the unique key.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Key value map pair where the value represents the data associated with the corresponding key. **Note**: Supported for Apigee hybrid 1.8.x and higher.',
  })

export type GoogleCloudApigeeV1KeyValueEntry = z.infer<
  typeof GoogleCloudApigeeV1KeyValueEntrySchema
>

export const GoogleCloudApigeeV1KeyValueMapSchema = z
  .object({
    encrypted: z
      .boolean()
      .meta({
        description:
          'Required. Flag that specifies whether entry values will be encrypted. This field is retained for backward compatibility and the value of encrypted will always be `true`. Apigee X and hybrid do not support unencrypted key value maps.',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'Required. ID of the key value map.' }).exactOptional(),
  })
  .meta({ description: 'Collection of key/value string pairs.' })

export type GoogleCloudApigeeV1KeyValueMap = z.infer<typeof GoogleCloudApigeeV1KeyValueMapSchema>

export const GoogleCloudApigeeV1KeystoreSchema = z
  .object({
    aliases: z
      .array(z.string())
      .meta({ description: 'Output only. Aliases in this keystore.', readOnly: true })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Required. Resource ID for this keystore. Values must match the regular expression `[\\w[:space:].-]{1,255}`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Datastore for Certificates and Aliases.' })

export type GoogleCloudApigeeV1Keystore = z.infer<typeof GoogleCloudApigeeV1KeystoreSchema>

export const GoogleCloudApigeeV1ListApiCategoriesResponseSchema = z
  .object({
    data: z
      .array(GoogleCloudApigeeV1ApiCategoryDataSchema)
      .meta({ description: 'Details of categories.' })
      .exactOptional(),
    errorCode: z
      .string()
      .meta({ description: 'ID that can be used to find errors in the log files.' })
      .exactOptional(),
    message: z.string().meta({ description: 'Description of the operation.' }).exactOptional(),
    requestId: z
      .string()
      .meta({ description: 'ID that can be used to find request details in the log files.' })
      .exactOptional(),
    status: z.string().meta({ description: 'Status of the operation.' }).exactOptional(),
  })
  .meta({ description: 'the response for ListApiCategoriesRequest.' })

export type GoogleCloudApigeeV1ListApiCategoriesResponse = z.infer<
  typeof GoogleCloudApigeeV1ListApiCategoriesResponseSchema
>

export const GoogleCloudApigeeV1ListApiProductsResponseSchema = z.object({
  apiProduct: z
    .array(GoogleCloudApigeeV1ApiProductSchema)
    .meta({ description: 'Lists all API product names defined for an organization.' })
    .exactOptional(),
})

export type GoogleCloudApigeeV1ListApiProductsResponse = z.infer<
  typeof GoogleCloudApigeeV1ListApiProductsResponseSchema
>

export const GoogleCloudApigeeV1ListApiProxiesResponseSchema = z
  .object({ proxies: z.array(GoogleCloudApigeeV1ApiProxySchema).exactOptional() })
  .meta({
    description:
      'To change this message, in the same CL add a change log in go/changing-api-proto-breaks-ui',
  })

export type GoogleCloudApigeeV1ListApiProxiesResponse = z.infer<
  typeof GoogleCloudApigeeV1ListApiProxiesResponseSchema
>

export const GoogleCloudApigeeV1ListAppsResponseSchema = z.object({
  app: z.array(GoogleCloudApigeeV1AppSchema).exactOptional(),
})

export type GoogleCloudApigeeV1ListAppsResponse = z.infer<
  typeof GoogleCloudApigeeV1ListAppsResponseSchema
>

export const GoogleCloudApigeeV1ListArchiveDeploymentsResponseSchema = z
  .object({
    archiveDeployments: z
      .array(GoogleCloudApigeeV1ArchiveDeploymentSchema)
      .meta({ description: 'Archive Deployments in the specified environment.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Page token that you can include in a ListArchiveDeployments request to retrieve the next page. If omitted, no subsequent pages exist.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response for ListArchiveDeployments method.' })

export type GoogleCloudApigeeV1ListArchiveDeploymentsResponse = z.infer<
  typeof GoogleCloudApigeeV1ListArchiveDeploymentsResponseSchema
>

export const GoogleCloudApigeeV1ListAsyncQueriesResponseSchema = z
  .object({
    queries: z
      .array(GoogleCloudApigeeV1AsyncQuerySchema)
      .meta({ description: 'The asynchronous queries belong to requested resource name.' })
      .exactOptional(),
  })
  .meta({ description: 'The response for ListAsyncQueries.' })

export type GoogleCloudApigeeV1ListAsyncQueriesResponse = z.infer<
  typeof GoogleCloudApigeeV1ListAsyncQueriesResponseSchema
>

export const GoogleCloudApigeeV1ListCustomReportsResponseSchema = z
  .object({ qualifier: z.array(GoogleCloudApigeeV1CustomReportSchema).exactOptional() })
  .meta({ description: 'This message encapsulates a list of custom report definitions' })

export type GoogleCloudApigeeV1ListCustomReportsResponse = z.infer<
  typeof GoogleCloudApigeeV1ListCustomReportsResponseSchema
>

export const GoogleCloudApigeeV1ListDataCollectorsResponseSchema = z
  .object({
    dataCollectors: z
      .array(GoogleCloudApigeeV1DataCollectorSchema)
      .meta({ description: 'Data collectors in the specified organization.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Page token that you can include in a ListDataCollectors request to retrieve the next page. If omitted, no subsequent pages exist.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response for ListDataCollectors.' })

export type GoogleCloudApigeeV1ListDataCollectorsResponse = z.infer<
  typeof GoogleCloudApigeeV1ListDataCollectorsResponseSchema
>

export const GoogleCloudApigeeV1ListDatastoresResponseSchema = z
  .object({
    datastores: z
      .array(GoogleCloudApigeeV1DatastoreSchema)
      .meta({ description: 'A list of datastores' })
      .exactOptional(),
  })
  .meta({ description: 'The response for ListDatastores' })

export type GoogleCloudApigeeV1ListDatastoresResponse = z.infer<
  typeof GoogleCloudApigeeV1ListDatastoresResponseSchema
>

export const GoogleCloudApigeeV1SessionSchema = z
  .object({
    id: z.string().meta({ description: 'The debug session ID.' }).exactOptional(),
    timestampMs: z
      .string()
      .meta({
        description: 'The first transaction creation timestamp in millisecond, recorded by UAP.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Session carries the debug session id and its creation time.' })

export type GoogleCloudApigeeV1Session = z.infer<typeof GoogleCloudApigeeV1SessionSchema>

export const GoogleCloudApigeeV1ListDebugSessionsResponseSchema = z.object({
  nextPageToken: z
    .string()
    .meta({
      description:
        'Page token that you can include in a ListDebugSessionsRequest to retrieve the next page. If omitted, no subsequent pages exist.',
    })
    .exactOptional(),
  sessions: z
    .array(GoogleCloudApigeeV1SessionSchema)
    .meta({
      description:
        'Session info that includes debug session ID and the first transaction creation timestamp.',
    })
    .exactOptional(),
})

export type GoogleCloudApigeeV1ListDebugSessionsResponse = z.infer<
  typeof GoogleCloudApigeeV1ListDebugSessionsResponseSchema
>

export const GoogleCloudApigeeV1ListDeploymentsResponseSchema = z.object({
  deployments: z
    .array(GoogleCloudApigeeV1DeploymentSchema)
    .meta({ description: 'List of deployments.' })
    .exactOptional(),
})

export type GoogleCloudApigeeV1ListDeploymentsResponse = z.infer<
  typeof GoogleCloudApigeeV1ListDeploymentsResponseSchema
>

export const GoogleCloudApigeeV1ListDeveloperAppsResponseSchema = z.object({
  app: z
    .array(GoogleCloudApigeeV1DeveloperAppSchema)
    .meta({ description: 'List of developer apps and their credentials.' })
    .exactOptional(),
})

export type GoogleCloudApigeeV1ListDeveloperAppsResponse = z.infer<
  typeof GoogleCloudApigeeV1ListDeveloperAppsResponseSchema
>

export const GoogleCloudApigeeV1ListDeveloperSubscriptionsResponseSchema = z
  .object({
    developerSubscriptions: z
      .array(GoogleCloudApigeeV1DeveloperSubscriptionSchema)
      .meta({ description: 'List of all subscriptions.' })
      .exactOptional(),
    nextStartKey: z
      .string()
      .meta({
        description:
          'Value that can be sent as `startKey` to retrieve the next page of content. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response for ListDeveloperSubscriptions.' })

export type GoogleCloudApigeeV1ListDeveloperSubscriptionsResponse = z.infer<
  typeof GoogleCloudApigeeV1ListDeveloperSubscriptionsResponseSchema
>

export const GoogleCloudApigeeV1ListEndpointAttachmentsResponseSchema = z
  .object({
    endpointAttachments: z
      .array(GoogleCloudApigeeV1EndpointAttachmentSchema)
      .meta({ description: 'Endpoint attachments in the specified organization.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Page token that you can include in an `ListEndpointAttachments` request to retrieve the next page. If omitted, no subsequent pages exist.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response for ListEndpointAttachments method.' })

export type GoogleCloudApigeeV1ListEndpointAttachmentsResponse = z.infer<
  typeof GoogleCloudApigeeV1ListEndpointAttachmentsResponseSchema
>

export const GoogleCloudApigeeV1ListEnvironmentGroupAttachmentsResponseSchema = z
  .object({
    environmentGroupAttachments: z
      .array(GoogleCloudApigeeV1EnvironmentGroupAttachmentSchema)
      .meta({ description: 'EnvironmentGroupAttachments for the specified environment group.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Page token that you can include in a ListEnvironmentGroupAttachments request to retrieve the next page. If omitted, no subsequent pages exist.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response for ListEnvironmentGroupAttachments.' })

export type GoogleCloudApigeeV1ListEnvironmentGroupAttachmentsResponse = z.infer<
  typeof GoogleCloudApigeeV1ListEnvironmentGroupAttachmentsResponseSchema
>

export const GoogleCloudApigeeV1ListEnvironmentGroupsResponseSchema = z
  .object({
    environmentGroups: z
      .array(GoogleCloudApigeeV1EnvironmentGroupSchema)
      .meta({ description: 'EnvironmentGroups in the specified organization.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Page token that you can include in a ListEnvironmentGroups request to retrieve the next page. If omitted, no subsequent pages exist.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response for ListEnvironmentGroups.' })

export type GoogleCloudApigeeV1ListEnvironmentGroupsResponse = z.infer<
  typeof GoogleCloudApigeeV1ListEnvironmentGroupsResponseSchema
>

export const GoogleCloudApigeeV1ListEnvironmentResourcesResponseSchema = z
  .object({
    resourceFile: z
      .array(GoogleCloudApigeeV1ResourceFileSchema)
      .meta({ description: 'List of resources files.' })
      .exactOptional(),
  })
  .meta({ description: 'Response for ListEnvironmentResources' })

export type GoogleCloudApigeeV1ListEnvironmentResourcesResponse = z.infer<
  typeof GoogleCloudApigeeV1ListEnvironmentResourcesResponseSchema
>

export const GoogleCloudApigeeV1ListExportsResponseSchema = z
  .object({
    exports: z
      .array(GoogleCloudApigeeV1ExportSchema)
      .meta({ description: 'Details of the export jobs.' })
      .exactOptional(),
  })
  .meta({ description: 'The response for ListExports' })

export type GoogleCloudApigeeV1ListExportsResponse = z.infer<
  typeof GoogleCloudApigeeV1ListExportsResponseSchema
>

export const GoogleCloudApigeeV1ServiceIssuersMappingSchema = z.object({
  emailIds: z
    .array(z.string())
    .meta({ description: 'List of trusted issuer email ids.' })
    .exactOptional(),
  service: z
    .string()
    .meta({ description: 'String indicating the Apigee service name.' })
    .exactOptional(),
})

export type GoogleCloudApigeeV1ServiceIssuersMapping = z.infer<
  typeof GoogleCloudApigeeV1ServiceIssuersMappingSchema
>

export const GoogleCloudApigeeV1ListHybridIssuersResponseSchema = z.object({
  issuers: z
    .array(GoogleCloudApigeeV1ServiceIssuersMappingSchema)
    .meta({ description: 'Lists of hybrid services and its trusted issuer email ids.' })
    .exactOptional(),
})

export type GoogleCloudApigeeV1ListHybridIssuersResponse = z.infer<
  typeof GoogleCloudApigeeV1ListHybridIssuersResponseSchema
>

export const GoogleCloudApigeeV1ListInstanceAttachmentsResponseSchema = z
  .object({
    attachments: z
      .array(GoogleCloudApigeeV1InstanceAttachmentSchema)
      .meta({ description: 'Attachments for the instance.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Page token that you can include in a ListInstanceAttachments request to retrieve the next page of content. If omitted, no subsequent pages exist.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response for ListInstanceAttachments.' })

export type GoogleCloudApigeeV1ListInstanceAttachmentsResponse = z.infer<
  typeof GoogleCloudApigeeV1ListInstanceAttachmentsResponseSchema
>

export const GoogleCloudApigeeV1ListInstancesResponseSchema = z
  .object({
    instances: z
      .array(GoogleCloudApigeeV1InstanceSchema)
      .meta({ description: 'Instances in the specified organization.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Page token that you can include in a ListInstance request to retrieve the next page of content. If omitted, no subsequent pages exist.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response for ListInstances.' })

export type GoogleCloudApigeeV1ListInstancesResponse = z.infer<
  typeof GoogleCloudApigeeV1ListInstancesResponseSchema
>

export const GoogleCloudApigeeV1ListKeyValueEntriesResponseSchema = z
  .object({
    keyValueEntries: z
      .array(GoogleCloudApigeeV1KeyValueEntrySchema)
      .meta({ description: 'One or more key value map keys and values.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token that can be sent as `next_page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The request structure for listing key value map keys and its corresponding values.',
  })

export type GoogleCloudApigeeV1ListKeyValueEntriesResponse = z.infer<
  typeof GoogleCloudApigeeV1ListKeyValueEntriesResponseSchema
>

export const GoogleCloudApigeeV1NatAddressSchema = z
  .object({
    ipAddress: z
      .string()
      .meta({ description: 'Output only. The static IPV4 address.', readOnly: true })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Required. Resource ID of the NAT address.' })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'CREATING', 'RESERVED', 'ACTIVE', 'DELETING'])
      .meta({ description: 'Output only. State of the nat address.', readOnly: true })
      .exactOptional(),
  })
  .meta({
    description:
      'Apigee NAT(network address translation) address. A NAT address is a static external IP address used for Internet egress traffic.',
  })

export type GoogleCloudApigeeV1NatAddress = z.infer<typeof GoogleCloudApigeeV1NatAddressSchema>

export const GoogleCloudApigeeV1ListNatAddressesResponseSchema = z
  .object({
    natAddresses: z
      .array(GoogleCloudApigeeV1NatAddressSchema)
      .meta({ description: 'List of NAT Addresses for the instance.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Page token that you can include in a ListNatAddresses request to retrieve the next page of content. If omitted, no subsequent pages exist.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response for ListNatAddresses.' })

export type GoogleCloudApigeeV1ListNatAddressesResponse = z.infer<
  typeof GoogleCloudApigeeV1ListNatAddressesResponseSchema
>

export const GoogleCloudApigeeV1ListOfDevelopersResponseSchema = z.object({
  developer: z
    .array(GoogleCloudApigeeV1DeveloperSchema)
    .meta({ description: 'List of developers.' })
    .exactOptional(),
})

export type GoogleCloudApigeeV1ListOfDevelopersResponse = z.infer<
  typeof GoogleCloudApigeeV1ListOfDevelopersResponseSchema
>

export const GoogleCloudApigeeV1OrganizationProjectMappingSchema = z.object({
  location: z
    .string()
    .meta({
      description:
        'Output only. The Google Cloud region where control plane data is located. For more information, see https://cloud.google.com/about/locations/.',
      readOnly: true,
    })
    .exactOptional(),
  organization: z
    .string()
    .meta({ description: 'Name of the Apigee organization.' })
    .exactOptional(),
  projectId: z
    .string()
    .meta({ description: 'Google Cloud project associated with the Apigee organization' })
    .exactOptional(),
  projectIds: z
    .array(z.string())
    .meta({
      description:
        'DEPRECATED: Use `project_id`. An Apigee Organization is mapped to a single project.',
    })
    .exactOptional(),
})

export type GoogleCloudApigeeV1OrganizationProjectMapping = z.infer<
  typeof GoogleCloudApigeeV1OrganizationProjectMappingSchema
>

export const GoogleCloudApigeeV1ListOrganizationsResponseSchema = z.object({
  organizations: z
    .array(GoogleCloudApigeeV1OrganizationProjectMappingSchema)
    .meta({ description: 'List of Apigee organizations and associated Google Cloud projects.' })
    .exactOptional(),
})

export type GoogleCloudApigeeV1ListOrganizationsResponse = z.infer<
  typeof GoogleCloudApigeeV1ListOrganizationsResponseSchema
>

export const GoogleCloudApigeeV1RateRangeSchema = z
  .object({
    end: z
      .string()
      .meta({
        description: 'Ending value of the range. Set to 0 or `null` for the last range of values.',
      })
      .exactOptional(),
    fee: GoogleTypeMoneySchema.meta({
      description: 'Fee to charge when total number of API calls falls within this range.',
    }).exactOptional(),
    start: z
      .string()
      .meta({
        description:
          'Starting value of the range. Set to 0 or `null` for the initial range of values.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'API call volume range and the fees charged when the total number of API calls is within the range.',
  })

export type GoogleCloudApigeeV1RateRange = z.infer<typeof GoogleCloudApigeeV1RateRangeSchema>

export const GoogleCloudApigeeV1RevenueShareRangeSchema = z
  .object({
    end: z
      .string()
      .meta({
        description: 'Ending value of the range. Set to 0 or `null` for the last range of values.',
      })
      .exactOptional(),
    sharePercentage: z
      .number()
      .meta({
        description:
          'Percentage of the revenue to be shared with the developer. For example, to share 21 percent of the total revenue with the developer, set this value to 21. Specify a decimal number with a maximum of two digits following the decimal point.',
      })
      .exactOptional(),
    start: z
      .string()
      .meta({
        description:
          'Starting value of the range. Set to 0 or `null` for the initial range of values.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'API call volume range and the percentage of revenue to share with the developer when the total number of API calls is within the range.',
  })

export type GoogleCloudApigeeV1RevenueShareRange = z.infer<
  typeof GoogleCloudApigeeV1RevenueShareRangeSchema
>

export const GoogleCloudApigeeV1RatePlanSchema = z
  .object({
    apiproduct: z
      .string()
      .meta({ description: 'Name of the API product that the rate plan is associated with.' })
      .exactOptional(),
    billingPeriod: z
      .enum(['BILLING_PERIOD_UNSPECIFIED', 'WEEKLY', 'MONTHLY'])
      .meta({ description: 'Frequency at which the customer will be billed.' })
      .exactOptional(),
    consumptionPricingRates: z
      .array(GoogleCloudApigeeV1RateRangeSchema)
      .meta({
        description:
          'API call volume ranges and the fees charged when the total number of API calls is within a given range. The method used to calculate the final fee depends on the selected pricing model. For example, if the pricing model is `STAIRSTEP` and the ranges are defined as follows: ``` { "start": 1, "end": 100, "fee": 75 }, { "start": 101, "end": 200, "fee": 100 }, } ``` Then the following fees would be charged based on the total number of API calls (assuming the currency selected is `USD`): * 1 call costs $75 * 50 calls cost $75 * 150 calls cost $100 The number of API calls cannot exceed 200.',
      })
      .exactOptional(),
    consumptionPricingType: z
      .enum([
        'CONSUMPTION_PRICING_TYPE_UNSPECIFIED',
        'FIXED_PER_UNIT',
        'BANDED',
        'TIERED',
        'STAIRSTEP',
      ])
      .meta({ description: 'Pricing model used for consumption-based charges.' })
      .exactOptional(),
    createdAt: z
      .string()
      .meta({
        description:
          'Output only. Time that the rate plan was created in milliseconds since epoch.',
        readOnly: true,
      })
      .exactOptional(),
    currencyCode: z
      .string()
      .meta({
        description:
          'Currency to be used for billing. Consists of a three-letter code as defined by the [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) standard.',
      })
      .exactOptional(),
    description: z.string().meta({ description: 'Description of the rate plan.' }).exactOptional(),
    displayName: z.string().meta({ description: 'Display name of the rate plan.' }).exactOptional(),
    endTime: z
      .string()
      .meta({
        description:
          'Time when the rate plan will expire in milliseconds since epoch. Set to 0 or `null` to indicate that the rate plan should never expire.',
      })
      .exactOptional(),
    fixedFeeFrequency: z
      .int32()
      .meta({ description: 'Frequency at which the fixed fee is charged.' })
      .exactOptional(),
    fixedRecurringFee: GoogleTypeMoneySchema.meta({
      description:
        'Fixed amount that is charged at a defined interval and billed in advance of use of the API product. The fee will be prorated for the first billing period.',
    }).exactOptional(),
    lastModifiedAt: z
      .string()
      .meta({
        description:
          'Output only. Time the rate plan was last modified in milliseconds since epoch.',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Output only. Name of the rate plan.', readOnly: true })
      .exactOptional(),
    paymentFundingModel: z
      .enum(['PAYMENT_FUNDING_MODEL_UNSPECIFIED', 'PREPAID', 'POSTPAID'])
      .meta({
        description:
          'DEPRECATED: This field is no longer supported and will eventually be removed when Apigee Hybrid 1.5/1.6 is no longer supported. Instead, use the `billingType` field inside `DeveloperMonetizationConfig` resource. Flag that specifies the billing account type, prepaid or postpaid.',
      })
      .exactOptional(),
    revenueShareRates: z
      .array(GoogleCloudApigeeV1RevenueShareRangeSchema)
      .meta({ description: 'Details of the revenue sharing model.' })
      .exactOptional(),
    revenueShareType: z
      .enum(['REVENUE_SHARE_TYPE_UNSPECIFIED', 'FIXED', 'VOLUME_BANDED'])
      .meta({ description: 'Method used to calculate the revenue that is shared with developers.' })
      .exactOptional(),
    setupFee: GoogleTypeMoneySchema.meta({
      description: 'Initial, one-time fee paid when purchasing the API product.',
    }).exactOptional(),
    startTime: z
      .string()
      .meta({ description: 'Time when the rate plan becomes active in milliseconds since epoch.' })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'DRAFT', 'PUBLISHED'])
      .meta({ description: 'Current state of the rate plan (draft or published).' })
      .exactOptional(),
  })
  .meta({ description: 'Rate plan details.' })

export type GoogleCloudApigeeV1RatePlan = z.infer<typeof GoogleCloudApigeeV1RatePlanSchema>

export const GoogleCloudApigeeV1ListRatePlansResponseSchema = z
  .object({
    nextStartKey: z
      .string()
      .meta({
        description:
          'Value that can be sent as `startKey` to retrieve the next page of content. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
    ratePlans: z
      .array(GoogleCloudApigeeV1RatePlanSchema)
      .meta({ description: 'List of rate plans in an organization.' })
      .exactOptional(),
  })
  .meta({ description: 'Response for ListRatePlans.' })

export type GoogleCloudApigeeV1ListRatePlansResponse = z.infer<
  typeof GoogleCloudApigeeV1ListRatePlansResponseSchema
>

export const GoogleCloudApigeeV1SecurityIncidentSchema = z
  .object({
    detectionTypes: z
      .array(z.string())
      .meta({
        description:
          'Output only. Detection types which are part of the incident. Examples: Flooder, OAuth Abuser, Static Content Scraper, Anomaly Detection.',
        readOnly: true,
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'Display name of the security incident.' })
      .exactOptional(),
    firstDetectedTime: z
      .string()
      .meta({
        description:
          'Output only. The time when events associated with the incident were first detected.',
        readOnly: true,
      })
      .exactOptional(),
    lastDetectedTime: z
      .string()
      .meta({
        description:
          'Output only. The time when events associated with the incident were last detected.',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Immutable. Name of the security incident resource. Format: organizations/{org}/environments/{environment}/securityIncidents/{incident} Example: organizations/apigee-org/environments/dev/securityIncidents/1234-5678-9101-1111',
      })
      .exactOptional(),
    riskLevel: z
      .enum(['RISK_LEVEL_UNSPECIFIED', 'LOW', 'MODERATE', 'SEVERE'])
      .meta({ description: 'Output only. Risk level of the incident.', readOnly: true })
      .exactOptional(),
    trafficCount: z
      .string()
      .meta({ description: 'Total traffic detected as part of the incident.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents an SecurityIncident resource.' })

export type GoogleCloudApigeeV1SecurityIncident = z.infer<
  typeof GoogleCloudApigeeV1SecurityIncidentSchema
>

export const GoogleCloudApigeeV1ListSecurityIncidentsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token that can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
    securityIncidents: z
      .array(GoogleCloudApigeeV1SecurityIncidentSchema)
      .meta({ description: 'List of security incidents in the organization' })
      .exactOptional(),
  })
  .meta({ description: 'Response for ListSecurityIncidents.' })

export type GoogleCloudApigeeV1ListSecurityIncidentsResponse = z.infer<
  typeof GoogleCloudApigeeV1ListSecurityIncidentsResponseSchema
>

export const GoogleCloudApigeeV1SecurityProfileEnvironmentSchema = z
  .object({
    attachTime: z
      .string()
      .meta({
        description: 'Output only. Time at which environment was attached to the security profile.',
        readOnly: true,
      })
      .exactOptional(),
    environment: z
      .string()
      .meta({ description: 'Output only. Name of the environment.', readOnly: true })
      .exactOptional(),
  })
  .meta({
    description:
      'Environment information of attached environments. Scoring an environment is enabled only if it is attached to a security profile.',
  })

export type GoogleCloudApigeeV1SecurityProfileEnvironment = z.infer<
  typeof GoogleCloudApigeeV1SecurityProfileEnvironmentSchema
>

export const GoogleCloudApigeeV1SecurityProfileScoringConfigSchema = z
  .object({
    description: z.string().meta({ description: 'Description of the config.' }).exactOptional(),
    scorePath: z
      .string()
      .meta({ description: 'Path of the component config used for scoring.' })
      .exactOptional(),
    title: z.string().meta({ description: 'Title of the config.' }).exactOptional(),
  })
  .meta({ description: 'Security configurations to manage scoring.' })

export type GoogleCloudApigeeV1SecurityProfileScoringConfig = z.infer<
  typeof GoogleCloudApigeeV1SecurityProfileScoringConfigSchema
>

export const GoogleCloudApigeeV1SecurityProfileSchema = z
  .object({
    displayName: z
      .string()
      .meta({ description: 'Display name of the security profile.' })
      .exactOptional(),
    environments: z
      .array(GoogleCloudApigeeV1SecurityProfileEnvironmentSchema)
      .meta({ description: 'List of environments attached to security profile.' })
      .exactOptional(),
    maxScore: z
      .int32()
      .meta({
        description: 'Output only. Maximum security score that can be generated by this profile.',
        readOnly: true,
      })
      .exactOptional(),
    minScore: z
      .int32()
      .meta({
        description: 'Output only. Minimum security score that can be generated by this profile.',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Immutable. Name of the security profile resource. Format: organizations/{org}/securityProfiles/{profile}',
      })
      .exactOptional(),
    revisionCreateTime: z
      .string()
      .meta({ description: 'Output only. The time when revision was created.', readOnly: true })
      .exactOptional(),
    revisionId: z
      .string()
      .meta({ description: 'Output only. Revision ID of the security profile.', readOnly: true })
      .exactOptional(),
    revisionPublishTime: z
      .string()
      .meta({
        description:
          'Output only. The time when revision was published. Once published, the security profile revision cannot be updated further and can be attached to environments.',
        readOnly: true,
      })
      .exactOptional(),
    revisionUpdateTime: z
      .string()
      .meta({ description: 'Output only. The time when revision was updated.', readOnly: true })
      .exactOptional(),
    scoringConfigs: z
      .array(GoogleCloudApigeeV1SecurityProfileScoringConfigSchema)
      .meta({ description: 'List of profile scoring configs in this revision.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents a SecurityProfile resource.' })

export type GoogleCloudApigeeV1SecurityProfile = z.infer<
  typeof GoogleCloudApigeeV1SecurityProfileSchema
>

export const GoogleCloudApigeeV1ListSecurityProfileRevisionsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token that can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
    securityProfiles: z
      .array(GoogleCloudApigeeV1SecurityProfileSchema)
      .meta({
        description:
          'List of security profile revisions. The revisions may be attached or unattached to any environment.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response for ListSecurityProfileRevisions.' })

export type GoogleCloudApigeeV1ListSecurityProfileRevisionsResponse = z.infer<
  typeof GoogleCloudApigeeV1ListSecurityProfileRevisionsResponseSchema
>

export const GoogleCloudApigeeV1ListSecurityProfilesResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token that can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
    securityProfiles: z
      .array(GoogleCloudApigeeV1SecurityProfileSchema)
      .meta({
        description:
          'List of security profiles in the organization. The profiles may be attached or unattached to any environment. This will return latest revision of each profile.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response for ListSecurityProfiles.' })

export type GoogleCloudApigeeV1ListSecurityProfilesResponse = z.infer<
  typeof GoogleCloudApigeeV1ListSecurityProfilesResponseSchema
>

export const GoogleCloudApigeeV1SecurityReportMetadataSchema = z
  .object({
    dimensions: z
      .array(z.string())
      .meta({ description: 'Dimensions of the SecurityReport.' })
      .exactOptional(),
    endTimestamp: z
      .string()
      .meta({ description: 'End timestamp of the query range.' })
      .exactOptional(),
    metrics: z
      .array(z.string())
      .meta({
        description:
          'Metrics of the SecurityReport. Example: ["name:bot_count,func:sum,alias:sum_bot_count"]',
      })
      .exactOptional(),
    mimeType: z.string().meta({ description: 'MIME type / Output format.' }).exactOptional(),
    startTimestamp: z
      .string()
      .meta({ description: 'Start timestamp of the query range.' })
      .exactOptional(),
    timeUnit: z
      .string()
      .meta({ description: 'Query GroupBy time unit. Example: "seconds", "minute", "hour"' })
      .exactOptional(),
  })
  .meta({ description: 'Metadata for the security report.' })

export type GoogleCloudApigeeV1SecurityReportMetadata = z.infer<
  typeof GoogleCloudApigeeV1SecurityReportMetadataSchema
>

export const GoogleCloudApigeeV1SecurityReportResultMetadataSchema = z
  .object({
    expires: z
      .string()
      .meta({
        description:
          'Output only. Expire_time is set to 7 days after report creation. Query result will be unaccessable after this time. Example: "2021-05-04T13:38:52-07:00"',
        readOnly: true,
      })
      .exactOptional(),
    self: z
      .string()
      .meta({
        description:
          'Self link of the query results. Example: `/organizations/myorg/environments/myenv/securityReports/9cfc0d85-0f30-46d6-ae6f-318d0cb961bd/result` or following format if query is running at host level: `/organizations/myorg/hostSecurityReports/9cfc0d85-0f30-46d6-ae6f-318d0cb961bd/result`',
      })
      .exactOptional(),
  })
  .meta({ description: 'Contains informations about the security report results.' })

export type GoogleCloudApigeeV1SecurityReportResultMetadata = z.infer<
  typeof GoogleCloudApigeeV1SecurityReportResultMetadataSchema
>

export const GoogleCloudApigeeV1SecurityReportSchema = z
  .object({
    created: z.string().meta({ description: 'Creation time of the query.' }).exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'Display Name specified by the user.' })
      .exactOptional(),
    envgroupHostname: z
      .string()
      .meta({ description: 'Hostname is available only when query is executed at host level.' })
      .exactOptional(),
    error: z.string().meta({ description: 'Error is set when query fails.' }).exactOptional(),
    executionTime: z
      .string()
      .meta({ description: 'ExecutionTime is available only after the query is completed.' })
      .exactOptional(),
    queryParams: GoogleCloudApigeeV1SecurityReportMetadataSchema.meta({
      description: 'Contains information like metrics, dimenstions etc of the Security Report.',
    }).exactOptional(),
    reportDefinitionId: z.string().meta({ description: 'Report Definition ID.' }).exactOptional(),
    result: GoogleCloudApigeeV1SecurityReportResultMetadataSchema.meta({
      description: 'Result is available only after the query is completed.',
    }).exactOptional(),
    resultFileSize: z
      .string()
      .meta({ description: 'ResultFileSize is available only after the query is completed.' })
      .exactOptional(),
    resultRows: z
      .string()
      .meta({ description: 'ResultRows is available only after the query is completed.' })
      .exactOptional(),
    self: z
      .string()
      .meta({
        description:
          'Self link of the query. Example: `/organizations/myorg/environments/myenv/securityReports/9cfc0d85-0f30-46d6-ae6f-318d0cb961bd` or following format if query is running at host level: `/organizations/myorg/hostSecurityReports/9cfc0d85-0f30-46d6-ae6f-318d0cb961bd`',
      })
      .exactOptional(),
    state: z
      .string()
      .meta({
        description:
          'Query state could be "enqueued", "running", "completed", "expired" and "failed".',
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({ description: 'Output only. Last updated timestamp for the query.', readOnly: true })
      .exactOptional(),
  })
  .meta({
    description: 'SecurityReport saves all the information about the created security report.',
  })

export type GoogleCloudApigeeV1SecurityReport = z.infer<
  typeof GoogleCloudApigeeV1SecurityReportSchema
>

export const GoogleCloudApigeeV1ListSecurityReportsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'If the number of security reports exceeded the page size requested, the token can be used to fetch the next page in a subsequent call. If the response is the last page and there are no more reports to return this field is left empty.',
      })
      .exactOptional(),
    securityReports: z
      .array(GoogleCloudApigeeV1SecurityReportSchema)
      .meta({ description: 'The security reports belong to requested resource name.' })
      .exactOptional(),
  })
  .meta({ description: 'The response for SecurityReports.' })

export type GoogleCloudApigeeV1ListSecurityReportsResponse = z.infer<
  typeof GoogleCloudApigeeV1ListSecurityReportsResponseSchema
>

export const GoogleCloudApigeeV1SharedFlowSchema = z
  .object({
    latestRevisionId: z
      .string()
      .meta({ description: 'The id of the most recently created revision for this shared flow.' })
      .exactOptional(),
    metaData: GoogleCloudApigeeV1EntityMetadataSchema.meta({
      description: 'Metadata describing the shared flow.',
    }).exactOptional(),
    name: z.string().meta({ description: 'The ID of the shared flow.' }).exactOptional(),
    revision: z
      .array(z.string())
      .meta({ description: 'A list of revisions of this shared flow.' })
      .exactOptional(),
  })
  .meta({ description: 'The metadata describing a shared flow' })

export type GoogleCloudApigeeV1SharedFlow = z.infer<typeof GoogleCloudApigeeV1SharedFlowSchema>

export const GoogleCloudApigeeV1ListSharedFlowsResponseSchema = z
  .object({ sharedFlows: z.array(GoogleCloudApigeeV1SharedFlowSchema).exactOptional() })
  .meta({
    description:
      'To change this message, in the same CL add a change log in go/changing-api-proto-breaks-ui',
  })

export type GoogleCloudApigeeV1ListSharedFlowsResponse = z.infer<
  typeof GoogleCloudApigeeV1ListSharedFlowsResponseSchema
>

export const GoogleCloudApigeeV1TraceSamplingConfigSchema = z
  .object({
    sampler: z
      .enum(['SAMPLER_UNSPECIFIED', 'OFF', 'PROBABILITY'])
      .meta({ description: 'Sampler of distributed tracing. OFF is the default value.' })
      .exactOptional(),
    samplingRate: z
      .float32()
      .meta({
        description:
          'Field sampling rate. This value is only applicable when using the PROBABILITY sampler. The supported values are > 0 and <= 0.5.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'TraceSamplingConfig represents the detail settings of distributed tracing. Only the fields that are defined in the distributed trace configuration can be overridden using the distribute trace configuration override APIs.',
  })

export type GoogleCloudApigeeV1TraceSamplingConfig = z.infer<
  typeof GoogleCloudApigeeV1TraceSamplingConfigSchema
>

export const GoogleCloudApigeeV1TraceConfigOverrideSchema = z
  .object({
    apiProxy: z
      .string()
      .meta({
        description: 'ID of the API proxy that will have its trace configuration overridden.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'ID of the trace configuration override specified as a system-generated UUID.',
      })
      .exactOptional(),
    samplingConfig: GoogleCloudApigeeV1TraceSamplingConfigSchema.meta({
      description: 'Trace configuration to override.',
    }).exactOptional(),
  })
  .meta({ description: 'A representation of a configuration override.' })

export type GoogleCloudApigeeV1TraceConfigOverride = z.infer<
  typeof GoogleCloudApigeeV1TraceConfigOverrideSchema
>

export const GoogleCloudApigeeV1ListTraceConfigOverridesResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token value that can be passed as `page_token` to retrieve the next page of content.',
      })
      .exactOptional(),
    traceConfigOverrides: z
      .array(GoogleCloudApigeeV1TraceConfigOverrideSchema)
      .meta({ description: 'List all trace configuration overrides in an environment.' })
      .exactOptional(),
  })
  .meta({ description: 'Response for ListTraceConfigOverrides.' })

export type GoogleCloudApigeeV1ListTraceConfigOverridesResponse = z.infer<
  typeof GoogleCloudApigeeV1ListTraceConfigOverridesResponseSchema
>

export const GoogleCloudApigeeV1MetadataSchema = z
  .object({
    errors: z
      .array(z.string())
      .meta({ description: 'List of error messages as strings.' })
      .exactOptional(),
    notices: z
      .array(z.string())
      .meta({
        description:
          'List of additional information such as data source, if result was truncated. For example: ``` "notices": [ "Source:Postgres", "PG Host:uappg0rw.e2e.apigeeks.net", "query served by:4b64601e-40de-4eb1-bfb9-eeee7ac929ed", "Table used: edge.api.uapgroup2.agg_api" ]```',
      })
      .exactOptional(),
  })
  .meta({ description: 'Encapsulates additional information about query execution.' })

export type GoogleCloudApigeeV1Metadata = z.infer<typeof GoogleCloudApigeeV1MetadataSchema>

export const GoogleCloudApigeeV1MetricAggregationSchema = z
  .object({
    aggregation: z
      .enum(['AGGREGATION_FUNCTION_UNSPECIFIED', 'AVG', 'SUM', 'MIN', 'MAX', 'COUNT_DISTINCT'])
      .meta({ description: 'Aggregation function associated with the metric.' })
      .exactOptional(),
    name: z.string().meta({ description: 'Name of the metric' }).exactOptional(),
    order: z
      .enum(['ORDER_UNSPECIFIED', 'ASCENDING', 'DESCENDING'])
      .meta({
        description:
          'Ordering for this aggregation in the result. For time series this is ignored since the ordering of points depends only on the timestamp, not the values.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The optionally aggregated metric to query with its ordering.' })

export type GoogleCloudApigeeV1MetricAggregation = z.infer<
  typeof GoogleCloudApigeeV1MetricAggregationSchema
>

export const GoogleCloudApigeeV1OperationMetadataProgressSchema = z
  .object({
    description: z
      .string()
      .meta({ description: "Description of the operation's progress." })
      .exactOptional(),
    details: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({ description: 'The additional details of the progress.' })
      .exactOptional(),
    percentDone: z
      .int32()
      .meta({ description: 'The percentage of the operation progress.' })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'NOT_STARTED', 'IN_PROGRESS', 'FINISHED'])
      .meta({ description: 'State of the operation.' })
      .exactOptional(),
  })
  .meta({ description: 'Information about operation progress.' })

export type GoogleCloudApigeeV1OperationMetadataProgress = z.infer<
  typeof GoogleCloudApigeeV1OperationMetadataProgressSchema
>

export const GoogleCloudApigeeV1OperationMetadataSchema = z
  .object({
    operationType: z
      .enum(['OPERATION_TYPE_UNSPECIFIED', 'INSERT', 'DELETE', 'UPDATE'])
      .exactOptional(),
    progress: GoogleCloudApigeeV1OperationMetadataProgressSchema.meta({
      description: 'Progress of the operation.',
    }).exactOptional(),
    state: z.enum(['STATE_UNSPECIFIED', 'NOT_STARTED', 'IN_PROGRESS', 'FINISHED']).exactOptional(),
    targetResourceName: z
      .string()
      .meta({ description: 'Name of the resource for which the operation is operating on.' })
      .exactOptional(),
    warnings: z
      .array(z.string())
      .meta({ description: 'Warnings encountered while executing the operation.' })
      .exactOptional(),
  })
  .meta({ description: 'Metadata describing an Operation.' })

export type GoogleCloudApigeeV1OperationMetadata = z.infer<
  typeof GoogleCloudApigeeV1OperationMetadataSchema
>

export const GoogleCloudApigeeV1OptimizedStatsNodeSchema = z
  .object({ data: z.array(z.any()).exactOptional() })
  .meta({
    description:
      'Encapsulates a data node as represented below: ``` { "identifier": { "names": [ "apiproxy" ], "values": [ "sirjee" ] }, "metric": [ { "env": "prod", "name": "sum(message_count)", "values": [ 36.0 ] } ] }``` or ``` { "env": "prod", "name": "sum(message_count)", "values": [ 36.0 ] }``` Depending on whether a dimension is present in the query or not the data node type can be a simple metric value or dimension identifier with list of metrics.',
  })

export type GoogleCloudApigeeV1OptimizedStatsNode = z.infer<
  typeof GoogleCloudApigeeV1OptimizedStatsNodeSchema
>

export const GoogleCloudApigeeV1OptimizedStatsResponseSchema = z
  .object({
    TimeUnit: z
      .array(z.string())
      .meta({
        description: 'List of time unit values. Time unit refers to an epoch timestamp value.',
      })
      .exactOptional(),
    metaData: GoogleCloudApigeeV1MetadataSchema.meta({
      description: 'Metadata information about the query executed.',
    }).exactOptional(),
    resultTruncated: z
      .boolean()
      .meta({
        description:
          'Boolean flag that indicates whether the results were truncated based on the limit parameter.',
      })
      .exactOptional(),
    stats: GoogleCloudApigeeV1OptimizedStatsNodeSchema.meta({
      description: '`stats` results.',
    }).exactOptional(),
  })
  .meta({ description: 'Encapsulates a response format for JavaScript Optimized Scenario.' })

export type GoogleCloudApigeeV1OptimizedStatsResponse = z.infer<
  typeof GoogleCloudApigeeV1OptimizedStatsResponseSchema
>

export const GoogleCloudApigeeV1OptimizedStatsSchema = z.object({
  Response: GoogleCloudApigeeV1OptimizedStatsResponseSchema.meta({
    description:
      'Wraps the `stats` response for JavaScript Optimized Scenario with a response key. For example: ```{ "Response": { "TimeUnit": [], "metaData": { "errors": [], "notices": [ "Source:Postgres", "Table used: edge.api.aaxgroup001.agg_api", "PG Host:ruappg08-ro.production.apigeeks.net", "query served by:80c4ebca-6a10-4a2e-8faf-c60c1ee306ca" ] }, "resultTruncated": false, "stats": { "data": [ { "identifier": { "names": [ "apiproxy" ], "values": [ "sirjee" ] }, "metric": [ { "env": "prod", "name": "sum(message_count)", "values": [ 36.0 ] }, { "env": "prod", "name": "sum(is_error)", "values": [ 36.0 ] } ] } ] } } }```',
  }).exactOptional(),
})

export type GoogleCloudApigeeV1OptimizedStats = z.infer<
  typeof GoogleCloudApigeeV1OptimizedStatsSchema
>

export const GoogleCloudApigeeV1OrganizationSchema = z.object({
  addonsConfig: GoogleCloudApigeeV1AddonsConfigSchema.meta({
    description: 'Addon configurations of the Apigee organization.',
  }).exactOptional(),
  analyticsRegion: z
    .string()
    .meta({
      description:
        'Required. DEPRECATED: This field will be deprecated once Apigee supports DRZ. Primary Google Cloud region for analytics data storage. For valid values, see [Create an Apigee organization](https://cloud.google.com/apigee/docs/api-platform/get-started/create-org).',
    })
    .exactOptional(),
  apiConsumerDataEncryptionKeyName: z
    .string()
    .meta({
      description:
        'Cloud KMS key name used for encrypting API consumer data. Required for US/EU regions when [BillingType](#BillingType) is `SUBSCRIPTION`. When [BillingType](#BillingType) is `EVALUATION` or the region is not US/EU, a Google-Managed encryption key will be used. Format: `projects/*/locations/*/keyRings/*/cryptoKeys/*`',
    })
    .exactOptional(),
  apiConsumerDataLocation: z
    .string()
    .meta({
      description:
        'This field is needed only for customers with control plane in US or EU. Apigee stores some control plane data only in single region. This field determines which single region Apigee should use. For example: "us-west1" when control plane is in US or "europe-west2" when control plane is in EU.',
    })
    .exactOptional(),
  apigeeProjectId: z
    .string()
    .meta({
      description:
        'Output only. Apigee Project ID associated with the organization. Use this project to allowlist Apigee in the Service Attachment when using private service connect with Apigee.',
      readOnly: true,
    })
    .exactOptional(),
  attributes: z.array(z.string()).meta({ description: 'Not used by Apigee.' }).exactOptional(),
  authorizedNetwork: z
    .string()
    .meta({
      description:
        'Compute Engine network used for Service Networking to be peered with Apigee runtime instances. See [Getting started with the Service Networking API](https://cloud.google.com/service-infrastructure/docs/service-networking/getting-started). Valid only when [RuntimeType](#RuntimeType) is set to `CLOUD`. The value must be set before the creation of a runtime instance and can be updated only when there are no runtime instances. For example: `default`. Apigee also supports shared VPC (that is, the host network project is not the same as the one that is peering with Apigee). See [Shared VPC overview](https://cloud.google.com/vpc/docs/shared-vpc). To use a shared VPC network, use the following format: `projects/{host-project-id}/{region}/networks/{network-name}`. For example: `projects/my-sharedvpc-host/global/networks/mynetwork` **Note:** Not supported for Apigee hybrid.',
    })
    .exactOptional(),
  billingType: z
    .enum(['BILLING_TYPE_UNSPECIFIED', 'SUBSCRIPTION', 'EVALUATION', 'PAYG'])
    .meta({
      description:
        'Billing type of the Apigee organization. See [Apigee pricing](https://cloud.google.com/apigee/pricing).',
    })
    .exactOptional(),
  caCertificate: z
    .string()
    .meta({
      description:
        'Output only. Base64-encoded public certificate for the root CA of the Apigee organization. Valid only when [RuntimeType](#RuntimeType) is `CLOUD`.',
      readOnly: true,
    })
    .exactOptional(),
  controlPlaneEncryptionKeyName: z
    .string()
    .meta({
      description:
        'Cloud KMS key name used for encrypting control plane data that is stored in a multi region. Required when [BillingType](#BillingType) is `SUBSCRIPTION`. When [BillingType](#BillingType) is `EVALUATION`, a Google-Managed encryption key will be used. Format: `projects/*/locations/*/keyRings/*/cryptoKeys/*`',
    })
    .exactOptional(),
  createdAt: z
    .string()
    .meta({
      description:
        'Output only. Time that the Apigee organization was created in milliseconds since epoch.',
      readOnly: true,
    })
    .exactOptional(),
  customerName: z.string().meta({ description: 'Not used by Apigee.' }).exactOptional(),
  description: z
    .string()
    .meta({ description: 'Description of the Apigee organization.' })
    .exactOptional(),
  displayName: z
    .string()
    .meta({
      description: 'Display name for the Apigee organization. Unused, but reserved for future use.',
    })
    .exactOptional(),
  environments: z
    .array(z.string())
    .meta({
      description: 'Output only. List of environments in the Apigee organization.',
      readOnly: true,
    })
    .exactOptional(),
  expiresAt: z
    .string()
    .meta({
      description: 'Output only. Time that the Apigee organization is scheduled for deletion.',
      readOnly: true,
    })
    .exactOptional(),
  lastModifiedAt: z
    .string()
    .meta({
      description:
        'Output only. Time that the Apigee organization was last modified in milliseconds since epoch.',
      readOnly: true,
    })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'Output only. Name of the Apigee organization.', readOnly: true })
    .exactOptional(),
  portalDisabled: z
    .boolean()
    .meta({ description: 'Configuration for the Portals settings.' })
    .exactOptional(),
  projectId: z
    .string()
    .meta({
      description: 'Output only. Project ID associated with the Apigee organization.',
      readOnly: true,
    })
    .exactOptional(),
  properties: GoogleCloudApigeeV1PropertiesSchema.meta({
    description: 'Properties defined in the Apigee organization profile.',
  }).exactOptional(),
  runtimeDatabaseEncryptionKeyName: z
    .string()
    .meta({
      description:
        'Cloud KMS key name used for encrypting the data that is stored and replicated across runtime instances. Update is not allowed after the organization is created. Required when [RuntimeType](#RuntimeType) is `CLOUD`. If not specified when [RuntimeType](#RuntimeType) is `TRIAL`, a Google-Managed encryption key will be used. For example: "projects/foo/locations/us/keyRings/bar/cryptoKeys/baz". **Note:** Not supported for Apigee hybrid.',
    })
    .exactOptional(),
  runtimeType: z
    .enum(['RUNTIME_TYPE_UNSPECIFIED', 'CLOUD', 'HYBRID'])
    .meta({
      description:
        'Required. Runtime type of the Apigee organization based on the Apigee subscription purchased.',
    })
    .exactOptional(),
  state: z
    .enum(['STATE_UNSPECIFIED', 'CREATING', 'ACTIVE', 'DELETING', 'UPDATING'])
    .meta({
      description:
        'Output only. State of the organization. Values other than ACTIVE means the resource is not ready to use.',
      readOnly: true,
    })
    .exactOptional(),
  subscriptionType: z
    .enum(['SUBSCRIPTION_TYPE_UNSPECIFIED', 'PAID', 'TRIAL'])
    .meta({
      description:
        'Output only. DEPRECATED: This will eventually be replaced by BillingType. Subscription type of the Apigee organization. Valid values include trial (free, limited, and for evaluation purposes only) or paid (full subscription has been purchased). See [Apigee pricing](https://cloud.google.com/apigee/pricing/).',
      readOnly: true,
    })
    .exactOptional(),
  type: z
    .enum(['TYPE_UNSPECIFIED', 'TYPE_TRIAL', 'TYPE_PAID', 'TYPE_INTERNAL'])
    .meta({ description: 'Not used by Apigee.' })
    .exactOptional(),
})

export type GoogleCloudApigeeV1Organization = z.infer<typeof GoogleCloudApigeeV1OrganizationSchema>

export const GoogleCloudApigeeV1ProvisionOrganizationRequestSchema = z
  .object({
    analyticsRegion: z
      .string()
      .meta({
        description:
          'Primary Cloud Platform region for analytics data storage. For valid values, see [Create an organization](https://cloud.google.com/apigee/docs/hybrid/latest/precog-provision). Defaults to `us-west1`.',
      })
      .exactOptional(),
    authorizedNetwork: z
      .string()
      .meta({
        description:
          'Compute Engine network used for Service Networking to be peered with Apigee runtime instances. See [Getting started with the Service Networking API](https://cloud.google.com/service-infrastructure/docs/service-networking/getting-started). Apigee also supports shared VPC (that is, the host network project is not the same as the one that is peering with Apigee). See [Shared VPC overview](https://cloud.google.com/vpc/docs/shared-vpc). To use a shared VPC network, use the following format: `projects/{host-project-id}/{region}/networks/{network-name}`. For example: `projects/my-sharedvpc-host/global/networks/mynetwork`',
      })
      .exactOptional(),
    runtimeLocation: z
      .string()
      .meta({
        description:
          'Cloud Platform location for the runtime instance. Defaults to zone `us-west1-a`. If a region is provided, `EVAL` organizations will use the region for automatically selecting a zone for the runtime instance.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request for ProvisionOrganization.' })

export type GoogleCloudApigeeV1ProvisionOrganizationRequest = z.infer<
  typeof GoogleCloudApigeeV1ProvisionOrganizationRequestSchema
>

export const GoogleCloudApigeeV1QueryMetricSchema = z
  .object({
    alias: z
      .string()
      .meta({
        description:
          'Alias for the metric. Alias will be used to replace metric name in query results.',
      })
      .exactOptional(),
    function: z
      .string()
      .meta({ description: 'Aggregation function: avg, min, max, or sum.' })
      .exactOptional(),
    name: z.string().meta({ description: 'Required. Metric name.' }).exactOptional(),
    operator: z.string().meta({ description: 'One of `+`, `-`, `/`, `%`, `*`.' }).exactOptional(),
    value: z
      .string()
      .meta({ description: 'Operand value should be provided when operator is set.' })
      .exactOptional(),
  })
  .meta({
    description:
      'More info about Metric: https://docs.apigee.com/api-platform/analytics/analytics-reference#metrics',
  })

export type GoogleCloudApigeeV1QueryMetric = z.infer<typeof GoogleCloudApigeeV1QueryMetricSchema>

export const GoogleCloudApigeeV1QuerySchema = z.object({
  csvDelimiter: z
    .string()
    .meta({
      description:
        'Delimiter used in the CSV file, if `outputFormat` is set to `csv`. Defaults to the `,` (comma) character. Supported delimiter characters include comma (`,`), pipe (`|`), and tab (`\\t`).',
    })
    .exactOptional(),
  dimensions: z
    .array(z.string())
    .meta({
      description:
        'A list of dimensions. https://docs.apigee.com/api-platform/analytics/analytics-reference#dimensions',
    })
    .exactOptional(),
  envgroupHostname: z
    .string()
    .meta({
      description:
        'Hostname needs to be specified if query intends to run at host level. This field is only allowed when query is submitted by CreateHostAsyncQuery where analytics data will be grouped by organization and hostname.',
    })
    .exactOptional(),
  filter: z
    .string()
    .meta({
      description:
        'Boolean expression that can be used to filter data. Filter expressions can be combined using AND/OR terms and should be fully parenthesized to avoid ambiguity. See Analytics metrics, dimensions, and filters reference https://docs.apigee.com/api-platform/analytics/analytics-reference for more information on the fields available to filter on. For more information on the tokens that you use to build filter expressions, see Filter expression syntax. https://docs.apigee.com/api-platform/analytics/asynch-reports-api#filter-expression-syntax',
    })
    .exactOptional(),
  groupByTimeUnit: z
    .string()
    .meta({
      description:
        'Time unit used to group the result set. Valid values include: second, minute, hour, day, week, or month. If a query includes groupByTimeUnit, then the result is an aggregation based on the specified time unit and the resultant timestamp does not include milliseconds precision. If a query omits groupByTimeUnit, then the resultant timestamp includes milliseconds precision.',
    })
    .exactOptional(),
  limit: z
    .int32()
    .meta({ description: 'Maximum number of rows that can be returned in the result.' })
    .exactOptional(),
  metrics: z
    .array(GoogleCloudApigeeV1QueryMetricSchema)
    .meta({ description: 'A list of Metrics.' })
    .exactOptional(),
  name: z.string().meta({ description: 'Asynchronous Query Name.' }).exactOptional(),
  outputFormat: z
    .string()
    .meta({
      description:
        'Valid values include: `csv` or `json`. Defaults to `json`. Note: Configure the delimiter for CSV output using the csvDelimiter property.',
    })
    .exactOptional(),
  reportDefinitionId: z.string().meta({ description: 'Asynchronous Report ID.' }).exactOptional(),
  timeRange: z
    .any()
    .meta({
      description:
        'Required. Time range for the query. Can use the following predefined strings to specify the time range: `last60minutes` `last24hours` `last7days` Or, specify the timeRange as a structure describing start and end timestamps in the ISO format: yyyy-mm-ddThh:mm:ssZ. Example: "timeRange": { "start": "2018-07-29T00:13:00Z", "end": "2018-08-01T00:18:00Z" }',
    })
    .exactOptional(),
})

export type GoogleCloudApigeeV1Query = z.infer<typeof GoogleCloudApigeeV1QuerySchema>

export const GoogleCloudApigeeV1QueryTabularStatsRequestSchema = z
  .object({
    dimensions: z
      .array(z.string())
      .meta({ description: 'Required. List of dimension names to group the aggregations by.' })
      .exactOptional(),
    filter: z
      .string()
      .meta({
        description:
          "Filter further on specific dimension values. Follows the same grammar as custom report's filter expressions. Example, apiproxy eq 'foobar'. https://cloud.google.com/apigee/docs/api-platform/analytics/analytics-reference#filters",
      })
      .exactOptional(),
    metrics: z
      .array(GoogleCloudApigeeV1MetricAggregationSchema)
      .meta({ description: 'Required. List of metrics and their aggregations.' })
      .exactOptional(),
    pageSize: z
      .int32()
      .meta({ description: 'Page size represents the number of rows.' })
      .exactOptional(),
    pageToken: z.string().meta({ description: 'Identifies a sequence of rows.' }).exactOptional(),
    timeRange: GoogleTypeIntervalSchema.meta({
      description: 'Time range for the stats.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Request payload representing the query to be run for fetching security statistics as rows.',
  })

export type GoogleCloudApigeeV1QueryTabularStatsRequest = z.infer<
  typeof GoogleCloudApigeeV1QueryTabularStatsRequestSchema
>

export const GoogleCloudApigeeV1QueryTabularStatsResponseSchema = z
  .object({
    columns: z
      .array(z.string())
      .meta({
        description:
          'Column names corresponding to the same order as the inner values in the stats field.',
      })
      .exactOptional(),
    nextPageToken: z.string().meta({ description: 'Next page token.' }).exactOptional(),
    values: z
      .array(z.array(z.any()))
      .meta({ description: 'Resultant rows from the executed query.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Encapsulates two kinds of stats that are results of the dimensions and aggregations requested. - Tabular rows. - Time series data. Example of tabular rows, Represents security stats results as a row of flat values.',
  })

export type GoogleCloudApigeeV1QueryTabularStatsResponse = z.infer<
  typeof GoogleCloudApigeeV1QueryTabularStatsResponseSchema
>

export const GoogleCloudApigeeV1QueryTimeSeriesStatsRequestSchema = z
  .object({
    dimensions: z
      .array(z.string())
      .meta({
        description:
          'List of dimension names to group the aggregations by. If no dimensions are passed, a single trend line representing the requested metric aggregations grouped by environment is returned.',
      })
      .exactOptional(),
    filter: z
      .string()
      .meta({
        description:
          "Filter further on specific dimension values. Follows the same grammar as custom report's filter expressions. Example, apiproxy eq 'foobar'. https://cloud.google.com/apigee/docs/api-platform/analytics/analytics-reference#filters",
      })
      .exactOptional(),
    metrics: z
      .array(GoogleCloudApigeeV1MetricAggregationSchema)
      .meta({ description: 'Required. List of metrics and their aggregations.' })
      .exactOptional(),
    pageSize: z
      .int32()
      .meta({
        description:
          'Page size represents the number of time series sequences, one per unique set of dimensions and their values.',
      })
      .exactOptional(),
    pageToken: z
      .string()
      .meta({
        description: 'Page token stands for a specific collection of time series sequences.',
      })
      .exactOptional(),
    timeRange: GoogleTypeIntervalSchema.meta({
      description: 'Required. Time range for the stats.',
    }).exactOptional(),
    timestampOrder: z
      .enum(['ORDER_UNSPECIFIED', 'ASCENDING', 'DESCENDING'])
      .meta({
        description:
          'Order the sequences in increasing or decreasing order of timestamps. Default is descending order of timestamps (latest first).',
      })
      .exactOptional(),
    windowSize: z
      .enum(['WINDOW_SIZE_UNSPECIFIED', 'MINUTE', 'HOUR', 'DAY', 'MONTH'])
      .meta({ description: 'Time buckets to group the stats by.' })
      .exactOptional(),
  })
  .meta({
    description:
      'QueryTimeSeriesStatsRequest represents a query that returns a collection of time series sequences grouped by their values.',
  })

export type GoogleCloudApigeeV1QueryTimeSeriesStatsRequest = z.infer<
  typeof GoogleCloudApigeeV1QueryTimeSeriesStatsRequestSchema
>

export const GoogleCloudApigeeV1QueryTimeSeriesStatsResponseSequenceSchema = z
  .object({
    dimensions: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Map of dimensions and their values that uniquely identifies a time series sequence.',
      })
      .exactOptional(),
    points: z
      .array(z.array(z.any()))
      .meta({ description: 'List of points. First value of each inner list is a timestamp.' })
      .exactOptional(),
  })
  .meta({ description: 'A sequence of time series.' })

export type GoogleCloudApigeeV1QueryTimeSeriesStatsResponseSequence = z.infer<
  typeof GoogleCloudApigeeV1QueryTimeSeriesStatsResponseSequenceSchema
>

export const GoogleCloudApigeeV1QueryTimeSeriesStatsResponseSchema = z
  .object({
    columns: z
      .array(z.string())
      .meta({
        description:
          'Column names corresponding to the same order as the inner values in the stats field.',
      })
      .exactOptional(),
    nextPageToken: z.string().meta({ description: 'Next page token.' }).exactOptional(),
    values: z
      .array(GoogleCloudApigeeV1QueryTimeSeriesStatsResponseSequenceSchema)
      .meta({ description: 'Results of the query returned as a JSON array.' })
      .exactOptional(),
  })
  .meta({
    description: 'Represents security stats result as a collection of time series sequences.',
  })

export type GoogleCloudApigeeV1QueryTimeSeriesStatsResponse = z.infer<
  typeof GoogleCloudApigeeV1QueryTimeSeriesStatsResponseSchema
>

export const GoogleCloudApigeeV1ReferenceSchema = z
  .object({
    description: z
      .string()
      .meta({ description: 'Optional. A human-readable description of this reference.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Required. The resource id of this reference. Values must match the regular expression [\\w\\s\\-.]+.',
      })
      .exactOptional(),
    refers: z
      .string()
      .meta({
        description:
          'Required. The id of the resource to which this reference refers. Must be the id of a resource that exists in the parent environment and is of the given resource_type.',
      })
      .exactOptional(),
    resourceType: z
      .string()
      .meta({
        description:
          "The type of resource referred to by this reference. Valid values are 'KeyStore' or 'TrustStore'.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A Reference configuration. References must refer to a keystore that also exists in the parent environment.',
  })

export type GoogleCloudApigeeV1Reference = z.infer<typeof GoogleCloudApigeeV1ReferenceSchema>

export const GoogleCloudApigeeV1UpdateErrorSchema = z
  .object({
    code: z
      .enum([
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
      ])
      .meta({ description: 'Status code.' })
      .exactOptional(),
    message: z.string().meta({ description: 'User-friendly error message.' }).exactOptional(),
    resource: z
      .string()
      .meta({
        description:
          'The sub resource specific to this error (e.g. a proxy deployed within the EnvironmentConfig). If empty the error refers to the top level resource.',
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'A string that uniquely identifies the type of error. This provides a more reliable means to deduplicate errors across revisions and instances.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Details on why a resource update failed in the runtime.' })

export type GoogleCloudApigeeV1UpdateError = z.infer<typeof GoogleCloudApigeeV1UpdateErrorSchema>

export const GoogleCloudApigeeV1RevisionStatusSchema = z
  .object({
    errors: z
      .array(GoogleCloudApigeeV1UpdateErrorSchema)
      .meta({ description: 'Errors reported when attempting to load this revision.' })
      .exactOptional(),
    jsonSpec: z
      .string()
      .meta({
        description:
          'The json content of the resource revision. Large specs should be sent individually via the spec field to avoid hitting request size limits.',
      })
      .exactOptional(),
    replicas: z
      .int32()
      .meta({ description: 'The number of replicas that have successfully loaded this revision.' })
      .exactOptional(),
    revisionId: z.string().meta({ description: 'The revision of the resource.' }).exactOptional(),
  })
  .meta({ description: 'The status of a specific resource revision.' })

export type GoogleCloudApigeeV1RevisionStatus = z.infer<
  typeof GoogleCloudApigeeV1RevisionStatusSchema
>

export const GoogleCloudApigeeV1ResourceStatusSchema = z
  .object({
    resource: z
      .string()
      .meta({
        description:
          'The resource name. Currently only two resources are supported: EnvironmentGroup - organizations/{org}/envgroups/{envgroup} EnvironmentConfig - organizations/{org}/environments/{environment}/deployedConfig',
      })
      .exactOptional(),
    revisions: z
      .array(GoogleCloudApigeeV1RevisionStatusSchema)
      .meta({ description: 'Revisions of the resource currently deployed in the instance.' })
      .exactOptional(),
    totalReplicas: z
      .int32()
      .meta({ description: 'The total number of replicas that should have this resource.' })
      .exactOptional(),
    uid: z
      .string()
      .meta({
        description:
          'The uid of the resource. In the unexpected case that the instance has multiple uids for the same name, they should be reported under separate ResourceStatuses.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The status of a resource loaded in the runtime.' })

export type GoogleCloudApigeeV1ResourceStatus = z.infer<
  typeof GoogleCloudApigeeV1ResourceStatusSchema
>

export const GoogleCloudApigeeV1ReportInstanceStatusRequestSchema = z
  .object({
    instanceUid: z
      .string()
      .meta({
        description:
          'A unique ID for the instance which is guaranteed to be unique in case the user installs multiple hybrid runtimes with the same instance ID.',
      })
      .exactOptional(),
    reportTime: z
      .string()
      .meta({
        description:
          "The time the report was generated in the runtime. Used to prevent an old status from overwriting a newer one. An instance should space out it's status reports so that clock skew does not play a factor.",
      })
      .exactOptional(),
    resources: z
      .array(GoogleCloudApigeeV1ResourceStatusSchema)
      .meta({ description: 'Status for config resources' })
      .exactOptional(),
  })
  .meta({ description: 'Request for ReportInstanceStatus.' })

export type GoogleCloudApigeeV1ReportInstanceStatusRequest = z.infer<
  typeof GoogleCloudApigeeV1ReportInstanceStatusRequestSchema
>

export const GoogleCloudApigeeV1ReportInstanceStatusResponseSchema = z
  .object({})
  .meta({ description: 'Placeholder for future enhancements to status reporting protocol' })

export type GoogleCloudApigeeV1ReportInstanceStatusResponse = z.infer<
  typeof GoogleCloudApigeeV1ReportInstanceStatusResponseSchema
>

export const GoogleCloudApigeeV1RuntimeConfigSchema = z
  .object({
    analyticsBucket: z
      .string()
      .meta({ description: 'Cloud Storage bucket used for uploading Analytics records.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Name of the resource in the following format: `organizations/{org}/runtimeConfig`.',
      })
      .exactOptional(),
    tenantProjectId: z
      .string()
      .meta({
        description:
          "Output only. Tenant project ID associated with the Apigee organization. The tenant project is used to host Google-managed resources that are dedicated to this Apigee organization. Clients have limited access to resources within the tenant project used to support Apigee runtime instances. Access to the tenant project is managed using SetSyncAuthorization. It can be empty if the tenant project hasn't been created yet.",
        readOnly: true,
      })
      .exactOptional(),
    traceBucket: z
      .string()
      .meta({ description: 'Cloud Storage bucket used for uploading Trace records.' })
      .exactOptional(),
  })
  .meta({
    description: 'Runtime configuration for the organization. Response for GetRuntimeConfig.',
  })

export type GoogleCloudApigeeV1RuntimeConfig = z.infer<
  typeof GoogleCloudApigeeV1RuntimeConfigSchema
>

export const GoogleCloudApigeeV1SchemaSchemaPropertySchema = z
  .object({
    createTime: z
      .string()
      .meta({
        description:
          'Time the field was created in RFC3339 string form. For example: `2016-02-26T10:23:09.592Z`.',
      })
      .exactOptional(),
    custom: z
      .string()
      .meta({
        description:
          'Flag that specifies whether the field is standard in the dataset or a custom field created by the customer. `true` indicates that it is a custom field.',
      })
      .exactOptional(),
    type: z.string().meta({ description: 'Data type of the field.' }).exactOptional(),
  })
  .meta({ description: 'Properties for the schema field.' })

export type GoogleCloudApigeeV1SchemaSchemaProperty = z.infer<
  typeof GoogleCloudApigeeV1SchemaSchemaPropertySchema
>

export const GoogleCloudApigeeV1SchemaSchemaElementSchema = z
  .object({
    name: z.string().meta({ description: 'Name of the field.' }).exactOptional(),
    properties: GoogleCloudApigeeV1SchemaSchemaPropertySchema.meta({
      description:
        'Properties for the schema field. For example: { "createTime": "2016-02-26T10:23:09.592Z", "custom": "false", "type": "string" }',
    }).exactOptional(),
  })
  .meta({ description: 'Message type for the schema element' })

export type GoogleCloudApigeeV1SchemaSchemaElement = z.infer<
  typeof GoogleCloudApigeeV1SchemaSchemaElementSchema
>

export const GoogleCloudApigeeV1SchemaSchema = z
  .object({
    dimensions: z
      .array(GoogleCloudApigeeV1SchemaSchemaElementSchema)
      .meta({ description: 'List of schema fields grouped as dimensions.' })
      .exactOptional(),
    meta: z
      .array(z.string())
      .meta({
        description:
          'Additional metadata associated with schema. This is a legacy field and usually consists of an empty array of strings.',
      })
      .exactOptional(),
    metrics: z
      .array(GoogleCloudApigeeV1SchemaSchemaElementSchema)
      .meta({
        description:
          'List of schema fields grouped as dimensions that can be used with an aggregate function such as `sum`, `avg`, `min`, and `max`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response for Schema call' })

export type GoogleCloudApigeeV1Schema = z.infer<typeof GoogleCloudApigeeV1SchemaSchema>

export const GoogleCloudApigeeV1SecurityProfileEnvironmentAssociationSchema = z
  .object({
    attachTime: z
      .string()
      .meta({
        description: 'Output only. The time when environment was attached to the security profile.',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Immutable. Name of the profile-environment association resource. Format: organizations/{org}/securityProfiles/{profile}/environments/{env}',
      })
      .exactOptional(),
    securityProfileRevisionId: z
      .string()
      .meta({ description: 'Revision ID of the security profile.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents a SecurityProfileEnvironmentAssociation resource.' })

export type GoogleCloudApigeeV1SecurityProfileEnvironmentAssociation = z.infer<
  typeof GoogleCloudApigeeV1SecurityProfileEnvironmentAssociationSchema
>

export const GoogleCloudApigeeV1SecurityReportQueryMetricSchema = z
  .object({
    aggregationFunction: z
      .string()
      .meta({ description: 'Aggregation function: avg, min, max, or sum.' })
      .exactOptional(),
    alias: z
      .string()
      .meta({
        description:
          'Alias for the metric. Alias will be used to replace metric name in query results.',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'Required. Metric name.' }).exactOptional(),
    operator: z.string().meta({ description: 'One of `+`, `-`, `/`, `%`, `*`.' }).exactOptional(),
    value: z
      .string()
      .meta({ description: 'Operand value should be provided when operator is set.' })
      .exactOptional(),
  })
  .meta({ description: 'Metric of the Query' })

export type GoogleCloudApigeeV1SecurityReportQueryMetric = z.infer<
  typeof GoogleCloudApigeeV1SecurityReportQueryMetricSchema
>

export const GoogleCloudApigeeV1SecurityReportQuerySchema = z
  .object({
    csvDelimiter: z
      .string()
      .meta({
        description:
          'Delimiter used in the CSV file, if `outputFormat` is set to `csv`. Defaults to the `,` (comma) character. Supported delimiter characters include comma (`,`), pipe (`|`), and tab (`\\t`).',
      })
      .exactOptional(),
    dimensions: z
      .array(z.string())
      .meta({
        description:
          'A list of dimensions. https://docs.apigee.com/api-platform/analytics/analytics-reference#dimensions',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'Security Report display name which users can specify.' })
      .exactOptional(),
    envgroupHostname: z
      .string()
      .meta({
        description:
          'Hostname needs to be specified if query intends to run at host level. This field is only allowed when query is submitted by CreateHostSecurityReport where analytics data will be grouped by organization and hostname.',
      })
      .exactOptional(),
    filter: z
      .string()
      .meta({
        description:
          'Boolean expression that can be used to filter data. Filter expressions can be combined using AND/OR terms and should be fully parenthesized to avoid ambiguity. See Analytics metrics, dimensions, and filters reference https://docs.apigee.com/api-platform/analytics/analytics-reference for more information on the fields available to filter on. For more information on the tokens that you use to build filter expressions, see Filter expression syntax. https://docs.apigee.com/api-platform/analytics/asynch-reports-api#filter-expression-syntax',
      })
      .exactOptional(),
    groupByTimeUnit: z
      .string()
      .meta({
        description:
          'Time unit used to group the result set. Valid values include: second, minute, hour, day, week, or month. If a query includes groupByTimeUnit, then the result is an aggregation based on the specified time unit and the resultant timestamp does not include milliseconds precision. If a query omits groupByTimeUnit, then the resultant timestamp includes milliseconds precision.',
      })
      .exactOptional(),
    limit: z
      .int32()
      .meta({ description: 'Maximum number of rows that can be returned in the result.' })
      .exactOptional(),
    metrics: z
      .array(GoogleCloudApigeeV1SecurityReportQueryMetricSchema)
      .meta({ description: 'A list of Metrics.' })
      .exactOptional(),
    mimeType: z
      .string()
      .meta({
        description:
          'Valid values include: `csv` or `json`. Defaults to `json`. Note: Configure the delimiter for CSV output using the csvDelimiter property.',
      })
      .exactOptional(),
    reportDefinitionId: z.string().meta({ description: 'Report Definition ID.' }).exactOptional(),
    timeRange: z
      .any()
      .meta({
        description:
          'Required. Time range for the query. Can use the following predefined strings to specify the time range: `last60minutes` `last24hours` `last7days` Or, specify the timeRange as a structure describing start and end timestamps in the ISO format: yyyy-mm-ddThh:mm:ssZ. Example: "timeRange": { "start": "2018-07-29T00:13:00Z", "end": "2018-08-01T00:18:00Z" }',
      })
      .exactOptional(),
  })
  .meta({ description: 'Body structure when user makes a request to create a security report.' })

export type GoogleCloudApigeeV1SecurityReportQuery = z.infer<
  typeof GoogleCloudApigeeV1SecurityReportQuerySchema
>

export const GoogleCloudApigeeV1SecurityReportResultViewSchema = z
  .object({
    code: z.int32().meta({ description: 'Error code when there is a failure.' }).exactOptional(),
    error: z
      .string()
      .meta({ description: 'Error message when there is a failure.' })
      .exactOptional(),
    metadata: GoogleCloudApigeeV1SecurityReportMetadataSchema.meta({
      description:
        'Metadata contains information like metrics, dimenstions etc of the security report.',
    }).exactOptional(),
    rows: z
      .array(z.any())
      .meta({
        description:
          'Rows of security report result. Each row is a JSON object. Example: {sum(message_count): 1, developer_app: "(not set)",…}',
      })
      .exactOptional(),
    state: z.string().meta({ description: 'State of retrieving ResultView.' }).exactOptional(),
  })
  .meta({ description: 'The response for security report result view APIs.' })

export type GoogleCloudApigeeV1SecurityReportResultView = z.infer<
  typeof GoogleCloudApigeeV1SecurityReportResultViewSchema
>

export const GoogleCloudApigeeV1SetAddonsRequestSchema = z
  .object({
    addonsConfig: GoogleCloudApigeeV1AddonsConfigSchema.meta({
      description: 'Required. Add-on configurations.',
    }).exactOptional(),
  })
  .meta({ description: 'Request for SetAddons.' })

export type GoogleCloudApigeeV1SetAddonsRequest = z.infer<
  typeof GoogleCloudApigeeV1SetAddonsRequestSchema
>

export const GoogleCloudApigeeV1SharedFlowRevisionSchema = z
  .object({
    configurationVersion: GoogleCloudApigeeV1ConfigVersionSchema.meta({
      description:
        'The version of the configuration schema to which this shared flow conforms. The only supported value currently is majorVersion 4 and minorVersion 0. This setting may be used in the future to enable evolution of the shared flow format.',
    }).exactOptional(),
    contextInfo: z
      .string()
      .meta({ description: 'A textual description of the shared flow revision.' })
      .exactOptional(),
    createdAt: z
      .string()
      .meta({
        description:
          'Time at which this shared flow revision was created, in milliseconds since epoch.',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'Description of the shared flow revision.' })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'The human readable name of this shared flow.' })
      .exactOptional(),
    entityMetaDataAsProperties: z
      .record(z.string(), z.string())
      .meta({ description: 'A Key-Value map of metadata about this shared flow revision.' })
      .exactOptional(),
    lastModifiedAt: z
      .string()
      .meta({
        description:
          'Time at which this shared flow revision was most recently modified, in milliseconds since epoch.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The resource ID of the parent shared flow.' })
      .exactOptional(),
    policies: z
      .array(z.string())
      .meta({ description: 'A list of policy names included in this shared flow revision.' })
      .exactOptional(),
    resourceFiles: GoogleCloudApigeeV1ResourceFilesSchema.meta({
      description: 'The resource files included in this shared flow revision.',
    }).exactOptional(),
    resources: z
      .array(z.string())
      .meta({
        description:
          'A list of the resources included in this shared flow revision formatted as "{type}://{name}".',
      })
      .exactOptional(),
    revision: z.string().meta({ description: 'The resource ID of this revision.' }).exactOptional(),
    sharedFlows: z
      .array(z.string())
      .meta({
        description: 'A list of the shared flow names included in this shared flow revision.',
      })
      .exactOptional(),
    type: z.string().meta({ description: 'The string "Application"' }).exactOptional(),
  })
  .meta({ description: 'The metadata describing a shared flow revision.' })

export type GoogleCloudApigeeV1SharedFlowRevision = z.infer<
  typeof GoogleCloudApigeeV1SharedFlowRevisionSchema
>

export const GoogleCloudApigeeV1StatsEnvironmentStatsSchema = z
  .object({
    dimensions: z
      .array(GoogleCloudApigeeV1DimensionMetricSchema)
      .meta({ description: 'List of metrics grouped under dimensions.' })
      .exactOptional(),
    metrics: z
      .array(GoogleCloudApigeeV1MetricSchema)
      .meta({
        description:
          'In the final response, only one of the following fields will be present based on the dimensions provided. If no dimensions are provided, then only top-level metrics is provided. If dimensions are included, then there will be a top-level dimensions field under environments which will contain metrics values and the dimension name. Example: ``` "environments": [ { "dimensions": [ { "metrics": [ { "name": "sum(message_count)", "values": [ "2.14049521E8" ] } ], "name": "nit_proxy" } ], "name": "prod" } ]``` or ```"environments": [ { "metrics": [ { "name": "sum(message_count)", "values": [ "2.19026331E8" ] } ], "name": "prod" } ]``` List of metric values.',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'Name of the environment.' }).exactOptional(),
  })
  .meta({
    description:
      'Encapsulates the environment wrapper: ``` "environments": [ { "metrics": [ { "name": "sum(message_count)", "values": [ "2.52056245E8" ] } ], "name": "prod" } ]```',
  })

export type GoogleCloudApigeeV1StatsEnvironmentStats = z.infer<
  typeof GoogleCloudApigeeV1StatsEnvironmentStatsSchema
>

export const GoogleCloudApigeeV1StatsHostStatsSchema = z
  .object({
    dimensions: z
      .array(GoogleCloudApigeeV1DimensionMetricSchema)
      .meta({ description: 'List of metrics grouped under dimensions.' })
      .exactOptional(),
    metrics: z
      .array(GoogleCloudApigeeV1MetricSchema)
      .meta({
        description:
          'In the final response, only one of the following fields will be present based on the dimensions provided. If no dimensions are provided, then only the top-level metrics are provided. If dimensions are included, then there will be a top-level dimensions field under hostnames which will contain metrics values and the dimension name. Example: ``` "hosts": [ { "dimensions": [ { "metrics": [ { "name": "sum(message_count)", "values": [ "2.14049521E8" ] } ], "name": "nit_proxy" } ], "name": "example.com" } ]``` OR ```"hosts": [ { "metrics": [ { "name": "sum(message_count)", "values": [ "2.19026331E8" ] } ], "name": "example.com" } ]``` List of metric values.',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'Hostname used in query.' }).exactOptional(),
  })
  .meta({
    description:
      'Encapsulates the hostname wrapper: ``` "hosts": [ { "metrics": [ { "name": "sum(message_count)", "values": [ "2.52056245E8" ] } ], "name": "example.com" } ]```',
  })

export type GoogleCloudApigeeV1StatsHostStats = z.infer<
  typeof GoogleCloudApigeeV1StatsHostStatsSchema
>

export const GoogleCloudApigeeV1StatsSchema = z
  .object({
    environments: z
      .array(GoogleCloudApigeeV1StatsEnvironmentStatsSchema)
      .meta({ description: 'List of query results on the environment level.' })
      .exactOptional(),
    hosts: z
      .array(GoogleCloudApigeeV1StatsHostStatsSchema)
      .meta({ description: 'List of query results grouped by host.' })
      .exactOptional(),
    metaData: GoogleCloudApigeeV1MetadataSchema.meta({
      description: 'Metadata information.',
    }).exactOptional(),
  })
  .meta({ description: 'Encapsulates a `stats` response.' })

export type GoogleCloudApigeeV1Stats = z.infer<typeof GoogleCloudApigeeV1StatsSchema>

export const GoogleCloudApigeeV1SubscriptionSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'Full name of the Pub/Sub subcription. Use the following structure in your request: `subscription "projects/foo/subscription/bar"`',
      })
      .exactOptional(),
  })
  .meta({ description: 'Pub/Sub subscription of an environment.' })

export type GoogleCloudApigeeV1Subscription = z.infer<typeof GoogleCloudApigeeV1SubscriptionSchema>

export const GoogleCloudApigeeV1SyncAuthorizationSchema = z.object({
  etag: z
    .string()
    .meta({
      description:
        "Entity tag (ETag) used for optimistic concurrency control as a way to help prevent simultaneous updates from overwriting each other. For example, when you call [getSyncAuthorization](organizations/getSyncAuthorization) an ETag is returned in the response. Pass that ETag when calling the [setSyncAuthorization](organizations/setSyncAuthorization) to ensure that you are updating the correct version. If you don't pass the ETag in the call to `setSyncAuthorization`, then the existing authorization is overwritten indiscriminately. **Note**: We strongly recommend that you use the ETag in the read-modify-write cycle to avoid race conditions.",
    })
    .exactOptional(),
  identities: z
    .array(z.string())
    .meta({
      description:
        'Required. Array of service accounts to grant access to control plane resources, each specified using the following format: `serviceAccount:` service-account-name. The service-account-name is formatted like an email address. For example: `my-synchronizer-manager-service_account@my_project_id.iam.gserviceaccount.com` You might specify multiple service accounts, for example, if you have multiple environments and wish to assign a unique service account to each one. The service accounts must have **Apigee Synchronizer Manager** role. See also [Create service accounts](https://cloud.google.com/apigee/docs/hybrid/latest/sa-about#create-the-service-accounts).',
    })
    .exactOptional(),
})

export type GoogleCloudApigeeV1SyncAuthorization = z.infer<
  typeof GoogleCloudApigeeV1SyncAuthorizationSchema
>

export const GoogleCloudApigeeV1TlsInfoCommonNameSchema = z.object({
  value: z
    .string()
    .meta({ description: 'The TLS Common Name string of the certificate.' })
    .exactOptional(),
  wildcardMatch: z
    .boolean()
    .meta({
      description: 'Indicates whether the cert should be matched against as a wildcard cert.',
    })
    .exactOptional(),
})

export type GoogleCloudApigeeV1TlsInfoCommonName = z.infer<
  typeof GoogleCloudApigeeV1TlsInfoCommonNameSchema
>

export const GoogleCloudApigeeV1TlsInfoSchema = z
  .object({
    ciphers: z
      .array(z.string())
      .meta({
        description:
          'The SSL/TLS cipher suites to be used. For programmable proxies, it must be one of the cipher suite names listed in: http://docs.oracle.com/javase/8/docs/technotes/guides/security/StandardNames.html#ciphersuites. For configurable proxies, it must follow the configuration specified in: https://commondatastorage.googleapis.com/chromium-boringssl-docs/ssl.h.html#Cipher-suite-configuration. This setting has no effect for configurable proxies when negotiating TLS 1.3.',
      })
      .exactOptional(),
    clientAuthEnabled: z
      .boolean()
      .meta({ description: 'Optional. Enables two-way TLS.' })
      .exactOptional(),
    commonName: GoogleCloudApigeeV1TlsInfoCommonNameSchema.meta({
      description: 'The TLS Common Name of the certificate.',
    }).exactOptional(),
    enabled: z
      .boolean()
      .meta({
        description:
          'Required. Enables TLS. If false, neither one-way nor two-way TLS will be enabled.',
      })
      .exactOptional(),
    ignoreValidationErrors: z
      .boolean()
      .meta({
        description:
          'If true, Edge ignores TLS certificate errors. Valid when configuring TLS for target servers and target endpoints, and when configuring virtual hosts that use 2-way TLS. When used with a target endpoint/target server, if the backend system uses SNI and returns a cert with a subject Distinguished Name (DN) that does not match the hostname, there is no way to ignore the error and the connection fails.',
      })
      .exactOptional(),
    keyAlias: z
      .string()
      .meta({
        description:
          'Required if `client_auth_enabled` is true. The resource ID for the alias containing the private key and cert.',
      })
      .exactOptional(),
    keyStore: z
      .string()
      .meta({
        description: 'Required if `client_auth_enabled` is true. The resource ID of the keystore.',
      })
      .exactOptional(),
    protocols: z
      .array(z.string())
      .meta({ description: 'The TLS versioins to be used.' })
      .exactOptional(),
    trustStore: z
      .string()
      .meta({ description: 'The resource ID of the truststore.' })
      .exactOptional(),
  })
  .meta({ description: 'TLS configuration information for virtual hosts and TargetServers.' })

export type GoogleCloudApigeeV1TlsInfo = z.infer<typeof GoogleCloudApigeeV1TlsInfoSchema>

export const GoogleCloudApigeeV1TargetServerSchema = z
  .object({
    description: z
      .string()
      .meta({ description: 'Optional. A human-readable description of this TargetServer.' })
      .exactOptional(),
    host: z
      .string()
      .meta({
        description:
          'Required. The host name this target connects to. Value must be a valid hostname as described by RFC-1123.',
      })
      .exactOptional(),
    isEnabled: z
      .boolean()
      .meta({
        description:
          'Optional. Enabling/disabling a TargetServer is useful when TargetServers are used in load balancing configurations, and one or more TargetServers need to taken out of rotation periodically. Defaults to true.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Required. The resource id of this target server. Values must match the regular expression ',
      })
      .exactOptional(),
    port: z
      .int32()
      .meta({
        description:
          'Required. The port number this target connects to on the given host. Value must be between 1 and 65535, inclusive.',
      })
      .exactOptional(),
    protocol: z
      .enum(['PROTOCOL_UNSPECIFIED', 'HTTP', 'GRPC'])
      .meta({ description: 'Immutable. The protocol used by this TargetServer.' })
      .exactOptional(),
    sSLInfo: GoogleCloudApigeeV1TlsInfoSchema.meta({
      description:
        'Optional. Specifies TLS configuration info for this TargetServer. The JSON name is `sSLInfo` for legacy/backwards compatibility reasons -- Edge originally supported SSL, and the name is still used for TLS configuration.',
    }).exactOptional(),
  })
  .meta({
    description:
      'TargetServer configuration. TargetServers are used to decouple a proxy TargetEndpoint HTTPTargetConnections from concrete URLs for backend services.',
  })

export type GoogleCloudApigeeV1TargetServer = z.infer<typeof GoogleCloudApigeeV1TargetServerSchema>

export const GoogleCloudApigeeV1TestDatastoreResponseSchema = z
  .object({
    error: z
      .string()
      .meta({
        description: 'Output only. Error message of test connection failure',
        readOnly: true,
      })
      .exactOptional(),
    state: z
      .string()
      .meta({ description: 'Output only. It could be `completed` or `failed`', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'The response for TestDatastore' })

export type GoogleCloudApigeeV1TestDatastoreResponse = z.infer<
  typeof GoogleCloudApigeeV1TestDatastoreResponseSchema
>

export const GoogleCloudApigeeV1TraceConfigSchema = z
  .object({
    endpoint: z
      .string()
      .meta({ description: 'Required. Endpoint of the exporter.' })
      .exactOptional(),
    exporter: z
      .enum(['EXPORTER_UNSPECIFIED', 'JAEGER', 'CLOUD_TRACE'])
      .meta({
        description:
          'Required. Exporter that is used to view the distributed trace captured using OpenCensus. An exporter sends traces to any backend that is capable of consuming them. Recorded spans can be exported by registered exporters.',
      })
      .exactOptional(),
    samplingConfig: GoogleCloudApigeeV1TraceSamplingConfigSchema.meta({
      description:
        'Distributed trace configuration for all API proxies in an environment. You can also override the configuration for a specific API proxy using the distributed trace configuration overrides API.',
    }).exactOptional(),
  })
  .meta({
    description: 'TraceConfig defines the configurations in an environment of distributed trace.',
  })

export type GoogleCloudApigeeV1TraceConfig = z.infer<typeof GoogleCloudApigeeV1TraceConfigSchema>

export const GoogleIamV1AuditLogConfigSchema = z
  .object({
    exemptedMembers: z
      .array(z.string())
      .meta({
        description:
          'Specifies the identities that do not cause logging for this type of permission. Follows the same format of Binding.members.',
      })
      .exactOptional(),
    logType: z
      .enum(['LOG_TYPE_UNSPECIFIED', 'ADMIN_READ', 'DATA_WRITE', 'DATA_READ'])
      .meta({ description: 'The log type that this config enables.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Provides the configuration for logging a type of permissions. Example: { "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" } ] } This enables \'DATA_READ\' and \'DATA_WRITE\' logging, while exempting jose@example.com from DATA_READ logging.',
  })

export type GoogleIamV1AuditLogConfig = z.infer<typeof GoogleIamV1AuditLogConfigSchema>

export const GoogleIamV1AuditConfigSchema = z
  .object({
    auditLogConfigs: z
      .array(GoogleIamV1AuditLogConfigSchema)
      .meta({ description: 'The configuration for logging of each type of permission.' })
      .exactOptional(),
    service: z
      .string()
      .meta({
        description:
          'Specifies a service that will be enabled for audit logging. For example, `storage.googleapis.com`, `cloudsql.googleapis.com`. `allServices` is a special value that covers all services.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the audit configuration for a service. The configuration determines which permission types are logged, and what identities, if any, are exempted from logging. An AuditConfig must have one or more AuditLogConfigs. If there are AuditConfigs for both `allServices` and a specific service, the union of the two AuditConfigs is used for that service: the log_types specified in each AuditConfig are enabled, and the exempted_members in each AuditLogConfig are exempted. Example Policy with multiple AuditConfigs: { "audit_configs": [ { "service": "allServices", "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" }, { "log_type": "ADMIN_READ" } ] }, { "service": "sampleservice.googleapis.com", "audit_log_configs": [ { "log_type": "DATA_READ" }, { "log_type": "DATA_WRITE", "exempted_members": [ "user:aliya@example.com" ] } ] } ] } For sampleservice, this policy enables DATA_READ, DATA_WRITE and ADMIN_READ logging. It also exempts `jose@example.com` from DATA_READ logging, and `aliya@example.com` from DATA_WRITE logging.',
  })

export type GoogleIamV1AuditConfig = z.infer<typeof GoogleIamV1AuditConfigSchema>

export const GoogleTypeExprSchema = z
  .object({
    description: z
      .string()
      .meta({
        description:
          'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
      })
      .exactOptional(),
    expression: z
      .string()
      .meta({
        description:
          'Textual representation of an expression in Common Expression Language syntax.',
      })
      .exactOptional(),
    location: z
      .string()
      .meta({
        description:
          'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
      })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description:
          'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
  })

export type GoogleTypeExpr = z.infer<typeof GoogleTypeExprSchema>

export const GoogleIamV1BindingSchema = z
  .object({
    condition: GoogleTypeExprSchema.meta({
      description:
        'The condition that is associated with this binding. If the condition evaluates to `true`, then this binding applies to the current request. If the condition evaluates to `false`, then this binding does not apply to the current request. However, a different role binding might grant the same role to one or more of the principals in this binding. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
    }).exactOptional(),
    members: z
      .array(z.string())
      .meta({
        description:
          'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding.',
      })
      .exactOptional(),
    role: z
      .string()
      .meta({
        description:
          'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Associates `members`, or principals, with a `role`.' })

export type GoogleIamV1Binding = z.infer<typeof GoogleIamV1BindingSchema>

export const GoogleIamV1PolicySchema = z
  .object({
    auditConfigs: z
      .array(GoogleIamV1AuditConfigSchema)
      .meta({ description: 'Specifies cloud audit logging configuration for this policy.' })
      .exactOptional(),
    bindings: z
      .array(GoogleIamV1BindingSchema)
      .meta({
        description:
          'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
      })
      .exactOptional(),
    etag: z
      .string()
      .meta({
        description:
          '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
      })
      .exactOptional(),
    version: z
      .int32()
      .meta({
        description:
          'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } **YAML example:** bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
  })

export type GoogleIamV1Policy = z.infer<typeof GoogleIamV1PolicySchema>

export const GoogleIamV1SetIamPolicyRequestSchema = z
  .object({
    policy: GoogleIamV1PolicySchema.meta({
      description:
        'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
    }).exactOptional(),
    updateMask: z
      .string()
      .meta({
        description:
          'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for `SetIamPolicy` method.' })

export type GoogleIamV1SetIamPolicyRequest = z.infer<typeof GoogleIamV1SetIamPolicyRequestSchema>

export const GoogleIamV1TestIamPermissionsRequestSchema = z
  .object({
    permissions: z
      .array(z.string())
      .meta({
        description:
          'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for `TestIamPermissions` method.' })

export type GoogleIamV1TestIamPermissionsRequest = z.infer<
  typeof GoogleIamV1TestIamPermissionsRequestSchema
>

export const GoogleIamV1TestIamPermissionsResponseSchema = z
  .object({
    permissions: z
      .array(z.string())
      .meta({
        description: 'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for `TestIamPermissions` method.' })

export type GoogleIamV1TestIamPermissionsResponse = z.infer<
  typeof GoogleIamV1TestIamPermissionsResponseSchema
>

export const GoogleLongrunningOperationSchema = z
  .object({
    done: z
      .boolean()
      .meta({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      })
      .exactOptional(),
    error: GoogleRpcStatusSchema.meta({
      description: 'The error result of the operation in case of failure or cancellation.',
    }).exactOptional(),
    metadata: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      })
      .exactOptional(),
    response: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  })

export type GoogleLongrunningOperation = z.infer<typeof GoogleLongrunningOperationSchema>

export const GoogleLongrunningListOperationsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'The standard List next-page token.' })
      .exactOptional(),
    operations: z
      .array(GoogleLongrunningOperationSchema)
      .meta({
        description: 'A list of operations that matches the specified filter in the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for Operations.ListOperations.' })

export type GoogleLongrunningListOperationsResponse = z.infer<
  typeof GoogleLongrunningListOperationsResponseSchema
>

export const GoogleProtobufEmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type GoogleProtobufEmpty = z.infer<typeof GoogleProtobufEmptySchema>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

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
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    parent: z.string().exactOptional(),
  }),
  json: GoogleCloudApigeeV1OrganizationSchema,
  response: GoogleLongrunningOperationSchema,
})

export const postV1InstanceReportStatusHandler = defineHandler({
  param: z.object({ instance: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudApigeeV1ReportInstanceStatusRequestSchema,
  response: GoogleCloudApigeeV1ReportInstanceStatusResponseSchema,
})

export const getV1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    format: z.enum(['INGRESS_CONFIG_VIEW_UNSPECIFIED', 'BASIC', 'FULL']).exactOptional(),
    envgroupHostname: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    limit: z.string().exactOptional(),
    offset: z.string().exactOptional(),
    realtime: z.stringbool().exactOptional(),
    select: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    sortby: z.string().exactOptional(),
    timeRange: z.string().exactOptional(),
    timeUnit: z.string().exactOptional(),
    topk: z.string().exactOptional(),
    tsAscending: z.stringbool().exactOptional(),
    tzo: z.string().exactOptional(),
  }),
  response: GoogleCloudApigeeV1ApiCategorySchema,
})

export const putV1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    ignoreExpiryValidation: z.stringbool().exactOptional(),
    ignoreNewlineValidation: z.stringbool().exactOptional(),
  }),
  json: GoogleCloudApigeeV1CustomReportSchema,
  response: GoogleCloudApigeeV1CustomReportSchema,
})

export const postV1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    validate: z.stringbool().exactOptional(),
  }),
  json: GoogleApiHttpBodySchema,
  response: GoogleCloudApigeeV1SharedFlowRevisionSchema,
})

export const deleteV1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    retention: z.enum(['DELETION_RETENTION_UNSPECIFIED', 'MINIMUM']).exactOptional(),
  }),
  response: GoogleCloudApigeeV1ApiResponseWrapperSchema,
})

export const patchV1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    updateMask: z.string().exactOptional(),
  }),
  json: GoogleCloudApigeeV1ApiCategoryDataSchema,
  response: GoogleCloudApigeeV1ApiCategorySchema,
})

export const postV1NameAttributesHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudApigeeV1AttributesSchema,
  response: GoogleCloudApigeeV1AttributesSchema,
})

export const getV1NameCertificateHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: GoogleApiHttpBodySchema,
})

export const getV1NameCsrHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: GoogleApiHttpBodySchema,
})

export const deleteV1NameDataHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: GoogleProtobufEmptySchema,
})

export const getV1NameDeploymentsHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: GoogleCloudApigeeV1DeploymentSchema,
})

export const postV1NameDeploymentsHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    override: z.stringbool().exactOptional(),
    serviceAccount: z.string().exactOptional(),
  }),
  response: GoogleCloudApigeeV1DeploymentSchema,
})

export const deleteV1NameDeploymentsHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    sequencedRollout: z.stringbool().exactOptional(),
  }),
  response: GoogleProtobufEmptySchema,
})

export const postV1NameDeploymentsGenerateDeployChangeReportHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    override: z.stringbool().exactOptional(),
  }),
  response: GoogleCloudApigeeV1DeploymentChangeReportSchema,
})

export const postV1NameDeploymentsGenerateUndeployChangeReportHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: GoogleCloudApigeeV1DeploymentChangeReportSchema,
})

export const getV1NameOperationsHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleLongrunningListOperationsResponseSchema,
})

export const postV1NameActivateHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudApigeeV1ActivateNatAddressRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const postV1NameAdjustHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudApigeeV1AdjustDeveloperBalanceRequestSchema,
  response: GoogleCloudApigeeV1DeveloperBalanceSchema,
})

export const postV1NameCreditHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudApigeeV1CreditDeveloperBalanceRequestSchema,
  response: GoogleCloudApigeeV1DeveloperBalanceSchema,
})

export const postV1NameExpireHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudApigeeV1ExpireDeveloperSubscriptionRequestSchema,
  response: GoogleCloudApigeeV1DeveloperSubscriptionSchema,
})

export const postV1NameGenerateDownloadUrlHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudApigeeV1GenerateDownloadUrlRequestSchema,
  response: GoogleCloudApigeeV1GenerateDownloadUrlResponseSchema,
})

export const getV1NameGetProjectMappingHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: GoogleCloudApigeeV1OrganizationProjectMappingSchema,
})

export const postV1NameGetSyncAuthorizationHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudApigeeV1GetSyncAuthorizationRequestSchema,
  response: GoogleCloudApigeeV1SyncAuthorizationSchema,
})

export const getV1NameListRevisionsHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleCloudApigeeV1ListSecurityProfileRevisionsResponseSchema,
})

export const postV1NameSetSyncAuthorizationHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudApigeeV1SyncAuthorizationSchema,
  response: GoogleCloudApigeeV1SyncAuthorizationSchema,
})

export const postV1OrgenvSecurityStatsQueryTabularStatsHandler = defineHandler({
  param: z.object({ orgenv: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudApigeeV1QueryTabularStatsRequestSchema,
  response: GoogleCloudApigeeV1QueryTabularStatsResponseSchema,
})

export const postV1OrgenvSecurityStatsQueryTimeSeriesStatsHandler = defineHandler({
  param: z.object({ orgenv: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudApigeeV1QueryTimeSeriesStatsRequestSchema,
  response: GoogleCloudApigeeV1QueryTimeSeriesStatsResponseSchema,
})

export const postV1OrgSetAddonsHandler = defineHandler({
  param: z.object({ org: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudApigeeV1SetAddonsRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const getV1ParentHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: GoogleCloudApigeeV1ListOrganizationsResponseSchema,
})

export const postV1ParentAliasesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    _password: z.string().exactOptional(),
    alias: z.string().exactOptional(),
    format: z.string().exactOptional(),
    ignoreExpiryValidation: z.stringbool().exactOptional(),
    ignoreNewlineValidation: z.stringbool().exactOptional(),
  }),
  json: GoogleApiHttpBodySchema,
  response: GoogleCloudApigeeV1AliasSchema,
})

export const getV1ParentAnalyticsDatastoresHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    targetType: z.string().exactOptional(),
  }),
  response: GoogleCloudApigeeV1ListDatastoresResponseSchema,
})

export const postV1ParentAnalyticsDatastoresHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudApigeeV1DatastoreSchema,
  response: GoogleCloudApigeeV1DatastoreSchema,
})

export const postV1ParentAnalyticsDatastoresTestHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudApigeeV1DatastoreSchema,
  response: GoogleCloudApigeeV1TestDatastoreResponseSchema,
})

export const getV1ParentAnalyticsExportsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: GoogleCloudApigeeV1ListExportsResponseSchema,
})

export const postV1ParentAnalyticsExportsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudApigeeV1ExportRequestSchema,
  response: GoogleCloudApigeeV1ExportSchema,
})

export const getV1ParentApicategoriesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: GoogleCloudApigeeV1ListApiCategoriesResponseSchema,
})

export const postV1ParentApicategoriesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudApigeeV1ApiCategoryDataSchema,
  response: GoogleCloudApigeeV1ApiCategorySchema,
})

export const getV1ParentApiproductsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    attributename: z.string().exactOptional(),
    attributevalue: z.string().exactOptional(),
    count: z.string().exactOptional(),
    expand: z.stringbool().exactOptional(),
    startKey: z.string().exactOptional(),
  }),
  response: GoogleCloudApigeeV1ListApiProductsResponseSchema,
})

export const postV1ParentApiproductsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudApigeeV1ApiProductSchema,
  response: GoogleCloudApigeeV1ApiProductSchema,
})

export const getV1ParentApisHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    includeMetaData: z.stringbool().exactOptional(),
    includeRevisions: z.stringbool().exactOptional(),
  }),
  response: GoogleCloudApigeeV1ListApiProxiesResponseSchema,
})

export const postV1ParentApisHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    action: z.string().exactOptional(),
    name: z.string().exactOptional(),
    validate: z.stringbool().exactOptional(),
  }),
  json: GoogleApiHttpBodySchema,
  response: GoogleCloudApigeeV1ApiProxyRevisionSchema,
})

export const getV1ParentAppsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    count: z.string().exactOptional(),
    expand: z.stringbool().exactOptional(),
    shallowExpand: z.stringbool().exactOptional(),
    startKey: z.string().exactOptional(),
    includeCred: z.stringbool().exactOptional(),
    keyStatus: z.string().exactOptional(),
    rows: z.string().exactOptional(),
    status: z.string().exactOptional(),
  }),
  response: GoogleCloudApigeeV1ListDeveloperAppsResponseSchema,
})

export const postV1ParentAppsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudApigeeV1DeveloperAppSchema,
  response: GoogleCloudApigeeV1DeveloperAppSchema,
})

export const getV1ParentArchiveDeploymentsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleCloudApigeeV1ListArchiveDeploymentsResponseSchema,
})

export const postV1ParentArchiveDeploymentsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudApigeeV1ArchiveDeploymentSchema,
  response: GoogleLongrunningOperationSchema,
})

export const postV1ParentArchiveDeploymentsGenerateUploadUrlHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudApigeeV1GenerateUploadUrlRequestSchema,
  response: GoogleCloudApigeeV1GenerateUploadUrlResponseSchema,
})

export const getV1ParentAttachmentsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleCloudApigeeV1ListInstanceAttachmentsResponseSchema,
})

export const postV1ParentAttachmentsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudApigeeV1InstanceAttachmentSchema,
  response: GoogleLongrunningOperationSchema,
})

export const getV1ParentAttributesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: GoogleCloudApigeeV1AttributesSchema,
})

export const postV1ParentAttributesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudApigeeV1AttributesSchema,
  response: GoogleCloudApigeeV1AttributesSchema,
})

export const postV1ParentCanaryevaluationsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudApigeeV1CanaryEvaluationSchema,
  response: GoogleLongrunningOperationSchema,
})

export const getV1ParentDatacollectorsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleCloudApigeeV1ListDataCollectorsResponseSchema,
})

export const postV1ParentDatacollectorsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    dataCollectorId: z.string().exactOptional(),
  }),
  json: GoogleCloudApigeeV1DataCollectorSchema,
  response: GoogleCloudApigeeV1DataCollectorSchema,
})

export const getV1ParentDebugsessionsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleCloudApigeeV1ListDebugSessionsResponseSchema,
})

export const postV1ParentDebugsessionsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    timeout: z.string().exactOptional(),
  }),
  json: GoogleCloudApigeeV1DebugSessionSchema,
  response: GoogleCloudApigeeV1DebugSessionSchema,
})

export const getV1ParentDeploymentsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    sharedFlows: z.stringbool().exactOptional(),
  }),
  response: GoogleCloudApigeeV1ListDeploymentsResponseSchema,
})

export const getV1ParentDevelopersHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    app: z.string().exactOptional(),
    count: z.string().exactOptional(),
    expand: z.stringbool().exactOptional(),
    ids: z.string().exactOptional(),
    includeCompany: z.stringbool().exactOptional(),
    startKey: z.string().exactOptional(),
  }),
  response: GoogleCloudApigeeV1ListOfDevelopersResponseSchema,
})

export const postV1ParentDevelopersHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudApigeeV1DeveloperSchema,
  response: GoogleCloudApigeeV1DeveloperSchema,
})

export const getV1ParentEndpointAttachmentsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleCloudApigeeV1ListEndpointAttachmentsResponseSchema,
})

export const postV1ParentEndpointAttachmentsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    endpointAttachmentId: z.string().exactOptional(),
  }),
  json: GoogleCloudApigeeV1EndpointAttachmentSchema,
  response: GoogleLongrunningOperationSchema,
})

export const getV1ParentEntriesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleCloudApigeeV1ListKeyValueEntriesResponseSchema,
})

export const postV1ParentEntriesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudApigeeV1KeyValueEntrySchema,
  response: GoogleCloudApigeeV1KeyValueEntrySchema,
})

export const getV1ParentEnvgroupsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleCloudApigeeV1ListEnvironmentGroupsResponseSchema,
})

export const postV1ParentEnvgroupsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    name: z.string().exactOptional(),
  }),
  json: GoogleCloudApigeeV1EnvironmentGroupSchema,
  response: GoogleLongrunningOperationSchema,
})

export const postV1ParentEnvironmentsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    name: z.string().exactOptional(),
  }),
  json: GoogleCloudApigeeV1SecurityProfileEnvironmentAssociationSchema,
  response: GoogleCloudApigeeV1SecurityProfileEnvironmentAssociationSchema,
})

export const getV1ParentHostQueriesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    dataset: z.string().exactOptional(),
    envgroupHostname: z.string().exactOptional(),
    from: z.string().exactOptional(),
    inclQueriesWithoutReport: z.string().exactOptional(),
    status: z.string().exactOptional(),
    submittedBy: z.string().exactOptional(),
    to: z.string().exactOptional(),
  }),
  response: GoogleCloudApigeeV1ListAsyncQueriesResponseSchema,
})

export const postV1ParentHostQueriesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudApigeeV1QuerySchema,
  response: GoogleCloudApigeeV1AsyncQuerySchema,
})

export const getV1ParentHostSecurityReportsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    dataset: z.string().exactOptional(),
    envgroupHostname: z.string().exactOptional(),
    from: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    status: z.string().exactOptional(),
    submittedBy: z.string().exactOptional(),
    to: z.string().exactOptional(),
  }),
  response: GoogleCloudApigeeV1ListSecurityReportsResponseSchema,
})

export const postV1ParentHostSecurityReportsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudApigeeV1SecurityReportQuerySchema,
  response: GoogleCloudApigeeV1SecurityReportSchema,
})

export const getV1ParentInstancesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleCloudApigeeV1ListInstancesResponseSchema,
})

export const postV1ParentInstancesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudApigeeV1InstanceSchema,
  response: GoogleLongrunningOperationSchema,
})

export const postV1ParentKeysHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudApigeeV1DeveloperAppKeySchema,
  response: GoogleCloudApigeeV1DeveloperAppKeySchema,
})

export const postV1ParentKeysCreateHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudApigeeV1DeveloperAppKeySchema,
  response: GoogleCloudApigeeV1DeveloperAppKeySchema,
})

export const postV1ParentKeystoresHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    name: z.string().exactOptional(),
  }),
  json: GoogleCloudApigeeV1KeystoreSchema,
  response: GoogleCloudApigeeV1KeystoreSchema,
})

export const postV1ParentKeyvaluemapsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudApigeeV1KeyValueMapSchema,
  response: GoogleCloudApigeeV1KeyValueMapSchema,
})

export const getV1ParentNatAddressesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleCloudApigeeV1ListNatAddressesResponseSchema,
})

export const postV1ParentNatAddressesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudApigeeV1NatAddressSchema,
  response: GoogleLongrunningOperationSchema,
})

export const getV1ParentOverridesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleCloudApigeeV1ListTraceConfigOverridesResponseSchema,
})

export const postV1ParentOverridesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudApigeeV1TraceConfigOverrideSchema,
  response: GoogleCloudApigeeV1TraceConfigOverrideSchema,
})

export const getV1ParentQueriesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    dataset: z.string().exactOptional(),
    from: z.string().exactOptional(),
    inclQueriesWithoutReport: z.string().exactOptional(),
    status: z.string().exactOptional(),
    submittedBy: z.string().exactOptional(),
    to: z.string().exactOptional(),
  }),
  response: GoogleCloudApigeeV1ListAsyncQueriesResponseSchema,
})

export const postV1ParentQueriesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudApigeeV1QuerySchema,
  response: GoogleCloudApigeeV1AsyncQuerySchema,
})

export const getV1ParentRateplansHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    expand: z.stringbool().exactOptional(),
    orderBy: z.string().exactOptional(),
    startKey: z.string().exactOptional(),
    state: z.enum(['STATE_UNSPECIFIED', 'DRAFT', 'PUBLISHED']).exactOptional(),
  }),
  response: GoogleCloudApigeeV1ListRatePlansResponseSchema,
})

export const postV1ParentRateplansHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudApigeeV1RatePlanSchema,
  response: GoogleCloudApigeeV1RatePlanSchema,
})

export const postV1ParentReferencesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudApigeeV1ReferenceSchema,
  response: GoogleCloudApigeeV1ReferenceSchema,
})

export const getV1ParentReportsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    expand: z.stringbool().exactOptional(),
  }),
  response: GoogleCloudApigeeV1ListCustomReportsResponseSchema,
})

export const postV1ParentReportsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudApigeeV1CustomReportSchema,
  response: GoogleCloudApigeeV1CustomReportSchema,
})

export const getV1ParentResourcefilesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    type: z.string().exactOptional(),
  }),
  response: GoogleCloudApigeeV1ListEnvironmentResourcesResponseSchema,
})

export const postV1ParentResourcefilesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    name: z.string().exactOptional(),
    type: z.string().exactOptional(),
  }),
  json: GoogleApiHttpBodySchema,
  response: GoogleCloudApigeeV1ResourceFileSchema,
})

export const getV1ParentResourcefilesTypeHandler = defineHandler({
  param: z.object({ parent: z.string(), type: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: GoogleCloudApigeeV1ListEnvironmentResourcesResponseSchema,
})

export const getV1ParentResourcefilesTypeNameHandler = defineHandler({
  param: z.object({ parent: z.string(), type: z.string(), name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: GoogleApiHttpBodySchema,
})

export const putV1ParentResourcefilesTypeNameHandler = defineHandler({
  param: z.object({ parent: z.string(), type: z.string(), name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleApiHttpBodySchema,
  response: GoogleCloudApigeeV1ResourceFileSchema,
})

export const deleteV1ParentResourcefilesTypeNameHandler = defineHandler({
  param: z.object({ parent: z.string(), type: z.string(), name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: GoogleCloudApigeeV1ResourceFileSchema,
})

export const getV1ParentSecurityIncidentsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleCloudApigeeV1ListSecurityIncidentsResponseSchema,
})

export const getV1ParentSecurityProfilesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleCloudApigeeV1ListSecurityProfilesResponseSchema,
})

export const getV1ParentSecurityReportsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    dataset: z.string().exactOptional(),
    from: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    status: z.string().exactOptional(),
    submittedBy: z.string().exactOptional(),
    to: z.string().exactOptional(),
  }),
  response: GoogleCloudApigeeV1ListSecurityReportsResponseSchema,
})

export const postV1ParentSecurityReportsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudApigeeV1SecurityReportQuerySchema,
  response: GoogleCloudApigeeV1SecurityReportSchema,
})

export const getV1ParentSharedflowsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    includeMetaData: z.stringbool().exactOptional(),
    includeRevisions: z.stringbool().exactOptional(),
  }),
  response: GoogleCloudApigeeV1ListSharedFlowsResponseSchema,
})

export const postV1ParentSharedflowsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    action: z.string().exactOptional(),
    name: z.string().exactOptional(),
  }),
  json: GoogleApiHttpBodySchema,
  response: GoogleCloudApigeeV1SharedFlowRevisionSchema,
})

export const getV1ParentSubscriptionsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    startKey: z.string().exactOptional(),
  }),
  response: GoogleCloudApigeeV1ListDeveloperSubscriptionsResponseSchema,
})

export const postV1ParentSubscriptionsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudApigeeV1DeveloperSubscriptionSchema,
  response: GoogleCloudApigeeV1DeveloperSubscriptionSchema,
})

export const postV1ParentTargetserversHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    name: z.string().exactOptional(),
  }),
  json: GoogleCloudApigeeV1TargetServerSchema,
  response: GoogleCloudApigeeV1TargetServerSchema,
})

export const postV1ParentSubscribeHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: GoogleCloudApigeeV1SubscriptionSchema,
})

export const postV1ParentUnsubscribeHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudApigeeV1SubscriptionSchema,
  response: GoogleProtobufEmptySchema,
})

export const postV1ProfileEnvironmentComputeEnvironmentScoresHandler = defineHandler({
  param: z.object({ profileEnvironment: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudApigeeV1ComputeEnvironmentScoresRequestSchema,
  response: GoogleCloudApigeeV1ComputeEnvironmentScoresResponseSchema,
})

export const postV1ProjectProvisionOrganizationHandler = defineHandler({
  param: z.object({ project: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudApigeeV1ProvisionOrganizationRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const getV1ResourceGetIamPolicyHandler = defineHandler({
  param: z.object({ resource: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    'options.requestedPolicyVersion': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: GoogleIamV1PolicySchema,
})

export const postV1ResourceSetIamPolicyHandler = defineHandler({
  param: z.object({ resource: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleIamV1SetIamPolicyRequestSchema,
  response: GoogleIamV1PolicySchema,
})

export const postV1ResourceTestIamPermissionsHandler = defineHandler({
  param: z.object({ resource: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleIamV1TestIamPermissionsRequestSchema,
  response: GoogleIamV1TestIamPermissionsResponseSchema,
})
