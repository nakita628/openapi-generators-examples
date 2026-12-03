import { resolver } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const AuthorizationAttemptInfoSchema = Schema.Struct({
  details: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Human readable explanation for reaching the state. Provided to help address the configuration issues. Not guaranteed to be stable. For programmatic access use FailureReason enum.',
      readOnly: true,
    }),
  ),
  domain: Schema.optionalKey(
    Schema.String.annotate({ description: 'Domain name of the authorization attempt.' }),
  ),
  failureReason: Schema.optionalKey(
    Schema.Literals(['FAILURE_REASON_UNSPECIFIED', 'CONFIG', 'CAA', 'RATE_LIMITED']).annotate({
      description: 'Output only. Reason for failure of the authorization attempt for the domain.',
      readOnly: true,
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'AUTHORIZING', 'AUTHORIZED', 'FAILED']).annotate({
      description: 'Output only. State of the domain for managed certificate issuance.',
      readOnly: true,
    }),
  ),
})
  .annotate({
    description: 'State of the latest attempt to authorize a domain for certificate issuance.',
  })
  .annotate({ identifier: 'AuthorizationAttemptInfo' })

export type AuthorizationAttemptInfo = Schema.Schema.Type<typeof AuthorizationAttemptInfoSchema>

export const CancelOperationRequestSchema = Schema.Struct({})
  .annotate({ description: 'The request message for Operations.CancelOperation.' })
  .annotate({ identifier: 'CancelOperationRequest' })

export type CancelOperationRequest = Schema.Schema.Type<typeof CancelOperationRequestSchema>

export const ProvisioningIssueSchema = Schema.Struct({
  details: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Human readable explanation about the issue. Provided to help address the configuration issues. Not guaranteed to be stable. For programmatic access use Reason enum.',
      readOnly: true,
    }),
  ),
  reason: Schema.optionalKey(
    Schema.Literals(['REASON_UNSPECIFIED', 'AUTHORIZATION_ISSUE', 'RATE_LIMITED']).annotate({
      description: 'Output only. Reason for provisioning failures.',
      readOnly: true,
    }),
  ),
})
  .annotate({ description: 'Information about issues with provisioning a Managed Certificate.' })
  .annotate({ identifier: 'ProvisioningIssue' })

export type ProvisioningIssue = Schema.Schema.Type<typeof ProvisioningIssueSchema>

export const ManagedCertificateSchema = Schema.Struct({
  authorizationAttemptInfo: Schema.optionalKey(
    Schema.Array(AuthorizationAttemptInfoSchema).annotate({
      description:
        'Output only. Detailed state of the latest authorization attempt for each domain specified for managed certificate resource.',
      readOnly: true,
    }),
  ),
  dnsAuthorizations: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Immutable. Authorizations that will be used for performing domain authorization.',
    }),
  ),
  domains: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Immutable. The domains for which a managed SSL certificate will be generated. Wildcard domains are only supported with DNS challenge resolution.',
    }),
  ),
  issuanceConfig: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. The resource name for a CertificateIssuanceConfig used to configure private PKI certificates in the format `projects/*/locations/*/certificateIssuanceConfigs/*`. If this field is not set, the certificates will instead be publicly signed as documented at https://cloud.google.com/load-balancing/docs/ssl-certificates/google-managed-certs#caa.',
    }),
  ),
  provisioningIssue: Schema.optionalKey(
    ProvisioningIssueSchema.annotate({
      description: 'Output only. Information about issues with provisioning a Managed Certificate.',
      readOnly: true,
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'PROVISIONING', 'FAILED', 'ACTIVE']).annotate({
      description: 'Output only. State of the managed certificate resource.',
      readOnly: true,
    }),
  ),
})
  .annotate({
    description:
      "Configuration and state of a Managed Certificate. Certificate Manager provisions and renews Managed Certificates automatically, for as long as it's authorized to do so.",
  })
  .annotate({ identifier: 'ManagedCertificate' })

export type ManagedCertificate = Schema.Schema.Type<typeof ManagedCertificateSchema>

export const SelfManagedCertificateSchema = Schema.Struct({
  pemCertificate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Input only. The PEM-encoded certificate chain. Leaf certificate comes first, followed by intermediate ones if any.',
    }),
  ),
  pemPrivateKey: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Input only. The PEM-encoded private key of the leaf certificate.',
    }),
  ),
})
  .annotate({
    description:
      "Certificate data for a SelfManaged Certificate. SelfManaged Certificates are uploaded by the user. Updating such certificates before they expire remains the user's responsibility.",
  })
  .annotate({ identifier: 'SelfManagedCertificate' })

export type SelfManagedCertificate = Schema.Schema.Type<typeof SelfManagedCertificateSchema>

export const CertificateSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The creation timestamp of a Certificate.',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'One or more paragraphs of text description of a certificate.',
    }),
  ),
  expireTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The expiry timestamp of a Certificate.',
      readOnly: true,
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Set of labels associated with a Certificate.',
    }),
  ),
  managed: Schema.optionalKey(
    ManagedCertificateSchema.annotate({
      description: 'If set, contains configuration and state of a managed certificate.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A user-defined name of the certificate. Certificate names must be unique globally and match pattern `projects/*/locations/*/certificates/*`.',
    }),
  ),
  pemCertificate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The PEM-encoded certificate chain.',
      readOnly: true,
    }),
  ),
  sanDnsnames: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "Output only. The list of Subject Alternative Names of dnsName type defined in the certificate (see RFC 5280 4.2.1.6). Managed certificates that haven't been provisioned yet have this field populated with a value of the managed.domains field.",
      readOnly: true,
    }),
  ),
  scope: Schema.optionalKey(
    Schema.Literals(['DEFAULT', 'EDGE_CACHE']).annotate({
      description: 'Immutable. The scope of the certificate.',
    }),
  ),
  selfManaged: Schema.optionalKey(
    SelfManagedCertificateSchema.annotate({
      description: 'If set, defines data of a self-managed certificate.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The last update timestamp of a Certificate.',
      readOnly: true,
    }),
  ),
})
  .annotate({ description: 'Defines TLS certificate.' })
  .annotate({ identifier: 'Certificate' })

export type Certificate = Schema.Schema.Type<typeof CertificateSchema>

export const CertificateAuthorityServiceConfigSchema = Schema.Struct({
  caPool: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. A CA pool resource used to issue a certificate. The CA pool string has a relative resource path following the form "projects/{project}/locations/{location}/caPools/{ca_pool}".',
    }),
  ),
})
  .annotate({ description: 'Contains information required to contact CA service.' })
  .annotate({ identifier: 'CertificateAuthorityServiceConfig' })

export type CertificateAuthorityServiceConfig = Schema.Schema.Type<
  typeof CertificateAuthorityServiceConfigSchema
>

export const CertificateAuthorityConfigSchema = Schema.Struct({
  certificateAuthorityServiceConfig: Schema.optionalKey(
    CertificateAuthorityServiceConfigSchema.annotate({
      description: 'Defines a CertificateAuthorityServiceConfig.',
    }),
  ),
})
  .annotate({
    description:
      'The CA that issues the workload certificate. It includes CA address, type, authentication to CA service, etc.',
  })
  .annotate({ identifier: 'CertificateAuthorityConfig' })

export type CertificateAuthorityConfig = Schema.Schema.Type<typeof CertificateAuthorityConfigSchema>

export const CertificateIssuanceConfigSchema = Schema.Struct({
  certificateAuthorityConfig: Schema.optionalKey(
    CertificateAuthorityConfigSchema.annotate({
      description:
        'Required. The CA that issues the workload certificate. It includes the CA address, type, authentication to CA service, etc.',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The creation timestamp of a CertificateIssuanceConfig.',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'One or more paragraphs of text description of a CertificateIssuanceConfig.',
    }),
  ),
  keyAlgorithm: Schema.optionalKey(
    Schema.Literals(['KEY_ALGORITHM_UNSPECIFIED', 'RSA_2048', 'ECDSA_P256']).annotate({
      description: 'Required. The key algorithm to use when generating the private key.',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Set of labels associated with a CertificateIssuanceConfig.',
    }),
  ),
  lifetime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Workload certificate lifetime requested.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A user-defined name of the certificate issuance config. CertificateIssuanceConfig names must be unique globally and match pattern `projects/*/locations/*/certificateIssuanceConfigs/*`.',
    }),
  ),
  rotationWindowPercentage: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Required. Specifies the percentage of elapsed time of the certificate lifetime to wait before renewing the certificate. Must be a number between 1-99, inclusive.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The last update timestamp of a CertificateIssuanceConfig.',
      readOnly: true,
    }),
  ),
})
  .annotate({
    description: 'CertificateIssuanceConfig specifies how to issue and manage a certificate.',
  })
  .annotate({ identifier: 'CertificateIssuanceConfig' })

export type CertificateIssuanceConfig = Schema.Schema.Type<typeof CertificateIssuanceConfigSchema>

export const IpConfigSchema = Schema.Struct({
  ipAddress: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. An external IP address.', readOnly: true }),
  ),
  ports: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isUint32())).annotate({
      description: 'Output only. Ports.',
      readOnly: true,
    }),
  ),
})
  .annotate({ description: 'Defines IP configuration where this Certificate Map is serving.' })
  .annotate({ identifier: 'IpConfig' })

export type IpConfig = Schema.Schema.Type<typeof IpConfigSchema>

export const GclbTargetSchema = Schema.Struct({
  ipConfigs: Schema.optionalKey(
    Schema.Array(IpConfigSchema).annotate({
      description:
        'Output only. IP configurations for this Target Proxy where the Certificate Map is serving.',
      readOnly: true,
    }),
  ),
  targetHttpsProxy: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. This field returns the resource name in the following format: `//compute.googleapis.com/projects/*/global/targetHttpsProxies/*`.',
      readOnly: true,
    }),
  ),
  targetSslProxy: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. This field returns the resource name in the following format: `//compute.googleapis.com/projects/*/global/targetSslProxies/*`.',
      readOnly: true,
    }),
  ),
})
  .annotate({ description: 'Describes a Target Proxy that uses this Certificate Map.' })
  .annotate({ identifier: 'GclbTarget' })

export type GclbTarget = Schema.Schema.Type<typeof GclbTargetSchema>

export const CertificateMapSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The creation timestamp of a Certificate Map.',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'One or more paragraphs of text description of a certificate map.',
    }),
  ),
  gclbTargets: Schema.optionalKey(
    Schema.Array(GclbTargetSchema).annotate({
      description:
        "Output only. A list of GCLB targets that use this Certificate Map. A Target Proxy is only present on this list if it's attached to a Forwarding Rule.",
      readOnly: true,
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Set of labels associated with a Certificate Map.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A user-defined name of the Certificate Map. Certificate Map names must be unique globally and match pattern `projects/*/locations/*/certificateMaps/*`.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The update timestamp of a Certificate Map.',
      readOnly: true,
    }),
  ),
})
  .annotate({ description: 'Defines a collection of certificate configurations.' })
  .annotate({ identifier: 'CertificateMap' })

export type CertificateMap = Schema.Schema.Type<typeof CertificateMapSchema>

export const CertificateMapEntrySchema = Schema.Struct({
  certificates: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A set of Certificates defines for the given `hostname`. There can be defined up to four certificates in each Certificate Map Entry. Each certificate must match pattern `projects/*/locations/*/certificates/*`.',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The creation timestamp of a Certificate Map Entry.',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'One or more paragraphs of text description of a certificate map entry.',
    }),
  ),
  hostname: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A Hostname (FQDN, e.g. `example.com`) or a wildcard hostname expression (`*.example.com`) for a set of hostnames with common suffix. Used as Server Name Indication (SNI) for selecting a proper certificate.',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Set of labels associated with a Certificate Map Entry.',
    }),
  ),
  matcher: Schema.optionalKey(
    Schema.Literals(['MATCHER_UNSPECIFIED', 'PRIMARY']).annotate({
      description: 'A predefined matcher for particular cases, other than SNI selection.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A user-defined name of the Certificate Map Entry. Certificate Map Entry names must be unique globally and match pattern `projects/*/locations/*/certificateMaps/*/certificateMapEntries/*`.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['SERVING_STATE_UNSPECIFIED', 'ACTIVE', 'PENDING']).annotate({
      description: 'Output only. A serving state of this Certificate Map Entry.',
      readOnly: true,
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The update timestamp of a Certificate Map Entry.',
      readOnly: true,
    }),
  ),
})
  .annotate({ description: 'Defines a certificate map entry.' })
  .annotate({ identifier: 'CertificateMapEntry' })

export type CertificateMapEntry = Schema.Schema.Type<typeof CertificateMapEntrySchema>

export const DnsResourceRecordSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Data of the DNS Resource Record.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Fully qualified name of the DNS Resource Record. e.g. `_acme-challenge.example.com`',
      readOnly: true,
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Type of the DNS Resource Record. Currently always set to "CNAME".',
      readOnly: true,
    }),
  ),
})
  .annotate({
    description:
      'The structure describing the DNS Resource Record that needs to be added to DNS configuration for the authorization to be usable by certificate.',
  })
  .annotate({ identifier: 'DnsResourceRecord' })

export type DnsResourceRecord = Schema.Schema.Type<typeof DnsResourceRecordSchema>

export const DnsAuthorizationSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The creation timestamp of a DnsAuthorization.',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'One or more paragraphs of text description of a DnsAuthorization.',
    }),
  ),
  dnsResourceRecord: Schema.optionalKey(
    DnsResourceRecordSchema.annotate({
      description: 'Output only. DNS Resource Record that needs to be added to DNS configuration.',
      readOnly: true,
    }),
  ),
  domain: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Immutable. A domain that is being authorized. A DnsAuthorization resource covers a single domain and its wildcard, e.g. authorization for `example.com` can be used to issue certificates for `example.com` and `*.example.com`.',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Set of labels associated with a DnsAuthorization.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A user-defined name of the dns authorization. DnsAuthorization names must be unique globally and match pattern `projects/*/locations/*/dnsAuthorizations/*`.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The last update timestamp of a DnsAuthorization.',
      readOnly: true,
    }),
  ),
})
  .annotate({
    description:
      'A DnsAuthorization resource describes a way to perform domain authorization for certificate issuance.',
  })
  .annotate({ identifier: 'DnsAuthorization' })

export type DnsAuthorization = Schema.Schema.Type<typeof DnsAuthorizationSchema>

export const EmptySchema = Schema.Struct({})
  .annotate({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })
  .annotate({ identifier: 'Empty' })

export type Empty = Schema.Schema.Type<typeof EmptySchema>

export const IntermediateCASchema = Schema.Struct({
  pemCertificate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'PEM intermediate certificate used for building up paths for validation. Each certificate provided in PEM format may occupy up to 5kB.',
    }),
  ),
})
  .annotate({ description: 'Defines an intermediate CA.' })
  .annotate({ identifier: 'IntermediateCA' })

export type IntermediateCA = Schema.Schema.Type<typeof IntermediateCASchema>

export const ListCertificateIssuanceConfigsResponseSchema = Schema.Struct({
  certificateIssuanceConfigs: Schema.optionalKey(
    Schema.Array(CertificateIssuanceConfigSchema).annotate({
      description: 'A list of certificate configs for the parent resource.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If there might be more results than those appearing in this response, then `next_page_token` is included. To get the next set of results, call this method again using the value of `next_page_token` as `page_token`.',
    }),
  ),
  unreachable: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Locations that could not be reached.' }),
  ),
})
  .annotate({ description: 'Response for the `ListCertificateIssuanceConfigs` method.' })
  .annotate({ identifier: 'ListCertificateIssuanceConfigsResponse' })

export type ListCertificateIssuanceConfigsResponse = Schema.Schema.Type<
  typeof ListCertificateIssuanceConfigsResponseSchema
>

export const ListCertificateMapEntriesResponseSchema = Schema.Struct({
  certificateMapEntries: Schema.optionalKey(
    Schema.Array(CertificateMapEntrySchema).annotate({
      description: 'A list of certificate map entries for the parent resource.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If there might be more results than those appearing in this response, then `next_page_token` is included. To get the next set of results, call this method again using the value of `next_page_token` as `page_token`.',
    }),
  ),
  unreachable: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Locations that could not be reached.' }),
  ),
})
  .annotate({ description: 'Response for the `ListCertificateMapEntries` method.' })
  .annotate({ identifier: 'ListCertificateMapEntriesResponse' })

export type ListCertificateMapEntriesResponse = Schema.Schema.Type<
  typeof ListCertificateMapEntriesResponseSchema
>

export const ListCertificateMapsResponseSchema = Schema.Struct({
  certificateMaps: Schema.optionalKey(
    Schema.Array(CertificateMapSchema).annotate({
      description: 'A list of certificate maps for the parent resource.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If there might be more results than those appearing in this response, then `next_page_token` is included. To get the next set of results, call this method again using the value of `next_page_token` as `page_token`.',
    }),
  ),
  unreachable: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Locations that could not be reached.' }),
  ),
})
  .annotate({ description: 'Response for the `ListCertificateMaps` method.' })
  .annotate({ identifier: 'ListCertificateMapsResponse' })

export type ListCertificateMapsResponse = Schema.Schema.Type<
  typeof ListCertificateMapsResponseSchema
>

export const ListCertificatesResponseSchema = Schema.Struct({
  certificates: Schema.optionalKey(
    Schema.Array(CertificateSchema).annotate({
      description: 'A list of certificates for the parent resource.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If there might be more results than those appearing in this response, then `next_page_token` is included. To get the next set of results, call this method again using the value of `next_page_token` as `page_token`.',
    }),
  ),
  unreachable: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A list of locations that could not be reached.',
    }),
  ),
})
  .annotate({ description: 'Response for the `ListCertificates` method.' })
  .annotate({ identifier: 'ListCertificatesResponse' })

export type ListCertificatesResponse = Schema.Schema.Type<typeof ListCertificatesResponseSchema>

export const ListDnsAuthorizationsResponseSchema = Schema.Struct({
  dnsAuthorizations: Schema.optionalKey(
    Schema.Array(DnsAuthorizationSchema).annotate({
      description: 'A list of dns authorizations for the parent resource.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If there might be more results than those appearing in this response, then `next_page_token` is included. To get the next set of results, call this method again using the value of `next_page_token` as `page_token`.',
    }),
  ),
  unreachable: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Locations that could not be reached.' }),
  ),
})
  .annotate({ description: 'Response for the `ListDnsAuthorizations` method.' })
  .annotate({ identifier: 'ListDnsAuthorizationsResponse' })

export type ListDnsAuthorizationsResponse = Schema.Schema.Type<
  typeof ListDnsAuthorizationsResponseSchema
>

export const LocationSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
    }),
  ),
  locationId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The canonical id for this location. For example: `"us-east1"`.',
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
        'Service-specific metadata. For example the available capacity at the given location.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
    }),
  ),
})
  .annotate({ description: 'A resource that represents Google Cloud Platform location.' })
  .annotate({ identifier: 'Location' })

export type Location = Schema.Schema.Type<typeof LocationSchema>

export const ListLocationsResponseSchema = Schema.Struct({
  locations: Schema.optionalKey(
    Schema.Array(LocationSchema).annotate({
      description: 'A list of locations that matches the specified filter in the request.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The standard List next-page token.' }),
  ),
})
  .annotate({ description: 'The response message for Locations.ListLocations.' })
  .annotate({ identifier: 'ListLocationsResponse' })

export type ListLocationsResponse = Schema.Schema.Type<typeof ListLocationsResponseSchema>

export const StatusSchema = Schema.Struct({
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
})
  .annotate({
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  })
  .annotate({ identifier: 'Status' })

export type Status = Schema.Schema.Type<typeof StatusSchema>

export const OperationSchema = Schema.Struct({
  done: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
    }),
  ),
  error: Schema.optionalKey(
    StatusSchema.annotate({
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
})
  .annotate({
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  })
  .annotate({ identifier: 'Operation' })

export type Operation = Schema.Schema.Type<typeof OperationSchema>

export const ListOperationsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The standard List next-page token.' }),
  ),
  operations: Schema.optionalKey(
    Schema.Array(OperationSchema).annotate({
      description: 'A list of operations that matches the specified filter in the request.',
    }),
  ),
})
  .annotate({ description: 'The response message for Operations.ListOperations.' })
  .annotate({ identifier: 'ListOperationsResponse' })

export type ListOperationsResponse = Schema.Schema.Type<typeof ListOperationsResponseSchema>

export const TrustAnchorSchema = Schema.Struct({
  pemCertificate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'PEM root certificate of the PKI used for validation. Each certificate provided in PEM format may occupy up to 5kB.',
    }),
  ),
})
  .annotate({ description: 'Defines a trust anchor.' })
  .annotate({ identifier: 'TrustAnchor' })

export type TrustAnchor = Schema.Schema.Type<typeof TrustAnchorSchema>

export const TrustStoreSchema = Schema.Struct({
  intermediateCas: Schema.optionalKey(
    Schema.Array(IntermediateCASchema).annotate({
      description:
        'Set of intermediate CA certificates used for the path building phase of chain validation. The field is currently not supported if TrustConfig is used for the workload certificate feature.',
    }),
  ),
  trustAnchors: Schema.optionalKey(
    Schema.Array(TrustAnchorSchema).annotate({
      description:
        'List of Trust Anchors to be used while performing validation against a given TrustStore.',
    }),
  ),
})
  .annotate({ description: 'Defines a trust store.' })
  .annotate({ identifier: 'TrustStore' })

export type TrustStore = Schema.Schema.Type<typeof TrustStoreSchema>

export const TrustConfigSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The creation timestamp of a TrustConfig.',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'One or more paragraphs of text description of a TrustConfig.',
    }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Set of labels associated with a TrustConfig.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A user-defined name of the trust config. TrustConfig names must be unique globally and match pattern `projects/*/locations/*/trustConfigs/*`.',
    }),
  ),
  trustStores: Schema.optionalKey(
    Schema.Array(TrustStoreSchema).annotate({
      description:
        'Set of trust stores to perform validation against. This field is supported when TrustConfig is configured with Load Balancers, currently not supported for SPIFFE certificate validation. Only one TrustStore specified is currently allowed.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The last update timestamp of a TrustConfig.',
      readOnly: true,
    }),
  ),
})
  .annotate({ description: 'Defines a trust config.' })
  .annotate({ identifier: 'TrustConfig' })

export type TrustConfig = Schema.Schema.Type<typeof TrustConfigSchema>

export const ListTrustConfigsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If there might be more results than those appearing in this response, then `next_page_token` is included. To get the next set of results, call this method again using the value of `next_page_token` as `page_token`.',
    }),
  ),
  trustConfigs: Schema.optionalKey(
    Schema.Array(TrustConfigSchema).annotate({
      description: 'A list of TrustConfigs for the parent resource.',
    }),
  ),
  unreachable: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Locations that could not be reached.' }),
  ),
})
  .annotate({ description: 'Response for the `ListTrustConfigs` method.' })
  .annotate({ identifier: 'ListTrustConfigsResponse' })

export type ListTrustConfigsResponse = Schema.Schema.Type<typeof ListTrustConfigsResponseSchema>

export const OperationMetadataSchema = Schema.Struct({
  apiVersion: Schema.optionalKey(
    Schema.String.annotate({ description: 'API version used to start the operation.' }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time the operation was created.' }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time the operation finished running.' }),
  ),
  requestedCancellation: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Identifies whether the user has requested cancellation of the operation. Operations that have successfully been cancelled have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
    }),
  ),
  statusMessage: Schema.optionalKey(
    Schema.String.annotate({ description: 'Human-readable status of the operation, if any.' }),
  ),
  target: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Server-defined resource path for the target of the operation.',
    }),
  ),
  verb: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the verb executed by the operation.' }),
  ),
})
  .annotate({ description: 'Represents the metadata of the long-running operation. Output only.' })
  .annotate({ identifier: 'OperationMetadata' })

export type OperationMetadata = Schema.Schema.Type<typeof OperationMetadataSchema>

export const XgafvParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.Literals(['1', '2'])))
export const AccessTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const AltParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['json', 'media', 'proto'])),
)
export const CallbackParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const FieldsParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const KeyParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const OauthTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const PrettyPrintParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
)
export const QuotaUserParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UploadTypeParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UploadProtocolParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))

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
