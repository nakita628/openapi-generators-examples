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

export const AuthorizationAttemptInfoSchema = Type.Object(
  {
    details: Type.Optional(
      Type.String({
        description:
          'Output only. Human readable explanation for reaching the state. Provided to help address the configuration issues. Not guaranteed to be stable. For programmatic access use FailureReason enum.',
        readOnly: true,
      }),
    ),
    domain: Type.Optional(
      Type.String({ description: 'Domain name of the authorization attempt.' }),
    ),
    failureReason: Type.Optional(
      Type.Union(
        [
          Type.Literal('FAILURE_REASON_UNSPECIFIED'),
          Type.Literal('CONFIG'),
          Type.Literal('CAA'),
          Type.Literal('RATE_LIMITED'),
        ],
        {
          description:
            'Output only. Reason for failure of the authorization attempt for the domain.',
          readOnly: true,
        },
      ),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('AUTHORIZING'),
          Type.Literal('AUTHORIZED'),
          Type.Literal('FAILED'),
        ],
        {
          description: 'Output only. State of the domain for managed certificate issuance.',
          readOnly: true,
        },
      ),
    ),
  },
  {
    ref: 'AuthorizationAttemptInfo',
    description: 'State of the latest attempt to authorize a domain for certificate issuance.',
  },
)

export type AuthorizationAttemptInfo = Static<typeof AuthorizationAttemptInfoSchema>

export const CancelOperationRequestSchema = Type.Object(
  {},
  {
    ref: 'CancelOperationRequest',
    description: 'The request message for Operations.CancelOperation.',
  },
)

export type CancelOperationRequest = Static<typeof CancelOperationRequestSchema>

export const ProvisioningIssueSchema = Type.Object(
  {
    details: Type.Optional(
      Type.String({
        description:
          'Output only. Human readable explanation about the issue. Provided to help address the configuration issues. Not guaranteed to be stable. For programmatic access use Reason enum.',
        readOnly: true,
      }),
    ),
    reason: Type.Optional(
      Type.Union(
        [
          Type.Literal('REASON_UNSPECIFIED'),
          Type.Literal('AUTHORIZATION_ISSUE'),
          Type.Literal('RATE_LIMITED'),
        ],
        { description: 'Output only. Reason for provisioning failures.', readOnly: true },
      ),
    ),
  },
  {
    ref: 'ProvisioningIssue',
    description: 'Information about issues with provisioning a Managed Certificate.',
  },
)

export type ProvisioningIssue = Static<typeof ProvisioningIssueSchema>

export const ManagedCertificateSchema = Type.Object(
  {
    authorizationAttemptInfo: Type.Optional(
      Type.Array(AuthorizationAttemptInfoSchema, {
        description:
          'Output only. Detailed state of the latest authorization attempt for each domain specified for managed certificate resource.',
        readOnly: true,
      }),
    ),
    dnsAuthorizations: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Immutable. Authorizations that will be used for performing domain authorization.',
      }),
    ),
    domains: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Immutable. The domains for which a managed SSL certificate will be generated. Wildcard domains are only supported with DNS challenge resolution.',
      }),
    ),
    issuanceConfig: Type.Optional(
      Type.String({
        description:
          'Immutable. The resource name for a CertificateIssuanceConfig used to configure private PKI certificates in the format `projects/*/locations/*/certificateIssuanceConfigs/*`. If this field is not set, the certificates will instead be publicly signed as documented at https://cloud.google.com/load-balancing/docs/ssl-certificates/google-managed-certs#caa.',
      }),
    ),
    provisioningIssue: Type.Optional(ProvisioningIssueSchema),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('PROVISIONING'),
          Type.Literal('FAILED'),
          Type.Literal('ACTIVE'),
        ],
        { description: 'Output only. State of the managed certificate resource.', readOnly: true },
      ),
    ),
  },
  {
    ref: 'ManagedCertificate',
    description:
      "Configuration and state of a Managed Certificate. Certificate Manager provisions and renews Managed Certificates automatically, for as long as it's authorized to do so.",
  },
)

export type ManagedCertificate = Static<typeof ManagedCertificateSchema>

export const SelfManagedCertificateSchema = Type.Object(
  {
    pemCertificate: Type.Optional(
      Type.String({
        description:
          'Input only. The PEM-encoded certificate chain. Leaf certificate comes first, followed by intermediate ones if any.',
      }),
    ),
    pemPrivateKey: Type.Optional(
      Type.String({
        description: 'Input only. The PEM-encoded private key of the leaf certificate.',
      }),
    ),
  },
  {
    ref: 'SelfManagedCertificate',
    description:
      "Certificate data for a SelfManaged Certificate. SelfManaged Certificates are uploaded by the user. Updating such certificates before they expire remains the user's responsibility.",
  },
)

export type SelfManagedCertificate = Static<typeof SelfManagedCertificateSchema>

export const CertificateSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The creation timestamp of a Certificate.',
        readOnly: true,
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'One or more paragraphs of text description of a certificate.' }),
    ),
    expireTime: Type.Optional(
      Type.String({
        description: 'Output only. The expiry timestamp of a Certificate.',
        readOnly: true,
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Set of labels associated with a Certificate.',
      }),
    ),
    managed: Type.Optional(ManagedCertificateSchema),
    name: Type.Optional(
      Type.String({
        description:
          'A user-defined name of the certificate. Certificate names must be unique globally and match pattern `projects/*/locations/*/certificates/*`.',
      }),
    ),
    pemCertificate: Type.Optional(
      Type.String({
        description: 'Output only. The PEM-encoded certificate chain.',
        readOnly: true,
      }),
    ),
    sanDnsnames: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "Output only. The list of Subject Alternative Names of dnsName type defined in the certificate (see RFC 5280 4.2.1.6). Managed certificates that haven't been provisioned yet have this field populated with a value of the managed.domains field.",
        readOnly: true,
      }),
    ),
    scope: Type.Optional(
      Type.Union([Type.Literal('DEFAULT'), Type.Literal('EDGE_CACHE')], {
        description: 'Immutable. The scope of the certificate.',
      }),
    ),
    selfManaged: Type.Optional(SelfManagedCertificateSchema),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. The last update timestamp of a Certificate.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'Certificate', description: 'Defines TLS certificate.' },
)

export type Certificate = Static<typeof CertificateSchema>

export const CertificateAuthorityServiceConfigSchema = Type.Object(
  {
    caPool: Type.Optional(
      Type.String({
        description:
          'Required. A CA pool resource used to issue a certificate. The CA pool string has a relative resource path following the form "projects/{project}/locations/{location}/caPools/{ca_pool}".',
      }),
    ),
  },
  {
    ref: 'CertificateAuthorityServiceConfig',
    description: 'Contains information required to contact CA service.',
  },
)

export type CertificateAuthorityServiceConfig = Static<
  typeof CertificateAuthorityServiceConfigSchema
>

export const CertificateAuthorityConfigSchema = Type.Object(
  { certificateAuthorityServiceConfig: Type.Optional(CertificateAuthorityServiceConfigSchema) },
  {
    ref: 'CertificateAuthorityConfig',
    description:
      'The CA that issues the workload certificate. It includes CA address, type, authentication to CA service, etc.',
  },
)

export type CertificateAuthorityConfig = Static<typeof CertificateAuthorityConfigSchema>

export const CertificateIssuanceConfigSchema = Type.Object(
  {
    certificateAuthorityConfig: Type.Optional(CertificateAuthorityConfigSchema),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The creation timestamp of a CertificateIssuanceConfig.',
        readOnly: true,
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'One or more paragraphs of text description of a CertificateIssuanceConfig.',
      }),
    ),
    keyAlgorithm: Type.Optional(
      Type.Union(
        [
          Type.Literal('KEY_ALGORITHM_UNSPECIFIED'),
          Type.Literal('RSA_2048'),
          Type.Literal('ECDSA_P256'),
        ],
        { description: 'Required. The key algorithm to use when generating the private key.' },
      ),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Set of labels associated with a CertificateIssuanceConfig.',
      }),
    ),
    lifetime: Type.Optional(
      Type.String({ description: 'Required. Workload certificate lifetime requested.' }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'A user-defined name of the certificate issuance config. CertificateIssuanceConfig names must be unique globally and match pattern `projects/*/locations/*/certificateIssuanceConfigs/*`.',
      }),
    ),
    rotationWindowPercentage: Type.Optional(
      Type.Integer({
        description:
          'Required. Specifies the percentage of elapsed time of the certificate lifetime to wait before renewing the certificate. Must be a number between 1-99, inclusive.',
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. The last update timestamp of a CertificateIssuanceConfig.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'CertificateIssuanceConfig',
    description: 'CertificateIssuanceConfig specifies how to issue and manage a certificate.',
  },
)

export type CertificateIssuanceConfig = Static<typeof CertificateIssuanceConfigSchema>

export const IpConfigSchema = Type.Object(
  {
    ipAddress: Type.Optional(
      Type.String({ description: 'Output only. An external IP address.', readOnly: true }),
    ),
    ports: Type.Optional(
      Type.Array(Type.Integer(), { description: 'Output only. Ports.', readOnly: true }),
    ),
  },
  {
    ref: 'IpConfig',
    description: 'Defines IP configuration where this Certificate Map is serving.',
  },
)

export type IpConfig = Static<typeof IpConfigSchema>

export const GclbTargetSchema = Type.Object(
  {
    ipConfigs: Type.Optional(
      Type.Array(IpConfigSchema, {
        description:
          'Output only. IP configurations for this Target Proxy where the Certificate Map is serving.',
        readOnly: true,
      }),
    ),
    targetHttpsProxy: Type.Optional(
      Type.String({
        description:
          'Output only. This field returns the resource name in the following format: `//compute.googleapis.com/projects/*/global/targetHttpsProxies/*`.',
        readOnly: true,
      }),
    ),
    targetSslProxy: Type.Optional(
      Type.String({
        description:
          'Output only. This field returns the resource name in the following format: `//compute.googleapis.com/projects/*/global/targetSslProxies/*`.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'GclbTarget', description: 'Describes a Target Proxy that uses this Certificate Map.' },
)

export type GclbTarget = Static<typeof GclbTargetSchema>

export const CertificateMapSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The creation timestamp of a Certificate Map.',
        readOnly: true,
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'One or more paragraphs of text description of a certificate map.',
      }),
    ),
    gclbTargets: Type.Optional(
      Type.Array(GclbTargetSchema, {
        description:
          "Output only. A list of GCLB targets that use this Certificate Map. A Target Proxy is only present on this list if it's attached to a Forwarding Rule.",
        readOnly: true,
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Set of labels associated with a Certificate Map.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'A user-defined name of the Certificate Map. Certificate Map names must be unique globally and match pattern `projects/*/locations/*/certificateMaps/*`.',
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. The update timestamp of a Certificate Map.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'CertificateMap', description: 'Defines a collection of certificate configurations.' },
)

export type CertificateMap = Static<typeof CertificateMapSchema>

export const CertificateMapEntrySchema = Type.Object(
  {
    certificates: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A set of Certificates defines for the given `hostname`. There can be defined up to four certificates in each Certificate Map Entry. Each certificate must match pattern `projects/*/locations/*/certificates/*`.',
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The creation timestamp of a Certificate Map Entry.',
        readOnly: true,
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'One or more paragraphs of text description of a certificate map entry.',
      }),
    ),
    hostname: Type.Optional(
      Type.String({
        description:
          'A Hostname (FQDN, e.g. `example.com`) or a wildcard hostname expression (`*.example.com`) for a set of hostnames with common suffix. Used as Server Name Indication (SNI) for selecting a proper certificate.',
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Set of labels associated with a Certificate Map Entry.',
      }),
    ),
    matcher: Type.Optional(
      Type.Union([Type.Literal('MATCHER_UNSPECIFIED'), Type.Literal('PRIMARY')], {
        description: 'A predefined matcher for particular cases, other than SNI selection.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'A user-defined name of the Certificate Map Entry. Certificate Map Entry names must be unique globally and match pattern `projects/*/locations/*/certificateMaps/*/certificateMapEntries/*`.',
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('SERVING_STATE_UNSPECIFIED'),
          Type.Literal('ACTIVE'),
          Type.Literal('PENDING'),
        ],
        {
          description: 'Output only. A serving state of this Certificate Map Entry.',
          readOnly: true,
        },
      ),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. The update timestamp of a Certificate Map Entry.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'CertificateMapEntry', description: 'Defines a certificate map entry.' },
)

export type CertificateMapEntry = Static<typeof CertificateMapEntrySchema>

export const DnsResourceRecordSchema = Type.Object(
  {
    data: Type.Optional(
      Type.String({ description: 'Output only. Data of the DNS Resource Record.', readOnly: true }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. Fully qualified name of the DNS Resource Record. e.g. `_acme-challenge.example.com`',
        readOnly: true,
      }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'Output only. Type of the DNS Resource Record. Currently always set to "CNAME".',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'DnsResourceRecord',
    description:
      'The structure describing the DNS Resource Record that needs to be added to DNS configuration for the authorization to be usable by certificate.',
  },
)

export type DnsResourceRecord = Static<typeof DnsResourceRecordSchema>

export const DnsAuthorizationSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The creation timestamp of a DnsAuthorization.',
        readOnly: true,
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'One or more paragraphs of text description of a DnsAuthorization.',
      }),
    ),
    dnsResourceRecord: Type.Optional(DnsResourceRecordSchema),
    domain: Type.Optional(
      Type.String({
        description:
          'Required. Immutable. A domain that is being authorized. A DnsAuthorization resource covers a single domain and its wildcard, e.g. authorization for `example.com` can be used to issue certificates for `example.com` and `*.example.com`.',
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Set of labels associated with a DnsAuthorization.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'A user-defined name of the dns authorization. DnsAuthorization names must be unique globally and match pattern `projects/*/locations/*/dnsAuthorizations/*`.',
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. The last update timestamp of a DnsAuthorization.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'DnsAuthorization',
    description:
      'A DnsAuthorization resource describes a way to perform domain authorization for certificate issuance.',
  },
)

export type DnsAuthorization = Static<typeof DnsAuthorizationSchema>

export const EmptySchema = Type.Object(
  {},
  {
    ref: 'Empty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type Empty = Static<typeof EmptySchema>

export const IntermediateCASchema = Type.Object(
  {
    pemCertificate: Type.Optional(
      Type.String({
        description:
          'PEM intermediate certificate used for building up paths for validation. Each certificate provided in PEM format may occupy up to 5kB.',
      }),
    ),
  },
  { ref: 'IntermediateCA', description: 'Defines an intermediate CA.' },
)

export type IntermediateCA = Static<typeof IntermediateCASchema>

export const ListCertificateIssuanceConfigsResponseSchema = Type.Object(
  {
    certificateIssuanceConfigs: Type.Optional(
      Type.Array(CertificateIssuanceConfigSchema, {
        description: 'A list of certificate configs for the parent resource.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'If there might be more results than those appearing in this response, then `next_page_token` is included. To get the next set of results, call this method again using the value of `next_page_token` as `page_token`.',
      }),
    ),
    unreachable: Type.Optional(
      Type.Array(Type.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  {
    ref: 'ListCertificateIssuanceConfigsResponse',
    description: 'Response for the `ListCertificateIssuanceConfigs` method.',
  },
)

export type ListCertificateIssuanceConfigsResponse = Static<
  typeof ListCertificateIssuanceConfigsResponseSchema
>

export const ListCertificateMapEntriesResponseSchema = Type.Object(
  {
    certificateMapEntries: Type.Optional(
      Type.Array(CertificateMapEntrySchema, {
        description: 'A list of certificate map entries for the parent resource.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'If there might be more results than those appearing in this response, then `next_page_token` is included. To get the next set of results, call this method again using the value of `next_page_token` as `page_token`.',
      }),
    ),
    unreachable: Type.Optional(
      Type.Array(Type.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  {
    ref: 'ListCertificateMapEntriesResponse',
    description: 'Response for the `ListCertificateMapEntries` method.',
  },
)

export type ListCertificateMapEntriesResponse = Static<
  typeof ListCertificateMapEntriesResponseSchema
>

export const ListCertificateMapsResponseSchema = Type.Object(
  {
    certificateMaps: Type.Optional(
      Type.Array(CertificateMapSchema, {
        description: 'A list of certificate maps for the parent resource.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'If there might be more results than those appearing in this response, then `next_page_token` is included. To get the next set of results, call this method again using the value of `next_page_token` as `page_token`.',
      }),
    ),
    unreachable: Type.Optional(
      Type.Array(Type.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  {
    ref: 'ListCertificateMapsResponse',
    description: 'Response for the `ListCertificateMaps` method.',
  },
)

export type ListCertificateMapsResponse = Static<typeof ListCertificateMapsResponseSchema>

export const ListCertificatesResponseSchema = Type.Object(
  {
    certificates: Type.Optional(
      Type.Array(CertificateSchema, {
        description: 'A list of certificates for the parent resource.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'If there might be more results than those appearing in this response, then `next_page_token` is included. To get the next set of results, call this method again using the value of `next_page_token` as `page_token`.',
      }),
    ),
    unreachable: Type.Optional(
      Type.Array(Type.String(), { description: 'A list of locations that could not be reached.' }),
    ),
  },
  { ref: 'ListCertificatesResponse', description: 'Response for the `ListCertificates` method.' },
)

export type ListCertificatesResponse = Static<typeof ListCertificatesResponseSchema>

export const ListDnsAuthorizationsResponseSchema = Type.Object(
  {
    dnsAuthorizations: Type.Optional(
      Type.Array(DnsAuthorizationSchema, {
        description: 'A list of dns authorizations for the parent resource.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'If there might be more results than those appearing in this response, then `next_page_token` is included. To get the next set of results, call this method again using the value of `next_page_token` as `page_token`.',
      }),
    ),
    unreachable: Type.Optional(
      Type.Array(Type.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  {
    ref: 'ListDnsAuthorizationsResponse',
    description: 'Response for the `ListDnsAuthorizations` method.',
  },
)

export type ListDnsAuthorizationsResponse = Static<typeof ListDnsAuthorizationsResponseSchema>

export const LocationSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description:
          'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
      }),
    ),
    locationId: Type.Optional(
      Type.String({
        description: 'The canonical id for this location. For example: `"us-east1"`.',
      }),
    ),
    metadata: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'Service-specific metadata. For example the available capacity at the given location.',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
      }),
    ),
  },
  { ref: 'Location', description: 'A resource that represents Google Cloud Platform location.' },
)

export type Location = Static<typeof LocationSchema>

export const ListLocationsResponseSchema = Type.Object(
  {
    locations: Type.Optional(
      Type.Array(LocationSchema, {
        description: 'A list of locations that matches the specified filter in the request.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'The standard List next-page token.' }),
    ),
  },
  {
    ref: 'ListLocationsResponse',
    description: 'The response message for Locations.ListLocations.',
  },
)

export type ListLocationsResponse = Static<typeof ListLocationsResponseSchema>

export const StatusSchema = Type.Object(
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
    ref: 'Status',
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export type Status = Static<typeof StatusSchema>

export const OperationSchema = Type.Object(
  {
    done: Type.Optional(
      Type.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: Type.Optional(StatusSchema),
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
    ref: 'Operation',
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export type Operation = Static<typeof OperationSchema>

export const ListOperationsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'The standard List next-page token.' }),
    ),
    operations: Type.Optional(
      Type.Array(OperationSchema, {
        description: 'A list of operations that matches the specified filter in the request.',
      }),
    ),
  },
  {
    ref: 'ListOperationsResponse',
    description: 'The response message for Operations.ListOperations.',
  },
)

export type ListOperationsResponse = Static<typeof ListOperationsResponseSchema>

export const TrustAnchorSchema = Type.Object(
  {
    pemCertificate: Type.Optional(
      Type.String({
        description:
          'PEM root certificate of the PKI used for validation. Each certificate provided in PEM format may occupy up to 5kB.',
      }),
    ),
  },
  { ref: 'TrustAnchor', description: 'Defines a trust anchor.' },
)

export type TrustAnchor = Static<typeof TrustAnchorSchema>

export const TrustStoreSchema = Type.Object(
  {
    intermediateCas: Type.Optional(
      Type.Array(IntermediateCASchema, {
        description:
          'Set of intermediate CA certificates used for the path building phase of chain validation. The field is currently not supported if TrustConfig is used for the workload certificate feature.',
      }),
    ),
    trustAnchors: Type.Optional(
      Type.Array(TrustAnchorSchema, {
        description:
          'List of Trust Anchors to be used while performing validation against a given TrustStore.',
      }),
    ),
  },
  { ref: 'TrustStore', description: 'Defines a trust store.' },
)

export type TrustStore = Static<typeof TrustStoreSchema>

export const TrustConfigSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The creation timestamp of a TrustConfig.',
        readOnly: true,
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'One or more paragraphs of text description of a TrustConfig.' }),
    ),
    etag: Type.Optional(
      Type.String({
        description:
          'This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Set of labels associated with a TrustConfig.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'A user-defined name of the trust config. TrustConfig names must be unique globally and match pattern `projects/*/locations/*/trustConfigs/*`.',
      }),
    ),
    trustStores: Type.Optional(
      Type.Array(TrustStoreSchema, {
        description:
          'Set of trust stores to perform validation against. This field is supported when TrustConfig is configured with Load Balancers, currently not supported for SPIFFE certificate validation. Only one TrustStore specified is currently allowed.',
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. The last update timestamp of a TrustConfig.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'TrustConfig', description: 'Defines a trust config.' },
)

export type TrustConfig = Static<typeof TrustConfigSchema>

export const ListTrustConfigsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'If there might be more results than those appearing in this response, then `next_page_token` is included. To get the next set of results, call this method again using the value of `next_page_token` as `page_token`.',
      }),
    ),
    trustConfigs: Type.Optional(
      Type.Array(TrustConfigSchema, {
        description: 'A list of TrustConfigs for the parent resource.',
      }),
    ),
    unreachable: Type.Optional(
      Type.Array(Type.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  { ref: 'ListTrustConfigsResponse', description: 'Response for the `ListTrustConfigs` method.' },
)

export type ListTrustConfigsResponse = Static<typeof ListTrustConfigsResponseSchema>

export const OperationMetadataSchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({ description: 'API version used to start the operation.' }),
    ),
    createTime: Type.Optional(Type.String({ description: 'The time the operation was created.' })),
    endTime: Type.Optional(
      Type.String({ description: 'The time the operation finished running.' }),
    ),
    requestedCancellation: Type.Optional(
      Type.Boolean({
        description:
          'Identifies whether the user has requested cancellation of the operation. Operations that have successfully been cancelled have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
      }),
    ),
    statusMessage: Type.Optional(
      Type.String({ description: 'Human-readable status of the operation, if any.' }),
    ),
    target: Type.Optional(
      Type.String({ description: 'Server-defined resource path for the target of the operation.' }),
    ),
    verb: Type.Optional(
      Type.String({ description: 'Name of the verb executed by the operation.' }),
    ),
  },
  {
    ref: 'OperationMetadata',
    description: 'Represents the metadata of the long-running operation. Output only.',
  },
)

export type OperationMetadata = Static<typeof OperationMetadataSchema>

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
