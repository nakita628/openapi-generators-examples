import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AuthorizationAttemptInfoSchema = type({
  'details?': type('string').describe(
    'Output only. Human readable explanation for reaching the state. Provided to help address the configuration issues. Not guaranteed to be stable. For programmatic access use FailureReason enum.',
  ),
  'domain?': type('string').describe('Domain name of the authorization attempt.'),
  'failureReason?': type(
    "'FAILURE_REASON_UNSPECIFIED' | 'CONFIG' | 'CAA' | 'RATE_LIMITED'",
  ).describe('Output only. Reason for failure of the authorization attempt for the domain.'),
  'state?': type("'STATE_UNSPECIFIED' | 'AUTHORIZING' | 'AUTHORIZED' | 'FAILED'").describe(
    'Output only. State of the domain for managed certificate issuance.',
  ),
}).describe('State of the latest attempt to authorize a domain for certificate issuance.')

export type AuthorizationAttemptInfo = typeof AuthorizationAttemptInfoSchema.infer

export const CancelOperationRequestSchema = type({}).describe(
  'The request message for Operations.CancelOperation.',
)

export type CancelOperationRequest = typeof CancelOperationRequestSchema.infer

export const ProvisioningIssueSchema = type({
  'details?': type('string').describe(
    'Output only. Human readable explanation about the issue. Provided to help address the configuration issues. Not guaranteed to be stable. For programmatic access use Reason enum.',
  ),
  'reason?': type("'REASON_UNSPECIFIED' | 'AUTHORIZATION_ISSUE' | 'RATE_LIMITED'").describe(
    'Output only. Reason for provisioning failures.',
  ),
}).describe('Information about issues with provisioning a Managed Certificate.')

export type ProvisioningIssue = typeof ProvisioningIssueSchema.infer

export const ManagedCertificateSchema = type({
  'authorizationAttemptInfo?': type(AuthorizationAttemptInfoSchema)
    .array()
    .describe(
      'Output only. Detailed state of the latest authorization attempt for each domain specified for managed certificate resource.',
    ),
  'dnsAuthorizations?': type('string[]').describe(
    'Immutable. Authorizations that will be used for performing domain authorization.',
  ),
  'domains?': type('string[]').describe(
    'Immutable. The domains for which a managed SSL certificate will be generated. Wildcard domains are only supported with DNS challenge resolution.',
  ),
  'issuanceConfig?': type('string').describe(
    'Immutable. The resource name for a CertificateIssuanceConfig used to configure private PKI certificates in the format `projects/*/locations/*/certificateIssuanceConfigs/*`. If this field is not set, the certificates will instead be publicly signed as documented at https://cloud.google.com/load-balancing/docs/ssl-certificates/google-managed-certs#caa.',
  ),
  'provisioningIssue?': ProvisioningIssueSchema.describe(
    'Output only. Information about issues with provisioning a Managed Certificate.',
  ),
  'state?': type("'STATE_UNSPECIFIED' | 'PROVISIONING' | 'FAILED' | 'ACTIVE'").describe(
    'Output only. State of the managed certificate resource.',
  ),
}).describe(
  "Configuration and state of a Managed Certificate. Certificate Manager provisions and renews Managed Certificates automatically, for as long as it's authorized to do so.",
)

export type ManagedCertificate = typeof ManagedCertificateSchema.infer

export const SelfManagedCertificateSchema = type({
  'pemCertificate?': type('string').describe(
    'Input only. The PEM-encoded certificate chain. Leaf certificate comes first, followed by intermediate ones if any.',
  ),
  'pemPrivateKey?': type('string').describe(
    'Input only. The PEM-encoded private key of the leaf certificate.',
  ),
}).describe(
  "Certificate data for a SelfManaged Certificate. SelfManaged Certificates are uploaded by the user. Updating such certificates before they expire remains the user's responsibility.",
)

export type SelfManagedCertificate = typeof SelfManagedCertificateSchema.infer

export const CertificateSchema = type({
  'createTime?': type('string').describe('Output only. The creation timestamp of a Certificate.'),
  'description?': type('string').describe(
    'One or more paragraphs of text description of a certificate.',
  ),
  'expireTime?': type('string').describe('Output only. The expiry timestamp of a Certificate.'),
  'labels?': type({ '[string]': 'string' }).describe(
    'Set of labels associated with a Certificate.',
  ),
  'managed?': ManagedCertificateSchema.describe(
    'If set, contains configuration and state of a managed certificate.',
  ),
  'name?': type('string').describe(
    'A user-defined name of the certificate. Certificate names must be unique globally and match pattern `projects/*/locations/*/certificates/*`.',
  ),
  'pemCertificate?': type('string').describe('Output only. The PEM-encoded certificate chain.'),
  'sanDnsnames?': type('string[]').describe(
    "Output only. The list of Subject Alternative Names of dnsName type defined in the certificate (see RFC 5280 4.2.1.6). Managed certificates that haven't been provisioned yet have this field populated with a value of the managed.domains field.",
  ),
  'scope?': type("'DEFAULT' | 'EDGE_CACHE'").describe('Immutable. The scope of the certificate.'),
  'selfManaged?': SelfManagedCertificateSchema.describe(
    'If set, defines data of a self-managed certificate.',
  ),
  'updateTime?': type('string').describe(
    'Output only. The last update timestamp of a Certificate.',
  ),
}).describe('Defines TLS certificate.')

export type Certificate = typeof CertificateSchema.infer

export const CertificateAuthorityServiceConfigSchema = type({
  'caPool?': type('string').describe(
    'Required. A CA pool resource used to issue a certificate. The CA pool string has a relative resource path following the form "projects/{project}/locations/{location}/caPools/{ca_pool}".',
  ),
}).describe('Contains information required to contact CA service.')

export type CertificateAuthorityServiceConfig = typeof CertificateAuthorityServiceConfigSchema.infer

export const CertificateAuthorityConfigSchema = type({
  'certificateAuthorityServiceConfig?': CertificateAuthorityServiceConfigSchema.describe(
    'Defines a CertificateAuthorityServiceConfig.',
  ),
}).describe(
  'The CA that issues the workload certificate. It includes CA address, type, authentication to CA service, etc.',
)

export type CertificateAuthorityConfig = typeof CertificateAuthorityConfigSchema.infer

export const CertificateIssuanceConfigSchema = type({
  'certificateAuthorityConfig?': CertificateAuthorityConfigSchema.describe(
    'Required. The CA that issues the workload certificate. It includes the CA address, type, authentication to CA service, etc.',
  ),
  'createTime?': type('string').describe(
    'Output only. The creation timestamp of a CertificateIssuanceConfig.',
  ),
  'description?': type('string').describe(
    'One or more paragraphs of text description of a CertificateIssuanceConfig.',
  ),
  'keyAlgorithm?': type("'KEY_ALGORITHM_UNSPECIFIED' | 'RSA_2048' | 'ECDSA_P256'").describe(
    'Required. The key algorithm to use when generating the private key.',
  ),
  'labels?': type({ '[string]': 'string' }).describe(
    'Set of labels associated with a CertificateIssuanceConfig.',
  ),
  'lifetime?': type('string').describe('Required. Workload certificate lifetime requested.'),
  'name?': type('string').describe(
    'A user-defined name of the certificate issuance config. CertificateIssuanceConfig names must be unique globally and match pattern `projects/*/locations/*/certificateIssuanceConfigs/*`.',
  ),
  'rotationWindowPercentage?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Required. Specifies the percentage of elapsed time of the certificate lifetime to wait before renewing the certificate. Must be a number between 1-99, inclusive.',
  ),
  'updateTime?': type('string').describe(
    'Output only. The last update timestamp of a CertificateIssuanceConfig.',
  ),
}).describe('CertificateIssuanceConfig specifies how to issue and manage a certificate.')

export type CertificateIssuanceConfig = typeof CertificateIssuanceConfigSchema.infer

export const IpConfigSchema = type({
  'ipAddress?': type('string').describe('Output only. An external IP address.'),
  'ports?': type('number.integer >= 0 & number.integer <= 4294967295')
    .array()
    .describe('Output only. Ports.'),
}).describe('Defines IP configuration where this Certificate Map is serving.')

export type IpConfig = typeof IpConfigSchema.infer

export const GclbTargetSchema = type({
  'ipConfigs?': type(IpConfigSchema)
    .array()
    .describe(
      'Output only. IP configurations for this Target Proxy where the Certificate Map is serving.',
    ),
  'targetHttpsProxy?': type('string').describe(
    'Output only. This field returns the resource name in the following format: `//compute.googleapis.com/projects/*/global/targetHttpsProxies/*`.',
  ),
  'targetSslProxy?': type('string').describe(
    'Output only. This field returns the resource name in the following format: `//compute.googleapis.com/projects/*/global/targetSslProxies/*`.',
  ),
}).describe('Describes a Target Proxy that uses this Certificate Map.')

export type GclbTarget = typeof GclbTargetSchema.infer

export const CertificateMapSchema = type({
  'createTime?': type('string').describe(
    'Output only. The creation timestamp of a Certificate Map.',
  ),
  'description?': type('string').describe(
    'One or more paragraphs of text description of a certificate map.',
  ),
  'gclbTargets?': type(GclbTargetSchema)
    .array()
    .describe(
      "Output only. A list of GCLB targets that use this Certificate Map. A Target Proxy is only present on this list if it's attached to a Forwarding Rule.",
    ),
  'labels?': type({ '[string]': 'string' }).describe(
    'Set of labels associated with a Certificate Map.',
  ),
  'name?': type('string').describe(
    'A user-defined name of the Certificate Map. Certificate Map names must be unique globally and match pattern `projects/*/locations/*/certificateMaps/*`.',
  ),
  'updateTime?': type('string').describe('Output only. The update timestamp of a Certificate Map.'),
}).describe('Defines a collection of certificate configurations.')

export type CertificateMap = typeof CertificateMapSchema.infer

export const CertificateMapEntrySchema = type({
  'certificates?': type('string[]').describe(
    'A set of Certificates defines for the given `hostname`. There can be defined up to four certificates in each Certificate Map Entry. Each certificate must match pattern `projects/*/locations/*/certificates/*`.',
  ),
  'createTime?': type('string').describe(
    'Output only. The creation timestamp of a Certificate Map Entry.',
  ),
  'description?': type('string').describe(
    'One or more paragraphs of text description of a certificate map entry.',
  ),
  'hostname?': type('string').describe(
    'A Hostname (FQDN, e.g. `example.com`) or a wildcard hostname expression (`*.example.com`) for a set of hostnames with common suffix. Used as Server Name Indication (SNI) for selecting a proper certificate.',
  ),
  'labels?': type({ '[string]': 'string' }).describe(
    'Set of labels associated with a Certificate Map Entry.',
  ),
  'matcher?': type("'MATCHER_UNSPECIFIED' | 'PRIMARY'").describe(
    'A predefined matcher for particular cases, other than SNI selection.',
  ),
  'name?': type('string').describe(
    'A user-defined name of the Certificate Map Entry. Certificate Map Entry names must be unique globally and match pattern `projects/*/locations/*/certificateMaps/*/certificateMapEntries/*`.',
  ),
  'state?': type("'SERVING_STATE_UNSPECIFIED' | 'ACTIVE' | 'PENDING'").describe(
    'Output only. A serving state of this Certificate Map Entry.',
  ),
  'updateTime?': type('string').describe(
    'Output only. The update timestamp of a Certificate Map Entry.',
  ),
}).describe('Defines a certificate map entry.')

export type CertificateMapEntry = typeof CertificateMapEntrySchema.infer

export const DnsResourceRecordSchema = type({
  'data?': type('string').describe('Output only. Data of the DNS Resource Record.'),
  'name?': type('string').describe(
    'Output only. Fully qualified name of the DNS Resource Record. e.g. `_acme-challenge.example.com`',
  ),
  'type?': type('string').describe(
    'Output only. Type of the DNS Resource Record. Currently always set to "CNAME".',
  ),
}).describe(
  'The structure describing the DNS Resource Record that needs to be added to DNS configuration for the authorization to be usable by certificate.',
)

export type DnsResourceRecord = typeof DnsResourceRecordSchema.infer

export const DnsAuthorizationSchema = type({
  'createTime?': type('string').describe(
    'Output only. The creation timestamp of a DnsAuthorization.',
  ),
  'description?': type('string').describe(
    'One or more paragraphs of text description of a DnsAuthorization.',
  ),
  'dnsResourceRecord?': DnsResourceRecordSchema.describe(
    'Output only. DNS Resource Record that needs to be added to DNS configuration.',
  ),
  'domain?': type('string').describe(
    'Required. Immutable. A domain that is being authorized. A DnsAuthorization resource covers a single domain and its wildcard, e.g. authorization for `example.com` can be used to issue certificates for `example.com` and `*.example.com`.',
  ),
  'labels?': type({ '[string]': 'string' }).describe(
    'Set of labels associated with a DnsAuthorization.',
  ),
  'name?': type('string').describe(
    'A user-defined name of the dns authorization. DnsAuthorization names must be unique globally and match pattern `projects/*/locations/*/dnsAuthorizations/*`.',
  ),
  'updateTime?': type('string').describe(
    'Output only. The last update timestamp of a DnsAuthorization.',
  ),
}).describe(
  'A DnsAuthorization resource describes a way to perform domain authorization for certificate issuance.',
)

export type DnsAuthorization = typeof DnsAuthorizationSchema.infer

export const EmptySchema = type({}).describe(
  'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
)

export type Empty = typeof EmptySchema.infer

export const IntermediateCASchema = type({
  'pemCertificate?': type('string').describe(
    'PEM intermediate certificate used for building up paths for validation. Each certificate provided in PEM format may occupy up to 5kB.',
  ),
}).describe('Defines an intermediate CA.')

export type IntermediateCA = typeof IntermediateCASchema.infer

export const ListCertificateIssuanceConfigsResponseSchema = type({
  'certificateIssuanceConfigs?': type(CertificateIssuanceConfigSchema)
    .array()
    .describe('A list of certificate configs for the parent resource.'),
  'nextPageToken?': type('string').describe(
    'If there might be more results than those appearing in this response, then `next_page_token` is included. To get the next set of results, call this method again using the value of `next_page_token` as `page_token`.',
  ),
  'unreachable?': type('string[]').describe('Locations that could not be reached.'),
}).describe('Response for the `ListCertificateIssuanceConfigs` method.')

export type ListCertificateIssuanceConfigsResponse =
  typeof ListCertificateIssuanceConfigsResponseSchema.infer

export const ListCertificateMapEntriesResponseSchema = type({
  'certificateMapEntries?': type(CertificateMapEntrySchema)
    .array()
    .describe('A list of certificate map entries for the parent resource.'),
  'nextPageToken?': type('string').describe(
    'If there might be more results than those appearing in this response, then `next_page_token` is included. To get the next set of results, call this method again using the value of `next_page_token` as `page_token`.',
  ),
  'unreachable?': type('string[]').describe('Locations that could not be reached.'),
}).describe('Response for the `ListCertificateMapEntries` method.')

export type ListCertificateMapEntriesResponse = typeof ListCertificateMapEntriesResponseSchema.infer

export const ListCertificateMapsResponseSchema = type({
  'certificateMaps?': type(CertificateMapSchema)
    .array()
    .describe('A list of certificate maps for the parent resource.'),
  'nextPageToken?': type('string').describe(
    'If there might be more results than those appearing in this response, then `next_page_token` is included. To get the next set of results, call this method again using the value of `next_page_token` as `page_token`.',
  ),
  'unreachable?': type('string[]').describe('Locations that could not be reached.'),
}).describe('Response for the `ListCertificateMaps` method.')

export type ListCertificateMapsResponse = typeof ListCertificateMapsResponseSchema.infer

export const ListCertificatesResponseSchema = type({
  'certificates?': type(CertificateSchema)
    .array()
    .describe('A list of certificates for the parent resource.'),
  'nextPageToken?': type('string').describe(
    'If there might be more results than those appearing in this response, then `next_page_token` is included. To get the next set of results, call this method again using the value of `next_page_token` as `page_token`.',
  ),
  'unreachable?': type('string[]').describe('A list of locations that could not be reached.'),
}).describe('Response for the `ListCertificates` method.')

export type ListCertificatesResponse = typeof ListCertificatesResponseSchema.infer

export const ListDnsAuthorizationsResponseSchema = type({
  'dnsAuthorizations?': type(DnsAuthorizationSchema)
    .array()
    .describe('A list of dns authorizations for the parent resource.'),
  'nextPageToken?': type('string').describe(
    'If there might be more results than those appearing in this response, then `next_page_token` is included. To get the next set of results, call this method again using the value of `next_page_token` as `page_token`.',
  ),
  'unreachable?': type('string[]').describe('Locations that could not be reached.'),
}).describe('Response for the `ListDnsAuthorizations` method.')

export type ListDnsAuthorizationsResponse = typeof ListDnsAuthorizationsResponseSchema.infer

export const LocationSchema = type({
  'displayName?': type('string').describe(
    'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
  ),
  'labels?': type({ '[string]': 'string' }).describe(
    'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
  ),
  'locationId?': type('string').describe(
    'The canonical id for this location. For example: `"us-east1"`.',
  ),
  'metadata?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'Service-specific metadata. For example the available capacity at the given location.',
  ),
  'name?': type('string').describe(
    'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
  ),
}).describe('A resource that represents Google Cloud Platform location.')

export type Location = typeof LocationSchema.infer

export const ListLocationsResponseSchema = type({
  'locations?': type(LocationSchema)
    .array()
    .describe('A list of locations that matches the specified filter in the request.'),
  'nextPageToken?': type('string').describe('The standard List next-page token.'),
}).describe('The response message for Locations.ListLocations.')

export type ListLocationsResponse = typeof ListLocationsResponseSchema.infer

export const StatusSchema = type({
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

export type Status = typeof StatusSchema.infer

export const OperationSchema = type({
  'done?': type('boolean').describe(
    'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
  ),
  'error?': StatusSchema.describe(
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

export type Operation = typeof OperationSchema.infer

export const ListOperationsResponseSchema = type({
  'nextPageToken?': type('string').describe('The standard List next-page token.'),
  'operations?': type(OperationSchema)
    .array()
    .describe('A list of operations that matches the specified filter in the request.'),
}).describe('The response message for Operations.ListOperations.')

export type ListOperationsResponse = typeof ListOperationsResponseSchema.infer

export const TrustAnchorSchema = type({
  'pemCertificate?': type('string').describe(
    'PEM root certificate of the PKI used for validation. Each certificate provided in PEM format may occupy up to 5kB.',
  ),
}).describe('Defines a trust anchor.')

export type TrustAnchor = typeof TrustAnchorSchema.infer

export const TrustStoreSchema = type({
  'intermediateCas?': type(IntermediateCASchema)
    .array()
    .describe(
      'Set of intermediate CA certificates used for the path building phase of chain validation. The field is currently not supported if TrustConfig is used for the workload certificate feature.',
    ),
  'trustAnchors?': type(TrustAnchorSchema)
    .array()
    .describe(
      'List of Trust Anchors to be used while performing validation against a given TrustStore.',
    ),
}).describe('Defines a trust store.')

export type TrustStore = typeof TrustStoreSchema.infer

export const TrustConfigSchema = type({
  'createTime?': type('string').describe('Output only. The creation timestamp of a TrustConfig.'),
  'description?': type('string').describe(
    'One or more paragraphs of text description of a TrustConfig.',
  ),
  'etag?': type('string').describe(
    'This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
  ),
  'labels?': type({ '[string]': 'string' }).describe(
    'Set of labels associated with a TrustConfig.',
  ),
  'name?': type('string').describe(
    'A user-defined name of the trust config. TrustConfig names must be unique globally and match pattern `projects/*/locations/*/trustConfigs/*`.',
  ),
  'trustStores?': type(TrustStoreSchema)
    .array()
    .describe(
      'Set of trust stores to perform validation against. This field is supported when TrustConfig is configured with Load Balancers, currently not supported for SPIFFE certificate validation. Only one TrustStore specified is currently allowed.',
    ),
  'updateTime?': type('string').describe(
    'Output only. The last update timestamp of a TrustConfig.',
  ),
}).describe('Defines a trust config.')

export type TrustConfig = typeof TrustConfigSchema.infer

export const ListTrustConfigsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'If there might be more results than those appearing in this response, then `next_page_token` is included. To get the next set of results, call this method again using the value of `next_page_token` as `page_token`.',
  ),
  'trustConfigs?': type(TrustConfigSchema)
    .array()
    .describe('A list of TrustConfigs for the parent resource.'),
  'unreachable?': type('string[]').describe('Locations that could not be reached.'),
}).describe('Response for the `ListTrustConfigs` method.')

export type ListTrustConfigsResponse = typeof ListTrustConfigsResponseSchema.infer

export const OperationMetadataSchema = type({
  'apiVersion?': type('string').describe('API version used to start the operation.'),
  'createTime?': type('string').describe('The time the operation was created.'),
  'endTime?': type('string').describe('The time the operation finished running.'),
  'requestedCancellation?': type('boolean').describe(
    'Identifies whether the user has requested cancellation of the operation. Operations that have successfully been cancelled have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
  ),
  'statusMessage?': type('string').describe('Human-readable status of the operation, if any.'),
  'target?': type('string').describe(
    'Server-defined resource path for the target of the operation.',
  ),
  'verb?': type('string').describe('Name of the verb executed by the operation.'),
}).describe('Represents the metadata of the long-running operation. Output only.')

export type OperationMetadata = typeof OperationMetadataSchema.infer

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
    })['~standard'],
  },
  response: { '~standard': TrustConfigSchema['~standard'] },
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
      'etag?': 'string',
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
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
  json: { '~standard': TrustConfigSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1NameLocationsHandler = defineHandler({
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
  response: { '~standard': ListLocationsResponseSchema['~standard'] },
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
  response: { '~standard': ListOperationsResponseSchema['~standard'] },
})

export const postV1NameCancelHandler = defineHandler({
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
  json: { '~standard': CancelOperationRequestSchema['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const getV1ParentCertificateIssuanceConfigsHandler = defineHandler({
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
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListCertificateIssuanceConfigsResponseSchema['~standard'] },
})

export const postV1ParentCertificateIssuanceConfigsHandler = defineHandler({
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
      'certificateIssuanceConfigId?': 'string',
    })['~standard'],
  },
  json: { '~standard': CertificateIssuanceConfigSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1ParentCertificateMapEntriesHandler = defineHandler({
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
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListCertificateMapEntriesResponseSchema['~standard'] },
})

export const postV1ParentCertificateMapEntriesHandler = defineHandler({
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
      'certificateMapEntryId?': 'string',
    })['~standard'],
  },
  json: { '~standard': CertificateMapEntrySchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1ParentCertificateMapsHandler = defineHandler({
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
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListCertificateMapsResponseSchema['~standard'] },
})

export const postV1ParentCertificateMapsHandler = defineHandler({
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
      'certificateMapId?': 'string',
    })['~standard'],
  },
  json: { '~standard': CertificateMapSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1ParentCertificatesHandler = defineHandler({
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
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListCertificatesResponseSchema['~standard'] },
})

export const postV1ParentCertificatesHandler = defineHandler({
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
      'certificateId?': 'string',
    })['~standard'],
  },
  json: { '~standard': CertificateSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1ParentDnsAuthorizationsHandler = defineHandler({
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
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListDnsAuthorizationsResponseSchema['~standard'] },
})

export const postV1ParentDnsAuthorizationsHandler = defineHandler({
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
      'dnsAuthorizationId?': 'string',
    })['~standard'],
  },
  json: { '~standard': DnsAuthorizationSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1ParentTrustConfigsHandler = defineHandler({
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
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListTrustConfigsResponseSchema['~standard'] },
})

export const postV1ParentTrustConfigsHandler = defineHandler({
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
      'trustConfigId?': 'string',
    })['~standard'],
  },
  json: { '~standard': TrustConfigSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})
