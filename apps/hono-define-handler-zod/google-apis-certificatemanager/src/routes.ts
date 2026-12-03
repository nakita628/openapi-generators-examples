import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AuthorizationAttemptInfoSchema = z
  .object({
    details: z
      .string()
      .meta({
        description:
          'Output only. Human readable explanation for reaching the state. Provided to help address the configuration issues. Not guaranteed to be stable. For programmatic access use FailureReason enum.',
        readOnly: true,
      })
      .exactOptional(),
    domain: z
      .string()
      .meta({ description: 'Domain name of the authorization attempt.' })
      .exactOptional(),
    failureReason: z
      .enum(['FAILURE_REASON_UNSPECIFIED', 'CONFIG', 'CAA', 'RATE_LIMITED'])
      .meta({
        description: 'Output only. Reason for failure of the authorization attempt for the domain.',
        readOnly: true,
      })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'AUTHORIZING', 'AUTHORIZED', 'FAILED'])
      .meta({
        description: 'Output only. State of the domain for managed certificate issuance.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description: 'State of the latest attempt to authorize a domain for certificate issuance.',
  })

export type AuthorizationAttemptInfo = z.infer<typeof AuthorizationAttemptInfoSchema>

export const CancelOperationRequestSchema = z
  .object({})
  .meta({ description: 'The request message for Operations.CancelOperation.' })

export type CancelOperationRequest = z.infer<typeof CancelOperationRequestSchema>

export const ProvisioningIssueSchema = z
  .object({
    details: z
      .string()
      .meta({
        description:
          'Output only. Human readable explanation about the issue. Provided to help address the configuration issues. Not guaranteed to be stable. For programmatic access use Reason enum.',
        readOnly: true,
      })
      .exactOptional(),
    reason: z
      .enum(['REASON_UNSPECIFIED', 'AUTHORIZATION_ISSUE', 'RATE_LIMITED'])
      .meta({ description: 'Output only. Reason for provisioning failures.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Information about issues with provisioning a Managed Certificate.' })

export type ProvisioningIssue = z.infer<typeof ProvisioningIssueSchema>

export const ManagedCertificateSchema = z
  .object({
    authorizationAttemptInfo: z
      .array(AuthorizationAttemptInfoSchema)
      .meta({
        description:
          'Output only. Detailed state of the latest authorization attempt for each domain specified for managed certificate resource.',
        readOnly: true,
      })
      .exactOptional(),
    dnsAuthorizations: z
      .array(z.string())
      .meta({
        description:
          'Immutable. Authorizations that will be used for performing domain authorization.',
      })
      .exactOptional(),
    domains: z
      .array(z.string())
      .meta({
        description:
          'Immutable. The domains for which a managed SSL certificate will be generated. Wildcard domains are only supported with DNS challenge resolution.',
      })
      .exactOptional(),
    issuanceConfig: z
      .string()
      .meta({
        description:
          'Immutable. The resource name for a CertificateIssuanceConfig used to configure private PKI certificates in the format `projects/*/locations/*/certificateIssuanceConfigs/*`. If this field is not set, the certificates will instead be publicly signed as documented at https://cloud.google.com/load-balancing/docs/ssl-certificates/google-managed-certs#caa.',
      })
      .exactOptional(),
    provisioningIssue: ProvisioningIssueSchema.meta({
      description: 'Output only. Information about issues with provisioning a Managed Certificate.',
      readOnly: true,
    }).exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'PROVISIONING', 'FAILED', 'ACTIVE'])
      .meta({
        description: 'Output only. State of the managed certificate resource.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Configuration and state of a Managed Certificate. Certificate Manager provisions and renews Managed Certificates automatically, for as long as it's authorized to do so.",
  })

export type ManagedCertificate = z.infer<typeof ManagedCertificateSchema>

export const SelfManagedCertificateSchema = z
  .object({
    pemCertificate: z
      .string()
      .meta({
        description:
          'Input only. The PEM-encoded certificate chain. Leaf certificate comes first, followed by intermediate ones if any.',
      })
      .exactOptional(),
    pemPrivateKey: z
      .string()
      .meta({ description: 'Input only. The PEM-encoded private key of the leaf certificate.' })
      .exactOptional(),
  })
  .meta({
    description:
      "Certificate data for a SelfManaged Certificate. SelfManaged Certificates are uploaded by the user. Updating such certificates before they expire remains the user's responsibility.",
  })

export type SelfManagedCertificate = z.infer<typeof SelfManagedCertificateSchema>

export const CertificateSchema = z
  .object({
    createTime: z
      .string()
      .meta({
        description: 'Output only. The creation timestamp of a Certificate.',
        readOnly: true,
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'One or more paragraphs of text description of a certificate.' })
      .exactOptional(),
    expireTime: z
      .string()
      .meta({ description: 'Output only. The expiry timestamp of a Certificate.', readOnly: true })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({ description: 'Set of labels associated with a Certificate.' })
      .exactOptional(),
    managed: ManagedCertificateSchema.meta({
      description: 'If set, contains configuration and state of a managed certificate.',
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'A user-defined name of the certificate. Certificate names must be unique globally and match pattern `projects/*/locations/*/certificates/*`.',
      })
      .exactOptional(),
    pemCertificate: z
      .string()
      .meta({ description: 'Output only. The PEM-encoded certificate chain.', readOnly: true })
      .exactOptional(),
    sanDnsnames: z
      .array(z.string())
      .meta({
        description:
          "Output only. The list of Subject Alternative Names of dnsName type defined in the certificate (see RFC 5280 4.2.1.6). Managed certificates that haven't been provisioned yet have this field populated with a value of the managed.domains field.",
        readOnly: true,
      })
      .exactOptional(),
    scope: z
      .enum(['DEFAULT', 'EDGE_CACHE'])
      .meta({ description: 'Immutable. The scope of the certificate.' })
      .exactOptional(),
    selfManaged: SelfManagedCertificateSchema.meta({
      description: 'If set, defines data of a self-managed certificate.',
    }).exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. The last update timestamp of a Certificate.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Defines TLS certificate.' })

export type Certificate = z.infer<typeof CertificateSchema>

export const CertificateAuthorityServiceConfigSchema = z
  .object({
    caPool: z
      .string()
      .meta({
        description:
          'Required. A CA pool resource used to issue a certificate. The CA pool string has a relative resource path following the form "projects/{project}/locations/{location}/caPools/{ca_pool}".',
      })
      .exactOptional(),
  })
  .meta({ description: 'Contains information required to contact CA service.' })

export type CertificateAuthorityServiceConfig = z.infer<
  typeof CertificateAuthorityServiceConfigSchema
>

export const CertificateAuthorityConfigSchema = z
  .object({
    certificateAuthorityServiceConfig: CertificateAuthorityServiceConfigSchema.meta({
      description: 'Defines a CertificateAuthorityServiceConfig.',
    }).exactOptional(),
  })
  .meta({
    description:
      'The CA that issues the workload certificate. It includes CA address, type, authentication to CA service, etc.',
  })

export type CertificateAuthorityConfig = z.infer<typeof CertificateAuthorityConfigSchema>

export const CertificateIssuanceConfigSchema = z
  .object({
    certificateAuthorityConfig: CertificateAuthorityConfigSchema.meta({
      description:
        'Required. The CA that issues the workload certificate. It includes the CA address, type, authentication to CA service, etc.',
    }).exactOptional(),
    createTime: z
      .string()
      .meta({
        description: 'Output only. The creation timestamp of a CertificateIssuanceConfig.',
        readOnly: true,
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: 'One or more paragraphs of text description of a CertificateIssuanceConfig.',
      })
      .exactOptional(),
    keyAlgorithm: z
      .enum(['KEY_ALGORITHM_UNSPECIFIED', 'RSA_2048', 'ECDSA_P256'])
      .meta({ description: 'Required. The key algorithm to use when generating the private key.' })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({ description: 'Set of labels associated with a CertificateIssuanceConfig.' })
      .exactOptional(),
    lifetime: z
      .string()
      .meta({ description: 'Required. Workload certificate lifetime requested.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'A user-defined name of the certificate issuance config. CertificateIssuanceConfig names must be unique globally and match pattern `projects/*/locations/*/certificateIssuanceConfigs/*`.',
      })
      .exactOptional(),
    rotationWindowPercentage: z
      .int32()
      .meta({
        description:
          'Required. Specifies the percentage of elapsed time of the certificate lifetime to wait before renewing the certificate. Must be a number between 1-99, inclusive.',
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. The last update timestamp of a CertificateIssuanceConfig.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description: 'CertificateIssuanceConfig specifies how to issue and manage a certificate.',
  })

export type CertificateIssuanceConfig = z.infer<typeof CertificateIssuanceConfigSchema>

export const IpConfigSchema = z
  .object({
    ipAddress: z
      .string()
      .meta({ description: 'Output only. An external IP address.', readOnly: true })
      .exactOptional(),
    ports: z
      .array(z.uint32())
      .meta({ description: 'Output only. Ports.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Defines IP configuration where this Certificate Map is serving.' })

export type IpConfig = z.infer<typeof IpConfigSchema>

export const GclbTargetSchema = z
  .object({
    ipConfigs: z
      .array(IpConfigSchema)
      .meta({
        description:
          'Output only. IP configurations for this Target Proxy where the Certificate Map is serving.',
        readOnly: true,
      })
      .exactOptional(),
    targetHttpsProxy: z
      .string()
      .meta({
        description:
          'Output only. This field returns the resource name in the following format: `//compute.googleapis.com/projects/*/global/targetHttpsProxies/*`.',
        readOnly: true,
      })
      .exactOptional(),
    targetSslProxy: z
      .string()
      .meta({
        description:
          'Output only. This field returns the resource name in the following format: `//compute.googleapis.com/projects/*/global/targetSslProxies/*`.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Describes a Target Proxy that uses this Certificate Map.' })

export type GclbTarget = z.infer<typeof GclbTargetSchema>

export const CertificateMapSchema = z
  .object({
    createTime: z
      .string()
      .meta({
        description: 'Output only. The creation timestamp of a Certificate Map.',
        readOnly: true,
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'One or more paragraphs of text description of a certificate map.' })
      .exactOptional(),
    gclbTargets: z
      .array(GclbTargetSchema)
      .meta({
        description:
          "Output only. A list of GCLB targets that use this Certificate Map. A Target Proxy is only present on this list if it's attached to a Forwarding Rule.",
        readOnly: true,
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({ description: 'Set of labels associated with a Certificate Map.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'A user-defined name of the Certificate Map. Certificate Map names must be unique globally and match pattern `projects/*/locations/*/certificateMaps/*`.',
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. The update timestamp of a Certificate Map.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Defines a collection of certificate configurations.' })

export type CertificateMap = z.infer<typeof CertificateMapSchema>

export const CertificateMapEntrySchema = z
  .object({
    certificates: z
      .array(z.string())
      .meta({
        description:
          'A set of Certificates defines for the given `hostname`. There can be defined up to four certificates in each Certificate Map Entry. Each certificate must match pattern `projects/*/locations/*/certificates/*`.',
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({
        description: 'Output only. The creation timestamp of a Certificate Map Entry.',
        readOnly: true,
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: 'One or more paragraphs of text description of a certificate map entry.',
      })
      .exactOptional(),
    hostname: z
      .string()
      .meta({
        description:
          'A Hostname (FQDN, e.g. `example.com`) or a wildcard hostname expression (`*.example.com`) for a set of hostnames with common suffix. Used as Server Name Indication (SNI) for selecting a proper certificate.',
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({ description: 'Set of labels associated with a Certificate Map Entry.' })
      .exactOptional(),
    matcher: z
      .enum(['MATCHER_UNSPECIFIED', 'PRIMARY'])
      .meta({ description: 'A predefined matcher for particular cases, other than SNI selection.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'A user-defined name of the Certificate Map Entry. Certificate Map Entry names must be unique globally and match pattern `projects/*/locations/*/certificateMaps/*/certificateMapEntries/*`.',
      })
      .exactOptional(),
    state: z
      .enum(['SERVING_STATE_UNSPECIFIED', 'ACTIVE', 'PENDING'])
      .meta({
        description: 'Output only. A serving state of this Certificate Map Entry.',
        readOnly: true,
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. The update timestamp of a Certificate Map Entry.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Defines a certificate map entry.' })

export type CertificateMapEntry = z.infer<typeof CertificateMapEntrySchema>

export const DnsResourceRecordSchema = z
  .object({
    data: z
      .string()
      .meta({ description: 'Output only. Data of the DNS Resource Record.', readOnly: true })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. Fully qualified name of the DNS Resource Record. e.g. `_acme-challenge.example.com`',
        readOnly: true,
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'Output only. Type of the DNS Resource Record. Currently always set to "CNAME".',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The structure describing the DNS Resource Record that needs to be added to DNS configuration for the authorization to be usable by certificate.',
  })

export type DnsResourceRecord = z.infer<typeof DnsResourceRecordSchema>

export const DnsAuthorizationSchema = z
  .object({
    createTime: z
      .string()
      .meta({
        description: 'Output only. The creation timestamp of a DnsAuthorization.',
        readOnly: true,
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'One or more paragraphs of text description of a DnsAuthorization.' })
      .exactOptional(),
    dnsResourceRecord: DnsResourceRecordSchema.meta({
      description: 'Output only. DNS Resource Record that needs to be added to DNS configuration.',
      readOnly: true,
    }).exactOptional(),
    domain: z
      .string()
      .meta({
        description:
          'Required. Immutable. A domain that is being authorized. A DnsAuthorization resource covers a single domain and its wildcard, e.g. authorization for `example.com` can be used to issue certificates for `example.com` and `*.example.com`.',
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({ description: 'Set of labels associated with a DnsAuthorization.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'A user-defined name of the dns authorization. DnsAuthorization names must be unique globally and match pattern `projects/*/locations/*/dnsAuthorizations/*`.',
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. The last update timestamp of a DnsAuthorization.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A DnsAuthorization resource describes a way to perform domain authorization for certificate issuance.',
  })

export type DnsAuthorization = z.infer<typeof DnsAuthorizationSchema>

export const EmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type Empty = z.infer<typeof EmptySchema>

export const IntermediateCASchema = z
  .object({
    pemCertificate: z
      .string()
      .meta({
        description:
          'PEM intermediate certificate used for building up paths for validation. Each certificate provided in PEM format may occupy up to 5kB.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Defines an intermediate CA.' })

export type IntermediateCA = z.infer<typeof IntermediateCASchema>

export const ListCertificateIssuanceConfigsResponseSchema = z
  .object({
    certificateIssuanceConfigs: z
      .array(CertificateIssuanceConfigSchema)
      .meta({ description: 'A list of certificate configs for the parent resource.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'If there might be more results than those appearing in this response, then `next_page_token` is included. To get the next set of results, call this method again using the value of `next_page_token` as `page_token`.',
      })
      .exactOptional(),
    unreachable: z
      .array(z.string())
      .meta({ description: 'Locations that could not be reached.' })
      .exactOptional(),
  })
  .meta({ description: 'Response for the `ListCertificateIssuanceConfigs` method.' })

export type ListCertificateIssuanceConfigsResponse = z.infer<
  typeof ListCertificateIssuanceConfigsResponseSchema
>

export const ListCertificateMapEntriesResponseSchema = z
  .object({
    certificateMapEntries: z
      .array(CertificateMapEntrySchema)
      .meta({ description: 'A list of certificate map entries for the parent resource.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'If there might be more results than those appearing in this response, then `next_page_token` is included. To get the next set of results, call this method again using the value of `next_page_token` as `page_token`.',
      })
      .exactOptional(),
    unreachable: z
      .array(z.string())
      .meta({ description: 'Locations that could not be reached.' })
      .exactOptional(),
  })
  .meta({ description: 'Response for the `ListCertificateMapEntries` method.' })

export type ListCertificateMapEntriesResponse = z.infer<
  typeof ListCertificateMapEntriesResponseSchema
>

export const ListCertificateMapsResponseSchema = z
  .object({
    certificateMaps: z
      .array(CertificateMapSchema)
      .meta({ description: 'A list of certificate maps for the parent resource.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'If there might be more results than those appearing in this response, then `next_page_token` is included. To get the next set of results, call this method again using the value of `next_page_token` as `page_token`.',
      })
      .exactOptional(),
    unreachable: z
      .array(z.string())
      .meta({ description: 'Locations that could not be reached.' })
      .exactOptional(),
  })
  .meta({ description: 'Response for the `ListCertificateMaps` method.' })

export type ListCertificateMapsResponse = z.infer<typeof ListCertificateMapsResponseSchema>

export const ListCertificatesResponseSchema = z
  .object({
    certificates: z
      .array(CertificateSchema)
      .meta({ description: 'A list of certificates for the parent resource.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'If there might be more results than those appearing in this response, then `next_page_token` is included. To get the next set of results, call this method again using the value of `next_page_token` as `page_token`.',
      })
      .exactOptional(),
    unreachable: z
      .array(z.string())
      .meta({ description: 'A list of locations that could not be reached.' })
      .exactOptional(),
  })
  .meta({ description: 'Response for the `ListCertificates` method.' })

export type ListCertificatesResponse = z.infer<typeof ListCertificatesResponseSchema>

export const ListDnsAuthorizationsResponseSchema = z
  .object({
    dnsAuthorizations: z
      .array(DnsAuthorizationSchema)
      .meta({ description: 'A list of dns authorizations for the parent resource.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'If there might be more results than those appearing in this response, then `next_page_token` is included. To get the next set of results, call this method again using the value of `next_page_token` as `page_token`.',
      })
      .exactOptional(),
    unreachable: z
      .array(z.string())
      .meta({ description: 'Locations that could not be reached.' })
      .exactOptional(),
  })
  .meta({ description: 'Response for the `ListDnsAuthorizations` method.' })

export type ListDnsAuthorizationsResponse = z.infer<typeof ListDnsAuthorizationsResponseSchema>

export const LocationSchema = z
  .object({
    displayName: z
      .string()
      .meta({
        description:
          'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
      })
      .exactOptional(),
    locationId: z
      .string()
      .meta({ description: 'The canonical id for this location. For example: `"us-east1"`.' })
      .exactOptional(),
    metadata: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'Service-specific metadata. For example the available capacity at the given location.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
      })
      .exactOptional(),
  })
  .meta({ description: 'A resource that represents Google Cloud Platform location.' })

export type Location = z.infer<typeof LocationSchema>

export const ListLocationsResponseSchema = z
  .object({
    locations: z
      .array(LocationSchema)
      .meta({
        description: 'A list of locations that matches the specified filter in the request.',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'The standard List next-page token.' })
      .exactOptional(),
  })
  .meta({ description: 'The response message for Locations.ListLocations.' })

export type ListLocationsResponse = z.infer<typeof ListLocationsResponseSchema>

export const StatusSchema = z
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

export type Status = z.infer<typeof StatusSchema>

export const OperationSchema = z
  .object({
    done: z
      .boolean()
      .meta({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      })
      .exactOptional(),
    error: StatusSchema.meta({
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

export type Operation = z.infer<typeof OperationSchema>

export const ListOperationsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'The standard List next-page token.' })
      .exactOptional(),
    operations: z
      .array(OperationSchema)
      .meta({
        description: 'A list of operations that matches the specified filter in the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for Operations.ListOperations.' })

export type ListOperationsResponse = z.infer<typeof ListOperationsResponseSchema>

export const TrustAnchorSchema = z
  .object({
    pemCertificate: z
      .string()
      .meta({
        description:
          'PEM root certificate of the PKI used for validation. Each certificate provided in PEM format may occupy up to 5kB.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Defines a trust anchor.' })

export type TrustAnchor = z.infer<typeof TrustAnchorSchema>

export const TrustStoreSchema = z
  .object({
    intermediateCas: z
      .array(IntermediateCASchema)
      .meta({
        description:
          'Set of intermediate CA certificates used for the path building phase of chain validation. The field is currently not supported if TrustConfig is used for the workload certificate feature.',
      })
      .exactOptional(),
    trustAnchors: z
      .array(TrustAnchorSchema)
      .meta({
        description:
          'List of Trust Anchors to be used while performing validation against a given TrustStore.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Defines a trust store.' })

export type TrustStore = z.infer<typeof TrustStoreSchema>

export const TrustConfigSchema = z
  .object({
    createTime: z
      .string()
      .meta({
        description: 'Output only. The creation timestamp of a TrustConfig.',
        readOnly: true,
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'One or more paragraphs of text description of a TrustConfig.' })
      .exactOptional(),
    etag: z
      .string()
      .meta({
        description:
          'This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({ description: 'Set of labels associated with a TrustConfig.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'A user-defined name of the trust config. TrustConfig names must be unique globally and match pattern `projects/*/locations/*/trustConfigs/*`.',
      })
      .exactOptional(),
    trustStores: z
      .array(TrustStoreSchema)
      .meta({
        description:
          'Set of trust stores to perform validation against. This field is supported when TrustConfig is configured with Load Balancers, currently not supported for SPIFFE certificate validation. Only one TrustStore specified is currently allowed.',
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. The last update timestamp of a TrustConfig.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Defines a trust config.' })

export type TrustConfig = z.infer<typeof TrustConfigSchema>

export const ListTrustConfigsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'If there might be more results than those appearing in this response, then `next_page_token` is included. To get the next set of results, call this method again using the value of `next_page_token` as `page_token`.',
      })
      .exactOptional(),
    trustConfigs: z
      .array(TrustConfigSchema)
      .meta({ description: 'A list of TrustConfigs for the parent resource.' })
      .exactOptional(),
    unreachable: z
      .array(z.string())
      .meta({ description: 'Locations that could not be reached.' })
      .exactOptional(),
  })
  .meta({ description: 'Response for the `ListTrustConfigs` method.' })

export type ListTrustConfigsResponse = z.infer<typeof ListTrustConfigsResponseSchema>

export const OperationMetadataSchema = z
  .object({
    apiVersion: z
      .string()
      .meta({ description: 'API version used to start the operation.' })
      .exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'The time the operation was created.' })
      .exactOptional(),
    endTime: z
      .string()
      .meta({ description: 'The time the operation finished running.' })
      .exactOptional(),
    requestedCancellation: z
      .boolean()
      .meta({
        description:
          'Identifies whether the user has requested cancellation of the operation. Operations that have successfully been cancelled have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
      })
      .exactOptional(),
    statusMessage: z
      .string()
      .meta({ description: 'Human-readable status of the operation, if any.' })
      .exactOptional(),
    target: z
      .string()
      .meta({ description: 'Server-defined resource path for the target of the operation.' })
      .exactOptional(),
    verb: z
      .string()
      .meta({ description: 'Name of the verb executed by the operation.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents the metadata of the long-running operation. Output only.' })

export type OperationMetadata = z.infer<typeof OperationMetadataSchema>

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
  }),
  response: TrustConfigSchema,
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
    etag: z.string().exactOptional(),
  }),
  response: OperationSchema,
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
  json: TrustConfigSchema,
  response: OperationSchema,
})

export const getV1NameLocationsHandler = defineHandler({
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
  response: ListLocationsResponseSchema,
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
  response: ListOperationsResponseSchema,
})

export const postV1NameCancelHandler = defineHandler({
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
  json: CancelOperationRequestSchema,
  response: EmptySchema,
})

export const getV1ParentCertificateIssuanceConfigsHandler = defineHandler({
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
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListCertificateIssuanceConfigsResponseSchema,
})

export const postV1ParentCertificateIssuanceConfigsHandler = defineHandler({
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
    certificateIssuanceConfigId: z.string().exactOptional(),
  }),
  json: CertificateIssuanceConfigSchema,
  response: OperationSchema,
})

export const getV1ParentCertificateMapEntriesHandler = defineHandler({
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
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListCertificateMapEntriesResponseSchema,
})

export const postV1ParentCertificateMapEntriesHandler = defineHandler({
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
    certificateMapEntryId: z.string().exactOptional(),
  }),
  json: CertificateMapEntrySchema,
  response: OperationSchema,
})

export const getV1ParentCertificateMapsHandler = defineHandler({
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
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListCertificateMapsResponseSchema,
})

export const postV1ParentCertificateMapsHandler = defineHandler({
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
    certificateMapId: z.string().exactOptional(),
  }),
  json: CertificateMapSchema,
  response: OperationSchema,
})

export const getV1ParentCertificatesHandler = defineHandler({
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
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListCertificatesResponseSchema,
})

export const postV1ParentCertificatesHandler = defineHandler({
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
    certificateId: z.string().exactOptional(),
  }),
  json: CertificateSchema,
  response: OperationSchema,
})

export const getV1ParentDnsAuthorizationsHandler = defineHandler({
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
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListDnsAuthorizationsResponseSchema,
})

export const postV1ParentDnsAuthorizationsHandler = defineHandler({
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
    dnsAuthorizationId: z.string().exactOptional(),
  }),
  json: DnsAuthorizationSchema,
  response: OperationSchema,
})

export const getV1ParentTrustConfigsHandler = defineHandler({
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
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListTrustConfigsResponseSchema,
})

export const postV1ParentTrustConfigsHandler = defineHandler({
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
    trustConfigId: z.string().exactOptional(),
  }),
  json: TrustConfigSchema,
  response: OperationSchema,
})
