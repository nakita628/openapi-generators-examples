import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AuthorizationAttemptInfoSchema = v.pipe(
  v.partial(
    v.object({
      details: v.pipe(
        v.string(),
        v.description(
          'Output only. Human readable explanation for reaching the state. Provided to help address the configuration issues. Not guaranteed to be stable. For programmatic access use FailureReason enum.',
        ),
        v.metadata({ readOnly: true }),
      ),
      domain: v.pipe(v.string(), v.description('Domain name of the authorization attempt.')),
      failureReason: v.pipe(
        v.picklist(['FAILURE_REASON_UNSPECIFIED', 'CONFIG', 'CAA', 'RATE_LIMITED']),
        v.description(
          'Output only. Reason for failure of the authorization attempt for the domain.',
        ),
        v.metadata({ readOnly: true }),
      ),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'AUTHORIZING', 'AUTHORIZED', 'FAILED']),
        v.description('Output only. State of the domain for managed certificate issuance.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('State of the latest attempt to authorize a domain for certificate issuance.'),
)

export type AuthorizationAttemptInfo = v.InferOutput<typeof AuthorizationAttemptInfoSchema>

export const CancelOperationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The request message for Operations.CancelOperation.'),
)

export type CancelOperationRequest = v.InferOutput<typeof CancelOperationRequestSchema>

export const ProvisioningIssueSchema = v.pipe(
  v.partial(
    v.object({
      details: v.pipe(
        v.string(),
        v.description(
          'Output only. Human readable explanation about the issue. Provided to help address the configuration issues. Not guaranteed to be stable. For programmatic access use Reason enum.',
        ),
        v.metadata({ readOnly: true }),
      ),
      reason: v.pipe(
        v.picklist(['REASON_UNSPECIFIED', 'AUTHORIZATION_ISSUE', 'RATE_LIMITED']),
        v.description('Output only. Reason for provisioning failures.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Information about issues with provisioning a Managed Certificate.'),
)

export type ProvisioningIssue = v.InferOutput<typeof ProvisioningIssueSchema>

export const ManagedCertificateSchema = v.pipe(
  v.partial(
    v.object({
      authorizationAttemptInfo: v.pipe(
        v.array(AuthorizationAttemptInfoSchema),
        v.description(
          'Output only. Detailed state of the latest authorization attempt for each domain specified for managed certificate resource.',
        ),
        v.metadata({ readOnly: true }),
      ),
      dnsAuthorizations: v.pipe(
        v.array(v.string()),
        v.description(
          'Immutable. Authorizations that will be used for performing domain authorization.',
        ),
      ),
      domains: v.pipe(
        v.array(v.string()),
        v.description(
          'Immutable. The domains for which a managed SSL certificate will be generated. Wildcard domains are only supported with DNS challenge resolution.',
        ),
      ),
      issuanceConfig: v.pipe(
        v.string(),
        v.description(
          'Immutable. The resource name for a CertificateIssuanceConfig used to configure private PKI certificates in the format `projects/*/locations/*/certificateIssuanceConfigs/*`. If this field is not set, the certificates will instead be publicly signed as documented at https://cloud.google.com/load-balancing/docs/ssl-certificates/google-managed-certs#caa.',
        ),
      ),
      provisioningIssue: v.pipe(
        ProvisioningIssueSchema,
        v.description(
          'Output only. Information about issues with provisioning a Managed Certificate.',
        ),
        v.metadata({ readOnly: true }),
      ),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'PROVISIONING', 'FAILED', 'ACTIVE']),
        v.description('Output only. State of the managed certificate resource.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    "Configuration and state of a Managed Certificate. Certificate Manager provisions and renews Managed Certificates automatically, for as long as it's authorized to do so.",
  ),
)

export type ManagedCertificate = v.InferOutput<typeof ManagedCertificateSchema>

export const SelfManagedCertificateSchema = v.pipe(
  v.partial(
    v.object({
      pemCertificate: v.pipe(
        v.string(),
        v.description(
          'Input only. The PEM-encoded certificate chain. Leaf certificate comes first, followed by intermediate ones if any.',
        ),
      ),
      pemPrivateKey: v.pipe(
        v.string(),
        v.description('Input only. The PEM-encoded private key of the leaf certificate.'),
      ),
    }),
  ),
  v.description(
    "Certificate data for a SelfManaged Certificate. SelfManaged Certificates are uploaded by the user. Updating such certificates before they expire remains the user's responsibility.",
  ),
)

export type SelfManagedCertificate = v.InferOutput<typeof SelfManagedCertificateSchema>

export const CertificateSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The creation timestamp of a Certificate.'),
        v.metadata({ readOnly: true }),
      ),
      description: v.pipe(
        v.string(),
        v.description('One or more paragraphs of text description of a certificate.'),
      ),
      expireTime: v.pipe(
        v.string(),
        v.description('Output only. The expiry timestamp of a Certificate.'),
        v.metadata({ readOnly: true }),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description('Set of labels associated with a Certificate.'),
      ),
      managed: v.pipe(
        ManagedCertificateSchema,
        v.description('If set, contains configuration and state of a managed certificate.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'A user-defined name of the certificate. Certificate names must be unique globally and match pattern `projects/*/locations/*/certificates/*`.',
        ),
      ),
      pemCertificate: v.pipe(
        v.string(),
        v.description('Output only. The PEM-encoded certificate chain.'),
        v.metadata({ readOnly: true }),
      ),
      sanDnsnames: v.pipe(
        v.array(v.string()),
        v.description(
          "Output only. The list of Subject Alternative Names of dnsName type defined in the certificate (see RFC 5280 4.2.1.6). Managed certificates that haven't been provisioned yet have this field populated with a value of the managed.domains field.",
        ),
        v.metadata({ readOnly: true }),
      ),
      scope: v.pipe(
        v.picklist(['DEFAULT', 'EDGE_CACHE']),
        v.description('Immutable. The scope of the certificate.'),
      ),
      selfManaged: v.pipe(
        SelfManagedCertificateSchema,
        v.description('If set, defines data of a self-managed certificate.'),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. The last update timestamp of a Certificate.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Defines TLS certificate.'),
)

export type Certificate = v.InferOutput<typeof CertificateSchema>

export const CertificateAuthorityServiceConfigSchema = v.pipe(
  v.partial(
    v.object({
      caPool: v.pipe(
        v.string(),
        v.description(
          'Required. A CA pool resource used to issue a certificate. The CA pool string has a relative resource path following the form "projects/{project}/locations/{location}/caPools/{ca_pool}".',
        ),
      ),
    }),
  ),
  v.description('Contains information required to contact CA service.'),
)

export type CertificateAuthorityServiceConfig = v.InferOutput<
  typeof CertificateAuthorityServiceConfigSchema
>

export const CertificateAuthorityConfigSchema = v.pipe(
  v.partial(
    v.object({
      certificateAuthorityServiceConfig: v.pipe(
        CertificateAuthorityServiceConfigSchema,
        v.description('Defines a CertificateAuthorityServiceConfig.'),
      ),
    }),
  ),
  v.description(
    'The CA that issues the workload certificate. It includes CA address, type, authentication to CA service, etc.',
  ),
)

export type CertificateAuthorityConfig = v.InferOutput<typeof CertificateAuthorityConfigSchema>

export const CertificateIssuanceConfigSchema = v.pipe(
  v.partial(
    v.object({
      certificateAuthorityConfig: v.pipe(
        CertificateAuthorityConfigSchema,
        v.description(
          'Required. The CA that issues the workload certificate. It includes the CA address, type, authentication to CA service, etc.',
        ),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The creation timestamp of a CertificateIssuanceConfig.'),
        v.metadata({ readOnly: true }),
      ),
      description: v.pipe(
        v.string(),
        v.description('One or more paragraphs of text description of a CertificateIssuanceConfig.'),
      ),
      keyAlgorithm: v.pipe(
        v.picklist(['KEY_ALGORITHM_UNSPECIFIED', 'RSA_2048', 'ECDSA_P256']),
        v.description('Required. The key algorithm to use when generating the private key.'),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description('Set of labels associated with a CertificateIssuanceConfig.'),
      ),
      lifetime: v.pipe(
        v.string(),
        v.description('Required. Workload certificate lifetime requested.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'A user-defined name of the certificate issuance config. CertificateIssuanceConfig names must be unique globally and match pattern `projects/*/locations/*/certificateIssuanceConfigs/*`.',
        ),
      ),
      rotationWindowPercentage: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Required. Specifies the percentage of elapsed time of the certificate lifetime to wait before renewing the certificate. Must be a number between 1-99, inclusive.',
        ),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. The last update timestamp of a CertificateIssuanceConfig.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('CertificateIssuanceConfig specifies how to issue and manage a certificate.'),
)

export type CertificateIssuanceConfig = v.InferOutput<typeof CertificateIssuanceConfigSchema>

export const IpConfigSchema = v.pipe(
  v.partial(
    v.object({
      ipAddress: v.pipe(
        v.string(),
        v.description('Output only. An external IP address.'),
        v.metadata({ readOnly: true }),
      ),
      ports: v.pipe(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295))),
        v.description('Output only. Ports.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Defines IP configuration where this Certificate Map is serving.'),
)

export type IpConfig = v.InferOutput<typeof IpConfigSchema>

export const GclbTargetSchema = v.pipe(
  v.partial(
    v.object({
      ipConfigs: v.pipe(
        v.array(IpConfigSchema),
        v.description(
          'Output only. IP configurations for this Target Proxy where the Certificate Map is serving.',
        ),
        v.metadata({ readOnly: true }),
      ),
      targetHttpsProxy: v.pipe(
        v.string(),
        v.description(
          'Output only. This field returns the resource name in the following format: `//compute.googleapis.com/projects/*/global/targetHttpsProxies/*`.',
        ),
        v.metadata({ readOnly: true }),
      ),
      targetSslProxy: v.pipe(
        v.string(),
        v.description(
          'Output only. This field returns the resource name in the following format: `//compute.googleapis.com/projects/*/global/targetSslProxies/*`.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Describes a Target Proxy that uses this Certificate Map.'),
)

export type GclbTarget = v.InferOutput<typeof GclbTargetSchema>

export const CertificateMapSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The creation timestamp of a Certificate Map.'),
        v.metadata({ readOnly: true }),
      ),
      description: v.pipe(
        v.string(),
        v.description('One or more paragraphs of text description of a certificate map.'),
      ),
      gclbTargets: v.pipe(
        v.array(GclbTargetSchema),
        v.description(
          "Output only. A list of GCLB targets that use this Certificate Map. A Target Proxy is only present on this list if it's attached to a Forwarding Rule.",
        ),
        v.metadata({ readOnly: true }),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description('Set of labels associated with a Certificate Map.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'A user-defined name of the Certificate Map. Certificate Map names must be unique globally and match pattern `projects/*/locations/*/certificateMaps/*`.',
        ),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. The update timestamp of a Certificate Map.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Defines a collection of certificate configurations.'),
)

export type CertificateMap = v.InferOutput<typeof CertificateMapSchema>

export const CertificateMapEntrySchema = v.pipe(
  v.partial(
    v.object({
      certificates: v.pipe(
        v.array(v.string()),
        v.description(
          'A set of Certificates defines for the given `hostname`. There can be defined up to four certificates in each Certificate Map Entry. Each certificate must match pattern `projects/*/locations/*/certificates/*`.',
        ),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The creation timestamp of a Certificate Map Entry.'),
        v.metadata({ readOnly: true }),
      ),
      description: v.pipe(
        v.string(),
        v.description('One or more paragraphs of text description of a certificate map entry.'),
      ),
      hostname: v.pipe(
        v.string(),
        v.description(
          'A Hostname (FQDN, e.g. `example.com`) or a wildcard hostname expression (`*.example.com`) for a set of hostnames with common suffix. Used as Server Name Indication (SNI) for selecting a proper certificate.',
        ),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description('Set of labels associated with a Certificate Map Entry.'),
      ),
      matcher: v.pipe(
        v.picklist(['MATCHER_UNSPECIFIED', 'PRIMARY']),
        v.description('A predefined matcher for particular cases, other than SNI selection.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'A user-defined name of the Certificate Map Entry. Certificate Map Entry names must be unique globally and match pattern `projects/*/locations/*/certificateMaps/*/certificateMapEntries/*`.',
        ),
      ),
      state: v.pipe(
        v.picklist(['SERVING_STATE_UNSPECIFIED', 'ACTIVE', 'PENDING']),
        v.description('Output only. A serving state of this Certificate Map Entry.'),
        v.metadata({ readOnly: true }),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. The update timestamp of a Certificate Map Entry.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Defines a certificate map entry.'),
)

export type CertificateMapEntry = v.InferOutput<typeof CertificateMapEntrySchema>

export const DnsResourceRecordSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(
        v.string(),
        v.description('Output only. Data of the DNS Resource Record.'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. Fully qualified name of the DNS Resource Record. e.g. `_acme-challenge.example.com`',
        ),
        v.metadata({ readOnly: true }),
      ),
      type: v.pipe(
        v.string(),
        v.description(
          'Output only. Type of the DNS Resource Record. Currently always set to "CNAME".',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'The structure describing the DNS Resource Record that needs to be added to DNS configuration for the authorization to be usable by certificate.',
  ),
)

export type DnsResourceRecord = v.InferOutput<typeof DnsResourceRecordSchema>

export const DnsAuthorizationSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The creation timestamp of a DnsAuthorization.'),
        v.metadata({ readOnly: true }),
      ),
      description: v.pipe(
        v.string(),
        v.description('One or more paragraphs of text description of a DnsAuthorization.'),
      ),
      dnsResourceRecord: v.pipe(
        DnsResourceRecordSchema,
        v.description(
          'Output only. DNS Resource Record that needs to be added to DNS configuration.',
        ),
        v.metadata({ readOnly: true }),
      ),
      domain: v.pipe(
        v.string(),
        v.description(
          'Required. Immutable. A domain that is being authorized. A DnsAuthorization resource covers a single domain and its wildcard, e.g. authorization for `example.com` can be used to issue certificates for `example.com` and `*.example.com`.',
        ),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description('Set of labels associated with a DnsAuthorization.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'A user-defined name of the dns authorization. DnsAuthorization names must be unique globally and match pattern `projects/*/locations/*/dnsAuthorizations/*`.',
        ),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. The last update timestamp of a DnsAuthorization.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'A DnsAuthorization resource describes a way to perform domain authorization for certificate issuance.',
  ),
)

export type DnsAuthorization = v.InferOutput<typeof DnsAuthorizationSchema>

export const EmptySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  ),
)

export type Empty = v.InferOutput<typeof EmptySchema>

export const IntermediateCASchema = v.pipe(
  v.partial(
    v.object({
      pemCertificate: v.pipe(
        v.string(),
        v.description(
          'PEM intermediate certificate used for building up paths for validation. Each certificate provided in PEM format may occupy up to 5kB.',
        ),
      ),
    }),
  ),
  v.description('Defines an intermediate CA.'),
)

export type IntermediateCA = v.InferOutput<typeof IntermediateCASchema>

export const ListCertificateIssuanceConfigsResponseSchema = v.pipe(
  v.partial(
    v.object({
      certificateIssuanceConfigs: v.pipe(
        v.array(CertificateIssuanceConfigSchema),
        v.description('A list of certificate configs for the parent resource.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'If there might be more results than those appearing in this response, then `next_page_token` is included. To get the next set of results, call this method again using the value of `next_page_token` as `page_token`.',
        ),
      ),
      unreachable: v.pipe(
        v.array(v.string()),
        v.description('Locations that could not be reached.'),
      ),
    }),
  ),
  v.description('Response for the `ListCertificateIssuanceConfigs` method.'),
)

export type ListCertificateIssuanceConfigsResponse = v.InferOutput<
  typeof ListCertificateIssuanceConfigsResponseSchema
>

export const ListCertificateMapEntriesResponseSchema = v.pipe(
  v.partial(
    v.object({
      certificateMapEntries: v.pipe(
        v.array(CertificateMapEntrySchema),
        v.description('A list of certificate map entries for the parent resource.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'If there might be more results than those appearing in this response, then `next_page_token` is included. To get the next set of results, call this method again using the value of `next_page_token` as `page_token`.',
        ),
      ),
      unreachable: v.pipe(
        v.array(v.string()),
        v.description('Locations that could not be reached.'),
      ),
    }),
  ),
  v.description('Response for the `ListCertificateMapEntries` method.'),
)

export type ListCertificateMapEntriesResponse = v.InferOutput<
  typeof ListCertificateMapEntriesResponseSchema
>

export const ListCertificateMapsResponseSchema = v.pipe(
  v.partial(
    v.object({
      certificateMaps: v.pipe(
        v.array(CertificateMapSchema),
        v.description('A list of certificate maps for the parent resource.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'If there might be more results than those appearing in this response, then `next_page_token` is included. To get the next set of results, call this method again using the value of `next_page_token` as `page_token`.',
        ),
      ),
      unreachable: v.pipe(
        v.array(v.string()),
        v.description('Locations that could not be reached.'),
      ),
    }),
  ),
  v.description('Response for the `ListCertificateMaps` method.'),
)

export type ListCertificateMapsResponse = v.InferOutput<typeof ListCertificateMapsResponseSchema>

export const ListCertificatesResponseSchema = v.pipe(
  v.partial(
    v.object({
      certificates: v.pipe(
        v.array(CertificateSchema),
        v.description('A list of certificates for the parent resource.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'If there might be more results than those appearing in this response, then `next_page_token` is included. To get the next set of results, call this method again using the value of `next_page_token` as `page_token`.',
        ),
      ),
      unreachable: v.pipe(
        v.array(v.string()),
        v.description('A list of locations that could not be reached.'),
      ),
    }),
  ),
  v.description('Response for the `ListCertificates` method.'),
)

export type ListCertificatesResponse = v.InferOutput<typeof ListCertificatesResponseSchema>

export const ListDnsAuthorizationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      dnsAuthorizations: v.pipe(
        v.array(DnsAuthorizationSchema),
        v.description('A list of dns authorizations for the parent resource.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'If there might be more results than those appearing in this response, then `next_page_token` is included. To get the next set of results, call this method again using the value of `next_page_token` as `page_token`.',
        ),
      ),
      unreachable: v.pipe(
        v.array(v.string()),
        v.description('Locations that could not be reached.'),
      ),
    }),
  ),
  v.description('Response for the `ListDnsAuthorizations` method.'),
)

export type ListDnsAuthorizationsResponse = v.InferOutput<
  typeof ListDnsAuthorizationsResponseSchema
>

export const LocationSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(
        v.string(),
        v.description(
          'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
        ),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
        ),
      ),
      locationId: v.pipe(
        v.string(),
        v.description('The canonical id for this location. For example: `"us-east1"`.'),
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
          'Service-specific metadata. For example the available capacity at the given location.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
        ),
      ),
    }),
  ),
  v.description('A resource that represents Google Cloud Platform location.'),
)

export type Location = v.InferOutput<typeof LocationSchema>

export const ListLocationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      locations: v.pipe(
        v.array(LocationSchema),
        v.description('A list of locations that matches the specified filter in the request.'),
      ),
      nextPageToken: v.pipe(v.string(), v.description('The standard List next-page token.')),
    }),
  ),
  v.description('The response message for Locations.ListLocations.'),
)

export type ListLocationsResponse = v.InferOutput<typeof ListLocationsResponseSchema>

export const StatusSchema = v.pipe(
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

export type Status = v.InferOutput<typeof StatusSchema>

export const OperationSchema = v.pipe(
  v.partial(
    v.object({
      done: v.pipe(
        v.boolean(),
        v.description(
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
        ),
      ),
      error: v.pipe(
        StatusSchema,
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

export type Operation = v.InferOutput<typeof OperationSchema>

export const ListOperationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(v.string(), v.description('The standard List next-page token.')),
      operations: v.pipe(
        v.array(OperationSchema),
        v.description('A list of operations that matches the specified filter in the request.'),
      ),
    }),
  ),
  v.description('The response message for Operations.ListOperations.'),
)

export type ListOperationsResponse = v.InferOutput<typeof ListOperationsResponseSchema>

export const TrustAnchorSchema = v.pipe(
  v.partial(
    v.object({
      pemCertificate: v.pipe(
        v.string(),
        v.description(
          'PEM root certificate of the PKI used for validation. Each certificate provided in PEM format may occupy up to 5kB.',
        ),
      ),
    }),
  ),
  v.description('Defines a trust anchor.'),
)

export type TrustAnchor = v.InferOutput<typeof TrustAnchorSchema>

export const TrustStoreSchema = v.pipe(
  v.partial(
    v.object({
      intermediateCas: v.pipe(
        v.array(IntermediateCASchema),
        v.description(
          'Set of intermediate CA certificates used for the path building phase of chain validation. The field is currently not supported if TrustConfig is used for the workload certificate feature.',
        ),
      ),
      trustAnchors: v.pipe(
        v.array(TrustAnchorSchema),
        v.description(
          'List of Trust Anchors to be used while performing validation against a given TrustStore.',
        ),
      ),
    }),
  ),
  v.description('Defines a trust store.'),
)

export type TrustStore = v.InferOutput<typeof TrustStoreSchema>

export const TrustConfigSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The creation timestamp of a TrustConfig.'),
        v.metadata({ readOnly: true }),
      ),
      description: v.pipe(
        v.string(),
        v.description('One or more paragraphs of text description of a TrustConfig.'),
      ),
      etag: v.pipe(
        v.string(),
        v.description(
          'This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
        ),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description('Set of labels associated with a TrustConfig.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'A user-defined name of the trust config. TrustConfig names must be unique globally and match pattern `projects/*/locations/*/trustConfigs/*`.',
        ),
      ),
      trustStores: v.pipe(
        v.array(TrustStoreSchema),
        v.description(
          'Set of trust stores to perform validation against. This field is supported when TrustConfig is configured with Load Balancers, currently not supported for SPIFFE certificate validation. Only one TrustStore specified is currently allowed.',
        ),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. The last update timestamp of a TrustConfig.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Defines a trust config.'),
)

export type TrustConfig = v.InferOutput<typeof TrustConfigSchema>

export const ListTrustConfigsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'If there might be more results than those appearing in this response, then `next_page_token` is included. To get the next set of results, call this method again using the value of `next_page_token` as `page_token`.',
        ),
      ),
      trustConfigs: v.pipe(
        v.array(TrustConfigSchema),
        v.description('A list of TrustConfigs for the parent resource.'),
      ),
      unreachable: v.pipe(
        v.array(v.string()),
        v.description('Locations that could not be reached.'),
      ),
    }),
  ),
  v.description('Response for the `ListTrustConfigs` method.'),
)

export type ListTrustConfigsResponse = v.InferOutput<typeof ListTrustConfigsResponseSchema>

export const OperationMetadataSchema = v.pipe(
  v.partial(
    v.object({
      apiVersion: v.pipe(v.string(), v.description('API version used to start the operation.')),
      createTime: v.pipe(v.string(), v.description('The time the operation was created.')),
      endTime: v.pipe(v.string(), v.description('The time the operation finished running.')),
      requestedCancellation: v.pipe(
        v.boolean(),
        v.description(
          'Identifies whether the user has requested cancellation of the operation. Operations that have successfully been cancelled have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
        ),
      ),
      statusMessage: v.pipe(
        v.string(),
        v.description('Human-readable status of the operation, if any.'),
      ),
      target: v.pipe(
        v.string(),
        v.description('Server-defined resource path for the target of the operation.'),
      ),
      verb: v.pipe(v.string(), v.description('Name of the verb executed by the operation.')),
    }),
  ),
  v.description('Represents the metadata of the long-running operation. Output only.'),
)

export type OperationMetadata = v.InferOutput<typeof OperationMetadataSchema>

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
    }),
  ),
  response: TrustConfigSchema,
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
      etag: v.string(),
    }),
  ),
  response: OperationSchema,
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
  json: TrustConfigSchema,
  response: OperationSchema,
})

export const getV1NameLocationsHandler = defineHandler({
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
  response: ListLocationsResponseSchema,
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
  response: ListOperationsResponseSchema,
})

export const postV1NameCancelHandler = defineHandler({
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
  json: CancelOperationRequestSchema,
  response: EmptySchema,
})

export const getV1ParentCertificateIssuanceConfigsHandler = defineHandler({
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
      orderBy: v.string(),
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
  response: ListCertificateIssuanceConfigsResponseSchema,
})

export const postV1ParentCertificateIssuanceConfigsHandler = defineHandler({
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
      certificateIssuanceConfigId: v.string(),
    }),
  ),
  json: CertificateIssuanceConfigSchema,
  response: OperationSchema,
})

export const getV1ParentCertificateMapEntriesHandler = defineHandler({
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
      orderBy: v.string(),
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
  response: ListCertificateMapEntriesResponseSchema,
})

export const postV1ParentCertificateMapEntriesHandler = defineHandler({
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
      certificateMapEntryId: v.string(),
    }),
  ),
  json: CertificateMapEntrySchema,
  response: OperationSchema,
})

export const getV1ParentCertificateMapsHandler = defineHandler({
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
      orderBy: v.string(),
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
  response: ListCertificateMapsResponseSchema,
})

export const postV1ParentCertificateMapsHandler = defineHandler({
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
      certificateMapId: v.string(),
    }),
  ),
  json: CertificateMapSchema,
  response: OperationSchema,
})

export const getV1ParentCertificatesHandler = defineHandler({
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
      orderBy: v.string(),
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
  response: ListCertificatesResponseSchema,
})

export const postV1ParentCertificatesHandler = defineHandler({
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
      certificateId: v.string(),
    }),
  ),
  json: CertificateSchema,
  response: OperationSchema,
})

export const getV1ParentDnsAuthorizationsHandler = defineHandler({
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
      orderBy: v.string(),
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
  response: ListDnsAuthorizationsResponseSchema,
})

export const postV1ParentDnsAuthorizationsHandler = defineHandler({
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
      dnsAuthorizationId: v.string(),
    }),
  ),
  json: DnsAuthorizationSchema,
  response: OperationSchema,
})

export const getV1ParentTrustConfigsHandler = defineHandler({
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
      orderBy: v.string(),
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
  response: ListTrustConfigsResponseSchema,
})

export const postV1ParentTrustConfigsHandler = defineHandler({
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
      trustConfigId: v.string(),
    }),
  ),
  json: TrustConfigSchema,
  response: OperationSchema,
})
