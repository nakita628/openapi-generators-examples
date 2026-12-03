import { t } from 'elysia'

export const AuthorizationAttemptInfoSchema = t.Object(
  {
    details: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Human readable explanation for reaching the state. Provided to help address the configuration issues. Not guaranteed to be stable. For programmatic access use FailureReason enum.',
        readOnly: true,
      }),
    ),
    domain: t.Optional(t.String({ description: 'Domain name of the authorization attempt.' })),
    failureReason: t.ReadonlyOptional(
      t.UnionEnum(['FAILURE_REASON_UNSPECIFIED', 'CONFIG', 'CAA', 'RATE_LIMITED'], {
        description: 'Output only. Reason for failure of the authorization attempt for the domain.',
        readOnly: true,
        default: undefined,
      }),
    ),
    state: t.ReadonlyOptional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'AUTHORIZING', 'AUTHORIZED', 'FAILED'], {
        description: 'Output only. State of the domain for managed certificate issuance.',
        readOnly: true,
        default: undefined,
      }),
    ),
  },
  { description: 'State of the latest attempt to authorize a domain for certificate issuance.' },
)

export const CancelOperationRequestSchema = t.Object(
  {},
  { description: 'The request message for Operations.CancelOperation.' },
)

export const ProvisioningIssueSchema = t.Object(
  {
    details: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Human readable explanation about the issue. Provided to help address the configuration issues. Not guaranteed to be stable. For programmatic access use Reason enum.',
        readOnly: true,
      }),
    ),
    reason: t.ReadonlyOptional(
      t.UnionEnum(['REASON_UNSPECIFIED', 'AUTHORIZATION_ISSUE', 'RATE_LIMITED'], {
        description: 'Output only. Reason for provisioning failures.',
        readOnly: true,
        default: undefined,
      }),
    ),
  },
  { description: 'Information about issues with provisioning a Managed Certificate.' },
)

export const ManagedCertificateSchema = t.Object(
  {
    authorizationAttemptInfo: t.ReadonlyOptional(
      t.Array(AuthorizationAttemptInfoSchema, {
        description:
          'Output only. Detailed state of the latest authorization attempt for each domain specified for managed certificate resource.',
        readOnly: true,
      }),
    ),
    dnsAuthorizations: t.Optional(
      t.Array(t.String(), {
        description:
          'Immutable. Authorizations that will be used for performing domain authorization.',
      }),
    ),
    domains: t.Optional(
      t.Array(t.String(), {
        description:
          'Immutable. The domains for which a managed SSL certificate will be generated. Wildcard domains are only supported with DNS challenge resolution.',
      }),
    ),
    issuanceConfig: t.Optional(
      t.String({
        description:
          'Immutable. The resource name for a CertificateIssuanceConfig used to configure private PKI certificates in the format `projects/*/locations/*/certificateIssuanceConfigs/*`. If this field is not set, the certificates will instead be publicly signed as documented at https://cloud.google.com/load-balancing/docs/ssl-certificates/google-managed-certs#caa.',
      }),
    ),
    provisioningIssue: t.ReadonlyOptional(ProvisioningIssueSchema),
    state: t.ReadonlyOptional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'PROVISIONING', 'FAILED', 'ACTIVE'], {
        description: 'Output only. State of the managed certificate resource.',
        readOnly: true,
        default: undefined,
      }),
    ),
  },
  {
    description:
      "Configuration and state of a Managed Certificate. Certificate Manager provisions and renews Managed Certificates automatically, for as long as it's authorized to do so.",
  },
)

export const SelfManagedCertificateSchema = t.Object(
  {
    pemCertificate: t.Optional(
      t.String({
        description:
          'Input only. The PEM-encoded certificate chain. Leaf certificate comes first, followed by intermediate ones if any.',
      }),
    ),
    pemPrivateKey: t.Optional(
      t.String({ description: 'Input only. The PEM-encoded private key of the leaf certificate.' }),
    ),
  },
  {
    description:
      "Certificate data for a SelfManaged Certificate. SelfManaged Certificates are uploaded by the user. Updating such certificates before they expire remains the user's responsibility.",
  },
)

export const CertificateSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The creation timestamp of a Certificate.',
        readOnly: true,
      }),
    ),
    description: t.Optional(
      t.String({ description: 'One or more paragraphs of text description of a certificate.' }),
    ),
    expireTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The expiry timestamp of a Certificate.',
        readOnly: true,
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'Set of labels associated with a Certificate.',
      }),
    ),
    managed: t.Optional(ManagedCertificateSchema),
    name: t.Optional(
      t.String({
        description:
          'A user-defined name of the certificate. Certificate names must be unique globally and match pattern `projects/*/locations/*/certificates/*`.',
      }),
    ),
    pemCertificate: t.ReadonlyOptional(
      t.String({ description: 'Output only. The PEM-encoded certificate chain.', readOnly: true }),
    ),
    sanDnsnames: t.ReadonlyOptional(
      t.Array(t.String(), {
        description:
          "Output only. The list of Subject Alternative Names of dnsName type defined in the certificate (see RFC 5280 4.2.1.6). Managed certificates that haven't been provisioned yet have this field populated with a value of the managed.domains field.",
        readOnly: true,
      }),
    ),
    scope: t.Optional(
      t.UnionEnum(['DEFAULT', 'EDGE_CACHE'], {
        description: 'Immutable. The scope of the certificate.',
        default: undefined,
      }),
    ),
    selfManaged: t.Optional(SelfManagedCertificateSchema),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The last update timestamp of a Certificate.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Defines TLS certificate.' },
)

export const CertificateAuthorityServiceConfigSchema = t.Object(
  {
    caPool: t.Optional(
      t.String({
        description:
          'Required. A CA pool resource used to issue a certificate. The CA pool string has a relative resource path following the form "projects/{project}/locations/{location}/caPools/{ca_pool}".',
      }),
    ),
  },
  { description: 'Contains information required to contact CA service.' },
)

export const CertificateAuthorityConfigSchema = t.Object(
  { certificateAuthorityServiceConfig: t.Optional(CertificateAuthorityServiceConfigSchema) },
  {
    description:
      'The CA that issues the workload certificate. It includes CA address, type, authentication to CA service, etc.',
  },
)

export const CertificateIssuanceConfigSchema = t.Object(
  {
    certificateAuthorityConfig: t.Optional(CertificateAuthorityConfigSchema),
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The creation timestamp of a CertificateIssuanceConfig.',
        readOnly: true,
      }),
    ),
    description: t.Optional(
      t.String({
        description: 'One or more paragraphs of text description of a CertificateIssuanceConfig.',
      }),
    ),
    keyAlgorithm: t.Optional(
      t.UnionEnum(['KEY_ALGORITHM_UNSPECIFIED', 'RSA_2048', 'ECDSA_P256'], {
        description: 'Required. The key algorithm to use when generating the private key.',
        default: undefined,
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'Set of labels associated with a CertificateIssuanceConfig.',
      }),
    ),
    lifetime: t.Optional(
      t.String({ description: 'Required. Workload certificate lifetime requested.' }),
    ),
    name: t.Optional(
      t.String({
        description:
          'A user-defined name of the certificate issuance config. CertificateIssuanceConfig names must be unique globally and match pattern `projects/*/locations/*/certificateIssuanceConfigs/*`.',
      }),
    ),
    rotationWindowPercentage: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Required. Specifies the percentage of elapsed time of the certificate lifetime to wait before renewing the certificate. Must be a number between 1-99, inclusive.',
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The last update timestamp of a CertificateIssuanceConfig.',
        readOnly: true,
      }),
    ),
  },
  { description: 'CertificateIssuanceConfig specifies how to issue and manage a certificate.' },
)

export const IpConfigSchema = t.Object(
  {
    ipAddress: t.ReadonlyOptional(
      t.String({ description: 'Output only. An external IP address.', readOnly: true }),
    ),
    ports: t.ReadonlyOptional(
      t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }), {
        description: 'Output only. Ports.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Defines IP configuration where this Certificate Map is serving.' },
)

export const GclbTargetSchema = t.Object(
  {
    ipConfigs: t.ReadonlyOptional(
      t.Array(IpConfigSchema, {
        description:
          'Output only. IP configurations for this Target Proxy where the Certificate Map is serving.',
        readOnly: true,
      }),
    ),
    targetHttpsProxy: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. This field returns the resource name in the following format: `//compute.googleapis.com/projects/*/global/targetHttpsProxies/*`.',
        readOnly: true,
      }),
    ),
    targetSslProxy: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. This field returns the resource name in the following format: `//compute.googleapis.com/projects/*/global/targetSslProxies/*`.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Describes a Target Proxy that uses this Certificate Map.' },
)

export const CertificateMapSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The creation timestamp of a Certificate Map.',
        readOnly: true,
      }),
    ),
    description: t.Optional(
      t.String({ description: 'One or more paragraphs of text description of a certificate map.' }),
    ),
    gclbTargets: t.ReadonlyOptional(
      t.Array(GclbTargetSchema, {
        description:
          "Output only. A list of GCLB targets that use this Certificate Map. A Target Proxy is only present on this list if it's attached to a Forwarding Rule.",
        readOnly: true,
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'Set of labels associated with a Certificate Map.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'A user-defined name of the Certificate Map. Certificate Map names must be unique globally and match pattern `projects/*/locations/*/certificateMaps/*`.',
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The update timestamp of a Certificate Map.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Defines a collection of certificate configurations.' },
)

export const CertificateMapEntrySchema = t.Object(
  {
    certificates: t.Optional(
      t.Array(t.String(), {
        description:
          'A set of Certificates defines for the given `hostname`. There can be defined up to four certificates in each Certificate Map Entry. Each certificate must match pattern `projects/*/locations/*/certificates/*`.',
      }),
    ),
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The creation timestamp of a Certificate Map Entry.',
        readOnly: true,
      }),
    ),
    description: t.Optional(
      t.String({
        description: 'One or more paragraphs of text description of a certificate map entry.',
      }),
    ),
    hostname: t.Optional(
      t.String({
        description:
          'A Hostname (FQDN, e.g. `example.com`) or a wildcard hostname expression (`*.example.com`) for a set of hostnames with common suffix. Used as Server Name Indication (SNI) for selecting a proper certificate.',
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'Set of labels associated with a Certificate Map Entry.',
      }),
    ),
    matcher: t.Optional(
      t.UnionEnum(['MATCHER_UNSPECIFIED', 'PRIMARY'], {
        description: 'A predefined matcher for particular cases, other than SNI selection.',
        default: undefined,
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'A user-defined name of the Certificate Map Entry. Certificate Map Entry names must be unique globally and match pattern `projects/*/locations/*/certificateMaps/*/certificateMapEntries/*`.',
      }),
    ),
    state: t.ReadonlyOptional(
      t.UnionEnum(['SERVING_STATE_UNSPECIFIED', 'ACTIVE', 'PENDING'], {
        description: 'Output only. A serving state of this Certificate Map Entry.',
        readOnly: true,
        default: undefined,
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The update timestamp of a Certificate Map Entry.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Defines a certificate map entry.' },
)

export const DnsResourceRecordSchema = t.Object(
  {
    data: t.ReadonlyOptional(
      t.String({ description: 'Output only. Data of the DNS Resource Record.', readOnly: true }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Fully qualified name of the DNS Resource Record. e.g. `_acme-challenge.example.com`',
        readOnly: true,
      }),
    ),
    type: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Type of the DNS Resource Record. Currently always set to "CNAME".',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'The structure describing the DNS Resource Record that needs to be added to DNS configuration for the authorization to be usable by certificate.',
  },
)

export const DnsAuthorizationSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The creation timestamp of a DnsAuthorization.',
        readOnly: true,
      }),
    ),
    description: t.Optional(
      t.String({
        description: 'One or more paragraphs of text description of a DnsAuthorization.',
      }),
    ),
    dnsResourceRecord: t.ReadonlyOptional(DnsResourceRecordSchema),
    domain: t.Optional(
      t.String({
        description:
          'Required. Immutable. A domain that is being authorized. A DnsAuthorization resource covers a single domain and its wildcard, e.g. authorization for `example.com` can be used to issue certificates for `example.com` and `*.example.com`.',
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'Set of labels associated with a DnsAuthorization.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'A user-defined name of the dns authorization. DnsAuthorization names must be unique globally and match pattern `projects/*/locations/*/dnsAuthorizations/*`.',
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The last update timestamp of a DnsAuthorization.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'A DnsAuthorization resource describes a way to perform domain authorization for certificate issuance.',
  },
)

export const EmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export const IntermediateCASchema = t.Object(
  {
    pemCertificate: t.Optional(
      t.String({
        description:
          'PEM intermediate certificate used for building up paths for validation. Each certificate provided in PEM format may occupy up to 5kB.',
      }),
    ),
  },
  { description: 'Defines an intermediate CA.' },
)

export const ListCertificateIssuanceConfigsResponseSchema = t.Object(
  {
    certificateIssuanceConfigs: t.Optional(
      t.Array(CertificateIssuanceConfigSchema, {
        description: 'A list of certificate configs for the parent resource.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'If there might be more results than those appearing in this response, then `next_page_token` is included. To get the next set of results, call this method again using the value of `next_page_token` as `page_token`.',
      }),
    ),
    unreachable: t.Optional(
      t.Array(t.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  { description: 'Response for the `ListCertificateIssuanceConfigs` method.' },
)

export const ListCertificateMapEntriesResponseSchema = t.Object(
  {
    certificateMapEntries: t.Optional(
      t.Array(CertificateMapEntrySchema, {
        description: 'A list of certificate map entries for the parent resource.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'If there might be more results than those appearing in this response, then `next_page_token` is included. To get the next set of results, call this method again using the value of `next_page_token` as `page_token`.',
      }),
    ),
    unreachable: t.Optional(
      t.Array(t.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  { description: 'Response for the `ListCertificateMapEntries` method.' },
)

export const ListCertificateMapsResponseSchema = t.Object(
  {
    certificateMaps: t.Optional(
      t.Array(CertificateMapSchema, {
        description: 'A list of certificate maps for the parent resource.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'If there might be more results than those appearing in this response, then `next_page_token` is included. To get the next set of results, call this method again using the value of `next_page_token` as `page_token`.',
      }),
    ),
    unreachable: t.Optional(
      t.Array(t.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  { description: 'Response for the `ListCertificateMaps` method.' },
)

export const ListCertificatesResponseSchema = t.Object(
  {
    certificates: t.Optional(
      t.Array(CertificateSchema, {
        description: 'A list of certificates for the parent resource.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'If there might be more results than those appearing in this response, then `next_page_token` is included. To get the next set of results, call this method again using the value of `next_page_token` as `page_token`.',
      }),
    ),
    unreachable: t.Optional(
      t.Array(t.String(), { description: 'A list of locations that could not be reached.' }),
    ),
  },
  { description: 'Response for the `ListCertificates` method.' },
)

export const ListDnsAuthorizationsResponseSchema = t.Object(
  {
    dnsAuthorizations: t.Optional(
      t.Array(DnsAuthorizationSchema, {
        description: 'A list of dns authorizations for the parent resource.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'If there might be more results than those appearing in this response, then `next_page_token` is included. To get the next set of results, call this method again using the value of `next_page_token` as `page_token`.',
      }),
    ),
    unreachable: t.Optional(
      t.Array(t.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  { description: 'Response for the `ListDnsAuthorizations` method.' },
)

export const LocationSchema = t.Object(
  {
    displayName: t.Optional(
      t.String({
        description:
          'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
      }),
    ),
    locationId: t.Optional(
      t.String({ description: 'The canonical id for this location. For example: `"us-east1"`.' }),
    ),
    metadata: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Service-specific metadata. For example the available capacity at the given location.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
      }),
    ),
  },
  { description: 'A resource that represents Google Cloud Platform location.' },
)

export const ListLocationsResponseSchema = t.Object(
  {
    locations: t.Optional(
      t.Array(LocationSchema, {
        description: 'A list of locations that matches the specified filter in the request.',
      }),
    ),
    nextPageToken: t.Optional(t.String({ description: 'The standard List next-page token.' })),
  },
  { description: 'The response message for Locations.ListLocations.' },
)

export const StatusSchema = t.Object(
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

export const OperationSchema = t.Object(
  {
    done: t.Optional(
      t.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: t.Optional(StatusSchema),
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

export const ListOperationsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(t.String({ description: 'The standard List next-page token.' })),
    operations: t.Optional(
      t.Array(OperationSchema, {
        description: 'A list of operations that matches the specified filter in the request.',
      }),
    ),
  },
  { description: 'The response message for Operations.ListOperations.' },
)

export const TrustAnchorSchema = t.Object(
  {
    pemCertificate: t.Optional(
      t.String({
        description:
          'PEM root certificate of the PKI used for validation. Each certificate provided in PEM format may occupy up to 5kB.',
      }),
    ),
  },
  { description: 'Defines a trust anchor.' },
)

export const TrustStoreSchema = t.Object(
  {
    intermediateCas: t.Optional(
      t.Array(IntermediateCASchema, {
        description:
          'Set of intermediate CA certificates used for the path building phase of chain validation. The field is currently not supported if TrustConfig is used for the workload certificate feature.',
      }),
    ),
    trustAnchors: t.Optional(
      t.Array(TrustAnchorSchema, {
        description:
          'List of Trust Anchors to be used while performing validation against a given TrustStore.',
      }),
    ),
  },
  { description: 'Defines a trust store.' },
)

export const TrustConfigSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The creation timestamp of a TrustConfig.',
        readOnly: true,
      }),
    ),
    description: t.Optional(
      t.String({ description: 'One or more paragraphs of text description of a TrustConfig.' }),
    ),
    etag: t.Optional(
      t.String({
        description:
          'This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'Set of labels associated with a TrustConfig.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'A user-defined name of the trust config. TrustConfig names must be unique globally and match pattern `projects/*/locations/*/trustConfigs/*`.',
      }),
    ),
    trustStores: t.Optional(
      t.Array(TrustStoreSchema, {
        description:
          'Set of trust stores to perform validation against. This field is supported when TrustConfig is configured with Load Balancers, currently not supported for SPIFFE certificate validation. Only one TrustStore specified is currently allowed.',
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The last update timestamp of a TrustConfig.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Defines a trust config.' },
)

export const ListTrustConfigsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'If there might be more results than those appearing in this response, then `next_page_token` is included. To get the next set of results, call this method again using the value of `next_page_token` as `page_token`.',
      }),
    ),
    trustConfigs: t.Optional(
      t.Array(TrustConfigSchema, {
        description: 'A list of TrustConfigs for the parent resource.',
      }),
    ),
    unreachable: t.Optional(
      t.Array(t.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  { description: 'Response for the `ListTrustConfigs` method.' },
)

export const OperationMetadataSchema = t.Object(
  {
    apiVersion: t.Optional(t.String({ description: 'API version used to start the operation.' })),
    createTime: t.Optional(t.String({ description: 'The time the operation was created.' })),
    endTime: t.Optional(t.String({ description: 'The time the operation finished running.' })),
    requestedCancellation: t.Optional(
      t.Boolean({
        description:
          'Identifies whether the user has requested cancellation of the operation. Operations that have successfully been cancelled have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
      }),
    ),
    statusMessage: t.Optional(
      t.String({ description: 'Human-readable status of the operation, if any.' }),
    ),
    target: t.Optional(
      t.String({ description: 'Server-defined resource path for the target of the operation.' }),
    ),
    verb: t.Optional(t.String({ description: 'Name of the verb executed by the operation.' })),
  },
  { description: 'Represents the metadata of the long-running operation. Output only.' },
)
